(()=>{var th="160";var dp=0,tu=1,fp=2;var kd=1,eh=2,Fi=3,as=0,wn=1,hn=2;var Si=0,dr=1,kn=2,eu=3,nu=4,pp=5,Ss=100,mp=101,gp=102,iu=103,su=104,_p=200,yp=201,vp=202,xp=203,pc=204,mc=205,Mp=206,bp=207,Sp=208,wp=209,Ep=210,Tp=211,Ap=212,Rp=213,Cp=214,Pp=0,Lp=1,Ip=2,aa=3,Dp=4,Np=5,kp=6,Up=7,Ud=0,Op=1,Bp=2,wi=0,Fp=1,zp=2,Hp=3,Vp=4,Gp=5,Wp=6;var Od=300,mr=301,gr=302,gc=303,_c=304,Ba=306,yc=1e3,Dn=1001,vc=1002,Ye=1003,ru=1004;var Dl=1005;var Zn=1006,Xp=1007;var Gi=1008;var rs=1009,qp=1010,Yp=1011,nh=1012,Bd=1013,ns=1014,is=1015,Fn=1016,Fd=1017,zd=1018,Es=1020,$p=1021,ui=1023,Kp=1024,Zp=1025,Ts=1026,_r=1027,Jp=1028,Hd=1029,Qp=1030,Vd=1031,Gd=1033,Nl=33776,kl=33777,Ul=33778,Ol=33779,ou=35840,au=35841,lu=35842,cu=35843,Wd=36196,hu=37492,uu=37496,du=37808,fu=37809,pu=37810,mu=37811,gu=37812,_u=37813,yu=37814,vu=37815,xu=37816,Mu=37817,bu=37818,Su=37819,wu=37820,Eu=37821,Bl=36492,Tu=36494,Au=36495,jp=36283,Ru=36284,Cu=36285,Pu=36286;var la=2300,ca=2301,Fl=2302,Lu=2400,Iu=2401,Du=2402;var Xd=3e3,As=3001,tm=3200,em=3201,qd=0,nm=1,Nn="",Se="srgb",Jn="srgb-linear",ih="display-p3",Fa="display-p3-linear",ha="linear",De="srgb",ua="rec709",da="p3";var Gs=7680;var Nu=519,im=512,sm=513,rm=514,Yd=515,om=516,am=517,lm=518,cm=519,xc=35044,Ar=35048;var ku="300 es",Mc=1035,Vi=2e3,fa=2001,ls=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var oa=Math.PI/180,bc=180/Math.PI;function os(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function Bn(i,t,e){return Math.max(t,Math.min(e,i))}function hm(i,t){return(i%t+t)%t}function zl(i,t,e){return(1-e)*i+e*t}function Uu(i){return(i&i-1)===0&&i!==0}function Sc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Hi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function be(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var wt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Bn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ne=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],y=s[0],g=s[3],m=s[6],v=s[1],_=s[4],x=s[7],b=s[2],S=s[5],A=s[8];return r[0]=o*y+a*v+l*b,r[3]=o*g+a*_+l*S,r[6]=o*m+a*x+l*A,r[1]=c*y+h*v+u*b,r[4]=c*g+h*_+u*S,r[7]=c*m+h*x+u*A,r[2]=d*y+f*v+p*b,r[5]=d*g+f*_+p*S,r[8]=d*m+f*x+p*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Hl.makeScale(t,e)),this}rotate(t){return this.premultiply(Hl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Hl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Hl=new ne;function $d(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function pa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function um(){let i=pa("canvas");return i.style.display="block",i}var Ou={};function eo(i){i in Ou||(Ou[i]=!0,console.warn(i))}var Bu=new ne().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Fu=new ne().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ao={[Jn]:{transfer:ha,primaries:ua,toReference:i=>i,fromReference:i=>i},[Se]:{transfer:De,primaries:ua,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Fa]:{transfer:ha,primaries:da,toReference:i=>i.applyMatrix3(Fu),fromReference:i=>i.applyMatrix3(Bu)},[ih]:{transfer:De,primaries:da,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Fu),fromReference:i=>i.applyMatrix3(Bu).convertLinearToSRGB()}},dm=new Set([Jn,Fa]),Me={enabled:!0,_workingColorSpace:Jn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!dm.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Ao[t].toReference,s=Ao[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Ao[i].primaries},getTransfer:function(i){return i===Nn?ha:Ao[i].transfer}};function fr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vl(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ws,ma=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ws===void 0&&(Ws=pa("canvas")),Ws.width=t.width,Ws.height=t.height;let n=Ws.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ws}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=pa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fr(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fr(e[n]/255)*255):e[n]=fr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},fm=0,ga=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=os(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gl(s[o].image)):r.push(Gl(s[o]))}else r=Gl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Gl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ma.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var pm=0,Qn=class i extends ls{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Dn,s=Dn,r=Zn,o=Gi,a=ui,l=rs,c=i.DEFAULT_ANISOTROPY,h=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=os(),this.name="",this.source=new ga(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(eo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===As?Se:Nn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Od)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yc:t.x=t.x-Math.floor(t.x);break;case Dn:t.x=t.x<0?0:1;break;case vc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yc:t.y=t.y-Math.floor(t.y);break;case Dn:t.y=t.y<0?0:1;break;case vc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return eo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Se?As:Xd}set encoding(t){eo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===As?Se:Nn}};Qn.DEFAULT_IMAGE=null;Qn.DEFAULT_MAPPING=Od;Qn.DEFAULT_ANISOTROPY=1;var Ue=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,x=(f+1)/2,b=(m+1)/2,S=(h+d)/4,A=(u+y)/4,U=(p+g)/4;return _>x&&_>b?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=A/n):x>b?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=S/s,r=U/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=A/r,s=U/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-y)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wc=class extends ls{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(eo("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===As?Se:Nn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Qn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ga(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends wc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},_a=class extends Qn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ec=class extends Qn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ei=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=y;return}if(u!==y||l!==d||c!==f||h!==p){let g=1-a,m=l*d+c*f+h*p+u*y,v=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let b=Math.sqrt(_),S=Math.atan2(b,m*v);g=Math.sin(g*S)/b,a=Math.sin(a*S)/b}let x=a*v;if(l=l*g+d*x,c=c*g+f*x,h=h*g+p*x,u=u*g+y*x,g===1-a){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Bn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wl.copy(this).projectOnVector(t),this.sub(Wl)}reflect(t){return this.sub(Wl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Bn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wl=new L,zu=new Ei,Wi=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,li):li.fromBufferAttribute(r,o),li.applyMatrix4(t.matrixWorld),this.expandByPoint(li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ro.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ro.copy(n.boundingBox)),Ro.applyMatrix4(t.matrixWorld),this.union(Ro)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,li),li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xr),Co.subVectors(this.max,Xr),Xs.subVectors(t.a,Xr),qs.subVectors(t.b,Xr),Ys.subVectors(t.c,Xr),Ji.subVectors(qs,Xs),Qi.subVectors(Ys,qs),ys.subVectors(Xs,Ys);let e=[0,-Ji.z,Ji.y,0,-Qi.z,Qi.y,0,-ys.z,ys.y,Ji.z,0,-Ji.x,Qi.z,0,-Qi.x,ys.z,0,-ys.x,-Ji.y,Ji.x,0,-Qi.y,Qi.x,0,-ys.y,ys.x,0];return!Xl(e,Xs,qs,Ys,Co)||(e=[1,0,0,0,1,0,0,0,1],!Xl(e,Xs,qs,Ys,Co))?!1:(Po.crossVectors(Ji,Qi),e=[Po.x,Po.y,Po.z],Xl(e,Xs,qs,Ys,Co))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ni=[new L,new L,new L,new L,new L,new L,new L,new L],li=new L,Ro=new Wi,Xs=new L,qs=new L,Ys=new L,Ji=new L,Qi=new L,ys=new L,Xr=new L,Co=new L,Po=new L,vs=new L;function Xl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){vs.fromArray(i,r);let a=s.x*Math.abs(vs.x)+s.y*Math.abs(vs.y)+s.z*Math.abs(vs.z),l=t.dot(vs),c=e.dot(vs),h=n.dot(vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var mm=new Wi,qr=new L,ql=new L,Xi=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):mm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qr.subVectors(t,this.center);let e=qr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(qr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ql.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qr.copy(t.center).add(ql)),this.expandByPoint(qr.copy(t.center).sub(ql))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ki=new L,Yl=new L,Lo=new L,ji=new L,$l=new L,Io=new L,Kl=new L,io=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ki.copy(this.origin).addScaledVector(this.direction,e),ki.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Yl.copy(t).add(e).multiplyScalar(.5),Lo.copy(e).sub(t).normalize(),ji.copy(this.origin).sub(Yl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Lo),a=ji.dot(this.direction),l=-ji.dot(Lo),c=ji.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let y=1/h;u*=y,d*=y,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Yl).addScaledVector(Lo,d),f}intersectSphere(t,e){ki.subVectors(t.center,this.origin);let n=ki.dot(this.direction),s=ki.dot(ki)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ki)!==null}intersectTriangle(t,e,n,s,r){$l.subVectors(e,t),Io.subVectors(n,t),Kl.crossVectors($l,Io);let o=this.direction.dot(Kl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ji.subVectors(this.origin,t);let l=a*this.direction.dot(Io.crossVectors(ji,Io));if(l<0)return null;let c=a*this.direction.dot($l.cross(ji));if(c<0||l+c>o)return null;let h=-a*ji.dot(Kl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ce=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,p,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,p,y,g)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,p,y,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/$s.setFromMatrixColumn(t,0).length(),r=1/$s.setFromMatrixColumn(t,1).length(),o=1/$s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,y=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-y*c,e[9]=-a*l,e[2]=y-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,y=c*u;e[0]=d+y*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=y+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,y=c*u;e[0]=d-y*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=y-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,y=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,y=a*c;e[0]=l*h,e[4]=y-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-y*u}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,y=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gm,t,_m)}lookAt(t,e,n){let s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),ts.crossVectors(n,Wn),ts.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),ts.crossVectors(n,Wn)),ts.normalize(),Do.crossVectors(Wn,ts),s[0]=ts.x,s[4]=Do.x,s[8]=Wn.x,s[1]=ts.y,s[5]=Do.y,s[9]=Wn.y,s[2]=ts.z,s[6]=Do.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],y=n[6],g=n[10],m=n[14],v=n[3],_=n[7],x=n[11],b=n[15],S=s[0],A=s[4],U=s[8],M=s[12],E=s[1],V=s[5],Q=s[9],rt=s[13],k=s[2],H=s[6],j=s[10],O=s[14],B=s[3],q=s[7],it=s[11],et=s[15];return r[0]=o*S+a*E+l*k+c*B,r[4]=o*A+a*V+l*H+c*q,r[8]=o*U+a*Q+l*j+c*it,r[12]=o*M+a*rt+l*O+c*et,r[1]=h*S+u*E+d*k+f*B,r[5]=h*A+u*V+d*H+f*q,r[9]=h*U+u*Q+d*j+f*it,r[13]=h*M+u*rt+d*O+f*et,r[2]=p*S+y*E+g*k+m*B,r[6]=p*A+y*V+g*H+m*q,r[10]=p*U+y*Q+g*j+m*it,r[14]=p*M+y*rt+g*O+m*et,r[3]=v*S+_*E+x*k+b*B,r[7]=v*A+_*V+x*H+b*q,r[11]=v*U+_*Q+x*j+b*it,r[15]=v*M+_*rt+x*O+b*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],y=t[7],g=t[11],m=t[15];return p*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+y*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+g*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+m*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],y=t[13],g=t[14],m=t[15],v=u*g*c-y*d*c+y*l*f-a*g*f-u*l*m+a*d*m,_=p*d*c-h*g*c-p*l*f+o*g*f+h*l*m-o*d*m,x=h*y*c-p*u*c+p*a*f-o*y*f-h*a*m+o*u*m,b=p*u*l-h*y*l-p*a*d+o*y*d+h*a*g-o*u*g,S=e*v+n*_+s*x+r*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return t[0]=v*A,t[1]=(y*d*r-u*g*r-y*s*f+n*g*f+u*s*m-n*d*m)*A,t[2]=(a*g*r-y*l*r+y*s*c-n*g*c-a*s*m+n*l*m)*A,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*A,t[4]=_*A,t[5]=(h*g*r-p*d*r+p*s*f-e*g*f-h*s*m+e*d*m)*A,t[6]=(p*l*r-o*g*r-p*s*c+e*g*c+o*s*m-e*l*m)*A,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*A,t[8]=x*A,t[9]=(p*u*r-h*y*r-p*n*f+e*y*f+h*n*m-e*u*m)*A,t[10]=(o*y*r-p*a*r+p*n*c-e*y*c-o*n*m+e*a*m)*A,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*A,t[12]=b*A,t[13]=(h*y*s-p*u*s+p*n*d-e*y*d-h*n*g+e*u*g)*A,t[14]=(p*a*s-o*y*s-p*n*l+e*y*l+o*n*g-e*a*g)*A,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,y=o*h,g=o*u,m=a*u,v=l*c,_=l*h,x=l*u,b=n.x,S=n.y,A=n.z;return s[0]=(1-(y+m))*b,s[1]=(f+x)*b,s[2]=(p-_)*b,s[3]=0,s[4]=(f-x)*S,s[5]=(1-(d+m))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(p+_)*A,s[9]=(g-v)*A,s[10]=(1-(d+y))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=$s.set(s[0],s[1],s[2]).length(),o=$s.set(s[4],s[5],s[6]).length(),a=$s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ci.copy(this);let c=1/r,h=1/o,u=1/a;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=u,ci.elements[9]*=u,ci.elements[10]*=u,e.setFromRotationMatrix(ci),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Vi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,p;if(a===Vi)f=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===fa)f=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Vi){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*c,f=(n+s)*h,p,y;if(a===Vi)p=(o+r)*u,y=-2*u;else if(a===fa)p=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=y,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},$s=new L,ci=new ce,gm=new L(0,0,0),_m=new L(1,1,1),ts=new L,Do=new L,Wn=new L,Hu=new ce,Vu=new Ei,yr=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Bn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Bn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Bn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Bn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Bn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Bn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vu.setFromEuler(this),this.setFromQuaternion(Vu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yr.DEFAULT_ORDER="XYZ";var ya=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ym=0,Gu=new L,Ks=new Ei,Ui=new ce,No=new L,Yr=new L,vm=new L,xm=new Ei,Wu=new L(1,0,0),Xu=new L(0,1,0),qu=new L(0,0,1),Mm={type:"added"},bm={type:"removed"},dn=class i extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new yr,n=new Ei,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new ne}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.premultiply(Ks),this}rotateX(t){return this.rotateOnAxis(Wu,t)}rotateY(t){return this.rotateOnAxis(Xu,t)}rotateZ(t){return this.rotateOnAxis(qu,t)}translateOnAxis(t,e){return Gu.copy(t).applyQuaternion(this.quaternion),this.position.add(Gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wu,t)}translateY(t){return this.translateOnAxis(Xu,t)}translateZ(t){return this.translateOnAxis(qu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?No.copy(t):No.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(Yr,No,this.up):Ui.lookAt(No,Yr,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),Ks.setFromRotationMatrix(Ui),this.quaternion.premultiply(Ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Mm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bm)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ui),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,t,vm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,xm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};dn.DEFAULT_UP=new L(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hi=new L,Oi=new L,Zl=new L,Bi=new L,Zs=new L,Js=new L,Yu=new L,Jl=new L,Ql=new L,jl=new L,ko=!1,ss=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hi.subVectors(t,e),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hi.subVectors(s,e),Oi.subVectors(n,e),Zl.subVectors(t,e);let o=hi.dot(hi),a=hi.dot(Oi),l=hi.dot(Zl),c=Oi.dot(Oi),h=Oi.dot(Zl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getUV(t,e,n,s,r,o,a,l){return ko===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ko=!0),this.getInterpolation(t,e,n,s,r,o,a,l)}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bi.x),l.addScaledVector(o,Bi.y),l.addScaledVector(a,Bi.z),l)}static isFrontFacing(t,e,n,s){return hi.subVectors(n,e),Oi.subVectors(t,e),hi.cross(Oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),hi.cross(Oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return ko===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ko=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Zs.subVectors(s,n),Js.subVectors(r,n),Jl.subVectors(t,n);let l=Zs.dot(Jl),c=Js.dot(Jl);if(l<=0&&c<=0)return e.copy(n);Ql.subVectors(t,s);let h=Zs.dot(Ql),u=Js.dot(Ql);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Zs,o);jl.subVectors(t,r);let f=Zs.dot(jl),p=Js.dot(jl);if(p>=0&&f<=p)return e.copy(r);let y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Js,a);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Yu.subVectors(r,s),a=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(Yu,a);let m=1/(g+y+d);return o=y*m,a=d*m,e.copy(n).addScaledVector(Zs,o).addScaledVector(Js,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function tc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Me.workingColorSpace){if(t=hm(t,1),e=Bn(e,0,1),n=Bn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=tc(o,r,t+1/3),this.g=tc(o,r,t),this.b=tc(o,r,t-1/3)}return Me.toWorkingColorSpace(this,s),this}setStyle(t,e=Se){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Se){let n=Kd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fr(t.r),this.g=fr(t.g),this.b=fr(t.b),this}copyLinearToSRGB(t){return this.r=Vl(t.r),this.g=Vl(t.g),this.b=Vl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Se){return Me.fromWorkingColorSpace(bn.copy(this),t),Math.round(Bn(bn.r*255,0,255))*65536+Math.round(Bn(bn.g*255,0,255))*256+Math.round(Bn(bn.b*255,0,255))}getHexString(t=Se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.fromWorkingColorSpace(bn.copy(this),e);let n=bn.r,s=bn.g,r=bn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.fromWorkingColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=Se){Me.fromWorkingColorSpace(bn.copy(this),t);let e=bn.r,n=bn.g,s=bn.b;return t!==Se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(es),this.setHSL(es.h+t,es.s+e,es.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(es),t.getHSL(Uo);let n=zl(es.h,Uo.h,e),s=zl(es.s,Uo.s,e),r=zl(es.l,Uo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new pt;pt.NAMES=Kd;var Sm=0,Ti=class extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=os(),this.name="",this.type="Material",this.blending=dr,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pc,this.blendDst=mc,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=aa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gs,this.stencilZFail=Gs,this.stencilZPass=Gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==dr&&(n.blending=this.blending),this.side!==as&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pc&&(n.blendSrc=this.blendSrc),this.blendDst!==mc&&(n.blendDst=this.blendDst),this.blendEquation!==Ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==aa&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},di=class extends Ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ud,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var tn=new L,Oo=new wt,Ge=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=is,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Oo.fromBufferAttribute(this,e),Oo.applyMatrix3(t),this.setXY(e,Oo.x,Oo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Hi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hi(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hi(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hi(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array),r=be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xc&&(t.usage=this.usage),t}};var va=class extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var vr=class extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Yt=class extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}};var wm=0,Kn=new ce,ec=new dn,Qs=new L,Xn=new Wi,$r=new Wi,ln=new L,we=class i extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($d(t)?vr:va)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Kn.makeRotationFromQuaternion(t),this.applyMatrix4(Kn),this}rotateX(t){return Kn.makeRotationX(t),this.applyMatrix4(Kn),this}rotateY(t){return Kn.makeRotationY(t),this.applyMatrix4(Kn),this}rotateZ(t){return Kn.makeRotationZ(t),this.applyMatrix4(Kn),this}translate(t,e,n){return Kn.makeTranslation(t,e,n),this.applyMatrix4(Kn),this}scale(t,e,n){return Kn.makeScale(t,e,n),this.applyMatrix4(Kn),this}lookAt(t){return ec.lookAt(t),ec.updateMatrix(),this.applyMatrix4(ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Yt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];$r.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(Xn.min,$r.min),Xn.expandByPoint(ln),ln.addVectors(Xn.max,$r.max),Xn.expandByPoint(ln)):(Xn.expandByPoint($r.min),Xn.expandByPoint($r.max))}Xn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ln.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ln));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ln.fromBufferAttribute(a,c),l&&(Qs.fromBufferAttribute(t,c),ln.add(Qs)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let E=0;E<a;E++)c[E]=new L,h[E]=new L;let u=new L,d=new L,f=new L,p=new wt,y=new wt,g=new wt,m=new L,v=new L;function _(E,V,Q){u.fromArray(s,E*3),d.fromArray(s,V*3),f.fromArray(s,Q*3),p.fromArray(o,E*2),y.fromArray(o,V*2),g.fromArray(o,Q*2),d.sub(u),f.sub(u),y.sub(p),g.sub(p);let rt=1/(y.x*g.y-g.x*y.y);isFinite(rt)&&(m.copy(d).multiplyScalar(g.y).addScaledVector(f,-y.y).multiplyScalar(rt),v.copy(f).multiplyScalar(y.x).addScaledVector(d,-g.x).multiplyScalar(rt),c[E].add(m),c[V].add(m),c[Q].add(m),h[E].add(v),h[V].add(v),h[Q].add(v))}let x=this.groups;x.length===0&&(x=[{start:0,count:n.length}]);for(let E=0,V=x.length;E<V;++E){let Q=x[E],rt=Q.start,k=Q.count;for(let H=rt,j=rt+k;H<j;H+=3)_(n[H+0],n[H+1],n[H+2])}let b=new L,S=new L,A=new L,U=new L;function M(E){A.fromArray(r,E*3),U.copy(A);let V=c[E];b.copy(V),b.sub(A.multiplyScalar(A.dot(V))).normalize(),S.crossVectors(U,V);let rt=S.dot(h[E])<0?-1:1;l[E*4]=b.x,l[E*4+1]=b.y,l[E*4+2]=b.z,l[E*4+3]=rt}for(let E=0,V=x.length;E<V;++E){let Q=x[E],rt=Q.start,k=Q.count;for(let H=rt,j=rt+k;H<j;H+=3)M(n[H+0]),M(n[H+1]),M(n[H+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),y=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Ge(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$u=new ce,xs=new io,Bo=new Xi,Ku=new L,js=new L,tr=new L,er=new L,nc=new L,Fo=new L,zo=new wt,Ho=new wt,Vo=new wt,Zu=new L,Ju=new L,Qu=new L,Go=new L,Wo=new L,Xt=class extends dn{constructor(t=new we,e=new di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Fo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(nc.fromBufferAttribute(u,t),o?Fo.addScaledVector(nc,h):Fo.addScaledVector(nc.sub(e),h))}e.add(Fo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(r),xs.copy(t.ray).recast(t.near),!(Bo.containsPoint(xs.origin)===!1&&(xs.intersectSphere(Bo,Ku)===null||xs.origin.distanceToSquared(Ku)>(t.far-t.near)**2))&&($u.copy(r).invert(),xs.copy(t.ray).applyMatrix4($u),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=d.length;p<y;p++){let g=d[p],m=o[g.materialIndex],v=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let x=v,b=_;x<b;x+=3){let S=a.getX(x),A=a.getX(x+1),U=a.getX(x+2);s=Xo(this,m,t,n,c,h,u,S,A,U),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let v=a.getX(g),_=a.getX(g+1),x=a.getX(g+2);s=Xo(this,o,t,n,c,h,u,v,_,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=d.length;p<y;p++){let g=d[p],m=o[g.materialIndex],v=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let x=v,b=_;x<b;x+=3){let S=x,A=x+1,U=x+2;s=Xo(this,m,t,n,c,h,u,S,A,U),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let v=g,_=g+1,x=g+2;s=Xo(this,o,t,n,c,h,u,v,_,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Em(i,t,e,n,s,r,o,a){let l;if(t.side===wn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===as,a),l===null)return null;Wo.copy(a),Wo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Wo);return c<e.near||c>e.far?null:{distance:c,point:Wo.clone(),object:i}}function Xo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,js),i.getVertexPosition(l,tr),i.getVertexPosition(c,er);let h=Em(i,t,e,n,js,tr,er,Go);if(h){s&&(zo.fromBufferAttribute(s,a),Ho.fromBufferAttribute(s,l),Vo.fromBufferAttribute(s,c),h.uv=ss.getInterpolation(Go,js,tr,er,zo,Ho,Vo,new wt)),r&&(zo.fromBufferAttribute(r,a),Ho.fromBufferAttribute(r,l),Vo.fromBufferAttribute(r,c),h.uv1=ss.getInterpolation(Go,js,tr,er,zo,Ho,Vo,new wt),h.uv2=h.uv1),o&&(Zu.fromBufferAttribute(o,a),Ju.fromBufferAttribute(o,l),Qu.fromBufferAttribute(o,c),h.normal=ss.getInterpolation(Go,js,tr,er,Zu,Ju,Qu,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new L,materialIndex:0};ss.getNormal(js,tr,er,u.normal),h.face=u}return h}var jn=class i extends we{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2));function p(y,g,m,v,_,x,b,S,A,U,M){let E=x/A,V=b/U,Q=x/2,rt=b/2,k=S/2,H=A+1,j=U+1,O=0,B=0,q=new L;for(let it=0;it<j;it++){let et=it*V-rt;for(let at=0;at<H;at++){let G=at*E-Q;q[y]=G*v,q[g]=et*_,q[m]=k,c.push(q.x,q.y,q.z),q[y]=0,q[g]=0,q[m]=S>0?1:-1,h.push(q.x,q.y,q.z),u.push(at/A),u.push(1-it/U),O+=1}}for(let it=0;it<U;it++)for(let et=0;et<A;et++){let at=d+et+H*it,G=d+et+H*(it+1),tt=d+(et+1)+H*(it+1),ut=d+(et+1)+H*it;l.push(at,G,ut),l.push(G,tt,ut),B+=6}a.addGroup(f,B,M),f+=B,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function xr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function In(i){let t={};for(let e=0;e<i.length;e++){let n=xr(i[e]);for(let s in n)t[s]=n[s]}return t}function Tm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zd(i){return i.getRenderTarget()===null?i.outputColorSpace:Me.workingColorSpace}var Rr={clone:xr,merge:In},Am=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends Ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Am,this.fragmentShader=Rm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xr(t.uniforms),this.uniformsGroups=Tm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},xa=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Vi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cn=class extends xa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=bc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(oa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bc*2*Math.atan(Math.tan(oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(oa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},nr=-90,ir=1,Tc=class extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(nr,ir,t,e);s.layers=this.layers,this.add(s);let r=new cn(nr,ir,t,e);r.layers=this.layers,this.add(r);let o=new cn(nr,ir,t,e);o.layers=this.layers,this.add(o);let a=new cn(nr,ir,t,e);a.layers=this.layers,this.add(a);let l=new cn(nr,ir,t,e);l.layers=this.layers,this.add(l);let c=new cn(nr,ir,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ma=class extends Qn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:mr,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ac=class extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(eo("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===As?Se:Nn),this.texture=new Ma(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Zn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jn(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:Si});r.uniforms.tEquirect.value=e;let o=new Xt(s,r),a=e.minFilter;return e.minFilter===Gi&&(e.minFilter=Zn),new Tc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ic=new L,Cm=new L,Pm=new ne,zi=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ic.subVectors(n,e).cross(Cm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ic),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Pm.getNormalMatrix(t),s=this.coplanarPoint(ic).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ms=new Xi,qo=new L,so=class{constructor(t=new zi,e=new zi,n=new zi,s=new zi,r=new zi,o=new zi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],p=s[9],y=s[10],g=s[11],m=s[12],v=s[13],_=s[14],x=s[15];if(n[0].setComponents(l-r,d-c,g-f,x-m).normalize(),n[1].setComponents(l+r,d+c,g+f,x+m).normalize(),n[2].setComponents(l+o,d+h,g+p,x+v).normalize(),n[3].setComponents(l-o,d-h,g-p,x-v).normalize(),n[4].setComponents(l-a,d-u,g-y,x-_).normalize(),e===Vi)n[5].setComponents(l+a,d+u,g+y,x+_).normalize();else if(e===fa)n[5].setComponents(a,u,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(t){return Ms.center.set(0,0,0),Ms.radius=.7071067811865476,Ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(qo.x=s.normal.x>0?t.max.x:t.min.x,qo.y=s.normal.y>0?t.max.y:t.min.y,qo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Jd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Lm(i,t){let e=t.isWebGL2,n=new WeakMap;function s(c,h){let u=c.array,d=c.usage,f=u.byteLength,p=i.createBuffer();i.bindBuffer(h,p),i.bufferData(h,u,d),c.onUploadCallback();let y;if(u instanceof Float32Array)y=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)y=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)y=i.SHORT;else if(u instanceof Uint32Array)y=i.UNSIGNED_INT;else if(u instanceof Int32Array)y=i.INT;else if(u instanceof Int8Array)y=i.BYTE;else if(u instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:y,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,u){let d=h.array,f=h._updateRange,p=h.updateRanges;if(i.bindBuffer(u,c),f.count===-1&&p.length===0&&i.bufferSubData(u,0,d),p.length!==0){for(let y=0,g=p.length;y<g;y++){let m=p[y];e?i.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count):i.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}f.count!==-1&&(e?i.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):i.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var Rs=class i extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],y=[],g=[];for(let m=0;m<h;m++){let v=m*d-o;for(let _=0;_<c;_++){let x=_*u-r;p.push(x,-v,0),y.push(0,0,1),g.push(_/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let _=v+c*m,x=v+c*(m+1),b=v+1+c*(m+1),S=v+1+c*m;f.push(_,x,S),f.push(x,b,S)}this.setIndex(f),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(y,3)),this.setAttribute("uv",new Yt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Im=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dm=`#ifdef USE_ALPHAHASH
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
#endif`,Nm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Um=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Om=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bm=`#ifdef USE_AOMAP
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
#endif`,Fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zm=`#ifdef USE_BATCHING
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
#endif`,Hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xm=`#ifdef USE_IRIDESCENCE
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
#endif`,qm=`#ifdef USE_BUMPMAP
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
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,t0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,e0=`#define PI 3.141592653589793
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
} // validated`,n0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,i0=`vec3 transformedNormal = objectNormal;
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
#endif`,s0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,l0="gl_FragColor = linearToOutputTexel( gl_FragColor );",c0=`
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
}`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,d0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,v0=`#ifdef USE_GRADIENTMAP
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
}`,x0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,M0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,b0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w0=`uniform bool receiveShadow;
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
#endif`,E0=`#ifdef USE_ENVMAP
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
#endif`,T0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P0=`PhysicalMaterial material;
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
#endif`,L0=`struct PhysicalMaterial {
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
}`,I0=`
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
#endif`,D0=`#if defined( RE_IndirectDiffuse )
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
#endif`,N0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,B0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,F0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,V0=`#if defined( USE_POINTS_UV )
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
#endif`,G0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,q0=`#ifdef USE_MORPHNORMALS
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
#endif`,Y0=`#ifdef USE_MORPHTARGETS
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
#endif`,$0=`#ifdef USE_MORPHTARGETS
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
#endif`,K0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Z0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,J0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tg=`#ifdef USE_NORMALMAP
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
#endif`,eg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,og=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ag=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gg=`float getShadowMask() {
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
}`,_g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yg=`#ifdef USE_SKINNING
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
#endif`,vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xg=`#ifdef USE_SKINNING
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
#endif`,Mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Eg=`#ifdef USE_TRANSMISSION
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
#endif`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ig=`uniform sampler2D t2D;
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`#ifdef ENVMAP_TYPE_CUBE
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
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ug=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`#include <common>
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
}`,Bg=`#if DEPTH_PACKING == 3200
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
}`,Fg=`#define DISTANCE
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
}`,zg=`#define DISTANCE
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`uniform float scale;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,Xg=`#include <common>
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
}`,qg=`uniform vec3 diffuse;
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
}`,Yg=`#define LAMBERT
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
}`,$g=`#define LAMBERT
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
}`,Kg=`#define MATCAP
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
}`,Zg=`#define MATCAP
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
}`,Jg=`#define NORMAL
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
}`,Qg=`#define NORMAL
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
}`,jg=`#define PHONG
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
}`,t_=`#define PHONG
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
}`,e_=`#define STANDARD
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
}`,n_=`#define STANDARD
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
}`,i_=`#define TOON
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
}`,s_=`#define TOON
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
}`,r_=`uniform float size;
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
}`,o_=`uniform vec3 diffuse;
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
}`,a_=`#include <common>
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
}`,l_=`uniform vec3 color;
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
}`,c_=`uniform float rotation;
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
}`,h_=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Im,alphahash_pars_fragment:Dm,alphamap_fragment:Nm,alphamap_pars_fragment:km,alphatest_fragment:Um,alphatest_pars_fragment:Om,aomap_fragment:Bm,aomap_pars_fragment:Fm,batching_pars_vertex:zm,batching_vertex:Hm,begin_vertex:Vm,beginnormal_vertex:Gm,bsdfs:Wm,iridescence_fragment:Xm,bumpmap_pars_fragment:qm,clipping_planes_fragment:Ym,clipping_planes_pars_fragment:$m,clipping_planes_pars_vertex:Km,clipping_planes_vertex:Zm,color_fragment:Jm,color_pars_fragment:Qm,color_pars_vertex:jm,color_vertex:t0,common:e0,cube_uv_reflection_fragment:n0,defaultnormal_vertex:i0,displacementmap_pars_vertex:s0,displacementmap_vertex:r0,emissivemap_fragment:o0,emissivemap_pars_fragment:a0,colorspace_fragment:l0,colorspace_pars_fragment:c0,envmap_fragment:h0,envmap_common_pars_fragment:u0,envmap_pars_fragment:d0,envmap_pars_vertex:f0,envmap_physical_pars_fragment:E0,envmap_vertex:p0,fog_vertex:m0,fog_pars_vertex:g0,fog_fragment:_0,fog_pars_fragment:y0,gradientmap_pars_fragment:v0,lightmap_fragment:x0,lightmap_pars_fragment:M0,lights_lambert_fragment:b0,lights_lambert_pars_fragment:S0,lights_pars_begin:w0,lights_toon_fragment:T0,lights_toon_pars_fragment:A0,lights_phong_fragment:R0,lights_phong_pars_fragment:C0,lights_physical_fragment:P0,lights_physical_pars_fragment:L0,lights_fragment_begin:I0,lights_fragment_maps:D0,lights_fragment_end:N0,logdepthbuf_fragment:k0,logdepthbuf_pars_fragment:U0,logdepthbuf_pars_vertex:O0,logdepthbuf_vertex:B0,map_fragment:F0,map_pars_fragment:z0,map_particle_fragment:H0,map_particle_pars_fragment:V0,metalnessmap_fragment:G0,metalnessmap_pars_fragment:W0,morphcolor_vertex:X0,morphnormal_vertex:q0,morphtarget_pars_vertex:Y0,morphtarget_vertex:$0,normal_fragment_begin:K0,normal_fragment_maps:Z0,normal_pars_fragment:J0,normal_pars_vertex:Q0,normal_vertex:j0,normalmap_pars_fragment:tg,clearcoat_normal_fragment_begin:eg,clearcoat_normal_fragment_maps:ng,clearcoat_pars_fragment:ig,iridescence_pars_fragment:sg,opaque_fragment:rg,packing:og,premultiplied_alpha_fragment:ag,project_vertex:lg,dithering_fragment:cg,dithering_pars_fragment:hg,roughnessmap_fragment:ug,roughnessmap_pars_fragment:dg,shadowmap_pars_fragment:fg,shadowmap_pars_vertex:pg,shadowmap_vertex:mg,shadowmask_pars_fragment:gg,skinbase_vertex:_g,skinning_pars_vertex:yg,skinning_vertex:vg,skinnormal_vertex:xg,specularmap_fragment:Mg,specularmap_pars_fragment:bg,tonemapping_fragment:Sg,tonemapping_pars_fragment:wg,transmission_fragment:Eg,transmission_pars_fragment:Tg,uv_pars_fragment:Ag,uv_pars_vertex:Rg,uv_vertex:Cg,worldpos_vertex:Pg,background_vert:Lg,background_frag:Ig,backgroundCube_vert:Dg,backgroundCube_frag:Ng,cube_vert:kg,cube_frag:Ug,depth_vert:Og,depth_frag:Bg,distanceRGBA_vert:Fg,distanceRGBA_frag:zg,equirect_vert:Hg,equirect_frag:Vg,linedashed_vert:Gg,linedashed_frag:Wg,meshbasic_vert:Xg,meshbasic_frag:qg,meshlambert_vert:Yg,meshlambert_frag:$g,meshmatcap_vert:Kg,meshmatcap_frag:Zg,meshnormal_vert:Jg,meshnormal_frag:Qg,meshphong_vert:jg,meshphong_frag:t_,meshphysical_vert:e_,meshphysical_frag:n_,meshtoon_vert:i_,meshtoon_frag:s_,points_vert:r_,points_frag:o_,shadow_vert:a_,shadow_frag:l_,sprite_vert:c_,sprite_frag:h_},ft={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},bi={basic:{uniforms:In([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:In([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new pt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:In([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:In([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:In([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new pt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:In([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:In([ft.points,ft.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:In([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:In([ft.common,ft.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:In([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:In([ft.sprite,ft.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:In([ft.common,ft.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:In([ft.lights,ft.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};bi.physical={uniforms:In([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var Yo={r:0,b:0,g:0};function u_(i,t,e,n,s,r,o){let a=new pt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function p(g,m){let v=!1,_=m.isScene===!0?m.background:null;_&&_.isTexture&&(_=(m.backgroundBlurriness>0?e:t).get(_)),_===null?y(a,l):_&&_.isColor&&(y(_,1),v=!0);let x=i.xr.getEnvironmentBlendMode();x==="additive"?n.buffers.color.setClear(0,0,0,1,o):x==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Ba)?(h===void 0&&(h=new Xt(new jn(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:xr(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=Me.getTransfer(_.colorSpace)!==De,(u!==_||d!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Xt(new Rs(2,2),new Ne({name:"BackgroundMaterial",uniforms:xr(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=Me.getTransfer(_.colorSpace)!==De,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function y(g,m){g.getRGB(Yo,Zd(i)),n.buffers.color.setClear(Yo.r,Yo.g,Yo.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(g,m=1){a.set(g),l=m,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,y(a,l)},render:p}}function d_(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=g(null),c=l,h=!1;function u(k,H,j,O,B){let q=!1;if(o){let it=y(O,j,H);c!==it&&(c=it,f(c.object)),q=m(k,O,j,B),q&&v(k,O,j,B)}else{let it=H.wireframe===!0;(c.geometry!==O.id||c.program!==j.id||c.wireframe!==it)&&(c.geometry=O.id,c.program=j.id,c.wireframe=it,q=!0)}B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(q||h)&&(h=!1,U(k,H,j,O),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function f(k){return n.isWebGL2?i.bindVertexArray(k):r.bindVertexArrayOES(k)}function p(k){return n.isWebGL2?i.deleteVertexArray(k):r.deleteVertexArrayOES(k)}function y(k,H,j){let O=j.wireframe===!0,B=a[k.id];B===void 0&&(B={},a[k.id]=B);let q=B[H.id];q===void 0&&(q={},B[H.id]=q);let it=q[O];return it===void 0&&(it=g(d()),q[O]=it),it}function g(k){let H=[],j=[],O=[];for(let B=0;B<s;B++)H[B]=0,j[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:j,attributeDivisors:O,object:k,attributes:{},index:null}}function m(k,H,j,O){let B=c.attributes,q=H.attributes,it=0,et=j.getAttributes();for(let at in et)if(et[at].location>=0){let tt=B[at],ut=q[at];if(ut===void 0&&(at==="instanceMatrix"&&k.instanceMatrix&&(ut=k.instanceMatrix),at==="instanceColor"&&k.instanceColor&&(ut=k.instanceColor)),tt===void 0||tt.attribute!==ut||ut&&tt.data!==ut.data)return!0;it++}return c.attributesNum!==it||c.index!==O}function v(k,H,j,O){let B={},q=H.attributes,it=0,et=j.getAttributes();for(let at in et)if(et[at].location>=0){let tt=q[at];tt===void 0&&(at==="instanceMatrix"&&k.instanceMatrix&&(tt=k.instanceMatrix),at==="instanceColor"&&k.instanceColor&&(tt=k.instanceColor));let ut={};ut.attribute=tt,tt&&tt.data&&(ut.data=tt.data),B[at]=ut,it++}c.attributes=B,c.attributesNum=it,c.index=O}function _(){let k=c.newAttributes;for(let H=0,j=k.length;H<j;H++)k[H]=0}function x(k){b(k,0)}function b(k,H){let j=c.newAttributes,O=c.enabledAttributes,B=c.attributeDivisors;j[k]=1,O[k]===0&&(i.enableVertexAttribArray(k),O[k]=1),B[k]!==H&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](k,H),B[k]=H)}function S(){let k=c.newAttributes,H=c.enabledAttributes;for(let j=0,O=H.length;j<O;j++)H[j]!==k[j]&&(i.disableVertexAttribArray(j),H[j]=0)}function A(k,H,j,O,B,q,it){it===!0?i.vertexAttribIPointer(k,H,j,B,q):i.vertexAttribPointer(k,H,j,O,B,q)}function U(k,H,j,O){if(n.isWebGL2===!1&&(k.isInstancedMesh||O.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let B=O.attributes,q=j.getAttributes(),it=H.defaultAttributeValues;for(let et in q){let at=q[et];if(at.location>=0){let G=B[et];if(G===void 0&&(et==="instanceMatrix"&&k.instanceMatrix&&(G=k.instanceMatrix),et==="instanceColor"&&k.instanceColor&&(G=k.instanceColor)),G!==void 0){let tt=G.normalized,ut=G.itemSize,mt=e.get(G);if(mt===void 0)continue;let vt=mt.buffer,At=mt.type,Dt=mt.bytesPerElement,Lt=n.isWebGL2===!0&&(At===i.INT||At===i.UNSIGNED_INT||G.gpuType===Bd);if(G.isInterleavedBufferAttribute){let Vt=G.data,W=Vt.stride,rn=G.offset;if(Vt.isInstancedInterleavedBuffer){for(let Nt=0;Nt<at.locationSize;Nt++)b(at.location+Nt,Vt.meshPerAttribute);k.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Vt.meshPerAttribute*Vt.count)}else for(let Nt=0;Nt<at.locationSize;Nt++)x(at.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,vt);for(let Nt=0;Nt<at.locationSize;Nt++)A(at.location+Nt,ut/at.locationSize,At,tt,W*Dt,(rn+ut/at.locationSize*Nt)*Dt,Lt)}else{if(G.isInstancedBufferAttribute){for(let Vt=0;Vt<at.locationSize;Vt++)b(at.location+Vt,G.meshPerAttribute);k.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Vt=0;Vt<at.locationSize;Vt++)x(at.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,vt);for(let Vt=0;Vt<at.locationSize;Vt++)A(at.location+Vt,ut/at.locationSize,At,tt,ut*Dt,ut/at.locationSize*Vt*Dt,Lt)}}else if(it!==void 0){let tt=it[et];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(at.location,tt);break;case 3:i.vertexAttrib3fv(at.location,tt);break;case 4:i.vertexAttrib4fv(at.location,tt);break;default:i.vertexAttrib1fv(at.location,tt)}}}}S()}function M(){Q();for(let k in a){let H=a[k];for(let j in H){let O=H[j];for(let B in O)p(O[B].object),delete O[B];delete H[j]}delete a[k]}}function E(k){if(a[k.id]===void 0)return;let H=a[k.id];for(let j in H){let O=H[j];for(let B in O)p(O[B].object),delete O[B];delete H[j]}delete a[k.id]}function V(k){for(let H in a){let j=a[H];if(j[k.id]===void 0)continue;let O=j[k.id];for(let B in O)p(O[B].object),delete O[B];delete j[k.id]}}function Q(){rt(),h=!0,c!==l&&(c=l,f(c.object))}function rt(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:Q,resetDefaultState:rt,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfProgram:V,initAttributes:_,enableAttribute:x,disableUnusedAttributes:S}}function f_(i,t,e,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,d){if(d===0)return;let f,p;if(s)f=i,p="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),p="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[p](r,h,u,d),e.update(u,r,d)}function c(h,u,d){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<d;p++)this.render(h[p],u[p]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let p=0;for(let y=0;y<d;y++)p+=u[y];e.update(p,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function p_(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,x=o||t.has("OES_texture_float"),b=_&&x,S=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:y,maxVertexUniforms:g,maxVaryings:m,maxFragmentUniforms:v,vertexTextures:_,floatFragmentTextures:x,floatVertexTextures:b,maxSamples:S}}function m_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new zi,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,_=v*4,x=m.clippingState||null;l.value=x,x=h(p,d,_,f);for(let b=0;b!==_;++b)x[b]=e[b];m.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let m=f+y*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,x=f;_!==y;++_,x+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function g_(i){let t=new WeakMap;function e(o,a){return a===gc?o.mapping=mr:a===_c&&(o.mapping=gr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===gc||a===_c)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ac(l.height/2);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Mr=class extends xa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hr=4,ju=[.125,.215,.35,.446,.526,.582],ws=20,sc=new Mr,td=new pt,rc=null,oc=0,ac=0,bs=(1+Math.sqrt(5))/2,sr=1/bs,ed=[new L(1,1,1),new L(-1,1,1),new L(1,1,-1),new L(-1,1,-1),new L(0,bs,sr),new L(0,bs,-sr),new L(sr,0,bs),new L(-sr,0,bs),new L(bs,sr,0),new L(-bs,sr,0)],br=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){rc=this._renderer.getRenderTarget(),oc=this._renderer.getActiveCubeFace(),ac=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(rc,oc,ac),t.scissorTest=!1,$o(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===mr||t.mapping===gr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),rc=this._renderer.getRenderTarget(),oc=this._renderer.getActiveCubeFace(),ac=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Zn,minFilter:Zn,generateMipmaps:!1,type:Fn,format:ui,colorSpace:Jn,depthBuffer:!1},s=nd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nd(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=__(r)),this._blurMaterial=y_(r,t,e)}return s}_compileMaterial(t){let e=new Xt(this._lodPlanes[0],t);this._renderer.compile(e,sc)}_sceneToCubeUV(t,e,n,s){let a=new cn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(td),h.toneMapping=wi,h.autoClear=!1;let f=new di({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),p=new Xt(new jn,f),y=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,y=!0):(f.color.copy(td),y=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):v===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let _=this._cubeSize;$o(s,v*_,m>2?_:0,_,_),h.setRenderTarget(s),y&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===mr||t.mapping===gr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=id());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Xt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;$o(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,sc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ed[(s-1)%ed.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Xt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ws-1),y=r/p,g=isFinite(r)?1+Math.floor(h*y):ws;g>ws&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ws}`);let m=[],v=0;for(let A=0;A<ws;++A){let U=A/y,M=Math.exp(-U*U/2);m.push(M),A===0?v+=M:A<g&&(v+=2*M)}for(let A=0;A<m.length;A++)m[A]=m[A]/v;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=p,d.mipInt.value=_-n;let x=this._sizeLods[s],b=3*x*(s>_-hr?s-_+hr:0),S=4*(this._cubeSize-x);$o(e,b,S,3*x,2*x),l.setRenderTarget(e),l.render(u,sc)}};function __(i){let t=[],e=[],n=[],s=i,r=i-hr+1+ju.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-hr?l=ju[o-i+hr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,y=3,g=2,m=1,v=new Float32Array(y*p*f),_=new Float32Array(g*p*f),x=new Float32Array(m*p*f);for(let S=0;S<f;S++){let A=S%3*2/3-1,U=S>2?0:-1,M=[A,U,0,A+2/3,U,0,A+2/3,U+1,0,A,U,0,A+2/3,U+1,0,A,U+1,0];v.set(M,y*p*S),_.set(d,g*p*S);let E=[S,S,S,S,S,S];x.set(E,m*p*S)}let b=new we;b.setAttribute("position",new Ge(v,y)),b.setAttribute("uv",new Ge(_,g)),b.setAttribute("faceIndex",new Ge(x,m)),t.push(b),s>hr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function nd(i,t,e){let n=new un(i,t,e);return n.texture.mapping=Ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $o(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function y_(i,t,e){let n=new Float32Array(ws),s=new L(0,1,0);return new Ne({name:"SphericalGaussianBlur",defines:{n:ws,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sh(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function id(){return new Ne({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sh(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function sd(){return new Ne({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function sh(){return`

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
	`}function v_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===gc||l===_c,h=l===mr||l===gr;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new br(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new br(i));let d=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function x_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function M_(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);for(let p in d.morphAttributes){let y=d.morphAttributes[p];for(let g=0,m=y.length;g<m;g++)t.remove(y[g])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)t.update(d[p],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let p in f){let y=f[p];for(let g=0,m=y.length;g<m;g++)t.update(y[g],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,p=u.attributes.position,y=0;if(f!==null){let v=f.array;y=f.version;for(let _=0,x=v.length;_<x;_+=3){let b=v[_+0],S=v[_+1],A=v[_+2];d.push(b,S,S,A,A,b)}}else if(p!==void 0){let v=p.array;y=p.version;for(let _=0,x=v.length/3-1;_<x;_+=3){let b=_+0,S=_+1,A=_+2;d.push(b,S,S,A,A,b)}}else return;let g=new($d(d)?vr:va)(d,1);g.version=y;let m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function b_(i,t,e,n){let s=n.isWebGL2,r;function o(f){r=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function h(f,p){i.drawElements(r,p,a,f*l),e.update(p,r,1)}function u(f,p,y){if(y===0)return;let g,m;if(s)g=i,m="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[m](r,p,a,f*l,y),e.update(p,r,y)}function d(f,p,y){if(y===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<y;m++)this.render(f[m]/l,p[m]);else{g.multiDrawElementsWEBGL(r,p,0,a,f,0,y);let m=0;for(let v=0;v<y;v++)m+=p[v];e.update(m,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function S_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function w_(i,t){return i[0]-t[0]}function E_(i,t){return Math.abs(t[1])-Math.abs(i[1])}function T_(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new Ue,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,p=f!==void 0?f.length:0,y=r.get(h);if(y===void 0||y.count!==p){let k=function(){Q.dispose(),r.delete(h),h.removeEventListener("dispose",k)};y!==void 0&&y.texture.dispose();let v=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,x=h.morphAttributes.color!==void 0,b=h.morphAttributes.position||[],S=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],U=0;v===!0&&(U=1),_===!0&&(U=2),x===!0&&(U=3);let M=h.attributes.position.count*U,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let V=new Float32Array(M*E*4*p),Q=new _a(V,M,E,p);Q.type=is,Q.needsUpdate=!0;let rt=U*4;for(let H=0;H<p;H++){let j=b[H],O=S[H],B=A[H],q=M*E*4*H;for(let it=0;it<j.count;it++){let et=it*rt;v===!0&&(o.fromBufferAttribute(j,it),V[q+et+0]=o.x,V[q+et+1]=o.y,V[q+et+2]=o.z,V[q+et+3]=0),_===!0&&(o.fromBufferAttribute(O,it),V[q+et+4]=o.x,V[q+et+5]=o.y,V[q+et+6]=o.z,V[q+et+7]=0),x===!0&&(o.fromBufferAttribute(B,it),V[q+et+8]=o.x,V[q+et+9]=o.y,V[q+et+10]=o.z,V[q+et+11]=B.itemSize===4?o.w:1)}}y={count:p,texture:Q,size:new wt(M,E)},r.set(h,y),h.addEventListener("dispose",k)}let g=0;for(let v=0;v<d.length;v++)g+=d[v];let m=h.morphTargetsRelative?1:1-g;u.getUniforms().setValue(i,"morphTargetBaseInfluence",m),u.getUniforms().setValue(i,"morphTargetInfluences",d),u.getUniforms().setValue(i,"morphTargetsTexture",y.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",y.size)}else{let f=d===void 0?0:d.length,p=n[h.id];if(p===void 0||p.length!==f){p=[];for(let _=0;_<f;_++)p[_]=[_,0];n[h.id]=p}for(let _=0;_<f;_++){let x=p[_];x[0]=_,x[1]=d[_]}p.sort(E_);for(let _=0;_<8;_++)_<f&&p[_][1]?(a[_][0]=p[_][0],a[_][1]=p[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(w_);let y=h.morphAttributes.position,g=h.morphAttributes.normal,m=0;for(let _=0;_<8;_++){let x=a[_],b=x[0],S=x[1];b!==Number.MAX_SAFE_INTEGER&&S?(y&&h.getAttribute("morphTarget"+_)!==y[b]&&h.setAttribute("morphTarget"+_,y[b]),g&&h.getAttribute("morphNormal"+_)!==g[b]&&h.setAttribute("morphNormal"+_,g[b]),s[_]=S,m+=S):(y&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),g&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}let v=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",v),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function A_(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var ba=class extends Qn{constructor(t,e,n,s,r,o,a,l,c,h){if(h=h!==void 0?h:Ts,h!==Ts&&h!==_r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ts&&(n=ns),n===void 0&&h===_r&&(n=Es),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ye,this.minFilter=l!==void 0?l:Ye,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Qd=new Qn,jd=new ba(1,1);jd.compareFunction=Yd;var tf=new _a,ef=new Ec,nf=new Ma,rd=[],od=[],ad=new Float32Array(16),ld=new Float32Array(9),cd=new Float32Array(4);function Cr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=rd[s];if(r===void 0&&(r=new Float32Array(s),rd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function en(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function za(i,t){let e=od[t];e===void 0&&(e=new Int32Array(t),od[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function R_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2fv(this.addr,t),nn(e,t)}}function P_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;i.uniform3fv(this.addr,t),nn(e,t)}}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4fv(this.addr,t),nn(e,t)}}function I_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;cd.set(n),i.uniformMatrix2fv(this.addr,!1,cd),nn(e,n)}}function D_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;ld.set(n),i.uniformMatrix3fv(this.addr,!1,ld),nn(e,n)}}function N_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;ad.set(n),i.uniformMatrix4fv(this.addr,!1,ad),nn(e,n)}}function k_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function U_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2iv(this.addr,t),nn(e,t)}}function O_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3iv(this.addr,t),nn(e,t)}}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4iv(this.addr,t),nn(e,t)}}function F_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2uiv(this.addr,t),nn(e,t)}}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3uiv(this.addr,t),nn(e,t)}}function V_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4uiv(this.addr,t),nn(e,t)}}function G_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?jd:Qd;e.setTexture2D(t||r,s)}function W_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ef,s)}function X_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||nf,s)}function q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||tf,s)}function Y_(i){switch(i){case 5126:return R_;case 35664:return C_;case 35665:return P_;case 35666:return L_;case 35674:return I_;case 35675:return D_;case 35676:return N_;case 5124:case 35670:return k_;case 35667:case 35671:return U_;case 35668:case 35672:return O_;case 35669:case 35673:return B_;case 5125:return F_;case 36294:return z_;case 36295:return H_;case 36296:return V_;case 35678:case 36198:case 36298:case 36306:case 35682:return G_;case 35679:case 36299:case 36307:return W_;case 35680:case 36300:case 36308:case 36293:return X_;case 36289:case 36303:case 36311:case 36292:return q_}}function $_(i,t){i.uniform1fv(this.addr,t)}function K_(i,t){let e=Cr(t,this.size,2);i.uniform2fv(this.addr,e)}function Z_(i,t){let e=Cr(t,this.size,3);i.uniform3fv(this.addr,e)}function J_(i,t){let e=Cr(t,this.size,4);i.uniform4fv(this.addr,e)}function Q_(i,t){let e=Cr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function j_(i,t){let e=Cr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ty(i,t){let e=Cr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ey(i,t){i.uniform1iv(this.addr,t)}function ny(i,t){i.uniform2iv(this.addr,t)}function iy(i,t){i.uniform3iv(this.addr,t)}function sy(i,t){i.uniform4iv(this.addr,t)}function ry(i,t){i.uniform1uiv(this.addr,t)}function oy(i,t){i.uniform2uiv(this.addr,t)}function ay(i,t){i.uniform3uiv(this.addr,t)}function ly(i,t){i.uniform4uiv(this.addr,t)}function cy(i,t,e){let n=this.cache,s=t.length,r=za(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Qd,r[o])}function hy(i,t,e){let n=this.cache,s=t.length,r=za(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ef,r[o])}function uy(i,t,e){let n=this.cache,s=t.length,r=za(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||nf,r[o])}function dy(i,t,e){let n=this.cache,s=t.length,r=za(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||tf,r[o])}function fy(i){switch(i){case 5126:return $_;case 35664:return K_;case 35665:return Z_;case 35666:return J_;case 35674:return Q_;case 35675:return j_;case 35676:return ty;case 5124:case 35670:return ey;case 35667:case 35671:return ny;case 35668:case 35672:return iy;case 35669:case 35673:return sy;case 5125:return ry;case 36294:return oy;case 36295:return ay;case 36296:return ly;case 35678:case 36198:case 36298:case 36306:case 35682:return cy;case 35679:case 36299:case 36307:return hy;case 35680:case 36300:case 36308:case 36293:return uy;case 36289:case 36303:case 36311:case 36292:return dy}}var Rc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Y_(e.type)}},Cc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fy(e.type)}},Pc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},lc=/(\w+)(\])?(\[|\.)?/g;function hd(i,t){i.seq.push(t),i.map[t.id]=t}function py(i,t,e){let n=i.name,s=n.length;for(lc.lastIndex=0;;){let r=lc.exec(n),o=lc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){hd(e,c===void 0?new Rc(a,i,t):new Cc(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Pc(a),hd(e,u)),e=u}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);py(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function ud(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var my=37297,gy=0;function _y(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function yy(i){let t=Me.getPrimaries(Me.workingColorSpace),e=Me.getPrimaries(i),n;switch(t===e?n="":t===da&&e===ua?n="LinearDisplayP3ToLinearSRGB":t===ua&&e===da&&(n="LinearSRGBToLinearDisplayP3"),i){case Jn:case Fa:return[n,"LinearTransferOETF"];case Se:case ih:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function dd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+_y(i.getShaderSource(t),o)}else return s}function vy(i,t){let e=yy(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function xy(i,t){let e;switch(t){case Fp:e="Linear";break;case zp:e="Reinhard";break;case Hp:e="OptimizedCineon";break;case Vp:e="ACESFilmic";break;case Wp:e="AgX";break;case Gp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function My(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ur).join(`
`)}function by(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ur).join(`
`)}function Sy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function wy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ur(i){return i!==""}function fd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ey=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lc(i){return i.replace(Ey,Ay)}var Ty=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Ay(i,t){let e=Kt[t];if(e===void 0){let n=Ty.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Lc(e)}var Ry=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function md(i){return i.replace(Ry,Cy)}function Cy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gd(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Py(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===kd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===eh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Fi&&(t="SHADOWMAP_TYPE_VSM"),t}function Ly(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case mr:case gr:t="ENVMAP_TYPE_CUBE";break;case Ba:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Iy(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case gr:t="ENVMAP_MODE_REFRACTION";break}return t}function Dy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ud:t="ENVMAP_BLENDING_MULTIPLY";break;case Op:t="ENVMAP_BLENDING_MIX";break;case Bp:t="ENVMAP_BLENDING_ADD";break}return t}function Ny(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function ky(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Py(e),c=Ly(e),h=Iy(e),u=Dy(e),d=Ny(e),f=e.isWebGL2?"":My(e),p=by(e),y=Sy(r),g=s.createProgram(),m,v,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(ur).join(`
`),m.length>0&&(m+=`
`),v=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(ur).join(`
`),v.length>0&&(v+=`
`)):(m=[gd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ur).join(`
`),v=[f,gd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?Kt.tonemapping_pars_fragment:"",e.toneMapping!==wi?xy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,vy("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ur).join(`
`)),o=Lc(o),o=fd(o,e),o=pd(o,e),a=Lc(a),a=fd(a,e),a=pd(a,e),o=md(o),a=md(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,v=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let x=_+m+o,b=_+v+a,S=ud(s,s.VERTEX_SHADER,x),A=ud(s,s.FRAGMENT_SHADER,b);s.attachShader(g,S),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function U(Q){if(i.debug.checkShaderErrors){let rt=s.getProgramInfoLog(g).trim(),k=s.getShaderInfoLog(S).trim(),H=s.getShaderInfoLog(A).trim(),j=!0,O=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,A);else{let B=dd(s,S,"vertex"),q=dd(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Program Info Log: `+rt+`
`+B+`
`+q)}else rt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",rt):(k===""||H==="")&&(O=!1);O&&(Q.diagnostics={runnable:j,programLog:rt,vertexShader:{log:k,prefix:m},fragmentShader:{log:H,prefix:v}})}s.deleteShader(S),s.deleteShader(A),M=new pr(s,g),E=wy(s,g)}let M;this.getUniforms=function(){return M===void 0&&U(this),M};let E;this.getAttributes=function(){return E===void 0&&U(this),E};let V=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=s.getProgramParameter(g,my)),V},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gy++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=A,this}var Uy=0,Ic=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Dc(t),e.set(t,n)),n}},Dc=class{constructor(t){this.id=Uy++,this.code=t,this.usedTimes=0}};function Oy(i,t,e,n,s,r,o){let a=new ya,l=new Ic,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return M===0?"uv":`uv${M}`}function g(M,E,V,Q,rt){let k=Q.fog,H=rt.geometry,j=M.isMeshStandardMaterial?Q.environment:null,O=(M.isMeshStandardMaterial?e:t).get(M.envMap||j),B=O&&O.mapping===Ba?O.image.height:null,q=p[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let it=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,et=it!==void 0?it.length:0,at=0;H.morphAttributes.position!==void 0&&(at=1),H.morphAttributes.normal!==void 0&&(at=2),H.morphAttributes.color!==void 0&&(at=3);let G,tt,ut,mt;if(q){let Cn=bi[q];G=Cn.vertexShader,tt=Cn.fragmentShader}else G=M.vertexShader,tt=M.fragmentShader,l.update(M),ut=l.getVertexShaderID(M),mt=l.getFragmentShaderID(M);let vt=i.getRenderTarget(),At=rt.isInstancedMesh===!0,Dt=rt.isBatchedMesh===!0,Lt=!!M.map,Vt=!!M.matcap,W=!!O,rn=!!M.aoMap,Nt=!!M.lightMap,Gt=!!M.bumpMap,Tt=!!M.normalMap,He=!!M.displacementMap,Jt=!!M.emissiveMap,P=!!M.metalnessMap,w=!!M.roughnessMap,Y=M.anisotropy>0,ct=M.clearcoat>0,ot=M.iridescence>0,ht=M.sheen>0,Rt=M.transmission>0,yt=Y&&!!M.anisotropyMap,bt=ct&&!!M.clearcoatMap,Ot=ct&&!!M.clearcoatNormalMap,Qt=ct&&!!M.clearcoatRoughnessMap,st=ot&&!!M.iridescenceMap,xe=ot&&!!M.iridescenceThicknessMap,se=ht&&!!M.sheenColorMap,Ht=ht&&!!M.sheenRoughnessMap,It=!!M.specularMap,St=!!M.specularColorMap,$t=!!M.specularIntensityMap,ye=Rt&&!!M.transmissionMap,Xe=Rt&&!!M.thicknessMap,te=!!M.gradientMap,dt=!!M.alphaMap,N=M.alphaTest>0,gt=!!M.alphaHash,_t=!!M.extensions,Bt=!!H.attributes.uv1,kt=!!H.attributes.uv2,Re=!!H.attributes.uv3,Ce=wi;return M.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(Ce=i.toneMapping),{isWebGL2:h,shaderID:q,shaderType:M.type,shaderName:M.name,vertexShader:G,fragmentShader:tt,defines:M.defines,customVertexShaderID:ut,customFragmentShaderID:mt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Dt,instancing:At,instancingColor:At&&rt.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:vt===null?i.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:Jn,map:Lt,matcap:Vt,envMap:W,envMapMode:W&&O.mapping,envMapCubeUVHeight:B,aoMap:rn,lightMap:Nt,bumpMap:Gt,normalMap:Tt,displacementMap:d&&He,emissiveMap:Jt,normalMapObjectSpace:Tt&&M.normalMapType===nm,normalMapTangentSpace:Tt&&M.normalMapType===qd,metalnessMap:P,roughnessMap:w,anisotropy:Y,anisotropyMap:yt,clearcoat:ct,clearcoatMap:bt,clearcoatNormalMap:Ot,clearcoatRoughnessMap:Qt,iridescence:ot,iridescenceMap:st,iridescenceThicknessMap:xe,sheen:ht,sheenColorMap:se,sheenRoughnessMap:Ht,specularMap:It,specularColorMap:St,specularIntensityMap:$t,transmission:Rt,transmissionMap:ye,thicknessMap:Xe,gradientMap:te,opaque:M.transparent===!1&&M.blending===dr,alphaMap:dt,alphaTest:N,alphaHash:gt,combine:M.combine,mapUv:Lt&&y(M.map.channel),aoMapUv:rn&&y(M.aoMap.channel),lightMapUv:Nt&&y(M.lightMap.channel),bumpMapUv:Gt&&y(M.bumpMap.channel),normalMapUv:Tt&&y(M.normalMap.channel),displacementMapUv:He&&y(M.displacementMap.channel),emissiveMapUv:Jt&&y(M.emissiveMap.channel),metalnessMapUv:P&&y(M.metalnessMap.channel),roughnessMapUv:w&&y(M.roughnessMap.channel),anisotropyMapUv:yt&&y(M.anisotropyMap.channel),clearcoatMapUv:bt&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:Ot&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Qt&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:se&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&y(M.sheenRoughnessMap.channel),specularMapUv:It&&y(M.specularMap.channel),specularColorMapUv:St&&y(M.specularColorMap.channel),specularIntensityMapUv:$t&&y(M.specularIntensityMap.channel),transmissionMapUv:ye&&y(M.transmissionMap.channel),thicknessMapUv:Xe&&y(M.thicknessMap.channel),alphaMapUv:dt&&y(M.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Tt||Y),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,vertexUv1s:Bt,vertexUv2s:kt,vertexUv3s:Re,pointsUvs:rt.isPoints===!0&&!!H.attributes.uv&&(Lt||dt),fog:!!k,useFog:M.fog===!0,fogExp2:k&&k.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:rt.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:at,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ce,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Lt&&M.map.isVideoTexture===!0&&Me.getTransfer(M.map.colorSpace)===De,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===hn,flipSided:M.side===wn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:_t&&M.extensions.derivatives===!0,extensionFragDepth:_t&&M.extensions.fragDepth===!0,extensionDrawBuffers:_t&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:_t&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:_t&&M.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function m(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let V in M.defines)E.push(V),E.push(M.defines[V]);return M.isRawShaderMaterial===!1&&(v(E,M),_(E,M),E.push(i.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function v(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function _(M,E){a.disableAll(),E.isWebGL2&&a.enable(0),E.supportsVertexTextures&&a.enable(1),E.instancing&&a.enable(2),E.instancingColor&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),M.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.useLegacyLights&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function x(M){let E=p[M.type],V;if(E){let Q=bi[E];V=Rr.clone(Q.uniforms)}else V=M.uniforms;return V}function b(M,E){let V;for(let Q=0,rt=c.length;Q<rt;Q++){let k=c[Q];if(k.cacheKey===E){V=k,++V.usedTimes;break}}return V===void 0&&(V=new ky(i,E,M,r),c.push(V)),V}function S(M){if(--M.usedTimes===0){let E=c.indexOf(M);c[E]=c[c.length-1],c.pop(),M.destroy()}}function A(M){l.remove(M)}function U(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:b,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:U}}function By(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function Fy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function _d(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function yd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,p,y,g){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:y,group:g},i[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=y,m.group=g),t++,m}function a(u,d,f,p,y,g){let m=o(u,d,f,p,y,g);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function l(u,d,f,p,y,g){let m=o(u,d,f,p,y,g);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||Fy),n.length>1&&n.sort(d||_d),s.length>1&&s.sort(d||_d)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function zy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new yd,i.set(n,[o])):s>=r.length?(o=new yd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Hy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new pt};break;case"SpotLight":e={position:new L,direction:new L,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":e={color:new pt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Vy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Gy=0;function Wy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Xy(i,t){let e=new Hy,n=Vy(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new L);let r=new L,o=new ce,a=new ce;function l(h,u){let d=0,f=0,p=0;for(let Q=0;Q<9;Q++)s.probe[Q].set(0,0,0);let y=0,g=0,m=0,v=0,_=0,x=0,b=0,S=0,A=0,U=0,M=0;h.sort(Wy);let E=u===!0?Math.PI:1;for(let Q=0,rt=h.length;Q<rt;Q++){let k=h[Q],H=k.color,j=k.intensity,O=k.distance,B=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)d+=H.r*j*E,f+=H.g*j*E,p+=H.b*j*E;else if(k.isLightProbe){for(let q=0;q<9;q++)s.probe[q].addScaledVector(k.sh.coefficients[q],j);M++}else if(k.isDirectionalLight){let q=e.get(k);if(q.color.copy(k.color).multiplyScalar(k.intensity*E),k.castShadow){let it=k.shadow,et=n.get(k);et.shadowBias=it.bias,et.shadowNormalBias=it.normalBias,et.shadowRadius=it.radius,et.shadowMapSize=it.mapSize,s.directionalShadow[y]=et,s.directionalShadowMap[y]=B,s.directionalShadowMatrix[y]=k.shadow.matrix,x++}s.directional[y]=q,y++}else if(k.isSpotLight){let q=e.get(k);q.position.setFromMatrixPosition(k.matrixWorld),q.color.copy(H).multiplyScalar(j*E),q.distance=O,q.coneCos=Math.cos(k.angle),q.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),q.decay=k.decay,s.spot[m]=q;let it=k.shadow;if(k.map&&(s.spotLightMap[A]=k.map,A++,it.updateMatrices(k),k.castShadow&&U++),s.spotLightMatrix[m]=it.matrix,k.castShadow){let et=n.get(k);et.shadowBias=it.bias,et.shadowNormalBias=it.normalBias,et.shadowRadius=it.radius,et.shadowMapSize=it.mapSize,s.spotShadow[m]=et,s.spotShadowMap[m]=B,S++}m++}else if(k.isRectAreaLight){let q=e.get(k);q.color.copy(H).multiplyScalar(j),q.halfWidth.set(k.width*.5,0,0),q.halfHeight.set(0,k.height*.5,0),s.rectArea[v]=q,v++}else if(k.isPointLight){let q=e.get(k);if(q.color.copy(k.color).multiplyScalar(k.intensity*E),q.distance=k.distance,q.decay=k.decay,k.castShadow){let it=k.shadow,et=n.get(k);et.shadowBias=it.bias,et.shadowNormalBias=it.normalBias,et.shadowRadius=it.radius,et.shadowMapSize=it.mapSize,et.shadowCameraNear=it.camera.near,et.shadowCameraFar=it.camera.far,s.pointShadow[g]=et,s.pointShadowMap[g]=B,s.pointShadowMatrix[g]=k.shadow.matrix,b++}s.point[g]=q,g++}else if(k.isHemisphereLight){let q=e.get(k);q.skyColor.copy(k.color).multiplyScalar(j*E),q.groundColor.copy(k.groundColor).multiplyScalar(j*E),s.hemi[_]=q,_++}}v>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ft.LTC_FLOAT_1,s.rectAreaLTC2=ft.LTC_FLOAT_2):(s.rectAreaLTC1=ft.LTC_HALF_1,s.rectAreaLTC2=ft.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ft.LTC_FLOAT_1,s.rectAreaLTC2=ft.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ft.LTC_HALF_1,s.rectAreaLTC2=ft.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=p;let V=s.hash;(V.directionalLength!==y||V.pointLength!==g||V.spotLength!==m||V.rectAreaLength!==v||V.hemiLength!==_||V.numDirectionalShadows!==x||V.numPointShadows!==b||V.numSpotShadows!==S||V.numSpotMaps!==A||V.numLightProbes!==M)&&(s.directional.length=y,s.spot.length=m,s.rectArea.length=v,s.point.length=g,s.hemi.length=_,s.directionalShadow.length=x,s.directionalShadowMap.length=x,s.pointShadow.length=b,s.pointShadowMap.length=b,s.spotShadow.length=S,s.spotShadowMap.length=S,s.directionalShadowMatrix.length=x,s.pointShadowMatrix.length=b,s.spotLightMatrix.length=S+A-U,s.spotLightMap.length=A,s.numSpotLightShadowsWithMaps=U,s.numLightProbes=M,V.directionalLength=y,V.pointLength=g,V.spotLength=m,V.rectAreaLength=v,V.hemiLength=_,V.numDirectionalShadows=x,V.numPointShadows=b,V.numSpotShadows=S,V.numSpotMaps=A,V.numLightProbes=M,s.version=Gy++)}function c(h,u){let d=0,f=0,p=0,y=0,g=0,m=u.matrixWorldInverse;for(let v=0,_=h.length;v<_;v++){let x=h[v];if(x.isDirectionalLight){let b=s.directional[d];b.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),d++}else if(x.isSpotLight){let b=s.spot[p];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),p++}else if(x.isRectAreaLight){let b=s.rectArea[y];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),a.identity(),o.copy(x.matrixWorld),o.premultiply(m),a.extractRotation(o),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),y++}else if(x.isPointLight){let b=s.point[f];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){let b=s.hemi[g];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:l,setupView:c,state:s}}function vd(i,t){let e=new Xy(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function qy(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),l;return a===void 0?(l=new vd(i,t),e.set(r,[l])):o>=a.length?(l=new vd(i,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:n,dispose:s}}var Nc=class extends Ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},kc=class extends Ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Yy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$y=`uniform sampler2D shadow_pass;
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
}`;function Ky(i,t,e){let n=new so,s=new wt,r=new wt,o=new Ue,a=new Nc({depthPacking:em}),l=new kc,c={},h=e.maxTextureSize,u={[as]:wn,[wn]:as,[hn]:hn},d=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:Yy,fragmentShader:$y}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new we;p.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Xt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kd;let m=this.type;this.render=function(S,A,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let M=i.getRenderTarget(),E=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),Q=i.state;Q.setBlending(Si),Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);let rt=m!==Fi&&this.type===Fi,k=m===Fi&&this.type!==Fi;for(let H=0,j=S.length;H<j;H++){let O=S[H],B=O.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let q=B.getFrameExtents();if(s.multiply(q),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,B.mapSize.y=r.y)),B.map===null||rt===!0||k===!0){let et=this.type!==Fi?{minFilter:Ye,magFilter:Ye}:{};B.map!==null&&B.map.dispose(),B.map=new un(s.x,s.y,et),B.map.texture.name=O.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let it=B.getViewportCount();for(let et=0;et<it;et++){let at=B.getViewport(et);o.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),Q.viewport(o),B.updateMatrices(O,et),n=B.getFrustum(),x(A,U,B.camera,O,this.type)}B.isPointLightShadow!==!0&&this.type===Fi&&v(B,U),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(M,E,V)};function v(S,A){let U=t.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new un(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,U,d,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,U,f,y,null)}function _(S,A,U,M){let E=null,V=U.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(V!==void 0)E=V;else if(E=U.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let Q=E.uuid,rt=A.uuid,k=c[Q];k===void 0&&(k={},c[Q]=k);let H=k[rt];H===void 0&&(H=E.clone(),k[rt]=H,A.addEventListener("dispose",b)),E=H}if(E.visible=A.visible,E.wireframe=A.wireframe,M===Fi?E.side=A.shadowSide!==null?A.shadowSide:A.side:E.side=A.shadowSide!==null?A.shadowSide:u[A.side],E.alphaMap=A.alphaMap,E.alphaTest=A.alphaTest,E.map=A.map,E.clipShadows=A.clipShadows,E.clippingPlanes=A.clippingPlanes,E.clipIntersection=A.clipIntersection,E.displacementMap=A.displacementMap,E.displacementScale=A.displacementScale,E.displacementBias=A.displacementBias,E.wireframeLinewidth=A.wireframeLinewidth,E.linewidth=A.linewidth,U.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let Q=i.properties.get(E);Q.light=U}return E}function x(S,A,U,M,E){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&E===Fi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,S.matrixWorld);let rt=t.update(S),k=S.material;if(Array.isArray(k)){let H=rt.groups;for(let j=0,O=H.length;j<O;j++){let B=H[j],q=k[B.materialIndex];if(q&&q.visible){let it=_(S,q,M,E);S.onBeforeShadow(i,S,A,U,rt,it,B),i.renderBufferDirect(U,null,rt,it,S,B),S.onAfterShadow(i,S,A,U,rt,it,B)}}}else if(k.visible){let H=_(S,k,M,E);S.onBeforeShadow(i,S,A,U,rt,H,null),i.renderBufferDirect(U,null,rt,H,S,null),S.onAfterShadow(i,S,A,U,rt,H,null)}}let Q=S.children;for(let rt=0,k=Q.length;rt<k;rt++)x(Q[rt],A,U,M,E)}function b(S){S.target.removeEventListener("dispose",b);for(let U in c){let M=c[U],E=S.target.uuid;E in M&&(M[E].dispose(),delete M[E])}}}function Zy(i,t,e){let n=e.isWebGL2;function s(){let N=!1,gt=new Ue,_t=null,Bt=new Ue(0,0,0,0);return{setMask:function(kt){_t!==kt&&!N&&(i.colorMask(kt,kt,kt,kt),_t=kt)},setLocked:function(kt){N=kt},setClear:function(kt,Re,Ce,on,Cn){Cn===!0&&(kt*=on,Re*=on,Ce*=on),gt.set(kt,Re,Ce,on),Bt.equals(gt)===!1&&(i.clearColor(kt,Re,Ce,on),Bt.copy(gt))},reset:function(){N=!1,_t=null,Bt.set(-1,0,0,0)}}}function r(){let N=!1,gt=null,_t=null,Bt=null;return{setTest:function(kt){kt?Dt(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(kt){gt!==kt&&!N&&(i.depthMask(kt),gt=kt)},setFunc:function(kt){if(_t!==kt){switch(kt){case Pp:i.depthFunc(i.NEVER);break;case Lp:i.depthFunc(i.ALWAYS);break;case Ip:i.depthFunc(i.LESS);break;case aa:i.depthFunc(i.LEQUAL);break;case Dp:i.depthFunc(i.EQUAL);break;case Np:i.depthFunc(i.GEQUAL);break;case kp:i.depthFunc(i.GREATER);break;case Up:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=kt}},setLocked:function(kt){N=kt},setClear:function(kt){Bt!==kt&&(i.clearDepth(kt),Bt=kt)},reset:function(){N=!1,gt=null,_t=null,Bt=null}}}function o(){let N=!1,gt=null,_t=null,Bt=null,kt=null,Re=null,Ce=null,on=null,Cn=null;return{setTest:function(Pe){N||(Pe?Dt(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(Pe){gt!==Pe&&!N&&(i.stencilMask(Pe),gt=Pe)},setFunc:function(Pe,Pn,Mi){(_t!==Pe||Bt!==Pn||kt!==Mi)&&(i.stencilFunc(Pe,Pn,Mi),_t=Pe,Bt=Pn,kt=Mi)},setOp:function(Pe,Pn,Mi){(Re!==Pe||Ce!==Pn||on!==Mi)&&(i.stencilOp(Pe,Pn,Mi),Re=Pe,Ce=Pn,on=Mi)},setLocked:function(Pe){N=Pe},setClear:function(Pe){Cn!==Pe&&(i.clearStencil(Pe),Cn=Pe)},reset:function(){N=!1,gt=null,_t=null,Bt=null,kt=null,Re=null,Ce=null,on=null,Cn=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,u=new WeakMap,d={},f={},p=new WeakMap,y=[],g=null,m=!1,v=null,_=null,x=null,b=null,S=null,A=null,U=null,M=new pt(0,0,0),E=0,V=!1,Q=null,rt=null,k=null,H=null,j=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,q=0,it=i.getParameter(i.VERSION);it.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(it)[1]),B=q>=1):it.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),B=q>=2);let et=null,at={},G=i.getParameter(i.SCISSOR_BOX),tt=i.getParameter(i.VIEWPORT),ut=new Ue().fromArray(G),mt=new Ue().fromArray(tt);function vt(N,gt,_t,Bt){let kt=new Uint8Array(4),Re=i.createTexture();i.bindTexture(N,Re),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<_t;Ce++)n&&(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)?i.texImage3D(gt,0,i.RGBA,1,1,Bt,0,i.RGBA,i.UNSIGNED_BYTE,kt):i.texImage2D(gt+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,kt);return Re}let At={};At[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(At[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Dt(i.DEPTH_TEST),l.setFunc(aa),Jt(!1),P(tu),Dt(i.CULL_FACE),Tt(Si);function Dt(N){d[N]!==!0&&(i.enable(N),d[N]=!0)}function Lt(N){d[N]!==!1&&(i.disable(N),d[N]=!1)}function Vt(N,gt){return f[N]!==gt?(i.bindFramebuffer(N,gt),f[N]=gt,n&&(N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=gt),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=gt)),!0):!1}function W(N,gt){let _t=y,Bt=!1;if(N)if(_t=p.get(gt),_t===void 0&&(_t=[],p.set(gt,_t)),N.isWebGLMultipleRenderTargets){let kt=N.texture;if(_t.length!==kt.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,Ce=kt.length;Re<Ce;Re++)_t[Re]=i.COLOR_ATTACHMENT0+Re;_t.length=kt.length,Bt=!0}}else _t[0]!==i.COLOR_ATTACHMENT0&&(_t[0]=i.COLOR_ATTACHMENT0,Bt=!0);else _t[0]!==i.BACK&&(_t[0]=i.BACK,Bt=!0);Bt&&(e.isWebGL2?i.drawBuffers(_t):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(_t))}function rn(N){return g!==N?(i.useProgram(N),g=N,!0):!1}let Nt={[Ss]:i.FUNC_ADD,[mp]:i.FUNC_SUBTRACT,[gp]:i.FUNC_REVERSE_SUBTRACT};if(n)Nt[iu]=i.MIN,Nt[su]=i.MAX;else{let N=t.get("EXT_blend_minmax");N!==null&&(Nt[iu]=N.MIN_EXT,Nt[su]=N.MAX_EXT)}let Gt={[_p]:i.ZERO,[yp]:i.ONE,[vp]:i.SRC_COLOR,[pc]:i.SRC_ALPHA,[Ep]:i.SRC_ALPHA_SATURATE,[Sp]:i.DST_COLOR,[Mp]:i.DST_ALPHA,[xp]:i.ONE_MINUS_SRC_COLOR,[mc]:i.ONE_MINUS_SRC_ALPHA,[wp]:i.ONE_MINUS_DST_COLOR,[bp]:i.ONE_MINUS_DST_ALPHA,[Tp]:i.CONSTANT_COLOR,[Ap]:i.ONE_MINUS_CONSTANT_COLOR,[Rp]:i.CONSTANT_ALPHA,[Cp]:i.ONE_MINUS_CONSTANT_ALPHA};function Tt(N,gt,_t,Bt,kt,Re,Ce,on,Cn,Pe){if(N===Si){m===!0&&(Lt(i.BLEND),m=!1);return}if(m===!1&&(Dt(i.BLEND),m=!0),N!==pp){if(N!==v||Pe!==V){if((_!==Ss||S!==Ss)&&(i.blendEquation(i.FUNC_ADD),_=Ss,S=Ss),Pe)switch(N){case dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kn:i.blendFunc(i.ONE,i.ONE);break;case eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}x=null,b=null,A=null,U=null,M.set(0,0,0),E=0,v=N,V=Pe}return}kt=kt||gt,Re=Re||_t,Ce=Ce||Bt,(gt!==_||kt!==S)&&(i.blendEquationSeparate(Nt[gt],Nt[kt]),_=gt,S=kt),(_t!==x||Bt!==b||Re!==A||Ce!==U)&&(i.blendFuncSeparate(Gt[_t],Gt[Bt],Gt[Re],Gt[Ce]),x=_t,b=Bt,A=Re,U=Ce),(on.equals(M)===!1||Cn!==E)&&(i.blendColor(on.r,on.g,on.b,Cn),M.copy(on),E=Cn),v=N,V=!1}function He(N,gt){N.side===hn?Lt(i.CULL_FACE):Dt(i.CULL_FACE);let _t=N.side===wn;gt&&(_t=!_t),Jt(_t),N.blending===dr&&N.transparent===!1?Tt(Si):Tt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),l.setFunc(N.depthFunc),l.setTest(N.depthTest),l.setMask(N.depthWrite),a.setMask(N.colorWrite);let Bt=N.stencilWrite;c.setTest(Bt),Bt&&(c.setMask(N.stencilWriteMask),c.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),c.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Y(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Dt(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Jt(N){Q!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),Q=N)}function P(N){N!==dp?(Dt(i.CULL_FACE),N!==rt&&(N===tu?i.cullFace(i.BACK):N===fp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),rt=N}function w(N){N!==k&&(B&&i.lineWidth(N),k=N)}function Y(N,gt,_t){N?(Dt(i.POLYGON_OFFSET_FILL),(H!==gt||j!==_t)&&(i.polygonOffset(gt,_t),H=gt,j=_t)):Lt(i.POLYGON_OFFSET_FILL)}function ct(N){N?Dt(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function ot(N){N===void 0&&(N=i.TEXTURE0+O-1),et!==N&&(i.activeTexture(N),et=N)}function ht(N,gt,_t){_t===void 0&&(et===null?_t=i.TEXTURE0+O-1:_t=et);let Bt=at[_t];Bt===void 0&&(Bt={type:void 0,texture:void 0},at[_t]=Bt),(Bt.type!==N||Bt.texture!==gt)&&(et!==_t&&(i.activeTexture(_t),et=_t),i.bindTexture(N,gt||At[N]),Bt.type=N,Bt.texture=gt)}function Rt(){let N=at[et];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function yt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function bt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ot(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Qt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function se(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ht(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function It(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function St(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $t(N){ut.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),ut.copy(N))}function ye(N){mt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),mt.copy(N))}function Xe(N,gt){let _t=u.get(gt);_t===void 0&&(_t=new WeakMap,u.set(gt,_t));let Bt=_t.get(N);Bt===void 0&&(Bt=i.getUniformBlockIndex(gt,N.name),_t.set(N,Bt))}function te(N,gt){let Bt=u.get(gt).get(N);h.get(gt)!==Bt&&(i.uniformBlockBinding(gt,Bt,N.__bindingPointIndex),h.set(gt,Bt))}function dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},et=null,at={},f={},p=new WeakMap,y=[],g=null,m=!1,v=null,_=null,x=null,b=null,S=null,A=null,U=null,M=new pt(0,0,0),E=0,V=!1,Q=null,rt=null,k=null,H=null,j=null,ut.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Dt,disable:Lt,bindFramebuffer:Vt,drawBuffers:W,useProgram:rn,setBlending:Tt,setMaterial:He,setFlipSided:Jt,setCullFace:P,setLineWidth:w,setPolygonOffset:Y,setScissorTest:ct,activeTexture:ot,bindTexture:ht,unbindTexture:Rt,compressedTexImage2D:yt,compressedTexImage3D:bt,texImage2D:It,texImage3D:St,updateUBOMapping:Xe,uniformBlockBinding:te,texStorage2D:se,texStorage3D:Ht,texSubImage2D:Ot,texSubImage3D:Qt,compressedTexSubImage2D:st,compressedTexSubImage3D:xe,scissor:$t,viewport:ye,reset:dt}}function Jy(i,t,e,n,s,r,o){let a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,w){return f?new OffscreenCanvas(P,w):pa("canvas")}function y(P,w,Y,ct){let ot=1;if((P.width>ct||P.height>ct)&&(ot=ct/Math.max(P.width,P.height)),ot<1||w===!0)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap){let ht=w?Sc:Math.floor,Rt=ht(ot*P.width),yt=ht(ot*P.height);u===void 0&&(u=p(Rt,yt));let bt=Y?p(Rt,yt):u;return bt.width=Rt,bt.height=yt,bt.getContext("2d").drawImage(P,0,0,Rt,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+Rt+"x"+yt+")."),bt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),P;return P}function g(P){return Uu(P.width)&&Uu(P.height)}function m(P){return a?!1:P.wrapS!==Dn||P.wrapT!==Dn||P.minFilter!==Ye&&P.minFilter!==Zn}function v(P,w){return P.generateMipmaps&&w&&P.minFilter!==Ye&&P.minFilter!==Zn}function _(P){i.generateMipmap(P)}function x(P,w,Y,ct,ot=!1){if(a===!1)return w;if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ht=w;if(w===i.RED&&(Y===i.FLOAT&&(ht=i.R32F),Y===i.HALF_FLOAT&&(ht=i.R16F),Y===i.UNSIGNED_BYTE&&(ht=i.R8)),w===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ht=i.R8UI),Y===i.UNSIGNED_SHORT&&(ht=i.R16UI),Y===i.UNSIGNED_INT&&(ht=i.R32UI),Y===i.BYTE&&(ht=i.R8I),Y===i.SHORT&&(ht=i.R16I),Y===i.INT&&(ht=i.R32I)),w===i.RG&&(Y===i.FLOAT&&(ht=i.RG32F),Y===i.HALF_FLOAT&&(ht=i.RG16F),Y===i.UNSIGNED_BYTE&&(ht=i.RG8)),w===i.RGBA){let Rt=ot?ha:Me.getTransfer(ct);Y===i.FLOAT&&(ht=i.RGBA32F),Y===i.HALF_FLOAT&&(ht=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ht=Rt===De?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ht=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ht=i.RGB5_A1)}return(ht===i.R16F||ht===i.R32F||ht===i.RG16F||ht===i.RG32F||ht===i.RGBA16F||ht===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function b(P,w,Y){return v(P,Y)===!0||P.isFramebufferTexture&&P.minFilter!==Ye&&P.minFilter!==Zn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function S(P){return P===Ye||P===ru||P===Dl?i.NEAREST:i.LINEAR}function A(P){let w=P.target;w.removeEventListener("dispose",A),M(w),w.isVideoTexture&&h.delete(w)}function U(P){let w=P.target;w.removeEventListener("dispose",U),V(w)}function M(P){let w=n.get(P);if(w.__webglInit===void 0)return;let Y=P.source,ct=d.get(Y);if(ct){let ot=ct[w.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&E(P),Object.keys(ct).length===0&&d.delete(Y)}n.remove(P)}function E(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let Y=P.source,ct=d.get(Y);delete ct[w.__cacheKey],o.memory.textures--}function V(P){let w=P.texture,Y=n.get(P),ct=n.get(w);if(ct.__webglTexture!==void 0&&(i.deleteTexture(ct.__webglTexture),o.memory.textures--),P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(Y.__webglFramebuffer[ot]))for(let ht=0;ht<Y.__webglFramebuffer[ot].length;ht++)i.deleteFramebuffer(Y.__webglFramebuffer[ot][ht]);else i.deleteFramebuffer(Y.__webglFramebuffer[ot]);Y.__webglDepthbuffer&&i.deleteRenderbuffer(Y.__webglDepthbuffer[ot])}else{if(Array.isArray(Y.__webglFramebuffer))for(let ot=0;ot<Y.__webglFramebuffer.length;ot++)i.deleteFramebuffer(Y.__webglFramebuffer[ot]);else i.deleteFramebuffer(Y.__webglFramebuffer);if(Y.__webglDepthbuffer&&i.deleteRenderbuffer(Y.__webglDepthbuffer),Y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(Y.__webglMultisampledFramebuffer),Y.__webglColorRenderbuffer)for(let ot=0;ot<Y.__webglColorRenderbuffer.length;ot++)Y.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(Y.__webglColorRenderbuffer[ot]);Y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(Y.__webglDepthRenderbuffer)}if(P.isWebGLMultipleRenderTargets)for(let ot=0,ht=w.length;ot<ht;ot++){let Rt=n.get(w[ot]);Rt.__webglTexture&&(i.deleteTexture(Rt.__webglTexture),o.memory.textures--),n.remove(w[ot])}n.remove(w),n.remove(P)}let Q=0;function rt(){Q=0}function k(){let P=Q;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),Q+=1,P}function H(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function j(P,w){let Y=n.get(P);if(P.isVideoTexture&&He(P),P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){let ct=P.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ut(Y,P,w);return}}e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+w)}function O(P,w){let Y=n.get(P);if(P.version>0&&Y.__version!==P.version){ut(Y,P,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+w)}function B(P,w){let Y=n.get(P);if(P.version>0&&Y.__version!==P.version){ut(Y,P,w);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+w)}function q(P,w){let Y=n.get(P);if(P.version>0&&Y.__version!==P.version){mt(Y,P,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+w)}let it={[yc]:i.REPEAT,[Dn]:i.CLAMP_TO_EDGE,[vc]:i.MIRRORED_REPEAT},et={[Ye]:i.NEAREST,[ru]:i.NEAREST_MIPMAP_NEAREST,[Dl]:i.NEAREST_MIPMAP_LINEAR,[Zn]:i.LINEAR,[Xp]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},at={[im]:i.NEVER,[cm]:i.ALWAYS,[sm]:i.LESS,[Yd]:i.LEQUAL,[rm]:i.EQUAL,[lm]:i.GEQUAL,[om]:i.GREATER,[am]:i.NOTEQUAL};function G(P,w,Y){if(Y?(i.texParameteri(P,i.TEXTURE_WRAP_S,it[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,it[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,it[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,et[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,et[w.minFilter])):(i.texParameteri(P,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(P,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(w.wrapS!==Dn||w.wrapT!==Dn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(P,i.TEXTURE_MAG_FILTER,S(w.magFilter)),i.texParameteri(P,i.TEXTURE_MIN_FILTER,S(w.minFilter)),w.minFilter!==Ye&&w.minFilter!==Zn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,at[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let ct=t.get("EXT_texture_filter_anisotropic");if(w.magFilter===Ye||w.minFilter!==Dl&&w.minFilter!==Gi||w.type===is&&t.has("OES_texture_float_linear")===!1||a===!1&&w.type===Fn&&t.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||n.get(w).__currentAnisotropy)&&(i.texParameterf(P,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy)}}function tt(P,w){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",A));let ct=w.source,ot=d.get(ct);ot===void 0&&(ot={},d.set(ct,ot));let ht=H(w);if(ht!==P.__cacheKey){ot[ht]===void 0&&(ot[ht]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ot[ht].usedTimes++;let Rt=ot[P.__cacheKey];Rt!==void 0&&(ot[P.__cacheKey].usedTimes--,Rt.usedTimes===0&&E(w)),P.__cacheKey=ht,P.__webglTexture=ot[ht].texture}return Y}function ut(P,w,Y){let ct=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ct=i.TEXTURE_3D);let ot=tt(P,w),ht=w.source;e.bindTexture(ct,P.__webglTexture,i.TEXTURE0+Y);let Rt=n.get(ht);if(ht.version!==Rt.__version||ot===!0){e.activeTexture(i.TEXTURE0+Y);let yt=Me.getPrimaries(Me.workingColorSpace),bt=w.colorSpace===Nn?null:Me.getPrimaries(w.colorSpace),Ot=w.colorSpace===Nn||yt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let Qt=m(w)&&g(w.image)===!1,st=y(w.image,Qt,!1,s.maxTextureSize);st=Jt(w,st);let xe=g(st)||a,se=r.convert(w.format,w.colorSpace),Ht=r.convert(w.type),It=x(w.internalFormat,se,Ht,w.colorSpace,w.isVideoTexture);G(ct,w,xe);let St,$t=w.mipmaps,ye=a&&w.isVideoTexture!==!0&&It!==Wd,Xe=Rt.__version===void 0||ot===!0,te=b(w,st,xe);if(w.isDepthTexture)It=i.DEPTH_COMPONENT,a?w.type===is?It=i.DEPTH_COMPONENT32F:w.type===ns?It=i.DEPTH_COMPONENT24:w.type===Es?It=i.DEPTH24_STENCIL8:It=i.DEPTH_COMPONENT16:w.type===is&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===Ts&&It===i.DEPTH_COMPONENT&&w.type!==nh&&w.type!==ns&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=ns,Ht=r.convert(w.type)),w.format===_r&&It===i.DEPTH_COMPONENT&&(It=i.DEPTH_STENCIL,w.type!==Es&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=Es,Ht=r.convert(w.type))),Xe&&(ye?e.texStorage2D(i.TEXTURE_2D,1,It,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,It,st.width,st.height,0,se,Ht,null));else if(w.isDataTexture)if($t.length>0&&xe){ye&&Xe&&e.texStorage2D(i.TEXTURE_2D,te,It,$t[0].width,$t[0].height);for(let dt=0,N=$t.length;dt<N;dt++)St=$t[dt],ye?e.texSubImage2D(i.TEXTURE_2D,dt,0,0,St.width,St.height,se,Ht,St.data):e.texImage2D(i.TEXTURE_2D,dt,It,St.width,St.height,0,se,Ht,St.data);w.generateMipmaps=!1}else ye?(Xe&&e.texStorage2D(i.TEXTURE_2D,te,It,st.width,st.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,st.width,st.height,se,Ht,st.data)):e.texImage2D(i.TEXTURE_2D,0,It,st.width,st.height,0,se,Ht,st.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ye&&Xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,It,$t[0].width,$t[0].height,st.depth);for(let dt=0,N=$t.length;dt<N;dt++)St=$t[dt],w.format!==ui?se!==null?ye?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,St.width,St.height,st.depth,se,St.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,It,St.width,St.height,st.depth,0,St.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,St.width,St.height,st.depth,se,Ht,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,It,St.width,St.height,st.depth,0,se,Ht,St.data)}else{ye&&Xe&&e.texStorage2D(i.TEXTURE_2D,te,It,$t[0].width,$t[0].height);for(let dt=0,N=$t.length;dt<N;dt++)St=$t[dt],w.format!==ui?se!==null?ye?e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,St.width,St.height,se,St.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,It,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?e.texSubImage2D(i.TEXTURE_2D,dt,0,0,St.width,St.height,se,Ht,St.data):e.texImage2D(i.TEXTURE_2D,dt,It,St.width,St.height,0,se,Ht,St.data)}else if(w.isDataArrayTexture)ye?(Xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,It,st.width,st.height,st.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,se,Ht,st.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,It,st.width,st.height,st.depth,0,se,Ht,st.data);else if(w.isData3DTexture)ye?(Xe&&e.texStorage3D(i.TEXTURE_3D,te,It,st.width,st.height,st.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,se,Ht,st.data)):e.texImage3D(i.TEXTURE_3D,0,It,st.width,st.height,st.depth,0,se,Ht,st.data);else if(w.isFramebufferTexture){if(Xe)if(ye)e.texStorage2D(i.TEXTURE_2D,te,It,st.width,st.height);else{let dt=st.width,N=st.height;for(let gt=0;gt<te;gt++)e.texImage2D(i.TEXTURE_2D,gt,It,dt,N,0,se,Ht,null),dt>>=1,N>>=1}}else if($t.length>0&&xe){ye&&Xe&&e.texStorage2D(i.TEXTURE_2D,te,It,$t[0].width,$t[0].height);for(let dt=0,N=$t.length;dt<N;dt++)St=$t[dt],ye?e.texSubImage2D(i.TEXTURE_2D,dt,0,0,se,Ht,St):e.texImage2D(i.TEXTURE_2D,dt,It,se,Ht,St);w.generateMipmaps=!1}else ye?(Xe&&e.texStorage2D(i.TEXTURE_2D,te,It,st.width,st.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,se,Ht,st)):e.texImage2D(i.TEXTURE_2D,0,It,se,Ht,st);v(w,xe)&&_(ct),Rt.__version=ht.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function mt(P,w,Y){if(w.image.length!==6)return;let ct=tt(P,w),ot=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Y);let ht=n.get(ot);if(ot.version!==ht.__version||ct===!0){e.activeTexture(i.TEXTURE0+Y);let Rt=Me.getPrimaries(Me.workingColorSpace),yt=w.colorSpace===Nn?null:Me.getPrimaries(w.colorSpace),bt=w.colorSpace===Nn||Rt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let Ot=w.isCompressedTexture||w.image[0].isCompressedTexture,Qt=w.image[0]&&w.image[0].isDataTexture,st=[];for(let dt=0;dt<6;dt++)!Ot&&!Qt?st[dt]=y(w.image[dt],!1,!0,s.maxCubemapSize):st[dt]=Qt?w.image[dt].image:w.image[dt],st[dt]=Jt(w,st[dt]);let xe=st[0],se=g(xe)||a,Ht=r.convert(w.format,w.colorSpace),It=r.convert(w.type),St=x(w.internalFormat,Ht,It,w.colorSpace),$t=a&&w.isVideoTexture!==!0,ye=ht.__version===void 0||ct===!0,Xe=b(w,xe,se);G(i.TEXTURE_CUBE_MAP,w,se);let te;if(Ot){$t&&ye&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,St,xe.width,xe.height);for(let dt=0;dt<6;dt++){te=st[dt].mipmaps;for(let N=0;N<te.length;N++){let gt=te[N];w.format!==ui?Ht!==null?$t?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,N,0,0,gt.width,gt.height,Ht,gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,N,St,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,N,0,0,gt.width,gt.height,Ht,It,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,N,St,gt.width,gt.height,0,Ht,It,gt.data)}}}else{te=w.mipmaps,$t&&ye&&(te.length>0&&Xe++,e.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,St,st[0].width,st[0].height));for(let dt=0;dt<6;dt++)if(Qt){$t?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,st[dt].width,st[dt].height,Ht,It,st[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,St,st[dt].width,st[dt].height,0,Ht,It,st[dt].data);for(let N=0;N<te.length;N++){let _t=te[N].image[dt].image;$t?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,N+1,0,0,_t.width,_t.height,Ht,It,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,N+1,St,_t.width,_t.height,0,Ht,It,_t.data)}}else{$t?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Ht,It,st[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,St,Ht,It,st[dt]);for(let N=0;N<te.length;N++){let gt=te[N];$t?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,N+1,0,0,Ht,It,gt.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,N+1,St,Ht,It,gt.image[dt])}}}v(w,se)&&_(i.TEXTURE_CUBE_MAP),ht.__version=ot.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function vt(P,w,Y,ct,ot,ht){let Rt=r.convert(Y.format,Y.colorSpace),yt=r.convert(Y.type),bt=x(Y.internalFormat,Rt,yt,Y.colorSpace);if(!n.get(w).__hasExternalTextures){let Qt=Math.max(1,w.width>>ht),st=Math.max(1,w.height>>ht);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,ht,bt,Qt,st,w.depth,0,Rt,yt,null):e.texImage2D(ot,ht,bt,Qt,st,0,Rt,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Tt(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,ot,n.get(Y).__webglTexture,0,Gt(w)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,ot,n.get(Y).__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function At(P,w,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer&&!w.stencilBuffer){let ct=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(Y||Tt(w)){let ot=w.depthTexture;ot&&ot.isDepthTexture&&(ot.type===is?ct=i.DEPTH_COMPONENT32F:ot.type===ns&&(ct=i.DEPTH_COMPONENT24));let ht=Gt(w);Tt(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,ct,w.width,w.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,ct,w.width,w.height)}else i.renderbufferStorage(i.RENDERBUFFER,ct,w.width,w.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,P)}else if(w.depthBuffer&&w.stencilBuffer){let ct=Gt(w);Y&&Tt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,i.DEPTH24_STENCIL8,w.width,w.height):Tt(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,i.DEPTH24_STENCIL8,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,P)}else{let ct=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let ot=0;ot<ct.length;ot++){let ht=ct[ot],Rt=r.convert(ht.format,ht.colorSpace),yt=r.convert(ht.type),bt=x(ht.internalFormat,Rt,yt,ht.colorSpace),Ot=Gt(w);Y&&Tt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,bt,w.width,w.height):Tt(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot,bt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,bt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),j(w.depthTexture,0);let ct=n.get(w.depthTexture).__webglTexture,ot=Gt(w);if(w.depthTexture.format===Ts)Tt(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(w.depthTexture.format===_r)Tt(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function Lt(P){let w=n.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");Dt(w.__webglFramebuffer,P)}else if(Y){w.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ct]),w.__webglDepthbuffer[ct]=i.createRenderbuffer(),At(w.__webglDepthbuffer[ct],P,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=i.createRenderbuffer(),At(w.__webglDepthbuffer,P,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(P,w,Y){let ct=n.get(P);w!==void 0&&vt(ct.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Lt(P)}function W(P){let w=P.texture,Y=n.get(P),ct=n.get(w);P.addEventListener("dispose",U),P.isWebGLMultipleRenderTargets!==!0&&(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=w.version,o.memory.textures++);let ot=P.isWebGLCubeRenderTarget===!0,ht=P.isWebGLMultipleRenderTargets===!0,Rt=g(P)||a;if(ot){Y.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(a&&w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer[yt]=[];for(let bt=0;bt<w.mipmaps.length;bt++)Y.__webglFramebuffer[yt][bt]=i.createFramebuffer()}else Y.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(a&&w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let yt=0;yt<w.mipmaps.length;yt++)Y.__webglFramebuffer[yt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(ht)if(s.drawBuffers){let yt=P.texture;for(let bt=0,Ot=yt.length;bt<Ot;bt++){let Qt=n.get(yt[bt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&P.samples>0&&Tt(P)===!1){let yt=ht?w:[w];Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let bt=0;bt<yt.length;bt++){let Ot=yt[bt];Y.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[bt]);let Qt=r.convert(Ot.format,Ot.colorSpace),st=r.convert(Ot.type),xe=x(Ot.internalFormat,Qt,st,Ot.colorSpace,P.isXRRenderTarget===!0),se=Gt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,xe,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),At(Y.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),G(i.TEXTURE_CUBE_MAP,w,Rt);for(let yt=0;yt<6;yt++)if(a&&w.mipmaps&&w.mipmaps.length>0)for(let bt=0;bt<w.mipmaps.length;bt++)vt(Y.__webglFramebuffer[yt][bt],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,bt);else vt(Y.__webglFramebuffer[yt],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);v(w,Rt)&&_(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ht){let yt=P.texture;for(let bt=0,Ot=yt.length;bt<Ot;bt++){let Qt=yt[bt],st=n.get(Qt);e.bindTexture(i.TEXTURE_2D,st.__webglTexture),G(i.TEXTURE_2D,Qt,Rt),vt(Y.__webglFramebuffer,P,Qt,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,0),v(Qt,Rt)&&_(i.TEXTURE_2D)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(a?yt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(yt,ct.__webglTexture),G(yt,w,Rt),a&&w.mipmaps&&w.mipmaps.length>0)for(let bt=0;bt<w.mipmaps.length;bt++)vt(Y.__webglFramebuffer[bt],P,w,i.COLOR_ATTACHMENT0,yt,bt);else vt(Y.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,yt,0);v(w,Rt)&&_(yt),e.unbindTexture()}P.depthBuffer&&Lt(P)}function rn(P){let w=g(P)||a,Y=P.isWebGLMultipleRenderTargets===!0?P.texture:[P.texture];for(let ct=0,ot=Y.length;ct<ot;ct++){let ht=Y[ct];if(v(ht,w)){let Rt=P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,yt=n.get(ht).__webglTexture;e.bindTexture(Rt,yt),_(Rt),e.unbindTexture()}}}function Nt(P){if(a&&P.samples>0&&Tt(P)===!1){let w=P.isWebGLMultipleRenderTargets?P.texture:[P.texture],Y=P.width,ct=P.height,ot=i.COLOR_BUFFER_BIT,ht=[],Rt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(P),bt=P.isWebGLMultipleRenderTargets===!0;if(bt)for(let Ot=0;Ot<w.length;Ot++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Ot=0;Ot<w.length;Ot++){ht.push(i.COLOR_ATTACHMENT0+Ot),P.depthBuffer&&ht.push(Rt);let Qt=yt.__ignoreDepthValues!==void 0?yt.__ignoreDepthValues:!1;if(Qt===!1&&(P.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),bt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[Ot]),Qt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Rt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Rt])),bt){let st=n.get(w[Ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,Y,ct,0,0,Y,ct,ot,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ht)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let Ot=0;Ot<w.length;Ot++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,yt.__webglColorRenderbuffer[Ot]);let Qt=n.get(w[Ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,Qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}}function Gt(P){return Math.min(s.maxSamples,P.samples)}function Tt(P){let w=n.get(P);return a&&P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function He(P){let w=o.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function Jt(P,w){let Y=P.colorSpace,ct=P.format,ot=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||P.format===Mc||Y!==Jn&&Y!==Nn&&(Me.getTransfer(Y)===De?a===!1?t.has("EXT_sRGB")===!0&&ct===ui?(P.format=Mc,P.minFilter=Zn,P.generateMipmaps=!1):w=ma.sRGBToLinear(w):(ct!==ui||ot!==rs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),w}this.allocateTextureUnit=k,this.resetTextureUnits=rt,this.setTexture2D=j,this.setTexture2DArray=O,this.setTexture3D=B,this.setTextureCube=q,this.rebindTextures=Vt,this.setupRenderTarget=W,this.updateRenderTargetMipmap=rn,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Tt}function Qy(i,t,e){let n=e.isWebGL2;function s(r,o=Nn){let a,l=Me.getTransfer(o);if(r===rs)return i.UNSIGNED_BYTE;if(r===Fd)return i.UNSIGNED_SHORT_4_4_4_4;if(r===zd)return i.UNSIGNED_SHORT_5_5_5_1;if(r===qp)return i.BYTE;if(r===Yp)return i.SHORT;if(r===nh)return i.UNSIGNED_SHORT;if(r===Bd)return i.INT;if(r===ns)return i.UNSIGNED_INT;if(r===is)return i.FLOAT;if(r===Fn)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===$p)return i.ALPHA;if(r===ui)return i.RGBA;if(r===Kp)return i.LUMINANCE;if(r===Zp)return i.LUMINANCE_ALPHA;if(r===Ts)return i.DEPTH_COMPONENT;if(r===_r)return i.DEPTH_STENCIL;if(r===Mc)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Jp)return i.RED;if(r===Hd)return i.RED_INTEGER;if(r===Qp)return i.RG;if(r===Vd)return i.RG_INTEGER;if(r===Gd)return i.RGBA_INTEGER;if(r===Nl||r===kl||r===Ul||r===Ol)if(l===De)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Nl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===kl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ul)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ol)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Nl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===kl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ul)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ol)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ou||r===au||r===lu||r===cu)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===ou)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===au)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===lu)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===cu)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Wd)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===hu||r===uu)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===hu)return l===De?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===uu)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===du||r===fu||r===pu||r===mu||r===gu||r===_u||r===yu||r===vu||r===xu||r===Mu||r===bu||r===Su||r===wu||r===Eu)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===du)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===fu)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===pu)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===mu)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===gu)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===_u)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===yu)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===vu)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===xu)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Mu)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===bu)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Su)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===wu)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Eu)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Bl||r===Tu||r===Au)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Bl)return l===De?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Tu)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Au)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===jp||r===Ru||r===Cu||r===Pu)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Bl)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Ru)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Cu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Pu)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Es?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Uc=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Sn=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},jy={type:"move"},no=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Sn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Oc=class extends ls{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,y=e.getContextAttributes(),g=null,m=null,v=[],_=[],x=new wt,b=null,S=new cn;S.layers.enable(1),S.viewport=new Ue;let A=new cn;A.layers.enable(2),A.viewport=new Ue;let U=[S,A],M=new Uc;M.layers.enable(1),M.layers.enable(2);let E=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let tt=v[G];return tt===void 0&&(tt=new no,v[G]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(G){let tt=v[G];return tt===void 0&&(tt=new no,v[G]=tt),tt.getGripSpace()},this.getHand=function(G){let tt=v[G];return tt===void 0&&(tt=new no,v[G]=tt),tt.getHandSpace()};function Q(G){let tt=_.indexOf(G.inputSource);if(tt===-1)return;let ut=v[tt];ut!==void 0&&(ut.update(G.inputSource,G.frame,c||o),ut.dispatchEvent({type:G.type,data:G.inputSource}))}function rt(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",rt),s.removeEventListener("inputsourceschange",k);for(let G=0;G<v.length;G++){let tt=_[G];tt!==null&&(_[G]=null,v[G].disconnect(tt))}E=null,V=null,t.setRenderTarget(g),f=null,d=null,u=null,s=null,m=null,at.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",rt),s.addEventListener("inputsourceschange",k),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let tt={antialias:s.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),m=new un(f.framebufferWidth,f.framebufferHeight,{format:ui,type:rs,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil})}else{let tt=null,ut=null,mt=null;y.depth&&(mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=y.stencil?_r:Ts,ut=y.stencil?Es:ns);let vt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(vt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),m=new un(d.textureWidth,d.textureHeight,{format:ui,type:rs,depthTexture:new ba(d.textureWidth,d.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0});let At=t.properties.get(m);At.__ignoreDepthValues=d.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),at.setContext(s),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function k(G){for(let tt=0;tt<G.removed.length;tt++){let ut=G.removed[tt],mt=_.indexOf(ut);mt>=0&&(_[mt]=null,v[mt].disconnect(ut))}for(let tt=0;tt<G.added.length;tt++){let ut=G.added[tt],mt=_.indexOf(ut);if(mt===-1){for(let At=0;At<v.length;At++)if(At>=_.length){_.push(ut),mt=At;break}else if(_[At]===null){_[At]=ut,mt=At;break}if(mt===-1)break}let vt=v[mt];vt&&vt.connect(ut)}}let H=new L,j=new L;function O(G,tt,ut){H.setFromMatrixPosition(tt.matrixWorld),j.setFromMatrixPosition(ut.matrixWorld);let mt=H.distanceTo(j),vt=tt.projectionMatrix.elements,At=ut.projectionMatrix.elements,Dt=vt[14]/(vt[10]-1),Lt=vt[14]/(vt[10]+1),Vt=(vt[9]+1)/vt[5],W=(vt[9]-1)/vt[5],rn=(vt[8]-1)/vt[0],Nt=(At[8]+1)/At[0],Gt=Dt*rn,Tt=Dt*Nt,He=mt/(-rn+Nt),Jt=He*-rn;tt.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Jt),G.translateZ(He),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert();let P=Dt+He,w=Lt+He,Y=Gt-Jt,ct=Tt+(mt-Jt),ot=Vt*Lt/w*P,ht=W*Lt/w*P;G.projectionMatrix.makePerspective(Y,ct,ot,ht,P,w),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}function B(G,tt){tt===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(tt.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;M.near=A.near=S.near=G.near,M.far=A.far=S.far=G.far,(E!==M.near||V!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),E=M.near,V=M.far);let tt=G.parent,ut=M.cameras;B(M,tt);for(let mt=0;mt<ut.length;mt++)B(ut[mt],tt);ut.length===2?O(M,S,A):M.projectionMatrix.copy(S.projectionMatrix),q(G,M,tt)};function q(G,tt,ut){ut===null?G.matrix.copy(tt.matrixWorld):(G.matrix.copy(ut.matrixWorld),G.matrix.invert(),G.matrix.multiply(tt.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(tt.projectionMatrix),G.projectionMatrixInverse.copy(tt.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=bc*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)};let it=null;function et(G,tt){if(h=tt.getViewerPose(c||o),p=tt,h!==null){let ut=h.views;f!==null&&(t.setRenderTargetFramebuffer(m,f.framebuffer),t.setRenderTarget(m));let mt=!1;ut.length!==M.cameras.length&&(M.cameras.length=0,mt=!0);for(let vt=0;vt<ut.length;vt++){let At=ut[vt],Dt=null;if(f!==null)Dt=f.getViewport(At);else{let Vt=u.getViewSubImage(d,At);Dt=Vt.viewport,vt===0&&(t.setRenderTargetTextures(m,Vt.colorTexture,d.ignoreDepthValues?void 0:Vt.depthStencilTexture),t.setRenderTarget(m))}let Lt=U[vt];Lt===void 0&&(Lt=new cn,Lt.layers.enable(vt),Lt.viewport=new Ue,U[vt]=Lt),Lt.matrix.fromArray(At.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(At.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),vt===0&&(M.matrix.copy(Lt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),mt===!0&&M.cameras.push(Lt)}}for(let ut=0;ut<v.length;ut++){let mt=_[ut],vt=v[ut];mt!==null&&vt!==void 0&&vt.update(mt,tt,c||o)}it&&it(G,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),p=null}let at=new Jd;at.setAnimationLoop(et),this.setAnimationLoop=function(G){it=G},this.dispose=function(){}}};function tv(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Zd(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,_,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,v,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===wn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===wn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m).envMap;if(v&&(g.envMap.value=v,g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap){g.lightMap.value=m.lightMap;let _=i._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=m.lightMapIntensity*_,e(m.lightMap,g.lightMapTransform)}m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),t.get(m).envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===wn&&g.clearcoatNormalScale.value.negate())),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ev(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(v,_){let x=_.program;n.uniformBlockBinding(v,x)}function c(v,_){let x=s[v.id];x===void 0&&(p(v),x=h(v),s[v.id]=x,v.addEventListener("dispose",g));let b=_.program;n.updateUBOMapping(v,b);let S=t.render.frame;r[v.id]!==S&&(d(v),r[v.id]=S)}function h(v){let _=u();v.__bindingPointIndex=_;let x=i.createBuffer(),b=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,b,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let _=s[v.id],x=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,A=x.length;S<A;S++){let U=Array.isArray(x[S])?x[S]:[x[S]];for(let M=0,E=U.length;M<E;M++){let V=U[M];if(f(V,S,M,b)===!0){let Q=V.__offset,rt=Array.isArray(V.value)?V.value:[V.value],k=0;for(let H=0;H<rt.length;H++){let j=rt[H],O=y(j);typeof j=="number"||typeof j=="boolean"?(V.__data[0]=j,i.bufferSubData(i.UNIFORM_BUFFER,Q+k,V.__data)):j.isMatrix3?(V.__data[0]=j.elements[0],V.__data[1]=j.elements[1],V.__data[2]=j.elements[2],V.__data[3]=0,V.__data[4]=j.elements[3],V.__data[5]=j.elements[4],V.__data[6]=j.elements[5],V.__data[7]=0,V.__data[8]=j.elements[6],V.__data[9]=j.elements[7],V.__data[10]=j.elements[8],V.__data[11]=0):(j.toArray(V.__data,k),k+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Q,V.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,_,x,b){let S=v.value,A=_+"_"+x;if(b[A]===void 0)return typeof S=="number"||typeof S=="boolean"?b[A]=S:b[A]=S.clone(),!0;{let U=b[A];if(typeof S=="number"||typeof S=="boolean"){if(U!==S)return b[A]=S,!0}else if(U.equals(S)===!1)return U.copy(S),!0}return!1}function p(v){let _=v.uniforms,x=0,b=16;for(let A=0,U=_.length;A<U;A++){let M=Array.isArray(_[A])?_[A]:[_[A]];for(let E=0,V=M.length;E<V;E++){let Q=M[E],rt=Array.isArray(Q.value)?Q.value:[Q.value];for(let k=0,H=rt.length;k<H;k++){let j=rt[k],O=y(j),B=x%b;B!==0&&b-B<O.boundary&&(x+=b-B),Q.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=x,x+=O.storage}}}let S=x%b;return S>0&&(x+=b-S),v.__size=x,v.__cache={},this}function y(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function g(v){let _=v.target;_.removeEventListener("dispose",g);let x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var ro=class{constructor(t={}){let{canvas:e=um(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;let f=new Uint32Array(4),p=new Int32Array(4),y=null,g=null,m=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Se,this._useLegacyLights=!1,this.toneMapping=wi,this.toneMappingExposure=1;let _=this,x=!1,b=0,S=0,A=null,U=-1,M=null,E=new Ue,V=new Ue,Q=null,rt=new pt(0),k=0,H=e.width,j=e.height,O=1,B=null,q=null,it=new Ue(0,0,H,j),et=new Ue(0,0,H,j),at=!1,G=new so,tt=!1,ut=!1,mt=null,vt=new ce,At=new wt,Dt=new L,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Vt(){return A===null?O:1}let W=n;function rn(T,z){for(let $=0;$<T.length;$++){let Z=T[$],X=e.getContext(Z,z);if(X!==null)return X}return null}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${th}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",N,!1),e.addEventListener("webglcontextcreationerror",gt,!1),W===null){let z=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&z.shift(),W=rn(z,T),W===null)throw rn(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&W instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),W.getShaderPrecisionFormat===void 0&&(W.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Nt,Gt,Tt,He,Jt,P,w,Y,ct,ot,ht,Rt,yt,bt,Ot,Qt,st,xe,se,Ht,It,St,$t,ye;function Xe(){Nt=new x_(W),Gt=new p_(W,Nt,t),Nt.init(Gt),St=new Qy(W,Nt,Gt),Tt=new Zy(W,Nt,Gt),He=new S_(W),Jt=new By,P=new Jy(W,Nt,Tt,Jt,Gt,St,He),w=new g_(_),Y=new v_(_),ct=new Lm(W,Gt),$t=new d_(W,Nt,ct,Gt),ot=new M_(W,ct,He,$t),ht=new A_(W,ot,ct,He),se=new T_(W,Gt,P),Qt=new m_(Jt),Rt=new Oy(_,w,Y,Nt,Gt,$t,Qt),yt=new tv(_,Jt),bt=new zy,Ot=new qy(Nt,Gt),xe=new u_(_,w,Y,Tt,ht,d,l),st=new Ky(_,ht,Gt),ye=new ev(W,He,Gt,Tt),Ht=new f_(W,Nt,He,Gt),It=new b_(W,Nt,He,Gt),He.programs=Rt.programs,_.capabilities=Gt,_.extensions=Nt,_.properties=Jt,_.renderLists=bt,_.shadowMap=st,_.state=Tt,_.info=He}Xe();let te=new Oc(_,W);this.xr=te,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let T=Nt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Nt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(T){T!==void 0&&(O=T,this.setSize(H,j,!1))},this.getSize=function(T){return T.set(H,j)},this.setSize=function(T,z,$=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=T,j=z,e.width=Math.floor(T*O),e.height=Math.floor(z*O),$===!0&&(e.style.width=T+"px",e.style.height=z+"px"),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(H*O,j*O).floor()},this.setDrawingBufferSize=function(T,z,$){H=T,j=z,O=$,e.width=Math.floor(T*$),e.height=Math.floor(z*$),this.setViewport(0,0,T,z)},this.getCurrentViewport=function(T){return T.copy(E)},this.getViewport=function(T){return T.copy(it)},this.setViewport=function(T,z,$,Z){T.isVector4?it.set(T.x,T.y,T.z,T.w):it.set(T,z,$,Z),Tt.viewport(E.copy(it).multiplyScalar(O).floor())},this.getScissor=function(T){return T.copy(et)},this.setScissor=function(T,z,$,Z){T.isVector4?et.set(T.x,T.y,T.z,T.w):et.set(T,z,$,Z),Tt.scissor(V.copy(et).multiplyScalar(O).floor())},this.getScissorTest=function(){return at},this.setScissorTest=function(T){Tt.setScissorTest(at=T)},this.setOpaqueSort=function(T){B=T},this.setTransparentSort=function(T){q=T},this.getClearColor=function(T){return T.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor.apply(xe,arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha.apply(xe,arguments)},this.clear=function(T=!0,z=!0,$=!0){let Z=0;if(T){let X=!1;if(A!==null){let xt=A.texture.format;X=xt===Gd||xt===Vd||xt===Hd}if(X){let xt=A.texture.type,Ct=xt===rs||xt===ns||xt===nh||xt===Es||xt===Fd||xt===zd,Ut=xe.getClearColor(),Ft=xe.getClearAlpha(),jt=Ut.r,Wt=Ut.g,qt=Ut.b;Ct?(f[0]=jt,f[1]=Wt,f[2]=qt,f[3]=Ft,W.clearBufferuiv(W.COLOR,0,f)):(p[0]=jt,p[1]=Wt,p[2]=qt,p[3]=Ft,W.clearBufferiv(W.COLOR,0,p))}else Z|=W.COLOR_BUFFER_BIT}z&&(Z|=W.DEPTH_BUFFER_BIT),$&&(Z|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",N,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),bt.dispose(),Ot.dispose(),Jt.dispose(),w.dispose(),Y.dispose(),ht.dispose(),$t.dispose(),ye.dispose(),Rt.dispose(),te.dispose(),te.removeEventListener("sessionstart",Cn),te.removeEventListener("sessionend",Pe),mt&&(mt.dispose(),mt=null),Pn.stop()};function dt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let T=He.autoReset,z=st.enabled,$=st.autoUpdate,Z=st.needsUpdate,X=st.type;Xe(),He.autoReset=T,st.enabled=z,st.autoUpdate=$,st.needsUpdate=Z,st.type=X}function gt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function _t(T){let z=T.target;z.removeEventListener("dispose",_t),Bt(z)}function Bt(T){kt(T),Jt.remove(T)}function kt(T){let z=Jt.get(T).programs;z!==void 0&&(z.forEach(function($){Rt.releaseProgram($)}),T.isShaderMaterial&&Rt.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,$,Z,X,xt){z===null&&(z=Lt);let Ct=X.isMesh&&X.matrixWorld.determinant()<0,Ut=lp(T,z,$,Z,X);Tt.setMaterial(Z,Ct);let Ft=$.index,jt=1;if(Z.wireframe===!0){if(Ft=ot.getWireframeAttribute($),Ft===void 0)return;jt=2}let Wt=$.drawRange,qt=$.attributes.position,Qe=Wt.start*jt,Gn=(Wt.start+Wt.count)*jt;xt!==null&&(Qe=Math.max(Qe,xt.start*jt),Gn=Math.min(Gn,(xt.start+xt.count)*jt)),Ft!==null?(Qe=Math.max(Qe,0),Gn=Math.min(Gn,Ft.count)):qt!=null&&(Qe=Math.max(Qe,0),Gn=Math.min(Gn,qt.count));let an=Gn-Qe;if(an<0||an===1/0)return;$t.setup(X,Z,Ut,$,Ft);let Di,Ve=Ht;if(Ft!==null&&(Di=ct.get(Ft),Ve=It,Ve.setIndex(Di)),X.isMesh)Z.wireframe===!0?(Tt.setLineWidth(Z.wireframeLinewidth*Vt()),Ve.setMode(W.LINES)):Ve.setMode(W.TRIANGLES);else if(X.isLine){let ee=Z.linewidth;ee===void 0&&(ee=1),Tt.setLineWidth(ee*Vt()),X.isLineSegments?Ve.setMode(W.LINES):X.isLineLoop?Ve.setMode(W.LINE_LOOP):Ve.setMode(W.LINE_STRIP)}else X.isPoints?Ve.setMode(W.POINTS):X.isSprite&&Ve.setMode(W.TRIANGLES);if(X.isBatchedMesh)Ve.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else if(X.isInstancedMesh)Ve.renderInstances(Qe,an,X.count);else if($.isInstancedBufferGeometry){let ee=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Cl=Math.min($.instanceCount,ee);Ve.renderInstances(Qe,an,Cl)}else Ve.render(Qe,an)};function Re(T,z,$){T.transparent===!0&&T.side===hn&&T.forceSinglePass===!1?(T.side=wn,T.needsUpdate=!0,To(T,z,$),T.side=as,T.needsUpdate=!0,To(T,z,$),T.side=hn):To(T,z,$)}this.compile=function(T,z,$=null){$===null&&($=T),g=Ot.get($),g.init(),v.push(g),$.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),T!==$&&T.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),g.setupLights(_._useLegacyLights);let Z=new Set;return T.traverse(function(X){let xt=X.material;if(xt)if(Array.isArray(xt))for(let Ct=0;Ct<xt.length;Ct++){let Ut=xt[Ct];Re(Ut,$,X),Z.add(Ut)}else Re(xt,$,X),Z.add(xt)}),v.pop(),g=null,Z},this.compileAsync=function(T,z,$=null){let Z=this.compile(T,z,$);return new Promise(X=>{function xt(){if(Z.forEach(function(Ct){Jt.get(Ct).currentProgram.isReady()&&Z.delete(Ct)}),Z.size===0){X(T);return}setTimeout(xt,10)}Nt.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Ce=null;function on(T){Ce&&Ce(T)}function Cn(){Pn.stop()}function Pe(){Pn.start()}let Pn=new Jd;Pn.setAnimationLoop(on),typeof self<"u"&&Pn.setContext(self),this.setAnimationLoop=function(T){Ce=T,te.setAnimationLoop(T),T===null?Pn.stop():Pn.start()},te.addEventListener("sessionstart",Cn),te.addEventListener("sessionend",Pe),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(z),z=te.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,z,A),g=Ot.get(T,v.length),g.init(),v.push(g),vt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),G.setFromProjectionMatrix(vt),ut=this.localClippingEnabled,tt=Qt.init(this.clippingPlanes,ut),y=bt.get(T,m.length),y.init(),m.push(y),Mi(T,z,0,_.sortObjects),y.finish(),_.sortObjects===!0&&y.sort(B,q),this.info.render.frame++,tt===!0&&Qt.beginShadows();let $=g.state.shadowsArray;if(st.render($,T,z),tt===!0&&Qt.endShadows(),this.info.autoReset===!0&&this.info.reset(),xe.render(y,T),g.setupLights(_._useLegacyLights),z.isArrayCamera){let Z=z.cameras;for(let X=0,xt=Z.length;X<xt;X++){let Ct=Z[X];$h(y,T,Ct,Ct.viewport)}}else $h(y,T,z);A!==null&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),T.isScene===!0&&T.onAfterRender(_,T,z),$t.resetDefaultState(),U=-1,M=null,v.pop(),v.length>0?g=v[v.length-1]:g=null,m.pop(),m.length>0?y=m[m.length-1]:y=null};function Mi(T,z,$,Z){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)g.pushLight(T),T.castShadow&&g.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||G.intersectsSprite(T)){Z&&Dt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(vt);let Ct=ht.update(T),Ut=T.material;Ut.visible&&y.push(T,Ct,Ut,$,Dt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||G.intersectsObject(T))){let Ct=ht.update(T),Ut=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Dt.copy(T.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Dt.copy(Ct.boundingSphere.center)),Dt.applyMatrix4(T.matrixWorld).applyMatrix4(vt)),Array.isArray(Ut)){let Ft=Ct.groups;for(let jt=0,Wt=Ft.length;jt<Wt;jt++){let qt=Ft[jt],Qe=Ut[qt.materialIndex];Qe&&Qe.visible&&y.push(T,Ct,Qe,$,Dt.z,qt)}}else Ut.visible&&y.push(T,Ct,Ut,$,Dt.z,null)}}let xt=T.children;for(let Ct=0,Ut=xt.length;Ct<Ut;Ct++)Mi(xt[Ct],z,$,Z)}function $h(T,z,$,Z){let X=T.opaque,xt=T.transmissive,Ct=T.transparent;g.setupLightsView($),tt===!0&&Qt.setGlobalState(_.clippingPlanes,$),xt.length>0&&ap(X,xt,z,$),Z&&Tt.viewport(E.copy(Z)),X.length>0&&Eo(X,z,$),xt.length>0&&Eo(xt,z,$),Ct.length>0&&Eo(Ct,z,$),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function ap(T,z,$,Z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;let xt=Gt.isWebGL2;mt===null&&(mt=new un(1,1,{generateMipmaps:!0,type:Nt.has("EXT_color_buffer_half_float")?Fn:rs,minFilter:Gi,samples:xt?4:0})),_.getDrawingBufferSize(At),xt?mt.setSize(At.x,At.y):mt.setSize(Sc(At.x),Sc(At.y));let Ct=_.getRenderTarget();_.setRenderTarget(mt),_.getClearColor(rt),k=_.getClearAlpha(),k<1&&_.setClearColor(16777215,.5),_.clear();let Ut=_.toneMapping;_.toneMapping=wi,Eo(T,$,Z),P.updateMultisampleRenderTarget(mt),P.updateRenderTargetMipmap(mt);let Ft=!1;for(let jt=0,Wt=z.length;jt<Wt;jt++){let qt=z[jt],Qe=qt.object,Gn=qt.geometry,an=qt.material,Di=qt.group;if(an.side===hn&&Qe.layers.test(Z.layers)){let Ve=an.side;an.side=wn,an.needsUpdate=!0,Kh(Qe,$,Z,Gn,an,Di),an.side=Ve,an.needsUpdate=!0,Ft=!0}}Ft===!0&&(P.updateMultisampleRenderTarget(mt),P.updateRenderTargetMipmap(mt)),_.setRenderTarget(Ct),_.setClearColor(rt,k),_.toneMapping=Ut}function Eo(T,z,$){let Z=z.isScene===!0?z.overrideMaterial:null;for(let X=0,xt=T.length;X<xt;X++){let Ct=T[X],Ut=Ct.object,Ft=Ct.geometry,jt=Z===null?Ct.material:Z,Wt=Ct.group;Ut.layers.test($.layers)&&Kh(Ut,z,$,Ft,jt,Wt)}}function Kh(T,z,$,Z,X,xt){T.onBeforeRender(_,z,$,Z,X,xt),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(_,z,$,Z,T,xt),X.transparent===!0&&X.side===hn&&X.forceSinglePass===!1?(X.side=wn,X.needsUpdate=!0,_.renderBufferDirect($,z,Z,X,T,xt),X.side=as,X.needsUpdate=!0,_.renderBufferDirect($,z,Z,X,T,xt),X.side=hn):_.renderBufferDirect($,z,Z,X,T,xt),T.onAfterRender(_,z,$,Z,X,xt)}function To(T,z,$){z.isScene!==!0&&(z=Lt);let Z=Jt.get(T),X=g.state.lights,xt=g.state.shadowsArray,Ct=X.state.version,Ut=Rt.getParameters(T,X.state,xt,z,$),Ft=Rt.getProgramCacheKey(Ut),jt=Z.programs;Z.environment=T.isMeshStandardMaterial?z.environment:null,Z.fog=z.fog,Z.envMap=(T.isMeshStandardMaterial?Y:w).get(T.envMap||Z.environment),jt===void 0&&(T.addEventListener("dispose",_t),jt=new Map,Z.programs=jt);let Wt=jt.get(Ft);if(Wt!==void 0){if(Z.currentProgram===Wt&&Z.lightsStateVersion===Ct)return Jh(T,Ut),Wt}else Ut.uniforms=Rt.getUniforms(T),T.onBuild($,Ut,_),T.onBeforeCompile(Ut,_),Wt=Rt.acquireProgram(Ut,Ft),jt.set(Ft,Wt),Z.uniforms=Ut.uniforms;let qt=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(qt.clippingPlanes=Qt.uniform),Jh(T,Ut),Z.needsLights=hp(T),Z.lightsStateVersion=Ct,Z.needsLights&&(qt.ambientLightColor.value=X.state.ambient,qt.lightProbe.value=X.state.probe,qt.directionalLights.value=X.state.directional,qt.directionalLightShadows.value=X.state.directionalShadow,qt.spotLights.value=X.state.spot,qt.spotLightShadows.value=X.state.spotShadow,qt.rectAreaLights.value=X.state.rectArea,qt.ltc_1.value=X.state.rectAreaLTC1,qt.ltc_2.value=X.state.rectAreaLTC2,qt.pointLights.value=X.state.point,qt.pointLightShadows.value=X.state.pointShadow,qt.hemisphereLights.value=X.state.hemi,qt.directionalShadowMap.value=X.state.directionalShadowMap,qt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,qt.spotShadowMap.value=X.state.spotShadowMap,qt.spotLightMatrix.value=X.state.spotLightMatrix,qt.spotLightMap.value=X.state.spotLightMap,qt.pointShadowMap.value=X.state.pointShadowMap,qt.pointShadowMatrix.value=X.state.pointShadowMatrix),Z.currentProgram=Wt,Z.uniformsList=null,Wt}function Zh(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=pr.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function Jh(T,z){let $=Jt.get(T);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function lp(T,z,$,Z,X){z.isScene!==!0&&(z=Lt),P.resetTextureUnits();let xt=z.fog,Ct=Z.isMeshStandardMaterial?z.environment:null,Ut=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Jn,Ft=(Z.isMeshStandardMaterial?Y:w).get(Z.envMap||Ct),jt=Z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Wt=!!$.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),qt=!!$.morphAttributes.position,Qe=!!$.morphAttributes.normal,Gn=!!$.morphAttributes.color,an=wi;Z.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(an=_.toneMapping);let Di=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ve=Di!==void 0?Di.length:0,ee=Jt.get(Z),Cl=g.state.lights;if(tt===!0&&(ut===!0||T!==M)){let $n=T===M&&Z.id===U;Qt.setState(Z,T,$n)}let qe=!1;Z.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==Cl.state.version||ee.outputColorSpace!==Ut||X.isBatchedMesh&&ee.batching===!1||!X.isBatchedMesh&&ee.batching===!0||X.isInstancedMesh&&ee.instancing===!1||!X.isInstancedMesh&&ee.instancing===!0||X.isSkinnedMesh&&ee.skinning===!1||!X.isSkinnedMesh&&ee.skinning===!0||X.isInstancedMesh&&ee.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&ee.instancingColor===!1&&X.instanceColor!==null||ee.envMap!==Ft||Z.fog===!0&&ee.fog!==xt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==Qt.numPlanes||ee.numIntersection!==Qt.numIntersection)||ee.vertexAlphas!==jt||ee.vertexTangents!==Wt||ee.morphTargets!==qt||ee.morphNormals!==Qe||ee.morphColors!==Gn||ee.toneMapping!==an||Gt.isWebGL2===!0&&ee.morphTargetsCount!==Ve)&&(qe=!0):(qe=!0,ee.__version=Z.version);let gs=ee.currentProgram;qe===!0&&(gs=To(Z,z,X));let Qh=!1,Wr=!1,Pl=!1,xn=gs.getUniforms(),_s=ee.uniforms;if(Tt.useProgram(gs.program)&&(Qh=!0,Wr=!0,Pl=!0),Z.id!==U&&(U=Z.id,Wr=!0),Qh||M!==T){xn.setValue(W,"projectionMatrix",T.projectionMatrix),xn.setValue(W,"viewMatrix",T.matrixWorldInverse);let $n=xn.map.cameraPosition;$n!==void 0&&$n.setValue(W,Dt.setFromMatrixPosition(T.matrixWorld)),Gt.logarithmicDepthBuffer&&xn.setValue(W,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&xn.setValue(W,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Wr=!0,Pl=!0)}if(X.isSkinnedMesh){xn.setOptional(W,X,"bindMatrix"),xn.setOptional(W,X,"bindMatrixInverse");let $n=X.skeleton;$n&&(Gt.floatVertexTextures?($n.boneTexture===null&&$n.computeBoneTexture(),xn.setValue(W,"boneTexture",$n.boneTexture,P)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}X.isBatchedMesh&&(xn.setOptional(W,X,"batchingTexture"),xn.setValue(W,"batchingTexture",X._matricesTexture,P));let Ll=$.morphAttributes;if((Ll.position!==void 0||Ll.normal!==void 0||Ll.color!==void 0&&Gt.isWebGL2===!0)&&se.update(X,$,gs),(Wr||ee.receiveShadow!==X.receiveShadow)&&(ee.receiveShadow=X.receiveShadow,xn.setValue(W,"receiveShadow",X.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(_s.envMap.value=Ft,_s.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),Wr&&(xn.setValue(W,"toneMappingExposure",_.toneMappingExposure),ee.needsLights&&cp(_s,Pl),xt&&Z.fog===!0&&yt.refreshFogUniforms(_s,xt),yt.refreshMaterialUniforms(_s,Z,O,j,mt),pr.upload(W,Zh(ee),_s,P)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(pr.upload(W,Zh(ee),_s,P),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&xn.setValue(W,"center",X.center),xn.setValue(W,"modelViewMatrix",X.modelViewMatrix),xn.setValue(W,"normalMatrix",X.normalMatrix),xn.setValue(W,"modelMatrix",X.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let $n=Z.uniformsGroups;for(let Il=0,up=$n.length;Il<up;Il++)if(Gt.isWebGL2){let jh=$n[Il];ye.update(jh,gs),ye.bind(jh,gs)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return gs}function cp(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function hp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(T,z,$){Jt.get(T.texture).__webglTexture=z,Jt.get(T.depthTexture).__webglTexture=$;let Z=Jt.get(T);Z.__hasExternalTextures=!0,Z.__hasExternalTextures&&(Z.__autoAllocateDepthBuffer=$===void 0,Z.__autoAllocateDepthBuffer||Nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(T,z){let $=Jt.get(T);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,$=0){A=T,b=z,S=$;let Z=!0,X=null,xt=!1,Ct=!1;if(T){let Ft=Jt.get(T);Ft.__useDefaultFramebuffer!==void 0?(Tt.bindFramebuffer(W.FRAMEBUFFER,null),Z=!1):Ft.__webglFramebuffer===void 0?P.setupRenderTarget(T):Ft.__hasExternalTextures&&P.rebindTextures(T,Jt.get(T.texture).__webglTexture,Jt.get(T.depthTexture).__webglTexture);let jt=T.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Ct=!0);let Wt=Jt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Wt[z])?X=Wt[z][$]:X=Wt[z],xt=!0):Gt.isWebGL2&&T.samples>0&&P.useMultisampledRTT(T)===!1?X=Jt.get(T).__webglMultisampledFramebuffer:Array.isArray(Wt)?X=Wt[$]:X=Wt,E.copy(T.viewport),V.copy(T.scissor),Q=T.scissorTest}else E.copy(it).multiplyScalar(O).floor(),V.copy(et).multiplyScalar(O).floor(),Q=at;if(Tt.bindFramebuffer(W.FRAMEBUFFER,X)&&Gt.drawBuffers&&Z&&Tt.drawBuffers(T,X),Tt.viewport(E),Tt.scissor(V),Tt.setScissorTest(Q),xt){let Ft=Jt.get(T.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ft.__webglTexture,$)}else if(Ct){let Ft=Jt.get(T.texture),jt=z||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ft.__webglTexture,$||0,jt)}U=-1},this.readRenderTargetPixels=function(T,z,$,Z,X,xt,Ct){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Jt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ct!==void 0&&(Ut=Ut[Ct]),Ut){Tt.bindFramebuffer(W.FRAMEBUFFER,Ut);try{let Ft=T.texture,jt=Ft.format,Wt=Ft.type;if(jt!==ui&&St.convert(jt)!==W.getParameter(W.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let qt=Wt===Fn&&(Nt.has("EXT_color_buffer_half_float")||Gt.isWebGL2&&Nt.has("EXT_color_buffer_float"));if(Wt!==rs&&St.convert(Wt)!==W.getParameter(W.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Wt===is&&(Gt.isWebGL2||Nt.has("OES_texture_float")||Nt.has("WEBGL_color_buffer_float")))&&!qt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-Z&&$>=0&&$<=T.height-X&&W.readPixels(z,$,Z,X,St.convert(jt),St.convert(Wt),xt)}finally{let Ft=A!==null?Jt.get(A).__webglFramebuffer:null;Tt.bindFramebuffer(W.FRAMEBUFFER,Ft)}}},this.copyFramebufferToTexture=function(T,z,$=0){let Z=Math.pow(2,-$),X=Math.floor(z.image.width*Z),xt=Math.floor(z.image.height*Z);P.setTexture2D(z,0),W.copyTexSubImage2D(W.TEXTURE_2D,$,0,0,T.x,T.y,X,xt),Tt.unbindTexture()},this.copyTextureToTexture=function(T,z,$,Z=0){let X=z.image.width,xt=z.image.height,Ct=St.convert($.format),Ut=St.convert($.type);P.setTexture2D($,0),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,$.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,$.unpackAlignment),z.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Z,T.x,T.y,X,xt,Ct,Ut,z.image.data):z.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Z,T.x,T.y,z.mipmaps[0].width,z.mipmaps[0].height,Ct,z.mipmaps[0].data):W.texSubImage2D(W.TEXTURE_2D,Z,T.x,T.y,Ct,Ut,z.image),Z===0&&$.generateMipmaps&&W.generateMipmap(W.TEXTURE_2D),Tt.unbindTexture()},this.copyTextureToTexture3D=function(T,z,$,Z,X=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let xt=T.max.x-T.min.x+1,Ct=T.max.y-T.min.y+1,Ut=T.max.z-T.min.z+1,Ft=St.convert(Z.format),jt=St.convert(Z.type),Wt;if(Z.isData3DTexture)P.setTexture3D(Z,0),Wt=W.TEXTURE_3D;else if(Z.isDataArrayTexture||Z.isCompressedArrayTexture)P.setTexture2DArray(Z,0),Wt=W.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,Z.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,Z.unpackAlignment);let qt=W.getParameter(W.UNPACK_ROW_LENGTH),Qe=W.getParameter(W.UNPACK_IMAGE_HEIGHT),Gn=W.getParameter(W.UNPACK_SKIP_PIXELS),an=W.getParameter(W.UNPACK_SKIP_ROWS),Di=W.getParameter(W.UNPACK_SKIP_IMAGES),Ve=$.isCompressedTexture?$.mipmaps[X]:$.image;W.pixelStorei(W.UNPACK_ROW_LENGTH,Ve.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ve.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,T.min.x),W.pixelStorei(W.UNPACK_SKIP_ROWS,T.min.y),W.pixelStorei(W.UNPACK_SKIP_IMAGES,T.min.z),$.isDataTexture||$.isData3DTexture?W.texSubImage3D(Wt,X,z.x,z.y,z.z,xt,Ct,Ut,Ft,jt,Ve.data):$.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),W.compressedTexSubImage3D(Wt,X,z.x,z.y,z.z,xt,Ct,Ut,Ft,Ve.data)):W.texSubImage3D(Wt,X,z.x,z.y,z.z,xt,Ct,Ut,Ft,jt,Ve),W.pixelStorei(W.UNPACK_ROW_LENGTH,qt),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Qe),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Gn),W.pixelStorei(W.UNPACK_SKIP_ROWS,an),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Di),X===0&&Z.generateMipmaps&&W.generateMipmap(Wt),Tt.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?P.setTextureCube(T,0):T.isData3DTexture?P.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?P.setTexture2DArray(T,0):P.setTexture2D(T,0),Tt.unbindTexture()},this.resetState=function(){b=0,S=0,A=null,Tt.reset(),$t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===ih?"display-p3":"srgb",e.unpackColorSpace=Me.workingColorSpace===Fa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Se?As:Xd}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===As?Se:Jn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Bc=class extends ro{};Bc.prototype.isWebGL1Renderer=!0;var Sa=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new pt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Sr=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},Fc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=os()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=os()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=os()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ln=new L,wa=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix4(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyNormalMatrix(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.transformDirection(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Hi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Hi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Hi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Hi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array),r=be(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},cs=class extends Ti{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},rr,Kr=new L,or=new L,ar=new L,lr=new wt,Zr=new wt,sf=new ce,Ko=new L,Jr=new L,Zo=new L,xd=new wt,cc=new wt,Md=new wt,Cs=class extends dn{constructor(t=new cs){if(super(),this.isSprite=!0,this.type="Sprite",rr===void 0){rr=new we;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fc(e,5);rr.setIndex([0,1,2,0,2,3]),rr.setAttribute("position",new wa(n,3,0,!1)),rr.setAttribute("uv",new wa(n,2,3,!1))}this.geometry=rr,this.material=t,this.center=new wt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),or.setFromMatrixScale(this.matrixWorld),sf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ar.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&or.multiplyScalar(-ar.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Jo(Ko.set(-.5,-.5,0),ar,o,or,s,r),Jo(Jr.set(.5,-.5,0),ar,o,or,s,r),Jo(Zo.set(.5,.5,0),ar,o,or,s,r),xd.set(0,0),cc.set(1,0),Md.set(1,1);let a=t.ray.intersectTriangle(Ko,Jr,Zo,!1,Kr);if(a===null&&(Jo(Jr.set(-.5,.5,0),ar,o,or,s,r),cc.set(0,1),a=t.ray.intersectTriangle(Ko,Zo,Jr,!1,Kr),a===null))return;let l=t.ray.origin.distanceTo(Kr);l<t.near||l>t.far||e.push({distance:l,point:Kr.clone(),uv:ss.getInterpolation(Kr,Ko,Jr,Zo,xd,cc,Md,new wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Jo(i,t,e,n,s,r){lr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Zr.x=r*lr.x-s*lr.y,Zr.y=s*lr.x+r*lr.y):Zr.copy(lr),i.copy(t),i.x+=Zr.x,i.y+=Zr.y,i.applyMatrix4(sf)}var Ea=class extends Ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},cr=new ce,bd=new ce,Qo=[],Sd=new Wi,nv=new ce,Qr=new Xt,jr=new Xi,Ta=class extends Xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ea(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,nv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cr),Sd.copy(t.boundingBox).applyMatrix4(cr),this.boundingBox.union(Sd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cr),jr.copy(t.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Qr.geometry=this.geometry,Qr.material=this.material,Qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(n),t.ray.intersectsSphere(jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cr),bd.multiplyMatrices(n,cr),Qr.matrixWorld=bd,Qr.raycast(t,Qo);for(let o=0,a=Qo.length;o<a;o++){let l=Qo[o];l.instanceId=r,l.object=this,e.push(l)}Qo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ea(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var hs=class extends Ti{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},wd=new L,Ed=new L,Td=new ce,hc=new io,jo=new Xi,zc=class extends dn{constructor(t=new we,e=new hs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)wd.fromBufferAttribute(e,s-1),Ed.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=wd.distanceTo(Ed);t.setAttribute("lineDistance",new Yt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(s),jo.radius+=r,t.ray.intersectsSphere(jo)===!1)return;Td.copy(s).invert(),hc.copy(t.ray).applyMatrix4(Td);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new L,h=new L,u=new L,d=new L,f=this.isLineSegments?2:1,p=n.index,g=n.attributes.position;if(p!==null){let m=Math.max(0,o.start),v=Math.min(p.count,o.start+o.count);for(let _=m,x=v-1;_<x;_+=f){let b=p.getX(_),S=p.getX(_+1);if(c.fromBufferAttribute(g,b),h.fromBufferAttribute(g,S),hc.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let U=t.ray.origin.distanceTo(d);U<t.near||U>t.far||e.push({distance:U,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,o.start),v=Math.min(g.count,o.start+o.count);for(let _=m,x=v-1;_<x;_+=f){if(c.fromBufferAttribute(g,_),h.fromBufferAttribute(g,_+1),hc.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let S=t.ray.origin.distanceTo(d);S<t.near||S>t.far||e.push({distance:S,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Ad=new L,Rd=new L,Ps=class extends zc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ad.fromBufferAttribute(e,s),Rd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ad.distanceTo(Rd);t.setAttribute("lineDistance",new Yt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var oo=class extends Ti{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cd=new ce,Hc=new io,ta=new Xi,ea=new L,wr=class extends dn{constructor(t=new we,e=new oo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(s),ta.radius+=r,t.ray.intersectsSphere(ta)===!1)return;Cd.copy(s).invert(),Hc.copy(t.ray).applyMatrix4(Cd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,y=f;p<y;p++){let g=c.getX(p);ea.fromBufferAttribute(u,g),Pd(ea,g,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,y=f;p<y;p++)ea.fromBufferAttribute(u,p),Pd(ea,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pd(i,t,e,n,s,r,o){let a=Hc.distanceSqToPoint(i);if(a<e){let l=new L;Hc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,object:o})}}var qn=class extends Qn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fi=class i extends we{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,y=[],g=n/2,m=0;v(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(f,2));function v(){let x=new L,b=new L,S=0,A=(e-t)/n;for(let U=0;U<=r;U++){let M=[],E=U/r,V=E*(e-t)+t;for(let Q=0;Q<=s;Q++){let rt=Q/s,k=rt*l+a,H=Math.sin(k),j=Math.cos(k);b.x=V*H,b.y=-E*n+g,b.z=V*j,u.push(b.x,b.y,b.z),x.set(H,A,j).normalize(),d.push(x.x,x.y,x.z),f.push(rt,1-E),M.push(p++)}y.push(M)}for(let U=0;U<s;U++)for(let M=0;M<r;M++){let E=y[M][U],V=y[M+1][U],Q=y[M+1][U+1],rt=y[M][U+1];h.push(E,V,rt),h.push(V,Q,rt),S+=6}c.addGroup(m,S,0),m+=S}function _(x){let b=p,S=new wt,A=new L,U=0,M=x===!0?t:e,E=x===!0?1:-1;for(let Q=1;Q<=s;Q++)u.push(0,g*E,0),d.push(0,E,0),f.push(.5,.5),p++;let V=p;for(let Q=0;Q<=s;Q++){let k=Q/s*l+a,H=Math.cos(k),j=Math.sin(k);A.x=M*j,A.y=g*E,A.z=M*H,u.push(A.x,A.y,A.z),d.push(0,E,0),S.x=H*.5+.5,S.y=j*.5*E+.5,f.push(S.x,S.y),p++}for(let Q=0;Q<s;Q++){let rt=b+Q,k=V+Q;x===!0?h.push(k,k+1,rt):h.push(k+1,k,rt),U+=3}c.addGroup(m,U,x===!0?1:2),m+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ao=class i extends fi{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Aa=class i extends we{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new L,x=new L,b=new L;for(let S=0;S<e.length;S+=3)f(e[S+0],_),f(e[S+1],x),f(e[S+2],b),l(_,x,b,v)}function l(v,_,x,b){let S=b+1,A=[];for(let U=0;U<=S;U++){A[U]=[];let M=v.clone().lerp(x,U/S),E=_.clone().lerp(x,U/S),V=S-U;for(let Q=0;Q<=V;Q++)Q===0&&U===S?A[U][Q]=M:A[U][Q]=M.clone().lerp(E,Q/V)}for(let U=0;U<S;U++)for(let M=0;M<2*(S-U)-1;M++){let E=Math.floor(M/2);M%2===0?(d(A[U][E+1]),d(A[U+1][E]),d(A[U][E])):(d(A[U][E+1]),d(A[U+1][E+1]),d(A[U+1][E]))}}function c(v){let _=new L;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(v),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function h(){let v=new L;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let x=g(v)/2/Math.PI+.5,b=m(v)/Math.PI+.5;o.push(x,1-b)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){let _=o[v+0],x=o[v+2],b=o[v+4],S=Math.max(_,x,b),A=Math.min(_,x,b);S>.9&&A<.1&&(_<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,_){let x=v*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function p(){let v=new L,_=new L,x=new L,b=new L,S=new wt,A=new wt,U=new wt;for(let M=0,E=0;M<r.length;M+=9,E+=6){v.set(r[M+0],r[M+1],r[M+2]),_.set(r[M+3],r[M+4],r[M+5]),x.set(r[M+6],r[M+7],r[M+8]),S.set(o[E+0],o[E+1]),A.set(o[E+2],o[E+3]),U.set(o[E+4],o[E+5]),b.copy(v).add(_).add(x).divideScalar(3);let V=g(b);y(S,E+0,v,V),y(A,E+2,_,V),y(U,E+4,x,V)}}function y(v,_,x,b){b<0&&v.x===1&&(o[_]=v.x-1),x.x===0&&x.z===0&&(o[_]=b/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Ra=class i extends Aa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},na=new L,ia=new L,uc=new L,sa=new ss,Ca=class extends we{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(oa*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let p=0;p<l;p+=3){o?(c[0]=o.getX(p),c[1]=o.getX(p+1),c[2]=o.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:y,b:g,c:m}=sa;if(y.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),sa.getNormal(uc),u[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let _=(v+1)%3,x=u[v],b=u[_],S=sa[h[v]],A=sa[h[_]],U=`${x}_${b}`,M=`${b}_${x}`;M in d&&d[M]?(uc.dot(d[M].normal)<=r&&(f.push(S.x,S.y,S.z),f.push(A.x,A.y,A.z)),d[M]=null):U in d||(d[U]={index0:c[v],index1:c[_],normal:uc.clone()})}}for(let p in d)if(d[p]){let{index0:y,index1:g}=d[p];na.fromBufferAttribute(a,y),ia.fromBufferAttribute(a,g),f.push(na.x,na.y,na.z),f.push(ia.x,ia.y,ia.z)}this.setAttribute("position",new Yt(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var Pa=class i extends Aa{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var lo=class i extends we{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new L,d=new L,f=[],p=[],y=[],g=[];for(let m=0;m<=n;m++){let v=[],_=m/n,x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let S=b/e;u.x=-t*Math.cos(s+S*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+S*r)*Math.sin(o+_*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),g.push(S+x,1-_),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let _=h[m][v+1],x=h[m][v],b=h[m+1][v],S=h[m+1][v+1];(m!==0||o>0)&&f.push(_,x,S),(m!==n-1||l<Math.PI)&&f.push(x,b,S)}this.setIndex(f),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(y,3)),this.setAttribute("uv",new Yt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var La=class i extends we{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new L,u=new L,d=new L;for(let f=0;f<=n;f++)for(let p=0;p<=s;p++){let y=p/s*r,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(y),u.y=(t+e*Math.cos(g))*Math.sin(y),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=s;p++){let y=(s+1)*f+p-1,g=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,v=(s+1)*f+p;o.push(y,g,v),o.push(g,m,v)}this.setIndex(o),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var $e=class extends Ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qd,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ra(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function iv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Er=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vc=class extends Er{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lu,endingEnd:Lu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Iu:r=t,a=2*e-n;break;case Du:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Iu:o=t,l=2*n-e;break;case Du:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),y=p*p,g=y*p,m=-d*g+2*d*y-d*p,v=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*p+1,_=(-1-f)*g+(1.5+f)*y+.5*p,x=f*g-f*y;for(let b=0;b!==a;++b)r[b]=m*o[h+b]+v*o[c+b]+_*o[l+b]+x*o[u+b];return r}},Gc=class extends Er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Wc=class extends Er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},pi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ra(e,this.TimeBufferType),this.values=ra(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ra(t.times,Array),values:ra(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Vc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case la:e=this.InterpolantFactoryMethodDiscrete;break;case ca:e=this.InterpolantFactoryMethodLinear;break;case Fl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return la;case this.InterpolantFactoryMethodLinear:return ca;case this.InterpolantFactoryMethodSmooth:return Fl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&iv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Fl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let y=e[u+p];if(y!==e[d+p]||y!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=ca;var Ls=class extends pi{};Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=la;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Xc=class extends pi{};Xc.prototype.ValueTypeName="color";var qc=class extends pi{};qc.prototype.ValueTypeName="number";var Yc=class extends Er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ei.slerpFlat(r,0,o,c-a,o,c,l);return r}},co=class extends pi{InterpolantFactoryMethodLinear(t){return new Yc(this.times,this.values,this.getValueSize(),t)}};co.prototype.ValueTypeName="quaternion";co.prototype.DefaultInterpolation=ca;co.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends pi{};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=la;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var $c=class extends pi{};$c.prototype.ValueTypeName="vector";var Kc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}},sv=new Kc,Zc=class{constructor(t){this.manager=t!==void 0?t:sv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Zc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tr=class extends dn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Ia=class extends Tr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},dc=new ce,Ld=new L,Id=new L,Da=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new so,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Ld.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ld),Id.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Id),e.updateMatrixWorld(),dc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(dc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Dd=new ce,to=new L,fc=new L,Jc=class extends Da{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new wt(4,2),this._viewportCount=6,this._viewports=[new Ue(2,1,1,1),new Ue(0,1,1,1),new Ue(3,1,1,1),new Ue(1,1,1,1),new Ue(3,0,1,1),new Ue(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),to.setFromMatrixPosition(t.matrixWorld),n.position.copy(to),fc.copy(n.position),fc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(fc),n.updateMatrixWorld(),s.makeTranslation(-to.x,-to.y,-to.z),Dd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dd)}},Na=class extends Tr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Jc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Qc=class extends Da{constructor(){super(new Mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ka=class extends Tr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new Qc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Ua=class extends Tr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Oa=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Nd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Nd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Nd(){return(typeof performance>"u"?Date:performance).now()}var rh="\\[\\]\\.:\\/",rv=new RegExp("["+rh+"]","g"),oh="[^"+rh+"]",ov="[^"+rh.replace("\\.","")+"]",av=/((?:WC+[\/:])*)/.source.replace("WC",oh),lv=/(WCOD+)?/.source.replace("WCOD",ov),cv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oh),hv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oh),uv=new RegExp("^"+av+lv+cv+hv+"$"),dv=["material","materials","bones","map"],jc=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(rv,"")}static parseTrackName(t){let e=uv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);dv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=jc;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:th}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=th);function Va(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function fv(i){let t=Va(i),e=new Uint8Array(256);for(let s=0;s<256;s++)e[s]=s;for(let s=255;s>0;s--){let r=Math.floor(t()*(s+1)),o=e[s];e[s]=e[r],e[r]=o}let n=new Uint8Array(512);for(let s=0;s<512;s++)n[s]=e[s&255];return n}var ho=i=>i*i*i*(i*(i*6-15)+10),Ai=(i,t,e)=>i+(t-i)*e;function Ha(i,t,e){switch(i&7){case 0:return t+e;case 1:return-t+e;case 2:return t-e;case 3:return-t-e;case 4:return t;case 5:return-t;case 6:return e;default:return-e}}function zn(i){let t=fv(i);return function(e,n){let s=Math.floor(e)&255,r=Math.floor(n)&255,o=e-Math.floor(e),a=n-Math.floor(n),l=ho(o),c=ho(a),h=t[t[s]+r],u=t[t[s]+r+1],d=t[t[s+1]+r],f=t[t[s+1]+r+1],p=Ai(Ha(h,o,a),Ha(d,o-1,a),l),y=Ai(Ha(u,o,a-1),Ha(f,o-1,a-1),l);return Ai(p,y,c)*.7}}function us(i,t,e,n){let s=n+i*374761393+t*668265263+e*2147483647;return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)/4294967296}function ah(i){return function(t,e,n){let s=Math.floor(t),r=Math.floor(e),o=Math.floor(n),a=t-s,l=e-r,c=n-o,h=ho(a),u=ho(l),d=ho(c),f=us(s,r,o,i),p=us(s+1,r,o,i),y=us(s,r+1,o,i),g=us(s+1,r+1,o,i),m=us(s,r,o+1,i),v=us(s+1,r,o+1,i),_=us(s,r+1,o+1,i),x=us(s+1,r+1,o+1,i),b=Ai(f,p,h),S=Ai(y,g,h),A=Ai(m,v,h),U=Ai(_,x,h);return Ai(Ai(b,S,u),Ai(A,U,u),d)}}function Hn(i,t,e,n=4,s=2,r=.5){let o=1,a=1,l=0,c=0;for(let h=0;h<n;h++)l+=i(t*a,e*a)*o,c+=o,o*=r,a*=s;return l/c}function lh(i,t,e,n=4,s=2.05,r=.52){let o=1,a=1,l=0,c=0;for(let h=0;h<n;h++){let u=1-Math.abs(i(t*a,e*a));u*=u,l+=u*o,c+=o,o*=r,a*=s}return l/c}function ei(i,t,e){return i<t?t:i>e?e:i}function fn(i,t,e){let n=ei((e-i)/(t-i),0,1);return n*n*(3-2*n)}function Et(i,t,e){let n=e+Math.imul(i,374761393)+Math.imul(t,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}var Ga=["grass_top","grass_side","dirt","stone","cobble","sand","sandstone_side","sandstone_top","gravel","log_oak_side","log_oak_top","planks_oak","leaves_oak","log_birch_side","log_birch_top","leaves_birch","log_spruce_side","log_spruce_top","leaves_spruce","snow_top","snow_side","ice","bedrock","coal_ore","iron_ore","gold_ore","mossy_cobble","stone_bricks","glowstone","clay","tall_grass","flower_red","flower_yellow","cactus_side","cactus_top","planks_dark","leaves_dark","obsidian","water_top","unknown","glass","planks_birch","planks_spruce","wool_white","wool_red","wool_blue","torch","crafting_top","crafting_side","furnace_top","furnace_side","chest_top","chest_side","bricks","polished_stone","lantern","mossy_bricks","cherry_log_side","cherry_log_top","cherry_leaves","planks_cherry","diamond_ore","wool_yellow","wool_black","deepslate","cobbled_deepslate","deepslate_bricks","polished_deepslate","gold_block","iron_block","coal_block","emerald_ore","emerald_block","lapis_ore","lapis_block","terracotta","wool_green","wool_orange","wool_cyan","wool_purple","wool_pink","moss_block","hay_top","hay_side","bookshelf","cornflower","dead_bush","lily_pad","pumpkin_side","pumpkin_top","pumpkin_face","granite","polished_granite","andesite","polished_andesite","diorite","polished_diorite","wool_lime","wool_brown","smooth_stone","basalt","polished_basalt","tuff","calcite","packed_ice","mud"],C=Object.fromEntries(Ga.map((i,t)=>[i,t])),Ee=[{id:0,key:"air",name:"\u7A7A\u6C14",solid:!1,opaque:!1,transparent:!0},{id:1,key:"grass",name:"\u8349\u65B9\u5757",top:C.grass_top,side:C.grass_side,bottom:C.dirt,solid:!0,opaque:!0,hardness:.42,particle:7314495},{id:2,key:"dirt",name:"\u6CE5\u571F",top:C.dirt,side:C.dirt,bottom:C.dirt,solid:!0,opaque:!0,hardness:.4,particle:8017462},{id:3,key:"stone",name:"\u77F3\u5934",top:C.stone,side:C.stone,bottom:C.stone,solid:!0,opaque:!0,hardness:1.15,particle:9080208},{id:4,key:"cobblestone",name:"\u5706\u77F3",top:C.cobble,side:C.cobble,bottom:C.cobble,solid:!0,opaque:!0,hardness:1.05,particle:8290949},{id:5,key:"sand",name:"\u6C99\u5B50",top:C.sand,side:C.sand,bottom:C.sand,solid:!0,opaque:!0,hardness:.35,particle:14206867},{id:6,key:"sandstone",name:"\u7802\u5CA9",top:C.sandstone_top,side:C.sandstone_side,bottom:C.sandstone_top,solid:!0,opaque:!0,hardness:.8,particle:13482887},{id:7,key:"gravel",name:"\u6C99\u783E",top:C.gravel,side:C.gravel,bottom:C.gravel,solid:!0,opaque:!0,hardness:.55,particle:9143673},{id:8,key:"oak_log",name:"\u6A61\u6728\u539F\u6728",top:C.log_oak_top,side:C.log_oak_side,bottom:C.log_oak_top,solid:!0,opaque:!0,hardness:.85,particle:8150070},{id:9,key:"oak_planks",name:"\u6A61\u6728\u6728\u677F",top:C.planks_oak,side:C.planks_oak,bottom:C.planks_oak,solid:!0,opaque:!0,hardness:.75,particle:11568462},{id:10,key:"oak_leaves",name:"\u6A61\u6811\u6811\u53F6",top:C.leaves_oak,side:C.leaves_oak,bottom:C.leaves_oak,solid:!0,cutout:!0,cullSame:!0,sway:.3,hardness:.2,particle:5340719},{id:11,key:"water",name:"\u6C34",top:C.water_top,side:C.water_top,bottom:C.water_top,solid:!1,water:!0,transparent:!0},{id:12,key:"snow",name:"\u96EA\u5757",top:C.snow_top,side:C.snow_side,bottom:C.snow_top,solid:!0,opaque:!0,hardness:.4,particle:15266555},{id:13,key:"ice",name:"\u51B0",top:C.ice,side:C.ice,bottom:C.ice,solid:!0,opaque:!0,hardness:.6,particle:11131116},{id:14,key:"bedrock",name:"\u57FA\u5CA9",top:C.bedrock,side:C.bedrock,bottom:C.bedrock,solid:!0,opaque:!0,hardness:999,particle:3882821},{id:15,key:"coal_ore",name:"\u7164\u77FF\u77F3",top:C.coal_ore,side:C.coal_ore,bottom:C.coal_ore,solid:!0,opaque:!0,hardness:1.2,particle:7238263},{id:16,key:"iron_ore",name:"\u94C1\u77FF\u77F3",top:C.iron_ore,side:C.iron_ore,bottom:C.iron_ore,solid:!0,opaque:!0,hardness:1.35,particle:10125940},{id:17,key:"gold_ore",name:"\u91D1\u77FF\u77F3",top:C.gold_ore,side:C.gold_ore,bottom:C.gold_ore,solid:!0,opaque:!0,hardness:1.35,particle:12098133},{id:18,key:"mossy_cobblestone",name:"\u82D4\u77F3",top:C.mossy_cobble,side:C.mossy_cobble,bottom:C.mossy_cobble,solid:!0,opaque:!0,hardness:1,particle:7176026},{id:19,key:"stone_bricks",name:"\u77F3\u7816",top:C.stone_bricks,side:C.stone_bricks,bottom:C.stone_bricks,solid:!0,opaque:!0,hardness:1.1,particle:8685708},{id:20,key:"glowstone",name:"\u8424\u77F3",top:C.glowstone,side:C.glowstone,bottom:C.glowstone,solid:!0,opaque:!0,hardness:.5,emissive:1,light:1,particle:16766074},{id:21,key:"clay",name:"\u9ECF\u571F",top:C.clay,side:C.clay,bottom:C.clay,solid:!0,opaque:!0,hardness:.5,particle:10134956},{id:22,key:"tall_grass",name:"\u9AD8\u8349",top:C.tall_grass,side:C.tall_grass,bottom:C.tall_grass,solid:!1,cross:!0,cutout:!0,sway:1,hardness:.05,particle:7314495},{id:23,key:"flower_red",name:"\u865E\u7F8E\u4EBA",top:C.flower_red,side:C.flower_red,bottom:C.flower_red,solid:!1,cross:!0,cutout:!0,sway:1,hardness:.05,particle:12600111},{id:24,key:"flower_yellow",name:"\u84B2\u516C\u82F1",top:C.flower_yellow,side:C.flower_yellow,bottom:C.flower_yellow,solid:!1,cross:!0,cutout:!0,sway:1,hardness:.05,particle:14861116},{id:25,key:"cactus",name:"\u4ED9\u4EBA\u638C",top:C.cactus_top,side:C.cactus_side,bottom:C.cactus_top,solid:!0,opaque:!0,hardness:.55,particle:5208629},{id:26,key:"birch_log",name:"\u767D\u6866\u539F\u6728",top:C.log_birch_top,side:C.log_birch_side,bottom:C.log_birch_top,solid:!0,opaque:!0,hardness:.85,particle:14078660},{id:27,key:"birch_leaves",name:"\u767D\u6866\u6811\u53F6",top:C.leaves_birch,side:C.leaves_birch,bottom:C.leaves_birch,solid:!0,cutout:!0,cullSame:!0,sway:.3,hardness:.2,particle:8165948},{id:28,key:"spruce_log",name:"\u4E91\u6749\u539F\u6728",top:C.log_spruce_top,side:C.log_spruce_side,bottom:C.log_spruce_top,solid:!0,opaque:!0,hardness:.85,particle:5980716},{id:29,key:"spruce_leaves",name:"\u4E91\u6749\u6811\u53F6",top:C.leaves_spruce,side:C.leaves_spruce,bottom:C.leaves_spruce,solid:!0,cutout:!0,cullSame:!0,sway:.28,hardness:.2,particle:4022322},{id:30,key:"glass",name:"\u73BB\u7483",top:C.glass,side:C.glass,bottom:C.glass,solid:!0,glass:!0,transparent:!0,hardness:.35,particle:13625586},{id:31,key:"birch_planks",name:"\u767D\u6866\u6728\u677F",top:C.planks_birch,side:C.planks_birch,bottom:C.planks_birch,solid:!0,opaque:!0,hardness:.75,particle:13154705},{id:32,key:"spruce_planks",name:"\u4E91\u6749\u6728\u677F",top:C.planks_spruce,side:C.planks_spruce,bottom:C.planks_spruce,solid:!0,opaque:!0,hardness:.75,particle:8215611},{id:33,key:"wool_white",name:"\u767D\u8272\u7F8A\u6BDB",top:C.wool_white,side:C.wool_white,bottom:C.wool_white,solid:!0,opaque:!0,hardness:.4,particle:15527922},{id:34,key:"wool_red",name:"\u7EA2\u8272\u7F8A\u6BDB",top:C.wool_red,side:C.wool_red,bottom:C.wool_red,solid:!0,opaque:!0,hardness:.4,particle:12077642},{id:35,key:"wool_blue",name:"\u84DD\u8272\u7F8A\u6BDB",top:C.wool_blue,side:C.wool_blue,bottom:C.wool_blue,solid:!0,opaque:!0,hardness:.4,particle:4878256},{id:36,key:"torch",name:"\u706B\u628A",top:C.torch,side:C.torch,bottom:C.torch,solid:!1,cross:!0,cutout:!0,emissive:1,light:1,hardness:.05,particle:16761962},{id:37,key:"crafting_table",name:"\u5DE5\u4F5C\u53F0",top:C.crafting_top,side:C.crafting_side,bottom:C.crafting_top,solid:!0,opaque:!0,hardness:.8,particle:11108687,interactive:"crafting"},{id:38,key:"furnace",name:"\u7194\u7089",top:C.furnace_top,side:C.furnace_side,bottom:C.furnace_top,solid:!0,opaque:!0,hardness:1.2,particle:8224900,interactive:"furnace"},{id:39,key:"chest",name:"\u7BB1\u5B50",top:C.chest_top,side:C.chest_side,bottom:C.chest_top,solid:!0,opaque:!0,hardness:.7,particle:10253364,interactive:"chest"},{id:40,key:"obsidian",name:"\u9ED1\u66DC\u77F3",top:C.obsidian,side:C.obsidian,bottom:C.obsidian,solid:!0,opaque:!0,hardness:6.5,particle:3813202},{id:41,key:"bricks",name:"\u7EA2\u7816\u5757",top:C.bricks,side:C.bricks,bottom:C.bricks,solid:!0,opaque:!0,hardness:1.15,particle:10246724},{id:42,key:"polished_stone",name:"\u629B\u5149\u77F3",top:C.polished_stone,side:C.polished_stone,bottom:C.polished_stone,solid:!0,opaque:!0,hardness:1.05,particle:10659498},{id:43,key:"lantern",name:"\u706F\u7B3C",top:C.lantern,side:C.lantern,bottom:C.lantern,solid:!0,opaque:!0,hardness:.5,emissive:1,light:1,particle:16764806},{id:44,key:"mossy_bricks",name:"\u82D4\u77F3\u7816",top:C.mossy_bricks,side:C.mossy_bricks,bottom:C.mossy_bricks,solid:!0,opaque:!0,hardness:1.1,particle:7635036},{id:45,key:"cherry_log",name:"\u6A31\u82B1\u539F\u6728",top:C.cherry_log_top,side:C.cherry_log_side,bottom:C.cherry_log_top,solid:!0,opaque:!0,hardness:.85,particle:8015944},{id:46,key:"cherry_leaves",name:"\u6A31\u82B1\u6811\u53F6",top:C.cherry_leaves,side:C.cherry_leaves,bottom:C.cherry_leaves,solid:!0,cutout:!0,cullSame:!0,sway:.34,hardness:.2,particle:15115192},{id:47,key:"cherry_planks",name:"\u6A31\u82B1\u6728\u677F",top:C.planks_cherry,side:C.planks_cherry,bottom:C.planks_cherry,solid:!0,opaque:!0,hardness:.75,particle:13537182},{id:48,key:"diamond_ore",name:"\u94BB\u77F3\u77FF\u77F3",top:C.diamond_ore,side:C.diamond_ore,bottom:C.diamond_ore,solid:!0,opaque:!0,hardness:2.2,particle:733e4},{id:49,key:"wool_yellow",name:"\u9EC4\u8272\u7F8A\u6BDB",top:C.wool_yellow,side:C.wool_yellow,bottom:C.wool_yellow,solid:!0,opaque:!0,hardness:.4,particle:14204238},{id:50,key:"wool_black",name:"\u9ED1\u8272\u7F8A\u6BDB",top:C.wool_black,side:C.wool_black,bottom:C.wool_black,solid:!0,opaque:!0,hardness:.4,particle:3817285},{id:51,key:"deepslate",name:"\u6DF1\u677F\u5CA9",top:C.deepslate,side:C.deepslate,bottom:C.deepslate,solid:!0,opaque:!0,hardness:1.7,particle:3816514},{id:52,key:"cobbled_deepslate",name:"\u6DF1\u677F\u5CA9\u5706\u77F3",top:C.cobbled_deepslate,side:C.cobbled_deepslate,bottom:C.cobbled_deepslate,solid:!0,opaque:!0,hardness:1.6,particle:4474702},{id:53,key:"deepslate_bricks",name:"\u6DF1\u677F\u5CA9\u7816",top:C.deepslate_bricks,side:C.deepslate_bricks,bottom:C.deepslate_bricks,solid:!0,opaque:!0,hardness:1.65,particle:3948358},{id:54,key:"polished_deepslate",name:"\u629B\u5149\u6DF1\u677F\u5CA9",top:C.polished_deepslate,side:C.polished_deepslate,bottom:C.polished_deepslate,solid:!0,opaque:!0,hardness:1.65,particle:4343116},{id:55,key:"gold_block",name:"\u91D1\u5757",top:C.gold_block,side:C.gold_block,bottom:C.gold_block,solid:!0,opaque:!0,hardness:1.4,particle:14200380},{id:56,key:"iron_block",name:"\u94C1\u5757",top:C.iron_block,side:C.iron_block,bottom:C.iron_block,solid:!0,opaque:!0,hardness:1.4,particle:13159634},{id:57,key:"coal_block",name:"\u7164\u70AD\u5757",top:C.coal_block,side:C.coal_block,bottom:C.coal_block,solid:!0,opaque:!0,hardness:1.3,particle:2895667},{id:58,key:"emerald_ore",name:"\u7EFF\u5B9D\u77F3\u77FF\u77F3",top:C.emerald_ore,side:C.emerald_ore,bottom:C.emerald_ore,solid:!0,opaque:!0,hardness:1.9,particle:5877882},{id:59,key:"emerald_block",name:"\u7EFF\u5B9D\u77F3\u5757",top:C.emerald_block,side:C.emerald_block,bottom:C.emerald_block,solid:!0,opaque:!0,hardness:1.5,particle:3718776},{id:60,key:"lapis_ore",name:"\u9752\u91D1\u77F3\u77FF\u77F3",top:C.lapis_ore,side:C.lapis_ore,bottom:C.lapis_ore,solid:!0,opaque:!0,hardness:1.8,particle:4878256},{id:61,key:"lapis_block",name:"\u9752\u91D1\u77F3\u5757",top:C.lapis_block,side:C.lapis_block,bottom:C.lapis_block,solid:!0,opaque:!0,hardness:1.5,particle:3429542},{id:62,key:"terracotta",name:"\u9676\u74E6",top:C.terracotta,side:C.terracotta,bottom:C.terracotta,solid:!0,opaque:!0,hardness:.85,particle:10902596},{id:63,key:"wool_green",name:"\u7EFF\u8272\u7F8A\u6BDB",top:C.wool_green,side:C.wool_green,bottom:C.wool_green,solid:!0,opaque:!0,hardness:.4,particle:6330942},{id:64,key:"wool_orange",name:"\u6A59\u8272\u7F8A\u6BDB",top:C.wool_orange,side:C.wool_orange,bottom:C.wool_orange,solid:!0,opaque:!0,hardness:.4,particle:14057004},{id:65,key:"wool_cyan",name:"\u9752\u8272\u7F8A\u6BDB",top:C.wool_cyan,side:C.wool_cyan,bottom:C.wool_cyan,solid:!0,opaque:!0,hardness:.4,particle:4758694},{id:66,key:"wool_purple",name:"\u7D2B\u8272\u7F8A\u6BDB",top:C.wool_purple,side:C.wool_purple,bottom:C.wool_purple,solid:!0,opaque:!0,hardness:.4,particle:8407720},{id:67,key:"wool_pink",name:"\u7C89\u8272\u7F8A\u6BDB",top:C.wool_pink,side:C.wool_pink,bottom:C.wool_pink,solid:!0,opaque:!0,hardness:.4,particle:14716072},{id:68,key:"moss_block",name:"\u82D4\u85D3\u5757",top:C.moss_block,side:C.moss_block,bottom:C.moss_block,solid:!0,opaque:!0,hardness:.45,particle:6060600},{id:69,key:"hay_block",name:"\u5E72\u8349\u6346",top:C.hay_top,side:C.hay_side,bottom:C.hay_top,solid:!0,opaque:!0,hardness:.5,particle:12886082},{id:70,key:"bookshelf",name:"\u4E66\u67B6",top:C.bookshelf,side:C.bookshelf,bottom:C.bookshelf,solid:!0,opaque:!0,hardness:.8,particle:9200696},{id:71,key:"cornflower",name:"\u77E2\u8F66\u83CA",top:C.cornflower,side:C.cornflower,bottom:C.cornflower,solid:!1,cross:!0,cutout:!0,sway:1,hardness:.05,particle:5798610},{id:72,key:"dead_bush",name:"\u67AF\u840E\u704C\u6728",top:C.dead_bush,side:C.dead_bush,bottom:C.dead_bush,solid:!1,cross:!0,cutout:!0,sway:.8,hardness:.05,particle:7755834},{id:73,key:"lily_pad",name:"\u7761\u83B2",top:C.lily_pad,side:C.lily_pad,bottom:C.lily_pad,solid:!1,cross:!0,cutout:!0,sway:.4,hardness:.05,particle:5540410},{id:74,key:"pumpkin",name:"\u5357\u74DC",top:C.pumpkin_top,side:C.pumpkin_side,bottom:C.pumpkin_top,solid:!0,opaque:!0,hardness:.9,particle:13005342},{id:75,key:"carved_pumpkin",name:"\u5357\u74DC\u706F",top:C.pumpkin_top,side:C.pumpkin_face,bottom:C.pumpkin_top,solid:!0,opaque:!0,hardness:.9,particle:13005342},{id:76,key:"granite",name:"\u82B1\u5C97\u5CA9",top:C.granite,side:C.granite,bottom:C.granite,solid:!0,opaque:!0,hardness:1.15,particle:9923680},{id:77,key:"polished_granite",name:"\u629B\u5149\u82B1\u5C97\u5CA9",top:C.polished_granite,side:C.polished_granite,bottom:C.polished_granite,solid:!0,opaque:!0,hardness:1.1,particle:10384488},{id:78,key:"andesite",name:"\u5B89\u5C71\u5CA9",top:C.andesite,side:C.andesite,bottom:C.andesite,solid:!0,opaque:!0,hardness:1.2,particle:8422536},{id:79,key:"polished_andesite",name:"\u629B\u5149\u5B89\u5C71\u5CA9",top:C.polished_andesite,side:C.polished_andesite,bottom:C.polished_andesite,solid:!0,opaque:!0,hardness:1.15,particle:9080466},{id:80,key:"diorite",name:"\u95EA\u957F\u5CA9",top:C.diorite,side:C.diorite,bottom:C.diorite,solid:!0,opaque:!0,hardness:1.2,particle:13027530},{id:81,key:"polished_diorite",name:"\u629B\u5149\u95EA\u957F\u5CA9",top:C.polished_diorite,side:C.polished_diorite,bottom:C.polished_diorite,solid:!0,opaque:!0,hardness:1.15,particle:13685460},{id:82,key:"wool_lime",name:"\u9EC4\u7EFF\u8272\u7F8A\u6BDB",top:C.wool_lime,side:C.wool_lime,bottom:C.wool_lime,solid:!0,opaque:!0,hardness:.4,particle:8827962},{id:83,key:"wool_brown",name:"\u68D5\u8272\u7F8A\u6BDB",top:C.wool_brown,side:C.wool_brown,bottom:C.wool_brown,solid:!0,opaque:!0,hardness:.4,particle:7623734},{id:84,key:"smooth_stone",name:"\u5E73\u6ED1\u77F3\u5934",top:C.smooth_stone,side:C.smooth_stone,bottom:C.smooth_stone,solid:!0,opaque:!0,hardness:1.05,particle:11185328},{id:85,key:"basalt",name:"\u7384\u6B66\u5CA9",top:C.basalt,side:C.basalt,bottom:C.basalt,solid:!0,opaque:!0,hardness:1.3,particle:4869204},{id:86,key:"polished_basalt",name:"\u629B\u5149\u7384\u6B66\u5CA9",top:C.polished_basalt,side:C.polished_basalt,bottom:C.polished_basalt,solid:!0,opaque:!0,hardness:1.25,particle:5395548},{id:87,key:"tuff",name:"\u51DD\u7070\u5CA9",top:C.tuff,side:C.tuff,bottom:C.tuff,solid:!0,opaque:!0,hardness:1.1,particle:7238248},{id:88,key:"calcite",name:"\u65B9\u89E3\u77F3",top:C.calcite,side:C.calcite,bottom:C.calcite,solid:!0,opaque:!0,hardness:.9,particle:13684940},{id:89,key:"packed_ice",name:"\u6D6E\u51B0",top:C.packed_ice,side:C.packed_ice,bottom:C.packed_ice,solid:!0,opaque:!0,hardness:.7,particle:10473706},{id:90,key:"mud",name:"\u6CE5\u5DF4",top:C.mud,side:C.mud,bottom:C.mud,solid:!0,opaque:!0,hardness:.5,particle:5916214},{id:91,key:"bed",name:"\u5E8A",top:C.wool_red,side:C.wool_red,bottom:C.planks_oak,solid:!0,opaque:!0,hardness:.35,particle:12077642,interactive:"bed"}],Tx=Ee.length;var En=11;function uo(i){return i!==0&&Ee[i].solid}function Ds(i){if(i===0)return!1;let t=Ee[i];return t.solid===!0&&!t.cutout&&!t.cross&&!t.water&&!t.glass}var I=30,pn=120,Ke=4,qi=128,mi=11,oe=mi*qi,Lx=pn/I,pv={grass_top:.86,grass_side:.88,dirt:.92,stone:.82,cobble:.78,sand:.95,sandstone_side:.9,sandstone_top:.93,gravel:.9,log_oak_side:.74,log_oak_top:.7,planks_oak:.62,leaves_oak:.74,log_birch_side:.72,log_birch_top:.68,leaves_birch:.72,log_spruce_side:.76,log_spruce_top:.72,leaves_spruce:.76,snow_top:.52,snow_side:.6,ice:.1,bedrock:.9,coal_ore:.76,iron_ore:.7,gold_ore:.58,mossy_cobble:.82,stone_bricks:.8,glowstone:.4,clay:.7,tall_grass:.8,flower_red:.8,flower_yellow:.8,cactus_side:.78,cactus_top:.78,planks_dark:.62,leaves_dark:.76,obsidian:.2,water_top:.05,unknown:.8,glass:.08,planks_birch:.6,planks_spruce:.62,wool_white:.96,wool_red:.96,wool_blue:.96,torch:.7,crafting_top:.66,crafting_side:.7,furnace_top:.7,furnace_side:.8,chest_top:.6,chest_side:.62,bricks:.88,polished_stone:.42,lantern:.5,mossy_bricks:.86,cherry_log_side:.78,cherry_log_top:.72,cherry_leaves:.76,planks_cherry:.6,diamond_ore:.5,wool_yellow:.96,wool_black:.96,deepslate:.8,cobbled_deepslate:.76,deepslate_bricks:.78,polished_deepslate:.38,gold_block:.22,iron_block:.24,coal_block:.7,emerald_ore:.5,emerald_block:.26,lapis_ore:.55,lapis_block:.36,terracotta:.9,wool_green:.96,wool_orange:.96,wool_cyan:.96,wool_purple:.96,wool_pink:.96,wool_lime:.96,wool_brown:.96,moss_block:.92,hay_top:.94,hay_side:.94,bookshelf:.66,cornflower:.8,dead_bush:.86,lily_pad:.7,pumpkin_side:.86,pumpkin_top:.86,pumpkin_face:.86,granite:.8,polished_granite:.4,andesite:.82,polished_andesite:.44,diorite:.82,polished_diorite:.42,smooth_stone:.36},mv={ice:.05,gold_ore:.15,obsidian:.2,gold_block:.6,iron_block:.75,emerald_block:.2,lapis_block:.15};function gv(i){return[i>>16&255,i>>8&255,i&255]}function le(i,t){return[Math.min(255,i[0]*t),Math.min(255,i[1]*t),Math.min(255,i[2]*t)]}function Ns(i,t,e){return[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e]}var fh=class{constructor(t){this.size=I,this.data=new Uint8ClampedArray(I*I*4),this.rand=Va(t),this.noise=Va(t*7919+13),this.ox=Math.floor(this.rand()*1e3)}idx(t,e){return(e*I+t)*4}set(t,e,n,s=255){if(t<0||e<0||t>=I||e>=I)return;let r=this.idx(t,e);this.data[r]=n[0],this.data[r+1]=n[1],this.data[r+2]=n[2],this.data[r+3]=s}get(t,e){let n=this.idx((t+I)%I,(e+I)%I);return[this.data[n],this.data[n+1],this.data[n+2],this.data[n+3]]}fill(t,e=255){for(let n=0;n<I;n++)for(let s=0;s<I;s++)this.set(s,n,t,e)}grain(t,e,n=255){for(let s=0;s<I;s++)for(let r=0;r<I;r++){let o=(this.rand()-.5)*e;this.set(r,s,[t[0]+o,t[1]+o,t[2]+o],n)}}blotch(t,e,n,s,r=255){for(let o=0;o<n;o++){let a=this.rand()*I,l=this.rand()*I,c=s*(.4+this.rand()*.8),h=(this.rand()-.5)*e;for(let u=Math.floor(l-c);u<=l+c;u++)for(let d=Math.floor(a-c);d<=a+c;d++)(d-a)**2+(u-l)**2<=c*c&&this.set(d,u,[t[0]+h,t[1]+h,t[2]+h],r)}}line(t,e,n,s,r,o=255){let a=Math.abs(n-t),l=Math.abs(s-e),c=t<n?1:-1,h=e<s?1:-1,u=a-l,d=0;for(;d++<200&&(this.set(t,e,r,o),!(t===n&&e===s));){let f=u*2;f>-l&&(u-=l,t+=c),f<a&&(u+=a,e+=h)}}rect(t,e,n,s,r,o=255){for(let a=e;a<e+s;a++)for(let l=t;l<t+n;l++)this.set(l,a,r,o)}ellipse(t,e,n,s,r,o=255){for(let a=Math.floor(e-s);a<=e+s;a++)for(let l=Math.floor(t-n);l<=t+n;l++){let c=(l-t)/n,h=(a-e)/s;c*c+h*h<=1&&this.set(l,a,r,o)}}};function _v(i,t){let e=[76,108,50];i.grain(e,22);for(let n=0;n<170;n++){let s=Math.floor(t()*I),r=Math.floor(t()*I),o=t(),a=o>.72?[96,122,56]:o>.38?[64,92,42]:[84,100,46];i.set(s,r,le(a,.9+t()*.25))}for(let n=0;n<7;n++){let s=Math.floor(t()*I);i.line(s,24,s+(t()>.5?1:0),29,[64,94,42],120)}}function mh(i,t){let e=gv(8017462);i.grain(e,18),i.blotch([104,76,48],12,14,2.2);for(let n=0;n<26;n++){let s=t()>.5?[142,108,72]:[88,62,40];i.set(Math.floor(t()*I),Math.floor(t()*I),s)}for(let n=0;n<5;n++)i.ellipse(t()*I,t()*I,.9+t(),.7,[150,140,124],190)}function yv(i,t){mh(i,t);let e=[];for(let n=0;n<I;n++){let s=Math.sin(n*.7+t()*.3)*2+t()*3;e[n]=Math.floor(8+s)}for(let n=0;n<I;n++){let s=e[n];for(let r=0;r<s;r++){let o=Ns([80,116,54],[58,88,40],r/s);i.set(n,r,o)}i.set(n,s,[46,72,34]),t()>.55&&i.set(n,s+1,[58,84,38],160)}}function Xa(i,t){let e=[126,128,131];i.grain(e,15),i.blotch([112,114,118],10,11,3);for(let n=0;n<20;n++)i.set(Math.floor(t()*I),Math.floor(t()*I),[148,150,152]);for(let n=0;n<4;n++){let s=t()*I,r=t()*I;for(let o=0;o<6;o++)i.set(Math.floor(s),Math.floor(r),[96,98,101]),s+=(t()-.5)*3.2,r+=(t()-.35)*2.6}}function ch(i,t,e=!1,n=!1){i.fill(n?[34,36,41]:[62,64,67]);let s=5,r=5;for(let o=0;o<r;o++)for(let a=0;a<s;a++){let l=5+Math.floor(t()*2),c=5+Math.floor(t()*2),h=a*6+Math.floor(t()*2)-1,u=o*6+Math.floor(t()*2)-1,d=n?66+Math.floor(t()*24):118+Math.floor(t()*34),f=n?[d,d+2,d+6]:[d,d+2,d+4];for(let p=0;p<c;p++)for(let y=0;y<l;y++){let m=y===0||p===0||y===l-1||p===c-1?le(f,.72):p===1?le(f,1.12):f;i.set(h+y,u+p,m)}}if(e)for(let o=0;o<20;o++){let a=t()*I,l=t()*I,c=2+t()*3;for(let h=Math.floor(l-c);h<=l+c;h++)for(let u=Math.floor(a-c);u<=a+c;u++)(u-a)**2+(h-l)**2<c*c&&t()>.25&&i.set(u,h,Ns([88,118,62],[64,96,46],t()))}}function Wa(i,t,e=!1){let n=[198,180,132];i.grain(n,16);for(let s=0;s<90;s++)i.set(Math.floor(t()*I),Math.floor(t()*I),t()>.5?[230,216,172]:[193,175,128]);if(e)for(let s=4;s<I;s+=7)for(let r=0;r<I;r++)t()>.3&&i.set(r,s+Math.floor(t()*2),[188,168,118],150)}function vv(i,t){Wa(i,t);for(let e=0;e<I;e++){let n=Math.sin(e*.9)*.5+.5;for(let s=0;s<I;s++){let r=i.get(s,e),o=.92+n*.1;i.set(s,e,[r[0]*o,r[1]*o,r[2]*o])}}for(let e=6;e<I;e+=10)i.line(0,e,I-1,e+(t()>.5?1:0),[172,148,96],130)}function xv(i,t){Wa(i,t,!0);for(let e=0;e<3;e++)i.line(0,8+e*7,I-1,8+e*7+(t()>.5?1:0),[190,170,118],90)}function Mv(i,t){i.fill([92,88,82]);for(let e=0;e<46;e++){let n=t()*I,s=t()*I,r=1+t()*2.4,o=110+t()*60;i.ellipse(n,s,r,r*(.7+t()*.5),[o,o*.97,o*.9]),i.set(Math.floor(n-r*.3),Math.floor(s-r*.3),[o+22,o+20,o+14])}}function hh(i,t,e=!1,n=!1){if(n){i.grain([214,210,197],14);for(let r=0;r<15;r++){let o=Math.floor(t()*I),a=Math.floor(t()*I),l=2+Math.floor(t()*4);i.rect(o,a,l,1,[44,42,38],220),t()>.6&&i.rect(o+1,a+1,Math.max(1,l-2),1,[70,66,60],150)}for(let r=0;r<I;r+=7)i.line(r,0,r+1,I-1,[190,186,172],90);return}let s=e?[74,53,37]:[108,79,48];i.grain(s,16);for(let r=0;r<I;r++){if(t()>.62){let o=0;for(;o<I;){let a=2+Math.floor(t()*5);i.rect(r,o,1,a,le(s,e?.65:.7),200),o+=a+1+Math.floor(t()*3)}}if(t()>.82){let o=t()*I;i.line(r,o,r+1,o+3,le(s,.55),160)}}for(let r=0;r<5;r++){let o=t()*I,a=t()*I;i.ellipse(o,a,1.6,2.2,le(s,.6)),i.set(Math.floor(o),Math.floor(a),le(s,.5))}}function uh(i,t,e=!1,n=!1){let s=e?[206,198,178]:n?[92,68,46]:[134,101,62],r=14.5,o=14.5;for(let a=0;a<I;a++)for(let l=0;l<I;l++){let c=Math.hypot(l-r,a-o),h=Math.sin(c*1.45+Math.sin(l*.3)*.5)*.5+.5,u=Ns(le(s,.7),le(s,1.12),h);i.set(l,a,u)}i.line(r,0,r+1,I-1,le(s,.5),150),i.line(4,o,26,o-1,le(s,.55),120);for(let a=0;a<3;a++){let l=6+t()*18,c=6+t()*18;i.line(l,c,l+(t()-.5)*8,c+(t()-.5)*8,le(s,.45),170)}i.ellipse(r,o,2.2,2.2,le(s,.55))}function Ri(i,t,e){let n=e||[[166,124,74],[156,114,66],[174,132,80],[150,108,62]],s=7;for(let r=0;r<4;r++){let o=n[r%n.length],a=r*s+(r===3?2:0);for(let l=a;l<Math.min(I,a+s);l++)for(let c=0;c<I;c++){let h=(t()-.5)*10,u=Math.sin(l*.8+c*.22+r)*4;i.set(c,l,[o[0]+h+u,o[1]+h+u*.8,o[2]+h+u*.5])}for(let l=0;l<I;l++)i.set(l,a,le(o,.6));for(let l=4;l<I;l+=11)i.set(l,a+3,le(o,.7))}for(let r=0;r<I;r+=15)i.line(r,0,r,I-1,[104,72,42],170)}function fo(i,t,e=!1,n=!1,s=!1){i.data.fill(0);let r=s?[[250,192,212],[242,174,198],[255,208,226],[230,158,184]]:n?[[52,82,46],[40,68,36],[64,96,52],[32,56,30]]:e?[[108,138,60],[90,120,48],[126,150,74],[76,104,42]]:[[72,112,44],[58,94,36],[88,128,52],[48,80,30]];for(let o=0;o<150;o++){let a=t()*I,l=t()*I,c=1.2+t()*2.6,h=r[Math.floor(t()*r.length)];i.ellipse(a,l,c,c*(.7+t()*.6),h,255),i.set(Math.floor(a),Math.floor(l-c*.4),le(h,1.22),255)}for(let o=0;o<26;o++){let a=t()*I,l=t()*I,c=.8+t()*1.7;for(let h=Math.floor(l-c);h<=l+c;h++)for(let u=Math.floor(a-c);u<=a+c;u++)if((u-a)**2+(h-l)**2<c*c&&u>=0&&h>=0&&u<I&&h<I){let d=i.idx(u,h);i.data[d+3]=0}}for(let o=0;o<I;o++)for(let a=0;a<I;a++){let l=i.idx(a,o);if(i.data[l+3]>0){let c=!1;for(let[h,u]of[[1,0],[-1,0],[0,1],[0,-1]]){let d=a+h,f=o+u;if(d<0||f<0||d>=I||f>=I||i.data[i.idx(d,f)+3]===0){c=!0;break}}if(c){let h=s?.86:.72;i.data[l]*=h,i.data[l+1]*=h,i.data[l+2]*=h}}}}function bv(i,t){i.grain([231,240,249],9);for(let e=0;e<40;e++)i.set(Math.floor(t()*I),Math.floor(t()*I),t()>.5?[249,252,255]:[207,221,236]);for(let e=0;e<5;e++){let n=t()*I,s=t()*I;i.set(Math.floor(n),Math.floor(s),[255,255,255]),i.set(Math.floor(n+1),Math.floor(s),[244,250,255])}}function Sv(i,t){mh(i,t);let e=[];for(let n=0;n<I;n++)e[n]=Math.floor(9+Math.sin(n*.55)*2+t()*4);for(let n=0;n<I;n++){for(let s=0;s<e[n];s++){let r=Ns([244,250,255],[218,231,244],s/e[n]);i.set(n,s,r)}i.set(n,e[n],[186,203,220]),i.set(n,e[n]+1,[172,188,205],160)}}function wv(i,t){i.grain([158,210,228],14);for(let e=0;e<6;e++){let n=t()*I,s=t()*I;for(let r=0;r<9;r++)i.set(Math.floor(n),Math.floor(s),[206,238,248],190),n+=(t()-.5)*4,s+=(t()-.5)*5}i.blotch([134,190,212],12,8,3)}function Lr(i,t,e,n){Xa(i,t);for(let s=0;s<8;s++){let r=4+t()*22,o=4+t()*22,a=1.4+t()*2.3;i.ellipse(r,o,a,a*(.7+t()*.5),e),i.set(Math.floor(r-a*.3),Math.floor(o-a*.3),n)}}function Ev(i,t){i.grain([180,132,62],20);for(let e=0;e<16;e++){let n=t()*I,s=t()*I,r=1.4+t()*2.6;i.ellipse(n,s,r,r,[255,216,120],255),i.ellipse(n,s,r*.55,r*.55,[255,248,208],255)}for(let e=0;e<25;e++)i.set(Math.floor(t()*I),Math.floor(t()*I),[255,236,170])}function Tv(i,t){i.grain([152,160,166],9),i.blotch([134,143,150],8,10,3);for(let e=0;e<3;e++){let n=t()*I,s=t()*I;for(let r=0;r<5;r++)i.set(Math.floor(n),Math.floor(s),[126,136,144]),n+=(t()-.5)*3,s+=t()*2}}function Av(i,t){i.fill([52,54,58]);for(let e=0;e<30;e++){let n=52+Math.floor(t()*64);i.ellipse(t()*I,t()*I,1.5+t()*3,1.5+t()*3,[n,n+1,n+3])}for(let e=0;e<16;e++)i.set(Math.floor(t()*I),Math.floor(t()*I),[24,25,28])}function Rv(i,t){i.data.fill(0);let e=[[86,132,48],[104,150,58],[70,112,40],[120,164,70]];for(let n=0;n<17;n++){let s=3+t()*24,r=3+t()*12,o=e[Math.floor(t()*e.length)],a=29;for(;a>r;)i.set(Math.floor(s),Math.floor(a),a<r+3?le(o,1.2):o),s+=(t()-.5)*.9,a-=1}}function dh(i,t,e,n){i.data.fill(0);let s=14+Math.floor(t()*3);for(let o=12;o<30;o++)i.set(s+(o>24?1:0),o,[72,118,44]);i.ellipse(s-2,23,2.2,1.2,[80,128,48]),i.ellipse(s+2.5,20,2.2,1.1,[92,140,54]);let r=9.5;for(let o=0;o<5;o++){let a=o/5*Math.PI*2+.3,l=s+Math.cos(a)*3.2,c=r+Math.sin(a)*2.6;i.ellipse(l,c,2,1.7,e),i.set(Math.floor(l),Math.floor(c),le(e,1.25))}i.ellipse(s,r,1.6,1.6,n)}function Cv(i,t){let e=[64,108,54];i.grain(e,10);for(let n=2;n<I;n+=6)i.rect(n,0,2,I,[50,92,44]),i.rect(n+2,0,1,I,[78,124,62]);for(let n=0;n<22;n++){let s=2+Math.floor(t()*26),r=Math.floor(t()*I);i.set(s,r,[226,228,204]),i.set(s+1,r,[200,204,180])}}function Pv(i,t){i.fill([58,98,48]),i.ellipse(14.5,14.5,12,12,[72,116,56]),i.ellipse(14.5,14.5,7,7,[64,106,50]);for(let e=0;e<8;e++){let n=t()*Math.PI*2,s=3+t()*8;i.set(Math.floor(14.5+Math.cos(n)*s),Math.floor(14.5+Math.sin(n)*s),[214,218,190])}}function ph(i,t,e=!1){i.fill(e?[32,34,39]:[74,76,79]);let n=14,s=7;for(let r=0;r<I;r+=s){let o=r/s%2===0?0:-7;for(let a=o;a<I;a+=n){let l=e?66+Math.floor(t()*20):118+Math.floor(t()*26),c=[l,l+1,e?l+5:l+3];i.rect(a+1,r+1,n-2,s-2,c);for(let h=a+1;h<a+n-1;h++)i.set(h,r+1,le(c,1.14)),i.set(h,r+s-2,le(c,.82))}}}function Lv(i,t){i.fill([214,236,246]);let e=[176,212,230];for(let n=0;n<I;n++)i.set(n,0,e),i.set(n,1,[198,226,240]),i.set(n,I-1,e),i.set(n,I-2,[198,226,240]),i.set(0,n,e),i.set(1,n,[198,226,240]),i.set(I-1,n,e),i.set(I-2,n,[198,226,240]);for(let n=0;n<3;n++){let s=4+n*8,r=26-n*6;for(let o=0;o<11;o++)i.set(s+o,r-o,[248,253,255],180-n*26)}i.blotch([204,229,242],7,10,3)}function ni(i,t,e){i.grain(e,9);for(let n=0;n<I;n++)for(let s=0;s<I;s++){let r=s%4<2!=n%4<2?1.06:.94,o=i.get(s,n);i.set(s,n,[o[0]*r,o[1]*r,o[2]*r])}for(let n=0;n<22;n++){let s=Math.floor(t()*I),r=Math.floor(t()*I),o=i.get(s,r);i.set(s,r,le(o,1.08))}}function Iv(i){i.data.fill(0);for(let t=15;t<I;t++)for(let e=12;e<=17;e++){let n=e===12?[96,66,38]:e===17?[66,44,26]:[124,88,48];i.set(e,t,n)}for(let t=14;t<19;t++)for(let e=11;e<=18;e++)i.set(e,t,[96,68,40]);i.ellipse(14.5,9,5.6,7.2,[255,138,44],255),i.ellipse(14.5,8,3.6,5.2,[255,194,84],255),i.ellipse(14.5,7.4,1.7,2.8,[255,247,196],255);for(let t=0;t<8;t++){let e=10+Math.floor(Math.random()*10),n=2+Math.floor(Math.random()*8);i.set(e,n,[255,214,130],170)}}function Dv(i,t){Ri(i,t);for(let e=0;e<I;e++)i.set(e,0,[92,66,40]),i.set(e,I-1,[92,66,40]),i.set(0,e,[92,66,40]),i.set(I-1,e,[92,66,40]);for(let e of[10,20])for(let n=2;n<I-2;n++)i.set(e,n,[110,80,48],210),i.set(n,e,[110,80,48],210);i.rect(3,3,4,4,[140,104,62]),i.rect(23,23,4,4,[140,104,62]),i.line(5,25,10,20,[74,52,30],220)}function Nv(i,t){Ri(i,t,[[150,110,66],[140,102,60],[158,116,72],[134,96,56]]);for(let e=2;e<I-2;e++)i.set(e,2,[96,68,42]),i.set(e,I-3,[96,68,42]);for(let[e,n]of[[6,6],[24,6],[6,24],[24,24]])i.set(e,n,[86,88,92]);i.rect(12,12,6,5,[118,84,50]),i.set(14,13,[70,72,76]),i.set(16,14,[70,72,76])}function kv(i,t){Xa(i,t),i.ellipse(14.5,14.5,5.4,5.4,[46,46,50]),i.ellipse(14.5,14.5,3.2,3.2,[28,28,32]);for(let e=0;e<18;e++){let n=t()*Math.PI*2;i.set(Math.floor(14.5+Math.cos(n)*6.2),Math.floor(14.5+Math.sin(n)*6.2),[158,158,162])}}function Uv(i,t){Xa(i,t);for(let e=20;e<29;e++)for(let n=8;n<=21;n++){let s=e===20||e===28||n===8||n===21;i.set(n,e,s?[58,58,62]:[38,34,32])}for(let e=0;e<8;e++)i.set(10+Math.floor(t()*10),24+Math.floor(t()*4),t()>.4?[214,122,48]:[255,176,82]);for(let e=3;e<27;e+=5)i.set(e,17,[92,94,98])}function Ov(i,t){Ri(i,t,[[128,92,50],[118,84,46],[136,100,56],[112,78,42]]);let e=[88,92,98];for(let n=0;n<I;n++)i.set(n,0,e),i.set(n,1,e),i.set(n,I-1,e),i.set(n,I-2,e),i.set(0,n,e),i.set(1,n,e),i.set(I-1,n,e),i.set(I-2,n,e);i.rect(12,0,6,I,[104,108,114]),i.rect(13,0,2,I,[150,154,160])}function Bv(i,t){Ri(i,t,[[134,98,54],[124,90,48],[142,104,58],[118,84,44]]);for(let e=0;e<I;e++)i.set(e,0,[96,100,106]),i.set(e,1,[96,100,106]),i.set(e,12,[86,90,96]),i.set(e,13,[86,90,96]),i.set(e,I-1,[92,96,102]);i.rect(13,10,4,8,[188,170,96]),i.rect(14,12,2,3,[92,76,40]),i.set(6,5,[80,84,90]),i.set(24,5,[80,84,90])}function Fv(i,t){i.fill([204,192,174]);let e=13,n=6;for(let s=-1;s<I;s+=n){let r=Math.floor(s/n)%2===0?0:-7;for(let o=r;o<I;o+=e){let a=.88+t()*.24,l=[Math.min(255,168*a),Math.min(255,82*a),Math.min(255,64*a)];i.rect(o+1,s+1,e-2,n-2,l);for(let c=o+1;c<o+e-1;c++)i.set(c,s+1,le(l,1.16)),i.set(c,s+n-2,le(l,.78));t()>.5&&i.set(o+3+Math.floor(t()*6),s+3,le(l,.7))}}for(let s=0;s<40;s++){let r=Math.floor(t()*I),o=Math.floor(t()*I);i.set(r,o,[196,182,162],180)}}function Ir(i,t,e=[156,159,163],n=[172,175,179],s=[136,139,144]){i.grain(e,7),i.blotch(n,6,8,3);for(let r=0;r<4;r++){let o=t()*I,a=t()*I;for(let l=0;l<8;l++)i.set(Math.floor(o),Math.floor(a),n,190),o+=(t()-.5)*4,a+=(t()-.4)*3}for(let r=0;r<26;r++)i.set(Math.floor(t()*I),Math.floor(t()*I),s,170)}function zv(i,t){i.fill([255,214,138]);for(let n=0;n<70;n++){let s=Math.floor(t()*I),r=Math.floor(t()*I);i.set(s,r,t()>.5?[255,240,198]:[255,188,96])}let e=[62,66,74];for(let n=0;n<I;n++)i.set(n,0,e),i.set(n,1,e),i.set(n,I-1,e),i.set(n,I-2,e),i.set(0,n,e),i.set(1,n,e),i.set(I-1,n,e),i.set(I-2,n,e);for(let n of[12,17]){for(let s=2;s<I-2;s++)i.set(n,s,e,235);for(let s=2;s<I-2;s++)i.set(s,n,e,235)}i.rect(13,13,4,4,[255,252,224])}function Hv(i,t){ph(i,t);for(let e=0;e<16;e++){let n=t()*I,s=t()*I,r=2+t()*4;for(let o=Math.floor(s-r);o<=s+r;o++)for(let a=Math.floor(n-r);a<=n+r;a++)(a-n)**2+(o-s)**2<r*r&&t()>.22&&i.set(a,o,Ns([92,122,64],[66,98,46],t()))}}function Vv(i,t){let e=[112,76,72];i.grain(e,14);for(let n=3;n<I;n+=7){let s=Math.floor(t()*6),r=6+Math.floor(t()*14);for(let o=s;o<s+r;o++)i.set(o,n,[66,44,44],220)}for(let n=0;n<7;n++){let s=t()*I,r=t()*I;i.ellipse(s,r,1.3,2,le(e,.66))}for(let n=0;n<I;n+=8)i.line(n,0,n+1,I-1,le(e,.82),120)}function Gv(i,t){let e=[168,124,118],n=14.5,s=14.5;for(let r=0;r<I;r++)for(let o=0;o<I;o++){let a=Math.hypot(o-n,r-s),l=Math.sin(a*1.5+Math.sin(o*.28)*.5)*.5+.5;i.set(o,r,Ns(le(e,.66),le(e,1.12),l))}i.line(n,0,n+1,I-1,le(e,.48),150),i.ellipse(n,s,2.2,2.2,le(e,.52))}function Wv(i,t){Ri(i,t,[[208,150,158],[198,140,148],[216,158,166],[190,132,140]])}function Xv(i,t){Lr(i,t,[70,206,200],[188,255,248]);for(let e=0;e<6;e++){let n=5+t()*20,s=5+t()*20;i.set(Math.floor(n),Math.floor(s),[232,255,252])}}function qv(i,t){let e=[58,60,66];i.grain(e,13),i.blotch([46,48,54],9,12,3);for(let n=0;n<I;n+=5)i.line(n,0,n+1,I-1,[44,46,52],110);for(let n=0;n<18;n++)i.set(Math.floor(t()*I),Math.floor(t()*I),[82,85,92],190)}function Yv(i,t){Ir(i,t,[66,68,74],[86,88,96],[48,50,56]);for(let e=3;e<I-3;e+=9)i.set(e,3,[100,103,110],150),i.set(I-4,e,[52,54,60],150)}function po(i,t,e,n,s){i.grain(e,10);for(let r=0;r<I;r++)i.set(r,0,n),i.set(0,r,n),i.set(r,I-1,s),i.set(I-1,r,s);for(let r=2;r<I-2;r++)i.set(14,r,s),i.set(r,14,s),i.set(15,r,n),i.set(r,15,n);for(let[r,o]of[[7,7],[23,7],[7,23],[23,23]])i.set(r,o,n),i.set(r+1,o,s),i.set(r,o+1,s);for(let r=0;r<26;r++)i.set(Math.floor(t()*I),Math.floor(t()*I),t()>.5?n:s,170)}function $v(i,t){let e=[166,92,68];i.grain(e,12);for(let n=3;n<I;n+=7)for(let s=0;s<I;s++)t()>.25&&i.set(s,n,[142,76,56],160),t()>.55&&i.set(s,n+1,[186,112,84],130);i.blotch([188,118,92],10,8,3);for(let n=0;n<20;n++)i.set(Math.floor(t()*I),Math.floor(t()*I),[124,66,48],180)}function Kv(i,t){i.grain([92,122,56],18),i.blotch([68,98,42],16,14,3);for(let e=0;e<34;e++){let n=Math.floor(t()*I),s=Math.floor(t()*I),r=t()>.6?[122,156,74]:t()>.3?[78,110,46]:[146,176,92];i.set(n,s,r),t()>.6&&i.set(n,s-1,r)}for(let e=0;e<6;e++)i.ellipse(t()*I,t()*I,1.2,.9,[92,96,88],190)}function Zv(i,t){i.fill([196,158,62]);for(let e=0;e<120;e++){let n=t()*Math.PI*2,s=t()*15,r=15+Math.cos(n)*s,o=15+Math.sin(n)*s,a=t()>.5?[222,186,86]:[166,128,44];i.set(Math.floor(r),Math.floor(o),a),t()>.6&&i.set(Math.floor(r)+1,Math.floor(o),a)}i.ellipse(15,15,3.4,3.4,[146,110,38]),i.ellipse(15,15,1.6,1.6,[112,84,30]);for(let e of[7,12])for(let n=0;n<Math.PI*2;n+=.18)t()>.45&&i.set(Math.floor(15+Math.cos(n)*e),Math.floor(15+Math.sin(n)*e),[156,120,40],150)}function Jv(i,t){let e=[198,162,66];i.grain(e,16);for(let n=0;n<I;n+=3)for(let s=0;s<I;s++)t()>.4&&i.set(s,n,t()>.5?[224,190,94]:[168,132,46],180);for(let n of[7,22])for(let s=0;s<I;s++)i.set(n,s,[128,96,34]),i.set(n+1,s,[104,76,26])}function Qv(i,t){Ri(i,t,[[140,100,58],[130,92,52],[148,108,64],[122,86,48]]);for(let n of[2,13,14,26,27])for(let s=0;s<I;s++)i.set(s,n,[92,64,36]);let e=[[170,66,58],[68,92,152],[192,152,56],[86,130,74],[136,88,146],[206,198,180],[150,96,62]];for(let n of[[3,13],[15,26]]){let s=1;for(;s<I-1;){let r=2+Math.floor(t()*3),o=e[Math.floor(t()*e.length)];i.rect(s,n[0],Math.min(r,I-1-s),n[1]-n[0],o),i.rect(s,n[0],1,n[1]-n[0],le(o,1.25)),i.rect(s,n[0],Math.min(r,I-1-s),1,le(o,.72)),i.set(s+1,n[0]+2,le(o,1.18)),s+=r+1}}}function jv(i,t){i.data.fill(0);let e=[118,88,54],n=[86,62,36],s=7;for(let r=0;r<s;r++){let o=15+(t()-.5)*4,a=29,l=15+(t()-.5)*24,c=5+t()*12;for(let h=0;h<22&&(i.set(Math.floor(o),Math.floor(a),t()>.5?e:n),o+=(l-o)*.14+(t()-.5)*1.4,a+=(c-a)*.14-.35,!(a<2||o<1||o>I-2));h++);}for(let r=0;r<9;r++)i.set(Math.floor(8+t()*15),Math.floor(4+t()*12),[144,112,72])}function t1(i,t){i.data.fill(0);let e=15,n=15,s=13,r=10;for(let o=0;o<I;o++)for(let a=0;a<I;a++){let l=(a-e)/s,c=(o-n)/r;if(l*l+c*c>1)continue;let h=Math.atan2(o-n,a-e);if(Math.abs(h)<.42)continue;let d=l*l+c*c>.78?[62,102,46]:Ns([86,138,58],[70,118,48],t());i.set(a,o,d)}for(let o=0;o<9;o++){let a=o/9*Math.PI*2+.2;Math.abs(a)<.5||i.line(e,n,e+Math.cos(a)*10,n+Math.sin(a)*7.5,[56,96,42],170)}i.ellipse(e,n,1.8,1.4,[56,96,42])}function rf(i,t){let e=[198,112,30];i.grain(e,12);for(let n=1;n<I;n+=5)for(let s=0;s<I;s++)i.set(n,s,[158,82,22],180),i.set(n+2,s,[224,142,54],130);for(let n=0;n<3;n++)for(let s=0;s<I;s++)i.set(s,n,[162,86,24],170);for(let n=I-3;n<I;n++)for(let s=0;s<I;s++)i.set(s,n,[150,76,20],170);for(let n=0;n<16;n++)i.set(Math.floor(t()*I),Math.floor(t()*I),[230,150,62],170)}function e1(i,t){let e=[214,132,42],n=15,s=15;for(let r=0;r<I;r++)for(let o=0;o<I;o++){let a=Math.hypot(o-n,r-s),l=Math.sin(Math.atan2(r-s,o-n)*9)*6;i.set(o,r,le(e,.92+Math.sin(a*.9+l*.1)*.1))}for(let r=0;r<50;r++)i.set(Math.floor(t()*I),Math.floor(t()*I),[234,158,66],160);i.ellipse(n,s,3.6,3.6,[104,116,44]),i.ellipse(n,s,2.2,2.2,[78,92,34]),i.set(n-1,s-1,[138,152,62])}function n1(i,t){rf(i,t);let e=[58,32,16];for(let s of[8,22])for(let r=0;r<5;r++){let o=Math.ceil((r+1)*.75);for(let a=-o+1;a<o;a++)i.set(s+a,10+r,e)}let n=[[8,20],[10,19],[12,20],[15,18],[18,20],[21,19],[23,20]];for(let[s,r]of n)for(let o=0;o<3;o++)for(let a=0;a<5;a++)i.set(s+o,r+a,e);for(let s=9;s<23;s++)i.set(s,23+Math.round(Math.sin(s)*1.2),e);for(let s=9;s<22;s++)t()>.6&&i.set(s,22,[220,140,50],200)}function Pr(i,t,e,n,s){i.grain(e,13),i.blotch(n,11,12,3);for(let r=0;r<26;r++)i.set(Math.floor(t()*I),Math.floor(t()*I),s[Math.floor(t()*s.length)],200);for(let r=0;r<3;r++){let o=t()*I,a=t()*I;for(let l=0;l<5;l++)i.set(Math.floor(o),Math.floor(a),le(e,.78),180),o+=(t()-.5)*3.4,a+=(t()-.4)*2.4}}function i1(i,t){i.grain([170,172,176],6);for(let e=0;e<5;e++){let n=2+Math.floor(t()*26);for(let s=2;s<I-2;s++)t()>.35&&i.set(s,n,[184,186,190],150)}for(let e=0;e<18;e++)i.set(Math.floor(t()*I),Math.floor(t()*I),[150,152,156],170)}function s1(i,t,e){let n=t%mi,s=Math.floor(t/mi),r=n*qi+Ke,o=s*qi+Ke;i.imageSmoothingEnabled=!1,i.drawImage(e,r,o,pn,pn),i.drawImage(e,0,0,I,1,r,o-Ke,pn,Ke),i.drawImage(e,0,I-1,I,1,r,o+pn,pn,Ke),i.drawImage(e,0,0,1,I,r-Ke,o,Ke,pn),i.drawImage(e,I-1,0,1,I,r+pn,o,Ke,pn),i.drawImage(e,0,0,1,1,r-Ke,o-Ke,Ke,Ke),i.drawImage(e,I-1,0,1,1,r+pn,o-Ke,Ke,Ke),i.drawImage(e,0,I-1,1,1,r-Ke,o+pn,Ke,Ke),i.drawImage(e,I-1,I-1,1,1,r+pn,o+pn,Ke,Ke)}function r1(i,t){let e=new fh(1e3+t*9176),n=e.rand;switch(i){case"grass_top":_v(e,n);break;case"grass_side":yv(e,n);break;case"dirt":mh(e,n);break;case"stone":Xa(e,n);break;case"cobble":ch(e,n);break;case"mossy_cobble":ch(e,n,!0);break;case"sand":Wa(e,n);break;case"sandstone_side":vv(e,n);break;case"sandstone_top":xv(e,n);break;case"gravel":Mv(e,n);break;case"log_oak_side":hh(e,n,!1,!1);break;case"log_oak_top":uh(e,n);break;case"log_birch_side":hh(e,n,!1,!0);break;case"log_birch_top":uh(e,n,!0,!1);break;case"log_spruce_side":hh(e,n,!0,!1);break;case"log_spruce_top":uh(e,n,!1,!0);break;case"planks_oak":Ri(e,n);break;case"planks_dark":Ri(e,n,[[132,94,54],[122,86,48],[142,102,58],[114,80,44]]);break;case"planks_birch":Ri(e,n,[[200,184,148],[190,174,138],[210,194,158],[182,166,130]]);break;case"planks_spruce":Ri(e,n,[[108,78,48],[98,70,42],[118,86,54],[90,64,38]]);break;case"glass":Lv(e,n);break;case"wool_white":ni(e,n,[238,242,246]);break;case"wool_red":ni(e,n,[188,70,70]);break;case"wool_blue":ni(e,n,[70,106,170]);break;case"torch":Iv(e);break;case"crafting_top":Dv(e,n);break;case"crafting_side":Nv(e,n);break;case"furnace_top":kv(e,n);break;case"furnace_side":Uv(e,n);break;case"chest_top":Ov(e,n);break;case"chest_side":Bv(e,n);break;case"bricks":Fv(e,n);break;case"polished_stone":Ir(e,n);break;case"lantern":zv(e,n);break;case"mossy_bricks":Hv(e,n);break;case"cherry_log_side":Vv(e,n);break;case"cherry_log_top":Gv(e,n);break;case"cherry_leaves":fo(e,n,!1,!1,!0);break;case"planks_cherry":Wv(e,n);break;case"diamond_ore":Xv(e,n);break;case"wool_yellow":ni(e,n,[214,186,74]);break;case"wool_black":ni(e,n,[58,62,70]);break;case"deepslate":qv(e,n);break;case"cobbled_deepslate":ch(e,n,!1,!0);break;case"deepslate_bricks":ph(e,n,!0);break;case"polished_deepslate":Yv(e,n);break;case"gold_block":po(e,n,[224,178,60],[255,232,150],[168,124,24]);break;case"iron_block":po(e,n,[200,202,208],[238,240,244],[132,136,144]);break;case"coal_block":po(e,n,[40,42,46],[76,80,88],[20,21,24]);break;case"emerald_ore":Lr(e,n,[46,190,112],[164,255,200]);break;case"emerald_block":po(e,n,[56,190,120],[150,244,190],[26,120,74]);break;case"lapis_ore":Lr(e,n,[48,84,176],[122,158,232]);break;case"lapis_block":po(e,n,[52,84,166],[110,150,224],[30,52,116]);break;case"terracotta":$v(e,n);break;case"wool_green":ni(e,n,[96,154,62]);break;case"wool_orange":ni(e,n,[214,126,44]);break;case"wool_cyan":ni(e,n,[72,156,166]);break;case"wool_purple":ni(e,n,[128,74,168]);break;case"wool_pink":ni(e,n,[224,140,168]);break;case"wool_lime":ni(e,n,[134,180,58]);break;case"wool_brown":ni(e,n,[116,84,54]);break;case"moss_block":Kv(e,n);break;case"hay_top":Zv(e,n);break;case"hay_side":Jv(e,n);break;case"bookshelf":Qv(e,n);break;case"cornflower":dh(e,n,[88,122,210],[222,230,250]);break;case"dead_bush":jv(e,n);break;case"lily_pad":t1(e,n);break;case"pumpkin_side":rf(e,n);break;case"pumpkin_top":e1(e,n);break;case"pumpkin_face":n1(e,n);break;case"granite":Pr(e,n,[151,108,96],[124,86,78],[[186,146,132],[106,74,68],[170,126,114]]);break;case"polished_granite":Ir(e,n,[158,116,104],[180,140,128],[124,86,78]);break;case"andesite":Pr(e,n,[128,132,136],[110,114,118],[[152,156,160],[92,96,100],[140,144,148]]);break;case"polished_andesite":Ir(e,n,[138,142,146],[160,164,168],[108,112,116]);break;case"diorite":Pr(e,n,[198,200,202],[176,180,182],[[224,226,228],[150,154,158],[210,212,214]]);break;case"polished_diorite":Ir(e,n,[208,210,212],[230,232,234],[172,176,178]);break;case"smooth_stone":i1(e,n);break;case"basalt":Pr(e,n,[72,74,82],[52,54,62],[[96,98,106],[42,44,52],[84,86,94]]);break;case"polished_basalt":Ir(e,n,[80,82,92],[106,108,118],[54,56,64]);break;case"tuff":Pr(e,n,[112,116,106],[90,94,86],[[138,142,130],[74,78,70],[124,128,118]]);break;case"calcite":Pr(e,n,[216,216,212],[192,192,188],[[242,242,238],[166,166,162],[228,228,224]]);break;case"packed_ice":{e.grain([148,190,224],9),e.blotch([190,222,246],16,7,3),e.blotch([114,156,196],10,5,2);break}case"mud":{e.grain([86,68,52],22),e.blotch([62,48,36],26,8,2.6),e.blotch([110,90,68],18,6,2.2);break}case"leaves_oak":fo(e,n);break;case"leaves_birch":fo(e,n,!0);break;case"leaves_spruce":fo(e,n,!1,!0);break;case"leaves_dark":fo(e,n,!1,!0);break;case"snow_top":bv(e,n);break;case"snow_side":Sv(e,n);break;case"ice":wv(e,n);break;case"bedrock":Av(e,n);break;case"coal_ore":Lr(e,n,[34,35,38],[76,78,82]);break;case"iron_ore":Lr(e,n,[176,138,106],[214,184,150]);break;case"gold_ore":Lr(e,n,[216,178,62],[255,232,140]);break;case"glowstone":Ev(e,n);break;case"clay":Tv(e,n);break;case"stone_bricks":ph(e,n);break;case"tall_grass":Rv(e,n);break;case"flower_red":dh(e,n,[196,58,44],[246,214,92]);break;case"flower_yellow":dh(e,n,[226,196,52],[122,82,30]);break;case"cactus_side":Cv(e,n);break;case"cactus_top":Pv(e,n);break;case"obsidian":{let c=[36,30,52];e.grain(c,10),e.blotch([68,52,96],14,9,2.5);break}case"water_top":Wa(e,n);break;default:{let c=[128,128,128];e.grain(c,12)}}let s=document.createElement("canvas");s.width=I,s.height=I;let r=s.getContext("2d"),o=new ImageData(e.data,I,I);r.putImageData(o,0,0);let a=document.createElement("canvas");a.width=pn,a.height=pn;let l=a.getContext("2d");return l.imageSmoothingEnabled=!1,l.drawImage(s,0,0,pn,pn),a}function o1(i,t){let e=i.getImageData(0,0,oe,oe),n=new ImageData(oe,oe),s=new ImageData(oe,oe),r=new Float32Array(oe*oe);for(let h=0;h<oe;h++)for(let u=0;u<oe;u++){let d=(h*oe+u)*4,f=e.data[d+3]/255;r[h*oe+u]=(e.data[d]*.299+e.data[d+1]*.587+e.data[d+2]*.114)/255*f}let o=(h,u)=>{let d=Math.max(0,Math.min(oe-1,h)),f=Math.max(0,Math.min(oe-1,u));return r[f*oe+d]},a=new Float32Array(oe*oe),l=new Float32Array(oe*oe);for(let h=0;h<mi*mi;h++){let u=Ga[h]||"unknown",d=pv[u]??.8,f=mv[u]??0,p=h%mi,y=Math.floor(h/mi),g=p*qi,m=y*qi;for(let v=0;v<qi;v++)for(let _=0;_<qi;_++){let x=(m+v)*oe+(g+_),b=Math.sin(_*12.9898+v*78.233)*43758.5453%1,S=(Math.abs(b)-.5)*.06;a[x]=Math.max(.03,Math.min(1,d+S)),l[x]=f}}let c=2.6;for(let h=0;h<oe;h++)for(let u=0;u<oe;u++){let d=(h*oe+u)*4,f=(o(u+1,h)-o(u-1,h))*c,p=(o(u,h+1)-o(u,h-1))*c,y=-f,g=p,m=1,v=Math.hypot(y,g,m)||1;y/=v,g/=v,m/=v,n.data[d]=(y*.5+.5)*255,n.data[d+1]=(g*.5+.5)*255,n.data[d+2]=(m*.5+.5)*255,n.data[d+3]=255,s.data[d]=0,s.data[d+1]=a[h*oe+u]*255,s.data[d+2]=l[h*oe+u]*255,s.data[d+3]=255}return{normal:n,surface:s}}function of(){let i=document.createElement("canvas");i.width=oe,i.height=oe;let t=i.getContext("2d",{willReadFrequently:!0});t.clearRect(0,0,oe,oe);let e=[],n=mi*mi;for(let u=0;u<n;u++){let d=Ga[u]||"unknown",f=r1(d,u);e.push(f),s1(t,u,f)}let{normal:s,surface:r}=o1(t,e),o=document.createElement("canvas");o.width=oe,o.height=oe,o.getContext("2d").putImageData(s,0,0);let a=document.createElement("canvas");a.width=oe,a.height=oe,a.getContext("2d").putImageData(r,0,0);let l=new qn(i);l.colorSpace=Se,l.flipY=!1,l.wrapS=l.wrapT=Dn,l.magFilter=Ye,l.minFilter=Gi,l.generateMipmaps=!0;let c=new qn(o);c.flipY=!1,c.colorSpace=Nn,c.wrapS=c.wrapT=Dn,c.magFilter=Ye,c.minFilter=Gi,c.generateMipmaps=!0;let h=new qn(a);return h.flipY=!1,h.colorSpace=Nn,h.wrapS=h.wrapT=Dn,h.magFilter=Ye,h.minFilter=Gi,h.generateMipmaps=!0,{albedo:l,normal:c,surface:h,albedoCanvas:i,tileCanvases:e,uv(u,d,f){let p=u%mi,y=Math.floor(u/mi),g=(p*qi+Ke)/oe,m=(y*qi+Ke)/oe,v=pn/oe;return[g+d*v,m+f*v]},tileDataUrl(u){return e[u]?.toDataURL()||""}}}var lt=16,re=96,Mt=40,D={AIR:0,GRASS:1,DIRT:2,STONE:3,COBBLE:4,SAND:5,SANDSTONE:6,GRAVEL:7,OAK_LOG:8,OAK_PLANKS:9,OAK_LEAVES:10,WATER:11,SNOW:12,ICE:13,BEDROCK:14,COAL:15,IRON:16,GOLD:17,MOSSY:18,BRICKS:19,GLOWSTONE:20,CLAY:21,TALL_GRASS:22,FLOWER_RED:23,FLOWER_YELLOW:24,CACTUS:25,BIRCH_LOG:26,BIRCH_LEAVES:27,SPRUCE_LOG:28,SPRUCE_LEAVES:29,CHERRY_LOG:45,CHERRY_LEAVES:46,DIAMOND:48,DEEPSLATE:51,COBBLED_DEEPSLATE:52,DEEPSLATE_BRICKS:53,GOLD_BLOCK:55,IRON_BLOCK:56,COAL_BLOCK:57,EMERALD:58,EMERALD_BLOCK:59,LAPIS_ORE:60,LAPIS_BLOCK:61,TERRACOTTA:62,MOSS_BLOCK:68,HAY:69,BOOKSHELF:70,CORNFLOWER:71,DEAD_BUSH:72,LILY:73,PUMPKIN:74,GRANITE:76,POLISHED_GRANITE:77,ANDESITE:78,POLISHED_ANDESITE:79,DIORITE:80,POLISHED_DIORITE:81,BASALT:85,POLISHED_BASALT:86,TUFF:87,CALCITE:88,PACKED_ICE:89,MUD:90,GLASS:30,TORCH:36,CRAFTING_TABLE:37,CHEST:39,LANTERN:43,BED:91},ii={ocean:{name:"\u6D77\u6D0B",color:"#5f8fae"},beach:{name:"\u6D77\u6EE9",color:"#d8c793"},plains:{name:"\u5E73\u539F",color:"#8db45a"},forest:{name:"\u68EE\u6797",color:"#4f7a3a"},desert:{name:"\u6C99\u6F20",color:"#d8b979"},snow:{name:"\u96EA\u539F",color:"#dbe8f2"},mountain:{name:"\u5C71\u5730",color:"#9aa3ab"},cherry:{name:"\u6A31\u82B1\u6797",color:"#e2a6ba"},river:{name:"\u6CB3\u6D41",color:"#5f93b8"},badlands:{name:"\u6076\u5730",color:"#b06a44"}},qa=class{constructor(t=20261130){this.seed=t|0,this.nCont=zn(this.seed),this.nHill=zn(this.seed+11),this.nRidge=zn(this.seed+27),this.nDetail=zn(this.seed+41),this.nMid=zn(this.seed+53),this.nCrag=zn(this.seed+61),this.nFine=zn(this.seed+103),this.nForest=zn(this.seed+69),this.nTemp=zn(this.seed+77),this.nHum=zn(this.seed+91),this.nCave=ah(this.seed+133),this.nCave2=ah(this.seed+177),this.nRiver=zn(this.seed+211),this.nCanyon=zn(this.seed+223),this.nMesa=zn(this.seed+239),this._riverCache=new Map,this._heightCache=new Map,this.structureSites=[],this.lootChests=new Map,this.settlementInfo=new Map}registerLootChest(t,e,n,s){this.lootChests.set(`${t},${e},${n}`,s)}heightAt(t,e){let n=`${t},${e}`,s=this._heightCache.get(n);if(s!==void 0)return s;let r=Hn(this.nCont,t*.0019,e*.0019,4,2,.52),o=Hn(this.nHill,t*.0105,e*.0105,4,2.05,.5),a=Hn(this.nMid,t*.027,e*.027,3,2,.48),l=Hn(this.nDetail,t*.062,e*.062,2,2,.45),c=Hn(this.nFine,t*.132,e*.132,2,2,.5),h=Hn(this.nFine,t*.29+31,e*.29-17,2,2,.5),u=lh(this.nRidge,t*.0062,e*.0062,4,2.1,.5),d=lh(this.nCrag,t*.021+7,e*.021-5,3,2,.55),f=fn(-.04,.24,r)*fn(.64,.86,u),p=Mt+1+r*15+o*5.5+a*4.6+l*2.2+c*2.6+h*1.2;p+=Math.pow(f,1.1)*38,p+=f*(d-.5)*13;let y=this.nTemp(t*.0013+17,e*.0013-9),g=this.nHum(t*.0016-41,e*.0016+23),m=fn(.16,.34,-y),v=fn(.11,.17,y)*(1-fn(.035,.06,g));if(p>Mt+1){if(v>.02&&f<.25){let b=Math.sin(t*.052+e*.019)*.66+Math.sin(t*.017-e*.061)*.34,S=Math.sign(b)*Math.pow(Math.abs(b),.8)*5;p+=S*v*fn(Mt+1,Mt+6,p)}if(m>.12&&p>Mt+9){let b=Math.round(p/4.5)*4.5;p=p*(1-m*.55)+(b+m*1.6)*m*.55}let x=fn(.06,-.04,g)*fn(.2,.02,Math.abs(y));x>.05&&f<.15&&(p=Mt+1+(p-Mt-1)*(1-x*.34))}r<-.04?p-=(-.04-r)*80:r<-.01&&(p-=(-.01-r)*18),p<Mt-20&&(p=Mt-20+Math.floor(Et(t,e,91)*4));let _=this.mesaAt(t,e);if(_>.45&&p>Mt+1){let b=Mt+3,S=b+Math.round((p-b)/3)*3;p=p*(1-_*.9)+(S+_*6)*_*.9}if(f<.3&&p>Mt+7){let x=Math.abs(Hn(this.nCanyon,t*.003,e*.003,3,2,.5));if(x<.03){let b=1-fn(.006,.03,x);p-=b*b*24}}if(p>Mt+3&&p<80){let x=this.riverAt(t,e);if(x>.3){let b=fn(.3,.88,x),S=Mt-2;p=p*(1-b)+(S+(1-b)*7)*b,b>.55&&(p=Math.min(p,Mt-2))}}return p=Math.max(4,Math.min(re-8,Math.round(p+(Et(t,e,77)-.5)*.3))),this._heightCache.size>2e5&&this._heightCache.clear(),this._heightCache.set(n,p),p}temperatureAt(t,e){return Hn(this.nTemp,t*.0013+17,e*.0013-9,3,2,.5)}mesaAt(t,e){let n=this.temperatureAt(t,e),s=this.humidityAt(t,e);return fn(.12,.3,n)*fn(.07,-.04,s)}riverAt(t,e){let n=`${t},${e}`,s=this._riverCache.get(n);if(s!==void 0)return s;let r=Math.abs(Hn(this.nRiver,t*.0017,e*.0017,4,2,.5)),o=1-fn(.004,.034,r);return this._riverCache.size>16e4&&this._riverCache.clear(),this._riverCache.set(n,o),o}humidityAt(t,e){return Hn(this.nHum,t*.0016-41,e*.0016+23,3,2,.5)}biomeAt(t,e){let n=this.heightAt(t,e);if(n<Mt-1)return n>Mt-7&&this.riverAt(t,e)>.6?ii.river:ii.ocean;if(n<=Mt+1)return ii.beach;let s=this.temperatureAt(t,e),r=s-(n-Mt)*.009,o=this.humidityAt(t,e);if(this.mesaAt(t,e)>.44&&n>Mt+2)return ii.badlands;if(n>65||r<-.3)return ii.mountain;if(n>57&&r<-.12)return ii.snow;if(s>.16&&o<.05)return ii.desert;let a=Hn(this.nForest,t*.006,e*.006,3);return r>.01&&a>.05&&n<62?ii.cherry:o>.04?ii.forest:ii.plains}biomeKeyAt(t,e){let n=this.biomeAt(t,e);for(let s of Object.keys(ii))if(ii[s]===n)return s;return"plains"}findSpawn(){let t={x:8,z:8,score:-1/0};for(let e=0;e<190;e+=6)for(let n=0;n<Math.PI*2;n+=Math.PI/12){let s=Math.round(Math.cos(n)*e),r=Math.round(Math.sin(n)*e),o=this.heightAt(s,r);if(o<Mt+2||o>Mt+12)continue;let a=this.biomeKeyAt(s,r);if(a==="ocean"||a==="desert")continue;let l=0;for(let f=-3;f<=3;f+=3)for(let p=-3;p<=3;p+=3)l+=Math.abs(this.heightAt(s+f,r+p)-o);l=-l*.6;let c=0;for(let f=-18;f<=18;f+=6)for(let p=-18;p<=18;p+=6)c+=Math.max(0,this.heightAt(s+f,r+p)-(Mt+5));let h=99;for(let f=4;f<=40;f+=4){let p=[[s+f,r],[s-f,r],[s,r+f],[s,r-f]];for(let[y,g]of p)this.heightAt(y,g)<Mt&&(h=Math.min(h,f))}if(h>40)continue;let u=0;for(let f=0;f<Math.PI*2;f+=Math.PI/8)for(let p of[44,64,88,112]){let y=this.heightAt(Math.round(s+Math.cos(f)*p),Math.round(r+Math.sin(f)*p));y>Mt+16&&(u+=(y-Mt)*.035)}let d=l*.5-c*1.1+(26-Math.abs(h-16))*.6+u-e*.03;d>t.score&&(t={x:s,z:r,score:d})}return{x:t.x+.5,z:t.z+.5}}generateChunk(t,e){let n=new Uint8Array(lt*lt*re),s=t*lt,r=e*lt,o=(a,l,c)=>a+lt*(c+lt*l);for(let a=0;a<lt;a++)for(let l=0;l<lt;l++){let c=s+l,h=r+a,u=this.heightAt(c,h),d=this.biomeKeyAt(c,h),f=this.temperatureAt(c,h),p=this.humidityAt(c,h),y=this.mesaAt(c,h),g=this.riverAt(c,h),m=Math.max(Math.abs(u-this.heightAt(c+1,h)),Math.abs(u-this.heightAt(c-1,h)),Math.abs(u-this.heightAt(c,h+1)),Math.abs(u-this.heightAt(c,h-1))),v=68+Hn(this.nFine,c*.026+5,h*.026-3,2)*10+(d==="snow"?-5:0);for(let x=0;x<=u;x++){let b=D.STONE;if(x<=2+(Et(c,h,5)>.55?1:0))b=D.BEDROCK;else if(x===u)if(u<=Mt){let S=Et(c,h,12);b=g>.45?S>.9?D.GRAVEL:D.SAND:u<Mt-3&&S>.72?D.CLAY:u>=Mt&&S>.87?D.GRAVEL:D.SAND}else if(y>.45){let S=Et(c>>3,0,h>>3);b=S>.84?D.TERRACOTTA:S>.52?D.SAND:D.SANDSTONE}else if(u<=Mt+2&&g>.4&&m<=2)b=D.MUD;else if(u===Mt+1&&(this.heightAt(c+1,h)<Mt||this.heightAt(c-1,h)<Mt||this.heightAt(c,h+1)<Mt||this.heightAt(c,h-1)<Mt))b=D.SAND;else if(d==="desert"){let S=Et(c,h,3);b=S>.93?D.TERRACOTTA:S>.35?D.SAND:D.SANDSTONE}else if(m>=5)b=Et(c,h,31)>.82?D.COBBLE:D.STONE;else if(u>=v&&m<=3&&d!=="badlands"&&d!=="desert")b=D.SNOW;else if(u>=v-4&&m>3)b=D.STONE;else if(d==="snow")b=f<-.2&&u>52&&m<=2&&Et(c,h,44)>.8?D.ICE:D.SNOW;else if(d==="mountain"||u>62){let S=Et(c,h,9);b=S>.86?D.GRANITE:S>.74?D.ANDESITE:S>.64?D.COBBLE:D.STONE}else b=D.GRASS;else if(x>u-4)u<=Mt?b=g>.6&&Et(c,h,14)>.5?D.GRAVEL:D.SAND:y>.45?b=D.TERRACOTTA:m>=5?b=D.STONE:d==="desert"?b=D.SAND:(d==="snow"||u>72||u-1,b=D.DIRT);else if(y>.45&&x>u-20){let S=(x+Math.floor(Et(c>>4,0,h>>4)*3))%8;b=S<3?D.TERRACOTTA:S<5?D.SANDSTONE:S<7?D.TERRACOTTA:D.SAND}else{let S=Et(c>>3,(x>>3)*37+11,h>>3);x<17+Math.floor(Et(c,h,61)*9)?b=D.DEEPSLATE:S>.905?b=D.GRANITE:S>.812?b=D.ANDESITE:S>.736&&(b=D.DIORITE);let A=Et(c+x*31,h-x*17,41);if(A>.9993&&x<26?b=D.EMERALD:A>.9985&&x<30?b=D.GLOWSTONE:A>.9965&&x<34?b=D.DIAMOND:A>.991&&x<32?b=D.LAPIS_ORE:A>.994&&x<46?b=D.GOLD:A>.975&&x<60?b=D.IRON:A>.945?b=D.COAL:A>.94&&x<28?b=D.GOLD:Et(c,h+x,19)>.985&&(b=D.GRAVEL),b===D.STONE){let U=Et(c>>3,(x>>2)*13,h>>3);U>.965?b=D.TUFF:U>.941?b=D.BASALT:U>.935&&(b=D.CALCITE)}}n[o(l,x,a)]=b}for(let x=u+1;x<Mt;x++)n[o(l,x,a)]=D.WATER;let _=f<-.16;if(_&&n[o(l,Mt-1,a)]===D.WATER&&(n[o(l,Mt-1,a)]=D.ICE,f<-.24&&n[o(l,Mt-2,a)]===D.WATER&&(n[o(l,Mt-2,a)]=D.PACKED_ICE)),!_&&u<Mt&&Mt-u<=3&&n[o(l,Mt,a)]===D.AIR&&Et(c,h,404)>.993&&(n[o(l,Mt,a)]=D.LILY),u>Mt-4)for(let x=4;x<u-3;x++){let b=this.nCave(c*.055,x*.085,h*.055),S=this.nCave2(c*.035+9,x*.06,h*.035-5);b>.66&&S>.45&&(n[o(l,x,a)]=Et(c,h+x*7,87)>.988?D.GLOWSTONE:D.AIR)}u+1<re&&n[o(l,u+1,a)]===D.AIR&&this.decorate(n,c,h,u,d,f,p,o,l,a,m)}if(this.villageChunk&&this.villageChunk.cx===t&&this.villageChunk.cz===e)this.placeSettlement(n,t,e,o,this.villageStyle);else if(Et(t,e,1301)>.958&&!this.nearSpawnChunk(t,e)){let a=t*lt+(lt>>1),l=e*lt+(lt>>1);this.settlementBiomeAt(a,l)&&this.flatEnough(a,l)&&this.placeSettlement(n,t,e,o,null)}return n}planVillage(t,e){this.spawnChunk={cx:Math.floor(t/lt),cz:Math.floor(e/lt)};let n=null;for(let s=-4;s<=4;s++)for(let r=-4;r<=4;r++){let o=Math.hypot(s,r);if(o<1.8||o>4.4)continue;let a=this.spawnChunk.cx+s,l=this.spawnChunk.cz+r,c=a*lt+(lt>>1),h=l*lt+(lt>>1),u=this.biomeKeyAt(c,h);if(!["plains","cherry","forest","snow","desert","badlands"].includes(u)||!this.flatEnough(c,h))continue;let d=0,f=99,p=0,y=0;for(let m=-4;m<=4;m+=4)for(let v=-4;v<=4;v+=4){let _=this.heightAt(c+m,h+v);f=Math.min(f,_),p=Math.max(p,_),y+=_}d=p-f;let g=(y/9-Mt)*.16-d*1.6-o*.7+(u==="plains"?1.2:0);(!n||g>n.score)&&(n={cx:a,cz:l,biome:u,score:g})}n&&(this.villageChunk={cx:n.cx,cz:n.cz},this.villageStyle=n.biome)}nearSpawnChunk(t,e){return this.spawnChunk?Math.abs(t-this.spawnChunk.cx)<=1&&Math.abs(e-this.spawnChunk.cz)<=1:!1}settlementBiomeAt(t,e){let n=this.biomeKeyAt(t,e);return["plains","cherry","forest","snow","desert","badlands"].includes(n)}flatEnough(t,e){let n=999,s=0;for(let r=-5;r<=5;r+=2.5)for(let o=-5;o<=5;o+=2.5){let a=this.heightAt(Math.round(t+r),Math.round(e+o));if(a<Mt+2)return!1;n=Math.min(n,a),s=Math.max(s,a)}return s-n<=6}placeSettlement(t,e,n,s,r){let o=e*lt,a=n*lt,l=o+(lt>>1),c=a+(lt>>1),h=r||this.biomeKeyAt(l,c),u=h==="snow",d=h==="desert"||h==="badlands",f=0;for(let O=-4;O<=4;O+=4)for(let B=-4;B<=4;B+=4)f+=this.heightAt(l+O,c+B);let p=Math.round(f/9);if(p<Mt+2||p>re-12)return;let y=[],g=[],m=(O,B)=>{y.push({x:o+O+.5,y:p+1.001,z:a+B+1.5})},v=(O,B,q)=>{g.push({x:o+O+.5,y:B+.55,z:a+q+.5})},_=(O,B,q,it)=>{O<0||O>=lt||q<0||q>=lt||B<0||B>=re||(t[s(O,B,q)]=it)},x=(O,B)=>{for(let q=p+1;q<Math.min(re,p+12);q++)_(O,q,B,D.AIR)},b=2,S=2,A=13,U=13;for(let O=b;O<=A;O++)for(let B=S;B<=U;B++){let q=this.heightAt(o+O,a+B);x(O,B);for(let et=q;et<p;et++)_(O,et,B,d?D.SANDSTONE:D.DIRT);let it=d?Et(o+O,a+B,55)>.5?D.SAND:D.SANDSTONE:u?D.SNOW:D.GRASS;_(O,p,B,it)}let M=u?D.SNOW:d?D.SANDSTONE:h==="cherry"?D.CHERRY_LOG:D.OAK_PLANKS,E=u?D.SNOW:d?D.SANDSTONE:D.OAK_LOG,V=u?D.SNOW:d?D.SANDSTONE:D.OAK_PLANKS,Q=u?D.PACKED_ICE:d?D.TERRACOTTA:D.MOSSY,rt=u?D.PACKED_ICE:d?D.SANDSTONE:D.GRAVEL,k=(O,B,q,it,et="z",at="common")=>{for(let ut=0;ut<it;ut++)for(let mt=0;mt<q;mt++){let vt=O+mt,At=B+ut;if(x(vt,At),_(vt,p,At,M),_(vt,p+4,At,V),!(mt===0||mt===q-1||ut===0||ut===it-1))continue;let Lt=(mt===0||mt===q-1)&&(ut===0||ut===it-1);for(let Vt=1;Vt<=3;Vt++){let W=Lt?E:Et(vt+Vt,At,71)>.92?Q:M;!Lt&&Vt===2&&(mt===0||mt===q-1?ut===it>>1:mt===q>>1)&&(W=D.GLASS),_(vt,p+Vt,At,W)}}let G=q>>1,tt=it-1;_(O+G,p+1,B+tt,D.AIR),_(O+G,p+2,B+tt,D.AIR),m(O+G,B+tt),_(O+1,p+1,B+1,D.CHEST),this.registerLootChest(o+O+1,p+1,a+B+1,at),_(O+1,p+1,B+2,D.BOOKSHELF),_(O+q-2,p+1,B+1,D.CRAFTING_TABLE),q>=5&&_(O+q-2,p+1,B+it-2,D.BED),_(O+1,p+3,B+1,D.TORCH),_(O+G+1,p+1,B+tt,D.LANTERN),v(O+G+1,p+1,B+tt)};for(let O=2;O<=13;O++)_(O,p,7,rt);for(let O=2;O<=13;O++)_(8,p,O,rt);for(let[O,B]of[[2,7],[12,7],[8,11],[2,12]])_(O,p+1,B,D.COBBLE),_(O,p+2,B,D.LANTERN),v(O,p+2,B);let H=[[8,13,0,1],[8,2,0,-1],[13,7,1,0],[2,7,-1,0]];for(let[O,B,q,it]of H)for(let et=1;et<=3;et++)for(let at=-1;at<=1;at++){let G=O+q*et+(q===0?at:0),tt=B+it*et+(it===0?at:0);if(G<0||G>=lt||tt<0||tt>=lt)continue;let ut=this.heightAt(o+G,a+tt),mt=p-et;if(!(ut>=mt)){_(G,mt,tt,D.COBBLE);for(let vt=mt+1;vt<=p+3;vt++)_(G,vt,tt,D.AIR)}}if(u){for(let et=0;et<6;et++)for(let at=0;at<6;at++)if(x(4+at,3+et),_(4+at,p,3+et,D.ICE),at===0||at===5||et===0||et===5)for(let tt=1;tt<=3;tt++)_(4+at,p+tt,3+et,D.SNOW);for(let et=0;et<6;et++)for(let at=0;at<6;at++)_(4+at,p+4,3+et,D.SNOW);for(let et=1;et<5;et++)for(let at=1;at<5;at++)_(4+at,p+5,3+et,D.SNOW);_(7,p+1,8,D.AIR),_(7,p+2,8,D.AIR),m(7,8),_(5,p+1,4,D.CHEST),this.registerLootChest(o+4+1,p+1,a+3+1,"igloo"),_(6,p+1,4,D.BED),_(8,p+1,5,D.CRAFTING_TABLE),_(5,p+3,4,D.TORCH),_(9,p+1,9,D.LANTERN),v(9,p+1,9)}else if(d){k(2,2,6,5,"z","outpost"),k(9,3,4,4,"z","outpost");for(let[O,B]of[[4,9],[10,9],[4,12],[10,12]])_(O,p+1,B,D.SANDSTONE),_(O,p+2,B,D.TERRACOTTA),_(O,p+3,B,D.SANDSTONE);_(8,p+1,11,D.CACTUS),_(9,p+1,11,D.CACTUS),_(8,p+2,11,D.CACTUS),_(3,p+1,10,D.PUMPKIN);for(let O=-1;O<=1;O++)for(let B=-1;B<=1;B++)_(10+B,p,7+O,D.SAND),B===0&&O===0?_(10,p+1,7,D.AIR):_(10+B,p+1,7+O,D.SANDSTONE);_(10,p+2,7,D.LANTERN),v(10,p+2,7)}else{k(2,2,6,5,"z","village"),k(9,2,4,4,"z","common");for(let O=-1;O<=1;O++)for(let B=-1;B<=1;B++)B===0&&O===0?(_(9+B,p,9+O,D.WATER),_(9+B,p+1,9+O,D.WATER)):_(9+B,p+1,9+O,D.COBBLE);_(8,p+2,8,D.LANTERN),_(10,p+2,10,D.LANTERN),v(8,p+2,8),v(10,p+2,10);for(let[O,B,q]of[[3,10,D.HAY],[4,10,D.HAY],[5,10,D.PUMPKIN],[3,11,D.CORNFLOWER],[4,11,D.TALL_GRASS],[11,10,D.HAY]])_(O,p+1,B,q)}let j=`${l},${c}`;this.settlementInfo.set(j,{doors:y,lamps:g}),this.structureSites.push({kind:u?"igloo":d?"outpost":"village",x:l,z:c,doors:y,lamps:g})}decorate(t,e,n,s,r,o,a,l,c,h,u=0){if(r==="ocean"||r==="beach"||s<Mt||u>2)return;let d=Et(e,n,101),f=Et(e,n,202),p=Et(e,n,303),y=c>=3&&c<=lt-4&&h>=3&&h<=lt-4,g=0,m=Math.max(.18,Math.min(1.55,Hn(this.nForest,e*.015,n*.015,3)*2.4+.72));if(r==="forest"?g=.082*m:r==="cherry"?g=.062*m:r==="plains"?g=.017:r==="snow"?g=.013:r==="mountain"&&(g=.004),y&&d<g&&t[l(c,s,h)]===D.GRASS){let _=this.pickTree(r,o,f);this.placeTree(t,c,h,s,_,p,l);return}if(c>=6&&c<=lt-7&&h>=6&&h<=lt-7&&u<=2&&Et(e,n,707)>.986){let _=Et(e,n,808);if(r==="snow"&&_<.85){this.placeIceSpikes(t,e,n,c,h,f,l);return}if(r==="desert"&&_<.85){this.placeRuin(t,e,n,c,h,f,"sand",l);return}if(r==="mountain"&&_<.8){this.placeDolmen(t,e,n,c,h,f,l);return}if(r==="plains"){if(_<.26){this.placeRuin(t,e,n,c,h,f,"stone",l);return}if(_<.48){this.placeDolmen(t,e,n,c,h,f,l);return}if(_<.74){this.placeWatchtower(t,e,n,c,h,f,l);return}if(_<.88){this.placeWell(t,e,n,c,h,l);return}this.placeMegalith(t,e,n,c,h,f,l);return}if(r==="forest"||r==="cherry"){if(_<.32){this.placeRuin(t,e,n,c,h,f,"stone",l);return}if(_<.52){this.placeWatchtower(t,e,n,c,h,f,l);return}if(_<.74){this.placeFallenLog(t,e,n,c,h,f,l);return}this.placeMegalith(t,e,n,c,h,f,l);return}if(r==="badlands"){this.placeRuin(t,e,n,c,h,f,"sand",l);return}}if(y&&(r==="plains"||r==="mountain")&&u<=1&&d>.9965){let _=1+Math.floor(f*2);for(let x=-_;x<=_;x++)for(let b=-_;b<=_;b++){if(b*b+x*x>_*_+1)continue;let S=c+b,A=h+x;if(S<0||S>=lt||A<0||A>=lt)continue;let U=s+1+(_-Math.max(Math.abs(b),Math.abs(x)));for(let M=s+1;M<=U;M++)t[l(S,M,A)]===D.AIR&&(t[l(S,M,A)]=Et(e+b,n+x+M,33)>.55?D.COBBLE:D.STONE)}return}if(r==="desert"){if(y&&d<.012&&t[l(c,s,h)]===D.SAND){let _=2+Math.floor(f*3);for(let x=1;x<=_;x++)t[l(c,s+x,h)]=D.CACTUS;if(_>1)for(let[x,b]of[[1,0],[-1,0],[0,1],[0,-1]])Et(e+x,n+b,7)>.6&&c+x>=0&&c+x<lt&&h+b>=0&&h+b<lt&&(t[l(c+x,s+1,h+b)]=D.CACTUS)}else d>.982&&t[l(c,s,h)]===D.SAND&&t[l(c,s+1,h)]===D.AIR&&(t[l(c,s+1,h)]=D.DEAD_BUSH);return}if(r==="badlands"){d>.972&&t[l(c,s,h)]===D.TERRACOTTA&&(t[l(c,s+1,h)]=D.DEAD_BUSH);return}if((r==="plains"||r==="forest")&&y&&d>.9972&&t[l(c,s,h)]===D.GRASS&&t[l(c,s+1,h)]===D.AIR){t[l(c,s+1,h)]=D.PUMPKIN;return}t[l(c,s+1,h)]===D.AIR&&t[l(c,s,h)]===D.GRASS&&(r==="forest"&&d>.993&&t[l(c,s+1,h)]===D.AIR&&(t[l(c,s,h)]=D.MOSS_BLOCK),f<.16&&r!=="snow"&&(t[l(c,s+1,h)]=D.TALL_GRASS),p<.005?t[l(c,s+1,h)]=D.CORNFLOWER:p<.018&&(t[l(c,s+1,h)]=f>.5?D.FLOWER_RED:D.FLOWER_YELLOW),r==="mountain"&&s>62&&f<.08&&(t[l(c,s+1,h)]=D.TALL_GRASS))}placeRuin(t,e,n,s,r,o,a,l){let c=2+Math.floor(Et(e,n,11)*2),h=2+Math.floor(Et(e,n,12)*2),u=a==="sand"?D.SANDSTONE:D.COBBLE,d=a==="sand"?D.TERRACOTTA:D.MOSSY,f=a==="sand"?D.SANDSTONE:Et(e,n,13)>.5?D.COBBLE:D.MOSSY;for(let p=-h;p<=h;p++)for(let y=-c;y<=c;y++){let g=s+y,m=r+p;if(g<1||g>=lt-1||m<1||m>=lt-1)continue;let v=this.heightAt(e+y,n+p);if(v+1>=re)continue;if(!(Math.abs(y)===c||Math.abs(p)===h)){Et(e+y,n+p,17)>.45&&t[l(g,v,m)]!==D.WATER&&(t[l(g,v,m)]=f);continue}if(Et(e+y,n+p,18)<.28)continue;let b=(Math.abs(y)===c&&Math.abs(p)===h?3:2)+(Et(g+3,m+5,19)>.6?1:0);for(let S=1;S<=b;S++){let A=v+S;if(A>=re)break;t[l(g,A,m)]=Et(g*7,m*5+S,20)>.78?d:u}}this.structureSites.push({kind:"ruin",x:e,z:n,style:a})}placeMegalith(t,e,n,s,r,o,a){let l=5+Math.floor(Et(e,n,21)*3);for(let c=0;c<l;c++){let h=c/l*Math.PI*2+o*.8,u=Math.round(Math.cos(h)*3.4),d=Math.round(Math.sin(h)*3.4),f=s+u,p=r+d;if(f<1||f>=lt-1||p<1||p>=lt-1)continue;let y=this.heightAt(e+u,n+d),g=2+Math.floor(Et(f+c*13,p+c*7,22)*3);for(let m=1;m<=g&&!(y+m>=re);m++)t[a(f,y+m,p)]=Et(f,p+m,23)>.72?D.MOSSY:D.STONE}this.structureSites.push({kind:"megalith",x:e,z:n})}placeDolmen(t,e,n,s,r,o,a){let l=5+Math.floor(Et(e,n,41)*2),c=this.heightAt(e,n),h=c+5;for(let u=0;u<l;u++){let d=s+u;if(d<0||d>=lt)continue;let f=r,p=this.heightAt(e+u,n);if(u===0||u===l-1)for(let y=Math.min(c,p)+1;y<=h&&!(y>=re);y++)t[a(d,y,f)]=Et(d,f+y,42)>.7?D.MOSSY:D.STONE;else h<re&&(t[a(d,h,f)]=D.STONE),h+1<re&&(t[a(d,h+1,f)]=Et(d,f,43)>.4?D.COBBLE:D.MOSSY),h+2<re&&Et(d,f,45)>.72&&(t[a(d,h+2,f)]=D.MOSSY),p+1<c-1&&Et(d,f,44)>.5&&(t[a(d,p+1,f)]=D.COBBLE)}this.structureSites.push({kind:"arch",x:e+(l>>1),z:n})}placeIceSpikes(t,e,n,s,r,o,a){let l=4+Math.floor(Et(e,n,31)*4);for(let c=0;c<l;c++){let h=Math.round((Et(e+c*17,n,32)-.5)*9),u=Math.round((Et(e,n+c*19,33)-.5)*9),d=s+h,f=r+u;if(d<1||d>=lt-1||f<1||f>=lt-1)continue;let p=this.heightAt(e+h,n+u);if(p<Mt)continue;let y=3+Math.floor(Et(d,f,34)*6);for(let g=1;g<=y&&!(p+g>=re);g++)t[a(d,p+g,f)]=D.ICE;p+y+1<re&&Et(d,f,35)>.3&&(t[a(d,p+y+1,f)]=D.SNOW)}this.structureSites.push({kind:"ice",x:e,z:n})}placeWatchtower(t,e,n,s,r,o,a){let l=this.heightAt(e,n),c=l+8+Math.floor(Et(e,n,61)*4);if(c+2>=re)return;let h=2;for(let u=-h;u<=h;u++)for(let d=-h;d<=h;d++){let f=s+d,p=r+u;if(f<0||f>=lt||p<0||p>=lt)continue;let y=this.heightAt(e+d,n+u);if(!(Math.abs(d)===h||Math.abs(u)===h)){for(let m=y+1;m<=c-1;m++)m<re&&t[a(f,m,p)]!==D.WATER&&(t[a(f,m,p)]=D.AIR);continue}for(let m=Math.min(l,y)+1;m<=c&&!(m>=re);m++){if(m===c){t[a(f,m,p)]=D.OAK_PLANKS;continue}if(d===0&&u===h&&m<=y+3)continue;let v=(m===l+4||m===l+7)&&(d===0&&Math.abs(u)===h||u===0&&Math.abs(d)===h),_=Et(f*3+m,p*5,62)>.72;t[a(f,m,p)]=v?D.AIR:_?D.MOSSY:D.COBBLE}}for(let u=-h-1;u<=h+1;u++)for(let[d,f]of[[u,-h-1],[u,h+1],[-h-1,u],[h+1,u]]){let p=s+d,y=r+f;p<0||p>=lt||y<0||y>=lt||c+1<re&&(t[a(p,c+1,y)]=D.COBBLE)}c+2<re&&(t[a(s,c+1,r)]=D.GLOWSTONE),this.structureSites.push({kind:"tower",x:e,z:n})}placeWell(t,e,n,s,r,o){if(!(this.heightAt(e,n)+3>=re)){for(let l=-2;l<=2;l++)for(let c=-2;c<=2;c++){let h=s+c,u=r+l;if(h<0||h>=lt||u<0||u>=lt)continue;let d=c*c+l*l;if(d>5)continue;let f=this.heightAt(e+c,n+l);d<=1?(t[o(h,f,u)]=D.WATER,f+1<re&&(t[o(h,f+1,u)]=D.AIR)):(t[o(h,f,u)]=D.COBBLE,f+1<re&&(t[o(h,f+1,u)]=D.COBBLE))}for(let[l,c]of[[-2,-2],[2,-2],[-2,2],[2,2]]){let h=s+l,u=r+c;if(h<0||h>=lt||u<0||u>=lt)continue;let d=this.heightAt(e+l,n+c);d+3<re&&(t[o(h,d+3,u)]=D.OAK_PLANKS)}this.structureSites.push({kind:"well",x:e,z:n})}}placeFallenLog(t,e,n,s,r,o,a){let l=3+Math.floor(Et(e,n,51)*3),c=Et(e,n,52)>.5;for(let h=0;h<l;h++){let u=s+(c?h:0),d=r+(c?0:h);if(u<0||u>=lt||d<0||d>=lt)continue;let f=this.heightAt(e+(c?h:0),n+(c?0:h));f+1>=re||(t[a(u,f+1,d)]=D.OAK_LOG,Et(u,d,53)>.62&&f+2<re&&(t[a(u,f+2,d)]=D.MOSS_BLOCK))}this.structureSites.push({kind:"log",x:e+(c?l>>1:0),z:n+(c?0:l>>1)})}pickTree(t,e,n){return t==="cherry"?"cherry":t==="snow"||t==="mountain"?"spruce":t==="forest"?n<.28?"birch":"oak":t==="plains"&&n<.2?"birch":"oak"}placeTree(t,e,n,s,r,o,a){let l=r==="spruce"?6+Math.floor(o*3):r==="cherry"?5+Math.floor(o*2):4+Math.floor(o*2),c=r==="birch"?D.BIRCH_LOG:r==="spruce"?D.SPRUCE_LOG:r==="cherry"?D.CHERRY_LOG:D.OAK_LOG,h=r==="birch"?D.BIRCH_LEAVES:r==="spruce"?D.SPRUCE_LEAVES:r==="cherry"?D.CHERRY_LEAVES:D.OAK_LEAVES,u=s+l;for(let f=1;f<=l;f++)t[a(e,s+f,n)]=c;let d=(f,p,y)=>{f<0||f>=lt||y<0||y>=lt||p<0||p>=re||(t[a(f,p,y)]===D.AIR||t[a(f,p,y)]===D.WATER)&&(t[a(f,p,y)]=h)};if(r==="spruce"){for(let f=0;f<5;f++){let p=u-f,y=Math.max(1,3-Math.floor(f*.6));for(let g=-y;g<=y;g++)for(let m=-y;m<=y;m++)Math.abs(g)+Math.abs(m)>y+1||f===0&&Math.abs(g)+Math.abs(m)>1||d(e+g,p,n+m)}d(e,u+1,n)}else if(r==="cherry"){for(let f=-1;f<=2;f++){let p=u+f,y=f<=0?3:f===1?2:1;for(let g=-y;g<=y;g++)for(let m=-y;m<=y;m++)g*g+m*m>y*y+1||Math.abs(g)===y&&Math.abs(m)===y&&o>.4||d(e+g,p,n+m)}d(e,u+3,n)}else{for(let p=-1;p<=2;p++){let y=u+p,g=p>=1?1:2;for(let m=-g;m<=g;m++)for(let v=-g;v<=g;v++)Math.abs(m)===g&&Math.abs(v)===g&&Et(e+m,n+v+p*13,77)<.55||d(e+m,y,n+v)}d(e,u+2,n)}}biomeLabelAt(t,e){return this.biomeAt(Math.floor(t),Math.floor(e)).name}};var mo=[{axis:0,dir:-1,normal:[-1,0,0],corners:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],shade:.8},{axis:0,dir:1,normal:[1,0,0],corners:[[1,0,1],[1,0,0],[1,1,0],[1,1,1]],shade:.86},{axis:1,dir:-1,normal:[0,-1,0],corners:[[1,0,1],[0,0,1],[0,0,0],[1,0,0]],shade:.56},{axis:1,dir:1,normal:[0,1,0],corners:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],shade:1},{axis:2,dir:-1,normal:[0,0,-1],corners:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]],shade:.74},{axis:2,dir:1,normal:[0,0,1],corners:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],shade:.8}],gh=[[0,1],[1,1],[1,0],[0,0]],a1=[.46,.64,.82,1],l1=[mo[0],mo[1],mo[4],mo[5]],Dr=class{constructor(){this.pos=[],this.normal=[],this.uv=[],this.color=[],this.sway=[],this.emissive=[],this.index=[],this.count=0}vertex(t,e,n,s,r,o,a,l,c,h,u,d,f){return this.pos.push(t,e,n),this.normal.push(s,r,o),this.uv.push(a,l),this.color.push(c,h,u),this.sway.push(d),this.emissive.push(f),this.count++}quadIndices(t){let e=this.count-4;t?this.index.push(e+1,e+2,e+3,e+1,e+3,e):this.index.push(e,e+1,e+2,e,e+2,e+3)}build(){if(this.count===0)return null;let t=new we;return t.setAttribute("position",new Yt(this.pos,3)),t.setAttribute("normal",new Yt(this.normal,3)),t.setAttribute("uv",new Yt(this.uv,2)),t.setAttribute("color",new Yt(this.color,3)),t.setAttribute("aSway",new Yt(this.sway,1)),t.setAttribute("aEmissive",new Yt(this.emissive,1)),t.setIndex(new vr(this.index,1)),t.computeBoundingSphere(),t}};function c1(i,t){return t.axis===1?t.dir===1?i.top:i.bottom:i.side}function af(i,t,e,n,s){let r=new Dr,o=new Dr,a=new Dr,l=new Dr,c=t*lt,h=e*lt,u=(d,f,p)=>d+lt*(p+lt*f);for(let d=0;d<re;d++)for(let f=0;f<lt;f++)for(let p=0;p<lt;p++){let y=i[u(p,d,f)];if(y===0)continue;let g=Ee[y],m=c+p,v=h+f;if(g.water){let S=n(m,d+1,v),A=S!==En,U=A?.9:1,M=.6;if(A){let E=0;for(;E<10&&n(m,d-1-E,v)===En;)E++;M=Math.min(1,(E+1)/9)}if(A&&!Ds(S)){let E=a.vertex(p,d+U,f+1,0,1,0,0,0,1,1,1,0,M);a.vertex(p+1,d+U,f+1,0,1,0,0,0,1,1,1,0,M),a.vertex(p+1,d+U,f,0,1,0,0,0,1,1,1,0,M),a.vertex(p,d+U,f,0,1,0,0,0,1,1,1,0,M),a.index.push(E,E+1,E+2,E,E+2,E+3)}for(let E of l1){let V=n(m+E.normal[0],d,v+E.normal[2]);if(V===En||Ds(V))continue;let Q=a.count;for(let rt=0;rt<4;rt++){let k=E.corners[rt],H=k[1]===1?d+U:d;a.vertex(p+k[0],H,f+k[2],E.normal[0],0,E.normal[2],0,0,1,1,1,0,M)}a.index.push(Q,Q+1,Q+2,Q,Q+2,Q+3)}continue}if(g.cross){h1(o,g,p,d,f,m,v,s);continue}let _=g.cutout?o:g.glass?l:r,x=g.key==="grass"||g.key.includes("leaves")||g.cross?.12:.05,b=1-x*.5+Et(m,v,71)*x;for(let S=0;S<6;S++){let A=mo[S],U=m+A.normal[0],M=d+A.normal[1],E=v+A.normal[2],V=n(U,M,E);if(Ds(V)||g.cullSame&&V===y||g.glass&&V===y)continue;g.cutout&&V!==0&&Ee[V]?.cutout;let Q=c1(g,A),rt=g.emissive?1:0,k=g.sway?g.sway:0,H=[0,0,0,0],j=A.axis===0?[1,2]:A.axis===1?[0,2]:[0,1];for(let tt=0;tt<4;tt++){let ut=A.corners[tt],mt=ut[j[0]]*2-1,vt=ut[j[1]]*2-1,At=[0,0,0];At[j[0]]=mt;let Dt=[0,0,0];Dt[j[1]]=vt;let Lt=Ds(n(U+At[0],M+At[1],E+At[2]))?1:0,Vt=Ds(n(U+Dt[0],M+Dt[1],E+Dt[2]))?1:0,W=Ds(n(U+At[0]+Dt[0],M+At[1]+Dt[1],E+At[2]+Dt[2]))?1:0,rn=3-(Lt+Vt+W);Lt&&Vt&&(rn=0),H[tt]=a1[rn]}let[O,B]=s.uv(Q,0,0),[q,it]=s.uv(Q,1,1),et=_.count;for(let tt=0;tt<4;tt++){let ut=A.corners[tt],mt=H[tt]*A.shade*b,vt=g.sway?g.sway*ut[1]:0;_.vertex(p+ut[0],d+ut[1],f+ut[2],A.normal[0],A.normal[1],A.normal[2],O+(q-O)*gh[tt][0],B+(it-B)*gh[tt][1],mt,mt,mt,vt,rt)}let at=H[0]+H[2]<H[1]+H[3],G=et;at?_.index.push(G+1,G+2,G+3,G+1,G+3,G):_.index.push(G,G+1,G+2,G,G+2,G+3)}}return{opaque:r.build(),cutout:o.build(),water:a.build(),glass:l.build()}}function h1(i,t,e,n,s,r,o,a){let l=t.top,[c,h]=a.uv(l,0,0),[u,d]=a.uv(l,1,1),f=.95,p=.08,y=[[[e+p,n,s+p],[e+1-p,n,s+1-p],[e+1-p,n+f,s+1-p],[e+p,n+f,s+p]],[[e+1-p,n,s+p],[e+p,n,s+1-p],[e+p,n+f,s+1-p],[e+1-p,n+f,s+p]]],g=.92+Et(r,o,87)*.16;for(let m of y){let v=i.count;for(let _=0;_<4;_++){let x=m[_],b=gh[_],S=(_>=2?1:.72)*g;i.vertex(x[0],x[1],x[2],0,1,0,c+(u-c)*b[0],h+(d-h)*b[1],S,S,S,_>=2?1:0,0)}i.index.push(v,v+1,v+2,v,v+2,v+3)}}var _h=class{constructor(t,e,n){this.cx=t,this.cz=e,this.data=n,this.meshOpaque=null,this.meshCutout=null,this.meshWater=null,this.meshed=!1}idx(t,e,n){return t+lt*(n+lt*e)}},Ya=class{constructor(t,e,n,s,r){this.scene=t,this.terrain=e,this.atlas=n,this.materials=s,this.quality=r,this.chunks=new Map,this.group=new Sn,this.group.name="voxel-world",this.scene.add(this.group),this.radius=r.renderDistance??5,this.stats={meshed:0,data:0},this.waterVisible=!0,this.edits=new Map,this.editBuckets=new Map,this.dirtyChunks=new Set}key(t,e){return t+","+e}getChunk(t,e){return this.chunks.get(this.key(t,e))}getBlock(t,e,n){if(e<0||e>=re)return 0;let s=Math.floor(t/lt),r=Math.floor(n/lt),o=this.chunks.get(this.key(s,r));if(!o)return 0;let a=t-s*lt,l=n-r*lt;return o.data[o.idx(a,e,l)]}getSurfaceY(t,e){let n=Math.floor(t/lt),s=Math.floor(e/lt),r=this.chunks.get(this.key(n,s));if(!r)return-1;let o=t-n*lt,a=e-s*lt;for(let l=re-1;l>=0;l--)if(r.data[r.idx(o,l,a)]!==0)return l;return-1}getGroundY(t,e){let n=Math.floor(t/lt),s=Math.floor(e/lt),r=this.chunks.get(this.key(n,s));if(!r)return-1;let o=t-n*lt,a=e-s*lt;for(let l=re-1;l>=0;l--){let c=r.data[r.idx(o,l,a)];if(!(c===0||c===En)&&Ee[c]?.solid)return l}return-1}isWaterAt(t,e,n){return this.getBlock(Math.floor(t),Math.floor(e),Math.floor(n))===En}setEditRecord(t,e){this.edits.set(t,e);let n=t.split(","),s=Math.floor(Number(n[0])/lt),r=Math.floor(Number(n[2])/lt),o=this.key(s,r),a=this.editBuckets.get(o);a||(a=new Map,this.editBuckets.set(o,a)),a.set(t,e)}loadEdits(t){if(Array.isArray(t))for(let e of t)Array.isArray(e)&&e.length===2&&this.setEditRecord(e[0],e[1])}ensureChunk(t,e){let n=this.key(t,e),s=this.chunks.get(n);return s||(s=new _h(t,e,this.terrain.generateChunk(t,e)),this.chunks.set(n,s),this.stats.data=this.chunks.size,this.edits.size>0&&this.applyEditsToChunk(s)),s}applyEditsToChunk(t){let e=this.editBuckets.get(this.key(t.cx,t.cz));if(!e)return;let n=t.cx*lt,s=t.cz*lt;for(let[r,o]of e){let a=r.split(","),l=Number(a[0]),c=Number(a[1]),h=Number(a[2]);c<0||c>=re||(t.data[t.idx(l-n,c,h-s)]=o)}}canMesh(t){return this.getChunk(t.cx+1,t.cz)&&this.getChunk(t.cx-1,t.cz)&&this.getChunk(t.cx,t.cz+1)&&this.getChunk(t.cx,t.cz-1)}buildMesh(t){if(!this.canMesh(t)||t.meshed)return!1;this.disposeMeshes(t);let{opaque:e,cutout:n,water:s,glass:r}=af(t.data,t.cx,t.cz,(l,c,h)=>this.getBlock(l,c,h),this.atlas),o=t.cx*lt,a=t.cz*lt;if(e){let l=new Xt(e,this.materials.opaque);l.position.set(o,0,a),l.castShadow=!0,l.receiveShadow=!0,l.matrixAutoUpdate=!1,l.updateMatrix(),this.group.add(l),t.meshOpaque=l}if(n){let l=new Xt(n,this.materials.cutout);l.position.set(o,0,a),l.castShadow=!0,l.receiveShadow=!0,l.matrixAutoUpdate=!1,l.updateMatrix(),this.group.add(l),t.meshCutout=l}if(r){let l=new Xt(r,this.materials.glass);l.position.set(o,0,a),l.castShadow=!1,l.receiveShadow=!1,l.renderOrder=9,l.matrixAutoUpdate=!1,l.updateMatrix(),this.group.add(l),t.meshGlass=l}if(s){let l=new Xt(s,this.materials.water);l.position.set(o,0,a),l.castShadow=!1,l.receiveShadow=!1,l.renderOrder=10,l.matrixAutoUpdate=!1,l.updateMatrix(),l.visible=this.waterVisible,this.group.add(l),t.meshWater=l}return t.meshed=!0,this.stats.meshed=this.countMeshed(),!0}countMeshed(){let t=0;for(let e of this.chunks.values())e.meshed&&t++;return t}rebuildChunk(t,e){let n=this.getChunk(t,e);n&&(this.disposeMeshes(n),n.meshed=!1,this.buildMesh(n))}disposeMeshes(t){for(let e of["meshOpaque","meshCutout","meshWater","meshGlass"]){let n=t[e];n&&(this.group.remove(n),n.geometry.dispose(),t[e]=null)}t.meshed=!1,this.stats.meshed=this.countMeshed()}setBlock(t,e,n,s,r=!0){if(e<0||e>=re)return!1;let o=Math.floor(t/lt),a=Math.floor(n/lt),l=this.getChunk(o,a);if(!l)return!1;let c=t-o*lt,h=n-a*lt;return l.data[l.idx(c,e,h)]===s?!1:(l.data[l.idx(c,e,h)]=s,r&&this.setEditRecord(`${t},${e},${n}`,s),this.dirtyChunks.add(this.key(o,a)),c===0&&this.dirtyChunks.add(this.key(o-1,a)),c===lt-1&&this.dirtyChunks.add(this.key(o+1,a)),h===0&&this.dirtyChunks.add(this.key(o,a-1)),h===lt-1&&this.dirtyChunks.add(this.key(o,a+1)),!0)}flushDirty(){if(this.dirtyChunks.size===0)return!1;let t=new Set,e=!1;for(let n of this.dirtyChunks){let s=this.chunks.get(n);s&&(this.canMesh(s)?(this.rebuildChunk(s.cx,s.cz),e=!0):t.add(n))}return this.dirtyChunks=t,e}setWaterVisible(t){this.waterVisible=t,this.materials.water.visible=t;for(let e of this.chunks.values())e.meshWater&&(e.meshWater.visible=t)}setRadius(t){this.radius=t}loadingProgress(t=this.radius,e=0,n=0){let s=Math.floor(e/lt),r=Math.floor(n/lt),o=0,a=0;for(let l=-t;l<=t;l++)for(let c=-t;c<=t;c++){a++;let h=this.getChunk(s+c,r+l);h&&h.meshed&&o++}return a===0?1:o/a}update(t,e,n=6){let s=Math.floor(t/lt),r=Math.floor(e/lt),o=this.radius,a=performance.now(),l=!1,c=o+1,h=[];for(let d=-c;d<=c;d++)for(let f=-c;f<=c;f++){let p=s+f,y=r+d,g=this.getChunk(p,y),m=Math.max(Math.abs(f),Math.abs(d));g?!g.meshed&&m<=o&&h.push({cx:p,cz:y,dist:m,type:1}):h.push({cx:p,cz:y,dist:m,type:0})}h.sort((d,f)=>d.dist-f.dist);for(let d of h){if(performance.now()-a>n&&l)break;if(d.type===0)this.ensureChunk(d.cx,d.cz),l=!0;else{let f=this.getChunk(d.cx,d.cz);f&&this.canMesh(f)&&(this.buildMesh(f),l=!0)}}let u=o+2;for(let[d,f]of this.chunks)(Math.abs(f.cx-s)>u||Math.abs(f.cz-r)>u)&&(this.disposeMeshes(f),this.chunks.delete(d),this.dirtyChunks.delete(d),this.stats.data=this.chunks.size,l=!0);return this.flushDirty()&&(l=!0),l}dispose(){for(let t of this.chunks.values())this.disposeMeshes(t);this.chunks.clear(),this.dirtyChunks.clear(),this.scene.remove(this.group)}};var u1=`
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
`;function lf(){return{uTime:{value:0},uCloudCover:{value:.62},uCloudShadow:{value:1},uSunDir:{value:new L(0,1,0)},uSunColor:{value:new pt(1,1,1)},uSkyTop:{value:new pt(.1,.25,.55)},uSkyHorizon:{value:new pt(.6,.75,.9)},uFogColor:{value:new pt(.65,.75,.88)},uFogDensity:{value:.0042},uNight:{value:0},uWaterEnabled:{value:1},uCamPos:{value:new L},uPixelScale:{value:1}}}function yh(i,t){i.onBeforeCompile=e=>{e.uniforms.uTime=t.uTime,e.uniforms.uCloudCover=t.uCloudCover,e.uniforms.uCloudShadow=t.uCloudShadow,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
        attribute float aSway;
        attribute float aEmissive;
        uniform float uTime;
        varying vec3 vWPos;
        varying float vEmissive;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        if (aSway > 0.0001) {
          float phase = uTime * 1.65 + (position.x + position.z) * 0.55;
          transformed.x += sin(phase) * 0.085 * aSway;
          transformed.z += cos(phase * 1.17) * 0.07 * aSway;
          transformed.y += sin(phase * 1.9) * 0.012 * aSway;
        }
        vEmissive = aEmissive;`).replace("#include <project_vertex>",`#include <project_vertex>
        vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uTime;
        uniform float uCloudCover;
        uniform float uCloudShadow;
        varying vec3 vWPos;
        varying float vEmissive;
        ${u1}`).replace("#include <map_fragment>",`#include <map_fragment>
        float vMacro = vnoise(vWPos.xz * 0.031) * 0.62 + vnoise(vWPos.xz * 0.0093 + 17.0) * 0.38;
        diffuseColor.rgb *= mix(0.87, 1.10, vMacro);
        {
          float tint = vnoise(vWPos.xz * 0.105 + 43.0);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.93, 1.00, 0.90), tint * 0.45);
          vec2 cp = vWPos.xz * 0.0075 + vec2(uTime * 0.006, uTime * 0.0035);
          float cl = cloudField(cp);
          float shade = smoothstep(0.46, 0.88, cl) * uCloudCover * uCloudShadow;
          diffuseColor.rgb *= mix(1.0, 0.52, shade * 0.85);
        }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = clamp(roughnessFactor * mix(0.93, 1.08, vMacro), 0.05, 1.0);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * vEmissive * 2.2;`),i.userData.shader=e},i.customProgramCacheKey=()=>"voxel-aurora-world-v2"}function cf(i,t){let e={map:i.albedo,normalMap:i.normal,roughnessMap:i.surface,vertexColors:!0,roughness:1,metalness:0,envMapIntensity:.4,dithering:!0},n=new $e({...e});n.normalScale.set(1.15,1.15),yh(n,t);let s=new $e({...e,alphaTest:.42,side:hn});s.normalScale.set(.95,.95),s.envMapIntensity=.5,yh(s,t);let r=new $e({...e,transparent:!0,opacity:.42,depthWrite:!1,side:hn,envMapIntensity:1.4,metalness:.15});return r.normalScale.set(.7,.7),yh(r,t),{opaque:n,cutout:s,glass:r}}function hf(i){return new Ne({transparent:!0,depthWrite:!0,side:hn,fog:!1,uniforms:{uTime:i.uTime,uSunDir:i.uSunDir,uSunColor:i.uSunColor,uSkyTop:i.uSkyTop,uSkyHorizon:i.uSkyHorizon,uFogColor:i.uFogColor,uFogDensity:i.uFogDensity,uCamPos:i.uCamPos,uNight:i.uNight,uWaterEnabled:i.uWaterEnabled,uReflectMap:{value:null},uReflectMatrix:{value:new ce},uReflectStrength:{value:0}},vertexShader:`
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
    `})}function uf(i,t){let e=new we,n=[],s=[],r=[],o=[],a=[],l=[],c=[],h=[{n:[-1,0,0],c:[[-.5,-.5,-.5],[-.5,-.5,.5],[-.5,.5,.5],[-.5,.5,-.5]],tile:i.side,shade:.78},{n:[1,0,0],c:[[.5,-.5,.5],[.5,-.5,-.5],[.5,.5,-.5],[.5,.5,.5]],tile:i.side,shade:.9},{n:[0,-1,0],c:[[.5,-.5,.5],[-.5,-.5,.5],[-.5,-.5,-.5],[.5,-.5,-.5]],tile:i.bottom,shade:.6},{n:[0,1,0],c:[[-.5,.5,.5],[.5,.5,.5],[.5,.5,-.5],[-.5,.5,-.5]],tile:i.top,shade:1},{n:[0,0,-1],c:[[.5,-.5,-.5],[-.5,-.5,-.5],[-.5,.5,-.5],[.5,.5,-.5]],tile:i.side,shade:.72},{n:[0,0,1],c:[[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5]],tile:i.side,shade:.84}],u=[[0,1],[1,1],[1,0],[0,0]];return h.forEach(d=>{let[f,p]=t.uv(d.tile,0,0),[y,g]=t.uv(d.tile,1,1),m=n.length/3;for(let v=0;v<4;v++){let _=d.c[v];n.push(_[0],_[1],_[2]),s.push(d.n[0],d.n[1],d.n[2]),r.push(f+(y-f)*u[v][0],p+(g-p)*u[v][1]),o.push(d.shade,d.shade,d.shade),a.push(0),l.push(i.emissive?1:0)}c.push(m,m+1,m+2,m,m+2,m+3)}),e.setAttribute("position",new Yt(n,3)),e.setAttribute("normal",new Yt(s,3)),e.setAttribute("uv",new Yt(r,2)),e.setAttribute("color",new Yt(o,3)),e.setAttribute("aSway",new Yt(a,1)),e.setAttribute("aEmissive",new Yt(l,1)),e.setIndex(c),e}var d1=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
  }
`,f1=`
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
`,$a=class{constructor(){this.uniforms={uZenith:{value:new pt(.05,.15,.38)},uHorizon:{value:new pt(.5,.66,.84)},uSunDir:{value:new L(0,1,0)},uSunColor:{value:new pt(1,.9,.78)},uMoonDir:{value:new L(0,-1,0)},uTime:{value:0},uNight:{value:0},uCloud:{value:.62},uStars:{value:0},uCamY:{value:48},uCloudHeight:{value:178},uFlash:{value:0},uOvercast:{value:0}},this.material=new Ne({vertexShader:d1,fragmentShader:f1,uniforms:this.uniforms,side:wn,depthWrite:!1,depthTest:!0,fog:!1}),this.mesh=new Xt(new lo(900,40,24),this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1e3,this.envScene=new Sr,this.envSky=new Xt(new lo(64,24,14),this.material),this.envSky.frustumCulled=!1,this.envScene.add(this.envSky),this.pmrem=null,this.envRT=null,this.lastEnvElevation=-999,this.dayZenith=new pt(.018,.062,.2),this.dayHorizon=new pt(.255,.415,.605),this.duskZenith=new pt(.035,.05,.125),this.duskHorizon=new pt(.86,.34,.12),this.nightZenith=new pt(8e-4,.0018,.0052),this.nightHorizon=new pt(.006,.012,.028),this.daySun=new pt(1,.93,.82),this.duskSun=new pt(1,.48,.18),this._tmpA=new pt,this._tmpB=new pt}update({sunDir:t,moonDir:e,time:n,cloudCover:s=.62,cameraY:r=48,flash:o=0,overcast:a=0}){let l=t.y,c=fn(-.05,.28,l),h=Math.exp(-Math.pow((l-.06)/.15,2))*.85,u=1-fn(-.22,.02,l),d=this._tmpA.copy(this.nightZenith).lerp(this.dayZenith,c),f=this._tmpB.copy(this.nightHorizon).lerp(this.dayHorizon,c).lerp(this.duskHorizon,h),p=new pt().copy(this.duskSun).lerp(this.daySun,fn(0,.3,l)),y=this.uniforms;return y.uZenith.value.copy(d),y.uHorizon.value.copy(f),y.uSunDir.value.copy(t),y.uMoonDir.value.copy(e),y.uSunColor.value.copy(p),y.uTime.value=n,y.uNight.value=u,y.uCloud.value=s,y.uStars.value=ei(u*(1-s*.85),0,1),y.uCamY.value=r,y.uFlash.value=o,y.uOvercast.value=a,{zenith:d,horizon:f,sunColor:p,nightF:u,dayF:c,duskF:h}}refreshEnvironment(t){this.pmrem||(this.pmrem=new br(t));let e=this.pmrem.fromScene(this.envScene,.03,.1,240);return this.envRT&&this.envRT.dispose(),this.envRT=e,e.texture}dispose(){this.material.dispose(),this.mesh.geometry.dispose(),this.envSky.geometry.dispose(),this.envRT&&this.envRT.dispose(),this.pmrem&&this.pmrem.dispose()}};var Ka={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var gi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},p1=new Mr(-1,1,1,-1,0,1),vh=class extends we{constructor(){super(),this.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Yt([0,2,0,0,2,0],2))}},m1=new vh,Nr=class{constructor(t){this._mesh=new Xt(m1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,p1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var kr=class extends gi{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ne?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Rr.clone(t.uniforms),this.material=new Ne({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Nr(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var go=class extends gi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Za=class extends gi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Ja=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new wt);this._width=n.width,this._height=n.height,e=new un(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new kr(Ka),this.copyPass.material.blending=Si,this.clock=new Oa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}go!==void 0&&(o instanceof go?n=!0:o instanceof Za&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new wt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Qa=class extends gi{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new pt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var df={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ur=class i extends gi{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new wt(t.x,t.y):new wt(256,256),this.clearColor=new pt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new un(r,o,{type:Fn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new un(r,o,{type:Fn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new un(r,o,{type:Fn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=df;this.highPassUniforms=Rr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ne({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new wt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Ka;this.copyUniforms=Rr.clone(h.uniforms),this.blendMaterial=new Ne({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:kn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new pt,this.oldClearAlpha=1,this.basic=new di,this.fsQuad=new Nr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new wt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ne({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new wt(.5,.5)},direction:{value:new wt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Ne({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Ur.BlurDirectionX=new wt(1,0);Ur.BlurDirectionY=new wt(0,1);var g1={uniforms:{tDiffuse:{value:null},uTime:{value:0},uExposure:{value:.96},uVignette:{value:.56},uUnderwater:{value:0},uAspect:{value:16/9},uSunScreen:{value:new wt(.5,.5)},uSunVis:{value:0},uSunColor:{value:new pt(1,.72,.42)},uSaturation:{value:1.04},uGrain:{value:.028},uWet:{value:0},uDanger:{value:0},uNight:{value:0},uDusk:{value:0},uShaft:{value:1}},vertexShader:`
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
  `},ja=class{constructor(t,e,n){this.renderer=t;let s=t.getDrawingBufferSize(new wt),r=new un(s.x,s.y,{type:Fn,samples:4,colorSpace:Jn});this.composer=new Ja(t,r),this.renderPass=new Qa(e,n),this.composer.addPass(this.renderPass),this.bloom=new Ur(new wt(s.x,s.y),.22,.62,1),this.composer.addPass(this.bloom),this.finalPass=new kr(g1),this.finalPass.renderToScreen=!0,this.composer.addPass(this.finalPass),this.uniforms=this.finalPass.uniforms,this.setSize(window.innerWidth,window.innerHeight,t.getPixelRatio())}setSize(t,e,n){this.width=t,this.height=e,this.composer.setPixelRatio(n),this.composer.setSize(t,e),this.uniforms.uAspect.value=t/e}setQuality(t){this.bloom.strength=t.bloomStrength,this.bloom.radius=t.bloomRadius,this.uniforms.uExposure.value=t.exposure,this.uniforms.uVignette.value=t.vignette,this.uniforms.uGrain.value=t.grain}setUnderwater(t){this.uniforms.uUnderwater.value=t}setWet(t){this.uniforms.uWet.value=t}setDanger(t){this.uniforms.uDanger.value=t}setSun(t,e,n,s){this.uniforms.uSunScreen.value.set(t,e),this.uniforms.uSunVis.value=n,s&&this.uniforms.uSunColor.value.copy(s)}setAtmosphere({night:t=0,dusk:e=0,shafts:n=1}={}){this.uniforms.uNight.value=t,this.uniforms.uDusk.value=e,this.uniforms.uShaft.value=n}render(t){this.composer.render(t)}dispose(){this.composer.dispose(),this.bloom.dispose()}},tl=class{constructor(t,e){this.renderer=t,this.waterY=e,this.enabled=!1,this.frame=0,this.camera=new cn,this.bias=new ce().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.matrix=new ce,this._vp=new ce,this.rt=new un(2,2,{type:Fn,depthBuffer:!0,colorSpace:Jn}),this.texture=this.rt.texture}setSize(t,e,n=1){let s=Math.max(2,Math.floor(t*n*.5)),r=Math.max(2,Math.floor(e*n*.5));this.rt.setSize(s,r)}render(t,e,n,s){if(!this.enabled||(this.frame++,this.frame%2!==0))return;let r=this.camera;r.position.set(n.position.x,this.waterY*2-n.position.y,n.position.z),r.rotation.order=n.rotation.order,r.rotation.set(-n.rotation.x,n.rotation.y,-n.rotation.z),r.fov=n.fov,r.aspect=n.aspect,r.near=n.near,r.far=n.far,r.updateProjectionMatrix(),r.updateMatrixWorld(!0),r.matrixWorldInverse.copy(r.matrixWorld).invert(),this._vp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this.matrix.copy(this.bias).multiply(this._vp);let o=s.uniforms;o.uReflectMatrix&&o.uReflectMatrix.value.copy(this.matrix),o.uReflectMap&&(o.uReflectMap.value=this.texture);let a=s.visible,l=t.getRenderTarget(),c=t.shadowMap.autoUpdate;s.visible=!1,t.shadowMap.autoUpdate=!1,t.setRenderTarget(this.rt),t.render(e,r),t.setRenderTarget(l),t.shadowMap.autoUpdate=c,s.visible=a}dispose(){this.rt.dispose()}};var _o=1e3,fe=i=>_o+i;var R={stick:100,coal:101,ironIngot:102,goldIngot:103,apple:104,brick:105,diamond:106,porkchop:107,cookedPorkchop:108,beef:109,steak:110,feather:111,chicken:112,cookedChicken:113,dyeRed:114,dyeYellow:115,dyeBlack:116,emerald:117,lapis:118,bone:119,string:120,dyeBlue:121,dyeGreen:122,dyeCyan:123,dyeOrange:124,dyePurple:125,dyePink:126,dyeWhite:127,dyeLime:128,dyeBrown:129,rabbit:130,cookedRabbit:131,leather:132,mutton:133,cookedMutton:134},Oe=[fe(9),fe(31),fe(32),fe(47)],el={[R.stick]:{name:"\u6728\u68CD"},[R.coal]:{name:"\u7164\u70AD"},[R.ironIngot]:{name:"\u94C1\u952D"},[R.goldIngot]:{name:"\u91D1\u952D"},[R.apple]:{name:"\u82F9\u679C",food:4},[R.brick]:{name:"\u7EA2\u7816"},[R.diamond]:{name:"\u94BB\u77F3"},[R.porkchop]:{name:"\u751F\u732A\u8089",food:3},[R.cookedPorkchop]:{name:"\u719F\u732A\u6392",food:8},[R.beef]:{name:"\u751F\u725B\u8089",food:3},[R.steak]:{name:"\u725B\u6392",food:8},[R.feather]:{name:"\u7FBD\u6BDB"},[R.chicken]:{name:"\u751F\u9E21\u8089",food:2},[R.cookedChicken]:{name:"\u719F\u9E21\u8089",food:6},[R.dyeRed]:{name:"\u7EA2\u8272\u67D3\u6599"},[R.dyeYellow]:{name:"\u9EC4\u8272\u67D3\u6599"},[R.dyeBlack]:{name:"\u9ED1\u8272\u67D3\u6599"},[R.emerald]:{name:"\u7EFF\u5B9D\u77F3"},[R.lapis]:{name:"\u9752\u91D1\u77F3"},[R.bone]:{name:"\u9AA8\u5934"},[R.string]:{name:"\u7EBF"},[R.dyeBlue]:{name:"\u84DD\u8272\u67D3\u6599"},[R.dyeGreen]:{name:"\u7EFF\u8272\u67D3\u6599"},[R.dyeCyan]:{name:"\u9752\u8272\u67D3\u6599"},[R.dyeOrange]:{name:"\u6A59\u8272\u67D3\u6599"},[R.dyePurple]:{name:"\u7D2B\u8272\u67D3\u6599"},[R.dyePink]:{name:"\u7C89\u8272\u67D3\u6599"},[R.dyeWhite]:{name:"\u767D\u8272\u67D3\u6599"},[R.dyeLime]:{name:"\u9EC4\u7EFF\u8272\u67D3\u6599"},[R.dyeBrown]:{name:"\u68D5\u8272\u67D3\u6599"},[R.rabbit]:{name:"\u751F\u5154\u8089",food:2},[R.cookedRabbit]:{name:"\u719F\u5154\u8089",food:6},[R.leather]:{name:"\u76AE\u9769"},[R.mutton]:{name:"\u751F\u7F8A\u8089",food:2},[R.cookedMutton]:{name:"\u719F\u7F8A\u8089",food:6}},il=[{key:"wood",name:"\u6728",color:"#b3854c",speed:2,dur:60,dmg:0},{key:"stone",name:"\u77F3",color:"#9aa1a9",speed:3.4,dur:132,dmg:1},{key:"iron",name:"\u94C1",color:"#dfe6ee",speed:5.2,dur:251,dmg:2},{key:"diamond",name:"\u94BB\u77F3",color:"#7be3df",speed:7.4,dur:820,dmg:3}],Mh=[{key:"pickaxe",name:"\u9550",baseDmg:2},{key:"axe",name:"\u65A7",baseDmg:3},{key:"shovel",name:"\u94F2",baseDmg:2},{key:"sword",name:"\u5251",baseDmg:4}],_i=(i,t)=>200+i*10+t,xh={};il.forEach((i,t)=>{Mh.forEach((e,n)=>{xh[_i(t,n)]={name:`${i.name}${e.name}`,tool:e.key,speed:i.speed,damage:e.baseDmg+i.dmg,maxDur:i.dur,tier:t+1,color:i.color,keyName:`tier${t}_${e.key}`}})});var ff=new Map;function ve(i){if(i==null)return null;let t=ff.get(i);if(t)return t;if(i>=_o){let e=Ee[i-_o];if(!e||e.id===0||e.water)return null;t={id:i,name:e.name,block:e.id,max:64,tile:e.side,isBlock:!0}}else if(xh[i])t={id:i,max:1,...xh[i]};else if(el[i])t={id:i,max:64,...el[i]};else return null;return ff.set(i,t),t}function yo(i){let t=ve(i);return t?t.max:64}function ae(i,t=1,e){let n=ve(i);if(!n)return null;let s={id:i,count:Math.min(t,n.max)};return n.maxDur&&(s.dur=e??n.maxDur),s}var nl=class{constructor(t=36){this.size=t,this.slots=new Array(t).fill(null),this.selected=0}get(t){return this.slots[t]||null}set(t,e){this.slots[t]=e&&e.count>0?e:null}count(t){let e=0;for(let n of this.slots)n&&n.id===t&&(e+=n.count);return e}firstEmpty(){return this.slots.findIndex(t=>!t)}add(t,e=1,n){let s=ve(t);if(!s)return e;let r=e;if(s.max>1)for(let o=0;o<this.size&&r>0;o++){let a=this.slots[o];if(a&&a.id===t&&a.count<s.max){let l=Math.min(s.max-a.count,r);a.count+=l,r-=l}}for(let o=0;o<this.size&&r>0;o++)if(!this.slots[o]){let a=Math.min(s.max,r);this.slots[o]=ae(t,a,n),r-=a}return r}remove(t,e=1){let n=e;for(let s=0;s<this.size&&n>0;s++){let r=this.slots[s];if(r&&r.id===t){let o=Math.min(r.count,n);r.count-=o,n-=o,r.count<=0&&(this.slots[s]=null)}}return n}removeAt(t,e=1){let n=this.slots[t];if(!n)return null;let s=Math.min(n.count,e);return n.count-=s,n.count<=0&&(this.slots[t]=null),{...n,count:s}}has(t,e=1){return this.count(t)>=e}},F=fe;function he(i,t,e=1){return{type:"shaped",rows:i,out:t,count:e}}function pe(i,t,e=1){return{type:"shapeless",ids:i,out:t,count:e}}var _1=[Oe,[F(4)],[R.ironIngot],[R.diamond]],sl=[he([[F(8)]],F(9),4),he([[F(26)]],F(31),4),he([[F(28)]],F(32),4),he([[Oe],[Oe]],R.stick,4),he([[Oe,Oe],[Oe,Oe]],F(37),1),he([[Oe,Oe,Oe],[Oe,null,Oe],[Oe,Oe,Oe]],F(39),1),he([[F(4),F(4),F(4)],[F(4),null,F(4)],[F(4),F(4),F(4)]],F(38),1),he([[F(3),F(3)],[F(3),F(3)]],F(19),4),he([[F(5),F(5)],[F(5),F(5)]],F(6),4),he([[F(5),F(5),F(5)],[F(5),null,F(5)],[F(5),F(5),F(5)]],F(30),8),he([[R.coal],[R.stick]],F(36),4),he([[F(45)]],F(47),4),he([[R.brick,R.brick],[R.brick,R.brick]],F(41),1),he([[F(19),F(19)],[F(19),F(19)]],F(42),4),pe([F(41),F(22)],F(44),1),pe([R.ironIngot,R.ironIngot,R.ironIngot,F(36)],F(43),1),pe([F(23)],R.dyeRed,2),pe([F(24)],R.dyeYellow,2),pe([R.coal],R.dyeBlack,2),pe([F(33),R.dyeRed],F(34),1),pe([F(33),R.dyeYellow],F(49),1),pe([F(33),R.dyeBlack],F(50),1),he([[R.goldIngot,R.goldIngot,R.goldIngot],[R.goldIngot,R.goldIngot,R.goldIngot],[R.goldIngot,R.goldIngot,R.goldIngot]],F(55),1),pe([F(55)],R.goldIngot,9),he([[R.ironIngot,R.ironIngot,R.ironIngot],[R.ironIngot,R.ironIngot,R.ironIngot],[R.ironIngot,R.ironIngot,R.ironIngot]],F(56),1),pe([F(56)],R.ironIngot,9),he([[R.coal,R.coal,R.coal],[R.coal,R.coal,R.coal],[R.coal,R.coal,R.coal]],F(57),1),pe([F(57)],R.coal,9),he([[R.emerald,R.emerald,R.emerald],[R.emerald,R.emerald,R.emerald],[R.emerald,R.emerald,R.emerald]],F(59),1),pe([F(59)],R.emerald,9),he([[R.lapis,R.lapis,R.lapis],[R.lapis,R.lapis,R.lapis],[R.lapis,R.lapis,R.lapis]],F(61),1),pe([F(61)],R.lapis,9),he([[F(52),F(52)],[F(52),F(52)]],F(54),4),he([[F(54),F(54)],[F(54),F(54)]],F(53),4),he([[F(76),F(76)],[F(76),F(76)]],F(77),4),he([[F(78),F(78)],[F(78),F(78)]],F(79),4),he([[F(80),F(80)],[F(80),F(80)]],F(81),4),pe([F(71)],R.dyeBlue,2),pe([R.lapis],R.dyeBlue,2),pe([F(72)],R.dyeBrown,2),pe([R.bone],R.dyeWhite,3),pe([R.dyeBlue,R.dyeYellow],R.dyeGreen,2),pe([R.dyeRed,R.dyeBlue],R.dyePurple,2),pe([R.dyeRed,R.dyeWhite],R.dyePink,2),pe([R.dyeBlue,R.dyeWhite],R.dyeCyan,2),pe([R.dyeRed,R.dyeYellow],R.dyeOrange,2),pe([R.dyeGreen,R.dyeWhite],R.dyeLime,2),pe([F(33),R.dyeBlue],F(35),1),pe([F(33),R.dyeGreen],F(63),1),pe([F(33),R.dyeOrange],F(64),1),pe([F(33),R.dyeCyan],F(65),1),pe([F(33),R.dyePurple],F(66),1),pe([F(33),R.dyePink],F(67),1),pe([F(33),R.dyeLime],F(82),1),pe([F(33),R.dyeBrown],F(83),1),he([[Oe,Oe,Oe],[R.string,R.string,R.string],[Oe,Oe,Oe]],F(70),1),he([[F(22),F(22),F(22)],[F(22),F(22),F(22)],[F(22),F(22),F(22)]],F(69),1),he([[F(42),F(42)],[F(42),F(42)]],F(84),4),pe([F(21),R.dyeRed],F(62),1),he([[F(85),F(85)],[F(85),F(85)]],F(86),4),he([[F(13),F(13)],[F(13),F(13)]],F(89),4),he([[F(33),F(33),F(33)],[Oe,Oe,Oe]],F(91),1)];il.forEach((i,t)=>{let e=_1[t],n=_i(t,0),s=_i(t,1),r=_i(t,2),o=_i(t,3);sl.push(he([[e,e,e],[null,R.stick,null],[null,R.stick,null]],n,1),he([[e,e,null],[e,R.stick,null],[null,R.stick,null]],s,1),he([[e],[R.stick],[R.stick]],r,1),he([[e],[e],[R.stick]],o,1))});function pf(i,t){return t==null?!1:Array.isArray(i)?i.includes(t):i===t}function y1(i,t){let e=3,n=-1,s=3,r=-1;for(let l=0;l<3;l++)for(let c=0;c<3;c++)i[l*3+c]!=null&&(e=Math.min(e,l),n=Math.max(n,l),s=Math.min(s,c),r=Math.max(r,c));if(n<0)return!1;let o=n-e+1,a=r-s+1;if(o!==t.rows.length||a!==t.rows[0].length)return!1;for(let l=0;l<o;l++)for(let c=0;c<a;c++){let h=t.rows[l][c],u=i[(e+l)*3+(s+c)];if(h==null){if(u!=null)return!1}else if(!pf(h,u))return!1}return!0}function v1(i,t){let e=i.filter(s=>s!=null);if(e.length!==t.ids.length)return!1;let n=new Array(e.length).fill(!1);for(let s of t.ids){let r=e.findIndex((o,a)=>!n[a]&&pf(s,o));if(r<0)return!1;n[r]=!0}return!0}function bh(i){let t=i.map(e=>e?e.id:null);for(let e of sl)if(e.type==="shaped"?y1(t,e):v1(t,e))return{recipe:e,out:e.out,count:e.count};return null}function x1(i,t,e){i.lineCap="round",i.strokeStyle="#6d4522",i.lineWidth=5,i.beginPath(),i.moveTo(9,26),i.lineTo(21,12),i.stroke(),i.strokeStyle="#b28148",i.lineWidth=2.5,i.beginPath(),i.moveTo(9,26),i.lineTo(21,12),i.stroke(),i.strokeStyle=e,i.fillStyle=e,i.lineWidth=3,t==="pickaxe"?(i.beginPath(),i.moveTo(13,5),i.quadraticCurveTo(22,6,27,13),i.moveTo(27,5),i.quadraticCurveTo(19,7,13,5),i.stroke(),i.beginPath(),i.moveTo(13,4),i.lineTo(28,4),i.quadraticCurveTo(26,10,22,12),i.lineTo(18,8),i.closePath(),i.fill()):t==="axe"?(i.beginPath(),i.moveTo(17,5),i.lineTo(28,8),i.quadraticCurveTo(28,15,20,16),i.lineTo(17,12),i.closePath(),i.fill(),i.strokeStyle="rgba(255,255,255,0.45)",i.lineWidth=1.4,i.beginPath(),i.moveTo(19,7),i.lineTo(25,9),i.stroke()):t==="shovel"?(i.beginPath(),i.moveTo(18,5),i.lineTo(28,5),i.lineTo(27,13),i.quadraticCurveTo(23,17,19,13),i.closePath(),i.fill(),i.strokeStyle="rgba(255,255,255,0.4)",i.lineWidth=1.3,i.stroke()):(i.save(),i.translate(16,16),i.rotate(Math.PI/4),i.fillRect(-2,-12,4,14),i.fillStyle="#d8b56a",i.fillRect(-5,1,10,2.5),i.fillStyle="#7a4f28",i.fillRect(-1.5,4,3,9),i.restore())}function M1(i,t){if(t===R.stick)i.strokeStyle="#6d4522",i.lineWidth=5,i.lineCap="round",i.beginPath(),i.moveTo(8,25),i.lineTo(24,8),i.stroke(),i.strokeStyle="#b28148",i.lineWidth=2.5,i.beginPath(),i.moveTo(9,24),i.lineTo(23,9),i.stroke();else if(t===R.coal)i.fillStyle="#2c2f33",i.beginPath(),i.ellipse(16,17,9,7,.2,0,Math.PI*2),i.fill(),i.fillStyle="#17191c",i.beginPath(),i.ellipse(12,14,4,3,0,0,Math.PI*2),i.fill(),i.fillStyle="#4a4e54",i.beginPath(),i.ellipse(20,15,3,2,0,0,Math.PI*2),i.fill(),i.fillStyle="#6a7078",i.beginPath(),i.ellipse(18,20,1.6,1.2,0,0,Math.PI*2),i.fill();else if(t===R.ironIngot||t===R.goldIngot){let e=t===R.goldIngot,n=e?"#e6bb4f":"#c8d0d8",s=e?"#ffe9a3":"#eef4f8",r=e?"#b48a2c":"#9aa4ae";i.fillStyle=n,i.beginPath(),i.moveTo(7,21),i.lineTo(11,12),i.lineTo(25,12),i.lineTo(21,21),i.closePath(),i.fill(),i.fillStyle=s,i.beginPath(),i.moveTo(11,12),i.lineTo(25,12),i.lineTo(23,15),i.lineTo(9,15),i.closePath(),i.fill(),i.fillStyle=r,i.fillRect(8,21,13,2)}else if(t===R.apple)i.fillStyle="#c73b3b",i.beginPath(),i.arc(16,19,9,0,Math.PI*2),i.fill(),i.fillStyle="#e5615a",i.beginPath(),i.arc(13,16,5,Math.PI*1.05,Math.PI*1.9),i.fill(),i.strokeStyle="#6d4522",i.lineWidth=2,i.beginPath(),i.moveTo(16,10),i.lineTo(17,4),i.stroke(),i.fillStyle="#5b9b44",i.beginPath(),i.ellipse(21,6,5,2.4,-.5,0,Math.PI*2),i.fill();else if(t===R.brick)i.fillStyle="#a8563f",i.fillRect(5,10,22,6),i.fillStyle="#bf6a50",i.fillRect(8,18,20,6),i.fillStyle="rgba(255,255,255,0.22)",i.fillRect(5,10,22,1.5),i.fillRect(8,18,20,1.5),i.strokeStyle="#7c3b2a",i.lineWidth=1.2,i.strokeRect(5,10,22,6),i.strokeRect(8,18,20,6);else if(t===R.diamond)i.save(),i.translate(16,17),i.rotate(Math.PI/4),i.fillStyle="#59d9d2",i.fillRect(-7,-7,14,14),i.fillStyle="#a8f5ef",i.beginPath(),i.moveTo(-7,-7),i.lineTo(7,-7),i.lineTo(0,0),i.closePath(),i.fill(),i.fillStyle="#2f9d9a",i.beginPath(),i.moveTo(-7,7),i.lineTo(0,0),i.lineTo(7,7),i.closePath(),i.fill(),i.restore(),i.fillStyle="rgba(255,255,255,0.85)",i.fillRect(12,8,2,2);else if(t===R.leather)i.fillStyle="#a8703f",i.beginPath(),i.moveTo(6,9),i.quadraticCurveTo(10,4,16,6),i.quadraticCurveTo(23,4,26,10),i.lineTo(27,22),i.quadraticCurveTo(22,27,16,25),i.quadraticCurveTo(9,27,5,21),i.closePath(),i.fill(),i.strokeStyle="#d7b184",i.lineWidth=1.2,i.setLineDash([2,2]),i.stroke(),i.setLineDash([]),i.fillStyle="rgba(255,255,255,0.16)",i.beginPath(),i.ellipse(13,13,5,3.5,-.5,0,Math.PI*2),i.fill();else if(t===R.porkchop||t===R.cookedPorkchop||t===R.beef||t===R.steak||t===R.chicken||t===R.cookedChicken||t===R.rabbit||t===R.cookedRabbit||t===R.mutton||t===R.cookedMutton){let e=t===R.cookedPorkchop||t===R.steak||t===R.cookedChicken||t===R.cookedRabbit||t===R.cookedMutton,n=t===R.chicken||t===R.cookedChicken||t===R.rabbit||t===R.cookedRabbit||t===R.mutton||t===R.cookedMutton,s=e?n?"#c58a4a":"#9c5a34":n?"#e7b7a8":"#c9605a",r=e?"#7a4426":"#a44740";i.fillStyle=s,i.beginPath(),i.ellipse(17,17,11,8,-.35,0,Math.PI*2),i.fill(),i.fillStyle=r,i.beginPath(),i.ellipse(20,20,6,4,-.35,0,Math.PI*2),i.fill(),i.strokeStyle=e?"#e2c08c":"#f0d9c8",i.lineWidth=2,i.beginPath(),i.moveTo(7,22),i.quadraticCurveTo(14,24,24,12),i.stroke()}else if(t===R.feather)i.save(),i.translate(16,16),i.rotate(-.6),i.fillStyle="#f4f7fa",i.beginPath(),i.ellipse(0,-2,5.5,13,0,0,Math.PI*2),i.fill(),i.fillStyle="#d5dce3",i.beginPath(),i.ellipse(2,0,2.6,10,0,0,Math.PI*2),i.fill(),i.strokeStyle="#9aa4ae",i.lineWidth=1.4,i.beginPath(),i.moveTo(0,-13),i.lineTo(0,15),i.stroke(),i.restore();else if(t===R.emerald)i.save(),i.translate(16,17),i.rotate(Math.PI/4),i.fillStyle="#3cbe78",i.fillRect(-6.5,-6.5,13,13),i.fillStyle="#9df0c4",i.beginPath(),i.moveTo(-6.5,-6.5),i.lineTo(6.5,-6.5),i.lineTo(0,0),i.closePath(),i.fill(),i.fillStyle="#1d8a52",i.beginPath(),i.moveTo(-6.5,6.5),i.lineTo(0,0),i.lineTo(6.5,6.5),i.closePath(),i.fill(),i.restore(),i.fillStyle="rgba(255,255,255,0.85)",i.fillRect(19,9,2,2);else if(t===R.lapis){i.fillStyle="#3454a6";for(let[e,n,s]of[[11,12,5],[20,10,4],[16,20,6],[24,19,3.5],[8,21,3]])i.beginPath(),i.moveTo(e,n-s),i.lineTo(e+s*.9,n-s*.2),i.lineTo(e+s*.5,n+s),i.lineTo(e-s*.8,n+s*.4),i.closePath(),i.fill();i.fillStyle="#7a9ae0",i.fillRect(15,17,2,2),i.fillRect(20,8,2,2)}else if(t===R.bone){i.save(),i.translate(16,16),i.rotate(-.7),i.fillStyle="#eef0e4",i.fillRect(-3,-10,6,20);for(let[e,n]of[[-3,-10],[3,-10],[-3,10],[3,10]])i.beginPath(),i.arc(e,n,4,0,Math.PI*2),i.fill();i.fillStyle="#c9cdbd",i.fillRect(-1.5,-8,2,16),i.restore()}else if(t===R.string)i.strokeStyle="#eef1f4",i.lineWidth=2.4,i.lineCap="round",i.beginPath(),i.moveTo(7,24),i.bezierCurveTo(22,22,6,16,18,13),i.bezierCurveTo(28,10,14,6,22,5),i.stroke(),i.strokeStyle="#b9c0c8",i.lineWidth=1,i.stroke();else if(t>=R.dyeRed&&t<=R.dyeBrown){let n={[R.dyeRed]:"#c8433f",[R.dyeYellow]:"#e6c341",[R.dyeBlack]:"#35383d",[R.dyeBlue]:"#3b63b8",[R.dyeGreen]:"#4f9a44",[R.dyeCyan]:"#3fa0a8",[R.dyeOrange]:"#dd7a2c",[R.dyePurple]:"#7f4aa8",[R.dyePink]:"#e287a8",[R.dyeWhite]:"#f2f4f6",[R.dyeLime]:"#8cbb3e",[R.dyeBrown]:"#7c5a3a"}[t]||"#c8433f";i.fillStyle=n,i.beginPath(),i.moveTo(7,25),i.quadraticCurveTo(9,13,16,11),i.quadraticCurveTo(23,13,25,25),i.closePath(),i.fill(),i.fillStyle="rgba(255,255,255,0.34)",i.beginPath(),i.ellipse(13,17,3.4,2,-.5,0,Math.PI*2),i.fill()}}function mf(i){let t=new Map;for(let n=0;n<Ee.length;n++){if(n===0)continue;let s=Ee[n];if(s.water)continue;let r=i.tileDataUrl(s.side);t.set(_o+n,{url:r,canvas:null})}let e=(n,s)=>{let r=document.createElement("canvas");r.width=32,r.height=32;let o=r.getContext("2d");o.imageSmoothingEnabled=!1,s(o),t.set(n,{url:r.toDataURL(),canvas:r})};for(let n of Object.keys(el).map(Number))e(n,s=>M1(s,n));return il.forEach((n,s)=>{Mh.forEach((r,o)=>{let a=_i(s,o);e(a,l=>x1(l,r.key,n.color))})}),t}function gf(){let i=[];for(let t=1;t<Ee.length;t++)Ee[t].water||i.push(_o+t);for(let t of Object.keys(el).map(Number))i.push(t);return il.forEach((t,e)=>{Mh.forEach((n,s)=>i.push(_i(e,s)))}),i}var _f=[ae(_i(0,0)),ae(_i(0,1)),ae(_i(0,2)),ae(_i(0,3)),ae(F(9),16),ae(F(36),8),ae(F(37),1),ae(R.apple,3),ae(F(43),6),ae(R.diamond,8),ae(F(41),10),ae(F(47),8),ae(F(49),4),ae(F(50),4),ae(R.steak,2),ae(F(53),10),ae(F(55),2),ae(F(59),2),ae(F(62),8),ae(F(63),4),ae(F(67),4),ae(F(69),4),ae(F(70),2),ae(F(74),2),ae(F(77),6),ae(R.emerald,4),ae(R.dyeBlue,4),ae(R.dyeOrange,4)];var si=[{key:"low",name:"\u6D41\u7545",maxPixelRatio:.8,shadowMap:1024,bloomStrength:.16,bloomRadius:.55,exposure:.82,vignette:.46,grain:.02,envRefresh:!1,reflections:!1,shafts:0},{key:"mid",name:"\u5747\u8861",maxPixelRatio:1,shadowMap:2048,bloomStrength:.2,bloomRadius:.6,exposure:.86,vignette:.52,grain:.024,envRefresh:!0,reflections:!1,shafts:.45},{key:"high",name:"\u9AD8",maxPixelRatio:1.25,shadowMap:2048,bloomStrength:.24,bloomRadius:.66,exposure:.9,vignette:.56,grain:.028,envRefresh:!0,reflections:!0,shafts:.85},{key:"ultra",name:"\u6781\u81F4",maxPixelRatio:1.5,shadowMap:4096,bloomStrength:.28,bloomRadius:.72,exposure:.94,vignette:.6,grain:.03,envRefresh:!0,reflections:!0,shafts:1}],b1={mode:"survival",distance:5,quality:3,time:.62,fov:75,sensitivity:1,cycle:!0,clouds:!0,weather:!0,water:!0,hand:!0,audio:!0,save:!0},rl=class{constructor(t,e){this.atlas=t,this.cb=e,this.settings=this.loadSettings(),this.selected=0,this.toastTimer=0,this.blockNameTimer=0,this.icons=new Map,this.inventory=null,this.health=20,this.maxHealth=20,this.lastHealth=-1,this.el={loading:document.getElementById("loading"),loadingFill:document.getElementById("loading-fill"),loadingText:document.getElementById("loading-text"),loadingPct:document.getElementById("loading-pct"),loadingTip:document.getElementById("loading-tip"),start:document.getElementById("start-screen"),pause:document.getElementById("pause-screen"),hud:document.getElementById("hud"),fade:document.getElementById("fade"),play:document.getElementById("btn-play"),resume:document.getElementById("btn-resume"),respawn:document.getElementById("btn-respawn"),title:document.getElementById("btn-title"),statsFps:document.getElementById("stat-fps"),statsPos:document.getElementById("stat-pos"),statsBiome:document.getElementById("stat-biome"),statsWeather:document.getElementById("stat-weather"),statsClock:document.getElementById("stat-clock"),statsChunks:document.getElementById("stat-chunks"),statsQuality:document.getElementById("stat-quality"),pauseClock:document.getElementById("pause-clock"),hotbar:document.getElementById("hotbar"),blockName:document.getElementById("block-name"),handMode:document.getElementById("hand-mode"),crosshair:document.getElementById("crosshair"),breakRing:document.getElementById("break-ring"),selectionLabel:document.getElementById("selection-label"),toast:document.getElementById("toast"),tip:document.getElementById("controls-tip"),segQuality:document.getElementById("seg-quality"),segQuality2:document.getElementById("seg-quality2"),segMode:document.getElementById("seg-mode"),segMode2:document.getElementById("seg-mode2"),valMode:document.getElementById("val-mode"),valMode2:document.getElementById("pval-mode"),hunger:document.getElementById("hunger"),hungerText:document.getElementById("hunger-text"),airWrap:document.getElementById("air-wrap"),air:document.getElementById("air"),airText:document.getElementById("air-text"),distance:document.getElementById("set-distance"),distance2:document.getElementById("p-distance"),time:document.getElementById("set-time"),time2:document.getElementById("p-time"),fov:document.getElementById("p-fov"),sens:document.getElementById("p-sens"),valDistance:document.getElementById("val-distance"),valDistance2:document.getElementById("pval-distance"),valQuality:document.getElementById("val-quality"),valQuality2:document.getElementById("pval-quality"),valTime:document.getElementById("val-time"),valTime2:document.getElementById("pval-time"),valFov:document.getElementById("pval-fov"),valSens:document.getElementById("pval-sens"),cycle:document.getElementById("p-cycle"),cloud:document.getElementById("p-cloud"),weatherSwitch:document.getElementById("p-weather"),water:document.getElementById("p-water"),hand:document.getElementById("p-hand"),audio:document.getElementById("p-audio"),save:document.getElementById("p-save"),renew:document.getElementById("btn-renew"),hearts:document.getElementById("hearts"),hpText:document.getElementById("hp-text"),inventory:document.getElementById("inventory-screen"),death:document.getElementById("death-screen"),revive:document.getElementById("btn-revive"),hurt:document.getElementById("hurt-flash")},this.el.selectionLabel.style.left="50%",this.el.selectionLabel.style.top="calc(50% + 34px)",this.initHotbar(),this.bind(),this.syncAll(),this.setTimeLabel(this.settings.time),this.buildHearts(),this.buildHunger(),this.buildAir(),this.setHunger(20,20),this.setAir(300,300),this.setMode(this.settings.mode)}loadSettings(){let t={...b1},e=null;try{e=JSON.parse(localStorage.getItem("voxel-aurora-settings")||"null")}catch{}if(!e||typeof e!="object")return t;let n=(c,h,u)=>Number.isFinite(c)?Math.min(u,Math.max(h,c)):null,s=n(e.distance,3,8);s!=null&&(t.distance=Math.round(s));let r=Number(e.quality);Number.isInteger(r)&&si[r]&&(t.quality=r),(e.mode==="creative"||e.mode==="survival")&&(t.mode=e.mode);let o=n(e.time,0,1);o!=null&&(t.time=o);let a=n(e.fov,60,105);a!=null&&(t.fov=Math.round(a));let l=n(e.sensitivity,.3,2.2);l!=null&&(t.sensitivity=l);for(let c of["cycle","clouds","weather","water","hand","audio","save"])typeof e[c]=="boolean"&&(t[c]=e[c]);return t}saveSettings(){try{localStorage.setItem("voxel-aurora-settings",JSON.stringify(this.settings))}catch{}}setRangeFill(t){let e=parseFloat(t.min),n=parseFloat(t.max),s=(parseFloat(t.value)-e)/(n-e)*100;t.style.setProperty("--fill",`${s}%`)}syncRange(t,e,n,s){t.value=String(e),this.setRangeFill(t),n&&(n.textContent=s(e))}syncAll(){let t=this.settings;this.syncRange(this.el.distance,t.distance,this.el.valDistance,e=>`${e} \u533A\u5757`),this.syncRange(this.el.distance2,t.distance,this.el.valDistance2,e=>`${e} \u533A\u5757`),this.syncRange(this.el.time,t.time,this.el.valTime,e=>this.timeText(e)),this.syncRange(this.el.time2,t.time,this.el.valTime2,e=>this.timeText(e)),this.syncRange(this.el.fov,t.fov,this.el.valFov,e=>`${e}\xB0`),this.syncRange(this.el.sens,t.sensitivity,this.el.valSens,e=>Number(e).toFixed(2)),this.el.cycle.checked=t.cycle,this.el.cloud.checked=t.clouds,this.el.weatherSwitch&&(this.el.weatherSwitch.checked=t.weather!==!1),this.el.water.checked=t.water,this.el.hand.checked=t.hand,this.el.audio&&(this.el.audio.checked=t.audio),this.el.save&&(this.el.save.checked=t.save),this.applyQualityButtons(t.quality),this.applyModeButtons(t.mode),this.el.statsQuality.textContent=si[t.quality].name}applyModeButtons(t){for(let n of[this.el.segMode,this.el.segMode2])n&&[...n.querySelectorAll("button")].forEach(s=>{s.classList.toggle("on",s.dataset.mode===t)});let e=t==="creative"?"\u521B\u9020":"\u751F\u5B58";this.el.valMode&&(this.el.valMode.textContent=e),this.el.valMode2&&(this.el.valMode2.textContent=e)}setMode(t){let e=t==="creative"?"creative":"survival";this.settings.mode=e,this.applyModeButtons(e),document.body.classList.toggle("creative-mode",e==="creative"),this.saveSettings()}applyQualityButtons(t){for(let e of[this.el.segQuality,this.el.segQuality2])e&&[...e.querySelectorAll("button")].forEach(n=>n.classList.toggle("on",Number(n.dataset.q)===t));this.el.valQuality.textContent=si[t].name,this.el.valQuality2&&(this.el.valQuality2.textContent=si[t].name)}initHotbar(){this.el.hotbar.innerHTML="";for(let t=0;t<9;t++){let e=document.createElement("div");e.className="slot empty",e.innerHTML=`<span class="key">${t+1}</span>`,e.addEventListener("click",()=>this.cb.onSelectBlock?.(t)),this.el.hotbar.appendChild(e)}}setIcons(t){this.icons=t}bindInventory(t){this.inventory=t,this.renderHotbar(this.selected)}renderHotbar(t=this.selected){let e=this.inventory;if(!e)return;this.selected=t;for(let s=0;s<9;s++){let r=this.el.hotbar.children[s];if(!r)continue;let o=e.get(s);if(!o){r.className="slot empty"+(s===t?" on":""),r.innerHTML=`<span class="key">${s+1}</span>`;continue}let a=ve(o.id),l=this.icons.get(o.id),c=a?.maxDur||0,h=o.dur,u=c&&h!=null?Math.max(0,h/c):1,d=u<.2?"crit":u<.5?"low":"";r.className="slot"+(s===t?" on":""),r.innerHTML=`<span class="key">${s+1}</span><div class="ico" style="background-image:url(${l?.url||""})"></div>`+(o.count>1?`<span class="count">${o.count}</span>`:"")+(c&&h!=null&&h<c?`<span class="dur ${d}"><i style="width:${Math.round(u*100)}%"></i></span>`:"")}let n=e.get(t);this.el.handMode.textContent=n?ve(n.id)?.name||"":"\u7A7A\u624B"}buildHearts(){this.el.hearts.innerHTML="";for(let t=0;t<10;t++){let e=document.createElement("span");e.className="heart",this.el.hearts.appendChild(e)}this.setHealth(this.health,this.maxHealth)}buildHunger(){if(this.el.hunger){this.el.hunger.innerHTML="";for(let t=0;t<10;t++){let e=document.createElement("span");e.className="hunger-seg",this.el.hunger.appendChild(e)}}}setHunger(t,e=20){if(!this.el.hunger)return;let n=[...this.el.hunger.children];for(let s=0;s<n.length;s++){let r=t-s*2;n[s].className="hunger-seg"+(r>=2?" full":r>=1?" half":"")}this.el.hungerText&&(this.el.hungerText.textContent=`${Math.max(0,Math.ceil(t))} / ${e}`)}buildAir(){if(this.el.air){this.el.air.innerHTML="";for(let t=0;t<10;t++){let e=document.createElement("span");e.className="air-seg",this.el.air.appendChild(e)}}}setAir(t,e=300){if(!this.el.airWrap||!this.el.air)return;let n=t<e-.5;if(this._airShow!==n&&(this._airShow=n,this.el.airWrap.classList.toggle("show",n)),!n)return;let s=Math.max(0,t),r=[...this.el.air.children],o=t/(e/r.length);for(let a=0;a<r.length;a++)r[a].className="air-seg"+(o>=a+1?" full":"");this.el.airText&&(this.el.airText.textContent=`${Math.ceil(s/20)}s`)}setHealth(t,e=this.maxHealth){this.health=t,this.maxHealth=e;let n=[...this.el.hearts.children];for(let s=0;s<n.length;s++){let r=t-s*2;n[s].className="heart"+(r>=2?" full":r>=1?" half":"")}this.el.hpText&&(this.el.hpText.textContent=`${Math.max(0,Math.ceil(t))} / ${e}`),document.body.classList.toggle("low-health",t>0&&t<=6)}hitMark(){let t=this.el.crosshair;t&&(t.classList.remove("hit"),t.offsetWidth,t.classList.add("hit"),clearTimeout(this._hitTimer),this._hitTimer=setTimeout(()=>t.classList.remove("hit"),150))}showInventory(){this.el.inventory.classList.remove("hidden")}hideInventory(){this.el.inventory.classList.add("hidden")}showDeath(){this.el.death.classList.remove("hidden")}hideDeath(){this.el.death.classList.add("hidden")}flashHurt(){this.el.hurt.classList.add("on"),clearTimeout(this._hurtTimer),this._hurtTimer=setTimeout(()=>this.el.hurt.classList.remove("on"),170)}bind(){let t=this.settings;this.el.play.addEventListener("click",()=>this.cb.onPlay?.()),this.el.resume.addEventListener("click",()=>this.cb.onResume?.()),this.el.respawn.addEventListener("click",()=>this.cb.onRespawn?.()),this.el.title.addEventListener("click",()=>this.cb.onTitle?.()),this.el.renew?.addEventListener("click",()=>this.cb.onRenew?.()),this.el.revive?.addEventListener("click",()=>this.cb.onRespawn?.());for(let s of[this.el.segMode,this.el.segMode2])s&&[...s.querySelectorAll("button")].forEach(r=>{r.addEventListener("click",()=>{let o=r.dataset.mode==="creative"?"creative":"survival";this.setMode(o),this.cb.onMode?.(o)})});let e=s=>{t.distance=s,this.syncRange(this.el.distance,s,this.el.valDistance,r=>`${r} \u533A\u5757`),this.syncRange(this.el.distance2,s,this.el.valDistance2,r=>`${r} \u533A\u5757`),this.cb.onDistance?.(s),this.saveSettings()};this.el.distance.addEventListener("input",s=>e(Number(s.target.value))),this.el.distance2.addEventListener("input",s=>e(Number(s.target.value)));let n=s=>{t.time=s,this.syncRange(this.el.time,s,this.el.valTime,r=>this.timeText(r)),this.syncRange(this.el.time2,s,this.el.valTime2,r=>this.timeText(r)),this.setTimeLabel(s),this.cb.onTime?.(s),this.saveSettings()};this.el.time.addEventListener("input",s=>n(Number(s.target.value))),this.el.time2.addEventListener("input",s=>n(Number(s.target.value))),this.el.fov.addEventListener("input",s=>{t.fov=Number(s.target.value),this.syncRange(this.el.fov,t.fov,this.el.valFov,r=>`${r}\xB0`),this.cb.onFov?.(t.fov),this.saveSettings()}),this.el.sens.addEventListener("input",s=>{t.sensitivity=Number(s.target.value),this.syncRange(this.el.sens,t.sensitivity,this.el.valSens,r=>Number(r).toFixed(2)),this.cb.onSensitivity?.(t.sensitivity),this.saveSettings()}),this.el.cycle.addEventListener("change",s=>{t.cycle=s.target.checked,this.saveSettings(),this.cb.onToggle?.("cycle",t.cycle)}),this.el.cloud.addEventListener("change",s=>{t.clouds=s.target.checked,this.saveSettings(),this.cb.onToggle?.("clouds",t.clouds)}),this.el.weatherSwitch?.addEventListener("change",s=>{t.weather=s.target.checked,this.saveSettings(),this.cb.onToggle?.("weather",t.weather)}),this.el.water.addEventListener("change",s=>{t.water=s.target.checked,this.saveSettings(),this.cb.onToggle?.("water",t.water)}),this.el.hand.addEventListener("change",s=>{t.hand=s.target.checked,this.saveSettings(),this.cb.onToggle?.("hand",t.hand)}),this.el.audio?.addEventListener("change",s=>{t.audio=s.target.checked,this.saveSettings(),this.cb.onToggle?.("audio",t.audio)}),this.el.save?.addEventListener("change",s=>{t.save=s.target.checked,this.saveSettings(),this.cb.onToggle?.("save",t.save)});for(let s of[this.el.segQuality,this.el.segQuality2])s&&[...s.querySelectorAll("button")].forEach(r=>{r.addEventListener("click",()=>{t.quality=Number(r.dataset.q),this.applyQualityButtons(t.quality),this.el.statsQuality.textContent=si[t.quality].name,this.cb.onQuality?.(t.quality),this.saveSettings()})})}timeText(t){let e=t*24*60,n=Math.floor(e/60)%24,s=Math.floor(e%60),r=String(n).padStart(2,"0"),o=String(s).padStart(2,"0"),a="\u591C\u665A";return t>.22&&t<.31?a="\u6E05\u6668":t>=.31&&t<.68?a="\u767D\u663C":t>=.68&&t<.79&&(a="\u9EC4\u660F"),`${a} ${r}:${o}`}clockText(t){let e=t*24*60,n=Math.floor(e/60)%24,s=Math.floor(e%60);return`${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}`}setTimeLabel(t){let e=this.timeText(t);this.el.valTime&&(this.el.valTime.textContent=e),this.el.valTime2&&(this.el.valTime2.textContent=this.clockText(t)),this.el.statsClock.textContent=this.timeText(t).split(" ")[0]+" "+this.clockText(t),this.el.pauseClock.textContent=this.clockText(t)}setLoading(t,e){let n=Math.round(Math.max(0,Math.min(1,t))*100);this.el.loadingFill.style.width=`${n}%`,this.el.loadingPct.textContent=`${n}%`,e&&(this.el.loadingText.textContent=e)}finishLoading(){this.el.loading.classList.add("fade-out"),setTimeout(()=>this.el.loading.classList.add("hidden"),950)}showStart(){this.el.start.classList.remove("hidden")}hideStart(){this.el.start.classList.add("hidden")}showPause(){this.el.pause.classList.remove("hidden")}hidePause(){this.el.pause.classList.add("hidden")}showHUD(t){this.el.hud.classList.toggle("hidden",!t)}updateStats({fps:t,x:e,y:n,z:s,biome:r,weather:o,chunks:a}){this.el.statsFps.textContent=`${t} FPS`,this.el.statsPos.textContent=`${e} / ${n} / ${s}`,r!==void 0&&(this.el.statsBiome.textContent=r),o!==void 0&&this.el.statsWeather&&(this.el.statsWeather.textContent=o),this.el.statsChunks.textContent=`${a}`,this.el.statsQuality.textContent=si[this.settings.quality].name}setSelected(t){this.renderHotbar(t);let e=this.inventory?.get(t),n=e?ve(e.id)?.name||"":"\u7A7A\u624B";this.showBlockName(n,!0)}showBlockName(t,e=!0){this.el.blockName.textContent=t,this.el.blockName.classList.add("show"),this.blockNameTimer=e?2.2:0}setBreak(t,e){this.el.breakRing.classList.toggle("active",e),this.el.breakRing.style.setProperty("--p",String(t))}setTargetLabel(t){if(!t){this.el.selectionLabel.style.opacity="0";return}this.el.selectionLabel.textContent=t,this.el.selectionLabel.style.opacity="1"}toast(t,e=2200){this.el.toast.textContent=t,this.el.toast.classList.add("show"),this.toastTimer=e/1e3}toggleTip(){this.el.tip.classList.toggle("hide")}update(t){this.toastTimer>0&&(this.toastTimer-=t,this.toastTimer<=0&&this.el.toast.classList.remove("show")),this.blockNameTimer>0&&(this.blockNameTimer-=t,this.blockNameTimer<=0&&this.el.blockName.classList.remove("show"))}fadeOut(t){this.el.fade.classList.add("on"),setTimeout(t,550)}fadeIn(){this.el.fade.classList.remove("on")}};var ol=1.8,Tn=.3,al=1.64,ll=class{constructor(){this.keys=new Set,this.locked=!1,this.mouseLeft=!1,this.mouseRight=!1,this.sensitivity=1,this.onKeyDown=null,this.onWheel=null,this.onLockChange=null,this.onMouseMove=null,this.bind()}bind(){document.addEventListener("keydown",t=>{t.repeat||(this.keys.add(t.code),this.onKeyDown&&this.onKeyDown(t.code,t))}),document.addEventListener("keyup",t=>this.keys.delete(t.code)),document.addEventListener("mousemove",t=>{this.locked&&this.onMouseMove&&this.onMouseMove(t.movementX||0,t.movementY||0)}),document.addEventListener("mousedown",t=>{this.locked&&(t.button===0&&(this.mouseLeft=!0),t.button===2&&(this.mouseRight=!0))}),document.addEventListener("mouseup",t=>{t.button===0&&(this.mouseLeft=!1),t.button===2&&(this.mouseRight=!1)}),document.addEventListener("contextmenu",t=>t.preventDefault()),document.addEventListener("wheel",t=>{this.locked&&this.onWheel&&this.onWheel(Math.sign(t.deltaY))},{passive:!0}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement!==null,this.locked||(this.mouseLeft=!1,this.mouseRight=!1),this.onLockChange&&this.onLockChange(this.locked)}),window.addEventListener("blur",()=>{this.keys.clear(),this.mouseLeft=!1,this.mouseRight=!1})}down(t){return this.keys.has(t)}},cl=class{constructor(t){this.world=t,this.position=new L(0,60,0),this.velocity=new L,this.yaw=0,this.pitch=-.05,this.flying=!1,this.onGround=!1,this.inWater=!1,this.walkDistance=0,this.bob=0,this.fallStart=null,this.pendingFallDamage=0,this.stepDistance=0}setPosition(t,e,n){this.position.set(t,e,n),this.velocity.set(0,0,0)}eyePosition(t=new L){return t.set(this.position.x,this.position.y+al+this.bob*.06,this.position.z)}forwardVector(t=new L){let e=Math.cos(this.pitch);return t.set(-Math.sin(this.yaw)*e,Math.sin(this.pitch),-Math.cos(this.yaw)*e),t}update(t,e,n={}){let s=this.world,r=s.getBlock(Math.floor(this.position.x),Math.floor(this.position.y+.25),Math.floor(this.position.z))===En,o=s.getBlock(Math.floor(this.position.x),Math.floor(this.position.y+al),Math.floor(this.position.z))===En;this.inWater=r||o;let a=(e.down("KeyW")?1:0)-(e.down("KeyS")?1:0),l=(e.down("KeyD")?1:0)-(e.down("KeyA")?1:0),c=Math.sin(this.yaw),h=Math.cos(this.yaw),u=-c*a+h*l,d=-h*a-c*l,f=Math.hypot(u,d);f>0&&(u/=f,d/=f);let p=(e.down("ShiftLeft")||e.down("ShiftRight"))&&n.canSprint!==!1,y=e.down("Space"),g=e.down("ControlLeft")||e.down("ControlRight");if(this.flying){let _=p?18:11;this.velocity.x=u*_,this.velocity.z=d*_;let x=0;y&&(x+=_*.8),g&&(x-=_*.8),this.velocity.y=x}else{let _=p?6.6:4.5;g&&(_*=.55),this.velocity.x=u*_,this.velocity.z=d*_,this.inWater?(this.velocity.y-=8*t,y&&(this.velocity.y=Math.max(this.velocity.y,4.2)),this.velocity.y=Math.max(this.velocity.y,-4),g&&(this.velocity.y=Math.min(this.velocity.y,-2.5))):(this.velocity.y-=30*t,y&&this.onGround&&(this.velocity.y=8.6,this.onGround=!1))}let m=this.onGround;this.onGround=!1,this.moveAxis(1,this.velocity.y*t,s),this.moveAxis(0,this.velocity.x*t,s),this.moveAxis(2,this.velocity.z*t,s);let v=Math.hypot(this.velocity.x,this.velocity.z);if(this.onGround&&!this.flying&&(this.walkDistance+=v*t),(this.flying||this.inWater)&&(this.walkDistance=0),m&&!this.onGround&&this.velocity.y<-8?this.landImpact=Math.min(1,-this.velocity.y/18):this.landImpact=(this.landImpact||0)*.8,this.flying||this.inWater)this.fallStart=null;else if(this.onGround){if(this.fallStart!=null){let _=this.fallStart-this.position.y;_>3.2&&(this.pendingFallDamage=Math.max(this.pendingFallDamage,(_-3.2)*1.5))}this.fallStart=this.position.y}else this.fallStart==null&&(this.fallStart=this.position.y);this.position.y<-20&&(this.position.y=80,this.velocity.set(0,0,0),this.fallStart=null,this.pendingFallDamage=0)}moveAxis(t,e,n){if(Math.abs(e)<1e-8)return;this.position.setComponent(t,this.position.getComponent(t)+e);let s=this.position.x-Tn,r=this.position.x+Tn,o=this.position.y,a=this.position.y+ol,l=this.position.z-Tn,c=this.position.z+Tn,h=Math.floor(s+1e-5),u=Math.floor(r-1e-5),d=Math.floor(o+1e-5),f=Math.floor(a-1e-5),p=Math.floor(l+1e-5),y=Math.floor(c-1e-5),g=null;for(let m=d;m<=f;m++)if(!(m<0||m>=re))for(let v=p;v<=y;v++)for(let _=h;_<=u;_++){let x=n.getBlock(_,m,v);x===0||x===En||Ee[x]?.solid&&(t===0?e>0?g=g===null?_-Tn-1e-4:Math.min(g,_-Tn-1e-4):g=g===null?_+1+Tn+1e-4:Math.max(g,_+1+Tn+1e-4):t===1?e>0?g=g===null?m-ol-1e-4:Math.min(g,m-ol-1e-4):g=g===null?m+1+1e-4:Math.max(g,m+1+1e-4):e>0?g=g===null?v-Tn-1e-4:Math.min(g,v-Tn-1e-4):g=g===null?v+1+Tn+1e-4:Math.max(g,v+1+Tn+1e-4))}g!==null&&(this.position.setComponent(t,g),t===1?(e<0&&(this.onGround=!0),this.velocity.y=0):this.velocity.setComponent(t,0))}intersectsBlock(t,e,n){let s=this.position.x-Tn,r=this.position.x+Tn,o=this.position.y,a=this.position.y+ol,l=this.position.z-Tn,c=this.position.z+Tn;return t+1>s&&t<r&&e+1>o&&e<a&&n+1>l&&n<c}};function yf(i,t,e,n=7){let s=Math.floor(t.x),r=Math.floor(t.y),o=Math.floor(t.z),a=e.x>0?1:-1,l=e.y>0?1:-1,c=e.z>0?1:-1,h=Math.abs(1/(e.x||1e-9)),u=Math.abs(1/(e.y||1e-9)),d=Math.abs(1/(e.z||1e-9)),f=(a>0?s+1-t.x:t.x-s)*h,p=(l>0?r+1-t.y:t.y-r)*u,y=(c>0?o+1-t.z:t.z-o)*d,g=[0,0,0],m=0;for(let v=0;v<512&&!(m>n);v++){let _=i.getBlock(s,r,o);if(_!==0&&_!==En)return{x:s,y:r,z:o,id:_,normal:g.slice(),distance:m};f<p&&f<y?(s+=a,m=f,f+=h,g=[-a,0,0]):p<y?(r+=l,m=p,p+=u,g=[0,-l,0]):(o+=c,m=y,y+=d,g=[0,0,-c])}return null}var hl=class{constructor(t,e=180){let n=new jn(1,1,1),s=new $e({color:16777215,roughness:.92,metalness:0});this.mesh=new Ta(n,s,e),this.mesh.frustumCulled=!1,this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.mesh.instanceMatrix.setUsage(Ar),this.mesh.count=e,this.max=e,this.items=[];let r=new ce().makeScale(0,0,0),o=new pt(1,1,1);for(let a=0;a<e;a++)this.mesh.setMatrixAt(a,r),this.mesh.setColorAt(a,o);this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),t.add(this.mesh),this._m=new ce,this._q=new Ei,this._e=new yr,this._v=new L,this._s=new L}spawn(t,e,n,s,r=18){let o=new pt(s);for(let a=0;a<r;a++)this.items.length>=this.max&&this.items.shift(),this.items.push({pos:new L(t+.15+Math.random()*.7,e+.15+Math.random()*.7,n+.15+Math.random()*.7),vel:new L((Math.random()-.5)*4.2,1.6+Math.random()*3.2,(Math.random()-.5)*4.2),rot:new L(Math.random()*6,Math.random()*6,Math.random()*6),spin:new L((Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8),life:.7+Math.random()*.6,maxLife:1.3,size:.07+Math.random()*.08,color:o.clone().multiplyScalar(.8+Math.random()*.5)})}update(t){let e=this.items;for(let a=e.length-1;a>=0;a--){let l=e[a];if(l.life-=t,l.life<=0){e.splice(a,1);continue}l.vel.y-=15*t,l.pos.addScaledVector(l.vel,t),l.rot.addScaledVector(l.spin,t)}let n=this._m,s=this._q,r=this._e,o=this._s;for(let a=0;a<this.max;a++){let l=e[a];if(!l)n.makeScale(0,0,0);else{let c=Math.min(1,l.life*3),h=l.size*c;r.set(l.rot.x,l.rot.y,l.rot.z),s.setFromEuler(r),o.set(h,h,h),n.compose(l.pos,s,o),this.mesh.instanceColor&&this.mesh.setColorAt(a,l.color)}this.mesh.setMatrixAt(a,n)}this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}},S1=`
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
`,w1=`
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
`,ul=class{constructor(t,e,n=200,s=42){let r=new Float32Array(n*3),o=new Float32Array(n),a=new Float32Array(n),l=new Float32Array(n);for(let h=0;h<n;h++){let u=Math.random()<.45?1:0;r[h*3]=(Math.random()-.5)*s*2,r[h*3+1]=1+Math.random()*(u>.5?7:22),r[h*3+2]=(Math.random()-.5)*s*2,o[h]=Math.random(),a[h]=u>.5?1.4+Math.random()*2.4:.6+Math.random()*1.1,l[h]=u}let c=new we;c.setAttribute("position",new Ge(r,3)),c.setAttribute("aPhase",new Ge(o,1)),c.setAttribute("aSize",new Ge(a,1)),c.setAttribute("aKind",new Ge(l,1)),this.material=new Ne({vertexShader:S1,fragmentShader:w1,uniforms:{uTime:{value:0},uPixelRatio:{value:1},uNight:{value:0},uOpacity:{value:.42},uDayColor:{value:new pt(1,.92,.75)},uNightColor:{value:new pt(.68,1,.42)}},transparent:!0,depthWrite:!1,blending:kn}),this.points=new wr(c,this.material),this.points.position.set(e.x,e.y,e.z),this.points.frustumCulled=!1,t.add(this.points)}update(t,e,n){this.material.uniforms.uTime.value=t,this.material.uniforms.uNight.value=e,this.material.uniforms.uPixelRatio.value=n}};function E1(){let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,31);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(220,240,255,0.55)"),e.addColorStop(1,"rgba(200,230,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64);let n=new qn(i);return n.colorSpace=Se,n}var T1=`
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
`,A1=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,vf=new $e({color:5012284,roughness:.94,flatShading:!0}),xf=new $e({color:4155956,roughness:.95,flatShading:!0}),R1=new $e({color:6966323,roughness:1,flatShading:!0}),Mf=new $e({color:5857383,roughness:.95,flatShading:!0}),bf=new $e({color:4475473,roughness:1,flatShading:!0}),C1=new $e({color:4288570,roughness:1}),P1=new $e({color:5980202,roughness:.95}),L1=new $e({color:10482943,emissive:5495039,emissiveIntensity:1.6,roughness:.25,metalness:.1,transparent:!0,opacity:.92});function I1(i,{radius:t,depth:e,trees:n=0,crystals:s=0,waterfalls:r=0,beacon:o=!1,waterfallAngle:a=null,mists:l}){let c=new Sn,h=new Xt(new fi(t,t*.9,1.5,11),vf);h.position.y=0;let u=new Xt(new fi(t*1.01,t*.96,.55,11),xf);u.position.y=.55;let d=new Xt(new fi(t*.9,t*.7,2.2,11),R1);d.position.y=-1.85;let f=new Xt(new ao(t*.76,e,9),i.chance(.5)?Mf:bf);f.rotation.x=Math.PI,f.position.y=-2.9-e/2,c.add(h,u,d,f);for(let _=0;_<Math.max(3,Math.round(t*.45));_++){let x=i.range(0,Math.PI*2),b=t*i.range(.55,.86),S=i.range(1.6,5.5),A=new Xt(new fi(.055,.03,S,4),C1);A.position.set(Math.cos(x)*b,-2.8-S/2,Math.sin(x)*b),c.add(A)}for(let _=0;_<n;_++){let x=i.range(0,Math.PI*2),b=t*i.range(.1,.55),S=new Sn,A=i.range(2.4,4.2),U=new Xt(new fi(.1,.17,A,5),P1);U.position.y=A/2,S.add(U);for(let M=0;M<2;M++){let E=new Xt(new ao(1.15-M*.28,1.9,7),M===0?xf:vf);E.position.y=A+M*1.05,S.add(E)}S.position.set(Math.cos(x)*b,.75,Math.sin(x)*b),c.add(S)}let p=[],y=[];for(let _=0;_<s;_++){let x=i.range(0,Math.PI*2),b=t*i.range(.25,.7),S=i.range(1.4,3.4),A=new Xt(new Pa(S*.32,0),L1);A.position.set(Math.cos(x)*b,1.4+S*.5,Math.sin(x)*b),A.scale.y=1.9,A.rotation.y=i.range(0,Math.PI),c.add(A),p.push(A);let U=new Cs(new cs({map:l,color:9431807,transparent:!0,opacity:.34,depthWrite:!1,blending:kn}));U.scale.set(5.5,5.5,1),U.position.copy(A.position),c.add(U),y.push(U)}let g=[];for(let _=0;_<r;_++){let x=_===0&&a!=null?a:i.range(0,Math.PI*2),b=e+48,S=new Ne({uniforms:{uTime:{value:0}},vertexShader:A1,fragmentShader:T1,transparent:!0,depthWrite:!1,side:hn}),A=new Xt(new Rs(4.8,b,1,1),S);A.position.set(Math.cos(x)*t*.88,-1-b/2,Math.sin(x)*t*.88),A.rotation.y=Math.PI/2-x,c.add(A),g.push(A);let U=new Cs(new cs({map:l,color:14150911,transparent:!0,opacity:.3,depthWrite:!1,blending:kn}));U.scale.set(9,7,1),U.position.set(Math.cos(x)*t*.9,-b+2,Math.sin(x)*t*.9),c.add(U)}let m=[];if(o){let _=new di({color:9430783,transparent:!0,opacity:.16,depthWrite:!1,blending:kn,side:hn}),x=new Xt(new fi(1.4,4.6,78,14,1,!0),_);x.position.y=40,c.add(x);let b=_.clone();b.color.setHex(14220287),b.opacity=.42;let S=new Xt(new fi(.45,1,92,8,1,!0),b);S.position.y=47,c.add(S);let A=new di({color:10481919,transparent:!0,opacity:.5,depthWrite:!1,blending:kn}),U=[];for(let M=0;M<2;M++){let E=new Xt(new La(t*(.5+M*.18),.22,8,40),A);E.rotation.x=Math.PI/2,E.position.y=4+M*5,c.add(E),U.push(E)}m.push({beamMat:_,coreMat:b,rings:U,ringMat:A})}let v=[];for(let _=0;_<4;_++){let x=new Xt(new Ra(i.range(.5,1.3),0),i.chance(.5)?Mf:bf);c.add(x),v.push({mesh:x,radius:t*i.range(1.25,1.9),speed:i.range(.08,.22)*(i.chance(.5)?1:-1),phase:i.range(0,Math.PI*2),y:i.range(-5,4)})}return{group:c,crystals:p,glows:y,falls:g,orbit:v,beacon:m}}function D1(i){let t=i>>>0;return{next(){return t=t*1664525+1013904223>>>0,t/4294967296},range(e,n){return e+this.next()*(n-e)},chance(e){return this.next()<e}}}function Sf(i,{origin:t,yaw:e,terrain:n,seaLevel:s}){let r=D1(712367),o=-Math.sin(e),a=-Math.cos(e),l=Math.cos(e),c=-Math.sin(e),h=E1(),u=new Sn;u.name="floating-islands",i.add(u);let d=[{f:82,s:2,radius:16.5,depth:19,trees:4,crystals:3,waterfalls:2,lift:46,beacon:!0},{f:62,s:-45,radius:8.4,depth:12,trees:2,crystals:2,waterfalls:1,lift:54},{f:112,s:34,radius:10.5,depth:14,trees:3,crystals:2,waterfalls:1,lift:48}],f=[],p=Math.atan2(-a,-o);for(let g of d){let m=t.x+o*g.f+l*g.s,v=t.z+a*g.f+c*g.s,_=n.heightAt(Math.floor(m),Math.floor(v)),x=Math.max(s+30,_+g.lift),b=I1(r,{...g,waterfallAngle:p});b.group.position.set(m,x,v),u.add(b.group),f.push({...b,baseY:x,phase:r.range(0,Math.PI*2)})}function y(g,m,v){for(let _ of f){_.group.position.y=_.baseY+Math.sin(g*.32+_.phase)*.75,_.group.rotation.y+=m*.008;for(let x of _.crystals)x.material.emissiveIntensity=1.15+Math.sin(g*1.9+_.phase)*.45+v*.9;for(let x=0;x<_.glows.length;x++){let b=_.glows[x];b.material.opacity=.2+v*.42+Math.sin(g*2.4+x+_.phase)*.05}for(let x of _.beacon){let b=.5+.5*Math.sin(g*1.3+_.phase);x.beamMat.opacity=.08+v*.16+b*.03,x.coreMat.opacity=.26+v*.32+b*.05,x.ringMat.opacity=.28+v*.36;for(let S=0;S<x.rings.length;S++)x.rings[S].rotation.z+=m*(.28+S*.16)}for(let x of _.falls)x.material.uniforms.uTime.value=g;for(let x of _.orbit){let b=g*x.speed+x.phase;x.mesh.position.set(Math.cos(b)*x.radius,x.y+Math.sin(b*1.7)*.8,Math.sin(b)*x.radius),x.mesh.rotation.y=b*2}}}return{group:u,islands:f,update:y}}var dl=class{constructor(t,e,n={}){this.inv=t,this.icons=e,this.cb=n,this.craft=new Array(9).fill(null),this.cursor=null,this.open=!1,this.hover=null,this.el={screen:document.getElementById("inventory-screen"),craftGrid:document.getElementById("craft-grid"),craftResult:document.getElementById("craft-result"),hint:document.getElementById("recipe-hint"),grid:document.getElementById("inv-grid"),hotbar:document.getElementById("inv-hotbar"),cursor:document.getElementById("cursor-item"),tooltip:document.getElementById("item-tooltip"),close:document.getElementById("inv-close"),recipeList:document.getElementById("recipe-list"),body:document.querySelector(".inv-body"),creativeGrid:document.getElementById("creative-grid")},this.mode="survival",this.build(),this.bind(),this.buildRecipes(),this.buildCreativePalette()}setMode(t){this.mode=t==="creative"?"creative":"survival",this.el.body&&this.el.body.classList.toggle("creative",this.mode==="creative"),this.open&&this.render()}buildCreativePalette(){if(this.el.creativeGrid){this.el.creativeGrid.innerHTML="";for(let t of gf()){let e=this.icons.get(t),n=document.createElement("div");n.className="slot",n.dataset.item=String(t),n.innerHTML=`<div class="ico" style="background-image:url(${e?.url||""})"></div>`,this.el.creativeGrid.appendChild(n)}}}addCreative(t,e=!1){let n=ve(t);if(!n)return;let s=e?1:Math.max(1,n.max),r=this.inv.add(t,s);this.changed(),this.el.hint.textContent=r>0?"\u80CC\u5305\u5DF2\u6EE1":`\u5DF2\u653E\u5165 ${n.name}${s>1?` \xD7 ${s}`:""}`}build(){let t=e=>{let n=document.createElement("div");return n.className="slot empty",Object.entries(e).forEach(([s,r])=>n.setAttribute(s,String(r))),n};this.el.grid.innerHTML="";for(let e=9;e<36;e++)this.el.grid.appendChild(t({"data-inv":e}));this.el.hotbar.innerHTML="";for(let e=0;e<9;e++)this.el.hotbar.appendChild(t({"data-inv":e}));this.el.craftGrid.innerHTML="";for(let e=0;e<9;e++)this.el.craftGrid.appendChild(t({"data-craft":e}));this.el.screen.addEventListener("mousemove",e=>{this.el.cursor.style.left=`${e.clientX}px`,this.el.cursor.style.top=`${e.clientY}px`,this.el.tooltip.style.left=`${e.clientX}px`,this.el.tooltip.style.top=`${e.clientY}px`}),this.el.screen.addEventListener("mousedown",e=>e.preventDefault())}bind(){this.el.close.addEventListener("click",()=>this.cb.onClose?.());let t=e=>{let n=e.target.closest(".slot");if(!n)return;if(e.preventDefault(),e.stopPropagation(),n===this.el.craftResult){this.takeResult(e.shiftKey);return}let s=n.getAttribute("data-inv"),r=n.getAttribute("data-craft"),o=s!=null?{type:"inv",index:Number(s)}:{type:"craft",index:Number(r)};this.clickSlot(o,e.button===2,e.shiftKey)};this.el.creativeGrid&&(this.el.creativeGrid.addEventListener("mousedown",e=>{let n=e.target.closest(".slot");n&&(e.preventDefault(),e.stopPropagation(),this.addCreative(Number(n.dataset.item),e.button===2))}),this.el.creativeGrid.addEventListener("contextmenu",e=>e.preventDefault()),this.el.creativeGrid.addEventListener("mouseover",e=>{let n=e.target.closest(".slot");n&&this.showTooltip(ae(Number(n.dataset.item),1))}),this.el.creativeGrid.addEventListener("mouseleave",()=>this.hideTooltip()));for(let e of[this.el.grid,this.el.hotbar,this.el.craftGrid,this.el.craftResult])e.addEventListener("mousedown",t),e.addEventListener("contextmenu",n=>n.preventDefault()),e.addEventListener("mouseover",n=>{let s=n.target.closest(".slot");if(!s)return;let r=s.getAttribute("data-inv"),o=s.getAttribute("data-craft"),a=null;s===this.el.craftResult?a=this.resultPreview():r!=null?a=this.inv.get(Number(r)):o!=null&&(a=this.craft[Number(o)]),this.showTooltip(a)}),e.addEventListener("mouseleave",()=>this.hideTooltip())}buildRecipes(){let t=this.el.recipeList;if(t){t.innerHTML="",this.recipeRows=[];for(let e of sl){let n=ve(e.out);if(!n)continue;let s=this.icons.get(e.out),r=document.createElement("button");r.type="button",r.className="recipe-item",r.innerHTML=`<div class="rico" style="background-image:url(${s?.url||""})"></div><div class="rtext"><b>${n.name}</b><span>${e.count>1?`\xD7 ${e.count}`:"\u5355\u4E2A"}</span></div>`,r.addEventListener("mousedown",o=>{o.preventDefault(),o.stopPropagation(),this.autoFill(e)}),t.appendChild(r),this.recipeRows.push({row:r,recipe:e})}}}resolveId(t,e){if(Array.isArray(t)){let n=t[0],s=-1;for(let r of t){let o=e.has(r)?e.get(r):this.inv.count(r);o>s&&(s=o,n=r)}return n}return t}plan(t){let e=new Map,n=[],s=new Map,r=o=>{let a=this.resolveId(o,s),l=s.has(a)?s.get(a):this.inv.count(a);return s.set(a,Math.max(0,l-1)),e.set(a,(e.get(a)||0)+1),a};return t.type==="shaped"?t.rows.forEach((o,a)=>{o.forEach((l,c)=>{l!=null&&n.push([a*3+c,r(l)])})}):t.ids.forEach((o,a)=>{n.push([a,r(o)])}),{needs:e,placements:n}}hasMaterials(t){let{needs:e}=this.plan(t);for(let[n,s]of e)if(this.inv.count(n)<s)return!1;return!0}autoFill(t){if(this.craft.some(r=>r)){this.el.hint.textContent="\u8BF7\u5148\u6E05\u7A7A\u5408\u6210\u683C\u4E2D\u7684\u7269\u54C1";return}let{needs:e,placements:n}=this.plan(t),s=[];for(let[r,o]of e){let a=this.inv.count(r);a<o&&s.push(`${ve(r)?.name||"\u6750\u6599"} \xD7${o-a}`)}if(s.length){this.el.hint.textContent=`\u6750\u6599\u4E0D\u8DB3\uFF1A${s.join("\u3001")}`;return}for(let[r,o]of e)this.inv.remove(r,o);for(let[r,o]of n)this.craft[r]=ae(o,1);this.changed(),this.el.hint.textContent=`\u5DF2\u6446\u653E\uFF1A${ve(t.out)?.name||"\u914D\u65B9"}`}refreshRecipes(){if(this.recipeRows)for(let{row:t,recipe:e}of this.recipeRows)t.classList.toggle("ready",this.hasMaterials(e))}getStack(t){return t.type==="inv"?this.inv.get(t.index):this.craft[t.index]}setStack(t,e){t.type==="inv"?this.inv.set(t.index,e):this.craft[t.index]=e}clickSlot(t,e,n){if(n){this.quickMove(t),this.changed();return}let s=this.getStack(t);if(e){if(this.cursor)if(s)s.id===this.cursor.id&&s.count<yo(s.id)&&(s.count+=1,this.cursor.count-=1,this.cursor.count<=0&&(this.cursor=null));else{let r={...this.cursor,count:1};this.cursor.count-=1,this.setStack(t,r),this.cursor.count<=0&&(this.cursor=null)}else if(s){let r=Math.ceil(s.count/2);this.cursor={...s,count:r},s.count-=r,s.count<=0&&this.setStack(t,null)}this.changed();return}if(!this.cursor)s&&(this.cursor=s,this.setStack(t,null));else if(!s)this.setStack(t,this.cursor),this.cursor=null;else if(s.id===this.cursor.id&&yo(s.id)>1){let r=yo(s.id),o=Math.min(r-s.count,this.cursor.count);if(o>0)s.count+=o,this.cursor.count-=o,this.cursor.count<=0&&(this.cursor=null);else{let a=this.cursor;this.cursor=s,this.setStack(t,a)}}else{let r=this.cursor;this.cursor=s,this.setStack(t,r)}this.changed()}quickMove(t){if(t.type==="craft"){let l=this.craft[t.index];if(!l)return;let c=this.inv.add(l.id,l.count,l.dur);this.craft[t.index]=c>0?{...l,count:c}:null;return}let e=this.inv.get(t.index);if(!e)return;let n=t.index<9,s=n?9:0,r=n?36:9,o=ve(e.id),a=e.count;if(o.max>1)for(let l=s;l<r&&a>0;l++){let c=this.inv.get(l);if(c&&c.id===e.id&&c.count<o.max){let h=Math.min(o.max-c.count,a);c.count+=h,a-=h}}for(let l=s;l<r&&a>0;l++)if(!this.inv.get(l)){let c=Math.min(o.max,a);this.inv.set(l,ae(e.id,c,e.dur)),a-=c}a<=0?this.inv.set(t.index,null):e.count=a}resultPreview(){let t=bh(this.craft);return t?ae(t.out,t.count):null}consumeCraft(){for(let t=0;t<9;t++){let e=this.craft[t];e&&(e.count-=1,e.count<=0&&(this.craft[t]=null))}}takeResult(t){let e=bh(this.craft);if(!e)return;let n=0,s=t?64:1;for(;n<s;){let r=this.resultPreview();if(!r||this.cursor&&(this.cursor.id!==r.id||this.cursor.count+r.count>yo(r.id))||(this.cursor?this.cursor.count+=r.count:this.cursor=r,this.consumeCraft(),n++,!t))break}n>0&&this.cb.onCraft?.(e.out,e.count*n),this.changed()}changed(){this.render(),this.cb.onChange?.()}renderStack(t,e){if(!e){t.className="slot empty",t.innerHTML="";return}let n=ve(e.id),s=this.icons.get(e.id),r=n?.maxDur||0,o=r&&e.dur!=null?Math.max(0,e.dur/r):1,a=o<.2?"crit":o<.5?"low":"";t.className="slot",t.innerHTML=`<div class="ico" style="background-image:url(${s?.url||""})"></div>`+(e.count>1?`<span class="count">${e.count}</span>`:"")+(r&&e.dur!=null&&e.dur<r?`<span class="dur ${a}"><i style="width:${Math.round(o*100)}%"></i></span>`:"")}render(){for(let e=0;e<9;e++){let n=this.el.hotbar.children[e],s=this.el.grid.children[e];this.renderStack(n,this.inv.get(e)),this.renderStack(s,this.inv.get(e+9))}for(let e=9;e<27;e++)this.renderStack(this.el.grid.children[e],this.inv.get(e+9));for(let e=0;e<9;e++)this.renderStack(this.el.craftGrid.children[e],this.craft[e]);let t=this.resultPreview();if(this.renderStack(this.el.craftResult,t),this.el.craftResult.classList.add("result"),this.el.craftResult.classList.toggle("ready",!!t),this.el.hint.textContent=t?`${ve(t.id)?.name||"\u7269\u54C1"} \xD7 ${t.count}`:"\u628A\u6750\u6599\u6446\u8FDB\u5DE6\u4FA7\u683C\u5B50",this.refreshRecipes(),this.cursor){let e=this.icons.get(this.cursor.id);this.el.cursor.classList.add("show"),this.el.cursor.style.backgroundImage=`url(${e?.url||""})`,this.el.cursor.innerHTML=this.cursor.count>1?`<span class="count">${this.cursor.count}</span>`:""}else this.el.cursor.classList.remove("show"),this.el.cursor.innerHTML=""}showTooltip(t){if(!t){this.hideTooltip();return}let e=ve(t.id);if(!e)return;let n="";e.tool?n=`\u653B\u51FB ${e.damage} \xB7 \u8010\u4E45 ${t.dur??e.maxDur}/${e.maxDur}`:e.food?n=`\u98DF\u7528\u56DE\u590D ${e.food/2} \u9897\u5FC3`:e.isBlock?n="\u65B9\u5757 \xB7 \u53EF\u653E\u7F6E":n="\u6750\u6599",this.el.tooltip.innerHTML=`${e.name}<small>${n}</small>`,this.el.tooltip.classList.add("show")}hideTooltip(){this.el.tooltip.classList.remove("show")}show(){this.open=!0,this.el.screen.classList.remove("hidden"),this.render()}hide(){this.open=!1,this.el.screen.classList.add("hidden"),this.hideTooltip()}collectLeftovers(){let t=[],e=n=>{if(!n)return;let s=this.inv.add(n.id,n.count,n.dur);s>0&&t.push({...n,count:s})};for(let n=0;n<9;n++)e(this.craft[n]),this.craft[n]=null;return e(this.cursor),this.cursor=null,this.render(),t}};var fl=class{constructor(){this.ctx=null,this.master=null,this.enabled=!0,this.noiseBuffer=null,this.lastStep=0}ensure(){if(!this.enabled)return null;if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return null;try{this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=.28,this.master.connect(this.ctx.destination)}catch{return null}}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}setEnabled(t){this.enabled=t,!t&&this.ctx&&this.ctx.suspend().catch(()=>{}),t&&this.ensure()}noiseBufferFor(t){if(this.noiseBuffer)return this.noiseBuffer;let e=Math.floor(t.sampleRate*.5),n=t.createBuffer(1,e,t.sampleRate),s=n.getChannelData(0);for(let r=0;r<e;r++)s[r]=Math.random()*2-1;return this.noiseBuffer=n,n}noise({dur:t=.12,freq:e=520,q:n=1.1,gain:s=.2,type:r="bandpass",slide:o=0}={}){let a=this.ensure();if(!a)return;let l=a.createBufferSource();l.buffer=this.noiseBufferFor(a),l.playbackRate.value=1;let c=a.createBiquadFilter();c.type=r,c.frequency.setValueAtTime(e,a.currentTime),o&&c.frequency.exponentialRampToValueAtTime(Math.max(60,e+o),a.currentTime+t),c.Q.value=n;let h=a.createGain();h.gain.setValueAtTime(s,a.currentTime),h.gain.exponentialRampToValueAtTime(8e-4,a.currentTime+t),l.connect(c),c.connect(h),h.connect(this.master),l.start(),l.stop(a.currentTime+t+.02)}tone({freq:t=440,dur:e=.12,gain:n=.12,type:s="sine",to:r=null,delay:o=0}={}){let a=this.ensure();if(!a)return;let l=a.currentTime+o,c=a.createOscillator();c.type=s,c.frequency.setValueAtTime(t,l),r&&c.frequency.exponentialRampToValueAtTime(Math.max(30,r),l+e);let h=a.createGain();h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(n,l+.012),h.gain.exponentialRampToValueAtTime(8e-4,l+e),c.connect(h),h.connect(this.master),c.start(l),c.stop(l+e+.02)}step(){if(!this.enabled)return;let t=performance.now();t-this.lastStep<300||(this.lastStep=t,this.noise({dur:.075,freq:380+Math.random()*160,q:.9,gain:.1}))}breakBlock(){this.noise({dur:.18,freq:620,q:.8,gain:.24,slide:-320}),this.tone({freq:130,to:70,dur:.1,gain:.07,type:"triangle"})}place(){this.noise({dur:.08,freq:420,q:1.4,gain:.16}),this.tone({freq:220,to:140,dur:.08,gain:.05,type:"triangle"})}pickup(){this.tone({freq:760,to:1040,dur:.09,gain:.06,type:"triangle"})}craft(){this.tone({freq:520,dur:.09,gain:.06,type:"triangle"}),this.tone({freq:780,dur:.1,gain:.05,type:"triangle",delay:.06})}hurt(){this.tone({freq:260,to:90,dur:.28,gain:.16,type:"sawtooth"}),this.noise({dur:.14,freq:300,gain:.1})}hit(){this.noise({dur:.06,freq:900,q:1.6,gain:.14})}mobHurt(){this.tone({freq:190,to:120,dur:.16,gain:.1,type:"square"})}eat(){this.noise({dur:.12,freq:520,q:2.2,gain:.12}),this.noise({dur:.12,freq:380,q:2.2,gain:.1})}zombie(){this.tone({freq:96,to:62,dur:.7,gain:.075,type:"sawtooth"}),this.noise({dur:.5,freq:180,q:1.6,gain:.05})}splash(){this.noise({dur:.3,freq:700,q:.6,gain:.14,slide:-400})}setRain(t){let e=Math.max(0,Math.min(1,t))*.11,n=this.ensure();if(n&&!(Math.abs(e-(this._rainLevel||0))<.006)){if(this._rainLevel=e,!this.rainNodes){let s=n.createBufferSource();s.buffer=this.noiseBufferFor(n),s.loop=!0;let r=n.createBiquadFilter();r.type="highpass",r.frequency.value=460;let o=n.createBiquadFilter();o.type="lowpass",o.frequency.value=2600;let a=n.createGain();a.gain.value=0,s.connect(r),r.connect(o),o.connect(a),a.connect(this.master),s.start(),this.rainNodes={src:s,gain:a}}this.rainNodes.gain.gain.setTargetAtTime(e,n.currentTime,.5)}}explosion(){this.noise({dur:.9,freq:340,q:.6,gain:.34,slide:-260,type:"lowpass"}),this.tone({freq:70,to:26,dur:.7,gain:.22,type:"sine"}),this.noise({dur:.24,freq:1600,q:.8,gain:.12,slide:-900})}thunder(){this.noise({dur:2.2,freq:190,q:.5,gain:.3,type:"lowpass"}),this.tone({freq:62,to:30,dur:1.8,gain:.1,type:"sine"}),this.noise({dur:.35,freq:900,q:.7,gain:.1,slide:-600})}};var N1=new L(0,0,1),k1=new L,wf={pig:{hp:10,speed:1.5,height:1,hostile:!1,damage:0,body:14654112,accent:13601424,drop:R.porkchop,dropCount:2},sheep:{hp:12,speed:1.4,height:1.15,hostile:!1,damage:0,body:15527922,accent:13620441,drop:fe(33),dropCount:1},cow:{hp:14,speed:1.25,height:1.4,hostile:!1,damage:0,body:7166536,accent:4996656,drop:R.beef,dropCount:2},chicken:{hp:6,speed:1.7,height:.72,hostile:!1,damage:0,body:16118505,accent:14459962,drop:R.chicken,dropCount:1,drop2:R.feather},rabbit:{hp:6,speed:1.85,height:.8,hostile:!1,damage:0,body:12165508,accent:9270620,drop:R.rabbit,dropCount:1},camel:{hp:16,speed:1.45,height:2.05,hostile:!1,damage:0,body:13214559,accent:11108931,drop:R.leather,dropCount:2},goat:{hp:10,speed:1.98,height:1.12,hostile:!1,damage:0,skittish:!0,body:14209732,accent:9407102,drop:R.mutton,dropCount:2},fox:{hp:8,speed:2.75,height:.85,hostile:!1,damage:0,skittish:!0,body:13926716,accent:4862758,drop:R.rabbit,dropCount:1},bat:{hp:4,speed:3.1,height:.5,hostile:!1,damage:0,flyer:!0,body:3813944,accent:2367268,drop:null},wolf:{hp:16,speed:2.65,height:1,hostile:!0,damage:2,pack:!0,body:9080212,accent:6119784,drop:R.bone,dropCount:1},creeper:{hp:16,speed:1.75,height:1.7,hostile:!0,damage:0,exploder:!0,body:6134872,accent:4487745,drop:fe(15),dropCount:1},zombie:{hp:20,speed:2.35,height:1.95,hostile:!0,damage:2,body:5077578,accent:3429426,drop:R.coal,dropCount:1},skeleton:{hp:18,speed:1.95,height:1.92,hostile:!0,ranged:!0,damage:3,body:14672858,accent:11844786,drop:R.coal,dropCount:1,drop2:R.bone,drop2Count:2},spider:{hp:14,speed:3.05,height:.95,hostile:!0,damage:2,leaper:!0,body:3881284,accent:2433835,drop:R.coal,dropCount:1,drop2:R.string,drop2Count:2},villager:{hp:20,speed:.95,height:1.9,hostile:!1,damage:0,protected:!0,body:7296312,accent:4864038,drop:null}};function J(i,t,e,n,s,r,o,a=.92){let l=new jn(i,t,e),c=new $e({color:n,roughness:a,metalness:0}),h=new Xt(l,c);return h.position.set(s,r,o),h.castShadow=!0,h.receiveShadow=!0,h}function U1(i){let t=wf[i],e=new Sn,n=[],s=[],r=[];if(i==="pig"){e.add(J(.86,.62,1.15,t.body,0,.72,0)),e.add(J(.56,.5,.52,t.body,0,.82,.78)),e.add(J(.3,.2,.16,14258069,0,.78,1.08)),e.add(J(.1,.1,.05,5978684,-.16,.92,1.04)),e.add(J(.1,.1,.05,5978684,.16,.92,1.04)),e.add(J(.08,.08,.05,2891552,-.18,1.04,1.03)),e.add(J(.08,.08,.05,2891552,.18,1.04,1.03));for(let[o,a]of[[-.28,.36],[.28,.36],[-.28,-.36],[.28,-.36]])n.push(J(.19,.5,.19,t.accent,o,.25,a))}else if(i==="sheep"){e.add(J(.94,.78,1.18,t.body,0,.82,0,1)),e.add(J(.88,.2,1.1,16054008,0,1.05,0,1)),e.add(J(.5,.5,.55,3947062,0,.92,.78)),e.add(J(.14,.12,.05,2105117,-.14,.98,1.04)),e.add(J(.14,.12,.05,2105117,.14,.98,1.04)),e.add(J(.52,.18,.5,15001835,0,1.22,.2));for(let[o,a]of[[-.28,.36],[.28,.36],[-.28,-.36],[.28,-.36]])n.push(J(.18,.5,.18,4867905,o,.25,a))}else if(i==="cow"){e.add(J(.94,.78,1.5,t.body,0,.86,0)),e.add(J(.62,.56,.54,t.body,0,.98,1)),e.add(J(.3,.18,.22,13086107,0,1.16,1.22)),e.add(J(.09,.09,.04,2366488,-.18,1.06,1.28)),e.add(J(.09,.09,.04,2366488,.18,1.06,1.28)),e.add(J(.1,.1,.28,15131349,-.3,1.24,1)),e.add(J(.1,.1,.28,15131349,.3,1.24,1)),e.add(J(.66,.62,.4,5719606,-.36,.92,-.2)),e.add(J(.4,.18,.5,4141607,.2,1.2,-.3));for(let[o,a]of[[-.3,.5],[.3,.5],[-.3,-.5],[.3,-.5]])n.push(J(.2,.52,.2,t.accent,o,.26,a))}else if(i==="chicken"){e.add(J(.44,.42,.52,t.body,0,.44,0,1)),e.add(J(.3,.3,.3,t.body,0,.68,.28)),e.add(J(.12,.09,.16,14459962,0,.66,.48)),e.add(J(.07,.07,.03,2366488,-.08,.73,.43)),e.add(J(.07,.07,.03,2366488,.08,.73,.43)),e.add(J(.16,.2,.1,13777199,0,.84,.26));let o=J(.06,.24,.4,15131349,-.25,.48,.02),a=J(.06,.24,.4,15131349,.25,.48,.02);r.push(o,a),e.add(o,a),n.push(J(.06,.24,.06,14459962,-.12,.12,.02)),n.push(J(.06,.24,.06,14459962,.12,.12,.02))}else if(i==="rabbit"){e.add(J(.36,.32,.56,t.body,0,.3,0,1)),e.add(J(.3,.28,.3,t.body,0,.44,.38,1)),e.add(J(.09,.3,.07,t.body,-.09,.72,.3,1)),e.add(J(.09,.3,.07,t.body,.09,.72,.3,1)),e.add(J(.07,.1,.03,14260890,-.09,.76,.27,1)),e.add(J(.07,.1,.03,14260890,.09,.76,.27,1)),e.add(J(.05,.05,.03,2760736,-.08,.5,.53)),e.add(J(.05,.05,.03,2760736,.08,.5,.53)),e.add(J(.1,.08,.06,13281696,0,.42,.55)),e.add(J(.12,.12,.1,15262424,0,.36,-.3,1));for(let[o,a]of[[-.12,.18],[.12,.18],[-.12,-.18],[.12,-.18]])n.push(J(.1,.17,.1,t.accent,o,.085,a))}else if(i==="camel"){e.add(J(.82,.62,1.4,t.body,0,1.3,-.05)),e.add(J(.56,.34,.62,t.body,0,1.72,-.22)),e.add(J(.48,.26,.44,t.body,0,1.68,.34)),e.add(J(.3,.8,.34,t.body,0,1.25,.66)),e.add(J(.36,.32,.5,t.body,0,1.82,.86)),e.add(J(.26,.18,.22,12160080,0,1.74,1.1)),e.add(J(.07,.07,.04,3155228,-.16,1.88,1.09)),e.add(J(.07,.07,.04,3155228,.16,1.88,1.09)),e.add(J(.09,.12,.06,9071164,-.2,2,.68)),e.add(J(.09,.12,.06,9071164,.2,2,.68)),e.add(J(.12,.4,.12,10254917,0,1.25,-.78));for(let[o,a]of[[-.3,.46],[.3,.46],[-.3,-.5],[.3,-.5]])n.push(J(.17,1.06,.17,t.accent,o,.53,a))}else if(i==="goat"){e.add(J(.52,.46,.92,t.body,0,.78,-.02)),e.add(J(.4,.2,.34,t.body,0,1,.2)),e.add(J(.34,.34,.4,t.body,0,.98,.48)),e.add(J(.22,.16,.2,12893616,0,.92,.7)),e.add(J(.06,.06,.03,2367258,-.1,1.02,.68)),e.add(J(.06,.06,.03,2367258,.1,1.02,.68)),e.add(J(.09,.09,.05,2761758,0,.88,.77));let o=J(.08,.3,.09,7300696,-.13,1.24,.4);o.rotation.z=.5,e.add(o);let a=J(.08,.3,.09,7300696,.13,1.24,.4);a.rotation.z=-.5,e.add(a),e.add(J(.1,.16,.08,12103842,0,.8,.64));for(let[l,c]of[[-.16,.3],[.16,.3],[-.16,-.32],[.16,-.32]])n.push(J(.1,.48,.1,t.accent,l,.24,c))}else if(i==="fox"){e.add(J(.7,.44,1,t.body,0,.52,-.05,.95)),e.add(J(.34,.3,.22,15787222,0,.48,.46,.95)),e.add(J(.44,.38,.42,t.body,0,.68,.58,.95)),e.add(J(.24,.16,.26,15325380,0,.62,.86,.95)),e.add(J(.09,.07,.05,2366488,0,.64,.99)),e.add(J(.08,.08,.03,2366488,-.14,.76,.78)),e.add(J(.08,.08,.03,2366488,.14,.76,.78)),e.add(J(.13,.22,.07,5913122,-.14,.94,.56)),e.add(J(.13,.22,.07,5913122,.14,.94,.56)),e.add(J(.24,.24,.6,t.body,0,.58,-.78,.95)),e.add(J(.2,.2,.2,15787222,0,.58,-1.1,.95));for(let[o,a]of[[-.2,.3],[.2,.3],[-.2,-.34],[.2,-.34]])n.push(J(.14,.34,.14,t.accent,o,.17,a))}else if(i==="wolf"){e.add(J(.52,.5,1.1,t.body,0,.66,0,.95)),e.add(J(.46,.44,.5,t.body,0,.82,.66,.95)),e.add(J(.28,.24,.34,t.accent,0,.74,.98,.95)),e.add(J(.1,.08,.05,2039068,0,.76,1.16)),e.add(J(.08,.08,.03,14209990,-.13,.9,.82)),e.add(J(.08,.08,.03,14209990,.13,.9,.82)),e.add(J(.1,.16,.06,t.accent,-.14,1.06,.62)),e.add(J(.1,.16,.06,t.accent,.14,1.06,.62)),e.add(J(.16,.16,.5,t.accent,0,.74,-.72,.95));for(let[o,a]of[[-.17,.34],[.17,.34],[-.17,-.34],[.17,-.34]])n.push(J(.12,.42,.12,t.accent,o,.21,a))}else if(i==="creeper"){e.add(J(.56,.85,.34,t.body,0,.72,0,1)),e.add(J(.5,.5,.5,t.body,0,1.36,0,1)),e.add(J(.14,.14,.03,1911325,-.14,1.45,.26)),e.add(J(.14,.14,.03,1911325,.14,1.45,.26)),e.add(J(.16,.22,.03,1911325,0,1.28,.26)),e.add(J(.2,.08,.03,1911325,0,1.2,.26));for(let[o,a]of[[-.16,.16],[.16,.16],[-.16,-.16],[.16,-.16]])n.push(J(.2,.3,.2,t.accent,o,.15,a))}else if(i==="bat"){e.add(J(.26,.22,.34,t.body,0,.36,0,1)),e.add(J(.2,.18,.18,t.accent,0,.4,.22,1)),e.add(J(.06,.12,.05,t.accent,-.06,.54,.2,1)),e.add(J(.06,.12,.05,t.accent,.06,.54,.2,1)),e.add(J(.04,.04,.02,13650506,-.05,.42,.31)),e.add(J(.04,.04,.02,13650506,.05,.42,.31));for(let o of[-1,1]){let a=J(.5,.02,.28,5917266,o*.36,.4,-.02,1);r.push(a),e.add(a)}}else if(i==="spider"){e.add(J(.72,.52,.9,t.body,0,.56,-.1)),e.add(J(.46,.42,.46,t.accent,0,.58,.5)),e.add(J(.1,.08,.04,13650506,-.13,.66,.73)),e.add(J(.1,.08,.04,13650506,.13,.66,.73));for(let o=0;o<4;o++){let a=.32-o*.2;for(let l of[-1,1]){let c=J(.5,.08,.08,2894387,l*.55,.42,a);c.rotation.z=l*(.5+o*.12),e.add(c)}}}else if(i==="skeleton"){e.add(J(.5,.72,.3,t.body,0,1.14,0)),e.add(J(.46,.46,.46,t.accent,0,1.66,0)),e.add(J(.13,.1,.04,1449239,-.12,1.72,.24)),e.add(J(.13,.1,.04,1449239,.12,1.72,.24));for(let a of[-.32,.32]){let l=J(.13,.62,.13,t.body,a,1.38,.26);l.rotation.x=-1.3,s.push(l),e.add(l)}for(let a of[-.15,.15])n.push(J(.16,.66,.16,t.accent,a,.34,0));let o=J(.06,.5,.06,8017448,.34,1.2,.62);o.rotation.z=.5,e.add(o),e.add(J(.02,.46,.02,14209730,.2,1.2,.62))}else if(i==="zombie"){e.add(J(.58,.72,.32,4156314,0,1.16,0)),e.add(J(.5,.5,.5,t.body,0,1.7,0)),e.add(J(.12,.1,.04,1845784,-.13,1.76,.26)),e.add(J(.12,.1,.04,1845784,.13,1.76,.26));for(let o of[-.36,.36]){let a=J(.17,.62,.17,t.accent,o,1.42,.28);a.rotation.x=-1.35,s.push(a),e.add(a)}for(let o of[-.16,.16])n.push(J(.2,.66,.2,3099762,o,.35,0))}else if(i==="villager"){e.add(J(.6,.86,.38,t.body,0,1.08,0,.95)),e.add(J(.52,.4,.34,t.accent,0,.62,0,.95)),e.add(J(.5,.3,.3,4157327,0,1.28,.04,.9)),e.add(J(.48,.48,.46,13148284,0,1.68,0,.9)),e.add(J(.16,.22,.16,12160363,0,1.63,.27,.9)),e.add(J(.1,.08,.04,2760472,-.12,1.74,.22)),e.add(J(.1,.08,.04,2760472,.12,1.74,.22)),e.add(J(.62,.16,.34,6048307,0,1.16,.06));for(let o of[-.3,.3]){let a=J(.15,.46,.15,t.body,o,1.18,.08);a.rotation.x=-.55,e.add(a)}for(let o of[-.14,.14])n.push(J(.18,.44,.18,t.accent,o,.22,0))}return n.forEach(o=>e.add(o)),{group:e,legs:n,arms:s,wings:r}}var Sh=class{constructor(t,e,n,s,r,o){this.scene=t,this.world=e,this.type=n,this.def=wf[n],this.hp=this.def.hp,this.maxHp=this.def.hp,this.position=new L(s,r,o),this.velocity=new L,this.yaw=Math.random()*Math.PI*2,this.targetYaw=this.yaw,this.walkPhase=Math.random()*10,this.wanderTimer=1+Math.random()*3,this.herdTarget=null,this.attackTimer=0,this.hurtTimer=0,this.soundTimer=2+Math.random()*6,this.shootTimer=1.2+Math.random(),this.jumpTimer=0,this.pendingDamage=0,this.wantShoot=!1,this.onGround=!1,this.fuse=0,this.dead=!1,this.home=null,this.sleeping=!1,this.burning=!1,this.burnTick=0;let a=U1(n);this.group=a.group,this.legs=a.legs,this.arms=a.arms,this.wings=a.wings||[],this.hurtMats=[],this.group.traverse(l=>{l.isMesh&&l.material&&l.material.emissive&&this.hurtMats.push(l.material)}),this.anchor=this.position.clone(),this.group.position.copy(this.position),this.group.rotation.y=this.yaw,t.add(this.group)}tryMove(t,e){if(Math.abs(e)<1e-6)return!1;let n=this.position,s=t===0?n.x+e:n.x,r=t===2?n.z+e:n.z,o=.34,a=Math.floor(n.y+.2),l=Math.floor(n.y+this.def.height-.2);for(let c of[a,l])if(uo(this.world.getBlock(Math.floor(s-o),c,Math.floor(r-o)))||uo(this.world.getBlock(Math.floor(s+o),c,Math.floor(r-o)))||uo(this.world.getBlock(Math.floor(s-o),c,Math.floor(r+o)))||uo(this.world.getBlock(Math.floor(s+o),c,Math.floor(r+o))))return!1;return n.setComponent(t,n.getComponent(t)+e),!0}updateFlyer(t,e,n,s,r){let o=performance.now()*.001,a=this.position,l,c,h;if(n<6.5)l=a.x-s/(n||1)*10,h=a.z-r/(n||1)*10,c=a.y+2.4;else{let v=o*.7+this.walkPhase;l=this.anchor.x+Math.cos(v)*4.2,h=this.anchor.z+Math.sin(v)*4.2,c=this.anchor.y+1.4+Math.sin(o*1.6+this.walkPhase)*1.4}let u=l-a.x,d=c-a.y,f=h-a.z,p=Math.hypot(u,d,f)||1,y=this.def.speed;a.x+=u/p*y*t,a.y+=d/p*y*t,a.z+=f/p*y*t;let g=this.world.getGroundY(Math.floor(a.x),Math.floor(a.z));g>=0&&a.y<g+1.1&&g-a.y<4&&(a.y=g+1.1),Math.abs(u)+Math.abs(f)>.01&&(this.yaw=Math.atan2(u,f)),this.group.position.copy(a),this.group.rotation.y=this.yaw,this.walkPhase+=t*9;let m=Math.sin(this.walkPhase)*.85;this.wings.forEach((v,_)=>{v.rotation.z=(_===0?-1:1)*m})}update(t,e,n,s){let r=this.def.hostile,o=n<.23||n>.79,a=e.x-this.position.x,l=e.z-this.position.z,c=Math.hypot(a,l);if(this.attackTimer=Math.max(0,this.attackTimer-t),this.hurtTimer=Math.max(0,this.hurtTimer-t),this.burning=!1,(this.type==="zombie"||this.type==="skeleton")&&n>.23&&n<.79){let S=this.world.getSurfaceY(Math.floor(this.position.x),Math.floor(this.position.z));if(S>=0&&this.position.y>=S-.35&&(this.burning=!0,this.hp-=t*2.6,this.burnTick-=t,this.burnTick<=0&&(this.burnTick=.17,this.burnCb?.(this.position.x,this.position.y+this.def.height*.55,this.position.z)),this.hp<=0)){this.dead=!0;return}}let h=performance.now()*.001,u=0,d=0,f=0;if(this.hurtTimer>0){let b=Math.min(1,this.hurtTimer*2.4);u=.72*b,d=.09*b,f=.05*b}this.burning&&(u=Math.max(u,.55+Math.sin(h*22)*.18),d=Math.max(d,.2+Math.sin(h*17)*.06),f=Math.max(f,.03));for(let b of this.hurtMats)b.emissive.setRGB(u,d,f);if(this.def.flyer){this.updateFlyer(t,e,c,a,l);return}if(this.type==="villager"&&this.home)if(o){if(this.sleeping)return;if(Math.hypot(this.home.x-this.position.x,this.home.z-this.position.z)<1.5){this.sleeping=!0,this.position.set(this.home.x,this.home.y,this.home.z),this.group.position.copy(this.position),this.group.visible=!1;return}}else this.sleeping&&(this.sleeping=!1,this.group.visible=!0,this.position.set(this.home.x,this.home.y,this.home.z));let p=this.def.speed,y=r&&c<20;if(this.def.exploder)if(c<2.8&&Math.abs(e.y-this.position.y)<3){if(this.fuse+=t,p=0,this.targetYaw=Math.atan2(a,l),this.group.scale.setScalar(1+Math.sin(this.fuse*26)*.07),this.fuse>1.35){this.explodeCb?.(this.position.x,this.position.y+.6,this.position.z,3.2),this.dead=!0;return}}else this.fuse=Math.max(0,this.fuse-t*.5),this.group.scale.setScalar(1);if(this.hurtTimer>0&&!r)this.targetYaw=Math.atan2(-a,-l),p*=1.5;else if(this.type==="villager"&&o&&this.home)this.targetYaw=Math.atan2(this.home.x-this.position.x,this.home.z-this.position.z),p=this.def.speed*2;else if(this.type==="villager"&&c<5.5&&Math.abs(e.y-this.position.y)<3)this.targetYaw=Math.atan2(a,l),p=c<2.6?0:p*.3;else if(this.def.skittish&&c<11)this.targetYaw=Math.atan2(-a,-l),p=c<5?p*1.25:p*.75;else if(y)this.targetYaw=Math.atan2(a,l),c>1.3?p*=1:p=.2;else if(this.wanderTimer-=t,this.wanderTimer<=0&&(this.wanderTimer=2+Math.random()*5,Math.random()<.35?p=0:this.targetYaw=Math.random()*Math.PI*2),this.herdTarget&&p>.1){let b=this.herdTarget.x-this.position.x,S=this.herdTarget.z-this.position.z;Math.hypot(b,S)>2.6&&(this.targetYaw=Math.atan2(b,S))}this.hurtTimer>.05&&r&&(p*=.55),r&&this.def.ranged&&(c<16&&c>3.1?(this.targetYaw=Math.atan2(a,l),p=c>7?p*.55:0,this.shootTimer-=t,this.shootTimer<=0&&this.onGround&&(this.shootTimer=1.7+Math.random()*1,this.wantShoot=!0)):c<=3.1&&(this.targetYaw=Math.atan2(-a,-l),p=this.def.speed*.7)),r&&this.def.leaper&&(this.jumpTimer=Math.max(0,this.jumpTimer-t),this.onGround&&c>2&&c<7&&this.jumpTimer<=0&&(this.jumpTimer=2.2,this.velocity.y=6.6,this.velocity.x+=a/(c||1)*3.2,this.velocity.z+=l/(c||1)*3.2));let g=this.targetYaw-this.yaw;for(;g>Math.PI;)g-=Math.PI*2;for(;g<-Math.PI;)g+=Math.PI*2;this.yaw+=g*Math.min(1,t*5),this.group.rotation.y=this.yaw;let m=Math.sin(this.yaw)*p,v=Math.cos(this.yaw)*p;if(p>.01){let b=this.tryMove(0,m*t),S=this.tryMove(2,v*t);!b&&!S&&(y&&this.onGround?this.velocity.y=7.2:this.targetYaw+=Math.PI*(.5+Math.random())),this.walkPhase+=t*(4+p*2.4)}if(Math.abs(this.velocity.x)>.02||Math.abs(this.velocity.z)>.02){this.tryMove(0,this.velocity.x*t),this.tryMove(2,this.velocity.z*t);let b=Math.pow(.015,t);this.velocity.x*=b,this.velocity.z*=b}this.velocity.y-=24*t,this.position.y+=this.velocity.y*t;let _=this.world.getGroundY(Math.floor(this.position.x),Math.floor(this.position.z));_>=0&&this.position.y<_+1.001?(this.position.y=_+1.001,this.velocity.y=0,this.onGround=!0):this.onGround=!1,this.group.position.copy(this.position);let x=Math.sin(this.walkPhase)*.55;if(this.legs.forEach((b,S)=>{b.rotation.x=(S%2===0?x:-x)*(p>.1?1:.15)}),this.arms.length&&this.arms.forEach((b,S)=>{b.rotation.x=-1.35+Math.sin(this.walkPhase*1.6+S)*.12}),this.type==="rabbit"&&p>.1&&this.onGround&&(this.group.position.y=this.position.y+Math.abs(Math.sin(this.walkPhase*1.8))*.16),this.wings.length&&this.type==="chicken"){let b=this.onGround?.05:.7+Math.sin(performance.now()*.022)*.25;this.wings.forEach((S,A)=>{S.rotation.z=(A===0?-1:1)*b})}r&&this.def.damage>0&&c<1.45&&Math.abs(e.y-this.position.y)<2.2&&this.attackTimer<=0&&(this.attackTimer=1.35,this.pendingDamage=this.def.damage)}dispose(){this.scene.remove(this.group),this.group.traverse(t=>{t.isMesh&&(t.geometry.dispose(),Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material.dispose())})}},pl=class{constructor(t,e,n={}){this.scene=t,this.world=e,this.mobs=[],this.cb=n,this.spawnTimer=2,this.herdTimer=0,this.zombieSoundTimer=4,this.projectiles=[],this.arrowGeo=new jn(.07,.07,.6),this.arrowMat=new $e({color:9071162,roughness:.8,metalness:0})}clear(){for(let t of this.mobs)t.dispose();this.mobs.length=0;for(let t of this.projectiles)this.scene.remove(t.mesh);this.projectiles.length=0}surfaceSpawn(t,e,n,s){for(let r=0;r<12;r++){let o=Math.random()*Math.PI*2,a=n+Math.random()*(s-n),l=Math.floor(t+Math.cos(o)*a),c=Math.floor(e+Math.sin(o)*a),h=this.world.getSurfaceY(l,c);if(h<0||h>90)continue;let u=this.world.getBlock(l,h,c);if(!(u!==1&&u!==2&&u!==5&&u!==12&&u!==90)&&!(this.world.getBlock(l,h+1,c)!==0||this.world.getBlock(l,h+2,c)!==0))return{x:l+.5,y:h+1.02,z:c+.5}}return null}spawn(t,e){let n=new Sh(this.scene,this.world,t,e.x,e.y,e.z);return n.explodeCb=(s,r,o,a)=>this.cb.onExplode?.(s,r,o,a),n.burnCb=(s,r,o)=>this.cb.onBurn?.(s,r,o),this.mobs.push(n),n}ensureVillagers(t,e=3){let n=this.mobs.filter(r=>r.type==="villager"&&Math.hypot(r.position.x-t.x,r.position.z-t.z)<28).length;if(n>=Math.min(2,e))return;let s=Array.isArray(t.doors)?t.doors:[];for(let r=n;r<e;r++){let o=Math.random()*Math.PI*2,a=2.5+Math.random()*4.5,l=Math.floor(t.x+Math.cos(o)*a),c=Math.floor(t.z+Math.sin(o)*a),h=this.world.getSurfaceY(l,c);if(h<0||h>92)continue;let u=this.spawn("villager",{x:l+.5,y:h+1.02,z:c+.5});s.length&&(u.home=s[r%s.length])}}clearRaid(){for(let t=this.mobs.length-1;t>=0;t--){let e=this.mobs[t];e.raid&&(e.dispose(),this.mobs.splice(t,1))}}spawnArrow(t,e){let n=t.position.x,s=t.position.y+t.def.height*.72,r=t.position.z,o=e.x,a=e.y+1.15,l=e.z,c=o-n,h=a-s,u=l-r,d=Math.hypot(c,h,u)||1,f=18,p=new Xt(this.arrowGeo,this.arrowMat);p.position.set(n,s,r),p.castShadow=!1,this.scene.add(p);let y=new L(c/d,h/d,u/d);p.quaternion.setFromUnitVectors(new L(0,0,1),y),this.projectiles.push({mesh:p,v:y.multiplyScalar(f),life:4.5}),this.cb.audio?.mobHurt?.()}updateProjectiles(t,e){for(let n=this.projectiles.length-1;n>=0;n--){let s=this.projectiles[n];s.life-=t,s.v.y-=5.5*t,s.mesh.position.addScaledVector(s.v,t);let r=k1.copy(s.v).normalize();s.mesh.quaternion.setFromUnitVectors(N1,r);let o=s.mesh.position,a=Math.hypot(o.x-e.x,o.y-(e.y+1.1),o.z-e.z)<.85,l=this.world.getBlock(Math.floor(o.x),Math.floor(o.y),Math.floor(o.z));a&&this.cb.onPlayerDamage?.(3,o),(a||s.life<=0||l!==0&&l!==11)&&(this.scene.remove(s.mesh),this.projectiles.splice(n,1))}}update(t,e,n,s){let r=n<.23||n>.79;for(let c=this.mobs.length-1;c>=0;c--){let h=this.mobs[c];if(h.update(t,e,n,this.cb.audio),h.dead){h.dispose(),this.mobs.splice(c,1);continue}if(h.wantShoot&&(h.wantShoot=!1,this.spawnArrow(h,e)),h.pendingDamage){let u=h.pendingDamage;h.pendingDamage=0,this.cb.onPlayerDamage?.(u,h.position)}}if(this.updateProjectiles(t,e),this.herdTimer-=t,this.herdTimer<=0){this.herdTimer=1.6;let c=this.mobs.filter(h=>!h.def.hostile&&h.type!=="bat");for(let h of c){let u=null,d=11;for(let f of c){if(f===h||f.type!==h.type)continue;let p=Math.hypot(f.position.x-h.position.x,f.position.z-h.position.z);p<d&&(d=p,u=f)}h.herdTarget=u?u.position:null}}for(let c=this.mobs.length-1;c>=0;c--){let h=this.mobs[c];Math.hypot(h.position.x-e.x,h.position.z-e.z)>72&&(h.dispose(),this.mobs.splice(c,1))}if(!s||(this.spawnTimer-=t,this.spawnTimer>0))return;this.spawnTimer=2.2;let o=this.mobs.filter(c=>!c.def.hostile).length,a=this.mobs.filter(c=>c.def.hostile).length;if(o<8&&Math.random()<.6){let c=this.surfaceSpawn(e.x,e.z,16,34);if(c){let h=this.cb.biomeAt?this.cb.biomeAt(c.x,c.z):"",d={desert:[["rabbit",.55],["camel",.35],["fox",.1]],badlands:[["rabbit",.55],["camel",.35],["fox",.1]],snow:[["rabbit",.45],["goat",.35],["sheep",.2]],mountain:[["goat",.6],["fox",.25],["rabbit",.15]],cherry:[["sheep",.3],["chicken",.28],["fox",.22],["pig",.2]],forest:[["pig",.26],["sheep",.26],["cow",.2],["fox",.16],["chicken",.12]],plains:[["pig",.3],["sheep",.3],["cow",.24],["chicken",.16]]}[h]||[["pig",.3],["sheep",.3],["cow",.24],["chicken",.16]],f=Math.random(),p=d[d.length-1][0];for(let[y,g]of d)if(f-=g,f<=0){p=y;break}if(this.spawn(p,c),p!=="fox"&&Math.random()<.45){let y=Math.random()<.4?2:1;for(let g=0;g<y&&!(this.mobs.filter(v=>!v.def.hostile).length>=10);g++){let m=this.surfaceSpawn(c.x+(Math.random()-.5)*6,c.z+(Math.random()-.5)*6,.5,3);m&&this.spawn(p,m)}}}}if(this.mobs.filter(c=>c.type==="bat").length<3&&Math.random()<.2){let c=this.world.getSurfaceY(Math.floor(e.x),Math.floor(e.z)),h=c>=0&&e.y<c-4;for(let u=0;u<8;u++){let d=Math.floor(e.x+(Math.random()-.5)*26),f=Math.floor(e.z+(Math.random()-.5)*26),p=Math.floor(e.y+(h?(Math.random()-.5)*7:3+Math.random()*5));if(!(p<=4||p>=92)&&!(this.world.getBlock(d,p,f)!==0||this.world.getBlock(d,p+1,f)!==0)){this.spawn("bat",{x:d+.5,y:p+.4,z:f+.5});break}}}if(r&&a<8&&Math.random()<.75){let c=this.surfaceSpawn(e.x,e.z,14,30);if(c){let h=Math.random(),u=this.cb.biomeAt?this.cb.biomeAt(c.x,c.z):"";if(h<(u==="snow"||u==="mountain"?.32:.16)){this.spawn("wolf",c);let f=1+(Math.random()<.5?1:0);for(let p=0;p<f;p++){let y=this.surfaceSpawn(c.x+(Math.random()-.5)*5,c.z+(Math.random()-.5)*5,.4,3);y&&this.spawn("wolf",y)}}else h<.3?this.spawn("creeper",c):this.spawn(h<.52?"zombie":h<.78?"skeleton":"spider",c);this.cb.audio?.zombie()}}this.zombieSoundTimer-=t,r&&this.zombieSoundTimer<=0&&(this.zombieSoundTimer=6+Math.random()*8,this.cb.audio?.zombie())}rayAABB(t,e,n,s){let r=0,o=s;for(let a of["x","y","z"]){let l=t[a],c=e[a],h=n.min[a],u=n.max[a];if(Math.abs(c)<1e-7){if(l<h||l>u)return-1}else{let d=(h-l)/c,f=(u-l)/c;if(d>f){let p=d;d=f,f=p}if(r=Math.max(r,d),o=Math.min(o,f),r>o)return-1}}return r}findHit(t,e,n,s=null){let r=s!=null?Math.min(n,s+.05):n,o=null,a=1/0;for(let l of this.mobs){let c=l.def.height,h={min:{x:l.position.x-.52,y:l.position.y,z:l.position.z-.52},max:{x:l.position.x+.52,y:l.position.y+c,z:l.position.z+.52}},u=this.rayAABB(t,e,h,r);u>=0&&u<a&&(a=u,o=l)}return o}hasMobInFront(t,e,n,s=null){return this.findHit(t,e,n,s)!==null}tryHit(t,e,n,s,r=null){let o=this.findHit(t,e,n,r);if(!o||o.def.protected)return null;if(o.hp-=s,o.hurtTimer=.9,o.velocity.x=e.x*5.5,o.velocity.z=e.z*5.5,o.velocity.y=3.4,this.cb.audio?.mobHurt(),!o.def.hostile)for(let a of this.mobs)a!==o&&a.type===o.type&&!a.def.hostile&&Math.hypot(a.position.x-o.position.x,a.position.z-o.position.z)<6&&(a.hurtTimer=Math.max(a.hurtTimer,.7));return o.hp<=0&&(o.def.drop!=null&&this.cb.onLoot?.(o.def.drop,o.def.dropCount||1),o.def.drop2&&this.cb.onLoot?.(o.def.drop2,o.def.drop2Count||1),this.cb.onKill?.(o.position.x,o.position.y+o.def.height*.5,o.position.z,o.def.body),o.dispose(),this.mobs.splice(this.mobs.indexOf(o),1)),o}nearestInfo(){return this.mobs.length}};var Ef=46,ml=4,gl=class{constructor(t,e,n){this.canvas=t,this.ctx=t.getContext("2d"),this.terrain=e,this.world=n,this.size=t.width,this.timer=0,this.image=this.ctx.createImageData(this.size,this.size),this.biomeColors={ocean:[78,132,168],beach:[216,200,150],plains:[128,170,92],forest:[78,122,62],desert:[214,184,116],snow:[222,234,244],mountain:[150,158,166],cherry:[222,154,178],river:[74,138,174],badlands:[176,106,68]}}sampleColor(t,e){let n=this.terrain.heightAt(Math.floor(t),Math.floor(e));if(n<Mt){let c=Math.min(1,(Mt-n)/14),h=74-c*40,u=138-c*54,d=176-c*40;return[h,u,d]}let s=this.terrain.biomeKeyAt(Math.floor(t),Math.floor(e)),r=this.biomeColors[s]||this.biomeColors.plains,a=.72+Math.max(0,Math.min(1,(n-Mt)/46))*.55-(n>Mt+34?.16:0),l=n>68?Math.min(.55,(n-68)*.03):0;return[r[0]*a*(1-l)+236*l,r[1]*a*(1-l)+242*l,r[2]*a*(1-l)+250*l]}render(t){let e=this.image.data,n=t.x,s=t.z,r=Ef*2/this.size;for(let a=0;a<this.size;a+=ml)for(let l=0;l<this.size;l+=ml){let c=n+(l-this.size/2)*r,h=s+(a-this.size/2)*r,u=this.sampleColor(c,h);for(let d=0;d<ml;d++)for(let f=0;f<ml;f++){let p=((a+d)*this.size+(l+f))*4;e[p]=u[0],e[p+1]=u[1],e[p+2]=u[2],e[p+3]=255}}let o=this.ctx;o.putImageData(this.image,0,0),o.strokeStyle="rgba(255,255,255,0.22)",o.lineWidth=1;for(let a of[.32,.64,.95])o.beginPath(),o.arc(this.size/2,this.size/2,this.size/2*a,0,Math.PI*2),o.stroke();o.strokeStyle="rgba(255,255,255,0.38)",o.beginPath(),o.moveTo(this.size/2,4),o.lineTo(this.size/2,this.size-4),o.moveTo(4,this.size/2),o.lineTo(this.size-4,this.size/2),o.stroke()}drawEntities(t,e,n){let s=this.ctx,r=this.size/2,o=this.size/(Ef*2);if(e)for(let a of e.mobs){let l=(a.position.x-t.x)*o,c=(a.position.z-t.z)*o;Math.hypot(l,c)>r-2||(s.beginPath(),s.fillStyle=a.def.hostile?"rgba(226, 84, 88, 0.95)":"rgba(246, 226, 132, 0.92)",s.arc(r+l,r+c,a.def.hostile?2.4:2,0,Math.PI*2),s.fill())}s.save(),s.translate(r,r),s.rotate(-n),s.beginPath(),s.moveTo(0,-7),s.lineTo(5.4,5.4),s.lineTo(0,2.6),s.lineTo(-5.4,5.4),s.closePath(),s.fillStyle="rgba(255, 255, 255, 0.97)",s.strokeStyle="rgba(36, 86, 140, 0.9)",s.lineWidth=1.4,s.fill(),s.stroke(),s.restore()}update(t,e,n,s,r){this.timer-=t,!(this.timer>0)&&(this.timer=.45,this.render(e.position),this.drawEntities(e.position,n,s),this.label&&(this.label.textContent=`${r||"\u672A\u77E5"} \xB7 ${Math.floor(e.position.y)}m`))}};var Yi={clear:{cloud:.42,fog:0,dark:0,wet:0,label:"\u6674\u6717",min:140,max:260},cloudy:{cloud:.78,fog:.0025,dark:.14,wet:0,label:"\u591A\u4E91",min:90,max:170},fog:{cloud:.88,fog:.034,dark:.2,wet:0,label:"\u6D53\u96FE",min:50,max:95},rain:{cloud:.94,fog:.0075,dark:.32,wet:1,label:"\u964D\u96E8",min:70,max:140},storm:{cloud:1,fog:.016,dark:.52,wet:1,label:"\u96F7\u66B4",min:55,max:110}},Tf={clear:[["cloudy",.56],["clear",.32],["fog",.12]],cloudy:[["clear",.3],["rain",.44],["fog",.14],["cloudy",.12]],fog:[["cloudy",.52],["clear",.28],["fog",.2]],rain:[["cloudy",.36],["storm",.34],["rain",.3]],storm:[["rain",.6],["cloudy",.4]]},wh=1900,Eh=2600,Be=27;function O1(){let i=document.createElement("canvas");i.width=i.height=32;let t=i.getContext("2d"),e=t.createRadialGradient(16,16,0,16,16,15);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(245,250,255,0.85)"),e.addColorStop(1,"rgba(230,242,255,0)"),t.fillStyle=e,t.fillRect(0,0,32,32);let n=new qn(i);return n.colorSpace=Se,n}function mn(i,t){return i+Math.random()*(t-i)}var _l=class{constructor(t,{onThunder:e}={}){this.onThunder=e||null,this.state="clear",this.timer=mn(Yi.clear.min,Yi.clear.max),this.forced=!1,this.forcedKind=null,this.wet=0,this.cloud=Yi.clear.cloud,this.fog=0,this.dark=0,this.flash=0,this.strikeTimer=0,this.intensity=0,this.kind="rain",this.label="\u6674\u6717",this.wind=2,this._lightFade=1,this.rainDrops=[];let n=new Float32Array(wh*6);for(let l=0;l<wh;l++)this.rainDrops.push({x:mn(-Be,Be),z:mn(-Be,Be),y:mn(-14,20),len:mn(.45,.95),speed:mn(26,38)});let s=new we;s.setAttribute("position",new Ge(n,3)),s.attributes.position.setUsage(Ar),this.rainMat=new hs({color:12178664,transparent:!0,opacity:0,depthWrite:!1,fog:!0}),this.rain=new Ps(s,this.rainMat),this.rain.frustumCulled=!1,this.rain.visible=!1,this.rain.renderOrder=4,t.add(this.rain),this.snowData=[];let r=new Float32Array(Eh*3);for(let l=0;l<Eh;l++){let c=0,h=0;do c=mn(-Be,Be),h=mn(-Be,Be);while(c*c+h*h<30);this.snowData.push({x:c,z:h,y:mn(-12,20),speed:mn(1.4,2.9),phase:Math.random()*6.28,sway:mn(.5,1.6)})}let o=new we;o.setAttribute("position",new Ge(r,3)),o.attributes.position.setUsage(Ar),this.snowMat=new oo({color:15923199,size:.15,map:O1(),transparent:!0,opacity:0,depthWrite:!1,sizeAttenuation:!0,alphaTest:.02,fog:!0}),this.snow=new wr(o,this.snowMat),this.snow.frustumCulled=!1,this.snow.visible=!1,this.snow.renderOrder=4,t.add(this.snow),this.boltSegments=78;let a=new we;a.setAttribute("position",new Ge(new Float32Array(this.boltSegments*6),3)),a.attributes.position.setUsage(Ar),this.boltMat=new hs({color:15267071,transparent:!0,opacity:0,depthWrite:!1,fog:!1,blending:kn}),this.bolt=new Ps(a,this.boltMat),this.bolt.frustumCulled=!1,this.bolt.visible=!1,this.bolt.renderOrder=3,t.add(this.bolt),this.boltTimer=0,this.boltPending=!1,this.dust=0}pickNext(){let t=Tf[this.state]||Tf.clear,e=Math.random();for(let[n,s]of t)if(e-=s,e<=0)return n;return t[0][0]}setState(t,e=!1){if(Yi[t]&&(this.state=t,this.timer=mn(Yi[t].min,Yi[t].max),t==="storm"&&(this.strikeTimer=mn(1.5,4)),e)){let n=Yi[t];this.wet=n.wet,this.cloud=n.cloud,this.fog=n.fog,this.dark=n.dark}}setWeather(t,e=!1){Yi[t]&&(this.forced=e,this.forcedKind=null,this.setState(t,!0))}setSnow(t=!1){this.setWeather("rain",t),this.forcedKind="snow"}strike(){this.flash=1,this.boltPending=!0,this.onThunder&&this.onThunder()}_placeBolt(t,e){let n=24+Math.random()*26,s=new L;t.getWorldDirection(s);let r=Math.atan2(s.z,s.x)+(Math.random()-.5)*.9,o=t.position.x+Math.cos(r)*n,a=t.position.z+Math.sin(r)*n,l=e.heightAt(Math.floor(o),Math.floor(a)),c=t.position.y+52+Math.random()*18,h=this.boltSegments,u=this.bolt.geometry.attributes.position.array;for(let d=0;d<3;d++){let f=(d-1)*.42+(Math.random()-.5)*.2,p=(d-1)*.42+(Math.random()-.5)*.2,y=o+f,g=c,m=a+p;for(let v=0;v<h/3;v++){let _=(v+1)/(h/3),x=c-(c-l)*_,b=(1-_)*2.4,S=o+f+(Math.random()-.5)*b,A=a+p+(Math.random()-.5)*b,U=(d*(h/3)+v)*6;u[U]=y,u[U+1]=g,u[U+2]=m,u[U+3]=S,u[U+4]=x,u[U+5]=A,y=S,g=x,m=A}}this.bolt.geometry.attributes.position.needsUpdate=!0,this.boltMat.opacity=1.15,this.bolt.visible=!0,this.bolt.position.set(0,0,0)}update(t,e,n,{cloudsOn:s=!0,night:r=0,playing:o=!0}={}){this.forced||(this.timer-=t,this.timer<=0&&this.setState(this.pickNext()));let a=Yi[this.state],l=Math.min(1,t*.3);this.wet+=(a.wet-this.wet)*Math.min(1,t*.42),this.cloud+=(a.cloud-this.cloud)*l,this.fog+=(a.fog-this.fog)*l,this.dark+=(a.dark-this.dark)*l,this.wet=Math.max(0,Math.min(1,this.wet)),this.state==="storm"&&this.wet>.55&&(this.strikeTimer-=t,this.strikeTimer<=0&&(this.strike(),this.strikeTimer=mn(5,12))),this.flash=Math.max(0,this.flash-t*5.6),this.boltPending&&(this.boltPending=!1,this._placeBolt(e,n)),this.bolt.visible&&(this.boltMat.opacity-=t*7.5,this.boltMat.opacity<=.02&&(this.bolt.visible=!1,this.boltMat.opacity=0));let c=e.position.x,h=e.position.z,u=n.biomeKeyAt(Math.floor(c),Math.floor(h)),d=n.temperatureAt(Math.floor(c),Math.floor(h)),f=e.position.y>74;this.kind=this.forcedKind||(u==="snow"||u==="mountain"&&d<-.12||f&&d<-.2?"snow":"rain");let p=this.wet;this.intensity=p,this.wind=2.2+this.dark*4,this._lightFade=1-r*.55;let y=this.kind==="rain"&&p>.02,g=this.kind==="snow"&&p>.02;return this.rain.visible=y,this.snow.visible=g,y&&(this.rainMat.opacity=.56*p*(.55+this._lightFade*.45),this._updateRain(t,e)),g&&(this.snowMat.opacity=Math.min(1,.9*p)*(.62+this._lightFade*.38),this._updateSnow(t,e)),this.label=p>.12?this.kind==="snow"?"\u964D\u96EA":this.state==="storm"?"\u96F7\u66B4":"\u964D\u96E8":a.label,this.dust=u==="desert"&&p>.3?(p-.3)/.7:0,this.dust>.4&&this.kind==="rain"&&(this.label="\u6C99\u66B4"),{label:this.label,wet:p,kind:this.kind,cloud:s?Math.max(this.cloud,0):0,fog:this.fog+this.dust*.011,dust:this.dust,dark:this.dark,flash:this.flash}}_updateRain(t,e){let n=this.rain.geometry.attributes.position.array,s=this.wind;for(let r=0;r<wh;r++){let o=this.rainDrops[r];o.y-=o.speed*t,o.x+=s*t,o.y<-14&&(o.y+=34,o.x=mn(-Be,Be),o.z=mn(-Be,Be)),o.x>Be?o.x-=Be*2:o.x<-Be&&(o.x+=Be*2);let a=r*6,l=s/o.speed*o.len;n[a]=o.x,n[a+1]=o.y,n[a+2]=o.z,n[a+3]=o.x-l,n[a+4]=o.y+o.len,n[a+5]=o.z}this.rain.geometry.attributes.position.needsUpdate=!0,this.rain.position.copy(e.position)}_updateSnow(t,e){let n=this.snow.geometry.attributes.position.array,s=this.wind*.35,r=performance.now()*.001;for(let o=0;o<Eh;o++){let a=this.snowData[o];if(a.y-=a.speed*t,a.x+=(Math.sin(r*.8+a.phase)*a.sway+s)*t,a.y<-12){a.y+=32;do a.x=mn(-Be,Be),a.z=mn(-Be,Be);while(a.x*a.x+a.z*a.z<30)}a.x>Be?a.x-=Be*2:a.x<-Be&&(a.x+=Be*2);let l=o*3;n[l]=a.x,n[l+1]=a.y,n[l+2]=a.z+Math.sin(r*.5+a.phase)*.4}this.snow.geometry.attributes.position.needsUpdate=!0,this.snow.position.copy(e.position)}};var Fh=document.getElementById("game-canvas"),Je=new ro({canvas:Fh,antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance"});Je.setSize(window.innerWidth,window.innerHeight,!1);Je.outputColorSpace=Se;Je.toneMapping=wi;Je.shadowMap.enabled=!0;Je.shadowMap.type=eh;Je.shadowMap.autoUpdate=!0;var ge=new Sr;ge.fog=new Sa(10335436,.0048);var Zt=new cn(75,window.innerWidth/window.innerHeight,.06,1600);Zt.rotation.order="YXZ";ge.add(Zt);var oi=of(),Al=mf(oi),zh=Math.min(8,Je.capabilities.getMaxAnisotropy());oi.albedo.anisotropy=zh;oi.normal.anisotropy=zh;oi.surface.anisotropy=zh;var _n=lf(),Fe=new qa(20261130),Ie=Fe.findSpawn();Fe.planVillage(Ie.x,Ie.z);var de=new ll,_e=null,nt=null,ai=null,Rn=null,me=null,Br=null,Rl=null,Pi=null,Fr=null,je=null,So=null,sn=null,Ki=null,Un=null,ue=null,ms=null,Ae=null,gn=null,Hh=null,vi=null,Sl=null,xi=null,Ze={label:"\u6674\u6717",wet:0,kind:"rain",cloud:0,fog:0,dust:0,dark:0,flash:0},bl=null,Yn=20,Ii=20,ri=20,Fs=20,Th=0,yl=0,Le="survival",wl=0,Us=0,B1=!1,Mo=0,Ah=!1,Rh=0,Vf=!1,fs=null,Oh=[],Vh="voxel-aurora-save-v2",bo=new Set,An=si[3],We={x:Ie.x,y:Mt+6,z:Ie.z},zs=0,Pt="loading",ze=.71,yn=0,Te=0,$i=0,ks="",vl=0,Gf=0,Bh=!1,yi=0,xl=0,ps=300,Ch=300,Ml=0,Li=!0,Af=-100,Rf=0,Cf=0,Ph=60,Pf=performance.now(),vo=0,Ci=0,Lf=0,ie=null,Lh="",Os=new L,Bs=new L,F1=new L,If=new L,ds=new L(0,1,0),Ih=new L(0,-1,0),z1=new pt(.46,.52,.58),H1=new pt(.8,.66,.46),Df=-1,Nf=document.getElementById("weather-flash"),K=new rl(oi,{onPlay:()=>np(),onResume:()=>sx(),onRespawn:()=>rx(),onTitle:()=>{K.fadeOut(()=>window.location.reload())},onRenew:()=>tx(),onSelectBlock:i=>Gh(i),onDistance:i=>{_e&&_e.setRadius(i)},onTime:i=>{ze=i,Li=!0},onFov:i=>{Zt.fov=i,Zt.updateProjectionMatrix()},onSensitivity:i=>{de.sensitivity=i},onQuality:i=>sp(i),onMode:i=>qh(i),onToggle:(i,t)=>{i==="clouds"&&(_n.uCloudCover.value=t?.62:0,Rn&&(Rn.uniforms.uCloud.value=t?.62:0)),i==="weather"&&vi&&(t?vi.forced=!1:vi.setWeather("clear",!0)),i==="water"&&_e&&_e.setWaterVisible(t),i==="hand"&&vn(),i==="audio"&&Ae&&Ae.setEnabled(t),i==="save"&&t&&Gr()}});An=si[K.settings.quality];ze=K.settings.time;Le=K.settings.mode==="creative"?"creative":"survival";de.sensitivity=K.settings.sensitivity;Zt.fov=K.settings.fov;Zt.updateProjectionMatrix();try{let i=new URLSearchParams(window.location.search);if(i.has("q")){let e=Number(i.get("q"));e>=0&&e<si.length&&(K.settings.quality=e)}if(i.has("dist")){let e=Number(i.get("dist"));e>=3&&e<=8&&(K.settings.distance=e)}if(i.has("time")){let e=Number(i.get("time"));e>=0&&e<=1&&(K.settings.time=e)}let t=i.get("weather");t&&["clear","cloudy","fog","rain","storm","snow"].includes(t)&&(bl=t),K.syncAll(),An=si[K.settings.quality],ze=K.settings.time}catch{}Rn=new $a;ge.add(Rn.mesh);me=new ka(16773853,3);me.castShadow=!0;me.shadow.mapSize.set(An.shadowMap,An.shadowMap);me.shadow.camera.near=.5;me.shadow.camera.far=320;me.shadow.camera.left=-44;me.shadow.camera.right=44;me.shadow.camera.top=44;me.shadow.camera.bottom=-44;me.shadow.bias=-4e-4;me.shadow.normalBias=.045;me.shadow.radius=2.5;me.shadow.camera.updateProjectionMatrix();ge.add(me);ge.add(me.target);Br=new Ia(10339583,4864295,.4);ge.add(Br);Rl=new Ua(10466512,.04);ge.add(Rl);var wo=cf(oi,_n);wo.water=hf(_n);_n.uCloudCover.value=K.settings.clouds?.62:0;Rn.uniforms.uCloud.value=_n.uCloudCover.value;_e=new Ya(ge,Fe,oi,wo,{...An,renderDistance:K.settings.distance});_e.setWaterVisible(K.settings.water);nt=new cl(_e);nt.setPosition(Ie.x,Fe.heightAt(Math.floor(Ie.x),Math.floor(Ie.z))+2,Ie.z);nt.yaw=0;zs=G1();nt.yaw=zs;nt.pitch=.02;Le==="creative"&&(nt.flying=!0);Pi=new hl(ge,160);Fr=new ul(ge,new L(Ie.x,nt.position.y,Ie.z),300,46);Ae=new fl;Ae.setEnabled(K.settings.audio);ue=new nl(36);_f.forEach((i,t)=>{i&&ue.set(t,{...i})});K.setIcons(Al);K.bindInventory(ue);K.setHealth(Yn,Ii);K.setHunger(ri,Fs);K.setMode(Le);ms=new dl(ue,Al,{onChange:()=>{K.renderHotbar(Te),vn(),Vn()},onCraft:()=>Ae.craft(),onClose:()=>Tl()});gn=new pl(ge,_e,{audio:Ae,biomeAt:(i,t)=>Fe.biomeKeyAt(Math.floor(i),Math.floor(t)),onExplode:(i,t,e,n)=>tp(i,t,e,n),onPlayerDamage:(i,t)=>Hr(i,!1,t),onBurn:(i,t,e)=>{Pi.spawn(i-.5,t,e-.5,2762532,1),Math.random()<.45&&Pi.spawn(i-.5,t+.2,e-.5,16747066,1)},onKill:(i,t,e,n)=>Pi.spawn(i-.5,t-.5,e-.5,n||9062986,10),onLoot:(i,t)=>{ue.add(i,t)===0?(Ae.pickup(),K.toast(`\u83B7\u5F97 ${ve(i)?.name||"\u7269\u54C1"}${t>1?` \xD7 ${t}`:""}`)):K.toast("\u80CC\u5305\u5DF2\u6EE1\uFF0C\u6389\u843D\u7269\u6D88\u5931\u4E86"),K.renderHotbar(Te),Vn()}});for(let i=0;i<8;i++){let t=new Na(16756838,0,9,2);t.visible=!1,ge.add(t),Oh.push(t)}var V1=(()=>{let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,31);e.addColorStop(0,"rgba(255, 226, 168, 0.95)"),e.addColorStop(.4,"rgba(255, 186, 96, 0.45)"),e.addColorStop(1,"rgba(255, 150, 60, 0)"),t.fillStyle=e,t.fillRect(0,0,64,64);let n=new qn(i);return n.colorSpace=Se,n})(),El=[];for(let i=0;i<14;i++){let t=new Cs(new cs({map:V1,color:16761978,transparent:!0,opacity:0,depthWrite:!1,blending:kn}));t.scale.set(3.6,3.6,1),t.visible=!1,ge.add(t),El.push(t)}var Dh=0;vi=new _l(ge,{onThunder:()=>{Ae&&Ae.thunder()}});bl==="snow"?vi.setSnow(!0):bl&&vi.setWeather(bl,!0);vx();Hh=new gl(document.getElementById("minimap-canvas"),Fe,_e);Hh.label=document.getElementById("mm-label");Sl=Sf(ge,{origin:{x:Ie.x,z:Ie.z},yaw:zs,terrain:Fe,seaLevel:Mt});var Zi=new Ps(new Ca(new jn(1.004,1.004,1.004)),new hs({color:16773330,transparent:!0,opacity:.6}));Zi.visible=!1;ge.add(Zi);So=new $e({map:oi.albedo,normalMap:oi.normal,roughnessMap:oi.surface,roughness:1,metalness:0,envMapIntensity:1,alphaTest:.42,side:hn,fog:!1,emissive:16777215,emissiveMap:oi.albedo,emissiveIntensity:.22});So.normalScale.set(.8,.8);So.depthTest=!1;So.depthWrite=!1;var zr=new Sn;Zt.add(zr);Ki=new di({transparent:!0,alphaTest:.06,depthTest:!1,depthWrite:!1,fog:!1});sn=new Xt(new Rs(.22,.22),Ki);sn.position.set(.55,-.46,-.8);sn.rotation.set(.08,-.35,.05);sn.renderOrder=51;sn.visible=!1;zr.add(sn);function vn(){if(!zr)return;let i=ue?ue.get(Te):null,t=i?ve(i.id):null,e=K.settings.hand&&Pt==="playing";if(je&&(zr.remove(je),je.geometry.dispose(),je=null),t&&t.isBlock){Un&&(Un.dispose(),Un=null),Ki.map=null,Ki.needsUpdate=!0;let n=Ee[t.block];je=new Xt(uf(n,oi),So),je.scale.setScalar(.195),je.position.set(.58,-.46,-.82),je.rotation.set(.14,-.72,.12),je.renderOrder=50,je.visible=e,zr.add(je),sn.visible=!1}else if(t){let n=Al.get(t.id);Un&&Un.dispose(),Un=n?.canvas?new qn(n.canvas):null,Un&&(Un.colorSpace=Se,Un.magFilter=Ye,Un.minFilter=Ye),Ki.map=Un,Ki.needsUpdate=!0,sn.visible=e&&!!Un}else Un&&(Un.dispose(),Un=null),Ki.map=null,Ki.needsUpdate=!0,sn.visible=!1}vn();ai=new ja(Je,ge,Zt);xi=new tl(Je,Mt);xi.setSize(window.innerWidth,window.innerHeight,Je.getPixelRatio());wo.water.uniforms.uReflectMap.value=xi.texture;sp(K.settings.quality,!0);ai.setSize(window.innerWidth,window.innerHeight,Je.getPixelRatio());_n.uPixelScale.value=Je.getPixelRatio();de.onMouseMove=(i,t)=>{if(Pt!=="playing")return;let e=.0022*de.sensitivity;nt.yaw-=i*e,nt.pitch-=t*e,nt.pitch=ei(nt.pitch,-1.545,1.545)};de.onLockChange=i=>{Pt==="inventory"||Pt==="dead"||Pt==="dialog"||(i?(Pt==="paused"||Pt==="menu")&&Yh():Pt==="playing"&&ip())};de.onKeyDown=(i,t)=>{if(i==="KeyE"){if(Pt==="playing"){Wh();return}if(Pt==="inventory"){Tl();return}}if(i==="Escape"&&Pt==="inventory"){Tl();return}if(i==="Escape"&&Pt==="dialog"){Xf();return}if(Pt==="playing"||Pt==="paused"){if(i==="KeyH"&&K.toggleTip(),i==="KeyF"&&Pt==="playing"&&(Le!=="creative"?K.toast("\u751F\u5B58\u6A21\u5F0F\u4E0D\u80FD\u98DE\u884C"):(nt.flying=!nt.flying,nt.velocity.y=0,K.toast(nt.flying?"\u98DE\u884C\u6A21\u5F0F \xB7 \u5DF2\u5F00\u542F":"\u98DE\u884C\u6A21\u5F0F \xB7 \u5DF2\u5173\u95ED"))),i==="BracketLeft"&&(ze=(ze+.985)%1,Li=!0),i==="BracketRight"&&(ze=(ze+.015)%1,Li=!0),i.startsWith("Digit")){let e=Number(i.slice(5))-1;e>=0&&e<9&&Gh(e)}i==="Escape"&&Pt==="playing"&&!de.locked&&ip()}};de.onWheel=i=>{Pt==="playing"&&Gh((Te+i+9)%9)};Fh.addEventListener("click",()=>{Pt==="playing"&&!de.locked&&Vr()});document.addEventListener("mousedown",i=>{i.button===1&&(Pt!=="playing"||!de.locked||(i.preventDefault(),ex()))});window.addEventListener("resize",rp);rp();function Vr(){try{let i=Fh.requestPointerLock?.();i&&typeof i.catch=="function"&&i.catch(()=>{})}catch{}}function G1(){let i={yaw:0,score:-1/0},t=Fe.heightAt(Math.floor(Ie.x),Math.floor(Ie.z));for(let e=0;e<24;e++){let n=e/24*Math.PI*2,s=0,r=0;for(let a of[16,28,40,56,72]){let l=Math.floor(Ie.x+Math.cos(n)*a),c=Math.floor(Ie.z+Math.sin(n)*a),h=Fe.heightAt(l,c);h<Mt&&(s+=1),h>Mt+14&&(r+=(h-Mt)*.02)}let o=r*1.8+(s>0?.6:0)-Math.abs(s-1)*.12;o>i.score&&(i={yaw:Math.atan2(-Math.cos(n),-Math.sin(n)),score:o})}return i.yaw}function Gh(i){Te=(i%9+9)%9,K.setSelected(Te),vn()}function Wh(){if(Pt==="playing"){Pt="inventory",de.keys.clear(),de.mouseLeft=!1,de.mouseRight=!1,ms.setMode(Le),K.showInventory(),ms.show(),Zi&&(Zi.visible=!1);try{document.exitPointerLock?.()}catch{}}}function Tl(){if(Pt!=="inventory")return;ms.collectLeftovers().length&&K.toast("\u80CC\u5305\u5DF2\u6EE1\uFF0C\u90E8\u5206\u6750\u6599\u9057\u5931\u4E86"),ms.hide(),K.hideInventory(),Pt="playing",K.renderHotbar(Te),vn(),Vn(),Vr()}var kf={common:[{id:R.apple,min:1,max:3,w:16},{id:R.coal,min:2,max:6,w:18},{id:R.stick,min:2,max:5,w:12},{id:fe(36),min:1,max:4,w:10},{id:R.ironIngot,min:1,max:2,w:12},{id:R.leather,min:1,max:2,w:8},{id:R.emerald,min:1,max:1,w:9},{id:R.cookedPorkchop,min:1,max:2,w:8},{id:R.goldIngot,min:1,max:1,w:4}],village:[{id:R.emerald,min:2,max:4,w:18},{id:R.ironIngot,min:2,max:4,w:16},{id:R.goldIngot,min:1,max:3,w:12},{id:R.lapis,min:1,max:3,w:10},{id:R.diamond,min:1,max:1,w:8},{id:R.cookedPorkchop,min:2,max:3,w:10},{id:fe(70),min:1,max:2,w:8},{id:R.apple,min:2,max:4,w:10},{id:fe(59),min:1,max:1,w:3}],igloo:[{id:R.leather,min:2,max:4,w:18},{id:R.ironIngot,min:1,max:3,w:14},{id:R.emerald,min:2,max:3,w:14},{id:R.cookedMutton,min:2,max:3,w:12},{id:R.diamond,min:1,max:1,w:8},{id:fe(89),min:2,max:6,w:10},{id:R.bone,min:1,max:3,w:8},{id:R.goldIngot,min:1,max:2,w:6}],outpost:[{id:R.lapis,min:2,max:4,w:16},{id:R.goldIngot,min:2,max:4,w:16},{id:R.emerald,min:2,max:4,w:14},{id:R.ironIngot,min:2,max:5,w:12},{id:R.diamond,min:1,max:2,w:8},{id:fe(62),min:2,max:6,w:10},{id:R.cookedMutton,min:2,max:3,w:8},{id:fe(55),min:1,max:1,w:3}]},Nh=[{pay:{id:R.coal,count:6},get:{id:R.emerald,count:1}},{pay:{id:R.emerald,count:8},get:{id:R.diamond,count:1}},{pay:{id:R.stick,count:12},get:{id:R.ironIngot,count:2}},{pay:{id:R.emerald,count:3},get:{id:R.cookedPorkchop,count:3}},{pay:{id:R.ironIngot,count:3},get:{id:R.goldIngot,count:1}},{pay:{id:R.lapis,count:4},get:{id:R.emerald,count:2}}],On={screen:document.getElementById("village-screen"),kicker:document.getElementById("village-kicker"),title:document.getElementById("village-title"),sub:document.getElementById("village-sub"),body:document.getElementById("village-body"),foot:document.getElementById("village-foot")};document.getElementById("village-close")?.addEventListener("click",()=>Xf());function Wf(){if(Pt!=="playing")return!1;Pt="dialog",de.keys.clear(),de.mouseLeft=!1,de.mouseRight=!1,Zi&&(Zi.visible=!1);try{document.exitPointerLock?.()}catch{}return On.screen.classList.remove("hidden"),!0}function Xf(){Pt==="dialog"&&(On.screen.classList.add("hidden"),On.body.innerHTML="",Pt="playing",K.renderHotbar(Te),vn(),Vn(),Vr())}function qf(i){return Al.get(i)?.url||""}function W1(i,t){let e=document.createElement("div");e.className="village-item";let n=document.createElement("img");n.alt="",n.src=qf(i);let s=document.createElement("span");s.className="vg-name",s.textContent=ve(i)?.name||"\u7269\u54C1";let r=document.createElement("span");return r.className="vg-count",r.textContent=`\xD7${t}`,e.append(n,s,r),e}function Uf(i){let t=document.createElement("div");t.className="trade-side";let e=document.createElement("img");e.alt="",e.src=qf(i.id);let n=document.createElement("div"),s=document.createElement("div");s.className="t-name",s.textContent=ve(i.id)?.name||"\u7269\u54C1";let r=document.createElement("div");return r.className="t-count",r.textContent=`${i.count} \u4E2A`,n.append(s,r),t.append(e,n),t}function X1(i){let t=kf[i]||kf.common,e=t.reduce((r,o)=>r+o.w,0),n=2+Math.floor(Math.random()*2),s=new Map;for(let r=0;r<n;r++){let o=Math.random()*e,a=t[t.length-1];for(let c of t)if(o-=c.w,o<=0){a=c;break}let l=a.min+Math.floor(Math.random()*(a.max-a.min+1));s.set(a.id,(s.get(a.id)||0)+l)}return[...s.entries()].map(([r,o])=>({id:r,count:o}))}var q1={common:"\u6751\u5E84\u6728\u7BB1",village:"\u6751\u5E84\u5B9D\u7BB1",igloo:"\u96EA\u5C4B\u50A8\u85CF",outpost:"\u54E8\u7AD9\u8865\u7ED9"};function Yf(i,t){if(bo.has(i)){K.toast("\u7BB1\u5E95\u53EA\u5269\u7070\u5C18 \xB7 \u5DF2\u7ECF\u641C\u522E\u8FC7\u4E86"),yi=1;return}let e=X1(t);bo.add(i);let n=0;for(let r of e)ue.add(r.id,r.count)>0&&n++;if(Ae.pickup(),K.renderHotbar(Te),vn(),Vn(),yi=1,!Wf())return;On.kicker.textContent="VILLAGE CACHE",On.title.textContent=q1[t]||"\u6751\u5E84\u5B9D\u7BB1",On.sub.textContent=n?"\u7BB1\u5B50\u91CC\u585E\u6EE1\u4E86\u65C5\u4EBA\u7559\u4E0B\u7684\u7269\u8D44\u2014\u2014\u80CC\u5305\u592A\u6EE1\uFF0C\u6709\u51E0\u6837\u53EA\u80FD\u7559\u5728\u539F\u5730\u3002":"\u7BB1\u5B50\u91CC\u585E\u6EE1\u4E86\u65C5\u4EBA\u7559\u4E0B\u7684\u7269\u8D44\uFF0C\u4F60\u5168\u90E8\u6536\u8FDB\u4E86\u80CC\u5305\u3002",On.body.innerHTML="";let s=document.createElement("div");s.className="village-loot";for(let r of e)s.append(W1(r.id,r.count));On.body.append(s),On.foot.textContent="ESC \u5173\u95ED \xB7 \u6BCF\u4E2A\u7BB1\u5B50\u53EA\u80FD\u641C\u522E\u4E00\u6B21"}function Y1(i){let e=Math.abs(Math.floor(i.position.x*31+i.position.z*17))%Nh.length;return[0,1,2].map(n=>Nh[(e+n*2)%Nh.length])}function $f(i){On.kicker.textContent="VILLAGER TRADE",On.title.textContent="\u6751\u6C11\u4EA4\u6613",On.sub.textContent="\u6751\u6C11\u628A\u8D27\u7269\u644A\u5728\u5E03\u4E0A\uFF0C\u7B49\u4F60\u5F00\u53E3\u3002\u7528\u91C7\u96C6\u6765\u7684\u6750\u6599\u6362\u53D6\u7A00\u7F55\u7269\u8D44\u3002",On.body.innerHTML="";for(let t of Y1(i)){let e=document.createElement("div");e.className="trade-row";let n=document.createElement("span");n.className="trade-arrow",n.textContent="\u203A",e.append(Uf(t.pay),n,Uf(t.get));let s=document.createElement("button");s.className="btn primary",s.textContent="\u4EA4\u6613",s.disabled=!ue.has(t.pay.id,t.pay.count),s.addEventListener("click",()=>$1(t,i)),e.append(s),On.body.append(e)}On.foot.textContent="ESC \u5173\u95ED \xB7 \u79FB\u52A8\u7AEF\u53EF\u76F4\u63A5\u70B9\u6309\u4EA4\u6613"}function $1(i,t){if(!ue.has(i.pay.id,i.pay.count)){K.toast("\u6750\u6599\u4E0D\u8DB3");return}ue.remove(i.pay.id,i.pay.count),ue.add(i.get.id,i.get.count)>0&&K.toast("\u80CC\u5305\u5DF2\u6EE1\uFF0C\u90E8\u5206\u8D27\u7269\u6CA1\u80FD\u5E26\u8D70"),Ae.craft(),K.toast(`\u4EA4\u6613\u8FBE\u6210 \xB7 ${ve(i.get.id)?.name||"\u7269\u54C1"} \xD7 ${i.get.count}`),K.renderHotbar(Te),vn(),Vn(),$f(t)}function Kf(i){Wf()&&$f(i)}function K1(i){if(Dh-=i,Dh>0)return;Dh=.45;let t=Rn.uniforms.uNight.value,e=null,n=92;for(let r of Fe.structureSites){if(!r.lamps||!r.lamps.length)continue;let o=Math.hypot(r.x-nt.position.x,r.z-nt.position.z);o<n&&(n=o,e=r)}let s=!!e&&t>.18;for(let r=0;r<El.length;r++){let o=El[r];if(!s||r>=e.lamps.length){o.visible=!1;continue}let a=e.lamps[r],l=.84+Math.sin(yn*7.5+r*1.7)*.1+Math.sin(yn*19.3+r)*.06;o.visible=!0,o.position.set(a.x,a.y,a.z),o.scale.setScalar(3.1+l*.9),o.material.opacity=Math.min(1,t*1.3)*.58*l*(1-n/150)}}var Or={root:document.getElementById("raid-banner"),wave:document.getElementById("raid-wave"),count:document.getElementById("raid-count")},zt={active:!1,wave:0,total:3,site:null,nextWave:0,triggerTimer:0,fleeTimer:0,cooldown:0,nightDone:!1};function Zf(i=44){let t=null,e=i;for(let n of Fe.structureSites){if(n.kind!=="village"&&n.kind!=="igloo"&&n.kind!=="outpost")continue;let s=Math.hypot(n.x-nt.position.x,n.z-nt.position.z);s<e&&(e=s,t=n)}return t}function Z1(){Or.root?.classList.remove("hidden")}function Xh(){Or.root?.classList.add("hidden")}function Jf(i){Or.wave&&(Or.wave.textContent=`\u7B2C ${zt.wave} / ${zt.total} \u6CE2`),Or.count&&(Or.count.textContent=`\u5269\u4F59 ${i}`)}function Qf(i){zt.wave=i;let t=zt.site,e=2+i,n=0;for(let s=0;s<e;s++){let r=Math.random()*Math.PI*2,o=11+Math.random()*9,a=Math.floor(t.x+Math.cos(r)*o),l=Math.floor(t.z+Math.sin(r)*o),c=_e.getSurfaceY(a,l);if(c<0||c<=Mt)continue;let h=i>=2&&s%4===0?"creeper":s%3===0?"skeleton":"zombie",u=gn.spawn(h,{x:a+.5,y:c+1.02,z:l+.5});u.raid=!0,u.hp=Math.round(u.hp*1.35),u.maxHp=u.hp,n++}zt.nextWave=6,Jf(n),K.toast(`\u7B2C ${i} \u6CE2 \xB7 ${n} \u540D\u88AD\u51FB\u8005\u903C\u8FD1\u6751\u5E84`,3e3),Ae.zombie?.()}function jf(i=Zf(48)){return!i||zt.active?!1:(zt.active=!0,zt.wave=1,zt.site=i,zt.fleeTimer=0,zt.nightDone=!0,Z1(),Qf(1),K.toast("\u6751\u5E84\u88AD\u51FB \xB7 \u5B88\u4F4F\u6751\u6C11\uFF01",3400),!0)}function Of(i,t=90){Xh(),gn.clearRaid(),zt.active=!1,zt.site=null,zt.cooldown=t,i&&K.toast(i,3200)}function J1(){Xh(),zt.active=!1,zt.site=null,zt.cooldown=150,ue.add(R.emerald,8)===0?(K.toast("\u88AD\u51FB\u5DF2\u88AB\u51FB\u9000 \xB7 \u6751\u6C11\u5949\u4E0A 8 \u679A\u7EFF\u5B9D\u77F3",4200),Ae.chime?.()):K.toast("\u88AD\u51FB\u5DF2\u88AB\u51FB\u9000 \xB7 \u80CC\u5305\u5DF2\u6EE1\uFF0C\u5956\u52B1\u6563\u843D\u5728\u5730",4200),Vn()}function Q1(i){if(!(ze<.23||ze>.79)){zt.nightDone=!1,zt.active&&Of("\u5929\u4EAE\u4E86\uFF0C\u88AD\u51FB\u8005\u9000\u53BB",60);return}if(zt.active){let e=gn.mobs.filter(s=>s.raid).length;Jf(e);let n=Math.hypot(nt.position.x-zt.site.x,nt.position.z-zt.site.z);if(zt.fleeTimer=n>70?zt.fleeTimer+i:0,zt.fleeTimer>10){Of("\u4F60\u79BB\u5F00\u4E86\u6751\u5E84\uFF0C\u88AD\u51FB\u8005\u6563\u53BB");return}e===0&&(zt.wave>=zt.total?J1():(zt.nextWave-=i,zt.nextWave<=0&&Qf(zt.wave+1)));return}zt.cooldown=Math.max(0,zt.cooldown-i),!(zt.nightDone||zt.cooldown>0)&&(zt.triggerTimer+=i,!(zt.triggerTimer<7)&&(zt.triggerTimer=0,Zf(40)&&Math.random()<.4&&jf()))}function Hs(i){Yn=ei(i,0,Ii),K.setHealth(Yn,Ii)}function Vs(i){ri=ei(i,0,Fs),K.setHunger(ri,Fs)}function qh(i){Le=i==="creative"?"creative":"survival",K.settings.mode!==Le&&K.setMode(Le),ms&&ms.setMode(Le),nt&&(nt.flying=Le==="creative",nt.velocity.y=0,nt.pendingFallDamage=0,nt.fallStart=null),Le==="creative"&&Vs(Fs),Pt==="playing"&&K.toast(Le==="creative"?"\u521B\u9020\u6A21\u5F0F \xB7 \u98DE\u884C / \u65E0\u9650\u65B9\u5757 / \u79D2\u7834":"\u751F\u5B58\u6A21\u5F0F \xB7 \u751F\u547D\u4E0E\u9965\u997F",2600)}function Hr(i,t=!1,e=null){if(!(Pt!=="playing"||Le==="creative")&&!(!t&&wl>0)){if(wl=.55,Us=0,Hs(Yn-i),K.flashHurt(),Ae.hurt(),e&&Number.isFinite(e.x)){let n=nt.position.x-e.x,s=nt.position.z-e.z,r=Math.hypot(n,s);r>.001&&(nt.velocity.x+=n/r*4.4,nt.velocity.z+=s/r*4.4),nt.velocity.y=Math.max(nt.velocity.y,2.6),Ci=Math.min(.8,Ci+.32)}Yn<=0&&j1()}}function tp(i,t,e,n=3.2){let s=Math.ceil(n),r=Math.floor(i),o=Math.floor(t),a=Math.floor(e);for(let c=-s;c<=s;c++)for(let h=-s;h<=s;h++)for(let u=-s;u<=s;u++){let d=Math.hypot(u,c*1.15,h);if(d>n)continue;let f=r+u,p=o+c,y=a+h;if(p<=2)continue;let g=_e.getBlock(f,p,y);g===0||g===14||g===11||d>n*.8&&Math.random()<.5||_e.setBlock(f,p,y,0)}Pi.spawn(i-.5,t-.5,e-.5,7039586,26),Pi.spawn(i-.5,t,e-.5,3486767,14),Ae.explosion(),Ci=Math.min(.9,Ci+.75);let l=Math.hypot(nt.position.x-i,nt.position.z-e);if(l<n+2.2){let c=1-Math.min(1,l/(n+2.2));Hr(Math.round(8*c+2),!0);let h=7*c,u=(nt.position.x-i)/(l||1),d=(nt.position.z-e)/(l||1);nt.velocity.x+=u*h,nt.velocity.z+=d*h,nt.velocity.y+=3.2*c}}function j1(){Pt="dead",zt.active&&(Xh(),gn.clearRaid(),zt.active=!1,zt.site=null,zt.cooldown=90),de.keys.clear(),de.mouseLeft=!1,de.mouseRight=!1;try{document.exitPointerLock?.()}catch{}je&&(je.visible=!1),sn&&(sn.visible=!1),K.showHUD(!1),K.showDeath(),Gr()}function tx(){if(window.confirm("\u786E\u5B9A\u6E05\u7A7A\u5F53\u524D\u5B58\u6863\u5E76\u91CD\u65B0\u751F\u6210\u4E16\u754C\uFF1F")){Vf=!0;try{localStorage.removeItem(Vh)}catch{}window.location.reload()}}function ex(){if(!ie)return;let i=fe(ie.id);ue.add(i,1)===0?(Ae.pickup(),K.toast(`\u5DF2\u53D6\u5F97 ${Ee[ie.id].name}`),K.renderHotbar(Te),vn(),Vn()):K.toast("\u80CC\u5305\u5DF2\u6EE1")}var nx=[{input:fe(5),output:fe(30),name:"\u73BB\u7483"},{input:fe(21),output:R.brick,name:"\u7EA2\u7816"},{input:fe(3),output:fe(84),name:"\u5E73\u6ED1\u77F3\u5934"},{input:fe(90),output:fe(2),name:"\u6CE5\u571F"},{input:fe(89),output:fe(13),name:"\u51B0"},{input:fe(25),output:R.dyeGreen,name:"\u7EFF\u8272\u67D3\u6599"},{input:R.porkchop,output:R.cookedPorkchop,name:"\u719F\u732A\u6392"},{input:R.beef,output:R.steak,name:"\u725B\u6392"},{input:R.chicken,output:R.cookedChicken,name:"\u719F\u9E21\u8089"},{input:R.rabbit,output:R.cookedRabbit,name:"\u719F\u5154\u8089"},{input:R.mutton,output:R.cookedMutton,name:"\u719F\u7F8A\u8089"},{input:fe(16),output:R.ironIngot,name:"\u94C1\u952D"},{input:fe(17),output:R.goldIngot,name:"\u91D1\u952D"}];function ix(){if(!ue.has(R.coal,1)){K.toast("\u7194\u7089\u9700\u8981\u7164\u70AD\u4F5C\u4E3A\u71C3\u6599");return}for(let i of nx){if(!ue.has(i.input,1))continue;if(ue.remove(i.input,1),ue.remove(R.coal,1),ue.add(i.output,1)>0){ue.add(i.input,1),ue.add(R.coal,1),K.toast("\u80CC\u5305\u5DF2\u6EE1\uFF0C\u65E0\u6CD5\u7194\u70BC");return}Ae.craft(),K.toast(`\u7194\u70BC\u5B8C\u6210 \xB7 ${i.name}`),K.renderHotbar(Te),vn(),Vn();return}K.toast("\u7194\u7089\u9700\u8981 \u6C99\u5B50 / \u9ECF\u571F / \u77F3\u5934 / \u4ED9\u4EBA\u638C / \u77FF\u77F3 / \u751F\u8089")}function ep(i){if(!(ze<.23||ze>.79)){K.toast("\u53EA\u80FD\u5728\u591C\u665A\u7761\u89C9");return}We={x:i.x+.5,y:i.y+1.02,z:i.z+.5},K.toast("\u6B63\u5728\u5165\u7761\u2026",1200),K.fadeOut(()=>{ze=.27,Li=!0,Hs(Ii),Le==="survival"&&Vs(Fs),setTimeout(()=>K.fadeIn(),380),K.toast("\u4E00\u89C9\u7761\u5230\u5929\u4EAE \xB7 \u91CD\u751F\u70B9\u5DF2\u8BBE\u4E3A\u5E8A\u8FB9",2800),Vn()})}function Yh(){Pt="playing",K.hideStart(),K.hidePause(),K.hideDeath(),K.showHUD(!0),K.fadeIn(),de.keys.clear(),fs&&(nt.setPosition(fs.x,fs.y,fs.z),nt.yaw=fs.yaw??zs,nt.pitch=fs.pitch??.02,fs=null),vn(),Hs(Yn),Zt.fov=K.settings.fov,Zt.updateProjectionMatrix(),Mo=12,K.toast("E \u80CC\u5305 \xB7 \u5DE6\u952E\u6316\u6398 / \u653B\u51FB \xB7 \u53F3\u952E\u653E\u7F6E / \u4F7F\u7528 \xB7 F \u98DE\u884C",3600)}function np(){Yh(),Vr()}function sx(){Yh(),Vr()}function ip(){Pt==="playing"&&(Pt="paused",K.showPause(),K.showHUD(!1),de.keys.clear(),de.mouseLeft=!1,de.mouseRight=!1,je&&(je.visible=!1),sn&&(sn.visible=!1),Gr(),K.setTimeLabel(ze),K.syncRange(K.el.time,ze,K.el.valTime,i=>K.timeText(i)),K.syncRange(K.el.time2,ze,K.el.valTime2,i=>K.timeText(i)),K.settings.distance!==K.el.distance.value&&K.syncAll())}function rx(){nt.setPosition(We.x,We.y,We.z),nt.velocity.set(0,0,0),nt.yaw=zs,nt.pitch=.02,nt.flying=!1,nt.pendingFallDamage=0,nt.fallStart=null,Hs(Ii),Vs(Fs),Le==="creative"&&(nt.flying=!0),K.hideDeath(),vn(),Pt==="dead"&&(Pt="playing",K.showHUD(!0),Vr()),K.toast("\u5DF2\u8FD4\u56DE\u51FA\u751F\u70B9 \xB7 \u751F\u547D\u5DF2\u6062\u590D")}function sp(i,t=!1){An=si[i];let e=window.devicePixelRatio||1,n=Math.min(e,An.maxPixelRatio);Je.setPixelRatio(n),Je.setSize(window.innerWidth,window.innerHeight,!1),ai.setSize(window.innerWidth,window.innerHeight,n),ai.setQuality(An),_n.uPixelScale.value=n,me&&(me.shadow.mapSize.set(An.shadowMap,An.shadowMap),me.shadow.map&&(me.shadow.map.dispose(),me.shadow.map=null)),Li=!0,xi&&(xi.enabled=!!An.reflections,xi.setSize(window.innerWidth,window.innerHeight,n),wo.water.uniforms.uReflectStrength.value=An.reflections?1:0),K.el.statsQuality.textContent=An.name,t||K.toast(`\u753B\u8D28\u9884\u8BBE \xB7 ${An.name}`,1600)}function rp(){let i=window.innerWidth,t=window.innerHeight;Zt.aspect=i/t,Zt.updateProjectionMatrix(),Je.setSize(i,t,!1),ai.setSize(i,t,Je.getPixelRatio()),xi&&xi.setSize(i,t,Je.getPixelRatio());let e=ei(Zt.aspect/1.55,.5,1);zr.scale.setScalar(e)}function ox(){let i=Math.floor(Ie.x),t=Math.floor(Ie.z),e=null;for(let n=0;n<=10&&!e;n++)for(let s=-n;s<=n;s++){for(let r=-n;r<=n;r++){if(Math.max(Math.abs(r),Math.abs(s))!==n)continue;let o=i+r,a=t+s,l=Fe.heightAt(o,a);if(l<Mt)continue;let c=_e.getBlock(o,l+1,a),h=_e.getBlock(o,l+2,a);if(Ee[c]?.solid||Ee[h]?.solid)continue;let d=!1;for(let f=-4;f<=4&&!d;f++)for(let p=-4;p<=4&&!d;p++)for(let y=1;y<=7;y++){let g=_e.getBlock(o+f,l+y,a+p);if(g===8||g===10||g===26||g===27||g===28||g===29){d=!0;break}}if(!d){e={x:o+.5,y:l+1.02,z:a+.5};break}}if(e)break}We=e||{x:Ie.x,y:Fe.heightAt(i,t)+1.02,z:Ie.z},nt.setPosition(We.x,We.y,We.z),nt.yaw=zs,Fr.points.position.set(We.x,We.y,We.z),Li=!0}function xo(i){let t=(ze-.25)*Math.PI*2;ds.set(Math.cos(t)*.92,Math.sin(t),Math.cos(t)*.38).normalize(),Ih.copy(ds).negate(),Ze=vi.update(i,Zt,Fe,{cloudsOn:K.settings.clouds,night:Rn.uniforms.uNight.value,playing:Pt==="playing"}),Nf&&(Nf.style.opacity=String(Ze.flash*.14)),Math.abs(Ze.dark-Df)>.08&&(Df=Ze.dark,Li=!0),Ae&&Ae.setRain(Pt==="playing"?Ze.wet*(Ze.kind==="snow"?.35:1):0);let e=Rn.update({sunDir:ds,moonDir:Ih,time:yn,cloudCover:K.settings.clouds?Ze.cloud:0,cameraY:Zt.position.y,flash:Ze.flash,overcast:Ze.dark}),n=ds.y,s=e.nightF,r=n<.015,o=r?Ih:ds,a=Pt==="playing"?nt.position:We;me.target.position.set(Math.round(a.x),Math.round(a.y),Math.round(a.z)),me.position.copy(me.target.position).addScaledVector(o,120),me.target.updateMatrixWorld(),r?(me.color.setRGB(.46,.62,1),me.intensity=.6*ei(-n*4+.4,.2,1)):(me.color.copy(e.sunColor),me.intensity=2.6*ei((n+.05)/.3,.1,1));let l=Ze.dark;me.intensity*=1-l*.74,me.intensity+=Ze.flash*.6,Br.color.copy(e.horizon),Br.groundColor.setRGB(.26,.2,.14),Br.intensity=(.19+e.dayF*.24)*(1-l*.32)+Ze.flash*.7,Rl.intensity=.048+e.dayF*.032+Ze.flash*.22;let h=_e.getBlock(Math.floor(Zt.position.x),Math.floor(Zt.position.y),Math.floor(Zt.position.z))===En?1:0;vo+=(h-vo)*Math.min(1,i*5);let u=e.horizon;vo>.01?(ge.fog.color.setRGB(.01,.075,.095),ge.fog.density=.0036+vo*.046):(ge.fog.color.copy(u).multiplyScalar(.82-l*.12).lerp(z1,l*.55),Ze.dust>0&&ge.fog.color.lerp(H1,Ze.dust*.8),ge.fog.color.r+=Ze.flash*.16,ge.fog.color.g+=Ze.flash*.18,ge.fog.color.b+=Ze.flash*.2,ge.fog.density=.0022+Ze.fog),ai.setUnderwater(vo),_n.uSunDir.value.copy(ds),_n.uSunColor.value.copy(e.sunColor),_n.uSkyTop.value.copy(e.zenith),_n.uSkyHorizon.value.copy(e.horizon),_n.uFogColor.value.copy(ge.fog.color),_n.uFogDensity.value=ge.fog.density,_n.uNight.value=s,_n.uCamPos.value.copy(Zt.position),_n.uTime.value=yn;let f=F1.copy(Zt.position).addScaledVector(ds,600).clone().project(Zt);Zt.getWorldDirection(Bs);let p=ei(Bs.dot(ds),0,1),y=n>-.03&&f.z<1?Math.pow(p,3)*(1-l*.9):0;ai.setSun(f.x*.5+.5,f.y*.5+.5,y,e.sunColor),ai.setAtmosphere({night:e.nightF,dusk:e.duskF,shafts:An.shafts??1}),An.envRefresh&&Li&&Pt!=="loading"&&yn-Af>.4&&(ge.environment=Rn.refreshEnvironment(Je),Af=yn,Li=!1)}function Bf(i){Lf+=i*.055;let t=zs+Math.sin(Lf)*.55,e=-Math.sin(t),n=-Math.cos(t),s=We.x-e*15.5,r=We.z-n*15.5,o=Fe.heightAt(Math.round(s),Math.round(r)),a=Math.max(We.y+6.2,o+3.2);Zt.position.set(s,a,r),Zt.lookAt(We.x+e*9,We.y+2,We.z+n*9),Zt.fov=K.settings.fov+2,Zt.updateProjectionMatrix()}function ax(i){let t=Math.hypot(nt.velocity.x,nt.velocity.z),e=nt.onGround?Math.min(t/6,1):0;nt.bob=Math.sin(nt.walkDistance*2.3)*.045*e;let n=Math.cos(nt.walkDistance*1.15)*.016*e;if(nt.eyePosition(Os),Zt.position.copy(Os),If.set(Math.cos(nt.yaw),0,-Math.sin(nt.yaw)),Zt.position.addScaledVector(If,n),Zt.position.y+=nt.bob,nt.landImpact&&(Zt.position.y-=nt.landImpact*.16),Ci>.001){let o=Ci*Ci;Zt.position.x+=Math.sin(yn*61)*o*.16,Zt.position.y+=Math.sin(yn*47+1.7)*o*.2,Zt.position.z+=Math.cos(yn*53+.6)*o*.16}Zt.rotation.set(nt.pitch,nt.yaw,Math.sin(yn*37)*Ci*.012);let s=(de.down("ShiftLeft")||de.down("ShiftRight"))&&t>3.2&&!nt.flying,r=K.settings.fov+(s?4.5:0)+(nt.flying?2:0);Zt.fov+=(r-Zt.fov)*Math.min(1,i*7),Zt.updateProjectionMatrix()}function Ff(i){let t=Pt==="playing"&&K.settings.hand;if(je&&(je.visible=t),sn&&(sn.visible=t&&!!Ki.map&&!je),!t)return;yi=Math.max(0,yi-i*4.2);let e=Math.sin(yi*Math.PI),n=Math.hypot(nt.velocity.x,nt.velocity.z),s=nt.onGround?Math.min(n/6,1):0,r=Math.sin(nt.walkDistance*2.3);je&&(je.position.set(.58+r*.01*s,-.46+Math.abs(r)*.015*s-e*.13,-.82+e*.06),je.rotation.set(.14+e*.85,-.72+r*.04*s,.12-e*.22)),sn&&sn.visible&&(sn.position.set(.55+r*.01*s-e*.05,-.46+Math.abs(r)*.014*s-e*.14,-.8+e*.08),sn.rotation.set(.08+e*.55,-.35+r*.03*s,.05-e*.2))}var lx=new Set(["stone","cobblestone","coal_ore","iron_ore","gold_ore","mossy_cobblestone","stone_bricks","glowstone","furnace","obsidian","ice","clay","bedrock","bricks","polished_stone","lantern","mossy_bricks","diamond_ore","deepslate","cobbled_deepslate","deepslate_bricks","polished_deepslate","gold_block","iron_block","coal_block","emerald_ore","emerald_block","lapis_ore","lapis_block","terracotta","granite","polished_granite","andesite","polished_andesite","diorite","polished_diorite","smooth_stone"]),cx=new Set(["oak_log","birch_log","spruce_log","cherry_log","oak_planks","birch_planks","spruce_planks","cherry_planks","crafting_table","chest","oak_leaves","birch_leaves","spruce_leaves","cherry_leaves","bookshelf","pumpkin","carved_pumpkin","hay_block"]),hx=new Set(["dirt","grass","sand","gravel","snow","clay","sandstone","moss_block"]);function ux(i,t){if(!i||!i.tool)return 1;let e=t.key;return i.tool==="pickaxe"&&lx.has(e)||i.tool==="axe"&&cx.has(e)||i.tool==="shovel"&&hx.has(e)?i.speed:i.tool==="sword"&&(e.includes("leaves")||e==="tall_grass"||e.includes("flower"))?i.speed*.7:1}function dx(i){return Le==="creative"?1e3:i&&i.tool?i.damage:1}function fx(){if(Le==="creative")return;let i=ue.get(Te),t=i?ve(i.id):null;!t||!t.maxDur||i.dur==null||(i.dur-=1,i.dur<=0&&(ue.set(Te,null),K.toast(`${t.name} \u5DF2\u635F\u574F`)))}function px(i){return i===1?fe(2):i===3?fe(4):i===15?R.coal:i===48?R.diamond:i===51?fe(52):i===58?R.emerald:i===60?R.lapis:i===72?R.stick:i===16||i===17?fe(i):i===10||i===27||i===29||i===46?null:fe(i)}function mx(){let i=[];for(let e=0;e<36;e++){let n=ue.get(e);n&&(i.push(n),ue.set(e,null))}let t=[];for(let e of i){let n=ve(e.id);if(!n||n.max<=1){t.push(e);continue}let s=e.count;for(let r of t){if(r.id!==e.id||r.count>=n.max)continue;let o=Math.min(n.max-r.count,s);if(r.count+=o,s-=o,s<=0)break}for(;s>0;){let r=Math.min(n.max,s);t.push(ae(e.id,r,e.dur)),s-=r}}t.sort((e,n)=>{let s=ve(e.id),r=ve(n.id),o=s?.tool?0:s?.isBlock?1:2,a=r?.tool?0:r?.isBlock?1:2;return o-a||e.id-n.id});for(let e=0;e<t.length&&e<36;e++)ue.set(e,t[e]);K.renderHotbar(Te),vn(),Ae.craft(),K.toast("\u7BB1\u5B50 \xB7 \u80CC\u5305\u5DF2\u6574\u7406"),Vn()}function zf(i,t,e){if(_e.setBlock(i.x,i.y,i.z,0),Pi.spawn(i.x,i.y,i.z,t.particle||8952234,18),Ae.breakBlock(),e){let n=px(i.id);n!=null&&(ue.add(n,1)===0?Ae.pickup():K.toast("\u80CC\u5305\u5DF2\u6EE1\uFF0C\u6389\u843D\u7269\u6D88\u5931\u4E86")),fx()}K.renderHotbar(Te),vn(),Vn(),yi=1}function gx(i){if(vl=Math.max(0,vl-i),nt.eyePosition(Os),nt.forwardVector(Bs),ie=yf(_e,Os,Bs,6.4),ie){Zi.visible=!0,Zi.position.set(ie.x+.5,ie.y+.5,ie.z+.5);let r=`${ie.x},${ie.y},${ie.z}`;r!==Lh&&(Lh=r,K.setTargetLabel(Ee[ie.id]?.name||"\u65B9\u5757"))}else Zi.visible=!1,Lh="",K.setTargetLabel(null);let t=ue.get(Te),e=t?ve(t.id):null;xl=Math.max(0,xl-i);let n=!1,s=!nt.onGround&&nt.velocity.y<-1.1;if(de.mouseLeft)if(xl<=0){let r=Math.round(dx(e)*(s?1.5:1)),o=gn.tryHit(Os,Bs,4.4,r,ie?ie.distance:null);o&&(xl=.52,yi=1,n=!0,ks="",$i=0,K.setBreak(0,!1),K.hitMark(),Ae.hit(),s&&Pi.spawn(o.position.x-.5,o.position.y+o.def.height*.5,o.position.z-.5,16769162,8))}else gn.hasMobInFront(Os,Bs,4.4,ie?ie.distance:null)&&(n=!0);if(de.mouseLeft&&ie&&!n){let r=Ee[ie.id];if(Le==="creative")vl<=0&&(zf(ie,r,!1),vl=.12),ks="",$i=0,K.setBreak(0,!1);else{let o=`${ie.x},${ie.y},${ie.z}`;ks!==o&&(ks=o,$i=0);let a=Math.max(.06,Math.min(r.hardness??.7,2.4));$i+=i/a*1.35*ux(e,r),K.setBreak(Math.min(1,$i),!0),$i>=1&&((r.hardness??1)<900&&zf(ie,r,!0),$i=0,ks="")}}else ks&&(ks="",$i=0),K.setBreak(0,!1);if(B1=de.mouseLeft,de.mouseRight&&!Bh){let r=gn.findHit(Os,Bs,4.5,ie?ie.distance:null);if(r&&r.type==="villager")Kf(r),yi=1;else if(e?.food)Le==="creative"?K.toast("\u521B\u9020\u6A21\u5F0F\u65E0\u9700\u8FDB\u98DF"):ri>=Fs?K.toast("\u5E76\u4E0D\u89C9\u5F97\u997F"):(Vs(ri+e.food),ue.removeAt(Te,1),Ae.eat(),yi=1,Us=0,K.toast(`\u98DF\u7528 ${e.name} \xB7 \u9965\u997F +${e.food}`),K.renderHotbar(Te),vn(),Vn());else if(ie){let o=Ee[ie.id];if(o.interactive==="crafting")Wh(),K.toast("\u5DE5\u4F5C\u53F0 \xB7 3\xD73 \u5408\u6210\u5DF2\u6253\u5F00");else if(o.interactive==="furnace")ix(),yi=1;else if(o.interactive==="chest"){let a=`${ie.x},${ie.y},${ie.z}`,l=Fe.lootChests.get(a);l?Yf(a,l):mx()}else if(o.interactive==="bed")ep(ie);else if(e?.isBlock){let a=ie.x+ie.normal[0],l=ie.y+ie.normal[1],c=ie.z+ie.normal[2],h=_e.getBlock(a,l,c);(h===0||h===En||!Ee[h]?.solid)&&!nt.intersectsBlock(a,l,c)&&(_e.setBlock(a,l,c,e.block),Pi.spawn(a,l,c,Ee[e.block].particle||8952234,6),Le!=="creative"&&ue.removeAt(Te,1),Ae.place(),yi=1,K.renderHotbar(Te),vn(),Vn())}}}Bh=de.mouseRight}function _x(i){if(Rh-=i,Rh>0)return;Rh=.55;let t=Math.floor(nt.position.x),e=Math.floor(nt.position.y),n=Math.floor(nt.position.z),s=[],r=10;for(let o=-6;o<=6;o++)for(let a=-r;a<=r;a++)for(let l=-r;l<=r;l++){let c=_e.getBlock(t+l,e+o,n+a);if(!Ee[c]?.light)continue;let h=l*l+o*o+a*a;s.push({x:t+l+.5,y:e+o+.62,z:n+a+.5,d:h,id:c})}s.sort((o,a)=>o.d-a.d);for(let o=0;o<Oh.length;o++){let a=Oh[o],l=s[o];if(l){a.position.set(l.x,l.y,l.z),a.color.setHex(l.id===20?16764794:l.id===43?16769716:16756838);let c=.92+Math.sin(yn*9.3+o*2.1)*.05+Math.sin(yn*23.7+o)*.03;a.intensity=5.5*c,a.visible=!0}else a.intensity=0,a.visible=!1}}function yx(){return{v:2,dayTime:ze,selected:Te,health:Yn,hunger:ri,mode:Le,spawnPoint:We,player:{x:nt.position.x,y:nt.position.y,z:nt.position.z,yaw:nt.yaw,pitch:nt.pitch},inventory:ue.slots,lootOpened:[...bo],edits:[..._e.edits.entries()]}}function Gr(){if(!(Vf||!K.settings.save))try{localStorage.setItem(Vh,JSON.stringify(yx())),Ah=!1}catch{Ah||(Ah=!0,K?.toast("\u5B58\u6863\u5931\u8D25\uFF1A\u672C\u5730\u5B58\u50A8\u7A7A\u95F4\u5DF2\u6EE1",5e3))}}function Vn(){Mo=2.5}function vx(){if(!K.settings.save)return;let i=null;try{i=JSON.parse(localStorage.getItem(Vh)||"null")}catch{return}if(!i||i.v!==2)return;if(Array.isArray(i.inventory)&&i.inventory.forEach((e,n)=>{let s=e?ve(e.id):null;if(!s||n>=36)return;let r={id:e.id,count:Math.max(1,Math.min(Number(e.count)||1,s.max))};if(s.maxDur){let o=Number(e.dur);r.dur=Number.isFinite(o)?Math.max(1,Math.min(o,s.maxDur)):s.maxDur}ue.set(n,r)}),Array.isArray(i.lootOpened))for(let e of i.lootOpened)typeof e=="string"&&bo.add(e);_e.loadEdits(i.edits),typeof i.dayTime=="number"&&Number.isFinite(i.dayTime)&&(ze=Math.min(1,Math.max(0,i.dayTime))),typeof i.health=="number"&&Number.isFinite(i.health)&&Hs(i.health>0?i.health:Ii),typeof i.hunger=="number"&&Number.isFinite(i.hunger)&&Vs(i.hunger),(i.mode==="creative"||i.mode==="survival")&&qh(i.mode);let t=i.spawnPoint;if(t&&Number.isFinite(t.x)&&Number.isFinite(t.y)&&Number.isFinite(t.z)&&(We={x:t.x,y:t.y,z:t.z}),typeof i.selected=="number"&&(Te=(i.selected%9+9)%9),i.player){let e=i.player.x-Ie.x,n=i.player.z-Ie.z;Math.hypot(e,n)<56&&(fs=i.player)}K.renderHotbar(Te),K.setHealth(Yn,Ii)}function xx(i,t){let e=performance.now();if(Ph+=(1e3/Math.max(1,t)-Ph)*.08,e-Rf<240)return;Rf=e;let n=Fe.biomeLabelAt(nt.position.x,nt.position.z);K.updateStats({fps:Math.round(Math.min(Ph,240)),x:Math.floor(nt.position.x),y:Math.floor(nt.position.y),z:Math.floor(nt.position.z),biome:n,weather:Ze.label,chunks:_e.stats.meshed}),e-Cf>1e3&&(K.setTimeLabel(ze),Cf=e)}var Mx={village:"\u6751\u5E84",igloo:"\u96EA\u5C4B",outpost:"\u6C99\u6F20\u54E8\u7AD9",ruin:"\u9057\u8FF9",tower:"\u77AD\u671B\u5854",well:"\u53E4\u4E95",megalith:"\u5DE8\u77F3\u9635",arch:"\u77F3\u62F1\u95E8",ice:"\u51B0\u5C16\u67F1",log:"\u5012\u6728"},Hf=new Set,kh=0,Uh=0;function bx(i){if(kh-=i,kh>0)return;kh=1.6;let t=null;for(let e of Fe.structureSites){let n=`${e.kind}:${Math.round(e.x/4)},${Math.round(e.z/4)}`,s=Math.hypot(e.x-nt.position.x,e.z-nt.position.z);s<46&&(e.kind==="village"||e.kind==="igloo"||e.kind==="outpost")&&gn.ensureVillagers(e,e.kind==="village"?3:2),!Hf.has(n)&&(s>34||(Hf.add(n),(!t||s<t.d)&&(t={site:e,d:s})))}if(t){let e=Mx[t.site.kind]||"\u9057\u8FF9";K.toast(`\u53D1\u73B0 ${e} \xB7 \u8DDD\u79BB ${Math.round(t.d)} \u7C73`,2600),Ae.chime?.()}}function Sx(i){if(Uh-=i,Uh>0)return;Uh=1.1;let t=Fe.biomeKeyAt(Math.floor(nt.position.x),Math.floor(nt.position.z)),e=Fr.material.uniforms;t==="desert"||t==="badlands"?e.uDayColor.value.setRGB(1,.8,.52):t==="snow"||t==="mountain"?e.uDayColor.value.setRGB(.8,.9,1):t==="cherry"?e.uDayColor.value.setRGB(1,.76,.86):t==="forest"?e.uDayColor.value.setRGB(.76,1,.68):t==="ocean"||t==="river"?e.uDayColor.value.setRGB(.72,.92,1):e.uDayColor.value.setRGB(1,.92,.75)}function op(i){requestAnimationFrame(op),Gf++;let t=i-Pf,e=Math.min(.05,Math.max(.001,t/1e3));if(Pf=i,yn+=e,Pt!=="paused"&&K.settings.cycle&&(ze=(ze+e/600)%1),Pt==="loading"){_e.update(Ie.x,Ie.z,30);let n=_e.loadingProgress(K.settings.distance,Ie.x,Ie.z);K.setLoading(n,n<.35?"\u6B63\u5728\u96D5\u523B\u5927\u5730\u2026":n<.75?"\u6B63\u5728\u7F16\u7EC7\u5149\u5F71\u4E0E\u68EE\u6797\u2026":"\u6B63\u5728\u6821\u51C6\u5927\u6C14\u6563\u5C04\u2026"),Bf(e),xo(e),n>=.999&&(ox(),Pt="menu",K.finishLoading(),setTimeout(()=>{Pt==="menu"&&K.showStart()},900))}else if(Pt==="menu")_e.update(We.x,We.z,4),Bf(e),xo(e),Fr.update(yn,Rn.uniforms.uNight.value,Je.getPixelRatio()),K.update(e);else if(Pt==="paused")xo(e),K.update(e);else if(Pt==="inventory"||Pt==="dead"||Pt==="dialog")xo(e),Ff(e),K.update(e);else{if(nt.update(e,de,{canSprint:Le==="creative"||ri>6}),nt.pendingFallDamage>.5){let s=nt.pendingFallDamage;nt.pendingFallDamage=0,Le==="survival"&&Hr(s,!0)}if(wl=Math.max(0,wl-e),Ci=Math.max(0,Ci-e*2.4),Le==="survival"){let s=de.down("ShiftLeft")||de.down("ShiftRight");Th+=e*(s?2.2:1),Th>32&&(Th=0,ri>0&&Vs(ri-1)),ri<=0?(yl+=e,yl>4&&(yl=0,Hr(1,!0))):yl=0,Yn<Ii&&ri>=18?(Us+=e,Us>7&&(Us=0,Hs(Yn+1))):Yn>=Ii&&(Us=0)}else Us=0;let n=_e.getBlock(Math.floor(nt.position.x),Math.floor(nt.position.y+al),Math.floor(nt.position.z))===En;Le==="survival"?n?(ps=Math.max(0,ps-e*20),ps<=0&&(Ml+=e,Ml>1.1&&(Ml=0,Hr(2,!0)))):(ps=Math.min(Ch,ps+e*48),Ml=0):ps=Ch,K.setAir(ps,Ch),ax(e),gx(e),_e.update(nt.position.x,nt.position.z,6),xo(e),Ff(e),gn.update(e,nt.position,ze,Pt==="playing"),K1(e),Q1(e),_x(e),Hh.update(e,nt,gn,nt.yaw,Fe.biomeLabelAt(nt.position.x,nt.position.z)),bx(e),Sx(e),nt.onGround&&Math.hypot(nt.velocity.x,nt.velocity.z)>1.2&&Ae.step(),Pi.update(e),Fr.points.position.set(nt.position.x,nt.position.y,nt.position.z),Fr.update(yn,Rn.uniforms.uNight.value,Je.getPixelRatio()),xx(e,t),K.update(e),Mo-=e,Mo<=0&&(Mo=20,K.settings.save&&Gr())}Sl&&Sl.update(yn,e,Rn?Rn.uniforms.uNight.value:0),Rn&&Rn.mesh.position.copy(Zt.position),_n.uTime.value=yn,ai&&(ai.setWet(Pt==="playing"?Ze.wet*(Ze.kind==="snow"?.5:1):0),ai.setDanger(Pt==="playing"?ei((7-Yn)/7,0,1):0)),Pt!=="loading"&&(xi&&xi.render(Je,ge,Zt,wo.water),ai.render(e))}K.setLoading(0,"\u6B63\u5728\u96D5\u523B\u5927\u5730\u2026");requestAnimationFrame(op);window.__voxel={get state(){return Pt},get player(){return nt},get world(){return _e},get terrain(){return Fe},get structures(){return Fe.structureSites},get camera(){return Zt},get sunLight(){return me},get renderer(){return Je},get scene(){return ge},get sky(){return Rn},get hemi(){return Br},get ambient(){return Rl},get inventory(){return ue},get inventoryUI(){return ms},get mobs(){return gn},get ui(){return K},get input(){return de},get health(){return Yn},get hunger(){return ri},get air(){return ps},get landmarks(){return Sl},get reflection(){return xi},get dayTime(){return ze},get selected(){return Te},get target(){return ie},get lootChests(){return Fe.lootChests},get openedLoot(){return[...bo]},lootAt:(i,t,e)=>Yf(`${i},${t},${e}`,Fe.lootChests.get(`${i},${t},${e}`)||"common"),get villagerCount(){return gn.mobs.filter(i=>i.type==="villager").length},get villagersInfo(){return gn.mobs.filter(i=>i.type==="villager").map(i=>({x:+i.position.x.toFixed(1),y:+i.position.y.toFixed(1),z:+i.position.z.toFixed(1),home:i.home?{x:i.home.x,z:i.home.z}:null,sleeping:i.sleeping,visible:i.group.visible}))},get sleepyVillagers(){return gn.mobs.filter(i=>i.type==="villager"&&i.sleeping).length},get villageGlowCount(){return El.filter(i=>i.visible).length},get raid(){return{active:zt.active,wave:zt.wave,left:gn.mobs.filter(i=>i.raid).length,cooldown:+zt.cooldown.toFixed(1),nightDone:zt.nightDone,banner:!document.getElementById("raid-banner").classList.contains("hidden")}},startRaid:()=>jf(),raidKillAll:()=>{let i=0;for(let t of gn.mobs)t.raid&&(t.hp=0,t.dead=!0,i++);return i},tradeNearestVillager:()=>{let i=gn.mobs.find(t=>t.type==="villager");return i&&Kf(i),!!i},get breakProgress(){return $i},get prevRight(){return Bh},get frames(){return Gf},selectSlot:i=>{Te=(i%9+9)%9,K.renderHotbar(Te),vn()},get mode(){return Le},get spawnPoint(){return{...We}},setMode:i=>qh(i),setHunger:i=>Vs(i),sleepAt:(i,t,e)=>ep({x:i,y:t,z:e}),explodeAt:(i,t,e,n)=>tp(i,t,e,n),get weather(){return vi},setWeather:(i,t=!0)=>{i==="snow"?vi.setSnow(t):vi.setWeather(i,t)},strike:()=>vi.strike(),enter:()=>np(),setTime:i=>{ze=i,Li=!0},give:(i,t=1)=>ue.add(i,t),heal:()=>Hs(Ii),damage:(i=2)=>Hr(i,!0),openInventory:()=>Wh(),closeInventory:()=>Tl(),save:()=>Gr(),itemDef:ve};window.addEventListener("beforeunload",()=>Gr());})();
