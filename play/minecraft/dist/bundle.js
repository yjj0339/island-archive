(()=>{var _c="160";var of=0,dh=1,af=2;var qu=1,yc=2,Ai=3,qi=0,pn=1,vn=2;var di=0,qs=1,Yi=2,fh=3,ph=4,lf=5,hs=100,cf=101,hf=102,mh=103,gh=104,uf=200,df=201,ff=202,pf=203,Dl=204,Ul=205,mf=206,gf=207,_f=208,yf=209,vf=210,xf=211,Mf=212,bf=213,Sf=214,wf=0,Ef=1,Tf=2,Bo=3,Af=4,Rf=5,Cf=6,Pf=7,Yu=0,Lf=1,If=2,fi=0,Df=1,Uf=2,Nf=3,kf=4,Of=5,Ff=6;var $u=300,Zs=301,Ks=302,Nl=303,kl=304,ua=306,Ol=1e3,xn=1001,Fl=1002,ze=1003,_h=1004;var ja=1005;var Hn=1006,Bf=1007;var Pi=1008;var Xi=1009,zf=1010,Hf=1011,vc=1012,Zu=1013,Gi=1014,Wi=1015,Un=1016,Ku=1017,Ju=1018,fs=1020,Vf=1021,ti=1023,Gf=1024,Wf=1025,ps=1026,Js=1027,Xf=1028,Qu=1029,qf=1030,ju=1031,td=1033,tl=33776,el=33777,nl=33778,il=33779,yh=35840,vh=35841,xh=35842,Mh=35843,ed=36196,bh=37492,Sh=37496,wh=37808,Eh=37809,Th=37810,Ah=37811,Rh=37812,Ch=37813,Ph=37814,Lh=37815,Ih=37816,Dh=37817,Uh=37818,Nh=37819,kh=37820,Oh=37821,sl=36492,Fh=36494,Bh=36495,Yf=36283,zh=36284,Hh=36285,Vh=36286;var zo=2300,Ho=2301,rl=2302,Gh=2400,Wh=2401,Xh=2402;var nd=3e3,ms=3001,$f=3200,Zf=3201,id=0,Kf=1,Mn="",Ae="srgb",ei="srgb-linear",xc="display-p3",da="display-p3-linear",Vo="linear",Ee="srgb",Go="rec709",Wo="p3";var As=7680;var qh=519,Jf=512,Qf=513,jf=514,sd=515,tp=516,ep=517,np=518,ip=519,Yh=35044,ar=35048;var $h="300 es",Bl=1035,Ci=2e3,Xo=2001,$i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fo=Math.PI/180,zl=180/Math.PI;function zr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function Tn(i,t,e){return Math.max(t,Math.min(e,i))}function sp(i,t){return(i%t+t)%t}function ol(i,t,e){return(1-e)*i+e*t}function Zh(i){return(i&i-1)===0&&i!==0}function Hl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Sr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function En(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Nt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Tn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],v=s[1],y=s[4],E=s[7],R=s[2],A=s[5],C=s[8];return r[0]=a*_+o*v+l*R,r[3]=a*m+o*y+l*A,r[6]=a*p+o*E+l*C,r[1]=c*_+h*v+u*R,r[4]=c*m+h*y+u*A,r[7]=c*p+h*E+u*C,r[2]=d*_+f*v+g*R,r[5]=d*m+f*y+g*A,r[8]=d*p+f*E+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(al.makeScale(t,e)),this}rotate(t){return this.premultiply(al.makeRotation(-t)),this}translate(t,e){return this.premultiply(al.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},al=new Qt;function rd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function qo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rp(){let i=qo("canvas");return i.style.display="block",i}var Kh={};function Lr(i){i in Kh||(Kh[i]=!0,console.warn(i))}var Jh=new Qt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Qh=new Qt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ao={[ei]:{transfer:Vo,primaries:Go,toReference:i=>i,fromReference:i=>i},[Ae]:{transfer:Ee,primaries:Go,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[da]:{transfer:Vo,primaries:Wo,toReference:i=>i.applyMatrix3(Qh),fromReference:i=>i.applyMatrix3(Jh)},[xc]:{transfer:Ee,primaries:Wo,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Qh),fromReference:i=>i.applyMatrix3(Jh).convertLinearToSRGB()}},op=new Set([ei,da]),fe={enabled:!0,_workingColorSpace:ei,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!op.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=ao[t].toReference,s=ao[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return ao[i].primaries},getTransfer:function(i){return i===Mn?Vo:ao[i].transfer}};function Ys(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ll(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rs,Yo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Rs===void 0&&(Rs=qo("canvas")),Rs.width=t.width,Rs.height=t.height;let n=Rs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Rs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ys(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ys(e[n]/255)*255):e[n]=Ys(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ap=0,$o=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=zr(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(cl(s[a].image)):r.push(cl(s[a]))}else r=cl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function cl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lp=0,Gn=class i extends $i{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=xn,s=xn,r=Hn,a=Pi,o=ti,l=Xi,c=i.DEFAULT_ANISOTROPY,h=Mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=zr(),this.name="",this.source=new $o(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Lr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ms?Ae:Mn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ol:t.x=t.x-Math.floor(t.x);break;case xn:t.x=t.x<0?0:1;break;case Fl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ol:t.y=t.y-Math.floor(t.y);break;case xn:t.y=t.y<0?0:1;break;case Fl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Lr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ae?ms:nd}set encoding(t){Lr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===ms?Ae:Mn}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=$u;Gn.DEFAULT_ANISOTROPY=1;var Re=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,E=(f+1)/2,R=(p+1)/2,A=(h+d)/4,C=(u+_)/4,q=(g+m)/4;return y>E&&y>R?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=C/n):E>R?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=A/s,r=q/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=C/r,s=q/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vl=class extends $i{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(Lr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ms?Ae:Mn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Gn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new $o(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends Vl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Zo=class extends Gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gl=class extends Gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-o,p=l*d+c*f+h*g+u*_,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let R=Math.sqrt(y),A=Math.atan2(R,p*v);m=Math.sin(m*A)/R,o=Math.sin(o*A)/R}let E=o*v;if(l=l*m+d*E,c=c*m+f*E,h=h*m+g*E,u=u*m+_*E,m===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Tn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hl.copy(this).projectOnVector(t),this.sub(hl)}reflect(t){return this.sub(hl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Tn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hl=new I,jh=new pi,Li=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),lo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lo.copy(n.boundingBox)),lo.applyMatrix4(t.matrixWorld),this.union(lo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(wr),co.subVectors(this.max,wr),Cs.subVectors(t.a,wr),Ps.subVectors(t.b,wr),Ls.subVectors(t.c,wr),Fi.subVectors(Ps,Cs),Bi.subVectors(Ls,Ps),rs.subVectors(Cs,Ls);let e=[0,-Fi.z,Fi.y,0,-Bi.z,Bi.y,0,-rs.z,rs.y,Fi.z,0,-Fi.x,Bi.z,0,-Bi.x,rs.z,0,-rs.x,-Fi.y,Fi.x,0,-Bi.y,Bi.x,0,-rs.y,rs.x,0];return!ul(e,Cs,Ps,Ls,co)||(e=[1,0,0,0,1,0,0,0,1],!ul(e,Cs,Ps,Ls,co))?!1:(ho.crossVectors(Fi,Bi),e=[ho.x,ho.y,ho.z],ul(e,Cs,Ps,Ls,co))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},bi=[new I,new I,new I,new I,new I,new I,new I,new I],Jn=new I,lo=new Li,Cs=new I,Ps=new I,Ls=new I,Fi=new I,Bi=new I,rs=new I,wr=new I,co=new I,ho=new I,os=new I;function ul(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){os.fromArray(i,r);let o=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),l=t.dot(os),c=e.dot(os),h=n.dot(os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var cp=new Li,Er=new I,dl=new I,Ii=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):cp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Er.subVectors(t,this.center);let e=Er.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Er,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Er.copy(t.center).add(dl)),this.expandByPoint(Er.copy(t.center).sub(dl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Si=new I,fl=new I,uo=new I,zi=new I,pl=new I,fo=new I,ml=new I,Dr=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Si.copy(this.origin).addScaledVector(this.direction,e),Si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){fl.copy(t).add(e).multiplyScalar(.5),uo.copy(e).sub(t).normalize(),zi.copy(this.origin).sub(fl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(uo),o=zi.dot(this.direction),l=-zi.dot(uo),c=zi.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(fl).addScaledVector(uo,d),f}intersectSphere(t,e){Si.subVectors(t.center,this.origin);let n=Si.dot(this.direction),s=Si.dot(Si)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Si)!==null}intersectTriangle(t,e,n,s,r){pl.subVectors(e,t),fo.subVectors(n,t),ml.crossVectors(pl,fo);let a=this.direction.dot(ml),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;zi.subVectors(this.origin,t);let l=o*this.direction.dot(fo.crossVectors(zi,fo));if(l<0)return null;let c=o*this.direction.dot(pl.cross(zi));if(c<0||l+c>a)return null;let h=-o*zi.dot(ml);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_e=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,_,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Is.setFromMatrixColumn(t,0).length(),r=1/Is.setFromMatrixColumn(t,1).length(),a=1/Is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hp,t,up)}lookAt(t,e,n){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),Hi.crossVectors(n,In),Hi.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Hi.crossVectors(n,In)),Hi.normalize(),po.crossVectors(In,Hi),s[0]=Hi.x,s[4]=po.x,s[8]=In.x,s[1]=Hi.y,s[5]=po.y,s[9]=In.y,s[2]=Hi.z,s[6]=po.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],v=n[3],y=n[7],E=n[11],R=n[15],A=s[0],C=s[4],q=s[8],M=s[12],T=s[1],W=s[5],Q=s[9],lt=s[13],U=s[2],O=s[6],$=s[10],j=s[14],K=s[3],Z=s[7],nt=s[11],ot=s[15];return r[0]=a*A+o*T+l*U+c*K,r[4]=a*C+o*W+l*O+c*Z,r[8]=a*q+o*Q+l*$+c*nt,r[12]=a*M+o*lt+l*j+c*ot,r[1]=h*A+u*T+d*U+f*K,r[5]=h*C+u*W+d*O+f*Z,r[9]=h*q+u*Q+d*$+f*nt,r[13]=h*M+u*lt+d*j+f*ot,r[2]=g*A+_*T+m*U+p*K,r[6]=g*C+_*W+m*O+p*Z,r[10]=g*q+_*Q+m*$+p*nt,r[14]=g*M+_*lt+m*j+p*ot,r[3]=v*A+y*T+E*U+R*K,r[7]=v*C+y*W+E*O+R*Z,r[11]=v*q+y*Q+E*$+R*nt,r[15]=v*M+y*lt+E*j+R*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+_*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],v=u*m*c-_*d*c+_*l*f-o*m*f-u*l*p+o*d*p,y=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,E=h*_*c-g*u*c+g*o*f-a*_*f-h*o*p+a*u*p,R=g*u*l-h*_*l-g*o*d+a*_*d+h*o*m-a*u*m,A=e*v+n*y+s*E+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return t[0]=v*C,t[1]=(_*d*r-u*m*r-_*s*f+n*m*f+u*s*p-n*d*p)*C,t[2]=(o*m*r-_*l*r+_*s*c-n*m*c-o*s*p+n*l*p)*C,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*C,t[4]=y*C,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*C,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*C,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*C,t[8]=E*C,t[9]=(g*u*r-h*_*r-g*n*f+e*_*f+h*n*p-e*u*p)*C,t[10]=(a*_*r-g*o*r+g*n*c-e*_*c-a*n*p+e*o*p)*C,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*C,t[12]=R*C,t[13]=(h*_*s-g*u*s+g*n*d-e*_*d-h*n*m+e*u*m)*C,t[14]=(g*o*s-a*_*s-g*n*l+e*_*l+a*n*m-e*o*m)*C,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,_=a*h,m=a*u,p=o*u,v=l*c,y=l*h,E=l*u,R=n.x,A=n.y,C=n.z;return s[0]=(1-(_+p))*R,s[1]=(f+E)*R,s[2]=(g-y)*R,s[3]=0,s[4]=(f-E)*A,s[5]=(1-(d+p))*A,s[6]=(m+v)*A,s[7]=0,s[8]=(g+y)*C,s[9]=(m-v)*C,s[10]=(1-(d+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Is.set(s[0],s[1],s[2]).length(),a=Is.set(s[4],s[5],s[6]).length(),o=Is.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Qn.copy(this);let c=1/r,h=1/a,u=1/o;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,e.setFromRotationMatrix(Qn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ci){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,g;if(o===Ci)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Xo)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ci){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*c,f=(n+s)*h,g,_;if(o===Ci)g=(a+r)*u,_=-2*u;else if(o===Xo)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Is=new I,Qn=new _e,hp=new I(0,0,0),up=new I(1,1,1),Hi=new I,po=new I,In=new I,tu=new _e,eu=new pi,Qs=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Tn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Tn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Tn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Tn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eu.setFromEuler(this),this.setFromQuaternion(eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qs.DEFAULT_ORDER="XYZ";var Ko=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dp=0,nu=new I,Ds=new pi,wi=new _e,mo=new I,Tr=new I,fp=new I,pp=new pi,iu=new I(1,0,0),su=new I(0,1,0),ru=new I(0,0,1),mp={type:"added"},gp={type:"removed"},ln=class i extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new Qs,n=new pi,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new Qt}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.premultiply(Ds),this}rotateX(t){return this.rotateOnAxis(iu,t)}rotateY(t){return this.rotateOnAxis(su,t)}rotateZ(t){return this.rotateOnAxis(ru,t)}translateOnAxis(t,e){return nu.copy(t).applyQuaternion(this.quaternion),this.position.add(nu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(iu,t)}translateY(t){return this.translateOnAxis(su,t)}translateZ(t){return this.translateOnAxis(ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?mo.copy(t):mo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Tr,mo,this.up):wi.lookAt(mo,Tr,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(wi),this.quaternion.premultiply(Ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(mp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gp)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(wi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,t,fp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,pp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ln.DEFAULT_UP=new I(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=new I,Ei=new I,gl=new I,Ti=new I,Us=new I,Ns=new I,ou=new I,_l=new I,yl=new I,vl=new I,go=!1,ds=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),jn.subVectors(t,e),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){jn.subVectors(s,e),Ei.subVectors(n,e),gl.subVectors(t,e);let a=jn.dot(jn),o=jn.dot(Ei),l=jn.dot(gl),c=Ei.dot(Ei),h=Ei.dot(gl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getUV(t,e,n,s,r,a,o,l){return go===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),go=!0),this.getInterpolation(t,e,n,s,r,a,o,l)}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ti.x),l.addScaledVector(a,Ti.y),l.addScaledVector(o,Ti.z),l)}static isFrontFacing(t,e,n,s){return jn.subVectors(n,e),Ei.subVectors(t,e),jn.cross(Ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),jn.cross(Ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return go===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),go=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Us.subVectors(s,n),Ns.subVectors(r,n),_l.subVectors(t,n);let l=Us.dot(_l),c=Ns.dot(_l);if(l<=0&&c<=0)return e.copy(n);yl.subVectors(t,s);let h=Us.dot(yl),u=Ns.dot(yl);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Us,a);vl.subVectors(t,r);let f=Us.dot(vl),g=Ns.dot(vl);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Ns,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return ou.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(ou,o);let p=1/(m+_+d);return a=_*p,o=d*p,e.copy(n).addScaledVector(Us,a).addScaledVector(Ns,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},_o={h:0,s:0,l:0};function xl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ae){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=sp(t,1),e=Tn(e,0,1),n=Tn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=xl(a,r,t+1/3),this.g=xl(a,r,t),this.b=xl(a,r,t-1/3)}return fe.toWorkingColorSpace(this,s),this}setStyle(t,e=Ae){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ae){let n=od[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}copyLinearToSRGB(t){return this.r=ll(t.r),this.g=ll(t.g),this.b=ll(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ae){return fe.fromWorkingColorSpace(dn.copy(this),t),Math.round(Tn(dn.r*255,0,255))*65536+Math.round(Tn(dn.g*255,0,255))*256+Math.round(Tn(dn.b*255,0,255))}getHexString(t=Ae){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.fromWorkingColorSpace(dn.copy(this),e);let n=dn.r,s=dn.g,r=dn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.fromWorkingColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=Ae){fe.fromWorkingColorSpace(dn.copy(this),t);let e=dn.r,n=dn.g,s=dn.b;return t!==Ae?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Vi),this.setHSL(Vi.h+t,Vi.s+e,Vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vi),t.getHSL(_o);let n=ol(Vi.h,_o.h,e),s=ol(Vi.s,_o.s,e),r=ol(Vi.l,_o.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new dt;dt.NAMES=od;var _p=0,Di=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=zr(),this.name="",this.type="Material",this.blending=qs,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dl,this.blendDst=Ul,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new dt(0,0,0),this.blendAlpha=0,this.depthFunc=Bo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=As,this.stencilZFail=As,this.stencilZPass=As,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qs&&(n.blending=this.blending),this.side!==qi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Dl&&(n.blendSrc=this.blendSrc),this.blendDst!==Ul&&(n.blendDst=this.blendDst),this.blendEquation!==hs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==As&&(n.stencilFail=this.stencilFail),this.stencilZFail!==As&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==As&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Zi=class extends Di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Yu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ze=new I,yo=new Nt,He=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Wi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)yo.fromBufferAttribute(this,e),yo.applyMatrix3(t),this.setXY(e,yo.x,yo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Sr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=En(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Sr(e,this.array)),e}setX(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Sr(e,this.array)),e}setY(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Sr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Sr(e,this.array)),e}setW(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=En(e,this.array),n=En(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=En(e,this.array),n=En(n,this.array),s=En(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=En(e,this.array),n=En(n,this.array),s=En(s,this.array),r=En(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Yh&&(t.usage=this.usage),t}};var Jo=class extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var js=class extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}};var yp=0,zn=new _e,Ml=new ln,ks=new I,Dn=new Li,Ar=new Li,nn=new I,Ne=class i extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=zr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rd(t)?js:Jo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,n){return zn.makeTranslation(t,e,n),this.applyMatrix4(zn),this}scale(t,e,n){return zn.makeScale(t,e,n),this.applyMatrix4(zn),this}lookAt(t){return Ml.lookAt(t),Ml.updateMatrix(),this.applyMatrix4(Ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new oe(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ar.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(Dn.min,Ar.min),Dn.expandByPoint(nn),nn.addVectors(Dn.max,Ar.max),Dn.expandByPoint(nn)):(Dn.expandByPoint(Ar.min),Dn.expandByPoint(Ar.max))}Dn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)nn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(nn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)nn.fromBufferAttribute(o,c),l&&(ks.fromBufferAttribute(t,c),nn.add(ks)),s=Math.max(s,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let T=0;T<o;T++)c[T]=new I,h[T]=new I;let u=new I,d=new I,f=new I,g=new Nt,_=new Nt,m=new Nt,p=new I,v=new I;function y(T,W,Q){u.fromArray(s,T*3),d.fromArray(s,W*3),f.fromArray(s,Q*3),g.fromArray(a,T*2),_.fromArray(a,W*2),m.fromArray(a,Q*2),d.sub(u),f.sub(u),_.sub(g),m.sub(g);let lt=1/(_.x*m.y-m.x*_.y);isFinite(lt)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(f,-_.y).multiplyScalar(lt),v.copy(f).multiplyScalar(_.x).addScaledVector(d,-m.x).multiplyScalar(lt),c[T].add(p),c[W].add(p),c[Q].add(p),h[T].add(v),h[W].add(v),h[Q].add(v))}let E=this.groups;E.length===0&&(E=[{start:0,count:n.length}]);for(let T=0,W=E.length;T<W;++T){let Q=E[T],lt=Q.start,U=Q.count;for(let O=lt,$=lt+U;O<$;O+=3)y(n[O+0],n[O+1],n[O+2])}let R=new I,A=new I,C=new I,q=new I;function M(T){C.fromArray(r,T*3),q.copy(C);let W=c[T];R.copy(W),R.sub(C.multiplyScalar(C.dot(W))).normalize(),A.crossVectors(q,W);let lt=A.dot(h[T])<0?-1:1;l[T*4]=R.x,l[T*4+1]=R.y,l[T*4+2]=R.z,l[T*4+3]=lt}for(let T=0,W=E.length;T<W;++T){let Q=E[T],lt=Q.start,U=Q.count;for(let O=lt,$=lt+U;O<$;O+=3)M(n[O+0]),M(n[O+1]),M(n[O+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new He(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},au=new _e,as=new Dr,vo=new Ii,lu=new I,Os=new I,Fs=new I,Bs=new I,bl=new I,xo=new I,Mo=new Nt,bo=new Nt,So=new Nt,cu=new I,hu=new I,uu=new I,wo=new I,Eo=new I,pe=class extends ln{constructor(t=new Ne,e=new Zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){xo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(bl.fromBufferAttribute(u,t),a?xo.addScaledVector(bl,h):xo.addScaledVector(bl.sub(e),h))}e.add(xo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(r),as.copy(t.ray).recast(t.near),!(vo.containsPoint(as.origin)===!1&&(as.intersectSphere(vo,lu)===null||as.origin.distanceToSquared(lu)>(t.far-t.near)**2))&&(au.copy(r).invert(),as.copy(t.ray).applyMatrix4(au),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,as)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let E=v,R=y;E<R;E+=3){let A=o.getX(E),C=o.getX(E+1),q=o.getX(E+2);s=To(this,p,t,n,c,h,u,A,C,q),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let v=o.getX(m),y=o.getX(m+1),E=o.getX(m+2);s=To(this,a,t,n,c,h,u,v,y,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let E=v,R=y;E<R;E+=3){let A=E,C=E+1,q=E+2;s=To(this,p,t,n,c,h,u,A,C,q),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let v=m,y=m+1,E=m+2;s=To(this,a,t,n,c,h,u,v,y,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function vp(i,t,e,n,s,r,a,o){let l;if(t.side===pn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===qi,o),l===null)return null;Eo.copy(o),Eo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Eo);return c<e.near||c>e.far?null:{distance:c,point:Eo.clone(),object:i}}function To(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Os),i.getVertexPosition(l,Fs),i.getVertexPosition(c,Bs);let h=vp(i,t,e,n,Os,Fs,Bs,wo);if(h){s&&(Mo.fromBufferAttribute(s,o),bo.fromBufferAttribute(s,l),So.fromBufferAttribute(s,c),h.uv=ds.getInterpolation(wo,Os,Fs,Bs,Mo,bo,So,new Nt)),r&&(Mo.fromBufferAttribute(r,o),bo.fromBufferAttribute(r,l),So.fromBufferAttribute(r,c),h.uv1=ds.getInterpolation(wo,Os,Fs,Bs,Mo,bo,So,new Nt),h.uv2=h.uv1),a&&(cu.fromBufferAttribute(a,o),hu.fromBufferAttribute(a,l),uu.fromBufferAttribute(a,c),h.normal=ds.getInterpolation(wo,Os,Fs,Bs,cu,hu,uu,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new I,materialIndex:0};ds.getNormal(Os,Fs,Bs,u.normal),h.face=u}return h}var Wn=class i extends Ne{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function g(_,m,p,v,y,E,R,A,C,q,M){let T=E/C,W=R/q,Q=E/2,lt=R/2,U=A/2,O=C+1,$=q+1,j=0,K=0,Z=new I;for(let nt=0;nt<$;nt++){let ot=nt*W-lt;for(let _t=0;_t<O;_t++){let V=_t*T-Q;Z[_]=V*v,Z[m]=ot*y,Z[p]=U,c.push(Z.x,Z.y,Z.z),Z[_]=0,Z[m]=0,Z[p]=A>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(_t/C),u.push(1-nt/q),j+=1}}for(let nt=0;nt<q;nt++)for(let ot=0;ot<C;ot++){let _t=d+ot+O*nt,V=d+ot+O*(nt+1),J=d+(ot+1)+O*(nt+1),ut=d+(ot+1)+O*nt;l.push(_t,V,ut),l.push(V,J,ut),K+=6}o.addGroup(f,K,M),f+=K,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function tr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function yn(i){let t={};for(let e=0;e<i.length;e++){let n=tr(i[e]);for(let s in n)t[s]=n[s]}return t}function xp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ad(i){return i.getRenderTarget()===null?i.outputColorSpace:fe.workingColorSpace}var lr={clone:tr,merge:yn},Mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ke=class extends Di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mp,this.fragmentShader=bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=tr(t.uniforms),this.uniformsGroups=xp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Qo=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=Ci}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fn=class extends Qo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zl*2*Math.atan(Math.tan(Fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},zs=-90,Hs=1,Wl=class extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(zs,Hs,t,e);s.layers=this.layers,this.add(s);let r=new fn(zs,Hs,t,e);r.layers=this.layers,this.add(r);let a=new fn(zs,Hs,t,e);a.layers=this.layers,this.add(a);let o=new fn(zs,Hs,t,e);o.layers=this.layers,this.add(o);let l=new fn(zs,Hs,t,e);l.layers=this.layers,this.add(l);let c=new fn(zs,Hs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},jo=class extends Gn{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Zs,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xl=class extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(Lr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===ms?Ae:Mn),this.texture=new jo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Hn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wn(5,5,5),r=new ke({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:di});r.uniforms.tEquirect.value=e;let a=new pe(s,r),o=e.minFilter;return e.minFilter===Pi&&(e.minFilter=Hn),new Wl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Sl=new I,Sp=new I,wp=new Qt,Ri=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Sl.subVectors(n,e).cross(Sp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Sl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||wp.getNormalMatrix(t),s=this.coplanarPoint(Sl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ls=new Ii,Ao=new I,Ur=class{constructor(t=new Ri,e=new Ri,n=new Ri,s=new Ri,r=new Ri,a=new Ri){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ci){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],v=s[13],y=s[14],E=s[15];if(n[0].setComponents(l-r,d-c,m-f,E-p).normalize(),n[1].setComponents(l+r,d+c,m+f,E+p).normalize(),n[2].setComponents(l+a,d+h,m+g,E+v).normalize(),n[3].setComponents(l-a,d-h,m-g,E-v).normalize(),n[4].setComponents(l-o,d-u,m-_,E-y).normalize(),e===Ci)n[5].setComponents(l+o,d+u,m+_,E+y).normalize();else if(e===Xo)n[5].setComponents(o,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(t){return ls.center.set(0,0,0),ls.radius=.7071067811865476,ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ao.x=s.normal.x>0?t.max.x:t.min.x,Ao.y=s.normal.y>0?t.max.y:t.min.y,Ao.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ao)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ld(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ep(i,t){let e=t.isWebGL2,n=new WeakMap;function s(c,h){let u=c.array,d=c.usage,f=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,d),c.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)_=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,u){let d=h.array,f=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,c),f.count===-1&&g.length===0&&i.bufferSubData(u,0,d),g.length!==0){for(let _=0,m=g.length;_<m;_++){let p=g[_];e?i.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):i.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(e?i.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):i.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var Nr=class i extends Ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let v=p*d-a;for(let y=0;y<c;y++){let E=y*u-r;g.push(E,-v,0),_.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let y=v+c*p,E=v+c*(p+1),R=v+1+c*(p+1),A=v+1+c*p;f.push(y,E,A),f.push(E,R,A)}this.setIndex(f),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ap=`#ifdef USE_ALPHAHASH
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
#endif`,Rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pp=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Lp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ip=`#ifdef USE_AOMAP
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
#endif`,Dp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Up=`#ifdef USE_BATCHING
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
#endif`,Np=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Op=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bp=`#ifdef USE_IRIDESCENCE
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
#endif`,zp=`#ifdef USE_BUMPMAP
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
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Zp=`#define PI 3.141592653589793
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
} // validated`,Kp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jp=`vec3 transformedNormal = objectNormal;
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
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",im=`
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
}`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lm=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,um=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fm=`#ifdef USE_GRADIENTMAP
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
}`,pm=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,mm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ym=`uniform bool receiveShadow;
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
#endif`,vm=`#ifdef USE_ENVMAP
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
#endif`,xm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wm=`PhysicalMaterial material;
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
#endif`,Em=`struct PhysicalMaterial {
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
}`,Tm=`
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
#endif`,Am=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Im=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Dm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Um=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,km=`#if defined( USE_POINTS_UV )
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
#endif`,Om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zm=`#ifdef USE_MORPHNORMALS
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
#endif`,Hm=`#ifdef USE_MORPHTARGETS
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
#endif`,Vm=`#ifdef USE_MORPHTARGETS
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
#endif`,Gm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$m=`#ifdef USE_NORMALMAP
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
#endif`,Zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e0=`#ifdef PREMULTIPLIED_ALPHA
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
#endif`,s0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h0=`float getShadowMask() {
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
}`,u0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d0=`#ifdef USE_SKINNING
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
#endif`,_0=`#if defined( TONE_MAPPING )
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,x0=`#ifdef USE_TRANSMISSION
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
}`,T0=`uniform sampler2D t2D;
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,C0=`varying vec3 vWorldDirection;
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
}`,L0=`#include <common>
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
}`,I0=`#if DEPTH_PACKING == 3200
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`uniform float scale;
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
}`,F0=`uniform vec3 diffuse;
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
}`,z0=`uniform vec3 diffuse;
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
}`,H0=`#define LAMBERT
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
}`,V0=`#define LAMBERT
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
}`,X0=`#define NORMAL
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
}`,q0=`#define NORMAL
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
}`,Y0=`#define PHONG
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
}`,$0=`#define PHONG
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
}`,K0=`#define STANDARD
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
}`,J0=`#define TOON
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
}`,Q0=`#define TOON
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
}`,j0=`uniform float size;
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
}`,tg=`uniform vec3 diffuse;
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
}`,eg=`#include <common>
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
}`,ng=`uniform vec3 color;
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
}`,ig=`uniform float rotation;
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
}`,sg=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:Tp,alphahash_pars_fragment:Ap,alphamap_fragment:Rp,alphamap_pars_fragment:Cp,alphatest_fragment:Pp,alphatest_pars_fragment:Lp,aomap_fragment:Ip,aomap_pars_fragment:Dp,batching_pars_vertex:Up,batching_vertex:Np,begin_vertex:kp,beginnormal_vertex:Op,bsdfs:Fp,iridescence_fragment:Bp,bumpmap_pars_fragment:zp,clipping_planes_fragment:Hp,clipping_planes_pars_fragment:Vp,clipping_planes_pars_vertex:Gp,clipping_planes_vertex:Wp,color_fragment:Xp,color_pars_fragment:qp,color_pars_vertex:Yp,color_vertex:$p,common:Zp,cube_uv_reflection_fragment:Kp,defaultnormal_vertex:Jp,displacementmap_pars_vertex:Qp,displacementmap_vertex:jp,emissivemap_fragment:tm,emissivemap_pars_fragment:em,colorspace_fragment:nm,colorspace_pars_fragment:im,envmap_fragment:sm,envmap_common_pars_fragment:rm,envmap_pars_fragment:om,envmap_pars_vertex:am,envmap_physical_pars_fragment:vm,envmap_vertex:lm,fog_vertex:cm,fog_pars_vertex:hm,fog_fragment:um,fog_pars_fragment:dm,gradientmap_pars_fragment:fm,lightmap_fragment:pm,lightmap_pars_fragment:mm,lights_lambert_fragment:gm,lights_lambert_pars_fragment:_m,lights_pars_begin:ym,lights_toon_fragment:xm,lights_toon_pars_fragment:Mm,lights_phong_fragment:bm,lights_phong_pars_fragment:Sm,lights_physical_fragment:wm,lights_physical_pars_fragment:Em,lights_fragment_begin:Tm,lights_fragment_maps:Am,lights_fragment_end:Rm,logdepthbuf_fragment:Cm,logdepthbuf_pars_fragment:Pm,logdepthbuf_pars_vertex:Lm,logdepthbuf_vertex:Im,map_fragment:Dm,map_pars_fragment:Um,map_particle_fragment:Nm,map_particle_pars_fragment:km,metalnessmap_fragment:Om,metalnessmap_pars_fragment:Fm,morphcolor_vertex:Bm,morphnormal_vertex:zm,morphtarget_pars_vertex:Hm,morphtarget_vertex:Vm,normal_fragment_begin:Gm,normal_fragment_maps:Wm,normal_pars_fragment:Xm,normal_pars_vertex:qm,normal_vertex:Ym,normalmap_pars_fragment:$m,clearcoat_normal_fragment_begin:Zm,clearcoat_normal_fragment_maps:Km,clearcoat_pars_fragment:Jm,iridescence_pars_fragment:Qm,opaque_fragment:jm,packing:t0,premultiplied_alpha_fragment:e0,project_vertex:n0,dithering_fragment:i0,dithering_pars_fragment:s0,roughnessmap_fragment:r0,roughnessmap_pars_fragment:o0,shadowmap_pars_fragment:a0,shadowmap_pars_vertex:l0,shadowmap_vertex:c0,shadowmask_pars_fragment:h0,skinbase_vertex:u0,skinning_pars_vertex:d0,skinning_vertex:f0,skinnormal_vertex:p0,specularmap_fragment:m0,specularmap_pars_fragment:g0,tonemapping_fragment:_0,tonemapping_pars_fragment:y0,transmission_fragment:v0,transmission_pars_fragment:x0,uv_pars_fragment:M0,uv_pars_vertex:b0,uv_vertex:S0,worldpos_vertex:w0,background_vert:E0,background_frag:T0,backgroundCube_vert:A0,backgroundCube_frag:R0,cube_vert:C0,cube_frag:P0,depth_vert:L0,depth_frag:I0,distanceRGBA_vert:D0,distanceRGBA_frag:U0,equirect_vert:N0,equirect_frag:k0,linedashed_vert:O0,linedashed_frag:F0,meshbasic_vert:B0,meshbasic_frag:z0,meshlambert_vert:H0,meshlambert_frag:V0,meshmatcap_vert:G0,meshmatcap_frag:W0,meshnormal_vert:X0,meshnormal_frag:q0,meshphong_vert:Y0,meshphong_frag:$0,meshphysical_vert:Z0,meshphysical_frag:K0,meshtoon_vert:J0,meshtoon_frag:Q0,points_vert:j0,points_frag:tg,shadow_vert:eg,shadow_frag:ng,sprite_vert:ig,sprite_frag:sg},ht={common:{diffuse:{value:new dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new dt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},ui={basic:{uniforms:yn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:yn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new dt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:yn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:yn([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:yn([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new dt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:yn([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:yn([ht.points,ht.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:yn([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:yn([ht.common,ht.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:yn([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:yn([ht.sprite,ht.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:yn([ht.common,ht.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:yn([ht.lights,ht.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};ui.physical={uniforms:yn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new dt(0)},specularColor:{value:new dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Ro={r:0,b:0,g:0};function rg(i,t,e,n,s,r,a){let o=new dt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(m,p){let v=!1,y=p.isScene===!0?p.background:null;y&&y.isTexture&&(y=(p.backgroundBlurriness>0?e:t).get(y)),y===null?_(o,l):y&&y.isColor&&(_(y,1),v=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),y&&(y.isCubeTexture||y.mapping===ua)?(h===void 0&&(h=new pe(new Wn(1,1,1),new ke({name:"BackgroundCubeMaterial",uniforms:tr(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=fe.getTransfer(y.colorSpace)!==Ee,(u!==y||d!==y.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new pe(new Nr(2,2),new ke({name:"BackgroundMaterial",uniforms:tr(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=fe.getTransfer(y.colorSpace)!==Ee,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function _(m,p){m.getRGB(Ro,ad(i)),n.buffers.color.setClear(Ro.r,Ro.g,Ro.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(m,p=1){o.set(m),l=p,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,_(o,l)},render:g}}function og(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=m(null),c=l,h=!1;function u(U,O,$,j,K){let Z=!1;if(a){let nt=_(j,$,O);c!==nt&&(c=nt,f(c.object)),Z=p(U,j,$,K),Z&&v(U,j,$,K)}else{let nt=O.wireframe===!0;(c.geometry!==j.id||c.program!==$.id||c.wireframe!==nt)&&(c.geometry=j.id,c.program=$.id,c.wireframe=nt,Z=!0)}K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),(Z||h)&&(h=!1,q(U,O,$,j),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function f(U){return n.isWebGL2?i.bindVertexArray(U):r.bindVertexArrayOES(U)}function g(U){return n.isWebGL2?i.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function _(U,O,$){let j=$.wireframe===!0,K=o[U.id];K===void 0&&(K={},o[U.id]=K);let Z=K[O.id];Z===void 0&&(Z={},K[O.id]=Z);let nt=Z[j];return nt===void 0&&(nt=m(d()),Z[j]=nt),nt}function m(U){let O=[],$=[],j=[];for(let K=0;K<s;K++)O[K]=0,$[K]=0,j[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:$,attributeDivisors:j,object:U,attributes:{},index:null}}function p(U,O,$,j){let K=c.attributes,Z=O.attributes,nt=0,ot=$.getAttributes();for(let _t in ot)if(ot[_t].location>=0){let J=K[_t],ut=Z[_t];if(ut===void 0&&(_t==="instanceMatrix"&&U.instanceMatrix&&(ut=U.instanceMatrix),_t==="instanceColor"&&U.instanceColor&&(ut=U.instanceColor)),J===void 0||J.attribute!==ut||ut&&J.data!==ut.data)return!0;nt++}return c.attributesNum!==nt||c.index!==j}function v(U,O,$,j){let K={},Z=O.attributes,nt=0,ot=$.getAttributes();for(let _t in ot)if(ot[_t].location>=0){let J=Z[_t];J===void 0&&(_t==="instanceMatrix"&&U.instanceMatrix&&(J=U.instanceMatrix),_t==="instanceColor"&&U.instanceColor&&(J=U.instanceColor));let ut={};ut.attribute=J,J&&J.data&&(ut.data=J.data),K[_t]=ut,nt++}c.attributes=K,c.attributesNum=nt,c.index=j}function y(){let U=c.newAttributes;for(let O=0,$=U.length;O<$;O++)U[O]=0}function E(U){R(U,0)}function R(U,O){let $=c.newAttributes,j=c.enabledAttributes,K=c.attributeDivisors;$[U]=1,j[U]===0&&(i.enableVertexAttribArray(U),j[U]=1),K[U]!==O&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,O),K[U]=O)}function A(){let U=c.newAttributes,O=c.enabledAttributes;for(let $=0,j=O.length;$<j;$++)O[$]!==U[$]&&(i.disableVertexAttribArray($),O[$]=0)}function C(U,O,$,j,K,Z,nt){nt===!0?i.vertexAttribIPointer(U,O,$,K,Z):i.vertexAttribPointer(U,O,$,j,K,Z)}function q(U,O,$,j){if(n.isWebGL2===!1&&(U.isInstancedMesh||j.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;y();let K=j.attributes,Z=$.getAttributes(),nt=O.defaultAttributeValues;for(let ot in Z){let _t=Z[ot];if(_t.location>=0){let V=K[ot];if(V===void 0&&(ot==="instanceMatrix"&&U.instanceMatrix&&(V=U.instanceMatrix),ot==="instanceColor"&&U.instanceColor&&(V=U.instanceColor)),V!==void 0){let J=V.normalized,ut=V.itemSize,Mt=e.get(V);if(Mt===void 0)continue;let bt=Mt.buffer,Ct=Mt.type,Dt=Mt.bytesPerElement,Pt=n.isWebGL2===!0&&(Ct===i.INT||Ct===i.UNSIGNED_INT||V.gpuType===Zu);if(V.isInterleavedBufferAttribute){let te=V.data,F=te.stride,je=V.offset;if(te.isInstancedInterleavedBuffer){for(let Lt=0;Lt<_t.locationSize;Lt++)R(_t.location+Lt,te.meshPerAttribute);U.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Lt=0;Lt<_t.locationSize;Lt++)E(_t.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,bt);for(let Lt=0;Lt<_t.locationSize;Lt++)C(_t.location+Lt,ut/_t.locationSize,Ct,J,F*Dt,(je+ut/_t.locationSize*Lt)*Dt,Pt)}else{if(V.isInstancedBufferAttribute){for(let te=0;te<_t.locationSize;te++)R(_t.location+te,V.meshPerAttribute);U.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let te=0;te<_t.locationSize;te++)E(_t.location+te);i.bindBuffer(i.ARRAY_BUFFER,bt);for(let te=0;te<_t.locationSize;te++)C(_t.location+te,ut/_t.locationSize,Ct,J,ut*Dt,ut/_t.locationSize*te*Dt,Pt)}}else if(nt!==void 0){let J=nt[ot];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(_t.location,J);break;case 3:i.vertexAttrib3fv(_t.location,J);break;case 4:i.vertexAttrib4fv(_t.location,J);break;default:i.vertexAttrib1fv(_t.location,J)}}}}A()}function M(){Q();for(let U in o){let O=o[U];for(let $ in O){let j=O[$];for(let K in j)g(j[K].object),delete j[K];delete O[$]}delete o[U]}}function T(U){if(o[U.id]===void 0)return;let O=o[U.id];for(let $ in O){let j=O[$];for(let K in j)g(j[K].object),delete j[K];delete O[$]}delete o[U.id]}function W(U){for(let O in o){let $=o[O];if($[U.id]===void 0)continue;let j=$[U.id];for(let K in j)g(j[K].object),delete j[K];delete $[U.id]}}function Q(){lt(),h=!0,c!==l&&(c=l,f(c.object))}function lt(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:Q,resetDefaultState:lt,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfProgram:W,initAttributes:y,enableAttribute:E,disableUnusedAttributes:A}}function ag(i,t,e,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,d){if(d===0)return;let f,g;if(s)f=i,g="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,h,u,d),e.update(u,r,d)}function c(h,u,d){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_];e.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function lg(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=d>0,E=a||t.has("OES_texture_float"),R=y&&E,A=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:v,vertexTextures:y,floatFragmentTextures:E,floatVertexTextures:R,maxSamples:A}}function cg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ri,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,y=v*4,E=p.clippingState||null;l.value=E,E=h(g,d,y,f);for(let R=0;R!==y;++R)E[R]=e[R];p.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,E=f;y!==_;++y,E+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(m,E),m[E+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function hg(i){let t=new WeakMap;function e(a,o){return o===Nl?a.mapping=Zs:o===kl&&(a.mapping=Ks),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Nl||o===kl)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Xl(l.height/2);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var er=class extends Qo{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ws=4,du=[.125,.215,.35,.446,.526,.582],us=20,wl=new er,fu=new dt,El=null,Tl=0,Al=0,cs=(1+Math.sqrt(5))/2,Vs=1/cs,pu=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,cs,Vs),new I(0,cs,-Vs),new I(Vs,0,cs),new I(-Vs,0,cs),new I(cs,Vs,0),new I(-cs,Vs,0)],nr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){El=this._renderer.getRenderTarget(),Tl=this._renderer.getActiveCubeFace(),Al=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_u(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(El,Tl,Al),t.scissorTest=!1,Co(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Zs||t.mapping===Ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),El=this._renderer.getRenderTarget(),Tl=this._renderer.getActiveCubeFace(),Al=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Hn,minFilter:Hn,generateMipmaps:!1,type:Un,format:ti,colorSpace:ei,depthBuffer:!1},s=mu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ug(r)),this._blurMaterial=dg(r,t,e)}return s}_compileMaterial(t){let e=new pe(this._lodPlanes[0],t);this._renderer.compile(e,wl)}_sceneToCubeUV(t,e,n,s){let o=new fn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(fu),h.toneMapping=fi,h.autoClear=!1;let f=new Zi({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),g=new pe(new Wn,f),_=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(fu),_=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):v===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let y=this._cubeSize;Co(s,v*y,p>2?y:0,y,y),h.setRenderTarget(s),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Zs||t.mapping===Ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_u()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new pe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Co(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,wl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=pu[(s-1)%pu.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new pe(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*us-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):us;m>us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${us}`);let p=[],v=0;for(let C=0;C<us;++C){let q=C/_,M=Math.exp(-q*q/2);p.push(M),C===0?v+=M:C<m&&(v+=2*M)}for(let C=0;C<p.length;C++)p[C]=p[C]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let E=this._sizeLods[s],R=3*E*(s>y-Ws?s-y+Ws:0),A=4*(this._cubeSize-E);Co(e,R,A,3*E,2*E),l.setRenderTarget(e),l.render(u,wl)}};function ug(i){let t=[],e=[],n=[],s=i,r=i-Ws+1+du.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Ws?l=du[a-i+Ws-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,v=new Float32Array(_*g*f),y=new Float32Array(m*g*f),E=new Float32Array(p*g*f);for(let A=0;A<f;A++){let C=A%3*2/3-1,q=A>2?0:-1,M=[C,q,0,C+2/3,q,0,C+2/3,q+1,0,C,q,0,C+2/3,q+1,0,C,q+1,0];v.set(M,_*g*A),y.set(d,m*g*A);let T=[A,A,A,A,A,A];E.set(T,p*g*A)}let R=new Ne;R.setAttribute("position",new He(v,_)),R.setAttribute("uv",new He(y,m)),R.setAttribute("faceIndex",new He(E,p)),t.push(R),s>Ws&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function mu(i,t,e){let n=new an(i,t,e);return n.texture.mapping=ua,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Co(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function dg(i,t,e){let n=new Float32Array(us),s=new I(0,1,0);return new ke({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Mc(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function gu(){return new ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mc(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function _u(){return new ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function Mc(){return`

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
	`}function fg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Nl||l===kl,h=l===Zs||l===Ks;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new nr(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new nr(i));let d=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function pg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function mg(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let v=f.array;_=f.version;for(let y=0,E=v.length;y<E;y+=3){let R=v[y+0],A=v[y+1],C=v[y+2];d.push(R,A,A,C,C,R)}}else if(g!==void 0){let v=g.array;_=g.version;for(let y=0,E=v.length/3-1;y<E;y+=3){let R=y+0,A=y+1,C=y+2;d.push(R,A,A,C,C,R)}}else return;let m=new(rd(d)?js:Jo)(d,1);m.version=_;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function gg(i,t,e,n){let s=n.isWebGL2,r;function a(f){r=f}let o,l;function c(f){o=f.type,l=f.bytesPerElement}function h(f,g){i.drawElements(r,g,o,f*l),e.update(g,r,1)}function u(f,g,_){if(_===0)return;let m,p;if(s)m=i,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,o,f*l,_),e.update(g,r,_)}function d(f,g,_){if(_===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<_;p++)this.render(f[p]/l,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,o,f,0,_);let p=0;for(let v=0;v<_;v++)p+=g[v];e.update(p,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function _g(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function yg(i,t){return i[0]-t[0]}function vg(i,t){return Math.abs(t[1])-Math.abs(i[1])}function xg(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,a=new Re,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0,_=r.get(h);if(_===void 0||_.count!==g){let U=function(){Q.dispose(),r.delete(h),h.removeEventListener("dispose",U)};_!==void 0&&_.texture.dispose();let v=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,E=h.morphAttributes.color!==void 0,R=h.morphAttributes.position||[],A=h.morphAttributes.normal||[],C=h.morphAttributes.color||[],q=0;v===!0&&(q=1),y===!0&&(q=2),E===!0&&(q=3);let M=h.attributes.position.count*q,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let W=new Float32Array(M*T*4*g),Q=new Zo(W,M,T,g);Q.type=Wi,Q.needsUpdate=!0;let lt=q*4;for(let O=0;O<g;O++){let $=R[O],j=A[O],K=C[O],Z=M*T*4*O;for(let nt=0;nt<$.count;nt++){let ot=nt*lt;v===!0&&(a.fromBufferAttribute($,nt),W[Z+ot+0]=a.x,W[Z+ot+1]=a.y,W[Z+ot+2]=a.z,W[Z+ot+3]=0),y===!0&&(a.fromBufferAttribute(j,nt),W[Z+ot+4]=a.x,W[Z+ot+5]=a.y,W[Z+ot+6]=a.z,W[Z+ot+7]=0),E===!0&&(a.fromBufferAttribute(K,nt),W[Z+ot+8]=a.x,W[Z+ot+9]=a.y,W[Z+ot+10]=a.z,W[Z+ot+11]=K.itemSize===4?a.w:1)}}_={count:g,texture:Q,size:new Nt(M,T)},r.set(h,_),h.addEventListener("dispose",U)}let m=0;for(let v=0;v<d.length;v++)m+=d[v];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",p),u.getUniforms().setValue(i,"morphTargetInfluences",d),u.getUniforms().setValue(i,"morphTargetsTexture",_.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}else{let f=d===void 0?0:d.length,g=n[h.id];if(g===void 0||g.length!==f){g=[];for(let y=0;y<f;y++)g[y]=[y,0];n[h.id]=g}for(let y=0;y<f;y++){let E=g[y];E[0]=y,E[1]=d[y]}g.sort(vg);for(let y=0;y<8;y++)y<f&&g[y][1]?(o[y][0]=g[y][0],o[y][1]=g[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(yg);let _=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let y=0;y<8;y++){let E=o[y],R=E[0],A=E[1];R!==Number.MAX_SAFE_INTEGER&&A?(_&&h.getAttribute("morphTarget"+y)!==_[R]&&h.setAttribute("morphTarget"+y,_[R]),m&&h.getAttribute("morphNormal"+y)!==m[R]&&h.setAttribute("morphNormal"+y,m[R]),s[y]=A,p+=A):(_&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),m&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let v=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",v),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function Mg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var ta=class extends Gn{constructor(t,e,n,s,r,a,o,l,c,h){if(h=h!==void 0?h:ps,h!==ps&&h!==Js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ps&&(n=Gi),n===void 0&&h===Js&&(n=fs),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ze,this.minFilter=l!==void 0?l:ze,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},cd=new Gn,hd=new ta(1,1);hd.compareFunction=sd;var ud=new Zo,dd=new Gl,fd=new jo,yu=[],vu=[],xu=new Float32Array(16),Mu=new Float32Array(9),bu=new Float32Array(4);function cr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=yu[s];if(r===void 0&&(r=new Float32Array(s),yu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function fa(i,t){let e=vu[t];e===void 0&&(e=new Int32Array(t),vu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function bg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function Eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function Tg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,n))return;bu.set(n),i.uniformMatrix2fv(this.addr,!1,bu),Je(e,n)}}function Ag(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,n))return;Mu.set(n),i.uniformMatrix3fv(this.addr,!1,Mu),Je(e,n)}}function Rg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,n))return;xu.set(n),i.uniformMatrix4fv(this.addr,!1,xu),Je(e,n)}}function Cg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function Lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function Ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function Dg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function Og(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?hd:cd;e.setTexture2D(t||r,s)}function Fg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||dd,s)}function Bg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||fd,s)}function zg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ud,s)}function Hg(i){switch(i){case 5126:return bg;case 35664:return Sg;case 35665:return wg;case 35666:return Eg;case 35674:return Tg;case 35675:return Ag;case 35676:return Rg;case 5124:case 35670:return Cg;case 35667:case 35671:return Pg;case 35668:case 35672:return Lg;case 35669:case 35673:return Ig;case 5125:return Dg;case 36294:return Ug;case 36295:return Ng;case 36296:return kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return Fg;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return zg}}function Vg(i,t){i.uniform1fv(this.addr,t)}function Gg(i,t){let e=cr(t,this.size,2);i.uniform2fv(this.addr,e)}function Wg(i,t){let e=cr(t,this.size,3);i.uniform3fv(this.addr,e)}function Xg(i,t){let e=cr(t,this.size,4);i.uniform4fv(this.addr,e)}function qg(i,t){let e=cr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Yg(i,t){let e=cr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $g(i,t){let e=cr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Zg(i,t){i.uniform1iv(this.addr,t)}function Kg(i,t){i.uniform2iv(this.addr,t)}function Jg(i,t){i.uniform3iv(this.addr,t)}function Qg(i,t){i.uniform4iv(this.addr,t)}function jg(i,t){i.uniform1uiv(this.addr,t)}function t_(i,t){i.uniform2uiv(this.addr,t)}function e_(i,t){i.uniform3uiv(this.addr,t)}function n_(i,t){i.uniform4uiv(this.addr,t)}function i_(i,t,e){let n=this.cache,s=t.length,r=fa(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||cd,r[a])}function s_(i,t,e){let n=this.cache,s=t.length,r=fa(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||dd,r[a])}function r_(i,t,e){let n=this.cache,s=t.length,r=fa(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||fd,r[a])}function o_(i,t,e){let n=this.cache,s=t.length,r=fa(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ud,r[a])}function a_(i){switch(i){case 5126:return Vg;case 35664:return Gg;case 35665:return Wg;case 35666:return Xg;case 35674:return qg;case 35675:return Yg;case 35676:return $g;case 5124:case 35670:return Zg;case 35667:case 35671:return Kg;case 35668:case 35672:return Jg;case 35669:case 35673:return Qg;case 5125:return jg;case 36294:return t_;case 36295:return e_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return o_}}var ql=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Hg(e.type)}},Yl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=a_(e.type)}},$l=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Rl=/(\w+)(\])?(\[|\.)?/g;function Su(i,t){i.seq.push(t),i.map[t.id]=t}function l_(i,t,e){let n=i.name,s=n.length;for(Rl.lastIndex=0;;){let r=Rl.exec(n),a=Rl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Su(e,c===void 0?new ql(o,i,t):new Yl(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new $l(o),Su(e,u)),e=u}}}var $s=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);l_(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function wu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var c_=37297,h_=0;function u_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function d_(i){let t=fe.getPrimaries(fe.workingColorSpace),e=fe.getPrimaries(i),n;switch(t===e?n="":t===Wo&&e===Go?n="LinearDisplayP3ToLinearSRGB":t===Go&&e===Wo&&(n="LinearSRGBToLinearDisplayP3"),i){case ei:case da:return[n,"LinearTransferOETF"];case Ae:case xc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Eu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+u_(i.getShaderSource(t),a)}else return s}function f_(i,t){let e=d_(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function p_(i,t){let e;switch(t){case Df:e="Linear";break;case Uf:e="Reinhard";break;case Nf:e="OptimizedCineon";break;case kf:e="ACESFilmic";break;case Ff:e="AgX";break;case Of:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function m_(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Xs).join(`
`)}function g_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Xs).join(`
`)}function __(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function y_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Xs(i){return i!==""}function Tu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Au(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var v_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zl(i){return i.replace(v_,M_)}var x_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function M_(i,t){let e=Xt[t];if(e===void 0){let n=x_.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Zl(e)}var b_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ru(i){return i.replace(b_,S_)}function S_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cu(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function w_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===qu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===yc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ai&&(t="SHADOWMAP_TYPE_VSM"),t}function E_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Zs:case Ks:t="ENVMAP_TYPE_CUBE";break;case ua:t="ENVMAP_TYPE_CUBE_UV";break}return t}function T_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ks:t="ENVMAP_MODE_REFRACTION";break}return t}function A_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Yu:t="ENVMAP_BLENDING_MULTIPLY";break;case Lf:t="ENVMAP_BLENDING_MIX";break;case If:t="ENVMAP_BLENDING_ADD";break}return t}function R_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function C_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=w_(e),c=E_(e),h=T_(e),u=A_(e),d=R_(e),f=e.isWebGL2?"":m_(e),g=g_(e),_=__(r),m=s.createProgram(),p,v,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Xs).join(`
`),p.length>0&&(p+=`
`),v=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Xs).join(`
`),v.length>0&&(v+=`
`)):(p=[Cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xs).join(`
`),v=[f,Cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?Xt.tonemapping_pars_fragment:"",e.toneMapping!==fi?p_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,f_("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xs).join(`
`)),a=Zl(a),a=Tu(a,e),a=Au(a,e),o=Zl(o),o=Tu(o,e),o=Au(o,e),a=Ru(a),o=Ru(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===$h?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let E=y+p+a,R=y+v+o,A=wu(s,s.VERTEX_SHADER,E),C=wu(s,s.FRAGMENT_SHADER,R);s.attachShader(m,A),s.attachShader(m,C),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function q(Q){if(i.debug.checkShaderErrors){let lt=s.getProgramInfoLog(m).trim(),U=s.getShaderInfoLog(A).trim(),O=s.getShaderInfoLog(C).trim(),$=!0,j=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,A,C);else{let K=Eu(s,A,"vertex"),Z=Eu(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+lt+`
`+K+`
`+Z)}else lt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",lt):(U===""||O==="")&&(j=!1);j&&(Q.diagnostics={runnable:$,programLog:lt,vertexShader:{log:U,prefix:p},fragmentShader:{log:O,prefix:v}})}s.deleteShader(A),s.deleteShader(C),M=new $s(s,m),T=y_(s,m)}let M;this.getUniforms=function(){return M===void 0&&q(this),M};let T;this.getAttributes=function(){return T===void 0&&q(this),T};let W=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=s.getProgramParameter(m,c_)),W},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=h_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=C,this}var P_=0,Kl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Jl(t),e.set(t,n)),n}},Jl=class{constructor(t){this.id=P_++,this.code=t,this.usedTimes=0}};function L_(i,t,e,n,s,r,a){let o=new Ko,l=new Kl,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return M===0?"uv":`uv${M}`}function m(M,T,W,Q,lt){let U=Q.fog,O=lt.geometry,$=M.isMeshStandardMaterial?Q.environment:null,j=(M.isMeshStandardMaterial?e:t).get(M.envMap||$),K=j&&j.mapping===ua?j.image.height:null,Z=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let nt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ot=nt!==void 0?nt.length:0,_t=0;O.morphAttributes.position!==void 0&&(_t=1),O.morphAttributes.normal!==void 0&&(_t=2),O.morphAttributes.color!==void 0&&(_t=3);let V,J,ut,Mt;if(Z){let gn=ui[Z];V=gn.vertexShader,J=gn.fragmentShader}else V=M.vertexShader,J=M.fragmentShader,l.update(M),ut=l.getVertexShaderID(M),Mt=l.getFragmentShaderID(M);let bt=i.getRenderTarget(),Ct=lt.isInstancedMesh===!0,Dt=lt.isBatchedMesh===!0,Pt=!!M.map,te=!!M.matcap,F=!!j,je=!!M.aoMap,Lt=!!M.lightMap,Ht=!!M.bumpMap,St=!!M.normalMap,De=!!M.displacementMap,qt=!!M.emissiveMap,w=!!M.metalnessMap,x=!!M.roughnessMap,z=M.anisotropy>0,rt=M.clearcoat>0,st=M.iridescence>0,at=M.sheen>0,wt=M.transmission>0,gt=z&&!!M.anisotropyMap,vt=rt&&!!M.clearcoatMap,kt=rt&&!!M.clearcoatNormalMap,Yt=rt&&!!M.clearcoatRoughnessMap,it=st&&!!M.iridescenceMap,de=st&&!!M.iridescenceThicknessMap,jt=at&&!!M.sheenColorMap,zt=at&&!!M.sheenRoughnessMap,Rt=!!M.specularMap,xt=!!M.specularColorMap,Wt=!!M.specularIntensityMap,ue=wt&&!!M.transmissionMap,Fe=wt&&!!M.thicknessMap,Kt=!!M.gradientMap,ct=!!M.alphaMap,D=M.alphaTest>0,ft=!!M.alphaHash,pt=!!M.extensions,Ft=!!O.attributes.uv1,It=!!O.attributes.uv2,Me=!!O.attributes.uv3,be=fi;return M.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(be=i.toneMapping),{isWebGL2:h,shaderID:Z,shaderType:M.type,shaderName:M.name,vertexShader:V,fragmentShader:J,defines:M.defines,customVertexShaderID:ut,customFragmentShaderID:Mt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Dt,instancing:Ct,instancingColor:Ct&&lt.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:bt===null?i.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:ei,map:Pt,matcap:te,envMap:F,envMapMode:F&&j.mapping,envMapCubeUVHeight:K,aoMap:je,lightMap:Lt,bumpMap:Ht,normalMap:St,displacementMap:d&&De,emissiveMap:qt,normalMapObjectSpace:St&&M.normalMapType===Kf,normalMapTangentSpace:St&&M.normalMapType===id,metalnessMap:w,roughnessMap:x,anisotropy:z,anisotropyMap:gt,clearcoat:rt,clearcoatMap:vt,clearcoatNormalMap:kt,clearcoatRoughnessMap:Yt,iridescence:st,iridescenceMap:it,iridescenceThicknessMap:de,sheen:at,sheenColorMap:jt,sheenRoughnessMap:zt,specularMap:Rt,specularColorMap:xt,specularIntensityMap:Wt,transmission:wt,transmissionMap:ue,thicknessMap:Fe,gradientMap:Kt,opaque:M.transparent===!1&&M.blending===qs,alphaMap:ct,alphaTest:D,alphaHash:ft,combine:M.combine,mapUv:Pt&&_(M.map.channel),aoMapUv:je&&_(M.aoMap.channel),lightMapUv:Lt&&_(M.lightMap.channel),bumpMapUv:Ht&&_(M.bumpMap.channel),normalMapUv:St&&_(M.normalMap.channel),displacementMapUv:De&&_(M.displacementMap.channel),emissiveMapUv:qt&&_(M.emissiveMap.channel),metalnessMapUv:w&&_(M.metalnessMap.channel),roughnessMapUv:x&&_(M.roughnessMap.channel),anisotropyMapUv:gt&&_(M.anisotropyMap.channel),clearcoatMapUv:vt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:kt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Yt&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:it&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:de&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:jt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:zt&&_(M.sheenRoughnessMap.channel),specularMapUv:Rt&&_(M.specularMap.channel),specularColorMapUv:xt&&_(M.specularColorMap.channel),specularIntensityMapUv:Wt&&_(M.specularIntensityMap.channel),transmissionMapUv:ue&&_(M.transmissionMap.channel),thicknessMapUv:Fe&&_(M.thicknessMap.channel),alphaMapUv:ct&&_(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(St||z),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,vertexUv1s:Ft,vertexUv2s:It,vertexUv3s:Me,pointsUvs:lt.isPoints===!0&&!!O.attributes.uv&&(Pt||ct),fog:!!U,useFog:M.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:lt.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:_t,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&W.length>0,shadowMapType:i.shadowMap.type,toneMapping:be,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Pt&&M.map.isVideoTexture===!0&&fe.getTransfer(M.map.colorSpace)===Ee,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===vn,flipSided:M.side===pn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:pt&&M.extensions.derivatives===!0,extensionFragDepth:pt&&M.extensions.fragDepth===!0,extensionDrawBuffers:pt&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:pt&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:pt&&M.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function p(M){let T=[];if(M.shaderID?T.push(M.shaderID):(T.push(M.customVertexShaderID),T.push(M.customFragmentShaderID)),M.defines!==void 0)for(let W in M.defines)T.push(W),T.push(M.defines[W]);return M.isRawShaderMaterial===!1&&(v(T,M),y(T,M),T.push(i.outputColorSpace)),T.push(M.customProgramCacheKey),T.join()}function v(M,T){M.push(T.precision),M.push(T.outputColorSpace),M.push(T.envMapMode),M.push(T.envMapCubeUVHeight),M.push(T.mapUv),M.push(T.alphaMapUv),M.push(T.lightMapUv),M.push(T.aoMapUv),M.push(T.bumpMapUv),M.push(T.normalMapUv),M.push(T.displacementMapUv),M.push(T.emissiveMapUv),M.push(T.metalnessMapUv),M.push(T.roughnessMapUv),M.push(T.anisotropyMapUv),M.push(T.clearcoatMapUv),M.push(T.clearcoatNormalMapUv),M.push(T.clearcoatRoughnessMapUv),M.push(T.iridescenceMapUv),M.push(T.iridescenceThicknessMapUv),M.push(T.sheenColorMapUv),M.push(T.sheenRoughnessMapUv),M.push(T.specularMapUv),M.push(T.specularColorMapUv),M.push(T.specularIntensityMapUv),M.push(T.transmissionMapUv),M.push(T.thicknessMapUv),M.push(T.combine),M.push(T.fogExp2),M.push(T.sizeAttenuation),M.push(T.morphTargetsCount),M.push(T.morphAttributeCount),M.push(T.numDirLights),M.push(T.numPointLights),M.push(T.numSpotLights),M.push(T.numSpotLightMaps),M.push(T.numHemiLights),M.push(T.numRectAreaLights),M.push(T.numDirLightShadows),M.push(T.numPointLightShadows),M.push(T.numSpotLightShadows),M.push(T.numSpotLightShadowsWithMaps),M.push(T.numLightProbes),M.push(T.shadowMapType),M.push(T.toneMapping),M.push(T.numClippingPlanes),M.push(T.numClipIntersection),M.push(T.depthPacking)}function y(M,T){o.disableAll(),T.isWebGL2&&o.enable(0),T.supportsVertexTextures&&o.enable(1),T.instancing&&o.enable(2),T.instancingColor&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),M.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.skinning&&o.enable(4),T.morphTargets&&o.enable(5),T.morphNormals&&o.enable(6),T.morphColors&&o.enable(7),T.premultipliedAlpha&&o.enable(8),T.shadowMapEnabled&&o.enable(9),T.useLegacyLights&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),M.push(o.mask)}function E(M){let T=g[M.type],W;if(T){let Q=ui[T];W=lr.clone(Q.uniforms)}else W=M.uniforms;return W}function R(M,T){let W;for(let Q=0,lt=c.length;Q<lt;Q++){let U=c[Q];if(U.cacheKey===T){W=U,++W.usedTimes;break}}return W===void 0&&(W=new C_(i,T,M,r),c.push(W)),W}function A(M){if(--M.usedTimes===0){let T=c.indexOf(M);c[T]=c[c.length-1],c.pop(),M.destroy()}}function C(M){l.remove(M)}function q(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:E,acquireProgram:R,releaseProgram:A,releaseShaderCache:C,programs:c,dispose:q}}function I_(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function D_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Pu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function o(u,d,f,g,_,m){let p=a(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,_,m){let p=a(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||D_),n.length>1&&n.sort(d||Pu),s.length>1&&s.sort(d||Pu)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function U_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Lu,i.set(n,[a])):s>=r.length?(a=new Lu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function N_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new dt};break;case"SpotLight":e={position:new I,direction:new I,color:new dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new dt,groundColor:new dt};break;case"RectAreaLight":e={color:new dt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function k_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var O_=0;function F_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function B_(i,t){let e=new N_,n=k_(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new I);let r=new I,a=new _e,o=new _e;function l(h,u){let d=0,f=0,g=0;for(let Q=0;Q<9;Q++)s.probe[Q].set(0,0,0);let _=0,m=0,p=0,v=0,y=0,E=0,R=0,A=0,C=0,q=0,M=0;h.sort(F_);let T=u===!0?Math.PI:1;for(let Q=0,lt=h.length;Q<lt;Q++){let U=h[Q],O=U.color,$=U.intensity,j=U.distance,K=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)d+=O.r*$*T,f+=O.g*$*T,g+=O.b*$*T;else if(U.isLightProbe){for(let Z=0;Z<9;Z++)s.probe[Z].addScaledVector(U.sh.coefficients[Z],$);M++}else if(U.isDirectionalLight){let Z=e.get(U);if(Z.color.copy(U.color).multiplyScalar(U.intensity*T),U.castShadow){let nt=U.shadow,ot=n.get(U);ot.shadowBias=nt.bias,ot.shadowNormalBias=nt.normalBias,ot.shadowRadius=nt.radius,ot.shadowMapSize=nt.mapSize,s.directionalShadow[_]=ot,s.directionalShadowMap[_]=K,s.directionalShadowMatrix[_]=U.shadow.matrix,E++}s.directional[_]=Z,_++}else if(U.isSpotLight){let Z=e.get(U);Z.position.setFromMatrixPosition(U.matrixWorld),Z.color.copy(O).multiplyScalar($*T),Z.distance=j,Z.coneCos=Math.cos(U.angle),Z.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Z.decay=U.decay,s.spot[p]=Z;let nt=U.shadow;if(U.map&&(s.spotLightMap[C]=U.map,C++,nt.updateMatrices(U),U.castShadow&&q++),s.spotLightMatrix[p]=nt.matrix,U.castShadow){let ot=n.get(U);ot.shadowBias=nt.bias,ot.shadowNormalBias=nt.normalBias,ot.shadowRadius=nt.radius,ot.shadowMapSize=nt.mapSize,s.spotShadow[p]=ot,s.spotShadowMap[p]=K,A++}p++}else if(U.isRectAreaLight){let Z=e.get(U);Z.color.copy(O).multiplyScalar($),Z.halfWidth.set(U.width*.5,0,0),Z.halfHeight.set(0,U.height*.5,0),s.rectArea[v]=Z,v++}else if(U.isPointLight){let Z=e.get(U);if(Z.color.copy(U.color).multiplyScalar(U.intensity*T),Z.distance=U.distance,Z.decay=U.decay,U.castShadow){let nt=U.shadow,ot=n.get(U);ot.shadowBias=nt.bias,ot.shadowNormalBias=nt.normalBias,ot.shadowRadius=nt.radius,ot.shadowMapSize=nt.mapSize,ot.shadowCameraNear=nt.camera.near,ot.shadowCameraFar=nt.camera.far,s.pointShadow[m]=ot,s.pointShadowMap[m]=K,s.pointShadowMatrix[m]=U.shadow.matrix,R++}s.point[m]=Z,m++}else if(U.isHemisphereLight){let Z=e.get(U);Z.skyColor.copy(U.color).multiplyScalar($*T),Z.groundColor.copy(U.groundColor).multiplyScalar($*T),s.hemi[y]=Z,y++}}v>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ht.LTC_FLOAT_1,s.rectAreaLTC2=ht.LTC_FLOAT_2):(s.rectAreaLTC1=ht.LTC_HALF_1,s.rectAreaLTC2=ht.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ht.LTC_FLOAT_1,s.rectAreaLTC2=ht.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ht.LTC_HALF_1,s.rectAreaLTC2=ht.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=g;let W=s.hash;(W.directionalLength!==_||W.pointLength!==m||W.spotLength!==p||W.rectAreaLength!==v||W.hemiLength!==y||W.numDirectionalShadows!==E||W.numPointShadows!==R||W.numSpotShadows!==A||W.numSpotMaps!==C||W.numLightProbes!==M)&&(s.directional.length=_,s.spot.length=p,s.rectArea.length=v,s.point.length=m,s.hemi.length=y,s.directionalShadow.length=E,s.directionalShadowMap.length=E,s.pointShadow.length=R,s.pointShadowMap.length=R,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=E,s.pointShadowMatrix.length=R,s.spotLightMatrix.length=A+C-q,s.spotLightMap.length=C,s.numSpotLightShadowsWithMaps=q,s.numLightProbes=M,W.directionalLength=_,W.pointLength=m,W.spotLength=p,W.rectAreaLength=v,W.hemiLength=y,W.numDirectionalShadows=E,W.numPointShadows=R,W.numSpotShadows=A,W.numSpotMaps=C,W.numLightProbes=M,s.version=O_++)}function c(h,u){let d=0,f=0,g=0,_=0,m=0,p=u.matrixWorldInverse;for(let v=0,y=h.length;v<y;v++){let E=h[v];if(E.isDirectionalLight){let R=s.directional[d];R.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(p),d++}else if(E.isSpotLight){let R=s.spot[g];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(p),g++}else if(E.isRectAreaLight){let R=s.rectArea[_];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(p),o.identity(),a.copy(E.matrixWorld),a.premultiply(p),o.extractRotation(a),R.halfWidth.set(E.width*.5,0,0),R.halfHeight.set(0,E.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),_++}else if(E.isPointLight){let R=s.point[f];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(p),f++}else if(E.isHemisphereLight){let R=s.hemi[m];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:s}}function Iu(i,t){let e=new B_(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function z_(i,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),l;return o===void 0?(l=new Iu(i,t),e.set(r,[l])):a>=o.length?(l=new Iu(i,t),o.push(l)):l=o[a],l}function s(){e=new WeakMap}return{get:n,dispose:s}}var Ql=class extends Di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},jl=class extends Di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},H_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V_=`uniform sampler2D shadow_pass;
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
}`;function G_(i,t,e){let n=new Ur,s=new Nt,r=new Nt,a=new Re,o=new Ql({depthPacking:Zf}),l=new jl,c={},h=e.maxTextureSize,u={[qi]:pn,[pn]:qi,[vn]:vn},d=new ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:H_,fragmentShader:V_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ne;g.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new pe(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qu;let p=this.type;this.render=function(A,C,q){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=i.getRenderTarget(),T=i.getActiveCubeFace(),W=i.getActiveMipmapLevel(),Q=i.state;Q.setBlending(di),Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);let lt=p!==Ai&&this.type===Ai,U=p===Ai&&this.type!==Ai;for(let O=0,$=A.length;O<$;O++){let j=A[O],K=j.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let Z=K.getFrameExtents();if(s.multiply(Z),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,K.mapSize.y=r.y)),K.map===null||lt===!0||U===!0){let ot=this.type!==Ai?{minFilter:ze,magFilter:ze}:{};K.map!==null&&K.map.dispose(),K.map=new an(s.x,s.y,ot),K.map.texture.name=j.name+".shadowMap",K.camera.updateProjectionMatrix()}i.setRenderTarget(K.map),i.clear();let nt=K.getViewportCount();for(let ot=0;ot<nt;ot++){let _t=K.getViewport(ot);a.set(r.x*_t.x,r.y*_t.y,r.x*_t.z,r.y*_t.w),Q.viewport(a),K.updateMatrices(j,ot),n=K.getFrustum(),E(C,q,K.camera,j,this.type)}K.isPointLightShadow!==!0&&this.type===Ai&&v(K,q),K.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,T,W)};function v(A,C){let q=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new an(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,q,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,q,f,_,null)}function y(A,C,q,M){let T=null,W=q.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(W!==void 0)T=W;else if(T=q.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let Q=T.uuid,lt=C.uuid,U=c[Q];U===void 0&&(U={},c[Q]=U);let O=U[lt];O===void 0&&(O=T.clone(),U[lt]=O,C.addEventListener("dispose",R)),T=O}if(T.visible=C.visible,T.wireframe=C.wireframe,M===Ai?T.side=C.shadowSide!==null?C.shadowSide:C.side:T.side=C.shadowSide!==null?C.shadowSide:u[C.side],T.alphaMap=C.alphaMap,T.alphaTest=C.alphaTest,T.map=C.map,T.clipShadows=C.clipShadows,T.clippingPlanes=C.clippingPlanes,T.clipIntersection=C.clipIntersection,T.displacementMap=C.displacementMap,T.displacementScale=C.displacementScale,T.displacementBias=C.displacementBias,T.wireframeLinewidth=C.wireframeLinewidth,T.linewidth=C.linewidth,q.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let Q=i.properties.get(T);Q.light=q}return T}function E(A,C,q,M,T){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&T===Ai)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld);let lt=t.update(A),U=A.material;if(Array.isArray(U)){let O=lt.groups;for(let $=0,j=O.length;$<j;$++){let K=O[$],Z=U[K.materialIndex];if(Z&&Z.visible){let nt=y(A,Z,M,T);A.onBeforeShadow(i,A,C,q,lt,nt,K),i.renderBufferDirect(q,null,lt,nt,A,K),A.onAfterShadow(i,A,C,q,lt,nt,K)}}}else if(U.visible){let O=y(A,U,M,T);A.onBeforeShadow(i,A,C,q,lt,O,null),i.renderBufferDirect(q,null,lt,O,A,null),A.onAfterShadow(i,A,C,q,lt,O,null)}}let Q=A.children;for(let lt=0,U=Q.length;lt<U;lt++)E(Q[lt],C,q,M,T)}function R(A){A.target.removeEventListener("dispose",R);for(let q in c){let M=c[q],T=A.target.uuid;T in M&&(M[T].dispose(),delete M[T])}}}function W_(i,t,e){let n=e.isWebGL2;function s(){let D=!1,ft=new Re,pt=null,Ft=new Re(0,0,0,0);return{setMask:function(It){pt!==It&&!D&&(i.colorMask(It,It,It,It),pt=It)},setLocked:function(It){D=It},setClear:function(It,Me,be,tn,gn){gn===!0&&(It*=tn,Me*=tn,be*=tn),ft.set(It,Me,be,tn),Ft.equals(ft)===!1&&(i.clearColor(It,Me,be,tn),Ft.copy(ft))},reset:function(){D=!1,pt=null,Ft.set(-1,0,0,0)}}}function r(){let D=!1,ft=null,pt=null,Ft=null;return{setTest:function(It){It?Dt(i.DEPTH_TEST):Pt(i.DEPTH_TEST)},setMask:function(It){ft!==It&&!D&&(i.depthMask(It),ft=It)},setFunc:function(It){if(pt!==It){switch(It){case wf:i.depthFunc(i.NEVER);break;case Ef:i.depthFunc(i.ALWAYS);break;case Tf:i.depthFunc(i.LESS);break;case Bo:i.depthFunc(i.LEQUAL);break;case Af:i.depthFunc(i.EQUAL);break;case Rf:i.depthFunc(i.GEQUAL);break;case Cf:i.depthFunc(i.GREATER);break;case Pf:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=It}},setLocked:function(It){D=It},setClear:function(It){Ft!==It&&(i.clearDepth(It),Ft=It)},reset:function(){D=!1,ft=null,pt=null,Ft=null}}}function a(){let D=!1,ft=null,pt=null,Ft=null,It=null,Me=null,be=null,tn=null,gn=null;return{setTest:function(Se){D||(Se?Dt(i.STENCIL_TEST):Pt(i.STENCIL_TEST))},setMask:function(Se){ft!==Se&&!D&&(i.stencilMask(Se),ft=Se)},setFunc:function(Se,_n,hi){(pt!==Se||Ft!==_n||It!==hi)&&(i.stencilFunc(Se,_n,hi),pt=Se,Ft=_n,It=hi)},setOp:function(Se,_n,hi){(Me!==Se||be!==_n||tn!==hi)&&(i.stencilOp(Se,_n,hi),Me=Se,be=_n,tn=hi)},setLocked:function(Se){D=Se},setClear:function(Se){gn!==Se&&(i.clearStencil(Se),gn=Se)},reset:function(){D=!1,ft=null,pt=null,Ft=null,It=null,Me=null,be=null,tn=null,gn=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,u=new WeakMap,d={},f={},g=new WeakMap,_=[],m=null,p=!1,v=null,y=null,E=null,R=null,A=null,C=null,q=null,M=new dt(0,0,0),T=0,W=!1,Q=null,lt=null,U=null,O=null,$=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,Z=0,nt=i.getParameter(i.VERSION);nt.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(nt)[1]),K=Z>=1):nt.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),K=Z>=2);let ot=null,_t={},V=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),ut=new Re().fromArray(V),Mt=new Re().fromArray(J);function bt(D,ft,pt,Ft){let It=new Uint8Array(4),Me=i.createTexture();i.bindTexture(D,Me),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let be=0;be<pt;be++)n&&(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)?i.texImage3D(ft,0,i.RGBA,1,1,Ft,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(ft+be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Me}let Ct={};Ct[i.TEXTURE_2D]=bt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Ct[i.TEXTURE_2D_ARRAY]=bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Dt(i.DEPTH_TEST),l.setFunc(Bo),qt(!1),w(dh),Dt(i.CULL_FACE),St(di);function Dt(D){d[D]!==!0&&(i.enable(D),d[D]=!0)}function Pt(D){d[D]!==!1&&(i.disable(D),d[D]=!1)}function te(D,ft){return f[D]!==ft?(i.bindFramebuffer(D,ft),f[D]=ft,n&&(D===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ft),D===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ft)),!0):!1}function F(D,ft){let pt=_,Ft=!1;if(D)if(pt=g.get(ft),pt===void 0&&(pt=[],g.set(ft,pt)),D.isWebGLMultipleRenderTargets){let It=D.texture;if(pt.length!==It.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,be=It.length;Me<be;Me++)pt[Me]=i.COLOR_ATTACHMENT0+Me;pt.length=It.length,Ft=!0}}else pt[0]!==i.COLOR_ATTACHMENT0&&(pt[0]=i.COLOR_ATTACHMENT0,Ft=!0);else pt[0]!==i.BACK&&(pt[0]=i.BACK,Ft=!0);Ft&&(e.isWebGL2?i.drawBuffers(pt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(pt))}function je(D){return m!==D?(i.useProgram(D),m=D,!0):!1}let Lt={[hs]:i.FUNC_ADD,[cf]:i.FUNC_SUBTRACT,[hf]:i.FUNC_REVERSE_SUBTRACT};if(n)Lt[mh]=i.MIN,Lt[gh]=i.MAX;else{let D=t.get("EXT_blend_minmax");D!==null&&(Lt[mh]=D.MIN_EXT,Lt[gh]=D.MAX_EXT)}let Ht={[uf]:i.ZERO,[df]:i.ONE,[ff]:i.SRC_COLOR,[Dl]:i.SRC_ALPHA,[vf]:i.SRC_ALPHA_SATURATE,[_f]:i.DST_COLOR,[mf]:i.DST_ALPHA,[pf]:i.ONE_MINUS_SRC_COLOR,[Ul]:i.ONE_MINUS_SRC_ALPHA,[yf]:i.ONE_MINUS_DST_COLOR,[gf]:i.ONE_MINUS_DST_ALPHA,[xf]:i.CONSTANT_COLOR,[Mf]:i.ONE_MINUS_CONSTANT_COLOR,[bf]:i.CONSTANT_ALPHA,[Sf]:i.ONE_MINUS_CONSTANT_ALPHA};function St(D,ft,pt,Ft,It,Me,be,tn,gn,Se){if(D===di){p===!0&&(Pt(i.BLEND),p=!1);return}if(p===!1&&(Dt(i.BLEND),p=!0),D!==lf){if(D!==v||Se!==W){if((y!==hs||A!==hs)&&(i.blendEquation(i.FUNC_ADD),y=hs,A=hs),Se)switch(D){case qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yi:i.blendFunc(i.ONE,i.ONE);break;case fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ph:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ph:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}E=null,R=null,C=null,q=null,M.set(0,0,0),T=0,v=D,W=Se}return}It=It||ft,Me=Me||pt,be=be||Ft,(ft!==y||It!==A)&&(i.blendEquationSeparate(Lt[ft],Lt[It]),y=ft,A=It),(pt!==E||Ft!==R||Me!==C||be!==q)&&(i.blendFuncSeparate(Ht[pt],Ht[Ft],Ht[Me],Ht[be]),E=pt,R=Ft,C=Me,q=be),(tn.equals(M)===!1||gn!==T)&&(i.blendColor(tn.r,tn.g,tn.b,gn),M.copy(tn),T=gn),v=D,W=!1}function De(D,ft){D.side===vn?Pt(i.CULL_FACE):Dt(i.CULL_FACE);let pt=D.side===pn;ft&&(pt=!pt),qt(pt),D.blending===qs&&D.transparent===!1?St(di):St(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),l.setFunc(D.depthFunc),l.setTest(D.depthTest),l.setMask(D.depthWrite),o.setMask(D.colorWrite);let Ft=D.stencilWrite;c.setTest(Ft),Ft&&(c.setMask(D.stencilWriteMask),c.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),c.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),z(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Dt(i.SAMPLE_ALPHA_TO_COVERAGE):Pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function qt(D){Q!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),Q=D)}function w(D){D!==of?(Dt(i.CULL_FACE),D!==lt&&(D===dh?i.cullFace(i.BACK):D===af?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pt(i.CULL_FACE),lt=D}function x(D){D!==U&&(K&&i.lineWidth(D),U=D)}function z(D,ft,pt){D?(Dt(i.POLYGON_OFFSET_FILL),(O!==ft||$!==pt)&&(i.polygonOffset(ft,pt),O=ft,$=pt)):Pt(i.POLYGON_OFFSET_FILL)}function rt(D){D?Dt(i.SCISSOR_TEST):Pt(i.SCISSOR_TEST)}function st(D){D===void 0&&(D=i.TEXTURE0+j-1),ot!==D&&(i.activeTexture(D),ot=D)}function at(D,ft,pt){pt===void 0&&(ot===null?pt=i.TEXTURE0+j-1:pt=ot);let Ft=_t[pt];Ft===void 0&&(Ft={type:void 0,texture:void 0},_t[pt]=Ft),(Ft.type!==D||Ft.texture!==ft)&&(ot!==pt&&(i.activeTexture(pt),ot=pt),i.bindTexture(D,ft||Ct[D]),Ft.type=D,Ft.texture=ft)}function wt(){let D=_t[ot];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function gt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function vt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function kt(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Yt(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function it(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function de(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function jt(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function zt(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Rt(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xt(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Wt(D){ut.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),ut.copy(D))}function ue(D){Mt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Mt.copy(D))}function Fe(D,ft){let pt=u.get(ft);pt===void 0&&(pt=new WeakMap,u.set(ft,pt));let Ft=pt.get(D);Ft===void 0&&(Ft=i.getUniformBlockIndex(ft,D.name),pt.set(D,Ft))}function Kt(D,ft){let Ft=u.get(ft).get(D);h.get(ft)!==Ft&&(i.uniformBlockBinding(ft,Ft,D.__bindingPointIndex),h.set(ft,Ft))}function ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},ot=null,_t={},f={},g=new WeakMap,_=[],m=null,p=!1,v=null,y=null,E=null,R=null,A=null,C=null,q=null,M=new dt(0,0,0),T=0,W=!1,Q=null,lt=null,U=null,O=null,$=null,ut.set(0,0,i.canvas.width,i.canvas.height),Mt.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Dt,disable:Pt,bindFramebuffer:te,drawBuffers:F,useProgram:je,setBlending:St,setMaterial:De,setFlipSided:qt,setCullFace:w,setLineWidth:x,setPolygonOffset:z,setScissorTest:rt,activeTexture:st,bindTexture:at,unbindTexture:wt,compressedTexImage2D:gt,compressedTexImage3D:vt,texImage2D:Rt,texImage3D:xt,updateUBOMapping:Fe,uniformBlockBinding:Kt,texStorage2D:jt,texStorage3D:zt,texSubImage2D:kt,texSubImage3D:Yt,compressedTexSubImage2D:it,compressedTexSubImage3D:de,scissor:Wt,viewport:ue,reset:ct}}function X_(i,t,e,n,s,r,a){let o=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,x){return f?new OffscreenCanvas(w,x):qo("canvas")}function _(w,x,z,rt){let st=1;if((w.width>rt||w.height>rt)&&(st=rt/Math.max(w.width,w.height)),st<1||x===!0)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap){let at=x?Hl:Math.floor,wt=at(st*w.width),gt=at(st*w.height);u===void 0&&(u=g(wt,gt));let vt=z?g(wt,gt):u;return vt.width=wt,vt.height=gt,vt.getContext("2d").drawImage(w,0,0,wt,gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+w.width+"x"+w.height+") to ("+wt+"x"+gt+")."),vt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+w.width+"x"+w.height+")."),w;return w}function m(w){return Zh(w.width)&&Zh(w.height)}function p(w){return o?!1:w.wrapS!==xn||w.wrapT!==xn||w.minFilter!==ze&&w.minFilter!==Hn}function v(w,x){return w.generateMipmaps&&x&&w.minFilter!==ze&&w.minFilter!==Hn}function y(w){i.generateMipmap(w)}function E(w,x,z,rt,st=!1){if(o===!1)return x;if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let at=x;if(x===i.RED&&(z===i.FLOAT&&(at=i.R32F),z===i.HALF_FLOAT&&(at=i.R16F),z===i.UNSIGNED_BYTE&&(at=i.R8)),x===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(at=i.R8UI),z===i.UNSIGNED_SHORT&&(at=i.R16UI),z===i.UNSIGNED_INT&&(at=i.R32UI),z===i.BYTE&&(at=i.R8I),z===i.SHORT&&(at=i.R16I),z===i.INT&&(at=i.R32I)),x===i.RG&&(z===i.FLOAT&&(at=i.RG32F),z===i.HALF_FLOAT&&(at=i.RG16F),z===i.UNSIGNED_BYTE&&(at=i.RG8)),x===i.RGBA){let wt=st?Vo:fe.getTransfer(rt);z===i.FLOAT&&(at=i.RGBA32F),z===i.HALF_FLOAT&&(at=i.RGBA16F),z===i.UNSIGNED_BYTE&&(at=wt===Ee?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function R(w,x,z){return v(w,z)===!0||w.isFramebufferTexture&&w.minFilter!==ze&&w.minFilter!==Hn?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function A(w){return w===ze||w===_h||w===ja?i.NEAREST:i.LINEAR}function C(w){let x=w.target;x.removeEventListener("dispose",C),M(x),x.isVideoTexture&&h.delete(x)}function q(w){let x=w.target;x.removeEventListener("dispose",q),W(x)}function M(w){let x=n.get(w);if(x.__webglInit===void 0)return;let z=w.source,rt=d.get(z);if(rt){let st=rt[x.__cacheKey];st.usedTimes--,st.usedTimes===0&&T(w),Object.keys(rt).length===0&&d.delete(z)}n.remove(w)}function T(w){let x=n.get(w);i.deleteTexture(x.__webglTexture);let z=w.source,rt=d.get(z);delete rt[x.__cacheKey],a.memory.textures--}function W(w){let x=w.texture,z=n.get(w),rt=n.get(x);if(rt.__webglTexture!==void 0&&(i.deleteTexture(rt.__webglTexture),a.memory.textures--),w.depthTexture&&w.depthTexture.dispose(),w.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(z.__webglFramebuffer[st]))for(let at=0;at<z.__webglFramebuffer[st].length;at++)i.deleteFramebuffer(z.__webglFramebuffer[st][at]);else i.deleteFramebuffer(z.__webglFramebuffer[st]);z.__webglDepthbuffer&&i.deleteRenderbuffer(z.__webglDepthbuffer[st])}else{if(Array.isArray(z.__webglFramebuffer))for(let st=0;st<z.__webglFramebuffer.length;st++)i.deleteFramebuffer(z.__webglFramebuffer[st]);else i.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&i.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&i.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let st=0;st<z.__webglColorRenderbuffer.length;st++)z.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(z.__webglColorRenderbuffer[st]);z.__webglDepthRenderbuffer&&i.deleteRenderbuffer(z.__webglDepthRenderbuffer)}if(w.isWebGLMultipleRenderTargets)for(let st=0,at=x.length;st<at;st++){let wt=n.get(x[st]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),a.memory.textures--),n.remove(x[st])}n.remove(x),n.remove(w)}let Q=0;function lt(){Q=0}function U(){let w=Q;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),Q+=1,w}function O(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function $(w,x){let z=n.get(w);if(w.isVideoTexture&&De(w),w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){let rt=w.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ut(z,w,x);return}}e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+x)}function j(w,x){let z=n.get(w);if(w.version>0&&z.__version!==w.version){ut(z,w,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+x)}function K(w,x){let z=n.get(w);if(w.version>0&&z.__version!==w.version){ut(z,w,x);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+x)}function Z(w,x){let z=n.get(w);if(w.version>0&&z.__version!==w.version){Mt(z,w,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+x)}let nt={[Ol]:i.REPEAT,[xn]:i.CLAMP_TO_EDGE,[Fl]:i.MIRRORED_REPEAT},ot={[ze]:i.NEAREST,[_h]:i.NEAREST_MIPMAP_NEAREST,[ja]:i.NEAREST_MIPMAP_LINEAR,[Hn]:i.LINEAR,[Bf]:i.LINEAR_MIPMAP_NEAREST,[Pi]:i.LINEAR_MIPMAP_LINEAR},_t={[Jf]:i.NEVER,[ip]:i.ALWAYS,[Qf]:i.LESS,[sd]:i.LEQUAL,[jf]:i.EQUAL,[np]:i.GEQUAL,[tp]:i.GREATER,[ep]:i.NOTEQUAL};function V(w,x,z){if(z?(i.texParameteri(w,i.TEXTURE_WRAP_S,nt[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,nt[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,nt[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ot[x.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ot[x.minFilter])):(i.texParameteri(w,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(w,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(x.wrapS!==xn||x.wrapT!==xn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(w,i.TEXTURE_MAG_FILTER,A(x.magFilter)),i.texParameteri(w,i.TEXTURE_MIN_FILTER,A(x.minFilter)),x.minFilter!==ze&&x.minFilter!==Hn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,_t[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let rt=t.get("EXT_texture_filter_anisotropic");if(x.magFilter===ze||x.minFilter!==ja&&x.minFilter!==Pi||x.type===Wi&&t.has("OES_texture_float_linear")===!1||o===!1&&x.type===Un&&t.has("OES_texture_half_float_linear")===!1)return;(x.anisotropy>1||n.get(x).__currentAnisotropy)&&(i.texParameterf(w,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy)}}function J(w,x){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",C));let rt=x.source,st=d.get(rt);st===void 0&&(st={},d.set(rt,st));let at=O(x);if(at!==w.__cacheKey){st[at]===void 0&&(st[at]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),st[at].usedTimes++;let wt=st[w.__cacheKey];wt!==void 0&&(st[w.__cacheKey].usedTimes--,wt.usedTimes===0&&T(x)),w.__cacheKey=at,w.__webglTexture=st[at].texture}return z}function ut(w,x,z){let rt=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(rt=i.TEXTURE_3D);let st=J(w,x),at=x.source;e.bindTexture(rt,w.__webglTexture,i.TEXTURE0+z);let wt=n.get(at);if(at.version!==wt.__version||st===!0){e.activeTexture(i.TEXTURE0+z);let gt=fe.getPrimaries(fe.workingColorSpace),vt=x.colorSpace===Mn?null:fe.getPrimaries(x.colorSpace),kt=x.colorSpace===Mn||gt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let Yt=p(x)&&m(x.image)===!1,it=_(x.image,Yt,!1,s.maxTextureSize);it=qt(x,it);let de=m(it)||o,jt=r.convert(x.format,x.colorSpace),zt=r.convert(x.type),Rt=E(x.internalFormat,jt,zt,x.colorSpace,x.isVideoTexture);V(rt,x,de);let xt,Wt=x.mipmaps,ue=o&&x.isVideoTexture!==!0&&Rt!==ed,Fe=wt.__version===void 0||st===!0,Kt=R(x,it,de);if(x.isDepthTexture)Rt=i.DEPTH_COMPONENT,o?x.type===Wi?Rt=i.DEPTH_COMPONENT32F:x.type===Gi?Rt=i.DEPTH_COMPONENT24:x.type===fs?Rt=i.DEPTH24_STENCIL8:Rt=i.DEPTH_COMPONENT16:x.type===Wi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),x.format===ps&&Rt===i.DEPTH_COMPONENT&&x.type!==vc&&x.type!==Gi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),x.type=Gi,zt=r.convert(x.type)),x.format===Js&&Rt===i.DEPTH_COMPONENT&&(Rt=i.DEPTH_STENCIL,x.type!==fs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),x.type=fs,zt=r.convert(x.type))),Fe&&(ue?e.texStorage2D(i.TEXTURE_2D,1,Rt,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,Rt,it.width,it.height,0,jt,zt,null));else if(x.isDataTexture)if(Wt.length>0&&de){ue&&Fe&&e.texStorage2D(i.TEXTURE_2D,Kt,Rt,Wt[0].width,Wt[0].height);for(let ct=0,D=Wt.length;ct<D;ct++)xt=Wt[ct],ue?e.texSubImage2D(i.TEXTURE_2D,ct,0,0,xt.width,xt.height,jt,zt,xt.data):e.texImage2D(i.TEXTURE_2D,ct,Rt,xt.width,xt.height,0,jt,zt,xt.data);x.generateMipmaps=!1}else ue?(Fe&&e.texStorage2D(i.TEXTURE_2D,Kt,Rt,it.width,it.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,it.width,it.height,jt,zt,it.data)):e.texImage2D(i.TEXTURE_2D,0,Rt,it.width,it.height,0,jt,zt,it.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ue&&Fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,Rt,Wt[0].width,Wt[0].height,it.depth);for(let ct=0,D=Wt.length;ct<D;ct++)xt=Wt[ct],x.format!==ti?jt!==null?ue?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,xt.width,xt.height,it.depth,jt,xt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,Rt,xt.width,xt.height,it.depth,0,xt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,xt.width,xt.height,it.depth,jt,zt,xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,Rt,xt.width,xt.height,it.depth,0,jt,zt,xt.data)}else{ue&&Fe&&e.texStorage2D(i.TEXTURE_2D,Kt,Rt,Wt[0].width,Wt[0].height);for(let ct=0,D=Wt.length;ct<D;ct++)xt=Wt[ct],x.format!==ti?jt!==null?ue?e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,xt.width,xt.height,jt,xt.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,Rt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?e.texSubImage2D(i.TEXTURE_2D,ct,0,0,xt.width,xt.height,jt,zt,xt.data):e.texImage2D(i.TEXTURE_2D,ct,Rt,xt.width,xt.height,0,jt,zt,xt.data)}else if(x.isDataArrayTexture)ue?(Fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,Rt,it.width,it.height,it.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,jt,zt,it.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Rt,it.width,it.height,it.depth,0,jt,zt,it.data);else if(x.isData3DTexture)ue?(Fe&&e.texStorage3D(i.TEXTURE_3D,Kt,Rt,it.width,it.height,it.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,jt,zt,it.data)):e.texImage3D(i.TEXTURE_3D,0,Rt,it.width,it.height,it.depth,0,jt,zt,it.data);else if(x.isFramebufferTexture){if(Fe)if(ue)e.texStorage2D(i.TEXTURE_2D,Kt,Rt,it.width,it.height);else{let ct=it.width,D=it.height;for(let ft=0;ft<Kt;ft++)e.texImage2D(i.TEXTURE_2D,ft,Rt,ct,D,0,jt,zt,null),ct>>=1,D>>=1}}else if(Wt.length>0&&de){ue&&Fe&&e.texStorage2D(i.TEXTURE_2D,Kt,Rt,Wt[0].width,Wt[0].height);for(let ct=0,D=Wt.length;ct<D;ct++)xt=Wt[ct],ue?e.texSubImage2D(i.TEXTURE_2D,ct,0,0,jt,zt,xt):e.texImage2D(i.TEXTURE_2D,ct,Rt,jt,zt,xt);x.generateMipmaps=!1}else ue?(Fe&&e.texStorage2D(i.TEXTURE_2D,Kt,Rt,it.width,it.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,jt,zt,it)):e.texImage2D(i.TEXTURE_2D,0,Rt,jt,zt,it);v(x,de)&&y(rt),wt.__version=at.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Mt(w,x,z){if(x.image.length!==6)return;let rt=J(w,x),st=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+z);let at=n.get(st);if(st.version!==at.__version||rt===!0){e.activeTexture(i.TEXTURE0+z);let wt=fe.getPrimaries(fe.workingColorSpace),gt=x.colorSpace===Mn?null:fe.getPrimaries(x.colorSpace),vt=x.colorSpace===Mn||wt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let kt=x.isCompressedTexture||x.image[0].isCompressedTexture,Yt=x.image[0]&&x.image[0].isDataTexture,it=[];for(let ct=0;ct<6;ct++)!kt&&!Yt?it[ct]=_(x.image[ct],!1,!0,s.maxCubemapSize):it[ct]=Yt?x.image[ct].image:x.image[ct],it[ct]=qt(x,it[ct]);let de=it[0],jt=m(de)||o,zt=r.convert(x.format,x.colorSpace),Rt=r.convert(x.type),xt=E(x.internalFormat,zt,Rt,x.colorSpace),Wt=o&&x.isVideoTexture!==!0,ue=at.__version===void 0||rt===!0,Fe=R(x,de,jt);V(i.TEXTURE_CUBE_MAP,x,jt);let Kt;if(kt){Wt&&ue&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,xt,de.width,de.height);for(let ct=0;ct<6;ct++){Kt=it[ct].mipmaps;for(let D=0;D<Kt.length;D++){let ft=Kt[D];x.format!==ti?zt!==null?Wt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,D,0,0,ft.width,ft.height,zt,ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,D,xt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,D,0,0,ft.width,ft.height,zt,Rt,ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,D,xt,ft.width,ft.height,0,zt,Rt,ft.data)}}}else{Kt=x.mipmaps,Wt&&ue&&(Kt.length>0&&Fe++,e.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,xt,it[0].width,it[0].height));for(let ct=0;ct<6;ct++)if(Yt){Wt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,it[ct].width,it[ct].height,zt,Rt,it[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,xt,it[ct].width,it[ct].height,0,zt,Rt,it[ct].data);for(let D=0;D<Kt.length;D++){let pt=Kt[D].image[ct].image;Wt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,D+1,0,0,pt.width,pt.height,zt,Rt,pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,D+1,xt,pt.width,pt.height,0,zt,Rt,pt.data)}}else{Wt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,zt,Rt,it[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,xt,zt,Rt,it[ct]);for(let D=0;D<Kt.length;D++){let ft=Kt[D];Wt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,D+1,0,0,zt,Rt,ft.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,D+1,xt,zt,Rt,ft.image[ct])}}}v(x,jt)&&y(i.TEXTURE_CUBE_MAP),at.__version=st.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function bt(w,x,z,rt,st,at){let wt=r.convert(z.format,z.colorSpace),gt=r.convert(z.type),vt=E(z.internalFormat,wt,gt,z.colorSpace);if(!n.get(x).__hasExternalTextures){let Yt=Math.max(1,x.width>>at),it=Math.max(1,x.height>>at);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,at,vt,Yt,it,x.depth,0,wt,gt,null):e.texImage2D(st,at,vt,Yt,it,0,wt,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),St(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,st,n.get(z).__webglTexture,0,Ht(x)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,st,n.get(z).__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(w,x,z){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer&&!x.stencilBuffer){let rt=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(z||St(x)){let st=x.depthTexture;st&&st.isDepthTexture&&(st.type===Wi?rt=i.DEPTH_COMPONENT32F:st.type===Gi&&(rt=i.DEPTH_COMPONENT24));let at=Ht(x);St(x)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,rt,x.width,x.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,at,rt,x.width,x.height)}else i.renderbufferStorage(i.RENDERBUFFER,rt,x.width,x.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,w)}else if(x.depthBuffer&&x.stencilBuffer){let rt=Ht(x);z&&St(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,i.DEPTH24_STENCIL8,x.width,x.height):St(x)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,i.DEPTH24_STENCIL8,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,w)}else{let rt=x.isWebGLMultipleRenderTargets===!0?x.texture:[x.texture];for(let st=0;st<rt.length;st++){let at=rt[st],wt=r.convert(at.format,at.colorSpace),gt=r.convert(at.type),vt=E(at.internalFormat,wt,gt,at.colorSpace),kt=Ht(x);z&&St(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,vt,x.width,x.height):St(x)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt,vt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,vt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(w,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(x.depthTexture).__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),$(x.depthTexture,0);let rt=n.get(x.depthTexture).__webglTexture,st=Ht(x);if(x.depthTexture.format===ps)St(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(x.depthTexture.format===Js)St(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Pt(w){let x=n.get(w),z=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!x.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Dt(x.__webglFramebuffer,w)}else if(z){x.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[rt]),x.__webglDepthbuffer[rt]=i.createRenderbuffer(),Ct(x.__webglDepthbuffer[rt],w,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer=i.createRenderbuffer(),Ct(x.__webglDepthbuffer,w,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(w,x,z){let rt=n.get(w);x!==void 0&&bt(rt.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Pt(w)}function F(w){let x=w.texture,z=n.get(w),rt=n.get(x);w.addEventListener("dispose",q),w.isWebGLMultipleRenderTargets!==!0&&(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=x.version,a.memory.textures++);let st=w.isWebGLCubeRenderTarget===!0,at=w.isWebGLMultipleRenderTargets===!0,wt=m(w)||o;if(st){z.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(o&&x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer[gt]=[];for(let vt=0;vt<x.mipmaps.length;vt++)z.__webglFramebuffer[gt][vt]=i.createFramebuffer()}else z.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(o&&x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer=[];for(let gt=0;gt<x.mipmaps.length;gt++)z.__webglFramebuffer[gt]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(at)if(s.drawBuffers){let gt=w.texture;for(let vt=0,kt=gt.length;vt<kt;vt++){let Yt=n.get(gt[vt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&w.samples>0&&St(w)===!1){let gt=at?x:[x];z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let vt=0;vt<gt.length;vt++){let kt=gt[vt];z.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[vt]);let Yt=r.convert(kt.format,kt.colorSpace),it=r.convert(kt.type),de=E(kt.internalFormat,Yt,it,kt.colorSpace,w.isXRRenderTarget===!0),jt=Ht(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,de,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,z.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ct(z.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),V(i.TEXTURE_CUBE_MAP,x,wt);for(let gt=0;gt<6;gt++)if(o&&x.mipmaps&&x.mipmaps.length>0)for(let vt=0;vt<x.mipmaps.length;vt++)bt(z.__webglFramebuffer[gt][vt],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,vt);else bt(z.__webglFramebuffer[gt],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);v(x,wt)&&y(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(at){let gt=w.texture;for(let vt=0,kt=gt.length;vt<kt;vt++){let Yt=gt[vt],it=n.get(Yt);e.bindTexture(i.TEXTURE_2D,it.__webglTexture),V(i.TEXTURE_2D,Yt,wt),bt(z.__webglFramebuffer,w,Yt,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,0),v(Yt,wt)&&y(i.TEXTURE_2D)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(o?gt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(gt,rt.__webglTexture),V(gt,x,wt),o&&x.mipmaps&&x.mipmaps.length>0)for(let vt=0;vt<x.mipmaps.length;vt++)bt(z.__webglFramebuffer[vt],w,x,i.COLOR_ATTACHMENT0,gt,vt);else bt(z.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,gt,0);v(x,wt)&&y(gt),e.unbindTexture()}w.depthBuffer&&Pt(w)}function je(w){let x=m(w)||o,z=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let rt=0,st=z.length;rt<st;rt++){let at=z[rt];if(v(at,x)){let wt=w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,gt=n.get(at).__webglTexture;e.bindTexture(wt,gt),y(wt),e.unbindTexture()}}}function Lt(w){if(o&&w.samples>0&&St(w)===!1){let x=w.isWebGLMultipleRenderTargets?w.texture:[w.texture],z=w.width,rt=w.height,st=i.COLOR_BUFFER_BIT,at=[],wt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(w),vt=w.isWebGLMultipleRenderTargets===!0;if(vt)for(let kt=0;kt<x.length;kt++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let kt=0;kt<x.length;kt++){at.push(i.COLOR_ATTACHMENT0+kt),w.depthBuffer&&at.push(wt);let Yt=gt.__ignoreDepthValues!==void 0?gt.__ignoreDepthValues:!1;if(Yt===!1&&(w.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),vt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[kt]),Yt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[wt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[wt])),vt){let it=n.get(x[kt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,it,0)}i.blitFramebuffer(0,0,z,rt,0,0,z,rt,st,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let kt=0;kt<x.length;kt++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,gt.__webglColorRenderbuffer[kt]);let Yt=n.get(x[kt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,Yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}}function Ht(w){return Math.min(s.maxSamples,w.samples)}function St(w){let x=n.get(w);return o&&w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function De(w){let x=a.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function qt(w,x){let z=w.colorSpace,rt=w.format,st=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||w.format===Bl||z!==ei&&z!==Mn&&(fe.getTransfer(z)===Ee?o===!1?t.has("EXT_sRGB")===!0&&rt===ti?(w.format=Bl,w.minFilter=Hn,w.generateMipmaps=!1):x=Yo.sRGBToLinear(x):(rt!==ti||st!==Xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),x}this.allocateTextureUnit=U,this.resetTextureUnits=lt,this.setTexture2D=$,this.setTexture2DArray=j,this.setTexture3D=K,this.setTextureCube=Z,this.rebindTextures=te,this.setupRenderTarget=F,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=St}function q_(i,t,e){let n=e.isWebGL2;function s(r,a=Mn){let o,l=fe.getTransfer(a);if(r===Xi)return i.UNSIGNED_BYTE;if(r===Ku)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Ju)return i.UNSIGNED_SHORT_5_5_5_1;if(r===zf)return i.BYTE;if(r===Hf)return i.SHORT;if(r===vc)return i.UNSIGNED_SHORT;if(r===Zu)return i.INT;if(r===Gi)return i.UNSIGNED_INT;if(r===Wi)return i.FLOAT;if(r===Un)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Vf)return i.ALPHA;if(r===ti)return i.RGBA;if(r===Gf)return i.LUMINANCE;if(r===Wf)return i.LUMINANCE_ALPHA;if(r===ps)return i.DEPTH_COMPONENT;if(r===Js)return i.DEPTH_STENCIL;if(r===Bl)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Xf)return i.RED;if(r===Qu)return i.RED_INTEGER;if(r===qf)return i.RG;if(r===ju)return i.RG_INTEGER;if(r===td)return i.RGBA_INTEGER;if(r===tl||r===el||r===nl||r===il)if(l===Ee)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===tl)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===el)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===nl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===il)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===tl)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===el)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===nl)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===il)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===yh||r===vh||r===xh||r===Mh)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===yh)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===vh)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===xh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Mh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ed)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===bh||r===Sh)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===bh)return l===Ee?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Sh)return l===Ee?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===wh||r===Eh||r===Th||r===Ah||r===Rh||r===Ch||r===Ph||r===Lh||r===Ih||r===Dh||r===Uh||r===Nh||r===kh||r===Oh)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===wh)return l===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Eh)return l===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Th)return l===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ah)return l===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Rh)return l===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ch)return l===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ph)return l===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Lh)return l===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ih)return l===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Dh)return l===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Uh)return l===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Nh)return l===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===kh)return l===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Oh)return l===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===sl||r===Fh||r===Bh)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===sl)return l===Ee?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Fh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Bh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Yf||r===zh||r===Hh||r===Vh)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===sl)return o.COMPRESSED_RED_RGTC1_EXT;if(r===zh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Hh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Vh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===fs?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var tc=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Vn=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},Y_={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Y_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Vn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ec=class extends $i{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=e.getContextAttributes(),m=null,p=null,v=[],y=[],E=new Nt,R=null,A=new fn;A.layers.enable(1),A.viewport=new Re;let C=new fn;C.layers.enable(2),C.viewport=new Re;let q=[A,C],M=new tc;M.layers.enable(1),M.layers.enable(2);let T=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let J=v[V];return J===void 0&&(J=new Ir,v[V]=J),J.getTargetRaySpace()},this.getControllerGrip=function(V){let J=v[V];return J===void 0&&(J=new Ir,v[V]=J),J.getGripSpace()},this.getHand=function(V){let J=v[V];return J===void 0&&(J=new Ir,v[V]=J),J.getHandSpace()};function Q(V){let J=y.indexOf(V.inputSource);if(J===-1)return;let ut=v[J];ut!==void 0&&(ut.update(V.inputSource,V.frame,c||a),ut.dispatchEvent({type:V.type,data:V.inputSource}))}function lt(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",lt),s.removeEventListener("inputsourceschange",U);for(let V=0;V<v.length;V++){let J=y[V];J!==null&&(y[V]=null,v[V].disconnect(J))}T=null,W=null,t.setRenderTarget(m),f=null,d=null,u=null,s=null,p=null,_t.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",lt),s.addEventListener("inputsourceschange",U),_.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let J={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new an(f.framebufferWidth,f.framebufferHeight,{format:ti,type:Xi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let J=null,ut=null,Mt=null;_.depth&&(Mt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=_.stencil?Js:ps,ut=_.stencil?fs:Gi);let bt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(bt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),p=new an(d.textureWidth,d.textureHeight,{format:ti,type:Xi,depthTexture:new ta(d.textureWidth,d.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});let Ct=t.properties.get(p);Ct.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),_t.setContext(s),_t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(V){for(let J=0;J<V.removed.length;J++){let ut=V.removed[J],Mt=y.indexOf(ut);Mt>=0&&(y[Mt]=null,v[Mt].disconnect(ut))}for(let J=0;J<V.added.length;J++){let ut=V.added[J],Mt=y.indexOf(ut);if(Mt===-1){for(let Ct=0;Ct<v.length;Ct++)if(Ct>=y.length){y.push(ut),Mt=Ct;break}else if(y[Ct]===null){y[Ct]=ut,Mt=Ct;break}if(Mt===-1)break}let bt=v[Mt];bt&&bt.connect(ut)}}let O=new I,$=new I;function j(V,J,ut){O.setFromMatrixPosition(J.matrixWorld),$.setFromMatrixPosition(ut.matrixWorld);let Mt=O.distanceTo($),bt=J.projectionMatrix.elements,Ct=ut.projectionMatrix.elements,Dt=bt[14]/(bt[10]-1),Pt=bt[14]/(bt[10]+1),te=(bt[9]+1)/bt[5],F=(bt[9]-1)/bt[5],je=(bt[8]-1)/bt[0],Lt=(Ct[8]+1)/Ct[0],Ht=Dt*je,St=Dt*Lt,De=Mt/(-je+Lt),qt=De*-je;J.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(qt),V.translateZ(De),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert();let w=Dt+De,x=Pt+De,z=Ht-qt,rt=St+(Mt-qt),st=te*Pt/x*w,at=F*Pt/x*w;V.projectionMatrix.makePerspective(z,rt,st,at,w,x),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}function K(V,J){J===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(J.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;M.near=C.near=A.near=V.near,M.far=C.far=A.far=V.far,(T!==M.near||W!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),T=M.near,W=M.far);let J=V.parent,ut=M.cameras;K(M,J);for(let Mt=0;Mt<ut.length;Mt++)K(ut[Mt],J);ut.length===2?j(M,A,C):M.projectionMatrix.copy(A.projectionMatrix),Z(V,M,J)};function Z(V,J,ut){ut===null?V.matrix.copy(J.matrixWorld):(V.matrix.copy(ut.matrixWorld),V.matrix.invert(),V.matrix.multiply(J.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(J.projectionMatrix),V.projectionMatrixInverse.copy(J.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=zl*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)};let nt=null;function ot(V,J){if(h=J.getViewerPose(c||a),g=J,h!==null){let ut=h.views;f!==null&&(t.setRenderTargetFramebuffer(p,f.framebuffer),t.setRenderTarget(p));let Mt=!1;ut.length!==M.cameras.length&&(M.cameras.length=0,Mt=!0);for(let bt=0;bt<ut.length;bt++){let Ct=ut[bt],Dt=null;if(f!==null)Dt=f.getViewport(Ct);else{let te=u.getViewSubImage(d,Ct);Dt=te.viewport,bt===0&&(t.setRenderTargetTextures(p,te.colorTexture,d.ignoreDepthValues?void 0:te.depthStencilTexture),t.setRenderTarget(p))}let Pt=q[bt];Pt===void 0&&(Pt=new fn,Pt.layers.enable(bt),Pt.viewport=new Re,q[bt]=Pt),Pt.matrix.fromArray(Ct.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(Ct.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),bt===0&&(M.matrix.copy(Pt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Mt===!0&&M.cameras.push(Pt)}}for(let ut=0;ut<v.length;ut++){let Mt=y[ut],bt=v[ut];Mt!==null&&bt!==void 0&&bt.update(Mt,J,c||a)}nt&&nt(V,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let _t=new ld;_t.setAnimationLoop(ot),this.setAnimationLoop=function(V){nt=V},this.dispose=function(){}}};function $_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ad(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,y,E){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,E)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===pn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===pn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p).envMap;if(v&&(m.envMap.value=v,m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let y=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*y,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Z_(i,t,e,n){let s={},r={},a=[],o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(v,y){let E=y.program;n.uniformBlockBinding(v,E)}function c(v,y){let E=s[v.id];E===void 0&&(g(v),E=h(v),s[v.id]=E,v.addEventListener("dispose",m));let R=y.program;n.updateUBOMapping(v,R);let A=t.render.frame;r[v.id]!==A&&(d(v),r[v.id]=A)}function h(v){let y=u();v.__bindingPointIndex=y;let E=i.createBuffer(),R=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,R,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,E),E}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let y=s[v.id],E=v.uniforms,R=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,C=E.length;A<C;A++){let q=Array.isArray(E[A])?E[A]:[E[A]];for(let M=0,T=q.length;M<T;M++){let W=q[M];if(f(W,A,M,R)===!0){let Q=W.__offset,lt=Array.isArray(W.value)?W.value:[W.value],U=0;for(let O=0;O<lt.length;O++){let $=lt[O],j=_($);typeof $=="number"||typeof $=="boolean"?(W.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,Q+U,W.__data)):$.isMatrix3?(W.__data[0]=$.elements[0],W.__data[1]=$.elements[1],W.__data[2]=$.elements[2],W.__data[3]=0,W.__data[4]=$.elements[3],W.__data[5]=$.elements[4],W.__data[6]=$.elements[5],W.__data[7]=0,W.__data[8]=$.elements[6],W.__data[9]=$.elements[7],W.__data[10]=$.elements[8],W.__data[11]=0):($.toArray(W.__data,U),U+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Q,W.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,y,E,R){let A=v.value,C=y+"_"+E;if(R[C]===void 0)return typeof A=="number"||typeof A=="boolean"?R[C]=A:R[C]=A.clone(),!0;{let q=R[C];if(typeof A=="number"||typeof A=="boolean"){if(q!==A)return R[C]=A,!0}else if(q.equals(A)===!1)return q.copy(A),!0}return!1}function g(v){let y=v.uniforms,E=0,R=16;for(let C=0,q=y.length;C<q;C++){let M=Array.isArray(y[C])?y[C]:[y[C]];for(let T=0,W=M.length;T<W;T++){let Q=M[T],lt=Array.isArray(Q.value)?Q.value:[Q.value];for(let U=0,O=lt.length;U<O;U++){let $=lt[U],j=_($),K=E%R;K!==0&&R-K<j.boundary&&(E+=R-K),Q.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=E,E+=j.storage}}}let A=E%R;return A>0&&(E+=R-A),v.__size=E,v.__cache={},this}function _(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let E=a.indexOf(y.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var kr=class{constructor(t={}){let{canvas:e=rp(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=a;let f=new Uint32Array(4),g=new Int32Array(4),_=null,m=null,p=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ae,this._useLegacyLights=!1,this.toneMapping=fi,this.toneMappingExposure=1;let y=this,E=!1,R=0,A=0,C=null,q=-1,M=null,T=new Re,W=new Re,Q=null,lt=new dt(0),U=0,O=e.width,$=e.height,j=1,K=null,Z=null,nt=new Re(0,0,O,$),ot=new Re(0,0,O,$),_t=!1,V=new Ur,J=!1,ut=!1,Mt=null,bt=new _e,Ct=new Nt,Dt=new I,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function te(){return C===null?j:1}let F=n;function je(b,k){for(let H=0;H<b.length;H++){let G=b[H],B=e.getContext(G,k);if(B!==null)return B}return null}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${_c}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",D,!1),e.addEventListener("webglcontextcreationerror",ft,!1),F===null){let k=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&k.shift(),F=je(k,b),F===null)throw je(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&F instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),F.getShaderPrecisionFormat===void 0&&(F.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Lt,Ht,St,De,qt,w,x,z,rt,st,at,wt,gt,vt,kt,Yt,it,de,jt,zt,Rt,xt,Wt,ue;function Fe(){Lt=new pg(F),Ht=new lg(F,Lt,t),Lt.init(Ht),xt=new q_(F,Lt,Ht),St=new W_(F,Lt,Ht),De=new _g(F),qt=new I_,w=new X_(F,Lt,St,qt,Ht,xt,De),x=new hg(y),z=new fg(y),rt=new Ep(F,Ht),Wt=new og(F,Lt,rt,Ht),st=new mg(F,rt,De,Wt),at=new Mg(F,st,rt,De),jt=new xg(F,Ht,w),Yt=new cg(qt),wt=new L_(y,x,z,Lt,Ht,Wt,Yt),gt=new $_(y,qt),vt=new U_,kt=new z_(Lt,Ht),de=new rg(y,x,z,St,at,d,l),it=new G_(y,at,Ht),ue=new Z_(F,De,Ht,St),zt=new ag(F,Lt,De,Ht),Rt=new gg(F,Lt,De,Ht),De.programs=wt.programs,y.capabilities=Ht,y.extensions=Lt,y.properties=qt,y.renderLists=vt,y.shadowMap=it,y.state=St,y.info=De}Fe();let Kt=new ec(y,F);this.xr=Kt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let b=Lt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Lt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(b){b!==void 0&&(j=b,this.setSize(O,$,!1))},this.getSize=function(b){return b.set(O,$)},this.setSize=function(b,k,H=!0){if(Kt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=b,$=k,e.width=Math.floor(b*j),e.height=Math.floor(k*j),H===!0&&(e.style.width=b+"px",e.style.height=k+"px"),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(O*j,$*j).floor()},this.setDrawingBufferSize=function(b,k,H){O=b,$=k,j=H,e.width=Math.floor(b*H),e.height=Math.floor(k*H),this.setViewport(0,0,b,k)},this.getCurrentViewport=function(b){return b.copy(T)},this.getViewport=function(b){return b.copy(nt)},this.setViewport=function(b,k,H,G){b.isVector4?nt.set(b.x,b.y,b.z,b.w):nt.set(b,k,H,G),St.viewport(T.copy(nt).multiplyScalar(j).floor())},this.getScissor=function(b){return b.copy(ot)},this.setScissor=function(b,k,H,G){b.isVector4?ot.set(b.x,b.y,b.z,b.w):ot.set(b,k,H,G),St.scissor(W.copy(ot).multiplyScalar(j).floor())},this.getScissorTest=function(){return _t},this.setScissorTest=function(b){St.setScissorTest(_t=b)},this.setOpaqueSort=function(b){K=b},this.setTransparentSort=function(b){Z=b},this.getClearColor=function(b){return b.copy(de.getClearColor())},this.setClearColor=function(){de.setClearColor.apply(de,arguments)},this.getClearAlpha=function(){return de.getClearAlpha()},this.setClearAlpha=function(){de.setClearAlpha.apply(de,arguments)},this.clear=function(b=!0,k=!0,H=!0){let G=0;if(b){let B=!1;if(C!==null){let yt=C.texture.format;B=yt===td||yt===ju||yt===Qu}if(B){let yt=C.texture.type,Et=yt===Xi||yt===Gi||yt===vc||yt===fs||yt===Ku||yt===Ju,Ut=de.getClearColor(),Bt=de.getClearAlpha(),$t=Ut.r,Vt=Ut.g,Gt=Ut.b;Et?(f[0]=$t,f[1]=Vt,f[2]=Gt,f[3]=Bt,F.clearBufferuiv(F.COLOR,0,f)):(g[0]=$t,g[1]=Vt,g[2]=Gt,g[3]=Bt,F.clearBufferiv(F.COLOR,0,g))}else G|=F.COLOR_BUFFER_BIT}k&&(G|=F.DEPTH_BUFFER_BIT),H&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",D,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),vt.dispose(),kt.dispose(),qt.dispose(),x.dispose(),z.dispose(),at.dispose(),Wt.dispose(),ue.dispose(),wt.dispose(),Kt.dispose(),Kt.removeEventListener("sessionstart",gn),Kt.removeEventListener("sessionend",Se),Mt&&(Mt.dispose(),Mt=null),_n.stop()};function ct(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let b=De.autoReset,k=it.enabled,H=it.autoUpdate,G=it.needsUpdate,B=it.type;Fe(),De.autoReset=b,it.enabled=k,it.autoUpdate=H,it.needsUpdate=G,it.type=B}function ft(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function pt(b){let k=b.target;k.removeEventListener("dispose",pt),Ft(k)}function Ft(b){It(b),qt.remove(b)}function It(b){let k=qt.get(b).programs;k!==void 0&&(k.forEach(function(H){wt.releaseProgram(H)}),b.isShaderMaterial&&wt.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,H,G,B,yt){k===null&&(k=Pt);let Et=B.isMesh&&B.matrixWorld.determinant()<0,Ut=ef(b,k,H,G,B);St.setMaterial(G,Et);let Bt=H.index,$t=1;if(G.wireframe===!0){if(Bt=st.getWireframeAttribute(H),Bt===void 0)return;$t=2}let Vt=H.drawRange,Gt=H.attributes.position,Ye=Vt.start*$t,Ln=(Vt.start+Vt.count)*$t;yt!==null&&(Ye=Math.max(Ye,yt.start*$t),Ln=Math.min(Ln,(yt.start+yt.count)*$t)),Bt!==null?(Ye=Math.max(Ye,0),Ln=Math.min(Ln,Bt.count)):Gt!=null&&(Ye=Math.max(Ye,0),Ln=Math.min(Ln,Gt.count));let en=Ln-Ye;if(en<0||en===1/0)return;Wt.setup(B,G,Ut,H,Bt);let Mi,Ue=zt;if(Bt!==null&&(Mi=rt.get(Bt),Ue=Rt,Ue.setIndex(Mi)),B.isMesh)G.wireframe===!0?(St.setLineWidth(G.wireframeLinewidth*te()),Ue.setMode(F.LINES)):Ue.setMode(F.TRIANGLES);else if(B.isLine){let Jt=G.linewidth;Jt===void 0&&(Jt=1),St.setLineWidth(Jt*te()),B.isLineSegments?Ue.setMode(F.LINES):B.isLineLoop?Ue.setMode(F.LINE_LOOP):Ue.setMode(F.LINE_STRIP)}else B.isPoints?Ue.setMode(F.POINTS):B.isSprite&&Ue.setMode(F.TRIANGLES);if(B.isBatchedMesh)Ue.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else if(B.isInstancedMesh)Ue.renderInstances(Ye,en,B.count);else if(H.isInstancedBufferGeometry){let Jt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Za=Math.min(H.instanceCount,Jt);Ue.renderInstances(Ye,en,Za)}else Ue.render(Ye,en)};function Me(b,k,H){b.transparent===!0&&b.side===vn&&b.forceSinglePass===!1?(b.side=pn,b.needsUpdate=!0,oo(b,k,H),b.side=qi,b.needsUpdate=!0,oo(b,k,H),b.side=vn):oo(b,k,H)}this.compile=function(b,k,H=null){H===null&&(H=b),m=kt.get(H),m.init(),v.push(m),H.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),b!==H&&b.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights(y._useLegacyLights);let G=new Set;return b.traverse(function(B){let yt=B.material;if(yt)if(Array.isArray(yt))for(let Et=0;Et<yt.length;Et++){let Ut=yt[Et];Me(Ut,H,B),G.add(Ut)}else Me(yt,H,B),G.add(yt)}),v.pop(),m=null,G},this.compileAsync=function(b,k,H=null){let G=this.compile(b,k,H);return new Promise(B=>{function yt(){if(G.forEach(function(Et){qt.get(Et).currentProgram.isReady()&&G.delete(Et)}),G.size===0){B(b);return}setTimeout(yt,10)}Lt.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let be=null;function tn(b){be&&be(b)}function gn(){_n.stop()}function Se(){_n.start()}let _n=new ld;_n.setAnimationLoop(tn),typeof self<"u"&&_n.setContext(self),this.setAnimationLoop=function(b){be=b,Kt.setAnimationLoop(b),b===null?_n.stop():_n.start()},Kt.addEventListener("sessionstart",gn),Kt.addEventListener("sessionend",Se),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Kt.enabled===!0&&Kt.isPresenting===!0&&(Kt.cameraAutoUpdate===!0&&Kt.updateCamera(k),k=Kt.getCamera()),b.isScene===!0&&b.onBeforeRender(y,b,k,C),m=kt.get(b,v.length),m.init(),v.push(m),bt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),V.setFromProjectionMatrix(bt),ut=this.localClippingEnabled,J=Yt.init(this.clippingPlanes,ut),_=vt.get(b,p.length),_.init(),p.push(_),hi(b,k,0,y.sortObjects),_.finish(),y.sortObjects===!0&&_.sort(K,Z),this.info.render.frame++,J===!0&&Yt.beginShadows();let H=m.state.shadowsArray;if(it.render(H,b,k),J===!0&&Yt.endShadows(),this.info.autoReset===!0&&this.info.reset(),de.render(_,b),m.setupLights(y._useLegacyLights),k.isArrayCamera){let G=k.cameras;for(let B=0,yt=G.length;B<yt;B++){let Et=G[B];oh(_,b,Et,Et.viewport)}}else oh(_,b,k);C!==null&&(w.updateMultisampleRenderTarget(C),w.updateRenderTargetMipmap(C)),b.isScene===!0&&b.onAfterRender(y,b,k),Wt.resetDefaultState(),q=-1,M=null,v.pop(),v.length>0?m=v[v.length-1]:m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function hi(b,k,H,G){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)H=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)m.pushLight(b),b.castShadow&&m.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||V.intersectsSprite(b)){G&&Dt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(bt);let Et=at.update(b),Ut=b.material;Ut.visible&&_.push(b,Et,Ut,H,Dt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||V.intersectsObject(b))){let Et=at.update(b),Ut=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Dt.copy(b.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Dt.copy(Et.boundingSphere.center)),Dt.applyMatrix4(b.matrixWorld).applyMatrix4(bt)),Array.isArray(Ut)){let Bt=Et.groups;for(let $t=0,Vt=Bt.length;$t<Vt;$t++){let Gt=Bt[$t],Ye=Ut[Gt.materialIndex];Ye&&Ye.visible&&_.push(b,Et,Ye,H,Dt.z,Gt)}}else Ut.visible&&_.push(b,Et,Ut,H,Dt.z,null)}}let yt=b.children;for(let Et=0,Ut=yt.length;Et<Ut;Et++)hi(yt[Et],k,H,G)}function oh(b,k,H,G){let B=b.opaque,yt=b.transmissive,Et=b.transparent;m.setupLightsView(H),J===!0&&Yt.setGlobalState(y.clippingPlanes,H),yt.length>0&&tf(B,yt,k,H),G&&St.viewport(T.copy(G)),B.length>0&&ro(B,k,H),yt.length>0&&ro(yt,k,H),Et.length>0&&ro(Et,k,H),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function tf(b,k,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;let yt=Ht.isWebGL2;Mt===null&&(Mt=new an(1,1,{generateMipmaps:!0,type:Lt.has("EXT_color_buffer_half_float")?Un:Xi,minFilter:Pi,samples:yt?4:0})),y.getDrawingBufferSize(Ct),yt?Mt.setSize(Ct.x,Ct.y):Mt.setSize(Hl(Ct.x),Hl(Ct.y));let Et=y.getRenderTarget();y.setRenderTarget(Mt),y.getClearColor(lt),U=y.getClearAlpha(),U<1&&y.setClearColor(16777215,.5),y.clear();let Ut=y.toneMapping;y.toneMapping=fi,ro(b,H,G),w.updateMultisampleRenderTarget(Mt),w.updateRenderTargetMipmap(Mt);let Bt=!1;for(let $t=0,Vt=k.length;$t<Vt;$t++){let Gt=k[$t],Ye=Gt.object,Ln=Gt.geometry,en=Gt.material,Mi=Gt.group;if(en.side===vn&&Ye.layers.test(G.layers)){let Ue=en.side;en.side=pn,en.needsUpdate=!0,ah(Ye,H,G,Ln,en,Mi),en.side=Ue,en.needsUpdate=!0,Bt=!0}}Bt===!0&&(w.updateMultisampleRenderTarget(Mt),w.updateRenderTargetMipmap(Mt)),y.setRenderTarget(Et),y.setClearColor(lt,U),y.toneMapping=Ut}function ro(b,k,H){let G=k.isScene===!0?k.overrideMaterial:null;for(let B=0,yt=b.length;B<yt;B++){let Et=b[B],Ut=Et.object,Bt=Et.geometry,$t=G===null?Et.material:G,Vt=Et.group;Ut.layers.test(H.layers)&&ah(Ut,k,H,Bt,$t,Vt)}}function ah(b,k,H,G,B,yt){b.onBeforeRender(y,k,H,G,B,yt),b.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),B.onBeforeRender(y,k,H,G,b,yt),B.transparent===!0&&B.side===vn&&B.forceSinglePass===!1?(B.side=pn,B.needsUpdate=!0,y.renderBufferDirect(H,k,G,B,b,yt),B.side=qi,B.needsUpdate=!0,y.renderBufferDirect(H,k,G,B,b,yt),B.side=vn):y.renderBufferDirect(H,k,G,B,b,yt),b.onAfterRender(y,k,H,G,B,yt)}function oo(b,k,H){k.isScene!==!0&&(k=Pt);let G=qt.get(b),B=m.state.lights,yt=m.state.shadowsArray,Et=B.state.version,Ut=wt.getParameters(b,B.state,yt,k,H),Bt=wt.getProgramCacheKey(Ut),$t=G.programs;G.environment=b.isMeshStandardMaterial?k.environment:null,G.fog=k.fog,G.envMap=(b.isMeshStandardMaterial?z:x).get(b.envMap||G.environment),$t===void 0&&(b.addEventListener("dispose",pt),$t=new Map,G.programs=$t);let Vt=$t.get(Bt);if(Vt!==void 0){if(G.currentProgram===Vt&&G.lightsStateVersion===Et)return ch(b,Ut),Vt}else Ut.uniforms=wt.getUniforms(b),b.onBuild(H,Ut,y),b.onBeforeCompile(Ut,y),Vt=wt.acquireProgram(Ut,Bt),$t.set(Bt,Vt),G.uniforms=Ut.uniforms;let Gt=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Gt.clippingPlanes=Yt.uniform),ch(b,Ut),G.needsLights=sf(b),G.lightsStateVersion=Et,G.needsLights&&(Gt.ambientLightColor.value=B.state.ambient,Gt.lightProbe.value=B.state.probe,Gt.directionalLights.value=B.state.directional,Gt.directionalLightShadows.value=B.state.directionalShadow,Gt.spotLights.value=B.state.spot,Gt.spotLightShadows.value=B.state.spotShadow,Gt.rectAreaLights.value=B.state.rectArea,Gt.ltc_1.value=B.state.rectAreaLTC1,Gt.ltc_2.value=B.state.rectAreaLTC2,Gt.pointLights.value=B.state.point,Gt.pointLightShadows.value=B.state.pointShadow,Gt.hemisphereLights.value=B.state.hemi,Gt.directionalShadowMap.value=B.state.directionalShadowMap,Gt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Gt.spotShadowMap.value=B.state.spotShadowMap,Gt.spotLightMatrix.value=B.state.spotLightMatrix,Gt.spotLightMap.value=B.state.spotLightMap,Gt.pointShadowMap.value=B.state.pointShadowMap,Gt.pointShadowMatrix.value=B.state.pointShadowMatrix),G.currentProgram=Vt,G.uniformsList=null,Vt}function lh(b){if(b.uniformsList===null){let k=b.currentProgram.getUniforms();b.uniformsList=$s.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function ch(b,k){let H=qt.get(b);H.outputColorSpace=k.outputColorSpace,H.batching=k.batching,H.instancing=k.instancing,H.instancingColor=k.instancingColor,H.skinning=k.skinning,H.morphTargets=k.morphTargets,H.morphNormals=k.morphNormals,H.morphColors=k.morphColors,H.morphTargetsCount=k.morphTargetsCount,H.numClippingPlanes=k.numClippingPlanes,H.numIntersection=k.numClipIntersection,H.vertexAlphas=k.vertexAlphas,H.vertexTangents=k.vertexTangents,H.toneMapping=k.toneMapping}function ef(b,k,H,G,B){k.isScene!==!0&&(k=Pt),w.resetTextureUnits();let yt=k.fog,Et=G.isMeshStandardMaterial?k.environment:null,Ut=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ei,Bt=(G.isMeshStandardMaterial?z:x).get(G.envMap||Et),$t=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Vt=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Gt=!!H.morphAttributes.position,Ye=!!H.morphAttributes.normal,Ln=!!H.morphAttributes.color,en=fi;G.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(en=y.toneMapping);let Mi=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ue=Mi!==void 0?Mi.length:0,Jt=qt.get(G),Za=m.state.lights;if(J===!0&&(ut===!0||b!==M)){let Bn=b===M&&G.id===q;Yt.setState(G,b,Bn)}let Be=!1;G.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==Za.state.version||Jt.outputColorSpace!==Ut||B.isBatchedMesh&&Jt.batching===!1||!B.isBatchedMesh&&Jt.batching===!0||B.isInstancedMesh&&Jt.instancing===!1||!B.isInstancedMesh&&Jt.instancing===!0||B.isSkinnedMesh&&Jt.skinning===!1||!B.isSkinnedMesh&&Jt.skinning===!0||B.isInstancedMesh&&Jt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Jt.instancingColor===!1&&B.instanceColor!==null||Jt.envMap!==Bt||G.fog===!0&&Jt.fog!==yt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==Yt.numPlanes||Jt.numIntersection!==Yt.numIntersection)||Jt.vertexAlphas!==$t||Jt.vertexTangents!==Vt||Jt.morphTargets!==Gt||Jt.morphNormals!==Ye||Jt.morphColors!==Ln||Jt.toneMapping!==en||Ht.isWebGL2===!0&&Jt.morphTargetsCount!==Ue)&&(Be=!0):(Be=!0,Jt.__version=G.version);let is=Jt.currentProgram;Be===!0&&(is=oo(G,k,B));let hh=!1,br=!1,Ka=!1,hn=is.getUniforms(),ss=Jt.uniforms;if(St.useProgram(is.program)&&(hh=!0,br=!0,Ka=!0),G.id!==q&&(q=G.id,br=!0),hh||M!==b){hn.setValue(F,"projectionMatrix",b.projectionMatrix),hn.setValue(F,"viewMatrix",b.matrixWorldInverse);let Bn=hn.map.cameraPosition;Bn!==void 0&&Bn.setValue(F,Dt.setFromMatrixPosition(b.matrixWorld)),Ht.logarithmicDepthBuffer&&hn.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&hn.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,br=!0,Ka=!0)}if(B.isSkinnedMesh){hn.setOptional(F,B,"bindMatrix"),hn.setOptional(F,B,"bindMatrixInverse");let Bn=B.skeleton;Bn&&(Ht.floatVertexTextures?(Bn.boneTexture===null&&Bn.computeBoneTexture(),hn.setValue(F,"boneTexture",Bn.boneTexture,w)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}B.isBatchedMesh&&(hn.setOptional(F,B,"batchingTexture"),hn.setValue(F,"batchingTexture",B._matricesTexture,w));let Ja=H.morphAttributes;if((Ja.position!==void 0||Ja.normal!==void 0||Ja.color!==void 0&&Ht.isWebGL2===!0)&&jt.update(B,H,is),(br||Jt.receiveShadow!==B.receiveShadow)&&(Jt.receiveShadow=B.receiveShadow,hn.setValue(F,"receiveShadow",B.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(ss.envMap.value=Bt,ss.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),br&&(hn.setValue(F,"toneMappingExposure",y.toneMappingExposure),Jt.needsLights&&nf(ss,Ka),yt&&G.fog===!0&&gt.refreshFogUniforms(ss,yt),gt.refreshMaterialUniforms(ss,G,j,$,Mt),$s.upload(F,lh(Jt),ss,w)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&($s.upload(F,lh(Jt),ss,w),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&hn.setValue(F,"center",B.center),hn.setValue(F,"modelViewMatrix",B.modelViewMatrix),hn.setValue(F,"normalMatrix",B.normalMatrix),hn.setValue(F,"modelMatrix",B.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Bn=G.uniformsGroups;for(let Qa=0,rf=Bn.length;Qa<rf;Qa++)if(Ht.isWebGL2){let uh=Bn[Qa];ue.update(uh,is),ue.bind(uh,is)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return is}function nf(b,k){b.ambientLightColor.needsUpdate=k,b.lightProbe.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function sf(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(b,k,H){qt.get(b.texture).__webglTexture=k,qt.get(b.depthTexture).__webglTexture=H;let G=qt.get(b);G.__hasExternalTextures=!0,G.__hasExternalTextures&&(G.__autoAllocateDepthBuffer=H===void 0,G.__autoAllocateDepthBuffer||Lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(b,k){let H=qt.get(b);H.__webglFramebuffer=k,H.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(b,k=0,H=0){C=b,R=k,A=H;let G=!0,B=null,yt=!1,Et=!1;if(b){let Bt=qt.get(b);Bt.__useDefaultFramebuffer!==void 0?(St.bindFramebuffer(F.FRAMEBUFFER,null),G=!1):Bt.__webglFramebuffer===void 0?w.setupRenderTarget(b):Bt.__hasExternalTextures&&w.rebindTextures(b,qt.get(b.texture).__webglTexture,qt.get(b.depthTexture).__webglTexture);let $t=b.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Et=!0);let Vt=qt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Vt[k])?B=Vt[k][H]:B=Vt[k],yt=!0):Ht.isWebGL2&&b.samples>0&&w.useMultisampledRTT(b)===!1?B=qt.get(b).__webglMultisampledFramebuffer:Array.isArray(Vt)?B=Vt[H]:B=Vt,T.copy(b.viewport),W.copy(b.scissor),Q=b.scissorTest}else T.copy(nt).multiplyScalar(j).floor(),W.copy(ot).multiplyScalar(j).floor(),Q=_t;if(St.bindFramebuffer(F.FRAMEBUFFER,B)&&Ht.drawBuffers&&G&&St.drawBuffers(b,B),St.viewport(T),St.scissor(W),St.setScissorTest(Q),yt){let Bt=qt.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+k,Bt.__webglTexture,H)}else if(Et){let Bt=qt.get(b.texture),$t=k||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Bt.__webglTexture,H||0,$t)}q=-1},this.readRenderTargetPixels=function(b,k,H,G,B,yt,Et){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=qt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Et!==void 0&&(Ut=Ut[Et]),Ut){St.bindFramebuffer(F.FRAMEBUFFER,Ut);try{let Bt=b.texture,$t=Bt.format,Vt=Bt.type;if($t!==ti&&xt.convert($t)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Gt=Vt===Un&&(Lt.has("EXT_color_buffer_half_float")||Ht.isWebGL2&&Lt.has("EXT_color_buffer_float"));if(Vt!==Xi&&xt.convert(Vt)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Vt===Wi&&(Ht.isWebGL2||Lt.has("OES_texture_float")||Lt.has("WEBGL_color_buffer_float")))&&!Gt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-G&&H>=0&&H<=b.height-B&&F.readPixels(k,H,G,B,xt.convert($t),xt.convert(Vt),yt)}finally{let Bt=C!==null?qt.get(C).__webglFramebuffer:null;St.bindFramebuffer(F.FRAMEBUFFER,Bt)}}},this.copyFramebufferToTexture=function(b,k,H=0){let G=Math.pow(2,-H),B=Math.floor(k.image.width*G),yt=Math.floor(k.image.height*G);w.setTexture2D(k,0),F.copyTexSubImage2D(F.TEXTURE_2D,H,0,0,b.x,b.y,B,yt),St.unbindTexture()},this.copyTextureToTexture=function(b,k,H,G=0){let B=k.image.width,yt=k.image.height,Et=xt.convert(H.format),Ut=xt.convert(H.type);w.setTexture2D(H,0),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,H.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,H.unpackAlignment),k.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,G,b.x,b.y,B,yt,Et,Ut,k.image.data):k.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,G,b.x,b.y,k.mipmaps[0].width,k.mipmaps[0].height,Et,k.mipmaps[0].data):F.texSubImage2D(F.TEXTURE_2D,G,b.x,b.y,Et,Ut,k.image),G===0&&H.generateMipmaps&&F.generateMipmap(F.TEXTURE_2D),St.unbindTexture()},this.copyTextureToTexture3D=function(b,k,H,G,B=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let yt=b.max.x-b.min.x+1,Et=b.max.y-b.min.y+1,Ut=b.max.z-b.min.z+1,Bt=xt.convert(G.format),$t=xt.convert(G.type),Vt;if(G.isData3DTexture)w.setTexture3D(G,0),Vt=F.TEXTURE_3D;else if(G.isDataArrayTexture||G.isCompressedArrayTexture)w.setTexture2DArray(G,0),Vt=F.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment);let Gt=F.getParameter(F.UNPACK_ROW_LENGTH),Ye=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Ln=F.getParameter(F.UNPACK_SKIP_PIXELS),en=F.getParameter(F.UNPACK_SKIP_ROWS),Mi=F.getParameter(F.UNPACK_SKIP_IMAGES),Ue=H.isCompressedTexture?H.mipmaps[B]:H.image;F.pixelStorei(F.UNPACK_ROW_LENGTH,Ue.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ue.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,b.min.x),F.pixelStorei(F.UNPACK_SKIP_ROWS,b.min.y),F.pixelStorei(F.UNPACK_SKIP_IMAGES,b.min.z),H.isDataTexture||H.isData3DTexture?F.texSubImage3D(Vt,B,k.x,k.y,k.z,yt,Et,Ut,Bt,$t,Ue.data):H.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),F.compressedTexSubImage3D(Vt,B,k.x,k.y,k.z,yt,Et,Ut,Bt,Ue.data)):F.texSubImage3D(Vt,B,k.x,k.y,k.z,yt,Et,Ut,Bt,$t,Ue),F.pixelStorei(F.UNPACK_ROW_LENGTH,Gt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ye),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ln),F.pixelStorei(F.UNPACK_SKIP_ROWS,en),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Mi),B===0&&G.generateMipmaps&&F.generateMipmap(Vt),St.unbindTexture()},this.initTexture=function(b){b.isCubeTexture?w.setTextureCube(b,0):b.isData3DTexture?w.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?w.setTexture2DArray(b,0):w.setTexture2D(b,0),St.unbindTexture()},this.resetState=function(){R=0,A=0,C=null,St.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===xc?"display-p3":"srgb",e.unpackColorSpace=fe.workingColorSpace===da?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ae?ms:nd}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===ms?Ae:ei}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},nc=class extends kr{};nc.prototype.isWebGL1Renderer=!0;var ea=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new dt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ir=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var na=class extends He{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gs=new _e,Du=new _e,Po=[],Uu=new Li,K_=new _e,Rr=new pe,Cr=new Ii,ia=class extends pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new na(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,K_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gs),Uu.copy(t.boundingBox).applyMatrix4(Gs),this.boundingBox.union(Uu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gs),Cr.copy(t.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(Cr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Rr.geometry=this.geometry,Rr.material=this.material,Rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cr.copy(this.boundingSphere),Cr.applyMatrix4(n),t.ray.intersectsSphere(Cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gs),Du.multiplyMatrices(n,Gs),Rr.matrixWorld=Du,Rr.raycast(t,Po);for(let a=0,o=Po.length;a<o;a++){let l=Po[a];l.instanceId=r,l.object=this,e.push(l)}Po.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new na(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Ki=class extends Di{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Nu=new I,ku=new I,Ou=new _e,Cl=new Dr,Lo=new Ii,ic=class extends ln{constructor(t=new Ne,e=new Ki){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Nu.fromBufferAttribute(e,s-1),ku.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Nu.distanceTo(ku);t.setAttribute("lineDistance",new oe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(s),Lo.radius+=r,t.ray.intersectsSphere(Lo)===!1)return;Ou.copy(s).invert(),Cl.copy(t.ray).applyMatrix4(Ou);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new I,h=new I,u=new I,d=new I,f=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){let p=Math.max(0,a.start),v=Math.min(g.count,a.start+a.count);for(let y=p,E=v-1;y<E;y+=f){let R=g.getX(y),A=g.getX(y+1);if(c.fromBufferAttribute(m,R),h.fromBufferAttribute(m,A),Cl.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let q=t.ray.origin.distanceTo(d);q<t.near||q>t.far||e.push({distance:q,point:u.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,a.start),v=Math.min(m.count,a.start+a.count);for(let y=p,E=v-1;y<E;y+=f){if(c.fromBufferAttribute(m,y),h.fromBufferAttribute(m,y+1),Cl.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let A=t.ray.origin.distanceTo(d);A<t.near||A>t.far||e.push({distance:A,point:u.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},Fu=new I,Bu=new I,gs=class extends ic{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Fu.fromBufferAttribute(e,s),Bu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Fu.distanceTo(Bu);t.setAttribute("lineDistance",new oe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Or=class extends Di{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zu=new _e,sc=new Dr,Io=new Ii,Do=new I,sr=class extends ln{constructor(t=new Ne,e=new Or){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(s),Io.radius+=r,t.ray.intersectsSphere(Io)===!1)return;zu.copy(s).invert(),sc.copy(t.ray).applyMatrix4(zu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,_=f;g<_;g++){let m=c.getX(g);Do.fromBufferAttribute(u,m),Hu(Do,m,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,_=f;g<_;g++)Do.fromBufferAttribute(u,g),Hu(Do,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Hu(i,t,e,n,s,r,a){let o=sc.distanceSqToPoint(i);if(o<e){let l=new I;sc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}var mi=class extends Gn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Uo=new I,No=new I,Pl=new I,ko=new ds,sa=class extends Ne{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Fo*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:_,b:m,c:p}=ko;if(_.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),ko.getNormal(Pl),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let y=(v+1)%3,E=u[v],R=u[y],A=ko[h[v]],C=ko[h[y]],q=`${E}_${R}`,M=`${R}_${E}`;M in d&&d[M]?(Pl.dot(d[M].normal)<=r&&(f.push(A.x,A.y,A.z),f.push(C.x,C.y,C.z)),d[M]=null):q in d||(d[q]={index0:c[v],index1:c[y],normal:Pl.clone()})}}for(let g in d)if(d[g]){let{index0:_,index1:m}=d[g];Uo.fromBufferAttribute(o,_),No.fromBufferAttribute(o,m),f.push(Uo.x,Uo.y,Uo.z),f.push(No.x,No.y,No.z)}this.setAttribute("position",new oe(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var Fr=class i extends Ne{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,d=new I,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let v=[],y=p/n,E=0;p===0&&a===0?E=.5/e:p===n&&l===Math.PI&&(E=-.5/e);for(let R=0;R<=e;R++){let A=R/e;u.x=-t*Math.cos(s+A*r)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(s+A*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(A+E,1-y),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let y=h[p][v+1],E=h[p][v],R=h[p+1][v],A=h[p+1][v+1];(p!==0||a>0)&&f.push(y,E,A),(p!==n-1||l<Math.PI)&&f.push(E,R,A)}this.setIndex(f),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Nn=class extends Di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=id,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Oo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function J_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var rr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rc=class extends rr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gh,endingEnd:Gh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wh:r=t,o=2*e-n;break;case Xh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wh:a=t,l=2*n-e;break;case Xh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,v=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,y=(-1-f)*m+(1.5+f)*_+.5*g,E=f*m-f*_;for(let R=0;R!==o;++R)r[R]=p*a[h+R]+v*a[c+R]+y*a[l+R]+E*a[u+R];return r}},oc=class extends rr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},ac=class extends rr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ni=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Oo(e,this.TimeBufferType),this.values=Oo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Oo(t.times,Array),values:Oo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case zo:e=this.InterpolantFactoryMethodDiscrete;break;case Ho:e=this.InterpolantFactoryMethodLinear;break;case rl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zo;case this.InterpolantFactoryMethodLinear:return Ho;case this.InterpolantFactoryMethodSmooth:return rl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&J_(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===rl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=Ho;var _s=class extends ni{};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=zo;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var lc=class extends ni{};lc.prototype.ValueTypeName="color";var cc=class extends ni{};cc.prototype.ValueTypeName="number";var hc=class extends rr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)pi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Br=class extends ni{InterpolantFactoryMethodLinear(t){return new hc(this.times,this.values,this.getValueSize(),t)}};Br.prototype.ValueTypeName="quaternion";Br.prototype.DefaultInterpolation=Ho;Br.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends ni{};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=zo;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends ni{};uc.prototype.ValueTypeName="vector";var dc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Q_=new dc,fc=class{constructor(t){this.manager=t!==void 0?t:Q_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};fc.DEFAULT_MATERIAL_NAME="__DEFAULT";var or=class extends ln{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},ra=class extends or{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ll=new _e,Vu=new I,Gu=new I,oa=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ur,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Vu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vu),Gu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gu),e.updateMatrixWorld(),Ll.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ll),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ll)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Wu=new _e,Pr=new I,Il=new I,pc=class extends oa{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Nt(4,2),this._viewportCount=6,this._viewports=[new Re(2,1,1,1),new Re(0,1,1,1),new Re(3,1,1,1),new Re(1,1,1,1),new Re(3,0,1,1),new Re(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Pr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Pr),Il.copy(n.position),Il.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Il),n.updateMatrixWorld(),s.makeTranslation(-Pr.x,-Pr.y,-Pr.z),Wu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wu)}},aa=class extends or{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new pc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},mc=class extends oa{constructor(){super(new er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},la=class extends or{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new mc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},ca=class extends or{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var ha=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Xu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Xu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Xu(){return(typeof performance>"u"?Date:performance).now()}var bc="\\[\\]\\.:\\/",j_=new RegExp("["+bc+"]","g"),Sc="[^"+bc+"]",ty="[^"+bc.replace("\\.","")+"]",ey=/((?:WC+[\/:])*)/.source.replace("WC",Sc),ny=/(WCOD+)?/.source.replace("WCOD",ty),iy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sc),sy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sc),ry=new RegExp("^"+ey+ny+iy+sy+"$"),oy=["material","materials","bones","map"],gc=class{constructor(t,e,n){let s=n||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Te=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(j_,"")}static parseTrackName(t){let e=ry.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);oy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=gc;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_c}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_c);function ma(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ay(i){let t=ma(i),e=new Uint8Array(256);for(let s=0;s<256;s++)e[s]=s;for(let s=255;s>0;s--){let r=Math.floor(t()*(s+1)),a=e[s];e[s]=e[r],e[r]=a}let n=new Uint8Array(512);for(let s=0;s<512;s++)n[s]=e[s&255];return n}var Hr=i=>i*i*i*(i*(i*6-15)+10),gi=(i,t,e)=>i+(t-i)*e;function pa(i,t,e){switch(i&7){case 0:return t+e;case 1:return-t+e;case 2:return t-e;case 3:return-t-e;case 4:return t;case 5:return-t;case 6:return e;default:return-e}}function An(i){let t=ay(i);return function(e,n){let s=Math.floor(e)&255,r=Math.floor(n)&255,a=e-Math.floor(e),o=n-Math.floor(n),l=Hr(a),c=Hr(o),h=t[t[s]+r],u=t[t[s]+r+1],d=t[t[s+1]+r],f=t[t[s+1]+r+1],g=gi(pa(h,a,o),pa(d,a-1,o),l),_=gi(pa(u,a,o-1),pa(f,a-1,o-1),l);return gi(g,_,c)*.7}}function Ji(i,t,e,n){let s=n+i*374761393+t*668265263+e*2147483647;return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)/4294967296}function wc(i){return function(t,e,n){let s=Math.floor(t),r=Math.floor(e),a=Math.floor(n),o=t-s,l=e-r,c=n-a,h=Hr(o),u=Hr(l),d=Hr(c),f=Ji(s,r,a,i),g=Ji(s+1,r,a,i),_=Ji(s,r+1,a,i),m=Ji(s+1,r+1,a,i),p=Ji(s,r,a+1,i),v=Ji(s+1,r,a+1,i),y=Ji(s,r+1,a+1,i),E=Ji(s+1,r+1,a+1,i),R=gi(f,g,h),A=gi(_,m,h),C=gi(p,v,h),q=gi(y,E,h);return gi(gi(R,A,u),gi(C,q,u),d)}}function Rn(i,t,e,n=4,s=2,r=.5){let a=1,o=1,l=0,c=0;for(let h=0;h<n;h++)l+=i(t*o,e*o)*a,c+=a,a*=r,o*=s;return l/c}function Ec(i,t,e,n=4,s=2.05,r=.52){let a=1,o=1,l=0,c=0;for(let h=0;h<n;h++){let u=1-Math.abs(i(t*o,e*o));u*=u,l+=u*a,c+=a,a*=r,o*=s}return l/c}function Xn(i,t,e){return i<t?t:i>e?e:i}function qn(i,t,e){let n=Xn((e-i)/(t-i),0,1);return n*n*(3-2*n)}function Tt(i,t,e){let n=e+Math.imul(i,374761393)+Math.imul(t,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}var ga=["grass_top","grass_side","dirt","stone","cobble","sand","sandstone_side","sandstone_top","gravel","log_oak_side","log_oak_top","planks_oak","leaves_oak","log_birch_side","log_birch_top","leaves_birch","log_spruce_side","log_spruce_top","leaves_spruce","snow_top","snow_side","ice","bedrock","coal_ore","iron_ore","gold_ore","mossy_cobble","stone_bricks","glowstone","clay","tall_grass","flower_red","flower_yellow","cactus_side","cactus_top","planks_dark","leaves_dark","obsidian","water_top","unknown","glass","planks_birch","planks_spruce","wool_white","wool_red","wool_blue","torch","crafting_top","crafting_side","furnace_top","furnace_side","chest_top","chest_side","bricks","polished_stone","lantern","mossy_bricks","cherry_log_side","cherry_log_top","cherry_leaves","planks_cherry","diamond_ore","wool_yellow","wool_black","deepslate","cobbled_deepslate","deepslate_bricks","polished_deepslate","gold_block","iron_block","coal_block","emerald_ore","emerald_block","lapis_ore","lapis_block","terracotta","wool_green","wool_orange","wool_cyan","wool_purple","wool_pink","moss_block","hay_top","hay_side","bookshelf","cornflower","dead_bush","lily_pad","pumpkin_side","pumpkin_top","pumpkin_face","granite","polished_granite","andesite","polished_andesite","diorite","polished_diorite","wool_lime","wool_brown","smooth_stone","basalt","polished_basalt","tuff","calcite","packed_ice","mud"],S=Object.fromEntries(ga.map((i,t)=>[i,t])),ye=[{id:0,key:"air",name:"\u7A7A\u6C14",solid:!1,opaque:!1,transparent:!0},{id:1,key:"grass",name:"\u8349\u65B9\u5757",top:S.grass_top,side:S.grass_side,bottom:S.dirt,solid:!0,opaque:!0,hardness:.42,particle:7314495},{id:2,key:"dirt",name:"\u6CE5\u571F",top:S.dirt,side:S.dirt,bottom:S.dirt,solid:!0,opaque:!0,hardness:.4,particle:8017462},{id:3,key:"stone",name:"\u77F3\u5934",top:S.stone,side:S.stone,bottom:S.stone,solid:!0,opaque:!0,hardness:1.15,particle:9080208},{id:4,key:"cobblestone",name:"\u5706\u77F3",top:S.cobble,side:S.cobble,bottom:S.cobble,solid:!0,opaque:!0,hardness:1.05,particle:8290949},{id:5,key:"sand",name:"\u6C99\u5B50",top:S.sand,side:S.sand,bottom:S.sand,solid:!0,opaque:!0,hardness:.35,particle:14206867},{id:6,key:"sandstone",name:"\u7802\u5CA9",top:S.sandstone_top,side:S.sandstone_side,bottom:S.sandstone_top,solid:!0,opaque:!0,hardness:.8,particle:13482887},{id:7,key:"gravel",name:"\u6C99\u783E",top:S.gravel,side:S.gravel,bottom:S.gravel,solid:!0,opaque:!0,hardness:.55,particle:9143673},{id:8,key:"oak_log",name:"\u6A61\u6728\u539F\u6728",top:S.log_oak_top,side:S.log_oak_side,bottom:S.log_oak_top,solid:!0,opaque:!0,hardness:.85,particle:8150070},{id:9,key:"oak_planks",name:"\u6A61\u6728\u6728\u677F",top:S.planks_oak,side:S.planks_oak,bottom:S.planks_oak,solid:!0,opaque:!0,hardness:.75,particle:11568462},{id:10,key:"oak_leaves",name:"\u6A61\u6811\u6811\u53F6",top:S.leaves_oak,side:S.leaves_oak,bottom:S.leaves_oak,solid:!0,cutout:!0,cullSame:!0,sway:.3,hardness:.2,particle:5340719},{id:11,key:"water",name:"\u6C34",top:S.water_top,side:S.water_top,bottom:S.water_top,solid:!1,water:!0,transparent:!0},{id:12,key:"snow",name:"\u96EA\u5757",top:S.snow_top,side:S.snow_side,bottom:S.snow_top,solid:!0,opaque:!0,hardness:.4,particle:15266555},{id:13,key:"ice",name:"\u51B0",top:S.ice,side:S.ice,bottom:S.ice,solid:!0,opaque:!0,hardness:.6,particle:11131116},{id:14,key:"bedrock",name:"\u57FA\u5CA9",top:S.bedrock,side:S.bedrock,bottom:S.bedrock,solid:!0,opaque:!0,hardness:999,particle:3882821},{id:15,key:"coal_ore",name:"\u7164\u77FF\u77F3",top:S.coal_ore,side:S.coal_ore,bottom:S.coal_ore,solid:!0,opaque:!0,hardness:1.2,particle:7238263},{id:16,key:"iron_ore",name:"\u94C1\u77FF\u77F3",top:S.iron_ore,side:S.iron_ore,bottom:S.iron_ore,solid:!0,opaque:!0,hardness:1.35,particle:10125940},{id:17,key:"gold_ore",name:"\u91D1\u77FF\u77F3",top:S.gold_ore,side:S.gold_ore,bottom:S.gold_ore,solid:!0,opaque:!0,hardness:1.35,particle:12098133},{id:18,key:"mossy_cobblestone",name:"\u82D4\u77F3",top:S.mossy_cobble,side:S.mossy_cobble,bottom:S.mossy_cobble,solid:!0,opaque:!0,hardness:1,particle:7176026},{id:19,key:"stone_bricks",name:"\u77F3\u7816",top:S.stone_bricks,side:S.stone_bricks,bottom:S.stone_bricks,solid:!0,opaque:!0,hardness:1.1,particle:8685708},{id:20,key:"glowstone",name:"\u8424\u77F3",top:S.glowstone,side:S.glowstone,bottom:S.glowstone,solid:!0,opaque:!0,hardness:.5,emissive:1,light:1,particle:16766074},{id:21,key:"clay",name:"\u9ECF\u571F",top:S.clay,side:S.clay,bottom:S.clay,solid:!0,opaque:!0,hardness:.5,particle:10134956},{id:22,key:"tall_grass",name:"\u9AD8\u8349",top:S.tall_grass,side:S.tall_grass,bottom:S.tall_grass,solid:!1,cross:!0,cutout:!0,sway:1,hardness:.05,particle:7314495},{id:23,key:"flower_red",name:"\u865E\u7F8E\u4EBA",top:S.flower_red,side:S.flower_red,bottom:S.flower_red,solid:!1,cross:!0,cutout:!0,sway:1,hardness:.05,particle:12600111},{id:24,key:"flower_yellow",name:"\u84B2\u516C\u82F1",top:S.flower_yellow,side:S.flower_yellow,bottom:S.flower_yellow,solid:!1,cross:!0,cutout:!0,sway:1,hardness:.05,particle:14861116},{id:25,key:"cactus",name:"\u4ED9\u4EBA\u638C",top:S.cactus_top,side:S.cactus_side,bottom:S.cactus_top,solid:!0,opaque:!0,hardness:.55,particle:5208629},{id:26,key:"birch_log",name:"\u767D\u6866\u539F\u6728",top:S.log_birch_top,side:S.log_birch_side,bottom:S.log_birch_top,solid:!0,opaque:!0,hardness:.85,particle:14078660},{id:27,key:"birch_leaves",name:"\u767D\u6866\u6811\u53F6",top:S.leaves_birch,side:S.leaves_birch,bottom:S.leaves_birch,solid:!0,cutout:!0,cullSame:!0,sway:.3,hardness:.2,particle:8165948},{id:28,key:"spruce_log",name:"\u4E91\u6749\u539F\u6728",top:S.log_spruce_top,side:S.log_spruce_side,bottom:S.log_spruce_top,solid:!0,opaque:!0,hardness:.85,particle:5980716},{id:29,key:"spruce_leaves",name:"\u4E91\u6749\u6811\u53F6",top:S.leaves_spruce,side:S.leaves_spruce,bottom:S.leaves_spruce,solid:!0,cutout:!0,cullSame:!0,sway:.28,hardness:.2,particle:4022322},{id:30,key:"glass",name:"\u73BB\u7483",top:S.glass,side:S.glass,bottom:S.glass,solid:!0,glass:!0,transparent:!0,hardness:.35,particle:13625586},{id:31,key:"birch_planks",name:"\u767D\u6866\u6728\u677F",top:S.planks_birch,side:S.planks_birch,bottom:S.planks_birch,solid:!0,opaque:!0,hardness:.75,particle:13154705},{id:32,key:"spruce_planks",name:"\u4E91\u6749\u6728\u677F",top:S.planks_spruce,side:S.planks_spruce,bottom:S.planks_spruce,solid:!0,opaque:!0,hardness:.75,particle:8215611},{id:33,key:"wool_white",name:"\u767D\u8272\u7F8A\u6BDB",top:S.wool_white,side:S.wool_white,bottom:S.wool_white,solid:!0,opaque:!0,hardness:.4,particle:15527922},{id:34,key:"wool_red",name:"\u7EA2\u8272\u7F8A\u6BDB",top:S.wool_red,side:S.wool_red,bottom:S.wool_red,solid:!0,opaque:!0,hardness:.4,particle:12077642},{id:35,key:"wool_blue",name:"\u84DD\u8272\u7F8A\u6BDB",top:S.wool_blue,side:S.wool_blue,bottom:S.wool_blue,solid:!0,opaque:!0,hardness:.4,particle:4878256},{id:36,key:"torch",name:"\u706B\u628A",top:S.torch,side:S.torch,bottom:S.torch,solid:!1,cross:!0,cutout:!0,emissive:1,light:1,hardness:.05,particle:16761962},{id:37,key:"crafting_table",name:"\u5DE5\u4F5C\u53F0",top:S.crafting_top,side:S.crafting_side,bottom:S.crafting_top,solid:!0,opaque:!0,hardness:.8,particle:11108687,interactive:"crafting"},{id:38,key:"furnace",name:"\u7194\u7089",top:S.furnace_top,side:S.furnace_side,bottom:S.furnace_top,solid:!0,opaque:!0,hardness:1.2,particle:8224900,interactive:"furnace"},{id:39,key:"chest",name:"\u7BB1\u5B50",top:S.chest_top,side:S.chest_side,bottom:S.chest_top,solid:!0,opaque:!0,hardness:.7,particle:10253364,interactive:"chest"},{id:40,key:"obsidian",name:"\u9ED1\u66DC\u77F3",top:S.obsidian,side:S.obsidian,bottom:S.obsidian,solid:!0,opaque:!0,hardness:6.5,particle:3813202},{id:41,key:"bricks",name:"\u7EA2\u7816\u5757",top:S.bricks,side:S.bricks,bottom:S.bricks,solid:!0,opaque:!0,hardness:1.15,particle:10246724},{id:42,key:"polished_stone",name:"\u629B\u5149\u77F3",top:S.polished_stone,side:S.polished_stone,bottom:S.polished_stone,solid:!0,opaque:!0,hardness:1.05,particle:10659498},{id:43,key:"lantern",name:"\u706F\u7B3C",top:S.lantern,side:S.lantern,bottom:S.lantern,solid:!0,opaque:!0,hardness:.5,emissive:1,light:1,particle:16764806},{id:44,key:"mossy_bricks",name:"\u82D4\u77F3\u7816",top:S.mossy_bricks,side:S.mossy_bricks,bottom:S.mossy_bricks,solid:!0,opaque:!0,hardness:1.1,particle:7635036},{id:45,key:"cherry_log",name:"\u6A31\u82B1\u539F\u6728",top:S.cherry_log_top,side:S.cherry_log_side,bottom:S.cherry_log_top,solid:!0,opaque:!0,hardness:.85,particle:8015944},{id:46,key:"cherry_leaves",name:"\u6A31\u82B1\u6811\u53F6",top:S.cherry_leaves,side:S.cherry_leaves,bottom:S.cherry_leaves,solid:!0,cutout:!0,cullSame:!0,sway:.34,hardness:.2,particle:15115192},{id:47,key:"cherry_planks",name:"\u6A31\u82B1\u6728\u677F",top:S.planks_cherry,side:S.planks_cherry,bottom:S.planks_cherry,solid:!0,opaque:!0,hardness:.75,particle:13537182},{id:48,key:"diamond_ore",name:"\u94BB\u77F3\u77FF\u77F3",top:S.diamond_ore,side:S.diamond_ore,bottom:S.diamond_ore,solid:!0,opaque:!0,hardness:2.2,particle:733e4},{id:49,key:"wool_yellow",name:"\u9EC4\u8272\u7F8A\u6BDB",top:S.wool_yellow,side:S.wool_yellow,bottom:S.wool_yellow,solid:!0,opaque:!0,hardness:.4,particle:14204238},{id:50,key:"wool_black",name:"\u9ED1\u8272\u7F8A\u6BDB",top:S.wool_black,side:S.wool_black,bottom:S.wool_black,solid:!0,opaque:!0,hardness:.4,particle:3817285},{id:51,key:"deepslate",name:"\u6DF1\u677F\u5CA9",top:S.deepslate,side:S.deepslate,bottom:S.deepslate,solid:!0,opaque:!0,hardness:1.7,particle:3816514},{id:52,key:"cobbled_deepslate",name:"\u6DF1\u677F\u5CA9\u5706\u77F3",top:S.cobbled_deepslate,side:S.cobbled_deepslate,bottom:S.cobbled_deepslate,solid:!0,opaque:!0,hardness:1.6,particle:4474702},{id:53,key:"deepslate_bricks",name:"\u6DF1\u677F\u5CA9\u7816",top:S.deepslate_bricks,side:S.deepslate_bricks,bottom:S.deepslate_bricks,solid:!0,opaque:!0,hardness:1.65,particle:3948358},{id:54,key:"polished_deepslate",name:"\u629B\u5149\u6DF1\u677F\u5CA9",top:S.polished_deepslate,side:S.polished_deepslate,bottom:S.polished_deepslate,solid:!0,opaque:!0,hardness:1.65,particle:4343116},{id:55,key:"gold_block",name:"\u91D1\u5757",top:S.gold_block,side:S.gold_block,bottom:S.gold_block,solid:!0,opaque:!0,hardness:1.4,particle:14200380},{id:56,key:"iron_block",name:"\u94C1\u5757",top:S.iron_block,side:S.iron_block,bottom:S.iron_block,solid:!0,opaque:!0,hardness:1.4,particle:13159634},{id:57,key:"coal_block",name:"\u7164\u70AD\u5757",top:S.coal_block,side:S.coal_block,bottom:S.coal_block,solid:!0,opaque:!0,hardness:1.3,particle:2895667},{id:58,key:"emerald_ore",name:"\u7EFF\u5B9D\u77F3\u77FF\u77F3",top:S.emerald_ore,side:S.emerald_ore,bottom:S.emerald_ore,solid:!0,opaque:!0,hardness:1.9,particle:5877882},{id:59,key:"emerald_block",name:"\u7EFF\u5B9D\u77F3\u5757",top:S.emerald_block,side:S.emerald_block,bottom:S.emerald_block,solid:!0,opaque:!0,hardness:1.5,particle:3718776},{id:60,key:"lapis_ore",name:"\u9752\u91D1\u77F3\u77FF\u77F3",top:S.lapis_ore,side:S.lapis_ore,bottom:S.lapis_ore,solid:!0,opaque:!0,hardness:1.8,particle:4878256},{id:61,key:"lapis_block",name:"\u9752\u91D1\u77F3\u5757",top:S.lapis_block,side:S.lapis_block,bottom:S.lapis_block,solid:!0,opaque:!0,hardness:1.5,particle:3429542},{id:62,key:"terracotta",name:"\u9676\u74E6",top:S.terracotta,side:S.terracotta,bottom:S.terracotta,solid:!0,opaque:!0,hardness:.85,particle:10902596},{id:63,key:"wool_green",name:"\u7EFF\u8272\u7F8A\u6BDB",top:S.wool_green,side:S.wool_green,bottom:S.wool_green,solid:!0,opaque:!0,hardness:.4,particle:6330942},{id:64,key:"wool_orange",name:"\u6A59\u8272\u7F8A\u6BDB",top:S.wool_orange,side:S.wool_orange,bottom:S.wool_orange,solid:!0,opaque:!0,hardness:.4,particle:14057004},{id:65,key:"wool_cyan",name:"\u9752\u8272\u7F8A\u6BDB",top:S.wool_cyan,side:S.wool_cyan,bottom:S.wool_cyan,solid:!0,opaque:!0,hardness:.4,particle:4758694},{id:66,key:"wool_purple",name:"\u7D2B\u8272\u7F8A\u6BDB",top:S.wool_purple,side:S.wool_purple,bottom:S.wool_purple,solid:!0,opaque:!0,hardness:.4,particle:8407720},{id:67,key:"wool_pink",name:"\u7C89\u8272\u7F8A\u6BDB",top:S.wool_pink,side:S.wool_pink,bottom:S.wool_pink,solid:!0,opaque:!0,hardness:.4,particle:14716072},{id:68,key:"moss_block",name:"\u82D4\u85D3\u5757",top:S.moss_block,side:S.moss_block,bottom:S.moss_block,solid:!0,opaque:!0,hardness:.45,particle:6060600},{id:69,key:"hay_block",name:"\u5E72\u8349\u6346",top:S.hay_top,side:S.hay_side,bottom:S.hay_top,solid:!0,opaque:!0,hardness:.5,particle:12886082},{id:70,key:"bookshelf",name:"\u4E66\u67B6",top:S.bookshelf,side:S.bookshelf,bottom:S.bookshelf,solid:!0,opaque:!0,hardness:.8,particle:9200696},{id:71,key:"cornflower",name:"\u77E2\u8F66\u83CA",top:S.cornflower,side:S.cornflower,bottom:S.cornflower,solid:!1,cross:!0,cutout:!0,sway:1,hardness:.05,particle:5798610},{id:72,key:"dead_bush",name:"\u67AF\u840E\u704C\u6728",top:S.dead_bush,side:S.dead_bush,bottom:S.dead_bush,solid:!1,cross:!0,cutout:!0,sway:.8,hardness:.05,particle:7755834},{id:73,key:"lily_pad",name:"\u7761\u83B2",top:S.lily_pad,side:S.lily_pad,bottom:S.lily_pad,solid:!1,cross:!0,cutout:!0,sway:.4,hardness:.05,particle:5540410},{id:74,key:"pumpkin",name:"\u5357\u74DC",top:S.pumpkin_top,side:S.pumpkin_side,bottom:S.pumpkin_top,solid:!0,opaque:!0,hardness:.9,particle:13005342},{id:75,key:"carved_pumpkin",name:"\u5357\u74DC\u706F",top:S.pumpkin_top,side:S.pumpkin_face,bottom:S.pumpkin_top,solid:!0,opaque:!0,hardness:.9,particle:13005342},{id:76,key:"granite",name:"\u82B1\u5C97\u5CA9",top:S.granite,side:S.granite,bottom:S.granite,solid:!0,opaque:!0,hardness:1.15,particle:9923680},{id:77,key:"polished_granite",name:"\u629B\u5149\u82B1\u5C97\u5CA9",top:S.polished_granite,side:S.polished_granite,bottom:S.polished_granite,solid:!0,opaque:!0,hardness:1.1,particle:10384488},{id:78,key:"andesite",name:"\u5B89\u5C71\u5CA9",top:S.andesite,side:S.andesite,bottom:S.andesite,solid:!0,opaque:!0,hardness:1.2,particle:8422536},{id:79,key:"polished_andesite",name:"\u629B\u5149\u5B89\u5C71\u5CA9",top:S.polished_andesite,side:S.polished_andesite,bottom:S.polished_andesite,solid:!0,opaque:!0,hardness:1.15,particle:9080466},{id:80,key:"diorite",name:"\u95EA\u957F\u5CA9",top:S.diorite,side:S.diorite,bottom:S.diorite,solid:!0,opaque:!0,hardness:1.2,particle:13027530},{id:81,key:"polished_diorite",name:"\u629B\u5149\u95EA\u957F\u5CA9",top:S.polished_diorite,side:S.polished_diorite,bottom:S.polished_diorite,solid:!0,opaque:!0,hardness:1.15,particle:13685460},{id:82,key:"wool_lime",name:"\u9EC4\u7EFF\u8272\u7F8A\u6BDB",top:S.wool_lime,side:S.wool_lime,bottom:S.wool_lime,solid:!0,opaque:!0,hardness:.4,particle:8827962},{id:83,key:"wool_brown",name:"\u68D5\u8272\u7F8A\u6BDB",top:S.wool_brown,side:S.wool_brown,bottom:S.wool_brown,solid:!0,opaque:!0,hardness:.4,particle:7623734},{id:84,key:"smooth_stone",name:"\u5E73\u6ED1\u77F3\u5934",top:S.smooth_stone,side:S.smooth_stone,bottom:S.smooth_stone,solid:!0,opaque:!0,hardness:1.05,particle:11185328},{id:85,key:"basalt",name:"\u7384\u6B66\u5CA9",top:S.basalt,side:S.basalt,bottom:S.basalt,solid:!0,opaque:!0,hardness:1.3,particle:4869204},{id:86,key:"polished_basalt",name:"\u629B\u5149\u7384\u6B66\u5CA9",top:S.polished_basalt,side:S.polished_basalt,bottom:S.polished_basalt,solid:!0,opaque:!0,hardness:1.25,particle:5395548},{id:87,key:"tuff",name:"\u51DD\u7070\u5CA9",top:S.tuff,side:S.tuff,bottom:S.tuff,solid:!0,opaque:!0,hardness:1.1,particle:7238248},{id:88,key:"calcite",name:"\u65B9\u89E3\u77F3",top:S.calcite,side:S.calcite,bottom:S.calcite,solid:!0,opaque:!0,hardness:.9,particle:13684940},{id:89,key:"packed_ice",name:"\u6D6E\u51B0",top:S.packed_ice,side:S.packed_ice,bottom:S.packed_ice,solid:!0,opaque:!0,hardness:.7,particle:10473706},{id:90,key:"mud",name:"\u6CE5\u5DF4",top:S.mud,side:S.mud,bottom:S.mud,solid:!0,opaque:!0,hardness:.5,particle:5916214},{id:91,key:"bed",name:"\u5E8A",top:S.wool_red,side:S.wool_red,bottom:S.planks_oak,solid:!0,opaque:!0,hardness:.35,particle:12077642,interactive:"bed"}],Jv=ye.length;var bn=11;function Vr(i){return i!==0&&ye[i].solid}function vs(i){if(i===0)return!1;let t=ye[i];return t.solid===!0&&!t.cutout&&!t.cross&&!t.water&&!t.glass}var L=30,sn=120,Ve=4,Ui=128,si=11,ee=si*Ui,nx=sn/L,ly={grass_top:.86,grass_side:.88,dirt:.92,stone:.82,cobble:.78,sand:.95,sandstone_side:.9,sandstone_top:.93,gravel:.9,log_oak_side:.74,log_oak_top:.7,planks_oak:.62,leaves_oak:.74,log_birch_side:.72,log_birch_top:.68,leaves_birch:.72,log_spruce_side:.76,log_spruce_top:.72,leaves_spruce:.76,snow_top:.52,snow_side:.6,ice:.1,bedrock:.9,coal_ore:.76,iron_ore:.7,gold_ore:.58,mossy_cobble:.82,stone_bricks:.8,glowstone:.4,clay:.7,tall_grass:.8,flower_red:.8,flower_yellow:.8,cactus_side:.78,cactus_top:.78,planks_dark:.62,leaves_dark:.76,obsidian:.2,water_top:.05,unknown:.8,glass:.08,planks_birch:.6,planks_spruce:.62,wool_white:.96,wool_red:.96,wool_blue:.96,torch:.7,crafting_top:.66,crafting_side:.7,furnace_top:.7,furnace_side:.8,chest_top:.6,chest_side:.62,bricks:.88,polished_stone:.42,lantern:.5,mossy_bricks:.86,cherry_log_side:.78,cherry_log_top:.72,cherry_leaves:.76,planks_cherry:.6,diamond_ore:.5,wool_yellow:.96,wool_black:.96,deepslate:.8,cobbled_deepslate:.76,deepslate_bricks:.78,polished_deepslate:.38,gold_block:.22,iron_block:.24,coal_block:.7,emerald_ore:.5,emerald_block:.26,lapis_ore:.55,lapis_block:.36,terracotta:.9,wool_green:.96,wool_orange:.96,wool_cyan:.96,wool_purple:.96,wool_pink:.96,wool_lime:.96,wool_brown:.96,moss_block:.92,hay_top:.94,hay_side:.94,bookshelf:.66,cornflower:.8,dead_bush:.86,lily_pad:.7,pumpkin_side:.86,pumpkin_top:.86,pumpkin_face:.86,granite:.8,polished_granite:.4,andesite:.82,polished_andesite:.44,diorite:.82,polished_diorite:.42,smooth_stone:.36},cy={ice:.05,gold_ore:.15,obsidian:.2,gold_block:.6,iron_block:.75,emerald_block:.2,lapis_block:.15};function hy(i){return[i>>16&255,i>>8&255,i&255]}function ie(i,t){return[Math.min(255,i[0]*t),Math.min(255,i[1]*t),Math.min(255,i[2]*t)]}function xs(i,t,e){return[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e]}var Pc=class{constructor(t){this.size=L,this.data=new Uint8ClampedArray(L*L*4),this.rand=ma(t),this.noise=ma(t*7919+13),this.ox=Math.floor(this.rand()*1e3)}idx(t,e){return(e*L+t)*4}set(t,e,n,s=255){if(t<0||e<0||t>=L||e>=L)return;let r=this.idx(t,e);this.data[r]=n[0],this.data[r+1]=n[1],this.data[r+2]=n[2],this.data[r+3]=s}get(t,e){let n=this.idx((t+L)%L,(e+L)%L);return[this.data[n],this.data[n+1],this.data[n+2],this.data[n+3]]}fill(t,e=255){for(let n=0;n<L;n++)for(let s=0;s<L;s++)this.set(s,n,t,e)}grain(t,e,n=255){for(let s=0;s<L;s++)for(let r=0;r<L;r++){let a=(this.rand()-.5)*e;this.set(r,s,[t[0]+a,t[1]+a,t[2]+a],n)}}blotch(t,e,n,s,r=255){for(let a=0;a<n;a++){let o=this.rand()*L,l=this.rand()*L,c=s*(.4+this.rand()*.8),h=(this.rand()-.5)*e;for(let u=Math.floor(l-c);u<=l+c;u++)for(let d=Math.floor(o-c);d<=o+c;d++)(d-o)**2+(u-l)**2<=c*c&&this.set(d,u,[t[0]+h,t[1]+h,t[2]+h],r)}}line(t,e,n,s,r,a=255){let o=Math.abs(n-t),l=Math.abs(s-e),c=t<n?1:-1,h=e<s?1:-1,u=o-l,d=0;for(;d++<200&&(this.set(t,e,r,a),!(t===n&&e===s));){let f=u*2;f>-l&&(u-=l,t+=c),f<o&&(u+=o,e+=h)}}rect(t,e,n,s,r,a=255){for(let o=e;o<e+s;o++)for(let l=t;l<t+n;l++)this.set(l,o,r,a)}ellipse(t,e,n,s,r,a=255){for(let o=Math.floor(e-s);o<=e+s;o++)for(let l=Math.floor(t-n);l<=t+n;l++){let c=(l-t)/n,h=(o-e)/s;c*c+h*h<=1&&this.set(l,o,r,a)}}};function uy(i,t){let e=[76,108,50];i.grain(e,22);for(let n=0;n<170;n++){let s=Math.floor(t()*L),r=Math.floor(t()*L),a=t(),o=a>.72?[96,122,56]:a>.38?[64,92,42]:[84,100,46];i.set(s,r,ie(o,.9+t()*.25))}for(let n=0;n<7;n++){let s=Math.floor(t()*L);i.line(s,24,s+(t()>.5?1:0),29,[64,94,42],120)}}function Ic(i,t){let e=hy(8017462);i.grain(e,18),i.blotch([104,76,48],12,14,2.2);for(let n=0;n<26;n++){let s=t()>.5?[142,108,72]:[88,62,40];i.set(Math.floor(t()*L),Math.floor(t()*L),s)}for(let n=0;n<5;n++)i.ellipse(t()*L,t()*L,.9+t(),.7,[150,140,124],190)}function dy(i,t){Ic(i,t);let e=[];for(let n=0;n<L;n++){let s=Math.sin(n*.7+t()*.3)*2+t()*3;e[n]=Math.floor(8+s)}for(let n=0;n<L;n++){let s=e[n];for(let r=0;r<s;r++){let a=xs([80,116,54],[58,88,40],r/s);i.set(n,r,a)}i.set(n,s,[46,72,34]),t()>.55&&i.set(n,s+1,[58,84,38],160)}}function ya(i,t){let e=[126,128,131];i.grain(e,15),i.blotch([112,114,118],10,11,3);for(let n=0;n<20;n++)i.set(Math.floor(t()*L),Math.floor(t()*L),[148,150,152]);for(let n=0;n<4;n++){let s=t()*L,r=t()*L;for(let a=0;a<6;a++)i.set(Math.floor(s),Math.floor(r),[96,98,101]),s+=(t()-.5)*3.2,r+=(t()-.35)*2.6}}function Tc(i,t,e=!1,n=!1){i.fill(n?[34,36,41]:[62,64,67]);let s=5,r=5;for(let a=0;a<r;a++)for(let o=0;o<s;o++){let l=5+Math.floor(t()*2),c=5+Math.floor(t()*2),h=o*6+Math.floor(t()*2)-1,u=a*6+Math.floor(t()*2)-1,d=n?66+Math.floor(t()*24):118+Math.floor(t()*34),f=n?[d,d+2,d+6]:[d,d+2,d+4];for(let g=0;g<c;g++)for(let _=0;_<l;_++){let p=_===0||g===0||_===l-1||g===c-1?ie(f,.72):g===1?ie(f,1.12):f;i.set(h+_,u+g,p)}}if(e)for(let a=0;a<20;a++){let o=t()*L,l=t()*L,c=2+t()*3;for(let h=Math.floor(l-c);h<=l+c;h++)for(let u=Math.floor(o-c);u<=o+c;u++)(u-o)**2+(h-l)**2<c*c&&t()>.25&&i.set(u,h,xs([88,118,62],[64,96,46],t()))}}function _a(i,t,e=!1){let n=[198,180,132];i.grain(n,16);for(let s=0;s<90;s++)i.set(Math.floor(t()*L),Math.floor(t()*L),t()>.5?[230,216,172]:[193,175,128]);if(e)for(let s=4;s<L;s+=7)for(let r=0;r<L;r++)t()>.3&&i.set(r,s+Math.floor(t()*2),[188,168,118],150)}function fy(i,t){_a(i,t);for(let e=0;e<L;e++){let n=Math.sin(e*.9)*.5+.5;for(let s=0;s<L;s++){let r=i.get(s,e),a=.92+n*.1;i.set(s,e,[r[0]*a,r[1]*a,r[2]*a])}}for(let e=6;e<L;e+=10)i.line(0,e,L-1,e+(t()>.5?1:0),[172,148,96],130)}function py(i,t){_a(i,t,!0);for(let e=0;e<3;e++)i.line(0,8+e*7,L-1,8+e*7+(t()>.5?1:0),[190,170,118],90)}function my(i,t){i.fill([92,88,82]);for(let e=0;e<46;e++){let n=t()*L,s=t()*L,r=1+t()*2.4,a=110+t()*60;i.ellipse(n,s,r,r*(.7+t()*.5),[a,a*.97,a*.9]),i.set(Math.floor(n-r*.3),Math.floor(s-r*.3),[a+22,a+20,a+14])}}function Ac(i,t,e=!1,n=!1){if(n){i.grain([214,210,197],14);for(let r=0;r<15;r++){let a=Math.floor(t()*L),o=Math.floor(t()*L),l=2+Math.floor(t()*4);i.rect(a,o,l,1,[44,42,38],220),t()>.6&&i.rect(a+1,o+1,Math.max(1,l-2),1,[70,66,60],150)}for(let r=0;r<L;r+=7)i.line(r,0,r+1,L-1,[190,186,172],90);return}let s=e?[74,53,37]:[108,79,48];i.grain(s,16);for(let r=0;r<L;r++){if(t()>.62){let a=0;for(;a<L;){let o=2+Math.floor(t()*5);i.rect(r,a,1,o,ie(s,e?.65:.7),200),a+=o+1+Math.floor(t()*3)}}if(t()>.82){let a=t()*L;i.line(r,a,r+1,a+3,ie(s,.55),160)}}for(let r=0;r<5;r++){let a=t()*L,o=t()*L;i.ellipse(a,o,1.6,2.2,ie(s,.6)),i.set(Math.floor(a),Math.floor(o),ie(s,.5))}}function Rc(i,t,e=!1,n=!1){let s=e?[206,198,178]:n?[92,68,46]:[134,101,62],r=14.5,a=14.5;for(let o=0;o<L;o++)for(let l=0;l<L;l++){let c=Math.hypot(l-r,o-a),h=Math.sin(c*1.45+Math.sin(l*.3)*.5)*.5+.5,u=xs(ie(s,.7),ie(s,1.12),h);i.set(l,o,u)}i.line(r,0,r+1,L-1,ie(s,.5),150),i.line(4,a,26,a-1,ie(s,.55),120);for(let o=0;o<3;o++){let l=6+t()*18,c=6+t()*18;i.line(l,c,l+(t()-.5)*8,c+(t()-.5)*8,ie(s,.45),170)}i.ellipse(r,a,2.2,2.2,ie(s,.55))}function _i(i,t,e){let n=e||[[166,124,74],[156,114,66],[174,132,80],[150,108,62]],s=7;for(let r=0;r<4;r++){let a=n[r%n.length],o=r*s+(r===3?2:0);for(let l=o;l<Math.min(L,o+s);l++)for(let c=0;c<L;c++){let h=(t()-.5)*10,u=Math.sin(l*.8+c*.22+r)*4;i.set(c,l,[a[0]+h+u,a[1]+h+u*.8,a[2]+h+u*.5])}for(let l=0;l<L;l++)i.set(l,o,ie(a,.6));for(let l=4;l<L;l+=11)i.set(l,o+3,ie(a,.7))}for(let r=0;r<L;r+=15)i.line(r,0,r,L-1,[104,72,42],170)}function Gr(i,t,e=!1,n=!1,s=!1){i.data.fill(0);let r=s?[[250,192,212],[242,174,198],[255,208,226],[230,158,184]]:n?[[52,82,46],[40,68,36],[64,96,52],[32,56,30]]:e?[[108,138,60],[90,120,48],[126,150,74],[76,104,42]]:[[72,112,44],[58,94,36],[88,128,52],[48,80,30]];for(let a=0;a<150;a++){let o=t()*L,l=t()*L,c=1.2+t()*2.6,h=r[Math.floor(t()*r.length)];i.ellipse(o,l,c,c*(.7+t()*.6),h,255),i.set(Math.floor(o),Math.floor(l-c*.4),ie(h,1.22),255)}for(let a=0;a<26;a++){let o=t()*L,l=t()*L,c=.8+t()*1.7;for(let h=Math.floor(l-c);h<=l+c;h++)for(let u=Math.floor(o-c);u<=o+c;u++)if((u-o)**2+(h-l)**2<c*c&&u>=0&&h>=0&&u<L&&h<L){let d=i.idx(u,h);i.data[d+3]=0}}for(let a=0;a<L;a++)for(let o=0;o<L;o++){let l=i.idx(o,a);if(i.data[l+3]>0){let c=!1;for(let[h,u]of[[1,0],[-1,0],[0,1],[0,-1]]){let d=o+h,f=a+u;if(d<0||f<0||d>=L||f>=L||i.data[i.idx(d,f)+3]===0){c=!0;break}}if(c){let h=s?.86:.72;i.data[l]*=h,i.data[l+1]*=h,i.data[l+2]*=h}}}}function gy(i,t){i.grain([231,240,249],9);for(let e=0;e<40;e++)i.set(Math.floor(t()*L),Math.floor(t()*L),t()>.5?[249,252,255]:[207,221,236]);for(let e=0;e<5;e++){let n=t()*L,s=t()*L;i.set(Math.floor(n),Math.floor(s),[255,255,255]),i.set(Math.floor(n+1),Math.floor(s),[244,250,255])}}function _y(i,t){Ic(i,t);let e=[];for(let n=0;n<L;n++)e[n]=Math.floor(9+Math.sin(n*.55)*2+t()*4);for(let n=0;n<L;n++){for(let s=0;s<e[n];s++){let r=xs([244,250,255],[218,231,244],s/e[n]);i.set(n,s,r)}i.set(n,e[n],[186,203,220]),i.set(n,e[n]+1,[172,188,205],160)}}function yy(i,t){i.grain([158,210,228],14);for(let e=0;e<6;e++){let n=t()*L,s=t()*L;for(let r=0;r<9;r++)i.set(Math.floor(n),Math.floor(s),[206,238,248],190),n+=(t()-.5)*4,s+=(t()-.5)*5}i.blotch([134,190,212],12,8,3)}function ur(i,t,e,n){ya(i,t);for(let s=0;s<8;s++){let r=4+t()*22,a=4+t()*22,o=1.4+t()*2.3;i.ellipse(r,a,o,o*(.7+t()*.5),e),i.set(Math.floor(r-o*.3),Math.floor(a-o*.3),n)}}function vy(i,t){i.grain([180,132,62],20);for(let e=0;e<16;e++){let n=t()*L,s=t()*L,r=1.4+t()*2.6;i.ellipse(n,s,r,r,[255,216,120],255),i.ellipse(n,s,r*.55,r*.55,[255,248,208],255)}for(let e=0;e<25;e++)i.set(Math.floor(t()*L),Math.floor(t()*L),[255,236,170])}function xy(i,t){i.grain([152,160,166],9),i.blotch([134,143,150],8,10,3);for(let e=0;e<3;e++){let n=t()*L,s=t()*L;for(let r=0;r<5;r++)i.set(Math.floor(n),Math.floor(s),[126,136,144]),n+=(t()-.5)*3,s+=t()*2}}function My(i,t){i.fill([52,54,58]);for(let e=0;e<30;e++){let n=52+Math.floor(t()*64);i.ellipse(t()*L,t()*L,1.5+t()*3,1.5+t()*3,[n,n+1,n+3])}for(let e=0;e<16;e++)i.set(Math.floor(t()*L),Math.floor(t()*L),[24,25,28])}function by(i,t){i.data.fill(0);let e=[[86,132,48],[104,150,58],[70,112,40],[120,164,70]];for(let n=0;n<17;n++){let s=3+t()*24,r=3+t()*12,a=e[Math.floor(t()*e.length)],o=29;for(;o>r;)i.set(Math.floor(s),Math.floor(o),o<r+3?ie(a,1.2):a),s+=(t()-.5)*.9,o-=1}}function Cc(i,t,e,n){i.data.fill(0);let s=14+Math.floor(t()*3);for(let a=12;a<30;a++)i.set(s+(a>24?1:0),a,[72,118,44]);i.ellipse(s-2,23,2.2,1.2,[80,128,48]),i.ellipse(s+2.5,20,2.2,1.1,[92,140,54]);let r=9.5;for(let a=0;a<5;a++){let o=a/5*Math.PI*2+.3,l=s+Math.cos(o)*3.2,c=r+Math.sin(o)*2.6;i.ellipse(l,c,2,1.7,e),i.set(Math.floor(l),Math.floor(c),ie(e,1.25))}i.ellipse(s,r,1.6,1.6,n)}function Sy(i,t){let e=[64,108,54];i.grain(e,10);for(let n=2;n<L;n+=6)i.rect(n,0,2,L,[50,92,44]),i.rect(n+2,0,1,L,[78,124,62]);for(let n=0;n<22;n++){let s=2+Math.floor(t()*26),r=Math.floor(t()*L);i.set(s,r,[226,228,204]),i.set(s+1,r,[200,204,180])}}function wy(i,t){i.fill([58,98,48]),i.ellipse(14.5,14.5,12,12,[72,116,56]),i.ellipse(14.5,14.5,7,7,[64,106,50]);for(let e=0;e<8;e++){let n=t()*Math.PI*2,s=3+t()*8;i.set(Math.floor(14.5+Math.cos(n)*s),Math.floor(14.5+Math.sin(n)*s),[214,218,190])}}function Lc(i,t,e=!1){i.fill(e?[32,34,39]:[74,76,79]);let n=14,s=7;for(let r=0;r<L;r+=s){let a=r/s%2===0?0:-7;for(let o=a;o<L;o+=n){let l=e?66+Math.floor(t()*20):118+Math.floor(t()*26),c=[l,l+1,e?l+5:l+3];i.rect(o+1,r+1,n-2,s-2,c);for(let h=o+1;h<o+n-1;h++)i.set(h,r+1,ie(c,1.14)),i.set(h,r+s-2,ie(c,.82))}}}function Ey(i,t){i.fill([214,236,246]);let e=[176,212,230];for(let n=0;n<L;n++)i.set(n,0,e),i.set(n,1,[198,226,240]),i.set(n,L-1,e),i.set(n,L-2,[198,226,240]),i.set(0,n,e),i.set(1,n,[198,226,240]),i.set(L-1,n,e),i.set(L-2,n,[198,226,240]);for(let n=0;n<3;n++){let s=4+n*8,r=26-n*6;for(let a=0;a<11;a++)i.set(s+a,r-a,[248,253,255],180-n*26)}i.blotch([204,229,242],7,10,3)}function Yn(i,t,e){i.grain(e,9);for(let n=0;n<L;n++)for(let s=0;s<L;s++){let r=s%4<2!=n%4<2?1.06:.94,a=i.get(s,n);i.set(s,n,[a[0]*r,a[1]*r,a[2]*r])}for(let n=0;n<22;n++){let s=Math.floor(t()*L),r=Math.floor(t()*L),a=i.get(s,r);i.set(s,r,ie(a,1.08))}}function Ty(i){i.data.fill(0);for(let t=15;t<L;t++)for(let e=12;e<=17;e++){let n=e===12?[96,66,38]:e===17?[66,44,26]:[124,88,48];i.set(e,t,n)}for(let t=14;t<19;t++)for(let e=11;e<=18;e++)i.set(e,t,[96,68,40]);i.ellipse(14.5,9,5.6,7.2,[255,138,44],255),i.ellipse(14.5,8,3.6,5.2,[255,194,84],255),i.ellipse(14.5,7.4,1.7,2.8,[255,247,196],255);for(let t=0;t<8;t++){let e=10+Math.floor(Math.random()*10),n=2+Math.floor(Math.random()*8);i.set(e,n,[255,214,130],170)}}function Ay(i,t){_i(i,t);for(let e=0;e<L;e++)i.set(e,0,[92,66,40]),i.set(e,L-1,[92,66,40]),i.set(0,e,[92,66,40]),i.set(L-1,e,[92,66,40]);for(let e of[10,20])for(let n=2;n<L-2;n++)i.set(e,n,[110,80,48],210),i.set(n,e,[110,80,48],210);i.rect(3,3,4,4,[140,104,62]),i.rect(23,23,4,4,[140,104,62]),i.line(5,25,10,20,[74,52,30],220)}function Ry(i,t){_i(i,t,[[150,110,66],[140,102,60],[158,116,72],[134,96,56]]);for(let e=2;e<L-2;e++)i.set(e,2,[96,68,42]),i.set(e,L-3,[96,68,42]);for(let[e,n]of[[6,6],[24,6],[6,24],[24,24]])i.set(e,n,[86,88,92]);i.rect(12,12,6,5,[118,84,50]),i.set(14,13,[70,72,76]),i.set(16,14,[70,72,76])}function Cy(i,t){ya(i,t),i.ellipse(14.5,14.5,5.4,5.4,[46,46,50]),i.ellipse(14.5,14.5,3.2,3.2,[28,28,32]);for(let e=0;e<18;e++){let n=t()*Math.PI*2;i.set(Math.floor(14.5+Math.cos(n)*6.2),Math.floor(14.5+Math.sin(n)*6.2),[158,158,162])}}function Py(i,t){ya(i,t);for(let e=20;e<29;e++)for(let n=8;n<=21;n++){let s=e===20||e===28||n===8||n===21;i.set(n,e,s?[58,58,62]:[38,34,32])}for(let e=0;e<8;e++)i.set(10+Math.floor(t()*10),24+Math.floor(t()*4),t()>.4?[214,122,48]:[255,176,82]);for(let e=3;e<27;e+=5)i.set(e,17,[92,94,98])}function Ly(i,t){_i(i,t,[[128,92,50],[118,84,46],[136,100,56],[112,78,42]]);let e=[88,92,98];for(let n=0;n<L;n++)i.set(n,0,e),i.set(n,1,e),i.set(n,L-1,e),i.set(n,L-2,e),i.set(0,n,e),i.set(1,n,e),i.set(L-1,n,e),i.set(L-2,n,e);i.rect(12,0,6,L,[104,108,114]),i.rect(13,0,2,L,[150,154,160])}function Iy(i,t){_i(i,t,[[134,98,54],[124,90,48],[142,104,58],[118,84,44]]);for(let e=0;e<L;e++)i.set(e,0,[96,100,106]),i.set(e,1,[96,100,106]),i.set(e,12,[86,90,96]),i.set(e,13,[86,90,96]),i.set(e,L-1,[92,96,102]);i.rect(13,10,4,8,[188,170,96]),i.rect(14,12,2,3,[92,76,40]),i.set(6,5,[80,84,90]),i.set(24,5,[80,84,90])}function Dy(i,t){i.fill([204,192,174]);let e=13,n=6;for(let s=-1;s<L;s+=n){let r=Math.floor(s/n)%2===0?0:-7;for(let a=r;a<L;a+=e){let o=.88+t()*.24,l=[Math.min(255,168*o),Math.min(255,82*o),Math.min(255,64*o)];i.rect(a+1,s+1,e-2,n-2,l);for(let c=a+1;c<a+e-1;c++)i.set(c,s+1,ie(l,1.16)),i.set(c,s+n-2,ie(l,.78));t()>.5&&i.set(a+3+Math.floor(t()*6),s+3,ie(l,.7))}}for(let s=0;s<40;s++){let r=Math.floor(t()*L),a=Math.floor(t()*L);i.set(r,a,[196,182,162],180)}}function dr(i,t,e=[156,159,163],n=[172,175,179],s=[136,139,144]){i.grain(e,7),i.blotch(n,6,8,3);for(let r=0;r<4;r++){let a=t()*L,o=t()*L;for(let l=0;l<8;l++)i.set(Math.floor(a),Math.floor(o),n,190),a+=(t()-.5)*4,o+=(t()-.4)*3}for(let r=0;r<26;r++)i.set(Math.floor(t()*L),Math.floor(t()*L),s,170)}function Uy(i,t){i.fill([255,214,138]);for(let n=0;n<70;n++){let s=Math.floor(t()*L),r=Math.floor(t()*L);i.set(s,r,t()>.5?[255,240,198]:[255,188,96])}let e=[62,66,74];for(let n=0;n<L;n++)i.set(n,0,e),i.set(n,1,e),i.set(n,L-1,e),i.set(n,L-2,e),i.set(0,n,e),i.set(1,n,e),i.set(L-1,n,e),i.set(L-2,n,e);for(let n of[12,17]){for(let s=2;s<L-2;s++)i.set(n,s,e,235);for(let s=2;s<L-2;s++)i.set(s,n,e,235)}i.rect(13,13,4,4,[255,252,224])}function Ny(i,t){Lc(i,t);for(let e=0;e<16;e++){let n=t()*L,s=t()*L,r=2+t()*4;for(let a=Math.floor(s-r);a<=s+r;a++)for(let o=Math.floor(n-r);o<=n+r;o++)(o-n)**2+(a-s)**2<r*r&&t()>.22&&i.set(o,a,xs([92,122,64],[66,98,46],t()))}}function ky(i,t){let e=[112,76,72];i.grain(e,14);for(let n=3;n<L;n+=7){let s=Math.floor(t()*6),r=6+Math.floor(t()*14);for(let a=s;a<s+r;a++)i.set(a,n,[66,44,44],220)}for(let n=0;n<7;n++){let s=t()*L,r=t()*L;i.ellipse(s,r,1.3,2,ie(e,.66))}for(let n=0;n<L;n+=8)i.line(n,0,n+1,L-1,ie(e,.82),120)}function Oy(i,t){let e=[168,124,118],n=14.5,s=14.5;for(let r=0;r<L;r++)for(let a=0;a<L;a++){let o=Math.hypot(a-n,r-s),l=Math.sin(o*1.5+Math.sin(a*.28)*.5)*.5+.5;i.set(a,r,xs(ie(e,.66),ie(e,1.12),l))}i.line(n,0,n+1,L-1,ie(e,.48),150),i.ellipse(n,s,2.2,2.2,ie(e,.52))}function Fy(i,t){_i(i,t,[[208,150,158],[198,140,148],[216,158,166],[190,132,140]])}function By(i,t){ur(i,t,[70,206,200],[188,255,248]);for(let e=0;e<6;e++){let n=5+t()*20,s=5+t()*20;i.set(Math.floor(n),Math.floor(s),[232,255,252])}}function zy(i,t){let e=[58,60,66];i.grain(e,13),i.blotch([46,48,54],9,12,3);for(let n=0;n<L;n+=5)i.line(n,0,n+1,L-1,[44,46,52],110);for(let n=0;n<18;n++)i.set(Math.floor(t()*L),Math.floor(t()*L),[82,85,92],190)}function Hy(i,t){dr(i,t,[66,68,74],[86,88,96],[48,50,56]);for(let e=3;e<L-3;e+=9)i.set(e,3,[100,103,110],150),i.set(L-4,e,[52,54,60],150)}function Wr(i,t,e,n,s){i.grain(e,10);for(let r=0;r<L;r++)i.set(r,0,n),i.set(0,r,n),i.set(r,L-1,s),i.set(L-1,r,s);for(let r=2;r<L-2;r++)i.set(14,r,s),i.set(r,14,s),i.set(15,r,n),i.set(r,15,n);for(let[r,a]of[[7,7],[23,7],[7,23],[23,23]])i.set(r,a,n),i.set(r+1,a,s),i.set(r,a+1,s);for(let r=0;r<26;r++)i.set(Math.floor(t()*L),Math.floor(t()*L),t()>.5?n:s,170)}function Vy(i,t){let e=[166,92,68];i.grain(e,12);for(let n=3;n<L;n+=7)for(let s=0;s<L;s++)t()>.25&&i.set(s,n,[142,76,56],160),t()>.55&&i.set(s,n+1,[186,112,84],130);i.blotch([188,118,92],10,8,3);for(let n=0;n<20;n++)i.set(Math.floor(t()*L),Math.floor(t()*L),[124,66,48],180)}function Gy(i,t){i.grain([92,122,56],18),i.blotch([68,98,42],16,14,3);for(let e=0;e<34;e++){let n=Math.floor(t()*L),s=Math.floor(t()*L),r=t()>.6?[122,156,74]:t()>.3?[78,110,46]:[146,176,92];i.set(n,s,r),t()>.6&&i.set(n,s-1,r)}for(let e=0;e<6;e++)i.ellipse(t()*L,t()*L,1.2,.9,[92,96,88],190)}function Wy(i,t){i.fill([196,158,62]);for(let e=0;e<120;e++){let n=t()*Math.PI*2,s=t()*15,r=15+Math.cos(n)*s,a=15+Math.sin(n)*s,o=t()>.5?[222,186,86]:[166,128,44];i.set(Math.floor(r),Math.floor(a),o),t()>.6&&i.set(Math.floor(r)+1,Math.floor(a),o)}i.ellipse(15,15,3.4,3.4,[146,110,38]),i.ellipse(15,15,1.6,1.6,[112,84,30]);for(let e of[7,12])for(let n=0;n<Math.PI*2;n+=.18)t()>.45&&i.set(Math.floor(15+Math.cos(n)*e),Math.floor(15+Math.sin(n)*e),[156,120,40],150)}function Xy(i,t){let e=[198,162,66];i.grain(e,16);for(let n=0;n<L;n+=3)for(let s=0;s<L;s++)t()>.4&&i.set(s,n,t()>.5?[224,190,94]:[168,132,46],180);for(let n of[7,22])for(let s=0;s<L;s++)i.set(n,s,[128,96,34]),i.set(n+1,s,[104,76,26])}function qy(i,t){_i(i,t,[[140,100,58],[130,92,52],[148,108,64],[122,86,48]]);for(let n of[2,13,14,26,27])for(let s=0;s<L;s++)i.set(s,n,[92,64,36]);let e=[[170,66,58],[68,92,152],[192,152,56],[86,130,74],[136,88,146],[206,198,180],[150,96,62]];for(let n of[[3,13],[15,26]]){let s=1;for(;s<L-1;){let r=2+Math.floor(t()*3),a=e[Math.floor(t()*e.length)];i.rect(s,n[0],Math.min(r,L-1-s),n[1]-n[0],a),i.rect(s,n[0],1,n[1]-n[0],ie(a,1.25)),i.rect(s,n[0],Math.min(r,L-1-s),1,ie(a,.72)),i.set(s+1,n[0]+2,ie(a,1.18)),s+=r+1}}}function Yy(i,t){i.data.fill(0);let e=[118,88,54],n=[86,62,36],s=7;for(let r=0;r<s;r++){let a=15+(t()-.5)*4,o=29,l=15+(t()-.5)*24,c=5+t()*12;for(let h=0;h<22&&(i.set(Math.floor(a),Math.floor(o),t()>.5?e:n),a+=(l-a)*.14+(t()-.5)*1.4,o+=(c-o)*.14-.35,!(o<2||a<1||a>L-2));h++);}for(let r=0;r<9;r++)i.set(Math.floor(8+t()*15),Math.floor(4+t()*12),[144,112,72])}function $y(i,t){i.data.fill(0);let e=15,n=15,s=13,r=10;for(let a=0;a<L;a++)for(let o=0;o<L;o++){let l=(o-e)/s,c=(a-n)/r;if(l*l+c*c>1)continue;let h=Math.atan2(a-n,o-e);if(Math.abs(h)<.42)continue;let d=l*l+c*c>.78?[62,102,46]:xs([86,138,58],[70,118,48],t());i.set(o,a,d)}for(let a=0;a<9;a++){let o=a/9*Math.PI*2+.2;Math.abs(o)<.5||i.line(e,n,e+Math.cos(o)*10,n+Math.sin(o)*7.5,[56,96,42],170)}i.ellipse(e,n,1.8,1.4,[56,96,42])}function pd(i,t){let e=[198,112,30];i.grain(e,12);for(let n=1;n<L;n+=5)for(let s=0;s<L;s++)i.set(n,s,[158,82,22],180),i.set(n+2,s,[224,142,54],130);for(let n=0;n<3;n++)for(let s=0;s<L;s++)i.set(s,n,[162,86,24],170);for(let n=L-3;n<L;n++)for(let s=0;s<L;s++)i.set(s,n,[150,76,20],170);for(let n=0;n<16;n++)i.set(Math.floor(t()*L),Math.floor(t()*L),[230,150,62],170)}function Zy(i,t){let e=[214,132,42],n=15,s=15;for(let r=0;r<L;r++)for(let a=0;a<L;a++){let o=Math.hypot(a-n,r-s),l=Math.sin(Math.atan2(r-s,a-n)*9)*6;i.set(a,r,ie(e,.92+Math.sin(o*.9+l*.1)*.1))}for(let r=0;r<50;r++)i.set(Math.floor(t()*L),Math.floor(t()*L),[234,158,66],160);i.ellipse(n,s,3.6,3.6,[104,116,44]),i.ellipse(n,s,2.2,2.2,[78,92,34]),i.set(n-1,s-1,[138,152,62])}function Ky(i,t){pd(i,t);let e=[58,32,16];for(let s of[8,22])for(let r=0;r<5;r++){let a=Math.ceil((r+1)*.75);for(let o=-a+1;o<a;o++)i.set(s+o,10+r,e)}let n=[[8,20],[10,19],[12,20],[15,18],[18,20],[21,19],[23,20]];for(let[s,r]of n)for(let a=0;a<3;a++)for(let o=0;o<5;o++)i.set(s+a,r+o,e);for(let s=9;s<23;s++)i.set(s,23+Math.round(Math.sin(s)*1.2),e);for(let s=9;s<22;s++)t()>.6&&i.set(s,22,[220,140,50],200)}function hr(i,t,e,n,s){i.grain(e,13),i.blotch(n,11,12,3);for(let r=0;r<26;r++)i.set(Math.floor(t()*L),Math.floor(t()*L),s[Math.floor(t()*s.length)],200);for(let r=0;r<3;r++){let a=t()*L,o=t()*L;for(let l=0;l<5;l++)i.set(Math.floor(a),Math.floor(o),ie(e,.78),180),a+=(t()-.5)*3.4,o+=(t()-.4)*2.4}}function Jy(i,t){i.grain([170,172,176],6);for(let e=0;e<5;e++){let n=2+Math.floor(t()*26);for(let s=2;s<L-2;s++)t()>.35&&i.set(s,n,[184,186,190],150)}for(let e=0;e<18;e++)i.set(Math.floor(t()*L),Math.floor(t()*L),[150,152,156],170)}function Qy(i,t,e){let n=t%si,s=Math.floor(t/si),r=n*Ui+Ve,a=s*Ui+Ve;i.imageSmoothingEnabled=!1,i.drawImage(e,r,a,sn,sn),i.drawImage(e,0,0,L,1,r,a-Ve,sn,Ve),i.drawImage(e,0,L-1,L,1,r,a+sn,sn,Ve),i.drawImage(e,0,0,1,L,r-Ve,a,Ve,sn),i.drawImage(e,L-1,0,1,L,r+sn,a,Ve,sn),i.drawImage(e,0,0,1,1,r-Ve,a-Ve,Ve,Ve),i.drawImage(e,L-1,0,1,1,r+sn,a-Ve,Ve,Ve),i.drawImage(e,0,L-1,1,1,r-Ve,a+sn,Ve,Ve),i.drawImage(e,L-1,L-1,1,1,r+sn,a+sn,Ve,Ve)}function jy(i,t){let e=new Pc(1e3+t*9176),n=e.rand;switch(i){case"grass_top":uy(e,n);break;case"grass_side":dy(e,n);break;case"dirt":Ic(e,n);break;case"stone":ya(e,n);break;case"cobble":Tc(e,n);break;case"mossy_cobble":Tc(e,n,!0);break;case"sand":_a(e,n);break;case"sandstone_side":fy(e,n);break;case"sandstone_top":py(e,n);break;case"gravel":my(e,n);break;case"log_oak_side":Ac(e,n,!1,!1);break;case"log_oak_top":Rc(e,n);break;case"log_birch_side":Ac(e,n,!1,!0);break;case"log_birch_top":Rc(e,n,!0,!1);break;case"log_spruce_side":Ac(e,n,!0,!1);break;case"log_spruce_top":Rc(e,n,!1,!0);break;case"planks_oak":_i(e,n);break;case"planks_dark":_i(e,n,[[132,94,54],[122,86,48],[142,102,58],[114,80,44]]);break;case"planks_birch":_i(e,n,[[200,184,148],[190,174,138],[210,194,158],[182,166,130]]);break;case"planks_spruce":_i(e,n,[[108,78,48],[98,70,42],[118,86,54],[90,64,38]]);break;case"glass":Ey(e,n);break;case"wool_white":Yn(e,n,[238,242,246]);break;case"wool_red":Yn(e,n,[188,70,70]);break;case"wool_blue":Yn(e,n,[70,106,170]);break;case"torch":Ty(e);break;case"crafting_top":Ay(e,n);break;case"crafting_side":Ry(e,n);break;case"furnace_top":Cy(e,n);break;case"furnace_side":Py(e,n);break;case"chest_top":Ly(e,n);break;case"chest_side":Iy(e,n);break;case"bricks":Dy(e,n);break;case"polished_stone":dr(e,n);break;case"lantern":Uy(e,n);break;case"mossy_bricks":Ny(e,n);break;case"cherry_log_side":ky(e,n);break;case"cherry_log_top":Oy(e,n);break;case"cherry_leaves":Gr(e,n,!1,!1,!0);break;case"planks_cherry":Fy(e,n);break;case"diamond_ore":By(e,n);break;case"wool_yellow":Yn(e,n,[214,186,74]);break;case"wool_black":Yn(e,n,[58,62,70]);break;case"deepslate":zy(e,n);break;case"cobbled_deepslate":Tc(e,n,!1,!0);break;case"deepslate_bricks":Lc(e,n,!0);break;case"polished_deepslate":Hy(e,n);break;case"gold_block":Wr(e,n,[224,178,60],[255,232,150],[168,124,24]);break;case"iron_block":Wr(e,n,[200,202,208],[238,240,244],[132,136,144]);break;case"coal_block":Wr(e,n,[40,42,46],[76,80,88],[20,21,24]);break;case"emerald_ore":ur(e,n,[46,190,112],[164,255,200]);break;case"emerald_block":Wr(e,n,[56,190,120],[150,244,190],[26,120,74]);break;case"lapis_ore":ur(e,n,[48,84,176],[122,158,232]);break;case"lapis_block":Wr(e,n,[52,84,166],[110,150,224],[30,52,116]);break;case"terracotta":Vy(e,n);break;case"wool_green":Yn(e,n,[96,154,62]);break;case"wool_orange":Yn(e,n,[214,126,44]);break;case"wool_cyan":Yn(e,n,[72,156,166]);break;case"wool_purple":Yn(e,n,[128,74,168]);break;case"wool_pink":Yn(e,n,[224,140,168]);break;case"wool_lime":Yn(e,n,[134,180,58]);break;case"wool_brown":Yn(e,n,[116,84,54]);break;case"moss_block":Gy(e,n);break;case"hay_top":Wy(e,n);break;case"hay_side":Xy(e,n);break;case"bookshelf":qy(e,n);break;case"cornflower":Cc(e,n,[88,122,210],[222,230,250]);break;case"dead_bush":Yy(e,n);break;case"lily_pad":$y(e,n);break;case"pumpkin_side":pd(e,n);break;case"pumpkin_top":Zy(e,n);break;case"pumpkin_face":Ky(e,n);break;case"granite":hr(e,n,[151,108,96],[124,86,78],[[186,146,132],[106,74,68],[170,126,114]]);break;case"polished_granite":dr(e,n,[158,116,104],[180,140,128],[124,86,78]);break;case"andesite":hr(e,n,[128,132,136],[110,114,118],[[152,156,160],[92,96,100],[140,144,148]]);break;case"polished_andesite":dr(e,n,[138,142,146],[160,164,168],[108,112,116]);break;case"diorite":hr(e,n,[198,200,202],[176,180,182],[[224,226,228],[150,154,158],[210,212,214]]);break;case"polished_diorite":dr(e,n,[208,210,212],[230,232,234],[172,176,178]);break;case"smooth_stone":Jy(e,n);break;case"basalt":hr(e,n,[72,74,82],[52,54,62],[[96,98,106],[42,44,52],[84,86,94]]);break;case"polished_basalt":dr(e,n,[80,82,92],[106,108,118],[54,56,64]);break;case"tuff":hr(e,n,[112,116,106],[90,94,86],[[138,142,130],[74,78,70],[124,128,118]]);break;case"calcite":hr(e,n,[216,216,212],[192,192,188],[[242,242,238],[166,166,162],[228,228,224]]);break;case"packed_ice":{e.grain([148,190,224],9),e.blotch([190,222,246],16,7,3),e.blotch([114,156,196],10,5,2);break}case"mud":{e.grain([86,68,52],22),e.blotch([62,48,36],26,8,2.6),e.blotch([110,90,68],18,6,2.2);break}case"leaves_oak":Gr(e,n);break;case"leaves_birch":Gr(e,n,!0);break;case"leaves_spruce":Gr(e,n,!1,!0);break;case"leaves_dark":Gr(e,n,!1,!0);break;case"snow_top":gy(e,n);break;case"snow_side":_y(e,n);break;case"ice":yy(e,n);break;case"bedrock":My(e,n);break;case"coal_ore":ur(e,n,[34,35,38],[76,78,82]);break;case"iron_ore":ur(e,n,[176,138,106],[214,184,150]);break;case"gold_ore":ur(e,n,[216,178,62],[255,232,140]);break;case"glowstone":vy(e,n);break;case"clay":xy(e,n);break;case"stone_bricks":Lc(e,n);break;case"tall_grass":by(e,n);break;case"flower_red":Cc(e,n,[196,58,44],[246,214,92]);break;case"flower_yellow":Cc(e,n,[226,196,52],[122,82,30]);break;case"cactus_side":Sy(e,n);break;case"cactus_top":wy(e,n);break;case"obsidian":{let c=[36,30,52];e.grain(c,10),e.blotch([68,52,96],14,9,2.5);break}case"water_top":_a(e,n);break;default:{let c=[128,128,128];e.grain(c,12)}}let s=document.createElement("canvas");s.width=L,s.height=L;let r=s.getContext("2d"),a=new ImageData(e.data,L,L);r.putImageData(a,0,0);let o=document.createElement("canvas");o.width=sn,o.height=sn;let l=o.getContext("2d");return l.imageSmoothingEnabled=!1,l.drawImage(s,0,0,sn,sn),o}function tv(i,t){let e=i.getImageData(0,0,ee,ee),n=new ImageData(ee,ee),s=new ImageData(ee,ee),r=new Float32Array(ee*ee);for(let h=0;h<ee;h++)for(let u=0;u<ee;u++){let d=(h*ee+u)*4,f=e.data[d+3]/255;r[h*ee+u]=(e.data[d]*.299+e.data[d+1]*.587+e.data[d+2]*.114)/255*f}let a=(h,u)=>{let d=Math.max(0,Math.min(ee-1,h)),f=Math.max(0,Math.min(ee-1,u));return r[f*ee+d]},o=new Float32Array(ee*ee),l=new Float32Array(ee*ee);for(let h=0;h<si*si;h++){let u=ga[h]||"unknown",d=ly[u]??.8,f=cy[u]??0,g=h%si,_=Math.floor(h/si),m=g*Ui,p=_*Ui;for(let v=0;v<Ui;v++)for(let y=0;y<Ui;y++){let E=(p+v)*ee+(m+y),R=Math.sin(y*12.9898+v*78.233)*43758.5453%1,A=(Math.abs(R)-.5)*.06;o[E]=Math.max(.03,Math.min(1,d+A)),l[E]=f}}let c=2.6;for(let h=0;h<ee;h++)for(let u=0;u<ee;u++){let d=(h*ee+u)*4,f=(a(u+1,h)-a(u-1,h))*c,g=(a(u,h+1)-a(u,h-1))*c,_=-f,m=g,p=1,v=Math.hypot(_,m,p)||1;_/=v,m/=v,p/=v,n.data[d]=(_*.5+.5)*255,n.data[d+1]=(m*.5+.5)*255,n.data[d+2]=(p*.5+.5)*255,n.data[d+3]=255,s.data[d]=0,s.data[d+1]=o[h*ee+u]*255,s.data[d+2]=l[h*ee+u]*255,s.data[d+3]=255}return{normal:n,surface:s}}function md(){let i=document.createElement("canvas");i.width=ee,i.height=ee;let t=i.getContext("2d",{willReadFrequently:!0});t.clearRect(0,0,ee,ee);let e=[],n=si*si;for(let u=0;u<n;u++){let d=ga[u]||"unknown",f=jy(d,u);e.push(f),Qy(t,u,f)}let{normal:s,surface:r}=tv(t,e),a=document.createElement("canvas");a.width=ee,a.height=ee,a.getContext("2d").putImageData(s,0,0);let o=document.createElement("canvas");o.width=ee,o.height=ee,o.getContext("2d").putImageData(r,0,0);let l=new mi(i);l.colorSpace=Ae,l.flipY=!1,l.wrapS=l.wrapT=xn,l.magFilter=ze,l.minFilter=Pi,l.generateMipmaps=!0;let c=new mi(a);c.flipY=!1,c.colorSpace=Mn,c.wrapS=c.wrapT=xn,c.magFilter=ze,c.minFilter=Pi,c.generateMipmaps=!0;let h=new mi(o);return h.flipY=!1,h.colorSpace=Mn,h.wrapS=h.wrapT=xn,h.magFilter=ze,h.minFilter=Pi,h.generateMipmaps=!0,{albedo:l,normal:c,surface:h,albedoCanvas:i,tileCanvases:e,uv(u,d,f){let g=u%si,_=Math.floor(u/si),m=(g*Ui+Ve)/ee,p=(_*Ui+Ve)/ee,v=sn/ee;return[m+d*v,p+f*v]},tileDataUrl(u){return e[u]?.toDataURL()||""}}}var mt=16,se=96,At=40,X={AIR:0,GRASS:1,DIRT:2,STONE:3,COBBLE:4,SAND:5,SANDSTONE:6,GRAVEL:7,OAK_LOG:8,OAK_PLANKS:9,OAK_LEAVES:10,WATER:11,SNOW:12,ICE:13,BEDROCK:14,COAL:15,IRON:16,GOLD:17,MOSSY:18,BRICKS:19,GLOWSTONE:20,CLAY:21,TALL_GRASS:22,FLOWER_RED:23,FLOWER_YELLOW:24,CACTUS:25,BIRCH_LOG:26,BIRCH_LEAVES:27,SPRUCE_LOG:28,SPRUCE_LEAVES:29,CHERRY_LOG:45,CHERRY_LEAVES:46,DIAMOND:48,DEEPSLATE:51,COBBLED_DEEPSLATE:52,DEEPSLATE_BRICKS:53,GOLD_BLOCK:55,IRON_BLOCK:56,COAL_BLOCK:57,EMERALD:58,EMERALD_BLOCK:59,LAPIS_ORE:60,LAPIS_BLOCK:61,TERRACOTTA:62,MOSS_BLOCK:68,HAY:69,BOOKSHELF:70,CORNFLOWER:71,DEAD_BUSH:72,LILY:73,PUMPKIN:74,GRANITE:76,POLISHED_GRANITE:77,ANDESITE:78,POLISHED_ANDESITE:79,DIORITE:80,POLISHED_DIORITE:81,BASALT:85,POLISHED_BASALT:86,TUFF:87,CALCITE:88,PACKED_ICE:89,MUD:90},$n={ocean:{name:"\u6D77\u6D0B",color:"#5f8fae"},beach:{name:"\u6D77\u6EE9",color:"#d8c793"},plains:{name:"\u5E73\u539F",color:"#8db45a"},forest:{name:"\u68EE\u6797",color:"#4f7a3a"},desert:{name:"\u6C99\u6F20",color:"#d8b979"},snow:{name:"\u96EA\u539F",color:"#dbe8f2"},mountain:{name:"\u5C71\u5730",color:"#9aa3ab"},cherry:{name:"\u6A31\u82B1\u6797",color:"#e2a6ba"},river:{name:"\u6CB3\u6D41",color:"#5f93b8"},badlands:{name:"\u6076\u5730",color:"#b06a44"}},va=class{constructor(t=20261130){this.seed=t|0,this.nCont=An(this.seed),this.nHill=An(this.seed+11),this.nRidge=An(this.seed+27),this.nDetail=An(this.seed+41),this.nMid=An(this.seed+53),this.nCrag=An(this.seed+61),this.nFine=An(this.seed+103),this.nForest=An(this.seed+69),this.nTemp=An(this.seed+77),this.nHum=An(this.seed+91),this.nCave=wc(this.seed+133),this.nCave2=wc(this.seed+177),this.nRiver=An(this.seed+211),this.nCanyon=An(this.seed+223),this.nMesa=An(this.seed+239),this._riverCache=new Map,this._heightCache=new Map,this.structureSites=[]}heightAt(t,e){let n=`${t},${e}`,s=this._heightCache.get(n);if(s!==void 0)return s;let r=Rn(this.nCont,t*.0019,e*.0019,4,2,.52),a=Rn(this.nHill,t*.0105,e*.0105,4,2.05,.5),o=Rn(this.nMid,t*.027,e*.027,3,2,.48),l=Rn(this.nDetail,t*.062,e*.062,2,2,.45),c=Rn(this.nFine,t*.132,e*.132,2,2,.5),h=Rn(this.nFine,t*.29+31,e*.29-17,2,2,.5),u=Ec(this.nRidge,t*.0062,e*.0062,4,2.1,.5),d=Ec(this.nCrag,t*.021+7,e*.021-5,3,2,.55),f=qn(-.04,.24,r)*qn(.64,.86,u),g=At+1+r*15+a*5.5+o*4.6+l*2.2+c*2.6+h*1.2;g+=Math.pow(f,1.1)*38,g+=f*(d-.5)*13,r<-.04?g-=(-.04-r)*80:r<-.01&&(g-=(-.01-r)*18),g<At-20&&(g=At-20+Math.floor(Tt(t,e,91)*4));let _=this.mesaAt(t,e);if(_>.45&&g>At+1){let p=At+3,v=p+Math.round((g-p)/3)*3;g=g*(1-_*.9)+(v+_*6)*_*.9}if(f<.3&&g>At+7){let m=Math.abs(Rn(this.nCanyon,t*.003,e*.003,3,2,.5));if(m<.03){let p=1-qn(.006,.03,m);g-=p*p*24}}if(g>At+3&&g<80){let m=this.riverAt(t,e);if(m>.3){let p=qn(.3,.88,m),v=At-2;g=g*(1-p)+(v+(1-p)*7)*p,p>.55&&(g=Math.min(g,At-2))}}return g=Math.max(4,Math.min(se-8,Math.round(g+(Tt(t,e,77)-.5)*.3))),this._heightCache.size>2e5&&this._heightCache.clear(),this._heightCache.set(n,g),g}temperatureAt(t,e){return Rn(this.nTemp,t*.0013+17,e*.0013-9,3,2,.5)}mesaAt(t,e){let n=this.temperatureAt(t,e),s=this.humidityAt(t,e);return qn(.12,.3,n)*qn(.07,-.04,s)}riverAt(t,e){let n=`${t},${e}`,s=this._riverCache.get(n);if(s!==void 0)return s;let r=Math.abs(Rn(this.nRiver,t*.0017,e*.0017,4,2,.5)),a=1-qn(.004,.034,r);return this._riverCache.size>16e4&&this._riverCache.clear(),this._riverCache.set(n,a),a}humidityAt(t,e){return Rn(this.nHum,t*.0016-41,e*.0016+23,3,2,.5)}biomeAt(t,e){let n=this.heightAt(t,e);if(n<At-1)return n>At-7&&this.riverAt(t,e)>.6?$n.river:$n.ocean;if(n<=At+1)return $n.beach;let s=this.temperatureAt(t,e),r=s-(n-At)*.009,a=this.humidityAt(t,e);if(this.mesaAt(t,e)>.44&&n>At+2)return $n.badlands;if(n>65||r<-.3)return $n.mountain;if(n>57&&r<-.12)return $n.snow;if(s>.16&&a<.05)return $n.desert;let o=Rn(this.nForest,t*.006,e*.006,3);return r>.01&&o>.05&&n<62?$n.cherry:a>.04?$n.forest:$n.plains}biomeKeyAt(t,e){let n=this.biomeAt(t,e);for(let s of Object.keys($n))if($n[s]===n)return s;return"plains"}findSpawn(){let t={x:8,z:8,score:-1/0};for(let e=0;e<190;e+=6)for(let n=0;n<Math.PI*2;n+=Math.PI/12){let s=Math.round(Math.cos(n)*e),r=Math.round(Math.sin(n)*e),a=this.heightAt(s,r);if(a<At+2||a>At+12)continue;let o=this.biomeKeyAt(s,r);if(o==="ocean"||o==="desert")continue;let l=0;for(let f=-3;f<=3;f+=3)for(let g=-3;g<=3;g+=3)l+=Math.abs(this.heightAt(s+f,r+g)-a);l=-l*.6;let c=0;for(let f=-18;f<=18;f+=6)for(let g=-18;g<=18;g+=6)c+=Math.max(0,this.heightAt(s+f,r+g)-(At+5));let h=99;for(let f=4;f<=40;f+=4){let g=[[s+f,r],[s-f,r],[s,r+f],[s,r-f]];for(let[_,m]of g)this.heightAt(_,m)<At&&(h=Math.min(h,f))}if(h>40)continue;let u=0;for(let f=0;f<Math.PI*2;f+=Math.PI/8)for(let g of[44,64,88,112]){let _=this.heightAt(Math.round(s+Math.cos(f)*g),Math.round(r+Math.sin(f)*g));_>At+16&&(u+=(_-At)*.035)}let d=l*.5-c*1.1+(26-Math.abs(h-16))*.6+u-e*.03;d>t.score&&(t={x:s,z:r,score:d})}return{x:t.x+.5,z:t.z+.5}}generateChunk(t,e){let n=new Uint8Array(mt*mt*se),s=t*mt,r=e*mt,a=(o,l,c)=>o+mt*(c+mt*l);for(let o=0;o<mt;o++)for(let l=0;l<mt;l++){let c=s+l,h=r+o,u=this.heightAt(c,h),d=this.biomeKeyAt(c,h),f=this.temperatureAt(c,h),g=this.humidityAt(c,h),_=this.mesaAt(c,h),m=this.riverAt(c,h),p=Math.max(Math.abs(u-this.heightAt(c+1,h)),Math.abs(u-this.heightAt(c-1,h)),Math.abs(u-this.heightAt(c,h+1)),Math.abs(u-this.heightAt(c,h-1))),v=68+Rn(this.nFine,c*.026+5,h*.026-3,2)*10+(d==="snow"?-5:0);for(let E=0;E<=u;E++){let R=X.STONE;if(E<=2+(Tt(c,h,5)>.55?1:0))R=X.BEDROCK;else if(E===u)if(u<=At){let A=Tt(c,h,12);R=m>.45?A>.9?X.GRAVEL:X.SAND:u<At-3&&A>.72?X.CLAY:u>=At&&A>.87?X.GRAVEL:X.SAND}else if(_>.45){let A=Tt(c>>3,0,h>>3);R=A>.84?X.TERRACOTTA:A>.52?X.SAND:X.SANDSTONE}else if(u<=At+2&&m>.4&&p<=2)R=X.MUD;else if(u===At+1&&(this.heightAt(c+1,h)<At||this.heightAt(c-1,h)<At||this.heightAt(c,h+1)<At||this.heightAt(c,h-1)<At))R=X.SAND;else if(d==="desert"){let A=Tt(c,h,3);R=A>.93?X.TERRACOTTA:A>.35?X.SAND:X.SANDSTONE}else if(p>=5)R=Tt(c,h,31)>.82?X.COBBLE:X.STONE;else if(u>=v&&p<=3&&d!=="badlands"&&d!=="desert")R=X.SNOW;else if(u>=v-4&&p>3)R=X.STONE;else if(d==="snow")R=X.SNOW;else if(d==="mountain"||u>62){let A=Tt(c,h,9);R=A>.86?X.GRANITE:A>.74?X.ANDESITE:A>.64?X.COBBLE:X.STONE}else R=X.GRASS;else if(E>u-4)u<=At?R=m>.6&&Tt(c,h,14)>.5?X.GRAVEL:X.SAND:_>.45?R=X.TERRACOTTA:p>=5?R=X.STONE:d==="desert"?R=X.SAND:(d==="snow"||u>72||u-1,R=X.DIRT);else if(_>.45&&E>u-20){let A=(E+Math.floor(Tt(c>>4,0,h>>4)*3))%8;R=A<3?X.TERRACOTTA:A<5?X.SANDSTONE:A<7?X.TERRACOTTA:X.SAND}else{let A=Tt(c>>3,(E>>3)*37+11,h>>3);E<17+Math.floor(Tt(c,h,61)*9)?R=X.DEEPSLATE:A>.905?R=X.GRANITE:A>.812?R=X.ANDESITE:A>.736&&(R=X.DIORITE);let C=Tt(c+E*31,h-E*17,41);if(C>.9993&&E<26?R=X.EMERALD:C>.9985&&E<30?R=X.GLOWSTONE:C>.9965&&E<34?R=X.DIAMOND:C>.991&&E<32?R=X.LAPIS_ORE:C>.994&&E<46?R=X.GOLD:C>.975&&E<60?R=X.IRON:C>.945?R=X.COAL:C>.94&&E<28?R=X.GOLD:Tt(c,h+E,19)>.985&&(R=X.GRAVEL),R===X.STONE){let q=Tt(c>>3,(E>>2)*13,h>>3);q>.965?R=X.TUFF:q>.941?R=X.BASALT:q>.935&&(R=X.CALCITE)}}n[a(l,E,o)]=R}for(let E=u+1;E<At;E++)n[a(l,E,o)]=X.WATER;let y=f<-.16;if(y&&n[a(l,At-1,o)]===X.WATER&&(n[a(l,At-1,o)]=X.ICE,f<-.24&&n[a(l,At-2,o)]===X.WATER&&(n[a(l,At-2,o)]=X.PACKED_ICE)),!y&&u<At&&At-u<=3&&n[a(l,At,o)]===X.AIR&&Tt(c,h,404)>.993&&(n[a(l,At,o)]=X.LILY),u>At-4)for(let E=4;E<u-3;E++){let R=this.nCave(c*.055,E*.085,h*.055),A=this.nCave2(c*.035+9,E*.06,h*.035-5);R>.66&&A>.45&&(n[a(l,E,o)]=Tt(c,h+E*7,87)>.988?X.GLOWSTONE:X.AIR)}u+1<se&&n[a(l,u+1,o)]===X.AIR&&this.decorate(n,c,h,u,d,f,g,a,l,o,p)}return n}decorate(t,e,n,s,r,a,o,l,c,h,u=0){if(r==="ocean"||r==="beach"||s<At||u>2)return;let d=Tt(e,n,101),f=Tt(e,n,202),g=Tt(e,n,303),_=c>=3&&c<=mt-4&&h>=3&&h<=mt-4,m=0,p=Math.max(.18,Math.min(1.55,Rn(this.nForest,e*.015,n*.015,3)*2.4+.72));if(r==="forest"?m=.082*p:r==="cherry"?m=.062*p:r==="plains"?m=.017:r==="snow"?m=.013:r==="mountain"&&(m=.004),_&&d<m&&t[l(c,s,h)]===X.GRASS){let y=this.pickTree(r,a,f);this.placeTree(t,c,h,s,y,g,l);return}if(c>=6&&c<=mt-7&&h>=6&&h<=mt-7&&u<=2&&Tt(e,n,707)>.986){let y=Tt(e,n,808);if(r==="snow"&&y<.85){this.placeIceSpikes(t,e,n,c,h,f,l);return}if(r==="desert"&&y<.85){this.placeRuin(t,e,n,c,h,f,"sand",l);return}if(r==="mountain"&&y<.8){this.placeDolmen(t,e,n,c,h,f,l);return}if(r==="plains"){if(y<.26){this.placeRuin(t,e,n,c,h,f,"stone",l);return}if(y<.48){this.placeDolmen(t,e,n,c,h,f,l);return}if(y<.74){this.placeWatchtower(t,e,n,c,h,f,l);return}if(y<.88){this.placeWell(t,e,n,c,h,l);return}this.placeMegalith(t,e,n,c,h,f,l);return}if(r==="forest"||r==="cherry"){if(y<.32){this.placeRuin(t,e,n,c,h,f,"stone",l);return}if(y<.52){this.placeWatchtower(t,e,n,c,h,f,l);return}if(y<.74){this.placeFallenLog(t,e,n,c,h,f,l);return}this.placeMegalith(t,e,n,c,h,f,l);return}if(r==="badlands"){this.placeRuin(t,e,n,c,h,f,"sand",l);return}}if(_&&(r==="plains"||r==="mountain")&&u<=1&&d>.9965){let y=1+Math.floor(f*2);for(let E=-y;E<=y;E++)for(let R=-y;R<=y;R++){if(R*R+E*E>y*y+1)continue;let A=c+R,C=h+E;if(A<0||A>=mt||C<0||C>=mt)continue;let q=s+1+(y-Math.max(Math.abs(R),Math.abs(E)));for(let M=s+1;M<=q;M++)t[l(A,M,C)]===X.AIR&&(t[l(A,M,C)]=Tt(e+R,n+E+M,33)>.55?X.COBBLE:X.STONE)}return}if(r==="desert"){if(_&&d<.012&&t[l(c,s,h)]===X.SAND){let y=2+Math.floor(f*3);for(let E=1;E<=y;E++)t[l(c,s+E,h)]=X.CACTUS;if(y>1)for(let[E,R]of[[1,0],[-1,0],[0,1],[0,-1]])Tt(e+E,n+R,7)>.6&&c+E>=0&&c+E<mt&&h+R>=0&&h+R<mt&&(t[l(c+E,s+1,h+R)]=X.CACTUS)}else d>.982&&t[l(c,s,h)]===X.SAND&&t[l(c,s+1,h)]===X.AIR&&(t[l(c,s+1,h)]=X.DEAD_BUSH);return}if(r==="badlands"){d>.972&&t[l(c,s,h)]===X.TERRACOTTA&&(t[l(c,s+1,h)]=X.DEAD_BUSH);return}if((r==="plains"||r==="forest")&&_&&d>.9972&&t[l(c,s,h)]===X.GRASS&&t[l(c,s+1,h)]===X.AIR){t[l(c,s+1,h)]=X.PUMPKIN;return}t[l(c,s+1,h)]===X.AIR&&t[l(c,s,h)]===X.GRASS&&(r==="forest"&&d>.993&&t[l(c,s+1,h)]===X.AIR&&(t[l(c,s,h)]=X.MOSS_BLOCK),f<.16&&r!=="snow"&&(t[l(c,s+1,h)]=X.TALL_GRASS),g<.005?t[l(c,s+1,h)]=X.CORNFLOWER:g<.018&&(t[l(c,s+1,h)]=f>.5?X.FLOWER_RED:X.FLOWER_YELLOW),r==="mountain"&&s>62&&f<.08&&(t[l(c,s+1,h)]=X.TALL_GRASS))}placeRuin(t,e,n,s,r,a,o,l){let c=2+Math.floor(Tt(e,n,11)*2),h=2+Math.floor(Tt(e,n,12)*2),u=o==="sand"?X.SANDSTONE:X.COBBLE,d=o==="sand"?X.TERRACOTTA:X.MOSSY,f=o==="sand"?X.SANDSTONE:Tt(e,n,13)>.5?X.COBBLE:X.MOSSY;for(let g=-h;g<=h;g++)for(let _=-c;_<=c;_++){let m=s+_,p=r+g;if(m<1||m>=mt-1||p<1||p>=mt-1)continue;let v=this.heightAt(e+_,n+g);if(v+1>=se)continue;if(!(Math.abs(_)===c||Math.abs(g)===h)){Tt(e+_,n+g,17)>.45&&t[l(m,v,p)]!==X.WATER&&(t[l(m,v,p)]=f);continue}if(Tt(e+_,n+g,18)<.28)continue;let R=(Math.abs(_)===c&&Math.abs(g)===h?3:2)+(Tt(m+3,p+5,19)>.6?1:0);for(let A=1;A<=R;A++){let C=v+A;if(C>=se)break;t[l(m,C,p)]=Tt(m*7,p*5+A,20)>.78?d:u}}this.structureSites.push({kind:"ruin",x:e,z:n,style:o})}placeMegalith(t,e,n,s,r,a,o){let l=5+Math.floor(Tt(e,n,21)*3);for(let c=0;c<l;c++){let h=c/l*Math.PI*2+a*.8,u=Math.round(Math.cos(h)*3.4),d=Math.round(Math.sin(h)*3.4),f=s+u,g=r+d;if(f<1||f>=mt-1||g<1||g>=mt-1)continue;let _=this.heightAt(e+u,n+d),m=2+Math.floor(Tt(f+c*13,g+c*7,22)*3);for(let p=1;p<=m&&!(_+p>=se);p++)t[o(f,_+p,g)]=Tt(f,g+p,23)>.72?X.MOSSY:X.STONE}this.structureSites.push({kind:"megalith",x:e,z:n})}placeDolmen(t,e,n,s,r,a,o){let l=5+Math.floor(Tt(e,n,41)*2),c=this.heightAt(e,n),h=c+5;for(let u=0;u<l;u++){let d=s+u;if(d<0||d>=mt)continue;let f=r,g=this.heightAt(e+u,n);if(u===0||u===l-1)for(let _=Math.min(c,g)+1;_<=h&&!(_>=se);_++)t[o(d,_,f)]=Tt(d,f+_,42)>.7?X.MOSSY:X.STONE;else h<se&&(t[o(d,h,f)]=X.STONE),h+1<se&&(t[o(d,h+1,f)]=Tt(d,f,43)>.4?X.COBBLE:X.MOSSY),h+2<se&&Tt(d,f,45)>.72&&(t[o(d,h+2,f)]=X.MOSSY),g+1<c-1&&Tt(d,f,44)>.5&&(t[o(d,g+1,f)]=X.COBBLE)}this.structureSites.push({kind:"arch",x:e+(l>>1),z:n})}placeIceSpikes(t,e,n,s,r,a,o){let l=4+Math.floor(Tt(e,n,31)*4);for(let c=0;c<l;c++){let h=Math.round((Tt(e+c*17,n,32)-.5)*9),u=Math.round((Tt(e,n+c*19,33)-.5)*9),d=s+h,f=r+u;if(d<1||d>=mt-1||f<1||f>=mt-1)continue;let g=this.heightAt(e+h,n+u);if(g<At)continue;let _=3+Math.floor(Tt(d,f,34)*6);for(let m=1;m<=_&&!(g+m>=se);m++)t[o(d,g+m,f)]=X.ICE;g+_+1<se&&Tt(d,f,35)>.3&&(t[o(d,g+_+1,f)]=X.SNOW)}this.structureSites.push({kind:"ice",x:e,z:n})}placeWatchtower(t,e,n,s,r,a,o){let l=this.heightAt(e,n),c=l+8+Math.floor(Tt(e,n,61)*4);if(c+2>=se)return;let h=2;for(let u=-h;u<=h;u++)for(let d=-h;d<=h;d++){let f=s+d,g=r+u;if(f<0||f>=mt||g<0||g>=mt)continue;let _=this.heightAt(e+d,n+u);if(!(Math.abs(d)===h||Math.abs(u)===h)){for(let p=_+1;p<=c-1;p++)p<se&&t[o(f,p,g)]!==X.WATER&&(t[o(f,p,g)]=X.AIR);continue}for(let p=Math.min(l,_)+1;p<=c&&!(p>=se);p++){if(p===c){t[o(f,p,g)]=X.OAK_PLANKS;continue}if(d===0&&u===h&&p<=_+3)continue;let v=(p===l+4||p===l+7)&&(d===0&&Math.abs(u)===h||u===0&&Math.abs(d)===h),y=Tt(f*3+p,g*5,62)>.72;t[o(f,p,g)]=v?X.AIR:y?X.MOSSY:X.COBBLE}}for(let u=-h-1;u<=h+1;u++)for(let[d,f]of[[u,-h-1],[u,h+1],[-h-1,u],[h+1,u]]){let g=s+d,_=r+f;g<0||g>=mt||_<0||_>=mt||c+1<se&&(t[o(g,c+1,_)]=X.COBBLE)}c+2<se&&(t[o(s,c+1,r)]=X.GLOWSTONE),this.structureSites.push({kind:"tower",x:e,z:n})}placeWell(t,e,n,s,r,a){if(!(this.heightAt(e,n)+3>=se)){for(let l=-2;l<=2;l++)for(let c=-2;c<=2;c++){let h=s+c,u=r+l;if(h<0||h>=mt||u<0||u>=mt)continue;let d=c*c+l*l;if(d>5)continue;let f=this.heightAt(e+c,n+l);d<=1?(t[a(h,f,u)]=X.WATER,f+1<se&&(t[a(h,f+1,u)]=X.AIR)):(t[a(h,f,u)]=X.COBBLE,f+1<se&&(t[a(h,f+1,u)]=X.COBBLE))}for(let[l,c]of[[-2,-2],[2,-2],[-2,2],[2,2]]){let h=s+l,u=r+c;if(h<0||h>=mt||u<0||u>=mt)continue;let d=this.heightAt(e+l,n+c);d+3<se&&(t[a(h,d+3,u)]=X.OAK_PLANKS)}this.structureSites.push({kind:"well",x:e,z:n})}}placeFallenLog(t,e,n,s,r,a,o){let l=3+Math.floor(Tt(e,n,51)*3),c=Tt(e,n,52)>.5;for(let h=0;h<l;h++){let u=s+(c?h:0),d=r+(c?0:h);if(u<0||u>=mt||d<0||d>=mt)continue;let f=this.heightAt(e+(c?h:0),n+(c?0:h));f+1>=se||(t[o(u,f+1,d)]=X.OAK_LOG,Tt(u,d,53)>.62&&f+2<se&&(t[o(u,f+2,d)]=X.MOSS_BLOCK))}this.structureSites.push({kind:"log",x:e+(c?l>>1:0),z:n+(c?0:l>>1)})}pickTree(t,e,n){return t==="cherry"?"cherry":t==="snow"||t==="mountain"?"spruce":t==="forest"?n<.28?"birch":"oak":t==="plains"&&n<.2?"birch":"oak"}placeTree(t,e,n,s,r,a,o){let l=r==="spruce"?6+Math.floor(a*3):r==="cherry"?5+Math.floor(a*2):4+Math.floor(a*2),c=r==="birch"?X.BIRCH_LOG:r==="spruce"?X.SPRUCE_LOG:r==="cherry"?X.CHERRY_LOG:X.OAK_LOG,h=r==="birch"?X.BIRCH_LEAVES:r==="spruce"?X.SPRUCE_LEAVES:r==="cherry"?X.CHERRY_LEAVES:X.OAK_LEAVES,u=s+l;for(let f=1;f<=l;f++)t[o(e,s+f,n)]=c;let d=(f,g,_)=>{f<0||f>=mt||_<0||_>=mt||g<0||g>=se||(t[o(f,g,_)]===X.AIR||t[o(f,g,_)]===X.WATER)&&(t[o(f,g,_)]=h)};if(r==="spruce"){for(let f=0;f<5;f++){let g=u-f,_=Math.max(1,3-Math.floor(f*.6));for(let m=-_;m<=_;m++)for(let p=-_;p<=_;p++)Math.abs(m)+Math.abs(p)>_+1||f===0&&Math.abs(m)+Math.abs(p)>1||d(e+m,g,n+p)}d(e,u+1,n)}else if(r==="cherry"){for(let f=-1;f<=2;f++){let g=u+f,_=f<=0?3:f===1?2:1;for(let m=-_;m<=_;m++)for(let p=-_;p<=_;p++)m*m+p*p>_*_+1||Math.abs(m)===_&&Math.abs(p)===_&&a>.4||d(e+m,g,n+p)}d(e,u+3,n)}else{for(let g=-1;g<=2;g++){let _=u+g,m=g>=1?1:2;for(let p=-m;p<=m;p++)for(let v=-m;v<=m;v++)Math.abs(p)===m&&Math.abs(v)===m&&Tt(e+p,n+v+g*13,77)<.55||d(e+p,_,n+v)}d(e,u+2,n)}}biomeLabelAt(t,e){return this.biomeAt(Math.floor(t),Math.floor(e)).name}};var Xr=[{axis:0,dir:-1,normal:[-1,0,0],corners:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],shade:.8},{axis:0,dir:1,normal:[1,0,0],corners:[[1,0,1],[1,0,0],[1,1,0],[1,1,1]],shade:.86},{axis:1,dir:-1,normal:[0,-1,0],corners:[[1,0,1],[0,0,1],[0,0,0],[1,0,0]],shade:.56},{axis:1,dir:1,normal:[0,1,0],corners:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],shade:1},{axis:2,dir:-1,normal:[0,0,-1],corners:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]],shade:.74},{axis:2,dir:1,normal:[0,0,1],corners:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],shade:.8}],Dc=[[0,1],[1,1],[1,0],[0,0]],ev=[.46,.64,.82,1],nv=[Xr[0],Xr[1],Xr[4],Xr[5]],fr=class{constructor(){this.pos=[],this.normal=[],this.uv=[],this.color=[],this.sway=[],this.emissive=[],this.index=[],this.count=0}vertex(t,e,n,s,r,a,o,l,c,h,u,d,f){return this.pos.push(t,e,n),this.normal.push(s,r,a),this.uv.push(o,l),this.color.push(c,h,u),this.sway.push(d),this.emissive.push(f),this.count++}quadIndices(t){let e=this.count-4;t?this.index.push(e+1,e+2,e+3,e+1,e+3,e):this.index.push(e,e+1,e+2,e,e+2,e+3)}build(){if(this.count===0)return null;let t=new Ne;return t.setAttribute("position",new oe(this.pos,3)),t.setAttribute("normal",new oe(this.normal,3)),t.setAttribute("uv",new oe(this.uv,2)),t.setAttribute("color",new oe(this.color,3)),t.setAttribute("aSway",new oe(this.sway,1)),t.setAttribute("aEmissive",new oe(this.emissive,1)),t.setIndex(new js(this.index,1)),t.computeBoundingSphere(),t}};function iv(i,t){return t.axis===1?t.dir===1?i.top:i.bottom:i.side}function gd(i,t,e,n,s){let r=new fr,a=new fr,o=new fr,l=new fr,c=t*mt,h=e*mt,u=(d,f,g)=>d+mt*(g+mt*f);for(let d=0;d<se;d++)for(let f=0;f<mt;f++)for(let g=0;g<mt;g++){let _=i[u(g,d,f)];if(_===0)continue;let m=ye[_],p=c+g,v=h+f;if(m.water){let A=n(p,d+1,v),C=A!==bn,q=C?.9:1,M=.6;if(C){let T=0;for(;T<10&&n(p,d-1-T,v)===bn;)T++;M=Math.min(1,(T+1)/9)}if(C&&!vs(A)){let T=o.vertex(g,d+q,f+1,0,1,0,0,0,1,1,1,0,M);o.vertex(g+1,d+q,f+1,0,1,0,0,0,1,1,1,0,M),o.vertex(g+1,d+q,f,0,1,0,0,0,1,1,1,0,M),o.vertex(g,d+q,f,0,1,0,0,0,1,1,1,0,M),o.index.push(T,T+1,T+2,T,T+2,T+3)}for(let T of nv){let W=n(p+T.normal[0],d,v+T.normal[2]);if(W===bn||vs(W))continue;let Q=o.count;for(let lt=0;lt<4;lt++){let U=T.corners[lt],O=U[1]===1?d+q:d;o.vertex(g+U[0],O,f+U[2],T.normal[0],0,T.normal[2],0,0,1,1,1,0,M)}o.index.push(Q,Q+1,Q+2,Q,Q+2,Q+3)}continue}if(m.cross){sv(a,m,g,d,f,p,v,s);continue}let y=m.cutout?a:m.glass?l:r,E=m.key==="grass"||m.key.includes("leaves")||m.cross?.12:.05,R=1-E*.5+Tt(p,v,71)*E;for(let A=0;A<6;A++){let C=Xr[A],q=p+C.normal[0],M=d+C.normal[1],T=v+C.normal[2],W=n(q,M,T);if(vs(W)||m.cullSame&&W===_||m.glass&&W===_)continue;m.cutout&&W!==0&&ye[W]?.cutout;let Q=iv(m,C),lt=m.emissive?1:0,U=m.sway?m.sway:0,O=[0,0,0,0],$=C.axis===0?[1,2]:C.axis===1?[0,2]:[0,1];for(let J=0;J<4;J++){let ut=C.corners[J],Mt=ut[$[0]]*2-1,bt=ut[$[1]]*2-1,Ct=[0,0,0];Ct[$[0]]=Mt;let Dt=[0,0,0];Dt[$[1]]=bt;let Pt=vs(n(q+Ct[0],M+Ct[1],T+Ct[2]))?1:0,te=vs(n(q+Dt[0],M+Dt[1],T+Dt[2]))?1:0,F=vs(n(q+Ct[0]+Dt[0],M+Ct[1]+Dt[1],T+Ct[2]+Dt[2]))?1:0,je=3-(Pt+te+F);Pt&&te&&(je=0),O[J]=ev[je]}let[j,K]=s.uv(Q,0,0),[Z,nt]=s.uv(Q,1,1),ot=y.count;for(let J=0;J<4;J++){let ut=C.corners[J],Mt=O[J]*C.shade*R,bt=m.sway?m.sway*ut[1]:0;y.vertex(g+ut[0],d+ut[1],f+ut[2],C.normal[0],C.normal[1],C.normal[2],j+(Z-j)*Dc[J][0],K+(nt-K)*Dc[J][1],Mt,Mt,Mt,bt,lt)}let _t=O[0]+O[2]<O[1]+O[3],V=ot;_t?y.index.push(V+1,V+2,V+3,V+1,V+3,V):y.index.push(V,V+1,V+2,V,V+2,V+3)}}return{opaque:r.build(),cutout:a.build(),water:o.build(),glass:l.build()}}function sv(i,t,e,n,s,r,a,o){let l=t.top,[c,h]=o.uv(l,0,0),[u,d]=o.uv(l,1,1),f=.95,g=.08,_=[[[e+g,n,s+g],[e+1-g,n,s+1-g],[e+1-g,n+f,s+1-g],[e+g,n+f,s+g]],[[e+1-g,n,s+g],[e+g,n,s+1-g],[e+g,n+f,s+1-g],[e+1-g,n+f,s+g]]],m=.92+Tt(r,a,87)*.16;for(let p of _){let v=i.count;for(let y=0;y<4;y++){let E=p[y],R=Dc[y],A=(y>=2?1:.72)*m;i.vertex(E[0],E[1],E[2],0,1,0,c+(u-c)*R[0],h+(d-h)*R[1],A,A,A,y>=2?1:0,0)}i.index.push(v,v+1,v+2,v,v+2,v+3)}}var Uc=class{constructor(t,e,n){this.cx=t,this.cz=e,this.data=n,this.meshOpaque=null,this.meshCutout=null,this.meshWater=null,this.meshed=!1}idx(t,e,n){return t+mt*(n+mt*e)}},xa=class{constructor(t,e,n,s,r){this.scene=t,this.terrain=e,this.atlas=n,this.materials=s,this.quality=r,this.chunks=new Map,this.group=new Vn,this.group.name="voxel-world",this.scene.add(this.group),this.radius=r.renderDistance??5,this.stats={meshed:0,data:0},this.waterVisible=!0,this.edits=new Map,this.editBuckets=new Map,this.dirtyChunks=new Set}key(t,e){return t+","+e}getChunk(t,e){return this.chunks.get(this.key(t,e))}getBlock(t,e,n){if(e<0||e>=se)return 0;let s=Math.floor(t/mt),r=Math.floor(n/mt),a=this.chunks.get(this.key(s,r));if(!a)return 0;let o=t-s*mt,l=n-r*mt;return a.data[a.idx(o,e,l)]}getSurfaceY(t,e){let n=Math.floor(t/mt),s=Math.floor(e/mt),r=this.chunks.get(this.key(n,s));if(!r)return-1;let a=t-n*mt,o=e-s*mt;for(let l=se-1;l>=0;l--)if(r.data[r.idx(a,l,o)]!==0)return l;return-1}getGroundY(t,e){let n=Math.floor(t/mt),s=Math.floor(e/mt),r=this.chunks.get(this.key(n,s));if(!r)return-1;let a=t-n*mt,o=e-s*mt;for(let l=se-1;l>=0;l--){let c=r.data[r.idx(a,l,o)];if(!(c===0||c===bn)&&ye[c]?.solid)return l}return-1}isWaterAt(t,e,n){return this.getBlock(Math.floor(t),Math.floor(e),Math.floor(n))===bn}setEditRecord(t,e){this.edits.set(t,e);let n=t.split(","),s=Math.floor(Number(n[0])/mt),r=Math.floor(Number(n[2])/mt),a=this.key(s,r),o=this.editBuckets.get(a);o||(o=new Map,this.editBuckets.set(a,o)),o.set(t,e)}loadEdits(t){if(Array.isArray(t))for(let e of t)Array.isArray(e)&&e.length===2&&this.setEditRecord(e[0],e[1])}ensureChunk(t,e){let n=this.key(t,e),s=this.chunks.get(n);return s||(s=new Uc(t,e,this.terrain.generateChunk(t,e)),this.chunks.set(n,s),this.stats.data=this.chunks.size,this.edits.size>0&&this.applyEditsToChunk(s)),s}applyEditsToChunk(t){let e=this.editBuckets.get(this.key(t.cx,t.cz));if(!e)return;let n=t.cx*mt,s=t.cz*mt;for(let[r,a]of e){let o=r.split(","),l=Number(o[0]),c=Number(o[1]),h=Number(o[2]);c<0||c>=se||(t.data[t.idx(l-n,c,h-s)]=a)}}canMesh(t){return this.getChunk(t.cx+1,t.cz)&&this.getChunk(t.cx-1,t.cz)&&this.getChunk(t.cx,t.cz+1)&&this.getChunk(t.cx,t.cz-1)}buildMesh(t){if(!this.canMesh(t)||t.meshed)return!1;this.disposeMeshes(t);let{opaque:e,cutout:n,water:s,glass:r}=gd(t.data,t.cx,t.cz,(l,c,h)=>this.getBlock(l,c,h),this.atlas),a=t.cx*mt,o=t.cz*mt;if(e){let l=new pe(e,this.materials.opaque);l.position.set(a,0,o),l.castShadow=!0,l.receiveShadow=!0,l.matrixAutoUpdate=!1,l.updateMatrix(),this.group.add(l),t.meshOpaque=l}if(n){let l=new pe(n,this.materials.cutout);l.position.set(a,0,o),l.castShadow=!0,l.receiveShadow=!0,l.matrixAutoUpdate=!1,l.updateMatrix(),this.group.add(l),t.meshCutout=l}if(r){let l=new pe(r,this.materials.glass);l.position.set(a,0,o),l.castShadow=!1,l.receiveShadow=!1,l.renderOrder=9,l.matrixAutoUpdate=!1,l.updateMatrix(),this.group.add(l),t.meshGlass=l}if(s){let l=new pe(s,this.materials.water);l.position.set(a,0,o),l.castShadow=!1,l.receiveShadow=!1,l.renderOrder=10,l.matrixAutoUpdate=!1,l.updateMatrix(),l.visible=this.waterVisible,this.group.add(l),t.meshWater=l}return t.meshed=!0,this.stats.meshed=this.countMeshed(),!0}countMeshed(){let t=0;for(let e of this.chunks.values())e.meshed&&t++;return t}rebuildChunk(t,e){let n=this.getChunk(t,e);n&&(this.disposeMeshes(n),n.meshed=!1,this.buildMesh(n))}disposeMeshes(t){for(let e of["meshOpaque","meshCutout","meshWater","meshGlass"]){let n=t[e];n&&(this.group.remove(n),n.geometry.dispose(),t[e]=null)}t.meshed=!1,this.stats.meshed=this.countMeshed()}setBlock(t,e,n,s,r=!0){if(e<0||e>=se)return!1;let a=Math.floor(t/mt),o=Math.floor(n/mt),l=this.getChunk(a,o);if(!l)return!1;let c=t-a*mt,h=n-o*mt;return l.data[l.idx(c,e,h)]===s?!1:(l.data[l.idx(c,e,h)]=s,r&&this.setEditRecord(`${t},${e},${n}`,s),this.dirtyChunks.add(this.key(a,o)),c===0&&this.dirtyChunks.add(this.key(a-1,o)),c===mt-1&&this.dirtyChunks.add(this.key(a+1,o)),h===0&&this.dirtyChunks.add(this.key(a,o-1)),h===mt-1&&this.dirtyChunks.add(this.key(a,o+1)),!0)}flushDirty(){if(this.dirtyChunks.size===0)return!1;let t=new Set,e=!1;for(let n of this.dirtyChunks){let s=this.chunks.get(n);s&&(this.canMesh(s)?(this.rebuildChunk(s.cx,s.cz),e=!0):t.add(n))}return this.dirtyChunks=t,e}setWaterVisible(t){this.waterVisible=t,this.materials.water.visible=t;for(let e of this.chunks.values())e.meshWater&&(e.meshWater.visible=t)}setRadius(t){this.radius=t}loadingProgress(t=this.radius,e=0,n=0){let s=Math.floor(e/mt),r=Math.floor(n/mt),a=0,o=0;for(let l=-t;l<=t;l++)for(let c=-t;c<=t;c++){o++;let h=this.getChunk(s+c,r+l);h&&h.meshed&&a++}return o===0?1:a/o}update(t,e,n=6){let s=Math.floor(t/mt),r=Math.floor(e/mt),a=this.radius,o=performance.now(),l=!1,c=a+1,h=[];for(let d=-c;d<=c;d++)for(let f=-c;f<=c;f++){let g=s+f,_=r+d,m=this.getChunk(g,_),p=Math.max(Math.abs(f),Math.abs(d));m?!m.meshed&&p<=a&&h.push({cx:g,cz:_,dist:p,type:1}):h.push({cx:g,cz:_,dist:p,type:0})}h.sort((d,f)=>d.dist-f.dist);for(let d of h){if(performance.now()-o>n&&l)break;if(d.type===0)this.ensureChunk(d.cx,d.cz),l=!0;else{let f=this.getChunk(d.cx,d.cz);f&&this.canMesh(f)&&(this.buildMesh(f),l=!0)}}let u=a+2;for(let[d,f]of this.chunks)(Math.abs(f.cx-s)>u||Math.abs(f.cz-r)>u)&&(this.disposeMeshes(f),this.chunks.delete(d),this.dirtyChunks.delete(d),this.stats.data=this.chunks.size,l=!0);return this.flushDirty()&&(l=!0),l}dispose(){for(let t of this.chunks.values())this.disposeMeshes(t);this.chunks.clear(),this.dirtyChunks.clear(),this.scene.remove(this.group)}};var rv=`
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
`;function _d(){return{uTime:{value:0},uCloudCover:{value:.62},uCloudShadow:{value:1},uSunDir:{value:new I(0,1,0)},uSunColor:{value:new dt(1,1,1)},uSkyTop:{value:new dt(.1,.25,.55)},uSkyHorizon:{value:new dt(.6,.75,.9)},uFogColor:{value:new dt(.65,.75,.88)},uFogDensity:{value:.0042},uNight:{value:0},uWaterEnabled:{value:1},uCamPos:{value:new I},uPixelScale:{value:1}}}function Nc(i,t){i.onBeforeCompile=e=>{e.uniforms.uTime=t.uTime,e.uniforms.uCloudCover=t.uCloudCover,e.uniforms.uCloudShadow=t.uCloudShadow,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
        ${rv}`).replace("#include <map_fragment>",`#include <map_fragment>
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
        totalEmissiveRadiance += diffuseColor.rgb * vEmissive * 2.2;`),i.userData.shader=e},i.customProgramCacheKey=()=>"voxel-aurora-world-v2"}function yd(i,t){let e={map:i.albedo,normalMap:i.normal,roughnessMap:i.surface,vertexColors:!0,roughness:1,metalness:0,envMapIntensity:.4,dithering:!0},n=new Nn({...e});n.normalScale.set(1.15,1.15),Nc(n,t);let s=new Nn({...e,alphaTest:.42,side:vn});s.normalScale.set(.95,.95),s.envMapIntensity=.5,Nc(s,t);let r=new Nn({...e,transparent:!0,opacity:.42,depthWrite:!1,side:vn,envMapIntensity:1.4,metalness:.15});return r.normalScale.set(.7,.7),Nc(r,t),{opaque:n,cutout:s,glass:r}}function vd(i){return new ke({transparent:!0,depthWrite:!0,side:vn,fog:!1,uniforms:{uTime:i.uTime,uSunDir:i.uSunDir,uSunColor:i.uSunColor,uSkyTop:i.uSkyTop,uSkyHorizon:i.uSkyHorizon,uFogColor:i.uFogColor,uFogDensity:i.uFogDensity,uCamPos:i.uCamPos,uNight:i.uNight,uWaterEnabled:i.uWaterEnabled},vertexShader:`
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
    `})}function xd(i,t){let e=new Ne,n=[],s=[],r=[],a=[],o=[],l=[],c=[],h=[{n:[-1,0,0],c:[[-.5,-.5,-.5],[-.5,-.5,.5],[-.5,.5,.5],[-.5,.5,-.5]],tile:i.side,shade:.78},{n:[1,0,0],c:[[.5,-.5,.5],[.5,-.5,-.5],[.5,.5,-.5],[.5,.5,.5]],tile:i.side,shade:.9},{n:[0,-1,0],c:[[.5,-.5,.5],[-.5,-.5,.5],[-.5,-.5,-.5],[.5,-.5,-.5]],tile:i.bottom,shade:.6},{n:[0,1,0],c:[[-.5,.5,.5],[.5,.5,.5],[.5,.5,-.5],[-.5,.5,-.5]],tile:i.top,shade:1},{n:[0,0,-1],c:[[.5,-.5,-.5],[-.5,-.5,-.5],[-.5,.5,-.5],[.5,.5,-.5]],tile:i.side,shade:.72},{n:[0,0,1],c:[[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5]],tile:i.side,shade:.84}],u=[[0,1],[1,1],[1,0],[0,0]];return h.forEach(d=>{let[f,g]=t.uv(d.tile,0,0),[_,m]=t.uv(d.tile,1,1),p=n.length/3;for(let v=0;v<4;v++){let y=d.c[v];n.push(y[0],y[1],y[2]),s.push(d.n[0],d.n[1],d.n[2]),r.push(f+(_-f)*u[v][0],g+(m-g)*u[v][1]),a.push(d.shade,d.shade,d.shade),o.push(0),l.push(i.emissive?1:0)}c.push(p,p+1,p+2,p,p+2,p+3)}),e.setAttribute("position",new oe(n,3)),e.setAttribute("normal",new oe(s,3)),e.setAttribute("uv",new oe(r,2)),e.setAttribute("color",new oe(a,3)),e.setAttribute("aSway",new oe(o,1)),e.setAttribute("aEmissive",new oe(l,1)),e.setIndex(c),e}var ov=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
  }
`,av=`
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
`,Ma=class{constructor(){this.uniforms={uZenith:{value:new dt(.05,.15,.38)},uHorizon:{value:new dt(.5,.66,.84)},uSunDir:{value:new I(0,1,0)},uSunColor:{value:new dt(1,.9,.78)},uMoonDir:{value:new I(0,-1,0)},uTime:{value:0},uNight:{value:0},uCloud:{value:.62},uStars:{value:0},uCamY:{value:48},uCloudHeight:{value:178},uFlash:{value:0},uOvercast:{value:0}},this.material=new ke({vertexShader:ov,fragmentShader:av,uniforms:this.uniforms,side:pn,depthWrite:!1,depthTest:!0,fog:!1}),this.mesh=new pe(new Fr(900,40,24),this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1e3,this.envScene=new ir,this.envSky=new pe(new Fr(64,24,14),this.material),this.envSky.frustumCulled=!1,this.envScene.add(this.envSky),this.pmrem=null,this.envRT=null,this.lastEnvElevation=-999,this.dayZenith=new dt(.018,.062,.2),this.dayHorizon=new dt(.255,.415,.605),this.duskZenith=new dt(.035,.05,.125),this.duskHorizon=new dt(.86,.34,.12),this.nightZenith=new dt(8e-4,.0018,.0052),this.nightHorizon=new dt(.006,.012,.028),this.daySun=new dt(1,.93,.82),this.duskSun=new dt(1,.48,.18),this._tmpA=new dt,this._tmpB=new dt}update({sunDir:t,moonDir:e,time:n,cloudCover:s=.62,cameraY:r=48,flash:a=0,overcast:o=0}){let l=t.y,c=qn(-.05,.28,l),h=Math.exp(-Math.pow((l-.06)/.15,2))*.85,u=1-qn(-.22,.02,l),d=this._tmpA.copy(this.nightZenith).lerp(this.dayZenith,c),f=this._tmpB.copy(this.nightHorizon).lerp(this.dayHorizon,c).lerp(this.duskHorizon,h),g=new dt().copy(this.duskSun).lerp(this.daySun,qn(0,.3,l)),_=this.uniforms;return _.uZenith.value.copy(d),_.uHorizon.value.copy(f),_.uSunDir.value.copy(t),_.uMoonDir.value.copy(e),_.uSunColor.value.copy(g),_.uTime.value=n,_.uNight.value=u,_.uCloud.value=s,_.uStars.value=Xn(u*(1-s*.85),0,1),_.uCamY.value=r,_.uFlash.value=a,_.uOvercast.value=o,{zenith:d,horizon:f,sunColor:g,nightF:u,dayF:c,duskF:h}}refreshEnvironment(t){this.pmrem||(this.pmrem=new nr(t));let e=this.pmrem.fromScene(this.envScene,.03,.1,240);return this.envRT&&this.envRT.dispose(),this.envRT=e,e.texture}dispose(){this.material.dispose(),this.mesh.geometry.dispose(),this.envSky.geometry.dispose(),this.envRT&&this.envRT.dispose(),this.pmrem&&this.pmrem.dispose()}};var ba={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ri=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},lv=new er(-1,1,1,-1,0,1),kc=class extends Ne{constructor(){super(),this.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new oe([0,2,0,0,2,0],2))}},cv=new kc,pr=class{constructor(t){this._mesh=new pe(cv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,lv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var mr=class extends ri{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof ke?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=lr.clone(t.uniforms),this.material=new ke({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new pr(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var qr=class extends ri{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Sa=class extends ri{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var wa=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Nt);this._width=n.width,this._height=n.height,e=new an(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Un}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new mr(ba),this.copyPass.material.blending=di,this.clock=new ha}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}qr!==void 0&&(a instanceof qr?n=!0:a instanceof Sa&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Nt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ea=class extends ri{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new dt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Md={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new dt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var gr=class i extends ri{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Nt(t.x,t.y):new Nt(256,256),this.clearColor=new dt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new an(r,a,{type:Un}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new an(r,a,{type:Un});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new an(r,a,{type:Un});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=Md;this.highPassUniforms=lr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ke({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Nt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=ba;this.copyUniforms=lr.clone(h.uniforms),this.blendMaterial=new ke({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Yi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new dt,this.oldClearAlpha=1,this.basic=new Zi,this.fsQuad=new pr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Nt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new ke({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Nt(.5,.5)},direction:{value:new Nt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new ke({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};gr.BlurDirectionX=new Nt(1,0);gr.BlurDirectionY=new Nt(0,1);var hv={uniforms:{tDiffuse:{value:null},uTime:{value:0},uExposure:{value:.96},uVignette:{value:.56},uUnderwater:{value:0},uAspect:{value:16/9},uSunScreen:{value:new Nt(.5,.5)},uSunVis:{value:0},uSunColor:{value:new dt(1,.72,.42)},uSaturation:{value:1.04},uGrain:{value:.028},uWet:{value:0},uDanger:{value:0}},vertexShader:`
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

      // Lens haze around the sun
      float d = length((uv - uSunScreen) * vec2(uAspect, 1.0));
      float glow = exp(-d * 7.0) * 0.030 + exp(-d * 30.0) * 0.060;
      float streak = exp(-abs(uv.y - uSunScreen.y) * 190.0) * exp(-abs(uv.x - uSunScreen.x) * 2.6) * 0.020;
      col += uSunColor * (glow + streak) * uSunVis;

      // Screen-space crepuscular shafts radiating from the sun
      if (uSunVis > 0.001) {
        vec2 delta = (uSunScreen - uv) * (0.80 / 11.0);
        vec2 sp = uv;
        float dec = 0.92;
        vec3 shaft = vec3(0.0);
        for (int i = 0; i < 11; i++) {
          sp += delta;
          vec3 s = texture2D(tDiffuse, clamp(sp, 0.0, 1.0)).rgb;
          float l = max(dot(s, vec3(0.2126, 0.7152, 0.0722)) - 2.2, 0.0);
          shaft += s * l * dec;
          dec *= 0.85;
        }
        col += min(shaft, vec3(0.55)) * uSunColor * uSunVis * 0.16;
      }

      // Exposure and filmic grade
      col *= uExposure;
      float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(lum), col, uSaturation);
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
  `},Ta=class{constructor(t,e,n){this.renderer=t;let s=t.getDrawingBufferSize(new Nt),r=new an(s.x,s.y,{type:Un,samples:4,colorSpace:ei});this.composer=new wa(t,r),this.renderPass=new Ea(e,n),this.composer.addPass(this.renderPass),this.bloom=new gr(new Nt(s.x,s.y),.22,.62,1),this.composer.addPass(this.bloom),this.finalPass=new mr(hv),this.finalPass.renderToScreen=!0,this.composer.addPass(this.finalPass),this.uniforms=this.finalPass.uniforms,this.setSize(window.innerWidth,window.innerHeight,t.getPixelRatio())}setSize(t,e,n){this.width=t,this.height=e,this.composer.setPixelRatio(n),this.composer.setSize(t,e),this.uniforms.uAspect.value=t/e}setQuality(t){this.bloom.strength=t.bloomStrength,this.bloom.radius=t.bloomRadius,this.uniforms.uExposure.value=t.exposure,this.uniforms.uVignette.value=t.vignette,this.uniforms.uGrain.value=t.grain}setUnderwater(t){this.uniforms.uUnderwater.value=t}setWet(t){this.uniforms.uWet.value=t}setDanger(t){this.uniforms.uDanger.value=t}setSun(t,e,n,s){this.uniforms.uSunScreen.value.set(t,e),this.uniforms.uSunVis.value=n,s&&this.uniforms.uSunColor.value.copy(s)}render(t){this.composer.render(t)}dispose(){this.composer.dispose(),this.bloom.dispose()}};var Yr=1e3,ve=i=>Yr+i;var P={stick:100,coal:101,ironIngot:102,goldIngot:103,apple:104,brick:105,diamond:106,porkchop:107,cookedPorkchop:108,beef:109,steak:110,feather:111,chicken:112,cookedChicken:113,dyeRed:114,dyeYellow:115,dyeBlack:116,emerald:117,lapis:118,bone:119,string:120,dyeBlue:121,dyeGreen:122,dyeCyan:123,dyeOrange:124,dyePurple:125,dyePink:126,dyeWhite:127,dyeLime:128,dyeBrown:129,rabbit:130,cookedRabbit:131},Ce=[ve(9),ve(31),ve(32),ve(47)],Aa={[P.stick]:{name:"\u6728\u68CD"},[P.coal]:{name:"\u7164\u70AD"},[P.ironIngot]:{name:"\u94C1\u952D"},[P.goldIngot]:{name:"\u91D1\u952D"},[P.apple]:{name:"\u82F9\u679C",food:4},[P.brick]:{name:"\u7EA2\u7816"},[P.diamond]:{name:"\u94BB\u77F3"},[P.porkchop]:{name:"\u751F\u732A\u8089",food:3},[P.cookedPorkchop]:{name:"\u719F\u732A\u6392",food:8},[P.beef]:{name:"\u751F\u725B\u8089",food:3},[P.steak]:{name:"\u725B\u6392",food:8},[P.feather]:{name:"\u7FBD\u6BDB"},[P.chicken]:{name:"\u751F\u9E21\u8089",food:2},[P.cookedChicken]:{name:"\u719F\u9E21\u8089",food:6},[P.dyeRed]:{name:"\u7EA2\u8272\u67D3\u6599"},[P.dyeYellow]:{name:"\u9EC4\u8272\u67D3\u6599"},[P.dyeBlack]:{name:"\u9ED1\u8272\u67D3\u6599"},[P.emerald]:{name:"\u7EFF\u5B9D\u77F3"},[P.lapis]:{name:"\u9752\u91D1\u77F3"},[P.bone]:{name:"\u9AA8\u5934"},[P.string]:{name:"\u7EBF"},[P.dyeBlue]:{name:"\u84DD\u8272\u67D3\u6599"},[P.dyeGreen]:{name:"\u7EFF\u8272\u67D3\u6599"},[P.dyeCyan]:{name:"\u9752\u8272\u67D3\u6599"},[P.dyeOrange]:{name:"\u6A59\u8272\u67D3\u6599"},[P.dyePurple]:{name:"\u7D2B\u8272\u67D3\u6599"},[P.dyePink]:{name:"\u7C89\u8272\u67D3\u6599"},[P.dyeWhite]:{name:"\u767D\u8272\u67D3\u6599"},[P.dyeLime]:{name:"\u9EC4\u7EFF\u8272\u67D3\u6599"},[P.dyeBrown]:{name:"\u68D5\u8272\u67D3\u6599"},[P.rabbit]:{name:"\u751F\u5154\u8089",food:2},[P.cookedRabbit]:{name:"\u719F\u5154\u8089",food:6}},Ca=[{key:"wood",name:"\u6728",color:"#b3854c",speed:2,dur:60,dmg:0},{key:"stone",name:"\u77F3",color:"#9aa1a9",speed:3.4,dur:132,dmg:1},{key:"iron",name:"\u94C1",color:"#dfe6ee",speed:5.2,dur:251,dmg:2},{key:"diamond",name:"\u94BB\u77F3",color:"#7be3df",speed:7.4,dur:820,dmg:3}],Fc=[{key:"pickaxe",name:"\u9550",baseDmg:2},{key:"axe",name:"\u65A7",baseDmg:3},{key:"shovel",name:"\u94F2",baseDmg:2},{key:"sword",name:"\u5251",baseDmg:4}],oi=(i,t)=>200+i*10+t,Oc={};Ca.forEach((i,t)=>{Fc.forEach((e,n)=>{Oc[oi(t,n)]={name:`${i.name}${e.name}`,tool:e.key,speed:i.speed,damage:e.baseDmg+i.dmg,maxDur:i.dur,tier:t+1,color:i.color,keyName:`tier${t}_${e.key}`}})});var bd=new Map;function we(i){if(i==null)return null;let t=bd.get(i);if(t)return t;if(i>=Yr){let e=ye[i-Yr];if(!e||e.id===0||e.water)return null;t={id:i,name:e.name,block:e.id,max:64,tile:e.side,isBlock:!0}}else if(Oc[i])t={id:i,max:1,...Oc[i]};else if(Aa[i])t={id:i,max:64,...Aa[i]};else return null;return bd.set(i,t),t}function $r(i){let t=we(i);return t?t.max:64}function ne(i,t=1,e){let n=we(i);if(!n)return null;let s={id:i,count:Math.min(t,n.max)};return n.maxDur&&(s.dur=e??n.maxDur),s}var Ra=class{constructor(t=36){this.size=t,this.slots=new Array(t).fill(null),this.selected=0}get(t){return this.slots[t]||null}set(t,e){this.slots[t]=e&&e.count>0?e:null}count(t){let e=0;for(let n of this.slots)n&&n.id===t&&(e+=n.count);return e}firstEmpty(){return this.slots.findIndex(t=>!t)}add(t,e=1,n){let s=we(t);if(!s)return e;let r=e;if(s.max>1)for(let a=0;a<this.size&&r>0;a++){let o=this.slots[a];if(o&&o.id===t&&o.count<s.max){let l=Math.min(s.max-o.count,r);o.count+=l,r-=l}}for(let a=0;a<this.size&&r>0;a++)if(!this.slots[a]){let o=Math.min(s.max,r);this.slots[a]=ne(t,o,n),r-=o}return r}remove(t,e=1){let n=e;for(let s=0;s<this.size&&n>0;s++){let r=this.slots[s];if(r&&r.id===t){let a=Math.min(r.count,n);r.count-=a,n-=a,r.count<=0&&(this.slots[s]=null)}}return n}removeAt(t,e=1){let n=this.slots[t];if(!n)return null;let s=Math.min(n.count,e);return n.count-=s,n.count<=0&&(this.slots[t]=null),{...n,count:s}}has(t,e=1){return this.count(t)>=e}},N=ve;function re(i,t,e=1){return{type:"shaped",rows:i,out:t,count:e}}function ae(i,t,e=1){return{type:"shapeless",ids:i,out:t,count:e}}var uv=[Ce,[N(4)],[P.ironIngot],[P.diamond]],Pa=[re([[N(8)]],N(9),4),re([[N(26)]],N(31),4),re([[N(28)]],N(32),4),re([[Ce],[Ce]],P.stick,4),re([[Ce,Ce],[Ce,Ce]],N(37),1),re([[Ce,Ce,Ce],[Ce,null,Ce],[Ce,Ce,Ce]],N(39),1),re([[N(4),N(4),N(4)],[N(4),null,N(4)],[N(4),N(4),N(4)]],N(38),1),re([[N(3),N(3)],[N(3),N(3)]],N(19),4),re([[N(5),N(5)],[N(5),N(5)]],N(6),4),re([[N(5),N(5),N(5)],[N(5),null,N(5)],[N(5),N(5),N(5)]],N(30),8),re([[P.coal],[P.stick]],N(36),4),re([[N(45)]],N(47),4),re([[P.brick,P.brick],[P.brick,P.brick]],N(41),1),re([[N(19),N(19)],[N(19),N(19)]],N(42),4),ae([N(41),N(22)],N(44),1),ae([P.ironIngot,P.ironIngot,P.ironIngot,N(36)],N(43),1),ae([N(23)],P.dyeRed,2),ae([N(24)],P.dyeYellow,2),ae([P.coal],P.dyeBlack,2),ae([N(33),P.dyeRed],N(34),1),ae([N(33),P.dyeYellow],N(49),1),ae([N(33),P.dyeBlack],N(50),1),re([[P.goldIngot,P.goldIngot,P.goldIngot],[P.goldIngot,P.goldIngot,P.goldIngot],[P.goldIngot,P.goldIngot,P.goldIngot]],N(55),1),ae([N(55)],P.goldIngot,9),re([[P.ironIngot,P.ironIngot,P.ironIngot],[P.ironIngot,P.ironIngot,P.ironIngot],[P.ironIngot,P.ironIngot,P.ironIngot]],N(56),1),ae([N(56)],P.ironIngot,9),re([[P.coal,P.coal,P.coal],[P.coal,P.coal,P.coal],[P.coal,P.coal,P.coal]],N(57),1),ae([N(57)],P.coal,9),re([[P.emerald,P.emerald,P.emerald],[P.emerald,P.emerald,P.emerald],[P.emerald,P.emerald,P.emerald]],N(59),1),ae([N(59)],P.emerald,9),re([[P.lapis,P.lapis,P.lapis],[P.lapis,P.lapis,P.lapis],[P.lapis,P.lapis,P.lapis]],N(61),1),ae([N(61)],P.lapis,9),re([[N(52),N(52)],[N(52),N(52)]],N(54),4),re([[N(54),N(54)],[N(54),N(54)]],N(53),4),re([[N(76),N(76)],[N(76),N(76)]],N(77),4),re([[N(78),N(78)],[N(78),N(78)]],N(79),4),re([[N(80),N(80)],[N(80),N(80)]],N(81),4),ae([N(71)],P.dyeBlue,2),ae([P.lapis],P.dyeBlue,2),ae([N(72)],P.dyeBrown,2),ae([P.bone],P.dyeWhite,3),ae([P.dyeBlue,P.dyeYellow],P.dyeGreen,2),ae([P.dyeRed,P.dyeBlue],P.dyePurple,2),ae([P.dyeRed,P.dyeWhite],P.dyePink,2),ae([P.dyeBlue,P.dyeWhite],P.dyeCyan,2),ae([P.dyeRed,P.dyeYellow],P.dyeOrange,2),ae([P.dyeGreen,P.dyeWhite],P.dyeLime,2),ae([N(33),P.dyeBlue],N(35),1),ae([N(33),P.dyeGreen],N(63),1),ae([N(33),P.dyeOrange],N(64),1),ae([N(33),P.dyeCyan],N(65),1),ae([N(33),P.dyePurple],N(66),1),ae([N(33),P.dyePink],N(67),1),ae([N(33),P.dyeLime],N(82),1),ae([N(33),P.dyeBrown],N(83),1),re([[Ce,Ce,Ce],[P.string,P.string,P.string],[Ce,Ce,Ce]],N(70),1),re([[N(22),N(22),N(22)],[N(22),N(22),N(22)],[N(22),N(22),N(22)]],N(69),1),re([[N(42),N(42)],[N(42),N(42)]],N(84),4),ae([N(21),P.dyeRed],N(62),1),re([[N(85),N(85)],[N(85),N(85)]],N(86),4),re([[N(13),N(13)],[N(13),N(13)]],N(89),4),re([[N(33),N(33),N(33)],[Ce,Ce,Ce]],N(91),1)];Ca.forEach((i,t)=>{let e=uv[t],n=oi(t,0),s=oi(t,1),r=oi(t,2),a=oi(t,3);Pa.push(re([[e,e,e],[null,P.stick,null],[null,P.stick,null]],n,1),re([[e,e,null],[e,P.stick,null],[null,P.stick,null]],s,1),re([[e],[P.stick],[P.stick]],r,1),re([[e],[e],[P.stick]],a,1))});function Sd(i,t){return t==null?!1:Array.isArray(i)?i.includes(t):i===t}function dv(i,t){let e=3,n=-1,s=3,r=-1;for(let l=0;l<3;l++)for(let c=0;c<3;c++)i[l*3+c]!=null&&(e=Math.min(e,l),n=Math.max(n,l),s=Math.min(s,c),r=Math.max(r,c));if(n<0)return!1;let a=n-e+1,o=r-s+1;if(a!==t.rows.length||o!==t.rows[0].length)return!1;for(let l=0;l<a;l++)for(let c=0;c<o;c++){let h=t.rows[l][c],u=i[(e+l)*3+(s+c)];if(h==null){if(u!=null)return!1}else if(!Sd(h,u))return!1}return!0}function fv(i,t){let e=i.filter(s=>s!=null);if(e.length!==t.ids.length)return!1;let n=new Array(e.length).fill(!1);for(let s of t.ids){let r=e.findIndex((a,o)=>!n[o]&&Sd(s,a));if(r<0)return!1;n[r]=!0}return!0}function Bc(i){let t=i.map(e=>e?e.id:null);for(let e of Pa)if(e.type==="shaped"?dv(t,e):fv(t,e))return{recipe:e,out:e.out,count:e.count};return null}function pv(i,t,e){i.lineCap="round",i.strokeStyle="#6d4522",i.lineWidth=5,i.beginPath(),i.moveTo(9,26),i.lineTo(21,12),i.stroke(),i.strokeStyle="#b28148",i.lineWidth=2.5,i.beginPath(),i.moveTo(9,26),i.lineTo(21,12),i.stroke(),i.strokeStyle=e,i.fillStyle=e,i.lineWidth=3,t==="pickaxe"?(i.beginPath(),i.moveTo(13,5),i.quadraticCurveTo(22,6,27,13),i.moveTo(27,5),i.quadraticCurveTo(19,7,13,5),i.stroke(),i.beginPath(),i.moveTo(13,4),i.lineTo(28,4),i.quadraticCurveTo(26,10,22,12),i.lineTo(18,8),i.closePath(),i.fill()):t==="axe"?(i.beginPath(),i.moveTo(17,5),i.lineTo(28,8),i.quadraticCurveTo(28,15,20,16),i.lineTo(17,12),i.closePath(),i.fill(),i.strokeStyle="rgba(255,255,255,0.45)",i.lineWidth=1.4,i.beginPath(),i.moveTo(19,7),i.lineTo(25,9),i.stroke()):t==="shovel"?(i.beginPath(),i.moveTo(18,5),i.lineTo(28,5),i.lineTo(27,13),i.quadraticCurveTo(23,17,19,13),i.closePath(),i.fill(),i.strokeStyle="rgba(255,255,255,0.4)",i.lineWidth=1.3,i.stroke()):(i.save(),i.translate(16,16),i.rotate(Math.PI/4),i.fillRect(-2,-12,4,14),i.fillStyle="#d8b56a",i.fillRect(-5,1,10,2.5),i.fillStyle="#7a4f28",i.fillRect(-1.5,4,3,9),i.restore())}function mv(i,t){if(t===P.stick)i.strokeStyle="#6d4522",i.lineWidth=5,i.lineCap="round",i.beginPath(),i.moveTo(8,25),i.lineTo(24,8),i.stroke(),i.strokeStyle="#b28148",i.lineWidth=2.5,i.beginPath(),i.moveTo(9,24),i.lineTo(23,9),i.stroke();else if(t===P.coal)i.fillStyle="#2c2f33",i.beginPath(),i.ellipse(16,17,9,7,.2,0,Math.PI*2),i.fill(),i.fillStyle="#17191c",i.beginPath(),i.ellipse(12,14,4,3,0,0,Math.PI*2),i.fill(),i.fillStyle="#4a4e54",i.beginPath(),i.ellipse(20,15,3,2,0,0,Math.PI*2),i.fill(),i.fillStyle="#6a7078",i.beginPath(),i.ellipse(18,20,1.6,1.2,0,0,Math.PI*2),i.fill();else if(t===P.ironIngot||t===P.goldIngot){let e=t===P.goldIngot,n=e?"#e6bb4f":"#c8d0d8",s=e?"#ffe9a3":"#eef4f8",r=e?"#b48a2c":"#9aa4ae";i.fillStyle=n,i.beginPath(),i.moveTo(7,21),i.lineTo(11,12),i.lineTo(25,12),i.lineTo(21,21),i.closePath(),i.fill(),i.fillStyle=s,i.beginPath(),i.moveTo(11,12),i.lineTo(25,12),i.lineTo(23,15),i.lineTo(9,15),i.closePath(),i.fill(),i.fillStyle=r,i.fillRect(8,21,13,2)}else if(t===P.apple)i.fillStyle="#c73b3b",i.beginPath(),i.arc(16,19,9,0,Math.PI*2),i.fill(),i.fillStyle="#e5615a",i.beginPath(),i.arc(13,16,5,Math.PI*1.05,Math.PI*1.9),i.fill(),i.strokeStyle="#6d4522",i.lineWidth=2,i.beginPath(),i.moveTo(16,10),i.lineTo(17,4),i.stroke(),i.fillStyle="#5b9b44",i.beginPath(),i.ellipse(21,6,5,2.4,-.5,0,Math.PI*2),i.fill();else if(t===P.brick)i.fillStyle="#a8563f",i.fillRect(5,10,22,6),i.fillStyle="#bf6a50",i.fillRect(8,18,20,6),i.fillStyle="rgba(255,255,255,0.22)",i.fillRect(5,10,22,1.5),i.fillRect(8,18,20,1.5),i.strokeStyle="#7c3b2a",i.lineWidth=1.2,i.strokeRect(5,10,22,6),i.strokeRect(8,18,20,6);else if(t===P.diamond)i.save(),i.translate(16,17),i.rotate(Math.PI/4),i.fillStyle="#59d9d2",i.fillRect(-7,-7,14,14),i.fillStyle="#a8f5ef",i.beginPath(),i.moveTo(-7,-7),i.lineTo(7,-7),i.lineTo(0,0),i.closePath(),i.fill(),i.fillStyle="#2f9d9a",i.beginPath(),i.moveTo(-7,7),i.lineTo(0,0),i.lineTo(7,7),i.closePath(),i.fill(),i.restore(),i.fillStyle="rgba(255,255,255,0.85)",i.fillRect(12,8,2,2);else if(t===P.porkchop||t===P.cookedPorkchop||t===P.beef||t===P.steak||t===P.chicken||t===P.cookedChicken||t===P.rabbit||t===P.cookedRabbit){let e=t===P.cookedPorkchop||t===P.steak||t===P.cookedChicken||t===P.cookedRabbit,n=t===P.chicken||t===P.cookedChicken||t===P.rabbit||t===P.cookedRabbit,s=e?n?"#c58a4a":"#9c5a34":n?"#e7b7a8":"#c9605a",r=e?"#7a4426":"#a44740";i.fillStyle=s,i.beginPath(),i.ellipse(17,17,11,8,-.35,0,Math.PI*2),i.fill(),i.fillStyle=r,i.beginPath(),i.ellipse(20,20,6,4,-.35,0,Math.PI*2),i.fill(),i.strokeStyle=e?"#e2c08c":"#f0d9c8",i.lineWidth=2,i.beginPath(),i.moveTo(7,22),i.quadraticCurveTo(14,24,24,12),i.stroke()}else if(t===P.feather)i.save(),i.translate(16,16),i.rotate(-.6),i.fillStyle="#f4f7fa",i.beginPath(),i.ellipse(0,-2,5.5,13,0,0,Math.PI*2),i.fill(),i.fillStyle="#d5dce3",i.beginPath(),i.ellipse(2,0,2.6,10,0,0,Math.PI*2),i.fill(),i.strokeStyle="#9aa4ae",i.lineWidth=1.4,i.beginPath(),i.moveTo(0,-13),i.lineTo(0,15),i.stroke(),i.restore();else if(t===P.emerald)i.save(),i.translate(16,17),i.rotate(Math.PI/4),i.fillStyle="#3cbe78",i.fillRect(-6.5,-6.5,13,13),i.fillStyle="#9df0c4",i.beginPath(),i.moveTo(-6.5,-6.5),i.lineTo(6.5,-6.5),i.lineTo(0,0),i.closePath(),i.fill(),i.fillStyle="#1d8a52",i.beginPath(),i.moveTo(-6.5,6.5),i.lineTo(0,0),i.lineTo(6.5,6.5),i.closePath(),i.fill(),i.restore(),i.fillStyle="rgba(255,255,255,0.85)",i.fillRect(19,9,2,2);else if(t===P.lapis){i.fillStyle="#3454a6";for(let[e,n,s]of[[11,12,5],[20,10,4],[16,20,6],[24,19,3.5],[8,21,3]])i.beginPath(),i.moveTo(e,n-s),i.lineTo(e+s*.9,n-s*.2),i.lineTo(e+s*.5,n+s),i.lineTo(e-s*.8,n+s*.4),i.closePath(),i.fill();i.fillStyle="#7a9ae0",i.fillRect(15,17,2,2),i.fillRect(20,8,2,2)}else if(t===P.bone){i.save(),i.translate(16,16),i.rotate(-.7),i.fillStyle="#eef0e4",i.fillRect(-3,-10,6,20);for(let[e,n]of[[-3,-10],[3,-10],[-3,10],[3,10]])i.beginPath(),i.arc(e,n,4,0,Math.PI*2),i.fill();i.fillStyle="#c9cdbd",i.fillRect(-1.5,-8,2,16),i.restore()}else if(t===P.string)i.strokeStyle="#eef1f4",i.lineWidth=2.4,i.lineCap="round",i.beginPath(),i.moveTo(7,24),i.bezierCurveTo(22,22,6,16,18,13),i.bezierCurveTo(28,10,14,6,22,5),i.stroke(),i.strokeStyle="#b9c0c8",i.lineWidth=1,i.stroke();else if(t>=P.dyeRed&&t<=P.dyeBrown){let n={[P.dyeRed]:"#c8433f",[P.dyeYellow]:"#e6c341",[P.dyeBlack]:"#35383d",[P.dyeBlue]:"#3b63b8",[P.dyeGreen]:"#4f9a44",[P.dyeCyan]:"#3fa0a8",[P.dyeOrange]:"#dd7a2c",[P.dyePurple]:"#7f4aa8",[P.dyePink]:"#e287a8",[P.dyeWhite]:"#f2f4f6",[P.dyeLime]:"#8cbb3e",[P.dyeBrown]:"#7c5a3a"}[t]||"#c8433f";i.fillStyle=n,i.beginPath(),i.moveTo(7,25),i.quadraticCurveTo(9,13,16,11),i.quadraticCurveTo(23,13,25,25),i.closePath(),i.fill(),i.fillStyle="rgba(255,255,255,0.34)",i.beginPath(),i.ellipse(13,17,3.4,2,-.5,0,Math.PI*2),i.fill()}}function wd(i){let t=new Map;for(let n=0;n<ye.length;n++){if(n===0)continue;let s=ye[n];if(s.water)continue;let r=i.tileDataUrl(s.side);t.set(Yr+n,{url:r,canvas:null})}let e=(n,s)=>{let r=document.createElement("canvas");r.width=32,r.height=32;let a=r.getContext("2d");a.imageSmoothingEnabled=!1,s(a),t.set(n,{url:r.toDataURL(),canvas:r})};for(let n of Object.keys(Aa).map(Number))e(n,s=>mv(s,n));return Ca.forEach((n,s)=>{Fc.forEach((r,a)=>{let o=oi(s,a);e(o,l=>pv(l,r.key,n.color))})}),t}function Ed(){let i=[];for(let t=1;t<ye.length;t++)ye[t].water||i.push(Yr+t);for(let t of Object.keys(Aa).map(Number))i.push(t);return Ca.forEach((t,e)=>{Fc.forEach((n,s)=>i.push(oi(e,s)))}),i}var Td=[ne(oi(0,0)),ne(oi(0,1)),ne(oi(0,2)),ne(oi(0,3)),ne(N(9),16),ne(N(36),8),ne(N(37),1),ne(P.apple,3),ne(N(43),6),ne(P.diamond,8),ne(N(41),10),ne(N(47),8),ne(N(49),4),ne(N(50),4),ne(P.steak,2),ne(N(53),10),ne(N(55),2),ne(N(59),2),ne(N(62),8),ne(N(63),4),ne(N(67),4),ne(N(69),4),ne(N(70),2),ne(N(74),2),ne(N(77),6),ne(P.emerald,4),ne(P.dyeBlue,4),ne(P.dyeOrange,4)];var Zn=[{key:"low",name:"\u6D41\u7545",maxPixelRatio:.8,shadowMap:1024,bloomStrength:.16,bloomRadius:.55,exposure:.82,vignette:.46,grain:.02,envRefresh:!1},{key:"mid",name:"\u5747\u8861",maxPixelRatio:1,shadowMap:2048,bloomStrength:.2,bloomRadius:.6,exposure:.86,vignette:.52,grain:.024,envRefresh:!0},{key:"high",name:"\u9AD8",maxPixelRatio:1.25,shadowMap:2048,bloomStrength:.24,bloomRadius:.66,exposure:.9,vignette:.56,grain:.028,envRefresh:!0},{key:"ultra",name:"\u6781\u81F4",maxPixelRatio:1.5,shadowMap:4096,bloomStrength:.28,bloomRadius:.72,exposure:.94,vignette:.6,grain:.03,envRefresh:!0}],gv={mode:"survival",distance:5,quality:3,time:.62,fov:75,sensitivity:1,cycle:!0,clouds:!0,weather:!0,water:!0,hand:!0,audio:!0,save:!0},La=class{constructor(t,e){this.atlas=t,this.cb=e,this.settings=this.loadSettings(),this.selected=0,this.toastTimer=0,this.blockNameTimer=0,this.icons=new Map,this.inventory=null,this.health=20,this.maxHealth=20,this.lastHealth=-1,this.el={loading:document.getElementById("loading"),loadingFill:document.getElementById("loading-fill"),loadingText:document.getElementById("loading-text"),loadingPct:document.getElementById("loading-pct"),loadingTip:document.getElementById("loading-tip"),start:document.getElementById("start-screen"),pause:document.getElementById("pause-screen"),hud:document.getElementById("hud"),fade:document.getElementById("fade"),play:document.getElementById("btn-play"),resume:document.getElementById("btn-resume"),respawn:document.getElementById("btn-respawn"),title:document.getElementById("btn-title"),statsFps:document.getElementById("stat-fps"),statsPos:document.getElementById("stat-pos"),statsBiome:document.getElementById("stat-biome"),statsWeather:document.getElementById("stat-weather"),statsClock:document.getElementById("stat-clock"),statsChunks:document.getElementById("stat-chunks"),statsQuality:document.getElementById("stat-quality"),pauseClock:document.getElementById("pause-clock"),hotbar:document.getElementById("hotbar"),blockName:document.getElementById("block-name"),handMode:document.getElementById("hand-mode"),crosshair:document.getElementById("crosshair"),breakRing:document.getElementById("break-ring"),selectionLabel:document.getElementById("selection-label"),toast:document.getElementById("toast"),tip:document.getElementById("controls-tip"),segQuality:document.getElementById("seg-quality"),segQuality2:document.getElementById("seg-quality2"),segMode:document.getElementById("seg-mode"),segMode2:document.getElementById("seg-mode2"),valMode:document.getElementById("val-mode"),valMode2:document.getElementById("pval-mode"),hunger:document.getElementById("hunger"),hungerText:document.getElementById("hunger-text"),distance:document.getElementById("set-distance"),distance2:document.getElementById("p-distance"),time:document.getElementById("set-time"),time2:document.getElementById("p-time"),fov:document.getElementById("p-fov"),sens:document.getElementById("p-sens"),valDistance:document.getElementById("val-distance"),valDistance2:document.getElementById("pval-distance"),valQuality:document.getElementById("val-quality"),valQuality2:document.getElementById("pval-quality"),valTime:document.getElementById("val-time"),valTime2:document.getElementById("pval-time"),valFov:document.getElementById("pval-fov"),valSens:document.getElementById("pval-sens"),cycle:document.getElementById("p-cycle"),cloud:document.getElementById("p-cloud"),weatherSwitch:document.getElementById("p-weather"),water:document.getElementById("p-water"),hand:document.getElementById("p-hand"),audio:document.getElementById("p-audio"),save:document.getElementById("p-save"),renew:document.getElementById("btn-renew"),hearts:document.getElementById("hearts"),hpText:document.getElementById("hp-text"),inventory:document.getElementById("inventory-screen"),death:document.getElementById("death-screen"),revive:document.getElementById("btn-revive"),hurt:document.getElementById("hurt-flash")},this.el.selectionLabel.style.left="50%",this.el.selectionLabel.style.top="calc(50% + 34px)",this.initHotbar(),this.bind(),this.syncAll(),this.setTimeLabel(this.settings.time),this.buildHearts(),this.buildHunger(),this.setHunger(20,20),this.setMode(this.settings.mode)}loadSettings(){let t={...gv},e=null;try{e=JSON.parse(localStorage.getItem("voxel-aurora-settings")||"null")}catch{}if(!e||typeof e!="object")return t;let n=(c,h,u)=>Number.isFinite(c)?Math.min(u,Math.max(h,c)):null,s=n(e.distance,3,8);s!=null&&(t.distance=Math.round(s));let r=Number(e.quality);Number.isInteger(r)&&Zn[r]&&(t.quality=r),(e.mode==="creative"||e.mode==="survival")&&(t.mode=e.mode);let a=n(e.time,0,1);a!=null&&(t.time=a);let o=n(e.fov,60,105);o!=null&&(t.fov=Math.round(o));let l=n(e.sensitivity,.3,2.2);l!=null&&(t.sensitivity=l);for(let c of["cycle","clouds","weather","water","hand","audio","save"])typeof e[c]=="boolean"&&(t[c]=e[c]);return t}saveSettings(){try{localStorage.setItem("voxel-aurora-settings",JSON.stringify(this.settings))}catch{}}setRangeFill(t){let e=parseFloat(t.min),n=parseFloat(t.max),s=(parseFloat(t.value)-e)/(n-e)*100;t.style.setProperty("--fill",`${s}%`)}syncRange(t,e,n,s){t.value=String(e),this.setRangeFill(t),n&&(n.textContent=s(e))}syncAll(){let t=this.settings;this.syncRange(this.el.distance,t.distance,this.el.valDistance,e=>`${e} \u533A\u5757`),this.syncRange(this.el.distance2,t.distance,this.el.valDistance2,e=>`${e} \u533A\u5757`),this.syncRange(this.el.time,t.time,this.el.valTime,e=>this.timeText(e)),this.syncRange(this.el.time2,t.time,this.el.valTime2,e=>this.timeText(e)),this.syncRange(this.el.fov,t.fov,this.el.valFov,e=>`${e}\xB0`),this.syncRange(this.el.sens,t.sensitivity,this.el.valSens,e=>Number(e).toFixed(2)),this.el.cycle.checked=t.cycle,this.el.cloud.checked=t.clouds,this.el.weatherSwitch&&(this.el.weatherSwitch.checked=t.weather!==!1),this.el.water.checked=t.water,this.el.hand.checked=t.hand,this.el.audio&&(this.el.audio.checked=t.audio),this.el.save&&(this.el.save.checked=t.save),this.applyQualityButtons(t.quality),this.applyModeButtons(t.mode),this.el.statsQuality.textContent=Zn[t.quality].name}applyModeButtons(t){for(let n of[this.el.segMode,this.el.segMode2])n&&[...n.querySelectorAll("button")].forEach(s=>{s.classList.toggle("on",s.dataset.mode===t)});let e=t==="creative"?"\u521B\u9020":"\u751F\u5B58";this.el.valMode&&(this.el.valMode.textContent=e),this.el.valMode2&&(this.el.valMode2.textContent=e)}setMode(t){let e=t==="creative"?"creative":"survival";this.settings.mode=e,this.applyModeButtons(e),document.body.classList.toggle("creative-mode",e==="creative"),this.saveSettings()}applyQualityButtons(t){for(let e of[this.el.segQuality,this.el.segQuality2])e&&[...e.querySelectorAll("button")].forEach(n=>n.classList.toggle("on",Number(n.dataset.q)===t));this.el.valQuality.textContent=Zn[t].name,this.el.valQuality2&&(this.el.valQuality2.textContent=Zn[t].name)}initHotbar(){this.el.hotbar.innerHTML="";for(let t=0;t<9;t++){let e=document.createElement("div");e.className="slot empty",e.innerHTML=`<span class="key">${t+1}</span>`,e.addEventListener("click",()=>this.cb.onSelectBlock?.(t)),this.el.hotbar.appendChild(e)}}setIcons(t){this.icons=t}bindInventory(t){this.inventory=t,this.renderHotbar(this.selected)}renderHotbar(t=this.selected){let e=this.inventory;if(!e)return;this.selected=t;for(let s=0;s<9;s++){let r=this.el.hotbar.children[s];if(!r)continue;let a=e.get(s);if(!a){r.className="slot empty"+(s===t?" on":""),r.innerHTML=`<span class="key">${s+1}</span>`;continue}let o=we(a.id),l=this.icons.get(a.id),c=o?.maxDur||0,h=a.dur,u=c&&h!=null?Math.max(0,h/c):1,d=u<.2?"crit":u<.5?"low":"";r.className="slot"+(s===t?" on":""),r.innerHTML=`<span class="key">${s+1}</span><div class="ico" style="background-image:url(${l?.url||""})"></div>`+(a.count>1?`<span class="count">${a.count}</span>`:"")+(c&&h!=null&&h<c?`<span class="dur ${d}"><i style="width:${Math.round(u*100)}%"></i></span>`:"")}let n=e.get(t);this.el.handMode.textContent=n?we(n.id)?.name||"":"\u7A7A\u624B"}buildHearts(){this.el.hearts.innerHTML="";for(let t=0;t<10;t++){let e=document.createElement("span");e.className="heart",this.el.hearts.appendChild(e)}this.setHealth(this.health,this.maxHealth)}buildHunger(){if(this.el.hunger){this.el.hunger.innerHTML="";for(let t=0;t<10;t++){let e=document.createElement("span");e.className="hunger-seg",this.el.hunger.appendChild(e)}}}setHunger(t,e=20){if(!this.el.hunger)return;let n=[...this.el.hunger.children];for(let s=0;s<n.length;s++){let r=t-s*2;n[s].className="hunger-seg"+(r>=2?" full":r>=1?" half":"")}this.el.hungerText&&(this.el.hungerText.textContent=`${Math.max(0,Math.ceil(t))} / ${e}`)}setHealth(t,e=this.maxHealth){this.health=t,this.maxHealth=e;let n=[...this.el.hearts.children];for(let s=0;s<n.length;s++){let r=t-s*2;n[s].className="heart"+(r>=2?" full":r>=1?" half":"")}this.el.hpText&&(this.el.hpText.textContent=`${Math.max(0,Math.ceil(t))} / ${e}`),document.body.classList.toggle("low-health",t>0&&t<=6)}hitMark(){let t=this.el.crosshair;t&&(t.classList.remove("hit"),t.offsetWidth,t.classList.add("hit"),clearTimeout(this._hitTimer),this._hitTimer=setTimeout(()=>t.classList.remove("hit"),150))}showInventory(){this.el.inventory.classList.remove("hidden")}hideInventory(){this.el.inventory.classList.add("hidden")}showDeath(){this.el.death.classList.remove("hidden")}hideDeath(){this.el.death.classList.add("hidden")}flashHurt(){this.el.hurt.classList.add("on"),clearTimeout(this._hurtTimer),this._hurtTimer=setTimeout(()=>this.el.hurt.classList.remove("on"),170)}bind(){let t=this.settings;this.el.play.addEventListener("click",()=>this.cb.onPlay?.()),this.el.resume.addEventListener("click",()=>this.cb.onResume?.()),this.el.respawn.addEventListener("click",()=>this.cb.onRespawn?.()),this.el.title.addEventListener("click",()=>this.cb.onTitle?.()),this.el.renew?.addEventListener("click",()=>this.cb.onRenew?.()),this.el.revive?.addEventListener("click",()=>this.cb.onRespawn?.());for(let s of[this.el.segMode,this.el.segMode2])s&&[...s.querySelectorAll("button")].forEach(r=>{r.addEventListener("click",()=>{let a=r.dataset.mode==="creative"?"creative":"survival";this.setMode(a),this.cb.onMode?.(a)})});let e=s=>{t.distance=s,this.syncRange(this.el.distance,s,this.el.valDistance,r=>`${r} \u533A\u5757`),this.syncRange(this.el.distance2,s,this.el.valDistance2,r=>`${r} \u533A\u5757`),this.cb.onDistance?.(s),this.saveSettings()};this.el.distance.addEventListener("input",s=>e(Number(s.target.value))),this.el.distance2.addEventListener("input",s=>e(Number(s.target.value)));let n=s=>{t.time=s,this.syncRange(this.el.time,s,this.el.valTime,r=>this.timeText(r)),this.syncRange(this.el.time2,s,this.el.valTime2,r=>this.timeText(r)),this.setTimeLabel(s),this.cb.onTime?.(s),this.saveSettings()};this.el.time.addEventListener("input",s=>n(Number(s.target.value))),this.el.time2.addEventListener("input",s=>n(Number(s.target.value))),this.el.fov.addEventListener("input",s=>{t.fov=Number(s.target.value),this.syncRange(this.el.fov,t.fov,this.el.valFov,r=>`${r}\xB0`),this.cb.onFov?.(t.fov),this.saveSettings()}),this.el.sens.addEventListener("input",s=>{t.sensitivity=Number(s.target.value),this.syncRange(this.el.sens,t.sensitivity,this.el.valSens,r=>Number(r).toFixed(2)),this.cb.onSensitivity?.(t.sensitivity),this.saveSettings()}),this.el.cycle.addEventListener("change",s=>{t.cycle=s.target.checked,this.saveSettings(),this.cb.onToggle?.("cycle",t.cycle)}),this.el.cloud.addEventListener("change",s=>{t.clouds=s.target.checked,this.saveSettings(),this.cb.onToggle?.("clouds",t.clouds)}),this.el.weatherSwitch?.addEventListener("change",s=>{t.weather=s.target.checked,this.saveSettings(),this.cb.onToggle?.("weather",t.weather)}),this.el.water.addEventListener("change",s=>{t.water=s.target.checked,this.saveSettings(),this.cb.onToggle?.("water",t.water)}),this.el.hand.addEventListener("change",s=>{t.hand=s.target.checked,this.saveSettings(),this.cb.onToggle?.("hand",t.hand)}),this.el.audio?.addEventListener("change",s=>{t.audio=s.target.checked,this.saveSettings(),this.cb.onToggle?.("audio",t.audio)}),this.el.save?.addEventListener("change",s=>{t.save=s.target.checked,this.saveSettings(),this.cb.onToggle?.("save",t.save)});for(let s of[this.el.segQuality,this.el.segQuality2])s&&[...s.querySelectorAll("button")].forEach(r=>{r.addEventListener("click",()=>{t.quality=Number(r.dataset.q),this.applyQualityButtons(t.quality),this.el.statsQuality.textContent=Zn[t.quality].name,this.cb.onQuality?.(t.quality),this.saveSettings()})})}timeText(t){let e=t*24*60,n=Math.floor(e/60)%24,s=Math.floor(e%60),r=String(n).padStart(2,"0"),a=String(s).padStart(2,"0"),o="\u591C\u665A";return t>.22&&t<.31?o="\u6E05\u6668":t>=.31&&t<.68?o="\u767D\u663C":t>=.68&&t<.79&&(o="\u9EC4\u660F"),`${o} ${r}:${a}`}clockText(t){let e=t*24*60,n=Math.floor(e/60)%24,s=Math.floor(e%60);return`${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}`}setTimeLabel(t){let e=this.timeText(t);this.el.valTime&&(this.el.valTime.textContent=e),this.el.valTime2&&(this.el.valTime2.textContent=this.clockText(t)),this.el.statsClock.textContent=this.timeText(t).split(" ")[0]+" "+this.clockText(t),this.el.pauseClock.textContent=this.clockText(t)}setLoading(t,e){let n=Math.round(Math.max(0,Math.min(1,t))*100);this.el.loadingFill.style.width=`${n}%`,this.el.loadingPct.textContent=`${n}%`,e&&(this.el.loadingText.textContent=e)}finishLoading(){this.el.loading.classList.add("fade-out"),setTimeout(()=>this.el.loading.classList.add("hidden"),950)}showStart(){this.el.start.classList.remove("hidden")}hideStart(){this.el.start.classList.add("hidden")}showPause(){this.el.pause.classList.remove("hidden")}hidePause(){this.el.pause.classList.add("hidden")}showHUD(t){this.el.hud.classList.toggle("hidden",!t)}updateStats({fps:t,x:e,y:n,z:s,biome:r,weather:a,chunks:o}){this.el.statsFps.textContent=`${t} FPS`,this.el.statsPos.textContent=`${e} / ${n} / ${s}`,r!==void 0&&(this.el.statsBiome.textContent=r),a!==void 0&&this.el.statsWeather&&(this.el.statsWeather.textContent=a),this.el.statsChunks.textContent=`${o}`,this.el.statsQuality.textContent=Zn[this.settings.quality].name}setSelected(t){this.renderHotbar(t);let e=this.inventory?.get(t),n=e?we(e.id)?.name||"":"\u7A7A\u624B";this.showBlockName(n,!0)}showBlockName(t,e=!0){this.el.blockName.textContent=t,this.el.blockName.classList.add("show"),this.blockNameTimer=e?2.2:0}setBreak(t,e){this.el.breakRing.classList.toggle("active",e),this.el.breakRing.style.setProperty("--p",String(t))}setTargetLabel(t){if(!t){this.el.selectionLabel.style.opacity="0";return}this.el.selectionLabel.textContent=t,this.el.selectionLabel.style.opacity="1"}toast(t,e=2200){this.el.toast.textContent=t,this.el.toast.classList.add("show"),this.toastTimer=e/1e3}toggleTip(){this.el.tip.classList.toggle("hide")}update(t){this.toastTimer>0&&(this.toastTimer-=t,this.toastTimer<=0&&this.el.toast.classList.remove("show")),this.blockNameTimer>0&&(this.blockNameTimer-=t,this.blockNameTimer<=0&&this.el.blockName.classList.remove("show"))}fadeOut(t){this.el.fade.classList.add("on"),setTimeout(t,550)}fadeIn(){this.el.fade.classList.remove("on")}};var Ia=1.8,mn=.3,Ad=1.64,Da=class{constructor(){this.keys=new Set,this.locked=!1,this.mouseLeft=!1,this.mouseRight=!1,this.sensitivity=1,this.onKeyDown=null,this.onWheel=null,this.onLockChange=null,this.onMouseMove=null,this.bind()}bind(){document.addEventListener("keydown",t=>{t.repeat||(this.keys.add(t.code),this.onKeyDown&&this.onKeyDown(t.code,t))}),document.addEventListener("keyup",t=>this.keys.delete(t.code)),document.addEventListener("mousemove",t=>{this.locked&&this.onMouseMove&&this.onMouseMove(t.movementX||0,t.movementY||0)}),document.addEventListener("mousedown",t=>{this.locked&&(t.button===0&&(this.mouseLeft=!0),t.button===2&&(this.mouseRight=!0))}),document.addEventListener("mouseup",t=>{t.button===0&&(this.mouseLeft=!1),t.button===2&&(this.mouseRight=!1)}),document.addEventListener("contextmenu",t=>t.preventDefault()),document.addEventListener("wheel",t=>{this.locked&&this.onWheel&&this.onWheel(Math.sign(t.deltaY))},{passive:!0}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement!==null,this.locked||(this.mouseLeft=!1,this.mouseRight=!1),this.onLockChange&&this.onLockChange(this.locked)}),window.addEventListener("blur",()=>{this.keys.clear(),this.mouseLeft=!1,this.mouseRight=!1})}down(t){return this.keys.has(t)}},Ua=class{constructor(t){this.world=t,this.position=new I(0,60,0),this.velocity=new I,this.yaw=0,this.pitch=-.05,this.flying=!1,this.onGround=!1,this.inWater=!1,this.walkDistance=0,this.bob=0,this.fallStart=null,this.pendingFallDamage=0,this.stepDistance=0}setPosition(t,e,n){this.position.set(t,e,n),this.velocity.set(0,0,0)}eyePosition(t=new I){return t.set(this.position.x,this.position.y+Ad+this.bob*.06,this.position.z)}forwardVector(t=new I){let e=Math.cos(this.pitch);return t.set(-Math.sin(this.yaw)*e,Math.sin(this.pitch),-Math.cos(this.yaw)*e),t}update(t,e){let n=this.world,s=n.getBlock(Math.floor(this.position.x),Math.floor(this.position.y+.25),Math.floor(this.position.z))===bn,r=n.getBlock(Math.floor(this.position.x),Math.floor(this.position.y+Ad),Math.floor(this.position.z))===bn;this.inWater=s||r;let a=(e.down("KeyW")?1:0)-(e.down("KeyS")?1:0),o=(e.down("KeyD")?1:0)-(e.down("KeyA")?1:0),l=Math.sin(this.yaw),c=Math.cos(this.yaw),h=-l*a+c*o,u=-c*a-l*o,d=Math.hypot(h,u);d>0&&(h/=d,u/=d);let f=e.down("ShiftLeft")||e.down("ShiftRight"),g=e.down("Space"),_=e.down("ControlLeft")||e.down("ControlRight");if(this.flying){let v=f?18:11;this.velocity.x=h*v,this.velocity.z=u*v;let y=0;g&&(y+=v*.8),_&&(y-=v*.8),this.velocity.y=y}else{let v=f?6.6:4.5;_&&(v*=.55),this.velocity.x=h*v,this.velocity.z=u*v,this.inWater?(this.velocity.y-=8*t,g&&(this.velocity.y=Math.max(this.velocity.y,4.2)),this.velocity.y=Math.max(this.velocity.y,-4),_&&(this.velocity.y=Math.min(this.velocity.y,-2.5))):(this.velocity.y-=30*t,g&&this.onGround&&(this.velocity.y=8.6,this.onGround=!1))}let m=this.onGround;this.onGround=!1,this.moveAxis(1,this.velocity.y*t,n),this.moveAxis(0,this.velocity.x*t,n),this.moveAxis(2,this.velocity.z*t,n);let p=Math.hypot(this.velocity.x,this.velocity.z);if(this.onGround&&!this.flying&&(this.walkDistance+=p*t),(this.flying||this.inWater)&&(this.walkDistance=0),m&&!this.onGround&&this.velocity.y<-8?this.landImpact=Math.min(1,-this.velocity.y/18):this.landImpact=(this.landImpact||0)*.8,this.flying||this.inWater)this.fallStart=null;else if(this.onGround){if(this.fallStart!=null){let v=this.fallStart-this.position.y;v>3.2&&(this.pendingFallDamage=Math.max(this.pendingFallDamage,(v-3.2)*1.5))}this.fallStart=this.position.y}else this.fallStart==null&&(this.fallStart=this.position.y);this.position.y<-20&&(this.position.y=80,this.velocity.set(0,0,0),this.fallStart=null,this.pendingFallDamage=0)}moveAxis(t,e,n){if(Math.abs(e)<1e-8)return;this.position.setComponent(t,this.position.getComponent(t)+e);let s=this.position.x-mn,r=this.position.x+mn,a=this.position.y,o=this.position.y+Ia,l=this.position.z-mn,c=this.position.z+mn,h=Math.floor(s+1e-5),u=Math.floor(r-1e-5),d=Math.floor(a+1e-5),f=Math.floor(o-1e-5),g=Math.floor(l+1e-5),_=Math.floor(c-1e-5),m=null;for(let p=d;p<=f;p++)if(!(p<0||p>=se))for(let v=g;v<=_;v++)for(let y=h;y<=u;y++){let E=n.getBlock(y,p,v);E===0||E===bn||ye[E]?.solid&&(t===0?e>0?m=m===null?y-mn-1e-4:Math.min(m,y-mn-1e-4):m=m===null?y+1+mn+1e-4:Math.max(m,y+1+mn+1e-4):t===1?e>0?m=m===null?p-Ia-1e-4:Math.min(m,p-Ia-1e-4):m=m===null?p+1+1e-4:Math.max(m,p+1+1e-4):e>0?m=m===null?v-mn-1e-4:Math.min(m,v-mn-1e-4):m=m===null?v+1+mn+1e-4:Math.max(m,v+1+mn+1e-4))}m!==null&&(this.position.setComponent(t,m),t===1?(e<0&&(this.onGround=!0),this.velocity.y=0):this.velocity.setComponent(t,0))}intersectsBlock(t,e,n){let s=this.position.x-mn,r=this.position.x+mn,a=this.position.y,o=this.position.y+Ia,l=this.position.z-mn,c=this.position.z+mn;return t+1>s&&t<r&&e+1>a&&e<o&&n+1>l&&n<c}};function Rd(i,t,e,n=7){let s=Math.floor(t.x),r=Math.floor(t.y),a=Math.floor(t.z),o=e.x>0?1:-1,l=e.y>0?1:-1,c=e.z>0?1:-1,h=Math.abs(1/(e.x||1e-9)),u=Math.abs(1/(e.y||1e-9)),d=Math.abs(1/(e.z||1e-9)),f=(o>0?s+1-t.x:t.x-s)*h,g=(l>0?r+1-t.y:t.y-r)*u,_=(c>0?a+1-t.z:t.z-a)*d,m=[0,0,0],p=0;for(let v=0;v<512&&!(p>n);v++){let y=i.getBlock(s,r,a);if(y!==0&&y!==bn)return{x:s,y:r,z:a,id:y,normal:m.slice(),distance:p};f<g&&f<_?(s+=o,p=f,f+=h,m=[-o,0,0]):g<_?(r+=l,p=g,g+=u,m=[0,-l,0]):(a+=c,p=_,_+=d,m=[0,0,-c])}return null}var Na=class{constructor(t,e=180){let n=new Wn(1,1,1),s=new Nn({color:16777215,roughness:.92,metalness:0});this.mesh=new ia(n,s,e),this.mesh.frustumCulled=!1,this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.mesh.instanceMatrix.setUsage(ar),this.mesh.count=e,this.max=e,this.items=[];let r=new _e().makeScale(0,0,0),a=new dt(1,1,1);for(let o=0;o<e;o++)this.mesh.setMatrixAt(o,r),this.mesh.setColorAt(o,a);this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),t.add(this.mesh),this._m=new _e,this._q=new pi,this._e=new Qs,this._v=new I,this._s=new I}spawn(t,e,n,s,r=18){let a=new dt(s);for(let o=0;o<r;o++)this.items.length>=this.max&&this.items.shift(),this.items.push({pos:new I(t+.15+Math.random()*.7,e+.15+Math.random()*.7,n+.15+Math.random()*.7),vel:new I((Math.random()-.5)*4.2,1.6+Math.random()*3.2,(Math.random()-.5)*4.2),rot:new I(Math.random()*6,Math.random()*6,Math.random()*6),spin:new I((Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8),life:.7+Math.random()*.6,maxLife:1.3,size:.07+Math.random()*.08,color:a.clone().multiplyScalar(.8+Math.random()*.5)})}update(t){let e=this.items;for(let o=e.length-1;o>=0;o--){let l=e[o];if(l.life-=t,l.life<=0){e.splice(o,1);continue}l.vel.y-=15*t,l.pos.addScaledVector(l.vel,t),l.rot.addScaledVector(l.spin,t)}let n=this._m,s=this._q,r=this._e,a=this._s;for(let o=0;o<this.max;o++){let l=e[o];if(!l)n.makeScale(0,0,0);else{let c=Math.min(1,l.life*3),h=l.size*c;r.set(l.rot.x,l.rot.y,l.rot.z),s.setFromEuler(r),a.set(h,h,h),n.compose(l.pos,s,a),this.mesh.instanceColor&&this.mesh.setColorAt(o,l.color)}this.mesh.setMatrixAt(o,n)}this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}},_v=`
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
`,yv=`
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
`,ka=class{constructor(t,e,n=200,s=42){let r=new Float32Array(n*3),a=new Float32Array(n),o=new Float32Array(n),l=new Float32Array(n);for(let h=0;h<n;h++){let u=Math.random()<.45?1:0;r[h*3]=(Math.random()-.5)*s*2,r[h*3+1]=1+Math.random()*(u>.5?7:22),r[h*3+2]=(Math.random()-.5)*s*2,a[h]=Math.random(),o[h]=u>.5?1.4+Math.random()*2.4:.6+Math.random()*1.1,l[h]=u}let c=new Ne;c.setAttribute("position",new He(r,3)),c.setAttribute("aPhase",new He(a,1)),c.setAttribute("aSize",new He(o,1)),c.setAttribute("aKind",new He(l,1)),this.material=new ke({vertexShader:_v,fragmentShader:yv,uniforms:{uTime:{value:0},uPixelRatio:{value:1},uNight:{value:0},uOpacity:{value:.42},uDayColor:{value:new dt(1,.92,.75)},uNightColor:{value:new dt(.68,1,.42)}},transparent:!0,depthWrite:!1,blending:Yi}),this.points=new sr(c,this.material),this.points.position.set(e.x,e.y,e.z),this.points.frustumCulled=!1,t.add(this.points)}update(t,e,n){this.material.uniforms.uTime.value=t,this.material.uniforms.uNight.value=e,this.material.uniforms.uPixelRatio.value=n}};var Oa=class{constructor(t,e,n={}){this.inv=t,this.icons=e,this.cb=n,this.craft=new Array(9).fill(null),this.cursor=null,this.open=!1,this.hover=null,this.el={screen:document.getElementById("inventory-screen"),craftGrid:document.getElementById("craft-grid"),craftResult:document.getElementById("craft-result"),hint:document.getElementById("recipe-hint"),grid:document.getElementById("inv-grid"),hotbar:document.getElementById("inv-hotbar"),cursor:document.getElementById("cursor-item"),tooltip:document.getElementById("item-tooltip"),close:document.getElementById("inv-close"),recipeList:document.getElementById("recipe-list"),body:document.querySelector(".inv-body"),creativeGrid:document.getElementById("creative-grid")},this.mode="survival",this.build(),this.bind(),this.buildRecipes(),this.buildCreativePalette()}setMode(t){this.mode=t==="creative"?"creative":"survival",this.el.body&&this.el.body.classList.toggle("creative",this.mode==="creative"),this.open&&this.render()}buildCreativePalette(){if(this.el.creativeGrid){this.el.creativeGrid.innerHTML="";for(let t of Ed()){let e=this.icons.get(t),n=document.createElement("div");n.className="slot",n.dataset.item=String(t),n.innerHTML=`<div class="ico" style="background-image:url(${e?.url||""})"></div>`,this.el.creativeGrid.appendChild(n)}}}addCreative(t,e=!1){let n=we(t);if(!n)return;let s=e?1:Math.max(1,n.max),r=this.inv.add(t,s);this.changed(),this.el.hint.textContent=r>0?"\u80CC\u5305\u5DF2\u6EE1":`\u5DF2\u653E\u5165 ${n.name}${s>1?` \xD7 ${s}`:""}`}build(){let t=e=>{let n=document.createElement("div");return n.className="slot empty",Object.entries(e).forEach(([s,r])=>n.setAttribute(s,String(r))),n};this.el.grid.innerHTML="";for(let e=9;e<36;e++)this.el.grid.appendChild(t({"data-inv":e}));this.el.hotbar.innerHTML="";for(let e=0;e<9;e++)this.el.hotbar.appendChild(t({"data-inv":e}));this.el.craftGrid.innerHTML="";for(let e=0;e<9;e++)this.el.craftGrid.appendChild(t({"data-craft":e}));this.el.screen.addEventListener("mousemove",e=>{this.el.cursor.style.left=`${e.clientX}px`,this.el.cursor.style.top=`${e.clientY}px`,this.el.tooltip.style.left=`${e.clientX}px`,this.el.tooltip.style.top=`${e.clientY}px`}),this.el.screen.addEventListener("mousedown",e=>e.preventDefault())}bind(){this.el.close.addEventListener("click",()=>this.cb.onClose?.());let t=e=>{let n=e.target.closest(".slot");if(!n)return;if(e.preventDefault(),e.stopPropagation(),n===this.el.craftResult){this.takeResult(e.shiftKey);return}let s=n.getAttribute("data-inv"),r=n.getAttribute("data-craft"),a=s!=null?{type:"inv",index:Number(s)}:{type:"craft",index:Number(r)};this.clickSlot(a,e.button===2,e.shiftKey)};this.el.creativeGrid&&(this.el.creativeGrid.addEventListener("mousedown",e=>{let n=e.target.closest(".slot");n&&(e.preventDefault(),e.stopPropagation(),this.addCreative(Number(n.dataset.item),e.button===2))}),this.el.creativeGrid.addEventListener("contextmenu",e=>e.preventDefault()),this.el.creativeGrid.addEventListener("mouseover",e=>{let n=e.target.closest(".slot");n&&this.showTooltip(ne(Number(n.dataset.item),1))}),this.el.creativeGrid.addEventListener("mouseleave",()=>this.hideTooltip()));for(let e of[this.el.grid,this.el.hotbar,this.el.craftGrid,this.el.craftResult])e.addEventListener("mousedown",t),e.addEventListener("contextmenu",n=>n.preventDefault()),e.addEventListener("mouseover",n=>{let s=n.target.closest(".slot");if(!s)return;let r=s.getAttribute("data-inv"),a=s.getAttribute("data-craft"),o=null;s===this.el.craftResult?o=this.resultPreview():r!=null?o=this.inv.get(Number(r)):a!=null&&(o=this.craft[Number(a)]),this.showTooltip(o)}),e.addEventListener("mouseleave",()=>this.hideTooltip())}buildRecipes(){let t=this.el.recipeList;if(t){t.innerHTML="",this.recipeRows=[];for(let e of Pa){let n=we(e.out);if(!n)continue;let s=this.icons.get(e.out),r=document.createElement("button");r.type="button",r.className="recipe-item",r.innerHTML=`<div class="rico" style="background-image:url(${s?.url||""})"></div><div class="rtext"><b>${n.name}</b><span>${e.count>1?`\xD7 ${e.count}`:"\u5355\u4E2A"}</span></div>`,r.addEventListener("mousedown",a=>{a.preventDefault(),a.stopPropagation(),this.autoFill(e)}),t.appendChild(r),this.recipeRows.push({row:r,recipe:e})}}}resolveId(t,e){if(Array.isArray(t)){let n=t[0],s=-1;for(let r of t){let a=e.has(r)?e.get(r):this.inv.count(r);a>s&&(s=a,n=r)}return n}return t}plan(t){let e=new Map,n=[],s=new Map,r=a=>{let o=this.resolveId(a,s),l=s.has(o)?s.get(o):this.inv.count(o);return s.set(o,Math.max(0,l-1)),e.set(o,(e.get(o)||0)+1),o};return t.type==="shaped"?t.rows.forEach((a,o)=>{a.forEach((l,c)=>{l!=null&&n.push([o*3+c,r(l)])})}):t.ids.forEach((a,o)=>{n.push([o,r(a)])}),{needs:e,placements:n}}hasMaterials(t){let{needs:e}=this.plan(t);for(let[n,s]of e)if(this.inv.count(n)<s)return!1;return!0}autoFill(t){if(this.craft.some(r=>r)){this.el.hint.textContent="\u8BF7\u5148\u6E05\u7A7A\u5408\u6210\u683C\u4E2D\u7684\u7269\u54C1";return}let{needs:e,placements:n}=this.plan(t),s=[];for(let[r,a]of e){let o=this.inv.count(r);o<a&&s.push(`${we(r)?.name||"\u6750\u6599"} \xD7${a-o}`)}if(s.length){this.el.hint.textContent=`\u6750\u6599\u4E0D\u8DB3\uFF1A${s.join("\u3001")}`;return}for(let[r,a]of e)this.inv.remove(r,a);for(let[r,a]of n)this.craft[r]=ne(a,1);this.changed(),this.el.hint.textContent=`\u5DF2\u6446\u653E\uFF1A${we(t.out)?.name||"\u914D\u65B9"}`}refreshRecipes(){if(this.recipeRows)for(let{row:t,recipe:e}of this.recipeRows)t.classList.toggle("ready",this.hasMaterials(e))}getStack(t){return t.type==="inv"?this.inv.get(t.index):this.craft[t.index]}setStack(t,e){t.type==="inv"?this.inv.set(t.index,e):this.craft[t.index]=e}clickSlot(t,e,n){if(n){this.quickMove(t),this.changed();return}let s=this.getStack(t);if(e){if(this.cursor)if(s)s.id===this.cursor.id&&s.count<$r(s.id)&&(s.count+=1,this.cursor.count-=1,this.cursor.count<=0&&(this.cursor=null));else{let r={...this.cursor,count:1};this.cursor.count-=1,this.setStack(t,r),this.cursor.count<=0&&(this.cursor=null)}else if(s){let r=Math.ceil(s.count/2);this.cursor={...s,count:r},s.count-=r,s.count<=0&&this.setStack(t,null)}this.changed();return}if(!this.cursor)s&&(this.cursor=s,this.setStack(t,null));else if(!s)this.setStack(t,this.cursor),this.cursor=null;else if(s.id===this.cursor.id&&$r(s.id)>1){let r=$r(s.id),a=Math.min(r-s.count,this.cursor.count);if(a>0)s.count+=a,this.cursor.count-=a,this.cursor.count<=0&&(this.cursor=null);else{let o=this.cursor;this.cursor=s,this.setStack(t,o)}}else{let r=this.cursor;this.cursor=s,this.setStack(t,r)}this.changed()}quickMove(t){if(t.type==="craft"){let l=this.craft[t.index];if(!l)return;let c=this.inv.add(l.id,l.count,l.dur);this.craft[t.index]=c>0?{...l,count:c}:null;return}let e=this.inv.get(t.index);if(!e)return;let n=t.index<9,s=n?9:0,r=n?36:9,a=we(e.id),o=e.count;if(a.max>1)for(let l=s;l<r&&o>0;l++){let c=this.inv.get(l);if(c&&c.id===e.id&&c.count<a.max){let h=Math.min(a.max-c.count,o);c.count+=h,o-=h}}for(let l=s;l<r&&o>0;l++)if(!this.inv.get(l)){let c=Math.min(a.max,o);this.inv.set(l,ne(e.id,c,e.dur)),o-=c}o<=0?this.inv.set(t.index,null):e.count=o}resultPreview(){let t=Bc(this.craft);return t?ne(t.out,t.count):null}consumeCraft(){for(let t=0;t<9;t++){let e=this.craft[t];e&&(e.count-=1,e.count<=0&&(this.craft[t]=null))}}takeResult(t){let e=Bc(this.craft);if(!e)return;let n=0,s=t?64:1;for(;n<s;){let r=this.resultPreview();if(!r||this.cursor&&(this.cursor.id!==r.id||this.cursor.count+r.count>$r(r.id))||(this.cursor?this.cursor.count+=r.count:this.cursor=r,this.consumeCraft(),n++,!t))break}n>0&&this.cb.onCraft?.(e.out,e.count*n),this.changed()}changed(){this.render(),this.cb.onChange?.()}renderStack(t,e){if(!e){t.className="slot empty",t.innerHTML="";return}let n=we(e.id),s=this.icons.get(e.id),r=n?.maxDur||0,a=r&&e.dur!=null?Math.max(0,e.dur/r):1,o=a<.2?"crit":a<.5?"low":"";t.className="slot",t.innerHTML=`<div class="ico" style="background-image:url(${s?.url||""})"></div>`+(e.count>1?`<span class="count">${e.count}</span>`:"")+(r&&e.dur!=null&&e.dur<r?`<span class="dur ${o}"><i style="width:${Math.round(a*100)}%"></i></span>`:"")}render(){for(let e=0;e<9;e++){let n=this.el.hotbar.children[e],s=this.el.grid.children[e];this.renderStack(n,this.inv.get(e)),this.renderStack(s,this.inv.get(e+9))}for(let e=9;e<27;e++)this.renderStack(this.el.grid.children[e],this.inv.get(e+9));for(let e=0;e<9;e++)this.renderStack(this.el.craftGrid.children[e],this.craft[e]);let t=this.resultPreview();if(this.renderStack(this.el.craftResult,t),this.el.craftResult.classList.add("result"),this.el.craftResult.classList.toggle("ready",!!t),this.el.hint.textContent=t?`${we(t.id)?.name||"\u7269\u54C1"} \xD7 ${t.count}`:"\u628A\u6750\u6599\u6446\u8FDB\u5DE6\u4FA7\u683C\u5B50",this.refreshRecipes(),this.cursor){let e=this.icons.get(this.cursor.id);this.el.cursor.classList.add("show"),this.el.cursor.style.backgroundImage=`url(${e?.url||""})`,this.el.cursor.innerHTML=this.cursor.count>1?`<span class="count">${this.cursor.count}</span>`:""}else this.el.cursor.classList.remove("show"),this.el.cursor.innerHTML=""}showTooltip(t){if(!t){this.hideTooltip();return}let e=we(t.id);if(!e)return;let n="";e.tool?n=`\u653B\u51FB ${e.damage} \xB7 \u8010\u4E45 ${t.dur??e.maxDur}/${e.maxDur}`:e.food?n=`\u98DF\u7528\u56DE\u590D ${e.food/2} \u9897\u5FC3`:e.isBlock?n="\u65B9\u5757 \xB7 \u53EF\u653E\u7F6E":n="\u6750\u6599",this.el.tooltip.innerHTML=`${e.name}<small>${n}</small>`,this.el.tooltip.classList.add("show")}hideTooltip(){this.el.tooltip.classList.remove("show")}show(){this.open=!0,this.el.screen.classList.remove("hidden"),this.render()}hide(){this.open=!1,this.el.screen.classList.add("hidden"),this.hideTooltip()}collectLeftovers(){let t=[],e=n=>{if(!n)return;let s=this.inv.add(n.id,n.count,n.dur);s>0&&t.push({...n,count:s})};for(let n=0;n<9;n++)e(this.craft[n]),this.craft[n]=null;return e(this.cursor),this.cursor=null,this.render(),t}};var Fa=class{constructor(){this.ctx=null,this.master=null,this.enabled=!0,this.noiseBuffer=null,this.lastStep=0}ensure(){if(!this.enabled)return null;if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return null;try{this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=.28,this.master.connect(this.ctx.destination)}catch{return null}}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}setEnabled(t){this.enabled=t,!t&&this.ctx&&this.ctx.suspend().catch(()=>{}),t&&this.ensure()}noiseBufferFor(t){if(this.noiseBuffer)return this.noiseBuffer;let e=Math.floor(t.sampleRate*.5),n=t.createBuffer(1,e,t.sampleRate),s=n.getChannelData(0);for(let r=0;r<e;r++)s[r]=Math.random()*2-1;return this.noiseBuffer=n,n}noise({dur:t=.12,freq:e=520,q:n=1.1,gain:s=.2,type:r="bandpass",slide:a=0}={}){let o=this.ensure();if(!o)return;let l=o.createBufferSource();l.buffer=this.noiseBufferFor(o),l.playbackRate.value=1;let c=o.createBiquadFilter();c.type=r,c.frequency.setValueAtTime(e,o.currentTime),a&&c.frequency.exponentialRampToValueAtTime(Math.max(60,e+a),o.currentTime+t),c.Q.value=n;let h=o.createGain();h.gain.setValueAtTime(s,o.currentTime),h.gain.exponentialRampToValueAtTime(8e-4,o.currentTime+t),l.connect(c),c.connect(h),h.connect(this.master),l.start(),l.stop(o.currentTime+t+.02)}tone({freq:t=440,dur:e=.12,gain:n=.12,type:s="sine",to:r=null,delay:a=0}={}){let o=this.ensure();if(!o)return;let l=o.currentTime+a,c=o.createOscillator();c.type=s,c.frequency.setValueAtTime(t,l),r&&c.frequency.exponentialRampToValueAtTime(Math.max(30,r),l+e);let h=o.createGain();h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(n,l+.012),h.gain.exponentialRampToValueAtTime(8e-4,l+e),c.connect(h),h.connect(this.master),c.start(l),c.stop(l+e+.02)}step(){if(!this.enabled)return;let t=performance.now();t-this.lastStep<300||(this.lastStep=t,this.noise({dur:.075,freq:380+Math.random()*160,q:.9,gain:.1}))}breakBlock(){this.noise({dur:.18,freq:620,q:.8,gain:.24,slide:-320}),this.tone({freq:130,to:70,dur:.1,gain:.07,type:"triangle"})}place(){this.noise({dur:.08,freq:420,q:1.4,gain:.16}),this.tone({freq:220,to:140,dur:.08,gain:.05,type:"triangle"})}pickup(){this.tone({freq:760,to:1040,dur:.09,gain:.06,type:"triangle"})}craft(){this.tone({freq:520,dur:.09,gain:.06,type:"triangle"}),this.tone({freq:780,dur:.1,gain:.05,type:"triangle",delay:.06})}hurt(){this.tone({freq:260,to:90,dur:.28,gain:.16,type:"sawtooth"}),this.noise({dur:.14,freq:300,gain:.1})}hit(){this.noise({dur:.06,freq:900,q:1.6,gain:.14})}mobHurt(){this.tone({freq:190,to:120,dur:.16,gain:.1,type:"square"})}eat(){this.noise({dur:.12,freq:520,q:2.2,gain:.12}),this.noise({dur:.12,freq:380,q:2.2,gain:.1})}zombie(){this.tone({freq:96,to:62,dur:.7,gain:.075,type:"sawtooth"}),this.noise({dur:.5,freq:180,q:1.6,gain:.05})}splash(){this.noise({dur:.3,freq:700,q:.6,gain:.14,slide:-400})}setRain(t){let e=Math.max(0,Math.min(1,t))*.11,n=this.ensure();if(n&&!(Math.abs(e-(this._rainLevel||0))<.006)){if(this._rainLevel=e,!this.rainNodes){let s=n.createBufferSource();s.buffer=this.noiseBufferFor(n),s.loop=!0;let r=n.createBiquadFilter();r.type="highpass",r.frequency.value=460;let a=n.createBiquadFilter();a.type="lowpass",a.frequency.value=2600;let o=n.createGain();o.gain.value=0,s.connect(r),r.connect(a),a.connect(o),o.connect(this.master),s.start(),this.rainNodes={src:s,gain:o}}this.rainNodes.gain.gain.setTargetAtTime(e,n.currentTime,.5)}}explosion(){this.noise({dur:.9,freq:340,q:.6,gain:.34,slide:-260,type:"lowpass"}),this.tone({freq:70,to:26,dur:.7,gain:.22,type:"sine"}),this.noise({dur:.24,freq:1600,q:.8,gain:.12,slide:-900})}thunder(){this.noise({dur:2.2,freq:190,q:.5,gain:.3,type:"lowpass"}),this.tone({freq:62,to:30,dur:1.8,gain:.1,type:"sine"}),this.noise({dur:.35,freq:900,q:.7,gain:.1,slide:-600})}};var vv=new I(0,0,1),xv=new I,Cd={pig:{hp:10,speed:1.5,height:1,hostile:!1,damage:0,body:14654112,accent:13601424,drop:P.porkchop,dropCount:2},sheep:{hp:12,speed:1.4,height:1.15,hostile:!1,damage:0,body:15527922,accent:13620441,drop:ve(33),dropCount:1},cow:{hp:14,speed:1.25,height:1.4,hostile:!1,damage:0,body:7166536,accent:4996656,drop:P.beef,dropCount:2},chicken:{hp:6,speed:1.7,height:.72,hostile:!1,damage:0,body:16118505,accent:14459962,drop:P.chicken,dropCount:1,drop2:P.feather},rabbit:{hp:6,speed:1.85,height:.8,hostile:!1,damage:0,body:12165508,accent:9270620,drop:P.rabbit,dropCount:1},fox:{hp:8,speed:2.75,height:.85,hostile:!1,damage:0,skittish:!0,body:13926716,accent:4862758,drop:P.rabbit,dropCount:1},bat:{hp:4,speed:3.1,height:.5,hostile:!1,damage:0,flyer:!0,body:3813944,accent:2367268,drop:null},wolf:{hp:16,speed:2.65,height:1,hostile:!0,damage:2,pack:!0,body:9080212,accent:6119784,drop:P.bone,dropCount:1},creeper:{hp:16,speed:1.75,height:1.7,hostile:!0,damage:0,exploder:!0,body:6134872,accent:4487745,drop:ve(15),dropCount:1},zombie:{hp:20,speed:2.35,height:1.95,hostile:!0,damage:2,body:5077578,accent:3429426,drop:P.coal,dropCount:1},skeleton:{hp:18,speed:1.95,height:1.92,hostile:!0,ranged:!0,damage:3,body:14672858,accent:11844786,drop:P.coal,dropCount:1,drop2:P.bone,drop2Count:2},spider:{hp:14,speed:3.05,height:.95,hostile:!0,damage:2,leaper:!0,body:3881284,accent:2433835,drop:P.coal,dropCount:1,drop2:P.string,drop2Count:2}};function tt(i,t,e,n,s,r,a,o=.92){let l=new Wn(i,t,e),c=new Nn({color:n,roughness:o,metalness:0}),h=new pe(l,c);return h.position.set(s,r,a),h.castShadow=!0,h.receiveShadow=!0,h}function Mv(i){let t=Cd[i],e=new Vn,n=[],s=[],r=[];if(i==="pig"){e.add(tt(.86,.62,1.15,t.body,0,.72,0)),e.add(tt(.56,.5,.52,t.body,0,.82,.78)),e.add(tt(.3,.2,.16,14258069,0,.78,1.08)),e.add(tt(.1,.1,.05,5978684,-.16,.92,1.04)),e.add(tt(.1,.1,.05,5978684,.16,.92,1.04)),e.add(tt(.08,.08,.05,2891552,-.18,1.04,1.03)),e.add(tt(.08,.08,.05,2891552,.18,1.04,1.03));for(let[a,o]of[[-.28,.36],[.28,.36],[-.28,-.36],[.28,-.36]])n.push(tt(.19,.5,.19,t.accent,a,.25,o))}else if(i==="sheep"){e.add(tt(.94,.78,1.18,t.body,0,.82,0,1)),e.add(tt(.88,.2,1.1,16054008,0,1.05,0,1)),e.add(tt(.5,.5,.55,3947062,0,.92,.78)),e.add(tt(.14,.12,.05,2105117,-.14,.98,1.04)),e.add(tt(.14,.12,.05,2105117,.14,.98,1.04)),e.add(tt(.52,.18,.5,15001835,0,1.22,.2));for(let[a,o]of[[-.28,.36],[.28,.36],[-.28,-.36],[.28,-.36]])n.push(tt(.18,.5,.18,4867905,a,.25,o))}else if(i==="cow"){e.add(tt(.94,.78,1.5,t.body,0,.86,0)),e.add(tt(.62,.56,.54,t.body,0,.98,1)),e.add(tt(.3,.18,.22,13086107,0,1.16,1.22)),e.add(tt(.09,.09,.04,2366488,-.18,1.06,1.28)),e.add(tt(.09,.09,.04,2366488,.18,1.06,1.28)),e.add(tt(.1,.1,.28,15131349,-.3,1.24,1)),e.add(tt(.1,.1,.28,15131349,.3,1.24,1)),e.add(tt(.66,.62,.4,5719606,-.36,.92,-.2)),e.add(tt(.4,.18,.5,4141607,.2,1.2,-.3));for(let[a,o]of[[-.3,.5],[.3,.5],[-.3,-.5],[.3,-.5]])n.push(tt(.2,.52,.2,t.accent,a,.26,o))}else if(i==="chicken")e.add(tt(.44,.42,.52,t.body,0,.44,0,1)),e.add(tt(.3,.3,.3,t.body,0,.68,.28)),e.add(tt(.12,.09,.16,14459962,0,.66,.48)),e.add(tt(.07,.07,.03,2366488,-.08,.73,.43)),e.add(tt(.07,.07,.03,2366488,.08,.73,.43)),e.add(tt(.16,.2,.1,13777199,0,.84,.26)),e.add(tt(.06,.24,.4,15131349,-.25,.48,.02)),e.add(tt(.06,.24,.4,15131349,.25,.48,.02)),n.push(tt(.06,.24,.06,14459962,-.12,.12,.02)),n.push(tt(.06,.24,.06,14459962,.12,.12,.02));else if(i==="rabbit"){e.add(tt(.36,.32,.56,t.body,0,.3,0,1)),e.add(tt(.3,.28,.3,t.body,0,.44,.38,1)),e.add(tt(.09,.3,.07,t.body,-.09,.72,.3,1)),e.add(tt(.09,.3,.07,t.body,.09,.72,.3,1)),e.add(tt(.07,.1,.03,14260890,-.09,.76,.27,1)),e.add(tt(.07,.1,.03,14260890,.09,.76,.27,1)),e.add(tt(.05,.05,.03,2760736,-.08,.5,.53)),e.add(tt(.05,.05,.03,2760736,.08,.5,.53)),e.add(tt(.1,.08,.06,13281696,0,.42,.55)),e.add(tt(.12,.12,.1,15262424,0,.36,-.3,1));for(let[a,o]of[[-.12,.18],[.12,.18],[-.12,-.18],[.12,-.18]])n.push(tt(.1,.17,.1,t.accent,a,.085,o))}else if(i==="fox"){e.add(tt(.7,.44,1,t.body,0,.52,-.05,.95)),e.add(tt(.34,.3,.22,15787222,0,.48,.46,.95)),e.add(tt(.44,.38,.42,t.body,0,.68,.58,.95)),e.add(tt(.24,.16,.26,15325380,0,.62,.86,.95)),e.add(tt(.09,.07,.05,2366488,0,.64,.99)),e.add(tt(.08,.08,.03,2366488,-.14,.76,.78)),e.add(tt(.08,.08,.03,2366488,.14,.76,.78)),e.add(tt(.13,.22,.07,5913122,-.14,.94,.56)),e.add(tt(.13,.22,.07,5913122,.14,.94,.56)),e.add(tt(.24,.24,.6,t.body,0,.58,-.78,.95)),e.add(tt(.2,.2,.2,15787222,0,.58,-1.1,.95));for(let[a,o]of[[-.2,.3],[.2,.3],[-.2,-.34],[.2,-.34]])n.push(tt(.14,.34,.14,t.accent,a,.17,o))}else if(i==="wolf"){e.add(tt(.52,.5,1.1,t.body,0,.66,0,.95)),e.add(tt(.46,.44,.5,t.body,0,.82,.66,.95)),e.add(tt(.28,.24,.34,t.accent,0,.74,.98,.95)),e.add(tt(.1,.08,.05,2039068,0,.76,1.16)),e.add(tt(.08,.08,.03,14209990,-.13,.9,.82)),e.add(tt(.08,.08,.03,14209990,.13,.9,.82)),e.add(tt(.1,.16,.06,t.accent,-.14,1.06,.62)),e.add(tt(.1,.16,.06,t.accent,.14,1.06,.62)),e.add(tt(.16,.16,.5,t.accent,0,.74,-.72,.95));for(let[a,o]of[[-.17,.34],[.17,.34],[-.17,-.34],[.17,-.34]])n.push(tt(.12,.42,.12,t.accent,a,.21,o))}else if(i==="creeper"){e.add(tt(.56,.85,.34,t.body,0,.72,0,1)),e.add(tt(.5,.5,.5,t.body,0,1.36,0,1)),e.add(tt(.14,.14,.03,1911325,-.14,1.45,.26)),e.add(tt(.14,.14,.03,1911325,.14,1.45,.26)),e.add(tt(.16,.22,.03,1911325,0,1.28,.26)),e.add(tt(.2,.08,.03,1911325,0,1.2,.26));for(let[a,o]of[[-.16,.16],[.16,.16],[-.16,-.16],[.16,-.16]])n.push(tt(.2,.3,.2,t.accent,a,.15,o))}else if(i==="bat"){e.add(tt(.26,.22,.34,t.body,0,.36,0,1)),e.add(tt(.2,.18,.18,t.accent,0,.4,.22,1)),e.add(tt(.06,.12,.05,t.accent,-.06,.54,.2,1)),e.add(tt(.06,.12,.05,t.accent,.06,.54,.2,1)),e.add(tt(.04,.04,.02,13650506,-.05,.42,.31)),e.add(tt(.04,.04,.02,13650506,.05,.42,.31));for(let a of[-1,1]){let o=tt(.5,.02,.28,5917266,a*.36,.4,-.02,1);r.push(o),e.add(o)}}else if(i==="spider"){e.add(tt(.72,.52,.9,t.body,0,.56,-.1)),e.add(tt(.46,.42,.46,t.accent,0,.58,.5)),e.add(tt(.1,.08,.04,13650506,-.13,.66,.73)),e.add(tt(.1,.08,.04,13650506,.13,.66,.73));for(let a=0;a<4;a++){let o=.32-a*.2;for(let l of[-1,1]){let c=tt(.5,.08,.08,2894387,l*.55,.42,o);c.rotation.z=l*(.5+a*.12),e.add(c)}}}else if(i==="skeleton"){e.add(tt(.5,.72,.3,t.body,0,1.14,0)),e.add(tt(.46,.46,.46,t.accent,0,1.66,0)),e.add(tt(.13,.1,.04,1449239,-.12,1.72,.24)),e.add(tt(.13,.1,.04,1449239,.12,1.72,.24));for(let o of[-.32,.32]){let l=tt(.13,.62,.13,t.body,o,1.38,.26);l.rotation.x=-1.3,s.push(l),e.add(l)}for(let o of[-.15,.15])n.push(tt(.16,.66,.16,t.accent,o,.34,0));let a=tt(.06,.5,.06,8017448,.34,1.2,.62);a.rotation.z=.5,e.add(a),e.add(tt(.02,.46,.02,14209730,.2,1.2,.62))}else if(i==="zombie"){e.add(tt(.58,.72,.32,4156314,0,1.16,0)),e.add(tt(.5,.5,.5,t.body,0,1.7,0)),e.add(tt(.12,.1,.04,1845784,-.13,1.76,.26)),e.add(tt(.12,.1,.04,1845784,.13,1.76,.26));for(let a of[-.36,.36]){let o=tt(.17,.62,.17,t.accent,a,1.42,.28);o.rotation.x=-1.35,s.push(o),e.add(o)}for(let a of[-.16,.16])n.push(tt(.2,.66,.2,3099762,a,.35,0))}return n.forEach(a=>e.add(a)),{group:e,legs:n,arms:s,wings:r}}var zc=class{constructor(t,e,n,s,r,a){this.scene=t,this.world=e,this.type=n,this.def=Cd[n],this.hp=this.def.hp,this.maxHp=this.def.hp,this.position=new I(s,r,a),this.velocity=new I,this.yaw=Math.random()*Math.PI*2,this.targetYaw=this.yaw,this.walkPhase=Math.random()*10,this.wanderTimer=1+Math.random()*3,this.attackTimer=0,this.hurtTimer=0,this.soundTimer=2+Math.random()*6,this.shootTimer=1.2+Math.random(),this.jumpTimer=0,this.pendingDamage=0,this.wantShoot=!1,this.onGround=!1,this.fuse=0,this.dead=!1;let o=Mv(n);this.group=o.group,this.legs=o.legs,this.arms=o.arms,this.wings=o.wings||[],this.anchor=this.position.clone(),this.group.position.copy(this.position),this.group.rotation.y=this.yaw,t.add(this.group)}tryMove(t,e){if(Math.abs(e)<1e-6)return!1;let n=this.position,s=t===0?n.x+e:n.x,r=t===2?n.z+e:n.z,a=.34,o=Math.floor(n.y+.2),l=Math.floor(n.y+this.def.height-.2);for(let c of[o,l])if(Vr(this.world.getBlock(Math.floor(s-a),c,Math.floor(r-a)))||Vr(this.world.getBlock(Math.floor(s+a),c,Math.floor(r-a)))||Vr(this.world.getBlock(Math.floor(s-a),c,Math.floor(r+a)))||Vr(this.world.getBlock(Math.floor(s+a),c,Math.floor(r+a))))return!1;return n.setComponent(t,n.getComponent(t)+e),!0}updateFlyer(t,e,n,s,r){let a=performance.now()*.001,o=this.position,l,c,h;if(n<6.5)l=o.x-s/(n||1)*10,h=o.z-r/(n||1)*10,c=o.y+2.4;else{let v=a*.7+this.walkPhase;l=this.anchor.x+Math.cos(v)*4.2,h=this.anchor.z+Math.sin(v)*4.2,c=this.anchor.y+1.4+Math.sin(a*1.6+this.walkPhase)*1.4}let u=l-o.x,d=c-o.y,f=h-o.z,g=Math.hypot(u,d,f)||1,_=this.def.speed;o.x+=u/g*_*t,o.y+=d/g*_*t,o.z+=f/g*_*t;let m=this.world.getGroundY(Math.floor(o.x),Math.floor(o.z));m>=0&&o.y<m+1.1&&m-o.y<4&&(o.y=m+1.1),Math.abs(u)+Math.abs(f)>.01&&(this.yaw=Math.atan2(u,f)),this.group.position.copy(o),this.group.rotation.y=this.yaw,this.walkPhase+=t*9;let p=Math.sin(this.walkPhase)*.85;this.wings.forEach((v,y)=>{v.rotation.z=(y===0?-1:1)*p})}update(t,e,n,s){let r=this.def.hostile,a=e.x-this.position.x,o=e.z-this.position.z,l=Math.hypot(a,o);if(this.attackTimer=Math.max(0,this.attackTimer-t),this.hurtTimer=Math.max(0,this.hurtTimer-t),this.def.flyer){this.updateFlyer(t,e,l,a,o);return}let c=this.def.speed,h=r&&l<20;if(this.def.exploder)if(l<2.8&&Math.abs(e.y-this.position.y)<3){if(this.fuse+=t,c=0,this.targetYaw=Math.atan2(a,o),this.group.scale.setScalar(1+Math.sin(this.fuse*26)*.07),this.fuse>1.35){this.explodeCb?.(this.position.x,this.position.y+.6,this.position.z,3.2),this.dead=!0;return}}else this.fuse=Math.max(0,this.fuse-t*.5),this.group.scale.setScalar(1);this.hurtTimer>0&&!r?(this.targetYaw=Math.atan2(-a,-o),c*=1.5):this.def.skittish&&l<11?(this.targetYaw=Math.atan2(-a,-o),c=l<5?c*1.25:c*.75):h?(this.targetYaw=Math.atan2(a,o),l>1.3?c*=1:c=.2):(this.wanderTimer-=t,this.wanderTimer<=0&&(this.wanderTimer=2+Math.random()*5,Math.random()<.35?c=0:this.targetYaw=Math.random()*Math.PI*2)),this.hurtTimer>.05&&r&&(c*=.55),r&&this.def.ranged&&(l<16&&l>3.1?(this.targetYaw=Math.atan2(a,o),c=l>7?c*.55:0,this.shootTimer-=t,this.shootTimer<=0&&this.onGround&&(this.shootTimer=1.7+Math.random()*1,this.wantShoot=!0)):l<=3.1&&(this.targetYaw=Math.atan2(-a,-o),c=this.def.speed*.7)),r&&this.def.leaper&&(this.jumpTimer=Math.max(0,this.jumpTimer-t),this.onGround&&l>2&&l<7&&this.jumpTimer<=0&&(this.jumpTimer=2.2,this.velocity.y=6.6,this.velocity.x+=a/(l||1)*3.2,this.velocity.z+=o/(l||1)*3.2));let u=this.targetYaw-this.yaw;for(;u>Math.PI;)u-=Math.PI*2;for(;u<-Math.PI;)u+=Math.PI*2;this.yaw+=u*Math.min(1,t*5),this.group.rotation.y=this.yaw;let d=Math.sin(this.yaw)*c,f=Math.cos(this.yaw)*c;if(c>.01){let m=this.tryMove(0,d*t),p=this.tryMove(2,f*t);!m&&!p&&(h&&this.onGround?this.velocity.y=7.2:this.targetYaw+=Math.PI*(.5+Math.random())),this.walkPhase+=t*(4+c*2.4)}if(Math.abs(this.velocity.x)>.02||Math.abs(this.velocity.z)>.02){this.tryMove(0,this.velocity.x*t),this.tryMove(2,this.velocity.z*t);let m=Math.pow(.015,t);this.velocity.x*=m,this.velocity.z*=m}this.velocity.y-=24*t,this.position.y+=this.velocity.y*t;let g=this.world.getGroundY(Math.floor(this.position.x),Math.floor(this.position.z));g>=0&&this.position.y<g+1.001?(this.position.y=g+1.001,this.velocity.y=0,this.onGround=!0):this.onGround=!1,this.group.position.copy(this.position);let _=Math.sin(this.walkPhase)*.55;this.legs.forEach((m,p)=>{m.rotation.x=(p%2===0?_:-_)*(c>.1?1:.15)}),this.arms.length&&this.arms.forEach((m,p)=>{m.rotation.x=-1.35+Math.sin(this.walkPhase*1.6+p)*.12}),r&&this.def.damage>0&&l<1.45&&Math.abs(e.y-this.position.y)<2.2&&this.attackTimer<=0&&(this.attackTimer=1.35,this.pendingDamage=this.def.damage)}dispose(){this.scene.remove(this.group),this.group.traverse(t=>{t.isMesh&&(t.geometry.dispose(),Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material.dispose())})}},Ba=class{constructor(t,e,n={}){this.scene=t,this.world=e,this.mobs=[],this.cb=n,this.spawnTimer=2,this.zombieSoundTimer=4,this.projectiles=[],this.arrowGeo=new Wn(.07,.07,.6),this.arrowMat=new Nn({color:9071162,roughness:.8,metalness:0})}clear(){for(let t of this.mobs)t.dispose();this.mobs.length=0;for(let t of this.projectiles)this.scene.remove(t.mesh);this.projectiles.length=0}surfaceSpawn(t,e,n,s){for(let r=0;r<12;r++){let a=Math.random()*Math.PI*2,o=n+Math.random()*(s-n),l=Math.floor(t+Math.cos(a)*o),c=Math.floor(e+Math.sin(a)*o),h=this.world.getSurfaceY(l,c);if(h<0||h>90)continue;let u=this.world.getBlock(l,h,c);if(!(u!==1&&u!==2&&u!==12)&&!(this.world.getBlock(l,h+1,c)!==0||this.world.getBlock(l,h+2,c)!==0))return{x:l+.5,y:h+1.02,z:c+.5}}return null}spawn(t,e){let n=new zc(this.scene,this.world,t,e.x,e.y,e.z);return n.explodeCb=(s,r,a,o)=>this.cb.onExplode?.(s,r,a,o),this.mobs.push(n),n}spawnArrow(t,e){let n=t.position.x,s=t.position.y+t.def.height*.72,r=t.position.z,a=e.x,o=e.y+1.15,l=e.z,c=a-n,h=o-s,u=l-r,d=Math.hypot(c,h,u)||1,f=18,g=new pe(this.arrowGeo,this.arrowMat);g.position.set(n,s,r),g.castShadow=!1,this.scene.add(g);let _=new I(c/d,h/d,u/d);g.quaternion.setFromUnitVectors(new I(0,0,1),_),this.projectiles.push({mesh:g,v:_.multiplyScalar(f),life:4.5}),this.cb.audio?.mobHurt?.()}updateProjectiles(t,e){for(let n=this.projectiles.length-1;n>=0;n--){let s=this.projectiles[n];s.life-=t,s.v.y-=5.5*t,s.mesh.position.addScaledVector(s.v,t);let r=xv.copy(s.v).normalize();s.mesh.quaternion.setFromUnitVectors(vv,r);let a=s.mesh.position,o=Math.hypot(a.x-e.x,a.y-(e.y+1.1),a.z-e.z)<.85,l=this.world.getBlock(Math.floor(a.x),Math.floor(a.y),Math.floor(a.z));o&&this.cb.onPlayerDamage?.(3),(o||s.life<=0||l!==0&&l!==11)&&(this.scene.remove(s.mesh),this.projectiles.splice(n,1))}}update(t,e,n,s){let r=n<.23||n>.79;for(let c=this.mobs.length-1;c>=0;c--){let h=this.mobs[c];if(h.update(t,e,n,this.cb.audio),h.dead){h.dispose(),this.mobs.splice(c,1);continue}if(h.wantShoot&&(h.wantShoot=!1,this.spawnArrow(h,e)),h.pendingDamage){let u=h.pendingDamage;h.pendingDamage=0,this.cb.onPlayerDamage?.(u)}}this.updateProjectiles(t,e);for(let c=this.mobs.length-1;c>=0;c--){let h=this.mobs[c];Math.hypot(h.position.x-e.x,h.position.z-e.z)>72&&(h.dispose(),this.mobs.splice(c,1))}if(!s||(this.spawnTimer-=t,this.spawnTimer>0))return;this.spawnTimer=2.2;let a=this.mobs.filter(c=>!c.def.hostile).length,o=this.mobs.filter(c=>c.def.hostile).length;if(a<8&&Math.random()<.6){let c=this.surfaceSpawn(e.x,e.z,16,34);if(c){let h=this.cb.biomeAt?this.cb.biomeAt(c.x,c.z):"",u;if((h==="forest"||h==="cherry"||h==="plains")&&Math.random()<.22)u="fox";else{let d=Math.random();u=d<.28?"pig":d<.54?"sheep":d<.74?"cow":d<.88?"chicken":"rabbit"}if(this.spawn(u,c),u!=="fox"&&Math.random()<.45){let d=Math.random()<.4?2:1;for(let f=0;f<d&&!(this.mobs.filter(_=>!_.def.hostile).length>=10);f++){let g=this.surfaceSpawn(c.x+(Math.random()-.5)*6,c.z+(Math.random()-.5)*6,.5,3);g&&this.spawn(u,g)}}}}if(this.mobs.filter(c=>c.type==="bat").length<3&&Math.random()<.2){let c=this.world.getSurfaceY(Math.floor(e.x),Math.floor(e.z)),h=c>=0&&e.y<c-4;for(let u=0;u<8;u++){let d=Math.floor(e.x+(Math.random()-.5)*26),f=Math.floor(e.z+(Math.random()-.5)*26),g=Math.floor(e.y+(h?(Math.random()-.5)*7:3+Math.random()*5));if(!(g<=4||g>=92)&&!(this.world.getBlock(d,g,f)!==0||this.world.getBlock(d,g+1,f)!==0)){this.spawn("bat",{x:d+.5,y:g+.4,z:f+.5});break}}}if(r&&o<8&&Math.random()<.75){let c=this.surfaceSpawn(e.x,e.z,14,30);if(c){let h=Math.random();if(h<.16){this.spawn("wolf",c);let u=1+(Math.random()<.5?1:0);for(let d=0;d<u;d++){let f=this.surfaceSpawn(c.x+(Math.random()-.5)*5,c.z+(Math.random()-.5)*5,.4,3);f&&this.spawn("wolf",f)}}else h<.3?this.spawn("creeper",c):this.spawn(h<.52?"zombie":h<.78?"skeleton":"spider",c);this.cb.audio?.zombie()}}if(!r&&o>0&&Math.random()<.4){let c=this.mobs.find(h=>h.def.hostile);c&&Math.random()<.35&&(c.dispose(),this.mobs.splice(this.mobs.indexOf(c),1))}this.zombieSoundTimer-=t,r&&this.zombieSoundTimer<=0&&(this.zombieSoundTimer=6+Math.random()*8,this.cb.audio?.zombie())}rayAABB(t,e,n,s){let r=0,a=s;for(let o of["x","y","z"]){let l=t[o],c=e[o],h=n.min[o],u=n.max[o];if(Math.abs(c)<1e-7){if(l<h||l>u)return-1}else{let d=(h-l)/c,f=(u-l)/c;if(d>f){let g=d;d=f,f=g}if(r=Math.max(r,d),a=Math.min(a,f),r>a)return-1}}return r}tryHit(t,e,n,s,r=null){let a=r!=null?Math.min(n,r+.05):n,o=null,l=1/0;for(let c of this.mobs){let h=c.def.height,u={min:{x:c.position.x-.52,y:c.position.y,z:c.position.z-.52},max:{x:c.position.x+.52,y:c.position.y+h,z:c.position.z+.52}},d=this.rayAABB(t,e,u,a);d>=0&&d<l&&(l=d,o=c)}if(!o)return!1;if(o.hp-=s,o.hurtTimer=.9,o.velocity.x=e.x*5.5,o.velocity.z=e.z*5.5,o.velocity.y=3.4,this.cb.audio?.mobHurt(),!o.def.hostile)for(let c of this.mobs)c!==o&&c.type===o.type&&!c.def.hostile&&Math.hypot(c.position.x-o.position.x,c.position.z-o.position.z)<6&&(c.hurtTimer=Math.max(c.hurtTimer,.7));return o.hp<=0&&(o.def.drop!=null&&this.cb.onLoot?.(o.def.drop,o.def.dropCount||1),o.def.drop2&&this.cb.onLoot?.(o.def.drop2,o.def.drop2Count||1),o.dispose(),this.mobs.splice(this.mobs.indexOf(o),1)),!0}nearestInfo(){return this.mobs.length}};var Pd=46,za=4,Ha=class{constructor(t,e,n){this.canvas=t,this.ctx=t.getContext("2d"),this.terrain=e,this.world=n,this.size=t.width,this.timer=0,this.image=this.ctx.createImageData(this.size,this.size),this.biomeColors={ocean:[78,132,168],beach:[216,200,150],plains:[128,170,92],forest:[78,122,62],desert:[214,184,116],snow:[222,234,244],mountain:[150,158,166],cherry:[222,154,178],river:[74,138,174],badlands:[176,106,68]}}sampleColor(t,e){let n=this.terrain.heightAt(Math.floor(t),Math.floor(e));if(n<At){let c=Math.min(1,(At-n)/14),h=74-c*40,u=138-c*54,d=176-c*40;return[h,u,d]}let s=this.terrain.biomeKeyAt(Math.floor(t),Math.floor(e)),r=this.biomeColors[s]||this.biomeColors.plains,o=.72+Math.max(0,Math.min(1,(n-At)/46))*.55-(n>At+34?.16:0),l=n>68?Math.min(.55,(n-68)*.03):0;return[r[0]*o*(1-l)+236*l,r[1]*o*(1-l)+242*l,r[2]*o*(1-l)+250*l]}render(t){let e=this.image.data,n=t.x,s=t.z,r=Pd*2/this.size;for(let o=0;o<this.size;o+=za)for(let l=0;l<this.size;l+=za){let c=n+(l-this.size/2)*r,h=s+(o-this.size/2)*r,u=this.sampleColor(c,h);for(let d=0;d<za;d++)for(let f=0;f<za;f++){let g=((o+d)*this.size+(l+f))*4;e[g]=u[0],e[g+1]=u[1],e[g+2]=u[2],e[g+3]=255}}let a=this.ctx;a.putImageData(this.image,0,0),a.strokeStyle="rgba(255,255,255,0.22)",a.lineWidth=1;for(let o of[.32,.64,.95])a.beginPath(),a.arc(this.size/2,this.size/2,this.size/2*o,0,Math.PI*2),a.stroke();a.strokeStyle="rgba(255,255,255,0.38)",a.beginPath(),a.moveTo(this.size/2,4),a.lineTo(this.size/2,this.size-4),a.moveTo(4,this.size/2),a.lineTo(this.size-4,this.size/2),a.stroke()}drawEntities(t,e,n){let s=this.ctx,r=this.size/2,a=this.size/(Pd*2);if(e)for(let o of e.mobs){let l=(o.position.x-t.x)*a,c=(o.position.z-t.z)*a;Math.hypot(l,c)>r-2||(s.beginPath(),s.fillStyle=o.def.hostile?"rgba(226, 84, 88, 0.95)":"rgba(246, 226, 132, 0.92)",s.arc(r+l,r+c,o.def.hostile?2.4:2,0,Math.PI*2),s.fill())}s.save(),s.translate(r,r),s.rotate(-n),s.beginPath(),s.moveTo(0,-7),s.lineTo(5.4,5.4),s.lineTo(0,2.6),s.lineTo(-5.4,5.4),s.closePath(),s.fillStyle="rgba(255, 255, 255, 0.97)",s.strokeStyle="rgba(36, 86, 140, 0.9)",s.lineWidth=1.4,s.fill(),s.stroke(),s.restore()}update(t,e,n,s,r){this.timer-=t,!(this.timer>0)&&(this.timer=.45,this.render(e.position),this.drawEntities(e.position,n,s),this.label&&(this.label.textContent=`${r||"\u672A\u77E5"} \xB7 ${Math.floor(e.position.y)}m`))}};var Ni={clear:{cloud:.42,fog:0,dark:0,wet:0,label:"\u6674\u6717",min:140,max:260},cloudy:{cloud:.78,fog:.0025,dark:.14,wet:0,label:"\u591A\u4E91",min:90,max:170},rain:{cloud:.94,fog:.0075,dark:.32,wet:1,label:"\u964D\u96E8",min:70,max:140},storm:{cloud:1,fog:.016,dark:.52,wet:1,label:"\u96F7\u66B4",min:55,max:110}},Ld={clear:[["cloudy",.62],["clear",.38]],cloudy:[["clear",.34],["rain",.52],["cloudy",.14]],rain:[["cloudy",.36],["storm",.34],["rain",.3]],storm:[["rain",.6],["cloudy",.4]]},Hc=1900,Vc=2600,Pe=27;function bv(){let i=document.createElement("canvas");i.width=i.height=32;let t=i.getContext("2d"),e=t.createRadialGradient(16,16,0,16,16,15);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(245,250,255,0.85)"),e.addColorStop(1,"rgba(230,242,255,0)"),t.fillStyle=e,t.fillRect(0,0,32,32);let n=new mi(i);return n.colorSpace=Ae,n}function rn(i,t){return i+Math.random()*(t-i)}var Va=class{constructor(t,{onThunder:e}={}){this.onThunder=e||null,this.state="clear",this.timer=rn(Ni.clear.min,Ni.clear.max),this.forced=!1,this.forcedKind=null,this.wet=0,this.cloud=Ni.clear.cloud,this.fog=0,this.dark=0,this.flash=0,this.strikeTimer=0,this.intensity=0,this.kind="rain",this.label="\u6674\u6717",this.wind=2,this._lightFade=1,this.rainDrops=[];let n=new Float32Array(Hc*6);for(let l=0;l<Hc;l++)this.rainDrops.push({x:rn(-Pe,Pe),z:rn(-Pe,Pe),y:rn(-14,20),len:rn(.45,.95),speed:rn(26,38)});let s=new Ne;s.setAttribute("position",new He(n,3)),s.attributes.position.setUsage(ar),this.rainMat=new Ki({color:12178664,transparent:!0,opacity:0,depthWrite:!1,fog:!0}),this.rain=new gs(s,this.rainMat),this.rain.frustumCulled=!1,this.rain.visible=!1,this.rain.renderOrder=4,t.add(this.rain),this.snowData=[];let r=new Float32Array(Vc*3);for(let l=0;l<Vc;l++){let c=0,h=0;do c=rn(-Pe,Pe),h=rn(-Pe,Pe);while(c*c+h*h<30);this.snowData.push({x:c,z:h,y:rn(-12,20),speed:rn(1.4,2.9),phase:Math.random()*6.28,sway:rn(.5,1.6)})}let a=new Ne;a.setAttribute("position",new He(r,3)),a.attributes.position.setUsage(ar),this.snowMat=new Or({color:15923199,size:.15,map:bv(),transparent:!0,opacity:0,depthWrite:!1,sizeAttenuation:!0,alphaTest:.02,fog:!0}),this.snow=new sr(a,this.snowMat),this.snow.frustumCulled=!1,this.snow.visible=!1,this.snow.renderOrder=4,t.add(this.snow),this.boltSegments=78;let o=new Ne;o.setAttribute("position",new He(new Float32Array(this.boltSegments*6),3)),o.attributes.position.setUsage(ar),this.boltMat=new Ki({color:15267071,transparent:!0,opacity:0,depthWrite:!1,fog:!1,blending:Yi}),this.bolt=new gs(o,this.boltMat),this.bolt.frustumCulled=!1,this.bolt.visible=!1,this.bolt.renderOrder=3,t.add(this.bolt),this.boltTimer=0,this.boltPending=!1,this.dust=0}pickNext(){let t=Ld[this.state]||Ld.clear,e=Math.random();for(let[n,s]of t)if(e-=s,e<=0)return n;return t[0][0]}setState(t,e=!1){if(Ni[t]&&(this.state=t,this.timer=rn(Ni[t].min,Ni[t].max),t==="storm"&&(this.strikeTimer=rn(1.5,4)),e)){let n=Ni[t];this.wet=n.wet,this.cloud=n.cloud,this.fog=n.fog,this.dark=n.dark}}setWeather(t,e=!1){Ni[t]&&(this.forced=e,this.forcedKind=null,this.setState(t,!0))}setSnow(t=!1){this.setWeather("rain",t),this.forcedKind="snow"}strike(){this.flash=1,this.boltPending=!0,this.onThunder&&this.onThunder()}_placeBolt(t,e){let n=24+Math.random()*26,s=new I;t.getWorldDirection(s);let r=Math.atan2(s.z,s.x)+(Math.random()-.5)*.9,a=t.position.x+Math.cos(r)*n,o=t.position.z+Math.sin(r)*n,l=e.heightAt(Math.floor(a),Math.floor(o)),c=t.position.y+52+Math.random()*18,h=this.boltSegments,u=this.bolt.geometry.attributes.position.array;for(let d=0;d<3;d++){let f=(d-1)*.42+(Math.random()-.5)*.2,g=(d-1)*.42+(Math.random()-.5)*.2,_=a+f,m=c,p=o+g;for(let v=0;v<h/3;v++){let y=(v+1)/(h/3),E=c-(c-l)*y,R=(1-y)*2.4,A=a+f+(Math.random()-.5)*R,C=o+g+(Math.random()-.5)*R,q=(d*(h/3)+v)*6;u[q]=_,u[q+1]=m,u[q+2]=p,u[q+3]=A,u[q+4]=E,u[q+5]=C,_=A,m=E,p=C}}this.bolt.geometry.attributes.position.needsUpdate=!0,this.boltMat.opacity=1.15,this.bolt.visible=!0,this.bolt.position.set(0,0,0)}update(t,e,n,{cloudsOn:s=!0,night:r=0,playing:a=!0}={}){this.forced||(this.timer-=t,this.timer<=0&&this.setState(this.pickNext()));let o=Ni[this.state],l=Math.min(1,t*.3);this.wet+=(o.wet-this.wet)*Math.min(1,t*.42),this.cloud+=(o.cloud-this.cloud)*l,this.fog+=(o.fog-this.fog)*l,this.dark+=(o.dark-this.dark)*l,this.wet=Math.max(0,Math.min(1,this.wet)),this.state==="storm"&&this.wet>.55&&(this.strikeTimer-=t,this.strikeTimer<=0&&(this.strike(),this.strikeTimer=rn(5,12))),this.flash=Math.max(0,this.flash-t*5.6),this.boltPending&&(this.boltPending=!1,this._placeBolt(e,n)),this.bolt.visible&&(this.boltMat.opacity-=t*7.5,this.boltMat.opacity<=.02&&(this.bolt.visible=!1,this.boltMat.opacity=0));let c=e.position.x,h=e.position.z,u=n.biomeKeyAt(Math.floor(c),Math.floor(h)),d=n.temperatureAt(Math.floor(c),Math.floor(h)),f=e.position.y>74;this.kind=this.forcedKind||(u==="snow"||u==="mountain"&&d<-.12||f&&d<-.2?"snow":"rain");let g=this.wet;this.intensity=g,this.wind=2.2+this.dark*4,this._lightFade=1-r*.55;let _=this.kind==="rain"&&g>.02,m=this.kind==="snow"&&g>.02;return this.rain.visible=_,this.snow.visible=m,_&&(this.rainMat.opacity=.56*g*(.55+this._lightFade*.45),this._updateRain(t,e)),m&&(this.snowMat.opacity=Math.min(1,.9*g)*(.62+this._lightFade*.38),this._updateSnow(t,e)),this.label=g>.12?this.kind==="snow"?"\u964D\u96EA":this.state==="storm"?"\u96F7\u66B4":"\u964D\u96E8":o.label,this.dust=u==="desert"&&g>.3?(g-.3)/.7:0,this.dust>.4&&this.kind==="rain"&&(this.label="\u6C99\u66B4"),{label:this.label,wet:g,kind:this.kind,cloud:s?Math.max(this.cloud,0):0,fog:this.fog+this.dust*.011,dust:this.dust,dark:this.dark,flash:this.flash}}_updateRain(t,e){let n=this.rain.geometry.attributes.position.array,s=this.wind;for(let r=0;r<Hc;r++){let a=this.rainDrops[r];a.y-=a.speed*t,a.x+=s*t,a.y<-14&&(a.y+=34,a.x=rn(-Pe,Pe),a.z=rn(-Pe,Pe)),a.x>Pe?a.x-=Pe*2:a.x<-Pe&&(a.x+=Pe*2);let o=r*6,l=s/a.speed*a.len;n[o]=a.x,n[o+1]=a.y,n[o+2]=a.z,n[o+3]=a.x-l,n[o+4]=a.y+a.len,n[o+5]=a.z}this.rain.geometry.attributes.position.needsUpdate=!0,this.rain.position.copy(e.position)}_updateSnow(t,e){let n=this.snow.geometry.attributes.position.array,s=this.wind*.35,r=performance.now()*.001;for(let a=0;a<Vc;a++){let o=this.snowData[a];if(o.y-=o.speed*t,o.x+=(Math.sin(r*.8+o.phase)*o.sway+s)*t,o.y<-12){o.y+=32;do o.x=rn(-Pe,Pe),o.z=rn(-Pe,Pe);while(o.x*o.x+o.z*o.z<30)}o.x>Pe?o.x-=Pe*2:o.x<-Pe&&(o.x+=Pe*2);let l=a*3;n[l]=o.x,n[l+1]=o.y,n[l+2]=o.z+Math.sin(r*.5+o.phase)*.4}this.snow.geometry.attributes.position.needsUpdate=!0,this.snow.position.copy(e.position)}};var Jc=document.getElementById("game-canvas"),on=new kr({canvas:Jc,antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance"});on.setSize(window.innerWidth,window.innerHeight,!1);on.outputColorSpace=Ae;on.toneMapping=fi;on.shadowMap.enabled=!0;on.shadowMap.type=yc;on.shadowMap.autoUpdate=!0;var xe=new ir;xe.fog=new ea(10335436,.0048);var Zt=new fn(75,window.innerWidth/window.innerHeight,.06,1600);Zt.rotation.order="YXZ";xe.add(Zt);var Kn=md(),Qc=wd(Kn),jc=Math.min(8,on.capabilities.getMaxAnisotropy());Kn.albedo.anisotropy=jc;Kn.normal.anisotropy=jc;Kn.surface.anisotropy=jc;var cn=_d(),wn=new va(20261130),We=wn.findSpawn(),he=new Da,ge=null,et=null,ai=null,On=null,ce=null,_r=null,$a=null,vr=null,Jr=null,$e=null,io=null,Qe=null,Oi=null,Sn=null,me=null,ns=null,qe=null,eo=null,th=null,li=null,Ge={label:"\u6674\u6717",wet:0,kind:"rain",cloud:0,fog:0,dust:0,dark:0,flash:0},Xa=null,Fn=20,vi=20,ci=20,ws=20,Gc=0,Ga=0,Le="survival",qa=0,bs=0,Id=!1,Qr=0,Wc=!1,Xc=0,Wd=!1,ji=null,Zc=[],eh="voxel-aurora-save-v2",kn=Zn[3],Oe={x:We.x,y:At+6,z:We.z},xr=0,Ot="loading",Xe=.71,Cn=0,Ie=0,ki=0,Ms="",Wa=0,Xd=0,Kc=!1,ts=0,yi=!0,Dd=-100,Ud=0,Nd=0,qc=60,kd=performance.now(),Zr=0,es=0,Od=0,le=null,Yc="",jr=new I,to=new I,Sv=new I,Fd=new I,Qi=new I(0,1,0),$c=new I(0,-1,0),wv=new dt(.46,.52,.58),Ev=new dt(.8,.66,.46),Bd=-1,zd=document.getElementById("weather-flash"),Y=new La(Kn,{onPlay:()=>Zd(),onResume:()=>Iv(),onRespawn:()=>Dv(),onTitle:()=>{Y.fadeOut(()=>window.location.reload())},onRenew:()=>Rv(),onSelectBlock:i=>nh(i),onDistance:i=>{ge&&ge.setRadius(i)},onTime:i=>{Xe=i,yi=!0},onFov:i=>{Zt.fov=i,Zt.updateProjectionMatrix()},onSensitivity:i=>{he.sensitivity=i},onQuality:i=>Jd(i),onMode:i=>sh(i),onToggle:(i,t)=>{i==="clouds"&&(cn.uCloudCover.value=t?.62:0,On&&(On.uniforms.uCloud.value=t?.62:0)),i==="weather"&&li&&(t?li.forced=!1:li.setWeather("clear",!0)),i==="water"&&ge&&ge.setWaterVisible(t),i==="hand"&&Pn(),i==="audio"&&qe&&qe.setEnabled(t),i==="save"&&t&&Mr()}});kn=Zn[Y.settings.quality];Xe=Y.settings.time;Le=Y.settings.mode==="creative"?"creative":"survival";he.sensitivity=Y.settings.sensitivity;Zt.fov=Y.settings.fov;Zt.updateProjectionMatrix();try{let i=new URLSearchParams(window.location.search);if(i.has("q")){let e=Number(i.get("q"));e>=0&&e<Zn.length&&(Y.settings.quality=e)}if(i.has("dist")){let e=Number(i.get("dist"));e>=3&&e<=8&&(Y.settings.distance=e)}if(i.has("time")){let e=Number(i.get("time"));e>=0&&e<=1&&(Y.settings.time=e)}let t=i.get("weather");t&&["clear","cloudy","rain","storm","snow"].includes(t)&&(Xa=t),Y.syncAll(),kn=Zn[Y.settings.quality],Xe=Y.settings.time}catch{}On=new Ma;xe.add(On.mesh);ce=new la(16773853,3);ce.castShadow=!0;ce.shadow.mapSize.set(kn.shadowMap,kn.shadowMap);ce.shadow.camera.near=.5;ce.shadow.camera.far=320;ce.shadow.camera.left=-44;ce.shadow.camera.right=44;ce.shadow.camera.top=44;ce.shadow.camera.bottom=-44;ce.shadow.bias=-4e-4;ce.shadow.normalBias=.045;ce.shadow.radius=2.5;ce.shadow.camera.updateProjectionMatrix();xe.add(ce);xe.add(ce.target);_r=new ra(10339583,4864295,.4);xe.add(_r);$a=new ca(10466512,.04);xe.add($a);var qd=yd(Kn,cn);qd.water=vd(cn);cn.uCloudCover.value=Y.settings.clouds?.62:0;On.uniforms.uCloud.value=cn.uCloudCover.value;ge=new xa(xe,wn,Kn,qd,{...kn,renderDistance:Y.settings.distance});ge.setWaterVisible(Y.settings.water);et=new Ua(ge);et.setPosition(We.x,wn.heightAt(Math.floor(We.x),Math.floor(We.z))+2,We.z);et.yaw=0;xr=Tv();et.yaw=xr;et.pitch=.02;Le==="creative"&&(et.flying=!0);vr=new Na(xe,160);Jr=new ka(xe,new I(We.x,et.position.y,We.z),300,46);qe=new Fa;qe.setEnabled(Y.settings.audio);me=new Ra(36);Td.forEach((i,t)=>{i&&me.set(t,{...i})});Y.setIcons(Qc);Y.bindInventory(me);Y.setHealth(Fn,vi);Y.setHunger(ci,ws);Y.setMode(Le);ns=new Oa(me,Qc,{onChange:()=>{Y.renderHotbar(Ie),Pn(),xi()},onCraft:()=>qe.craft(),onClose:()=>Ya()});eo=new Ba(xe,ge,{audio:qe,biomeAt:(i,t)=>wn.biomeKeyAt(Math.floor(i),Math.floor(t)),onExplode:(i,t,e,n)=>Yd(i,t,e,n),onPlayerDamage:i=>no(i),onLoot:(i,t)=>{me.add(i,t)===0?(qe.pickup(),Y.toast(`\u83B7\u5F97 ${we(i)?.name||"\u7269\u54C1"}${t>1?` \xD7 ${t}`:""}`)):Y.toast("\u80CC\u5305\u5DF2\u6EE1\uFF0C\u6389\u843D\u7269\u6D88\u5931\u4E86"),Y.renderHotbar(Ie),xi()}});for(let i=0;i<8;i++){let t=new aa(16756838,0,9,2);t.visible=!1,xe.add(t),Zc.push(t)}li=new Va(xe,{onThunder:()=>{qe&&qe.thunder()}});Xa==="snow"?li.setSnow(!0):Xa&&li.setWeather(Xa,!0);Yv();th=new Ha(document.getElementById("minimap-canvas"),wn,ge);th.label=document.getElementById("mm-label");var Ss=new gs(new sa(new Wn(1.004,1.004,1.004)),new Ki({color:16773330,transparent:!0,opacity:.6}));Ss.visible=!1;xe.add(Ss);io=new Nn({map:Kn.albedo,normalMap:Kn.normal,roughnessMap:Kn.surface,roughness:1,metalness:0,envMapIntensity:1,alphaTest:.42,side:vn,fog:!1,emissive:16777215,emissiveMap:Kn.albedo,emissiveIntensity:.22});io.normalScale.set(.8,.8);io.depthTest=!1;io.depthWrite=!1;var yr=new Vn;Zt.add(yr);Oi=new Zi({transparent:!0,alphaTest:.06,depthTest:!1,depthWrite:!1,fog:!1});Qe=new pe(new Nr(.22,.22),Oi);Qe.position.set(.55,-.46,-.8);Qe.rotation.set(.08,-.35,.05);Qe.renderOrder=51;Qe.visible=!1;yr.add(Qe);function Pn(){if(!yr)return;let i=me?me.get(Ie):null,t=i?we(i.id):null,e=Y.settings.hand&&Ot==="playing";if($e&&(yr.remove($e),$e.geometry.dispose(),$e=null),t&&t.isBlock){Sn&&(Sn.dispose(),Sn=null),Oi.map=null,Oi.needsUpdate=!0;let n=ye[t.block];$e=new pe(xd(n,Kn),io),$e.scale.setScalar(.195),$e.position.set(.58,-.46,-.82),$e.rotation.set(.14,-.72,.12),$e.renderOrder=50,$e.visible=e,yr.add($e),Qe.visible=!1}else if(t){let n=Qc.get(t.id);Sn&&Sn.dispose(),Sn=n?.canvas?new mi(n.canvas):null,Sn&&(Sn.colorSpace=Ae,Sn.magFilter=ze,Sn.minFilter=ze),Oi.map=Sn,Oi.needsUpdate=!0,Qe.visible=e&&!!Sn}else Sn&&(Sn.dispose(),Sn=null),Oi.map=null,Oi.needsUpdate=!0,Qe.visible=!1}Pn();ai=new Ta(on,xe,Zt);Jd(Y.settings.quality,!0);ai.setSize(window.innerWidth,window.innerHeight,on.getPixelRatio());cn.uPixelScale.value=on.getPixelRatio();he.onMouseMove=(i,t)=>{if(Ot!=="playing")return;let e=.0022*he.sensitivity;et.yaw-=i*e,et.pitch-=t*e,et.pitch=Xn(et.pitch,-1.545,1.545)};he.onLockChange=i=>{Ot==="inventory"||Ot==="dead"||(i?(Ot==="paused"||Ot==="menu")&&rh():Ot==="playing"&&Kd())};he.onKeyDown=(i,t)=>{if(i==="KeyE"){if(Ot==="playing"){ih();return}if(Ot==="inventory"){Ya();return}}if(i==="Escape"&&Ot==="inventory"){Ya();return}if(Ot==="playing"||Ot==="paused"){if(i==="KeyH"&&Y.toggleTip(),i==="KeyF"&&Ot==="playing"&&(Le!=="creative"?Y.toast("\u751F\u5B58\u6A21\u5F0F\u4E0D\u80FD\u98DE\u884C"):(et.flying=!et.flying,et.velocity.y=0,Y.toast(et.flying?"\u98DE\u884C\u6A21\u5F0F \xB7 \u5DF2\u5F00\u542F":"\u98DE\u884C\u6A21\u5F0F \xB7 \u5DF2\u5173\u95ED"))),i==="BracketLeft"&&(Xe=(Xe+.985)%1,yi=!0),i==="BracketRight"&&(Xe=(Xe+.015)%1,yi=!0),i.startsWith("Digit")){let e=Number(i.slice(5))-1;e>=0&&e<9&&nh(e)}i==="Escape"&&Ot==="playing"&&!he.locked&&Kd()}};he.onWheel=i=>{Ot==="playing"&&nh((Ie+i+9)%9)};Jc.addEventListener("click",()=>{Ot==="playing"&&!he.locked&&so()});document.addEventListener("mousedown",i=>{i.button===1&&(Ot!=="playing"||!he.locked||(i.preventDefault(),Cv()))});window.addEventListener("resize",Qd);Qd();function so(){try{let i=Jc.requestPointerLock?.();i&&typeof i.catch=="function"&&i.catch(()=>{})}catch{}}function Tv(){let i={yaw:0,score:-1/0},t=wn.heightAt(Math.floor(We.x),Math.floor(We.z));for(let e=0;e<24;e++){let n=e/24*Math.PI*2,s=0,r=0;for(let o of[16,28,40,56,72]){let l=Math.floor(We.x+Math.cos(n)*o),c=Math.floor(We.z+Math.sin(n)*o),h=wn.heightAt(l,c);h<At&&(s+=1),h>At+14&&(r+=(h-At)*.02)}let a=r*1.8+(s>0?.6:0)-Math.abs(s-1)*.12;a>i.score&&(i={yaw:Math.atan2(-Math.cos(n),-Math.sin(n)),score:a})}return i.yaw}function nh(i){Ie=(i%9+9)%9,Y.setSelected(Ie),Pn()}function ih(){if(Ot==="playing"){Ot="inventory",he.keys.clear(),he.mouseLeft=!1,he.mouseRight=!1,ns.setMode(Le),Y.showInventory(),ns.show(),Ss&&(Ss.visible=!1);try{document.exitPointerLock?.()}catch{}}}function Ya(){if(Ot!=="inventory")return;ns.collectLeftovers().length&&Y.toast("\u80CC\u5305\u5DF2\u6EE1\uFF0C\u90E8\u5206\u6750\u6599\u9057\u5931\u4E86"),ns.hide(),Y.hideInventory(),Ot="playing",Y.renderHotbar(Ie),Pn(),xi(),so()}function Es(i){Fn=Xn(i,0,vi),Y.setHealth(Fn,vi)}function Ts(i){ci=Xn(i,0,ws),Y.setHunger(ci,ws)}function sh(i){Le=i==="creative"?"creative":"survival",Y.settings.mode!==Le&&Y.setMode(Le),ns&&ns.setMode(Le),et&&(et.flying=Le==="creative",et.velocity.y=0,et.pendingFallDamage=0,et.fallStart=null),Le==="creative"&&Ts(ws),Ot==="playing"&&Y.toast(Le==="creative"?"\u521B\u9020\u6A21\u5F0F \xB7 \u98DE\u884C / \u65E0\u9650\u65B9\u5757 / \u79D2\u7834":"\u751F\u5B58\u6A21\u5F0F \xB7 \u751F\u547D\u4E0E\u9965\u997F",2600)}function no(i,t=!1){Ot!=="playing"||Le==="creative"||!t&&qa>0||(qa=.55,bs=0,Es(Fn-i),Y.flashHurt(),qe.hurt(),Fn<=0&&Av())}function Yd(i,t,e,n=3.2){let s=Math.ceil(n),r=Math.floor(i),a=Math.floor(t),o=Math.floor(e);for(let c=-s;c<=s;c++)for(let h=-s;h<=s;h++)for(let u=-s;u<=s;u++){let d=Math.hypot(u,c*1.15,h);if(d>n)continue;let f=r+u,g=a+c,_=o+h;if(g<=2)continue;let m=ge.getBlock(f,g,_);m===0||m===14||m===11||d>n*.8&&Math.random()<.5||ge.setBlock(f,g,_,0)}vr.spawn(i-.5,t-.5,e-.5,7039586,26),vr.spawn(i-.5,t,e-.5,3486767,14),qe.explosion(),es=Math.min(.9,es+.75);let l=Math.hypot(et.position.x-i,et.position.z-e);if(l<n+2.2){let c=1-Math.min(1,l/(n+2.2));no(Math.round(8*c+2),!0);let h=7*c,u=(et.position.x-i)/(l||1),d=(et.position.z-e)/(l||1);et.velocity.x+=u*h,et.velocity.z+=d*h,et.velocity.y+=3.2*c}}function Av(){Ot="dead",he.keys.clear(),he.mouseLeft=!1,he.mouseRight=!1;try{document.exitPointerLock?.()}catch{}$e&&($e.visible=!1),Qe&&(Qe.visible=!1),Y.showHUD(!1),Y.showDeath(),Mr()}function Rv(){if(window.confirm("\u786E\u5B9A\u6E05\u7A7A\u5F53\u524D\u5B58\u6863\u5E76\u91CD\u65B0\u751F\u6210\u4E16\u754C\uFF1F")){Wd=!0;try{localStorage.removeItem(eh)}catch{}window.location.reload()}}function Cv(){if(!le)return;let i=ve(le.id);me.add(i,1)===0?(qe.pickup(),Y.toast(`\u5DF2\u53D6\u5F97 ${ye[le.id].name}`),Y.renderHotbar(Ie),Pn(),xi()):Y.toast("\u80CC\u5305\u5DF2\u6EE1")}var Pv=[{input:ve(5),output:ve(30),name:"\u73BB\u7483"},{input:ve(21),output:P.brick,name:"\u7EA2\u7816"},{input:ve(3),output:ve(84),name:"\u5E73\u6ED1\u77F3\u5934"},{input:ve(90),output:ve(2),name:"\u6CE5\u571F"},{input:ve(89),output:ve(13),name:"\u51B0"},{input:ve(25),output:P.dyeGreen,name:"\u7EFF\u8272\u67D3\u6599"},{input:P.porkchop,output:P.cookedPorkchop,name:"\u719F\u732A\u6392"},{input:P.beef,output:P.steak,name:"\u725B\u6392"},{input:P.chicken,output:P.cookedChicken,name:"\u719F\u9E21\u8089"},{input:P.rabbit,output:P.cookedRabbit,name:"\u719F\u5154\u8089"},{input:ve(16),output:P.ironIngot,name:"\u94C1\u952D"},{input:ve(17),output:P.goldIngot,name:"\u91D1\u952D"}];function Lv(){if(!me.has(P.coal,1)){Y.toast("\u7194\u7089\u9700\u8981\u7164\u70AD\u4F5C\u4E3A\u71C3\u6599");return}for(let i of Pv){if(!me.has(i.input,1))continue;if(me.remove(i.input,1),me.remove(P.coal,1),me.add(i.output,1)>0){me.add(i.input,1),me.add(P.coal,1),Y.toast("\u80CC\u5305\u5DF2\u6EE1\uFF0C\u65E0\u6CD5\u7194\u70BC");return}qe.craft(),Y.toast(`\u7194\u70BC\u5B8C\u6210 \xB7 ${i.name}`),Y.renderHotbar(Ie),Pn(),xi();return}Y.toast("\u7194\u7089\u9700\u8981 \u6C99\u5B50 / \u9ECF\u571F / \u77F3\u5934 / \u4ED9\u4EBA\u638C / \u77FF\u77F3 / \u751F\u8089")}function $d(i){if(!(Xe<.23||Xe>.79)){Y.toast("\u53EA\u80FD\u5728\u591C\u665A\u7761\u89C9");return}Oe={x:i.x+.5,y:i.y+1.02,z:i.z+.5},Y.toast("\u6B63\u5728\u5165\u7761\u2026",1200),Y.fadeOut(()=>{Xe=.27,yi=!0,Es(vi),Le==="survival"&&Ts(ws),setTimeout(()=>Y.fadeIn(),380),Y.toast("\u4E00\u89C9\u7761\u5230\u5929\u4EAE \xB7 \u91CD\u751F\u70B9\u5DF2\u8BBE\u4E3A\u5E8A\u8FB9",2800),xi()})}function rh(){Ot="playing",Y.hideStart(),Y.hidePause(),Y.hideDeath(),Y.showHUD(!0),Y.fadeIn(),he.keys.clear(),ji&&(et.setPosition(ji.x,ji.y,ji.z),et.yaw=ji.yaw??xr,et.pitch=ji.pitch??.02,ji=null),Pn(),Es(Fn),Zt.fov=Y.settings.fov,Zt.updateProjectionMatrix(),Qr=12,Y.toast("E \u80CC\u5305 \xB7 \u5DE6\u952E\u6316\u6398 / \u653B\u51FB \xB7 \u53F3\u952E\u653E\u7F6E / \u4F7F\u7528 \xB7 F \u98DE\u884C",3600)}function Zd(){rh(),so()}function Iv(){rh(),so()}function Kd(){Ot==="playing"&&(Ot="paused",Y.showPause(),Y.showHUD(!1),he.keys.clear(),he.mouseLeft=!1,he.mouseRight=!1,$e&&($e.visible=!1),Qe&&(Qe.visible=!1),Mr(),Y.setTimeLabel(Xe),Y.syncRange(Y.el.time,Xe,Y.el.valTime,i=>Y.timeText(i)),Y.syncRange(Y.el.time2,Xe,Y.el.valTime2,i=>Y.timeText(i)),Y.settings.distance!==Y.el.distance.value&&Y.syncAll())}function Dv(){et.setPosition(Oe.x,Oe.y,Oe.z),et.velocity.set(0,0,0),et.yaw=xr,et.pitch=.02,et.flying=!1,et.pendingFallDamage=0,et.fallStart=null,Es(vi),Ts(ws),Le==="creative"&&(et.flying=!0),Y.hideDeath(),Pn(),Ot==="dead"&&(Ot="playing",Y.showHUD(!0),so()),Y.toast("\u5DF2\u8FD4\u56DE\u51FA\u751F\u70B9 \xB7 \u751F\u547D\u5DF2\u6062\u590D")}function Jd(i,t=!1){kn=Zn[i];let e=window.devicePixelRatio||1,n=Math.min(e,kn.maxPixelRatio);on.setPixelRatio(n),on.setSize(window.innerWidth,window.innerHeight,!1),ai.setSize(window.innerWidth,window.innerHeight,n),ai.setQuality(kn),cn.uPixelScale.value=n,ce&&(ce.shadow.mapSize.set(kn.shadowMap,kn.shadowMap),ce.shadow.map&&(ce.shadow.map.dispose(),ce.shadow.map=null)),yi=!0,Y.el.statsQuality.textContent=kn.name,t||Y.toast(`\u753B\u8D28\u9884\u8BBE \xB7 ${kn.name}`,1600)}function Qd(){let i=window.innerWidth,t=window.innerHeight;Zt.aspect=i/t,Zt.updateProjectionMatrix(),on.setSize(i,t,!1),ai.setSize(i,t,on.getPixelRatio());let e=Xn(Zt.aspect/1.55,.5,1);yr.scale.setScalar(e)}function Uv(){let i=Math.floor(We.x),t=Math.floor(We.z),e=null;for(let n=0;n<=10&&!e;n++)for(let s=-n;s<=n;s++){for(let r=-n;r<=n;r++){if(Math.max(Math.abs(r),Math.abs(s))!==n)continue;let a=i+r,o=t+s,l=wn.heightAt(a,o);if(l<At)continue;let c=ge.getBlock(a,l+1,o),h=ge.getBlock(a,l+2,o);if(ye[c]?.solid||ye[h]?.solid)continue;let d=!1;for(let f=-4;f<=4&&!d;f++)for(let g=-4;g<=4&&!d;g++)for(let _=1;_<=7;_++){let m=ge.getBlock(a+f,l+_,o+g);if(m===8||m===10||m===26||m===27||m===28||m===29){d=!0;break}}if(!d){e={x:a+.5,y:l+1.02,z:o+.5};break}}if(e)break}Oe=e||{x:We.x,y:wn.heightAt(i,t)+1.02,z:We.z},et.setPosition(Oe.x,Oe.y,Oe.z),et.yaw=xr,Jr.points.position.set(Oe.x,Oe.y,Oe.z),yi=!0}function Kr(i){let t=(Xe-.25)*Math.PI*2;Qi.set(Math.cos(t)*.92,Math.sin(t),Math.cos(t)*.38).normalize(),$c.copy(Qi).negate(),Ge=li.update(i,Zt,wn,{cloudsOn:Y.settings.clouds,night:On.uniforms.uNight.value,playing:Ot==="playing"}),zd&&(zd.style.opacity=String(Ge.flash*.14)),Math.abs(Ge.dark-Bd)>.08&&(Bd=Ge.dark,yi=!0),qe&&qe.setRain(Ot==="playing"?Ge.wet*(Ge.kind==="snow"?.35:1):0);let e=On.update({sunDir:Qi,moonDir:$c,time:Cn,cloudCover:Y.settings.clouds?Ge.cloud:0,cameraY:Zt.position.y,flash:Ge.flash,overcast:Ge.dark}),n=Qi.y,s=e.nightF,r=n<.015,a=r?$c:Qi,o=Ot==="playing"?et.position:Oe;ce.target.position.set(Math.round(o.x),Math.round(o.y),Math.round(o.z)),ce.position.copy(ce.target.position).addScaledVector(a,120),ce.target.updateMatrixWorld(),r?(ce.color.setRGB(.46,.62,1),ce.intensity=.6*Xn(-n*4+.4,.2,1)):(ce.color.copy(e.sunColor),ce.intensity=2.6*Xn((n+.05)/.3,.1,1));let l=Ge.dark;ce.intensity*=1-l*.74,ce.intensity+=Ge.flash*.6,_r.color.copy(e.horizon),_r.groundColor.setRGB(.26,.2,.14),_r.intensity=(.19+e.dayF*.24)*(1-l*.32)+Ge.flash*.7,$a.intensity=.048+e.dayF*.032+Ge.flash*.22;let h=ge.getBlock(Math.floor(Zt.position.x),Math.floor(Zt.position.y),Math.floor(Zt.position.z))===bn?1:0;Zr+=(h-Zr)*Math.min(1,i*5);let u=e.horizon;Zr>.01?(xe.fog.color.setRGB(.01,.075,.095),xe.fog.density=.0036+Zr*.046):(xe.fog.color.copy(u).multiplyScalar(.82-l*.12).lerp(wv,l*.55),Ge.dust>0&&xe.fog.color.lerp(Ev,Ge.dust*.8),xe.fog.color.r+=Ge.flash*.16,xe.fog.color.g+=Ge.flash*.18,xe.fog.color.b+=Ge.flash*.2,xe.fog.density=.0022+Ge.fog),ai.setUnderwater(Zr),cn.uSunDir.value.copy(Qi),cn.uSunColor.value.copy(e.sunColor),cn.uSkyTop.value.copy(e.zenith),cn.uSkyHorizon.value.copy(e.horizon),cn.uFogColor.value.copy(xe.fog.color),cn.uFogDensity.value=xe.fog.density,cn.uNight.value=s,cn.uCamPos.value.copy(Zt.position),cn.uTime.value=Cn;let f=Sv.copy(Zt.position).addScaledVector(Qi,600).clone().project(Zt);Zt.getWorldDirection(to);let g=Xn(to.dot(Qi),0,1),_=n>-.03&&f.z<1?Math.pow(g,3)*(1-l*.9):0;ai.setSun(f.x*.5+.5,f.y*.5+.5,_,e.sunColor),kn.envRefresh&&yi&&Ot!=="loading"&&Cn-Dd>.4&&(xe.environment=On.refreshEnvironment(on),Dd=Cn,yi=!1)}function Hd(i){Od+=i*.055;let t=xr+Math.sin(Od)*.55,e=-Math.sin(t),n=-Math.cos(t),s=Oe.x-e*15.5,r=Oe.z-n*15.5,a=wn.heightAt(Math.round(s),Math.round(r)),o=Math.max(Oe.y+6.2,a+3.2);Zt.position.set(s,o,r),Zt.lookAt(Oe.x+e*9,Oe.y+2,Oe.z+n*9),Zt.fov=Y.settings.fov+2,Zt.updateProjectionMatrix()}function Nv(i){let t=Math.hypot(et.velocity.x,et.velocity.z),e=et.onGround?Math.min(t/6,1):0;et.bob=Math.sin(et.walkDistance*2.3)*.045*e;let n=Math.cos(et.walkDistance*1.15)*.016*e;if(et.eyePosition(jr),Zt.position.copy(jr),Fd.set(Math.cos(et.yaw),0,-Math.sin(et.yaw)),Zt.position.addScaledVector(Fd,n),Zt.position.y+=et.bob,et.landImpact&&(Zt.position.y-=et.landImpact*.16),es>.001){let a=es*es;Zt.position.x+=Math.sin(Cn*61)*a*.16,Zt.position.y+=Math.sin(Cn*47+1.7)*a*.2,Zt.position.z+=Math.cos(Cn*53+.6)*a*.16}Zt.rotation.set(et.pitch,et.yaw,Math.sin(Cn*37)*es*.012);let s=(he.down("ShiftLeft")||he.down("ShiftRight"))&&t>3.2&&!et.flying,r=Y.settings.fov+(s?4.5:0)+(et.flying?2:0);Zt.fov+=(r-Zt.fov)*Math.min(1,i*7),Zt.updateProjectionMatrix()}function Vd(i){let t=Ot==="playing"&&Y.settings.hand;if($e&&($e.visible=t),Qe&&(Qe.visible=t&&!!Oi.map&&!$e),!t)return;ts=Math.max(0,ts-i*4.2);let e=Math.sin(ts*Math.PI),n=Math.hypot(et.velocity.x,et.velocity.z),s=et.onGround?Math.min(n/6,1):0,r=Math.sin(et.walkDistance*2.3);$e&&($e.position.set(.58+r*.01*s,-.46+Math.abs(r)*.015*s-e*.13,-.82+e*.06),$e.rotation.set(.14+e*.85,-.72+r*.04*s,.12-e*.22)),Qe&&Qe.visible&&(Qe.position.set(.55+r*.01*s-e*.05,-.46+Math.abs(r)*.014*s-e*.14,-.8+e*.08),Qe.rotation.set(.08+e*.55,-.35+r*.03*s,.05-e*.2))}var kv=new Set(["stone","cobblestone","coal_ore","iron_ore","gold_ore","mossy_cobblestone","stone_bricks","glowstone","furnace","obsidian","ice","clay","bedrock","bricks","polished_stone","lantern","mossy_bricks","diamond_ore","deepslate","cobbled_deepslate","deepslate_bricks","polished_deepslate","gold_block","iron_block","coal_block","emerald_ore","emerald_block","lapis_ore","lapis_block","terracotta","granite","polished_granite","andesite","polished_andesite","diorite","polished_diorite","smooth_stone"]),Ov=new Set(["oak_log","birch_log","spruce_log","cherry_log","oak_planks","birch_planks","spruce_planks","cherry_planks","crafting_table","chest","oak_leaves","birch_leaves","spruce_leaves","cherry_leaves","bookshelf","pumpkin","carved_pumpkin","hay_block"]),Fv=new Set(["dirt","grass","sand","gravel","snow","clay","sandstone","moss_block"]);function Bv(i,t){if(!i||!i.tool)return 1;let e=t.key;return i.tool==="pickaxe"&&kv.has(e)||i.tool==="axe"&&Ov.has(e)||i.tool==="shovel"&&Fv.has(e)?i.speed:i.tool==="sword"&&(e.includes("leaves")||e==="tall_grass"||e.includes("flower"))?i.speed*.7:1}function zv(i){return Le==="creative"?1e3:i&&i.tool?i.damage:1}function Hv(){if(Le==="creative")return;let i=me.get(Ie),t=i?we(i.id):null;!t||!t.maxDur||i.dur==null||(i.dur-=1,i.dur<=0&&(me.set(Ie,null),Y.toast(`${t.name} \u5DF2\u635F\u574F`)))}function Vv(i){return i===1?ve(2):i===3?ve(4):i===15?P.coal:i===48?P.diamond:i===51?ve(52):i===58?P.emerald:i===60?P.lapis:i===72?P.stick:i===16||i===17?ve(i):i===10||i===27||i===29||i===46?null:ve(i)}function Gv(){let i=[];for(let e=0;e<36;e++){let n=me.get(e);n&&(i.push(n),me.set(e,null))}let t=[];for(let e of i){let n=we(e.id);if(!n||n.max<=1){t.push(e);continue}let s=e.count;for(let r of t){if(r.id!==e.id||r.count>=n.max)continue;let a=Math.min(n.max-r.count,s);if(r.count+=a,s-=a,s<=0)break}for(;s>0;){let r=Math.min(n.max,s);t.push(ne(e.id,r,e.dur)),s-=r}}t.sort((e,n)=>{let s=we(e.id),r=we(n.id),a=s?.tool?0:s?.isBlock?1:2,o=r?.tool?0:r?.isBlock?1:2;return a-o||e.id-n.id});for(let e=0;e<t.length&&e<36;e++)me.set(e,t[e]);Y.renderHotbar(Ie),Pn(),qe.craft(),Y.toast("\u7BB1\u5B50 \xB7 \u80CC\u5305\u5DF2\u6574\u7406"),xi()}function Gd(i,t,e){if(ge.setBlock(i.x,i.y,i.z,0),vr.spawn(i.x,i.y,i.z,t.particle||8952234,18),qe.breakBlock(),e){let n=Vv(i.id);n!=null&&(me.add(n,1)===0?qe.pickup():Y.toast("\u80CC\u5305\u5DF2\u6EE1\uFF0C\u6389\u843D\u7269\u6D88\u5931\u4E86")),Hv()}Y.renderHotbar(Ie),Pn(),xi(),ts=1}function Wv(i){if(Wa=Math.max(0,Wa-i),et.eyePosition(jr),et.forwardVector(to),le=Rd(ge,jr,to,6.4),le){Ss.visible=!0,Ss.position.set(le.x+.5,le.y+.5,le.z+.5);let r=`${le.x},${le.y},${le.z}`;r!==Yc&&(Yc=r,Y.setTargetLabel(ye[le.id]?.name||"\u65B9\u5757"))}else Ss.visible=!1,Yc="",Y.setTargetLabel(null);let t=me.get(Ie),e=t?we(t.id):null,n=he.mouseLeft&&!Id,s=!1;if(n&&eo.tryHit(jr,to,4.4,zv(e),le?le.distance:null)&&(ts=1,s=!0,Ms="",ki=0,Y.setBreak(0,!1),Y.hitMark(),qe.hit()),he.mouseLeft&&le&&!s){let r=ye[le.id];if(Le==="creative")Wa<=0&&(Gd(le,r,!1),Wa=.12),Ms="",ki=0,Y.setBreak(0,!1);else{let a=`${le.x},${le.y},${le.z}`;Ms!==a&&(Ms=a,ki=0);let o=Math.max(.06,Math.min(r.hardness??.7,2.4));ki+=i/o*1.35*Bv(e,r),Y.setBreak(Math.min(1,ki),!0),ki>=1&&((r.hardness??1)<900&&Gd(le,r,!0),ki=0,Ms="")}}else Ms&&(Ms="",ki=0),Y.setBreak(0,!1);if(Id=he.mouseLeft,he.mouseRight&&!Kc){if(e?.food)Le==="creative"?Y.toast("\u521B\u9020\u6A21\u5F0F\u65E0\u9700\u8FDB\u98DF"):ci>=ws?Y.toast("\u5E76\u4E0D\u89C9\u5F97\u997F"):(Ts(ci+e.food),me.removeAt(Ie,1),qe.eat(),ts=1,bs=0,Y.toast(`\u98DF\u7528 ${e.name} \xB7 \u9965\u997F +${e.food}`),Y.renderHotbar(Ie),Pn(),xi());else if(le){let r=ye[le.id];if(r.interactive==="crafting")ih(),Y.toast("\u5DE5\u4F5C\u53F0 \xB7 3\xD73 \u5408\u6210\u5DF2\u6253\u5F00");else if(r.interactive==="furnace")Lv(),ts=1;else if(r.interactive==="chest")Gv();else if(r.interactive==="bed")$d(le);else if(e?.isBlock){let a=le.x+le.normal[0],o=le.y+le.normal[1],l=le.z+le.normal[2],c=ge.getBlock(a,o,l);(c===0||c===bn||!ye[c]?.solid)&&!et.intersectsBlock(a,o,l)&&(ge.setBlock(a,o,l,e.block),vr.spawn(a,o,l,ye[e.block].particle||8952234,6),Le!=="creative"&&me.removeAt(Ie,1),qe.place(),ts=1,Y.renderHotbar(Ie),Pn(),xi())}}}Kc=he.mouseRight}function Xv(i){if(Xc-=i,Xc>0)return;Xc=.55;let t=Math.floor(et.position.x),e=Math.floor(et.position.y),n=Math.floor(et.position.z),s=[],r=10;for(let a=-6;a<=6;a++)for(let o=-r;o<=r;o++)for(let l=-r;l<=r;l++){let c=ge.getBlock(t+l,e+a,n+o);if(!ye[c]?.light)continue;let h=l*l+a*a+o*o;s.push({x:t+l+.5,y:e+a+.62,z:n+o+.5,d:h,id:c})}s.sort((a,o)=>a.d-o.d);for(let a=0;a<Zc.length;a++){let o=Zc[a],l=s[a];if(l){o.position.set(l.x,l.y,l.z),o.color.setHex(l.id===20?16764794:l.id===43?16769716:16756838);let c=.92+Math.sin(Cn*9.3+a*2.1)*.05+Math.sin(Cn*23.7+a)*.03;o.intensity=5.5*c,o.visible=!0}else o.intensity=0,o.visible=!1}}function qv(){return{v:2,dayTime:Xe,selected:Ie,health:Fn,hunger:ci,mode:Le,spawnPoint:Oe,player:{x:et.position.x,y:et.position.y,z:et.position.z,yaw:et.yaw,pitch:et.pitch},inventory:me.slots,edits:[...ge.edits.entries()]}}function Mr(){if(!(Wd||!Y.settings.save))try{localStorage.setItem(eh,JSON.stringify(qv())),Wc=!1}catch{Wc||(Wc=!0,Y?.toast("\u5B58\u6863\u5931\u8D25\uFF1A\u672C\u5730\u5B58\u50A8\u7A7A\u95F4\u5DF2\u6EE1",5e3))}}function xi(){Qr=2.5}function Yv(){if(!Y.settings.save)return;let i=null;try{i=JSON.parse(localStorage.getItem(eh)||"null")}catch{return}if(!i||i.v!==2)return;Array.isArray(i.inventory)&&i.inventory.forEach((e,n)=>{let s=e?we(e.id):null;if(!s||n>=36)return;let r={id:e.id,count:Math.max(1,Math.min(Number(e.count)||1,s.max))};if(s.maxDur){let a=Number(e.dur);r.dur=Number.isFinite(a)?Math.max(1,Math.min(a,s.maxDur)):s.maxDur}me.set(n,r)}),ge.loadEdits(i.edits),typeof i.dayTime=="number"&&Number.isFinite(i.dayTime)&&(Xe=Math.min(1,Math.max(0,i.dayTime))),typeof i.health=="number"&&Number.isFinite(i.health)&&Es(i.health>0?i.health:vi),typeof i.hunger=="number"&&Number.isFinite(i.hunger)&&Ts(i.hunger),(i.mode==="creative"||i.mode==="survival")&&sh(i.mode);let t=i.spawnPoint;if(t&&Number.isFinite(t.x)&&Number.isFinite(t.y)&&Number.isFinite(t.z)&&(Oe={x:t.x,y:t.y,z:t.z}),typeof i.selected=="number"&&(Ie=(i.selected%9+9)%9),i.player){let e=i.player.x-We.x,n=i.player.z-We.z;Math.hypot(e,n)<56&&(ji=i.player)}Y.renderHotbar(Ie),Y.setHealth(Fn,vi)}function $v(i,t){let e=performance.now();if(qc+=(1e3/Math.max(1,t)-qc)*.08,e-Ud<240)return;Ud=e;let n=wn.biomeLabelAt(et.position.x,et.position.z);Y.updateStats({fps:Math.round(Math.min(qc,240)),x:Math.floor(et.position.x),y:Math.floor(et.position.y),z:Math.floor(et.position.z),biome:n,weather:Ge.label,chunks:ge.stats.meshed}),e-Nd>1e3&&(Y.setTimeLabel(Xe),Nd=e)}function jd(i){requestAnimationFrame(jd),Xd++;let t=i-kd,e=Math.min(.05,Math.max(.001,t/1e3));if(kd=i,Cn+=e,Ot!=="paused"&&Y.settings.cycle&&(Xe=(Xe+e/600)%1),Ot==="loading"){ge.update(We.x,We.z,30);let n=ge.loadingProgress(Y.settings.distance,We.x,We.z);Y.setLoading(n,n<.35?"\u6B63\u5728\u96D5\u523B\u5927\u5730\u2026":n<.75?"\u6B63\u5728\u7F16\u7EC7\u5149\u5F71\u4E0E\u68EE\u6797\u2026":"\u6B63\u5728\u6821\u51C6\u5927\u6C14\u6563\u5C04\u2026"),Hd(e),Kr(e),n>=.999&&(Uv(),Ot="menu",Y.finishLoading(),setTimeout(()=>{Ot==="menu"&&Y.showStart()},900))}else if(Ot==="menu")ge.update(Oe.x,Oe.z,4),Hd(e),Kr(e),Jr.update(Cn,On.uniforms.uNight.value,on.getPixelRatio()),Y.update(e);else if(Ot==="paused")Kr(e),Y.update(e);else if(Ot==="inventory"||Ot==="dead")Kr(e),Vd(e),Y.update(e);else{if(et.update(e,he),et.pendingFallDamage>.5){let n=et.pendingFallDamage;et.pendingFallDamage=0,Le==="survival"&&no(n,!0)}if(qa=Math.max(0,qa-e),es=Math.max(0,es-e*2.4),Le==="survival"){let n=he.down("ShiftLeft")||he.down("ShiftRight");Gc+=e*(n?2.2:1),Gc>32&&(Gc=0,ci>0&&Ts(ci-1)),ci<=0?(Ga+=e,Ga>4&&(Ga=0,no(1,!0))):Ga=0,Fn<vi&&ci>=18?(bs+=e,bs>7&&(bs=0,Es(Fn+1))):Fn>=vi&&(bs=0)}else bs=0;Nv(e),Wv(e),ge.update(et.position.x,et.position.z,6),Kr(e),Vd(e),eo.update(e,et.position,Xe,Ot==="playing"),Xv(e),th.update(e,et,eo,et.yaw,wn.biomeLabelAt(et.position.x,et.position.z)),et.onGround&&Math.hypot(et.velocity.x,et.velocity.z)>1.2&&qe.step(),vr.update(e),Jr.points.position.set(et.position.x,et.position.y,et.position.z),Jr.update(Cn,On.uniforms.uNight.value,on.getPixelRatio()),$v(e,t),Y.update(e),Qr-=e,Qr<=0&&(Qr=20,Y.settings.save&&Mr())}On&&On.mesh.position.copy(Zt.position),cn.uTime.value=Cn,ai&&(ai.setWet(Ot==="playing"?Ge.wet*(Ge.kind==="snow"?.5:1):0),ai.setDanger(Ot==="playing"?Xn((7-Fn)/7,0,1):0)),Ot!=="loading"&&ai.render(e)}Y.setLoading(0,"\u6B63\u5728\u96D5\u523B\u5927\u5730\u2026");requestAnimationFrame(jd);window.__voxel={get state(){return Ot},get player(){return et},get world(){return ge},get terrain(){return wn},get structures(){return wn.structureSites},get camera(){return Zt},get sunLight(){return ce},get renderer(){return on},get scene(){return xe},get sky(){return On},get hemi(){return _r},get ambient(){return $a},get inventory(){return me},get inventoryUI(){return ns},get mobs(){return eo},get ui(){return Y},get input(){return he},get health(){return Fn},get hunger(){return ci},get dayTime(){return Xe},get selected(){return Ie},get target(){return le},get breakProgress(){return ki},get prevRight(){return Kc},get frames(){return Xd},selectSlot:i=>{Ie=(i%9+9)%9,Y.renderHotbar(Ie),Pn()},get mode(){return Le},get spawnPoint(){return{...Oe}},setMode:i=>sh(i),setHunger:i=>Ts(i),sleepAt:(i,t,e)=>$d({x:i,y:t,z:e}),explodeAt:(i,t,e,n)=>Yd(i,t,e,n),get weather(){return li},setWeather:(i,t=!0)=>{i==="snow"?li.setSnow(t):li.setWeather(i,t)},strike:()=>li.strike(),enter:()=>Zd(),setTime:i=>{Xe=i,yi=!0},give:(i,t=1)=>me.add(i,t),heal:()=>Es(vi),damage:(i=2)=>no(i,!0),openInventory:()=>ih(),closeInventory:()=>Ya(),save:()=>Mr(),itemDef:we};window.addEventListener("beforeunload",()=>Mr());})();
