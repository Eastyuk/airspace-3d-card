var Sh="160",As={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ts={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},im=0,ku=1,sm=2;var Mf=1,rm=2,Ei=3,$i=0,rn=1,Ln=2;var Xi=0,pr=1,So=2,Hu=3,Gu=4,am=5,ds=100,om=101,lm=102,Vu=103,Wu=104,cm=200,hm=201,um=202,dm=203,Lc=204,Ic=205,fm=206,pm=207,mm=208,gm=209,_m=210,xm=211,ym=212,vm=213,bm=214,Mm=0,Sm=1,wm=2,wo=3,Em=4,Am=5,Tm=6,Rm=7,Sf=0,Cm=1,Pm=2,qi=0,Lm=1,Im=2,Dm=3,Um=4,Nm=5,Om=6;var wf=300,_r=301,xr=302,Dc=303,Uc=304,sl=306,Nc=1e3,ti=1001,Oc=1002,nn=1003,Xu=1004;var Kl=1005;var bn=1006,Fm=1007;var aa=1008;var Yi=1009,Bm=1010,zm=1011,wh=1012,Ef=1013,Vi=1014,Wi=1015,oa=1016,Af=1017,Tf=1018,ps=1020,km=1021,ei=1023,Hm=1024,Gm=1025,ms=1026,yr=1027,Eh=1028,Rf=1029,Vm=1030,Cf=1031,Pf=1033,Ql=33776,tc=33777,ec=33778,nc=33779,qu=35840,Yu=35841,$u=35842,Zu=35843,Lf=36196,Ju=37492,ju=37496,Ku=37808,Qu=37809,td=37810,ed=37811,nd=37812,id=37813,sd=37814,rd=37815,ad=37816,od=37817,ld=37818,cd=37819,hd=37820,ud=37821,ic=36492,dd=36494,fd=36495,Wm=36283,pd=36284,md=36285,gd=36286;var Eo=2300,Ao=2301,sc=2302,_d=2400,xd=2401,yd=2402;var If=3e3,gs=3001,Xm=3200,qm=3201,Ym=0,$m=1,Gn="",sn="srgb",Ti="srgb-linear",Ah="display-p3",rl="display-p3-linear",To="linear",Re="srgb",Ro="rec709",Co="p3";var Ys=7680;var vd=519,Zm=512,Jm=513,jm=514,Df=515,Km=516,Qm=517,tg=518,eg=519,Fc=35044;var bd="300 es",Bc=1035,Ai=2e3,Po=2001,di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Md=1234567,ta=Math.PI/180,la=180/Math.PI;function ui(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function Xe(i,t,e){return Math.max(t,Math.min(e,i))}function Th(i,t){return(i%t+t)%t}function ng(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ig(i,t,e){return i!==t?(e-i)/(t-i):0}function ea(i,t,e){return(1-e)*i+e*t}function sg(i,t,e,n){return ea(i,t,1-Math.exp(-e*n))}function rg(i,t=1){return t-Math.abs(Th(i,t*2)-t)}function ag(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function og(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function lg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function cg(i,t){return i+Math.random()*(t-i)}function hg(i){return i*(.5-Math.random())}function ug(i){i!==void 0&&(Md=i);let t=Md+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function dg(i){return i*ta}function fg(i){return i*la}function zc(i){return(i&i-1)===0&&i!==0}function pg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Lo(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function mg(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ci(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Me(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var al={DEG2RAD:ta,RAD2DEG:la,generateUUID:ui,clamp:Xe,euclideanModulo:Th,mapLinear:ng,inverseLerp:ig,lerp:ea,damp:sg,pingpong:rg,smoothstep:ag,smootherstep:og,randInt:lg,randFloat:cg,randFloatSpread:hg,seededRandom:ug,degToRad:dg,radToDeg:fg,isPowerOfTwo:zc,ceilPowerOfTwo:pg,floorPowerOfTwo:Lo,setQuaternionFromProperEuler:mg,normalize:Me,denormalize:ci},_t=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},he=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],y=s[0],m=s[3],p=s[6],E=s[1],x=s[4],b=s[7],P=s[2],R=s[5],C=s[8];return r[0]=o*y+a*E+l*P,r[3]=o*m+a*x+l*R,r[6]=o*p+a*b+l*C,r[1]=c*y+h*E+u*P,r[4]=c*m+h*x+u*R,r[7]=c*p+h*b+u*C,r[2]=d*y+f*E+g*P,r[5]=d*m+f*x+g*R,r[8]=d*p+f*b+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(rc.makeScale(t,e)),this}rotate(t){return this.premultiply(rc.makeRotation(-t)),this}translate(t,e){return this.premultiply(rc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},rc=new he;function Uf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Io(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gg(){let i=Io("canvas");return i.style.display="block",i}var Sd={};function na(i){i in Sd||(Sd[i]=!0,console.warn(i))}var wd=new he().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ed=new he().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Xa={[Ti]:{transfer:To,primaries:Ro,toReference:i=>i,fromReference:i=>i},[sn]:{transfer:Re,primaries:Ro,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[rl]:{transfer:To,primaries:Co,toReference:i=>i.applyMatrix3(Ed),fromReference:i=>i.applyMatrix3(wd)},[Ah]:{transfer:Re,primaries:Co,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Ed),fromReference:i=>i.applyMatrix3(wd).convertLinearToSRGB()}},_g=new Set([Ti,rl]),Se={enabled:!0,_workingColorSpace:Ti,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!_g.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Xa[t].toReference,s=Xa[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Xa[i].primaries},getTransfer:function(i){return i===Gn?To:Xa[i].transfer}};function mr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ac(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $s,Do=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{$s===void 0&&($s=Io("canvas")),$s.width=t.width,$s.height=t.height;let n=$s.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=$s}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Io("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=mr(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mr(e[n]/255)*255):e[n]=mr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xg=0,Uo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=ui(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(oc(s[o].image)):r.push(oc(s[o]))}else r=oc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function oc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Do.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var yg=0,In=class i extends di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ti,s=ti,r=bn,o=aa,a=ei,l=Yi,c=i.DEFAULT_ANISOTROPY,h=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=ui(),this.name="",this.source=new Uo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(na("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===gs?sn:Gn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Nc:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case Oc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Nc:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case Oc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return na("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===sn?gs:If}set encoding(t){na("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===gs?sn:Gn}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=wf;In.DEFAULT_ANISOTROPY=1;var Ne=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,b=(f+1)/2,P=(p+1)/2,R=(h+d)/4,C=(u+y)/4,X=(g+m)/4;return x>b&&x>P?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=R/n,r=C/n):b>P?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=R/s,r=X/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=C/r,s=X/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(u-y)/E,this.z=(d-h)/E,this.w=Math.acos((c+f+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kc=class extends di{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(na("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===gs?sn:Gn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new In(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Uo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ri=class extends kc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},No=class extends In{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hc=class extends In{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ni=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=y;return}if(u!==y||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*y,E=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let P=Math.sqrt(x),R=Math.atan2(P,p*E);m=Math.sin(m*R)/P,a=Math.sin(a*R)/P}let b=a*E;if(l=l*m+d*b,c=c*m+f*b,h=h*m+g*b,u=u*m+y*b,m===1-a){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ad.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ad.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return lc.copy(this).projectOnVector(t),this.sub(lc)}reflect(t){return this.sub(lc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lc=new I,Ad=new ni,Mn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qa.copy(n.boundingBox)),qa.applyMatrix4(t.matrixWorld),this.union(qa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($r),Ya.subVectors(this.max,$r),Zs.subVectors(t.a,$r),Js.subVectors(t.b,$r),js.subVectors(t.c,$r),Bi.subVectors(Js,Zs),zi.subVectors(js,Js),os.subVectors(Zs,js);let e=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-os.z,os.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,os.z,0,-os.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-os.y,os.x,0];return!cc(e,Zs,Js,js,Ya)||(e=[1,0,0,0,1,0,0,0,1],!cc(e,Zs,Js,js,Ya))?!1:($a.crossVectors(Bi,zi),e=[$a.x,$a.y,$a.z],cc(e,Zs,Js,js,Ya))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},vi=[new I,new I,new I,new I,new I,new I,new I,new I],Jn=new I,qa=new Mn,Zs=new I,Js=new I,js=new I,Bi=new I,zi=new I,os=new I,$r=new I,Ya=new I,$a=new I,ls=new I;function cc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ls.fromArray(i,r);let a=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),l=t.dot(ls),c=e.dot(ls),h=n.dot(ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var vg=new Mn,Zr=new I,hc=new I,Dn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):vg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zr.subVectors(t,this.center);let e=Zr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Zr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zr.copy(t.center).add(hc)),this.expandByPoint(Zr.copy(t.center).sub(hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},bi=new I,uc=new I,Za=new I,ki=new I,dc=new I,Ja=new I,fc=new I,xs=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){uc.copy(t).add(e).multiplyScalar(.5),Za.copy(e).sub(t).normalize(),ki.copy(this.origin).sub(uc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Za),a=ki.dot(this.direction),l=-ki.dot(Za),c=ki.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let y=1/h;u*=y,d*=y,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(uc).addScaledVector(Za,d),f}intersectSphere(t,e){bi.subVectors(t.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,n,s,r){dc.subVectors(e,t),Ja.subVectors(n,t),fc.crossVectors(dc,Ja);let o=this.direction.dot(fc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ki.subVectors(this.origin,t);let l=a*this.direction.dot(Ja.crossVectors(ki,Ja));if(l<0)return null;let c=a*this.direction.dot(dc.cross(ki));if(c<0||l+c>o)return null;let h=-a*ki.dot(fc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Te=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,y,m)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ks.setFromMatrixColumn(t,0).length(),r=1/Ks.setFromMatrixColumn(t,1).length(),o=1/Ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,y=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-y*c,e[9]=-a*l,e[2]=y-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,y=c*u;e[0]=d+y*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=y+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,y=c*u;e[0]=d-y*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=y-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,y=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=y-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-y*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bg,t,Mg)}lookAt(t,e,n){let s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Hi.crossVectors(n,Cn),Hi.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Hi.crossVectors(n,Cn)),Hi.normalize(),ja.crossVectors(Cn,Hi),s[0]=Hi.x,s[4]=ja.x,s[8]=Cn.x,s[1]=Hi.y,s[5]=ja.y,s[9]=Cn.y,s[2]=Hi.z,s[6]=ja.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],y=n[6],m=n[10],p=n[14],E=n[3],x=n[7],b=n[11],P=n[15],R=s[0],C=s[4],X=s[8],M=s[12],w=s[1],O=s[5],Q=s[9],lt=s[13],U=s[2],F=s[6],Y=s[10],j=s[14],q=s[3],H=s[7],at=s[11],ct=s[15];return r[0]=o*R+a*w+l*U+c*q,r[4]=o*C+a*O+l*F+c*H,r[8]=o*X+a*Q+l*Y+c*at,r[12]=o*M+a*lt+l*j+c*ct,r[1]=h*R+u*w+d*U+f*q,r[5]=h*C+u*O+d*F+f*H,r[9]=h*X+u*Q+d*Y+f*at,r[13]=h*M+u*lt+d*j+f*ct,r[2]=g*R+y*w+m*U+p*q,r[6]=g*C+y*O+m*F+p*H,r[10]=g*X+y*Q+m*Y+p*at,r[14]=g*M+y*lt+m*j+p*ct,r[3]=E*R+x*w+b*U+P*q,r[7]=E*C+x*O+b*F+P*H,r[11]=E*X+x*Q+b*Y+P*at,r[15]=E*M+x*lt+b*j+P*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],y=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+y*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],y=t[13],m=t[14],p=t[15],E=u*m*c-y*d*c+y*l*f-a*m*f-u*l*p+a*d*p,x=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,b=h*y*c-g*u*c+g*a*f-o*y*f-h*a*p+o*u*p,P=g*u*l-h*y*l-g*a*d+o*y*d+h*a*m-o*u*m,R=e*E+n*x+s*b+r*P;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/R;return t[0]=E*C,t[1]=(y*d*r-u*m*r-y*s*f+n*m*f+u*s*p-n*d*p)*C,t[2]=(a*m*r-y*l*r+y*s*c-n*m*c-a*s*p+n*l*p)*C,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*C,t[4]=x*C,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*C,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*C,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*C,t[8]=b*C,t[9]=(g*u*r-h*y*r-g*n*f+e*y*f+h*n*p-e*u*p)*C,t[10]=(o*y*r-g*a*r+g*n*c-e*y*c-o*n*p+e*a*p)*C,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*C,t[12]=P*C,t[13]=(h*y*s-g*u*s+g*n*d-e*y*d-h*n*m+e*u*m)*C,t[14]=(g*a*s-o*y*s-g*n*l+e*y*l+o*n*m-e*a*m)*C,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,y=o*h,m=o*u,p=a*u,E=l*c,x=l*h,b=l*u,P=n.x,R=n.y,C=n.z;return s[0]=(1-(y+p))*P,s[1]=(f+b)*P,s[2]=(g-x)*P,s[3]=0,s[4]=(f-b)*R,s[5]=(1-(d+p))*R,s[6]=(m+E)*R,s[7]=0,s[8]=(g+x)*C,s[9]=(m-E)*C,s[10]=(1-(d+y))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ks.set(s[0],s[1],s[2]).length(),o=Ks.set(s[4],s[5],s[6]).length(),a=Ks.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],jn.copy(this);let c=1/r,h=1/o,u=1/a;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=u,jn.elements[9]*=u,jn.elements[10]*=u,e.setFromRotationMatrix(jn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ai){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,g;if(a===Ai)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Po)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ai){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*c,f=(n+s)*h,g,y;if(a===Ai)g=(o+r)*u,y=-2*u;else if(a===Po)g=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ks=new I,jn=new Te,bg=new I(0,0,0),Mg=new I(1,1,1),Hi=new I,ja=new I,Cn=new I,Td=new Te,Rd=new ni,Oo=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Td.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Td,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rd.setFromEuler(this),this.setFromQuaternion(Rd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oo.DEFAULT_ORDER="XYZ";var Fo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sg=0,Cd=new I,Qs=new ni,Mi=new Te,Ka=new I,Jr=new I,wg=new I,Eg=new ni,Pd=new I(1,0,0),Ld=new I(0,1,0),Id=new I(0,0,1),Ag={type:"added"},Tg={type:"removed"},Un=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new Oo,n=new ni,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Te},normalMatrix:{value:new he}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.premultiply(Qs),this}rotateX(t){return this.rotateOnAxis(Pd,t)}rotateY(t){return this.rotateOnAxis(Ld,t)}rotateZ(t){return this.rotateOnAxis(Id,t)}translateOnAxis(t,e){return Cd.copy(t).applyQuaternion(this.quaternion),this.position.add(Cd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pd,t)}translateY(t){return this.translateOnAxis(Ld,t)}translateZ(t){return this.translateOnAxis(Id,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ka.copy(t):Ka.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Jr,Ka,this.up):Mi.lookAt(Ka,Jr,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(Mi),this.quaternion.premultiply(Qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Ag)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tg)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,t,wg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,Eg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Un.DEFAULT_UP=new I(0,1,0);Un.DEFAULT_MATRIX_AUTO_UPDATE=!0;Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=new I,Si=new I,pc=new I,wi=new I,tr=new I,er=new I,Dd=new I,mc=new I,gc=new I,_c=new I,Qa=!1,hr=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Kn.subVectors(t,e),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Kn.subVectors(s,e),Si.subVectors(n,e),pc.subVectors(t,e);let o=Kn.dot(Kn),a=Kn.dot(Si),l=Kn.dot(pc),c=Si.dot(Si),h=Si.dot(pc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getUV(t,e,n,s,r,o,a,l){return Qa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Qa=!0),this.getInterpolation(t,e,n,s,r,o,a,l)}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(o,wi.y),l.addScaledVector(a,wi.z),l)}static isFrontFacing(t,e,n,s){return Kn.subVectors(n,e),Si.subVectors(t,e),Kn.cross(Si).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Kn.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return Qa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Qa=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;tr.subVectors(s,n),er.subVectors(r,n),mc.subVectors(t,n);let l=tr.dot(mc),c=er.dot(mc);if(l<=0&&c<=0)return e.copy(n);gc.subVectors(t,s);let h=tr.dot(gc),u=er.dot(gc);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(tr,o);_c.subVectors(t,r);let f=tr.dot(_c),g=er.dot(_c);if(g>=0&&f<=g)return e.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(er,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Dd.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Dd,a);let p=1/(m+y+d);return o=y*p,a=d*p,e.copy(n).addScaledVector(tr,o).addScaledVector(er,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},to={h:0,s:0,l:0};function xc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Se.workingColorSpace){if(t=Th(t,1),e=Xe(e,0,1),n=Xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=xc(o,r,t+1/3),this.g=xc(o,r,t),this.b=xc(o,r,t-1/3)}return Se.toWorkingColorSpace(this,s),this}setStyle(t,e=sn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let n=Nf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mr(t.r),this.g=mr(t.g),this.b=mr(t.b),this}copyLinearToSRGB(t){return this.r=ac(t.r),this.g=ac(t.g),this.b=ac(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return Se.fromWorkingColorSpace(fn.copy(this),t),Math.round(Xe(fn.r*255,0,255))*65536+Math.round(Xe(fn.g*255,0,255))*256+Math.round(Xe(fn.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.fromWorkingColorSpace(fn.copy(this),e);let n=fn.r,s=fn.g,r=fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Se.workingColorSpace){return Se.fromWorkingColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=sn){Se.fromWorkingColorSpace(fn.copy(this),t);let e=fn.r,n=fn.g,s=fn.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+e,Gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gi),t.getHSL(to);let n=ea(Gi.h,to.h,e),s=ea(Gi.s,to.s,e),r=ea(Gi.l,to.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Gt;Gt.NAMES=Nf;var Rg=0,Zi=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=pr,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lc,this.blendDst=Ic,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=wo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ys,this.stencilZFail=Ys,this.stencilZPass=Ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==pr&&(n.blending=this.blending),this.side!==$i&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Lc&&(n.blendSrc=this.blendSrc),this.blendDst!==Ic&&(n.blendDst=this.blendDst),this.blendEquation!==ds&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==wo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ys=class extends Zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Sf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var We=new I,eo=new _t,se=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Fc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Wi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)eo.fromBufferAttribute(this,e),eo.applyMatrix3(t),this.setXY(e,eo.x,eo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ci(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ci(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ci(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ci(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ci(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fc&&(t.usage=this.usage),t}};var Bo=class extends se{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var zo=class extends se{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ee=class extends se{constructor(t,e,n){super(new Float32Array(t),e,n)}};var Cg=0,Hn=new Te,yc=new Un,nr=new I,Pn=new Mn,jr=new Mn,Qe=new I,fe=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Uf(t)?zo:Bo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new he().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,n){return Hn.makeTranslation(t,e,n),this.applyMatrix4(Hn),this}scale(t,e,n){return Hn.makeScale(t,e,n),this.applyMatrix4(Hn),this}lookAt(t){return yc.lookAt(t),yc.updateMatrix(),this.applyMatrix4(yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ee(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];jr.setFromBufferAttribute(a),this.morphTargetsRelative?(Qe.addVectors(Pn.min,jr.min),Pn.expandByPoint(Qe),Qe.addVectors(Pn.max,jr.max),Pn.expandByPoint(Qe)):(Pn.expandByPoint(jr.min),Pn.expandByPoint(jr.max))}Pn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Qe.fromBufferAttribute(a,c),l&&(nr.fromBufferAttribute(t,c),Qe.add(nr)),s=Math.max(s,n.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new se(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let w=0;w<a;w++)c[w]=new I,h[w]=new I;let u=new I,d=new I,f=new I,g=new _t,y=new _t,m=new _t,p=new I,E=new I;function x(w,O,Q){u.fromArray(s,w*3),d.fromArray(s,O*3),f.fromArray(s,Q*3),g.fromArray(o,w*2),y.fromArray(o,O*2),m.fromArray(o,Q*2),d.sub(u),f.sub(u),y.sub(g),m.sub(g);let lt=1/(y.x*m.y-m.x*y.y);isFinite(lt)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(f,-y.y).multiplyScalar(lt),E.copy(f).multiplyScalar(y.x).addScaledVector(d,-m.x).multiplyScalar(lt),c[w].add(p),c[O].add(p),c[Q].add(p),h[w].add(E),h[O].add(E),h[Q].add(E))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let w=0,O=b.length;w<O;++w){let Q=b[w],lt=Q.start,U=Q.count;for(let F=lt,Y=lt+U;F<Y;F+=3)x(n[F+0],n[F+1],n[F+2])}let P=new I,R=new I,C=new I,X=new I;function M(w){C.fromArray(r,w*3),X.copy(C);let O=c[w];P.copy(O),P.sub(C.multiplyScalar(C.dot(O))).normalize(),R.crossVectors(X,O);let lt=R.dot(h[w])<0?-1:1;l[w*4]=P.x,l[w*4+1]=P.y,l[w*4+2]=P.z,l[w*4+3]=lt}for(let w=0,O=b.length;w<O;++w){let Q=b[w],lt=Q.start,U=Q.count;for(let F=lt,Y=lt+U;F<Y;F+=3)M(n[F+0]),M(n[F+1]),M(n[F+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),y=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new se(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ud=new Te,cs=new xs,no=new Dn,Nd=new I,ir=new I,sr=new I,rr=new I,vc=new I,io=new I,so=new _t,ro=new _t,ao=new _t,Od=new I,Fd=new I,Bd=new I,oo=new I,lo=new I,He=class extends Un{constructor(t=new fe,e=new ys){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){io.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(vc.fromBufferAttribute(u,t),o?io.addScaledVector(vc,h):io.addScaledVector(vc.sub(e),h))}e.add(io)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(r),cs.copy(t.ray).recast(t.near),!(no.containsPoint(cs.origin)===!1&&(cs.intersectSphere(no,Nd)===null||cs.origin.distanceToSquared(Nd)>(t.far-t.near)**2))&&(Ud.copy(r).invert(),cs.copy(t.ray).applyMatrix4(Ud),!(n.boundingBox!==null&&cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,cs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=o[m.materialIndex],E=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=E,P=x;b<P;b+=3){let R=a.getX(b),C=a.getX(b+1),X=a.getX(b+2);s=co(this,p,t,n,c,h,u,R,C,X),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let E=a.getX(m),x=a.getX(m+1),b=a.getX(m+2);s=co(this,o,t,n,c,h,u,E,x,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=o[m.materialIndex],E=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=E,P=x;b<P;b+=3){let R=b,C=b+1,X=b+2;s=co(this,p,t,n,c,h,u,R,C,X),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let E=m,x=m+1,b=m+2;s=co(this,o,t,n,c,h,u,E,x,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Pg(i,t,e,n,s,r,o,a){let l;if(t.side===rn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===$i,a),l===null)return null;lo.copy(a),lo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(lo);return c<e.near||c>e.far?null:{distance:c,point:lo.clone(),object:i}}function co(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,ir),i.getVertexPosition(l,sr),i.getVertexPosition(c,rr);let h=Pg(i,t,e,n,ir,sr,rr,oo);if(h){s&&(so.fromBufferAttribute(s,a),ro.fromBufferAttribute(s,l),ao.fromBufferAttribute(s,c),h.uv=hr.getInterpolation(oo,ir,sr,rr,so,ro,ao,new _t)),r&&(so.fromBufferAttribute(r,a),ro.fromBufferAttribute(r,l),ao.fromBufferAttribute(r,c),h.uv1=hr.getInterpolation(oo,ir,sr,rr,so,ro,ao,new _t),h.uv2=h.uv1),o&&(Od.fromBufferAttribute(o,a),Fd.fromBufferAttribute(o,l),Bd.fromBufferAttribute(o,c),h.normal=hr.getInterpolation(oo,ir,sr,rr,Od,Fd,Bd,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new I,materialIndex:0};hr.getNormal(ir,sr,rr,u.normal),h.face=u}return h}var tn=class i extends fe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(u,2));function g(y,m,p,E,x,b,P,R,C,X,M){let w=b/C,O=P/X,Q=b/2,lt=P/2,U=R/2,F=C+1,Y=X+1,j=0,q=0,H=new I;for(let at=0;at<Y;at++){let ct=at*O-lt;for(let Rt=0;Rt<F;Rt++){let tt=Rt*w-Q;H[y]=tt*E,H[m]=ct*x,H[p]=U,c.push(H.x,H.y,H.z),H[y]=0,H[m]=0,H[p]=R>0?1:-1,h.push(H.x,H.y,H.z),u.push(Rt/C),u.push(1-at/X),j+=1}}for(let at=0;at<X;at++)for(let ct=0;ct<C;ct++){let Rt=d+ct+F*at,tt=d+ct+F*(at+1),it=d+(ct+1)+F*(at+1),ft=d+(ct+1)+F*at;l.push(Rt,tt,ft),l.push(tt,it,ft),q+=6}a.addGroup(f,q,M),f+=q,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function vr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function gn(i){let t={};for(let e=0;e<i.length;e++){let n=vr(i[e]);for(let s in n)t[s]=n[s]}return t}function Lg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Of(i){return i.getRenderTarget()===null?i.outputColorSpace:Se.workingColorSpace}var ol={clone:vr,merge:gn},Ig=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends Zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ig,this.fragmentShader=Dg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vr(t.uniforms),this.uniformsGroups=Lg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ko=class extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=Ai}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_n=class extends ko{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=la*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ta*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return la*2*Math.atan(Math.tan(ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ta*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ar=-90,or=1,Gc=class extends Un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(ar,or,t,e);s.layers=this.layers,this.add(s);let r=new _n(ar,or,t,e);r.layers=this.layers,this.add(r);let o=new _n(ar,or,t,e);o.layers=this.layers,this.add(o);let a=new _n(ar,or,t,e);a.layers=this.layers,this.add(a);let l=new _n(ar,or,t,e);l.layers=this.layers,this.add(l);let c=new _n(ar,or,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Po)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ho=class extends In{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:_r,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Vc=class extends Ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(na("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===gs?sn:Gn),this.texture=new Ho(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:bn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tn(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Xi});r.uniforms.tEquirect.value=e;let o=new He(s,r),a=e.minFilter;return e.minFilter===aa&&(e.minFilter=bn),new Gc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},bc=new I,Ug=new I,Ng=new he,Qn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=bc.subVectors(n,e).cross(Ug.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(bc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ng.getNormalMatrix(t),s=this.coplanarPoint(bc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},hs=new Dn,ho=new I,Go=class{constructor(t=new Qn,e=new Qn,n=new Qn,s=new Qn,r=new Qn,o=new Qn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ai){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],y=s[10],m=s[11],p=s[12],E=s[13],x=s[14],b=s[15];if(n[0].setComponents(l-r,d-c,m-f,b-p).normalize(),n[1].setComponents(l+r,d+c,m+f,b+p).normalize(),n[2].setComponents(l+o,d+h,m+g,b+E).normalize(),n[3].setComponents(l-o,d-h,m-g,b-E).normalize(),n[4].setComponents(l-a,d-u,m-y,b-x).normalize(),e===Ai)n[5].setComponents(l+a,d+u,m+y,b+x).normalize();else if(e===Po)n[5].setComponents(a,u,y,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){return hs.center.set(0,0,0),hs.radius=.7071067811865476,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ho.x=s.normal.x>0?t.max.x:t.min.x,ho.y=s.normal.y>0?t.max.y:t.min.y,ho.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ho)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ff(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Og(i,t){let e=t.isWebGL2,n=new WeakMap;function s(c,h){let u=c.array,d=c.usage,f=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,d),c.onUploadCallback();let y;if(u instanceof Float32Array)y=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)y=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)y=i.SHORT;else if(u instanceof Uint32Array)y=i.UNSIGNED_INT;else if(u instanceof Int32Array)y=i.INT;else if(u instanceof Int8Array)y=i.BYTE;else if(u instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:y,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,u){let d=h.array,f=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,c),f.count===-1&&g.length===0&&i.bufferSubData(u,0,d),g.length!==0){for(let y=0,m=g.length;y<m;y++){let p=g[y];e?i.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):i.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(e?i.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):i.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var Wc=class i extends fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let E=p*d-o;for(let x=0;x<c;x++){let b=x*u-r;g.push(b,-E,0),y.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<a;E++){let x=E+c*p,b=E+c*(p+1),P=E+1+c*(p+1),R=E+1+c*p;f.push(x,b,R),f.push(b,P,R)}this.setIndex(f),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(y,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Fg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bg=`#ifdef USE_ALPHAHASH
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
#endif`,zg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hg=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Gg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vg=`#ifdef USE_AOMAP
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
#endif`,Wg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xg=`#ifdef USE_BATCHING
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
#endif`,qg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Yg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jg=`#ifdef USE_IRIDESCENCE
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
#endif`,jg=`#ifdef USE_BUMPMAP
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
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,n0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,r0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,a0=`#define PI 3.141592653589793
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
} // validated`,o0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,l0=`vec3 transformedNormal = objectNormal;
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
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f0="gl_FragColor = linearToOutputTexel( gl_FragColor );",p0=`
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
}`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,M0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w0=`#ifdef USE_GRADIENTMAP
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
}`,E0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,A0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,C0=`uniform bool receiveShadow;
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
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,L0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N0=`PhysicalMaterial material;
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
#endif`,O0=`struct PhysicalMaterial {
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
}`,F0=`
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
#endif`,B0=`#if defined( RE_IndirectDiffuse )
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
#endif`,z0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,V0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,W0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Y0=`#if defined( USE_POINTS_UV )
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
#endif`,$0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,j0=`#ifdef USE_MORPHNORMALS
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
#endif`,K0=`#ifdef USE_MORPHTARGETS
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
#endif`,Q0=`#ifdef USE_MORPHTARGETS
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
#endif`,t_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,e_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,r_=`#ifdef USE_NORMALMAP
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
#endif`,a_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,d_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,__=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,b_=`float getShadowMask() {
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
}`,M_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S_=`#ifdef USE_SKINNING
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
#endif`,w_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,E_=`#ifdef USE_SKINNING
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
#endif`,A_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P_=`#ifdef USE_TRANSMISSION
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
#endif`,L_=`#ifdef USE_TRANSMISSION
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
#endif`,I_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,O_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F_=`uniform sampler2D t2D;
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
}`,B_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,k_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G_=`#include <common>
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
}`,V_=`#if DEPTH_PACKING == 3200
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
}`,W_=`#define DISTANCE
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
}`,X_=`#define DISTANCE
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
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$_=`uniform float scale;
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
}`,Z_=`uniform vec3 diffuse;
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
}`,J_=`#include <common>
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
}`,j_=`uniform vec3 diffuse;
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
}`,K_=`#define LAMBERT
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
}`,Q_=`#define LAMBERT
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
}`,tx=`#define MATCAP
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
}`,ex=`#define MATCAP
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
}`,nx=`#define NORMAL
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
}`,ix=`#define NORMAL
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
}`,sx=`#define PHONG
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
}`,rx=`#define PHONG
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
}`,ax=`#define STANDARD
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
}`,ox=`#define STANDARD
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
}`,lx=`#define TOON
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
}`,cx=`#define TOON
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
}`,hx=`uniform float size;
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
}`,ux=`uniform vec3 diffuse;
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
}`,dx=`#include <common>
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
}`,fx=`uniform vec3 color;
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
}`,px=`uniform float rotation;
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
}`,mx=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:Fg,alphahash_pars_fragment:Bg,alphamap_fragment:zg,alphamap_pars_fragment:kg,alphatest_fragment:Hg,alphatest_pars_fragment:Gg,aomap_fragment:Vg,aomap_pars_fragment:Wg,batching_pars_vertex:Xg,batching_vertex:qg,begin_vertex:Yg,beginnormal_vertex:$g,bsdfs:Zg,iridescence_fragment:Jg,bumpmap_pars_fragment:jg,clipping_planes_fragment:Kg,clipping_planes_pars_fragment:Qg,clipping_planes_pars_vertex:t0,clipping_planes_vertex:e0,color_fragment:n0,color_pars_fragment:i0,color_pars_vertex:s0,color_vertex:r0,common:a0,cube_uv_reflection_fragment:o0,defaultnormal_vertex:l0,displacementmap_pars_vertex:c0,displacementmap_vertex:h0,emissivemap_fragment:u0,emissivemap_pars_fragment:d0,colorspace_fragment:f0,colorspace_pars_fragment:p0,envmap_fragment:m0,envmap_common_pars_fragment:g0,envmap_pars_fragment:_0,envmap_pars_vertex:x0,envmap_physical_pars_fragment:P0,envmap_vertex:y0,fog_vertex:v0,fog_pars_vertex:b0,fog_fragment:M0,fog_pars_fragment:S0,gradientmap_pars_fragment:w0,lightmap_fragment:E0,lightmap_pars_fragment:A0,lights_lambert_fragment:T0,lights_lambert_pars_fragment:R0,lights_pars_begin:C0,lights_toon_fragment:L0,lights_toon_pars_fragment:I0,lights_phong_fragment:D0,lights_phong_pars_fragment:U0,lights_physical_fragment:N0,lights_physical_pars_fragment:O0,lights_fragment_begin:F0,lights_fragment_maps:B0,lights_fragment_end:z0,logdepthbuf_fragment:k0,logdepthbuf_pars_fragment:H0,logdepthbuf_pars_vertex:G0,logdepthbuf_vertex:V0,map_fragment:W0,map_pars_fragment:X0,map_particle_fragment:q0,map_particle_pars_fragment:Y0,metalnessmap_fragment:$0,metalnessmap_pars_fragment:Z0,morphcolor_vertex:J0,morphnormal_vertex:j0,morphtarget_pars_vertex:K0,morphtarget_vertex:Q0,normal_fragment_begin:t_,normal_fragment_maps:e_,normal_pars_fragment:n_,normal_pars_vertex:i_,normal_vertex:s_,normalmap_pars_fragment:r_,clearcoat_normal_fragment_begin:a_,clearcoat_normal_fragment_maps:o_,clearcoat_pars_fragment:l_,iridescence_pars_fragment:c_,opaque_fragment:h_,packing:u_,premultiplied_alpha_fragment:d_,project_vertex:f_,dithering_fragment:p_,dithering_pars_fragment:m_,roughnessmap_fragment:g_,roughnessmap_pars_fragment:__,shadowmap_pars_fragment:x_,shadowmap_pars_vertex:y_,shadowmap_vertex:v_,shadowmask_pars_fragment:b_,skinbase_vertex:M_,skinning_pars_vertex:S_,skinning_vertex:w_,skinnormal_vertex:E_,specularmap_fragment:A_,specularmap_pars_fragment:T_,tonemapping_fragment:R_,tonemapping_pars_fragment:C_,transmission_fragment:P_,transmission_pars_fragment:L_,uv_pars_fragment:I_,uv_pars_vertex:D_,uv_vertex:U_,worldpos_vertex:N_,background_vert:O_,background_frag:F_,backgroundCube_vert:B_,backgroundCube_frag:z_,cube_vert:k_,cube_frag:H_,depth_vert:G_,depth_frag:V_,distanceRGBA_vert:W_,distanceRGBA_frag:X_,equirect_vert:q_,equirect_frag:Y_,linedashed_vert:$_,linedashed_frag:Z_,meshbasic_vert:J_,meshbasic_frag:j_,meshlambert_vert:K_,meshlambert_frag:Q_,meshmatcap_vert:tx,meshmatcap_frag:ex,meshnormal_vert:nx,meshnormal_frag:ix,meshphong_vert:sx,meshphong_frag:rx,meshphysical_vert:ax,meshphysical_frag:ox,meshtoon_vert:lx,meshtoon_frag:cx,points_vert:hx,points_frag:ux,shadow_vert:dx,shadow_frag:fx,sprite_vert:px,sprite_frag:mx},Tt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},xn={basic:{uniforms:gn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:gn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:gn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:gn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:gn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:gn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:gn([Tt.points,Tt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:gn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:gn([Tt.common,Tt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:gn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:gn([Tt.sprite,Tt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:gn([Tt.common,Tt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:gn([Tt.lights,Tt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};xn.physical={uniforms:gn([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var uo={r:0,b:0,g:0};function gx(i,t,e,n,s,r,o){let a=new Gt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(m,p){let E=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?e:t).get(x)),x===null?y(a,l):x&&x.isColor&&(y(x,1),E=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||E)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),x&&(x.isCubeTexture||x.mapping===sl)?(h===void 0&&(h=new He(new tn(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:vr(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=Se.getTransfer(x.colorSpace)!==Re,(u!==x||d!==x.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new He(new Wc(2,2),new an({name:"BackgroundMaterial",uniforms:vr(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=Se.getTransfer(x.colorSpace)!==Re,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function y(m,p){m.getRGB(uo,Of(i)),n.buffers.color.setClear(uo.r,uo.g,uo.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),l=p,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,y(a,l)},render:g}}function _x(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=m(null),c=l,h=!1;function u(U,F,Y,j,q){let H=!1;if(o){let at=y(j,Y,F);c!==at&&(c=at,f(c.object)),H=p(U,j,Y,q),H&&E(U,j,Y,q)}else{let at=F.wireframe===!0;(c.geometry!==j.id||c.program!==Y.id||c.wireframe!==at)&&(c.geometry=j.id,c.program=Y.id,c.wireframe=at,H=!0)}q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(H||h)&&(h=!1,X(U,F,Y,j),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function f(U){return n.isWebGL2?i.bindVertexArray(U):r.bindVertexArrayOES(U)}function g(U){return n.isWebGL2?i.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function y(U,F,Y){let j=Y.wireframe===!0,q=a[U.id];q===void 0&&(q={},a[U.id]=q);let H=q[F.id];H===void 0&&(H={},q[F.id]=H);let at=H[j];return at===void 0&&(at=m(d()),H[j]=at),at}function m(U){let F=[],Y=[],j=[];for(let q=0;q<s;q++)F[q]=0,Y[q]=0,j[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:Y,attributeDivisors:j,object:U,attributes:{},index:null}}function p(U,F,Y,j){let q=c.attributes,H=F.attributes,at=0,ct=Y.getAttributes();for(let Rt in ct)if(ct[Rt].location>=0){let it=q[Rt],ft=H[Rt];if(ft===void 0&&(Rt==="instanceMatrix"&&U.instanceMatrix&&(ft=U.instanceMatrix),Rt==="instanceColor"&&U.instanceColor&&(ft=U.instanceColor)),it===void 0||it.attribute!==ft||ft&&it.data!==ft.data)return!0;at++}return c.attributesNum!==at||c.index!==j}function E(U,F,Y,j){let q={},H=F.attributes,at=0,ct=Y.getAttributes();for(let Rt in ct)if(ct[Rt].location>=0){let it=H[Rt];it===void 0&&(Rt==="instanceMatrix"&&U.instanceMatrix&&(it=U.instanceMatrix),Rt==="instanceColor"&&U.instanceColor&&(it=U.instanceColor));let ft={};ft.attribute=it,it&&it.data&&(ft.data=it.data),q[Rt]=ft,at++}c.attributes=q,c.attributesNum=at,c.index=j}function x(){let U=c.newAttributes;for(let F=0,Y=U.length;F<Y;F++)U[F]=0}function b(U){P(U,0)}function P(U,F){let Y=c.newAttributes,j=c.enabledAttributes,q=c.attributeDivisors;Y[U]=1,j[U]===0&&(i.enableVertexAttribArray(U),j[U]=1),q[U]!==F&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,F),q[U]=F)}function R(){let U=c.newAttributes,F=c.enabledAttributes;for(let Y=0,j=F.length;Y<j;Y++)F[Y]!==U[Y]&&(i.disableVertexAttribArray(Y),F[Y]=0)}function C(U,F,Y,j,q,H,at){at===!0?i.vertexAttribIPointer(U,F,Y,q,H):i.vertexAttribPointer(U,F,Y,j,q,H)}function X(U,F,Y,j){if(n.isWebGL2===!1&&(U.isInstancedMesh||j.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let q=j.attributes,H=Y.getAttributes(),at=F.defaultAttributeValues;for(let ct in H){let Rt=H[ct];if(Rt.location>=0){let tt=q[ct];if(tt===void 0&&(ct==="instanceMatrix"&&U.instanceMatrix&&(tt=U.instanceMatrix),ct==="instanceColor"&&U.instanceColor&&(tt=U.instanceColor)),tt!==void 0){let it=tt.normalized,ft=tt.itemSize,vt=e.get(tt);if(vt===void 0)continue;let Mt=vt.buffer,Dt=vt.type,Ht=vt.bytesPerElement,It=n.isWebGL2===!0&&(Dt===i.INT||Dt===i.UNSIGNED_INT||tt.gpuType===Ef);if(tt.isInterleavedBufferAttribute){let Zt=tt.data,D=Zt.stride,bt=tt.offset;if(Zt.isInstancedInterleavedBuffer){for(let st=0;st<Rt.locationSize;st++)P(Rt.location+st,Zt.meshPerAttribute);U.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=Zt.meshPerAttribute*Zt.count)}else for(let st=0;st<Rt.locationSize;st++)b(Rt.location+st);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let st=0;st<Rt.locationSize;st++)C(Rt.location+st,ft/Rt.locationSize,Dt,it,D*Ht,(bt+ft/Rt.locationSize*st)*Ht,It)}else{if(tt.isInstancedBufferAttribute){for(let Zt=0;Zt<Rt.locationSize;Zt++)P(Rt.location+Zt,tt.meshPerAttribute);U.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Zt=0;Zt<Rt.locationSize;Zt++)b(Rt.location+Zt);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let Zt=0;Zt<Rt.locationSize;Zt++)C(Rt.location+Zt,ft/Rt.locationSize,Dt,it,ft*Ht,ft/Rt.locationSize*Zt*Ht,It)}}else if(at!==void 0){let it=at[ct];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(Rt.location,it);break;case 3:i.vertexAttrib3fv(Rt.location,it);break;case 4:i.vertexAttrib4fv(Rt.location,it);break;default:i.vertexAttrib1fv(Rt.location,it)}}}}R()}function M(){Q();for(let U in a){let F=a[U];for(let Y in F){let j=F[Y];for(let q in j)g(j[q].object),delete j[q];delete F[Y]}delete a[U]}}function w(U){if(a[U.id]===void 0)return;let F=a[U.id];for(let Y in F){let j=F[Y];for(let q in j)g(j[q].object),delete j[q];delete F[Y]}delete a[U.id]}function O(U){for(let F in a){let Y=a[F];if(Y[U.id]===void 0)continue;let j=Y[U.id];for(let q in j)g(j[q].object),delete j[q];delete Y[U.id]}}function Q(){lt(),h=!0,c!==l&&(c=l,f(c.object))}function lt(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:Q,resetDefaultState:lt,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfProgram:O,initAttributes:x,enableAttribute:b,disableUnusedAttributes:R}}function xx(i,t,e,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,d){if(d===0)return;let f,g;if(s)f=i,g="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,h,u,d),e.update(u,r,d)}function c(h,u,d){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let y=0;y<d;y++)g+=u[y];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function yx(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,b=o||t.has("OES_texture_float"),P=x&&b,R=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:y,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:E,vertexTextures:x,floatFragmentTextures:b,floatVertexTextures:P,maxSamples:R}}function vx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Qn,a=new he,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let E=r?0:n,x=E*4,b=p.clippingState||null;l.value=b,b=h(g,d,x,f);for(let P=0;P!==x;++P)b[P]=e[P];p.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=f+y*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,b=f;x!==y;++x,b+=4)o.copy(u[x]).applyMatrix4(E,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function bx(i){let t=new WeakMap;function e(o,a){return a===Dc?o.mapping=_r:a===Uc&&(o.mapping=xr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Dc||a===Uc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Vc(l.height/2);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Xc=class extends ko{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ur=4,zd=[.125,.215,.35,.446,.526,.582],fs=20,Mc=new Xc,kd=new Gt,Sc=null,wc=0,Ec=0,us=(1+Math.sqrt(5))/2,lr=1/us,Hd=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,us,lr),new I(0,us,-lr),new I(lr,0,us),new I(-lr,0,us),new I(us,lr,0),new I(-us,lr,0)],Vo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Sc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Ec=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Sc,wc,Ec),t.scissorTest=!1,fo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_r||t.mapping===xr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Sc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Ec=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:oa,format:ei,colorSpace:Ti,depthBuffer:!1},s=Gd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gd(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mx(r)),this._blurMaterial=Sx(r,t,e)}return s}_compileMaterial(t){let e=new He(this._lodPlanes[0],t);this._renderer.compile(e,Mc)}_sceneToCubeUV(t,e,n,s){let a=new _n(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(kd),h.toneMapping=qi,h.autoClear=!1;let f=new ys({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),g=new He(new tn,f),y=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,y=!0):(f.color.copy(kd),y=!0);for(let p=0;p<6;p++){let E=p%3;E===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):E===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let x=this._cubeSize;fo(s,E*x,p>2?x:0,x,x),h.setRenderTarget(s),y&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===_r||t.mapping===xr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new He(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;fo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Mc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Hd[(s-1)%Hd.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new He(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*fs-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):fs;m>fs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${fs}`);let p=[],E=0;for(let C=0;C<fs;++C){let X=C/y,M=Math.exp(-X*X/2);p.push(M),C===0?E+=M:C<m&&(E+=2*M)}for(let C=0;C<p.length;C++)p[C]=p[C]/E;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;let b=this._sizeLods[s],P=3*b*(s>x-ur?s-x+ur:0),R=4*(this._cubeSize-b);fo(e,P,R,3*b,2*b),l.setRenderTarget(e),l.render(u,Mc)}};function Mx(i){let t=[],e=[],n=[],s=i,r=i-ur+1+zd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ur?l=zd[o-i+ur-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,y=3,m=2,p=1,E=new Float32Array(y*g*f),x=new Float32Array(m*g*f),b=new Float32Array(p*g*f);for(let R=0;R<f;R++){let C=R%3*2/3-1,X=R>2?0:-1,M=[C,X,0,C+2/3,X,0,C+2/3,X+1,0,C,X,0,C+2/3,X+1,0,C,X+1,0];E.set(M,y*g*R),x.set(d,m*g*R);let w=[R,R,R,R,R,R];b.set(w,p*g*R)}let P=new fe;P.setAttribute("position",new se(E,y)),P.setAttribute("uv",new se(x,m)),P.setAttribute("faceIndex",new se(b,p)),t.push(P),s>ur&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Gd(i,t,e){let n=new Ri(i,t,e);return n.texture.mapping=sl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Sx(i,t,e){let n=new Float32Array(fs),s=new I(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:fs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rh(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Vd(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rh(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Wd(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Rh(){return`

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
	`}function wx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Dc||l===Uc,h=l===_r||l===xr;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new Vo(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new Vo(i));let d=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Ex(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ax(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let y=d.morphAttributes[g];for(let m=0,p=y.length;m<p;m++)t.remove(y[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let y=f[g];for(let m=0,p=y.length;m<p;m++)t.update(y[m],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,y=0;if(f!==null){let E=f.array;y=f.version;for(let x=0,b=E.length;x<b;x+=3){let P=E[x+0],R=E[x+1],C=E[x+2];d.push(P,R,R,C,C,P)}}else if(g!==void 0){let E=g.array;y=g.version;for(let x=0,b=E.length/3-1;x<b;x+=3){let P=x+0,R=x+1,C=x+2;d.push(P,R,R,C,C,P)}}else return;let m=new(Uf(d)?zo:Bo)(d,1);m.version=y;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Tx(i,t,e,n){let s=n.isWebGL2,r;function o(f){r=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function h(f,g){i.drawElements(r,g,a,f*l),e.update(g,r,1)}function u(f,g,y){if(y===0)return;let m,p;if(s)m=i,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,f*l,y),e.update(g,r,y)}function d(f,g,y){if(y===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<y;p++)this.render(f[p]/l,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,f,0,y);let p=0;for(let E=0;E<y;E++)p+=g[E];e.update(p,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function Rx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Cx(i,t){return i[0]-t[0]}function Px(i,t){return Math.abs(t[1])-Math.abs(i[1])}function Lx(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new Ne,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0,y=r.get(h);if(y===void 0||y.count!==g){let U=function(){Q.dispose(),r.delete(h),h.removeEventListener("dispose",U)};y!==void 0&&y.texture.dispose();let E=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,P=h.morphAttributes.position||[],R=h.morphAttributes.normal||[],C=h.morphAttributes.color||[],X=0;E===!0&&(X=1),x===!0&&(X=2),b===!0&&(X=3);let M=h.attributes.position.count*X,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let O=new Float32Array(M*w*4*g),Q=new No(O,M,w,g);Q.type=Wi,Q.needsUpdate=!0;let lt=X*4;for(let F=0;F<g;F++){let Y=P[F],j=R[F],q=C[F],H=M*w*4*F;for(let at=0;at<Y.count;at++){let ct=at*lt;E===!0&&(o.fromBufferAttribute(Y,at),O[H+ct+0]=o.x,O[H+ct+1]=o.y,O[H+ct+2]=o.z,O[H+ct+3]=0),x===!0&&(o.fromBufferAttribute(j,at),O[H+ct+4]=o.x,O[H+ct+5]=o.y,O[H+ct+6]=o.z,O[H+ct+7]=0),b===!0&&(o.fromBufferAttribute(q,at),O[H+ct+8]=o.x,O[H+ct+9]=o.y,O[H+ct+10]=o.z,O[H+ct+11]=q.itemSize===4?o.w:1)}}y={count:g,texture:Q,size:new _t(M,w)},r.set(h,y),h.addEventListener("dispose",U)}let m=0;for(let E=0;E<d.length;E++)m+=d[E];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",p),u.getUniforms().setValue(i,"morphTargetInfluences",d),u.getUniforms().setValue(i,"morphTargetsTexture",y.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",y.size)}else{let f=d===void 0?0:d.length,g=n[h.id];if(g===void 0||g.length!==f){g=[];for(let x=0;x<f;x++)g[x]=[x,0];n[h.id]=g}for(let x=0;x<f;x++){let b=g[x];b[0]=x,b[1]=d[x]}g.sort(Px);for(let x=0;x<8;x++)x<f&&g[x][1]?(a[x][0]=g[x][0],a[x][1]=g[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(Cx);let y=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let x=0;x<8;x++){let b=a[x],P=b[0],R=b[1];P!==Number.MAX_SAFE_INTEGER&&R?(y&&h.getAttribute("morphTarget"+x)!==y[P]&&h.setAttribute("morphTarget"+x,y[P]),m&&h.getAttribute("morphNormal"+x)!==m[P]&&h.setAttribute("morphNormal"+x,m[P]),s[x]=R,p+=R):(y&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),m&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let E=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",E),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function Ix(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Wo=class extends In{constructor(t,e,n,s,r,o,a,l,c,h){if(h=h!==void 0?h:ms,h!==ms&&h!==yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ms&&(n=Vi),n===void 0&&h===yr&&(n=ps),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:nn,this.minFilter=l!==void 0?l:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Bf=new In,zf=new Wo(1,1);zf.compareFunction=Df;var kf=new No,Hf=new Hc,Gf=new Ho,Xd=[],qd=[],Yd=new Float32Array(16),$d=new Float32Array(9),Zd=new Float32Array(4);function wr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Xd[s];if(r===void 0&&(r=new Float32Array(s),Xd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ll(i,t){let e=qd[t];e===void 0&&(e=new Int32Array(t),qd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Dx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function Nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function Ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function Fx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Je(e,n))return;Zd.set(n),i.uniformMatrix2fv(this.addr,!1,Zd),je(e,n)}}function Bx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Je(e,n))return;$d.set(n),i.uniformMatrix3fv(this.addr,!1,$d),je(e,n)}}function zx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Je(e,n))return;Yd.set(n),i.uniformMatrix4fv(this.addr,!1,Yd),je(e,n)}}function kx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function Gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function Vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function Wx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function Yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function $x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?zf:Bf;e.setTexture2D(t||r,s)}function Zx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Hf,s)}function Jx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Gf,s)}function jx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||kf,s)}function Kx(i){switch(i){case 5126:return Dx;case 35664:return Ux;case 35665:return Nx;case 35666:return Ox;case 35674:return Fx;case 35675:return Bx;case 35676:return zx;case 5124:case 35670:return kx;case 35667:case 35671:return Hx;case 35668:case 35672:return Gx;case 35669:case 35673:return Vx;case 5125:return Wx;case 36294:return Xx;case 36295:return qx;case 36296:return Yx;case 35678:case 36198:case 36298:case 36306:case 35682:return $x;case 35679:case 36299:case 36307:return Zx;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return jx}}function Qx(i,t){i.uniform1fv(this.addr,t)}function ty(i,t){let e=wr(t,this.size,2);i.uniform2fv(this.addr,e)}function ey(i,t){let e=wr(t,this.size,3);i.uniform3fv(this.addr,e)}function ny(i,t){let e=wr(t,this.size,4);i.uniform4fv(this.addr,e)}function iy(i,t){let e=wr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function sy(i,t){let e=wr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ry(i,t){let e=wr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ay(i,t){i.uniform1iv(this.addr,t)}function oy(i,t){i.uniform2iv(this.addr,t)}function ly(i,t){i.uniform3iv(this.addr,t)}function cy(i,t){i.uniform4iv(this.addr,t)}function hy(i,t){i.uniform1uiv(this.addr,t)}function uy(i,t){i.uniform2uiv(this.addr,t)}function dy(i,t){i.uniform3uiv(this.addr,t)}function fy(i,t){i.uniform4uiv(this.addr,t)}function py(i,t,e){let n=this.cache,s=t.length,r=ll(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Bf,r[o])}function my(i,t,e){let n=this.cache,s=t.length,r=ll(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Hf,r[o])}function gy(i,t,e){let n=this.cache,s=t.length,r=ll(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Gf,r[o])}function _y(i,t,e){let n=this.cache,s=t.length,r=ll(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||kf,r[o])}function xy(i){switch(i){case 5126:return Qx;case 35664:return ty;case 35665:return ey;case 35666:return ny;case 35674:return iy;case 35675:return sy;case 35676:return ry;case 5124:case 35670:return ay;case 35667:case 35671:return oy;case 35668:case 35672:return ly;case 35669:case 35673:return cy;case 5125:return hy;case 36294:return uy;case 36295:return dy;case 36296:return fy;case 35678:case 36198:case 36298:case 36306:case 35682:return py;case 35679:case 36299:case 36307:return my;case 35680:case 36300:case 36308:case 36293:return gy;case 36289:case 36303:case 36311:case 36292:return _y}}var qc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Kx(e.type)}},Yc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xy(e.type)}},$c=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ac=/(\w+)(\])?(\[|\.)?/g;function Jd(i,t){i.seq.push(t),i.map[t.id]=t}function yy(i,t,e){let n=i.name,s=n.length;for(Ac.lastIndex=0;;){let r=Ac.exec(n),o=Ac.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Jd(e,c===void 0?new qc(a,i,t):new Yc(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new $c(a),Jd(e,u)),e=u}}}var gr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);yy(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function jd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var vy=37297,by=0;function My(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Sy(i){let t=Se.getPrimaries(Se.workingColorSpace),e=Se.getPrimaries(i),n;switch(t===e?n="":t===Co&&e===Ro?n="LinearDisplayP3ToLinearSRGB":t===Ro&&e===Co&&(n="LinearSRGBToLinearDisplayP3"),i){case Ti:case rl:return[n,"LinearTransferOETF"];case sn:case Ah:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Kd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+My(i.getShaderSource(t),o)}else return s}function wy(i,t){let e=Sy(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Ey(i,t){let e;switch(t){case Lm:e="Linear";break;case Im:e="Reinhard";break;case Dm:e="OptimizedCineon";break;case Um:e="ACESFilmic";break;case Om:e="AgX";break;case Nm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Ay(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(dr).join(`
`)}function Ty(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(dr).join(`
`)}function Ry(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Cy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function dr(i){return i!==""}function Qd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function tf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Py=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zc(i){return i.replace(Py,Iy)}var Ly=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Iy(i,t){let e=oe[t];if(e===void 0){let n=Ly.get(t);if(n!==void 0)e=oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Zc(e)}var Dy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ef(i){return i.replace(Dy,Uy)}function Uy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nf(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Ny(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Mf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===rm?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ei&&(t="SHADOWMAP_TYPE_VSM"),t}function Oy(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case _r:case xr:t="ENVMAP_TYPE_CUBE";break;case sl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Fy(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case xr:t="ENVMAP_MODE_REFRACTION";break}return t}function By(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Sf:t="ENVMAP_BLENDING_MULTIPLY";break;case Cm:t="ENVMAP_BLENDING_MIX";break;case Pm:t="ENVMAP_BLENDING_ADD";break}return t}function zy(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function ky(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ny(e),c=Oy(e),h=Fy(e),u=By(e),d=zy(e),f=e.isWebGL2?"":Ay(e),g=Ty(e),y=Ry(r),m=s.createProgram(),p,E,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(dr).join(`
`),p.length>0&&(p+=`
`),E=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(dr).join(`
`),E.length>0&&(E+=`
`)):(p=[nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dr).join(`
`),E=[f,nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qi?"#define TONE_MAPPING":"",e.toneMapping!==qi?oe.tonemapping_pars_fragment:"",e.toneMapping!==qi?Ey("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,wy("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(dr).join(`
`)),o=Zc(o),o=Qd(o,e),o=tf(o,e),a=Zc(a),a=Qd(a,e),a=tf(a,e),o=ef(o),a=ef(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,E=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===bd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E);let b=x+p+o,P=x+E+a,R=jd(s,s.VERTEX_SHADER,b),C=jd(s,s.FRAGMENT_SHADER,P);s.attachShader(m,R),s.attachShader(m,C),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function X(Q){if(i.debug.checkShaderErrors){let lt=s.getProgramInfoLog(m).trim(),U=s.getShaderInfoLog(R).trim(),F=s.getShaderInfoLog(C).trim(),Y=!0,j=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,R,C);else{let q=Kd(s,R,"vertex"),H=Kd(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+lt+`
`+q+`
`+H)}else lt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",lt):(U===""||F==="")&&(j=!1);j&&(Q.diagnostics={runnable:Y,programLog:lt,vertexShader:{log:U,prefix:p},fragmentShader:{log:F,prefix:E}})}s.deleteShader(R),s.deleteShader(C),M=new gr(s,m),w=Cy(s,m)}let M;this.getUniforms=function(){return M===void 0&&X(this),M};let w;this.getAttributes=function(){return w===void 0&&X(this),w};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(m,vy)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=by++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=R,this.fragmentShader=C,this}var Hy=0,Jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new jc(t),e.set(t,n)),n}},jc=class{constructor(t){this.id=Hy++,this.code=t,this.usedTimes=0}};function Gy(i,t,e,n,s,r,o){let a=new Fo,l=new Jc,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return M===0?"uv":`uv${M}`}function m(M,w,O,Q,lt){let U=Q.fog,F=lt.geometry,Y=M.isMeshStandardMaterial?Q.environment:null,j=(M.isMeshStandardMaterial?e:t).get(M.envMap||Y),q=j&&j.mapping===sl?j.image.height:null,H=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let at=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ct=at!==void 0?at.length:0,Rt=0;F.morphAttributes.position!==void 0&&(Rt=1),F.morphAttributes.normal!==void 0&&(Rt=2),F.morphAttributes.color!==void 0&&(Rt=3);let tt,it,ft,vt;if(H){let Ke=xn[H];tt=Ke.vertexShader,it=Ke.fragmentShader}else tt=M.vertexShader,it=M.fragmentShader,l.update(M),ft=l.getVertexShaderID(M),vt=l.getFragmentShaderID(M);let Mt=i.getRenderTarget(),Dt=lt.isInstancedMesh===!0,Ht=lt.isBatchedMesh===!0,It=!!M.map,Zt=!!M.matcap,D=!!j,bt=!!M.aoMap,st=!!M.lightMap,rt=!!M.bumpMap,et=!!M.normalMap,Lt=!!M.displacementMap,At=!!M.emissiveMap,S=!!M.metalnessMap,v=!!M.roughnessMap,G=M.anisotropy>0,ut=M.clearcoat>0,dt=M.iridescence>0,ht=M.sheen>0,Ft=M.transmission>0,Ct=G&&!!M.anisotropyMap,Pt=ut&&!!M.clearcoatMap,Wt=ut&&!!M.clearcoatNormalMap,qt=ut&&!!M.clearcoatRoughnessMap,pt=dt&&!!M.iridescenceMap,ae=dt&&!!M.iridescenceThicknessMap,L=ht&&!!M.sheenColorMap,mt=ht&&!!M.sheenRoughnessMap,yt=!!M.specularMap,xt=!!M.specularColorMap,Nt=!!M.specularIntensityMap,ee=Ft&&!!M.transmissionMap,le=Ft&&!!M.thicknessMap,ie=!!M.gradientMap,St=!!M.alphaMap,N=M.alphaTest>0,Et=!!M.alphaHash,wt=!!M.extensions,Yt=!!F.attributes.uv1,Vt=!!F.attributes.uv2,de=!!F.attributes.uv3,pe=qi;return M.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(pe=i.toneMapping),{isWebGL2:h,shaderID:H,shaderType:M.type,shaderName:M.name,vertexShader:tt,fragmentShader:it,defines:M.defines,customVertexShaderID:ft,customFragmentShaderID:vt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Ht,instancing:Dt,instancingColor:Dt&&lt.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Mt===null?i.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:Ti,map:It,matcap:Zt,envMap:D,envMapMode:D&&j.mapping,envMapCubeUVHeight:q,aoMap:bt,lightMap:st,bumpMap:rt,normalMap:et,displacementMap:d&&Lt,emissiveMap:At,normalMapObjectSpace:et&&M.normalMapType===$m,normalMapTangentSpace:et&&M.normalMapType===Ym,metalnessMap:S,roughnessMap:v,anisotropy:G,anisotropyMap:Ct,clearcoat:ut,clearcoatMap:Pt,clearcoatNormalMap:Wt,clearcoatRoughnessMap:qt,iridescence:dt,iridescenceMap:pt,iridescenceThicknessMap:ae,sheen:ht,sheenColorMap:L,sheenRoughnessMap:mt,specularMap:yt,specularColorMap:xt,specularIntensityMap:Nt,transmission:Ft,transmissionMap:ee,thicknessMap:le,gradientMap:ie,opaque:M.transparent===!1&&M.blending===pr,alphaMap:St,alphaTest:N,alphaHash:Et,combine:M.combine,mapUv:It&&y(M.map.channel),aoMapUv:bt&&y(M.aoMap.channel),lightMapUv:st&&y(M.lightMap.channel),bumpMapUv:rt&&y(M.bumpMap.channel),normalMapUv:et&&y(M.normalMap.channel),displacementMapUv:Lt&&y(M.displacementMap.channel),emissiveMapUv:At&&y(M.emissiveMap.channel),metalnessMapUv:S&&y(M.metalnessMap.channel),roughnessMapUv:v&&y(M.roughnessMap.channel),anisotropyMapUv:Ct&&y(M.anisotropyMap.channel),clearcoatMapUv:Pt&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:Wt&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:qt&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:L&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:mt&&y(M.sheenRoughnessMap.channel),specularMapUv:yt&&y(M.specularMap.channel),specularColorMapUv:xt&&y(M.specularColorMap.channel),specularIntensityMapUv:Nt&&y(M.specularIntensityMap.channel),transmissionMapUv:ee&&y(M.transmissionMap.channel),thicknessMapUv:le&&y(M.thicknessMap.channel),alphaMapUv:St&&y(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(et||G),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,vertexUv1s:Yt,vertexUv2s:Vt,vertexUv3s:de,pointsUvs:lt.isPoints===!0&&!!F.attributes.uv&&(It||St),fog:!!U,useFog:M.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:lt.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:Rt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,useLegacyLights:i._useLegacyLights,decodeVideoTexture:It&&M.map.isVideoTexture===!0&&Se.getTransfer(M.map.colorSpace)===Re,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ln,flipSided:M.side===rn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:wt&&M.extensions.derivatives===!0,extensionFragDepth:wt&&M.extensions.fragDepth===!0,extensionDrawBuffers:wt&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:wt&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:wt&&M.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function p(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let O in M.defines)w.push(O),w.push(M.defines[O]);return M.isRawShaderMaterial===!1&&(E(w,M),x(w,M),w.push(i.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function E(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function x(M,w){a.disableAll(),w.isWebGL2&&a.enable(0),w.supportsVertexTextures&&a.enable(1),w.instancing&&a.enable(2),w.instancingColor&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.skinning&&a.enable(4),w.morphTargets&&a.enable(5),w.morphNormals&&a.enable(6),w.morphColors&&a.enable(7),w.premultipliedAlpha&&a.enable(8),w.shadowMapEnabled&&a.enable(9),w.useLegacyLights&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function b(M){let w=g[M.type],O;if(w){let Q=xn[w];O=ol.clone(Q.uniforms)}else O=M.uniforms;return O}function P(M,w){let O;for(let Q=0,lt=c.length;Q<lt;Q++){let U=c[Q];if(U.cacheKey===w){O=U,++O.usedTimes;break}}return O===void 0&&(O=new ky(i,w,M,r),c.push(O)),O}function R(M){if(--M.usedTimes===0){let w=c.indexOf(M);c[w]=c[c.length-1],c.pop(),M.destroy()}}function C(M){l.remove(M)}function X(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:P,releaseProgram:R,releaseShaderCache:C,programs:c,dispose:X}}function Vy(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function Wy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function sf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,y,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:y,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=y,p.group=m),t++,p}function a(u,d,f,g,y,m){let p=o(u,d,f,g,y,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,y,m){let p=o(u,d,f,g,y,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Wy),n.length>1&&n.sort(d||sf),s.length>1&&s.sort(d||sf)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Xy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new rf,i.set(n,[o])):s>=r.length?(o=new rf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function qy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Gt};break;case"SpotLight":e={position:new I,direction:new I,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function Yy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var $y=0;function Zy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Jy(i,t){let e=new qy,n=Yy(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new I);let r=new I,o=new Te,a=new Te;function l(h,u){let d=0,f=0,g=0;for(let Q=0;Q<9;Q++)s.probe[Q].set(0,0,0);let y=0,m=0,p=0,E=0,x=0,b=0,P=0,R=0,C=0,X=0,M=0;h.sort(Zy);let w=u===!0?Math.PI:1;for(let Q=0,lt=h.length;Q<lt;Q++){let U=h[Q],F=U.color,Y=U.intensity,j=U.distance,q=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)d+=F.r*Y*w,f+=F.g*Y*w,g+=F.b*Y*w;else if(U.isLightProbe){for(let H=0;H<9;H++)s.probe[H].addScaledVector(U.sh.coefficients[H],Y);M++}else if(U.isDirectionalLight){let H=e.get(U);if(H.color.copy(U.color).multiplyScalar(U.intensity*w),U.castShadow){let at=U.shadow,ct=n.get(U);ct.shadowBias=at.bias,ct.shadowNormalBias=at.normalBias,ct.shadowRadius=at.radius,ct.shadowMapSize=at.mapSize,s.directionalShadow[y]=ct,s.directionalShadowMap[y]=q,s.directionalShadowMatrix[y]=U.shadow.matrix,b++}s.directional[y]=H,y++}else if(U.isSpotLight){let H=e.get(U);H.position.setFromMatrixPosition(U.matrixWorld),H.color.copy(F).multiplyScalar(Y*w),H.distance=j,H.coneCos=Math.cos(U.angle),H.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),H.decay=U.decay,s.spot[p]=H;let at=U.shadow;if(U.map&&(s.spotLightMap[C]=U.map,C++,at.updateMatrices(U),U.castShadow&&X++),s.spotLightMatrix[p]=at.matrix,U.castShadow){let ct=n.get(U);ct.shadowBias=at.bias,ct.shadowNormalBias=at.normalBias,ct.shadowRadius=at.radius,ct.shadowMapSize=at.mapSize,s.spotShadow[p]=ct,s.spotShadowMap[p]=q,R++}p++}else if(U.isRectAreaLight){let H=e.get(U);H.color.copy(F).multiplyScalar(Y),H.halfWidth.set(U.width*.5,0,0),H.halfHeight.set(0,U.height*.5,0),s.rectArea[E]=H,E++}else if(U.isPointLight){let H=e.get(U);if(H.color.copy(U.color).multiplyScalar(U.intensity*w),H.distance=U.distance,H.decay=U.decay,U.castShadow){let at=U.shadow,ct=n.get(U);ct.shadowBias=at.bias,ct.shadowNormalBias=at.normalBias,ct.shadowRadius=at.radius,ct.shadowMapSize=at.mapSize,ct.shadowCameraNear=at.camera.near,ct.shadowCameraFar=at.camera.far,s.pointShadow[m]=ct,s.pointShadowMap[m]=q,s.pointShadowMatrix[m]=U.shadow.matrix,P++}s.point[m]=H,m++}else if(U.isHemisphereLight){let H=e.get(U);H.skyColor.copy(U.color).multiplyScalar(Y*w),H.groundColor.copy(U.groundColor).multiplyScalar(Y*w),s.hemi[x]=H,x++}}E>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Tt.LTC_FLOAT_1,s.rectAreaLTC2=Tt.LTC_FLOAT_2):(s.rectAreaLTC1=Tt.LTC_HALF_1,s.rectAreaLTC2=Tt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Tt.LTC_FLOAT_1,s.rectAreaLTC2=Tt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Tt.LTC_HALF_1,s.rectAreaLTC2=Tt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=g;let O=s.hash;(O.directionalLength!==y||O.pointLength!==m||O.spotLength!==p||O.rectAreaLength!==E||O.hemiLength!==x||O.numDirectionalShadows!==b||O.numPointShadows!==P||O.numSpotShadows!==R||O.numSpotMaps!==C||O.numLightProbes!==M)&&(s.directional.length=y,s.spot.length=p,s.rectArea.length=E,s.point.length=m,s.hemi.length=x,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=R+C-X,s.spotLightMap.length=C,s.numSpotLightShadowsWithMaps=X,s.numLightProbes=M,O.directionalLength=y,O.pointLength=m,O.spotLength=p,O.rectAreaLength=E,O.hemiLength=x,O.numDirectionalShadows=b,O.numPointShadows=P,O.numSpotShadows=R,O.numSpotMaps=C,O.numLightProbes=M,s.version=$y++)}function c(h,u){let d=0,f=0,g=0,y=0,m=0,p=u.matrixWorldInverse;for(let E=0,x=h.length;E<x;E++){let b=h[E];if(b.isDirectionalLight){let P=s.directional[d];P.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(p),d++}else if(b.isSpotLight){let P=s.spot[g];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(p),P.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(p),g++}else if(b.isRectAreaLight){let P=s.rectArea[y];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(p),a.identity(),o.copy(b.matrixWorld),o.premultiply(p),a.extractRotation(o),P.halfWidth.set(b.width*.5,0,0),P.halfHeight.set(0,b.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let P=s.point[f];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let P=s.hemi[m];P.direction.setFromMatrixPosition(b.matrixWorld),P.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:s}}function af(i,t){let e=new Jy(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function jy(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),l;return a===void 0?(l=new af(i,t),e.set(r,[l])):o>=a.length?(l=new af(i,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:n,dispose:s}}var Kc=class extends Zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Qc=class extends Zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ky=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qy=`uniform sampler2D shadow_pass;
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
}`;function tv(i,t,e){let n=new Go,s=new _t,r=new _t,o=new Ne,a=new Kc({depthPacking:qm}),l=new Qc,c={},h=e.maxTextureSize,u={[$i]:rn,[rn]:$i,[Ln]:Ln},d=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:Ky,fragmentShader:Qy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new fe;g.setAttribute("position",new se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new He(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mf;let p=this.type;this.render=function(R,C,X){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let M=i.getRenderTarget(),w=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),Q=i.state;Q.setBlending(Xi),Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);let lt=p!==Ei&&this.type===Ei,U=p===Ei&&this.type!==Ei;for(let F=0,Y=R.length;F<Y;F++){let j=R[F],q=j.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let H=q.getFrameExtents();if(s.multiply(H),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,q.mapSize.y=r.y)),q.map===null||lt===!0||U===!0){let ct=this.type!==Ei?{minFilter:nn,magFilter:nn}:{};q.map!==null&&q.map.dispose(),q.map=new Ri(s.x,s.y,ct),q.map.texture.name=j.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let at=q.getViewportCount();for(let ct=0;ct<at;ct++){let Rt=q.getViewport(ct);o.set(r.x*Rt.x,r.y*Rt.y,r.x*Rt.z,r.y*Rt.w),Q.viewport(o),q.updateMatrices(j,ct),n=q.getFrustum(),b(C,X,q.camera,j,this.type)}q.isPointLightShadow!==!0&&this.type===Ei&&E(q,X),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,w,O)};function E(R,C){let X=t.update(y);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Ri(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(C,null,X,d,y,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(C,null,X,f,y,null)}function x(R,C,X,M){let w=null,O=X.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(O!==void 0)w=O;else if(w=X.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let Q=w.uuid,lt=C.uuid,U=c[Q];U===void 0&&(U={},c[Q]=U);let F=U[lt];F===void 0&&(F=w.clone(),U[lt]=F,C.addEventListener("dispose",P)),w=F}if(w.visible=C.visible,w.wireframe=C.wireframe,M===Ei?w.side=C.shadowSide!==null?C.shadowSide:C.side:w.side=C.shadowSide!==null?C.shadowSide:u[C.side],w.alphaMap=C.alphaMap,w.alphaTest=C.alphaTest,w.map=C.map,w.clipShadows=C.clipShadows,w.clippingPlanes=C.clippingPlanes,w.clipIntersection=C.clipIntersection,w.displacementMap=C.displacementMap,w.displacementScale=C.displacementScale,w.displacementBias=C.displacementBias,w.wireframeLinewidth=C.wireframeLinewidth,w.linewidth=C.linewidth,X.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let Q=i.properties.get(w);Q.light=X}return w}function b(R,C,X,M,w){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&w===Ei)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,R.matrixWorld);let lt=t.update(R),U=R.material;if(Array.isArray(U)){let F=lt.groups;for(let Y=0,j=F.length;Y<j;Y++){let q=F[Y],H=U[q.materialIndex];if(H&&H.visible){let at=x(R,H,M,w);R.onBeforeShadow(i,R,C,X,lt,at,q),i.renderBufferDirect(X,null,lt,at,R,q),R.onAfterShadow(i,R,C,X,lt,at,q)}}}else if(U.visible){let F=x(R,U,M,w);R.onBeforeShadow(i,R,C,X,lt,F,null),i.renderBufferDirect(X,null,lt,F,R,null),R.onAfterShadow(i,R,C,X,lt,F,null)}}let Q=R.children;for(let lt=0,U=Q.length;lt<U;lt++)b(Q[lt],C,X,M,w)}function P(R){R.target.removeEventListener("dispose",P);for(let X in c){let M=c[X],w=R.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}function ev(i,t,e){let n=e.isWebGL2;function s(){let N=!1,Et=new Ne,wt=null,Yt=new Ne(0,0,0,0);return{setMask:function(Vt){wt!==Vt&&!N&&(i.colorMask(Vt,Vt,Vt,Vt),wt=Vt)},setLocked:function(Vt){N=Vt},setClear:function(Vt,de,pe,Oe,Ke){Ke===!0&&(Vt*=Oe,de*=Oe,pe*=Oe),Et.set(Vt,de,pe,Oe),Yt.equals(Et)===!1&&(i.clearColor(Vt,de,pe,Oe),Yt.copy(Et))},reset:function(){N=!1,wt=null,Yt.set(-1,0,0,0)}}}function r(){let N=!1,Et=null,wt=null,Yt=null;return{setTest:function(Vt){Vt?Ht(i.DEPTH_TEST):It(i.DEPTH_TEST)},setMask:function(Vt){Et!==Vt&&!N&&(i.depthMask(Vt),Et=Vt)},setFunc:function(Vt){if(wt!==Vt){switch(Vt){case Mm:i.depthFunc(i.NEVER);break;case Sm:i.depthFunc(i.ALWAYS);break;case wm:i.depthFunc(i.LESS);break;case wo:i.depthFunc(i.LEQUAL);break;case Em:i.depthFunc(i.EQUAL);break;case Am:i.depthFunc(i.GEQUAL);break;case Tm:i.depthFunc(i.GREATER);break;case Rm:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=Vt}},setLocked:function(Vt){N=Vt},setClear:function(Vt){Yt!==Vt&&(i.clearDepth(Vt),Yt=Vt)},reset:function(){N=!1,Et=null,wt=null,Yt=null}}}function o(){let N=!1,Et=null,wt=null,Yt=null,Vt=null,de=null,pe=null,Oe=null,Ke=null;return{setTest:function(ye){N||(ye?Ht(i.STENCIL_TEST):It(i.STENCIL_TEST))},setMask:function(ye){Et!==ye&&!N&&(i.stencilMask(ye),Et=ye)},setFunc:function(ye,Ye,Sn){(wt!==ye||Yt!==Ye||Vt!==Sn)&&(i.stencilFunc(ye,Ye,Sn),wt=ye,Yt=Ye,Vt=Sn)},setOp:function(ye,Ye,Sn){(de!==ye||pe!==Ye||Oe!==Sn)&&(i.stencilOp(ye,Ye,Sn),de=ye,pe=Ye,Oe=Sn)},setLocked:function(ye){N=ye},setClear:function(ye){Ke!==ye&&(i.clearStencil(ye),Ke=ye)},reset:function(){N=!1,Et=null,wt=null,Yt=null,Vt=null,de=null,pe=null,Oe=null,Ke=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,u=new WeakMap,d={},f={},g=new WeakMap,y=[],m=null,p=!1,E=null,x=null,b=null,P=null,R=null,C=null,X=null,M=new Gt(0,0,0),w=0,O=!1,Q=null,lt=null,U=null,F=null,Y=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,H=0,at=i.getParameter(i.VERSION);at.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(at)[1]),q=H>=1):at.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(at)[1]),q=H>=2);let ct=null,Rt={},tt=i.getParameter(i.SCISSOR_BOX),it=i.getParameter(i.VIEWPORT),ft=new Ne().fromArray(tt),vt=new Ne().fromArray(it);function Mt(N,Et,wt,Yt){let Vt=new Uint8Array(4),de=i.createTexture();i.bindTexture(N,de),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pe=0;pe<wt;pe++)n&&(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)?i.texImage3D(Et,0,i.RGBA,1,1,Yt,0,i.RGBA,i.UNSIGNED_BYTE,Vt):i.texImage2D(Et+pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Vt);return de}let Dt={};Dt[i.TEXTURE_2D]=Mt(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=Mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Dt[i.TEXTURE_2D_ARRAY]=Mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=Mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Ht(i.DEPTH_TEST),l.setFunc(wo),At(!1),S(ku),Ht(i.CULL_FACE),et(Xi);function Ht(N){d[N]!==!0&&(i.enable(N),d[N]=!0)}function It(N){d[N]!==!1&&(i.disable(N),d[N]=!1)}function Zt(N,Et){return f[N]!==Et?(i.bindFramebuffer(N,Et),f[N]=Et,n&&(N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Et),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Et)),!0):!1}function D(N,Et){let wt=y,Yt=!1;if(N)if(wt=g.get(Et),wt===void 0&&(wt=[],g.set(Et,wt)),N.isWebGLMultipleRenderTargets){let Vt=N.texture;if(wt.length!==Vt.length||wt[0]!==i.COLOR_ATTACHMENT0){for(let de=0,pe=Vt.length;de<pe;de++)wt[de]=i.COLOR_ATTACHMENT0+de;wt.length=Vt.length,Yt=!0}}else wt[0]!==i.COLOR_ATTACHMENT0&&(wt[0]=i.COLOR_ATTACHMENT0,Yt=!0);else wt[0]!==i.BACK&&(wt[0]=i.BACK,Yt=!0);Yt&&(e.isWebGL2?i.drawBuffers(wt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(wt))}function bt(N){return m!==N?(i.useProgram(N),m=N,!0):!1}let st={[ds]:i.FUNC_ADD,[om]:i.FUNC_SUBTRACT,[lm]:i.FUNC_REVERSE_SUBTRACT};if(n)st[Vu]=i.MIN,st[Wu]=i.MAX;else{let N=t.get("EXT_blend_minmax");N!==null&&(st[Vu]=N.MIN_EXT,st[Wu]=N.MAX_EXT)}let rt={[cm]:i.ZERO,[hm]:i.ONE,[um]:i.SRC_COLOR,[Lc]:i.SRC_ALPHA,[_m]:i.SRC_ALPHA_SATURATE,[mm]:i.DST_COLOR,[fm]:i.DST_ALPHA,[dm]:i.ONE_MINUS_SRC_COLOR,[Ic]:i.ONE_MINUS_SRC_ALPHA,[gm]:i.ONE_MINUS_DST_COLOR,[pm]:i.ONE_MINUS_DST_ALPHA,[xm]:i.CONSTANT_COLOR,[ym]:i.ONE_MINUS_CONSTANT_COLOR,[vm]:i.CONSTANT_ALPHA,[bm]:i.ONE_MINUS_CONSTANT_ALPHA};function et(N,Et,wt,Yt,Vt,de,pe,Oe,Ke,ye){if(N===Xi){p===!0&&(It(i.BLEND),p=!1);return}if(p===!1&&(Ht(i.BLEND),p=!0),N!==am){if(N!==E||ye!==O){if((x!==ds||R!==ds)&&(i.blendEquation(i.FUNC_ADD),x=ds,R=ds),ye)switch(N){case pr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case So:i.blendFunc(i.ONE,i.ONE);break;case Hu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case So:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Hu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}b=null,P=null,C=null,X=null,M.set(0,0,0),w=0,E=N,O=ye}return}Vt=Vt||Et,de=de||wt,pe=pe||Yt,(Et!==x||Vt!==R)&&(i.blendEquationSeparate(st[Et],st[Vt]),x=Et,R=Vt),(wt!==b||Yt!==P||de!==C||pe!==X)&&(i.blendFuncSeparate(rt[wt],rt[Yt],rt[de],rt[pe]),b=wt,P=Yt,C=de,X=pe),(Oe.equals(M)===!1||Ke!==w)&&(i.blendColor(Oe.r,Oe.g,Oe.b,Ke),M.copy(Oe),w=Ke),E=N,O=!1}function Lt(N,Et){N.side===Ln?It(i.CULL_FACE):Ht(i.CULL_FACE);let wt=N.side===rn;Et&&(wt=!wt),At(wt),N.blending===pr&&N.transparent===!1?et(Xi):et(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),l.setFunc(N.depthFunc),l.setTest(N.depthTest),l.setMask(N.depthWrite),a.setMask(N.colorWrite);let Yt=N.stencilWrite;c.setTest(Yt),Yt&&(c.setMask(N.stencilWriteMask),c.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),c.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),G(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Ht(i.SAMPLE_ALPHA_TO_COVERAGE):It(i.SAMPLE_ALPHA_TO_COVERAGE)}function At(N){Q!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),Q=N)}function S(N){N!==im?(Ht(i.CULL_FACE),N!==lt&&(N===ku?i.cullFace(i.BACK):N===sm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):It(i.CULL_FACE),lt=N}function v(N){N!==U&&(q&&i.lineWidth(N),U=N)}function G(N,Et,wt){N?(Ht(i.POLYGON_OFFSET_FILL),(F!==Et||Y!==wt)&&(i.polygonOffset(Et,wt),F=Et,Y=wt)):It(i.POLYGON_OFFSET_FILL)}function ut(N){N?Ht(i.SCISSOR_TEST):It(i.SCISSOR_TEST)}function dt(N){N===void 0&&(N=i.TEXTURE0+j-1),ct!==N&&(i.activeTexture(N),ct=N)}function ht(N,Et,wt){wt===void 0&&(ct===null?wt=i.TEXTURE0+j-1:wt=ct);let Yt=Rt[wt];Yt===void 0&&(Yt={type:void 0,texture:void 0},Rt[wt]=Yt),(Yt.type!==N||Yt.texture!==Et)&&(ct!==wt&&(i.activeTexture(wt),ct=wt),i.bindTexture(N,Et||Dt[N]),Yt.type=N,Yt.texture=Et)}function Ft(){let N=Rt[ct];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ct(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Wt(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function qt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ae(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function L(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function mt(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function yt(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Nt(N){ft.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),ft.copy(N))}function ee(N){vt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),vt.copy(N))}function le(N,Et){let wt=u.get(Et);wt===void 0&&(wt=new WeakMap,u.set(Et,wt));let Yt=wt.get(N);Yt===void 0&&(Yt=i.getUniformBlockIndex(Et,N.name),wt.set(N,Yt))}function ie(N,Et){let Yt=u.get(Et).get(N);h.get(Et)!==Yt&&(i.uniformBlockBinding(Et,Yt,N.__bindingPointIndex),h.set(Et,Yt))}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},ct=null,Rt={},f={},g=new WeakMap,y=[],m=null,p=!1,E=null,x=null,b=null,P=null,R=null,C=null,X=null,M=new Gt(0,0,0),w=0,O=!1,Q=null,lt=null,U=null,F=null,Y=null,ft.set(0,0,i.canvas.width,i.canvas.height),vt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Ht,disable:It,bindFramebuffer:Zt,drawBuffers:D,useProgram:bt,setBlending:et,setMaterial:Lt,setFlipSided:At,setCullFace:S,setLineWidth:v,setPolygonOffset:G,setScissorTest:ut,activeTexture:dt,bindTexture:ht,unbindTexture:Ft,compressedTexImage2D:Ct,compressedTexImage3D:Pt,texImage2D:yt,texImage3D:xt,updateUBOMapping:le,uniformBlockBinding:ie,texStorage2D:L,texStorage3D:mt,texSubImage2D:Wt,texSubImage3D:qt,compressedTexSubImage2D:pt,compressedTexSubImage3D:ae,scissor:Nt,viewport:ee,reset:St}}function nv(i,t,e,n,s,r,o){let a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,v){return f?new OffscreenCanvas(S,v):Io("canvas")}function y(S,v,G,ut){let dt=1;if((S.width>ut||S.height>ut)&&(dt=ut/Math.max(S.width,S.height)),dt<1||v===!0)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap){let ht=v?Lo:Math.floor,Ft=ht(dt*S.width),Ct=ht(dt*S.height);u===void 0&&(u=g(Ft,Ct));let Pt=G?g(Ft,Ct):u;return Pt.width=Ft,Pt.height=Ct,Pt.getContext("2d").drawImage(S,0,0,Ft,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+Ft+"x"+Ct+")."),Pt}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),S;return S}function m(S){return zc(S.width)&&zc(S.height)}function p(S){return a?!1:S.wrapS!==ti||S.wrapT!==ti||S.minFilter!==nn&&S.minFilter!==bn}function E(S,v){return S.generateMipmaps&&v&&S.minFilter!==nn&&S.minFilter!==bn}function x(S){i.generateMipmap(S)}function b(S,v,G,ut,dt=!1){if(a===!1)return v;if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let ht=v;if(v===i.RED&&(G===i.FLOAT&&(ht=i.R32F),G===i.HALF_FLOAT&&(ht=i.R16F),G===i.UNSIGNED_BYTE&&(ht=i.R8)),v===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(ht=i.R8UI),G===i.UNSIGNED_SHORT&&(ht=i.R16UI),G===i.UNSIGNED_INT&&(ht=i.R32UI),G===i.BYTE&&(ht=i.R8I),G===i.SHORT&&(ht=i.R16I),G===i.INT&&(ht=i.R32I)),v===i.RG&&(G===i.FLOAT&&(ht=i.RG32F),G===i.HALF_FLOAT&&(ht=i.RG16F),G===i.UNSIGNED_BYTE&&(ht=i.RG8)),v===i.RGBA){let Ft=dt?To:Se.getTransfer(ut);G===i.FLOAT&&(ht=i.RGBA32F),G===i.HALF_FLOAT&&(ht=i.RGBA16F),G===i.UNSIGNED_BYTE&&(ht=Ft===Re?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(ht=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(ht=i.RGB5_A1)}return(ht===i.R16F||ht===i.R32F||ht===i.RG16F||ht===i.RG32F||ht===i.RGBA16F||ht===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function P(S,v,G){return E(S,G)===!0||S.isFramebufferTexture&&S.minFilter!==nn&&S.minFilter!==bn?Math.log2(Math.max(v.width,v.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?v.mipmaps.length:1}function R(S){return S===nn||S===Xu||S===Kl?i.NEAREST:i.LINEAR}function C(S){let v=S.target;v.removeEventListener("dispose",C),M(v),v.isVideoTexture&&h.delete(v)}function X(S){let v=S.target;v.removeEventListener("dispose",X),O(v)}function M(S){let v=n.get(S);if(v.__webglInit===void 0)return;let G=S.source,ut=d.get(G);if(ut){let dt=ut[v.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&w(S),Object.keys(ut).length===0&&d.delete(G)}n.remove(S)}function w(S){let v=n.get(S);i.deleteTexture(v.__webglTexture);let G=S.source,ut=d.get(G);delete ut[v.__cacheKey],o.memory.textures--}function O(S){let v=S.texture,G=n.get(S),ut=n.get(v);if(ut.__webglTexture!==void 0&&(i.deleteTexture(ut.__webglTexture),o.memory.textures--),S.depthTexture&&S.depthTexture.dispose(),S.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(G.__webglFramebuffer[dt]))for(let ht=0;ht<G.__webglFramebuffer[dt].length;ht++)i.deleteFramebuffer(G.__webglFramebuffer[dt][ht]);else i.deleteFramebuffer(G.__webglFramebuffer[dt]);G.__webglDepthbuffer&&i.deleteRenderbuffer(G.__webglDepthbuffer[dt])}else{if(Array.isArray(G.__webglFramebuffer))for(let dt=0;dt<G.__webglFramebuffer.length;dt++)i.deleteFramebuffer(G.__webglFramebuffer[dt]);else i.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&i.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&i.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let dt=0;dt<G.__webglColorRenderbuffer.length;dt++)G.__webglColorRenderbuffer[dt]&&i.deleteRenderbuffer(G.__webglColorRenderbuffer[dt]);G.__webglDepthRenderbuffer&&i.deleteRenderbuffer(G.__webglDepthRenderbuffer)}if(S.isWebGLMultipleRenderTargets)for(let dt=0,ht=v.length;dt<ht;dt++){let Ft=n.get(v[dt]);Ft.__webglTexture&&(i.deleteTexture(Ft.__webglTexture),o.memory.textures--),n.remove(v[dt])}n.remove(v),n.remove(S)}let Q=0;function lt(){Q=0}function U(){let S=Q;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),Q+=1,S}function F(S){let v=[];return v.push(S.wrapS),v.push(S.wrapT),v.push(S.wrapR||0),v.push(S.magFilter),v.push(S.minFilter),v.push(S.anisotropy),v.push(S.internalFormat),v.push(S.format),v.push(S.type),v.push(S.generateMipmaps),v.push(S.premultiplyAlpha),v.push(S.flipY),v.push(S.unpackAlignment),v.push(S.colorSpace),v.join()}function Y(S,v){let G=n.get(S);if(S.isVideoTexture&&Lt(S),S.isRenderTargetTexture===!1&&S.version>0&&G.__version!==S.version){let ut=S.image;if(ut===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ft(G,S,v);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+v)}function j(S,v){let G=n.get(S);if(S.version>0&&G.__version!==S.version){ft(G,S,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+v)}function q(S,v){let G=n.get(S);if(S.version>0&&G.__version!==S.version){ft(G,S,v);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+v)}function H(S,v){let G=n.get(S);if(S.version>0&&G.__version!==S.version){vt(G,S,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+v)}let at={[Nc]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[Oc]:i.MIRRORED_REPEAT},ct={[nn]:i.NEAREST,[Xu]:i.NEAREST_MIPMAP_NEAREST,[Kl]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[Fm]:i.LINEAR_MIPMAP_NEAREST,[aa]:i.LINEAR_MIPMAP_LINEAR},Rt={[Zm]:i.NEVER,[eg]:i.ALWAYS,[Jm]:i.LESS,[Df]:i.LEQUAL,[jm]:i.EQUAL,[tg]:i.GEQUAL,[Km]:i.GREATER,[Qm]:i.NOTEQUAL};function tt(S,v,G){if(G?(i.texParameteri(S,i.TEXTURE_WRAP_S,at[v.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,at[v.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,at[v.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,ct[v.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,ct[v.minFilter])):(i.texParameteri(S,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(S,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(v.wrapS!==ti||v.wrapT!==ti)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(S,i.TEXTURE_MAG_FILTER,R(v.magFilter)),i.texParameteri(S,i.TEXTURE_MIN_FILTER,R(v.minFilter)),v.minFilter!==nn&&v.minFilter!==bn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),v.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,Rt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let ut=t.get("EXT_texture_filter_anisotropic");if(v.magFilter===nn||v.minFilter!==Kl&&v.minFilter!==aa||v.type===Wi&&t.has("OES_texture_float_linear")===!1||a===!1&&v.type===oa&&t.has("OES_texture_half_float_linear")===!1)return;(v.anisotropy>1||n.get(v).__currentAnisotropy)&&(i.texParameterf(S,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy)}}function it(S,v){let G=!1;S.__webglInit===void 0&&(S.__webglInit=!0,v.addEventListener("dispose",C));let ut=v.source,dt=d.get(ut);dt===void 0&&(dt={},d.set(ut,dt));let ht=F(v);if(ht!==S.__cacheKey){dt[ht]===void 0&&(dt[ht]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),dt[ht].usedTimes++;let Ft=dt[S.__cacheKey];Ft!==void 0&&(dt[S.__cacheKey].usedTimes--,Ft.usedTimes===0&&w(v)),S.__cacheKey=ht,S.__webglTexture=dt[ht].texture}return G}function ft(S,v,G){let ut=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ut=i.TEXTURE_3D);let dt=it(S,v),ht=v.source;e.bindTexture(ut,S.__webglTexture,i.TEXTURE0+G);let Ft=n.get(ht);if(ht.version!==Ft.__version||dt===!0){e.activeTexture(i.TEXTURE0+G);let Ct=Se.getPrimaries(Se.workingColorSpace),Pt=v.colorSpace===Gn?null:Se.getPrimaries(v.colorSpace),Wt=v.colorSpace===Gn||Ct===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let qt=p(v)&&m(v.image)===!1,pt=y(v.image,qt,!1,s.maxTextureSize);pt=At(v,pt);let ae=m(pt)||a,L=r.convert(v.format,v.colorSpace),mt=r.convert(v.type),yt=b(v.internalFormat,L,mt,v.colorSpace,v.isVideoTexture);tt(ut,v,ae);let xt,Nt=v.mipmaps,ee=a&&v.isVideoTexture!==!0&&yt!==Lf,le=Ft.__version===void 0||dt===!0,ie=P(v,pt,ae);if(v.isDepthTexture)yt=i.DEPTH_COMPONENT,a?v.type===Wi?yt=i.DEPTH_COMPONENT32F:v.type===Vi?yt=i.DEPTH_COMPONENT24:v.type===ps?yt=i.DEPTH24_STENCIL8:yt=i.DEPTH_COMPONENT16:v.type===Wi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),v.format===ms&&yt===i.DEPTH_COMPONENT&&v.type!==wh&&v.type!==Vi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),v.type=Vi,mt=r.convert(v.type)),v.format===yr&&yt===i.DEPTH_COMPONENT&&(yt=i.DEPTH_STENCIL,v.type!==ps&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),v.type=ps,mt=r.convert(v.type))),le&&(ee?e.texStorage2D(i.TEXTURE_2D,1,yt,pt.width,pt.height):e.texImage2D(i.TEXTURE_2D,0,yt,pt.width,pt.height,0,L,mt,null));else if(v.isDataTexture)if(Nt.length>0&&ae){ee&&le&&e.texStorage2D(i.TEXTURE_2D,ie,yt,Nt[0].width,Nt[0].height);for(let St=0,N=Nt.length;St<N;St++)xt=Nt[St],ee?e.texSubImage2D(i.TEXTURE_2D,St,0,0,xt.width,xt.height,L,mt,xt.data):e.texImage2D(i.TEXTURE_2D,St,yt,xt.width,xt.height,0,L,mt,xt.data);v.generateMipmaps=!1}else ee?(le&&e.texStorage2D(i.TEXTURE_2D,ie,yt,pt.width,pt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt.width,pt.height,L,mt,pt.data)):e.texImage2D(i.TEXTURE_2D,0,yt,pt.width,pt.height,0,L,mt,pt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ee&&le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,yt,Nt[0].width,Nt[0].height,pt.depth);for(let St=0,N=Nt.length;St<N;St++)xt=Nt[St],v.format!==ei?L!==null?ee?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,xt.width,xt.height,pt.depth,L,xt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,St,yt,xt.width,xt.height,pt.depth,0,xt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?e.texSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,xt.width,xt.height,pt.depth,L,mt,xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,St,yt,xt.width,xt.height,pt.depth,0,L,mt,xt.data)}else{ee&&le&&e.texStorage2D(i.TEXTURE_2D,ie,yt,Nt[0].width,Nt[0].height);for(let St=0,N=Nt.length;St<N;St++)xt=Nt[St],v.format!==ei?L!==null?ee?e.compressedTexSubImage2D(i.TEXTURE_2D,St,0,0,xt.width,xt.height,L,xt.data):e.compressedTexImage2D(i.TEXTURE_2D,St,yt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?e.texSubImage2D(i.TEXTURE_2D,St,0,0,xt.width,xt.height,L,mt,xt.data):e.texImage2D(i.TEXTURE_2D,St,yt,xt.width,xt.height,0,L,mt,xt.data)}else if(v.isDataArrayTexture)ee?(le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,yt,pt.width,pt.height,pt.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,L,mt,pt.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,yt,pt.width,pt.height,pt.depth,0,L,mt,pt.data);else if(v.isData3DTexture)ee?(le&&e.texStorage3D(i.TEXTURE_3D,ie,yt,pt.width,pt.height,pt.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,L,mt,pt.data)):e.texImage3D(i.TEXTURE_3D,0,yt,pt.width,pt.height,pt.depth,0,L,mt,pt.data);else if(v.isFramebufferTexture){if(le)if(ee)e.texStorage2D(i.TEXTURE_2D,ie,yt,pt.width,pt.height);else{let St=pt.width,N=pt.height;for(let Et=0;Et<ie;Et++)e.texImage2D(i.TEXTURE_2D,Et,yt,St,N,0,L,mt,null),St>>=1,N>>=1}}else if(Nt.length>0&&ae){ee&&le&&e.texStorage2D(i.TEXTURE_2D,ie,yt,Nt[0].width,Nt[0].height);for(let St=0,N=Nt.length;St<N;St++)xt=Nt[St],ee?e.texSubImage2D(i.TEXTURE_2D,St,0,0,L,mt,xt):e.texImage2D(i.TEXTURE_2D,St,yt,L,mt,xt);v.generateMipmaps=!1}else ee?(le&&e.texStorage2D(i.TEXTURE_2D,ie,yt,pt.width,pt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,L,mt,pt)):e.texImage2D(i.TEXTURE_2D,0,yt,L,mt,pt);E(v,ae)&&x(ut),Ft.__version=ht.version,v.onUpdate&&v.onUpdate(v)}S.__version=v.version}function vt(S,v,G){if(v.image.length!==6)return;let ut=it(S,v),dt=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+G);let ht=n.get(dt);if(dt.version!==ht.__version||ut===!0){e.activeTexture(i.TEXTURE0+G);let Ft=Se.getPrimaries(Se.workingColorSpace),Ct=v.colorSpace===Gn?null:Se.getPrimaries(v.colorSpace),Pt=v.colorSpace===Gn||Ft===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let Wt=v.isCompressedTexture||v.image[0].isCompressedTexture,qt=v.image[0]&&v.image[0].isDataTexture,pt=[];for(let St=0;St<6;St++)!Wt&&!qt?pt[St]=y(v.image[St],!1,!0,s.maxCubemapSize):pt[St]=qt?v.image[St].image:v.image[St],pt[St]=At(v,pt[St]);let ae=pt[0],L=m(ae)||a,mt=r.convert(v.format,v.colorSpace),yt=r.convert(v.type),xt=b(v.internalFormat,mt,yt,v.colorSpace),Nt=a&&v.isVideoTexture!==!0,ee=ht.__version===void 0||ut===!0,le=P(v,ae,L);tt(i.TEXTURE_CUBE_MAP,v,L);let ie;if(Wt){Nt&&ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,le,xt,ae.width,ae.height);for(let St=0;St<6;St++){ie=pt[St].mipmaps;for(let N=0;N<ie.length;N++){let Et=ie[N];v.format!==ei?mt!==null?Nt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,N,0,0,Et.width,Et.height,mt,Et.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,N,xt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,N,0,0,Et.width,Et.height,mt,yt,Et.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,N,xt,Et.width,Et.height,0,mt,yt,Et.data)}}}else{ie=v.mipmaps,Nt&&ee&&(ie.length>0&&le++,e.texStorage2D(i.TEXTURE_CUBE_MAP,le,xt,pt[0].width,pt[0].height));for(let St=0;St<6;St++)if(qt){Nt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,pt[St].width,pt[St].height,mt,yt,pt[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,xt,pt[St].width,pt[St].height,0,mt,yt,pt[St].data);for(let N=0;N<ie.length;N++){let wt=ie[N].image[St].image;Nt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,N+1,0,0,wt.width,wt.height,mt,yt,wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,N+1,xt,wt.width,wt.height,0,mt,yt,wt.data)}}else{Nt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,mt,yt,pt[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,xt,mt,yt,pt[St]);for(let N=0;N<ie.length;N++){let Et=ie[N];Nt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,N+1,0,0,mt,yt,Et.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,N+1,xt,mt,yt,Et.image[St])}}}E(v,L)&&x(i.TEXTURE_CUBE_MAP),ht.__version=dt.version,v.onUpdate&&v.onUpdate(v)}S.__version=v.version}function Mt(S,v,G,ut,dt,ht){let Ft=r.convert(G.format,G.colorSpace),Ct=r.convert(G.type),Pt=b(G.internalFormat,Ft,Ct,G.colorSpace);if(!n.get(v).__hasExternalTextures){let qt=Math.max(1,v.width>>ht),pt=Math.max(1,v.height>>ht);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,ht,Pt,qt,pt,v.depth,0,Ft,Ct,null):e.texImage2D(dt,ht,Pt,qt,pt,0,Ft,Ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),et(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,dt,n.get(G).__webglTexture,0,rt(v)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,dt,n.get(G).__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(S,v,G){if(i.bindRenderbuffer(i.RENDERBUFFER,S),v.depthBuffer&&!v.stencilBuffer){let ut=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(G||et(v)){let dt=v.depthTexture;dt&&dt.isDepthTexture&&(dt.type===Wi?ut=i.DEPTH_COMPONENT32F:dt.type===Vi&&(ut=i.DEPTH_COMPONENT24));let ht=rt(v);et(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,ut,v.width,v.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,ut,v.width,v.height)}else i.renderbufferStorage(i.RENDERBUFFER,ut,v.width,v.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,S)}else if(v.depthBuffer&&v.stencilBuffer){let ut=rt(v);G&&et(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,i.DEPTH24_STENCIL8,v.width,v.height):et(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,i.DEPTH24_STENCIL8,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,S)}else{let ut=v.isWebGLMultipleRenderTargets===!0?v.texture:[v.texture];for(let dt=0;dt<ut.length;dt++){let ht=ut[dt],Ft=r.convert(ht.format,ht.colorSpace),Ct=r.convert(ht.type),Pt=b(ht.internalFormat,Ft,Ct,ht.colorSpace),Wt=rt(v);G&&et(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,Pt,v.width,v.height):et(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt,Pt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ht(S,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(v.depthTexture).__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Y(v.depthTexture,0);let ut=n.get(v.depthTexture).__webglTexture,dt=rt(v);if(v.depthTexture.format===ms)et(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0);else if(v.depthTexture.format===yr)et(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function It(S){let v=n.get(S),G=S.isWebGLCubeRenderTarget===!0;if(S.depthTexture&&!v.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Ht(v.__webglFramebuffer,S)}else if(G){v.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[ut]),v.__webglDepthbuffer[ut]=i.createRenderbuffer(),Dt(v.__webglDepthbuffer[ut],S,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer=i.createRenderbuffer(),Dt(v.__webglDepthbuffer,S,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(S,v,G){let ut=n.get(S);v!==void 0&&Mt(ut.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&It(S)}function D(S){let v=S.texture,G=n.get(S),ut=n.get(v);S.addEventListener("dispose",X),S.isWebGLMultipleRenderTargets!==!0&&(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=v.version,o.memory.textures++);let dt=S.isWebGLCubeRenderTarget===!0,ht=S.isWebGLMultipleRenderTargets===!0,Ft=m(S)||a;if(dt){G.__webglFramebuffer=[];for(let Ct=0;Ct<6;Ct++)if(a&&v.mipmaps&&v.mipmaps.length>0){G.__webglFramebuffer[Ct]=[];for(let Pt=0;Pt<v.mipmaps.length;Pt++)G.__webglFramebuffer[Ct][Pt]=i.createFramebuffer()}else G.__webglFramebuffer[Ct]=i.createFramebuffer()}else{if(a&&v.mipmaps&&v.mipmaps.length>0){G.__webglFramebuffer=[];for(let Ct=0;Ct<v.mipmaps.length;Ct++)G.__webglFramebuffer[Ct]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(ht)if(s.drawBuffers){let Ct=S.texture;for(let Pt=0,Wt=Ct.length;Pt<Wt;Pt++){let qt=n.get(Ct[Pt]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&S.samples>0&&et(S)===!1){let Ct=ht?v:[v];G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Pt=0;Pt<Ct.length;Pt++){let Wt=Ct[Pt];G.__webglColorRenderbuffer[Pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Pt]);let qt=r.convert(Wt.format,Wt.colorSpace),pt=r.convert(Wt.type),ae=b(Wt.internalFormat,qt,pt,Wt.colorSpace,S.isXRRenderTarget===!0),L=rt(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,L,ae,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,G.__webglColorRenderbuffer[Pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Dt(G.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),tt(i.TEXTURE_CUBE_MAP,v,Ft);for(let Ct=0;Ct<6;Ct++)if(a&&v.mipmaps&&v.mipmaps.length>0)for(let Pt=0;Pt<v.mipmaps.length;Pt++)Mt(G.__webglFramebuffer[Ct][Pt],S,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Pt);else Mt(G.__webglFramebuffer[Ct],S,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0);E(v,Ft)&&x(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ht){let Ct=S.texture;for(let Pt=0,Wt=Ct.length;Pt<Wt;Pt++){let qt=Ct[Pt],pt=n.get(qt);e.bindTexture(i.TEXTURE_2D,pt.__webglTexture),tt(i.TEXTURE_2D,qt,Ft),Mt(G.__webglFramebuffer,S,qt,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,0),E(qt,Ft)&&x(i.TEXTURE_2D)}e.unbindTexture()}else{let Ct=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(a?Ct=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Ct,ut.__webglTexture),tt(Ct,v,Ft),a&&v.mipmaps&&v.mipmaps.length>0)for(let Pt=0;Pt<v.mipmaps.length;Pt++)Mt(G.__webglFramebuffer[Pt],S,v,i.COLOR_ATTACHMENT0,Ct,Pt);else Mt(G.__webglFramebuffer,S,v,i.COLOR_ATTACHMENT0,Ct,0);E(v,Ft)&&x(Ct),e.unbindTexture()}S.depthBuffer&&It(S)}function bt(S){let v=m(S)||a,G=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let ut=0,dt=G.length;ut<dt;ut++){let ht=G[ut];if(E(ht,v)){let Ft=S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ct=n.get(ht).__webglTexture;e.bindTexture(Ft,Ct),x(Ft),e.unbindTexture()}}}function st(S){if(a&&S.samples>0&&et(S)===!1){let v=S.isWebGLMultipleRenderTargets?S.texture:[S.texture],G=S.width,ut=S.height,dt=i.COLOR_BUFFER_BIT,ht=[],Ft=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(S),Pt=S.isWebGLMultipleRenderTargets===!0;if(Pt)for(let Wt=0;Wt<v.length;Wt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Wt=0;Wt<v.length;Wt++){ht.push(i.COLOR_ATTACHMENT0+Wt),S.depthBuffer&&ht.push(Ft);let qt=Ct.__ignoreDepthValues!==void 0?Ct.__ignoreDepthValues:!1;if(qt===!1&&(S.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),Pt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Wt]),qt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Ft]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Ft])),Pt){let pt=n.get(v[Wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pt,0)}i.blitFramebuffer(0,0,G,ut,0,0,G,ut,dt,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ht)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Pt)for(let Wt=0;Wt<v.length;Wt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Wt]);let qt=n.get(v[Wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}}function rt(S){return Math.min(s.maxSamples,S.samples)}function et(S){let v=n.get(S);return a&&S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Lt(S){let v=o.render.frame;h.get(S)!==v&&(h.set(S,v),S.update())}function At(S,v){let G=S.colorSpace,ut=S.format,dt=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||S.format===Bc||G!==Ti&&G!==Gn&&(Se.getTransfer(G)===Re?a===!1?t.has("EXT_sRGB")===!0&&ut===ei?(S.format=Bc,S.minFilter=bn,S.generateMipmaps=!1):v=Do.sRGBToLinear(v):(ut!==ei||dt!==Yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),v}this.allocateTextureUnit=U,this.resetTextureUnits=lt,this.setTexture2D=Y,this.setTexture2DArray=j,this.setTexture3D=q,this.setTextureCube=H,this.rebindTextures=Zt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=bt,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=et}function iv(i,t,e){let n=e.isWebGL2;function s(r,o=Gn){let a,l=Se.getTransfer(o);if(r===Yi)return i.UNSIGNED_BYTE;if(r===Af)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Tf)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Bm)return i.BYTE;if(r===zm)return i.SHORT;if(r===wh)return i.UNSIGNED_SHORT;if(r===Ef)return i.INT;if(r===Vi)return i.UNSIGNED_INT;if(r===Wi)return i.FLOAT;if(r===oa)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===km)return i.ALPHA;if(r===ei)return i.RGBA;if(r===Hm)return i.LUMINANCE;if(r===Gm)return i.LUMINANCE_ALPHA;if(r===ms)return i.DEPTH_COMPONENT;if(r===yr)return i.DEPTH_STENCIL;if(r===Bc)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Eh)return i.RED;if(r===Rf)return i.RED_INTEGER;if(r===Vm)return i.RG;if(r===Cf)return i.RG_INTEGER;if(r===Pf)return i.RGBA_INTEGER;if(r===Ql||r===tc||r===ec||r===nc)if(l===Re)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Ql)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===tc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ec)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===nc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Ql)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===tc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ec)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===nc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===qu||r===Yu||r===$u||r===Zu)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===qu)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Yu)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===$u)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Zu)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Lf)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Ju||r===ju)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Ju)return l===Re?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===ju)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ku||r===Qu||r===td||r===ed||r===nd||r===id||r===sd||r===rd||r===ad||r===od||r===ld||r===cd||r===hd||r===ud)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Ku)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Qu)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===td)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ed)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===nd)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===id)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===sd)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===rd)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ad)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===od)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ld)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===cd)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===hd)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===ud)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ic||r===dd||r===fd)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===ic)return l===Re?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===dd)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===fd)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Wm||r===pd||r===md||r===gd)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===ic)return a.COMPRESSED_RED_RGTC1_EXT;if(r===pd)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===md)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===gd)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ps?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var th=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},hi=class extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}},sv={type:"move"},ia=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new hi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},eh=class extends di{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,y=e.getContextAttributes(),m=null,p=null,E=[],x=[],b=new _t,P=null,R=new _n;R.layers.enable(1),R.viewport=new Ne;let C=new _n;C.layers.enable(2),C.viewport=new Ne;let X=[R,C],M=new th;M.layers.enable(1),M.layers.enable(2);let w=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let it=E[tt];return it===void 0&&(it=new ia,E[tt]=it),it.getTargetRaySpace()},this.getControllerGrip=function(tt){let it=E[tt];return it===void 0&&(it=new ia,E[tt]=it),it.getGripSpace()},this.getHand=function(tt){let it=E[tt];return it===void 0&&(it=new ia,E[tt]=it),it.getHandSpace()};function Q(tt){let it=x.indexOf(tt.inputSource);if(it===-1)return;let ft=E[it];ft!==void 0&&(ft.update(tt.inputSource,tt.frame,c||o),ft.dispatchEvent({type:tt.type,data:tt.inputSource}))}function lt(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",lt),s.removeEventListener("inputsourceschange",U);for(let tt=0;tt<E.length;tt++){let it=x[tt];it!==null&&(x[tt]=null,E[tt].disconnect(it))}w=null,O=null,t.setRenderTarget(m),f=null,d=null,u=null,s=null,p=null,Rt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",lt),s.addEventListener("inputsourceschange",U),y.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(b),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let it={antialias:s.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new Ri(f.framebufferWidth,f.framebufferHeight,{format:ei,type:Yi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil})}else{let it=null,ft=null,vt=null;y.depth&&(vt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=y.stencil?yr:ms,ft=y.stencil?ps:Vi);let Mt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Mt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),p=new Ri(d.textureWidth,d.textureHeight,{format:ei,type:Yi,depthTexture:new Wo(d.textureWidth,d.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0});let Dt=t.properties.get(p);Dt.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Rt.setContext(s),Rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(tt){for(let it=0;it<tt.removed.length;it++){let ft=tt.removed[it],vt=x.indexOf(ft);vt>=0&&(x[vt]=null,E[vt].disconnect(ft))}for(let it=0;it<tt.added.length;it++){let ft=tt.added[it],vt=x.indexOf(ft);if(vt===-1){for(let Dt=0;Dt<E.length;Dt++)if(Dt>=x.length){x.push(ft),vt=Dt;break}else if(x[Dt]===null){x[Dt]=ft,vt=Dt;break}if(vt===-1)break}let Mt=E[vt];Mt&&Mt.connect(ft)}}let F=new I,Y=new I;function j(tt,it,ft){F.setFromMatrixPosition(it.matrixWorld),Y.setFromMatrixPosition(ft.matrixWorld);let vt=F.distanceTo(Y),Mt=it.projectionMatrix.elements,Dt=ft.projectionMatrix.elements,Ht=Mt[14]/(Mt[10]-1),It=Mt[14]/(Mt[10]+1),Zt=(Mt[9]+1)/Mt[5],D=(Mt[9]-1)/Mt[5],bt=(Mt[8]-1)/Mt[0],st=(Dt[8]+1)/Dt[0],rt=Ht*bt,et=Ht*st,Lt=vt/(-bt+st),At=Lt*-bt;it.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(At),tt.translateZ(Lt),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert();let S=Ht+Lt,v=It+Lt,G=rt-At,ut=et+(vt-At),dt=Zt*It/v*S,ht=D*It/v*S;tt.projectionMatrix.makePerspective(G,ut,dt,ht,S,v),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}function q(tt,it){it===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(it.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;M.near=C.near=R.near=tt.near,M.far=C.far=R.far=tt.far,(w!==M.near||O!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),w=M.near,O=M.far);let it=tt.parent,ft=M.cameras;q(M,it);for(let vt=0;vt<ft.length;vt++)q(ft[vt],it);ft.length===2?j(M,R,C):M.projectionMatrix.copy(R.projectionMatrix),H(tt,M,it)};function H(tt,it,ft){ft===null?tt.matrix.copy(it.matrixWorld):(tt.matrix.copy(ft.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(it.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(it.projectionMatrix),tt.projectionMatrixInverse.copy(it.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=la*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(tt){l=tt,d!==null&&(d.fixedFoveation=tt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=tt)};let at=null;function ct(tt,it){if(h=it.getViewerPose(c||o),g=it,h!==null){let ft=h.views;f!==null&&(t.setRenderTargetFramebuffer(p,f.framebuffer),t.setRenderTarget(p));let vt=!1;ft.length!==M.cameras.length&&(M.cameras.length=0,vt=!0);for(let Mt=0;Mt<ft.length;Mt++){let Dt=ft[Mt],Ht=null;if(f!==null)Ht=f.getViewport(Dt);else{let Zt=u.getViewSubImage(d,Dt);Ht=Zt.viewport,Mt===0&&(t.setRenderTargetTextures(p,Zt.colorTexture,d.ignoreDepthValues?void 0:Zt.depthStencilTexture),t.setRenderTarget(p))}let It=X[Mt];It===void 0&&(It=new _n,It.layers.enable(Mt),It.viewport=new Ne,X[Mt]=It),It.matrix.fromArray(Dt.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(Dt.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),Mt===0&&(M.matrix.copy(It.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),vt===!0&&M.cameras.push(It)}}for(let ft=0;ft<E.length;ft++){let vt=x[ft],Mt=E[ft];vt!==null&&Mt!==void 0&&Mt.update(vt,it,c||o)}at&&at(tt,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),g=null}let Rt=new Ff;Rt.setAnimationLoop(ct),this.setAnimationLoop=function(tt){at=tt},this.dispose=function(){}}};function rv(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Of(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,E,x,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,E,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===rn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===rn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let E=t.get(p).envMap;if(E&&(m.envMap.value=E,m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let x=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*x,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,E,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let E=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function av(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(E,x){let b=x.program;n.uniformBlockBinding(E,b)}function c(E,x){let b=s[E.id];b===void 0&&(g(E),b=h(E),s[E.id]=b,E.addEventListener("dispose",m));let P=x.program;n.updateUBOMapping(E,P);let R=t.render.frame;r[E.id]!==R&&(d(E),r[E.id]=R)}function h(E){let x=u();E.__bindingPointIndex=x;let b=i.createBuffer(),P=E.__size,R=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,P,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,b),b}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let x=s[E.id],b=E.uniforms,P=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let R=0,C=b.length;R<C;R++){let X=Array.isArray(b[R])?b[R]:[b[R]];for(let M=0,w=X.length;M<w;M++){let O=X[M];if(f(O,R,M,P)===!0){let Q=O.__offset,lt=Array.isArray(O.value)?O.value:[O.value],U=0;for(let F=0;F<lt.length;F++){let Y=lt[F],j=y(Y);typeof Y=="number"||typeof Y=="boolean"?(O.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,Q+U,O.__data)):Y.isMatrix3?(O.__data[0]=Y.elements[0],O.__data[1]=Y.elements[1],O.__data[2]=Y.elements[2],O.__data[3]=0,O.__data[4]=Y.elements[3],O.__data[5]=Y.elements[4],O.__data[6]=Y.elements[5],O.__data[7]=0,O.__data[8]=Y.elements[6],O.__data[9]=Y.elements[7],O.__data[10]=Y.elements[8],O.__data[11]=0):(Y.toArray(O.__data,U),U+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Q,O.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(E,x,b,P){let R=E.value,C=x+"_"+b;if(P[C]===void 0)return typeof R=="number"||typeof R=="boolean"?P[C]=R:P[C]=R.clone(),!0;{let X=P[C];if(typeof R=="number"||typeof R=="boolean"){if(X!==R)return P[C]=R,!0}else if(X.equals(R)===!1)return X.copy(R),!0}return!1}function g(E){let x=E.uniforms,b=0,P=16;for(let C=0,X=x.length;C<X;C++){let M=Array.isArray(x[C])?x[C]:[x[C]];for(let w=0,O=M.length;w<O;w++){let Q=M[w],lt=Array.isArray(Q.value)?Q.value:[Q.value];for(let U=0,F=lt.length;U<F;U++){let Y=lt[U],j=y(Y),q=b%P;q!==0&&P-q<j.boundary&&(b+=P-q),Q.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=b,b+=j.storage}}}let R=b%P;return R>0&&(b+=P-R),E.__size=b,E.__cache={},this}function y(E){let x={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(x.boundary=4,x.storage=4):E.isVector2?(x.boundary=8,x.storage=8):E.isVector3||E.isColor?(x.boundary=16,x.storage=12):E.isVector4?(x.boundary=16,x.storage=16):E.isMatrix3?(x.boundary=48,x.storage=48):E.isMatrix4?(x.boundary=64,x.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),x}function m(E){let x=E.target;x.removeEventListener("dispose",m);let b=o.indexOf(x.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ca=class{constructor(t={}){let{canvas:e=gg(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;let f=new Uint32Array(4),g=new Int32Array(4),y=null,m=null,p=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=sn,this._useLegacyLights=!1,this.toneMapping=qi,this.toneMappingExposure=1;let x=this,b=!1,P=0,R=0,C=null,X=-1,M=null,w=new Ne,O=new Ne,Q=null,lt=new Gt(0),U=0,F=e.width,Y=e.height,j=1,q=null,H=null,at=new Ne(0,0,F,Y),ct=new Ne(0,0,F,Y),Rt=!1,tt=new Go,it=!1,ft=!1,vt=null,Mt=new Te,Dt=new _t,Ht=new I,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Zt(){return C===null?j:1}let D=n;function bt(T,W){for(let K=0;K<T.length;K++){let Z=T[K],J=e.getContext(Z,W);if(J!==null)return J}return null}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Sh}`),e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",N,!1),e.addEventListener("webglcontextcreationerror",Et,!1),D===null){let W=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&W.shift(),D=bt(W,T),D===null)throw bt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&D instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),D.getShaderPrecisionFormat===void 0&&(D.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let st,rt,et,Lt,At,S,v,G,ut,dt,ht,Ft,Ct,Pt,Wt,qt,pt,ae,L,mt,yt,xt,Nt,ee;function le(){st=new Ex(D),rt=new yx(D,st,t),st.init(rt),xt=new iv(D,st,rt),et=new ev(D,st,rt),Lt=new Rx(D),At=new Vy,S=new nv(D,st,et,At,rt,xt,Lt),v=new bx(x),G=new wx(x),ut=new Og(D,rt),Nt=new _x(D,st,ut,rt),dt=new Ax(D,ut,Lt,Nt),ht=new Ix(D,dt,ut,Lt),L=new Lx(D,rt,S),qt=new vx(At),Ft=new Gy(x,v,G,st,rt,Nt,qt),Ct=new rv(x,At),Pt=new Xy,Wt=new jy(st,rt),ae=new gx(x,v,G,et,ht,d,l),pt=new tv(x,ht,rt),ee=new av(D,Lt,rt,et),mt=new xx(D,st,Lt,rt),yt=new Tx(D,st,Lt,rt),Lt.programs=Ft.programs,x.capabilities=rt,x.extensions=st,x.properties=At,x.renderLists=Pt,x.shadowMap=pt,x.state=et,x.info=Lt}le();let ie=new eh(x,D);this.xr=ie,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let T=st.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=st.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(T){T!==void 0&&(j=T,this.setSize(F,Y,!1))},this.getSize=function(T){return T.set(F,Y)},this.setSize=function(T,W,K=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=T,Y=W,e.width=Math.floor(T*j),e.height=Math.floor(W*j),K===!0&&(e.style.width=T+"px",e.style.height=W+"px"),this.setViewport(0,0,T,W)},this.getDrawingBufferSize=function(T){return T.set(F*j,Y*j).floor()},this.setDrawingBufferSize=function(T,W,K){F=T,Y=W,j=K,e.width=Math.floor(T*K),e.height=Math.floor(W*K),this.setViewport(0,0,T,W)},this.getCurrentViewport=function(T){return T.copy(w)},this.getViewport=function(T){return T.copy(at)},this.setViewport=function(T,W,K,Z){T.isVector4?at.set(T.x,T.y,T.z,T.w):at.set(T,W,K,Z),et.viewport(w.copy(at).multiplyScalar(j).floor())},this.getScissor=function(T){return T.copy(ct)},this.setScissor=function(T,W,K,Z){T.isVector4?ct.set(T.x,T.y,T.z,T.w):ct.set(T,W,K,Z),et.scissor(O.copy(ct).multiplyScalar(j).floor())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(T){et.setScissorTest(Rt=T)},this.setOpaqueSort=function(T){q=T},this.setTransparentSort=function(T){H=T},this.getClearColor=function(T){return T.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor.apply(ae,arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha.apply(ae,arguments)},this.clear=function(T=!0,W=!0,K=!0){let Z=0;if(T){let J=!1;if(C!==null){let Ut=C.texture.format;J=Ut===Pf||Ut===Cf||Ut===Rf}if(J){let Ut=C.texture.type,Bt=Ut===Yi||Ut===Vi||Ut===wh||Ut===ps||Ut===Af||Ut===Tf,Jt=ae.getClearColor(),Qt=ae.getClearAlpha(),re=Jt.r,zt=Jt.g,$t=Jt.b;Bt?(f[0]=re,f[1]=zt,f[2]=$t,f[3]=Qt,D.clearBufferuiv(D.COLOR,0,f)):(g[0]=re,g[1]=zt,g[2]=$t,g[3]=Qt,D.clearBufferiv(D.COLOR,0,g))}else Z|=D.COLOR_BUFFER_BIT}W&&(Z|=D.DEPTH_BUFFER_BIT),K&&(Z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",N,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Pt.dispose(),Wt.dispose(),At.dispose(),v.dispose(),G.dispose(),ht.dispose(),Nt.dispose(),ee.dispose(),Ft.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Ke),ie.removeEventListener("sessionend",ye),vt&&(vt.dispose(),vt=null),Ye.stop()};function St(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let T=Lt.autoReset,W=pt.enabled,K=pt.autoUpdate,Z=pt.needsUpdate,J=pt.type;le(),Lt.autoReset=T,pt.enabled=W,pt.autoUpdate=K,pt.needsUpdate=Z,pt.type=J}function Et(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function wt(T){let W=T.target;W.removeEventListener("dispose",wt),Yt(W)}function Yt(T){Vt(T),At.remove(T)}function Vt(T){let W=At.get(T).programs;W!==void 0&&(W.forEach(function(K){Ft.releaseProgram(K)}),T.isShaderMaterial&&Ft.releaseShaderCache(T))}this.renderBufferDirect=function(T,W,K,Z,J,Ut){W===null&&(W=It);let Bt=J.isMesh&&J.matrixWorld.determinant()<0,Jt=Li(T,W,K,Z,J);et.setMaterial(Z,Bt);let Qt=K.index,re=1;if(Z.wireframe===!0){if(Qt=dt.getWireframeAttribute(K),Qt===void 0)return;re=2}let zt=K.drawRange,$t=K.attributes.position,Ce=zt.start*re,Ie=(zt.start+zt.count)*re;Ut!==null&&(Ce=Math.max(Ce,Ut.start*re),Ie=Math.min(Ie,(Ut.start+Ut.count)*re)),Qt!==null?(Ce=Math.max(Ce,0),Ie=Math.min(Ie,Qt.count)):$t!=null&&(Ce=Math.max(Ce,0),Ie=Math.min(Ie,$t.count));let Fe=Ie-Ce;if(Fe<0||Fe===1/0)return;Nt.setup(J,Z,Jt,K,Qt);let On,we=mt;if(Qt!==null&&(On=ut.get(Qt),we=yt,we.setIndex(On)),J.isMesh)Z.wireframe===!0?(et.setLineWidth(Z.wireframeLinewidth*Zt()),we.setMode(D.LINES)):we.setMode(D.TRIANGLES);else if(J.isLine){let ne=Z.linewidth;ne===void 0&&(ne=1),et.setLineWidth(ne*Zt()),J.isLineSegments?we.setMode(D.LINES):J.isLineLoop?we.setMode(D.LINE_LOOP):we.setMode(D.LINE_STRIP)}else J.isPoints?we.setMode(D.POINTS):J.isSprite&&we.setMode(D.TRIANGLES);if(J.isBatchedMesh)we.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else if(J.isInstancedMesh)we.renderInstances(Ce,Fe,J.count);else if(K.isInstancedBufferGeometry){let ne=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Cr=Math.min(K.instanceCount,ne);we.renderInstances(Ce,Fe,Cr)}else we.render(Ce,Fe)};function de(T,W,K){T.transparent===!0&&T.side===Ln&&T.forceSinglePass===!1?(T.side=rn,T.needsUpdate=!0,Us(T,W,K),T.side=$i,T.needsUpdate=!0,Us(T,W,K),T.side=Ln):Us(T,W,K)}this.compile=function(T,W,K=null){K===null&&(K=T),m=Wt.get(K),m.init(),E.push(m),K.traverseVisible(function(J){J.isLight&&J.layers.test(W.layers)&&(m.pushLight(J),J.castShadow&&m.pushShadow(J))}),T!==K&&T.traverseVisible(function(J){J.isLight&&J.layers.test(W.layers)&&(m.pushLight(J),J.castShadow&&m.pushShadow(J))}),m.setupLights(x._useLegacyLights);let Z=new Set;return T.traverse(function(J){let Ut=J.material;if(Ut)if(Array.isArray(Ut))for(let Bt=0;Bt<Ut.length;Bt++){let Jt=Ut[Bt];de(Jt,K,J),Z.add(Jt)}else de(Ut,K,J),Z.add(Ut)}),E.pop(),m=null,Z},this.compileAsync=function(T,W,K=null){let Z=this.compile(T,W,K);return new Promise(J=>{function Ut(){if(Z.forEach(function(Bt){At.get(Bt).currentProgram.isReady()&&Z.delete(Bt)}),Z.size===0){J(T);return}setTimeout(Ut,10)}st.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let pe=null;function Oe(T){pe&&pe(T)}function Ke(){Ye.stop()}function ye(){Ye.start()}let Ye=new Ff;Ye.setAnimationLoop(Oe),typeof self<"u"&&Ye.setContext(self),this.setAnimationLoop=function(T){pe=T,ie.setAnimationLoop(T),T===null?Ye.stop():Ye.start()},ie.addEventListener("sessionstart",Ke),ie.addEventListener("sessionend",ye),this.render=function(T,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(W),W=ie.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,W,C),m=Wt.get(T,E.length),m.init(),E.push(m),Mt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),tt.setFromProjectionMatrix(Mt),ft=this.localClippingEnabled,it=qt.init(this.clippingPlanes,ft),y=Pt.get(T,p.length),y.init(),p.push(y),Sn(T,W,0,x.sortObjects),y.finish(),x.sortObjects===!0&&y.sort(q,H),this.info.render.frame++,it===!0&&qt.beginShadows();let K=m.state.shadowsArray;if(pt.render(K,T,W),it===!0&&qt.endShadows(),this.info.autoReset===!0&&this.info.reset(),ae.render(y,T),m.setupLights(x._useLegacyLights),W.isArrayCamera){let Z=W.cameras;for(let J=0,Ut=Z.length;J<Ut;J++){let Bt=Z[J];Ds(y,T,Bt,Bt.viewport)}}else Ds(y,T,W);C!==null&&(S.updateMultisampleRenderTarget(C),S.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(x,T,W),Nt.resetDefaultState(),X=-1,M=null,E.pop(),E.length>0?m=E[E.length-1]:m=null,p.pop(),p.length>0?y=p[p.length-1]:y=null};function Sn(T,W,K,Z){if(T.visible===!1)return;if(T.layers.test(W.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(W);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||tt.intersectsSprite(T)){Z&&Ht.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Mt);let Bt=ht.update(T),Jt=T.material;Jt.visible&&y.push(T,Bt,Jt,K,Ht.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||tt.intersectsObject(T))){let Bt=ht.update(T),Jt=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ht.copy(T.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),Ht.copy(Bt.boundingSphere.center)),Ht.applyMatrix4(T.matrixWorld).applyMatrix4(Mt)),Array.isArray(Jt)){let Qt=Bt.groups;for(let re=0,zt=Qt.length;re<zt;re++){let $t=Qt[re],Ce=Jt[$t.materialIndex];Ce&&Ce.visible&&y.push(T,Bt,Ce,K,Ht.z,$t)}}else Jt.visible&&y.push(T,Bt,Jt,K,Ht.z,null)}}let Ut=T.children;for(let Bt=0,Jt=Ut.length;Bt<Jt;Bt++)Sn(Ut[Bt],W,K,Z)}function Ds(T,W,K,Z){let J=T.opaque,Ut=T.transmissive,Bt=T.transparent;m.setupLightsView(K),it===!0&&qt.setGlobalState(x.clippingPlanes,K),Ut.length>0&&wa(J,Ut,W,K),Z&&et.viewport(w.copy(Z)),J.length>0&&Ki(J,W,K),Ut.length>0&&Ki(Ut,W,K),Bt.length>0&&Ki(Bt,W,K),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function wa(T,W,K,Z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;let Ut=rt.isWebGL2;vt===null&&(vt=new Ri(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")?oa:Yi,minFilter:aa,samples:Ut?4:0})),x.getDrawingBufferSize(Dt),Ut?vt.setSize(Dt.x,Dt.y):vt.setSize(Lo(Dt.x),Lo(Dt.y));let Bt=x.getRenderTarget();x.setRenderTarget(vt),x.getClearColor(lt),U=x.getClearAlpha(),U<1&&x.setClearColor(16777215,.5),x.clear();let Jt=x.toneMapping;x.toneMapping=qi,Ki(T,K,Z),S.updateMultisampleRenderTarget(vt),S.updateRenderTargetMipmap(vt);let Qt=!1;for(let re=0,zt=W.length;re<zt;re++){let $t=W[re],Ce=$t.object,Ie=$t.geometry,Fe=$t.material,On=$t.group;if(Fe.side===Ln&&Ce.layers.test(Z.layers)){let we=Fe.side;Fe.side=rn,Fe.needsUpdate=!0,Rr(Ce,K,Z,Ie,Fe,On),Fe.side=we,Fe.needsUpdate=!0,Qt=!0}}Qt===!0&&(S.updateMultisampleRenderTarget(vt),S.updateRenderTargetMipmap(vt)),x.setRenderTarget(Bt),x.setClearColor(lt,U),x.toneMapping=Jt}function Ki(T,W,K){let Z=W.isScene===!0?W.overrideMaterial:null;for(let J=0,Ut=T.length;J<Ut;J++){let Bt=T[J],Jt=Bt.object,Qt=Bt.geometry,re=Z===null?Bt.material:Z,zt=Bt.group;Jt.layers.test(K.layers)&&Rr(Jt,W,K,Qt,re,zt)}}function Rr(T,W,K,Z,J,Ut){T.onBeforeRender(x,W,K,Z,J,Ut),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),J.onBeforeRender(x,W,K,Z,T,Ut),J.transparent===!0&&J.side===Ln&&J.forceSinglePass===!1?(J.side=rn,J.needsUpdate=!0,x.renderBufferDirect(K,W,Z,J,T,Ut),J.side=$i,J.needsUpdate=!0,x.renderBufferDirect(K,W,Z,J,T,Ut),J.side=Ln):x.renderBufferDirect(K,W,Z,J,T,Ut),T.onAfterRender(x,W,K,Z,J,Ut)}function Us(T,W,K){W.isScene!==!0&&(W=It);let Z=At.get(T),J=m.state.lights,Ut=m.state.shadowsArray,Bt=J.state.version,Jt=Ft.getParameters(T,J.state,Ut,W,K),Qt=Ft.getProgramCacheKey(Jt),re=Z.programs;Z.environment=T.isMeshStandardMaterial?W.environment:null,Z.fog=W.fog,Z.envMap=(T.isMeshStandardMaterial?G:v).get(T.envMap||Z.environment),re===void 0&&(T.addEventListener("dispose",wt),re=new Map,Z.programs=re);let zt=re.get(Qt);if(zt!==void 0){if(Z.currentProgram===zt&&Z.lightsStateVersion===Bt)return Qi(T,Jt),zt}else Jt.uniforms=Ft.getUniforms(T),T.onBuild(K,Jt,x),T.onBeforeCompile(Jt,x),zt=Ft.acquireProgram(Jt,Qt),re.set(Qt,zt),Z.uniforms=Jt.uniforms;let $t=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&($t.clippingPlanes=qt.uniform),Qi(T,Jt),Z.needsLights=Ns(T),Z.lightsStateVersion=Bt,Z.needsLights&&($t.ambientLightColor.value=J.state.ambient,$t.lightProbe.value=J.state.probe,$t.directionalLights.value=J.state.directional,$t.directionalLightShadows.value=J.state.directionalShadow,$t.spotLights.value=J.state.spot,$t.spotLightShadows.value=J.state.spotShadow,$t.rectAreaLights.value=J.state.rectArea,$t.ltc_1.value=J.state.rectAreaLTC1,$t.ltc_2.value=J.state.rectAreaLTC2,$t.pointLights.value=J.state.point,$t.pointLightShadows.value=J.state.pointShadow,$t.hemisphereLights.value=J.state.hemi,$t.directionalShadowMap.value=J.state.directionalShadowMap,$t.directionalShadowMatrix.value=J.state.directionalShadowMatrix,$t.spotShadowMap.value=J.state.spotShadowMap,$t.spotLightMatrix.value=J.state.spotLightMatrix,$t.spotLightMap.value=J.state.spotLightMap,$t.pointShadowMap.value=J.state.pointShadowMap,$t.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.currentProgram=zt,Z.uniformsList=null,zt}function xi(T){if(T.uniformsList===null){let W=T.currentProgram.getUniforms();T.uniformsList=gr.seqWithValue(W.seq,T.uniforms)}return T.uniformsList}function Qi(T,W){let K=At.get(T);K.outputColorSpace=W.outputColorSpace,K.batching=W.batching,K.instancing=W.instancing,K.instancingColor=W.instancingColor,K.skinning=W.skinning,K.morphTargets=W.morphTargets,K.morphNormals=W.morphNormals,K.morphColors=W.morphColors,K.morphTargetsCount=W.morphTargetsCount,K.numClippingPlanes=W.numClippingPlanes,K.numIntersection=W.numClipIntersection,K.vertexAlphas=W.vertexAlphas,K.vertexTangents=W.vertexTangents,K.toneMapping=W.toneMapping}function Li(T,W,K,Z,J){W.isScene!==!0&&(W=It),S.resetTextureUnits();let Ut=W.fog,Bt=Z.isMeshStandardMaterial?W.environment:null,Jt=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ti,Qt=(Z.isMeshStandardMaterial?G:v).get(Z.envMap||Bt),re=Z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,zt=!!K.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),$t=!!K.morphAttributes.position,Ce=!!K.morphAttributes.normal,Ie=!!K.morphAttributes.color,Fe=qi;Z.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Fe=x.toneMapping);let On=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,we=On!==void 0?On.length:0,ne=At.get(Z),Cr=m.state.lights;if(it===!0&&(ft===!0||T!==M)){let pn=T===M&&Z.id===X;qt.setState(Z,T,pn)}let ge=!1;Z.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==Cr.state.version||ne.outputColorSpace!==Jt||J.isBatchedMesh&&ne.batching===!1||!J.isBatchedMesh&&ne.batching===!0||J.isInstancedMesh&&ne.instancing===!1||!J.isInstancedMesh&&ne.instancing===!0||J.isSkinnedMesh&&ne.skinning===!1||!J.isSkinnedMesh&&ne.skinning===!0||J.isInstancedMesh&&ne.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&ne.instancingColor===!1&&J.instanceColor!==null||ne.envMap!==Qt||Z.fog===!0&&ne.fog!==Ut||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==qt.numPlanes||ne.numIntersection!==qt.numIntersection)||ne.vertexAlphas!==re||ne.vertexTangents!==zt||ne.morphTargets!==$t||ne.morphNormals!==Ce||ne.morphColors!==Ie||ne.toneMapping!==Fe||rt.isWebGL2===!0&&ne.morphTargetsCount!==we)&&(ge=!0):(ge=!0,ne.__version=Z.version);let Xn=ne.currentProgram;ge===!0&&(Xn=Us(Z,W,J));let wn=!1,Ii=!1,ts=!1,$e=Xn.getUniforms(),Fn=ne.uniforms;if(et.useProgram(Xn.program)&&(wn=!0,Ii=!0,ts=!0),Z.id!==X&&(X=Z.id,Ii=!0),wn||M!==T){$e.setValue(D,"projectionMatrix",T.projectionMatrix),$e.setValue(D,"viewMatrix",T.matrixWorldInverse);let pn=$e.map.cameraPosition;pn!==void 0&&pn.setValue(D,Ht.setFromMatrixPosition(T.matrixWorld)),rt.logarithmicDepthBuffer&&$e.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&$e.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Ii=!0,ts=!0)}if(J.isSkinnedMesh){$e.setOptional(D,J,"bindMatrix"),$e.setOptional(D,J,"bindMatrixInverse");let pn=J.skeleton;pn&&(rt.floatVertexTextures?(pn.boneTexture===null&&pn.computeBoneTexture(),$e.setValue(D,"boneTexture",pn.boneTexture,S)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}J.isBatchedMesh&&($e.setOptional(D,J,"batchingTexture"),$e.setValue(D,"batchingTexture",J._matricesTexture,S));let Pr=K.morphAttributes;if((Pr.position!==void 0||Pr.normal!==void 0||Pr.color!==void 0&&rt.isWebGL2===!0)&&L.update(J,K,Xn),(Ii||ne.receiveShadow!==J.receiveShadow)&&(ne.receiveShadow=J.receiveShadow,$e.setValue(D,"receiveShadow",J.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Fn.envMap.value=Qt,Fn.flipEnvMap.value=Qt.isCubeTexture&&Qt.isRenderTargetTexture===!1?-1:1),Ii&&($e.setValue(D,"toneMappingExposure",x.toneMappingExposure),ne.needsLights&&Wn(Fn,ts),Ut&&Z.fog===!0&&Ct.refreshFogUniforms(Fn,Ut),Ct.refreshMaterialUniforms(Fn,Z,j,Y,vt),gr.upload(D,xi(ne),Fn,S)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(gr.upload(D,xi(ne),Fn,S),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&$e.setValue(D,"center",J.center),$e.setValue(D,"modelViewMatrix",J.modelViewMatrix),$e.setValue(D,"normalMatrix",J.normalMatrix),$e.setValue(D,"modelMatrix",J.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let pn=Z.uniformsGroups;for(let Os=0,Ge=pn.length;Os<Ge;Os++)if(rt.isWebGL2){let En=pn[Os];ee.update(En,Xn),ee.bind(En,Xn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Xn}function Wn(T,W){T.ambientLightColor.needsUpdate=W,T.lightProbe.needsUpdate=W,T.directionalLights.needsUpdate=W,T.directionalLightShadows.needsUpdate=W,T.pointLights.needsUpdate=W,T.pointLightShadows.needsUpdate=W,T.spotLights.needsUpdate=W,T.spotLightShadows.needsUpdate=W,T.rectAreaLights.needsUpdate=W,T.hemisphereLights.needsUpdate=W}function Ns(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,W,K){At.get(T.texture).__webglTexture=W,At.get(T.depthTexture).__webglTexture=K;let Z=At.get(T);Z.__hasExternalTextures=!0,Z.__hasExternalTextures&&(Z.__autoAllocateDepthBuffer=K===void 0,Z.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(T,W){let K=At.get(T);K.__webglFramebuffer=W,K.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(T,W=0,K=0){C=T,P=W,R=K;let Z=!0,J=null,Ut=!1,Bt=!1;if(T){let Qt=At.get(T);Qt.__useDefaultFramebuffer!==void 0?(et.bindFramebuffer(D.FRAMEBUFFER,null),Z=!1):Qt.__webglFramebuffer===void 0?S.setupRenderTarget(T):Qt.__hasExternalTextures&&S.rebindTextures(T,At.get(T.texture).__webglTexture,At.get(T.depthTexture).__webglTexture);let re=T.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(Bt=!0);let zt=At.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(zt[W])?J=zt[W][K]:J=zt[W],Ut=!0):rt.isWebGL2&&T.samples>0&&S.useMultisampledRTT(T)===!1?J=At.get(T).__webglMultisampledFramebuffer:Array.isArray(zt)?J=zt[K]:J=zt,w.copy(T.viewport),O.copy(T.scissor),Q=T.scissorTest}else w.copy(at).multiplyScalar(j).floor(),O.copy(ct).multiplyScalar(j).floor(),Q=Rt;if(et.bindFramebuffer(D.FRAMEBUFFER,J)&&rt.drawBuffers&&Z&&et.drawBuffers(T,J),et.viewport(w),et.scissor(O),et.setScissorTest(Q),Ut){let Qt=At.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+W,Qt.__webglTexture,K)}else if(Bt){let Qt=At.get(T.texture),re=W||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Qt.__webglTexture,K||0,re)}X=-1},this.readRenderTargetPixels=function(T,W,K,Z,J,Ut,Bt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Jt=At.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Bt!==void 0&&(Jt=Jt[Bt]),Jt){et.bindFramebuffer(D.FRAMEBUFFER,Jt);try{let Qt=T.texture,re=Qt.format,zt=Qt.type;if(re!==ei&&xt.convert(re)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let $t=zt===oa&&(st.has("EXT_color_buffer_half_float")||rt.isWebGL2&&st.has("EXT_color_buffer_float"));if(zt!==Yi&&xt.convert(zt)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_TYPE)&&!(zt===Wi&&(rt.isWebGL2||st.has("OES_texture_float")||st.has("WEBGL_color_buffer_float")))&&!$t){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=T.width-Z&&K>=0&&K<=T.height-J&&D.readPixels(W,K,Z,J,xt.convert(re),xt.convert(zt),Ut)}finally{let Qt=C!==null?At.get(C).__webglFramebuffer:null;et.bindFramebuffer(D.FRAMEBUFFER,Qt)}}},this.copyFramebufferToTexture=function(T,W,K=0){let Z=Math.pow(2,-K),J=Math.floor(W.image.width*Z),Ut=Math.floor(W.image.height*Z);S.setTexture2D(W,0),D.copyTexSubImage2D(D.TEXTURE_2D,K,0,0,T.x,T.y,J,Ut),et.unbindTexture()},this.copyTextureToTexture=function(T,W,K,Z=0){let J=W.image.width,Ut=W.image.height,Bt=xt.convert(K.format),Jt=xt.convert(K.type);S.setTexture2D(K,0),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,K.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,K.unpackAlignment),W.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Z,T.x,T.y,J,Ut,Bt,Jt,W.image.data):W.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Z,T.x,T.y,W.mipmaps[0].width,W.mipmaps[0].height,Bt,W.mipmaps[0].data):D.texSubImage2D(D.TEXTURE_2D,Z,T.x,T.y,Bt,Jt,W.image),Z===0&&K.generateMipmaps&&D.generateMipmap(D.TEXTURE_2D),et.unbindTexture()},this.copyTextureToTexture3D=function(T,W,K,Z,J=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ut=T.max.x-T.min.x+1,Bt=T.max.y-T.min.y+1,Jt=T.max.z-T.min.z+1,Qt=xt.convert(Z.format),re=xt.convert(Z.type),zt;if(Z.isData3DTexture)S.setTexture3D(Z,0),zt=D.TEXTURE_3D;else if(Z.isDataArrayTexture||Z.isCompressedArrayTexture)S.setTexture2DArray(Z,0),zt=D.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,Z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,Z.unpackAlignment);let $t=D.getParameter(D.UNPACK_ROW_LENGTH),Ce=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ie=D.getParameter(D.UNPACK_SKIP_PIXELS),Fe=D.getParameter(D.UNPACK_SKIP_ROWS),On=D.getParameter(D.UNPACK_SKIP_IMAGES),we=K.isCompressedTexture?K.mipmaps[J]:K.image;D.pixelStorei(D.UNPACK_ROW_LENGTH,we.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,we.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,T.min.x),D.pixelStorei(D.UNPACK_SKIP_ROWS,T.min.y),D.pixelStorei(D.UNPACK_SKIP_IMAGES,T.min.z),K.isDataTexture||K.isData3DTexture?D.texSubImage3D(zt,J,W.x,W.y,W.z,Ut,Bt,Jt,Qt,re,we.data):K.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),D.compressedTexSubImage3D(zt,J,W.x,W.y,W.z,Ut,Bt,Jt,Qt,we.data)):D.texSubImage3D(zt,J,W.x,W.y,W.z,Ut,Bt,Jt,Qt,re,we),D.pixelStorei(D.UNPACK_ROW_LENGTH,$t),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ce),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ie),D.pixelStorei(D.UNPACK_SKIP_ROWS,Fe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,On),J===0&&Z.generateMipmaps&&D.generateMipmap(zt),et.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?S.setTextureCube(T,0):T.isData3DTexture?S.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?S.setTexture2DArray(T,0):S.setTexture2D(T,0),et.unbindTexture()},this.resetState=function(){P=0,R=0,C=null,et.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Ah?"display-p3":"srgb",e.unpackColorSpace=Se.workingColorSpace===rl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===sn?gs:If}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===gs?sn:Ti}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},nh=class extends ca{};nh.prototype.isWebGL1Renderer=!0;var Xo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},qo=class extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},Yo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},mn=new I,ii=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ci(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ci(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ci(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ci(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new se(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var $o=class extends In{constructor(t=null,e=1,n=1,s,r,o,a,l,c=nn,h=nn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vs=class extends se{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},cr=new Te,of=new Te,po=[],lf=new Mn,ov=new Te,Kr=new He,Qr=new Dn,Zo=class extends He{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vs(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ov)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cr),lf.copy(t.boundingBox).applyMatrix4(cr),this.boundingBox.union(lf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cr),Qr.copy(t.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(Qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(n),t.ray.intersectsSphere(Qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cr),of.multiplyMatrices(n,cr),Kr.matrixWorld=of,Kr.raycast(t,po);for(let o=0,a=po.length;o<a;o++){let l=po[o];l.instanceId=r,l.object=this,e.push(l)}po.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new vs(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var si=class extends Zi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},cf=new I,hf=new I,uf=new Te,Tc=new xs,mo=new Dn,ha=class extends Un{constructor(t=new fe,e=new si){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)cf.fromBufferAttribute(e,s-1),hf.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=cf.distanceTo(hf);t.setAttribute("lineDistance",new Ee(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(s),mo.radius+=r,t.ray.intersectsSphere(mo)===!1)return;uf.copy(s).invert(),Tc.copy(t.ray).applyMatrix4(uf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new I,h=new I,u=new I,d=new I,f=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){let p=Math.max(0,o.start),E=Math.min(g.count,o.start+o.count);for(let x=p,b=E-1;x<b;x+=f){let P=g.getX(x),R=g.getX(x+1);if(c.fromBufferAttribute(m,P),h.fromBufferAttribute(m,R),Tc.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let X=t.ray.origin.distanceTo(d);X<t.near||X>t.far||e.push({distance:X,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,o.start),E=Math.min(m.count,o.start+o.count);for(let x=p,b=E-1;x<b;x+=f){if(c.fromBufferAttribute(m,x),h.fromBufferAttribute(m,x+1),Tc.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let R=t.ray.origin.distanceTo(d);R<t.near||R>t.far||e.push({distance:R,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},df=new I,ff=new I,fi=class extends ha{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)df.fromBufferAttribute(e,s),ff.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+df.distanceTo(ff);t.setAttribute("lineDistance",new Ee(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ji=class extends Zi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pf=new Te,ih=new xs,go=new Dn,_o=new I,bs=class extends Un{constructor(t=new fe,e=new Ji){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(s),go.radius+=r,t.ray.intersectsSphere(go)===!1)return;pf.copy(s).invert(),ih.copy(t.ray).applyMatrix4(pf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,y=f;g<y;g++){let m=c.getX(g);_o.fromBufferAttribute(u,m),mf(_o,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,y=f;g<y;g++)_o.fromBufferAttribute(u,g),mf(_o,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function mf(i,t,e,n,s,r,o){let a=ih.distanceSqToPoint(i);if(a<e){let l=new I;ih.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,object:o})}}var Jo=class extends In{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new _t:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,s=[],r=[],o=[],a=new I,l=new Te;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Xe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Xe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ua=class extends Vn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e){let n=e||new _t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},sh=class extends ua{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ch(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var xo=new I,Rc=new Ch,Cc=new Ch,Pc=new Ch,rh=class extends Vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(xo.subVectors(s[0],s[1]).add(s[0]),c=xo);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(xo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Rc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,y,m),Cc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,y,m),Pc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(Rc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Cc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Pc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Rc.calc(l),Cc.calc(l),Pc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function gf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function lv(i,t){let e=1-i;return e*e*t}function cv(i,t){return 2*(1-i)*i*t}function hv(i,t){return i*i*t}function sa(i,t,e,n){return lv(i,t)+cv(i,e)+hv(i,n)}function uv(i,t){let e=1-i;return e*e*e*t}function dv(i,t){let e=1-i;return 3*e*e*i*t}function fv(i,t){return 3*(1-i)*i*i*t}function pv(i,t){return i*i*i*t}function ra(i,t,e,n,s){return uv(i,t)+dv(i,e)+fv(i,n)+pv(i,s)}var jo=class extends Vn{constructor(t=new _t,e=new _t,n=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ra(t,s.x,r.x,o.x,a.x),ra(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ah=class extends Vn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ra(t,s.x,r.x,o.x,a.x),ra(t,s.y,r.y,o.y,a.y),ra(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ko=class extends Vn{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oh=class extends Vn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qo=class extends Vn{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(sa(t,s.x,r.x,o.x),sa(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lh=class extends Vn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(sa(t,s.x,r.x,o.x),sa(t,s.y,r.y,o.y),sa(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},br=class extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(gf(a,l.x,c.x,h.x,u.x),gf(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new _t().fromArray(s))}return this}},ch=Object.freeze({__proto__:null,ArcCurve:sh,CatmullRomCurve3:rh,CubicBezierCurve:jo,CubicBezierCurve3:ah,EllipseCurve:ua,LineCurve:Ko,LineCurve3:oh,QuadraticBezierCurve:Qo,QuadraticBezierCurve3:lh,SplineCurve:br}),hh=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ch[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ch[s.type]().fromJSON(s))}return this}},da=class extends hh{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ko(this.currentPoint.clone(),new _t(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Qo(this.currentPoint.clone(),new _t(t,e),new _t(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new jo(this.currentPoint.clone(),new _t(t,e),new _t(n,s),new _t(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new br(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new ua(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},fa=class i extends fe{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Xe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new I,d=new _t,f=new I,g=new I,y=new I,m=0,p=0;for(let E=0;E<=t.length-1;E++)switch(E){case 0:m=t[E+1].x-t[E].x,p=t[E+1].y-t[E].y,f.x=p*1,f.y=-m,f.z=p*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(y.x,y.y,y.z);break;default:m=t[E+1].x-t[E].x,p=t[E+1].y-t[E].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(g)}for(let E=0;E<=e;E++){let x=n+E*h*s,b=Math.sin(x),P=Math.cos(x);for(let R=0;R<=t.length-1;R++){u.x=t[R].x*b,u.y=t[R].y,u.z=t[R].x*P,o.push(u.x,u.y,u.z),d.x=E/e,d.y=R/(t.length-1),a.push(d.x,d.y);let C=l[3*R+0]*b,X=l[3*R+1],M=l[3*R+0]*P;c.push(C,X,M)}}for(let E=0;E<e;E++)for(let x=0;x<t.length-1;x++){let b=x+E*t.length,P=b,R=b+t.length,C=b+t.length+1,X=b+1;r.push(P,R,X),r.push(C,X,R)}this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("uv",new Ee(a,2)),this.setAttribute("normal",new Ee(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},tl=class i extends fa{constructor(t=1,e=1,n=4,s=8){let r=new da;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}};var ri=class i extends fe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,y=[],m=n/2,p=0;E(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Ee(u,3)),this.setAttribute("normal",new Ee(d,3)),this.setAttribute("uv",new Ee(f,2));function E(){let b=new I,P=new I,R=0,C=(e-t)/n;for(let X=0;X<=r;X++){let M=[],w=X/r,O=w*(e-t)+t;for(let Q=0;Q<=s;Q++){let lt=Q/s,U=lt*l+a,F=Math.sin(U),Y=Math.cos(U);P.x=O*F,P.y=-w*n+m,P.z=O*Y,u.push(P.x,P.y,P.z),b.set(F,C,Y).normalize(),d.push(b.x,b.y,b.z),f.push(lt,1-w),M.push(g++)}y.push(M)}for(let X=0;X<s;X++)for(let M=0;M<r;M++){let w=y[M][X],O=y[M+1][X],Q=y[M+1][X+1],lt=y[M][X+1];h.push(w,O,lt),h.push(O,Q,lt),R+=6}c.addGroup(p,R,0),p+=R}function x(b){let P=g,R=new _t,C=new I,X=0,M=b===!0?t:e,w=b===!0?1:-1;for(let Q=1;Q<=s;Q++)u.push(0,m*w,0),d.push(0,w,0),f.push(.5,.5),g++;let O=g;for(let Q=0;Q<=s;Q++){let U=Q/s*l+a,F=Math.cos(U),Y=Math.sin(U);C.x=M*Y,C.y=m*w,C.z=M*F,u.push(C.x,C.y,C.z),d.push(0,w,0),R.x=F*.5+.5,R.y=Y*.5*w+.5,f.push(R.x,R.y),g++}for(let Q=0;Q<s;Q++){let lt=P+Q,U=O+Q;b===!0?h.push(U,U+1,lt):h.push(U+1,U,lt),X+=3}c.addGroup(p,X,b===!0?1:2),p+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Mr=class extends da{constructor(t){super(t),this.uuid=ui(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new da().fromJSON(s))}return this}},mv={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Vf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(n&&(r=vv(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return pa(r,o,e,a,l,f,0),o}};function Vf(i,t,e,n,s){let r,o;if(s===Lv(i,t,e,n)>0)for(r=t;r<e;r+=n)o=_f(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=_f(r,i[r],i[r+1],o);return o&&cl(o,o.next)&&(ga(o),o=o.next),o}function Ms(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(cl(e,e.next)||De(e.prev,e,e.next)===0)){if(ga(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function pa(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Ev(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?_v(i,n,s,r):gv(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),ga(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=xv(Ms(i),t,e),pa(i,t,e,n,s,r,2)):o===2&&yv(i,t,e,n,s,r):pa(Ms(i),t,e,n,s,r,1);break}}}function gv(i){let t=i.prev,e=i,n=i.next;if(De(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&fr(s,a,r,l,o,c,g.x,g.y)&&De(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function _v(i,t,e,n){let s=i.prev,r=i,o=i.next;if(De(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,y=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=uh(f,g,t,e,n),E=uh(y,m,t,e,n),x=i.prevZ,b=i.nextZ;for(;x&&x.z>=p&&b&&b.z<=E;){if(x.x>=f&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&fr(a,h,l,u,c,d,x.x,x.y)&&De(x.prev,x,x.next)>=0||(x=x.prevZ,b.x>=f&&b.x<=y&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&fr(a,h,l,u,c,d,b.x,b.y)&&De(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&fr(a,h,l,u,c,d,x.x,x.y)&&De(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;b&&b.z<=E;){if(b.x>=f&&b.x<=y&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&fr(a,h,l,u,c,d,b.x,b.y)&&De(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function xv(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!cl(s,r)&&Wf(s,n,n.next,r)&&ma(s,r)&&ma(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ga(n),ga(n.next),n=i=r),n=n.next}while(n!==i);return Ms(n)}function yv(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Rv(o,a)){let l=Xf(o,a);o=Ms(o,o.next),l=Ms(l,l.next),pa(o,t,e,n,s,r,0),pa(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function vv(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Vf(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Tv(c));for(s.sort(bv),r=0;r<s.length;r++)e=Mv(s[r],e);return e}function bv(i,t){return i.x-t.x}function Mv(i,t){let e=Sv(i,t);if(!e)return t;let n=Xf(e,i);return Ms(n,n.next),Ms(e,e.next)}function Sv(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&fr(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),ma(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&wv(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function wv(i,t){return De(i.prev,i,t.prev)<0&&De(t.next,i,i.next)<0}function Ev(i,t,e,n){let s=i;do s.z===0&&(s.z=uh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Av(s)}function Av(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function uh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Tv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function fr(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Rv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Cv(i,t)&&(ma(i,t)&&ma(t,i)&&Pv(i,t)&&(De(i.prev,i,t.prev)||De(i,t.prev,t))||cl(i,t)&&De(i.prev,i,i.next)>0&&De(t.prev,t,t.next)>0)}function De(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function cl(i,t){return i.x===t.x&&i.y===t.y}function Wf(i,t,e,n){let s=vo(De(i,t,e)),r=vo(De(i,t,n)),o=vo(De(e,n,i)),a=vo(De(e,n,t));return!!(s!==r&&o!==a||s===0&&yo(i,e,t)||r===0&&yo(i,n,t)||o===0&&yo(e,i,n)||a===0&&yo(e,t,n))}function yo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function vo(i){return i>0?1:i<0?-1:0}function Cv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Wf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ma(i,t){return De(i.prev,i,i.next)<0?De(i,t,i.next)>=0&&De(i,i.prev,t)>=0:De(i,t,i.prev)<0||De(i,i.next,t)<0}function Pv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Xf(i,t){let e=new dh(i.i,i.x,i.y),n=new dh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function _f(i,t,e,n){let s=new dh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ga(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function dh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Lv(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var _s=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];xf(t),yf(n,t);let o=t.length;e.forEach(xf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,yf(n,e[l]);let a=mv.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function xf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function yf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var _a=class i extends fe{constructor(t=new Mr([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ee(s,3)),this.setAttribute("uv",new Ee(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:Iv,x,b=!1,P,R,C,X;p&&(x=p.getSpacedPoints(h),b=!0,d=!1,P=p.computeFrenetFrames(h,!1),R=new I,C=new I,X=new I),d||(m=0,f=0,g=0,y=0);let M=a.extractPoints(c),w=M.shape,O=M.holes;if(!_s.isClockWise(w)){w=w.reverse();for(let D=0,bt=O.length;D<bt;D++){let st=O[D];_s.isClockWise(st)&&(O[D]=st.reverse())}}let lt=_s.triangulateShape(w,O),U=w;for(let D=0,bt=O.length;D<bt;D++){let st=O[D];w=w.concat(st)}function F(D,bt,st){return bt||console.error("THREE.ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector(bt,st)}let Y=w.length,j=lt.length;function q(D,bt,st){let rt,et,Lt,At=D.x-bt.x,S=D.y-bt.y,v=st.x-D.x,G=st.y-D.y,ut=At*At+S*S,dt=At*G-S*v;if(Math.abs(dt)>Number.EPSILON){let ht=Math.sqrt(ut),Ft=Math.sqrt(v*v+G*G),Ct=bt.x-S/ht,Pt=bt.y+At/ht,Wt=st.x-G/Ft,qt=st.y+v/Ft,pt=((Wt-Ct)*G-(qt-Pt)*v)/(At*G-S*v);rt=Ct+At*pt-D.x,et=Pt+S*pt-D.y;let ae=rt*rt+et*et;if(ae<=2)return new _t(rt,et);Lt=Math.sqrt(ae/2)}else{let ht=!1;At>Number.EPSILON?v>Number.EPSILON&&(ht=!0):At<-Number.EPSILON?v<-Number.EPSILON&&(ht=!0):Math.sign(S)===Math.sign(G)&&(ht=!0),ht?(rt=-S,et=At,Lt=Math.sqrt(ut)):(rt=At,et=S,Lt=Math.sqrt(ut/2))}return new _t(rt/Lt,et/Lt)}let H=[];for(let D=0,bt=U.length,st=bt-1,rt=D+1;D<bt;D++,st++,rt++)st===bt&&(st=0),rt===bt&&(rt=0),H[D]=q(U[D],U[st],U[rt]);let at=[],ct,Rt=H.concat();for(let D=0,bt=O.length;D<bt;D++){let st=O[D];ct=[];for(let rt=0,et=st.length,Lt=et-1,At=rt+1;rt<et;rt++,Lt++,At++)Lt===et&&(Lt=0),At===et&&(At=0),ct[rt]=q(st[rt],st[Lt],st[At]);at.push(ct),Rt=Rt.concat(ct)}for(let D=0;D<m;D++){let bt=D/m,st=f*Math.cos(bt*Math.PI/2),rt=g*Math.sin(bt*Math.PI/2)+y;for(let et=0,Lt=U.length;et<Lt;et++){let At=F(U[et],H[et],rt);Mt(At.x,At.y,-st)}for(let et=0,Lt=O.length;et<Lt;et++){let At=O[et];ct=at[et];for(let S=0,v=At.length;S<v;S++){let G=F(At[S],ct[S],rt);Mt(G.x,G.y,-st)}}}let tt=g+y;for(let D=0;D<Y;D++){let bt=d?F(w[D],Rt[D],tt):w[D];b?(C.copy(P.normals[0]).multiplyScalar(bt.x),R.copy(P.binormals[0]).multiplyScalar(bt.y),X.copy(x[0]).add(C).add(R),Mt(X.x,X.y,X.z)):Mt(bt.x,bt.y,0)}for(let D=1;D<=h;D++)for(let bt=0;bt<Y;bt++){let st=d?F(w[bt],Rt[bt],tt):w[bt];b?(C.copy(P.normals[D]).multiplyScalar(st.x),R.copy(P.binormals[D]).multiplyScalar(st.y),X.copy(x[D]).add(C).add(R),Mt(X.x,X.y,X.z)):Mt(st.x,st.y,u/h*D)}for(let D=m-1;D>=0;D--){let bt=D/m,st=f*Math.cos(bt*Math.PI/2),rt=g*Math.sin(bt*Math.PI/2)+y;for(let et=0,Lt=U.length;et<Lt;et++){let At=F(U[et],H[et],rt);Mt(At.x,At.y,u+st)}for(let et=0,Lt=O.length;et<Lt;et++){let At=O[et];ct=at[et];for(let S=0,v=At.length;S<v;S++){let G=F(At[S],ct[S],rt);b?Mt(G.x,G.y+x[h-1].y,x[h-1].x+st):Mt(G.x,G.y,u+st)}}}it(),ft();function it(){let D=s.length/3;if(d){let bt=0,st=Y*bt;for(let rt=0;rt<j;rt++){let et=lt[rt];Dt(et[2]+st,et[1]+st,et[0]+st)}bt=h+m*2,st=Y*bt;for(let rt=0;rt<j;rt++){let et=lt[rt];Dt(et[0]+st,et[1]+st,et[2]+st)}}else{for(let bt=0;bt<j;bt++){let st=lt[bt];Dt(st[2],st[1],st[0])}for(let bt=0;bt<j;bt++){let st=lt[bt];Dt(st[0]+Y*h,st[1]+Y*h,st[2]+Y*h)}}n.addGroup(D,s.length/3-D,0)}function ft(){let D=s.length/3,bt=0;vt(U,bt),bt+=U.length;for(let st=0,rt=O.length;st<rt;st++){let et=O[st];vt(et,bt),bt+=et.length}n.addGroup(D,s.length/3-D,1)}function vt(D,bt){let st=D.length;for(;--st>=0;){let rt=st,et=st-1;et<0&&(et=D.length-1);for(let Lt=0,At=h+m*2;Lt<At;Lt++){let S=Y*Lt,v=Y*(Lt+1),G=bt+rt+S,ut=bt+et+S,dt=bt+et+v,ht=bt+rt+v;Ht(G,ut,dt,ht)}}}function Mt(D,bt,st){l.push(D),l.push(bt),l.push(st)}function Dt(D,bt,st){It(D),It(bt),It(st);let rt=s.length/3,et=E.generateTopUV(n,s,rt-3,rt-2,rt-1);Zt(et[0]),Zt(et[1]),Zt(et[2])}function Ht(D,bt,st,rt){It(D),It(bt),It(rt),It(bt),It(st),It(rt);let et=s.length/3,Lt=E.generateSideWallUV(n,s,et-6,et-3,et-2,et-1);Zt(Lt[0]),Zt(Lt[1]),Zt(Lt[3]),Zt(Lt[1]),Zt(Lt[2]),Zt(Lt[3])}function It(D){s.push(l[D*3+0]),s.push(l[D*3+1]),s.push(l[D*3+2])}function Zt(D){r.push(D.x),r.push(D.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Dv(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ch[s.type]().fromJSON(s)),new i(n,t.options)}},Iv={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new _t(r,o),new _t(a,l),new _t(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],y=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new _t(o,1-l),new _t(c,1-u),new _t(d,1-g),new _t(y,1-p)]:[new _t(a,1-l),new _t(h,1-u),new _t(f,1-g),new _t(m,1-p)]}};function Dv(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var xa=class i extends fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new I,d=new I,f=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let E=[],x=p/n,b=0;p===0&&o===0?b=.5/e:p===n&&l===Math.PI&&(b=-.5/e);for(let P=0;P<=e;P++){let R=P/e;u.x=-t*Math.cos(s+R*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+R*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),m.push(R+b,1-x),E.push(c++)}h.push(E)}for(let p=0;p<n;p++)for(let E=0;E<e;E++){let x=h[p][E+1],b=h[p][E],P=h[p+1][E],R=h[p+1][E+1];(p!==0||o>0)&&f.push(x,b,R),(p!==n-1||l<Math.PI)&&f.push(b,P,R)}this.setIndex(f),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(y,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var el=class extends fe{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new I,r=new I;if(t.index!==null){let o=t.attributes.position,a=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start,f=u.count;for(let g=d,y=d+f;g<y;g+=3)for(let m=0;m<3;m++){let p=a.getX(g+m),E=a.getX(g+(m+1)%3);s.fromBufferAttribute(o,p),r.fromBufferAttribute(o,E),vf(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,u=3*a+(c+1)%3;s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),vf(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ee(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function vf(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}function bo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Uv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Sr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fh=class extends Sr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_d,endingEnd:_d}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case xd:r=t,a=2*e-n;break;case yd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xd:o=t,l=2*n-e;break;case yd:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),y=g*g,m=y*g,p=-d*m+2*d*y-d*g,E=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*g+1,x=(-1-f)*m+(1.5+f)*y+.5*g,b=f*m-f*y;for(let P=0;P!==a;++P)r[P]=p*o[h+P]+E*o[c+P]+x*o[l+P]+b*o[u+P];return r}},ph=class extends Sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},mh=class extends Sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ai=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bo(e,this.TimeBufferType),this.values=bo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:bo(t.times,Array),values:bo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new mh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ph(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Eo:e=this.InterpolantFactoryMethodDiscrete;break;case Ao:e=this.InterpolantFactoryMethodLinear;break;case sc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Eo;case this.InterpolantFactoryMethodLinear:return Ao;case this.InterpolantFactoryMethodSmooth:return sc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Uv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let y=e[u+g];if(y!==e[d+g]||y!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=Ao;var Ss=class extends ai{};Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=Eo;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var gh=class extends ai{};gh.prototype.ValueTypeName="color";var _h=class extends ai{};_h.prototype.ValueTypeName="number";var xh=class extends Sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ni.slerpFlat(r,0,o,c-a,o,c,l);return r}},ya=class extends ai{InterpolantFactoryMethodLinear(t){return new xh(this.times,this.values,this.getValueSize(),t)}};ya.prototype.ValueTypeName="quaternion";ya.prototype.DefaultInterpolation=Ao;ya.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends ai{};ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=Eo;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var yh=class extends ai{};yh.prototype.ValueTypeName="vector";var vh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Nv=new vh,bh=class{constructor(t){this.manager=t!==void 0?t:Nv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};bh.DEFAULT_MATERIAL_NAME="__DEFAULT";var nl=class extends fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ph="\\[\\]\\.:\\/",Ov=new RegExp("["+Ph+"]","g"),Lh="[^"+Ph+"]",Fv="[^"+Ph.replace("\\.","")+"]",Bv=/((?:WC+[\/:])*)/.source.replace("WC",Lh),zv=/(WCOD+)?/.source.replace("WCOD",Fv),kv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lh),Hv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lh),Gv=new RegExp("^"+Bv+zv+kv+Hv+"$"),Vv=["material","materials","bones","map"],Mh=class{constructor(t,e,n){let s=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ov,"")}static parseTrackName(t){let e=Gv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Mh;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _b=new Float32Array(1);var Es=class extends Yo{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var va=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Xe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var bf=new I,Mo=new I,il=class{constructor(t=new I,e=new I){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){bf.subVectors(t,this.start),Mo.subVectors(this.end,this.start);let n=Mo.dot(Mo),r=Mo.dot(bf)/n;return e&&(r=Xe(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sh);var Yf={type:"change"},Ih={type:"start"},$f={type:"end"},hl=new xs,Zf=new Qn,Wv=Math.cos(70*al.DEG2RAD),ul=class extends di{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:As.ROTATE,MIDDLE:As.DOLLY,RIGHT:As.PAN},this.touches={ONE:Ts.ROTATE,TWO:Ts.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(L){L.addEventListener("keydown",ht),this._domElementKeyEvents=L},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",ht),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(Yf),n.update(),r=s.NONE},this.update=function(){let L=new I,mt=new ni().setFromUnitVectors(t.up,new I(0,1,0)),yt=mt.clone().invert(),xt=new I,Nt=new ni,ee=new I,le=2*Math.PI;return function(St=null){let N=n.object.position;L.copy(N).sub(n.target),L.applyQuaternion(mt),a.setFromVector3(L),n.autoRotate&&r===s.NONE&&O(M(St)),n.enableDamping?(a.theta+=l.theta*n.dampingFactor,a.phi+=l.phi*n.dampingFactor):(a.theta+=l.theta,a.phi+=l.phi);let Et=n.minAzimuthAngle,wt=n.maxAzimuthAngle;isFinite(Et)&&isFinite(wt)&&(Et<-Math.PI?Et+=le:Et>Math.PI&&(Et-=le),wt<-Math.PI?wt+=le:wt>Math.PI&&(wt-=le),Et<=wt?a.theta=Math.max(Et,Math.min(wt,a.theta)):a.theta=a.theta>(Et+wt)/2?Math.max(Et,a.theta):Math.min(wt,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&R||n.object.isOrthographicCamera?a.radius=H(a.radius):a.radius=H(a.radius*c),L.setFromSpherical(a),L.applyQuaternion(yt),N.copy(n.target).add(L),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),h.set(0,0,0));let Yt=!1;if(n.zoomToCursor&&R){let Vt=null;if(n.object.isPerspectiveCamera){let de=L.length();Vt=H(de*c);let pe=de-Vt;n.object.position.addScaledVector(b,pe),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let de=new I(P.x,P.y,0);de.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),Yt=!0;let pe=new I(P.x,P.y,0);pe.unproject(n.object),n.object.position.sub(pe).add(de),n.object.updateMatrixWorld(),Vt=L.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;Vt!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(Vt).add(n.object.position):(hl.origin.copy(n.object.position),hl.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(hl.direction))<Wv?t.lookAt(n.target):(Zf.setFromNormalAndCoplanarPoint(n.object.up,n.target),hl.intersectPlane(Zf,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),Yt=!0);return c=1,R=!1,Yt||xt.distanceToSquared(n.object.position)>o||8*(1-Nt.dot(n.object.quaternion))>o||ee.distanceToSquared(n.target)>0?(n.dispatchEvent(Yf),xt.copy(n.object.position),Nt.copy(n.object.quaternion),ee.copy(n.target),!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",Pt),n.domElement.removeEventListener("pointerdown",At),n.domElement.removeEventListener("pointercancel",v),n.domElement.removeEventListener("wheel",dt),n.domElement.removeEventListener("pointermove",S),n.domElement.removeEventListener("pointerup",v),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",ht),n._domElementKeyEvents=null)};let n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,o=1e-6,a=new va,l=new va,c=1,h=new I,u=new _t,d=new _t,f=new _t,g=new _t,y=new _t,m=new _t,p=new _t,E=new _t,x=new _t,b=new I,P=new _t,R=!1,C=[],X={};function M(L){return L!==null?2*Math.PI/60*n.autoRotateSpeed*L:2*Math.PI/60/60*n.autoRotateSpeed}function w(L){let mt=Math.abs(L)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*mt)}function O(L){l.theta-=L}function Q(L){l.phi-=L}let lt=function(){let L=new I;return function(yt,xt){L.setFromMatrixColumn(xt,0),L.multiplyScalar(-yt),h.add(L)}}(),U=function(){let L=new I;return function(yt,xt){n.screenSpacePanning===!0?L.setFromMatrixColumn(xt,1):(L.setFromMatrixColumn(xt,0),L.crossVectors(n.object.up,L)),L.multiplyScalar(yt),h.add(L)}}(),F=function(){let L=new I;return function(yt,xt){let Nt=n.domElement;if(n.object.isPerspectiveCamera){let ee=n.object.position;L.copy(ee).sub(n.target);let le=L.length();le*=Math.tan(n.object.fov/2*Math.PI/180),lt(2*yt*le/Nt.clientHeight,n.object.matrix),U(2*xt*le/Nt.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(lt(yt*(n.object.right-n.object.left)/n.object.zoom/Nt.clientWidth,n.object.matrix),U(xt*(n.object.top-n.object.bottom)/n.object.zoom/Nt.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function Y(L){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c/=L:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function j(L){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c*=L:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function q(L,mt){if(!n.zoomToCursor)return;R=!0;let yt=n.domElement.getBoundingClientRect(),xt=L-yt.left,Nt=mt-yt.top,ee=yt.width,le=yt.height;P.x=xt/ee*2-1,P.y=-(Nt/le)*2+1,b.set(P.x,P.y,1).unproject(n.object).sub(n.object.position).normalize()}function H(L){return Math.max(n.minDistance,Math.min(n.maxDistance,L))}function at(L){u.set(L.clientX,L.clientY)}function ct(L){q(L.clientX,L.clientX),p.set(L.clientX,L.clientY)}function Rt(L){g.set(L.clientX,L.clientY)}function tt(L){d.set(L.clientX,L.clientY),f.subVectors(d,u).multiplyScalar(n.rotateSpeed);let mt=n.domElement;O(2*Math.PI*f.x/mt.clientHeight),Q(2*Math.PI*f.y/mt.clientHeight),u.copy(d),n.update()}function it(L){E.set(L.clientX,L.clientY),x.subVectors(E,p),x.y>0?Y(w(x.y)):x.y<0&&j(w(x.y)),p.copy(E),n.update()}function ft(L){y.set(L.clientX,L.clientY),m.subVectors(y,g).multiplyScalar(n.panSpeed),F(m.x,m.y),g.copy(y),n.update()}function vt(L){q(L.clientX,L.clientY),L.deltaY<0?j(w(L.deltaY)):L.deltaY>0&&Y(w(L.deltaY)),n.update()}function Mt(L){let mt=!1;switch(L.code){case n.keys.UP:L.ctrlKey||L.metaKey||L.shiftKey?Q(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(0,n.keyPanSpeed),mt=!0;break;case n.keys.BOTTOM:L.ctrlKey||L.metaKey||L.shiftKey?Q(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(0,-n.keyPanSpeed),mt=!0;break;case n.keys.LEFT:L.ctrlKey||L.metaKey||L.shiftKey?O(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(n.keyPanSpeed,0),mt=!0;break;case n.keys.RIGHT:L.ctrlKey||L.metaKey||L.shiftKey?O(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(-n.keyPanSpeed,0),mt=!0;break}mt&&(L.preventDefault(),n.update())}function Dt(L){if(C.length===1)u.set(L.pageX,L.pageY);else{let mt=ae(L),yt=.5*(L.pageX+mt.x),xt=.5*(L.pageY+mt.y);u.set(yt,xt)}}function Ht(L){if(C.length===1)g.set(L.pageX,L.pageY);else{let mt=ae(L),yt=.5*(L.pageX+mt.x),xt=.5*(L.pageY+mt.y);g.set(yt,xt)}}function It(L){let mt=ae(L),yt=L.pageX-mt.x,xt=L.pageY-mt.y,Nt=Math.sqrt(yt*yt+xt*xt);p.set(0,Nt)}function Zt(L){n.enableZoom&&It(L),n.enablePan&&Ht(L)}function D(L){n.enableZoom&&It(L),n.enableRotate&&Dt(L)}function bt(L){if(C.length==1)d.set(L.pageX,L.pageY);else{let yt=ae(L),xt=.5*(L.pageX+yt.x),Nt=.5*(L.pageY+yt.y);d.set(xt,Nt)}f.subVectors(d,u).multiplyScalar(n.rotateSpeed);let mt=n.domElement;O(2*Math.PI*f.x/mt.clientHeight),Q(2*Math.PI*f.y/mt.clientHeight),u.copy(d)}function st(L){if(C.length===1)y.set(L.pageX,L.pageY);else{let mt=ae(L),yt=.5*(L.pageX+mt.x),xt=.5*(L.pageY+mt.y);y.set(yt,xt)}m.subVectors(y,g).multiplyScalar(n.panSpeed),F(m.x,m.y),g.copy(y)}function rt(L){let mt=ae(L),yt=L.pageX-mt.x,xt=L.pageY-mt.y,Nt=Math.sqrt(yt*yt+xt*xt);E.set(0,Nt),x.set(0,Math.pow(E.y/p.y,n.zoomSpeed)),Y(x.y),p.copy(E);let ee=(L.pageX+mt.x)*.5,le=(L.pageY+mt.y)*.5;q(ee,le)}function et(L){n.enableZoom&&rt(L),n.enablePan&&st(L)}function Lt(L){n.enableZoom&&rt(L),n.enableRotate&&bt(L)}function At(L){n.enabled!==!1&&(C.length===0&&(n.domElement.setPointerCapture(L.pointerId),n.domElement.addEventListener("pointermove",S),n.domElement.addEventListener("pointerup",v)),Wt(L),L.pointerType==="touch"?Ft(L):G(L))}function S(L){n.enabled!==!1&&(L.pointerType==="touch"?Ct(L):ut(L))}function v(L){qt(L),C.length===0&&(n.domElement.releasePointerCapture(L.pointerId),n.domElement.removeEventListener("pointermove",S),n.domElement.removeEventListener("pointerup",v)),n.dispatchEvent($f),r=s.NONE}function G(L){let mt;switch(L.button){case 0:mt=n.mouseButtons.LEFT;break;case 1:mt=n.mouseButtons.MIDDLE;break;case 2:mt=n.mouseButtons.RIGHT;break;default:mt=-1}switch(mt){case As.DOLLY:if(n.enableZoom===!1)return;ct(L),r=s.DOLLY;break;case As.ROTATE:if(L.ctrlKey||L.metaKey||L.shiftKey){if(n.enablePan===!1)return;Rt(L),r=s.PAN}else{if(n.enableRotate===!1)return;at(L),r=s.ROTATE}break;case As.PAN:if(L.ctrlKey||L.metaKey||L.shiftKey){if(n.enableRotate===!1)return;at(L),r=s.ROTATE}else{if(n.enablePan===!1)return;Rt(L),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Ih)}function ut(L){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;tt(L);break;case s.DOLLY:if(n.enableZoom===!1)return;it(L);break;case s.PAN:if(n.enablePan===!1)return;ft(L);break}}function dt(L){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(L.preventDefault(),n.dispatchEvent(Ih),vt(L),n.dispatchEvent($f))}function ht(L){n.enabled===!1||n.enablePan===!1||Mt(L)}function Ft(L){switch(pt(L),C.length){case 1:switch(n.touches.ONE){case Ts.ROTATE:if(n.enableRotate===!1)return;Dt(L),r=s.TOUCH_ROTATE;break;case Ts.PAN:if(n.enablePan===!1)return;Ht(L),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case Ts.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Zt(L),r=s.TOUCH_DOLLY_PAN;break;case Ts.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;D(L),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Ih)}function Ct(L){switch(pt(L),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;bt(L),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;st(L),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;et(L),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;Lt(L),n.update();break;default:r=s.NONE}}function Pt(L){n.enabled!==!1&&L.preventDefault()}function Wt(L){C.push(L.pointerId)}function qt(L){delete X[L.pointerId];for(let mt=0;mt<C.length;mt++)if(C[mt]==L.pointerId){C.splice(mt,1);return}}function pt(L){let mt=X[L.pointerId];mt===void 0&&(mt=new _t,X[L.pointerId]=mt),mt.set(L.pageX,L.pageY)}function ae(L){let mt=L.pointerId===C[0]?C[1]:C[0];return X[mt]}n.domElement.addEventListener("contextmenu",Pt),n.domElement.addEventListener("pointerdown",At),n.domElement.addEventListener("pointercancel",v),n.domElement.addEventListener("wheel",dt,{passive:!1}),this.update()}};var Jf=new Mn,dl=new I,Ci=class extends nl{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Ee(t,3)),this.setAttribute("uv",new Ee(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new Es(e,6,1);return this.setAttribute("instanceStart",new ii(n,3,0)),this.setAttribute("instanceEnd",new ii(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new Es(e,6,1);return this.setAttribute("instanceColorStart",new ii(n,3,0)),this.setAttribute("instanceColorEnd",new ii(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new el(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Jf.setFromBufferAttribute(e),this.boundingBox.union(Jf))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)dl.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(dl)),dl.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(dl));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(t){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(t)}};Tt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new _t(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};xn.line={uniforms:ol.merge([Tt.common,Tt.fog,Tt.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			float alpha = opacity;

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var Pi=class extends an{constructor(t){super({type:"LineMaterial",uniforms:ol.clone(xn.line.uniforms),vertexShader:xn.line.vertexShader,fragmentShader:xn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1))}};var jf=new I,Kf=new I,on=new Ne,ln=new Ne,pi=new Ne,Dh=new I,Uh=new Te,cn=new il,Qf=new I,fl=new Mn,pl=new Dn,mi=new Ne,gi,Rs;function tp(i,t,e){return mi.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),mi.multiplyScalar(1/mi.w),mi.x=Rs/e.width,mi.y=Rs/e.height,mi.applyMatrix4(i.projectionMatrixInverse),mi.multiplyScalar(1/mi.w),Math.abs(Math.max(mi.x,mi.y))}function Xv(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,s.count);for(let a=0,l=o;a<l;a++){cn.start.fromBufferAttribute(s,a),cn.end.fromBufferAttribute(r,a),cn.applyMatrix4(e);let c=new I,h=new I;gi.distanceSqToSegment(cn.start,cn.end,h,c),h.distanceTo(c)<Rs*.5&&t.push({point:h,pointOnLine:c,distance:gi.origin.distanceTo(h),object:i,face:null,faceIndex:a,uv:null,uv1:null})}}function qv(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,o=i.matrixWorld,a=i.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,h=Math.min(a.instanceCount,l.count),u=-t.near;gi.at(1,pi),pi.w=1,pi.applyMatrix4(t.matrixWorldInverse),pi.applyMatrix4(n),pi.multiplyScalar(1/pi.w),pi.x*=r.x/2,pi.y*=r.y/2,pi.z=0,Dh.copy(pi),Uh.multiplyMatrices(t.matrixWorldInverse,o);for(let d=0,f=h;d<f;d++){if(on.fromBufferAttribute(l,d),ln.fromBufferAttribute(c,d),on.w=1,ln.w=1,on.applyMatrix4(Uh),ln.applyMatrix4(Uh),on.z>u&&ln.z>u)continue;if(on.z>u){let x=on.z-ln.z,b=(on.z-u)/x;on.lerp(ln,b)}else if(ln.z>u){let x=ln.z-on.z,b=(ln.z-u)/x;ln.lerp(on,b)}on.applyMatrix4(n),ln.applyMatrix4(n),on.multiplyScalar(1/on.w),ln.multiplyScalar(1/ln.w),on.x*=r.x/2,on.y*=r.y/2,ln.x*=r.x/2,ln.y*=r.y/2,cn.start.copy(on),cn.start.z=0,cn.end.copy(ln),cn.end.z=0;let y=cn.closestPointToPointParameter(Dh,!0);cn.at(y,Qf);let m=al.lerp(on.z,ln.z,y),p=m>=-1&&m<=1,E=Dh.distanceTo(Qf)<Rs*.5;if(p&&E){cn.start.fromBufferAttribute(l,d),cn.end.fromBufferAttribute(c,d),cn.start.applyMatrix4(o),cn.end.applyMatrix4(o);let x=new I,b=new I;gi.distanceSqToSegment(cn.start,cn.end,b,x),e.push({point:b,pointOnLine:x,distance:gi.origin.distanceTo(b),object:i,face:null,faceIndex:d,uv:null,uv1:null})}}}var Er=class extends He{constructor(t=new Ci,e=new Pi({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let o=0,a=0,l=e.count;o<l;o++,a+=2)jf.fromBufferAttribute(e,o),Kf.fromBufferAttribute(n,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+jf.distanceTo(Kf);let r=new Es(s,2,1);return t.setAttribute("instanceDistanceStart",new ii(r,1,0)),t.setAttribute("instanceDistanceEnd",new ii(r,1,1)),this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;gi=t.ray;let o=this.matrixWorld,a=this.geometry,l=this.material;Rs=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),pl.copy(a.boundingSphere).applyMatrix4(o);let c;if(n)c=Rs*.5;else{let u=Math.max(s.near,pl.distanceToPoint(gi.origin));c=tp(s,u,l.resolution)}if(pl.radius+=c,gi.intersectsSphere(pl)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),fl.copy(a.boundingBox).applyMatrix4(o);let h;if(n)h=Rs*.5;else{let u=Math.max(s.near,fl.distanceToPoint(gi.origin));h=tp(s,u,l.resolution)}fl.expandByScalar(h),gi.intersectsBox(fl)!==!1&&(n?Xv(this,e):qv(this,s,e))}};var Cs=class extends Ci{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setPositions(n),this}setColors(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setColors(n),this}fromLine(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}};var ml=class extends Er{constructor(t=new Cs,e=new Pi({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}};function np(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new fe,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=ep(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let y=0;y<o[h].length;++y)f.push(o[h][y][d]);let g=ep(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function ep(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let o=new t(r),a=0;for(let c=0;c<i.length;++c)o.set(i[c].array,a),a+=i[c].array.length;let l=new se(o,e,n);return s!==void 0&&(l.gpuType=s),l}var Ar=new I(-.72,.52,.42).normalize(),gl={zenith:"#4aa8e0",horizon:"#ffe9c4",below:"#8fd0d8",shade:"#3b4f94"},xe=i=>({value:new Gt(i)}),ip=`
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ return vnoise(p) * 0.55 + vnoise(p * 2.13 + 7.1) * 0.29 + vnoise(p * 4.31 + 3.7) * 0.16; }
float stepAA(float e, float x){ float w = max(fwidth(x), 1e-5); return smoothstep(e - w, e + w, x); }`;function Nh(i,t,e){let n=a=>{let l=new Float32Array(t*t);for(let u=0;u<l.length;u++)l[u]=a(u)?1e6:0;let c=e,h=e*Math.SQRT2;for(let u=0;u<t;u++)for(let d=0;d<t;d++){let f=u*t+d,g=l[f];d&&(g=Math.min(g,l[f-1]+c)),u&&(g=Math.min(g,l[f-t]+c),d&&(g=Math.min(g,l[f-t-1]+h)),d<t-1&&(g=Math.min(g,l[f-t+1]+h))),l[f]=g}for(let u=t-1;u>=0;u--)for(let d=t-1;d>=0;d--){let f=u*t+d,g=l[f];d<t-1&&(g=Math.min(g,l[f+1]+c)),u<t-1&&(g=Math.min(g,l[f+t]+c),d<t-1&&(g=Math.min(g,l[f+t+1]+h)),d&&(g=Math.min(g,l[f+t-1]+h))),l[f]=g}return l},s=n(a=>i[a]),r=n(a=>!i[a]),o=new Float32Array(t*t);for(let a=0;a<o.length;a++)o[a]=i[a]?s[a]-e/2:e/2-r[a];return o}function _l(i,t){let e=new Float32Array(t*t),n=new Float32Array(t*t),s=r=>r<0?0:r>t-1?t-1:r;for(let r=0;r<t;r++)for(let o=0;o<t;o++)e[r*t+o]=(i[r*t+s(o-1)]+2*i[r*t+o]+i[r*t+s(o+1)])/4;for(let r=0;r<t;r++)for(let o=0;o<t;o++)n[r*t+o]=(e[s(r-1)*t+o]+2*e[r*t+o]+e[s(r+1)*t+o])/4;return n}function sp(i,t){let e=new $o(i,t,t,Eh);return e.minFilter=e.magFilter=bn,e.unpackAlignment=1,e.needsUpdate=!0,e}function ap({scene:i,posAttr:t,index:e,dem:n,N:s,HALF:r,STEP:o,lat:a,minE:l,maxE:c,maxAircraft:h}){let u=new hi;u.visible=!1,i.add(u);let d={uTime:{value:0},uSun:{value:Ar},uHorizon:xe(gl.horizon),uShade:xe(gl.shade),uFog:{value:new _t(2e4,8e4)}},f=new He(new xa(1e3,32,20),new an({side:rn,depthWrite:!1,depthTest:!1,fog:!1,uniforms:{...d,uZenith:xe(gl.zenith),uBelow:xe(gl.below)},vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }",fragmentShader:`uniform vec3 uZenith, uHorizon, uBelow, uSun; varying vec3 vD;
      void main(){ vec3 d = normalize(vD); vec3 c = d.y > 0.0 ? mix(uHorizon, uZenith, pow(min(1.0, d.y * 1.6), 0.6)) : mix(uHorizon, uBelow, pow(min(1.0, -d.y * 2.6), 0.55));
        float s = dot(d, uSun); c = mix(c, vec3(1.0, 0.93, 0.72), smoothstep(0.955, 0.958, s) * 0.45); c = mix(c, vec3(1.0, 0.98, 0.88), smoothstep(0.984, 0.9855, s));
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`}));f.frustumCulled=!1,f.renderOrder=-10,u.add(f);let g=_l(_l(Float32Array.from(n,it=>Math.max(0,it)),s),s),y=Uint8Array.from(n,it=>it<=0?1:0),m=new Float32Array(s*s*2),p=Float32Array.from(n),E=_l(Nh(y,s,o),s),x=new Float32Array(s*s);for(let it=0;it<s;it++)for(let ft=0;ft<s;ft++){let vt=it*s+ft,Mt=Math.max(0,ft-1),Dt=Math.min(s-1,ft+1),Ht=Math.max(0,it-1),It=Math.min(s-1,it+1);m[vt*2]=(g[it*s+Dt]-g[it*s+Mt])/((Dt-Mt)*o),m[vt*2+1]=(g[It*s+ft]-g[Ht*s+ft])/((It-Ht)*o)}let b=new fe;b.setAttribute("position",t),b.setIndex(e),b.setAttribute("aGrad",new se(m,2)),b.setAttribute("aElev",new se(p,1));let P=new se(E,1);b.setAttribute("aCoast",P);let R=new se(x,1);b.setAttribute("aShadow",R);let C=Math.max(400,5200-55*Math.abs(a)),X=Math.max(0,l),M=Math.max(c,X+60),w={...d,uEx:{value:1},uRange:{value:new _t(X,M)},uSnow:{value:C},uCell:{value:r/24e3},cSand:xe("#f6dc9a"),cG1:xe("#b9dc68"),cG2:xe("#86c95a"),cG3:xe("#4fae5c"),cG4:xe("#2f8f62"),cAlp:xe("#c3b36f"),cRock:xe("#a98d78"),cRock2:xe("#8d7470"),cSnow:xe("#fbfdff"),cS1:xe("#7fe3d6"),cS2:xe("#45c3d6"),cS3:xe("#2a9ccb"),cS4:xe("#2279b5"),cFoam:xe("#f4fffb"),uLake:{value:sp(new Uint8Array(1),1)},uHalf:{value:r},uFine:{value:new _t(1,1)}},O=new He(b,new an({uniforms:w,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,fog:!1,vertexShader:`attribute vec2 aGrad; attribute float aElev, aCoast, aShadow; varying vec2 vG, vP; varying float vE, vC, vS, vZ;
      void main(){ vG = aGrad; vE = aElev; vC = aCoast; vS = aShadow; vP = position.xz; vec4 m = viewMatrix * vec4(position, 1.0); vZ = -m.z; gl_Position = projectionMatrix * m; }`,fragmentShader:`uniform float uTime, uEx, uSnow, uCell, uHalf; uniform sampler2D uLake; uniform vec2 uRange, uFog, uFine; uniform vec3 uSun, uHorizon, uShade;
      uniform vec3 cSand, cG1, cG2, cG3, cG4, cAlp, cRock, cRock2, cSnow, cS1, cS2, cS3, cS4, cFoam;
      varying vec2 vG, vP; varying float vE, vC, vS, vZ; ${ip}
      void main(){
        vec2 q = vP / uCell; float w = fbm(q / 1700.0) - 0.5, b = fbm(q / 420.0) - 0.5; vec3 c;
        if (vC > 0.0) {
          float far = vC / uCell + w * 900.0;
          c = mix(cS1, cS2, stepAA(500.0, far)); c = mix(c, cS3, stepAA(2200.0, far)); c = mix(c, cS4, stepAA(6500.0, far));
          float d = vC / uCell + b * 260.0, breathe = sin(uTime * 0.7 + w * 14.0);
          c = mix(c, cFoam, 1.0 - stepAA(150.0 + 25.0 * breathe, d));
          float l2 = abs(d - 560.0 - 60.0 * breathe); c = mix(c, cFoam, (1.0 - stepAA(34.0, l2)) * 0.55 * step(0.42, vnoise(q / 900.0 + 3.0)));
          float gl = vnoise(vec2(q.x / 900.0 + uTime * 0.05, q.y / 170.0)); c = mix(c, cFoam, stepAA(0.90, gl) * 0.16);
        } else {
          float t = clamp((vE - uRange.x) / (uRange.y - uRange.x), 0.0, 1.0) + w * 0.34;
          c = mix(cG1, cG2, stepAA(0.10, t)); c = mix(c, cG3, stepAA(0.30, t)); c = mix(c, cG4, stepAA(0.56, t));
          float sl = length(vG);
          c = mix(c, cAlp, stepAA(uSnow - 900.0, vE + w * 500.0));
          float rk = sl + b * 0.22 + smoothstep(uSnow - 1100.0, uSnow, vE) * 0.14;
          c = mix(c, cRock, stepAA(0.52, rk)); c = mix(c, cRock2, stepAA(0.68, rk));
          c = mix(c, cSnow, stepAA(uSnow, vE + w * 500.0 - max(0.0, sl - 0.6) * 900.0));
          float sand = -vC / uCell + b * 420.0; c = mix(cSand, c, max(stepAA(260.0, sand), stepAA(22.0, vE + b * 14.0)));
          c *= 1.0 + 0.07 * (stepAA(0.06, b) - stepAA(0.06, -b));                      // brush marks
          /* Close to the eye: smaller strokes and tufts, so the ground is not one flat green. They fade out with distance. */
          float near = 1.0 - smoothstep(2500.0, 9000.0, vZ), f1 = fbm(vP / 95.0) - 0.5, f2 = vnoise(vP / vec2(16.0, 34.0));
          c *= 1.0 + near * (0.10 * smoothstep(0.05, 0.08, f1) - 0.13 * smoothstep(0.05, 0.08, -f1));
          c *= 1.0 - (1.0 - smoothstep(500.0, 2200.0, vZ)) * 0.12 * smoothstep(0.74, 0.79, f2);
          vec3 n = normalize(vec3(-vG.x * uEx * 1.9, 1.0, -vG.y * uEx * 1.9)); float l = dot(n, uSun) + b * 0.05;
          float s = max(1.0 - smoothstep(0.25, 0.30, l), smoothstep(0.0, 14.0, vS));
          vec3 lit = mix(c, c * vec3(1.16, 1.12, 0.94) + 0.02, smoothstep(0.665, 0.70, l));
          float lk = (texture2D(uLake, ((vP + uHalf) / uFine.x + 0.5) / uFine.y).r * 255.0 - 128.0) * 8.0;
          c = mix(lit, mix(c * vec3(0.44, 0.56, 0.62), uShade, 0.16), s);
          if (lk > -110.0) {   // lakes, reservoirs and wide rivers above sea level, drawn about 35 m wider so narrow ones still show
            vec3 lake = mix(cS2, cS3, stepAA(230.0 + w * 160.0, lk)); lake = mix(lake, cS4, stepAA(900.0 + w * 500.0, lk));
            lake = mix(lake, lake * vec3(0.62, 0.74, 0.86), smoothstep(10.0, 40.0, vS));
            c = mix(mix(c, cSand, stepAA(-85.0, lk) * 0.7), lake, stepAA(-35.0, lk));
          }
        }
        c = mix(c, uHorizon, smoothstep(uFog.x, uFog.y, vZ) * 0.8);
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`}));O.frustumCulled=!1,u.add(O);let Q=r*.075,lt=(s-1)*4,U=new Float32Array(lt*6*3),F=new Float32Array(lt*6),Y=new Float32Array(lt*6),j=new Float32Array(lt*6*3),q=[];for(let[it,ft]of[[vt=>(s-1)*s+vt,[0,1]],[vt=>s-1-vt,[0,-1]],[vt=>(s-1-vt)*s+s-1,[1,0]],[vt=>vt*s,[-1,0]]])for(let vt=0;vt<s-1;vt++)q.push([it(vt),it(vt+1),ft]);let H=new fe;for(let[it,ft,vt]of[["position",U,3],["aTop",F,1],["aSea",Y,1],["normal",j,3]])H.setAttribute(it,new se(ft,vt));let at=new He(H,new an({side:Ln,fog:!1,uniforms:{...d,uDepth:{value:Q},c1:xe("#6fb557"),c2:xe("#b98556"),c3:xe("#9a6a48"),c4:xe("#7b5342"),cW:xe("#3fb2d2"),cW2:xe("#2a86bd"),cSand:xe("#e6c787")},vertexShader:"attribute float aTop, aSea; varying float vT, vW, vZ; varying vec3 vP, vN; void main(){ vT = aTop; vW = aSea; vP = position; vN = normal; vec4 m = viewMatrix * vec4(position, 1.0); vZ = -m.z; gl_Position = projectionMatrix * m; }",fragmentShader:`uniform float uDepth; uniform vec2 uFog; uniform vec3 uSun, uHorizon, uShade, c1, c2, c3, c4, cW, cW2, cSand; varying float vT, vW, vZ; varying vec3 vP, vN; ${ip}
      void main(){ float along = (vP.x + vP.z) / uDepth, w = fbm(vec2(along * 1.6, vP.y / uDepth * 2.0)) - 0.5, d = (vT - vP.y) / uDepth, y = -vP.y / uDepth + w * 0.16;
        vec3 soil = mix(c1, c2, stepAA(0.055, d + w * 0.04)); soil = mix(soil, c3, stepAA(0.34, y)); soil = mix(soil, c4, stepAA(0.70, y));
        vec3 sea = mix(cW, cW2, stepAA(0.22, y)); sea = mix(sea, cSand, stepAA(0.58, y)); sea = mix(sea, c3, stepAA(0.74, y));
        vec3 c = mix(soil, sea, stepAA(0.5, vW)); float l = dot(vN, uSun);
        c = mix(c, c * mix(vec3(1.0), uShade * 2.4, 0.5) * 0.72, 1.0 - smoothstep(0.0, 0.05, l));
        c = mix(c, uHorizon, smoothstep(uFog.x, uFog.y, vZ) * 0.8);
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`}));at.frustumCulled=!1,u.add(at);function ct(it){w.uEx.value=it;let ft=t.array,vt=Math.abs(Ar.x),Mt=Math.abs(Ar.z),Dt=Ar.x>0?1:-1,Ht=Ar.z>0?1:-1,It=Mt/vt,Zt=o*Math.hypot(1,It)*Ar.y/Math.hypot(vt,Mt),D=new Float32Array(s*s);for(let rt=0;rt<s;rt++){let et=Dt>0?s-1-rt:rt;for(let Lt=0;Lt<s;Lt++){let At=Lt*s+et,S=ft[At*3+1],v=S,G=Lt+Ht*It;if(rt&&G>=0&&G<=s-1){let ut=Math.min(s-2,Math.floor(G)),dt=G-ut,ht=et+Dt;v=Math.max(S,D[ut*s+ht]*(1-dt)+D[(ut+1)*s+ht]*dt-Zt)}D[At]=v,x[At]=v-S}}R.needsUpdate=!0;let bt=0,st=(rt,et,Lt)=>{U.set([ft[rt*3],et,ft[rt*3+2]],bt*3),j.set([Lt[0],0,Lt[1]],bt*3),F[bt]=ft[rt*3+1],Y[bt]=y[rt],bt++};for(let[rt,et,Lt]of q){let At=ft[rt*3+1],S=ft[et*3+1];st(rt,At,Lt),st(rt,-Q,Lt),st(et,S,Lt),st(et,S,Lt),st(rt,-Q,Lt),st(et,-Q,Lt)}for(let rt of["position","aTop","aSea","normal"])H.attributes[rt].needsUpdate=!0}function Rt({sea:it,lake:ft,m:vt,fine:Mt}){for(let Dt=0;Dt<y.length;Dt++)y[Dt]=n[Dt]<=0&&it[Dt]?1:0;if(ft.includes(1)){let Dt=Nh(ft,vt,Mt),Ht=new Uint8Array(vt*vt);for(let It=0;It<Ht.length;It++)Ht[It]=Math.max(0,Math.min(255,Math.round(128+Dt[It]/8)));w.uLake.value.dispose(),w.uLake.value=sp(Ht,vt),w.uFine.value.set(Mt,vt)}E.set(_l(Nh(y,s,o),s)),P.needsUpdate=!0,ct(w.uEx.value)}let tt=Zv(u,d,h);return{group:u,setHeights:ct,setWater:Rt,fleet:tt,room(it,ft){let vt=Math.round((it+r)/o),Mt=Math.round((ft+r)/o);return vt<0||Mt<0||vt>=s||Mt>=s?-1:E[Mt*s+vt]},update(it,ft,vt){d.uTime.value=it,d.uFog.value.set(ft,vt)}}}function Xt(i,t,e=0,n=[0,0,0]){i.index&&(i=i.toNonIndexed()),i.deleteAttribute("uv");let s=i.attributes.position.count;i.setAttribute("aPart",new se(new Float32Array(s).fill(t),1));let r=new Float32Array(s*4);for(let o=0;o<s;o++)r.set([...n,e],o*4);return i.setAttribute("aSpin",new se(r,4)),i}var Oh=i=>new fa(new br(i.map(([t,e])=>new _t(e,t))).getPoints(22).map(t=>new _t(Math.max(0,t.x),t.y)),14).rotateZ(-Math.PI/2),ji=(i,t,e,n,s,r)=>new xa(1,12,9).scale(n,s,r).translate(i,t,e);function _i(i,t,e=0,n=.035){return new _a(new Mr(i.map(([r,o])=>new _t(r,o))),{depth:t,bevelEnabled:!0,bevelSize:n,bevelThickness:t*.5,bevelSegments:2,steps:1}).rotateX(Math.PI/2).translate(0,e+t/2,0)}var Tr=(i,t,e)=>_i([...i,...i.slice().reverse().map(([n,s])=>[n,-s])],t,e),Ps=(i,t)=>new _a(new Mr(i.map(([n,s])=>new _t(n,s))),{depth:t,bevelEnabled:!0,bevelSize:.03,bevelThickness:t*.5,bevelSegments:2,steps:1}).translate(0,0,-t/2),rp=(i,t,e,n,s)=>[Xt(new ri(s,s*.8,n,12).rotateZ(-Math.PI/2).translate(i,t,e),3),Xt(new ri(s*.74,s*.74,.02,12).rotateZ(-Math.PI/2).translate(i+n/2+.005,t,e),2)],Yv=(i,t,e,n)=>{let s=[i,t,e];return[Xt(ji(i,t,e,.07,.06,.06),1),...[0,Math.PI/2].map(r=>Xt(new tn(.025,n*2,.075).rotateX(r).translate(i,t,e),2,1,s))]},ba={heavy:{px:58,make:()=>[Xt(Oh([[-1,.02],[-.72,.13],[-.3,.2],[.3,.215],[.78,.19],[.97,.09],[1.02,0]]),0),Xt(Tr([[.34,.1],[-.3,1],[-.46,1],[-.22,.1]],.05,-.08),1),Xt(Tr([[-.68,.05],[-.9,.42],[-1.02,.42],[-.96,.05]],.035,.05),1),Xt(Ps([[-.62,.12],[-.92,.56],[-1.08,.56],[-.98,.08]],.045),1),Xt(ji(.83,.1,0,.1,.07,.12),2),...[-.42,.42].flatMap(i=>rp(.12,-.17,i,.3,.1))]},jet:{px:48,make:()=>[Xt(Oh([[-1,.02],[-.7,.13],[-.3,.185],[.35,.195],[.78,.17],[.96,.08],[1.01,0]]),0),Xt(Tr([[.26,.1],[-.2,.92],[-.37,.92],[-.18,.1]],.05,-.07),1),Xt(Tr([[-.7,.05],[-.9,.38],[-1.02,.38],[-.98,.05]],.035,.05),1),Xt(Ps([[-.6,.12],[-.9,.52],[-1.06,.52],[-.98,.08]],.045),1),Xt(ji(.8,.09,0,.1,.07,.115),2),...[-.36,.36].flatMap(i=>rp(.13,-.15,i,.26,.085))]},prop:{px:40,make:()=>[Xt(Oh([[-1,.03],[-.6,.09],[-.1,.2],[.35,.225],[.72,.19],[.86,.1],[.9,0]]),0),Xt(Tr([[.42,.06],[.36,1.05],[.1,1.05],[.06,.06]],.055,.21),1),Xt(Tr([[-.72,.03],[-.78,.38],[-.96,.38],[-.98,.03]],.035,.04),1),Xt(Ps([[-.62,.05],[-.84,.42],[-1.02,.42],[-1,.03]],.045),1),Xt(ji(.28,.12,0,.26,.13,.17),2),...[-.2,.2].map(i=>Xt(ji(.2,-.31,i,.085,.085,.05),2)),Xt(ji(.68,-.27,0,.07,.07,.045),2),...Yv(.94,0,0,.36)]},heli:{px:42,make:()=>[Xt(ji(.28,0,0,.46,.3,.29),0),Xt(ji(.5,.05,0,.27,.22,.245),2),Xt(new ri(.045,.1,.95,10).rotateZ(Math.PI/2).translate(-.5,.08,0),1),Xt(Ps([[-.82,.05],[-.96,.42],[-1.08,.42],[-1.02,.02]],.045),1),Xt(new ri(.035,.035,.2,8).translate(.2,.36,0),3),...[0,Math.PI/2].map(i=>Xt(new tn(1.9,.025,.09).rotateY(i).translate(.2,.46,0),2,2,[.2,.46,0])),...[-.22,.22].map(i=>Xt(new tl(.028,.75,3,8).rotateZ(Math.PI/2).translate(.25,-.4,i),3))]},cargo:{px:46,make:()=>[Xt(_i([[1,0],[.72,.2],[-.95,.2],[-1,.14],[-1,-.14],[-.95,-.2],[.72,-.2]],.24,.06),1),Xt(_i([[.86,0],[.68,.15],[-.92,.15],[-.92,-.15],[.68,-.15]],.03,.22,.01),3),Xt(new tn(.24,.42,.32).translate(-.74,.42,0),0),Xt(new tn(.26,.09,.36).translate(-.72,.54,0),2),Xt(new ri(.05,.06,.2,8).translate(-.8,.72,0),1),...[[.46,5,1],[.12,0,2],[-.22,1,2]].flatMap(([i,t,e])=>Array.from({length:e},(n,s)=>Xt(new tn(.29,.15,.32).translate(i,.33+s*.16,0),s?5:t)))]},ferry:{px:40,make:()=>[Xt(_i([[1,0],[.66,.24],[-.94,.24],[-.94,-.24],[.66,-.24]],.22,.06),1),Xt(_i([[.62,0],[.42,.2],[-.82,.2],[-.82,-.2],[.42,-.2]],.2,.3,.02),0),Xt(_i([[.49,0],[.36,.215],[-.7,.215],[-.7,-.215],[.36,-.215]],.05,.32,.01),2),Xt(_i([[.3,0],[.2,.16],[-.55,.16],[-.55,-.16],[.2,-.16]],.14,.5,.02),0),Xt(new ri(.08,.1,.24,10).translate(-.34,.7,0),1)]},boat:{px:27,make:()=>[Xt(_i([[1,0],[.55,.34],[-.9,.32],[-.9,-.32],[.55,-.34]],.3,.1),1),Xt(new tn(.6,.42,.42).translate(-.05,.5,0),0),Xt(new tn(.62,.15,.45).translate(-.03,.56,0),2),Xt(new ri(.03,.03,.6,6).translate(-.5,.7,0),3)]},sail:{px:32,make:()=>[Xt(_i([[.95,0],[.4,.24],[-.8,.2],[-.8,-.2],[.4,-.24]],.22,.08),1),Xt(new ri(.03,.03,1.75,6).translate(.08,1,0),3),Xt(Ps([[0,.34],[0,1.8],[-.78,.34]],.05),0),Xt(Ps([[.18,.34],[.18,1.55],[.84,.3]],.05),5)]},wake:{px:1,bare:!0,make:()=>[Xt(_i([[0,0],[-1.7,.62],[-1.35,.3],[-1.5,0],[-1.35,-.3],[-1.7,-.62]],.012,.02,.01),4)]},house:{px:26,make:()=>[Xt(new tn(1.3,1.6,1.1).translate(0,.35,0),0),Xt(Ps([[-.8,1.02],[0,1.68],[.8,1.02]],1.16),1),Xt(new tn(.2,.6,.2).translate(.4,1.5,-.25),3),Xt(new tn(.3,.62,.08).translate(0,.31,.56),1),...[-.42,.42].flatMap(i=>[.56,-.56].map(t=>Xt(new tn(.27,.32,.08).translate(i,.6,t),2))),...[-.66,.66].flatMap(i=>[-.27,.27].map(t=>Xt(new tn(.08,.32,.27).translate(i,.6,t),2)))]}};function $v(i){let t=i.attributes.position,e=i.attributes.normal,n=new Map,s=new Float32Array(t.count*3),r=o=>[t.getX(o),t.getY(o),t.getZ(o)].map(a=>Math.round(a*2e3)).join();for(let o=0;o<t.count;o++){let a=n.get(r(o))||[0,0,0];a[0]+=e.getX(o),a[1]+=e.getY(o),a[2]+=e.getZ(o),n.set(r(o),a)}for(let o=0;o<t.count;o++){let a=n.get(r(o)),l=Math.hypot(...a)||1;s.set(a.map(c=>c/l),o*3)}i.setAttribute("aOut",new se(s,3))}function Zv(i,t,e){let n=`attribute vec3 aOut; attribute vec4 aSpin; attribute float aPart; uniform float uTime; varying float vPart; varying vec3 vN, vC;
    vec3 spin(vec3 p, bool dir){ if (aSpin.w < 0.5) return p; float a = uTime * (aSpin.w < 1.5 ? 17.0 : 11.0), c = cos(a), s = sin(a); vec3 o = dir ? vec3(0.0) : aSpin.xyz; p -= o;
      p = aSpin.w < 1.5 ? vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z) : vec3(c * p.x - s * p.z, p.y, s * p.x + c * p.z); return p + o; }`,s=new an({uniforms:{...t,cBody:xe("#fffaf0"),cGlass:xe("#24506e"),cMetal:xe("#c9d3dc"),cAccent:xe("#f7b733")},fog:!1,vertexShader:n+"void main(){ vPart = aPart; vC = instanceColor; vN = normalize(mat3(instanceMatrix) * spin(normal, true)); gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(spin(position, false), 1.0); }",fragmentShader:`uniform vec3 uSun, uShade, cBody, cGlass, cMetal, cAccent; varying float vPart; varying vec3 vN, vC;
      void main(){ vec3 c = vPart < 0.5 ? cBody : vPart < 1.5 ? vC : vPart < 2.5 ? cGlass : vPart < 3.5 ? cMetal : vPart < 4.5 ? vec3(0.93, 1.0, 0.98) : cAccent; float l = dot(normalize(vN), uSun);
        c = mix(c * mix(vec3(1.0), uShade * 2.4, 0.45) * 0.78, c, smoothstep(-0.05, 0.02, l)); c = mix(c, c * 1.1 + 0.05, smoothstep(0.72, 0.76, l));
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`}),r=new an({uniforms:{...t,cInk:xe("#1c2b45")},side:rn,fog:!1,vertexShader:n+"void main(){ vPart = aPart; vC = instanceColor; vN = normal; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(spin(position + aOut * 0.05, false), 1.0); }",fragmentShader:`uniform vec3 cInk; varying float vPart; varying vec3 vN, vC; void main(){ gl_FragColor = vec4(cInk, 1.0);
#include <colorspace_fragment>
}`}),o={},a=new Te,l=new I,c=new I,h=new I;for(let u of Object.keys(ba)){let d=np(ba[u].make());$v(d);let f=[r,s].map(g=>{let y=new Zo(d,g,e);return y.count=0,y.frustumCulled=!1,(g!==r||!ba[u].bare)&&i.add(y),y});f[0].instanceColor=f[1].instanceColor=new vs(new Float32Array(e*3),3),f[1].instanceMatrix=f[0].instanceMatrix,o[u]={mesh:f,n:0,px:ba[u].px}}return{begin(){for(let u in o)o[u].n=0},px:u=>ba[u].px,add(u,d,f,g,y,m,p){let E=o[u]||o.jet;if(E.n>=e)return;let x=E.px*m*y/2,b=Math.max(-.22,Math.min(.22,g));l.set(Math.sin(f),b,-Math.cos(f)).normalize(),h.set(Math.cos(f),0,Math.sin(f)),c.crossVectors(h,l),a.makeBasis(l.multiplyScalar(x),c.multiplyScalar(x),h.multiplyScalar(x)).setPosition(d),E.mesh[0].setMatrixAt(E.n,a),E.mesh[0].instanceColor.setXYZ(E.n,p.r,p.g,p.b),E.n++},end(){for(let u in o){let d=o[u];for(let f of d.mesh)f.count=d.n;d.mesh[0].instanceMatrix.needsUpdate=!0,d.mesh[0].instanceColor.needsUpdate=!0}}}}var Jv="airspace-3d-card",Ma="dem";var xl="https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png";function op(){return new Promise((i,t)=>{let e=indexedDB.open(Jv,1);e.onupgradeneeded=()=>e.result.createObjectStore(Ma),e.onsuccess=()=>i(e.result),e.onerror=()=>t(e.error)})}async function zh(i){try{let t=await op();return await new Promise(e=>{let n=t.transaction(Ma).objectStore(Ma).get(i);n.onsuccess=()=>e(n.result||null),n.onerror=()=>e(null)})}catch{return null}}async function kh(i,t){try{let e=await op();await new Promise(n=>{let s=e.transaction(Ma,"readwrite");s.objectStore(Ma).put(t,i),s.oncomplete=s.onerror=()=>n()})}catch{}}var Nn=256,Fh=(i,t)=>(i+180)/360*Nn*2**t,Bh=(i,t)=>{let e=Math.sin(i*Math.PI/180);return(.5-Math.log((1+e)/(1-e))/(4*Math.PI))*Nn*2**t};function jv(i,t,e,n){let s=2*t/(40075016686e-3*Math.cos(i*Math.PI/180)),r=4;for(let o=4;o<=13;o++){let a=40075016686e-3*Math.cos(i*Math.PI/180)/(Nn*2**o),l=Math.ceil(s*2**o)+1;if(l*l>n||(r=o,a<=e*.75))break}return r}async function Kv(i){let t=await fetch(i,{mode:"cors",credentials:"omit",signal:AbortSignal.timeout?.(3e4)});if(!t.ok)throw new Error("tile HTTP "+t.status);let e=await createImageBitmap(await t.blob()),s=(typeof OffscreenCanvas<"u"?new OffscreenCanvas(e.width,e.height):Object.assign(document.createElement("canvas"),{width:e.width,height:e.height})).getContext("2d",{willReadFrequently:!0});s.drawImage(e,0,0);let r=s.getImageData(0,0,e.width,e.height).data,o=new Float32Array(e.width*e.height);for(let a=0,l=0;a<o.length;a++,l+=4)o[a]=r[l]*256+r[l+1]+r[l+2]/256-32768;return{w:e.width,h:e.height,e:o}}async function lp({lat0:i,lon0:t,half:e,step:n,url:s=xl,zoom:r,onProgress:o}){let a=2*Math.round(e/n)+1;e=(a-1)/2*n;let l=[1,i.toFixed(4),t.toFixed(4),e,n,r||"a",s].join("|"),c=await zh(l);if(c&&c.byteLength===a*a*2)return{dem:new Int16Array(c),n:a,half:e,step:n,cached:!0};let h=r||jv(i,e,n,64),u=111320,d=111320*Math.cos(i*Math.PI/180),f=i+e/u,g=i-e/u,y=t-e/d,m=t+e/d,p=Math.floor(Fh(y,h)/Nn),E=Math.floor(Fh(m,h)/Nn),x=Math.floor(Bh(f,h)/Nn),b=Math.floor(Bh(g,h)/Nn),P=new Map,R=[],C=0,X=(E-p+1)*(b-x+1);for(let O=x;O<=b;O++)for(let Q=p;Q<=E;Q++){let lt=s.replace("{z}",h).replace("{x}",Q).replace("{y}",O);R.push(Kv(lt).then(U=>{P.set(Q+","+O,U),o?.(++C,X)}))}await Promise.all(R);let M=(O,Q)=>{let lt=Math.floor(O/Nn),U=Math.floor(Q/Nn),F=P.get(lt+","+U);if(!F)return 0;let Y=(O-lt*Nn)*F.w/Nn-.5,j=(Q-U*Nn)*F.h/Nn-.5,q=Math.max(0,Math.min(F.w-1,Math.floor(Y))),H=Math.max(0,Math.min(F.h-1,Math.floor(j))),at=Math.min(F.w-1,q+1),ct=Math.min(F.h-1,H+1),Rt=Math.max(0,Math.min(1,Y-q)),tt=Math.max(0,Math.min(1,j-H));return F.e[H*F.w+q]*(1-Rt)*(1-tt)+F.e[H*F.w+at]*Rt*(1-tt)+F.e[ct*F.w+q]*(1-Rt)*tt+F.e[ct*F.w+at]*Rt*tt},w=new Int16Array(a*a);for(let O=0;O<a;O++){let Q=i-(-e+O*n)/u,lt=Bh(Q,h);for(let U=0;U<a;U++)w[O*a+U]=Math.round(M(Fh(t+(-e+U*n)/d,h),lt))}return kh(l,w.buffer.slice(0)),{dem:w,n:a,half:e,step:n,cached:!1,zoom:h,tiles:X}}function cp(i,t){let e=2*Math.round(i/t)+1;return{dem:new Int16Array(e*e).fill(1),n:e,half:(e-1)/2*t,step:t,flat:!0}}var Qv="https://tiles.openfreemap.org/planet",tb=10,eb=16;function yl(i,t,e,n){let s=()=>{let r=0,o=1,a;do a=i[t++],r+=(a&127)*o,o*=128;while(a&128);return r};for(;t<e;){let r=s(),o=Math.floor(r/8),a=r&7;if(a===0)n(o,s());else if(a===2){let l=s();n(o,t,t+l),t+=l}else if(a===5)t+=4;else if(a===1)t+=8;else throw new Error("bad tile")}}var hp=(i,t,e)=>{let n=[],s=0,r=1;for(let o=t;o<e;o++)s+=(i[o]&127)*r,i[o]&128?r*=128:(n.push(s),s=0,r=1);return n};function nb(i){let t=[],e=new TextDecoder;return yl(i,0,i.length,(n,s,r)=>{if(n!==3)return;let o="",a=4096,l=[],c=[],h=[];if(yl(i,s,r,(u,d,f)=>{if(u===1)o=e.decode(i.subarray(d,f));else if(u===2)l.push([d,f]);else if(u===3)c.push(e.decode(i.subarray(d,f)));else if(u===5)a=d;else if(u===4){let g=null;yl(i,d,f,(y,m,p)=>{g=p===void 0?m:e.decode(i.subarray(m,p))}),h.push(g)}}),o==="water")for(let[u,d]of l){let f=0,g=[],y=[];if(yl(i,u,d,(R,C,X)=>{R===3?f=C:R===4?g=hp(i,C,X):R===2&&(y=hp(i,C,X))}),f!==3)continue;let m=!1,p=!1;for(let R=0;R+1<y.length;R+=2){let C=c[y[R]],X=h[y[R+1]];C==="intermittent"&&+X==1&&(m=!0),C==="class"&&X==="ocean"&&(p=!0)}if(m)continue;let E=[],x=0,b=0,P=null;for(let R=0;R<g.length;){let C=g[R]&7,X=g[R++]>>3;if(C!==7)for(let M=0;M<X;M++){let w=g[R++],O=g[R++];x+=w%2?-(w+1)/2:w/2,b+=O%2?-(O+1)/2:O/2,C===1&&E.push(P=[]),P.push([x/a,b/a])}}t.push({rings:E,ocean:p})}}),t}async function up({lat0:i,lon0:t,n:e,half:n,step:s}){let r=Math.min(2048,(e-1)*4+1),o=2*n/(r-1),a=["water2",i.toFixed(4),t.toFixed(4),n,s].join("|"),l=await zh(a);if(l&&l.byteLength===e*e+r*r)return{sea:new Uint8Array(l,0,e*e),lake:new Uint8Array(l,e*e),m:r,fine:o};let c=async M=>{let w=await fetch(M,{mode:"cors",credentials:"omit",signal:AbortSignal.timeout?.(2e4)});if(!w.ok)throw new Error("water map HTTP "+w.status);return w},h=(await(await c(Qv)).json()).tiles[0],u=111320,d=u*Math.cos(i*Math.PI/180),f=tb,g,y,m,p,E;for(;;f--){g=2**f;let M=O=>Math.floor((O+180)/360*g),w=O=>{let Q=O*Math.PI/180;return Math.floor((1-Math.asinh(Math.tan(Q))/Math.PI)/2*g)};if(y=M(t-n/d),m=M(t+n/d),p=w(i+n/u),E=w(i-n/u),(m-y+1)*(E-p+1)<=eb||f<=4)break}let x=(M,w)=>{let O=typeof OffscreenCanvas<"u"?new OffscreenCanvas(M,M):Object.assign(document.createElement("canvas"),{width:M,height:M});return{n:M,st:w,g:O.getContext("2d",{willReadFrequently:!0})}},b=x(e,s),P=x(r,o),R=[];for(let M=p;M<=E;M++)for(let w=y;w<=m;w++)R.push(c(h.replace("{z}",f).replace("{x}",(w%g+g)%g).replace("{y}",M)).then(O=>O.arrayBuffer()).then(O=>[w,M,nb(new Uint8Array(O))]));for(let[M,w,O]of await Promise.all(R))for(let{rings:Q,ocean:lt}of O){let U=Q.map(F=>F.map(([Y,j])=>{let q=(M+Y)/g*360-180,H=Math.atan(Math.sinh(Math.PI*(1-2*(w+j)/g)))*180/Math.PI;return[(q-t)*d+n,n-(H-i)*u]}));for(let{g:F,st:Y}of lt?[b]:[b,P]){F.beginPath();for(let j of U)j.forEach(([q,H],at)=>at?F.lineTo(q/Y+.5,H/Y+.5):F.moveTo(q/Y+.5,H/Y+.5)),F.closePath();F.fill("evenodd")}}let C=new Uint8Array(e*e+r*r),X=0;for(let M of[b,P]){let w=M.g.getImageData(0,0,M.n,M.n).data;for(let O=3;O<w.length;O+=4)C[X++]=w[O]>127?1:0}return kh(a,C.buffer.slice(0)),{sea:C.subarray(0,e*e),lake:C.subarray(e*e),m:r,fine:o}}var ib=new Set(["aton","base_station","sart_epirb","sar","sar_aircraft","helicopter","aircraft"]),Ls=(...i)=>{for(let t of i)if(t!=null&&t!==""&&isFinite(+t))return+t;return null};function sb(i,t){let e=String(i||"").toLowerCase(),n=+t||0;return/cargo|tanker|container|bulk/.test(e)||n>=70&&n<=89?"cargo":/passenger|ferry|cruise|highspeed|high_speed/.test(e)||n>=40&&n<=49||n>=60&&n<=69?"ferry":/sail|pleasure|yacht/.test(e)||n===36||n===37?"sail":"boat"}var Hh={class_b:"Small craft",cargo:"Cargo ship",tanker:"Tanker",passenger:"Passenger ship",fishing:"Fishing boat",sailing:"Sailing boat",pleasure:"Pleasure boat",tug:"Tug",pilot:"Pilot boat",military:"Military",highspeed:"High-speed craft",high_speed:"High-speed craft",other:"",unknown:""},dp={cargo:"Cargo ship",ferry:"Passenger ship",sail:"Sailing boat",boat:"Boat"},Gh=["Under way, engine","At anchor","Not under command","Restricted in its movement","Limited by its draught","Moored","Aground","Fishing","Under way, sailing"],fp=i=>{let t=String(i??"").replace(/_/g," ").trim();return t&&t[0].toUpperCase()+t.slice(1)};function rb(i,t,e){let n=String(i||"").toLowerCase(),s=+t||0;return Hh[n]?Hh[n]:n&&!(n in Hh)?fp(n):s===30?"Fishing boat":s===31||s===32||s===52?"Tug":s===35?"Military":s===36?"Sailing boat":s===37?"Pleasure boat":s>=40&&s<=49?"High-speed craft":s===50?"Pilot boat":s===51?"Rescue vessel":s>=60&&s<=69?"Passenger ship":s>=70&&s<=79?"Cargo ship":s>=80&&s<=89?"Tanker":dp[e]||"Boat"}var ab=i=>i==null||i===""?"":isFinite(+i)?Gh[+i]||"":{under_way_engine:Gh[0],under_way_sailing:Gh[8],undefined:"",unknown:"",not_defined:""}[i]??fp(i);function pp(i,t){let e=[i?.data,i?.ships,i?.vessels].find(Array.isArray)||[],n=[];for(let s of e){if(!s||ib.has(String(s.class||"").toLowerCase()))continue;let r=String(s.mmsi??s.id??""),o=Ls(s.lat,s.latitude),a=Ls(s.lon,s.lng,s.longitude);if(!r||o===null||a===null||Math.abs(o)>90||Math.abs(a)>180||/^(99|00|111)/.test(r)&&r.length===9)continue;let l=Ls(s.speed_kn,s.sog,s.speed)??0,c=Ls(s.course_deg,s.cog,s.course),h=Ls(s.heading_deg,s.heading),u=Ls(s.age_s)??0;if(u>1800)continue;let d=m=>m!==null&&m>=0&&m<360,f=s.class??s.ship_class,g=s.ship_type??s.shiptype??s.type,y=sb(f,g);if(n.push({id:r,name:String(s.name||s.shipname||"").trim(),kind:y,type:rb(f,g,y),status:ab(s.nav_status??s.navStat??s.status),len:Ls(s.length_m,s.length)||0,to:String(s.bound_for||s.destination||"").trim(),flag:String(s.country||s.flag||"").trim(),call:String(s.callsign||"").trim(),lat:o,lon:a,kn:l>0&&l<100?l:0,dir:l>=.5&&d(c)?c:d(h)?h:d(c)?c:0,t:t-u*1e3}),n.length>=300)break}return n}function Vh(i,t){let e=Math.max(0,Math.min(180,(t-i.t)/1e3)),n=i.kn>=.5?i.kn*.514444*e:0,s=i.dir*Math.PI/180;return{x:i.x+Math.sin(s)*n,z:i.z-Math.cos(s)*n,dir:i.dir}}function mp(i,t){let e=[],n=[],s=i/14;for(let o=-i*.86;o<=i*.86;o+=s)for(let a=-i*.86;a<=i*.86;a+=s){let l=t(a,o);l>700&&e.push({x:a,z:o,c:l})}let r=[["Demo Trader","cargo",13],["Demo Ferry","ferry",18],["Demo Breeze","sail",6],["Demo Catch","boat",8],["Demo Star","cargo",11]];for(let[o,[a,l,c]]of r.entries()){let h=null,u=-1;for(let d of e){let f=n.reduce((y,m)=>Math.min(y,Math.hypot(d.x-m.cx,d.z-m.cz)),i*.6),g=f-Math.hypot(d.x,d.z)*.55;f>i*.12&&(h===null||g>u)&&(h=d,u=g)}if(!h)break;n.push({id:"demo"+o,name:a,kind:l,type:dp[l],kn:c,cx:h.x,cz:h.z,rad:Math.min(h.c*.55,2500),a0:o*1.9,demo:!0})}return n}function Wh(i,t){let e=i.a0+t/1e3*i.kn*.514444/i.rad%(Math.PI*2);return{x:i.cx+Math.sin(e)*i.rad,z:i.cz-Math.cos(e)*i.rad,dir:e*180/Math.PI+90}}var qe=.3048,gp=.514444,Sa=111320,be=i=>String(i??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),yp,vp=!0;function bp(i){let t=i?.number_format,e=i?.language;vp=t!=="none",yp=t==="comma_decimal"?"en-US":t==="decimal_comma"?"de":t==="space_comma"?"fr":t==="system"?void 0:e||void 0}var me=(i,t=0)=>{try{return Number(i).toLocaleString(yp,{maximumFractionDigits:t,minimumFractionDigits:t,useGrouping:vp})}catch{return Number(i).toFixed(t)}},vl={mi:1609.344,km:1e3,nm:1852},_p=(i,t,e,n)=>{let s=Math.cos(t),r=Math.sin(t);return[[-e,-n],[e,-n],[e,n],[-e,n]].map(([o,a])=>[i+o*s-a*r,o*r+a*s])},Is={heavy:{px:34,half:[[1,0],[.93,.08],[.4,.11],[-.2,1.04],[-.38,1.04],[-.1,.11],[-.68,.09],[-.92,.42],[-1.03,.42],[-.9,.06],[-1,0]]},jet:{px:26,half:[[1,0],[.9,.07],[.3,.09],[-.2,.95],[-.36,.95],[-.14,.09],[-.7,.07],[-.93,.36],[-1.02,.36],[-.92,.05],[-1,0]]},prop:{px:20,half:[[1,0],[.9,.1],[.46,.12],[.43,1.1],[.12,1.1],[.1,.11],[-.7,.05],[-.72,.42],[-.93,.42],[-.94,.04],[-1,0]]},heli:{px:22,half:[[.62,0],[.5,.2],[.12,.27],[-.2,.2],[-.36,.05],[-.84,.04],[-.84,.2],[-.97,.2],[-.97,0]],extra:[_p(.08,Math.PI/4,1,.045),_p(.08,-Math.PI/4,1,.045)]}},Yh=Object.keys(Is),Xh=Object.fromEntries(Yh.map(i=>{let t=Is[i].half;return[i,[[...t,...t.slice(1,-1).reverse().map(([e,n])=>[e,-n])],...Is[i].extra||[]]]})),qh=Object.fromEntries(Yh.map(i=>[i,Xh[i].flatMap(t=>{let e=t.map(([n,s])=>new _t(n,s));return _s.triangulateShape(e,[]).flatMap(n=>n.flatMap(s=>t[s]))})])),xp=Math.max(...Yh.map(i=>qh[i].length/2)),ob=/^(A109|A119|A139|A149|A169|A189|AS\d\d|B06|B105|B212|B222|B230|B407|B412|B427|B429|B430|B47[GJ]|B505|BK17|EC\d\d|EH10|EXPL|G2CA|H1[2-7]\d|H2[12]5|H47|H500|H53|H60|H64|K\d\d\d|MD5\d|MD60|MI\d\d?|NH90|R22|R44|R66|S61|S64|S76|S92|UH\d\d?|V22)/,lb=/^(A30\d|A310|A33\d|A34\d|A35\d|A38\d|A3ST|A124|A225|B74\d|B76\d|B77\w|B78\w|BLCF|BSCA|C17$|C5M?$|DC10|IL62|IL76|IL86|IL96|K35\w|KC10|L101|MD11)/,cb=/^(A400|AC\d\d|AN(12|2\d|3\d)|AT[3-8]\w|ATP|B190|B350|BE(?!40)\w\w|BN2\w|C1\d\d|C2[01]\d|C27J|C295|C30J|C3\d\d|C4\d\d|C72R|C77R|C82\w?|CN35|COL\d|D[23]28|DA\d\d|DH\w\w|DV20|E1[12]0|E314|F27|F50|G115|GLID|JS\d\d|KODI|L4\d\d|L8|M20\w|M28|P180|P28\w|P32\w|P46\w|P68|P750|PA\d\d|PC(?!24)\w\w?|RV\d\w?|S22T|SB20|SC7|SF34|SH3\d|SR2\d|SW[34]|T6|TB\d\d|TBM\w|TOBA|TRIN|ULAC)/;function hb(i){let t=String(i||"").toUpperCase().trim();return t?ob.test(t)?"heli":lb.test(t)?"heavy":cb.test(t)?"prop":"jet":"jet"}var ub={jet:'<path d="M70 158C74 140 96 132 130 130L470 130C505 130 532 140 548 156C534 170 506 178 470 178L130 178C100 178 78 172 70 158Z"/><path d="M440 130L498 52L528 52L506 130"/><path d="M452 152L540 140L548 150L470 164"/><path d="M236 172L330 236L372 236L318 172"/><path d="M262 206C262 196 300 196 300 206C300 216 262 216 262 206Z" fill="#0a1a1d"/><path d="M84 150L108 142L118 150"/><path d="M142 148.500H432" stroke-dasharray="6 7" stroke-width="5"/>',prop:'<path d="M112 160C114 140 150 128 200 126L300 126C380 128 470 146 520 152L520 160C460 168 380 182 300 184L200 184C150 184 116 178 112 160Z"/><path d="M104 104L104 216"/><path d="M196 110L324 110L324 122L196 122Z"/><path d="M252 122L232 182"/><path d="M214 134L290 134L298 154L208 154Z"/><path d="M470 148L512 84L534 84L522 152"/><path d="M486 150L548 146L548 154L492 158"/><path d="M232 184L224 212M152 182L148 210"/><circle cx="224" cy="222" r="10"/><circle cx="148" cy="219" r="9"/>',heli:'<path d="M150 152C150 120 190 106 240 106L300 106C330 106 350 122 356 142L520 152L520 162L350 170C340 192 310 202 270 202L200 202C170 202 150 182 150 152Z"/><path d="M168 152C170 128 196 116 232 116L232 152Z"/><path d="M262 106L262 84M92 84L436 84"/><path d="M506 152L526 110L540 110L528 158"/><circle cx="532" cy="130" r="22"/><path d="M186 202L178 228M300 202L308 228M150 230L342 230"/>'},db={C172:"prop",PC12:"prop",SR22:"prop",EC35:"heli"},fb=i=>"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300"><rect width="600" height="300" fill="#0a1a1d"/><path d="M46 0V300M92 0V300M138 0V300M184 0V300M230 0V300M276 0V300M322 0V300M368 0V300M414 0V300M460 0V300M506 0V300M552 0V300M0 46H600M0 92H600M0 138H600M0 184H600M0 230H600M0 276H600" stroke="#12343a"/><g fill="none" stroke="#5fe3cf" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+ub[db[i]||"jet"]+'</g><text x="20" y="282" fill="#6fa59d" font-family="monospace" font-size="15" letter-spacing="2">DEMO AIRCRAFT \xB7 PLACEHOLDER PICTURE</text></svg>'),$h=`
<canvas class="scope"></canvas>
<canvas class="atc" hidden></canvas>
<div class="labels"></div>
<div class="hud tl"><h1></h1><div class="sub"></div><div class="status" data-state="wait"><span class="dot"></span><span class="status-text">Starting</span></div></div>
<aside class="card" hidden aria-live="polite"></aside>
<div class="pop" hidden role="dialog" aria-label="Traffic: tags, filter and watched flights">
  <div class="prow"><span class="cap">Tags</span><button data-b="tg-on" aria-pressed="true">On</button><button data-b="tg-off" aria-pressed="false">Off</button><span class="sp"></span><button data-b="pop-close">Close</button></div>
  <div class="prow"><span class="cap">Show</span><button data-b="fc-all" aria-pressed="true">All</button><button data-b="fc-hl" aria-pressed="false">Watched</button></div>
  <div class="cap wcap">Watched flights</div>
  <form class="add"><input type="text" maxlength="24" placeholder="Flight no, callsign or tail no" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Flight to watch"><button type="submit">Add</button></form>
  <div class="note" aria-live="polite"></div>
  <div class="wl"></div>
</div>
<div class="pop styles" hidden role="dialog" aria-label="Terrain style choices">
  <button data-b="s-contour"><b>Contour</b><span>Glowing height lines</span></button>
  <button data-b="s-grid"><b>Grid</b><span>Wireframe</span></button>
  <button data-b="s-cartoon"><b>Cartoon</b><span>Painted land, toy aircraft</span></button>
</div>
<div class="help" hidden role="dialog" aria-label="Help"><div class="marks"></div><div class="key"></div></div>
<div class="bot"><div class="ticker" aria-label="Nearest aircraft"></div>
<nav class="bar" aria-label="View controls">
  <div class="grp" role="group" aria-label="View"><button data-b="v-orbit" aria-pressed="true">Orbit</button><button data-b="v-house" aria-pressed="false">From home</button><button data-b="v-top" aria-pressed="false">Top</button><button data-b="v-atc" aria-pressed="false" hidden title="Radar-style plan view">ATC</button></div>
  <div class="grp" role="group" aria-label="Vertical scale"><button data-b="x1" title="True scale">\xD71</button><button data-b="xa" title="Vertical scale set from the land in view">Auto</button><button data-b="x2a" title="Twice the auto scale">Auto \xD72</button></div>
  <div class="grp" role="group" aria-label="Terrain style"><button data-b="style" aria-haspopup="dialog" aria-expanded="false" aria-pressed="false" title="Choose how the land is drawn"><span class="sty"></span><span class="car" aria-hidden="true">\u25B4</span></button></div>
  <div class="grp area" role="group" aria-label="Terrain area" hidden><button data-b="a-small" aria-pressed="false"></button><button data-b="a-wide" aria-pressed="false"></button><button data-b="a-far" aria-pressed="false" hidden></button></div>
  <div class="grp" role="group" aria-label="Traffic"><button data-b="t-labels" aria-pressed="false" aria-haspopup="dialog" aria-expanded="false">Traffic</button><button data-b="help" class="qm" aria-pressed="false" aria-haspopup="dialog" aria-expanded="false" aria-label="Help: what the controls do" title="Help">?</button></div>
  <div class="grp" role="group" aria-label="Screen"><button data-b="full" aria-pressed="false" title="Fill the screen">Full</button></div>
  <a class="credit" href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md" target="_blank" rel="noopener">Terrain: Mapzen Terrain Tiles</a>
  <a class="credit ap" hidden href="https://ourairports.com/data/" target="_blank" rel="noopener">Airports: OurAirports \xB7 not for navigation</a>
  <a class="credit osm" hidden href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">Water: OpenFreeMap \xA9 OpenMapTiles \xB7 Data from OpenStreetMap</a>
</nav></div>`,Mp=`
:host{display:block}
:host([grid]){height:100%}
.wrap.full{position:fixed;inset:0;z-index:9999;width:100%;height:100%;min-height:0;border-radius:0}
.wrap{display:block;position:relative;overflow:hidden;border:0;box-sizing:border-box;height:var(--a3d-height,70vh);min-height:320px;background:var(--a3d-bg);color:var(--a3d-text);font-family:var(--a3d-font-ui);border-radius:var(--ha-card-border-radius,12px);
--a3d-bg:#071012;--a3d-grid:#5fe3cf;--a3d-grid-dim:#2a6f68;--a3d-amber:#ffb547;--a3d-white:#eafff9;--a3d-text:#bfeee6;--a3d-muted:#6fa59d;--a3d-panel:rgba(7,16,18,.86);--a3d-line:rgba(95,227,207,.28);--a3d-warn:#ff7a59;
--a3d-font-ui:"B612",var(--ha-font-family-body,system-ui),sans-serif;--a3d-font-data:"B612 Mono",ui-monospace,Consolas,monospace}
.wrap.panel{border-radius:0}
.scope{position:absolute;inset:0;display:block;width:100%;height:100%;touch-action:none;cursor:crosshair}
.labels{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.atc{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}
.atc[hidden]{display:none}
.wrap.atcon .scope{opacity:0}
.lbl .rt{color:var(--a3d-muted)}
.card .hb{display:flex;gap:6px;flex:none}
.card button.wb{background:none;border:1px solid var(--a3d-hl);color:var(--a3d-hl);font:inherit;font-size:11px;padding:2px 8px;cursor:pointer}
.card button.wb:disabled{opacity:.6;cursor:default}
.lbl{position:absolute;left:0;top:0;font-family:var(--a3d-font-data);font-size:11px;line-height:1.15;white-space:nowrap;color:var(--a3d-amber);text-shadow:0 0 4px rgba(0,0,0,.9);pointer-events:auto;cursor:pointer;padding:2px 4px}
.lbl .alt{color:var(--a3d-text)}
.lbl.sel{color:var(--a3d-white);outline:1px solid var(--a3d-white);background:rgba(7,16,18,.6)}
.lbl.hl{color:var(--a3d-hl);font-weight:700}
.lbl.hl.sel{color:var(--a3d-white);outline-color:var(--a3d-hl)}
.lbl.under{opacity:.12;pointer-events:none}.lbl.masked{opacity:.38}.lbl.stale{opacity:.45}
.place{position:absolute;left:0;top:0;font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:var(--a3d-muted);white-space:nowrap;text-shadow:0 0 3px #000}
.place.home{color:var(--a3d-white);font-weight:700}
.place.ring{color:var(--a3d-grid-dim);letter-spacing:.06em}
.hud{position:absolute;font-size:11px;letter-spacing:.08em;text-transform:uppercase}
.tl{top:12px;left:16px;display:grid;gap:4px;max-width:calc(100% - 32px)}
.tl h1{margin:0;font-size:15px;font-weight:700;letter-spacing:.22em;color:var(--a3d-white)}
.tl .sub{color:var(--a3d-muted);font-family:var(--a3d-font-data);letter-spacing:.04em;font-variant-numeric:tabular-nums}
.status{display:flex;align-items:baseline;gap:8px;font-family:var(--a3d-font-data);letter-spacing:.04em;flex-wrap:wrap}
.status .dot{width:7px;height:7px;border-radius:50%;background:var(--a3d-muted);flex:none;align-self:center}
.status[data-state=live] .dot{background:var(--a3d-grid);box-shadow:0 0 8px var(--a3d-grid)}
.status[data-state=demo] .dot{background:var(--a3d-amber)}
.status[data-state=stale] .dot,.status[data-state=error] .dot{background:var(--a3d-warn)}
.bot{position:absolute;left:16px;right:16px;bottom:12px;display:grid;gap:8px;pointer-events:none;font-size:11px;letter-spacing:.08em;text-transform:uppercase;min-width:0}
.ticker{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;min-width:0}
.ticker::-webkit-scrollbar{display:none}
.ticker:empty{display:none}
.ticker button{flex:none;pointer-events:auto;font-family:var(--a3d-font-data);font-size:11px;letter-spacing:.03em;color:var(--a3d-text);background:rgba(7,16,18,.78);border:1px solid var(--a3d-line);border-left:3px solid var(--a3d-amber);padding:4px 9px;cursor:pointer;white-space:nowrap;text-align:left;font-variant-numeric:tabular-nums}
.ticker button.hl{border-left-color:var(--a3d-hl)}
.ticker button.hl .cs{color:var(--a3d-hl)}
.ticker button.sel{border-color:var(--a3d-white);color:var(--a3d-white)}
.ticker .cs{color:var(--a3d-amber);font-weight:700}
.ticker button.sel .cs{color:var(--a3d-white)}
.ticker .k{color:var(--a3d-muted)}
.pop{position:absolute;left:16px;width:320px;max-width:calc(100% - 32px);max-height:60%;overflow:auto;box-sizing:border-box;background:var(--a3d-panel);border:1px solid var(--a3d-line);padding:10px 12px;font-size:11px;letter-spacing:.06em;z-index:3;display:grid;gap:8px}
.pop[hidden]{display:none}
.pop .cap{color:var(--a3d-muted);font-size:10px;letter-spacing:.14em;text-transform:uppercase}
.pop .prow{display:flex;gap:4px;align-items:center}
.pop .prow .cap{margin-right:6px}
.pop .sp{flex:1}
.pop button{font-family:var(--a3d-font-ui);font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--a3d-text);background:rgba(7,16,18,.72);border:1px solid var(--a3d-line);padding:5px 9px;cursor:pointer}
.pop button[aria-pressed=true]{color:var(--a3d-bg);background:var(--a3d-grid);border-color:var(--a3d-grid)}
.pop form.add{display:flex;gap:4px}
.pop form.add[hidden]{display:none}
.pop input{flex:1;min-width:0;font-family:var(--a3d-font-data);font-size:13px;color:var(--a3d-white);background:rgba(7,16,18,.9);border:1px solid var(--a3d-line);padding:5px 8px;text-transform:uppercase;outline:none}
.pop input:focus{border-color:var(--a3d-hl)}
.pop input::placeholder{color:var(--a3d-muted);text-transform:none;font-size:11px}
.pop .note{color:var(--a3d-muted);font-size:10px;letter-spacing:.03em;text-transform:none}
.pop .note:empty{display:none}
.pop .wl{display:grid;gap:4px}
.pop .w{display:flex;gap:4px;align-items:stretch}
.pop .w .wsel{flex:1;min-width:0;text-align:left;text-transform:none;letter-spacing:.03em;font-family:var(--a3d-font-data);border-left:3px solid var(--a3d-hl);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pop .w .wsel b{color:var(--a3d-hl);font-weight:700}
.pop .w .wsel .k,.pop .k{color:var(--a3d-muted)}
.pop .w .fx{align-self:center;font-size:9px;letter-spacing:.1em;text-transform:uppercase;padding:0 4px}
.pop .w .wx{padding:5px 10px}
.bar{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;pointer-events:none}
.bar .grp{display:flex;gap:4px;pointer-events:auto;align-items:center}
.bar .grp[hidden]{display:none}
.bar .cap{color:var(--a3d-muted);font-size:10px;letter-spacing:.14em;margin-right:2px}
.bar .credit{margin-left:auto;pointer-events:auto;font-size:9px;letter-spacing:.06em;color:var(--a3d-muted);opacity:.7;text-decoration:none;text-shadow:0 0 3px #000}
.bar .credit[hidden]{display:none}
.bar .credit.ap,.bar .credit.osm{margin-left:10px}
.bar button{font-family:var(--a3d-font-ui);font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--a3d-text);background:rgba(7,16,18,.72);border:1px solid var(--a3d-line);padding:6px 10px;cursor:pointer}
.bar button[aria-pressed=true]{color:var(--a3d-bg);background:var(--a3d-grid);border-color:var(--a3d-grid)}
button:focus-visible,.lbl:focus-visible{outline:2px solid var(--a3d-white);outline-offset:2px}
.card{position:absolute;right:16px;top:12px;width:300px;max-width:calc(100% - 32px);max-height:calc(100% - 120px);overflow:auto;background:var(--a3d-panel);border:1px solid var(--a3d-line);padding:12px 14px;font-size:12px;box-sizing:border-box}
.card header{display:flex;justify-content:space-between;align-items:baseline;gap:8px}
.card h2{margin:0;font-family:var(--a3d-font-data);font-size:18px;color:var(--a3d-white);letter-spacing:.04em}
.card .type{color:var(--a3d-muted);font-size:11px;margin-top:2px}
.card button.x{background:none;border:1px solid var(--a3d-line);color:var(--a3d-text);font:inherit;font-size:11px;padding:2px 8px;cursor:pointer}
.card img{width:100%;box-sizing:border-box;margin-top:8px;border:1px solid var(--a3d-line);display:block}
.card dl{display:grid;grid-template-columns:auto 1fr;gap:3px 12px;margin:10px 0 0;font-variant-numeric:tabular-nums}
.card dt{color:var(--a3d-muted);font-size:10px;letter-spacing:.1em;text-transform:uppercase;align-self:center}
.card dd{margin:0;font-family:var(--a3d-font-data);text-align:right;min-width:0;overflow-wrap:anywhere}
.card .look{color:var(--a3d-white)}
.card .links{display:flex;gap:12px;margin-top:10px;font-size:11px}
.card a{color:var(--a3d-grid)}
.wrap.narrow .card{top:auto;left:16px;width:auto;bottom:104px;max-height:44%}
.wrap.narrow .card.up{top:84px;bottom:auto}
.wrap.narrow .bar{gap:6px 8px}.wrap.narrow .bar .cap{display:none}.wrap.narrow .bar button{padding:6px 8px;font-size:10px}
.wrap.narrow .tl h1{font-size:13px}
.pop.styles{width:auto;min-width:190px;gap:4px;padding:6px}
.pop.styles button{display:grid;gap:2px;text-align:left;padding:7px 10px}
.pop.styles button b{font-weight:400}
.pop.styles button span{font-size:10px;letter-spacing:.03em;text-transform:none;opacity:.7}
.bar .car{margin-left:7px;opacity:.7}
.wrap.toon:not(.atcon) .lbl{margin-left:16px;color:#ffd28a;background:rgba(20,34,58,.78);border-radius:7px;padding:3px 7px;text-shadow:none}
.wrap.toon:not(.atcon) .lbl .alt{color:#f2f7ff}
.wrap.toon:not(.atcon) .lbl.hl{color:#ff9be4}
.wrap.toon:not(.atcon) .lbl.sel{color:#fff;background:rgba(20,34,58,.95);outline:2px solid #fff}
.wrap.toon:not(.atcon) .place{color:#1d2f4d;font-weight:700;text-shadow:0 0 3px #fff,0 0 3px #fff,0 0 5px #fff}
.place.ship{pointer-events:auto;cursor:pointer;padding:2px 4px}
.place.ship.masked{opacity:0;pointer-events:none}
.card .mates{display:grid;gap:4px;margin-top:10px}
.card .mates button{text-align:left;font:inherit;color:var(--a3d-text);background:none;border:1px solid var(--a3d-line);padding:6px 9px;cursor:pointer}
.card .mates button:hover{border-color:var(--a3d-grid)}
.card .mates span{color:var(--a3d-muted);margin-left:6px}
.wrap.atcon .place.ship{display:none!important}
.wrap.toon:not(.atcon) .place.ship{font-size:9px;letter-spacing:.04em;opacity:.9}
.wrap.toon:not(.atcon) .place.ship.masked{opacity:0}
.wrap.toon:not(.atcon) .place.ring{color:#1d2f4d;opacity:.75}
.wrap.toon:not(.atcon) .tl{background:rgba(20,34,58,.72);border-radius:10px;padding:8px 12px;margin:-4px 0 0 -6px}
.wrap.toon:not(.atcon) .tl .sub{color:#c9d8ea}
.wrap.toon:not(.atcon) .bar .credit{color:#1d2f4d;opacity:.85;text-shadow:0 0 3px #fff}
.wrap.toon:not(.atcon) .bar button:not([aria-pressed=true]),.wrap.toon:not(.atcon) .ticker button{background:rgba(20,34,58,.85)}
.bar .qm{min-width:30px;padding:6px 0;font-weight:700;letter-spacing:0}
.help{position:absolute;inset:0;z-index:5;background:rgba(3,8,9,.55)}
.help[hidden]{display:none}
.help .box{position:absolute;border:1px dashed var(--a3d-white);border-radius:3px;pointer-events:none;box-sizing:border-box}
.help .n{position:absolute;width:18px;height:18px;border-radius:50%;background:var(--a3d-white);color:var(--a3d-bg);font:700 11px/18px var(--a3d-font-data);text-align:center;pointer-events:none;box-shadow:0 0 0 2px var(--a3d-bg)}
.help .key{position:absolute;right:16px;top:12px;width:360px;max-width:calc(100% - 32px);max-height:calc(100% - 150px);overflow:auto;box-sizing:border-box;background:var(--a3d-panel);border:1px solid var(--a3d-line);padding:10px 14px 12px;font-size:12px;line-height:1.4;color:var(--a3d-text)}
.help .key header{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}
.help .key h2{margin:0;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--a3d-white)}
.help .key h3{margin:10px 0 4px;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--a3d-muted);font-weight:400}
.help .key ol,.help .key ul{margin:0;padding:0;list-style:none;display:grid;gap:5px}
.help .key li{display:grid;grid-template-columns:20px 1fr;gap:6px;align-items:start}
.help .key ul li{grid-template-columns:118px 1fr}
.help .key li i{font-style:normal;width:16px;height:16px;border-radius:50%;background:var(--a3d-white);color:var(--a3d-bg);font:700 10px/16px var(--a3d-font-data);text-align:center;margin-top:1px}
.help .key b{color:var(--a3d-white);font-weight:400}
.help .key code{font-family:var(--a3d-font-data);color:var(--a3d-amber);font-size:11px}
.help .key a{color:var(--a3d-grid)}
.help .key button{font-family:var(--a3d-font-ui);font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--a3d-text);background:none;border:1px solid var(--a3d-line);padding:3px 8px;cursor:pointer}
.wrap.narrow .help .key{left:12px;right:12px;width:auto;max-width:none;top:64px;max-height:calc(100% - 64px - 150px)}
`;function Sp(i,t){let{dem:e,n,step:s,half:r,lat0:o,lon0:a}=t,l=Sa*Math.cos(o*Math.PI/180),c=_=>i.querySelector(_),h=_=>i.querySelector(`[data-b="${_}"]`),u=(_,A)=>Math.max(0,e[A*n+_]),d=Math.max(0,e[(n-1)/2*n+(n-1)/2]),f=1,g=1e9;for(let _=0;_<e.length;_++){let A=e[_];A>f&&(f=A),A>0&&A<g&&(g=A)}g>f&&(g=0);let y=f-g,m=(_,A)=>({x:(A-a)*l,z:-(_-o)*Sa});function p(_,A){let z=(_+r)/s,B=(A+r)/s;if(z<0||B<0||z>n-1||B>n-1)return 0;let V=Math.min(n-2,Math.floor(z)),$=Math.min(n-2,Math.floor(B)),k=z-V,nt=B-$;return u(V,$)*(1-k)*(1-nt)+u(V+1,$)*k*(1-nt)+u(V,$+1)*(1-k)*nt+u(V+1,$+1)*k*nt}let E=t.exaggeration||Math.min(10,Math.max(1,Math.round(2*.06*2*r/Math.max(y,1))/2)),x={x1:1,xa:E,x2a:Math.min(20,E*2),flat:.001},b=x[t.vmode]&&t.vmode!=="flat"?t.vmode:"xa",P=x[b],R=matchMedia("(prefers-reduced-motion: reduce)").matches,C=new Gt("#ff5fd2");try{t.highlightColor&&C.set(t.highlightColor)}catch{}let X=C.clone().multiplyScalar(.42);i.style.setProperty("--a3d-hl","#"+C.getHexString());let M=63710088e-1,w=Math.PI/180,O=15e4;function Q(_,A){let z=o*w,B=(o-A/Sa)*w,V=_/l*w,$=Math.sin((B-z)/2)**2+Math.cos(z)*Math.cos(B)*Math.sin(V/2)**2;return{d:2*M*Math.asin(Math.min(1,Math.sqrt($))),brg:(Math.atan2(Math.sin(V)*Math.cos(B),Math.cos(z)*Math.sin(B)-Math.sin(z)*Math.cos(B)*Math.cos(V))/w+360)%360}}let lt=t.viewHalf||r;c("h1").textContent=t.title;let U=c(".scope"),F=new ca({canvas:U,antialias:!0,preserveDrawingBuffer:!!t.preserve});F.setPixelRatio(Math.min(devicePixelRatio,2));let Y=new Gt("#071012");F.setClearColor(Y);let j=new qo;j.fog=new Xo(Y,2e4,8e4);let q=new _n(50,1,5,25e4+r*4),H=new ul(q,U);H.enableDamping=!0,H.dampingFactor=.08;let at=new Float32Array(n*n*3),ct=new Float32Array(n*n*3),Rt=new Gt("#1c5a54"),tt=new Gt("#8ffff0"),it=new Gt("#123a4a");for(let _=0;_<n;_++)for(let A=0;A<n;A++){let z=_*n+A,B=e[z],V=new Gt;B<=0?V.copy(it):V.copy(Rt).lerp(tt,Math.pow(Math.min(1,B/f),.8)),at[z*3]=-r+A*s,at[z*3+2]=-r+_*s,ct[z*3]=V.r,ct[z*3+1]=V.g,ct[z*3+2]=V.b}let ft=new se(at,3);function vt(){for(let _=0;_<n*n;_++)at[_*3+1]=Math.max(0,e[_])*P;ft.needsUpdate=!0}vt();let Mt=new Uint32Array((n-1)*(n-1)*6),Dt=0;for(let _=0;_<n-1;_++)for(let A=0;A<n-1;A++){let z=_*n+A,B=z+1,V=z+n,$=V+1;Mt[Dt++]=z,Mt[Dt++]=V,Mt[Dt++]=B,Mt[Dt++]=B,Mt[Dt++]=V,Mt[Dt++]=$}let Ht=new fe;Ht.setAttribute("position",ft),Ht.setIndex(new se(Mt,1));let It=new He(Ht,new ys({color:Y,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}));j.add(It);let Zt=[],D=[],bt=Math.max(1,Math.round(400/s)),st=bt*4,rt=_=>e[_]<=0;for(let _=0;_<n;_++)for(let A=0;A<n-1;A++){let z=_*n+A,B=z+1;rt(z)&&rt(B)?_%st===0&&D.push(z,B):_%bt===0&&Zt.push(z,B)}for(let _=0;_<n;_++)for(let A=0;A<n-1;A++){let z=A*n+_,B=z+n;rt(z)&&rt(B)?_%st===0&&D.push(z,B):_%bt===0&&Zt.push(z,B)}let et=new se(ct,3),Lt=new si({vertexColors:!0,transparent:!0,opacity:.9,fog:!0}),At=new fe;At.setAttribute("position",ft),At.setAttribute("color",et),At.setIndex(Zt);let S=new fi(At,Lt);j.add(S);let v=new fe;v.setAttribute("position",ft),v.setAttribute("color",et),v.setIndex(D);let G=new fi(v,Lt);j.add(G);let ut=[[10,5],[20,5],[25,4],[50,4],[100,5],[200,5],[250,4],[500,4],[1e3,5],[2e3,5]],dt=ut.find(([_])=>y/qe/_<=28)||ut[ut.length-1],ht=t.contourIntervalFt||dt[0],Ft=ht*qe,Ct=t.contourIndexEvery||(t.contourIntervalFt?4:dt[1]),Pt=[],Wt=[],qt=[],pt=[],ae=new Gt("#a8fff4"),L=new Gt("#27958a"),mt=new Gt("#7fe9ff"),yt=[0,0,0,0],xt=[0,0,0,0],Nt=[0,0,0,0],ee=[];function le(_,A,z){ee.length=0;for(let B=0;B<4;B++){let V=B,$=(B+1)%4,k=yt[V],nt=yt[$];if(k<_!=nt<_){let ot=(_-k)/(nt-k);ee.push(xt[V]+(xt[$]-xt[V])*ot,Nt[V]+(Nt[$]-Nt[V])*ot)}}for(let B=0;B+3<ee.length;B+=4)Pt.push(ee[B],0,ee[B+1],ee[B+2],0,ee[B+3]),Wt.push(A.r,A.g,A.b,A.r,A.g,A.b),qt.push(_,_),pt.push(z,z)}for(let _=0;_<n-1;_++)for(let A=0;A<n-1;A++){yt[0]=Math.max(0,e[_*n+A]),yt[1]=Math.max(0,e[_*n+A+1]),yt[2]=Math.max(0,e[(_+1)*n+A+1]),yt[3]=Math.max(0,e[(_+1)*n+A]);let z=Math.min(yt[0],yt[1],yt[2],yt[3]),B=Math.max(yt[0],yt[1],yt[2],yt[3]);if(!(B<2)){xt[0]=xt[3]=-r+A*s,xt[1]=xt[2]=xt[0]+s,Nt[0]=Nt[1]=-r+_*s,Nt[2]=Nt[3]=Nt[0]+s,z<2&&B>=2&&le(2,mt,1);for(let V=Math.max(1,Math.floor(z/Ft)+1);V*Ft<=B;V++){let $=V*Ft;$>z&&le($,V%Ct===0?ae:L,V%Ct===0?1:0)}}}let ie=new Float32Array(Pt),St=new fe;St.setAttribute("position",new se(ie,3)),St.setAttribute("color",new se(new Float32Array(Wt),3));function N(){for(let _=0;_<qt.length;_++)ie[_*3+1]=qt[_]*P+4;St.attributes.position.needsUpdate=!0,St.computeBoundingSphere()}N();let Et=new fi(St,new si({vertexColors:!0,transparent:!0,opacity:.95,fog:!0}));j.add(Et);let wt=[];for(let _=0;_<qt.length;_+=2)pt[_]&&wt.push(_);let Yt=[];function Vt(_,A){let z=new Pi({color:6284239,linewidth:_,transparent:!0,opacity:A,blending:So,depthWrite:!1,fog:!1});Yt.push(z);let B=new Er(new Ci,z);return B.frustumCulled=!1,j.add(B),B}let de=Vt(7,.1),pe=Vt(3,.22);function Oe(){let _=new Float32Array(wt.length*6);wt.forEach((A,z)=>{_.set(ie.subarray(A*3,A*3+6),z*6)});for(let A of[de,pe])A.geometry.dispose(),A.geometry=new Ci,_.length&&A.geometry.setPositions(_)}Oe();let Ke=Math.max(1,Math.round(1e3/s)),ye=[];for(let _=0;_<n;_+=Ke)for(let A=0;A<n;A+=Ke)e[_*n+A]>0&&ye.push(_*n+A);let Ye=new fe;Ye.setAttribute("position",ft),Ye.setIndex(ye);let Sn=new bs(Ye,new Ji({color:"#6ff5e4",size:2,sizeAttenuation:!1,transparent:!0,opacity:.55,fog:!0}));j.add(Sn);let Ds="contour",wa=!1,Ki=!1,Rr=()=>{c(".credit.osm").hidden=!(Ki&&$t())};async function Us(){if(!(t.flat||t.waterMap===!1))try{let _=await up({lat0:o,lon0:a,n,half:r,step:s});if(wa)return;zt.setWater(_),Qi=null,Ki=!0,Rr()}catch(_){console.warn("airspace-3d-card: no water map, using heights only.",_)}}let xi=[],Qi=null,Li=0,Wn=null,Ns=[],T=[],W={cargo:new Gt("#c8452f"),ferry:new Gt("#2b6cc4"),boat:new Gt("#1f9c8a"),sail:new Gt("#3a5a9c")},K=new Gt("#ffffff"),Z=new I;function J(_){xi=_.map(A=>({...A,...m(A.lat,A.lon)})).sort((A,z)=>z.kn-A.kn)}function Ut(){let _=Fn("place ship","");return _.tabIndex=0,_.setAttribute("role","button"),_.addEventListener("click",A=>{A.stopPropagation(),Bt(_.ship)}),_.addEventListener("keydown",A=>{(A.key==="Enter"||A.key===" ")&&(A.preventDefault(),Bt(_.ship))}),_}function Bt(_,A){En=null,Wn=_?{id:_.id,group:!A&&!!_.mates?.length}:null,Fr=0;let z=_&&Ns.find(B=>B.s.id===_.id);z&&An.classList.toggle("up",Wr(z.x,z.y,z.z).sy>yn*.45),Dl(!0)}let Jt=()=>xi.length?xi:yi==="demo"&&Qi||[];function Qt(_,A){let z=Date.now(),B=_.demo?Wh(_,z):Vh(_,z),V=Math.hypot(B.x,B.z),$=(Math.atan2(B.x,-B.z)*180/Math.PI+360)%360,k=t.distUnit,nt=Wn.group&&_.mates?.length?[_,..._.mates]:null,ot="ship|"+_.id+"|"+(nt?nt.map(jt=>jt.id+jt.name).join():"");if(A||ot!==Br){let jt=(ue,_e)=>`<header><div><h2>${be(ue)}</h2><div class="type">${be(_e)}</div></div><span class="hb"><button class="x" aria-label="Close">Close</button></span></header>`;An.innerHTML=nt?jt(`${nt.length} boats`,"Moored close together")+'<dl></dl><div class="mates">'+nt.map((ue,_e)=>`<button data-i="${_e}">${be(ue.name||"MMSI "+ue.id)}<span>${be(ue.type)}</span></button>`).join("")+"</div>":jt(_.name||"Unnamed boat",_.type)+"<dl></dl>"+(_.demo?"":`<div class="links"><a href="https://www.vesselfinder.com/?mmsi=${encodeURIComponent(_.id)}" target="_blank" rel="noopener">VesselFinder</a></div>`),An.querySelector("button.x").addEventListener("click",()=>Bt(null)),An.querySelectorAll(".mates button").forEach(ue=>ue.addEventListener("click",()=>Bt(nt[+ue.dataset.i],!0))),Br=ot,An.hidden=!1}let Ot=Math.max(0,(z-_.t)/1e3),kt=[["Look",`<span class="look">${me($)}\xB0 ${Il[Math.round($/45)%8]}</span>`],["Range",`${me(V/vl[k],1)} ${k}`]];nt||kt.push(["Speed",_.kn>=.5?`${me(_.kn,1)} kt \xB7 ${me(_.kn*1.15078,1)} mph`:"Stopped"],..._.kn>=.5?[["Course",`${me((B.dir%360+360)%360)}\xB0`]]:[],..._.status?[["Status",be(_.status)]]:[],..._.len?[["Length",`${me(_.len/qe)} ft \xB7 ${me(_.len)} m`]]:[],..._.to?[["To",be(_.to)]]:[],..._.flag?[["Flag",be(_.flag)]]:[],..._.call?[["Call sign",be(_.call)]]:[],..._.demo?[]:[["MMSI",be(_.id)]],["Last heard",_.demo?"demo":Ot<90?`${me(Ot)} s ago`:`${me(Ot/60)} min ago`]),An.querySelector("dl").innerHTML=kt.map(([jt,ue])=>`<dt>${jt}</dt><dd>${ue}</dd>`).join("")}function re(_,A,z,B){yi==="demo"&&!xi.length&&(Qi||(Qi=mp(r,zt.room)));let V=xi.length?xi:yi==="demo"?Qi:[],$=[],k=[];Li=0,Ns=[];for(let nt of V){let ot=nt.demo?Wh(nt,_):Vh(nt,_);if(Math.abs(ot.x)>r||Math.abs(ot.z)>r)continue;Li++,Z.set(ot.x,p(ot.x,ot.z)*P,ot.z);let Ot=Ni.copy(Z).sub(q.position).dot(Ir);if(Ot<=0)continue;let kt=Ot*z;if(nt.kn<.5){let Ae=k.find(Pe=>Math.hypot(Pe.x-ot.x,Pe.z-ot.z)<34*kt);if(Ae){Ae.tag.mates.push(nt);continue}k.push({x:ot.x,z:ot.z,tag:nt}),nt.mates=[]}let jt=Wn&&(Wn.id===nt.id||nt.mates?.some(Ae=>Ae.id===Wn.id)),ue=jt?1.35:1;Ns.push({s:nt,x:Z.x,y:Z.y,z:Z.z});let _e=ot.dir*Math.PI/180,ze=R?0:.035*Math.sin(A/700+(nt.x||nt.cx)%7);zt.fleet.add(nt.kind,Z,_e,ze,kt,ue,W[nt.kind]),nt.kn>=2&&zt.fleet.add("wake",Z,_e,0,kt,zt.fleet.px(nt.kind)*ue*(.7+Math.min(.5,nt.kn/40)),K),(nt.name||nt.kn<.5)&&$.push([Ot,nt,Z.x,Z.y+kt*zt.fleet.px(nt.kind)*.55,Z.z-(qn==="top"?kt*zt.fleet.px(nt.kind)*.6:0)])}$.sort((nt,ot)=>nt[0]-ot[0]);for(let nt=0;nt<Math.max(12,T.length);nt++){let ot=Lr&&nt<12?$[nt]:null,Ot=T[nt]||ot&&(T[nt]=Ut());if(!Ot)continue;if(!ot){Ot.style.display="none";continue}let kt=ot[1],jt=kt.kn>=.5?`${kt.name} ${Math.round(kt.kn)} kt`:kt.mates?.length?`${kt.mates.length+1} boats`:kt.name||"Boat";Ot.ship=kt,Ot.textContent!==jt&&(Ot.textContent=jt),B&&Ot.classList.toggle("masked",ql(ot[2],ot[3],ot[4])),Xr(Ot,ot[2],ot[3],ot[4])}}let zt=null,$t=()=>Ds==="cartoon";function Ce(_){Ds=_;let A=$t();A&&!zt&&(zt=ap({scene:j,posAttr:ft,index:Ht.index,dem:e,N:n,HALF:r,STEP:s,lat:o,minE:g,maxE:f,maxAircraft:Di}),zt.setHeights(P),Us()),zt&&(zt.group.visible=A),A||(Li=0,T.forEach(z=>{z.style.display="none"})),It.visible=G.visible=!A,S.visible=_==="grid",Et.visible=Sn.visible=de.visible=pe.visible=_==="contour",Ca.visible=Ui&&!A,Aa.visible=!(A&&Ui),Fe.forEach(({R:z,line:B})=>{B.material.color.set(A?"#ffffff":z.c),B.material.opacity=A?.8:z.o}),Sl.material.opacity=A?1:.85,ne.children[0].visible=!A,i.classList.toggle("toon",A),ks(["s-contour","s-grid","s-cartoon"],"s-"+_),c(".sty").textContent=_,Rr()}let Ie=t.rings,Fe=Ie.map(_=>{let A=new fe,z=new Float32Array(361*3);A.setAttribute("position",new se(z,3));let B=new ha(A,new si({color:_.c,transparent:!0,opacity:_.o}));return j.add(B),{R:_,arr:z,g:A,line:B}});function On(){for(let{R:_,arr:A,g:z}of Fe){for(let B=0;B<=360;B++){let V=B*Math.PI/180,$=Math.sin(V)*_.r,k=-Math.cos(V)*_.r;A[B*3]=$,A[B*3+1]=p($,k)*P+25,A[B*3+2]=k}z.attributes.position.needsUpdate=!0,z.computeBoundingSphere()}}On();let we=lt/24e3,ne=new hi;j.add(ne);let Cr=[[0,0],[0,450],[-90,450],[0,540],[0,540],[90,450],[90,450],[0,360],[0,360],[-90,450]].map(([_,A])=>new I(_*we,A*we,0));ne.add(new fi(new fe().setFromPoints(Cr),new si({color:"#eafff9"})));let ge=()=>d*P,Xn=Math.max(f+600,1500),wn=_=>P<=1||_<=Xn?_*P:Xn*P+(_-Xn);function Ii(){ne.position.set(0,ge(),0)}Ii();let ts=(t.places||[]).map(_=>({name:_.name,...m(+_.lat,+_.lon)})),$e=c(".labels"),Fn=(_,A)=>{let z=document.createElement("div");return z.className=_,z.textContent=A,$e.appendChild(z),z},Pr=ts.map(_=>Fn("place",_.name)),pn=Fn("place home",t.homeLabel),Os=Ie.map(_=>Fn("place ring",_.t)),Ge=new Map,En=null,Lr=t.showTags!==!1,yi="wait",Ea=t.selectId??null,Di=400,Fs=new fe,jh=new Float32Array(Di*3),Kh=new Float32Array(Di*3);Fs.setAttribute("position",new se(jh,3)),Fs.setAttribute("color",new se(Kh,3));let Ml=_=>{let A=document.createElement("canvas");return A.width=A.height=_.s,_(A.getContext("2d")),new Jo(A)},Ap=Ml(Object.assign(_=>{_.strokeStyle="#fff",_.lineWidth=3,_.beginPath(),_.arc(16,16,9,0,Math.PI*2),_.stroke(),_.fillStyle="#fff",_.beginPath(),_.arc(16,16,3.5,0,Math.PI*2),_.fill()},{s:32})),Aa=new bs(Fs,new Ji({size:15,sizeAttenuation:!1,map:Ap,vertexColors:!0,transparent:!0,depthWrite:!1,fog:!1}));Aa.frustumCulled=!1,j.add(Aa);let Ui=t.planes!==!1,es=new fe,Ta=new Float32Array(Di*xp*3),Ra=new Float32Array(Di*xp*3);es.setAttribute("position",new se(Ta,3)),es.setAttribute("color",new se(Ra,3)),es.setDrawRange(0,0);let Ca=new He(es,new ys({vertexColors:!0,side:Ln,transparent:!0,opacity:.95,depthWrite:!1,fog:!1}));Ca.frustumCulled=!1,Ca.visible=Ui,j.add(Ca),Ui&&(Aa.material.size=6);let Ir=new I,Ni=new I,Bs=new fe,Qh=new Float32Array(Di*4*3),tu=new Float32Array(Di*4*3);Bs.setAttribute("position",new se(Qh,3)),Bs.setAttribute("color",new se(tu,3));let Sl=new fi(Bs,new si({vertexColors:!0,transparent:!0,opacity:.85,fog:!1}));Sl.frustumCulled=!1,j.add(Sl);let Tp=Ml(Object.assign(_=>{_.strokeStyle="#fff",_.lineWidth=3,_.beginPath(),_.arc(32,32,19,0,Math.PI*2),_.stroke();for(let[A,z,B,V]of[[32,2,32,10],[32,54,32,62],[2,32,10,32],[54,32,62,32]])_.beginPath(),_.moveTo(A,z),_.lineTo(B,V),_.stroke()},{s:64})),Pa=new fe;Pa.setAttribute("position",new se(new Float32Array(3),3));let wl=new Ji({size:34,sizeAttenuation:!1,map:Tp,color:"#eafff9",transparent:!0,depthWrite:!1,depthTest:!1,fog:!1}),zs=new bs(Pa,wl);zs.visible=!1,zs.frustumCulled=!1,j.add(zs);let eu=[];function El(_,A,z){let B=new Pi({color:_,linewidth:A,transparent:!0,opacity:z,fog:!1});eu.push(B);let V=new ml(new Cs,B);return V.visible=!1,V.frustumCulled=!1,j.add(V),V}let nu=El(16758087,1.5,.45),iu=El(16758087,4,.95),su=El(15400953,2.5,.95),Dr=12,ru=360,Ur=new fe,au=new Float32Array(Dr*ru*2*3);Ur.setAttribute("position",new se(au,3));let Rp=Ml(Object.assign(_=>{_.strokeStyle="#fff",_.lineWidth=4,_.beginPath(),_.arc(32,32,27,0,Math.PI*2),_.stroke()},{s:64})),Nr=new fe,ou=new Float32Array(Dr*3);Nr.setAttribute("position",new se(ou,3)),Nr.setDrawRange(0,0);let Al=new Ji({size:26,sizeAttenuation:!1,map:Rp,color:C,transparent:!0,depthWrite:!1,depthTest:!1,fog:!1}),lu=new bs(Nr,Al);lu.frustumCulled=!1,j.add(lu);let cu=new fi(Ur,new si({color:C,transparent:!0,opacity:.8,fog:!1}));cu.frustumCulled=!1,Ur.setDrawRange(0,0),j.add(cu);let La=new fe,hu=new Float32Array(361*2*3);La.setAttribute("position",new se(hu,3));let Or=new fi(La,new si({color:"#ffb547",transparent:!0,opacity:.28,fog:!1}));Or.frustumCulled=!1,Or.visible=!1,j.add(Or);function Tl(_,A){if(A.length<6){_.visible=!1;return}_.geometry.dispose(),_.geometry=new Cs,_.geometry.setPositions(A),_.visible=!0}function Cp(_){let A=[];for(let z=0;z<_.length;z++){let B=_[z];if(z===0){A.push(B.x,p(B.x,B.z)*P+50,B.z);continue}let V=_[z-1],$=Math.max(1,Math.ceil(Math.hypot(B.x-V.x,B.z-V.z)/150));for(let k=1;k<=$;k++){let nt=V.x+(B.x-V.x)*k/$,ot=V.z+(B.z-V.z)*k/$;A.push(nt,p(nt,ot)*P+50,ot)}}return A}let Rl="",uu=0,du=new Gt("#ffb547"),fu=new Gt("#eafff9"),Pp=new Gt("#7a6a4f"),Lp=new Gt("#5a4a2a"),pu=new Gt("#ff8a1f"),Ip=new Gt("#33466b"),Dp=new Gt("#9aa3ad"),Up=new Gt("#e2503f"),mu=new I;function gu(_,A,z=!1){let B=+_.latitude,V=+_.longitude;if(!isFinite(B)||!isFinite(V))return null;let $=Ge.get(_.id),{x:k,z:nt}=m(B,V);if($?$.vis&&($.blendFrom=$.vis.clone(),$.blendStart=performance.now()):($={id:_.id,el:null,vis:null,hist:[]},$.el=document.createElement("div"),$.el.className="lbl",$.el.tabIndex=0,$.el.setAttribute("role","button"),$.el.addEventListener("click",ot=>{ot.stopPropagation(),oi($.id)}),$.el.addEventListener("keydown",ot=>{(ot.key==="Enter"||ot.key===" ")&&(ot.preventDefault(),oi($.id))}),$e.appendChild($.el),Ge.set(_.id,$)),!z){let ot=$.hist[$.hist.length-1],Ot=+_.altitude||0;(!ot||ot.x!==k||ot.z!==nt||ot.altFt!==Ot)&&($.hist.push({x:k,z:nt,altFt:Ot,g:!!_.on_ground||!(Ot>0)}),$.hist.length>360&&$.hist.shift())}return Object.assign($,{raw:_,demo:z,t0:_._t0||A,hl:!!_._hl,x0:k,z0:nt,altFt:+_.altitude||0,gs:+_.ground_speed||0,trk:+_.heading||0,vs:+_.vertical_speed||0,onGround:!!_.on_ground||!(+_.altitude>0),seen:!0}),$.kind=hb(_.aircraft_code),$.cs=(_.callsign||_.aircraft_registration||_.flight_number||"UNKNOWN").toString().trim(),$.trail=Array.isArray(_.coordinates)?_.coordinates.filter(ot=>Array.isArray(ot)&&ot.length>=2).map(([ot,Ot])=>m(+ot,+Ot)):[],$}function _u(_,A,z=!1){for(let B of Ge.values())B.seen=!1;for(let B of _)B&&B.id!=null&&gu(B,A,z);for(let[B,V]of Ge)V.seen||(V.el.remove(),Ge.delete(B),En===B&&oi(null))}function Cl(_,A){let z=_.demo?(A-_.t0)/1e3:Math.min(90,Math.max(0,(A-_.t0)/1e3)),B=_.gs*gp*z,V=_.trk*Math.PI/180;return{x:_.x0+Math.sin(V)*B,z:_.z0-Math.cos(V)*B,altFt:_.onGround?0:Math.max(0,_.altFt+_.vs*z/60),dt:z}}let Np=[["DEMO01","B738","Boeing 737-800",140,320,11e3,290,-1200],["DEMO02","A320","Airbus A320",170,345,14e3,300,-800],["DEMO03","C172","Cessna 172",250,70,3500,105,0],["DEMO04","B77W","Boeing 777-300ER",330,150,33e3,470,0],["DEMO05","PC12","Pilatus PC-12",60,230,8500,220,300],["DEMO06","EC35","Airbus H135",200,20,4200,120,0],["DEMO07","E75L","Embraer 175",100,285,18e3,330,1500],["DEMO08","SR22","Cirrus SR22",15,195,6500,160,-300]];function xu(_=0){return Np.map(([A,z,B,V,$,k,nt,ot],Ot)=>{let kt=r*(.92-(_*37+Ot*2900)%18e3/24e3),jt=V*Math.PI/180,ue=Math.sin(jt)*kt,_e=-Math.cos(jt)*kt;return{id:"demo-"+Ot,callsign:A,aircraft_code:z,aircraft_model:B+" (demo)",latitude:o-_e/Sa,longitude:a+ue/l,altitude:k,ground_speed:nt,heading:$,vertical_speed:ot,on_ground:0,airline:"Demo traffic",aircraft_photo_medium:fb(z)}})}function Op(_){if(yi!=="demo"){for(let A of Ge.values())A.el.remove();Ge.clear(),oi(null),_u(xu(0),Date.now(),!0),yi="demo",yu()}Pl("demo",_||"Demo traffic")}function Fp(_){for(let A of Ge.values()){if(!A.demo)continue;let z=Cl(A,_);if(Math.hypot(z.x,z.z)>r*1.12){let B=xu(Math.floor(_/1e3))[+A.id.split("-")[1]],V=gu(B,_,!0);V&&(V.blendFrom=null)}}}let Bp=c(".status"),zp=c(".status-text");function Pl(_,A){Bp.dataset.state=_,zp.textContent=A}function kp(_,A,z){if(yi==="demo"){for(let[B,V]of Ge)V.demo&&(V.el.remove(),Ge.delete(B));En?.startsWith?.("demo-")&&oi(null)}_u(_,A,!1),yi="live",yu(),Pl("live","Live \xB7 "+z+" \xB7 fix "+new Date(A).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",second:"2-digit"}))}function yu(){Ea!==null&&Ge.has(Ea)&&oi(Ea),Ea=null}let An=c(".card");function oi(_){En=_,Wn=null,An.classList.remove("up"),Fr=0,Dl(!0)}let Ll=t.ticker|0,vu=c(".ticker"),Fr=0,bu="";vu.addEventListener("click",_=>{let A=_.target.closest("button[data-id]");if(A){for(let z of Ge.values())if(String(z.id)===A.dataset.id){oi(z.id===En?null:z.id);break}}});let Il=["N","NE","E","SE","S","SW","W","NW"];function Hp(_){_.sort(($,k)=>k[1].hl-$[1].hl||$[0]-k[0]);let A=t.distUnit,z=vl[A],B=_.filter($=>$[1].hl).length,V=_.slice(0,Math.max(Ll,Math.min(B,Ll+3))).map(([$,k,nt])=>{let ot=$>O,Ot=ot?Q(nt.x,nt.z):null,kt=ot?Ot.brg:(Math.atan2(nt.x,-nt.z)*180/Math.PI+360)%360,jt=Math.atan2(nt.altFt*qe-d,Math.max($,1))*180/Math.PI,ue=k.vs>300?" \u2191":k.vs<-300?" \u2193":"",_e=k.hl&&k.raw.flight_number&&k.raw.flight_number!==k.cs?`${k.raw.flight_number} ${k.cs}`:k.cs,ze=[k.id===En?"sel":"",k.hl?"hl":""].filter(Boolean).join(" ");return`<button data-id="${be(k.id)}"${ze?` class="${ze}"`:""}><span class="cs">${be(_e)}</span> <span class="k">${be(k.raw.aircraft_code||"")}</span> ${ot?me(Ot.d/z):me($/z,1)} ${A} ${Il[Math.round(kt/45)%8]} \xB7 ${k.onGround?"on ground":me(Math.round(nt.altFt/100)*100)+" ft"+ue}${ot||k.onGround?"":` <span class="k">el ${me(jt)}\xB0</span>`}</button>`}).join("");V!==bu&&(bu=V,vu.innerHTML=V)}let Br="";function Dl(_){if(Wn){let te=$t()&&!Be&&Jt().find(ce=>ce.id===Wn.id);if(te)return Qt(te,_);Wn=null}let A=En&&Ge.get(En);if(!A){An.hidden=!0,Br="";return}let z=Date.now(),B=Cl(A,z),V=A.raw,$=Math.hypot(B.x,B.z),k=B.altFt*qe,nt=k-d,ot=(Math.atan2(B.x,-B.z)*180/Math.PI+360)%360,Ot=Math.atan2(nt,Math.max($,1))*180/Math.PI,kt=$>O,jt=kt?Q(B.x,B.z):null,ue=Math.abs(B.x)>r||Math.abs(B.z)>r,_e=Il[Math.round((kt?jt.brg:ot)/45)%8],ze=t.distUnit,Ae=vl[ze],Pe=+V.time_estimated_arrival>0?new Date(+V.time_estimated_arrival*1e3).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}):"",vn=[["Look",kt?`<span class="look">Bearing ${me(jt.brg)}\xB0 ${_e} \xB7 below horizon</span>`:`<span class="look">AZ ${me(ot)}\xB0 ${_e} \xB7 EL ${me(Ot,1)}\xB0</span>`],["Range",kt?`${me(jt.d/Ae)} ${ze}`:`${me($/Ae,1)} ${ze} \xB7 slant ${me(Math.hypot($,Math.max(nt,0))/Ae,1)} ${ze}`],["Above home",A.onGround?"On ground":`${me(nt/qe)} ft`],["Altitude",A.onGround?"\u2014":`${me(B.altFt)} ft baro`],["Speed",`${me(A.gs)} kt \xB7 ${me(A.gs*1.15078)} mph`],["Vertical",`${A.vs>0?"+":""}${me(A.vs)} fpm`],["Track",`${me(A.trk)}\xB0`],["Ground",ue?"outside the terrain area":`${me(p(B.x,B.z)/qe)} ft terrain below`],["Reg / hex",[V.aircraft_registration,V.aircraft_icao_24bit].filter(Boolean).map(be).join(" / ")||"\u2014"],["Operator",be(V.airline||V.airline_short||"\u2014")],["From",be([V.airport_origin_code_iata,V.airport_origin_city].filter(Boolean).join(" \xB7 ")||"\u2014")],["To",be([V.airport_destination_code_iata,V.airport_destination_city].filter(Boolean).join(" \xB7 ")||"\u2014")],...Pe?[["ETA",be(Pe)]]:[],["Fix age",A.demo?"demo":`${me(B.dt)} s${B.dt>=90?" (stale)":""}`]],li=is.find(te=>te.id===A.id),Rn=V.flight_number||V.aircraft_registration||(/^(blocked|n\/a|unknown)?$/i.test((V.callsign||"").trim())?"":V.callsign),hn=A.demo?"":A.hl?li&&!li.fixed&&t.watch?.onRemove?"unwatch":"watched":t.watch?.canAdd&&Rn?"watch":"",gt=A.id+"|"+(V.aircraft_photo_medium||"")+"|"+hn;if(_||gt!==Br){let te=hn==="watch"?`<button class="wb" title="Add ${be(Rn)} to the watch list">Watch</button>`:hn==="unwatch"?'<button class="wb" title="Remove from the watch list">Unwatch</button>':hn==="watched"?'<button class="wb" disabled title="Watched from the card config">Watched</button>':"";An.innerHTML=`<header><div><h2>${be(A.cs)}</h2><div class="type">${be([V.aircraft_model,V.aircraft_code].filter(Boolean).join(" \xB7 "))}</div></div><span class="hb">${te}<button class="x" aria-label="Close">Close</button></span></header>`+(V.aircraft_photo_medium?`<img alt="Photo of ${be(A.cs)}" src="${be(V.aircraft_photo_medium)}">`:"")+"<dl></dl>"+(A.demo?"":`<div class="links"><a href="https://www.flightradar24.com/${encodeURIComponent(A.cs)}/${encodeURIComponent(A.id)}" target="_blank" rel="noopener">Flightradar24</a>${V.aircraft_icao_24bit?`<a href="https://globe.adsbexchange.com/?icao=${encodeURIComponent(String(V.aircraft_icao_24bit).toLowerCase())}" target="_blank" rel="noopener">ADS-B Exchange</a>`:""}</div>`),An.querySelector("button.x").addEventListener("click",()=>oi(null));let ce=An.querySelector("button.wb:not(:disabled)");ce&&ce.addEventListener("click",()=>{hn==="watch"?t.watch.onAdd(Rn.toUpperCase()):li&&t.watch.onRemove(li.query),ce.disabled=!0,ce.textContent="Sent"}),Br=gt,An.hidden=!1}An.querySelector("dl").innerHTML=vn.map(([te,ce])=>`<dt>${te}</dt><dd>${ce}</dd>`).join("")}let qn="orbit",Ul=t.eyeHeightM;function ks(_,A){_.forEach(z=>h(z).setAttribute("aria-pressed",String(z===A)))}function Ia(_,A){_!=="top"&&Be&&Fl(!1),h("v-atc").hidden=_!=="top",qn=_,ks(["v-orbit","v-house","v-top"],"v-"+_),H.enableZoom=H.enablePan=H.enableRotate=!0,H.minDistance=50,H.maxDistance=r*6,H.minPolarAngle=0,H.maxPolarAngle=Math.PI*.495,H.autoRotate=!1,q.fov=50;let z=lt/24e3,B=r/24e3;if(_==="orbit"){let V=wn(4e4*qe)-ge(),$=Math.hypot(9e3,15e3,27e3)*z,k=Math.min($*1.2,Math.max($,V/.337)),nt=Math.min(k*.25,Math.max(0,V-.337*k)),ot=k/$*z;H.target.set(0,ge()+nt,0),q.position.set(9e3*ot,ge()+nt+15e3*ot,27e3*ot),H.autoRotate=!R&&t.autoRotate&&A!==!1,H.autoRotateSpeed=.35}else if(_==="top")H.target.set(0,0,0),q.position.set(0,62e3*B,1),H.enableRotate=!1;else{b!=="x1"&&Hs("x1");let V=ge()+Ul;q.position.set(0,V,0),H.target.set(0,V+.6*Math.tan(4*Math.PI/180),-.6),H.enableZoom=!1,H.enablePan=!1,H.minDistance=.01,H.maxDistance=2,H.minPolarAngle=.05,H.maxPolarAngle=Math.PI*.62,H.rotateSpeed=.35,q.fov=60}_!=="house"&&(H.rotateSpeed=1),ne.visible=_!=="house",pn.hidden=_==="house",Os.forEach(V=>{V.hidden=_==="house"}),q.updateProjectionMatrix(),H.update()}function Hs(_,A){let z=x[_],B=A?1:z/P,V=H.target.clone().sub(q.position);b=_,P=z,ks(["x1","xa","x2a"],_),vt(),zt?.setHeights(P),N(),Oe(),Ht.computeBoundingSphere(),At.computeBoundingSphere(),v.computeBoundingSphere(),On(),Ii(),qn==="house"?(q.position.y=ge()+Ul,H.target.copy(q.position).add(V)):(H.target.y*=B,q.position.y*=B),H.update()}let Be=!1,Da=null,zr="",kr={x1:0,x2:0,y2:0},Nl=[],Mu=[],Ol="";async function Gp(){if(Ol||!t.airportsUrl)return;Ol="loading";let _=r/Sa,A=r/l,z=[];for(let k=Math.floor(o-_);k<=Math.floor(o+_);k++)for(let nt=Math.floor(a-A);nt<=Math.floor(a+A);nt++)z.push(k+"_"+(((nt+180)%360+360)%360-180));let B=await Promise.all(z.map(k=>fetch(t.airportsUrl.replace("{tile}",k)).then(nt=>nt.ok?nt.json():null).catch(()=>null))),V=(k,nt)=>m(k,nt),$=r*1.5;for(let k of B)if(k){for(let[nt,ot,Ot,kt,jt,ue,_e,ze,Ae]of k.a||[]){let Pe=/^[A-Z]{2}-\d+$/.test(nt),vn=Pe?"":nt,li=Pe?String(ot||"").replace(/\s+(Airport|Airfield|Airstrip|Field|Ranch)$/i,"").slice(0,18):"",Rn=V(Ot,kt);Math.abs(Rn.x)>$||Math.abs(Rn.z)>$||Nl.push({id:vn,nm:li,...Rn,type:ue,twr:_e,fq:ze?(+ze).toFixed(3).replace(/0{1,2}$/,""):"",rws:(Ae||[]).map(([hn,gt,te,ce,Bn,Kt])=>({p1:V(hn,gt),p2:V(te,ce),len:Bn,hard:Kt})),max:Math.max(0,...(Ae||[]).map(hn=>hn[4]))})}for(let[nt,ot,Ot,kt,jt]of k.n||[]){let ue=V(Ot,kt);Math.abs(ue.x)<=$&&Math.abs(ue.z)<=$&&Mu.push({id:nt,type:ot,fq:jt,...ue})}}Nl.sort((k,nt)=>"SWML".indexOf(k.type)-"SWML".indexOf(nt.type)),Ol="done",zr=""}function Fl(_){if(_&&qn!=="top"||_===Be)return;_&&Gp();let A=c(".credit.ap");A&&(A.hidden=!_||!t.airportsUrl),Be=_,h("v-atc").setAttribute("aria-pressed",String(_)),i.classList.toggle("atcon",_),Oi.hidden=!_,_?(Da=b,Hs("flat",!0)):(Hs(Da||"xa",!0),Da=null),c('[aria-label="Vertical scale"]').hidden=_,zr="",Yl=0,Ge.forEach(z=>{z.el.dataset.t=""})}h("v-atc").onclick=()=>Fl(!Be),h("v-orbit").onclick=()=>Ia("orbit"),h("v-house").onclick=()=>Ia("house"),h("v-top").onclick=()=>Ia("top"),h("x1").onclick=()=>Hs("x1"),h("xa").onclick=()=>Hs("xa"),h("x2a").onclick=()=>Hs("x2a");for(let _ of["contour","grid","cartoon"])h("s-"+_).onclick=()=>{Ce(_),Hr(!1)};let ns=c(".pop.styles");function Hr(_){if(ns.hidden=!_,h("style").setAttribute("aria-expanded",String(_)),h("style").setAttribute("aria-pressed",String(_)),!_)return;let A=i.getBoundingClientRect(),z=h("style").getBoundingClientRect();ns.style.bottom=A.bottom-z.top+6+"px",ns.style.left=Math.max(8,Math.min(z.left-A.left,A.width-ns.offsetWidth-8))+"px"}h("style").onclick=()=>{let _=ns.hidden;Gs(!1),Vr(!1),Hr(_)},i.addEventListener("keydown",_=>{_.key==="Escape"&&!ns.hidden&&(_.stopImmediatePropagation(),Hr(!1),h("style").focus())});let Gr=c(".pop"),Su=c(".wl"),Bl=c(".note"),zl=c("form.add"),kl=zl.querySelector("input"),is=[],Hl=null,Ua=!!t.focus;function Gl(_){Ua=_,ks(["fc-all","fc-hl"],_?"fc-hl":"fc-all"),Fr=0}function Vl(_){Lr=_,ks(["tg-on","tg-off"],_?"tg-on":"tg-off")}function wu(){let _=JSON.stringify(is);_!==Hl&&(Hl=_,Su.innerHTML=is.length?is.map((A,z)=>`<div class="w"><button class="wsel" data-i="${z}" title="${be(A.title||"")}"><b>${be(A.label)}</b> <span class="k">${be(A.sub||"")}</span></button>${A.fixed?'<span class="k fx">config</span>':`<button class="wx" data-i="${z}" aria-label="Stop watching ${be(A.label)}">\xD7</button>`}</div>`).join(""):'<div class="k">None.</div>')}function Vr(_){Gr.hidden=!_,h("t-labels").setAttribute("aria-expanded",String(_)),h("t-labels").setAttribute("aria-pressed",String(_)),_&&(Gr.style.bottom=i.clientHeight-c(".bot").offsetTop+8+"px",Bl.textContent="",wu())}zl.hidden=!t.watch?.canAdd,h("t-labels").onclick=()=>{Gs(!1),Hr(!1),Vr(Gr.hidden)},h("tg-on").onclick=()=>Vl(!0),h("tg-off").onclick=()=>Vl(!1),h("pop-close").onclick=()=>Vr(!1),h("fc-all").onclick=()=>Gl(!1),h("fc-hl").onclick=()=>Gl(!0);for(let _ of["keydown","keyup","keypress"])kl.addEventListener(_,A=>A.stopPropagation());if(zl.addEventListener("submit",_=>{_.preventDefault();let A=kl.value.trim().toUpperCase().replace(/[^A-Z0-9-]/g,"");!A||!t.watch?.canAdd||(t.watch.onAdd(A),kl.value="",Bl.textContent=`Sent ${A}. It shows in this list when Flightradar24 finds the flight. Nothing happens if it is not found.`)}),Su.addEventListener("click",_=>{let A=_.target.closest("button.wx"),z=_.target.closest("button.wsel");if(A){let B=is[+A.dataset.i];B&&t.watch?.onRemove&&(t.watch.onRemove(B.query),Bl.textContent=`Removing ${B.label}.`);return}if(z){let B=is[+z.dataset.i];B&&B.id!=null&&Ge.has(B.id)&&oi(B.id)}}),Vl(Lr),Gl(Ua),t.area){c(".grp.area").hidden=!1;for(let _ of["small","wide","far"]){if(!t.area[_])continue;let A=h("a-"+_);A.hidden=!1,A.textContent=`${me(t.area[_]/vl[t.distUnit])} ${t.distUnit}`,A.setAttribute("aria-pressed",String(t.area.current===_)),A.title=`Terrain radius ${me(t.area[_]/1e3)} km`,A.onclick=()=>{t.area.current!==_&&t.area.onChange(_)}}}H.addEventListener("start",()=>{H.autoRotate=!1}),U.addEventListener("wheel",_=>{qn==="house"&&(_.preventDefault(),q.fov=Math.min(75,Math.max(6,q.fov*(_.deltaY>0?1.1:.9))),q.updateProjectionMatrix())},{passive:!1});let Na=null;U.addEventListener("pointerdown",_=>{Na=[_.clientX,_.clientY],Gr.hidden||Vr(!1),ns.hidden||Hr(!1)});let Vp=[[".tl .sub","Summary","Aircraft count, watched count, aircraft inside the first ring, ground height at home, vertical scale."],[".status","Status","Data source and time of the last position fix. Red means a problem; the text says what."],[".ticker","Ticker","Nearest aircraft: distance and direction from home, altitude, angle above the horizon. Tap one to select it."],['[aria-label="View"]',"View","<b>Orbit</b> turns slowly around home until you touch it. <b>From home</b> looks around from above your house. <b>Top</b> is a map view."],['[data-b="v-atc"]',"ATC",'Only in Top view. A flat radar-style plan view with airports and navaids. See "ATC view" below.'],['[aria-label="Vertical scale"]',"Vertical scale","<b>\xD71</b> is true scale. The <b>middle</b> button is the auto scale: it stretches heights so low hills and high mountains look equally steep. Its value changes with the land in view. The <b>third</b> doubles it."],['[aria-label="Terrain style"]',"Terrain style","Shows the style in use. Opens a list: <b>Contour</b> lines, a wireframe <b>Grid</b>, or <b>Cartoon</b>, painted land and sea with toy aircraft."],[".grp.area","Area","Size of the terrain square. Each device keeps its own choice."],['[data-b="t-labels"]',"Traffic","Tags on or off, all aircraft or watched only, and the list of watched flights."],['[data-b="full"]',"Full screen","Fills the screen and hides the Home Assistant header and sidebar. Press it again, or Esc, to go back."],['[data-b="help"]',"Help","This key."]],Eu=`<h3>Aircraft</h3><ul>
        <li><code>BAW123</code><span>Callsign. Tap it, or the marker, for the data card.</span></li>
        <li><code>350\u2193 420</code><span>Altitude in hundreds of feet, climbing \u2191 or descending \u2193, ground speed in knots.</span></li>
        <li><span>Plane shape</span><span>Points along the track. Wide-body, jet, propeller and helicopter have their own shapes.</span></li>
        <li><span>Lines</span><span>The vertical line drops to the ground point. The short line ahead is one minute of travel.</span></li></ul>`,Au=`<h3>ATC view</h3><ul>
        <li><span>Plane shape</span><span>Aircraft, pointing along its track. The shape shows the type: wide-body, jet, propeller or helicopter. Dots behind it are its last positions; the line ahead is one minute of travel.</span></li>
        <li><code>SKW6052</code><span>Data block: callsign, then altitude in feet and ground speed in knots, then route (from &gt; to).</span></li>
        <li><span style="color:#5aa9ff">Blue airport</span><span>Has a control tower. <code>CT 124.0</code> is the tower frequency.</span></li>
        <li><span style="color:#d86fd6">Magenta airport</span><span>No tower. The number is the CTAF or UNICOM frequency.</span></li>
        <li><span>Runways</span><span>Drawn to scale. A circle marks airports with runways up to 8,069 ft. A dot or ring marks an airport without runway data.</span></li>
        <li><span style="color:#5aa9ff">Hexagon</span><span>VOR, with ident and frequency. A dotted circle is an NDB.</span></li>
        <li><span>Not for navigation</span><span>Airport data from OurAirports. It can be out of date.</span></li></ul>`,ss=c(".help"),Tu=c(".help .marks"),Wl=c(".help .key"),Xl=[];function Ru(){let _=i.getBoundingClientRect(),A="",z=null;Xl.forEach(([B],V)=>{let $=B.getBoundingClientRect(),k=$.left-_.left,nt=$.top-_.top,ot=3;A+=`<div class="box" style="left:${k-ot}px;top:${nt-ot}px;width:${$.width+ot*2}px;height:${$.height+ot*2}px"></div>`;let Ot=nt<90,kt=Ot?Math.min(_.width-20,k+$.width+6):Math.max(2,k-9),jt=Ot?nt+$.height/2-9:Math.max(2,nt-9);Ot&&(z&&Math.abs(jt-z[1])<20&&Math.abs(kt-z[0])<20&&(kt=z[0]+22),z=[kt,jt]),A+=`<div class="n" style="left:${kt}px;top:${jt}px">${V+1}</div>`}),Tu.innerHTML=A}function Gs(_){_&&(Vr(!1),Xl=Vp.map(([A,z,B])=>[c(A),z,B]).filter(([A])=>A&&!A.closest("[hidden]")&&A.getClientRects().length&&A.offsetWidth),Wl.innerHTML=`<header><h2>What's what</h2><button data-b="help-close">Close</button></header>
        <ol>${Xl.map(([,A,z],B)=>`<li><i>${B+1}</i><span><b>${A}.</b> ${z}</span></li>`).join("")}</ol>
        <h3>Settings</h3><p style="margin:0">Range rings, distance units, area sizes, place labels and the title are card settings. Edit the dashboard, open this card and change its YAML. <a href="https://github.com/Eastyuk/airspace-3d-card#configuration" target="_blank" rel="noopener">All options</a></p>
        ${Be?Au+Eu:Eu+Au}
        <h3>Move the view</h3><ul>
        <li><span>Drag</span><span>Turn the view.</span></li>
        <li><span>Wheel / pinch</span><span>Zoom.</span></li>
        <li><span>Right drag / 2 fingers</span><span>Move the view sideways.</span></li></ul>
`,Wl.querySelector('[data-b="help-close"]').onclick=()=>Gs(!1)),ss.hidden=!_,h("help").setAttribute("aria-pressed",String(_)),h("help").setAttribute("aria-expanded",String(_)),_?Ru():Tu.innerHTML=""}h("help").onclick=()=>Gs(ss.hidden);let Oa=()=>document.fullscreenElement||document.webkitFullscreenElement,Fa=!1;function Ba(_){i.classList.toggle("full",_),h("full").setAttribute("aria-pressed",String(_)),h("full").textContent=_?"Exit full":"Full",za()}h("full").onclick=()=>{let _=!i.classList.contains("full");Ba(_);try{_?(i.requestFullscreen||i.webkitRequestFullscreen)?.call(i)?.catch?.(()=>{}):Oa()&&(document.exitFullscreen||document.webkitExitFullscreen).call(document)?.catch?.(()=>{})}catch{}};let Cu=()=>{Oa()?Fa=!0:Fa&&(Fa=!1,i.classList.contains("full")&&Ba(!1))};for(let _ of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(_,Cu);i.addEventListener("keydown",_=>{_.key==="Escape"&&ss.hidden&&i.classList.contains("full")&&!Oa()&&Ba(!1)}),ss.addEventListener("pointerdown",_=>{Wl.contains(_.target)||Gs(!1)}),i.addEventListener("keydown",_=>{_.key==="Escape"&&!ss.hidden&&Gs(!1)}),U.addEventListener("pointerup",_=>{if(!Na||Math.hypot(_.clientX-Na[0],_.clientY-Na[1])>6)return;let A=U.getBoundingClientRect(),z=_.clientX-A.left,B=_.clientY-A.top,V=null,$=26,k=new I,nt=A.width,ot=A.height;for(let kt of Ge.values()){if(!kt.vis||(k.copy(kt.vis).project(q),k.z>1))continue;let jt=Math.hypot((k.x+1)/2*nt-z,(1-k.y)/2*ot-B);jt<$&&($=jt,V=kt.id)}let Ot=null;if($t()&&!Be)for(let kt of Ns){if(k.set(kt.x,kt.y,kt.z).project(q),k.z>1)continue;let jt=Math.hypot((k.x+1)/2*nt-z,(1-k.y)/2*ot-B);jt<$&&!ql(kt.x,kt.y+30,kt.z)&&($=jt,Ot=kt.s)}Ot?Bt(Ot):oi(V)});let Vs=new I,Tn=1,yn=1;function Wr(_,A,z){return Vs.set(_,A,z).project(q),{sx:(Vs.x+1)/2*Tn,sy:(1-Vs.y)/2*yn,ok:Vs.z<1&&Math.abs(Vs.x)<1.2&&Math.abs(Vs.y)<1.2}}function Xr(_,A,z,B){let V=Wr(A,z,B);return V.ok?(_.style.display="",_.style.transform=`translate(${V.sx.toFixed(1)}px, ${V.sy.toFixed(1)}px) `+(_.classList.contains("lbl")?"translate(10px,-50%)":"translate(-50%,-110%)"),V):(_.style.display="none",V)}function ql(_,A,z){let B=q.position,V=48;for(let $=1;$<V;$++){let k=$/V,nt=B.x+(_-B.x)*k,ot=B.y+(A-B.y)*k,Ot=B.z+(z-B.z)*k;if(p(nt,Ot)*P>ot+5)return!0}return!1}function za(){Tn=Math.max(1,U.clientWidth),yn=Math.max(1,U.clientHeight),F.setSize(Tn,yn,!1),q.aspect=Tn/yn,q.updateProjectionMatrix(),eu.forEach(_=>_.resolution.set(Tn,yn)),Yt.forEach(_=>_.resolution.set(Tn,yn)),i.classList.toggle("narrow",Tn<640),ss&&!ss.hidden&&Ru()}let Wp=c(".sub"),ka=Ie[0],Yl=0,Pu=0,Lu=0,Iu=0,Ws=0,Ha=0;function Du(){let _=Date.now(),A=performance.now();yi==="demo"&&Fp(_);let z=0,B=0,V=0,$=null,k=0,nt=0,ot=0,Ot=0,kt=2*Math.tan(q.fov*Math.PI/360)/yn;Be||q.getWorldDirection(Ir);let jt=A-Pu>250;jt&&(Pu=A);let ue=A-Lu>5e3;ue&&(Lu=A);let _e=A-Fr>1e3,ze=[];_e&&(Fr=A);let Ae=Ua&&Ha>0,Pe=Be?[]:null,vn=$t()&&!Be,li=vn&&Ui,Rn=620*we;if(vn){if(zt.fleet.begin(),ne.visible){let gt=kt*Math.max(1,Ni.copy(mu.set(0,ge(),0)).sub(q.position).dot(Ir));zt.fleet.add("house",mu,Math.PI*.3,0,gt,1,Up),Rn=28*gt}re(_,A,kt,jt)}if(_e||!kr.y2){let gt=c(".tl").getBoundingClientRect(),te=i.getBoundingClientRect();kr={x1:gt.left-te.left,x2:gt.right-te.left+8,y2:gt.bottom-te.top+6}}for(let gt of Ge.values()){if(z>=Di)break;let te=Cl(gt,_),ce=p(te.x,te.z)*P,Bn=gt.onGround?ce+20:Math.max(ce+20,wn(te.altFt*qe)),Kt=new I(te.x,Bn,te.z);if(gt.blendFrom){let Ue=Math.min(1,(A-gt.blendStart)/1500);Kt=gt.blendFrom.clone().lerp(Kt,Ue),Ue>=1&&(gt.blendFrom=null)}gt.vis=Kt;let ke=gt.id===En,Fi=!gt.demo&&te.dt>=90,Wa=Math.hypot(te.x,te.z);if(ka&&Wa<=ka.r&&V++,gt.hl&&(k<Dr&&ou.set([Kt.x,Kt.y,Kt.z],k*3),k++),Ae&&!gt.hl&&!ke){gt.vis=null,gt.el.style.display="none";continue}_e&&(!gt.onGround||gt.hl)&&ze.push([Wa,gt,te]),jh.set([Kt.x,Kt.y,Kt.z],z*3);let Yn=ke?fu:gt.hl?C:Fi?$t()?Dp:Pp:$t()?pu:du;Kh.set([Yn.r,Yn.g,Yn.b],z*3);let zn=gt.trk*Math.PI/180,Ve=gt.gs*gp*60;if(li){let Ue=Ni.copy(Kt).sub(q.position).dot(Ir);Ue>0&&zt.fleet.add(gt.kind,Kt,zn,gt.onGround||!Ve?0:(wn((te.altFt+gt.vs)*qe)-wn(te.altFt*qe))/Ve,Ue*kt,gt.onGround?.6:ke?1.3:1,Yn)}else if(Ui&&!Be){let Ue=Ni.copy(Kt).sub(q.position).dot(Ir);if(Ue>0){let $n=qh[gt.kind]||qh.jet,Ze=(Is[gt.kind]||Is.jet).px*(gt.onGround?.6:ke?1.2:1)*Ue*kt/2,un=Math.sin(zn),Zn=0,kn=-Math.cos(zn),en=0,Xs=1,rs=0,$l=Ni.length()||1,Ou=-Ni.x/$l,Fu=-Ni.y/$l,Bu=-Ni.z/$l,Qp=Fu<0?-1:1,zu=Math.abs(Fu),Zl=Math.hypot(Ou,Bu);if(zu<.5&&Zl>1e-6){let as=Math.asin(.5)-Math.asin(zu),Yr=Math.cos(as),qs=Math.sin(as);en=Ou/Zl*qs,Xs=Qp*Yr,rs=Bu/Zl*qs;let Jl=un*en+kn*rs;un-=Jl*en,Zn=-Jl*Xs,kn-=Jl*rs;let jl=Math.hypot(un,Zn,kn)||1;un/=jl,Zn/=jl,kn/=jl}let tm=Xs*kn-rs*Zn,em=rs*un-en*kn,nm=en*Zn-Xs*un;for(let as=0;as<$n.length;as+=2,Ot+=3){let Yr=$n[as]*Ze,qs=$n[as+1]*Ze;Ta[Ot]=Kt.x+Yr*un+qs*tm,Ta[Ot+1]=Kt.y+Yr*Zn+qs*em,Ta[Ot+2]=Kt.z+Yr*kn+qs*nm,Ra[Ot]=Yn.r,Ra[Ot+1]=Yn.g,Ra[Ot+2]=Yn.b}}}let qr=[[Kt.x,Kt.y,Kt.z,Kt.x,ce,Kt.z,gt.hl?X:$t()?Ip:Lp],[Kt.x,Kt.y,Kt.z,Kt.x+Math.sin(zn)*Ve,Kt.y+(gt.onGround?0:wn((te.altFt+gt.vs)*qe)-wn(te.altFt*qe)),Kt.z-Math.cos(zn)*Ve,ke?fu:gt.hl?C:$t()?pu:du]];for(let[Ue,$n,Ze,un,Zn,kn,en]of qr)Qh.set([Ue,$n,Ze,un,Zn,kn],B*3),tu.set([en.r,en.g,en.b,en.r,en.g,en.b],B*3),B+=2;if(ue&&gt.demo&&(gt.hist.push({x:te.x,z:te.z,altFt:te.altFt,g:gt.onGround}),gt.hist.length>360&&gt.hist.shift()),ke&&($={a:gt,s:te,p:Kt,r:zn,lead:Ve}),Pe&&Pe.push({a:gt,s:te,r:zn,lead:Ve,sel:ke,stale:Fi}),gt.hl&&_e&&nt<Dr){let Ue=null,$n=gt.hist.slice(-(ru-1)).map(Ze=>{let un=p(Ze.x,Ze.z)*P;return[Ze.x,Ze.g?un+20:Math.max(un+20,wn(Ze.altFt*qe)),Ze.z]});$n.push([Kt.x,Kt.y,Kt.z]);for(let Ze of $n)Ue&&(au.set([Ue[0],Ue[1],Ue[2],Ze[0],Ze[1],Ze[2]],ot*3),ot+=2),Ue=Ze;nt++}if(Lr&&!gt.onGround||ke||gt.hl){let Ue=gt.onGround?"GND":String(Math.round(te.altFt/100)).padStart(3,"0"),$n=gt.vs>300?"\u2191":gt.vs<-300?"\u2193":" ",Ze=gt.raw||{},un=Be?[Ze.airport_origin_code_iata,Ze.airport_destination_code_iata].filter(Boolean).join(" > "):"",Zn=gt.onGround?"GND":`${me(Math.round(te.altFt/100)*100)} ft`,kn=Be?`A|${gt.cs}|${Zn}|${Math.round(gt.gs)}|${un}`:`${gt.cs}|${Ue}${$n} ${Math.round(gt.gs)}`;gt.el.dataset.t!==kn&&(gt.el.dataset.t=kn,gt.el.innerHTML=Be?`${be(gt.cs)}<br><span class="alt">${Zn} ${Math.round(gt.gs)} kt</span>${un?`<br><span class="rt">${be(un)}</span>`:""}`:`${be(gt.cs)}<br><span class="alt">${Ue}${$n} ${Math.round(gt.gs)}</span>`,gt.el.setAttribute("aria-label",`${gt.cs}, ${Math.round(te.altFt)} feet, ${Math.round(gt.gs)} knots`)),gt.el.classList.toggle("sel",ke),gt.el.classList.toggle("stale",Fi),gt.el.classList.toggle("hl",gt.hl),jt&&gt.el.classList.toggle("masked",!Be&&ql(Kt.x,Kt.y,Kt.z));let en=Xr(gt.el,Kt.x,Kt.y,Kt.z);if(en.ok){let Xs=Be?130:70,rs=(Be?3:2)*13;gt.el.classList.toggle("under",!ke&&en.sx+10<kr.x2&&en.sy-rs/2<kr.y2&&en.sx+10+Xs>kr.x1)}}else gt.el.style.display="none";z++}if(_e&&(Ll>0&&Hp(ze),Ur.setDrawRange(0,ot),Ur.attributes.position.needsUpdate=!0,Ha=k),Nr.setDrawRange(0,Math.min(k,Dr)),Nr.attributes.position.needsUpdate=!0,k){let gt=R?.4:A%1700/1700;Al.size=18+24*gt,Al.opacity=R?.7:.9*Math.pow(1-gt,1.4)}if(vn&&zt.fleet.end(),Ui&&(es.setDrawRange(0,Ot/3),es.attributes.position.needsUpdate=!0,es.attributes.color.needsUpdate=!0),Fs.setDrawRange(0,z),Fs.attributes.position.needsUpdate=!0,Fs.attributes.color.needsUpdate=!0,Bs.setDrawRange(0,B),Bs.attributes.position.needsUpdate=!0,Bs.attributes.color.needsUpdate=!0,$){let{a:gt,s:te,p:ce,r:Bn,lead:Kt}=$,ke=R?1:.5+.5*Math.sin(A/1e3*Math.PI*2*1.1);Pa.attributes.position.array.set([ce.x,ce.y,ce.z]),Pa.attributes.position.needsUpdate=!0,wl.size=R?34:28+12*ke,wl.opacity=R?1:.45+.55*ke,zs.visible=!0;let Fi=gt.id+"|"+gt.t0+"|"+P;if(Fi!==Rl||A-uu>2e3){Rl=Fi,uu=A;let Wa=gt.trail.filter(Ve=>Math.hypot(Ve.x,Ve.z)<r*3).slice(-80);Tl(nu,Cp([...Wa,{x:te.x,z:te.z}]));let Yn=[],zn=0;for(let Ve of gt.hist){let qr=p(Ve.x,Ve.z)*P,Ue=Ve.g?qr+20:Math.max(qr+20,wn(Ve.altFt*qe));Yn.push(Ve.x,Ue,Ve.z),hu.set([Ve.x,Ue,Ve.z,Ve.x,qr+50,Ve.z],zn*3),zn+=2}Yn.push(ce.x,ce.y,ce.z),Tl(iu,Yn),La.setDrawRange(0,zn),La.attributes.position.needsUpdate=!0,Or.visible=zn>0}Tl(su,[ce.x,ce.y,ce.z,ce.x+Math.sin(Bn)*Kt,ce.y+(gt.onGround?0:wn((te.altFt+gt.vs)*qe)-wn(te.altFt*qe)),ce.z-Math.cos(Bn)*Kt])}else zs.visible&&(zs.visible=nu.visible=iu.visible=su.visible=Or.visible=!1,Rl="");ts.forEach((gt,te)=>Xr(Pr[te],gt.x,p(gt.x,gt.z)*P+120,gt.z)),Xr(pn,0,ge()+Rn,vn&&qn==="top"?-Rn*.75:0),Ie.forEach((gt,te)=>Xr(Os[te],0,p(0,-gt.r)*P+60,-gt.r));let hn=q.position.distanceTo(H.target);qn==="house"?(j.fog.near=r*.5,j.fog.far=r*3):(j.fog.near=hn*.7,j.fog.far=hn*2.6+r),$t()&&zt.update(R?0:A/1e3%3600,qn==="house"?r*.3:hn,qn==="house"?r*2.2:hn*3+r),A-Yl>1e3&&(Yl=A,Wp.textContent=`${Ge.size} aircraft${Ha?` \xB7 ${Ha} watched${Ae?" only shown":""}`:""}${ka?` \xB7 ${V} within ${ka.t.toLowerCase()}`:""}${vn&&Li?` \xB7 ${Li} ship${Li===1?"":"s"}`:""} \xB7 home ${me(d/qe)} ft \xB7 ${qn==="house"?`eye +${me(Ul/qe)} ft \xB7 scroll to zoom`:Be?"ATC plan view":"vert \xD7"+me(P,P%1?1:0)}`),A-Iu>1e3&&(Iu=A,Dl(!1)),H.update(),Be?Kp(Pe,A):F.render(j,q)}let Oi=c(".atc"),Xp=Oi.getContext("2d"),Ga=document.createElement("canvas"),qp=Ga.getContext("2d"),Yp=_=>"#"+new Gt(_).getHexString(),$p=Ie.map(_=>Yp(_.c)),Uu="#"+C.getHexString(),ve=null;function Zp(){let _=Wr(0,0,0),A=Wr(1e3,0,0),z=Wr(0,0,1e3),B=(A.sx-_.sx)/1e3,V=(A.sy-_.sy)/1e3,$=(z.sx-_.sx)/1e3,k=(z.sy-_.sy)/1e3;return{f:(nt,ot)=>[_.sx+B*nt+$*ot,_.sy+V*nt+k*ot],k:Math.hypot(B,V),cx:_.sx,cy:_.sy}}function Jp(_){let A=qp;Ga.width=Oi.width,Ga.height=Oi.height,A.setTransform(_,0,0,_,0,0),A.fillStyle="#071012",A.fillRect(0,0,Tn,yn);let z=ve.f;A.lineWidth=1,A.strokeStyle="rgba(39,149,138,.32)",A.beginPath();for(let V=0;V<qt.length;V+=2)if(pt[V]&&qt[V]!==2){let[$,k]=z(Pt[V*3],Pt[V*3+2]),[nt,ot]=z(Pt[V*3+3],Pt[V*3+5]);A.moveTo($,k),A.lineTo(nt,ot)}A.stroke(),A.lineWidth=1.3,A.strokeStyle="rgba(110,190,255,.85)",A.beginPath();for(let V=0;V<qt.length;V+=2)if(qt[V]===2){let[$,k]=z(Pt[V*3],Pt[V*3+2]),[nt,ot]=z(Pt[V*3+3],Pt[V*3+5]);A.moveTo($,k),A.lineTo(nt,ot)}A.stroke(),Ie.forEach((V,$)=>{A.strokeStyle=$p[$],A.globalAlpha=.7,A.lineWidth=1,A.beginPath(),A.arc(ve.cx,ve.cy,V.r*ve.k,0,Math.PI*2),A.stroke()}),A.globalAlpha=1;let B=Ie.length?Ie[Ie.length-1].r*ve.k:Math.min(Tn,yn)*.4;A.strokeStyle="rgba(95,227,207,.55)",A.lineWidth=1,A.beginPath();for(let V=0;V<360;V+=10){let $=V*w,k=V%30?6:12,nt=Math.sin($),ot=-Math.cos($);A.moveTo(ve.cx+nt*B,ve.cy+ot*B),A.lineTo(ve.cx+nt*(B+k),ve.cy+ot*(B+k))}A.stroke(),A.fillStyle="rgba(191,238,230,.85)",A.font="600 12px "+getComputedStyle(i).getPropertyValue("--a3d-font-data"),A.textAlign="center",A.textBaseline="middle",[["N",0],["E",90],["S",180],["W",270]].forEach(([V,$])=>{let k=B+($?22:38);A.fillText(V,ve.cx+Math.sin($*w)*k,ve.cy-Math.cos($*w)*k)}),jp(A,z),A.strokeStyle="rgba(191,238,230,.7)",A.lineWidth=1,A.beginPath(),ts.forEach(V=>{let[$,k]=z(V.x,V.z);A.moveTo($-4,k),A.lineTo($+4,k),A.moveTo($,k-4),A.lineTo($,k+4)}),A.stroke(),A.strokeStyle="#eafff9",A.lineWidth=1.5,A.beginPath(),A.moveTo(ve.cx,ve.cy-7),A.lineTo(ve.cx+7,ve.cy),A.lineTo(ve.cx,ve.cy+7),A.lineTo(ve.cx-7,ve.cy),A.closePath(),A.stroke()}function jp(_,A){let z=ve.k,B=z*1e3,V=getComputedStyle(i).getPropertyValue("--a3d-font-data");_.textAlign="left",_.textBaseline="top";for(let $ of Mu){let[k,nt]=A($.x,$.z);if(!(k<-20||nt<-20||k>Tn+20||nt>yn+20)){if(_.strokeStyle="rgba(90,169,255,.9)",_.lineWidth=1.2,_.beginPath(),$.type.startsWith("NDB"))_.setLineDash([1.5,2]),_.arc(k,nt,6,0,Math.PI*2),_.stroke(),_.setLineDash([]);else{for(let ot=0;ot<=6;ot++){let Ot=ot*Math.PI/3;ot?_.lineTo(k+6*Math.cos(Ot),nt+6*Math.sin(Ot)):_.moveTo(k+6,nt)}_.stroke(),_.beginPath(),_.arc(k,nt,1.2,0,Math.PI*2),_.stroke()}B>6&&(_.fillStyle="rgba(90,169,255,.9)",_.font="10px "+V,_.fillText($.id+(B>14&&$.fq?" "+$.fq:""),k+8,nt-4))}}for(let $ of Nl){let k=$.type==="L"||$.type==="M";if(!k&&B<3)continue;let[nt,ot]=A($.x,$.z);if(nt<-40||ot<-40||nt>Tn+40||ot>yn+40)continue;let Ot=$.twr?"#5aa9ff":"#d86fd6";_.strokeStyle=Ot,_.fillStyle=Ot;let kt=$.max*qe*z/2,jt=4.5;if($.rws.length&&kt>5){_.lineWidth=Math.max(2,Math.min(5,45*z)),_.lineCap="butt",_.beginPath();for(let _e of $.rws){let[ze,Ae]=A(_e.p1.x,_e.p1.z),[Pe,vn]=A(_e.p2.x,_e.p2.z);_.moveTo(ze,Ae),_.lineTo(Pe,vn)}_.stroke(),$.max<=8069?(jt=kt+4,_.lineWidth=1.4,_.beginPath(),_.arc(nt,ot,jt,0,Math.PI*2),_.stroke()):jt=kt}else _.lineWidth=1.5,_.beginPath(),_.arc(nt,ot,jt,0,Math.PI*2),$.rws.some(_e=>_e.hard)?_.fill():_.stroke();let ue=$.id||(B>14?$.nm:"");ue&&(k||B>8)&&(_.font=(k?"600 11px ":"10px ")+V,_.fillText(ue,nt+jt*.75+3,ot+jt*.75),$.fq&&(k?B>5:B>14)&&(_.font="10px "+V,_.fillText(($.twr?"CT ":"")+$.fq,nt+jt*.75+3,ot+jt*.75+12)))}}function Kp(_,A){let z=Math.min(devicePixelRatio,2),B=Math.round(Tn*z),V=Math.round(yn*z);(Oi.width!==B||Oi.height!==V)&&(Oi.width=B,Oi.height=V,zr=""),ve=Zp();let $=[ve.cx,ve.cy,ve.k*1e4].map(Math.round).join("|")+"|"+B+"x"+V;$!==zr&&(zr=$,Jp(z));let k=Xp;k.setTransform(1,0,0,1,0,0),k.drawImage(Ga,0,0),k.setTransform(z,0,0,z,0,0);let nt=R?.4:A%1700/1700;for(let{a:ot,s:Ot,r:kt,lead:jt,sel:ue,stale:_e}of _){let ze=ue?"#eafff9":ot.hl?Uu:_e?"#7a6a4f":"#ffb547",[Ae,Pe]=ve.f(Ot.x,Ot.z);if(Ae<-50||Pe<-50||Ae>Tn+50||Pe>yn+50)continue;if(ot.onGround&&!ue&&!ot.hl){k.fillStyle="rgba(255,181,71,.45)",k.fillRect(Ae-1.5,Pe-1.5,3,3);continue}k.fillStyle=ze;let vn=ot.hist.slice(-8);vn.forEach((ce,Bn)=>{let[Kt,ke]=ve.f(ce.x,ce.z);k.globalAlpha=.25+.6*(Bn+1)/vn.length,k.fillRect(Kt-1.2,ke-1.2,2.4,2.4)}),k.globalAlpha=1,ue&&ot.trail?.length&&(k.strokeStyle="rgba(234,255,249,.45)",k.lineWidth=1,k.beginPath(),ot.trail.slice(-80).forEach((ce,Bn)=>{let[Kt,ke]=ve.f(ce.x,ce.z);Bn?k.lineTo(Kt,ke):k.moveTo(Kt,ke)}),k.lineTo(Ae,Pe),k.stroke());let[li,Rn]=ve.f(Ot.x+Math.sin(kt)*jt,Ot.z-Math.cos(kt)*jt);k.strokeStyle=ze,k.lineWidth=1.2,k.beginPath(),k.moveTo(Ae,Pe),k.lineTo(li,Rn),k.stroke();let[hn,gt]=ve.f(Ot.x+Math.sin(kt)*1e3,Ot.z-Math.cos(kt)*1e3),te=Math.atan2(gt-Pe,hn-Ae);if(k.save(),k.translate(Ae,Pe),k.rotate(te),Ui){let ce=(Is[ot.kind]||Is.jet).px*.42;k.fillStyle=ze,k.beginPath();for(let Bn of Xh[ot.kind]||Xh.jet)Bn.forEach(([Kt,ke],Fi)=>Fi?k.lineTo(Kt*ce,ke*ce):k.moveTo(Kt*ce,ke*ce)),k.closePath();k.fill()}else k.lineWidth=1.6,k.beginPath(),k.moveTo(7,0),k.lineTo(-5,-5),k.lineTo(-5,5),k.closePath(),k.stroke();k.restore(),ot.hl&&(k.strokeStyle=Uu,k.globalAlpha=R?.7:.9*Math.pow(1-nt,1.4),k.beginPath(),k.arc(Ae,Pe,9+12*nt,0,Math.PI*2),k.stroke(),k.globalAlpha=1),ue&&(k.strokeStyle="#eafff9",k.lineWidth=1,k.strokeRect(Ae-10,Pe-10,20,20))}}function Nu(){Du(),Ws=requestAnimationFrame(Nu)}za(),i.classList.contains("full")&&(Fa=!!Oa(),Ba(!0)),Ce(t.terrainStyle);let Va=_=>"\xD7"+me(_,_%1?1:0);return h("xa").textContent=Va(x.xa),h("x2a").textContent=Va(x.x2a),h("xa").title=`Auto: ${Va(x.xa)} for the land in view`,h("x2a").title=`Twice auto: ${Va(x.x2a)}`,ks(["x1","xa","x2a"],b),Ia(t.view,t.rotate),t.atc&&t.view==="top"&&Fl(!0),{live:kp,startDemo:Op,setShips:J,setStatus:Pl,resize:za,frame:Du,get source(){return yi},setWatch(_){is=Array.isArray(_)?_:[],Gr.hidden?Hl=null:wu()},getState(){return{view:qn,vmode:Be?Da:b,atc:Be,exaggeration:P,terrainStyle:Ds,showTags:Lr,focus:Ua,selectId:En,rotating:H.autoRotate}},start(){Ws||(za(),Ws=requestAnimationFrame(Nu))},stop(){Ws&&cancelAnimationFrame(Ws),Ws=0},dispose(){wa=!0;for(let _ of["fullscreenchange","webkitfullscreenchange"])document.removeEventListener(_,Cu);this.stop(),H.dispose(),F.dispose(),F.forceContextLoss?.(),j.traverse(_=>{_.geometry?.dispose?.(),_.material?.dispose?.(),_.material?.map?.dispose?.()})},info:{homeElev:d,maxElev:f,minElev:g,n,contourFt:ht,indexEvery:Ct,exag:P,autoExag:E,segs:qt.length/2}}}var pb="https://cdn.jsdelivr.net/gh/Eastyuk/airspace-3d-card@data/airports/{tile}.json",mb="0.3.0",wp={mi:1609.344,km:1e3,nm:1852},Ep="airspace-3d-card.area",Zh=i=>String(i??"").toUpperCase().replace(/[^A-Z0-9]/g,""),bl=i=>i===!1?!1:typeof i=="string"&&i.trim()?i.trim():void 0,gb=[{c:"#ffb547",o:.55},{c:"#5fe3cf",o:.35},{c:"#5fe3cf",o:.28}],Jh=class extends HTMLElement{static getStubConfig(){return{entity:"sensor.flightradar24_current_in_area"}}static getConfigElement(){}setConfig(t){if(!t)throw new Error("Invalid configuration");let e=t.ring_unit||"mi";if(!wp[e])throw new Error("ring_unit must be mi, km or nm");let n={entity:t.entity||"sensor.flightradar24_current_in_area",title:t.title??"Airspace",latitude:t.latitude,longitude:t.longitude,radius_km:Math.min(80,Math.max(5,+t.radius_km||24)),radius_wide_km:t.radius_wide_km===!1||t.radius_wide_km===0?0:Math.min(80,Math.max(5,+t.radius_wide_km||40)),radius_far_km:+t.radius_far_km>0?Math.min(80,Math.max(5,+t.radius_far_km)):0,grid_m:Math.min(1e3,Math.max(50,+t.grid_m||200)),height:t.height,rings:Array.isArray(t.rings)?t.rings.map(Number).filter(r=>r>0):[3,5,10],ring_unit:e,places:Array.isArray(t.places)?t.places.filter(r=>r&&r.name&&isFinite(+r.lat)&&isFinite(+r.lon)):[],home_label:t.home_label??"Home",exaggeration:+t.exaggeration>=1&&+t.exaggeration<=20?+t.exaggeration:0,terrain_style:["grid","cartoon"].includes(t.terrain_style)?t.terrain_style:"contour",aircraft_icons:t.aircraft_icons!==!1,water_map:t.water_map!==!1,ships_entity:bl(t.ships_entity),view:["orbit","top","house"].includes(t.view)?t.view:"orbit",auto_rotate:t.auto_rotate!==!1,eye_height_ft:+t.eye_height_ft||400,contour_interval_ft:+t.contour_interval_ft||0,contour_index_every:Math.max(0,+t.contour_index_every||0),terrain_url:t.terrain_url||xl,terrain_zoom:+t.terrain_zoom||void 0,ticker:t.ticker===!1?0:Math.min(20,Math.max(0,t.ticker===void 0||t.ticker===!0?5:+t.ticker||0)),highlight:(Array.isArray(t.highlight)?t.highlight:typeof t.highlight=="string"||typeof t.highlight=="number"?String(t.highlight).split(","):[]).map(Zh).filter(Boolean).slice(0,50),highlight_color:typeof t.highlight_color=="string"&&/^(#[0-9a-fA-F]{3,8}|[a-zA-Z]{3,20})$/.test(t.highlight_color.trim())?t.highlight_color.trim():"",highlight_entity:bl(t.highlight_entity),track_entity:bl(t.track_entity),untrack_entity:bl(t.untrack_entity),airports:t.airports!==!1,airports_url:typeof t.airports_url=="string"&&t.airports_url.includes("{tile}")?t.airports_url:pb,demo:!!t.demo},s=this._cfg;this._cfg=n,s&&JSON.stringify(s)!==JSON.stringify(n)?this._rebuild():this._applyHeight()}set hass(t){if(this._hass=t,this._sc)return this._feed();if(this._building)return;let e=`${t?.config?.latitude},${t?.config?.longitude}`;this._failed&&this._failed===e||this._build()}get hass(){return this._hass}set isPanel(t){this._panel=!!t,this._applyHeight()}set layout(t){t==="panel"&&(this._panel=!0),this._grid=t==="grid",this.toggleAttribute("grid",this._grid),this._applyHeight()}getCardSize(){return 8}getGridOptions(){return{columns:"full",rows:8,min_rows:5}}connectedCallback(){this.shadowRoot||(this.attachShadow({mode:"open"}).innerHTML=`<style>${Mp}</style><ha-card class="wrap">${$h}</ha-card>`,this._wrap=this.shadowRoot.querySelector(".wrap")),this._applyHeight(),this._ro||(this._ro=new ResizeObserver(()=>this._sc?.resize())),this._ro.observe(this._wrap),this._io||(this._io=new IntersectionObserver(t=>{this._visible=t.some(e=>e.isIntersecting),this._run()})),this._io.observe(this),this._vis||(this._vis=()=>this._run()),document.addEventListener("visibilitychange",this._vis),this._connected=!0,clearTimeout(this._kill);for(let t=this;t;t=t.parentNode||t.host)if(t.localName==="hui-panel-view"){this._panel=!0;break}this._applyHeight(),this._hass&&!this._sc&&!this._building&&this._build(),this._run()}disconnectedCallback(){this._connected=!1,this._ro?.disconnect(),this._io?.disconnect(),document.removeEventListener("visibilitychange",this._vis),this._sc?.stop(),this._kill=setTimeout(()=>{this._connected||this._teardown()},3e3)}_teardown(){this._failed=null,this._gen=(this._gen||0)+1,this._sc?.dispose(),this._sc=null,this._building=!1,this._stamp=""}_ents(){let t=this._cfg,e=this._hass?.states||{},n=/^sensor\.(.+)_current_in_area$/.exec(t.entity),s=n?n[1]:null,r=(o,a)=>o===!1?null:o||(a&&e[a]?a:null);return{hl:r(t.highlight_entity,s&&`sensor.${s}_additional_tracked`),add:r(t.track_entity,s&&`text.${s}_add_to_track`),del:r(t.untrack_entity,s&&`text.${s}_remove_from_track`)}}_setText(t,e){try{return this._hass.callService("text","set_value",{entity_id:t,value:e})}catch(n){console.warn("airspace-3d-card:",n)}}_hasArea(){let t=this._cfg;return!!t&&t.radius_wide_km>t.radius_km}_sizes(){let t=this._cfg,e={small:t.radius_km};return this._hasArea()&&(e.wide=t.radius_wide_km,t.radius_far_km>t.radius_wide_km&&(e.far=t.radius_far_km)),e}_area(){if(!this._hasArea())return"small";let t=null;try{t=localStorage.getItem(Ep)}catch{}return t&&this._sizes()[t]?t:window.innerWidth>=800?"wide":"small"}_setArea(t){try{localStorage.setItem(Ep,t)}catch{}this._keep=this._sc?.getState?.()||null,this._rebuild()}_run(){!this._sc||window.__A3D_TEST||(this._connected&&this._visible!==!1&&!document.hidden?this._sc.start():this._sc.stop())}_applyHeight(){if(!this._wrap||!this._cfg)return;let t=this._cfg.height||(this._grid?"100%":this._panel?"calc(100vh - var(--header-height, 56px) - env(safe-area-inset-top, 0px))":"");t?this._wrap.style.setProperty("--a3d-height",t):this._wrap.style.removeProperty("--a3d-height"),this._wrap.classList.toggle("panel",!!this._panel)}_status(t,e){let n=this.shadowRoot?.querySelector(".status");n&&(n.dataset.state=t,n.querySelector(".status-text").textContent=e)}async _build(){if(!this._cfg||!this._hass||!this.shadowRoot)return;this._building=!0;let t=this._cfg,e=this._gen=(this._gen||0)+1,n=this._hass.config||{},s=`${n.latitude},${n.longitude}`,r=t.latitude!==void 0&&t.longitude!==void 0&&t.latitude!==null&&t.longitude!==null&&isFinite(+t.latitude)&&isFinite(+t.longitude),o=r?+t.latitude:+n.latitude,a=r?+t.longitude:+n.longitude;this._wrap.innerHTML=$h,this.shadowRoot.querySelector("h1").textContent=t.title;let l=!r&&(n.latitude===void 0||n.latitude===null||n.longitude===void 0||n.longitude===null||o===0&&a===0);if(l||!isFinite(o)||!isFinite(a)||Math.abs(o)>85||Math.abs(a)>180){this._status("error",l?"Home location is not set in Home Assistant. Set it in Settings > System > General, or add latitude and longitude to the card.":"Location is not valid. Check latitude and longitude in the card."),this._failed=s,this._building=!1;return}this._failed=null;let c=this._area(),h=this._sizes(),u=h[c]*1e3,d=c==="far"?Math.round(t.grid_m*h.far/h.wide):t.grid_m,f=this._keep||{};this._keep=null;let g,y="";this._status("wait","Loading terrain");try{g=await lp({lat0:o,lon0:a,half:u,step:d,url:t.terrain_url,zoom:t.terrain_zoom,onProgress:(x,b)=>this._status("wait",`Loading terrain ${x}/${b}`)})}catch(x){g=cp(u,d),y="Terrain download failed ("+(x.message||x)+") \xB7 flat terrain"}if(e!==this._gen)return;let m=wp[t.ring_unit],p=t.rings.filter(x=>x*m<=u*1.05).slice(0,6).map((x,b)=>({r:x*m,t:`${x} ${t.ring_unit.toUpperCase()}`,...gb[Math.min(b,2)]}));try{bp(this._hass?.locale),this._sc=Sp(this._wrap,{...g,lat0:o,lon0:a,title:t.title,rings:p,places:t.places,homeLabel:t.home_label,exaggeration:t.exaggeration,vmode:f.vmode,terrainStyle:f.terrainStyle||t.terrain_style,view:f.view||t.view,autoRotate:t.auto_rotate,rotate:f.rotating,eyeHeightM:t.eye_height_ft*.3048,showTags:f.showTags,planes:t.aircraft_icons,waterMap:t.water_map,focus:f.focus,atc:f.atc,airportsUrl:t.airports?t.airports_url:null,selectId:f.selectId,viewHalf:(c==="far"?h.far*.6:t.radius_km)*1e3,area:this._hasArea()?{...Object.fromEntries(Object.entries(h).map(([x,b])=>[x,b*1e3])),current:c,onChange:x=>this._setArea(x)}:null,contourIntervalFt:t.contour_interval_ft,contourIndexEvery:t.contour_index_every,distUnit:t.ring_unit,ticker:t.ticker,highlightColor:t.highlight_color,watch:{canAdd:!t.demo&&!!this._ents().add,onAdd:x=>{let b=this._ents();b.add&&this._setText(b.add,x)},onRemove:x=>{let b=this._ents();b.del&&x&&this._setText(b.del,x)}},preserve:!!window.__A3D_TEST})}catch(x){this._status("error","WebGL failed: "+(x.message||x)),this._failed=s,this._building=!1;return}this._building=!1,this._stamp="",this._shipStamp="",this._note=y;let E=this.shadowRoot.querySelector(".credit:not(.ap)");E&&(E.hidden=!!g.flat||t.terrain_url!==xl),this._feed(),this._run()}_rebuild(){this._teardown(),this._hass&&this.shadowRoot&&this._build()}_feed(){let t=this._sc;if(!t)return;let e=this._cfg,n=e.ships_entity?this._hass?.states?.[e.ships_entity]:null;if(n&&n.last_updated!==this._shipStamp&&(this._shipStamp=n.last_updated,t.setShips(pp(n.attributes,Date.parse(n.last_updated)||Date.now()))),e.demo){t.source!=="demo"&&t.startDemo(this._note||"Demo traffic");return}let s=this._hass?.states?.[e.entity],r=s?.attributes?.flights;if(!s||!Array.isArray(r)){t.source!=="live"?t.startDemo((this._note?this._note+" \xB7 ":"")+(s?`${e.entity} has no flights attribute`:`${e.entity} not found`)+" \xB7 demo traffic"):t.setStatus("stale","Sensor unavailable \xB7 showing last fix");return}let o=this._ents(),a=o.hl?this._hass.states[o.hl]:null,l=Array.isArray(a?.attributes?.flights)?a.attributes.flights.filter(b=>b&&b.id!=null):[],c=s.last_updated+"|"+(a?.last_updated||"");if(c===this._stamp)return;this._stamp=c;let h=new Set(e.highlight),u=new Set(l.map(b=>b.id)),d=new Map,f=new Map,g=b=>{if(!h.size)return null;for(let P of[b.flight_number,b.callsign,b.aircraft_registration]){let R=Zh(P);if(R&&h.has(R))return R}return null},y=[];for(let b of r){if(!b||b.id==null)continue;let P=g(b);P&&f.set(P,b),d.set(b.id,b),y.push(P||u.has(b.id)?{...b,_hl:!0}:b)}let m=Date.parse(a?.last_updated)||Date.now();for(let b of l)d.has(b.id)||y.push({...b,_hl:!0,_t0:m});t.live(y,Date.parse(s.last_updated)||Date.now(),"Home Assistant");let p=Array.isArray(a?.attributes?.flights_recorded)?a.attributes.flights_recorded:l,E=new Map(l.map(b=>[b.id,b])),x=p.filter(b=>b).map(b=>{let P=E.get(b.id)||d.get(b.id),R=b.flight_number||P?.flight_number,C=b.callsign||P?.callsign,X=b.aircraft_registration||P?.aircraft_registration,M=d.has(b.id)?"in area":P?P.on_ground?"on ground":"outside area":"not flying now";return{id:b.id??null,label:R||C||X||b.tracked_query||"?",sub:[C&&C!==R?C:"",X,M].filter(Boolean).join(" \xB7 "),query:b.tracked_query||R||C||X,fixed:!1}});for(let b of h){let P=f.get(b);x.push({id:P?P.id:null,label:b,sub:P?[P.callsign&&Zh(P.callsign)!==b?P.callsign:"","in area"].filter(Boolean).join(" \xB7 "):"not in area",query:b,fixed:!0})}t.setWatch(x),this._note&&t.setStatus("error",this._note+" \xB7 traffic is live")}};customElements.get("airspace-3d-card")||(customElements.define("airspace-3d-card",Jh),window.customCards=window.customCards||[],window.customCards.push({type:"airspace-3d-card",name:"Airspace 3D Card",description:"Live aircraft over 3D vector terrain around your home",preview:!1,documentationURL:"https://github.com/Eastyuk/airspace-3d-card"}),console.info(`%c AIRSPACE-3D-CARD %c ${mb} `,"color:#071012;background:#5fe3cf;font-weight:700","color:#5fe3cf;background:#071012"));
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
