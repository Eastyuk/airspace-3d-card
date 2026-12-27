var Bh="160",Is={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ds={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Fm=0,ud=1,Bm=2;var Yf=1,zm=2,Ii=3,es=0,ln=1,wn=2;var Ki=0,Sr=1,No=2,dd=3,fd=4,km=5,ys=100,Hm=101,Gm=102,pd=103,md=104,Vm=200,Wm=201,Xm=202,qm=203,qc=204,Yc=205,Ym=206,$m=207,Zm=208,Jm=209,jm=210,Km=211,Qm=212,t0=213,e0=214,n0=0,i0=1,s0=2,Oo=3,r0=4,a0=5,o0=6,l0=7,$f=0,c0=1,h0=2,Qi=0,u0=1,d0=2,f0=3,p0=4,m0=5,g0=6;var Zf=300,Ar=301,Tr=302,$c=303,Zc=304,gl=306,Jc=1e3,ii=1001,jc=1002,an=1003,gd=1004;var fc=1005;var An=1006,x0=1007;var ga=1008;var ts=1009,_0=1010,v0=1011,zh=1012,Jf=1013,Ji=1014,ji=1015,xa=1016,jf=1017,Kf=1018,Ms=1020,y0=1021,si=1023,b0=1024,M0=1025,Ss=1026,Rr=1027,kh=1028,Qf=1029,S0=1030,tp=1031,ep=1033,pc=33776,mc=33777,gc=33778,xc=33779,xd=35840,_d=35841,vd=35842,yd=35843,np=36196,bd=37492,Md=37496,Sd=37808,wd=37809,Ed=37810,Ad=37811,Td=37812,Rd=37813,Cd=37814,Pd=37815,Ld=37816,Id=37817,Dd=37818,Ud=37819,Nd=37820,Od=37821,_c=36492,Fd=36494,Bd=36495,w0=36283,zd=36284,kd=36285,Hd=36286;var Fo=2300,Bo=2301,vc=2302,Gd=2400,Vd=2401,Wd=2402;var ip=3e3,ws=3001,E0=3200,A0=3201,T0=0,R0=1,Wn="",on="srgb",Ui="srgb-linear",Hh="display-p3",xl="display-p3-linear",zo="linear",Le="srgb",ko="rec709",Ho="p3";var nr=7680;var Xd=519,C0=512,P0=513,L0=514,sp=515,I0=516,D0=517,U0=518,N0=519,Kc=35044;var qd="300 es",Qc=1035,Di=2e3,Go=2001,_i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yd=1234567,ha=Math.PI/180,_a=180/Math.PI;function gi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[e&63|128]+xn[e>>8&255]+"-"+xn[e>>16&255]+xn[e>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function $e(i,t,e){return Math.max(t,Math.min(e,i))}function Gh(i,t){return(i%t+t)%t}function O0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function F0(i,t,e){return i!==t?(e-i)/(t-i):0}function ua(i,t,e){return(1-e)*i+e*t}function B0(i,t,e,n){return ua(i,t,1-Math.exp(-e*n))}function z0(i,t=1){return t-Math.abs(Gh(i,t*2)-t)}function k0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function H0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function G0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function V0(i,t){return i+Math.random()*(t-i)}function W0(i){return i*(.5-Math.random())}function X0(i){i!==void 0&&(Yd=i);let t=Yd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function q0(i){return i*ha}function Y0(i){return i*_a}function th(i){return(i&i-1)===0&&i!==0}function $0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Vo(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Z0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ee(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var _l={DEG2RAD:ha,RAD2DEG:_a,generateUUID:gi,clamp:$e,euclideanModulo:Gh,mapLinear:O0,inverseLerp:F0,lerp:ua,damp:B0,pingpong:z0,smoothstep:k0,smootherstep:H0,randInt:G0,randFloat:V0,randFloatSpread:W0,seededRandom:X0,degToRad:q0,radToDeg:Y0,isPowerOfTwo:th,ceilPowerOfTwo:$0,floorPowerOfTwo:Vo,setQuaternionFromProperEuler:Z0,normalize:Ee,denormalize:pi},pt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},he=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],S=s[1],_=s[4],b=s[7],P=s[2],R=s[5],C=s[8];return r[0]=o*v+a*S+l*P,r[3]=o*m+a*_+l*R,r[6]=o*p+a*b+l*C,r[1]=c*v+h*S+d*P,r[4]=c*m+h*_+d*R,r[7]=c*p+h*b+d*C,r[2]=u*v+f*S+g*P,r[5]=u*m+f*_+g*R,r[8]=u*p+f*b+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,g=e*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=d*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(yc.makeScale(t,e)),this}rotate(t){return this.premultiply(yc.makeRotation(-t)),this}translate(t,e){return this.premultiply(yc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yc=new he;function rp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Wo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function J0(){let i=Wo("canvas");return i.style.display="block",i}var $d={};function da(i){i in $d||($d[i]=!0,console.warn(i))}var Zd=new he().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Jd=new he().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),io={[Ui]:{transfer:zo,primaries:ko,toReference:i=>i,fromReference:i=>i},[on]:{transfer:Le,primaries:ko,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[xl]:{transfer:zo,primaries:Ho,toReference:i=>i.applyMatrix3(Jd),fromReference:i=>i.applyMatrix3(Zd)},[Hh]:{transfer:Le,primaries:Ho,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Jd),fromReference:i=>i.applyMatrix3(Zd).convertLinearToSRGB()}},j0=new Set([Ui,xl]),Ae={enabled:!0,_workingColorSpace:Ui,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!j0.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=io[t].toReference,s=io[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return io[i].primaries},getTransfer:function(i){return i===Wn?zo:io[i].transfer}};function wr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function bc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ir,Xo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ir===void 0&&(ir=Wo("canvas")),ir.width=t.width,ir.height=t.height;let n=ir.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ir}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wr(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wr(e[n]/255)*255):e[n]=wr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},K0=0,qo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=gi(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Mc(s[o].image)):r.push(Mc(s[o]))}else r=Mc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Mc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Q0=0,Un=class i extends _i{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ii,s=ii,r=An,o=ga,a=si,l=ts,c=i.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=gi(),this.name="",this.source=new qo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(da("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ws?on:Wn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Jc:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case jc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Jc:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case jc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return da("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===on?ws:ip}set encoding(t){da("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===ws?on:Wn}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Zf;Un.DEFAULT_ANISOTROPY=1;var Oe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,b=(f+1)/2,P=(p+1)/2,R=(h+u)/4,C=(d+v)/4,$=(g+m)/4;return _>b&&_>P?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=R/n,r=C/n):b>P?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=R/s,r=$/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=C/r,s=$/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(d-v)/S,this.z=(u-h)/S,this.w=Math.acos((c+f+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},eh=class extends _i{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(da("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ws?on:Wn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Un(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new qo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ni=class extends eh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Yo=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nh=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(d!==v||l!==u||c!==f||h!==g){let m=1-a,p=l*u+c*f+h*g+d*v,S=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let P=Math.sqrt(_),R=Math.atan2(P,p*S);m=Math.sin(m*R)/P,a=Math.sin(a*R)/P}let b=a*S;if(l=l*m+u*b,c=c*m+f*b,h=h*m+g*b,d=d*m+v*b,m===1-a){let P=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=P,c*=P,h*=P,d*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-a*f,t[e+2]=c*g+h*f+a*u-l*d,t[e+3]=h*g-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sc.copy(this).projectOnVector(t),this.sub(Sc)}reflect(t){return this.sub(Sc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sc=new D,jd=new ri,Tn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),so.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),so.copy(n.boundingBox)),so.applyMatrix4(t.matrixWorld),this.union(so)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sa),ro.subVectors(this.max,sa),sr.subVectors(t.a,sa),rr.subVectors(t.b,sa),ar.subVectors(t.c,sa),Xi.subVectors(rr,sr),qi.subVectors(ar,rr),ms.subVectors(sr,ar);let e=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-ms.z,ms.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,ms.z,0,-ms.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-ms.y,ms.x,0];return!wc(e,sr,rr,ar,ro)||(e=[1,0,0,0,1,0,0,0,1],!wc(e,sr,rr,ar,ro))?!1:(ao.crossVectors(Xi,qi),e=[ao.x,ao.y,ao.z],wc(e,sr,rr,ar,ro))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ti=[new D,new D,new D,new D,new D,new D,new D,new D],Qn=new D,so=new Tn,sr=new D,rr=new D,ar=new D,Xi=new D,qi=new D,ms=new D,sa=new D,ro=new D,ao=new D,gs=new D;function wc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){gs.fromArray(i,r);let a=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),l=t.dot(gs),c=e.dot(gs),h=n.dot(gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var tg=new Tn,ra=new D,Ec=new D,Nn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):tg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ra.subVectors(t,this.center);let e=ra.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ra,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ec.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ra.copy(t.center).add(Ec)),this.expandByPoint(ra.copy(t.center).sub(Ec))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ri=new D,Ac=new D,oo=new D,Yi=new D,Tc=new D,lo=new D,Rc=new D,Es=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ri.copy(this.origin).addScaledVector(this.direction,e),Ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ac.copy(t).add(e).multiplyScalar(.5),oo.copy(e).sub(t).normalize(),Yi.copy(this.origin).sub(Ac);let r=t.distanceTo(e)*.5,o=-this.direction.dot(oo),a=Yi.dot(this.direction),l=-Yi.dot(oo),c=Yi.lengthSq(),h=Math.abs(1-o*o),d,u,f,g;if(h>0)if(d=o*l-a,u=o*a-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let v=1/h;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ac).addScaledVector(oo,u),f}intersectSphere(t,e){Ri.subVectors(t.center,this.origin);let n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ri)!==null}intersectTriangle(t,e,n,s,r){Tc.subVectors(e,t),lo.subVectors(n,t),Rc.crossVectors(Tc,lo);let o=this.direction.dot(Rc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Yi.subVectors(this.origin,t);let l=a*this.direction.dot(lo.crossVectors(Yi,lo));if(l<0)return null;let c=a*this.direction.dot(Tc.cross(Yi));if(c<0||l+c>o)return null;let h=-a*Yi.dot(Rc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ce=class i{constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,g,v,m)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/or.setFromMatrixColumn(t,0).length(),r=1/or.setFromMatrixColumn(t,1).length(),o=1/or.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,g=a*h,v=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,g=c*h,v=c*d;e[0]=u+v*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=v+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,g=c*h,v=c*d;e[0]=u-v*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,g=a*h,v=a*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-u*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-v*d}else if(t.order==="XZY"){let u=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(eg,t,ng)}lookAt(t,e,n){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),$i.crossVectors(n,In),$i.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),$i.crossVectors(n,In)),$i.normalize(),co.crossVectors(In,$i),s[0]=$i.x,s[4]=co.x,s[8]=In.x,s[1]=$i.y,s[5]=co.y,s[9]=In.y,s[2]=$i.z,s[6]=co.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],S=n[3],_=n[7],b=n[11],P=n[15],R=s[0],C=s[4],$=s[8],M=s[12],A=s[1],O=s[5],H=s[9],it=s[13],I=s[2],F=s[6],Y=s[10],Q=s[14],Z=s[3],G=s[7],at=s[11],ht=s[15];return r[0]=o*R+a*A+l*I+c*Z,r[4]=o*C+a*O+l*F+c*G,r[8]=o*$+a*H+l*Y+c*at,r[12]=o*M+a*it+l*Q+c*ht,r[1]=h*R+d*A+u*I+f*Z,r[5]=h*C+d*O+u*F+f*G,r[9]=h*$+d*H+u*Y+f*at,r[13]=h*M+d*it+u*Q+f*ht,r[2]=g*R+v*A+m*I+p*Z,r[6]=g*C+v*O+m*F+p*G,r[10]=g*$+v*H+m*Y+p*at,r[14]=g*M+v*it+m*Q+p*ht,r[3]=S*R+_*A+b*I+P*Z,r[7]=S*C+_*O+b*F+P*G,r[11]=S*$+_*H+b*Y+P*at,r[15]=S*M+_*it+b*Q+P*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*d-s*c*d-r*a*u+n*c*u+s*a*f-n*l*f)+v*(+e*l*f-e*c*u+r*o*u-s*o*f+s*c*h-r*l*h)+m*(+e*c*d-e*a*f-r*o*d+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*d+e*a*u+s*o*d-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],S=d*m*c-v*u*c+v*l*f-a*m*f-d*l*p+a*u*p,_=g*u*c-h*m*c-g*l*f+o*m*f+h*l*p-o*u*p,b=h*v*c-g*d*c+g*a*f-o*v*f-h*a*p+o*d*p,P=g*d*l-h*v*l-g*a*u+o*v*u+h*a*m-o*d*m,R=e*S+n*_+s*b+r*P;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/R;return t[0]=S*C,t[1]=(v*u*r-d*m*r-v*s*f+n*m*f+d*s*p-n*u*p)*C,t[2]=(a*m*r-v*l*r+v*s*c-n*m*c-a*s*p+n*l*p)*C,t[3]=(d*l*r-a*u*r-d*s*c+n*u*c+a*s*f-n*l*f)*C,t[4]=_*C,t[5]=(h*m*r-g*u*r+g*s*f-e*m*f-h*s*p+e*u*p)*C,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*C,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*f+e*l*f)*C,t[8]=b*C,t[9]=(g*d*r-h*v*r-g*n*f+e*v*f+h*n*p-e*d*p)*C,t[10]=(o*v*r-g*a*r+g*n*c-e*v*c-o*n*p+e*a*p)*C,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*f-e*a*f)*C,t[12]=P*C,t[13]=(h*v*s-g*d*s+g*n*u-e*v*u-h*n*m+e*d*m)*C,t[14]=(g*a*s-o*v*s-g*n*l+e*v*l+o*n*m-e*a*m)*C,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*u+e*a*u)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,g=r*d,v=o*h,m=o*d,p=a*d,S=l*c,_=l*h,b=l*d,P=n.x,R=n.y,C=n.z;return s[0]=(1-(v+p))*P,s[1]=(f+b)*P,s[2]=(g-_)*P,s[3]=0,s[4]=(f-b)*R,s[5]=(1-(u+p))*R,s[6]=(m+S)*R,s[7]=0,s[8]=(g+_)*C,s[9]=(m-S)*C,s[10]=(1-(u+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=or.set(s[0],s[1],s[2]).length(),o=or.set(s[4],s[5],s[6]).length(),a=or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ti.copy(this);let c=1/r,h=1/o,d=1/a;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=d,ti.elements[9]*=d,ti.elements[10]*=d,e.setFromRotationMatrix(ti),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Di){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),f,g;if(a===Di)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Go)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Di){let l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(o-r),u=(e+t)*c,f=(n+s)*h,g,v;if(a===Di)g=(o+r)*d,v=-2*d;else if(a===Go)g=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},or=new D,ti=new Ce,eg=new D(0,0,0),ng=new D(1,1,1),$i=new D,co=new D,In=new D,Kd=new Ce,Qd=new ri,$o=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Kd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qd.setFromEuler(this),this.setFromQuaternion(Qd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$o.DEFAULT_ORDER="XYZ";var Zo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ig=0,tf=new D,lr=new ri,Ci=new Ce,ho=new D,aa=new D,sg=new D,rg=new ri,ef=new D(1,0,0),nf=new D(0,1,0),sf=new D(0,0,1),ag={type:"added"},og={type:"removed"},On=class i extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new $o,n=new ri,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ce},normalMatrix:{value:new he}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.multiply(lr),this}rotateOnWorldAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.premultiply(lr),this}rotateX(t){return this.rotateOnAxis(ef,t)}rotateY(t){return this.rotateOnAxis(nf,t)}rotateZ(t){return this.rotateOnAxis(sf,t)}translateOnAxis(t,e){return tf.copy(t).applyQuaternion(this.quaternion),this.position.add(tf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ef,t)}translateY(t){return this.translateOnAxis(nf,t)}translateZ(t){return this.translateOnAxis(sf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ho.copy(t):ho.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(aa,ho,this.up):Ci.lookAt(ho,aa,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),lr.setFromRotationMatrix(Ci),this.quaternion.premultiply(lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(ag)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(og)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,t,sg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,rg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};On.DEFAULT_UP=new D(0,1,0);On.DEFAULT_MATRIX_AUTO_UPDATE=!0;On.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new D,Pi=new D,Cc=new D,Li=new D,cr=new D,hr=new D,rf=new D,Pc=new D,Lc=new D,Ic=new D,uo=!1,vr=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ei.subVectors(t,e),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ei.subVectors(s,e),Pi.subVectors(n,e),Cc.subVectors(t,e);let o=ei.dot(ei),a=ei.dot(Pi),l=ei.dot(Cc),c=Pi.dot(Pi),h=Pi.dot(Cc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getUV(t,e,n,s,r,o,a,l){return uo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),uo=!0),this.getInterpolation(t,e,n,s,r,o,a,l)}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Li.x),l.addScaledVector(o,Li.y),l.addScaledVector(a,Li.z),l)}static isFrontFacing(t,e,n,s){return ei.subVectors(n,e),Pi.subVectors(t,e),ei.cross(Pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),ei.cross(Pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return uo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),uo=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;cr.subVectors(s,n),hr.subVectors(r,n),Pc.subVectors(t,n);let l=cr.dot(Pc),c=hr.dot(Pc);if(l<=0&&c<=0)return e.copy(n);Lc.subVectors(t,s);let h=cr.dot(Lc),d=hr.dot(Lc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(cr,o);Ic.subVectors(t,r);let f=cr.dot(Ic),g=hr.dot(Ic);if(g>=0&&f<=g)return e.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(hr,a);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return rf.subVectors(r,s),a=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(rf,a);let p=1/(m+v+u);return o=v*p,a=u*p,e.copy(n).addScaledVector(cr,o).addScaledVector(hr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},fo={h:0,s:0,l:0};function Dc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Nt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ae.workingColorSpace){if(t=Gh(t,1),e=$e(e,0,1),n=$e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Dc(o,r,t+1/3),this.g=Dc(o,r,t),this.b=Dc(o,r,t-1/3)}return Ae.toWorkingColorSpace(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let n=ap[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wr(t.r),this.g=wr(t.g),this.b=wr(t.b),this}copyLinearToSRGB(t){return this.r=bc(t.r),this.g=bc(t.g),this.b=bc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return Ae.fromWorkingColorSpace(_n.copy(this),t),Math.round($e(_n.r*255,0,255))*65536+Math.round($e(_n.g*255,0,255))*256+Math.round($e(_n.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.fromWorkingColorSpace(_n.copy(this),e);let n=_n.r,s=_n.g,r=_n.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ae.workingColorSpace){return Ae.fromWorkingColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=on){Ae.fromWorkingColorSpace(_n.copy(this),t);let e=_n.r,n=_n.g,s=_n.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zi),this.setHSL(Zi.h+t,Zi.s+e,Zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zi),t.getHSL(fo);let n=ua(Zi.h,fo.h,e),s=ua(Zi.s,fo.s,e),r=ua(Zi.l,fo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new Nt;Nt.NAMES=ap;var lg=0,ns=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=gi(),this.name="",this.type="Material",this.blending=Sr,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qc,this.blendDst=Yc,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nr,this.stencilZFail=nr,this.stencilZPass=nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Sr&&(n.blending=this.blending),this.side!==es&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qc&&(n.blendSrc=this.blendSrc),this.blendDst!==Yc&&(n.blendDst=this.blendDst),this.blendEquation!==ys&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Oo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==nr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==nr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==nr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Oi=class extends ns{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=$f,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ye=new D,po=new pt,ae=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Kc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ji,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)po.fromBufferAttribute(this,e),po.applyMatrix3(t),this.setXY(e,po.x,po.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=pi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=pi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=pi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=pi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=pi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array),r=Ee(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Kc&&(t.usage=this.usage),t}};var Jo=class extends ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var jo=class extends ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var _e=class extends ae{constructor(t,e,n){super(new Float32Array(t),e,n)}};var cg=0,Vn=new Ce,Uc=new On,ur=new D,Dn=new Tn,oa=new Tn,nn=new D,fe=class i extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=gi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rp(t)?jo:Jo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new he().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return Uc.lookAt(t),Uc.updateMatrix(),this.applyMatrix4(Uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new _e(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];oa.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(Dn.min,oa.min),Dn.expandByPoint(nn),nn.addVectors(Dn.max,oa.max),Dn.expandByPoint(nn)):(Dn.expandByPoint(oa.min),Dn.expandByPoint(oa.max))}Dn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)nn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(nn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)nn.fromBufferAttribute(a,c),l&&(ur.fromBufferAttribute(t,c),nn.add(ur)),s=Math.max(s,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ae(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let A=0;A<a;A++)c[A]=new D,h[A]=new D;let d=new D,u=new D,f=new D,g=new pt,v=new pt,m=new pt,p=new D,S=new D;function _(A,O,H){d.fromArray(s,A*3),u.fromArray(s,O*3),f.fromArray(s,H*3),g.fromArray(o,A*2),v.fromArray(o,O*2),m.fromArray(o,H*2),u.sub(d),f.sub(d),v.sub(g),m.sub(g);let it=1/(v.x*m.y-m.x*v.y);isFinite(it)&&(p.copy(u).multiplyScalar(m.y).addScaledVector(f,-v.y).multiplyScalar(it),S.copy(f).multiplyScalar(v.x).addScaledVector(u,-m.x).multiplyScalar(it),c[A].add(p),c[O].add(p),c[H].add(p),h[A].add(S),h[O].add(S),h[H].add(S))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let A=0,O=b.length;A<O;++A){let H=b[A],it=H.start,I=H.count;for(let F=it,Y=it+I;F<Y;F+=3)_(n[F+0],n[F+1],n[F+2])}let P=new D,R=new D,C=new D,$=new D;function M(A){C.fromArray(r,A*3),$.copy(C);let O=c[A];P.copy(O),P.sub(C.multiplyScalar(C.dot(O))).normalize(),R.crossVectors($,O);let it=R.dot(h[A])<0?-1:1;l[A*4]=P.x,l[A*4+1]=P.y,l[A*4+2]=P.z,l[A*4+3]=it}for(let A=0,O=b.length;A<O;++A){let H=b[A],it=H.start,I=H.count;for(let F=it,Y=it+I;F<Y;F+=3)M(n[F+0]),M(n[F+1]),M(n[F+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new ae(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},af=new Ce,xs=new Es,mo=new Nn,of=new D,dr=new D,fr=new D,pr=new D,Nc=new D,go=new D,xo=new pt,_o=new pt,vo=new pt,lf=new D,cf=new D,hf=new D,yo=new D,bo=new D,Ie=class extends On{constructor(t=new fe,e=new Oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){go.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Nc.fromBufferAttribute(d,t),o?go.addScaledVector(Nc,h):go.addScaledVector(Nc.sub(e),h))}e.add(go)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(r),xs.copy(t.ray).recast(t.near),!(mo.containsPoint(xs.origin)===!1&&(xs.intersectSphere(mo,of)===null||xs.origin.distanceToSquared(of)>(t.far-t.near)**2))&&(af.copy(r).invert(),xs.copy(t.ray).applyMatrix4(af),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let m=u[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=S,P=_;b<P;b+=3){let R=a.getX(b),C=a.getX(b+1),$=a.getX(b+2);s=Mo(this,p,t,n,c,h,d,R,C,$),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let S=a.getX(m),_=a.getX(m+1),b=a.getX(m+2);s=Mo(this,o,t,n,c,h,d,S,_,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let m=u[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=S,P=_;b<P;b+=3){let R=b,C=b+1,$=b+2;s=Mo(this,p,t,n,c,h,d,R,C,$),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let S=m,_=m+1,b=m+2;s=Mo(this,o,t,n,c,h,d,S,_,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function hg(i,t,e,n,s,r,o,a){let l;if(t.side===ln?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===es,a),l===null)return null;bo.copy(a),bo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(bo);return c<e.near||c>e.far?null:{distance:c,point:bo.clone(),object:i}}function Mo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,dr),i.getVertexPosition(l,fr),i.getVertexPosition(c,pr);let h=hg(i,t,e,n,dr,fr,pr,yo);if(h){s&&(xo.fromBufferAttribute(s,a),_o.fromBufferAttribute(s,l),vo.fromBufferAttribute(s,c),h.uv=vr.getInterpolation(yo,dr,fr,pr,xo,_o,vo,new pt)),r&&(xo.fromBufferAttribute(r,a),_o.fromBufferAttribute(r,l),vo.fromBufferAttribute(r,c),h.uv1=vr.getInterpolation(yo,dr,fr,pr,xo,_o,vo,new pt),h.uv2=h.uv1),o&&(lf.fromBufferAttribute(o,a),cf.fromBufferAttribute(o,l),hf.fromBufferAttribute(o,c),h.normal=vr.getInterpolation(yo,dr,fr,pr,lf,cf,hf,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};vr.getNormal(dr,fr,pr,d.normal),h.face=d}return h}var sn=class i extends fe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(d,2));function g(v,m,p,S,_,b,P,R,C,$,M){let A=b/C,O=P/$,H=b/2,it=P/2,I=R/2,F=C+1,Y=$+1,Q=0,Z=0,G=new D;for(let at=0;at<Y;at++){let ht=at*O-it;for(let Tt=0;Tt<F;Tt++){let J=Tt*A-H;G[v]=J*S,G[m]=ht*_,G[p]=I,c.push(G.x,G.y,G.z),G[v]=0,G[m]=0,G[p]=R>0?1:-1,h.push(G.x,G.y,G.z),d.push(Tt/C),d.push(1-at/$),Q+=1}}for(let at=0;at<$;at++)for(let ht=0;ht<C;ht++){let Tt=u+ht+F*at,J=u+ht+F*(at+1),ot=u+(ht+1)+F*(at+1),St=u+(ht+1)+F*at;l.push(Tt,J,St),l.push(J,ot,St),Z+=6}a.addGroup(f,Z,M),f+=Z,u+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Cr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function bn(i){let t={};for(let e=0;e<i.length;e++){let n=Cr(i[e]);for(let s in n)t[s]=n[s]}return t}function ug(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function op(i){return i.getRenderTarget()===null?i.outputColorSpace:Ae.workingColorSpace}var vl={clone:Cr,merge:bn},dg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ze=class extends ns{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dg,this.fragmentShader=fg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cr(t.uniforms),this.uniformsGroups=ug(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ko=class extends On{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=Di}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Mn=class extends Ko{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_a*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ha*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _a*2*Math.atan(Math.tan(ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ha*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},mr=-90,gr=1,ih=class extends On{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(mr,gr,t,e);s.layers=this.layers,this.add(s);let r=new Mn(mr,gr,t,e);r.layers=this.layers,this.add(r);let o=new Mn(mr,gr,t,e);o.layers=this.layers,this.add(o);let a=new Mn(mr,gr,t,e);a.layers=this.layers,this.add(a);let l=new Mn(mr,gr,t,e);l.layers=this.layers,this.add(l);let c=new Mn(mr,gr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Go)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Qo=class extends Un{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ar,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},sh=class extends Ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(da("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===ws?on:Wn),this.texture=new Qo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:An}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new sn(5,5,5),r=new Ze({name:"CubemapFromEquirect",uniforms:Cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Ki});r.uniforms.tEquirect.value=e;let o=new Ie(s,r),a=e.minFilter;return e.minFilter===ga&&(e.minFilter=An),new ih(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Oc=new D,pg=new D,mg=new he,ni=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Oc.subVectors(n,e).cross(pg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Oc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||mg.getNormalMatrix(t),s=this.coplanarPoint(Oc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},_s=new Nn,So=new D,tl=class{constructor(t=new ni,e=new ni,n=new ni,s=new ni,r=new ni,o=new ni){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Di){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],S=s[13],_=s[14],b=s[15];if(n[0].setComponents(l-r,u-c,m-f,b-p).normalize(),n[1].setComponents(l+r,u+c,m+f,b+p).normalize(),n[2].setComponents(l+o,u+h,m+g,b+S).normalize(),n[3].setComponents(l-o,u-h,m-g,b-S).normalize(),n[4].setComponents(l-a,u-d,m-v,b-_).normalize(),e===Di)n[5].setComponents(l+a,u+d,m+v,b+_).normalize();else if(e===Go)n[5].setComponents(a,d,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){return _s.center.set(0,0,0),_s.radius=.7071067811865476,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(So.x=s.normal.x>0?t.max.x:t.min.x,So.y=s.normal.y>0?t.max.y:t.min.y,So.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(So)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function lp(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function gg(i,t){let e=t.isWebGL2,n=new WeakMap;function s(c,h){let d=c.array,u=c.usage,f=d.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,d,u),c.onUploadCallback();let v;if(d instanceof Float32Array)v=i.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)v=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)v=i.SHORT;else if(d instanceof Uint32Array)v=i.UNSIGNED_INT;else if(d instanceof Int32Array)v=i.INT;else if(d instanceof Int8Array)v=i.BYTE;else if(d instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:v,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,d){let u=h.array,f=h._updateRange,g=h.updateRanges;if(i.bindBuffer(d,c),f.count===-1&&g.length===0&&i.bufferSubData(d,0,u),g.length!==0){for(let v=0,m=g.length;v<m;v++){let p=g[v];e?i.bufferSubData(d,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count):i.bufferSubData(d,p.start*u.BYTES_PER_ELEMENT,u.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(e?i.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count):i.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let u=n.get(c);(!u||u.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let d=n.get(c);if(d===void 0)n.set(c,s(c,h));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,c,h),d.version=c.version}}return{get:o,remove:a,update:l}}var rh=class i extends fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let S=p*u-o;for(let _=0;_<c;_++){let b=_*d-r;g.push(b,-S,0),v.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let _=S+c*p,b=S+c*(p+1),P=S+1+c*(p+1),R=S+1+c*p;f.push(_,b,R),f.push(b,P,R)}this.setIndex(f),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(v,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},xg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_g=`#ifdef USE_ALPHAHASH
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
#endif`,vg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bg=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Mg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sg=`#ifdef USE_AOMAP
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
#endif`,wg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Eg=`#ifdef USE_BATCHING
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
#endif`,Ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Tg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pg=`#ifdef USE_IRIDESCENCE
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
#endif`,Lg=`#ifdef USE_BUMPMAP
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
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Og=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,zg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,kg=`#define PI 3.141592653589793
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
} // validated`,Hg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gg=`vec3 transformedNormal = objectNormal;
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
#endif`,Vg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yg="gl_FragColor = linearToOutputTexel( gl_FragColor );",$g=`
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
}`,Zg=`#ifdef USE_ENVMAP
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
#endif`,Jg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jg=`#ifdef USE_ENVMAP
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
#endif`,Kg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qg=`#ifdef USE_ENVMAP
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
#endif`,tx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ex=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ix=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sx=`#ifdef USE_GRADIENTMAP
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
}`,rx=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,ax=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ox=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cx=`uniform bool receiveShadow;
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
#endif`,hx=`#ifdef USE_ENVMAP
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
#endif`,ux=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mx=`PhysicalMaterial material;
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
#endif`,gx=`struct PhysicalMaterial {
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
}`,xx=`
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
#endif`,_x=`#if defined( RE_IndirectDiffuse )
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
#endif`,vx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Sx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,wx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ex=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ax=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tx=`#if defined( USE_POINTS_UV )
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
#endif`,Rx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Px=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lx=`#ifdef USE_MORPHNORMALS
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
#endif`,Ix=`#ifdef USE_MORPHTARGETS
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
#endif`,Dx=`#ifdef USE_MORPHTARGETS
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
#endif`,Ux=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zx=`#ifdef USE_NORMALMAP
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
#endif`,kx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$x=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e_=`float getShadowMask() {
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
}`,n_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i_=`#ifdef USE_SKINNING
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
#endif`,s_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r_=`#ifdef USE_SKINNING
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
#endif`,a_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h_=`#ifdef USE_TRANSMISSION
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
#endif`,u_=`#ifdef USE_TRANSMISSION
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
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,g_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x_=`uniform sampler2D t2D;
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
}`,__=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M_=`#include <common>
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
}`,S_=`#if DEPTH_PACKING == 3200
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
}`,w_=`#define DISTANCE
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
}`,E_=`#define DISTANCE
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
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R_=`uniform float scale;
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
}`,C_=`uniform vec3 diffuse;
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
}`,P_=`#include <common>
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
}`,L_=`uniform vec3 diffuse;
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
}`,I_=`#define LAMBERT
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
}`,D_=`#define LAMBERT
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
}`,U_=`#define MATCAP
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
}`,N_=`#define MATCAP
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
}`,O_=`#define NORMAL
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
}`,F_=`#define NORMAL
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
}`,B_=`#define PHONG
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
}`,z_=`#define PHONG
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
}`,k_=`#define STANDARD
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
}`,H_=`#define STANDARD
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
}`,G_=`#define TOON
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
}`,V_=`#define TOON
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
}`,W_=`uniform float size;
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
}`,X_=`uniform vec3 diffuse;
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
}`,q_=`#include <common>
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
}`,Y_=`uniform vec3 color;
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
}`,$_=`uniform float rotation;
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
}`,Z_=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:xg,alphahash_pars_fragment:_g,alphamap_fragment:vg,alphamap_pars_fragment:yg,alphatest_fragment:bg,alphatest_pars_fragment:Mg,aomap_fragment:Sg,aomap_pars_fragment:wg,batching_pars_vertex:Eg,batching_vertex:Ag,begin_vertex:Tg,beginnormal_vertex:Rg,bsdfs:Cg,iridescence_fragment:Pg,bumpmap_pars_fragment:Lg,clipping_planes_fragment:Ig,clipping_planes_pars_fragment:Dg,clipping_planes_pars_vertex:Ug,clipping_planes_vertex:Ng,color_fragment:Og,color_pars_fragment:Fg,color_pars_vertex:Bg,color_vertex:zg,common:kg,cube_uv_reflection_fragment:Hg,defaultnormal_vertex:Gg,displacementmap_pars_vertex:Vg,displacementmap_vertex:Wg,emissivemap_fragment:Xg,emissivemap_pars_fragment:qg,colorspace_fragment:Yg,colorspace_pars_fragment:$g,envmap_fragment:Zg,envmap_common_pars_fragment:Jg,envmap_pars_fragment:jg,envmap_pars_vertex:Kg,envmap_physical_pars_fragment:hx,envmap_vertex:Qg,fog_vertex:tx,fog_pars_vertex:ex,fog_fragment:nx,fog_pars_fragment:ix,gradientmap_pars_fragment:sx,lightmap_fragment:rx,lightmap_pars_fragment:ax,lights_lambert_fragment:ox,lights_lambert_pars_fragment:lx,lights_pars_begin:cx,lights_toon_fragment:ux,lights_toon_pars_fragment:dx,lights_phong_fragment:fx,lights_phong_pars_fragment:px,lights_physical_fragment:mx,lights_physical_pars_fragment:gx,lights_fragment_begin:xx,lights_fragment_maps:_x,lights_fragment_end:vx,logdepthbuf_fragment:yx,logdepthbuf_pars_fragment:bx,logdepthbuf_pars_vertex:Mx,logdepthbuf_vertex:Sx,map_fragment:wx,map_pars_fragment:Ex,map_particle_fragment:Ax,map_particle_pars_fragment:Tx,metalnessmap_fragment:Rx,metalnessmap_pars_fragment:Cx,morphcolor_vertex:Px,morphnormal_vertex:Lx,morphtarget_pars_vertex:Ix,morphtarget_vertex:Dx,normal_fragment_begin:Ux,normal_fragment_maps:Nx,normal_pars_fragment:Ox,normal_pars_vertex:Fx,normal_vertex:Bx,normalmap_pars_fragment:zx,clearcoat_normal_fragment_begin:kx,clearcoat_normal_fragment_maps:Hx,clearcoat_pars_fragment:Gx,iridescence_pars_fragment:Vx,opaque_fragment:Wx,packing:Xx,premultiplied_alpha_fragment:qx,project_vertex:Yx,dithering_fragment:$x,dithering_pars_fragment:Zx,roughnessmap_fragment:Jx,roughnessmap_pars_fragment:jx,shadowmap_pars_fragment:Kx,shadowmap_pars_vertex:Qx,shadowmap_vertex:t_,shadowmask_pars_fragment:e_,skinbase_vertex:n_,skinning_pars_vertex:i_,skinning_vertex:s_,skinnormal_vertex:r_,specularmap_fragment:a_,specularmap_pars_fragment:o_,tonemapping_fragment:l_,tonemapping_pars_fragment:c_,transmission_fragment:h_,transmission_pars_fragment:u_,uv_pars_fragment:d_,uv_pars_vertex:f_,uv_vertex:p_,worldpos_vertex:m_,background_vert:g_,background_frag:x_,backgroundCube_vert:__,backgroundCube_frag:v_,cube_vert:y_,cube_frag:b_,depth_vert:M_,depth_frag:S_,distanceRGBA_vert:w_,distanceRGBA_frag:E_,equirect_vert:A_,equirect_frag:T_,linedashed_vert:R_,linedashed_frag:C_,meshbasic_vert:P_,meshbasic_frag:L_,meshlambert_vert:I_,meshlambert_frag:D_,meshmatcap_vert:U_,meshmatcap_frag:N_,meshnormal_vert:O_,meshnormal_frag:F_,meshphong_vert:B_,meshphong_frag:z_,meshphysical_vert:k_,meshphysical_frag:H_,meshtoon_vert:G_,meshtoon_frag:V_,points_vert:W_,points_frag:X_,shadow_vert:q_,shadow_frag:Y_,sprite_vert:$_,sprite_frag:Z_},Ct={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},Sn={basic:{uniforms:bn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:bn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Nt(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:bn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:bn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:bn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Nt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:bn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:bn([Ct.points,Ct.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:bn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:bn([Ct.common,Ct.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:bn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:bn([Ct.sprite,Ct.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:bn([Ct.common,Ct.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:bn([Ct.lights,Ct.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Sn.physical={uniforms:bn([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var wo={r:0,b:0,g:0};function J_(i,t,e,n,s,r,o){let a=new Nt(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function g(m,p){let S=!1,_=p.isScene===!0?p.background:null;_&&_.isTexture&&(_=(p.backgroundBlurriness>0?e:t).get(_)),_===null?v(a,l):_&&_.isColor&&(v(_,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),_&&(_.isCubeTexture||_.mapping===gl)?(h===void 0&&(h=new Ie(new sn(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:Cr(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=Ae.getTransfer(_.colorSpace)!==Le,(d!==_||u!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=_,u=_.version,f=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ie(new rh(2,2),new Ze({name:"BackgroundMaterial",uniforms:Cr(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=Ae.getTransfer(_.colorSpace)!==Le,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||u!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=_,u=_.version,f=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function v(m,p){m.getRGB(wo,op(i)),n.buffers.color.setClear(wo.r,wo.g,wo.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),l=p,v(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,v(a,l)},render:g}}function j_(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=m(null),c=l,h=!1;function d(I,F,Y,Q,Z){let G=!1;if(o){let at=v(Q,Y,F);c!==at&&(c=at,f(c.object)),G=p(I,Q,Y,Z),G&&S(I,Q,Y,Z)}else{let at=F.wireframe===!0;(c.geometry!==Q.id||c.program!==Y.id||c.wireframe!==at)&&(c.geometry=Q.id,c.program=Y.id,c.wireframe=at,G=!0)}Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(G||h)&&(h=!1,$(I,F,Y,Q),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function u(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function f(I){return n.isWebGL2?i.bindVertexArray(I):r.bindVertexArrayOES(I)}function g(I){return n.isWebGL2?i.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function v(I,F,Y){let Q=Y.wireframe===!0,Z=a[I.id];Z===void 0&&(Z={},a[I.id]=Z);let G=Z[F.id];G===void 0&&(G={},Z[F.id]=G);let at=G[Q];return at===void 0&&(at=m(u()),G[Q]=at),at}function m(I){let F=[],Y=[],Q=[];for(let Z=0;Z<s;Z++)F[Z]=0,Y[Z]=0,Q[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:Y,attributeDivisors:Q,object:I,attributes:{},index:null}}function p(I,F,Y,Q){let Z=c.attributes,G=F.attributes,at=0,ht=Y.getAttributes();for(let Tt in ht)if(ht[Tt].location>=0){let ot=Z[Tt],St=G[Tt];if(St===void 0&&(Tt==="instanceMatrix"&&I.instanceMatrix&&(St=I.instanceMatrix),Tt==="instanceColor"&&I.instanceColor&&(St=I.instanceColor)),ot===void 0||ot.attribute!==St||St&&ot.data!==St.data)return!0;at++}return c.attributesNum!==at||c.index!==Q}function S(I,F,Y,Q){let Z={},G=F.attributes,at=0,ht=Y.getAttributes();for(let Tt in ht)if(ht[Tt].location>=0){let ot=G[Tt];ot===void 0&&(Tt==="instanceMatrix"&&I.instanceMatrix&&(ot=I.instanceMatrix),Tt==="instanceColor"&&I.instanceColor&&(ot=I.instanceColor));let St={};St.attribute=ot,ot&&ot.data&&(St.data=ot.data),Z[Tt]=St,at++}c.attributes=Z,c.attributesNum=at,c.index=Q}function _(){let I=c.newAttributes;for(let F=0,Y=I.length;F<Y;F++)I[F]=0}function b(I){P(I,0)}function P(I,F){let Y=c.newAttributes,Q=c.enabledAttributes,Z=c.attributeDivisors;Y[I]=1,Q[I]===0&&(i.enableVertexAttribArray(I),Q[I]=1),Z[I]!==F&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,F),Z[I]=F)}function R(){let I=c.newAttributes,F=c.enabledAttributes;for(let Y=0,Q=F.length;Y<Q;Y++)F[Y]!==I[Y]&&(i.disableVertexAttribArray(Y),F[Y]=0)}function C(I,F,Y,Q,Z,G,at){at===!0?i.vertexAttribIPointer(I,F,Y,Z,G):i.vertexAttribPointer(I,F,Y,Q,Z,G)}function $(I,F,Y,Q){if(n.isWebGL2===!1&&(I.isInstancedMesh||Q.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let Z=Q.attributes,G=Y.getAttributes(),at=F.defaultAttributeValues;for(let ht in G){let Tt=G[ht];if(Tt.location>=0){let J=Z[ht];if(J===void 0&&(ht==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),ht==="instanceColor"&&I.instanceColor&&(J=I.instanceColor)),J!==void 0){let ot=J.normalized,St=J.itemSize,Ut=e.get(J);if(Ut===void 0)continue;let Pt=Ut.buffer,Ht=Ut.type,Gt=Ut.bytesPerElement,Ot=n.isWebGL2===!0&&(Ht===i.INT||Ht===i.UNSIGNED_INT||J.gpuType===Jf);if(J.isInterleavedBufferAttribute){let Xt=J.data,U=Xt.stride,Mt=J.offset;if(Xt.isInstancedInterleavedBuffer){for(let rt=0;rt<Tt.locationSize;rt++)P(Tt.location+rt,Xt.meshPerAttribute);I.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=Xt.meshPerAttribute*Xt.count)}else for(let rt=0;rt<Tt.locationSize;rt++)b(Tt.location+rt);i.bindBuffer(i.ARRAY_BUFFER,Pt);for(let rt=0;rt<Tt.locationSize;rt++)C(Tt.location+rt,St/Tt.locationSize,Ht,ot,U*Gt,(Mt+St/Tt.locationSize*rt)*Gt,Ot)}else{if(J.isInstancedBufferAttribute){for(let Xt=0;Xt<Tt.locationSize;Xt++)P(Tt.location+Xt,J.meshPerAttribute);I.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Xt=0;Xt<Tt.locationSize;Xt++)b(Tt.location+Xt);i.bindBuffer(i.ARRAY_BUFFER,Pt);for(let Xt=0;Xt<Tt.locationSize;Xt++)C(Tt.location+Xt,St/Tt.locationSize,Ht,ot,St*Gt,St/Tt.locationSize*Xt*Gt,Ot)}}else if(at!==void 0){let ot=at[ht];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(Tt.location,ot);break;case 3:i.vertexAttrib3fv(Tt.location,ot);break;case 4:i.vertexAttrib4fv(Tt.location,ot);break;default:i.vertexAttrib1fv(Tt.location,ot)}}}}R()}function M(){H();for(let I in a){let F=a[I];for(let Y in F){let Q=F[Y];for(let Z in Q)g(Q[Z].object),delete Q[Z];delete F[Y]}delete a[I]}}function A(I){if(a[I.id]===void 0)return;let F=a[I.id];for(let Y in F){let Q=F[Y];for(let Z in Q)g(Q[Z].object),delete Q[Z];delete F[Y]}delete a[I.id]}function O(I){for(let F in a){let Y=a[F];if(Y[I.id]===void 0)continue;let Q=Y[I.id];for(let Z in Q)g(Q[Z].object),delete Q[Z];delete Y[I.id]}}function H(){it(),h=!0,c!==l&&(c=l,f(c.object))}function it(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:H,resetDefaultState:it,dispose:M,releaseStatesOfGeometry:A,releaseStatesOfProgram:O,initAttributes:_,enableAttribute:b,disableUnusedAttributes:R}}function K_(i,t,e,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,d){i.drawArrays(r,h,d),e.update(d,r,1)}function l(h,d,u){if(u===0)return;let f,g;if(s)f=i,g="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,h,d,u),e.update(d,r,u)}function c(h,d,u){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<u;g++)this.render(h[g],d[g]);else{f.multiDrawArraysWEBGL(r,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=d[v];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function Q_(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=u>0,b=o||t.has("OES_texture_float"),P=_&&b,R=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:u,maxTextureSize:f,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:S,vertexTextures:_,floatFragmentTextures:b,floatVertexTextures:P,maxSamples:R}}function tv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ni,a=new he,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let S=r?0:n,_=S*4,b=p.clippingState||null;l.value=b,b=h(g,u,_,f);for(let P=0;P!==_;++P)b[P]=e[P];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=f+v*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,b=f;_!==v;++_,b+=4)o.copy(d[_]).applyMatrix4(S,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function ev(i){let t=new WeakMap;function e(o,a){return a===$c?o.mapping=Ar:a===Zc&&(o.mapping=Tr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===$c||a===Zc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new sh(l.height/2);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ah=class extends Ko{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},yr=4,uf=[.125,.215,.35,.446,.526,.582],bs=20,Fc=new ah,df=new Nt,Bc=null,zc=0,kc=0,vs=(1+Math.sqrt(5))/2,xr=1/vs,ff=[new D(1,1,1),new D(-1,1,1),new D(1,1,-1),new D(-1,1,-1),new D(0,vs,xr),new D(0,vs,-xr),new D(xr,0,vs),new D(-xr,0,vs),new D(vs,xr,0),new D(-vs,xr,0)],el=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Bc=this._renderer.getRenderTarget(),zc=this._renderer.getActiveCubeFace(),kc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Bc,zc,kc),t.scissorTest=!1,Eo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ar||t.mapping===Tr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Bc=this._renderer.getRenderTarget(),zc=this._renderer.getActiveCubeFace(),kc=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:xa,format:si,colorSpace:Ui,depthBuffer:!1},s=pf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nv(r)),this._blurMaterial=iv(r,t,e)}return s}_compileMaterial(t){let e=new Ie(this._lodPlanes[0],t);this._renderer.compile(e,Fc)}_sceneToCubeUV(t,e,n,s){let a=new Mn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(df),h.toneMapping=Qi,h.autoClear=!1;let f=new Oi({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),g=new Ie(new sn,f),v=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(df),v=!0);for(let p=0;p<6;p++){let S=p%3;S===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):S===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let _=this._cubeSize;Eo(s,S*_,p>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ar||t.mapping===Tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Eo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Fc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ff[(s-1)%ff.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Ie(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*bs-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):bs;m>bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bs}`);let p=[],S=0;for(let C=0;C<bs;++C){let $=C/v,M=Math.exp(-$*$/2);p.push(M),C===0?S+=M:C<m&&(S+=2*M)}for(let C=0;C<p.length;C++)p[C]=p[C]/S;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:_}=this;u.dTheta.value=g,u.mipInt.value=_-n;let b=this._sizeLods[s],P=3*b*(s>_-yr?s-_+yr:0),R=4*(this._cubeSize-b);Eo(e,P,R,3*b,2*b),l.setRenderTarget(e),l.render(d,Fc)}};function nv(i){let t=[],e=[],n=[],s=i,r=i-yr+1+uf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-yr?l=uf[o-i+yr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,v=3,m=2,p=1,S=new Float32Array(v*g*f),_=new Float32Array(m*g*f),b=new Float32Array(p*g*f);for(let R=0;R<f;R++){let C=R%3*2/3-1,$=R>2?0:-1,M=[C,$,0,C+2/3,$,0,C+2/3,$+1,0,C,$,0,C+2/3,$+1,0,C,$+1,0];S.set(M,v*g*R),_.set(u,m*g*R);let A=[R,R,R,R,R,R];b.set(A,p*g*R)}let P=new fe;P.setAttribute("position",new ae(S,v)),P.setAttribute("uv",new ae(_,m)),P.setAttribute("faceIndex",new ae(b,p)),t.push(P),s>yr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function pf(i,t,e){let n=new Ni(i,t,e);return n.texture.mapping=gl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Eo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function iv(i,t,e){let n=new Float32Array(bs),s=new D(0,1,0);return new Ze({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Vh(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function mf(){return new Ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vh(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function gf(){return new Ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Vh(){return`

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
	`}function sv(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===$c||l===Zc,h=l===Ar||l===Tr;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=t.get(a);return e===null&&(e=new el(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),t.set(a,d),d.texture}else{if(t.has(a))return t.get(a).texture;{let d=a.image;if(c&&d&&d.height>0||h&&d&&s(d)){e===null&&(e=new el(i));let u=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,u),a.addEventListener("dispose",r),u.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function rv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function av(i,t,e,n){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let v=u.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let g in u)t.update(u[g],i.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function c(d){let u=[],f=d.index,g=d.attributes.position,v=0;if(f!==null){let S=f.array;v=f.version;for(let _=0,b=S.length;_<b;_+=3){let P=S[_+0],R=S[_+1],C=S[_+2];u.push(P,R,R,C,C,P)}}else if(g!==void 0){let S=g.array;v=g.version;for(let _=0,b=S.length/3-1;_<b;_+=3){let P=_+0,R=_+1,C=_+2;u.push(P,R,R,C,C,P)}}else return;let m=new(rp(u)?jo:Jo)(u,1);m.version=v;let p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function ov(i,t,e,n){let s=n.isWebGL2,r;function o(f){r=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function h(f,g){i.drawElements(r,g,a,f*l),e.update(g,r,1)}function d(f,g,v){if(v===0)return;let m,p;if(s)m=i,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,f*l,v),e.update(g,r,v)}function u(f,g,v){if(v===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<v;p++)this.render(f[p]/l,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,f,0,v);let p=0;for(let S=0;S<v;S++)p+=g[S];e.update(p,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=d,this.renderMultiDraw=u}function lv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function cv(i,t){return i[0]-t[0]}function hv(i,t){return Math.abs(t[1])-Math.abs(i[1])}function uv(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new Oe,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,d){let u=c.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0,v=r.get(h);if(v===void 0||v.count!==g){let I=function(){H.dispose(),r.delete(h),h.removeEventListener("dispose",I)};v!==void 0&&v.texture.dispose();let S=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,P=h.morphAttributes.position||[],R=h.morphAttributes.normal||[],C=h.morphAttributes.color||[],$=0;S===!0&&($=1),_===!0&&($=2),b===!0&&($=3);let M=h.attributes.position.count*$,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let O=new Float32Array(M*A*4*g),H=new Yo(O,M,A,g);H.type=ji,H.needsUpdate=!0;let it=$*4;for(let F=0;F<g;F++){let Y=P[F],Q=R[F],Z=C[F],G=M*A*4*F;for(let at=0;at<Y.count;at++){let ht=at*it;S===!0&&(o.fromBufferAttribute(Y,at),O[G+ht+0]=o.x,O[G+ht+1]=o.y,O[G+ht+2]=o.z,O[G+ht+3]=0),_===!0&&(o.fromBufferAttribute(Q,at),O[G+ht+4]=o.x,O[G+ht+5]=o.y,O[G+ht+6]=o.z,O[G+ht+7]=0),b===!0&&(o.fromBufferAttribute(Z,at),O[G+ht+8]=o.x,O[G+ht+9]=o.y,O[G+ht+10]=o.z,O[G+ht+11]=Z.itemSize===4?o.w:1)}}v={count:g,texture:H,size:new pt(M,A)},r.set(h,v),h.addEventListener("dispose",I)}let m=0;for(let S=0;S<u.length;S++)m+=u[S];let p=h.morphTargetsRelative?1:1-m;d.getUniforms().setValue(i,"morphTargetBaseInfluence",p),d.getUniforms().setValue(i,"morphTargetInfluences",u),d.getUniforms().setValue(i,"morphTargetsTexture",v.texture,e),d.getUniforms().setValue(i,"morphTargetsTextureSize",v.size)}else{let f=u===void 0?0:u.length,g=n[h.id];if(g===void 0||g.length!==f){g=[];for(let _=0;_<f;_++)g[_]=[_,0];n[h.id]=g}for(let _=0;_<f;_++){let b=g[_];b[0]=_,b[1]=u[_]}g.sort(hv);for(let _=0;_<8;_++)_<f&&g[_][1]?(a[_][0]=g[_][0],a[_][1]=g[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(cv);let v=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let _=0;_<8;_++){let b=a[_],P=b[0],R=b[1];P!==Number.MAX_SAFE_INTEGER&&R?(v&&h.getAttribute("morphTarget"+_)!==v[P]&&h.setAttribute("morphTarget"+_,v[P]),m&&h.getAttribute("morphNormal"+_)!==m[P]&&h.setAttribute("morphNormal"+_,m[P]),s[_]=R,p+=R):(v&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),m&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}let S=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(i,"morphTargetBaseInfluence",S),d.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function dv(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var nl=class extends Un{constructor(t,e,n,s,r,o,a,l,c,h){if(h=h!==void 0?h:Ss,h!==Ss&&h!==Rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ss&&(n=Ji),n===void 0&&h===Rr&&(n=Ms),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:an,this.minFilter=l!==void 0?l:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},cp=new Un,hp=new nl(1,1);hp.compareFunction=sp;var up=new Yo,dp=new nh,fp=new Qo,xf=[],_f=[],vf=new Float32Array(16),yf=new Float32Array(9),bf=new Float32Array(4);function Ir(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=xf[s];if(r===void 0&&(r=new Float32Array(s),xf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function yl(i,t){let e=_f[t];e===void 0&&(e=new Int32Array(t),_f[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function fv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),Qe(e,t)}}function mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),Qe(e,t)}}function gv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),Qe(e,t)}}function xv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(Ke(e,n))return;bf.set(n),i.uniformMatrix2fv(this.addr,!1,bf),Qe(e,n)}}function _v(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(Ke(e,n))return;yf.set(n),i.uniformMatrix3fv(this.addr,!1,yf),Qe(e,n)}}function vv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(Ke(e,n))return;vf.set(n),i.uniformMatrix4fv(this.addr,!1,vf),Qe(e,n)}}function yv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),Qe(e,t)}}function Mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),Qe(e,t)}}function Sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),Qe(e,t)}}function wv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),Qe(e,t)}}function Av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),Qe(e,t)}}function Tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),Qe(e,t)}}function Rv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?hp:cp;e.setTexture2D(t||r,s)}function Cv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||dp,s)}function Pv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||fp,s)}function Lv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||up,s)}function Iv(i){switch(i){case 5126:return fv;case 35664:return pv;case 35665:return mv;case 35666:return gv;case 35674:return xv;case 35675:return _v;case 35676:return vv;case 5124:case 35670:return yv;case 35667:case 35671:return bv;case 35668:case 35672:return Mv;case 35669:case 35673:return Sv;case 5125:return wv;case 36294:return Ev;case 36295:return Av;case 36296:return Tv;case 35678:case 36198:case 36298:case 36306:case 35682:return Rv;case 35679:case 36299:case 36307:return Cv;case 35680:case 36300:case 36308:case 36293:return Pv;case 36289:case 36303:case 36311:case 36292:return Lv}}function Dv(i,t){i.uniform1fv(this.addr,t)}function Uv(i,t){let e=Ir(t,this.size,2);i.uniform2fv(this.addr,e)}function Nv(i,t){let e=Ir(t,this.size,3);i.uniform3fv(this.addr,e)}function Ov(i,t){let e=Ir(t,this.size,4);i.uniform4fv(this.addr,e)}function Fv(i,t){let e=Ir(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Bv(i,t){let e=Ir(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function zv(i,t){let e=Ir(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function kv(i,t){i.uniform1iv(this.addr,t)}function Hv(i,t){i.uniform2iv(this.addr,t)}function Gv(i,t){i.uniform3iv(this.addr,t)}function Vv(i,t){i.uniform4iv(this.addr,t)}function Wv(i,t){i.uniform1uiv(this.addr,t)}function Xv(i,t){i.uniform2uiv(this.addr,t)}function qv(i,t){i.uniform3uiv(this.addr,t)}function Yv(i,t){i.uniform4uiv(this.addr,t)}function $v(i,t,e){let n=this.cache,s=t.length,r=yl(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||cp,r[o])}function Zv(i,t,e){let n=this.cache,s=t.length,r=yl(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||dp,r[o])}function Jv(i,t,e){let n=this.cache,s=t.length,r=yl(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||fp,r[o])}function jv(i,t,e){let n=this.cache,s=t.length,r=yl(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||up,r[o])}function Kv(i){switch(i){case 5126:return Dv;case 35664:return Uv;case 35665:return Nv;case 35666:return Ov;case 35674:return Fv;case 35675:return Bv;case 35676:return zv;case 5124:case 35670:return kv;case 35667:case 35671:return Hv;case 35668:case 35672:return Gv;case 35669:case 35673:return Vv;case 5125:return Wv;case 36294:return Xv;case 36295:return qv;case 36296:return Yv;case 35678:case 36198:case 36298:case 36306:case 35682:return $v;case 35679:case 36299:case 36307:return Zv;case 35680:case 36300:case 36308:case 36293:return Jv;case 36289:case 36303:case 36311:case 36292:return jv}}var oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Iv(e.type)}},lh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Kv(e.type)}},ch=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Hc=/(\w+)(\])?(\[|\.)?/g;function Mf(i,t){i.seq.push(t),i.map[t.id]=t}function Qv(i,t,e){let n=i.name,s=n.length;for(Hc.lastIndex=0;;){let r=Hc.exec(n),o=Hc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Mf(e,c===void 0?new oh(a,i,t):new lh(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new ch(a),Mf(e,d)),e=d}}}var Er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Qv(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Sf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ty=37297,ey=0;function ny(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function iy(i){let t=Ae.getPrimaries(Ae.workingColorSpace),e=Ae.getPrimaries(i),n;switch(t===e?n="":t===Ho&&e===ko?n="LinearDisplayP3ToLinearSRGB":t===ko&&e===Ho&&(n="LinearSRGBToLinearDisplayP3"),i){case Ui:case xl:return[n,"LinearTransferOETF"];case on:case Hh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function wf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ny(i.getShaderSource(t),o)}else return s}function sy(i,t){let e=iy(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function ry(i,t){let e;switch(t){case u0:e="Linear";break;case d0:e="Reinhard";break;case f0:e="OptimizedCineon";break;case p0:e="ACESFilmic";break;case g0:e="AgX";break;case m0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function ay(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(br).join(`
`)}function oy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(br).join(`
`)}function ly(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function cy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function br(i){return i!==""}function Ef(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Af(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hy=/^[ \t]*#include +<([\w\d./]+)>/gm;function hh(i){return i.replace(hy,dy)}var uy=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function dy(i,t){let e=oe[t];if(e===void 0){let n=uy.get(t);if(n!==void 0)e=oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return hh(e)}var fy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tf(i){return i.replace(fy,py)}function py(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rf(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function my(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Yf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===zm?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ii&&(t="SHADOWMAP_TYPE_VSM"),t}function gy(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ar:case Tr:t="ENVMAP_TYPE_CUBE";break;case gl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function xy(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Tr:t="ENVMAP_MODE_REFRACTION";break}return t}function _y(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $f:t="ENVMAP_BLENDING_MULTIPLY";break;case c0:t="ENVMAP_BLENDING_MIX";break;case h0:t="ENVMAP_BLENDING_ADD";break}return t}function vy(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function yy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=my(e),c=gy(e),h=xy(e),d=_y(e),u=vy(e),f=e.isWebGL2?"":ay(e),g=oy(e),v=ly(r),m=s.createProgram(),p,S,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(br).join(`
`),p.length>0&&(p+=`
`),S=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(br).join(`
`),S.length>0&&(S+=`
`)):(p=[Rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(br).join(`
`),S=[f,Rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qi?"#define TONE_MAPPING":"",e.toneMapping!==Qi?oe.tonemapping_pars_fragment:"",e.toneMapping!==Qi?ry("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,sy("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(br).join(`
`)),o=hh(o),o=Ef(o,e),o=Af(o,e),a=hh(a),a=Ef(a,e),a=Af(a,e),o=Tf(o),a=Tf(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,S=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===qd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);let b=_+p+o,P=_+S+a,R=Sf(s,s.VERTEX_SHADER,b),C=Sf(s,s.FRAGMENT_SHADER,P);s.attachShader(m,R),s.attachShader(m,C),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function $(H){if(i.debug.checkShaderErrors){let it=s.getProgramInfoLog(m).trim(),I=s.getShaderInfoLog(R).trim(),F=s.getShaderInfoLog(C).trim(),Y=!0,Q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,R,C);else{let Z=wf(s,R,"vertex"),G=wf(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+it+`
`+Z+`
`+G)}else it!==""?console.warn("THREE.WebGLProgram: Program Info Log:",it):(I===""||F==="")&&(Q=!1);Q&&(H.diagnostics={runnable:Y,programLog:it,vertexShader:{log:I,prefix:p},fragmentShader:{log:F,prefix:S}})}s.deleteShader(R),s.deleteShader(C),M=new Er(s,m),A=cy(s,m)}let M;this.getUniforms=function(){return M===void 0&&$(this),M};let A;this.getAttributes=function(){return A===void 0&&$(this),A};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(m,ty)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ey++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=R,this.fragmentShader=C,this}var by=0,uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new dh(t),e.set(t,n)),n}},dh=class{constructor(t){this.id=by++,this.code=t,this.usedTimes=0}};function My(i,t,e,n,s,r,o){let a=new Zo,l=new uh,c=[],h=s.isWebGL2,d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return M===0?"uv":`uv${M}`}function m(M,A,O,H,it){let I=H.fog,F=it.geometry,Y=M.isMeshStandardMaterial?H.environment:null,Q=(M.isMeshStandardMaterial?e:t).get(M.envMap||Y),Z=Q&&Q.mapping===gl?Q.image.height:null,G=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let at=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ht=at!==void 0?at.length:0,Tt=0;F.morphAttributes.position!==void 0&&(Tt=1),F.morphAttributes.normal!==void 0&&(Tt=2),F.morphAttributes.color!==void 0&&(Tt=3);let J,ot,St,Ut;if(G){let tn=Sn[G];J=tn.vertexShader,ot=tn.fragmentShader}else J=M.vertexShader,ot=M.fragmentShader,l.update(M),St=l.getVertexShaderID(M),Ut=l.getFragmentShaderID(M);let Pt=i.getRenderTarget(),Ht=it.isInstancedMesh===!0,Gt=it.isBatchedMesh===!0,Ot=!!M.map,Xt=!!M.matcap,U=!!Q,Mt=!!M.aoMap,rt=!!M.lightMap,j=!!M.bumpMap,q=!!M.normalMap,_t=!!M.displacementMap,bt=!!M.emissiveMap,w=!!M.metalnessMap,y=!!M.roughnessMap,B=M.anisotropy>0,mt=M.clearcoat>0,dt=M.iridescence>0,lt=M.sheen>0,Lt=M.transmission>0,vt=B&&!!M.anisotropyMap,wt=mt&&!!M.clearcoatMap,Dt=mt&&!!M.clearcoatNormalMap,Vt=mt&&!!M.clearcoatRoughnessMap,ut=dt&&!!M.iridescenceMap,ie=dt&&!!M.iridescenceThicknessMap,L=lt&&!!M.sheenColorMap,ft=lt&&!!M.sheenRoughnessMap,yt=!!M.specularMap,gt=!!M.specularColorMap,Ft=!!M.specularIntensityMap,ee=Lt&&!!M.transmissionMap,le=Lt&&!!M.thicknessMap,re=!!M.gradientMap,Et=!!M.alphaMap,N=M.alphaTest>0,Rt=!!M.alphaHash,At=!!M.extensions,Yt=!!F.attributes.uv1,Wt=!!F.attributes.uv2,pe=!!F.attributes.uv3,me=Qi;return M.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(me=i.toneMapping),{isWebGL2:h,shaderID:G,shaderType:M.type,shaderName:M.name,vertexShader:J,fragmentShader:ot,defines:M.defines,customVertexShaderID:St,customFragmentShaderID:Ut,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Gt,instancing:Ht,instancingColor:Ht&&it.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:Pt===null?i.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:Ui,map:Ot,matcap:Xt,envMap:U,envMapMode:U&&Q.mapping,envMapCubeUVHeight:Z,aoMap:Mt,lightMap:rt,bumpMap:j,normalMap:q,displacementMap:u&&_t,emissiveMap:bt,normalMapObjectSpace:q&&M.normalMapType===R0,normalMapTangentSpace:q&&M.normalMapType===T0,metalnessMap:w,roughnessMap:y,anisotropy:B,anisotropyMap:vt,clearcoat:mt,clearcoatMap:wt,clearcoatNormalMap:Dt,clearcoatRoughnessMap:Vt,iridescence:dt,iridescenceMap:ut,iridescenceThicknessMap:ie,sheen:lt,sheenColorMap:L,sheenRoughnessMap:ft,specularMap:yt,specularColorMap:gt,specularIntensityMap:Ft,transmission:Lt,transmissionMap:ee,thicknessMap:le,gradientMap:re,opaque:M.transparent===!1&&M.blending===Sr,alphaMap:Et,alphaTest:N,alphaHash:Rt,combine:M.combine,mapUv:Ot&&v(M.map.channel),aoMapUv:Mt&&v(M.aoMap.channel),lightMapUv:rt&&v(M.lightMap.channel),bumpMapUv:j&&v(M.bumpMap.channel),normalMapUv:q&&v(M.normalMap.channel),displacementMapUv:_t&&v(M.displacementMap.channel),emissiveMapUv:bt&&v(M.emissiveMap.channel),metalnessMapUv:w&&v(M.metalnessMap.channel),roughnessMapUv:y&&v(M.roughnessMap.channel),anisotropyMapUv:vt&&v(M.anisotropyMap.channel),clearcoatMapUv:wt&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Vt&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:L&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:ft&&v(M.sheenRoughnessMap.channel),specularMapUv:yt&&v(M.specularMap.channel),specularColorMapUv:gt&&v(M.specularColorMap.channel),specularIntensityMapUv:Ft&&v(M.specularIntensityMap.channel),transmissionMapUv:ee&&v(M.transmissionMap.channel),thicknessMapUv:le&&v(M.thicknessMap.channel),alphaMapUv:Et&&v(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(q||B),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,vertexUv1s:Yt,vertexUv2s:Wt,vertexUv3s:pe,pointsUvs:it.isPoints===!0&&!!F.attributes.uv&&(Ot||Et),fog:!!I,useFog:M.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:it.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:Tt,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Ot&&M.map.isVideoTexture===!0&&Ae.getTransfer(M.map.colorSpace)===Le,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===wn,flipSided:M.side===ln,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:At&&M.extensions.derivatives===!0,extensionFragDepth:At&&M.extensions.fragDepth===!0,extensionDrawBuffers:At&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:At&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:At&&M.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function p(M){let A=[];if(M.shaderID?A.push(M.shaderID):(A.push(M.customVertexShaderID),A.push(M.customFragmentShaderID)),M.defines!==void 0)for(let O in M.defines)A.push(O),A.push(M.defines[O]);return M.isRawShaderMaterial===!1&&(S(A,M),_(A,M),A.push(i.outputColorSpace)),A.push(M.customProgramCacheKey),A.join()}function S(M,A){M.push(A.precision),M.push(A.outputColorSpace),M.push(A.envMapMode),M.push(A.envMapCubeUVHeight),M.push(A.mapUv),M.push(A.alphaMapUv),M.push(A.lightMapUv),M.push(A.aoMapUv),M.push(A.bumpMapUv),M.push(A.normalMapUv),M.push(A.displacementMapUv),M.push(A.emissiveMapUv),M.push(A.metalnessMapUv),M.push(A.roughnessMapUv),M.push(A.anisotropyMapUv),M.push(A.clearcoatMapUv),M.push(A.clearcoatNormalMapUv),M.push(A.clearcoatRoughnessMapUv),M.push(A.iridescenceMapUv),M.push(A.iridescenceThicknessMapUv),M.push(A.sheenColorMapUv),M.push(A.sheenRoughnessMapUv),M.push(A.specularMapUv),M.push(A.specularColorMapUv),M.push(A.specularIntensityMapUv),M.push(A.transmissionMapUv),M.push(A.thicknessMapUv),M.push(A.combine),M.push(A.fogExp2),M.push(A.sizeAttenuation),M.push(A.morphTargetsCount),M.push(A.morphAttributeCount),M.push(A.numDirLights),M.push(A.numPointLights),M.push(A.numSpotLights),M.push(A.numSpotLightMaps),M.push(A.numHemiLights),M.push(A.numRectAreaLights),M.push(A.numDirLightShadows),M.push(A.numPointLightShadows),M.push(A.numSpotLightShadows),M.push(A.numSpotLightShadowsWithMaps),M.push(A.numLightProbes),M.push(A.shadowMapType),M.push(A.toneMapping),M.push(A.numClippingPlanes),M.push(A.numClipIntersection),M.push(A.depthPacking)}function _(M,A){a.disableAll(),A.isWebGL2&&a.enable(0),A.supportsVertexTextures&&a.enable(1),A.instancing&&a.enable(2),A.instancingColor&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),M.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.skinning&&a.enable(4),A.morphTargets&&a.enable(5),A.morphNormals&&a.enable(6),A.morphColors&&a.enable(7),A.premultipliedAlpha&&a.enable(8),A.shadowMapEnabled&&a.enable(9),A.useLegacyLights&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function b(M){let A=g[M.type],O;if(A){let H=Sn[A];O=vl.clone(H.uniforms)}else O=M.uniforms;return O}function P(M,A){let O;for(let H=0,it=c.length;H<it;H++){let I=c[H];if(I.cacheKey===A){O=I,++O.usedTimes;break}}return O===void 0&&(O=new yy(i,A,M,r),c.push(O)),O}function R(M){if(--M.usedTimes===0){let A=c.indexOf(M);c[A]=c[c.length-1],c.pop(),M.destroy()}}function C(M){l.remove(M)}function $(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:P,releaseProgram:R,releaseShaderCache:C,programs:c,dispose:$}}function Sy(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function wy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Cf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Pf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,f,g,v,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=v,p.group=m),t++,p}function a(d,u,f,g,v,m){let p=o(d,u,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,u,f,g,v,m){let p=o(d,u,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||wy),n.length>1&&n.sort(u||Cf),s.length>1&&s.sort(u||Cf)}function h(){for(let d=t,u=i.length;d<u;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Ey(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Pf,i.set(n,[o])):s>=r.length?(o=new Pf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ay(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Nt};break;case"SpotLight":e={position:new D,direction:new D,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function Ty(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ry=0;function Cy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Py(i,t){let e=new Ay,n=Ty(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new D);let r=new D,o=new Ce,a=new Ce;function l(h,d){let u=0,f=0,g=0;for(let H=0;H<9;H++)s.probe[H].set(0,0,0);let v=0,m=0,p=0,S=0,_=0,b=0,P=0,R=0,C=0,$=0,M=0;h.sort(Cy);let A=d===!0?Math.PI:1;for(let H=0,it=h.length;H<it;H++){let I=h[H],F=I.color,Y=I.intensity,Q=I.distance,Z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=F.r*Y*A,f+=F.g*Y*A,g+=F.b*Y*A;else if(I.isLightProbe){for(let G=0;G<9;G++)s.probe[G].addScaledVector(I.sh.coefficients[G],Y);M++}else if(I.isDirectionalLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity*A),I.castShadow){let at=I.shadow,ht=n.get(I);ht.shadowBias=at.bias,ht.shadowNormalBias=at.normalBias,ht.shadowRadius=at.radius,ht.shadowMapSize=at.mapSize,s.directionalShadow[v]=ht,s.directionalShadowMap[v]=Z,s.directionalShadowMatrix[v]=I.shadow.matrix,b++}s.directional[v]=G,v++}else if(I.isSpotLight){let G=e.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(F).multiplyScalar(Y*A),G.distance=Q,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,s.spot[p]=G;let at=I.shadow;if(I.map&&(s.spotLightMap[C]=I.map,C++,at.updateMatrices(I),I.castShadow&&$++),s.spotLightMatrix[p]=at.matrix,I.castShadow){let ht=n.get(I);ht.shadowBias=at.bias,ht.shadowNormalBias=at.normalBias,ht.shadowRadius=at.radius,ht.shadowMapSize=at.mapSize,s.spotShadow[p]=ht,s.spotShadowMap[p]=Z,R++}p++}else if(I.isRectAreaLight){let G=e.get(I);G.color.copy(F).multiplyScalar(Y),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),s.rectArea[S]=G,S++}else if(I.isPointLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity*A),G.distance=I.distance,G.decay=I.decay,I.castShadow){let at=I.shadow,ht=n.get(I);ht.shadowBias=at.bias,ht.shadowNormalBias=at.normalBias,ht.shadowRadius=at.radius,ht.shadowMapSize=at.mapSize,ht.shadowCameraNear=at.camera.near,ht.shadowCameraFar=at.camera.far,s.pointShadow[m]=ht,s.pointShadowMap[m]=Z,s.pointShadowMatrix[m]=I.shadow.matrix,P++}s.point[m]=G,m++}else if(I.isHemisphereLight){let G=e.get(I);G.skyColor.copy(I.color).multiplyScalar(Y*A),G.groundColor.copy(I.groundColor).multiplyScalar(Y*A),s.hemi[_]=G,_++}}S>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ct.LTC_FLOAT_1,s.rectAreaLTC2=Ct.LTC_FLOAT_2):(s.rectAreaLTC1=Ct.LTC_HALF_1,s.rectAreaLTC2=Ct.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ct.LTC_FLOAT_1,s.rectAreaLTC2=Ct.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ct.LTC_HALF_1,s.rectAreaLTC2=Ct.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=u,s.ambient[1]=f,s.ambient[2]=g;let O=s.hash;(O.directionalLength!==v||O.pointLength!==m||O.spotLength!==p||O.rectAreaLength!==S||O.hemiLength!==_||O.numDirectionalShadows!==b||O.numPointShadows!==P||O.numSpotShadows!==R||O.numSpotMaps!==C||O.numLightProbes!==M)&&(s.directional.length=v,s.spot.length=p,s.rectArea.length=S,s.point.length=m,s.hemi.length=_,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=R+C-$,s.spotLightMap.length=C,s.numSpotLightShadowsWithMaps=$,s.numLightProbes=M,O.directionalLength=v,O.pointLength=m,O.spotLength=p,O.rectAreaLength=S,O.hemiLength=_,O.numDirectionalShadows=b,O.numPointShadows=P,O.numSpotShadows=R,O.numSpotMaps=C,O.numLightProbes=M,s.version=Ry++)}function c(h,d){let u=0,f=0,g=0,v=0,m=0,p=d.matrixWorldInverse;for(let S=0,_=h.length;S<_;S++){let b=h[S];if(b.isDirectionalLight){let P=s.directional[u];P.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(p),u++}else if(b.isSpotLight){let P=s.spot[g];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(p),P.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(p),g++}else if(b.isRectAreaLight){let P=s.rectArea[v];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(p),a.identity(),o.copy(b.matrixWorld),o.premultiply(p),a.extractRotation(o),P.halfWidth.set(b.width*.5,0,0),P.halfHeight.set(0,b.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let P=s.point[f];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let P=s.hemi[m];P.direction.setFromMatrixPosition(b.matrixWorld),P.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:s}}function Lf(i,t){let e=new Py(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(d){n.push(d)}function a(d){s.push(d)}function l(d){e.setup(n,d)}function c(d){e.setupView(n,d)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Ly(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),l;return a===void 0?(l=new Lf(i,t),e.set(r,[l])):o>=a.length?(l=new Lf(i,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:n,dispose:s}}var fh=class extends ns{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=E0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ph=class extends ns{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Iy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dy=`uniform sampler2D shadow_pass;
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
}`;function Uy(i,t,e){let n=new tl,s=new pt,r=new pt,o=new Oe,a=new fh({depthPacking:A0}),l=new ph,c={},h=e.maxTextureSize,d={[es]:ln,[ln]:es,[wn]:wn},u=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Iy,fragmentShader:Dy}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new fe;g.setAttribute("position",new ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ie(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yf;let p=this.type;this.render=function(R,C,$){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let M=i.getRenderTarget(),A=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Ki),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let it=p!==Ii&&this.type===Ii,I=p===Ii&&this.type!==Ii;for(let F=0,Y=R.length;F<Y;F++){let Q=R[F],Z=Q.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let G=Z.getFrameExtents();if(s.multiply(G),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,Z.mapSize.y=r.y)),Z.map===null||it===!0||I===!0){let ht=this.type!==Ii?{minFilter:an,magFilter:an}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Ni(s.x,s.y,ht),Z.map.texture.name=Q.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();let at=Z.getViewportCount();for(let ht=0;ht<at;ht++){let Tt=Z.getViewport(ht);o.set(r.x*Tt.x,r.y*Tt.y,r.x*Tt.z,r.y*Tt.w),H.viewport(o),Z.updateMatrices(Q,ht),n=Z.getFrustum(),b(C,$,Z.camera,Q,this.type)}Z.isPointLightShadow!==!0&&this.type===Ii&&S(Z,$),Z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,A,O)};function S(R,C){let $=t.update(v);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Ni(s.x,s.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(C,null,$,u,v,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(C,null,$,f,v,null)}function _(R,C,$,M){let A=null,O=$.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(O!==void 0)A=O;else if(A=$.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let H=A.uuid,it=C.uuid,I=c[H];I===void 0&&(I={},c[H]=I);let F=I[it];F===void 0&&(F=A.clone(),I[it]=F,C.addEventListener("dispose",P)),A=F}if(A.visible=C.visible,A.wireframe=C.wireframe,M===Ii?A.side=C.shadowSide!==null?C.shadowSide:C.side:A.side=C.shadowSide!==null?C.shadowSide:d[C.side],A.alphaMap=C.alphaMap,A.alphaTest=C.alphaTest,A.map=C.map,A.clipShadows=C.clipShadows,A.clippingPlanes=C.clippingPlanes,A.clipIntersection=C.clipIntersection,A.displacementMap=C.displacementMap,A.displacementScale=C.displacementScale,A.displacementBias=C.displacementBias,A.wireframeLinewidth=C.wireframeLinewidth,A.linewidth=C.linewidth,$.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let H=i.properties.get(A);H.light=$}return A}function b(R,C,$,M,A){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&A===Ii)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld);let it=t.update(R),I=R.material;if(Array.isArray(I)){let F=it.groups;for(let Y=0,Q=F.length;Y<Q;Y++){let Z=F[Y],G=I[Z.materialIndex];if(G&&G.visible){let at=_(R,G,M,A);R.onBeforeShadow(i,R,C,$,it,at,Z),i.renderBufferDirect($,null,it,at,R,Z),R.onAfterShadow(i,R,C,$,it,at,Z)}}}else if(I.visible){let F=_(R,I,M,A);R.onBeforeShadow(i,R,C,$,it,F,null),i.renderBufferDirect($,null,it,F,R,null),R.onAfterShadow(i,R,C,$,it,F,null)}}let H=R.children;for(let it=0,I=H.length;it<I;it++)b(H[it],C,$,M,A)}function P(R){R.target.removeEventListener("dispose",P);for(let $ in c){let M=c[$],A=R.target.uuid;A in M&&(M[A].dispose(),delete M[A])}}}function Ny(i,t,e){let n=e.isWebGL2;function s(){let N=!1,Rt=new Oe,At=null,Yt=new Oe(0,0,0,0);return{setMask:function(Wt){At!==Wt&&!N&&(i.colorMask(Wt,Wt,Wt,Wt),At=Wt)},setLocked:function(Wt){N=Wt},setClear:function(Wt,pe,me,ke,tn){tn===!0&&(Wt*=ke,pe*=ke,me*=ke),Rt.set(Wt,pe,me,ke),Yt.equals(Rt)===!1&&(i.clearColor(Wt,pe,me,ke),Yt.copy(Rt))},reset:function(){N=!1,At=null,Yt.set(-1,0,0,0)}}}function r(){let N=!1,Rt=null,At=null,Yt=null;return{setTest:function(Wt){Wt?Gt(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(Wt){Rt!==Wt&&!N&&(i.depthMask(Wt),Rt=Wt)},setFunc:function(Wt){if(At!==Wt){switch(Wt){case n0:i.depthFunc(i.NEVER);break;case i0:i.depthFunc(i.ALWAYS);break;case s0:i.depthFunc(i.LESS);break;case Oo:i.depthFunc(i.LEQUAL);break;case r0:i.depthFunc(i.EQUAL);break;case a0:i.depthFunc(i.GEQUAL);break;case o0:i.depthFunc(i.GREATER);break;case l0:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=Wt}},setLocked:function(Wt){N=Wt},setClear:function(Wt){Yt!==Wt&&(i.clearDepth(Wt),Yt=Wt)},reset:function(){N=!1,Rt=null,At=null,Yt=null}}}function o(){let N=!1,Rt=null,At=null,Yt=null,Wt=null,pe=null,me=null,ke=null,tn=null;return{setTest:function(ye){N||(ye?Gt(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(ye){Rt!==ye&&!N&&(i.stencilMask(ye),Rt=ye)},setFunc:function(ye,Je,Rn){(At!==ye||Yt!==Je||Wt!==Rn)&&(i.stencilFunc(ye,Je,Rn),At=ye,Yt=Je,Wt=Rn)},setOp:function(ye,Je,Rn){(pe!==ye||me!==Je||ke!==Rn)&&(i.stencilOp(ye,Je,Rn),pe=ye,me=Je,ke=Rn)},setLocked:function(ye){N=ye},setClear:function(ye){tn!==ye&&(i.clearStencil(ye),tn=ye)},reset:function(){N=!1,Rt=null,At=null,Yt=null,Wt=null,pe=null,me=null,ke=null,tn=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,d=new WeakMap,u={},f={},g=new WeakMap,v=[],m=null,p=!1,S=null,_=null,b=null,P=null,R=null,C=null,$=null,M=new Nt(0,0,0),A=0,O=!1,H=null,it=null,I=null,F=null,Y=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,G=0,at=i.getParameter(i.VERSION);at.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(at)[1]),Z=G>=1):at.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(at)[1]),Z=G>=2);let ht=null,Tt={},J=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),St=new Oe().fromArray(J),Ut=new Oe().fromArray(ot);function Pt(N,Rt,At,Yt){let Wt=new Uint8Array(4),pe=i.createTexture();i.bindTexture(N,pe),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let me=0;me<At;me++)n&&(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)?i.texImage3D(Rt,0,i.RGBA,1,1,Yt,0,i.RGBA,i.UNSIGNED_BYTE,Wt):i.texImage2D(Rt+me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Wt);return pe}let Ht={};Ht[i.TEXTURE_2D]=Pt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ht[i.TEXTURE_CUBE_MAP]=Pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Ht[i.TEXTURE_2D_ARRAY]=Pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ht[i.TEXTURE_3D]=Pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Gt(i.DEPTH_TEST),l.setFunc(Oo),bt(!1),w(ud),Gt(i.CULL_FACE),q(Ki);function Gt(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function Ot(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function Xt(N,Rt){return f[N]!==Rt?(i.bindFramebuffer(N,Rt),f[N]=Rt,n&&(N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Rt),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Rt)),!0):!1}function U(N,Rt){let At=v,Yt=!1;if(N)if(At=g.get(Rt),At===void 0&&(At=[],g.set(Rt,At)),N.isWebGLMultipleRenderTargets){let Wt=N.texture;if(At.length!==Wt.length||At[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,me=Wt.length;pe<me;pe++)At[pe]=i.COLOR_ATTACHMENT0+pe;At.length=Wt.length,Yt=!0}}else At[0]!==i.COLOR_ATTACHMENT0&&(At[0]=i.COLOR_ATTACHMENT0,Yt=!0);else At[0]!==i.BACK&&(At[0]=i.BACK,Yt=!0);Yt&&(e.isWebGL2?i.drawBuffers(At):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(At))}function Mt(N){return m!==N?(i.useProgram(N),m=N,!0):!1}let rt={[ys]:i.FUNC_ADD,[Hm]:i.FUNC_SUBTRACT,[Gm]:i.FUNC_REVERSE_SUBTRACT};if(n)rt[pd]=i.MIN,rt[md]=i.MAX;else{let N=t.get("EXT_blend_minmax");N!==null&&(rt[pd]=N.MIN_EXT,rt[md]=N.MAX_EXT)}let j={[Vm]:i.ZERO,[Wm]:i.ONE,[Xm]:i.SRC_COLOR,[qc]:i.SRC_ALPHA,[jm]:i.SRC_ALPHA_SATURATE,[Zm]:i.DST_COLOR,[Ym]:i.DST_ALPHA,[qm]:i.ONE_MINUS_SRC_COLOR,[Yc]:i.ONE_MINUS_SRC_ALPHA,[Jm]:i.ONE_MINUS_DST_COLOR,[$m]:i.ONE_MINUS_DST_ALPHA,[Km]:i.CONSTANT_COLOR,[Qm]:i.ONE_MINUS_CONSTANT_COLOR,[t0]:i.CONSTANT_ALPHA,[e0]:i.ONE_MINUS_CONSTANT_ALPHA};function q(N,Rt,At,Yt,Wt,pe,me,ke,tn,ye){if(N===Ki){p===!0&&(Ot(i.BLEND),p=!1);return}if(p===!1&&(Gt(i.BLEND),p=!0),N!==km){if(N!==S||ye!==O){if((_!==ys||R!==ys)&&(i.blendEquation(i.FUNC_ADD),_=ys,R=ys),ye)switch(N){case Sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case No:i.blendFunc(i.ONE,i.ONE);break;case dd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case No:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case dd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}b=null,P=null,C=null,$=null,M.set(0,0,0),A=0,S=N,O=ye}return}Wt=Wt||Rt,pe=pe||At,me=me||Yt,(Rt!==_||Wt!==R)&&(i.blendEquationSeparate(rt[Rt],rt[Wt]),_=Rt,R=Wt),(At!==b||Yt!==P||pe!==C||me!==$)&&(i.blendFuncSeparate(j[At],j[Yt],j[pe],j[me]),b=At,P=Yt,C=pe,$=me),(ke.equals(M)===!1||tn!==A)&&(i.blendColor(ke.r,ke.g,ke.b,tn),M.copy(ke),A=tn),S=N,O=!1}function _t(N,Rt){N.side===wn?Ot(i.CULL_FACE):Gt(i.CULL_FACE);let At=N.side===ln;Rt&&(At=!At),bt(At),N.blending===Sr&&N.transparent===!1?q(Ki):q(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),l.setFunc(N.depthFunc),l.setTest(N.depthTest),l.setMask(N.depthWrite),a.setMask(N.colorWrite);let Yt=N.stencilWrite;c.setTest(Yt),Yt&&(c.setMask(N.stencilWriteMask),c.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),c.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),B(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Gt(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function bt(N){H!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),H=N)}function w(N){N!==Fm?(Gt(i.CULL_FACE),N!==it&&(N===ud?i.cullFace(i.BACK):N===Bm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),it=N}function y(N){N!==I&&(Z&&i.lineWidth(N),I=N)}function B(N,Rt,At){N?(Gt(i.POLYGON_OFFSET_FILL),(F!==Rt||Y!==At)&&(i.polygonOffset(Rt,At),F=Rt,Y=At)):Ot(i.POLYGON_OFFSET_FILL)}function mt(N){N?Gt(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function dt(N){N===void 0&&(N=i.TEXTURE0+Q-1),ht!==N&&(i.activeTexture(N),ht=N)}function lt(N,Rt,At){At===void 0&&(ht===null?At=i.TEXTURE0+Q-1:At=ht);let Yt=Tt[At];Yt===void 0&&(Yt={type:void 0,texture:void 0},Tt[At]=Yt),(Yt.type!==N||Yt.texture!==Rt)&&(ht!==At&&(i.activeTexture(At),ht=At),i.bindTexture(N,Rt||Ht[N]),Yt.type=N,Yt.texture=Rt)}function Lt(){let N=Tt[ht];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function vt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function wt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Vt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ie(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function L(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function yt(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function gt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ft(N){St.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),St.copy(N))}function ee(N){Ut.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Ut.copy(N))}function le(N,Rt){let At=d.get(Rt);At===void 0&&(At=new WeakMap,d.set(Rt,At));let Yt=At.get(N);Yt===void 0&&(Yt=i.getUniformBlockIndex(Rt,N.name),At.set(N,Yt))}function re(N,Rt){let Yt=d.get(Rt).get(N);h.get(Rt)!==Yt&&(i.uniformBlockBinding(Rt,Yt,N.__bindingPointIndex),h.set(Rt,Yt))}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ht=null,Tt={},f={},g=new WeakMap,v=[],m=null,p=!1,S=null,_=null,b=null,P=null,R=null,C=null,$=null,M=new Nt(0,0,0),A=0,O=!1,H=null,it=null,I=null,F=null,Y=null,St.set(0,0,i.canvas.width,i.canvas.height),Ut.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Gt,disable:Ot,bindFramebuffer:Xt,drawBuffers:U,useProgram:Mt,setBlending:q,setMaterial:_t,setFlipSided:bt,setCullFace:w,setLineWidth:y,setPolygonOffset:B,setScissorTest:mt,activeTexture:dt,bindTexture:lt,unbindTexture:Lt,compressedTexImage2D:vt,compressedTexImage3D:wt,texImage2D:yt,texImage3D:gt,updateUBOMapping:le,uniformBlockBinding:re,texStorage2D:L,texStorage3D:ft,texSubImage2D:Dt,texSubImage3D:Vt,compressedTexSubImage2D:ut,compressedTexSubImage3D:ie,scissor:Ft,viewport:ee,reset:Et}}function Oy(i,t,e,n,s,r,o){let a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,y){return f?new OffscreenCanvas(w,y):Wo("canvas")}function v(w,y,B,mt){let dt=1;if((w.width>mt||w.height>mt)&&(dt=mt/Math.max(w.width,w.height)),dt<1||y===!0)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap){let lt=y?Vo:Math.floor,Lt=lt(dt*w.width),vt=lt(dt*w.height);d===void 0&&(d=g(Lt,vt));let wt=B?g(Lt,vt):d;return wt.width=Lt,wt.height=vt,wt.getContext("2d").drawImage(w,0,0,Lt,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+w.width+"x"+w.height+") to ("+Lt+"x"+vt+")."),wt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+w.width+"x"+w.height+")."),w;return w}function m(w){return th(w.width)&&th(w.height)}function p(w){return a?!1:w.wrapS!==ii||w.wrapT!==ii||w.minFilter!==an&&w.minFilter!==An}function S(w,y){return w.generateMipmaps&&y&&w.minFilter!==an&&w.minFilter!==An}function _(w){i.generateMipmap(w)}function b(w,y,B,mt,dt=!1){if(a===!1)return y;if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let lt=y;if(y===i.RED&&(B===i.FLOAT&&(lt=i.R32F),B===i.HALF_FLOAT&&(lt=i.R16F),B===i.UNSIGNED_BYTE&&(lt=i.R8)),y===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(lt=i.R8UI),B===i.UNSIGNED_SHORT&&(lt=i.R16UI),B===i.UNSIGNED_INT&&(lt=i.R32UI),B===i.BYTE&&(lt=i.R8I),B===i.SHORT&&(lt=i.R16I),B===i.INT&&(lt=i.R32I)),y===i.RG&&(B===i.FLOAT&&(lt=i.RG32F),B===i.HALF_FLOAT&&(lt=i.RG16F),B===i.UNSIGNED_BYTE&&(lt=i.RG8)),y===i.RGBA){let Lt=dt?zo:Ae.getTransfer(mt);B===i.FLOAT&&(lt=i.RGBA32F),B===i.HALF_FLOAT&&(lt=i.RGBA16F),B===i.UNSIGNED_BYTE&&(lt=Lt===Le?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function P(w,y,B){return S(w,B)===!0||w.isFramebufferTexture&&w.minFilter!==an&&w.minFilter!==An?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function R(w){return w===an||w===gd||w===fc?i.NEAREST:i.LINEAR}function C(w){let y=w.target;y.removeEventListener("dispose",C),M(y),y.isVideoTexture&&h.delete(y)}function $(w){let y=w.target;y.removeEventListener("dispose",$),O(y)}function M(w){let y=n.get(w);if(y.__webglInit===void 0)return;let B=w.source,mt=u.get(B);if(mt){let dt=mt[y.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&A(w),Object.keys(mt).length===0&&u.delete(B)}n.remove(w)}function A(w){let y=n.get(w);i.deleteTexture(y.__webglTexture);let B=w.source,mt=u.get(B);delete mt[y.__cacheKey],o.memory.textures--}function O(w){let y=w.texture,B=n.get(w),mt=n.get(y);if(mt.__webglTexture!==void 0&&(i.deleteTexture(mt.__webglTexture),o.memory.textures--),w.depthTexture&&w.depthTexture.dispose(),w.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(B.__webglFramebuffer[dt]))for(let lt=0;lt<B.__webglFramebuffer[dt].length;lt++)i.deleteFramebuffer(B.__webglFramebuffer[dt][lt]);else i.deleteFramebuffer(B.__webglFramebuffer[dt]);B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer[dt])}else{if(Array.isArray(B.__webglFramebuffer))for(let dt=0;dt<B.__webglFramebuffer.length;dt++)i.deleteFramebuffer(B.__webglFramebuffer[dt]);else i.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&i.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let dt=0;dt<B.__webglColorRenderbuffer.length;dt++)B.__webglColorRenderbuffer[dt]&&i.deleteRenderbuffer(B.__webglColorRenderbuffer[dt]);B.__webglDepthRenderbuffer&&i.deleteRenderbuffer(B.__webglDepthRenderbuffer)}if(w.isWebGLMultipleRenderTargets)for(let dt=0,lt=y.length;dt<lt;dt++){let Lt=n.get(y[dt]);Lt.__webglTexture&&(i.deleteTexture(Lt.__webglTexture),o.memory.textures--),n.remove(y[dt])}n.remove(y),n.remove(w)}let H=0;function it(){H=0}function I(){let w=H;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),H+=1,w}function F(w){let y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function Y(w,y){let B=n.get(w);if(w.isVideoTexture&&_t(w),w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){let mt=w.image;if(mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{St(B,w,y);return}}e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+y)}function Q(w,y){let B=n.get(w);if(w.version>0&&B.__version!==w.version){St(B,w,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+y)}function Z(w,y){let B=n.get(w);if(w.version>0&&B.__version!==w.version){St(B,w,y);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+y)}function G(w,y){let B=n.get(w);if(w.version>0&&B.__version!==w.version){Ut(B,w,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+y)}let at={[Jc]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[jc]:i.MIRRORED_REPEAT},ht={[an]:i.NEAREST,[gd]:i.NEAREST_MIPMAP_NEAREST,[fc]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[x0]:i.LINEAR_MIPMAP_NEAREST,[ga]:i.LINEAR_MIPMAP_LINEAR},Tt={[C0]:i.NEVER,[N0]:i.ALWAYS,[P0]:i.LESS,[sp]:i.LEQUAL,[L0]:i.EQUAL,[U0]:i.GEQUAL,[I0]:i.GREATER,[D0]:i.NOTEQUAL};function J(w,y,B){if(B?(i.texParameteri(w,i.TEXTURE_WRAP_S,at[y.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,at[y.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,at[y.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ht[y.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ht[y.minFilter])):(i.texParameteri(w,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(w,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(y.wrapS!==ii||y.wrapT!==ii)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(w,i.TEXTURE_MAG_FILTER,R(y.magFilter)),i.texParameteri(w,i.TEXTURE_MIN_FILTER,R(y.minFilter)),y.minFilter!==an&&y.minFilter!==An&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),y.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Tt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let mt=t.get("EXT_texture_filter_anisotropic");if(y.magFilter===an||y.minFilter!==fc&&y.minFilter!==ga||y.type===ji&&t.has("OES_texture_float_linear")===!1||a===!1&&y.type===xa&&t.has("OES_texture_half_float_linear")===!1)return;(y.anisotropy>1||n.get(y).__currentAnisotropy)&&(i.texParameterf(w,mt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy)}}function ot(w,y){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",C));let mt=y.source,dt=u.get(mt);dt===void 0&&(dt={},u.set(mt,dt));let lt=F(y);if(lt!==w.__cacheKey){dt[lt]===void 0&&(dt[lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),dt[lt].usedTimes++;let Lt=dt[w.__cacheKey];Lt!==void 0&&(dt[w.__cacheKey].usedTimes--,Lt.usedTimes===0&&A(y)),w.__cacheKey=lt,w.__webglTexture=dt[lt].texture}return B}function St(w,y,B){let mt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(mt=i.TEXTURE_3D);let dt=ot(w,y),lt=y.source;e.bindTexture(mt,w.__webglTexture,i.TEXTURE0+B);let Lt=n.get(lt);if(lt.version!==Lt.__version||dt===!0){e.activeTexture(i.TEXTURE0+B);let vt=Ae.getPrimaries(Ae.workingColorSpace),wt=y.colorSpace===Wn?null:Ae.getPrimaries(y.colorSpace),Dt=y.colorSpace===Wn||vt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let Vt=p(y)&&m(y.image)===!1,ut=v(y.image,Vt,!1,s.maxTextureSize);ut=bt(y,ut);let ie=m(ut)||a,L=r.convert(y.format,y.colorSpace),ft=r.convert(y.type),yt=b(y.internalFormat,L,ft,y.colorSpace,y.isVideoTexture);J(mt,y,ie);let gt,Ft=y.mipmaps,ee=a&&y.isVideoTexture!==!0&&yt!==np,le=Lt.__version===void 0||dt===!0,re=P(y,ut,ie);if(y.isDepthTexture)yt=i.DEPTH_COMPONENT,a?y.type===ji?yt=i.DEPTH_COMPONENT32F:y.type===Ji?yt=i.DEPTH_COMPONENT24:y.type===Ms?yt=i.DEPTH24_STENCIL8:yt=i.DEPTH_COMPONENT16:y.type===ji&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),y.format===Ss&&yt===i.DEPTH_COMPONENT&&y.type!==zh&&y.type!==Ji&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),y.type=Ji,ft=r.convert(y.type)),y.format===Rr&&yt===i.DEPTH_COMPONENT&&(yt=i.DEPTH_STENCIL,y.type!==Ms&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),y.type=Ms,ft=r.convert(y.type))),le&&(ee?e.texStorage2D(i.TEXTURE_2D,1,yt,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,yt,ut.width,ut.height,0,L,ft,null));else if(y.isDataTexture)if(Ft.length>0&&ie){ee&&le&&e.texStorage2D(i.TEXTURE_2D,re,yt,Ft[0].width,Ft[0].height);for(let Et=0,N=Ft.length;Et<N;Et++)gt=Ft[Et],ee?e.texSubImage2D(i.TEXTURE_2D,Et,0,0,gt.width,gt.height,L,ft,gt.data):e.texImage2D(i.TEXTURE_2D,Et,yt,gt.width,gt.height,0,L,ft,gt.data);y.generateMipmaps=!1}else ee?(le&&e.texStorage2D(i.TEXTURE_2D,re,yt,ut.width,ut.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut.width,ut.height,L,ft,ut.data)):e.texImage2D(i.TEXTURE_2D,0,yt,ut.width,ut.height,0,L,ft,ut.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ee&&le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,yt,Ft[0].width,Ft[0].height,ut.depth);for(let Et=0,N=Ft.length;Et<N;Et++)gt=Ft[Et],y.format!==si?L!==null?ee?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,gt.width,gt.height,ut.depth,L,gt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Et,yt,gt.width,gt.height,ut.depth,0,gt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?e.texSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,gt.width,gt.height,ut.depth,L,ft,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Et,yt,gt.width,gt.height,ut.depth,0,L,ft,gt.data)}else{ee&&le&&e.texStorage2D(i.TEXTURE_2D,re,yt,Ft[0].width,Ft[0].height);for(let Et=0,N=Ft.length;Et<N;Et++)gt=Ft[Et],y.format!==si?L!==null?ee?e.compressedTexSubImage2D(i.TEXTURE_2D,Et,0,0,gt.width,gt.height,L,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,Et,yt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?e.texSubImage2D(i.TEXTURE_2D,Et,0,0,gt.width,gt.height,L,ft,gt.data):e.texImage2D(i.TEXTURE_2D,Et,yt,gt.width,gt.height,0,L,ft,gt.data)}else if(y.isDataArrayTexture)ee?(le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,yt,ut.width,ut.height,ut.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,L,ft,ut.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,yt,ut.width,ut.height,ut.depth,0,L,ft,ut.data);else if(y.isData3DTexture)ee?(le&&e.texStorage3D(i.TEXTURE_3D,re,yt,ut.width,ut.height,ut.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,L,ft,ut.data)):e.texImage3D(i.TEXTURE_3D,0,yt,ut.width,ut.height,ut.depth,0,L,ft,ut.data);else if(y.isFramebufferTexture){if(le)if(ee)e.texStorage2D(i.TEXTURE_2D,re,yt,ut.width,ut.height);else{let Et=ut.width,N=ut.height;for(let Rt=0;Rt<re;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,yt,Et,N,0,L,ft,null),Et>>=1,N>>=1}}else if(Ft.length>0&&ie){ee&&le&&e.texStorage2D(i.TEXTURE_2D,re,yt,Ft[0].width,Ft[0].height);for(let Et=0,N=Ft.length;Et<N;Et++)gt=Ft[Et],ee?e.texSubImage2D(i.TEXTURE_2D,Et,0,0,L,ft,gt):e.texImage2D(i.TEXTURE_2D,Et,yt,L,ft,gt);y.generateMipmaps=!1}else ee?(le&&e.texStorage2D(i.TEXTURE_2D,re,yt,ut.width,ut.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,L,ft,ut)):e.texImage2D(i.TEXTURE_2D,0,yt,L,ft,ut);S(y,ie)&&_(mt),Lt.__version=lt.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function Ut(w,y,B){if(y.image.length!==6)return;let mt=ot(w,y),dt=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+B);let lt=n.get(dt);if(dt.version!==lt.__version||mt===!0){e.activeTexture(i.TEXTURE0+B);let Lt=Ae.getPrimaries(Ae.workingColorSpace),vt=y.colorSpace===Wn?null:Ae.getPrimaries(y.colorSpace),wt=y.colorSpace===Wn||Lt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let Dt=y.isCompressedTexture||y.image[0].isCompressedTexture,Vt=y.image[0]&&y.image[0].isDataTexture,ut=[];for(let Et=0;Et<6;Et++)!Dt&&!Vt?ut[Et]=v(y.image[Et],!1,!0,s.maxCubemapSize):ut[Et]=Vt?y.image[Et].image:y.image[Et],ut[Et]=bt(y,ut[Et]);let ie=ut[0],L=m(ie)||a,ft=r.convert(y.format,y.colorSpace),yt=r.convert(y.type),gt=b(y.internalFormat,ft,yt,y.colorSpace),Ft=a&&y.isVideoTexture!==!0,ee=lt.__version===void 0||mt===!0,le=P(y,ie,L);J(i.TEXTURE_CUBE_MAP,y,L);let re;if(Dt){Ft&&ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,le,gt,ie.width,ie.height);for(let Et=0;Et<6;Et++){re=ut[Et].mipmaps;for(let N=0;N<re.length;N++){let Rt=re[N];y.format!==si?ft!==null?Ft?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,N,0,0,Rt.width,Rt.height,ft,Rt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,N,gt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,N,0,0,Rt.width,Rt.height,ft,yt,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,N,gt,Rt.width,Rt.height,0,ft,yt,Rt.data)}}}else{re=y.mipmaps,Ft&&ee&&(re.length>0&&le++,e.texStorage2D(i.TEXTURE_CUBE_MAP,le,gt,ut[0].width,ut[0].height));for(let Et=0;Et<6;Et++)if(Vt){Ft?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,ut[Et].width,ut[Et].height,ft,yt,ut[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,gt,ut[Et].width,ut[Et].height,0,ft,yt,ut[Et].data);for(let N=0;N<re.length;N++){let At=re[N].image[Et].image;Ft?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,N+1,0,0,At.width,At.height,ft,yt,At.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,N+1,gt,At.width,At.height,0,ft,yt,At.data)}}else{Ft?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,ft,yt,ut[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,gt,ft,yt,ut[Et]);for(let N=0;N<re.length;N++){let Rt=re[N];Ft?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,N+1,0,0,ft,yt,Rt.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,N+1,gt,ft,yt,Rt.image[Et])}}}S(y,L)&&_(i.TEXTURE_CUBE_MAP),lt.__version=dt.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function Pt(w,y,B,mt,dt,lt){let Lt=r.convert(B.format,B.colorSpace),vt=r.convert(B.type),wt=b(B.internalFormat,Lt,vt,B.colorSpace);if(!n.get(y).__hasExternalTextures){let Vt=Math.max(1,y.width>>lt),ut=Math.max(1,y.height>>lt);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,lt,wt,Vt,ut,y.depth,0,Lt,vt,null):e.texImage2D(dt,lt,wt,Vt,ut,0,Lt,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),q(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,dt,n.get(B).__webglTexture,0,j(y)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,dt,n.get(B).__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(w,y,B){if(i.bindRenderbuffer(i.RENDERBUFFER,w),y.depthBuffer&&!y.stencilBuffer){let mt=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(B||q(y)){let dt=y.depthTexture;dt&&dt.isDepthTexture&&(dt.type===ji?mt=i.DEPTH_COMPONENT32F:dt.type===Ji&&(mt=i.DEPTH_COMPONENT24));let lt=j(y);q(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,mt,y.width,y.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,mt,y.width,y.height)}else i.renderbufferStorage(i.RENDERBUFFER,mt,y.width,y.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,w)}else if(y.depthBuffer&&y.stencilBuffer){let mt=j(y);B&&q(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,i.DEPTH24_STENCIL8,y.width,y.height):q(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,i.DEPTH24_STENCIL8,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,w)}else{let mt=y.isWebGLMultipleRenderTargets===!0?y.texture:[y.texture];for(let dt=0;dt<mt.length;dt++){let lt=mt[dt],Lt=r.convert(lt.format,lt.colorSpace),vt=r.convert(lt.type),wt=b(lt.internalFormat,Lt,vt,lt.colorSpace),Dt=j(y);B&&q(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,wt,y.width,y.height):q(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt,wt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,wt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Gt(w,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Y(y.depthTexture,0);let mt=n.get(y.depthTexture).__webglTexture,dt=j(y);if(y.depthTexture.format===Ss)q(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0);else if(y.depthTexture.format===Rr)q(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function Ot(w){let y=n.get(w),B=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!y.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Gt(y.__webglFramebuffer,w)}else if(B){y.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[mt]),y.__webglDepthbuffer[mt]=i.createRenderbuffer(),Ht(y.__webglDepthbuffer[mt],w,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer=i.createRenderbuffer(),Ht(y.__webglDepthbuffer,w,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(w,y,B){let mt=n.get(w);y!==void 0&&Pt(mt.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Ot(w)}function U(w){let y=w.texture,B=n.get(w),mt=n.get(y);w.addEventListener("dispose",$),w.isWebGLMultipleRenderTargets!==!0&&(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=y.version,o.memory.textures++);let dt=w.isWebGLCubeRenderTarget===!0,lt=w.isWebGLMultipleRenderTargets===!0,Lt=m(w)||a;if(dt){B.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(a&&y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer[vt]=[];for(let wt=0;wt<y.mipmaps.length;wt++)B.__webglFramebuffer[vt][wt]=i.createFramebuffer()}else B.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(a&&y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer=[];for(let vt=0;vt<y.mipmaps.length;vt++)B.__webglFramebuffer[vt]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(lt)if(s.drawBuffers){let vt=w.texture;for(let wt=0,Dt=vt.length;wt<Dt;wt++){let Vt=n.get(vt[wt]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&w.samples>0&&q(w)===!1){let vt=lt?y:[y];B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let wt=0;wt<vt.length;wt++){let Dt=vt[wt];B.__webglColorRenderbuffer[wt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[wt]);let Vt=r.convert(Dt.format,Dt.colorSpace),ut=r.convert(Dt.type),ie=b(Dt.internalFormat,Vt,ut,Dt.colorSpace,w.isXRRenderTarget===!0),L=j(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,L,ie,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,B.__webglColorRenderbuffer[wt])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Ht(B.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),J(i.TEXTURE_CUBE_MAP,y,Lt);for(let vt=0;vt<6;vt++)if(a&&y.mipmaps&&y.mipmaps.length>0)for(let wt=0;wt<y.mipmaps.length;wt++)Pt(B.__webglFramebuffer[vt][wt],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,wt);else Pt(B.__webglFramebuffer[vt],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);S(y,Lt)&&_(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(lt){let vt=w.texture;for(let wt=0,Dt=vt.length;wt<Dt;wt++){let Vt=vt[wt],ut=n.get(Vt);e.bindTexture(i.TEXTURE_2D,ut.__webglTexture),J(i.TEXTURE_2D,Vt,Lt),Pt(B.__webglFramebuffer,w,Vt,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,0),S(Vt,Lt)&&_(i.TEXTURE_2D)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(a?vt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(vt,mt.__webglTexture),J(vt,y,Lt),a&&y.mipmaps&&y.mipmaps.length>0)for(let wt=0;wt<y.mipmaps.length;wt++)Pt(B.__webglFramebuffer[wt],w,y,i.COLOR_ATTACHMENT0,vt,wt);else Pt(B.__webglFramebuffer,w,y,i.COLOR_ATTACHMENT0,vt,0);S(y,Lt)&&_(vt),e.unbindTexture()}w.depthBuffer&&Ot(w)}function Mt(w){let y=m(w)||a,B=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let mt=0,dt=B.length;mt<dt;mt++){let lt=B[mt];if(S(lt,y)){let Lt=w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,vt=n.get(lt).__webglTexture;e.bindTexture(Lt,vt),_(Lt),e.unbindTexture()}}}function rt(w){if(a&&w.samples>0&&q(w)===!1){let y=w.isWebGLMultipleRenderTargets?w.texture:[w.texture],B=w.width,mt=w.height,dt=i.COLOR_BUFFER_BIT,lt=[],Lt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(w),wt=w.isWebGLMultipleRenderTargets===!0;if(wt)for(let Dt=0;Dt<y.length;Dt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Dt=0;Dt<y.length;Dt++){lt.push(i.COLOR_ATTACHMENT0+Dt),w.depthBuffer&&lt.push(Lt);let Vt=vt.__ignoreDepthValues!==void 0?vt.__ignoreDepthValues:!1;if(Vt===!1&&(w.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),wt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Dt]),Vt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Lt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Lt])),wt){let ut=n.get(y[Dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ut,0)}i.blitFramebuffer(0,0,B,mt,0,0,B,mt,dt,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,lt)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),wt)for(let Dt=0;Dt<y.length;Dt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Dt]);let Vt=n.get(y[Dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,Vt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}}function j(w){return Math.min(s.maxSamples,w.samples)}function q(w){let y=n.get(w);return a&&w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function _t(w){let y=o.render.frame;h.get(w)!==y&&(h.set(w,y),w.update())}function bt(w,y){let B=w.colorSpace,mt=w.format,dt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||w.format===Qc||B!==Ui&&B!==Wn&&(Ae.getTransfer(B)===Le?a===!1?t.has("EXT_sRGB")===!0&&mt===si?(w.format=Qc,w.minFilter=An,w.generateMipmaps=!1):y=Xo.sRGBToLinear(y):(mt!==si||dt!==ts)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),y}this.allocateTextureUnit=I,this.resetTextureUnits=it,this.setTexture2D=Y,this.setTexture2DArray=Q,this.setTexture3D=Z,this.setTextureCube=G,this.rebindTextures=Xt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Mt,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=q}function Fy(i,t,e){let n=e.isWebGL2;function s(r,o=Wn){let a,l=Ae.getTransfer(o);if(r===ts)return i.UNSIGNED_BYTE;if(r===jf)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Kf)return i.UNSIGNED_SHORT_5_5_5_1;if(r===_0)return i.BYTE;if(r===v0)return i.SHORT;if(r===zh)return i.UNSIGNED_SHORT;if(r===Jf)return i.INT;if(r===Ji)return i.UNSIGNED_INT;if(r===ji)return i.FLOAT;if(r===xa)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===y0)return i.ALPHA;if(r===si)return i.RGBA;if(r===b0)return i.LUMINANCE;if(r===M0)return i.LUMINANCE_ALPHA;if(r===Ss)return i.DEPTH_COMPONENT;if(r===Rr)return i.DEPTH_STENCIL;if(r===Qc)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===kh)return i.RED;if(r===Qf)return i.RED_INTEGER;if(r===S0)return i.RG;if(r===tp)return i.RG_INTEGER;if(r===ep)return i.RGBA_INTEGER;if(r===pc||r===mc||r===gc||r===xc)if(l===Le)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===pc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===mc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===gc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===xc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===pc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===mc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===gc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===xc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===xd||r===_d||r===vd||r===yd)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===xd)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===_d)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===vd)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===yd)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===np)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===bd||r===Md)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===bd)return l===Le?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Md)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Sd||r===wd||r===Ed||r===Ad||r===Td||r===Rd||r===Cd||r===Pd||r===Ld||r===Id||r===Dd||r===Ud||r===Nd||r===Od)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Sd)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===wd)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ed)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ad)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Td)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Rd)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Cd)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Pd)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ld)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Id)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Dd)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ud)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Nd)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Od)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===_c||r===Fd||r===Bd)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===_c)return l===Le?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Fd)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Bd)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===w0||r===zd||r===kd||r===Hd)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===_c)return a.COMPRESSED_RED_RGTC1_EXT;if(r===zd)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===kd)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Hd)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ms?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var mh=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},mi=class extends On{constructor(){super(),this.isGroup=!0,this.type="Group"}},By={type:"move"},fa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(By)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new mi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},gh=class extends _i{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,v=e.getContextAttributes(),m=null,p=null,S=[],_=[],b=new pt,P=null,R=new Mn;R.layers.enable(1),R.viewport=new Oe;let C=new Mn;C.layers.enable(2),C.viewport=new Oe;let $=[R,C],M=new mh;M.layers.enable(1),M.layers.enable(2);let A=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ot=S[J];return ot===void 0&&(ot=new fa,S[J]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(J){let ot=S[J];return ot===void 0&&(ot=new fa,S[J]=ot),ot.getGripSpace()},this.getHand=function(J){let ot=S[J];return ot===void 0&&(ot=new fa,S[J]=ot),ot.getHandSpace()};function H(J){let ot=_.indexOf(J.inputSource);if(ot===-1)return;let St=S[ot];St!==void 0&&(St.update(J.inputSource,J.frame,c||o),St.dispatchEvent({type:J.type,data:J.inputSource}))}function it(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",it),s.removeEventListener("inputsourceschange",I);for(let J=0;J<S.length;J++){let ot=_[J];ot!==null&&(_[J]=null,S[J].disconnect(ot))}A=null,O=null,t.setRenderTarget(m),f=null,u=null,d=null,s=null,p=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",it),s.addEventListener("inputsourceschange",I),v.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(b),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let ot={antialias:s.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new Ni(f.framebufferWidth,f.framebufferHeight,{format:si,type:ts,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let ot=null,St=null,Ut=null;v.depth&&(Ut=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=v.stencil?Rr:Ss,St=v.stencil?Ms:Ji);let Pt={colorFormat:e.RGBA8,depthFormat:Ut,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Pt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),p=new Ni(u.textureWidth,u.textureHeight,{format:si,type:ts,depthTexture:new nl(u.textureWidth,u.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0});let Ht=t.properties.get(p);Ht.__ignoreDepthValues=u.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function I(J){for(let ot=0;ot<J.removed.length;ot++){let St=J.removed[ot],Ut=_.indexOf(St);Ut>=0&&(_[Ut]=null,S[Ut].disconnect(St))}for(let ot=0;ot<J.added.length;ot++){let St=J.added[ot],Ut=_.indexOf(St);if(Ut===-1){for(let Ht=0;Ht<S.length;Ht++)if(Ht>=_.length){_.push(St),Ut=Ht;break}else if(_[Ht]===null){_[Ht]=St,Ut=Ht;break}if(Ut===-1)break}let Pt=S[Ut];Pt&&Pt.connect(St)}}let F=new D,Y=new D;function Q(J,ot,St){F.setFromMatrixPosition(ot.matrixWorld),Y.setFromMatrixPosition(St.matrixWorld);let Ut=F.distanceTo(Y),Pt=ot.projectionMatrix.elements,Ht=St.projectionMatrix.elements,Gt=Pt[14]/(Pt[10]-1),Ot=Pt[14]/(Pt[10]+1),Xt=(Pt[9]+1)/Pt[5],U=(Pt[9]-1)/Pt[5],Mt=(Pt[8]-1)/Pt[0],rt=(Ht[8]+1)/Ht[0],j=Gt*Mt,q=Gt*rt,_t=Ut/(-Mt+rt),bt=_t*-Mt;ot.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(bt),J.translateZ(_t),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert();let w=Gt+_t,y=Ot+_t,B=j-bt,mt=q+(Ut-bt),dt=Xt*Ot/y*w,lt=U*Ot/y*w;J.projectionMatrix.makePerspective(B,mt,dt,lt,w,y),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}function Z(J,ot){ot===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ot.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;M.near=C.near=R.near=J.near,M.far=C.far=R.far=J.far,(A!==M.near||O!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),A=M.near,O=M.far);let ot=J.parent,St=M.cameras;Z(M,ot);for(let Ut=0;Ut<St.length;Ut++)Z(St[Ut],ot);St.length===2?Q(M,R,C):M.projectionMatrix.copy(R.projectionMatrix),G(J,M,ot)};function G(J,ot,St){St===null?J.matrix.copy(ot.matrixWorld):(J.matrix.copy(St.matrixWorld),J.matrix.invert(),J.matrix.multiply(ot.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ot.projectionMatrix),J.projectionMatrixInverse.copy(ot.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=_a*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)};let at=null;function ht(J,ot){if(h=ot.getViewerPose(c||o),g=ot,h!==null){let St=h.views;f!==null&&(t.setRenderTargetFramebuffer(p,f.framebuffer),t.setRenderTarget(p));let Ut=!1;St.length!==M.cameras.length&&(M.cameras.length=0,Ut=!0);for(let Pt=0;Pt<St.length;Pt++){let Ht=St[Pt],Gt=null;if(f!==null)Gt=f.getViewport(Ht);else{let Xt=d.getViewSubImage(u,Ht);Gt=Xt.viewport,Pt===0&&(t.setRenderTargetTextures(p,Xt.colorTexture,u.ignoreDepthValues?void 0:Xt.depthStencilTexture),t.setRenderTarget(p))}let Ot=$[Pt];Ot===void 0&&(Ot=new Mn,Ot.layers.enable(Pt),Ot.viewport=new Oe,$[Pt]=Ot),Ot.matrix.fromArray(Ht.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(Ht.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),Pt===0&&(M.matrix.copy(Ot.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Ut===!0&&M.cameras.push(Ot)}}for(let St=0;St<S.length;St++){let Ut=_[St],Pt=S[St];Ut!==null&&Pt!==void 0&&Pt.update(Ut,ot,c||o)}at&&at(J,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),g=null}let Tt=new lp;Tt.setAnimationLoop(ht),this.setAnimationLoop=function(J){at=J},this.dispose=function(){}}};function zy(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,op(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,_,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ln&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ln&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=t.get(p).envMap;if(S&&(m.envMap.value=S,m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let _=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*_,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ky(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(S,_){let b=_.program;n.uniformBlockBinding(S,b)}function c(S,_){let b=s[S.id];b===void 0&&(g(S),b=h(S),s[S.id]=b,S.addEventListener("dispose",m));let P=_.program;n.updateUBOMapping(S,P);let R=t.render.frame;r[S.id]!==R&&(u(S),r[S.id]=R)}function h(S){let _=d();S.__bindingPointIndex=_;let b=i.createBuffer(),P=S.__size,R=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,P,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,b),b}function d(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){let _=s[S.id],b=S.uniforms,P=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let R=0,C=b.length;R<C;R++){let $=Array.isArray(b[R])?b[R]:[b[R]];for(let M=0,A=$.length;M<A;M++){let O=$[M];if(f(O,R,M,P)===!0){let H=O.__offset,it=Array.isArray(O.value)?O.value:[O.value],I=0;for(let F=0;F<it.length;F++){let Y=it[F],Q=v(Y);typeof Y=="number"||typeof Y=="boolean"?(O.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,H+I,O.__data)):Y.isMatrix3?(O.__data[0]=Y.elements[0],O.__data[1]=Y.elements[1],O.__data[2]=Y.elements[2],O.__data[3]=0,O.__data[4]=Y.elements[3],O.__data[5]=Y.elements[4],O.__data[6]=Y.elements[5],O.__data[7]=0,O.__data[8]=Y.elements[6],O.__data[9]=Y.elements[7],O.__data[10]=Y.elements[8],O.__data[11]=0):(Y.toArray(O.__data,I),I+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,O.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,_,b,P){let R=S.value,C=_+"_"+b;if(P[C]===void 0)return typeof R=="number"||typeof R=="boolean"?P[C]=R:P[C]=R.clone(),!0;{let $=P[C];if(typeof R=="number"||typeof R=="boolean"){if($!==R)return P[C]=R,!0}else if($.equals(R)===!1)return $.copy(R),!0}return!1}function g(S){let _=S.uniforms,b=0,P=16;for(let C=0,$=_.length;C<$;C++){let M=Array.isArray(_[C])?_[C]:[_[C]];for(let A=0,O=M.length;A<O;A++){let H=M[A],it=Array.isArray(H.value)?H.value:[H.value];for(let I=0,F=it.length;I<F;I++){let Y=it[I],Q=v(Y),Z=b%P;Z!==0&&P-Z<Q.boundary&&(b+=P-Z),H.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=b,b+=Q.storage}}}let R=b%P;return R>0&&(b+=P-R),S.__size=b,S.__cache={},this}function v(S){let _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=48,_.storage=48):S.isMatrix4?(_.boundary=64,_.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),_}function m(S){let _=S.target;_.removeEventListener("dispose",m);let b=o.indexOf(_.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var va=class{constructor(t={}){let{canvas:e=J0(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let u;n!==null?u=n.getContextAttributes().alpha:u=o;let f=new Uint32Array(4),g=new Int32Array(4),v=null,m=null,p=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=on,this._useLegacyLights=!1,this.toneMapping=Qi,this.toneMappingExposure=1;let _=this,b=!1,P=0,R=0,C=null,$=-1,M=null,A=new Oe,O=new Oe,H=null,it=new Nt(0),I=0,F=e.width,Y=e.height,Q=1,Z=null,G=null,at=new Oe(0,0,F,Y),ht=new Oe(0,0,F,Y),Tt=!1,J=new tl,ot=!1,St=!1,Ut=null,Pt=new Ce,Ht=new pt,Gt=new D,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Xt(){return C===null?Q:1}let U=n;function Mt(T,X){for(let tt=0;tt<T.length;tt++){let nt=T[tt],et=e.getContext(nt,X);if(et!==null)return et}return null}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Bh}`),e.addEventListener("webglcontextlost",Et,!1),e.addEventListener("webglcontextrestored",N,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),U===null){let X=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&X.shift(),U=Mt(X,T),U===null)throw Mt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&U instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),U.getShaderPrecisionFormat===void 0&&(U.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let rt,j,q,_t,bt,w,y,B,mt,dt,lt,Lt,vt,wt,Dt,Vt,ut,ie,L,ft,yt,gt,Ft,ee;function le(){rt=new rv(U),j=new Q_(U,rt,t),rt.init(j),gt=new Fy(U,rt,j),q=new Ny(U,rt,j),_t=new lv(U),bt=new Sy,w=new Oy(U,rt,q,bt,j,gt,_t),y=new ev(_),B=new sv(_),mt=new gg(U,j),Ft=new j_(U,rt,mt,j),dt=new av(U,mt,_t,Ft),lt=new dv(U,dt,mt,_t),L=new uv(U,j,w),Vt=new tv(bt),Lt=new My(_,y,B,rt,j,Ft,Vt),vt=new zy(_,bt),wt=new Ey,Dt=new Ly(rt,j),ie=new J_(_,y,B,q,lt,u,l),ut=new Uy(_,lt,j),ee=new ky(U,_t,j,q),ft=new K_(U,rt,_t,j),yt=new ov(U,rt,_t,j),_t.programs=Lt.programs,_.capabilities=j,_.extensions=rt,_.properties=bt,_.renderLists=wt,_.shadowMap=ut,_.state=q,_.info=_t}le();let re=new gh(_,U);this.xr=re,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=rt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=rt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(T){T!==void 0&&(Q=T,this.setSize(F,Y,!1))},this.getSize=function(T){return T.set(F,Y)},this.setSize=function(T,X,tt=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=T,Y=X,e.width=Math.floor(T*Q),e.height=Math.floor(X*Q),tt===!0&&(e.style.width=T+"px",e.style.height=X+"px"),this.setViewport(0,0,T,X)},this.getDrawingBufferSize=function(T){return T.set(F*Q,Y*Q).floor()},this.setDrawingBufferSize=function(T,X,tt){F=T,Y=X,Q=tt,e.width=Math.floor(T*tt),e.height=Math.floor(X*tt),this.setViewport(0,0,T,X)},this.getCurrentViewport=function(T){return T.copy(A)},this.getViewport=function(T){return T.copy(at)},this.setViewport=function(T,X,tt,nt){T.isVector4?at.set(T.x,T.y,T.z,T.w):at.set(T,X,tt,nt),q.viewport(A.copy(at).multiplyScalar(Q).floor())},this.getScissor=function(T){return T.copy(ht)},this.setScissor=function(T,X,tt,nt){T.isVector4?ht.set(T.x,T.y,T.z,T.w):ht.set(T,X,tt,nt),q.scissor(O.copy(ht).multiplyScalar(Q).floor())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(T){q.setScissorTest(Tt=T)},this.setOpaqueSort=function(T){Z=T},this.setTransparentSort=function(T){G=T},this.getClearColor=function(T){return T.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor.apply(ie,arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha.apply(ie,arguments)},this.clear=function(T=!0,X=!0,tt=!0){let nt=0;if(T){let et=!1;if(C!==null){let It=C.texture.format;et=It===ep||It===tp||It===Qf}if(et){let It=C.texture.type,zt=It===ts||It===Ji||It===zh||It===Ms||It===jf||It===Kf,$t=ie.getClearColor(),Zt=ie.getClearAlpha(),jt=$t.r,Qt=$t.g,ne=$t.b;zt?(f[0]=jt,f[1]=Qt,f[2]=ne,f[3]=Zt,U.clearBufferuiv(U.COLOR,0,f)):(g[0]=jt,g[1]=Qt,g[2]=ne,g[3]=Zt,U.clearBufferiv(U.COLOR,0,g))}else nt|=U.COLOR_BUFFER_BIT}X&&(nt|=U.DEPTH_BUFFER_BIT),tt&&(nt|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",N,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),wt.dispose(),Dt.dispose(),bt.dispose(),y.dispose(),B.dispose(),lt.dispose(),Ft.dispose(),ee.dispose(),Lt.dispose(),re.dispose(),re.removeEventListener("sessionstart",tn),re.removeEventListener("sessionend",ye),Ut&&(Ut.dispose(),Ut=null),Je.stop()};function Et(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let T=_t.autoReset,X=ut.enabled,tt=ut.autoUpdate,nt=ut.needsUpdate,et=ut.type;le(),_t.autoReset=T,ut.enabled=X,ut.autoUpdate=tt,ut.needsUpdate=nt,ut.type=et}function Rt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function At(T){let X=T.target;X.removeEventListener("dispose",At),Yt(X)}function Yt(T){Wt(T),bt.remove(T)}function Wt(T){let X=bt.get(T).programs;X!==void 0&&(X.forEach(function(tt){Lt.releaseProgram(tt)}),T.isShaderMaterial&&Lt.releaseShaderCache(T))}this.renderBufferDirect=function(T,X,tt,nt,et,It){X===null&&(X=Ot);let zt=et.isMesh&&et.matrixWorld.determinant()<0,$t=ls(T,X,tt,nt,et);q.setMaterial(nt,zt);let Zt=tt.index,jt=1;if(nt.wireframe===!0){if(Zt=dt.getWireframeAttribute(tt),Zt===void 0)return;jt=2}let Qt=tt.drawRange,ne=tt.attributes.position,Fe=Qt.start*jt,vn=(Qt.start+Qt.count)*jt;It!==null&&(Fe=Math.max(Fe,It.start*jt),vn=Math.min(vn,(It.start+It.count)*jt)),Zt!==null?(Fe=Math.max(Fe,0),vn=Math.min(vn,Zt.count)):ne!=null&&(Fe=Math.max(Fe,0),vn=Math.min(vn,ne.count));let be=vn-Fe;if(be<0||be===1/0)return;Ft.setup(et,nt,$t,tt,Zt);let qn,Pe=ft;if(Zt!==null&&(qn=mt.get(Zt),Pe=yt,Pe.setIndex(qn)),et.isMesh)nt.wireframe===!0?(q.setLineWidth(nt.wireframeLinewidth*Xt()),Pe.setMode(U.LINES)):Pe.setMode(U.TRIANGLES);else if(et.isLine){let se=nt.linewidth;se===void 0&&(se=1),q.setLineWidth(se*Xt()),et.isLineSegments?Pe.setMode(U.LINES):et.isLineLoop?Pe.setMode(U.LINE_LOOP):Pe.setMode(U.LINE_STRIP)}else et.isPoints?Pe.setMode(U.POINTS):et.isSprite&&Pe.setMode(U.TRIANGLES);if(et.isBatchedMesh)Pe.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else if(et.isInstancedMesh)Pe.renderInstances(Fe,be,et.count);else if(tt.isInstancedBufferGeometry){let se=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,kr=Math.min(tt.instanceCount,se);Pe.renderInstances(Fe,be,kr)}else Pe.render(Fe,be)};function pe(T,X,tt){T.transparent===!0&&T.side===wn&&T.forceSinglePass===!1?(T.side=ln,T.needsUpdate=!0,Vs(T,X,tt),T.side=es,T.needsUpdate=!0,Vs(T,X,tt),T.side=wn):Vs(T,X,tt)}this.compile=function(T,X,tt=null){tt===null&&(tt=T),m=Dt.get(tt),m.init(),S.push(m),tt.traverseVisible(function(et){et.isLight&&et.layers.test(X.layers)&&(m.pushLight(et),et.castShadow&&m.pushShadow(et))}),T!==tt&&T.traverseVisible(function(et){et.isLight&&et.layers.test(X.layers)&&(m.pushLight(et),et.castShadow&&m.pushShadow(et))}),m.setupLights(_._useLegacyLights);let nt=new Set;return T.traverse(function(et){let It=et.material;if(It)if(Array.isArray(It))for(let zt=0;zt<It.length;zt++){let $t=It[zt];pe($t,tt,et),nt.add($t)}else pe(It,tt,et),nt.add(It)}),S.pop(),m=null,nt},this.compileAsync=function(T,X,tt=null){let nt=this.compile(T,X,tt);return new Promise(et=>{function It(){if(nt.forEach(function(zt){bt.get(zt).currentProgram.isReady()&&nt.delete(zt)}),nt.size===0){et(T);return}setTimeout(It,10)}rt.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let me=null;function ke(T){me&&me(T)}function tn(){Je.stop()}function ye(){Je.start()}let Je=new lp;Je.setAnimationLoop(ke),typeof self<"u"&&Je.setContext(self),this.setAnimationLoop=function(T){me=T,re.setAnimationLoop(T),T===null?Je.stop():Je.start()},re.addEventListener("sessionstart",tn),re.addEventListener("sessionend",ye),this.render=function(T,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(X),X=re.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,X,C),m=Dt.get(T,S.length),m.init(),S.push(m),Pt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),J.setFromProjectionMatrix(Pt),St=this.localClippingEnabled,ot=Vt.init(this.clippingPlanes,St),v=wt.get(T,p.length),v.init(),p.push(v),Rn(T,X,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(Z,G),this.info.render.frame++,ot===!0&&Vt.beginShadows();let tt=m.state.shadowsArray;if(ut.render(tt,T,X),ot===!0&&Vt.endShadows(),this.info.autoReset===!0&&this.info.reset(),ie.render(v,T),m.setupLights(_._useLegacyLights),X.isArrayCamera){let nt=X.cameras;for(let et=0,It=nt.length;et<It;et++){let zt=nt[et];Gs(v,T,zt,zt.viewport)}}else Gs(v,T,X);C!==null&&(w.updateMultisampleRenderTarget(C),w.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(_,T,X),Ft.resetDefaultState(),$=-1,M=null,S.pop(),S.length>0?m=S[S.length-1]:m=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function Rn(T,X,tt,nt){if(T.visible===!1)return;if(T.layers.test(X.layers)){if(T.isGroup)tt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(X);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||J.intersectsSprite(T)){nt&&Gt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Pt);let zt=lt.update(T),$t=T.material;$t.visible&&v.push(T,zt,$t,tt,Gt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||J.intersectsObject(T))){let zt=lt.update(T),$t=T.material;if(nt&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Gt.copy(T.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),Gt.copy(zt.boundingSphere.center)),Gt.applyMatrix4(T.matrixWorld).applyMatrix4(Pt)),Array.isArray($t)){let Zt=zt.groups;for(let jt=0,Qt=Zt.length;jt<Qt;jt++){let ne=Zt[jt],Fe=$t[ne.materialIndex];Fe&&Fe.visible&&v.push(T,zt,Fe,tt,Gt.z,ne)}}else $t.visible&&v.push(T,zt,$t,tt,Gt.z,null)}}let It=T.children;for(let zt=0,$t=It.length;zt<$t;zt++)Rn(It[zt],X,tt,nt)}function Gs(T,X,tt,nt){let et=T.opaque,It=T.transmissive,zt=T.transparent;m.setupLightsView(tt),ot===!0&&Vt.setGlobalState(_.clippingPlanes,tt),It.length>0&&Fr(et,It,X,tt),nt&&q.viewport(A.copy(nt)),et.length>0&&as(et,X,tt),It.length>0&&as(It,X,tt),zt.length>0&&as(zt,X,tt),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function Fr(T,X,tt,nt){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;let It=j.isWebGL2;Ut===null&&(Ut=new Ni(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")?xa:ts,minFilter:ga,samples:It?4:0})),_.getDrawingBufferSize(Ht),It?Ut.setSize(Ht.x,Ht.y):Ut.setSize(Vo(Ht.x),Vo(Ht.y));let zt=_.getRenderTarget();_.setRenderTarget(Ut),_.getClearColor(it),I=_.getClearAlpha(),I<1&&_.setClearColor(16777215,.5),_.clear();let $t=_.toneMapping;_.toneMapping=Qi,as(T,tt,nt),w.updateMultisampleRenderTarget(Ut),w.updateRenderTargetMipmap(Ut);let Zt=!1;for(let jt=0,Qt=X.length;jt<Qt;jt++){let ne=X[jt],Fe=ne.object,vn=ne.geometry,be=ne.material,qn=ne.group;if(be.side===wn&&Fe.layers.test(nt.layers)){let Pe=be.side;be.side=ln,be.needsUpdate=!0,Br(Fe,tt,nt,vn,be,qn),be.side=Pe,be.needsUpdate=!0,Zt=!0}}Zt===!0&&(w.updateMultisampleRenderTarget(Ut),w.updateRenderTargetMipmap(Ut)),_.setRenderTarget(zt),_.setClearColor(it,I),_.toneMapping=$t}function as(T,X,tt){let nt=X.isScene===!0?X.overrideMaterial:null;for(let et=0,It=T.length;et<It;et++){let zt=T[et],$t=zt.object,Zt=zt.geometry,jt=nt===null?zt.material:nt,Qt=zt.group;$t.layers.test(tt.layers)&&Br($t,X,tt,Zt,jt,Qt)}}function Br(T,X,tt,nt,et,It){T.onBeforeRender(_,X,tt,nt,et,It),T.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),et.onBeforeRender(_,X,tt,nt,T,It),et.transparent===!0&&et.side===wn&&et.forceSinglePass===!1?(et.side=ln,et.needsUpdate=!0,_.renderBufferDirect(tt,X,nt,et,T,It),et.side=es,et.needsUpdate=!0,_.renderBufferDirect(tt,X,nt,et,T,It),et.side=wn):_.renderBufferDirect(tt,X,nt,et,T,It),T.onAfterRender(_,X,tt,nt,et,It)}function Vs(T,X,tt){X.isScene!==!0&&(X=Ot);let nt=bt.get(T),et=m.state.lights,It=m.state.shadowsArray,zt=et.state.version,$t=Lt.getParameters(T,et.state,It,X,tt),Zt=Lt.getProgramCacheKey($t),jt=nt.programs;nt.environment=T.isMeshStandardMaterial?X.environment:null,nt.fog=X.fog,nt.envMap=(T.isMeshStandardMaterial?B:y).get(T.envMap||nt.environment),jt===void 0&&(T.addEventListener("dispose",At),jt=new Map,nt.programs=jt);let Qt=jt.get(Zt);if(Qt!==void 0){if(nt.currentProgram===Qt&&nt.lightsStateVersion===zt)return os(T,$t),Qt}else $t.uniforms=Lt.getUniforms(T),T.onBuild(tt,$t,_),T.onBeforeCompile($t,_),Qt=Lt.acquireProgram($t,Zt),jt.set(Zt,Qt),nt.uniforms=$t.uniforms;let ne=nt.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ne.clippingPlanes=Vt.uniform),os(T,$t),nt.needsLights=dn(T),nt.lightsStateVersion=zt,nt.needsLights&&(ne.ambientLightColor.value=et.state.ambient,ne.lightProbe.value=et.state.probe,ne.directionalLights.value=et.state.directional,ne.directionalLightShadows.value=et.state.directionalShadow,ne.spotLights.value=et.state.spot,ne.spotLightShadows.value=et.state.spotShadow,ne.rectAreaLights.value=et.state.rectArea,ne.ltc_1.value=et.state.rectAreaLTC1,ne.ltc_2.value=et.state.rectAreaLTC2,ne.pointLights.value=et.state.point,ne.pointLightShadows.value=et.state.pointShadow,ne.hemisphereLights.value=et.state.hemi,ne.directionalShadowMap.value=et.state.directionalShadowMap,ne.directionalShadowMatrix.value=et.state.directionalShadowMatrix,ne.spotShadowMap.value=et.state.spotShadowMap,ne.spotLightMatrix.value=et.state.spotLightMatrix,ne.spotLightMap.value=et.state.spotLightMap,ne.pointShadowMap.value=et.state.pointShadowMap,ne.pointShadowMatrix.value=et.state.pointShadowMatrix),nt.currentProgram=Qt,nt.uniformsList=null,Qt}function zr(T){if(T.uniformsList===null){let X=T.currentProgram.getUniforms();T.uniformsList=Er.seqWithValue(X.seq,T.uniforms)}return T.uniformsList}function os(T,X){let tt=bt.get(T);tt.outputColorSpace=X.outputColorSpace,tt.batching=X.batching,tt.instancing=X.instancing,tt.instancingColor=X.instancingColor,tt.skinning=X.skinning,tt.morphTargets=X.morphTargets,tt.morphNormals=X.morphNormals,tt.morphColors=X.morphColors,tt.morphTargetsCount=X.morphTargetsCount,tt.numClippingPlanes=X.numClippingPlanes,tt.numIntersection=X.numClipIntersection,tt.vertexAlphas=X.vertexAlphas,tt.vertexTangents=X.vertexTangents,tt.toneMapping=X.toneMapping}function ls(T,X,tt,nt,et){X.isScene!==!0&&(X=Ot),w.resetTextureUnits();let It=X.fog,zt=nt.isMeshStandardMaterial?X.environment:null,$t=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ui,Zt=(nt.isMeshStandardMaterial?B:y).get(nt.envMap||zt),jt=nt.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Qt=!!tt.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),ne=!!tt.morphAttributes.position,Fe=!!tt.morphAttributes.normal,vn=!!tt.morphAttributes.color,be=Qi;nt.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(be=_.toneMapping);let qn=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Pe=qn!==void 0?qn.length:0,se=bt.get(nt),kr=m.state.lights;if(ot===!0&&(St===!0||T!==M)){let fn=T===M&&nt.id===$;Vt.setState(nt,T,fn)}let De=!1;nt.version===se.__version?(se.needsLights&&se.lightsStateVersion!==kr.state.version||se.outputColorSpace!==$t||et.isBatchedMesh&&se.batching===!1||!et.isBatchedMesh&&se.batching===!0||et.isInstancedMesh&&se.instancing===!1||!et.isInstancedMesh&&se.instancing===!0||et.isSkinnedMesh&&se.skinning===!1||!et.isSkinnedMesh&&se.skinning===!0||et.isInstancedMesh&&se.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&se.instancingColor===!1&&et.instanceColor!==null||se.envMap!==Zt||nt.fog===!0&&se.fog!==It||se.numClippingPlanes!==void 0&&(se.numClippingPlanes!==Vt.numPlanes||se.numIntersection!==Vt.numIntersection)||se.vertexAlphas!==jt||se.vertexTangents!==Qt||se.morphTargets!==ne||se.morphNormals!==Fe||se.morphColors!==vn||se.toneMapping!==be||j.isWebGL2===!0&&se.morphTargetsCount!==Pe)&&(De=!0):(De=!0,se.__version=nt.version);let Ei=se.currentProgram;De===!0&&(Ei=Vs(nt,X,et));let we=!1,Xe=!1,Ws=!1,Te=Ei.getUniforms(),ci=se.uniforms;if(q.useProgram(Ei.program)&&(we=!0,Xe=!0,Ws=!0),nt.id!==$&&($=nt.id,Xe=!0),we||M!==T){Te.setValue(U,"projectionMatrix",T.projectionMatrix),Te.setValue(U,"viewMatrix",T.matrixWorldInverse);let fn=Te.map.cameraPosition;fn!==void 0&&fn.setValue(U,Gt.setFromMatrixPosition(T.matrixWorld)),j.logarithmicDepthBuffer&&Te.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Te.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Xe=!0,Ws=!0)}if(et.isSkinnedMesh){Te.setOptional(U,et,"bindMatrix"),Te.setOptional(U,et,"bindMatrixInverse");let fn=et.skeleton;fn&&(j.floatVertexTextures?(fn.boneTexture===null&&fn.computeBoneTexture(),Te.setValue(U,"boneTexture",fn.boneTexture,w)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}et.isBatchedMesh&&(Te.setOptional(U,et,"batchingTexture"),Te.setValue(U,"batchingTexture",et._matricesTexture,w));let Xs=tt.morphAttributes;if((Xs.position!==void 0||Xs.normal!==void 0||Xs.color!==void 0&&j.isWebGL2===!0)&&L.update(et,tt,Ei),(Xe||se.receiveShadow!==et.receiveShadow)&&(se.receiveShadow=et.receiveShadow,Te.setValue(U,"receiveShadow",et.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(ci.envMap.value=Zt,ci.flipEnvMap.value=Zt.isCubeTexture&&Zt.isRenderTargetTexture===!1?-1:1),Xe&&(Te.setValue(U,"toneMappingExposure",_.toneMappingExposure),se.needsLights&&Nl(ci,Ws),It&&nt.fog===!0&&vt.refreshFogUniforms(ci,It),vt.refreshMaterialUniforms(ci,nt,Q,Y,Ut),Er.upload(U,zr(se),ci,w)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Er.upload(U,zr(se),ci,w),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Te.setValue(U,"center",et.center),Te.setValue(U,"modelViewMatrix",et.modelViewMatrix),Te.setValue(U,"normalMatrix",et.normalMatrix),Te.setValue(U,"modelMatrix",et.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){let fn=nt.uniformsGroups;for(let Yn=0,Ol=fn.length;Yn<Ol;Yn++)if(j.isWebGL2){let $n=fn[Yn];ee.update($n,Ei),ee.bind($n,Ei)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ei}function Nl(T,X){T.ambientLightColor.needsUpdate=X,T.lightProbe.needsUpdate=X,T.directionalLights.needsUpdate=X,T.directionalLightShadows.needsUpdate=X,T.pointLights.needsUpdate=X,T.pointLightShadows.needsUpdate=X,T.spotLights.needsUpdate=X,T.spotLightShadows.needsUpdate=X,T.rectAreaLights.needsUpdate=X,T.hemisphereLights.needsUpdate=X}function dn(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,X,tt){bt.get(T.texture).__webglTexture=X,bt.get(T.depthTexture).__webglTexture=tt;let nt=bt.get(T);nt.__hasExternalTextures=!0,nt.__hasExternalTextures&&(nt.__autoAllocateDepthBuffer=tt===void 0,nt.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),nt.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(T,X){let tt=bt.get(T);tt.__webglFramebuffer=X,tt.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(T,X=0,tt=0){C=T,P=X,R=tt;let nt=!0,et=null,It=!1,zt=!1;if(T){let Zt=bt.get(T);Zt.__useDefaultFramebuffer!==void 0?(q.bindFramebuffer(U.FRAMEBUFFER,null),nt=!1):Zt.__webglFramebuffer===void 0?w.setupRenderTarget(T):Zt.__hasExternalTextures&&w.rebindTextures(T,bt.get(T.texture).__webglTexture,bt.get(T.depthTexture).__webglTexture);let jt=T.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(zt=!0);let Qt=bt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Qt[X])?et=Qt[X][tt]:et=Qt[X],It=!0):j.isWebGL2&&T.samples>0&&w.useMultisampledRTT(T)===!1?et=bt.get(T).__webglMultisampledFramebuffer:Array.isArray(Qt)?et=Qt[tt]:et=Qt,A.copy(T.viewport),O.copy(T.scissor),H=T.scissorTest}else A.copy(at).multiplyScalar(Q).floor(),O.copy(ht).multiplyScalar(Q).floor(),H=Tt;if(q.bindFramebuffer(U.FRAMEBUFFER,et)&&j.drawBuffers&&nt&&q.drawBuffers(T,et),q.viewport(A),q.scissor(O),q.setScissorTest(H),It){let Zt=bt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+X,Zt.__webglTexture,tt)}else if(zt){let Zt=bt.get(T.texture),jt=X||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Zt.__webglTexture,tt||0,jt)}$=-1},this.readRenderTargetPixels=function(T,X,tt,nt,et,It,zt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&zt!==void 0&&($t=$t[zt]),$t){q.bindFramebuffer(U.FRAMEBUFFER,$t);try{let Zt=T.texture,jt=Zt.format,Qt=Zt.type;if(jt!==si&&gt.convert(jt)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let ne=Qt===xa&&(rt.has("EXT_color_buffer_half_float")||j.isWebGL2&&rt.has("EXT_color_buffer_float"));if(Qt!==ts&&gt.convert(Qt)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Qt===ji&&(j.isWebGL2||rt.has("OES_texture_float")||rt.has("WEBGL_color_buffer_float")))&&!ne){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=T.width-nt&&tt>=0&&tt<=T.height-et&&U.readPixels(X,tt,nt,et,gt.convert(jt),gt.convert(Qt),It)}finally{let Zt=C!==null?bt.get(C).__webglFramebuffer:null;q.bindFramebuffer(U.FRAMEBUFFER,Zt)}}},this.copyFramebufferToTexture=function(T,X,tt=0){let nt=Math.pow(2,-tt),et=Math.floor(X.image.width*nt),It=Math.floor(X.image.height*nt);w.setTexture2D(X,0),U.copyTexSubImage2D(U.TEXTURE_2D,tt,0,0,T.x,T.y,et,It),q.unbindTexture()},this.copyTextureToTexture=function(T,X,tt,nt=0){let et=X.image.width,It=X.image.height,zt=gt.convert(tt.format),$t=gt.convert(tt.type);w.setTexture2D(tt,0),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,tt.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,tt.unpackAlignment),X.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,nt,T.x,T.y,et,It,zt,$t,X.image.data):X.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,nt,T.x,T.y,X.mipmaps[0].width,X.mipmaps[0].height,zt,X.mipmaps[0].data):U.texSubImage2D(U.TEXTURE_2D,nt,T.x,T.y,zt,$t,X.image),nt===0&&tt.generateMipmaps&&U.generateMipmap(U.TEXTURE_2D),q.unbindTexture()},this.copyTextureToTexture3D=function(T,X,tt,nt,et=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let It=T.max.x-T.min.x+1,zt=T.max.y-T.min.y+1,$t=T.max.z-T.min.z+1,Zt=gt.convert(nt.format),jt=gt.convert(nt.type),Qt;if(nt.isData3DTexture)w.setTexture3D(nt,0),Qt=U.TEXTURE_3D;else if(nt.isDataArrayTexture||nt.isCompressedArrayTexture)w.setTexture2DArray(nt,0),Qt=U.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,nt.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nt.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,nt.unpackAlignment);let ne=U.getParameter(U.UNPACK_ROW_LENGTH),Fe=U.getParameter(U.UNPACK_IMAGE_HEIGHT),vn=U.getParameter(U.UNPACK_SKIP_PIXELS),be=U.getParameter(U.UNPACK_SKIP_ROWS),qn=U.getParameter(U.UNPACK_SKIP_IMAGES),Pe=tt.isCompressedTexture?tt.mipmaps[et]:tt.image;U.pixelStorei(U.UNPACK_ROW_LENGTH,Pe.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Pe.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,T.min.x),U.pixelStorei(U.UNPACK_SKIP_ROWS,T.min.y),U.pixelStorei(U.UNPACK_SKIP_IMAGES,T.min.z),tt.isDataTexture||tt.isData3DTexture?U.texSubImage3D(Qt,et,X.x,X.y,X.z,It,zt,$t,Zt,jt,Pe.data):tt.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),U.compressedTexSubImage3D(Qt,et,X.x,X.y,X.z,It,zt,$t,Zt,Pe.data)):U.texSubImage3D(Qt,et,X.x,X.y,X.z,It,zt,$t,Zt,jt,Pe),U.pixelStorei(U.UNPACK_ROW_LENGTH,ne),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Fe),U.pixelStorei(U.UNPACK_SKIP_PIXELS,vn),U.pixelStorei(U.UNPACK_SKIP_ROWS,be),U.pixelStorei(U.UNPACK_SKIP_IMAGES,qn),et===0&&nt.generateMipmaps&&U.generateMipmap(Qt),q.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?w.setTextureCube(T,0):T.isData3DTexture?w.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?w.setTexture2DArray(T,0):w.setTexture2D(T,0),q.unbindTexture()},this.resetState=function(){P=0,R=0,C=null,q.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Hh?"display-p3":"srgb",e.unpackColorSpace=Ae.workingColorSpace===xl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===on?ws:ip}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===ws?on:Ui}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},xh=class extends va{};xh.prototype.isWebGL1Renderer=!0;var il=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Nt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},sl=class extends On{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},rl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Kc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=gi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},yn=new D,ai=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=pi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=pi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=pi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=pi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array),r=Ee(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var al=class extends Un{constructor(t=null,e=1,n=1,s,r,o,a,l,c=an,h=an,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vi=class extends ae{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_r=new Ce,If=new Ce,Ao=[],Df=new Tn,Hy=new Ce,la=new Ie,ca=new Nn,ol=class extends Ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vi(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_r),Df.copy(t.boundingBox).applyMatrix4(_r),this.boundingBox.union(Df)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_r),ca.copy(t.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(ca)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(n),t.ray.intersectsSphere(ca)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_r),If.multiplyMatrices(n,_r),la.matrixWorld=If,la.raycast(t,Ao);for(let o=0,a=Ao.length;o<a;o++){let l=Ao[o];l.instanceId=r,l.object=this,e.push(l)}Ao.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new vi(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var oi=class extends ns{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Uf=new D,Nf=new D,Of=new Ce,Gc=new Es,To=new Nn,ya=class extends On{constructor(t=new fe,e=new oi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Uf.fromBufferAttribute(e,s-1),Nf.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Uf.distanceTo(Nf);t.setAttribute("lineDistance",new _e(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(s),To.radius+=r,t.ray.intersectsSphere(To)===!1)return;Of.copy(s).invert(),Gc.copy(t.ray).applyMatrix4(Of);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new D,h=new D,d=new D,u=new D,f=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){let p=Math.max(0,o.start),S=Math.min(g.count,o.start+o.count);for(let _=p,b=S-1;_<b;_+=f){let P=g.getX(_),R=g.getX(_+1);if(c.fromBufferAttribute(m,P),h.fromBufferAttribute(m,R),Gc.distanceSqToSegment(c,h,u,d)>l)continue;u.applyMatrix4(this.matrixWorld);let $=t.ray.origin.distanceTo(u);$<t.near||$>t.far||e.push({distance:$,point:d.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,o.start),S=Math.min(m.count,o.start+o.count);for(let _=p,b=S-1;_<b;_+=f){if(c.fromBufferAttribute(m,_),h.fromBufferAttribute(m,_+1),Gc.distanceSqToSegment(c,h,u,d)>l)continue;u.applyMatrix4(this.matrixWorld);let R=t.ray.origin.distanceTo(u);R<t.near||R>t.far||e.push({distance:R,point:d.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Ff=new D,Bf=new D,yi=class extends ya{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ff.fromBufferAttribute(e,s),Bf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ff.distanceTo(Bf);t.setAttribute("lineDistance",new _e(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var is=class extends ns{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zf=new Ce,_h=new Es,Ro=new Nn,Co=new D,As=class extends On{constructor(t=new fe,e=new is){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(s),Ro.radius+=r,t.ray.intersectsSphere(Ro)===!1)return;zf.copy(s).invert(),_h.copy(t.ray).applyMatrix4(zf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=u,v=f;g<v;g++){let m=c.getX(g);Co.fromBufferAttribute(d,m),kf(Co,m,l,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,v=f;g<v;g++)Co.fromBufferAttribute(d,g),kf(Co,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function kf(i,t,e,n,s,r,o){let a=_h.distanceSqToPoint(i);if(a<e){let l=new D;_h.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,object:o})}}var ll=class extends Un{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new pt:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new D,s=[],r=[],o=[],a=new D,l=new Ce;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos($e(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos($e(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ba=class extends Xn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e){let n=e||new pt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},vh=class extends ba{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Wh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Po=new D,Vc=new Wh,Wc=new Wh,Xc=new Wh,yh=class extends Xn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Po.subVectors(s[0],s[1]).add(s[0]),c=Po);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Po.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Po),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Vc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,v,m),Wc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,v,m),Xc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Vc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Wc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Xc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Vc.calc(l),Wc.calc(l),Xc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Hf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Gy(i,t){let e=1-i;return e*e*t}function Vy(i,t){return 2*(1-i)*i*t}function Wy(i,t){return i*i*t}function pa(i,t,e,n){return Gy(i,t)+Vy(i,e)+Wy(i,n)}function Xy(i,t){let e=1-i;return e*e*e*t}function qy(i,t){let e=1-i;return 3*e*e*i*t}function Yy(i,t){return 3*(1-i)*i*i*t}function $y(i,t){return i*i*i*t}function ma(i,t,e,n,s){return Xy(i,t)+qy(i,e)+Yy(i,n)+$y(i,s)}var cl=class extends Xn{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ma(t,s.x,r.x,o.x,a.x),ma(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},bh=class extends Xn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ma(t,s.x,r.x,o.x,a.x),ma(t,s.y,r.y,o.y,a.y),ma(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},hl=class extends Xn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mh=class extends Xn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ul=class extends Xn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(pa(t,s.x,r.x,o.x),pa(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sh=class extends Xn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(pa(t,s.x,r.x,o.x),pa(t,s.y,r.y,o.y),pa(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pr=class extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Hf(a,l.x,c.x,h.x,d.x),Hf(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},wh=Object.freeze({__proto__:null,ArcCurve:vh,CatmullRomCurve3:yh,CubicBezierCurve:cl,CubicBezierCurve3:bh,EllipseCurve:ba,LineCurve:hl,LineCurve3:Mh,QuadraticBezierCurve:ul,QuadraticBezierCurve3:Sh,SplineCurve:Pr}),Eh=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new wh[s.type]().fromJSON(s))}return this}},Ma=class extends Eh{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new hl(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ul(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new cl(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Pr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new ba(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Sa=class i extends fe{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=$e(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new D,u=new pt,f=new D,g=new D,v=new D,m=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let S=0;S<=e;S++){let _=n+S*h*s,b=Math.sin(_),P=Math.cos(_);for(let R=0;R<=t.length-1;R++){d.x=t[R].x*b,d.y=t[R].y,d.z=t[R].x*P,o.push(d.x,d.y,d.z),u.x=S/e,u.y=R/(t.length-1),a.push(u.x,u.y);let C=l[3*R+0]*b,$=l[3*R+1],M=l[3*R+0]*P;c.push(C,$,M)}}for(let S=0;S<e;S++)for(let _=0;_<t.length-1;_++){let b=_+S*t.length,P=b,R=b+t.length,C=b+t.length+1,$=b+1;r.push(P,R,$),r.push(C,$,R)}this.setIndex(r),this.setAttribute("position",new _e(o,3)),this.setAttribute("uv",new _e(a,2)),this.setAttribute("normal",new _e(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},dl=class i extends Sa{constructor(t=1,e=1,n=4,s=8){let r=new Ma;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}};var Fn=class i extends fe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,v=[],m=n/2,p=0;S(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new _e(d,3)),this.setAttribute("normal",new _e(u,3)),this.setAttribute("uv",new _e(f,2));function S(){let b=new D,P=new D,R=0,C=(e-t)/n;for(let $=0;$<=r;$++){let M=[],A=$/r,O=A*(e-t)+t;for(let H=0;H<=s;H++){let it=H/s,I=it*l+a,F=Math.sin(I),Y=Math.cos(I);P.x=O*F,P.y=-A*n+m,P.z=O*Y,d.push(P.x,P.y,P.z),b.set(F,C,Y).normalize(),u.push(b.x,b.y,b.z),f.push(it,1-A),M.push(g++)}v.push(M)}for(let $=0;$<s;$++)for(let M=0;M<r;M++){let A=v[M][$],O=v[M+1][$],H=v[M+1][$+1],it=v[M][$+1];h.push(A,O,it),h.push(O,H,it),R+=6}c.addGroup(p,R,0),p+=R}function _(b){let P=g,R=new pt,C=new D,$=0,M=b===!0?t:e,A=b===!0?1:-1;for(let H=1;H<=s;H++)d.push(0,m*A,0),u.push(0,A,0),f.push(.5,.5),g++;let O=g;for(let H=0;H<=s;H++){let I=H/s*l+a,F=Math.cos(I),Y=Math.sin(I);C.x=M*Y,C.y=m*A,C.z=M*F,d.push(C.x,C.y,C.z),u.push(0,A,0),R.x=F*.5+.5,R.y=Y*.5*A+.5,f.push(R.x,R.y),g++}for(let H=0;H<s;H++){let it=P+H,I=O+H;b===!0?h.push(I,I+1,it):h.push(I+1,I,it),$+=3}c.addGroup(p,$,b===!0?1:2),p+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Fi=class extends Ma{constructor(t){super(t),this.uuid=gi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ma().fromJSON(s))}return this}},Zy={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=pp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,d,u,f;if(n&&(r=tb(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)d=i[g],u=i[g+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return wa(r,o,e,a,l,f,0),o}};function pp(i,t,e,n,s){let r,o;if(s===ub(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Gf(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Gf(r,i[r],i[r+1],o);return o&&bl(o,o.next)&&(Aa(o),o=o.next),o}function Ts(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(bl(e,e.next)||Be(e.prev,e,e.next)===0)){if(Aa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function wa(i,t,e,n,s,r,o){if(!i)return;!o&&r&&rb(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?jy(i,n,s,r):Jy(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Aa(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Ky(Ts(i),t,e),wa(i,t,e,n,s,r,2)):o===2&&Qy(i,t,e,n,s,r):wa(Ts(i),t,e,n,s,r,1);break}}}function Jy(i){let t=i.prev,e=i,n=i.next;if(Be(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Mr(s,a,r,l,o,c,g.x,g.y)&&Be(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function jy(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Be(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<d?h<u?h:u:d<u?d:u,v=a>l?a>c?a:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,p=Ah(f,g,t,e,n),S=Ah(v,m,t,e,n),_=i.prevZ,b=i.nextZ;for(;_&&_.z>=p&&b&&b.z<=S;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Mr(a,h,l,d,c,u,_.x,_.y)&&Be(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=f&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&Mr(a,h,l,d,c,u,b.x,b.y)&&Be(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Mr(a,h,l,d,c,u,_.x,_.y)&&Be(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=S;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&Mr(a,h,l,d,c,u,b.x,b.y)&&Be(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Ky(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!bl(s,r)&&mp(s,n,n.next,r)&&Ea(s,r)&&Ea(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Aa(n),Aa(n.next),n=i=r),n=n.next}while(n!==i);return Ts(n)}function Qy(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&lb(o,a)){let l=gp(o,a);o=Ts(o,o.next),l=Ts(l,l.next),wa(o,t,e,n,s,r,0),wa(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function tb(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=pp(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(ob(c));for(s.sort(eb),r=0;r<s.length;r++)e=nb(s[r],e);return e}function eb(i,t){return i.x-t.x}function nb(i,t){let e=ib(i,t);if(!e)return t;let n=gp(e,i);return Ts(n,n.next),Ts(e,e.next)}function ib(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Mr(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),Ea(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&sb(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function sb(i,t){return Be(i.prev,i,t.prev)<0&&Be(t.next,i,i.next)<0}function rb(i,t,e,n){let s=i;do s.z===0&&(s.z=Ah(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ab(s)}function ab(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Ah(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ob(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Mr(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function lb(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!cb(i,t)&&(Ea(i,t)&&Ea(t,i)&&hb(i,t)&&(Be(i.prev,i,t.prev)||Be(i,t.prev,t))||bl(i,t)&&Be(i.prev,i,i.next)>0&&Be(t.prev,t,t.next)>0)}function Be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function bl(i,t){return i.x===t.x&&i.y===t.y}function mp(i,t,e,n){let s=Io(Be(i,t,e)),r=Io(Be(i,t,n)),o=Io(Be(e,n,i)),a=Io(Be(e,n,t));return!!(s!==r&&o!==a||s===0&&Lo(i,e,t)||r===0&&Lo(i,n,t)||o===0&&Lo(e,i,n)||a===0&&Lo(e,t,n))}function Lo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Io(i){return i>0?1:i<0?-1:0}function cb(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&mp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ea(i,t){return Be(i.prev,i,i.next)<0?Be(i,t,i.next)>=0&&Be(i,i.prev,t)>=0:Be(i,t,i.prev)<0||Be(i,i.next,t)<0}function hb(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function gp(i,t){let e=new Th(i.i,i.x,i.y),n=new Th(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Gf(i,t,e,n){let s=new Th(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Aa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Th(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ub(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var xi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Vf(t),Wf(n,t);let o=t.length;e.forEach(Vf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Wf(n,e[l]);let a=Zy.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Vf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Wf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ta=class i extends fe{constructor(t=new Fi([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new _e(s,3)),this.setAttribute("uv",new _e(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:db,_,b=!1,P,R,C,$;p&&(_=p.getSpacedPoints(h),b=!0,u=!1,P=p.computeFrenetFrames(h,!1),R=new D,C=new D,$=new D),u||(m=0,f=0,g=0,v=0);let M=a.extractPoints(c),A=M.shape,O=M.holes;if(!xi.isClockWise(A)){A=A.reverse();for(let U=0,Mt=O.length;U<Mt;U++){let rt=O[U];xi.isClockWise(rt)&&(O[U]=rt.reverse())}}let it=xi.triangulateShape(A,O),I=A;for(let U=0,Mt=O.length;U<Mt;U++){let rt=O[U];A=A.concat(rt)}function F(U,Mt,rt){return Mt||console.error("THREE.ExtrudeGeometry: vec does not exist"),U.clone().addScaledVector(Mt,rt)}let Y=A.length,Q=it.length;function Z(U,Mt,rt){let j,q,_t,bt=U.x-Mt.x,w=U.y-Mt.y,y=rt.x-U.x,B=rt.y-U.y,mt=bt*bt+w*w,dt=bt*B-w*y;if(Math.abs(dt)>Number.EPSILON){let lt=Math.sqrt(mt),Lt=Math.sqrt(y*y+B*B),vt=Mt.x-w/lt,wt=Mt.y+bt/lt,Dt=rt.x-B/Lt,Vt=rt.y+y/Lt,ut=((Dt-vt)*B-(Vt-wt)*y)/(bt*B-w*y);j=vt+bt*ut-U.x,q=wt+w*ut-U.y;let ie=j*j+q*q;if(ie<=2)return new pt(j,q);_t=Math.sqrt(ie/2)}else{let lt=!1;bt>Number.EPSILON?y>Number.EPSILON&&(lt=!0):bt<-Number.EPSILON?y<-Number.EPSILON&&(lt=!0):Math.sign(w)===Math.sign(B)&&(lt=!0),lt?(j=-w,q=bt,_t=Math.sqrt(mt)):(j=bt,q=w,_t=Math.sqrt(mt/2))}return new pt(j/_t,q/_t)}let G=[];for(let U=0,Mt=I.length,rt=Mt-1,j=U+1;U<Mt;U++,rt++,j++)rt===Mt&&(rt=0),j===Mt&&(j=0),G[U]=Z(I[U],I[rt],I[j]);let at=[],ht,Tt=G.concat();for(let U=0,Mt=O.length;U<Mt;U++){let rt=O[U];ht=[];for(let j=0,q=rt.length,_t=q-1,bt=j+1;j<q;j++,_t++,bt++)_t===q&&(_t=0),bt===q&&(bt=0),ht[j]=Z(rt[j],rt[_t],rt[bt]);at.push(ht),Tt=Tt.concat(ht)}for(let U=0;U<m;U++){let Mt=U/m,rt=f*Math.cos(Mt*Math.PI/2),j=g*Math.sin(Mt*Math.PI/2)+v;for(let q=0,_t=I.length;q<_t;q++){let bt=F(I[q],G[q],j);Pt(bt.x,bt.y,-rt)}for(let q=0,_t=O.length;q<_t;q++){let bt=O[q];ht=at[q];for(let w=0,y=bt.length;w<y;w++){let B=F(bt[w],ht[w],j);Pt(B.x,B.y,-rt)}}}let J=g+v;for(let U=0;U<Y;U++){let Mt=u?F(A[U],Tt[U],J):A[U];b?(C.copy(P.normals[0]).multiplyScalar(Mt.x),R.copy(P.binormals[0]).multiplyScalar(Mt.y),$.copy(_[0]).add(C).add(R),Pt($.x,$.y,$.z)):Pt(Mt.x,Mt.y,0)}for(let U=1;U<=h;U++)for(let Mt=0;Mt<Y;Mt++){let rt=u?F(A[Mt],Tt[Mt],J):A[Mt];b?(C.copy(P.normals[U]).multiplyScalar(rt.x),R.copy(P.binormals[U]).multiplyScalar(rt.y),$.copy(_[U]).add(C).add(R),Pt($.x,$.y,$.z)):Pt(rt.x,rt.y,d/h*U)}for(let U=m-1;U>=0;U--){let Mt=U/m,rt=f*Math.cos(Mt*Math.PI/2),j=g*Math.sin(Mt*Math.PI/2)+v;for(let q=0,_t=I.length;q<_t;q++){let bt=F(I[q],G[q],j);Pt(bt.x,bt.y,d+rt)}for(let q=0,_t=O.length;q<_t;q++){let bt=O[q];ht=at[q];for(let w=0,y=bt.length;w<y;w++){let B=F(bt[w],ht[w],j);b?Pt(B.x,B.y+_[h-1].y,_[h-1].x+rt):Pt(B.x,B.y,d+rt)}}}ot(),St();function ot(){let U=s.length/3;if(u){let Mt=0,rt=Y*Mt;for(let j=0;j<Q;j++){let q=it[j];Ht(q[2]+rt,q[1]+rt,q[0]+rt)}Mt=h+m*2,rt=Y*Mt;for(let j=0;j<Q;j++){let q=it[j];Ht(q[0]+rt,q[1]+rt,q[2]+rt)}}else{for(let Mt=0;Mt<Q;Mt++){let rt=it[Mt];Ht(rt[2],rt[1],rt[0])}for(let Mt=0;Mt<Q;Mt++){let rt=it[Mt];Ht(rt[0]+Y*h,rt[1]+Y*h,rt[2]+Y*h)}}n.addGroup(U,s.length/3-U,0)}function St(){let U=s.length/3,Mt=0;Ut(I,Mt),Mt+=I.length;for(let rt=0,j=O.length;rt<j;rt++){let q=O[rt];Ut(q,Mt),Mt+=q.length}n.addGroup(U,s.length/3-U,1)}function Ut(U,Mt){let rt=U.length;for(;--rt>=0;){let j=rt,q=rt-1;q<0&&(q=U.length-1);for(let _t=0,bt=h+m*2;_t<bt;_t++){let w=Y*_t,y=Y*(_t+1),B=Mt+j+w,mt=Mt+q+w,dt=Mt+q+y,lt=Mt+j+y;Gt(B,mt,dt,lt)}}}function Pt(U,Mt,rt){l.push(U),l.push(Mt),l.push(rt)}function Ht(U,Mt,rt){Ot(U),Ot(Mt),Ot(rt);let j=s.length/3,q=S.generateTopUV(n,s,j-3,j-2,j-1);Xt(q[0]),Xt(q[1]),Xt(q[2])}function Gt(U,Mt,rt,j){Ot(U),Ot(Mt),Ot(j),Ot(Mt),Ot(rt),Ot(j);let q=s.length/3,_t=S.generateSideWallUV(n,s,q-6,q-3,q-2,q-1);Xt(_t[0]),Xt(_t[1]),Xt(_t[3]),Xt(_t[1]),Xt(_t[2]),Xt(_t[3])}function Ot(U){s.push(l[U*3+0]),s.push(l[U*3+1]),s.push(l[U*3+2])}function Xt(U){r.push(U.x),r.push(U.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return fb(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new wh[s.type]().fromJSON(s)),new i(n,t.options)}},db={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new pt(r,o),new pt(a,l),new pt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new pt(o,1-l),new pt(c,1-d),new pt(u,1-g),new pt(v,1-p)]:[new pt(a,1-l),new pt(h,1-d),new pt(f,1-g),new pt(m,1-p)]}};function fb(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fl=class i extends fe{constructor(t=new Fi([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new _e(s,3)),this.setAttribute("normal",new _e(r,3)),this.setAttribute("uv",new _e(o,2));function c(h){let d=s.length/3,u=h.extractPoints(e),f=u.shape,g=u.holes;xi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let S=g[m];xi.isClockWise(S)===!0&&(g[m]=S.reverse())}let v=xi.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let S=g[m];f=f.concat(S)}for(let m=0,p=f.length;m<p;m++){let S=f[m];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let m=0,p=v.length;m<p;m++){let S=v[m],_=S[0]+d,b=S[1]+d,P=S[2]+d;n.push(_,b,P),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return pb(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function pb(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ss=class i extends fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new D,u=new D,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let S=[],_=p/n,b=0;p===0&&o===0?b=.5/e:p===n&&l===Math.PI&&(b=-.5/e);for(let P=0;P<=e;P++){let R=P/e;d.x=-t*Math.cos(s+R*r)*Math.sin(o+_*a),d.y=t*Math.cos(o+_*a),d.z=t*Math.sin(s+R*r)*Math.sin(o+_*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(R+b,1-_),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){let _=h[p][S+1],b=h[p][S],P=h[p+1][S],R=h[p+1][S+1];(p!==0||o>0)&&f.push(_,b,R),(p!==n-1||l<Math.PI)&&f.push(b,P,R)}this.setIndex(f),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(v,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var pl=class extends fe{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new D,r=new D;if(t.index!==null){let o=t.attributes.position,a=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start,f=d.count;for(let g=u,v=u+f;g<v;g+=3)for(let m=0;m<3;m++){let p=a.getX(g+m),S=a.getX(g+(m+1)%3);s.fromBufferAttribute(o,p),r.fromBufferAttribute(o,S),Xf(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,d=3*a+(c+1)%3;s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,d),Xf(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new _e(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Xf(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}function Do(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function mb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Lr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rh=class extends Lr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gd,endingEnd:Gd}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vd:r=t,a=2*e-n;break;case Wd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vd:o=t,l=2*n-e;break;case Wd:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,p=-u*m+2*u*v-u*g,S=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*g+1,_=(-1-f)*m+(1.5+f)*v+.5*g,b=f*m-f*v;for(let P=0;P!==a;++P)r[P]=p*o[h+P]+S*o[c+P]+_*o[l+P]+b*o[d+P];return r}},Ch=class extends Lr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Ph=class extends Lr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},li=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Do(e,this.TimeBufferType),this.values=Do(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Do(t.times,Array),values:Do(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ph(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ch(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Rh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Fo:e=this.InterpolantFactoryMethodDiscrete;break;case Bo:e=this.InterpolantFactoryMethodLinear;break;case vc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fo;case this.InterpolantFactoryMethodLinear:return Bo;case this.InterpolantFactoryMethodSmooth:return vc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&mb(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let v=e[d+g];if(v!==e[u+g]||v!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=Bo;var Rs=class extends li{};Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=Fo;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Lh=class extends li{};Lh.prototype.ValueTypeName="color";var Ih=class extends li{};Ih.prototype.ValueTypeName="number";var Dh=class extends Lr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ri.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ra=class extends li{InterpolantFactoryMethodLinear(t){return new Dh(this.times,this.values,this.getValueSize(),t)}};Ra.prototype.ValueTypeName="quaternion";Ra.prototype.DefaultInterpolation=Bo;Ra.prototype.InterpolantFactoryMethodSmooth=void 0;var Cs=class extends li{};Cs.prototype.ValueTypeName="string";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=Fo;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Uh=class extends li{};Uh.prototype.ValueTypeName="vector";var Nh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},gb=new Nh,Oh=class{constructor(t){this.manager=t!==void 0?t:gb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Oh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ps=class extends fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Xh="\\[\\]\\.:\\/",xb=new RegExp("["+Xh+"]","g"),qh="[^"+Xh+"]",_b="[^"+Xh.replace("\\.","")+"]",vb=/((?:WC+[\/:])*)/.source.replace("WC",qh),yb=/(WCOD+)?/.source.replace("WCOD",_b),bb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qh),Mb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qh),Sb=new RegExp("^"+vb+yb+bb+Mb+"$"),wb=["material","materials","bones","map"],Fh=class{constructor(t,e,n){let s=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ne=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xb,"")}static parseTrackName(t){let e=Sb.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=Fh;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eM=new Float32Array(1);var Ls=class extends rl{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Ca=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos($e(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var qf=new D,Uo=new D,ml=class{constructor(t=new D,e=new D){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){qf.subVectors(t,this.start),Uo.subVectors(this.end,this.start);let n=Uo.dot(Uo),r=Uo.dot(qf)/n;return e&&(r=$e(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bh);var xp={type:"change"},$h={type:"start"},_p={type:"end"},Ml=new Es,vp=new ni,Eb=Math.cos(70*_l.DEG2RAD),Sl=class extends _i{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Is.ROTATE,MIDDLE:Is.DOLLY,RIGHT:Is.PAN},this.touches={ONE:Ds.ROTATE,TWO:Ds.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(L){L.addEventListener("keydown",lt),this._domElementKeyEvents=L},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",lt),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(xp),n.update(),r=s.NONE},this.update=function(){let L=new D,ft=new ri().setFromUnitVectors(t.up,new D(0,1,0)),yt=ft.clone().invert(),gt=new D,Ft=new ri,ee=new D,le=2*Math.PI;return function(Et=null){let N=n.object.position;L.copy(N).sub(n.target),L.applyQuaternion(ft),a.setFromVector3(L),n.autoRotate&&r===s.NONE&&O(M(Et)),n.enableDamping?(a.theta+=l.theta*n.dampingFactor,a.phi+=l.phi*n.dampingFactor):(a.theta+=l.theta,a.phi+=l.phi);let Rt=n.minAzimuthAngle,At=n.maxAzimuthAngle;isFinite(Rt)&&isFinite(At)&&(Rt<-Math.PI?Rt+=le:Rt>Math.PI&&(Rt-=le),At<-Math.PI?At+=le:At>Math.PI&&(At-=le),Rt<=At?a.theta=Math.max(Rt,Math.min(At,a.theta)):a.theta=a.theta>(Rt+At)/2?Math.max(Rt,a.theta):Math.min(At,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&R||n.object.isOrthographicCamera?a.radius=G(a.radius):a.radius=G(a.radius*c),L.setFromSpherical(a),L.applyQuaternion(yt),N.copy(n.target).add(L),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),h.set(0,0,0));let Yt=!1;if(n.zoomToCursor&&R){let Wt=null;if(n.object.isPerspectiveCamera){let pe=L.length();Wt=G(pe*c);let me=pe-Wt;n.object.position.addScaledVector(b,me),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let pe=new D(P.x,P.y,0);pe.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),Yt=!0;let me=new D(P.x,P.y,0);me.unproject(n.object),n.object.position.sub(me).add(pe),n.object.updateMatrixWorld(),Wt=L.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;Wt!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(Wt).add(n.object.position):(Ml.origin.copy(n.object.position),Ml.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(Ml.direction))<Eb?t.lookAt(n.target):(vp.setFromNormalAndCoplanarPoint(n.object.up,n.target),Ml.intersectPlane(vp,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),Yt=!0);return c=1,R=!1,Yt||gt.distanceToSquared(n.object.position)>o||8*(1-Ft.dot(n.object.quaternion))>o||ee.distanceToSquared(n.target)>0?(n.dispatchEvent(xp),gt.copy(n.object.position),Ft.copy(n.object.quaternion),ee.copy(n.target),!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",wt),n.domElement.removeEventListener("pointerdown",bt),n.domElement.removeEventListener("pointercancel",y),n.domElement.removeEventListener("wheel",dt),n.domElement.removeEventListener("pointermove",w),n.domElement.removeEventListener("pointerup",y),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",lt),n._domElementKeyEvents=null)};let n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,o=1e-6,a=new Ca,l=new Ca,c=1,h=new D,d=new pt,u=new pt,f=new pt,g=new pt,v=new pt,m=new pt,p=new pt,S=new pt,_=new pt,b=new D,P=new pt,R=!1,C=[],$={};function M(L){return L!==null?2*Math.PI/60*n.autoRotateSpeed*L:2*Math.PI/60/60*n.autoRotateSpeed}function A(L){let ft=Math.abs(L)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*ft)}function O(L){l.theta-=L}function H(L){l.phi-=L}let it=function(){let L=new D;return function(yt,gt){L.setFromMatrixColumn(gt,0),L.multiplyScalar(-yt),h.add(L)}}(),I=function(){let L=new D;return function(yt,gt){n.screenSpacePanning===!0?L.setFromMatrixColumn(gt,1):(L.setFromMatrixColumn(gt,0),L.crossVectors(n.object.up,L)),L.multiplyScalar(yt),h.add(L)}}(),F=function(){let L=new D;return function(yt,gt){let Ft=n.domElement;if(n.object.isPerspectiveCamera){let ee=n.object.position;L.copy(ee).sub(n.target);let le=L.length();le*=Math.tan(n.object.fov/2*Math.PI/180),it(2*yt*le/Ft.clientHeight,n.object.matrix),I(2*gt*le/Ft.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(it(yt*(n.object.right-n.object.left)/n.object.zoom/Ft.clientWidth,n.object.matrix),I(gt*(n.object.top-n.object.bottom)/n.object.zoom/Ft.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function Y(L){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c/=L:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function Q(L){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c*=L:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function Z(L,ft){if(!n.zoomToCursor)return;R=!0;let yt=n.domElement.getBoundingClientRect(),gt=L-yt.left,Ft=ft-yt.top,ee=yt.width,le=yt.height;P.x=gt/ee*2-1,P.y=-(Ft/le)*2+1,b.set(P.x,P.y,1).unproject(n.object).sub(n.object.position).normalize()}function G(L){return Math.max(n.minDistance,Math.min(n.maxDistance,L))}function at(L){d.set(L.clientX,L.clientY)}function ht(L){Z(L.clientX,L.clientX),p.set(L.clientX,L.clientY)}function Tt(L){g.set(L.clientX,L.clientY)}function J(L){u.set(L.clientX,L.clientY),f.subVectors(u,d).multiplyScalar(n.rotateSpeed);let ft=n.domElement;O(2*Math.PI*f.x/ft.clientHeight),H(2*Math.PI*f.y/ft.clientHeight),d.copy(u),n.update()}function ot(L){S.set(L.clientX,L.clientY),_.subVectors(S,p),_.y>0?Y(A(_.y)):_.y<0&&Q(A(_.y)),p.copy(S),n.update()}function St(L){v.set(L.clientX,L.clientY),m.subVectors(v,g).multiplyScalar(n.panSpeed),F(m.x,m.y),g.copy(v),n.update()}function Ut(L){Z(L.clientX,L.clientY),L.deltaY<0?Q(A(L.deltaY)):L.deltaY>0&&Y(A(L.deltaY)),n.update()}function Pt(L){let ft=!1;switch(L.code){case n.keys.UP:L.ctrlKey||L.metaKey||L.shiftKey?H(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(0,n.keyPanSpeed),ft=!0;break;case n.keys.BOTTOM:L.ctrlKey||L.metaKey||L.shiftKey?H(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(0,-n.keyPanSpeed),ft=!0;break;case n.keys.LEFT:L.ctrlKey||L.metaKey||L.shiftKey?O(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(n.keyPanSpeed,0),ft=!0;break;case n.keys.RIGHT:L.ctrlKey||L.metaKey||L.shiftKey?O(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(-n.keyPanSpeed,0),ft=!0;break}ft&&(L.preventDefault(),n.update())}function Ht(L){if(C.length===1)d.set(L.pageX,L.pageY);else{let ft=ie(L),yt=.5*(L.pageX+ft.x),gt=.5*(L.pageY+ft.y);d.set(yt,gt)}}function Gt(L){if(C.length===1)g.set(L.pageX,L.pageY);else{let ft=ie(L),yt=.5*(L.pageX+ft.x),gt=.5*(L.pageY+ft.y);g.set(yt,gt)}}function Ot(L){let ft=ie(L),yt=L.pageX-ft.x,gt=L.pageY-ft.y,Ft=Math.sqrt(yt*yt+gt*gt);p.set(0,Ft)}function Xt(L){n.enableZoom&&Ot(L),n.enablePan&&Gt(L)}function U(L){n.enableZoom&&Ot(L),n.enableRotate&&Ht(L)}function Mt(L){if(C.length==1)u.set(L.pageX,L.pageY);else{let yt=ie(L),gt=.5*(L.pageX+yt.x),Ft=.5*(L.pageY+yt.y);u.set(gt,Ft)}f.subVectors(u,d).multiplyScalar(n.rotateSpeed);let ft=n.domElement;O(2*Math.PI*f.x/ft.clientHeight),H(2*Math.PI*f.y/ft.clientHeight),d.copy(u)}function rt(L){if(C.length===1)v.set(L.pageX,L.pageY);else{let ft=ie(L),yt=.5*(L.pageX+ft.x),gt=.5*(L.pageY+ft.y);v.set(yt,gt)}m.subVectors(v,g).multiplyScalar(n.panSpeed),F(m.x,m.y),g.copy(v)}function j(L){let ft=ie(L),yt=L.pageX-ft.x,gt=L.pageY-ft.y,Ft=Math.sqrt(yt*yt+gt*gt);S.set(0,Ft),_.set(0,Math.pow(S.y/p.y,n.zoomSpeed)),Y(_.y),p.copy(S);let ee=(L.pageX+ft.x)*.5,le=(L.pageY+ft.y)*.5;Z(ee,le)}function q(L){n.enableZoom&&j(L),n.enablePan&&rt(L)}function _t(L){n.enableZoom&&j(L),n.enableRotate&&Mt(L)}function bt(L){n.enabled!==!1&&(C.length===0&&(n.domElement.setPointerCapture(L.pointerId),n.domElement.addEventListener("pointermove",w),n.domElement.addEventListener("pointerup",y)),Dt(L),L.pointerType==="touch"?Lt(L):B(L))}function w(L){n.enabled!==!1&&(L.pointerType==="touch"?vt(L):mt(L))}function y(L){Vt(L),C.length===0&&(n.domElement.releasePointerCapture(L.pointerId),n.domElement.removeEventListener("pointermove",w),n.domElement.removeEventListener("pointerup",y)),n.dispatchEvent(_p),r=s.NONE}function B(L){let ft;switch(L.button){case 0:ft=n.mouseButtons.LEFT;break;case 1:ft=n.mouseButtons.MIDDLE;break;case 2:ft=n.mouseButtons.RIGHT;break;default:ft=-1}switch(ft){case Is.DOLLY:if(n.enableZoom===!1)return;ht(L),r=s.DOLLY;break;case Is.ROTATE:if(L.ctrlKey||L.metaKey||L.shiftKey){if(n.enablePan===!1)return;Tt(L),r=s.PAN}else{if(n.enableRotate===!1)return;at(L),r=s.ROTATE}break;case Is.PAN:if(L.ctrlKey||L.metaKey||L.shiftKey){if(n.enableRotate===!1)return;at(L),r=s.ROTATE}else{if(n.enablePan===!1)return;Tt(L),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent($h)}function mt(L){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;J(L);break;case s.DOLLY:if(n.enableZoom===!1)return;ot(L);break;case s.PAN:if(n.enablePan===!1)return;St(L);break}}function dt(L){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(L.preventDefault(),n.dispatchEvent($h),Ut(L),n.dispatchEvent(_p))}function lt(L){n.enabled===!1||n.enablePan===!1||Pt(L)}function Lt(L){switch(ut(L),C.length){case 1:switch(n.touches.ONE){case Ds.ROTATE:if(n.enableRotate===!1)return;Ht(L),r=s.TOUCH_ROTATE;break;case Ds.PAN:if(n.enablePan===!1)return;Gt(L),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case Ds.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Xt(L),r=s.TOUCH_DOLLY_PAN;break;case Ds.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;U(L),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent($h)}function vt(L){switch(ut(L),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;Mt(L),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;rt(L),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;q(L),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;_t(L),n.update();break;default:r=s.NONE}}function wt(L){n.enabled!==!1&&L.preventDefault()}function Dt(L){C.push(L.pointerId)}function Vt(L){delete $[L.pointerId];for(let ft=0;ft<C.length;ft++)if(C[ft]==L.pointerId){C.splice(ft,1);return}}function ut(L){let ft=$[L.pointerId];ft===void 0&&(ft=new pt,$[L.pointerId]=ft),ft.set(L.pageX,L.pageY)}function ie(L){let ft=L.pointerId===C[0]?C[1]:C[0];return $[ft]}n.domElement.addEventListener("contextmenu",wt),n.domElement.addEventListener("pointerdown",bt),n.domElement.addEventListener("pointercancel",y),n.domElement.addEventListener("wheel",dt,{passive:!1}),this.update()}};var yp=new Tn,wl=new D,Bi=class extends Ps{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new _e(t,3)),this.setAttribute("uv",new _e(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new Ls(e,6,1);return this.setAttribute("instanceStart",new ai(n,3,0)),this.setAttribute("instanceEnd",new ai(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new Ls(e,6,1);return this.setAttribute("instanceColorStart",new ai(n,3,0)),this.setAttribute("instanceColorEnd",new ai(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new pl(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),yp.setFromBufferAttribute(e),this.boundingBox.union(yp))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)wl.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(wl)),wl.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(wl));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(t){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(t)}};Ct.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new pt(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Sn.line={uniforms:vl.merge([Ct.common,Ct.fog,Ct.line]),vertexShader:`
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
		`};var zi=class extends Ze{constructor(t){super({type:"LineMaterial",uniforms:vl.clone(Sn.line.uniforms),vertexShader:Sn.line.vertexShader,fragmentShader:Sn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1))}};var bp=new D,Mp=new D,cn=new Oe,hn=new Oe,bi=new Oe,Zh=new D,Jh=new Ce,un=new ml,Sp=new D,El=new Tn,Al=new Nn,Mi=new Oe,Si,Us;function wp(i,t,e){return Mi.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),Mi.multiplyScalar(1/Mi.w),Mi.x=Us/e.width,Mi.y=Us/e.height,Mi.applyMatrix4(i.projectionMatrixInverse),Mi.multiplyScalar(1/Mi.w),Math.abs(Math.max(Mi.x,Mi.y))}function Ab(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,s.count);for(let a=0,l=o;a<l;a++){un.start.fromBufferAttribute(s,a),un.end.fromBufferAttribute(r,a),un.applyMatrix4(e);let c=new D,h=new D;Si.distanceSqToSegment(un.start,un.end,h,c),h.distanceTo(c)<Us*.5&&t.push({point:h,pointOnLine:c,distance:Si.origin.distanceTo(h),object:i,face:null,faceIndex:a,uv:null,uv1:null})}}function Tb(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,o=i.matrixWorld,a=i.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,h=Math.min(a.instanceCount,l.count),d=-t.near;Si.at(1,bi),bi.w=1,bi.applyMatrix4(t.matrixWorldInverse),bi.applyMatrix4(n),bi.multiplyScalar(1/bi.w),bi.x*=r.x/2,bi.y*=r.y/2,bi.z=0,Zh.copy(bi),Jh.multiplyMatrices(t.matrixWorldInverse,o);for(let u=0,f=h;u<f;u++){if(cn.fromBufferAttribute(l,u),hn.fromBufferAttribute(c,u),cn.w=1,hn.w=1,cn.applyMatrix4(Jh),hn.applyMatrix4(Jh),cn.z>d&&hn.z>d)continue;if(cn.z>d){let _=cn.z-hn.z,b=(cn.z-d)/_;cn.lerp(hn,b)}else if(hn.z>d){let _=hn.z-cn.z,b=(hn.z-d)/_;hn.lerp(cn,b)}cn.applyMatrix4(n),hn.applyMatrix4(n),cn.multiplyScalar(1/cn.w),hn.multiplyScalar(1/hn.w),cn.x*=r.x/2,cn.y*=r.y/2,hn.x*=r.x/2,hn.y*=r.y/2,un.start.copy(cn),un.start.z=0,un.end.copy(hn),un.end.z=0;let v=un.closestPointToPointParameter(Zh,!0);un.at(v,Sp);let m=_l.lerp(cn.z,hn.z,v),p=m>=-1&&m<=1,S=Zh.distanceTo(Sp)<Us*.5;if(p&&S){un.start.fromBufferAttribute(l,u),un.end.fromBufferAttribute(c,u),un.start.applyMatrix4(o),un.end.applyMatrix4(o);let _=new D,b=new D;Si.distanceSqToSegment(un.start,un.end,b,_),e.push({point:b,pointOnLine:_,distance:Si.origin.distanceTo(b),object:i,face:null,faceIndex:u,uv:null,uv1:null})}}}var Dr=class extends Ie{constructor(t=new Bi,e=new zi({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let o=0,a=0,l=e.count;o<l;o++,a+=2)bp.fromBufferAttribute(e,o),Mp.fromBufferAttribute(n,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+bp.distanceTo(Mp);let r=new Ls(s,2,1);return t.setAttribute("instanceDistanceStart",new ai(r,1,0)),t.setAttribute("instanceDistanceEnd",new ai(r,1,1)),this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Si=t.ray;let o=this.matrixWorld,a=this.geometry,l=this.material;Us=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),Al.copy(a.boundingSphere).applyMatrix4(o);let c;if(n)c=Us*.5;else{let d=Math.max(s.near,Al.distanceToPoint(Si.origin));c=wp(s,d,l.resolution)}if(Al.radius+=c,Si.intersectsSphere(Al)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),El.copy(a.boundingBox).applyMatrix4(o);let h;if(n)h=Us*.5;else{let d=Math.max(s.near,El.distanceToPoint(Si.origin));h=wp(s,d,l.resolution)}El.expandByScalar(h),Si.intersectsBox(El)!==!1&&(n?Ab(this,e):Tb(this,s,e))}};var Ns=class extends Bi{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setPositions(n),this}setColors(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setColors(n),this}fromLine(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}};var Tl=class extends Dr{constructor(t=new Ns,e=new zi({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}};function Rl(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new fe,c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Ep(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][u]);let g=Ep(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Ep(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let o=new t(r),a=0;for(let c=0;c<i.length;++c)o.set(i[c].array,a),a+=i[c].array.length;let l=new ae(o,e,n);return s!==void 0&&(l.gpuType=s),l}var jh={sunny:{grey:0,n:0},"clear-night":{grey:0,n:0},partlycloudy:{grey:.08,n:7},cloudy:{grey:.6,n:15,dark:.35},fog:{grey:.6,n:3,dark:.1,fog:1},windy:{grey:.1,n:6,gust:1},"windy-variant":{grey:.35,n:11,dark:.15,gust:1},rainy:{grey:.7,n:12,dark:.72,rain:.6},pouring:{grey:.9,n:16,dark:.92,rain:1},lightning:{grey:.85,n:12,dark:.85,bolt:1},"lightning-rainy":{grey:.95,n:15,dark:.9,rain:.8,bolt:1},hail:{grey:.8,n:12,dark:.7,snow:.6},snowy:{grey:.6,n:13,dark:.2,snow:1},"snowy-rainy":{grey:.75,n:13,dark:.4,rain:.4,snow:.5},exceptional:{grey:.3,n:6}},Cl=Object.keys(jh),Ap={"clear-night":"clear",partlycloudy:"partly cloudy","windy-variant":"windy",pouring:"heavy rain",lightning:"thunder","lightning-rainy":"thunderstorm","snowy-rainy":"sleet",exceptional:""},Rp=i=>i in Ap?Ap[i]:i,Cp=(i,t)=>{let e=+i;return!isFinite(e)||i===null||i===""?0:e*({mph:.44704,"km/h":1/3.6,kn:.514444,kt:.514444,"ft/s":.3048}[t]||1)};async function Pp(i,t){let e=await fetch(`https://marine-api.open-meteo.com/v1/marine?latitude=${i.toFixed(1)}&longitude=${t.toFixed(1)}&current=wave_height,wave_direction`,{mode:"cors",credentials:"omit",signal:AbortSignal.timeout?.(15e3)});if(!e.ok)throw new Error("waves HTTP "+e.status);let n=(await e.json()).current||{};if(typeof n.wave_height!="number")throw new Error("no waves for this point");return{m:n.wave_height,from:typeof n.wave_direction=="number"?n.wave_direction:null}}var Os=16,Tp=90,Fs=i=>{let t=Math.sin(i*127.1+11.7)*43758.5453;return t-Math.floor(t)};function Lp({group:i,U:t,HALF:e,cell:n,topY:s}){let r={grey:0,n:0,dark:0,rain:0,snow:0,bolt:0,fog:0,wave:0},o={...r},a=!0,l={x:1,z:0,v:3},c=0,h=Array.from({length:Os},()=>new Oe(0,0,0,0)),d={uCl:{value:h},uDark:{value:0},uLit:{value:-1},uRain:{value:0},uSnowf:{value:0},uFall:{value:1},uSlant:{value:new pt},uC:{value:n}},u=(H,it,I,F)=>new ss(F,14,10).scale(1,.82,1).translate(H,it,I),f=Rl([u(0,.3,0,.62),u(-.62,.12,.08,.42),u(.64,.14,-.05,.46),u(.24,.12,.42,.4),u(-.26,.1,-.4,.4),u(1.02,.02,.1,.26),u(-1,.02,0,.25)]);{let H=f.attributes.position;for(let it=0;it<H.count;it++)H.setY(it,Math.max(-.08,H.getY(it)))}let g=new Ps;g.index=f.index,g.attributes.position=f.attributes.position,g.attributes.normal=f.attributes.normal,g.instanceCount=Os,g.setAttribute("aI",new vi(Float32Array.from({length:Os},(H,it)=>it),1));let v=new Ie(g,new Ze({uniforms:{...t,...d},fog:!1,vertexShader:`attribute float aI; uniform vec4 uCl[${Os}]; varying vec3 vN; varying float vY, vL; uniform float uLit; void main(){ vec4 c = uCl[int(aI + 0.5)]; vN = normal; vY = position.y; vL = abs(uLit - aI) < 0.5 ? 1.0 : 0.0; gl_Position = projectionMatrix * viewMatrix * vec4(position * c.w + c.xyz, 1.0); }`,fragmentShader:`uniform vec3 uSun; uniform float uDark, uNight, uDusk; varying vec3 vN; varying float vY, vL; void main(){ float l = dot(normalize(vN), uSun) + vY * 0.25;
      vec3 top = mix(vec3(1.0), vec3(0.42, 0.46, 0.55), uDark), low = mix(vec3(0.70, 0.80, 0.92), vec3(0.17, 0.20, 0.29), uDark), c = mix(low, top, smoothstep(0.10, 0.16, l)); c *= mix(vec3(1.0), vec3(1.12, 0.84, 0.76), uDusk * 0.6 * (1.0 - uNight)); c = mix(c, c * vec3(0.13, 0.19, 0.38), uNight); c = mix(c, vec3(1.0, 0.95, 0.72), vL * 0.65);
      gl_FragColor = vec4(c, 1.0);
      #include <colorspace_fragment>
    }`}));v.frustumCulled=!1,i.add(v);let m=new Fn(1,1,1,4,1),p=new Ps,S=Os*Tp,_=new Float32Array(S*4);p.index=m.index,p.attributes.position=m.attributes.position,p.instanceCount=S;for(let H=0;H<S;H++){let it=Fs(H)*Math.PI*2,I=Math.sqrt(Fs(H+.3));_.set([Math.cos(it)*I*1.05,Math.sin(it)*I*.6,Fs(H+.6),Math.floor(H/Tp)],H*4)}p.setAttribute("aO",new vi(_,4));let b=new Ie(p,new Ze({uniforms:{...t,...d},transparent:!0,depthWrite:!1,fog:!1,vertexShader:`attribute vec4 aO; uniform vec4 uCl[${Os}]; uniform vec2 uSlant; uniform float uTime, uRain, uSnowf, uFall, uC; varying float vS, vF;
      void main(){ vec4 c = uCl[int(aO.w + 0.5)]; float pick = fract(aO.z * 7.31), tot = max(uRain + uSnowf, 0.001); vS = step(uRain / tot, pick); float on = step(fract(aO.z * 13.7), min(1.0, tot)) * step(0.01, c.w);
        float f = fract(aO.z + uTime * mix(0.95, 0.16, vS)), H = max(c.y, 1.0); vF = f;
        vec3 size = mix(vec3(24.0, 620.0, 24.0), vec3(62.0, 62.0, 62.0), vS) * uC * on * smoothstep(500.0, 1300.0, c.w / uC), p = position * size;
        p.xz += uSlant * p.y; vec3 o = vec3(c.x + aO.x * c.w, c.y - f * H, c.z + aO.y * c.w); o.xz -= uSlant * f * H * -1.0; o.x += vS * sin(uTime * 1.3 + aO.z * 40.0) * 160.0 * uC;
        gl_Position = projectionMatrix * viewMatrix * vec4(o + p, 1.0); }`,fragmentShader:`uniform float uNight; varying float vS, vF; void main(){ gl_FragColor = vec4(mix(vec3(0.55, 0.80, 1.0), vec3(1.0), vS) * mix(vec3(1.0), vec3(0.32, 0.42, 0.66), uNight), mix(0.8, 0.95, vS) * smoothstep(0.0, 0.06, vF));
      #include <colorspace_fragment>
    }`}));b.frustumCulled=!1,b.renderOrder=5,i.add(b);let P=[[.08,0],[-.22,-.42],[0,-.42],[-.26,-1],[.24,-.32],[.04,-.32],[.3,0]],R=new Ie(new fl(new Fi(P.map(([H,it])=>new pt(H,it)))),new Oi({color:"#ffe14d",side:wn,fog:!1}));R.frustumCulled=!1,R.visible=!1,i.add(R);let C=0,$=0,M=new D;function A(H){let it=jh[H.condition]||jh.sunny;for(let Y of["grey","n","dark","rain","snow","bolt","fog"])o[Y]=it[Y]||0;let I=Math.max(H.wind||0,it.gust?9:0),F=((H.windFrom??270)+180)*Math.PI/180;l={x:Math.sin(F),z:-Math.cos(F),v:I},o.wave=Math.max(0,Math.min(8,H.wave??Math.min(3,.021*I*I))),a&&(Object.assign(r,o),a=!1)}function O(H,it,I,F){let Y=F.position,Q=Math.min(.5,Math.max(0,H-c));c=H;let Z=I?1:1-Math.exp(-Q*1.2);for(let J in r)r[J]+=(o[J]-r[J])*Z;d.uDark.value=r.dark,d.uRain.value=r.rain,d.uSnowf.value=r.snow;let G=Math.min(.55,l.v*.03);d.uSlant.value.set(l.x*G,l.z*G);let at=e*2,ht=(60+l.v*22)*n,Tt=s(it)+2300*n;for(let J=0;J<Os;J++){let ot=(Fs(J+3.1)+H*ht/at*(.8+Fs(J+9)*.4))%1-.5,St=(J*.618034%1-.5)*.94,Ut=(l.x*ot-l.z*St)*at*1.02,Pt=(l.z*ot+l.x*St)*at*1.02,Ht=Math.min(e-Math.abs(Ut),e-Math.abs(Pt))/e,Gt=Math.max(0,Math.min(1,Ht*7)),Ot=Math.max(0,Math.min(1,(Math.hypot(Ut,Pt)/e-.16)*6)),Xt=Math.max(0,Math.min(1,r.n-J)),U=Tt+Fs(J+5)*1500*n,Mt=Math.hypot(Y.x-Ut,Y.y-U,Y.z-Pt),rt=Math.max(0,(Y.y-U)/Mt),j=Y.y<U?Math.max(0,Math.min(1,(Mt/n-2500)/2500)):Math.max(0,Math.min(1,(Mt/n-15e3)/12e3));h[J].set(Ut,U,Pt,Gt*Ot*Xt*j*(1-.45*rt*rt)*(1500+Fs(J+7)*1100)*n)}if(v.visible=r.n>.02,b.visible=r.rain+r.snow>.02,r.bolt>.5&&!I){if(H>C){let J=Array.from(h.keys()).filter(ot=>h[ot].w<900*n?!1:(M.set(h[ot].x,h[ot].y,h[ot].z).project(F),M.z<1&&Math.abs(M.x)<.92&&Math.abs(M.y)<.95));if(C=J.length?H+2.5+Math.random()*4:H+.5,J.length){let ot=J[Math.floor(Math.random()*J.length)],St=h[ot];R.position.set(St.x,St.y,St.z),R.scale.set(St.w*1.1,St.y*.82,1),$=H+.38,d.uLit.value=ot}}R.visible=H<$,R.visible||(d.uLit.value=-1)}else R.visible=!1,d.uLit.value=-1;return r}return{set:A,update:O,face(H){R.rotation.y=Math.atan2(H.x-R.position.x,H.z-R.position.z)},off(){v.visible=b.visible=R.visible=!1}}}var Ur=new D(-.72,.52,.42).normalize(),Bs={zenith:"#4aa8e0",horizon:"#ffe9c4",below:"#8fd0d8",shade:"#3b4f94"},ve=i=>({value:new Nt(i)}),Kh=`
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ return vnoise(p) * 0.55 + vnoise(p * 2.13 + 7.1) * 0.29 + vnoise(p * 4.31 + 3.7) * 0.16; }
/* Swell: long crests that bend a little, travelling along uWaveDir. The same phase moves the water and paints it. */
float swell(vec2 p, vec2 dir, float cell, float t){ vec2 q = p / cell; float a = dot(q, dir), b = dot(q, vec2(-dir.y, dir.x)); return a * 0.00262 + 1.15 * sin(b * 0.00058 + 0.7) + 0.5 * sin(b * 0.00143 + a * 0.0003) - t * 0.75; }
float stepAA(float e, float x){ float w = max(fwidth(x), 1e-5); return smoothstep(e - w, e + w, x); }`,Rb="float swell(vec2 p, vec2 dir, float cell, float t){ vec2 q = p / cell; float a = dot(q, dir), b = dot(q, vec2(-dir.y, dir.x)); return a * 0.00262 + 1.15 * sin(b * 0.00058 + 0.7) + 0.5 * sin(b * 0.00143 + a * 0.0003) - t * 0.75; }";function Qh(i,t,e){let n=a=>{let l=new Float32Array(t*t);for(let d=0;d<l.length;d++)l[d]=a(d)?1e6:0;let c=e,h=e*Math.SQRT2;for(let d=0;d<t;d++)for(let u=0;u<t;u++){let f=d*t+u,g=l[f];u&&(g=Math.min(g,l[f-1]+c)),d&&(g=Math.min(g,l[f-t]+c),u&&(g=Math.min(g,l[f-t-1]+h)),u<t-1&&(g=Math.min(g,l[f-t+1]+h))),l[f]=g}for(let d=t-1;d>=0;d--)for(let u=t-1;u>=0;u--){let f=d*t+u,g=l[f];u<t-1&&(g=Math.min(g,l[f+1]+c)),d<t-1&&(g=Math.min(g,l[f+t]+c),u<t-1&&(g=Math.min(g,l[f+t+1]+h)),u&&(g=Math.min(g,l[f+t-1]+h))),l[f]=g}return l},s=n(a=>i[a]),r=n(a=>!i[a]),o=new Float32Array(t*t);for(let a=0;a<o.length;a++)o[a]=i[a]?s[a]-e/2:e/2-r[a];return o}function Pl(i,t){let e=new Float32Array(t*t),n=new Float32Array(t*t),s=r=>r<0?0:r>t-1?t-1:r;for(let r=0;r<t;r++)for(let o=0;o<t;o++)e[r*t+o]=(i[r*t+s(o-1)]+2*i[r*t+o]+i[r*t+s(o+1)])/4;for(let r=0;r<t;r++)for(let o=0;o<t;o++)n[r*t+o]=(e[s(r-1)*t+o]+2*e[r*t+o]+e[s(r+1)*t+o])/4;return n}function Ip(i,t){let e=new al(i,t,t,kh);return e.minFilter=e.magFilter=An,e.unpackAlignment=1,e.needsUpdate=!0,e}function Up({scene:i,posAttr:t,index:e,dem:n,N:s,HALF:r,STEP:o,lat:a,minE:l,maxE:c,maxAircraft:h}){let d=new mi;d.visible=!1,i.add(d);let u={uTime:{value:0},uSun:{value:Ur},uHorizon:ve(Bs.horizon),uShade:ve(Bs.shade),uFog:{value:new pt(2e4,8e4)},uNight:{value:0},uDusk:{value:0},uMoon:{value:new pt(1,0)},uMoonAt:{value:new D(0,1,0)},uMoonSun:{value:new D(1,0,0)},uGrey:{value:0},uWhite:{value:0},uWave:{value:0},uWaveDir:{value:new pt(1,0)},uHalf:{value:r},uCell:{value:r/24e3}},f={...u,uZenith:ve(Bs.zenith),uBelow:ve(Bs.below)},g=new Ie(new ss(1e3,32,20),new Ze({side:ln,depthWrite:!1,depthTest:!1,fog:!1,uniforms:f,vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }",fragmentShader:`uniform vec3 uZenith, uHorizon, uBelow, uSun; uniform float uGrey, uNight, uTime; uniform vec2 uMoon; uniform vec3 uMoonAt, uMoonSun; varying vec3 vD; ${Kh}
      void main(){ vec3 d = normalize(vD); vec3 c = d.y > 0.0 ? mix(uHorizon, uZenith, pow(min(1.0, d.y * 1.6), 0.6)) : mix(uHorizon, uBelow, pow(min(1.0, -d.y * 2.6), 0.55));
        float s = dot(d, uSun), day = 1.0 - uNight;
        if (uNight > 0.02) {   // stars all round, so the block floats among them, and a moon with today's phase
          vec2 q = d.xz / (abs(d.y) + 0.55) * 46.0 + step(0.0, d.y) * 19.0, id = floor(q); float r = hash(id); vec2 o = vec2(hash(id + 3.1), hash(id + 7.7)) * 0.6 + 0.2; float sz = 0.05 + 0.10 * fract(r * 91.7);
          float st = step(0.80, r) * (1.0 - smoothstep(sz * 0.6, sz, length(fract(q) - o))) * (0.65 + 0.35 * sin(uTime * (0.6 + 2.0 * fract(r * 37.0)) + r * 60.0)) * (d.y > 0.0 ? 1.0 : 0.5);
          float clear = uNight * (1.0 - min(1.0, uGrey * 1.4)); c += vec3(0.85, 0.92, 1.0) * st * clear;
          vec3 rt = uMoonSun, up = cross(uMoonSun, uMoonAt); float ms = dot(d, uMoonAt);   // the moon where it really is; rt points across it to the sunlit side
          vec2 m = vec2(dot(d, rt), dot(d, up)) / 0.11; float disc = (1.0 - stepAA(1.0, length(m))) * step(0.0, ms), shade = 1.0 - smoothstep(-0.02, 0.02, m.x - (1.0 - 2.0 * uMoon.x) * sqrt(max(0.0, 1.0 - m.y * m.y)));   // uMoon: lit part, and 1 when it is up
          c = mix(c, vec3(0.42, 0.52, 0.80), smoothstep(0.93, 1.0, ms) * (0.10 + 0.25 * uMoon.x) * uMoon.y * clear); c = mix(c, mix(vec3(1.0, 0.97, 0.84), vec3(0.10, 0.14, 0.30), shade), disc * uMoon.y * step(0.0, d.y) * clear);
        }
        c = mix(c, vec3(1.0, 0.93, 0.72), smoothstep(0.955, 0.958, s) * 0.45 * day * (1.0 - min(1.0, uGrey * 1.6))); c = mix(c, vec3(1.0, 0.98, 0.88), smoothstep(0.984, 0.9855, s) * day * (1.0 - min(1.0, uGrey * 1.6)));
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`}));g.frustumCulled=!1,g.renderOrder=-10,d.add(g);let v=Pl(Pl(Float32Array.from(n,j=>Math.max(0,j)),s),s),m=Uint8Array.from(n,j=>j<=0?1:0),p=new Float32Array(s*s*2),S=Float32Array.from(n),_=Pl(Qh(m,s,o),s),b=new Float32Array(s*s);for(let j=0;j<s;j++)for(let q=0;q<s;q++){let _t=j*s+q,bt=Math.max(0,q-1),w=Math.min(s-1,q+1),y=Math.max(0,j-1),B=Math.min(s-1,j+1);p[_t*2]=(v[j*s+w]-v[j*s+bt])/((w-bt)*o),p[_t*2+1]=(v[B*s+q]-v[y*s+q])/((B-y)*o)}let P=new fe;P.setAttribute("position",t),P.setIndex(e),P.setAttribute("aGrad",new ae(p,2)),P.setAttribute("aElev",new ae(S,1));let R=new ae(_,1);P.setAttribute("aCoast",R);let C=new ae(b,1);P.setAttribute("aShadow",C);let $=Math.max(400,5200-55*Math.abs(a)),M=Math.max(0,l),A=Math.max(c,M+60),O={...u,uEx:{value:1},uRange:{value:new pt(M,A)},uSnow:{value:$},uLamp:{value:1},cSand:ve("#f6dc9a"),cG1:ve("#b9dc68"),cG2:ve("#86c95a"),cG3:ve("#4fae5c"),cG4:ve("#2f8f62"),cAlp:ve("#c3b36f"),cRock:ve("#a98d78"),cRock2:ve("#8d7470"),cSnow:ve("#fbfdff"),cS1:ve("#7fe3d6"),cS2:ve("#45c3d6"),cS3:ve("#2a9ccb"),cS4:ve("#2279b5"),cFoam:ve("#f4fffb"),uLake:{value:Ip(new Uint8Array(1),1)},uFine:{value:new pt(1,1)}},H=new Ie(P,new Ze({uniforms:O,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,fog:!1,vertexShader:`attribute vec2 aGrad; attribute float aElev, aCoast, aShadow; uniform float uWave, uCell, uHalf, uTime; uniform vec2 uWaveDir; varying vec2 vG, vP; varying float vE, vC, vS, vZ; ${Rb}
      void main(){ vG = aGrad; vE = aElev; vC = aCoast; vS = aShadow; vP = position.xz; vec3 P = position;
        if (aCoast > 0.0 && uWave > 0.01) { float lee = smoothstep(200.0, 2600.0, aCoast / uCell) * smoothstep(0.0, 1800.0 * uCell, uHalf - max(abs(P.x), abs(P.z))); P.y += lee * uWave * 42.0 * uCell * (1.0 + sin(swell(P.xz, uWaveDir, uCell, uTime))); }
        vec4 m = viewMatrix * vec4(P, 1.0); vZ = -m.z; gl_Position = projectionMatrix * m; }`,fragmentShader:`uniform float uTime, uEx, uSnow, uCell, uHalf, uGrey, uWhite, uWave, uNight, uDusk, uLamp; uniform vec2 uWaveDir; uniform sampler2D uLake; uniform vec2 uRange, uFog, uFine; uniform vec3 uSun, uHorizon, uShade;
      uniform vec3 cSand, cG1, cG2, cG3, cG4, cAlp, cRock, cRock2, cSnow, cS1, cS2, cS3, cS4, cFoam;
      varying vec2 vG, vP; varying float vE, vC, vS, vZ; ${Kh}
      void main(){
        vec2 q = vP / uCell; float w = fbm(q / 1700.0) - 0.5, b = fbm(q / 420.0) - 0.5; vec3 c;
        if (vC > 0.0) {
          float far = vC / uCell + w * 900.0;
          c = mix(cS1, cS2, stepAA(500.0, far)); c = mix(c, cS3, stepAA(2200.0, far)); c = mix(c, cS4, stepAA(6500.0, far));
          float d = vC / uCell + b * 260.0, breathe = sin(uTime * 0.7 + w * 14.0);
          float surf = min(uWave, 5.0); c = mix(c, cFoam, 1.0 - stepAA(150.0 + 25.0 * breathe + surf * (34.0 + 16.0 * breathe), d));
          float l2 = abs(d - 560.0 - 60.0 * breathe - surf * 90.0); c = mix(c, cFoam, (1.0 - stepAA(34.0, l2)) * 0.55 * step(0.42, vnoise(q / 900.0 + 3.0)));
          float gl = vnoise(vec2(q.x / 900.0 + uTime * 0.05, q.y / 170.0)); c = mix(c, cFoam, stepAA(0.90, gl) * 0.16 * (1.0 - min(1.0, uWave * 1.5)));
          if (uWave > 0.05) {   // rolling swell: a lighter face, a darker back, and white caps that grow with the height
            float ph = swell(vP, uWaveDir, uCell, uTime), cr = sin(ph), lee = smoothstep(300.0, 2200.0, vC / uCell), big = min(1.0, uWave / 3.0); vec2 k = vec2(dot(q, vec2(-uWaveDir.y, uWaveDir.x)) / 820.0, floor((ph - 1.5708) / 6.28318 + 0.5) * 3.7);
            c *= 1.0 + lee * big * (0.13 * stepAA(0.25, cos(ph + 0.5)) - 0.13 * stepAA(0.25, -cos(ph + 0.5)));
            float cap = vnoise(k) * 0.75 + vnoise(k * vec2(3.1, 1.0) + 5.0) * 0.25; float lip = cap - (0.80 - 0.20 * big) - (1.0 - cr) * 2.6 + b * 0.10; c = mix(c, cFoam, lee * stepAA(0.0, lip) * 0.94);   // widest mid-crest, tapering to points
          }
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
          float s = max(1.0 - smoothstep(0.25, 0.30, l), smoothstep(0.0, 14.0, vS)) * (1.0 - 0.45 * uGrey);
          vec3 lit = mix(c, c * vec3(1.16, 1.12, 0.94) + 0.02, smoothstep(0.665, 0.70, l) * (1.0 - uGrey));
          lit = mix(lit, cSnow, uWhite * stepAA(0.02, b + (0.5 - sl) * 0.4) * 0.8);
          float lk = (texture2D(uLake, ((vP + uHalf) / uFine.x + 0.5) / uFine.y).r * 255.0 - 128.0) * 8.0;
          c = mix(lit, mix(c * vec3(0.44, 0.56, 0.62), uShade, 0.16), s);
          if (lk > -110.0) {   // lakes, reservoirs and wide rivers above sea level, drawn about 35 m wider so narrow ones still show
            vec3 lake = mix(cS2, cS3, stepAA(230.0 + w * 160.0, lk)); lake = mix(lake, cS4, stepAA(900.0 + w * 500.0, lk));
            lake = mix(lake, lake * vec3(0.62, 0.74, 0.86), smoothstep(10.0, 40.0, vS));
            c = mix(mix(c, cSand, stepAA(-85.0, lk) * 0.7), lake, stepAA(-35.0, lk));
          }
        }
        c = mix(c, dot(c, vec3(0.3, 0.6, 0.1)) * vec3(0.88, 0.98, 1.08), uGrey * 0.38) * (1.0 - 0.16 * uGrey);
        float lamp = uNight * uLamp * exp(-dot(vP, vP) / (uCell * uCell * 1300000.0)); vec3 warm = c * vec3(1.0, 0.72, 0.36);
        c = mix(c, c * vec3(0.13, 0.215, 0.45) + vec3(0.002, 0.007, 0.024), uNight) * mix(vec3(1.0), vec3(1.30, 0.80, 0.66), uDusk * (1.0 - uNight)); c += warm * lamp * 0.75;
        c = mix(c, uHorizon, smoothstep(uFog.x, uFog.y, vZ) * 0.8);
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`}));H.frustumCulled=!1,d.add(H);let it=r*.075,I=(s-1)*4,F=new Float32Array(I*6*3),Y=new Float32Array(I*6),Q=new Float32Array(I*6),Z=new Float32Array(I*6*3),G=[];for(let[j,q]of[[_t=>(s-1)*s+_t,[0,1]],[_t=>s-1-_t,[0,-1]],[_t=>(s-1-_t)*s+s-1,[1,0]],[_t=>_t*s,[-1,0]]])for(let _t=0;_t<s-1;_t++)G.push([j(_t),j(_t+1),q]);let at=new fe;for(let[j,q,_t]of[["position",F,3],["aTop",Y,1],["aSea",Q,1],["normal",Z,3]])at.setAttribute(j,new ae(q,_t));let ht=new Ie(at,new Ze({side:wn,fog:!1,uniforms:{...u,uDepth:{value:it},c1:ve("#6fb557"),c2:ve("#b98556"),c3:ve("#9a6a48"),c4:ve("#7b5342"),cW:ve("#3fb2d2"),cW2:ve("#2a86bd"),cSand:ve("#e6c787")},vertexShader:"attribute float aTop, aSea; varying float vT, vW, vZ; varying vec3 vP, vN; void main(){ vT = aTop; vW = aSea; vP = position; vN = normal; vec4 m = viewMatrix * vec4(position, 1.0); vZ = -m.z; gl_Position = projectionMatrix * m; }",fragmentShader:`uniform float uDepth, uNight, uDusk; uniform vec2 uFog; uniform vec3 uSun, uHorizon, uShade, c1, c2, c3, c4, cW, cW2, cSand; varying float vT, vW, vZ; varying vec3 vP, vN; ${Kh}
      void main(){ float along = (vP.x + vP.z) / uDepth, w = fbm(vec2(along * 1.6, vP.y / uDepth * 2.0)) - 0.5, d = (vT - vP.y) / uDepth, y = -vP.y / uDepth + w * 0.16;
        vec3 soil = mix(c1, c2, stepAA(0.055, d + w * 0.04)); soil = mix(soil, c3, stepAA(0.34, y)); soil = mix(soil, c4, stepAA(0.70, y));
        vec3 sea = mix(cW, cW2, stepAA(0.22, y)); sea = mix(sea, cSand, stepAA(0.58, y)); sea = mix(sea, c3, stepAA(0.74, y));
        vec3 c = mix(soil, sea, stepAA(0.5, vW)); float l = dot(vN, uSun);
        c = mix(c, c * mix(vec3(1.0), uShade * 2.4, 0.5) * 0.72, 1.0 - smoothstep(0.0, 0.05, l));
        c = mix(c, c * vec3(0.13, 0.215, 0.45) + vec3(0.002, 0.007, 0.024), uNight) * mix(vec3(1.0), vec3(1.30, 0.80, 0.66), uDusk * (1.0 - uNight));
        c = mix(c, uHorizon, smoothstep(uFog.x, uFog.y, vZ) * 0.8);
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`}));ht.frustumCulled=!1,d.add(ht);function Tt(j){O.uEx.value=j;let q=t.array,_t=Math.abs(Ur.x),bt=Math.abs(Ur.z),w=Ur.x>0?1:-1,y=Ur.z>0?1:-1,B=bt/_t,mt=o*Math.hypot(1,B)*Ur.y/Math.hypot(_t,bt),dt=new Float32Array(s*s);for(let vt=0;vt<s;vt++){let wt=w>0?s-1-vt:vt;for(let Dt=0;Dt<s;Dt++){let Vt=Dt*s+wt,ut=q[Vt*3+1],ie=ut,L=Dt+y*B;if(vt&&L>=0&&L<=s-1){let ft=Math.min(s-2,Math.floor(L)),yt=L-ft,gt=wt+w;ie=Math.max(ut,dt[ft*s+gt]*(1-yt)+dt[(ft+1)*s+gt]*yt-mt)}dt[Vt]=ie,b[Vt]=ie-ut}}C.needsUpdate=!0;let lt=0,Lt=(vt,wt,Dt)=>{F.set([q[vt*3],wt,q[vt*3+2]],lt*3),Z.set([Dt[0],0,Dt[1]],lt*3),Y[lt]=q[vt*3+1],Q[lt]=m[vt],lt++};for(let[vt,wt,Dt]of G){let Vt=q[vt*3+1],ut=q[wt*3+1];Lt(vt,Vt,Dt),Lt(vt,-it,Dt),Lt(wt,ut,Dt),Lt(wt,ut,Dt),Lt(vt,-it,Dt),Lt(wt,-it,Dt)}for(let vt of["position","aTop","aSea","normal"])at.attributes[vt].needsUpdate=!0}function J({sea:j,lake:q,m:_t,fine:bt}){for(let w=0;w<m.length;w++)m[w]=n[w]<=0&&j[w]?1:0;if(q.includes(1)){let w=Qh(q,_t,bt),y=new Uint8Array(_t*_t);for(let B=0;B<y.length;B++)y[B]=Math.max(0,Math.min(255,Math.round(128+w[B]/8)));O.uLake.value.dispose(),O.uLake.value=Ip(y,_t),O.uFine.value.set(bt,_t)}_.set(Pl(Qh(m,s,o),s)),R.needsUpdate=!0,Tt(O.uEx.value)}let ot=Lp({group:d,U:u,HALF:r,cell:r/24e3,topY:j=>c*j}),St={zenith:new Nt(Bs.zenith),horizon:new Nt(Bs.horizon),below:new Nt(Bs.below)},Ut={zenith:new Nt("#7f93a6"),horizon:new Nt("#d3dbe0"),below:new Nt("#93a9b4")},Pt=!1;function Ht(j){if(Pt=!!j,!j){ot.off(),u.uGrey.value=u.uWhite.value=u.uWave.value=0,Xt(0);return}if(ot.set(j),j.waveFrom!==null&&j.waveFrom!==void 0||j.windFrom!==void 0){let q=((j.waveFrom??j.windFrom)+180)*Math.PI/180;u.uWaveDir.value.set(Math.sin(q),-Math.cos(q))}}let Gt={dusk:["#5566b0","#ff9d63","#7a78ab"],night:["#070f2b","#22376c","#0e1d42"],murk:["#0d1424","#1e2a44","#111b30"]},Ot=new Nt;for(let j in Gt)Gt[j]=Gt[j].map(q=>new Nt(q));function Xt(j){let q=u.uNight.value,_t=u.uDusk.value*(1-.75*j);[[f.uZenith,"zenith"],[u.uHorizon,"horizon"],[f.uBelow,"below"]].forEach(([bt,w],y)=>bt.value.lerpColors(St[w],Ut[w],j).lerp(Gt.night[y],q).lerp(Ot.copy(Gt.murk[y]),q*j).lerp(Gt.dusk[y],_t*(1-.55*q)*.85))}function U(j,q,_t){u.uNight.value=j,u.uDusk.value=q,u.uMoon.value.set(_t.lit,Math.max(0,Math.min(1,(_t.up+1.5)/2))),u.uMoonAt.value.copy(_t.at),u.uMoonSun.value.copy(_t.toSun),Xt(u.uGrey.value)}function Mt(){let j=-1;for(let q=0;q<_.length;q++)m[q]&&(j<0||_[q]>_[j])&&(j=q);return j<0||_[j]<2e3?null:{x:-r+j%s*o,z:-r+Math.floor(j/s)*o}}let rt=Lb(d,u,h);return{group:d,setHeights:Tt,setWater:J,fleet:rt,room(j,q){let _t=Math.round((j+r)/o),bt=Math.round((q+r)/o);return _t<0||bt<0||_t>=s||bt>=s?-1:_[bt*s+_t]},setWeather:Ht,openWater:Mt,setSky:U,lamp(j){O.uLamp.value=j?1:0},update(j,q,_t,bt,w){u.uTime.value=j;let y=0;if(Pt){let B=ot.update(j,O.uEx.value,w,bt);y=B.fog,u.uGrey.value=B.grey,u.uWhite.value=B.snow,u.uWave.value=B.wave,Xt(B.grey),ot.face(bt.position)}u.uFog.value.set(q*(1-.75*y),_t*(1-.6*y))}}}var tu=(i,t,e,n,s=.085)=>qt(new ss(s,8,6).translate(t,e,n),i,0,[t,e,n]),Ll=(i,t,e,n)=>[tu(7,i,t,-e),tu(8,i,t,e),tu(9,n[0],n[1],0,.1)];function qt(i,t,e=0,n=[0,0,0]){i.index&&(i=i.toNonIndexed()),i.deleteAttribute("uv");let s=i.attributes.position.count;i.setAttribute("aPart",new ae(new Float32Array(s).fill(t),1));let r=new Float32Array(s*4);for(let o=0;o<s;o++)r.set([...n,e],o*4);return i.setAttribute("aSpin",new ae(r,4)),i}var eu=i=>new Sa(new Pr(i.map(([t,e])=>new pt(e,t))).getPoints(22).map(t=>new pt(Math.max(0,t.x),t.y)),14).rotateZ(-Math.PI/2),rs=(i,t,e,n,s,r)=>new ss(1,12,9).scale(n,s,r).translate(i,t,e);function wi(i,t,e=0,n=.035){return new Ta(new Fi(i.map(([r,o])=>new pt(r,o))),{depth:t,bevelEnabled:!0,bevelSize:n,bevelThickness:t*.5,bevelSegments:2,steps:1}).rotateX(Math.PI/2).translate(0,e+t/2,0)}var Nr=(i,t,e)=>wi([...i,...i.slice().reverse().map(([n,s])=>[n,-s])],t,e),zs=(i,t)=>new Ta(new Fi(i.map(([n,s])=>new pt(n,s))),{depth:t,bevelEnabled:!0,bevelSize:.03,bevelThickness:t*.5,bevelSegments:2,steps:1}).translate(0,0,-t/2),Dp=(i,t,e,n,s)=>[qt(new Fn(s,s*.8,n,12).rotateZ(-Math.PI/2).translate(i,t,e),3),qt(new Fn(s*.74,s*.74,.02,12).rotateZ(-Math.PI/2).translate(i+n/2+.005,t,e),2)],Cb=(i,t,e,n)=>{let s=[i,t,e];return[qt(rs(i,t,e,.07,.06,.06),1),...[0,Math.PI/2].map(r=>qt(new sn(.025,n*2,.075).rotateX(r).translate(i,t,e),2,1,s))]},Pa={heavy:{px:58,make:()=>[qt(eu([[-1,.02],[-.72,.13],[-.3,.2],[.3,.215],[.78,.19],[.97,.09],[1.02,0]]),0),qt(Nr([[.34,.1],[-.3,1],[-.46,1],[-.22,.1]],.05,-.08),1),qt(Nr([[-.68,.05],[-.9,.42],[-1.02,.42],[-.96,.05]],.035,.05),1),qt(zs([[-.62,.12],[-.92,.56],[-1.08,.56],[-.98,.08]],.045),1),qt(rs(.83,.1,0,.1,.07,.12),6),...Ll(-.38,-.05,1.04,[-1.06,.6]),...[-.42,.42].flatMap(i=>Dp(.12,-.17,i,.3,.1))]},jet:{px:48,make:()=>[qt(eu([[-1,.02],[-.7,.13],[-.3,.185],[.35,.195],[.78,.17],[.96,.08],[1.01,0]]),0),qt(Nr([[.26,.1],[-.2,.92],[-.37,.92],[-.18,.1]],.05,-.07),1),qt(Nr([[-.7,.05],[-.9,.38],[-1.02,.38],[-.98,.05]],.035,.05),1),qt(zs([[-.6,.12],[-.9,.52],[-1.06,.52],[-.98,.08]],.045),1),qt(rs(.8,.09,0,.1,.07,.115),6),...Ll(-.28,-.04,.96,[-1.02,.56]),...[-.36,.36].flatMap(i=>Dp(.13,-.15,i,.26,.085))]},prop:{px:40,make:()=>[qt(eu([[-1,.03],[-.6,.09],[-.1,.2],[.35,.225],[.72,.19],[.86,.1],[.9,0]]),0),qt(Nr([[.42,.06],[.36,1.05],[.1,1.05],[.06,.06]],.055,.21),1),qt(Nr([[-.72,.03],[-.78,.38],[-.96,.38],[-.98,.03]],.035,.04),1),qt(zs([[-.62,.05],[-.84,.42],[-1.02,.42],[-1,.03]],.045),1),qt(rs(.28,.12,0,.26,.13,.17),6),...Ll(.24,.23,1.1,[-.98,.46]),...[-.2,.2].map(i=>qt(rs(.2,-.31,i,.085,.085,.05),2)),qt(rs(.68,-.27,0,.07,.07,.045),2),...Cb(.94,0,0,.36)]},heli:{px:42,make:()=>[qt(rs(.28,0,0,.46,.3,.29),0),qt(rs(.5,.05,0,.27,.22,.245),6),...Ll(.2,-.05,.33,[-1.06,.45]),qt(new Fn(.045,.1,.95,10).rotateZ(Math.PI/2).translate(-.5,.08,0),1),qt(zs([[-.82,.05],[-.96,.42],[-1.08,.42],[-1.02,.02]],.045),1),qt(new Fn(.035,.035,.2,8).translate(.2,.36,0),3),...[0,Math.PI/2].map(i=>qt(new sn(1.9,.025,.09).rotateY(i).translate(.2,.46,0),2,2,[.2,.46,0])),...[-.22,.22].map(i=>qt(new dl(.028,.75,3,8).rotateZ(Math.PI/2).translate(.25,-.4,i),3))]},cargo:{px:46,make:()=>[qt(wi([[1,0],[.72,.2],[-.95,.2],[-1,.14],[-1,-.14],[-.95,-.2],[.72,-.2]],.24,.06),1),qt(wi([[.86,0],[.68,.15],[-.92,.15],[-.92,-.15],[.68,-.15]],.03,.22,.01),3),qt(new sn(.24,.42,.32).translate(-.74,.42,0),0),qt(new sn(.26,.09,.36).translate(-.72,.54,0),6),qt(new Fn(.05,.06,.2,8).translate(-.8,.72,0),1),...[[.46,5,1],[.12,0,2],[-.22,1,2]].flatMap(([i,t,e])=>Array.from({length:e},(n,s)=>qt(new sn(.29,.15,.32).translate(i,.33+s*.16,0),s?5:t)))]},ferry:{px:40,make:()=>[qt(wi([[1,0],[.66,.24],[-.94,.24],[-.94,-.24],[.66,-.24]],.22,.06),1),qt(wi([[.62,0],[.42,.2],[-.82,.2],[-.82,-.2],[.42,-.2]],.2,.3,.02),0),qt(wi([[.49,0],[.36,.215],[-.7,.215],[-.7,-.215],[.36,-.215]],.05,.32,.01),6),qt(wi([[.3,0],[.2,.16],[-.55,.16],[-.55,-.16],[.2,-.16]],.14,.5,.02),0),qt(new Fn(.08,.1,.24,10).translate(-.34,.7,0),1)]},boat:{px:27,make:()=>[qt(wi([[1,0],[.55,.34],[-.9,.32],[-.9,-.32],[.55,-.34]],.3,.1),1),qt(new sn(.6,.42,.42).translate(-.05,.5,0),0),qt(new sn(.62,.15,.45).translate(-.03,.56,0),6),qt(new Fn(.03,.03,.6,6).translate(-.5,.7,0),3)]},sail:{px:32,make:()=>[qt(wi([[.95,0],[.4,.24],[-.8,.2],[-.8,-.2],[.4,-.24]],.22,.08),1),qt(new Fn(.03,.03,1.75,6).translate(.08,1,0),3),qt(zs([[0,.34],[0,1.8],[-.78,.34]],.05),0),qt(zs([[.18,.34],[.18,1.55],[.84,.3]],.05),5)]},wake:{px:1,bare:!0,make:()=>[qt(wi([[0,0],[-1.7,.62],[-1.35,.3],[-1.5,0],[-1.35,-.3],[-1.7,-.62]],.012,.02,.01),4)]},house:{px:26,make:()=>[qt(new sn(1.3,1.6,1.1).translate(0,.35,0),0),qt(zs([[-.8,1.02],[0,1.68],[.8,1.02]],1.16),1),qt(new sn(.2,.6,.2).translate(.4,1.5,-.25),3),qt(new sn(.3,.62,.08).translate(0,.31,.56),1),...[-.42,.42].flatMap(i=>[.56,-.56].map(t=>qt(new sn(.27,.32,.08).translate(i,.6,t),6))),...[-.66,.66].flatMap(i=>[-.27,.27].map(t=>qt(new sn(.08,.32,.27).translate(i,.6,t),6)))]}};function Pb(i){let t=i.attributes.position,e=i.attributes.normal,n=new Map,s=new Float32Array(t.count*3),r=o=>[t.getX(o),t.getY(o),t.getZ(o)].map(a=>Math.round(a*2e3)).join();for(let o=0;o<t.count;o++){let a=n.get(r(o))||[0,0,0];a[0]+=e.getX(o),a[1]+=e.getY(o),a[2]+=e.getZ(o),n.set(r(o),a)}for(let o=0;o<t.count;o++){let a=n.get(r(o)),l=Math.hypot(...a)||1;s.set(a.map(c=>c/l),o*3)}i.setAttribute("aOut",new ae(s,3))}function Lb(i,t,e){let n=`attribute vec3 aOut; attribute vec4 aSpin; attribute float aPart; uniform float uTime, uNight; varying float vPart; varying vec3 vN, vC;
    vec3 spin(vec3 p, bool dir){ if (aPart > 6.5 && !dir) return aSpin.xyz + (p - aSpin.xyz) * step(0.35, uNight); if (aSpin.w < 0.5) return p; float a = uTime * (aSpin.w < 1.5 ? 17.0 : 11.0), c = cos(a), s = sin(a); vec3 o = dir ? vec3(0.0) : aSpin.xyz; p -= o;
      p = aSpin.w < 1.5 ? vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z) : vec3(c * p.x - s * p.z, p.y, s * p.x + c * p.z); return p + o; }`,s=new Ze({uniforms:{...t,cBody:ve("#fffaf0"),cGlass:ve("#24506e"),cMetal:ve("#c9d3dc"),cAccent:ve("#f7b733")},fog:!1,vertexShader:n+"void main(){ vPart = aPart; vC = instanceColor; vN = normalize(mat3(instanceMatrix) * spin(normal, true)); gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(spin(position, false), 1.0); }",fragmentShader:`uniform vec3 uSun, uShade, cBody, cGlass, cMetal, cAccent; uniform float uNight, uDusk, uTime; varying float vPart; varying vec3 vN, vC;
      void main(){ vec3 c = vPart < 0.5 ? cBody : vPart < 1.5 ? vC : vPart < 2.5 ? cGlass : vPart < 3.5 ? cMetal : vPart < 4.5 ? vec3(0.93, 1.0, 0.98) : vPart < 5.5 ? cAccent : cGlass; float l = dot(normalize(vN), uSun);
        c = mix(c * mix(vec3(1.0), uShade * 2.4, 0.45) * 0.78, c, smoothstep(-0.05, 0.02, l)); c = mix(c, c * 1.1 + 0.05, smoothstep(0.72, 0.76, l));
        c = mix(c, c * vec3(0.52, 0.60, 0.88), uNight);
        if (vPart > 5.5 && vPart < 6.5) c = mix(c, vec3(1.0, 0.72, 0.28), smoothstep(0.2, 0.7, uNight));
        if (vPart > 6.5) c = vPart < 7.5 ? vec3(1.0, 0.10, 0.08) : vPart < 8.5 ? vec3(0.10, 1.0, 0.35) : vec3(1.0) * (uTime > 0.0 ? 0.25 + 0.75 * step(0.86, fract(uTime * 0.85)) : 1.0);
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`}),r=new Ze({uniforms:{...t,cInk:ve("#1c2b45")},side:ln,fog:!1,vertexShader:n+"void main(){ vPart = aPart; vC = instanceColor; vN = normal; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(aPart > 6.5 ? aSpin.xyz : spin(position + aOut * 0.05, false), 1.0); }",fragmentShader:`uniform vec3 cInk; varying float vPart; varying vec3 vN, vC; void main(){ gl_FragColor = vec4(cInk, 1.0);
#include <colorspace_fragment>
}`}),o={},a=new Ce,l=new D,c=new D,h=new D;for(let d of Object.keys(Pa)){let u=Rl(Pa[d].make());Pb(u);let f=[r,s].map(g=>{let v=new ol(u,g,e);return v.count=0,v.frustumCulled=!1,(g!==r||!Pa[d].bare)&&i.add(v),v});f[0].instanceColor=f[1].instanceColor=new vi(new Float32Array(e*3),3),f[1].instanceMatrix=f[0].instanceMatrix,o[d]={mesh:f,n:0,px:Pa[d].px}}return{begin(){for(let d in o)o[d].n=0},px:d=>Pa[d].px,add(d,u,f,g,v,m,p){let S=o[d]||o.jet;if(S.n>=e)return;let _=S.px*m*v/2,b=Math.max(-.22,Math.min(.22,g));l.set(Math.sin(f),b,-Math.cos(f)).normalize(),h.set(Math.cos(f),0,Math.sin(f)),c.crossVectors(h,l),a.makeBasis(l.multiplyScalar(_),c.multiplyScalar(_),h.multiplyScalar(_)).setPosition(u),S.mesh[0].setMatrixAt(S.n,a),S.mesh[0].instanceColor.setXYZ(S.n,p.r,p.g,p.b),S.n++},end(){for(let d in o){let u=o[d];for(let f of u.mesh)f.count=u.n;u.mesh[0].instanceMatrix.needsUpdate=!0,u.mesh[0].instanceColor.needsUpdate=!0}}}}var Ib="airspace-3d-card",La="dem";var Il="https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png";function Np(){return new Promise((i,t)=>{let e=indexedDB.open(Ib,1);e.onupgradeneeded=()=>e.result.createObjectStore(La),e.onsuccess=()=>i(e.result),e.onerror=()=>t(e.error)})}async function su(i){try{let t=await Np();return await new Promise(e=>{let n=t.transaction(La).objectStore(La).get(i);n.onsuccess=()=>e(n.result||null),n.onerror=()=>e(null)})}catch{return null}}async function ru(i,t){try{let e=await Np();await new Promise(n=>{let s=e.transaction(La,"readwrite");s.objectStore(La).put(t,i),s.oncomplete=s.onerror=()=>n()})}catch{}}var Bn=256,nu=(i,t)=>(i+180)/360*Bn*2**t,iu=(i,t)=>{let e=Math.sin(i*Math.PI/180);return(.5-Math.log((1+e)/(1-e))/(4*Math.PI))*Bn*2**t};function Db(i,t,e,n){let s=2*t/(40075016686e-3*Math.cos(i*Math.PI/180)),r=4;for(let o=4;o<=13;o++){let a=40075016686e-3*Math.cos(i*Math.PI/180)/(Bn*2**o),l=Math.ceil(s*2**o)+1;if(l*l>n||(r=o,a<=e*.75))break}return r}async function Ub(i){let t=await fetch(i,{mode:"cors",credentials:"omit",signal:AbortSignal.timeout?.(3e4)});if(!t.ok)throw new Error("tile HTTP "+t.status);let e=await createImageBitmap(await t.blob()),s=(typeof OffscreenCanvas<"u"?new OffscreenCanvas(e.width,e.height):Object.assign(document.createElement("canvas"),{width:e.width,height:e.height})).getContext("2d",{willReadFrequently:!0});s.drawImage(e,0,0);let r=s.getImageData(0,0,e.width,e.height).data,o=new Float32Array(e.width*e.height);for(let a=0,l=0;a<o.length;a++,l+=4)o[a]=r[l]*256+r[l+1]+r[l+2]/256-32768;return{w:e.width,h:e.height,e:o}}async function Op({lat0:i,lon0:t,half:e,step:n,url:s=Il,zoom:r,onProgress:o}){let a=2*Math.round(e/n)+1;e=(a-1)/2*n;let l=[1,i.toFixed(4),t.toFixed(4),e,n,r||"a",s].join("|"),c=await su(l);if(c&&c.byteLength===a*a*2)return{dem:new Int16Array(c),n:a,half:e,step:n,cached:!0};let h=r||Db(i,e,n,64),d=111320,u=111320*Math.cos(i*Math.PI/180),f=i+e/d,g=i-e/d,v=t-e/u,m=t+e/u,p=Math.floor(nu(v,h)/Bn),S=Math.floor(nu(m,h)/Bn),_=Math.floor(iu(f,h)/Bn),b=Math.floor(iu(g,h)/Bn),P=new Map,R=[],C=0,$=(S-p+1)*(b-_+1);for(let O=_;O<=b;O++)for(let H=p;H<=S;H++){let it=s.replace("{z}",h).replace("{x}",H).replace("{y}",O);R.push(Ub(it).then(I=>{P.set(H+","+O,I),o?.(++C,$)}))}await Promise.all(R);let M=(O,H)=>{let it=Math.floor(O/Bn),I=Math.floor(H/Bn),F=P.get(it+","+I);if(!F)return 0;let Y=(O-it*Bn)*F.w/Bn-.5,Q=(H-I*Bn)*F.h/Bn-.5,Z=Math.max(0,Math.min(F.w-1,Math.floor(Y))),G=Math.max(0,Math.min(F.h-1,Math.floor(Q))),at=Math.min(F.w-1,Z+1),ht=Math.min(F.h-1,G+1),Tt=Math.max(0,Math.min(1,Y-Z)),J=Math.max(0,Math.min(1,Q-G));return F.e[G*F.w+Z]*(1-Tt)*(1-J)+F.e[G*F.w+at]*Tt*(1-J)+F.e[ht*F.w+Z]*(1-Tt)*J+F.e[ht*F.w+at]*Tt*J},A=new Int16Array(a*a);for(let O=0;O<a;O++){let H=i-(-e+O*n)/d,it=iu(H,h);for(let I=0;I<a;I++)A[O*a+I]=Math.round(M(nu(t+(-e+I*n)/u,h),it))}return ru(l,A.buffer.slice(0)),{dem:A,n:a,half:e,step:n,cached:!1,zoom:h,tiles:$}}function Fp(i,t){let e=2*Math.round(i/t)+1;return{dem:new Int16Array(e*e).fill(1),n:e,half:(e-1)/2*t,step:t,flat:!0}}var Nb="https://tiles.openfreemap.org/planet",Ob=10,Fb=16;function Dl(i,t,e,n){let s=()=>{let r=0,o=1,a;do a=i[t++],r+=(a&127)*o,o*=128;while(a&128);return r};for(;t<e;){let r=s(),o=Math.floor(r/8),a=r&7;if(a===0)n(o,s());else if(a===2){let l=s();n(o,t,t+l),t+=l}else if(a===5)t+=4;else if(a===1)t+=8;else throw new Error("bad tile")}}var Bp=(i,t,e)=>{let n=[],s=0,r=1;for(let o=t;o<e;o++)s+=(i[o]&127)*r,i[o]&128?r*=128:(n.push(s),s=0,r=1);return n};function Bb(i){let t=[],e=new TextDecoder;return Dl(i,0,i.length,(n,s,r)=>{if(n!==3)return;let o="",a=4096,l=[],c=[],h=[];if(Dl(i,s,r,(d,u,f)=>{if(d===1)o=e.decode(i.subarray(u,f));else if(d===2)l.push([u,f]);else if(d===3)c.push(e.decode(i.subarray(u,f)));else if(d===5)a=u;else if(d===4){let g=null;Dl(i,u,f,(v,m,p)=>{g=p===void 0?m:e.decode(i.subarray(m,p))}),h.push(g)}}),o==="water")for(let[d,u]of l){let f=0,g=[],v=[];if(Dl(i,d,u,(R,C,$)=>{R===3?f=C:R===4?g=Bp(i,C,$):R===2&&(v=Bp(i,C,$))}),f!==3)continue;let m=!1,p=!1;for(let R=0;R+1<v.length;R+=2){let C=c[v[R]],$=h[v[R+1]];C==="intermittent"&&+$==1&&(m=!0),C==="class"&&$==="ocean"&&(p=!0)}if(m)continue;let S=[],_=0,b=0,P=null;for(let R=0;R<g.length;){let C=g[R]&7,$=g[R++]>>3;if(C!==7)for(let M=0;M<$;M++){let A=g[R++],O=g[R++];_+=A%2?-(A+1)/2:A/2,b+=O%2?-(O+1)/2:O/2,C===1&&S.push(P=[]),P.push([_/a,b/a])}}t.push({rings:S,ocean:p})}}),t}async function zp({lat0:i,lon0:t,n:e,half:n,step:s}){let r=Math.min(2048,(e-1)*4+1),o=2*n/(r-1),a=["water2",i.toFixed(4),t.toFixed(4),n,s].join("|"),l=await su(a);if(l&&l.byteLength===e*e+r*r)return{sea:new Uint8Array(l,0,e*e),lake:new Uint8Array(l,e*e),m:r,fine:o};let c=async M=>{let A=await fetch(M,{mode:"cors",credentials:"omit",signal:AbortSignal.timeout?.(2e4)});if(!A.ok)throw new Error("water map HTTP "+A.status);return A},h=(await(await c(Nb)).json()).tiles[0],d=111320,u=d*Math.cos(i*Math.PI/180),f=Ob,g,v,m,p,S;for(;;f--){g=2**f;let M=O=>Math.floor((O+180)/360*g),A=O=>{let H=O*Math.PI/180;return Math.floor((1-Math.asinh(Math.tan(H))/Math.PI)/2*g)};if(v=M(t-n/u),m=M(t+n/u),p=A(i+n/d),S=A(i-n/d),(m-v+1)*(S-p+1)<=Fb||f<=4)break}let _=(M,A)=>{let O=typeof OffscreenCanvas<"u"?new OffscreenCanvas(M,M):Object.assign(document.createElement("canvas"),{width:M,height:M});return{n:M,st:A,g:O.getContext("2d",{willReadFrequently:!0})}},b=_(e,s),P=_(r,o),R=[];for(let M=p;M<=S;M++)for(let A=v;A<=m;A++)R.push(c(h.replace("{z}",f).replace("{x}",(A%g+g)%g).replace("{y}",M)).then(O=>O.arrayBuffer()).then(O=>[A,M,Bb(new Uint8Array(O))]));for(let[M,A,O]of await Promise.all(R))for(let{rings:H,ocean:it}of O){let I=H.map(F=>F.map(([Y,Q])=>{let Z=(M+Y)/g*360-180,G=Math.atan(Math.sinh(Math.PI*(1-2*(A+Q)/g)))*180/Math.PI;return[(Z-t)*u+n,n-(G-i)*d]}));for(let{g:F,st:Y}of it?[b]:[b,P]){F.beginPath();for(let Q of I)Q.forEach(([Z,G],at)=>at?F.lineTo(Z/Y+.5,G/Y+.5):F.moveTo(Z/Y+.5,G/Y+.5)),F.closePath();F.fill("evenodd")}}let C=new Uint8Array(e*e+r*r),$=0;for(let M of[b,P]){let A=M.g.getImageData(0,0,M.n,M.n).data;for(let O=3;O<A.length;O+=4)C[$++]=A[O]>127?1:0}return ru(a,C.buffer.slice(0)),{sea:C.subarray(0,e*e),lake:C.subarray(e*e),m:r,fine:o}}var Ia=Math.PI/180,ge=i=>Math.sin(i*Ia),zn=i=>Math.cos(i*Ia),ou=i=>i/864e5+24405875e-1-2451545;function kp(i,t,e,n,s){let r=ou(i),o=23.439-36e-8*r,a=zn(s)*zn(n),l=zn(s)*ge(n),c=ge(s),h=l*zn(o)-c*ge(o),d=l*ge(o)+c*zn(o),u=280.46061837+360.98564736629*r+t,f=a*zn(u)+h*ge(u);return{x:h*zn(u)-a*ge(u),y:d*ge(e)+f*zn(e),z:-(d*zn(e)-f*ge(e))}}function zb(i){let t=ou(i),e=357.529+.98560028*t;return 280.459+.98564736*t+1.915*ge(e)+.02*ge(2*e)}var Hp=(i,t,e)=>kp(i,e,t,zb(i),0),kb=(i,t,e)=>Math.asin(Math.max(-1,Math.min(1,Hp(i,t,e).y)))/Ia;function Gp(i,t,e){let n=ou(i)/36525,s=218.3165+481267.8813*n,r=297.8502+445267.1115*n,o=357.5291+35999.0503*n,a=134.9634+477198.8676*n,l=93.2721+483202.0175*n,c=s+6.289*ge(a)+1.274*ge(2*r-a)+.658*ge(2*r)+.214*ge(2*a)-.185*ge(o)-.114*ge(2*l)+.059*ge(2*r-2*a)+.057*ge(2*r-o-a)+.053*ge(2*r+a)+.046*ge(2*r-o)-.041*ge(o-a)-.035*ge(r)-.03*ge(o+a),h=5.128*ge(l)+.281*ge(a+l)+.278*ge(a-l)+.173*ge(2*r-l)+.055*ge(2*r-a+l)+.046*ge(2*r-a-l)+.033*ge(2*r+l),d=.9508+.0518*zn(a)+.0095*zn(2*r-a)+.0078*zn(2*r)+.0028*zn(2*a),u=kp(i,e,t,c,h),f=Hp(i,t,e),g=(1-(u.x*f.x+u.y*f.y+u.z*f.z))/2;u.y-=ge(d);let v=Math.hypot(u.x,u.y,u.z);u.x/=v,u.y/=v,u.z/=v;let m=u.x*f.x+u.y*f.y+u.z*f.z,p={x:f.x-u.x*m,y:f.y-u.y*m,z:f.z-u.z*m},S=Math.hypot(p.x,p.y,p.z)||1;return p={x:p.x/S,y:p.y/S,z:p.z/S},{at:u,toSun:p,lit:g,up:Math.asin(u.y)/Ia,bearing:(Math.atan2(u.x,-u.z)/Ia+360)%360}}var au=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};function Vp(i,t,e){let n=kb(i,t,e);return{night:1-au(-8,1,n),dusk:au(-9,-1,n)*(1-au(1,9,n))}}var Hb=new Set(["aton","base_station","sart_epirb","sar","sar_aircraft","helicopter","aircraft"]),ks=(...i)=>{for(let t of i)if(t!=null&&t!==""&&isFinite(+t))return+t;return null};function Gb(i,t){let e=String(i||"").toLowerCase(),n=+t||0;return/cargo|tanker|container|bulk/.test(e)||n>=70&&n<=89?"cargo":/passenger|ferry|cruise|highspeed|high_speed/.test(e)||n>=40&&n<=49||n>=60&&n<=69?"ferry":/sail|pleasure|yacht/.test(e)||n===36||n===37?"sail":"boat"}var lu={class_b:"Small craft",cargo:"Cargo ship",tanker:"Tanker",passenger:"Passenger ship",fishing:"Fishing boat",sailing:"Sailing boat",pleasure:"Pleasure boat",tug:"Tug",pilot:"Pilot boat",military:"Military",highspeed:"High-speed craft",high_speed:"High-speed craft",other:"",unknown:""},Wp={cargo:"Cargo ship",ferry:"Passenger ship",sail:"Sailing boat",boat:"Boat"},cu=["Under way, engine","At anchor","Not under command","Restricted in its movement","Limited by its draught","Moored","Aground","Fishing","Under way, sailing"],Xp=i=>{let t=String(i??"").replace(/_/g," ").trim();return t&&t[0].toUpperCase()+t.slice(1)};function Vb(i,t,e){let n=String(i||"").toLowerCase(),s=+t||0;return lu[n]?lu[n]:n&&!(n in lu)?Xp(n):s===30?"Fishing boat":s===31||s===32||s===52?"Tug":s===35?"Military":s===36?"Sailing boat":s===37?"Pleasure boat":s>=40&&s<=49?"High-speed craft":s===50?"Pilot boat":s===51?"Rescue vessel":s>=60&&s<=69?"Passenger ship":s>=70&&s<=79?"Cargo ship":s>=80&&s<=89?"Tanker":Wp[e]||"Boat"}var Wb=i=>i==null||i===""?"":isFinite(+i)?cu[+i]||"":{under_way_engine:cu[0],under_way_sailing:cu[8],undefined:"",unknown:"",not_defined:""}[i]??Xp(i);function qp(i,t){let e=[i?.data,i?.ships,i?.vessels].find(Array.isArray)||[],n=[];for(let s of e){if(!s||Hb.has(String(s.class||"").toLowerCase()))continue;let r=String(s.mmsi??s.id??""),o=ks(s.lat,s.latitude),a=ks(s.lon,s.lng,s.longitude);if(!r||o===null||a===null||Math.abs(o)>90||Math.abs(a)>180||/^(99|00|111)/.test(r)&&r.length===9)continue;let l=ks(s.speed_kn,s.sog,s.speed)??0,c=ks(s.course_deg,s.cog,s.course),h=ks(s.heading_deg,s.heading),d=ks(s.age_s)??0;if(d>1800)continue;let u=m=>m!==null&&m>=0&&m<360,f=s.class??s.ship_class,g=s.ship_type??s.shiptype??s.type,v=Gb(f,g);if(n.push({id:r,name:String(s.name||s.shipname||"").trim(),kind:v,type:Vb(f,g,v),status:Wb(s.nav_status??s.navStat??s.status),len:ks(s.length_m,s.length)||0,to:String(s.bound_for||s.destination||"").trim(),flag:String(s.country||s.flag||"").trim(),call:String(s.callsign||"").trim(),lat:o,lon:a,kn:l>0&&l<100?l:0,dir:l>=.5&&u(c)?c:u(h)?h:u(c)?c:0,t:t-d*1e3}),n.length>=300)break}return n}function hu(i,t){let e=Math.max(0,Math.min(180,(t-i.t)/1e3)),n=i.kn>=.5?i.kn*.514444*e:0,s=i.dir*Math.PI/180;return{x:i.x+Math.sin(s)*n,z:i.z-Math.cos(s)*n,dir:i.dir}}function Yp(i,t){let e=[],n=[],s=i/14;for(let o=-i*.86;o<=i*.86;o+=s)for(let a=-i*.86;a<=i*.86;a+=s){let l=t(a,o);l>700&&e.push({x:a,z:o,c:l})}let r=[["Demo Trader","cargo",13],["Demo Ferry","ferry",18],["Demo Breeze","sail",6],["Demo Catch","boat",8],["Demo Star","cargo",11]];for(let[o,[a,l,c]]of r.entries()){let h=null,d=-1;for(let u of e){let f=n.reduce((v,m)=>Math.min(v,Math.hypot(u.x-m.cx,u.z-m.cz)),i*.6),g=f-Math.hypot(u.x,u.z)*.55;f>i*.12&&(h===null||g>d)&&(h=u,d=g)}if(!h)break;n.push({id:"demo"+o,name:a,kind:l,type:Wp[l],kn:c,cx:h.x,cz:h.z,rad:Math.min(h.c*.55,2500),a0:o*1.9,demo:!0})}return n}function uu(i,t){let e=i.a0+t/1e3*i.kn*.514444/i.rad%(Math.PI*2);return{x:i.cx+Math.sin(e)*i.rad,z:i.cz-Math.cos(e)*i.rad,dir:e*180/Math.PI+90}}var We=.3048,$p=.514444,Or=111320,Se=i=>String(i??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),jp,Kp=!0;function Qp(i){let t=i?.number_format,e=i?.language;Kp=t!=="none",jp=t==="comma_decimal"?"en-US":t==="decimal_comma"?"de":t==="space_comma"?"fr":t==="system"?void 0:e||void 0}var ue=(i,t=0)=>{try{return Number(i).toLocaleString(jp,{maximumFractionDigits:t,minimumFractionDigits:t,useGrouping:Kp})}catch{return Number(i).toFixed(t)}},Ul={mi:1609.344,km:1e3,nm:1852},Zp=(i,t,e,n)=>{let s=Math.cos(t),r=Math.sin(t);return[[-e,-n],[e,-n],[e,n],[-e,n]].map(([o,a])=>[i+o*s-a*r,o*r+a*s])},Hs={heavy:{px:34,half:[[1,0],[.93,.08],[.4,.11],[-.2,1.04],[-.38,1.04],[-.1,.11],[-.68,.09],[-.92,.42],[-1.03,.42],[-.9,.06],[-1,0]]},jet:{px:26,half:[[1,0],[.9,.07],[.3,.09],[-.2,.95],[-.36,.95],[-.14,.09],[-.7,.07],[-.93,.36],[-1.02,.36],[-.92,.05],[-1,0]]},prop:{px:20,half:[[1,0],[.9,.1],[.46,.12],[.43,1.1],[.12,1.1],[.1,.11],[-.7,.05],[-.72,.42],[-.93,.42],[-.94,.04],[-1,0]]},heli:{px:22,half:[[.62,0],[.5,.2],[.12,.27],[-.2,.2],[-.36,.05],[-.84,.04],[-.84,.2],[-.97,.2],[-.97,0]],extra:[Zp(.08,Math.PI/4,1,.045),Zp(.08,-Math.PI/4,1,.045)]}},pu=Object.keys(Hs),du=Object.fromEntries(pu.map(i=>{let t=Hs[i].half;return[i,[[...t,...t.slice(1,-1).reverse().map(([e,n])=>[e,-n])],...Hs[i].extra||[]]]})),fu=Object.fromEntries(pu.map(i=>[i,du[i].flatMap(t=>{let e=t.map(([n,s])=>new pt(n,s));return xi.triangulateShape(e,[]).flatMap(n=>n.flatMap(s=>t[s]))})])),Jp=Math.max(...pu.map(i=>fu[i].length/2)),Xb=/^(A109|A119|A139|A149|A169|A189|AS\d\d|B06|B105|B212|B222|B230|B407|B412|B427|B429|B430|B47[GJ]|B505|BK17|EC\d\d|EH10|EXPL|G2CA|H1[2-7]\d|H2[12]5|H47|H500|H53|H60|H64|K\d\d\d|MD5\d|MD60|MI\d\d?|NH90|R22|R44|R66|S61|S64|S76|S92|UH\d\d?|V22)/,qb=/^(A30\d|A310|A33\d|A34\d|A35\d|A38\d|A3ST|A124|A225|B74\d|B76\d|B77\w|B78\w|BLCF|BSCA|C17$|C5M?$|DC10|IL62|IL76|IL86|IL96|K35\w|KC10|L101|MD11)/,Yb=/^(A400|AC\d\d|AN(12|2\d|3\d)|AT[3-8]\w|ATP|B190|B350|BE(?!40)\w\w|BN2\w|C1\d\d|C2[01]\d|C27J|C295|C30J|C3\d\d|C4\d\d|C72R|C77R|C82\w?|CN35|COL\d|D[23]28|DA\d\d|DH\w\w|DV20|E1[12]0|E314|F27|F50|G115|GLID|JS\d\d|KODI|L4\d\d|L8|M20\w|M28|P180|P28\w|P32\w|P46\w|P68|P750|PA\d\d|PC(?!24)\w\w?|RV\d\w?|S22T|SB20|SC7|SF34|SH3\d|SR2\d|SW[34]|T6|TB\d\d|TBM\w|TOBA|TRIN|ULAC)/;function $b(i){let t=String(i||"").toUpperCase().trim();return t?Xb.test(t)?"heli":qb.test(t)?"heavy":Yb.test(t)?"prop":"jet":"jet"}var Zb={jet:'<path d="M70 158C74 140 96 132 130 130L470 130C505 130 532 140 548 156C534 170 506 178 470 178L130 178C100 178 78 172 70 158Z"/><path d="M440 130L498 52L528 52L506 130"/><path d="M452 152L540 140L548 150L470 164"/><path d="M236 172L330 236L372 236L318 172"/><path d="M262 206C262 196 300 196 300 206C300 216 262 216 262 206Z" fill="#0a1a1d"/><path d="M84 150L108 142L118 150"/><path d="M142 148.500H432" stroke-dasharray="6 7" stroke-width="5"/>',prop:'<path d="M112 160C114 140 150 128 200 126L300 126C380 128 470 146 520 152L520 160C460 168 380 182 300 184L200 184C150 184 116 178 112 160Z"/><path d="M104 104L104 216"/><path d="M196 110L324 110L324 122L196 122Z"/><path d="M252 122L232 182"/><path d="M214 134L290 134L298 154L208 154Z"/><path d="M470 148L512 84L534 84L522 152"/><path d="M486 150L548 146L548 154L492 158"/><path d="M232 184L224 212M152 182L148 210"/><circle cx="224" cy="222" r="10"/><circle cx="148" cy="219" r="9"/>',heli:'<path d="M150 152C150 120 190 106 240 106L300 106C330 106 350 122 356 142L520 152L520 162L350 170C340 192 310 202 270 202L200 202C170 202 150 182 150 152Z"/><path d="M168 152C170 128 196 116 232 116L232 152Z"/><path d="M262 106L262 84M92 84L436 84"/><path d="M506 152L526 110L540 110L528 158"/><circle cx="532" cy="130" r="22"/><path d="M186 202L178 228M300 202L308 228M150 230L342 230"/>'},Jb={C172:"prop",PC12:"prop",SR22:"prop",EC35:"heli"},jb=i=>"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300"><rect width="600" height="300" fill="#0a1a1d"/><path d="M46 0V300M92 0V300M138 0V300M184 0V300M230 0V300M276 0V300M322 0V300M368 0V300M414 0V300M460 0V300M506 0V300M552 0V300M0 46H600M0 92H600M0 138H600M0 184H600M0 230H600M0 276H600" stroke="#12343a"/><g fill="none" stroke="#5fe3cf" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+Zb[Jb[i]||"jet"]+'</g><text x="20" y="282" fill="#6fa59d" font-family="monospace" font-size="15" letter-spacing="2">DEMO AIRCRAFT \xB7 PLACEHOLDER PICTURE</text></svg>'),mu=`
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
  <a class="credit sea" hidden href="https://open-meteo.com/" target="_blank" rel="noopener">Waves: Open-Meteo.com</a>
</nav></div>`,tm=`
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
.bar .credit.ap,.bar .credit.osm,.bar .credit.sea{margin-left:10px}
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
.wrap.toon.dark:not(.atcon) .place,.wrap.toon.dark:not(.atcon) .bar .credit{color:#e6eeff;text-shadow:0 0 3px #0a1230,0 0 3px #0a1230,0 0 5px #0a1230}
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
`;function em(i,t){let{dem:e,n,step:s,half:r,lat0:o,lon0:a}=t,l=Or*Math.cos(o*Math.PI/180),c=x=>i.querySelector(x),h=x=>i.querySelector(`[data-b="${x}"]`),d=(x,E)=>Math.max(0,e[E*n+x]),u=Math.max(0,e[(n-1)/2*n+(n-1)/2]),f=1,g=1e9;for(let x=0;x<e.length;x++){let E=e[x];E>f&&(f=E),E>0&&E<g&&(g=E)}g>f&&(g=0);let v=f-g,m=(x,E)=>({x:(E-a)*l,z:-(x-o)*Or});function p(x,E){let k=(x+r)/s,z=(E+r)/s;if(k<0||z<0||k>n-1||z>n-1)return 0;let W=Math.min(n-2,Math.floor(k)),K=Math.min(n-2,Math.floor(z)),V=k-W,st=z-K;return d(W,K)*(1-V)*(1-st)+d(W+1,K)*V*(1-st)+d(W,K+1)*(1-V)*st+d(W+1,K+1)*V*st}let S=t.exaggeration||Math.min(10,Math.max(1,Math.round(2*.06*2*r/Math.max(v,1))/2)),_={x1:1,xa:S,x2a:Math.min(20,S*2),flat:.001},b=_[t.vmode]&&t.vmode!=="flat"?t.vmode:"xa",P=_[b],R=matchMedia("(prefers-reduced-motion: reduce)").matches,C=new Nt("#ff5fd2");try{t.highlightColor&&C.set(t.highlightColor)}catch{}let $=C.clone().multiplyScalar(.42);i.style.setProperty("--a3d-hl","#"+C.getHexString());let M=63710088e-1,A=Math.PI/180,O=15e4;function H(x,E){let k=o*A,z=(o-E/Or)*A,W=x/l*A,K=Math.sin((z-k)/2)**2+Math.cos(k)*Math.cos(z)*Math.sin(W/2)**2;return{d:2*M*Math.asin(Math.min(1,Math.sqrt(K))),brg:(Math.atan2(Math.sin(W)*Math.cos(z),Math.cos(k)*Math.sin(z)-Math.sin(k)*Math.cos(z)*Math.cos(W))/A+360)%360}}let it=t.viewHalf||r;c("h1").textContent=t.title;let I=c(".scope"),F=new va({canvas:I,antialias:!0,preserveDrawingBuffer:!!t.preserve});F.setPixelRatio(Math.min(devicePixelRatio,2));let Y=new Nt("#071012");F.setClearColor(Y);let Q=new sl;Q.fog=new il(Y,2e4,8e4);let Z=new Mn(50,1,5,25e4+r*4),G=new Sl(Z,I);G.enableDamping=!0,G.dampingFactor=.08;let at=new Float32Array(n*n*3),ht=new Float32Array(n*n*3),Tt=new Nt("#1c5a54"),J=new Nt("#8ffff0"),ot=new Nt("#123a4a");for(let x=0;x<n;x++)for(let E=0;E<n;E++){let k=x*n+E,z=e[k],W=new Nt;z<=0?W.copy(ot):W.copy(Tt).lerp(J,Math.pow(Math.min(1,z/f),.8)),at[k*3]=-r+E*s,at[k*3+2]=-r+x*s,ht[k*3]=W.r,ht[k*3+1]=W.g,ht[k*3+2]=W.b}let St=new ae(at,3);function Ut(){for(let x=0;x<n*n;x++)at[x*3+1]=Math.max(0,e[x])*P;St.needsUpdate=!0}Ut();let Pt=new Uint32Array((n-1)*(n-1)*6),Ht=0;for(let x=0;x<n-1;x++)for(let E=0;E<n-1;E++){let k=x*n+E,z=k+1,W=k+n,K=W+1;Pt[Ht++]=k,Pt[Ht++]=W,Pt[Ht++]=z,Pt[Ht++]=z,Pt[Ht++]=W,Pt[Ht++]=K}let Gt=new fe;Gt.setAttribute("position",St),Gt.setIndex(new ae(Pt,1));let Ot=new Ie(Gt,new Oi({color:Y,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}));Q.add(Ot);let Xt=[],U=[],Mt=Math.max(1,Math.round(400/s)),rt=Mt*4,j=x=>e[x]<=0;for(let x=0;x<n;x++)for(let E=0;E<n-1;E++){let k=x*n+E,z=k+1;j(k)&&j(z)?x%rt===0&&U.push(k,z):x%Mt===0&&Xt.push(k,z)}for(let x=0;x<n;x++)for(let E=0;E<n-1;E++){let k=E*n+x,z=k+n;j(k)&&j(z)?x%rt===0&&U.push(k,z):x%Mt===0&&Xt.push(k,z)}let q=new ae(ht,3),_t=new oi({vertexColors:!0,transparent:!0,opacity:.9,fog:!0}),bt=new fe;bt.setAttribute("position",St),bt.setAttribute("color",q),bt.setIndex(Xt);let w=new yi(bt,_t);Q.add(w);let y=new fe;y.setAttribute("position",St),y.setAttribute("color",q),y.setIndex(U);let B=new yi(y,_t);Q.add(B);let mt=[[10,5],[20,5],[25,4],[50,4],[100,5],[200,5],[250,4],[500,4],[1e3,5],[2e3,5]],dt=mt.find(([x])=>v/We/x<=28)||mt[mt.length-1],lt=t.contourIntervalFt||dt[0],Lt=lt*We,vt=t.contourIndexEvery||(t.contourIntervalFt?4:dt[1]),wt=[],Dt=[],Vt=[],ut=[],ie=new Nt("#a8fff4"),L=new Nt("#27958a"),ft=new Nt("#7fe9ff"),yt=[0,0,0,0],gt=[0,0,0,0],Ft=[0,0,0,0],ee=[];function le(x,E,k){ee.length=0;for(let z=0;z<4;z++){let W=z,K=(z+1)%4,V=yt[W],st=yt[K];if(V<x!=st<x){let ct=(x-V)/(st-V);ee.push(gt[W]+(gt[K]-gt[W])*ct,Ft[W]+(Ft[K]-Ft[W])*ct)}}for(let z=0;z+3<ee.length;z+=4)wt.push(ee[z],0,ee[z+1],ee[z+2],0,ee[z+3]),Dt.push(E.r,E.g,E.b,E.r,E.g,E.b),Vt.push(x,x),ut.push(k,k)}for(let x=0;x<n-1;x++)for(let E=0;E<n-1;E++){yt[0]=Math.max(0,e[x*n+E]),yt[1]=Math.max(0,e[x*n+E+1]),yt[2]=Math.max(0,e[(x+1)*n+E+1]),yt[3]=Math.max(0,e[(x+1)*n+E]);let k=Math.min(yt[0],yt[1],yt[2],yt[3]),z=Math.max(yt[0],yt[1],yt[2],yt[3]);if(!(z<2)){gt[0]=gt[3]=-r+E*s,gt[1]=gt[2]=gt[0]+s,Ft[0]=Ft[1]=-r+x*s,Ft[2]=Ft[3]=Ft[0]+s,k<2&&z>=2&&le(2,ft,1);for(let W=Math.max(1,Math.floor(k/Lt)+1);W*Lt<=z;W++){let K=W*Lt;K>k&&le(K,W%vt===0?ie:L,W%vt===0?1:0)}}}let re=new Float32Array(wt),Et=new fe;Et.setAttribute("position",new ae(re,3)),Et.setAttribute("color",new ae(new Float32Array(Dt),3));function N(){for(let x=0;x<Vt.length;x++)re[x*3+1]=Vt[x]*P+4;Et.attributes.position.needsUpdate=!0,Et.computeBoundingSphere()}N();let Rt=new yi(Et,new oi({vertexColors:!0,transparent:!0,opacity:.95,fog:!0}));Q.add(Rt);let At=[];for(let x=0;x<Vt.length;x+=2)ut[x]&&At.push(x);let Yt=[];function Wt(x,E){let k=new zi({color:6284239,linewidth:x,transparent:!0,opacity:E,blending:No,depthWrite:!1,fog:!1});Yt.push(k);let z=new Dr(new Bi,k);return z.frustumCulled=!1,Q.add(z),z}let pe=Wt(7,.1),me=Wt(3,.22);function ke(){let x=new Float32Array(At.length*6);At.forEach((E,k)=>{x.set(re.subarray(E*3,E*3+6),k*6)});for(let E of[pe,me])E.geometry.dispose(),E.geometry=new Bi,x.length&&E.geometry.setPositions(x)}ke();let tn=Math.max(1,Math.round(1e3/s)),ye=[];for(let x=0;x<n;x+=tn)for(let E=0;E<n;E+=tn)e[x*n+E]>0&&ye.push(x*n+E);let Je=new fe;Je.setAttribute("position",St),Je.setIndex(ye);let Rn=new As(Je,new is({color:"#6ff5e4",size:2,sizeAttenuation:!1,transparent:!0,opacity:.55,fog:!0}));Q.add(Rn);let Gs="contour",Fr=!1,as=!1,Br=()=>{c(".credit.sea").hidden=!(T&&dn&&Xe()),c(".credit.osm").hidden=!(as&&Xe())};async function Vs(){if(!(t.flat||t.waterMap===!1))try{let x=await zp({lat0:o,lon0:a,n,half:r,step:s});if(Fr)return;we.setWater(x),$t=null,It(),as=!0,Br()}catch(x){console.warn("airspace-3d-card: no water map, using heights only.",x)}}let zr=0,os=!1,ls=null;function Nl(x){if(Math.abs(x-zr)<3e4)return;zr=x;let E=t.timeOfDay==="day"?{night:0,dusk:0}:t.timeOfDay==="night"?{night:1,dusk:0}:t.timeOfDay==="dusk"?{night:.35,dusk:1}:Vp(x,o,a);ls=Gp(x,o,a),we.setSky(E.night,E.dusk,ls),os=E.night>.55,i.classList.toggle("dark",os)}let dn=null,T=null,X=0;function tt(){we&&(we.setWeather(dn&&{...dn,wave:dn.wave??T?.m,waveFrom:T?.from}),Ka=0),dn&&It()}function nt(){let x=Rp(dn.condition),E=T&&dn.wave===void 0?T.m:dn.wave;return(x?" \xB7 "+x:"")+(E!==void 0&&we.openWater()?` \xB7 waves ${t.distUnit==="km"?ue(E,1)+" m":ue(E/We)+" ft"}`:"")}function et(x){dn=x,tt()}async function It(){if(!dn||!we||!Xe()||t.waves===!1||dn.wave!==void 0||Date.now()-X<36e5)return;let x=we.openWater();if(x){X=Date.now();try{let E=await Pp(o-x.z/Or,a+x.x/l);if(Fr)return;T=E,c(".credit.sea").hidden=!Xe(),tt()}catch(E){console.warn("airspace-3d-card: no wave height, using the wind.",E)}}}let zt=[],$t=null,Zt=0,jt=null,Qt=[],ne=[],Fe={cargo:new Nt("#c8452f"),ferry:new Nt("#2b6cc4"),boat:new Nt("#1f9c8a"),sail:new Nt("#3a5a9c")},vn=new Nt("#ffffff"),be=new D;function qn(x){zt=x.map(E=>({...E,...m(E.lat,E.lon)})).sort((E,k)=>k.kn-E.kn)}function Pe(){let x=Ua("place ship","");return x.tabIndex=0,x.setAttribute("role","button"),x.addEventListener("click",E=>{E.stopPropagation(),se(x.ship)}),x.addEventListener("keydown",E=>{(E.key==="Enter"||E.key===" ")&&(E.preventDefault(),se(x.ship))}),x}function se(x,E){ui=null,jt=x?{id:x.id,group:!E&&!!x.mates?.length}:null,Yr=0;let k=x&&Qt.find(z=>z.s.id===x.id);k&&Cn.classList.toggle("up",ta(k.x,k.y,k.z).sy>En*.45),Zl(!0)}let kr=()=>zt.length?zt:Ai==="demo"&&$t||[];function De(x,E){let k=Date.now(),z=x.demo?uu(x,k):hu(x,k),W=Math.hypot(z.x,z.z),K=(Math.atan2(z.x,-z.z)*180/Math.PI+360)%360,V=t.distUnit,st=jt.group&&x.mates?.length?[x,...x.mates]:null,ct="ship|"+x.id+"|"+(st?st.map(Jt=>Jt.id+Jt.name).join():"");if(E||ct!==$r){let Jt=(de,xe)=>`<header><div><h2>${Se(de)}</h2><div class="type">${Se(xe)}</div></div><span class="hb"><button class="x" aria-label="Close">Close</button></span></header>`;Cn.innerHTML=st?Jt(`${st.length} boats`,"Moored close together")+'<dl></dl><div class="mates">'+st.map((de,xe)=>`<button data-i="${xe}">${Se(de.name||"MMSI "+de.id)}<span>${Se(de.type)}</span></button>`).join("")+"</div>":Jt(x.name||"Unnamed boat",x.type)+"<dl></dl>"+(x.demo?"":`<div class="links"><a href="https://www.vesselfinder.com/?mmsi=${encodeURIComponent(x.id)}" target="_blank" rel="noopener">VesselFinder</a></div>`),Cn.querySelector("button.x").addEventListener("click",()=>se(null)),Cn.querySelectorAll(".mates button").forEach(de=>de.addEventListener("click",()=>se(st[+de.dataset.i],!0))),$r=ct,Cn.hidden=!1}let Bt=Math.max(0,(k-x.t)/1e3),kt=[["Look",`<span class="look">${ue(K)}\xB0 ${Ga[Math.round(K/45)%8]}</span>`],["Range",`${ue(W/Ul[V],1)} ${V}`]];st||kt.push(["Speed",x.kn>=.5?`${ue(x.kn,1)} kt \xB7 ${ue(x.kn*1.15078,1)} mph`:"Stopped"],...x.kn>=.5?[["Course",`${ue((z.dir%360+360)%360)}\xB0`]]:[],...x.status?[["Status",Se(x.status)]]:[],...x.len?[["Length",`${ue(x.len/We)} ft \xB7 ${ue(x.len)} m`]]:[],...x.to?[["To",Se(x.to)]]:[],...x.flag?[["Flag",Se(x.flag)]]:[],...x.call?[["Call sign",Se(x.call)]]:[],...x.demo?[]:[["MMSI",Se(x.id)]],["Last heard",x.demo?"demo":Bt<90?`${ue(Bt)} s ago`:`${ue(Bt/60)} min ago`]),Cn.querySelector("dl").innerHTML=kt.map(([Jt,de])=>`<dt>${Jt}</dt><dd>${de}</dd>`).join("")}function Ei(x,E,k,z){Ai==="demo"&&!zt.length&&($t||($t=Yp(r,we.room)));let W=zt.length?zt:Ai==="demo"?$t:[],K=[],V=[];Zt=0,Qt=[];for(let st of W){let ct=st.demo?uu(st,x):hu(st,x);if(Math.abs(ct.x)>r||Math.abs(ct.z)>r)continue;Zt++,be.set(ct.x,p(ct.x,ct.z)*P,ct.z);let Bt=Gi.copy(be).sub(Z.position).dot(Gr);if(Bt<=0)continue;let kt=Bt*k;if(st.kn<.5){let Re=V.find(Ue=>Math.hypot(Ue.x-ct.x,Ue.z-ct.z)<34*kt);if(Re){Re.tag.mates.push(st);continue}V.push({x:ct.x,z:ct.z,tag:st}),st.mates=[]}let Jt=jt&&(jt.id===st.id||st.mates?.some(Re=>Re.id===jt.id)),de=Jt?1.35:1;Qt.push({s:st,x:be.x,y:be.y,z:be.z});let xe=ct.dir*Math.PI/180,Ge=R?0:.035*Math.sin(E/700+(st.x||st.cx)%7);we.fleet.add(st.kind,be,xe,Ge,kt,de,Fe[st.kind]),st.kn>=2&&we.fleet.add("wake",be,xe,0,kt,we.fleet.px(st.kind)*de*(.7+Math.min(.5,st.kn/40)),vn),(st.name||st.kn<.5)&&K.push([Bt,st,be.x,be.y+kt*we.fleet.px(st.kind)*.55,be.z-(Zn==="top"?kt*we.fleet.px(st.kind)*.6:0)])}K.sort((st,ct)=>st[0]-ct[0]);for(let st=0;st<Math.max(12,ne.length);st++){let ct=Hr&&st<12?K[st]:null,Bt=ne[st]||ct&&(ne[st]=Pe());if(!Bt)continue;if(!ct){Bt.style.display="none";continue}let kt=ct[1],Jt=kt.kn>=.5?`${kt.name} ${Math.round(kt.kn)} kt`:kt.mates?.length?`${kt.mates.length+1} boats`:kt.name||"Boat";Bt.ship=kt,Bt.textContent!==Jt&&(Bt.textContent=Jt),z&&Bt.classList.toggle("masked",lc(ct[2],ct[3],ct[4])),ea(Bt,ct[2],ct[3],ct[4])}}let we=null,Xe=()=>Gs==="cartoon";function Ws(x){Gs=x;let E=Xe();E&&!we&&(we=Up({scene:Q,posAttr:St,index:Gt.index,dem:e,N:n,HALF:r,STEP:s,lat:o,minE:g,maxE:f,maxAircraft:ki}),we.setHeights(P),Vs(),tt()),we&&(we.group.visible=E),E||(Zt=0,ne.forEach(k=>{k.style.display="none"})),Ot.visible=B.visible=!E,w.visible=x==="grid",Rt.visible=Rn.visible=pe.visible=me.visible=x==="contour",za.visible=Hi&&!E,Oa.visible=!(E&&Hi),ci.forEach(({R:k,line:z})=>{z.material.color.set(E?"#ffffff":k.c),z.material.opacity=E?.8:k.o}),kl.material.opacity=E?1:.85,Yn.children[0].visible=!E,i.classList.toggle("toon",E),Zs(["s-contour","s-grid","s-cartoon"],"s-"+x),c(".sty").textContent=x,Br()}let Te=t.rings,ci=Te.map(x=>{let E=new fe,k=new Float32Array(361*3);E.setAttribute("position",new ae(k,3));let z=new ya(E,new oi({color:x.c,transparent:!0,opacity:x.o}));return Q.add(z),{R:x,arr:k,g:E,line:z}});function Xs(){for(let{R:x,arr:E,g:k}of ci){for(let z=0;z<=360;z++){let W=z*Math.PI/180,K=Math.sin(W)*x.r,V=-Math.cos(W)*x.r;E[z*3]=K,E[z*3+1]=p(K,V)*P+25,E[z*3+2]=V}k.attributes.position.needsUpdate=!0,k.computeBoundingSphere()}}Xs();let fn=it/24e3,Yn=new mi;Q.add(Yn);let Ol=[[0,0],[0,450],[-90,450],[0,540],[0,540],[90,450],[90,450],[0,360],[0,360],[-90,450]].map(([x,E])=>new D(x*fn,E*fn,0));Yn.add(new yi(new fe().setFromPoints(Ol),new oi({color:"#eafff9"})));let $n=()=>u*P,Fl=Math.max(f+600,1500),hi=x=>P<=1||x<=Fl?x*P:Fl*P+(x-Fl);function _u(){Yn.position.set(0,$n(),0)}_u();let Bl=(t.places||[]).map(x=>({name:x.name,...m(+x.lat,+x.lon)})),vu=c(".labels"),Ua=(x,E)=>{let k=document.createElement("div");return k.className=x,k.textContent=E,vu.appendChild(k),k},sm=Bl.map(x=>Ua("place",x.name)),yu=Ua("place home",t.homeLabel),bu=Te.map(x=>Ua("place ring",x.t)),en=new Map,ui=null,Hr=t.showTags!==!1,Ai="wait",Na=t.selectId??null,ki=400,qs=new fe,Mu=new Float32Array(ki*3),Su=new Float32Array(ki*3);qs.setAttribute("position",new ae(Mu,3)),qs.setAttribute("color",new ae(Su,3));let zl=x=>{let E=document.createElement("canvas");return E.width=E.height=x.s,x(E.getContext("2d")),new ll(E)},rm=zl(Object.assign(x=>{x.strokeStyle="#fff",x.lineWidth=3,x.beginPath(),x.arc(16,16,9,0,Math.PI*2),x.stroke(),x.fillStyle="#fff",x.beginPath(),x.arc(16,16,3.5,0,Math.PI*2),x.fill()},{s:32})),Oa=new As(qs,new is({size:15,sizeAttenuation:!1,map:rm,vertexColors:!0,transparent:!0,depthWrite:!1,fog:!1}));Oa.frustumCulled=!1,Q.add(Oa);let Hi=t.planes!==!1,cs=new fe,Fa=new Float32Array(ki*Jp*3),Ba=new Float32Array(ki*Jp*3);cs.setAttribute("position",new ae(Fa,3)),cs.setAttribute("color",new ae(Ba,3)),cs.setDrawRange(0,0);let za=new Ie(cs,new Oi({vertexColors:!0,side:wn,transparent:!0,opacity:.95,depthWrite:!1,fog:!1}));za.frustumCulled=!1,za.visible=Hi,Q.add(za),Hi&&(Oa.material.size=6);let Gr=new D,Gi=new D,Ys=new fe,wu=new Float32Array(ki*4*3),Eu=new Float32Array(ki*4*3);Ys.setAttribute("position",new ae(wu,3)),Ys.setAttribute("color",new ae(Eu,3));let kl=new yi(Ys,new oi({vertexColors:!0,transparent:!0,opacity:.85,fog:!1}));kl.frustumCulled=!1,Q.add(kl);let am=zl(Object.assign(x=>{x.strokeStyle="#fff",x.lineWidth=3,x.beginPath(),x.arc(32,32,19,0,Math.PI*2),x.stroke();for(let[E,k,z,W]of[[32,2,32,10],[32,54,32,62],[2,32,10,32],[54,32,62,32]])x.beginPath(),x.moveTo(E,k),x.lineTo(z,W),x.stroke()},{s:64})),ka=new fe;ka.setAttribute("position",new ae(new Float32Array(3),3));let Hl=new is({size:34,sizeAttenuation:!1,map:am,color:"#eafff9",transparent:!0,depthWrite:!1,depthTest:!1,fog:!1}),$s=new As(ka,Hl);$s.visible=!1,$s.frustumCulled=!1,Q.add($s);let Au=[];function Gl(x,E,k){let z=new zi({color:x,linewidth:E,transparent:!0,opacity:k,fog:!1});Au.push(z);let W=new Tl(new Ns,z);return W.visible=!1,W.frustumCulled=!1,Q.add(W),W}let Tu=Gl(16758087,1.5,.45),Ru=Gl(16758087,4,.95),Cu=Gl(15400953,2.5,.95),Vr=12,Pu=360,Wr=new fe,Lu=new Float32Array(Vr*Pu*2*3);Wr.setAttribute("position",new ae(Lu,3));let om=zl(Object.assign(x=>{x.strokeStyle="#fff",x.lineWidth=4,x.beginPath(),x.arc(32,32,27,0,Math.PI*2),x.stroke()},{s:64})),Xr=new fe,Iu=new Float32Array(Vr*3);Xr.setAttribute("position",new ae(Iu,3)),Xr.setDrawRange(0,0);let Vl=new is({size:26,sizeAttenuation:!1,map:om,color:C,transparent:!0,depthWrite:!1,depthTest:!1,fog:!1}),Du=new As(Xr,Vl);Du.frustumCulled=!1,Q.add(Du);let Uu=new yi(Wr,new oi({color:C,transparent:!0,opacity:.8,fog:!1}));Uu.frustumCulled=!1,Wr.setDrawRange(0,0),Q.add(Uu);let Ha=new fe,Nu=new Float32Array(361*2*3);Ha.setAttribute("position",new ae(Nu,3));let qr=new yi(Ha,new oi({color:"#ffb547",transparent:!0,opacity:.28,fog:!1}));qr.frustumCulled=!1,qr.visible=!1,Q.add(qr);function Wl(x,E){if(E.length<6){x.visible=!1;return}x.geometry.dispose(),x.geometry=new Ns,x.geometry.setPositions(E),x.visible=!0}function lm(x){let E=[];for(let k=0;k<x.length;k++){let z=x[k];if(k===0){E.push(z.x,p(z.x,z.z)*P+50,z.z);continue}let W=x[k-1],K=Math.max(1,Math.ceil(Math.hypot(z.x-W.x,z.z-W.z)/150));for(let V=1;V<=K;V++){let st=W.x+(z.x-W.x)*V/K,ct=W.z+(z.z-W.z)*V/K;E.push(st,p(st,ct)*P+50,ct)}}return E}let Xl="",Ou=0,Fu=new Nt("#ffb547"),Bu=new Nt("#eafff9"),cm=new Nt("#7a6a4f"),hm=new Nt("#5a4a2a"),zu=new Nt("#ff8a1f"),um=new Nt("#33466b"),dm=new Nt("#9aa3ad"),fm=new Nt("#8ea6de"),pm=new Nt("#e2503f"),ku=new D;function Hu(x,E,k=!1){let z=+x.latitude,W=+x.longitude;if(!isFinite(z)||!isFinite(W))return null;let K=en.get(x.id),{x:V,z:st}=m(z,W);if(K?K.vis&&(K.blendFrom=K.vis.clone(),K.blendStart=performance.now()):(K={id:x.id,el:null,vis:null,hist:[]},K.el=document.createElement("div"),K.el.className="lbl",K.el.tabIndex=0,K.el.setAttribute("role","button"),K.el.addEventListener("click",ct=>{ct.stopPropagation(),di(K.id)}),K.el.addEventListener("keydown",ct=>{(ct.key==="Enter"||ct.key===" ")&&(ct.preventDefault(),di(K.id))}),vu.appendChild(K.el),en.set(x.id,K)),!k){let ct=K.hist[K.hist.length-1],Bt=+x.altitude||0;(!ct||ct.x!==V||ct.z!==st||ct.altFt!==Bt)&&(K.hist.push({x:V,z:st,altFt:Bt,g:!!x.on_ground||!(Bt>0)}),K.hist.length>360&&K.hist.shift())}return Object.assign(K,{raw:x,demo:k,t0:x._t0||E,hl:!!x._hl,x0:V,z0:st,altFt:+x.altitude||0,gs:+x.ground_speed||0,trk:+x.heading||0,vs:+x.vertical_speed||0,onGround:!!x.on_ground||!(+x.altitude>0),seen:!0}),K.kind=$b(x.aircraft_code),K.cs=(x.callsign||x.aircraft_registration||x.flight_number||"UNKNOWN").toString().trim(),K.trail=Array.isArray(x.coordinates)?x.coordinates.filter(ct=>Array.isArray(ct)&&ct.length>=2).map(([ct,Bt])=>m(+ct,+Bt)):[],K}function Gu(x,E,k=!1){for(let z of en.values())z.seen=!1;for(let z of x)z&&z.id!=null&&Hu(z,E,k);for(let[z,W]of en)W.seen||(W.el.remove(),en.delete(z),ui===z&&di(null))}function ql(x,E){let k=x.demo?(E-x.t0)/1e3:Math.min(90,Math.max(0,(E-x.t0)/1e3)),z=x.gs*$p*k,W=x.trk*Math.PI/180;return{x:x.x0+Math.sin(W)*z,z:x.z0-Math.cos(W)*z,altFt:x.onGround?0:Math.max(0,x.altFt+x.vs*k/60),dt:k}}let mm=[["DEMO01","B738","Boeing 737-800",140,320,11e3,290,-1200],["DEMO02","A320","Airbus A320",170,345,14e3,300,-800],["DEMO03","C172","Cessna 172",250,70,3500,105,0],["DEMO04","B77W","Boeing 777-300ER",330,150,33e3,470,0],["DEMO05","PC12","Pilatus PC-12",60,230,8500,220,300],["DEMO06","EC35","Airbus H135",200,20,4200,120,0],["DEMO07","E75L","Embraer 175",100,285,18e3,330,1500],["DEMO08","SR22","Cirrus SR22",15,195,6500,160,-300]];function Vu(x=0){return mm.map(([E,k,z,W,K,V,st,ct],Bt)=>{let kt=r*(.92-(x*37+Bt*2900)%18e3/24e3),Jt=W*Math.PI/180,de=Math.sin(Jt)*kt,xe=-Math.cos(Jt)*kt;return{id:"demo-"+Bt,callsign:E,aircraft_code:k,aircraft_model:z+" (demo)",latitude:o-xe/Or,longitude:a+de/l,altitude:V,ground_speed:st,heading:K,vertical_speed:ct,on_ground:0,airline:"Demo traffic",aircraft_photo_medium:jb(k)}})}function gm(x){if(Ai!=="demo"){for(let E of en.values())E.el.remove();en.clear(),di(null),Gu(Vu(0),Date.now(),!0),Ai="demo",Wu()}Yl("demo",x||"Demo traffic")}function xm(x){for(let E of en.values()){if(!E.demo)continue;let k=ql(E,x);if(Math.hypot(k.x,k.z)>r*1.12){let z=Vu(Math.floor(x/1e3))[+E.id.split("-")[1]],W=Hu(z,x,!0);W&&(W.blendFrom=null)}}}let _m=c(".status"),vm=c(".status-text");function Yl(x,E){_m.dataset.state=x,vm.textContent=E}function ym(x,E,k){if(Ai==="demo"){for(let[z,W]of en)W.demo&&(W.el.remove(),en.delete(z));ui?.startsWith?.("demo-")&&di(null)}Gu(x,E,!1),Ai="live",Wu(),Yl("live","Live \xB7 "+k+" \xB7 fix "+new Date(E).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",second:"2-digit"}))}function Wu(){Na!==null&&en.has(Na)&&di(Na),Na=null}let Cn=c(".card");function di(x){ui=x,jt=null,Cn.classList.remove("up"),Yr=0,Zl(!0)}let $l=t.ticker|0,Xu=c(".ticker"),Yr=0,qu="";Xu.addEventListener("click",x=>{let E=x.target.closest("button[data-id]");if(E){for(let k of en.values())if(String(k.id)===E.dataset.id){di(k.id===ui?null:k.id);break}}});let Ga=["N","NE","E","SE","S","SW","W","NW"];function bm(x){x.sort((K,V)=>V[1].hl-K[1].hl||K[0]-V[0]);let E=t.distUnit,k=Ul[E],z=x.filter(K=>K[1].hl).length,W=x.slice(0,Math.max($l,Math.min(z,$l+3))).map(([K,V,st])=>{let ct=K>O,Bt=ct?H(st.x,st.z):null,kt=ct?Bt.brg:(Math.atan2(st.x,-st.z)*180/Math.PI+360)%360,Jt=Math.atan2(st.altFt*We-u,Math.max(K,1))*180/Math.PI,de=V.vs>300?" \u2191":V.vs<-300?" \u2193":"",xe=V.hl&&V.raw.flight_number&&V.raw.flight_number!==V.cs?`${V.raw.flight_number} ${V.cs}`:V.cs,Ge=[V.id===ui?"sel":"",V.hl?"hl":""].filter(Boolean).join(" ");return`<button data-id="${Se(V.id)}"${Ge?` class="${Ge}"`:""}><span class="cs">${Se(xe)}</span> <span class="k">${Se(V.raw.aircraft_code||"")}</span> ${ct?ue(Bt.d/k):ue(K/k,1)} ${E} ${Ga[Math.round(kt/45)%8]} \xB7 ${V.onGround?"on ground":ue(Math.round(st.altFt/100)*100)+" ft"+de}${ct||V.onGround?"":` <span class="k">el ${ue(Jt)}\xB0</span>`}</button>`}).join("");W!==qu&&(qu=W,Xu.innerHTML=W)}let $r="";function Zl(x){if(jt){let te=Xe()&&!He&&kr().find(ce=>ce.id===jt.id);if(te)return De(te,x);jt=null}let E=ui&&en.get(ui);if(!E){Cn.hidden=!0,$r="";return}let k=Date.now(),z=ql(E,k),W=E.raw,K=Math.hypot(z.x,z.z),V=z.altFt*We,st=V-u,ct=(Math.atan2(z.x,-z.z)*180/Math.PI+360)%360,Bt=Math.atan2(st,Math.max(K,1))*180/Math.PI,kt=K>O,Jt=kt?H(z.x,z.z):null,de=Math.abs(z.x)>r||Math.abs(z.z)>r,xe=Ga[Math.round((kt?Jt.brg:ct)/45)%8],Ge=t.distUnit,Re=Ul[Ge],Ue=+W.time_estimated_arrival>0?new Date(+W.time_estimated_arrival*1e3).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}):"",pn=[["Look",kt?`<span class="look">Bearing ${ue(Jt.brg)}\xB0 ${xe} \xB7 below horizon</span>`:`<span class="look">AZ ${ue(ct)}\xB0 ${xe} \xB7 EL ${ue(Bt,1)}\xB0</span>`],["Range",kt?`${ue(Jt.d/Re)} ${Ge}`:`${ue(K/Re,1)} ${Ge} \xB7 slant ${ue(Math.hypot(K,Math.max(st,0))/Re,1)} ${Ge}`],["Above home",E.onGround?"On ground":`${ue(st/We)} ft`],["Altitude",E.onGround?"\u2014":`${ue(z.altFt)} ft baro`],["Speed",`${ue(E.gs)} kt \xB7 ${ue(E.gs*1.15078)} mph`],["Vertical",`${E.vs>0?"+":""}${ue(E.vs)} fpm`],["Track",`${ue(E.trk)}\xB0`],["Ground",de?"outside the terrain area":`${ue(p(z.x,z.z)/We)} ft terrain below`],["Reg / hex",[W.aircraft_registration,W.aircraft_icao_24bit].filter(Boolean).map(Se).join(" / ")||"\u2014"],["Operator",Se(W.airline||W.airline_short||"\u2014")],["From",Se([W.airport_origin_code_iata,W.airport_origin_city].filter(Boolean).join(" \xB7 ")||"\u2014")],["To",Se([W.airport_destination_code_iata,W.airport_destination_city].filter(Boolean).join(" \xB7 ")||"\u2014")],...Ue?[["ETA",Se(Ue)]]:[],["Fix age",E.demo?"demo":`${ue(z.dt)} s${z.dt>=90?" (stale)":""}`]],fi=us.find(te=>te.id===E.id),Ln=W.flight_number||W.aircraft_registration||(/^(blocked|n\/a|unknown)?$/i.test((W.callsign||"").trim())?"":W.callsign),mn=E.demo?"":E.hl?fi&&!fi.fixed&&t.watch?.onRemove?"unwatch":"watched":t.watch?.canAdd&&Ln?"watch":"",xt=E.id+"|"+(W.aircraft_photo_medium||"")+"|"+mn;if(x||xt!==$r){let te=mn==="watch"?`<button class="wb" title="Add ${Se(Ln)} to the watch list">Watch</button>`:mn==="unwatch"?'<button class="wb" title="Remove from the watch list">Unwatch</button>':mn==="watched"?'<button class="wb" disabled title="Watched from the card config">Watched</button>':"";Cn.innerHTML=`<header><div><h2>${Se(E.cs)}</h2><div class="type">${Se([W.aircraft_model,W.aircraft_code].filter(Boolean).join(" \xB7 "))}</div></div><span class="hb">${te}<button class="x" aria-label="Close">Close</button></span></header>`+(W.aircraft_photo_medium?`<img alt="Photo of ${Se(E.cs)}" src="${Se(W.aircraft_photo_medium)}">`:"")+"<dl></dl>"+(E.demo?"":`<div class="links"><a href="https://www.flightradar24.com/${encodeURIComponent(E.cs)}/${encodeURIComponent(E.id)}" target="_blank" rel="noopener">Flightradar24</a>${W.aircraft_icao_24bit?`<a href="https://globe.adsbexchange.com/?icao=${encodeURIComponent(String(W.aircraft_icao_24bit).toLowerCase())}" target="_blank" rel="noopener">ADS-B Exchange</a>`:""}</div>`),Cn.querySelector("button.x").addEventListener("click",()=>di(null));let ce=Cn.querySelector("button.wb:not(:disabled)");ce&&ce.addEventListener("click",()=>{mn==="watch"?t.watch.onAdd(Ln.toUpperCase()):fi&&t.watch.onRemove(fi.query),ce.disabled=!0,ce.textContent="Sent"}),$r=xt,Cn.hidden=!1}Cn.querySelector("dl").innerHTML=pn.map(([te,ce])=>`<dt>${te}</dt><dd>${ce}</dd>`).join("")}let Zn="orbit",Jl=t.eyeHeightM;function Zs(x,E){x.forEach(k=>h(k).setAttribute("aria-pressed",String(k===E)))}function Va(x,E){x!=="top"&&He&&Ql(!1),h("v-atc").hidden=x!=="top",Zn=x,Zs(["v-orbit","v-house","v-top"],"v-"+x),G.enableZoom=G.enablePan=G.enableRotate=!0,G.minDistance=50,G.maxDistance=r*6,G.minPolarAngle=0,G.maxPolarAngle=Math.PI*.495,G.autoRotate=!1,Z.fov=50;let k=it/24e3,z=r/24e3;if(x==="orbit"){let W=hi(4e4*We)-$n(),K=Math.hypot(9e3,15e3,27e3)*k,V=Math.min(K*1.2,Math.max(K,W/.337)),st=Math.min(V*.25,Math.max(0,W-.337*V)),ct=V/K*k;G.target.set(0,$n()+st,0),Z.position.set(9e3*ct,$n()+st+15e3*ct,27e3*ct),G.autoRotate=!R&&t.autoRotate&&E!==!1,G.autoRotateSpeed=.35}else if(x==="top")G.target.set(0,0,0),Z.position.set(0,62e3*z,1),G.enableRotate=!1;else{b!=="x1"&&Js("x1");let W=$n()+Jl;Z.position.set(0,W,0),G.target.set(0,W+.6*Math.tan(4*Math.PI/180),-.6),G.enableZoom=!1,G.enablePan=!1,G.minDistance=.01,G.maxDistance=2,G.minPolarAngle=.05,G.maxPolarAngle=Math.PI*.62,G.rotateSpeed=.35,Z.fov=60}x!=="house"&&(G.rotateSpeed=1),Yn.visible=x!=="house",yu.hidden=x==="house",bu.forEach(W=>{W.hidden=x==="house"}),Z.updateProjectionMatrix(),G.update()}function Js(x,E){let k=_[x],z=E?1:k/P,W=G.target.clone().sub(Z.position);b=x,P=k,Zs(["x1","xa","x2a"],x),Ut(),we?.setHeights(P),N(),ke(),Gt.computeBoundingSphere(),bt.computeBoundingSphere(),y.computeBoundingSphere(),Xs(),_u(),Zn==="house"?(Z.position.y=$n()+Jl,G.target.copy(Z.position).add(W)):(G.target.y*=z,Z.position.y*=z),G.update()}let He=!1,Wa=null,Zr="",Jr={x1:0,x2:0,y2:0},jl=[],Yu=[],Kl="";async function Mm(){if(Kl||!t.airportsUrl)return;Kl="loading";let x=r/Or,E=r/l,k=[];for(let V=Math.floor(o-x);V<=Math.floor(o+x);V++)for(let st=Math.floor(a-E);st<=Math.floor(a+E);st++)k.push(V+"_"+(((st+180)%360+360)%360-180));let z=await Promise.all(k.map(V=>fetch(t.airportsUrl.replace("{tile}",V)).then(st=>st.ok?st.json():null).catch(()=>null))),W=(V,st)=>m(V,st),K=r*1.5;for(let V of z)if(V){for(let[st,ct,Bt,kt,Jt,de,xe,Ge,Re]of V.a||[]){let Ue=/^[A-Z]{2}-\d+$/.test(st),pn=Ue?"":st,fi=Ue?String(ct||"").replace(/\s+(Airport|Airfield|Airstrip|Field|Ranch)$/i,"").slice(0,18):"",Ln=W(Bt,kt);Math.abs(Ln.x)>K||Math.abs(Ln.z)>K||jl.push({id:pn,nm:fi,...Ln,type:de,twr:xe,fq:Ge?(+Ge).toFixed(3).replace(/0{1,2}$/,""):"",rws:(Re||[]).map(([mn,xt,te,ce,kn,Kt])=>({p1:W(mn,xt),p2:W(te,ce),len:kn,hard:Kt})),max:Math.max(0,...(Re||[]).map(mn=>mn[4]))})}for(let[st,ct,Bt,kt,Jt]of V.n||[]){let de=W(Bt,kt);Math.abs(de.x)<=K&&Math.abs(de.z)<=K&&Yu.push({id:st,type:ct,fq:Jt,...de})}}jl.sort((V,st)=>"SWML".indexOf(V.type)-"SWML".indexOf(st.type)),Kl="done",Zr=""}function Ql(x){if(x&&Zn!=="top"||x===He)return;x&&Mm();let E=c(".credit.ap");E&&(E.hidden=!x||!t.airportsUrl),He=x,h("v-atc").setAttribute("aria-pressed",String(x)),i.classList.toggle("atcon",x),Vi.hidden=!x,x?(Wa=b,Js("flat",!0)):(Js(Wa||"xa",!0),Wa=null),c('[aria-label="Vertical scale"]').hidden=x,Zr="",Ka=0,en.forEach(k=>{k.el.dataset.t=""})}h("v-atc").onclick=()=>Ql(!He),h("v-orbit").onclick=()=>Va("orbit"),h("v-house").onclick=()=>Va("house"),h("v-top").onclick=()=>Va("top"),h("x1").onclick=()=>Js("x1"),h("xa").onclick=()=>Js("xa"),h("x2a").onclick=()=>Js("x2a");for(let x of["contour","grid","cartoon"])h("s-"+x).onclick=()=>{Ws(x),jr(!1)};let hs=c(".pop.styles");function jr(x){if(hs.hidden=!x,h("style").setAttribute("aria-expanded",String(x)),h("style").setAttribute("aria-pressed",String(x)),!x)return;let E=i.getBoundingClientRect(),k=h("style").getBoundingClientRect();hs.style.bottom=E.bottom-k.top+6+"px",hs.style.left=Math.max(8,Math.min(k.left-E.left,E.width-hs.offsetWidth-8))+"px"}h("style").onclick=()=>{let x=hs.hidden;js(!1),Qr(!1),jr(x)},i.addEventListener("keydown",x=>{x.key==="Escape"&&!hs.hidden&&(x.stopImmediatePropagation(),jr(!1),h("style").focus())});let Kr=c(".pop"),$u=c(".wl"),tc=c(".note"),ec=c("form.add"),nc=ec.querySelector("input"),us=[],ic=null,Xa=!!t.focus;function sc(x){Xa=x,Zs(["fc-all","fc-hl"],x?"fc-hl":"fc-all"),Yr=0}function rc(x){Hr=x,Zs(["tg-on","tg-off"],x?"tg-on":"tg-off")}function Zu(){let x=JSON.stringify(us);x!==ic&&(ic=x,$u.innerHTML=us.length?us.map((E,k)=>`<div class="w"><button class="wsel" data-i="${k}" title="${Se(E.title||"")}"><b>${Se(E.label)}</b> <span class="k">${Se(E.sub||"")}</span></button>${E.fixed?'<span class="k fx">config</span>':`<button class="wx" data-i="${k}" aria-label="Stop watching ${Se(E.label)}">\xD7</button>`}</div>`).join(""):'<div class="k">None.</div>')}function Qr(x){Kr.hidden=!x,h("t-labels").setAttribute("aria-expanded",String(x)),h("t-labels").setAttribute("aria-pressed",String(x)),x&&(Kr.style.bottom=i.clientHeight-c(".bot").offsetTop+8+"px",tc.textContent="",Zu())}ec.hidden=!t.watch?.canAdd,h("t-labels").onclick=()=>{js(!1),jr(!1),Qr(Kr.hidden)},h("tg-on").onclick=()=>rc(!0),h("tg-off").onclick=()=>rc(!1),h("pop-close").onclick=()=>Qr(!1),h("fc-all").onclick=()=>sc(!1),h("fc-hl").onclick=()=>sc(!0);for(let x of["keydown","keyup","keypress"])nc.addEventListener(x,E=>E.stopPropagation());if(ec.addEventListener("submit",x=>{x.preventDefault();let E=nc.value.trim().toUpperCase().replace(/[^A-Z0-9-]/g,"");!E||!t.watch?.canAdd||(t.watch.onAdd(E),nc.value="",tc.textContent=`Sent ${E}. It shows in this list when Flightradar24 finds the flight. Nothing happens if it is not found.`)}),$u.addEventListener("click",x=>{let E=x.target.closest("button.wx"),k=x.target.closest("button.wsel");if(E){let z=us[+E.dataset.i];z&&t.watch?.onRemove&&(t.watch.onRemove(z.query),tc.textContent=`Removing ${z.label}.`);return}if(k){let z=us[+k.dataset.i];z&&z.id!=null&&en.has(z.id)&&di(z.id)}}),rc(Hr),sc(Xa),t.area){c(".grp.area").hidden=!1;for(let x of["small","wide","far"]){if(!t.area[x])continue;let E=h("a-"+x);E.hidden=!1,E.textContent=`${ue(t.area[x]/Ul[t.distUnit])} ${t.distUnit}`,E.setAttribute("aria-pressed",String(t.area.current===x)),E.title=`Terrain radius ${ue(t.area[x]/1e3)} km`,E.onclick=()=>{t.area.current!==x&&t.area.onChange(x)}}}G.addEventListener("start",()=>{G.autoRotate=!1}),I.addEventListener("wheel",x=>{Zn==="house"&&(x.preventDefault(),Z.fov=Math.min(75,Math.max(6,Z.fov*(x.deltaY>0?1.1:.9))),Z.updateProjectionMatrix())},{passive:!1});let qa=null;I.addEventListener("pointerdown",x=>{qa=[x.clientX,x.clientY],Kr.hidden||Qr(!1),hs.hidden||jr(!1)});let Sm=[[".tl .sub","Summary","Aircraft count, watched count, aircraft inside the first ring, ground height at home, vertical scale."],[".status","Status","Data source and time of the last position fix. Red means a problem; the text says what."],[".ticker","Ticker","Nearest aircraft: distance and direction from home, altitude, angle above the horizon. Tap one to select it."],['[aria-label="View"]',"View","<b>Orbit</b> turns slowly around home until you touch it. <b>From home</b> looks around from above your house. <b>Top</b> is a map view."],['[data-b="v-atc"]',"ATC",'Only in Top view. A flat radar-style plan view with airports and navaids. See "ATC view" below.'],['[aria-label="Vertical scale"]',"Vertical scale","<b>\xD71</b> is true scale. The <b>middle</b> button is the auto scale: it stretches heights so low hills and high mountains look equally steep. Its value changes with the land in view. The <b>third</b> doubles it."],['[aria-label="Terrain style"]',"Terrain style","Shows the style in use. Opens a list: <b>Contour</b> lines, a wireframe <b>Grid</b>, or <b>Cartoon</b>, painted land and sea with toy aircraft."],[".grp.area","Area","Size of the terrain square. Each device keeps its own choice."],['[data-b="t-labels"]',"Traffic","Tags on or off, all aircraft or watched only, and the list of watched flights."],['[data-b="full"]',"Full screen","Fills the screen and hides the Home Assistant header and sidebar. Press it again, or Esc, to go back."],['[data-b="help"]',"Help","This key."]],Ju=`<h3>Aircraft</h3><ul>
        <li><code>BAW123</code><span>Callsign. Tap it, or the marker, for the data card.</span></li>
        <li><code>350\u2193 420</code><span>Altitude in hundreds of feet, climbing \u2191 or descending \u2193, ground speed in knots.</span></li>
        <li><span>Plane shape</span><span>Points along the track. Wide-body, jet, propeller and helicopter have their own shapes.</span></li>
        <li><span>Lines</span><span>The vertical line drops to the ground point. The short line ahead is one minute of travel.</span></li></ul>`,ju=`<h3>ATC view</h3><ul>
        <li><span>Plane shape</span><span>Aircraft, pointing along its track. The shape shows the type: wide-body, jet, propeller or helicopter. Dots behind it are its last positions; the line ahead is one minute of travel.</span></li>
        <li><code>SKW6052</code><span>Data block: callsign, then altitude in feet and ground speed in knots, then route (from &gt; to).</span></li>
        <li><span style="color:#5aa9ff">Blue airport</span><span>Has a control tower. <code>CT 124.0</code> is the tower frequency.</span></li>
        <li><span style="color:#d86fd6">Magenta airport</span><span>No tower. The number is the CTAF or UNICOM frequency.</span></li>
        <li><span>Runways</span><span>Drawn to scale. A circle marks airports with runways up to 8,069 ft. A dot or ring marks an airport without runway data.</span></li>
        <li><span style="color:#5aa9ff">Hexagon</span><span>VOR, with ident and frequency. A dotted circle is an NDB.</span></li>
        <li><span>Not for navigation</span><span>Airport data from OurAirports. It can be out of date.</span></li></ul>`,ds=c(".help"),Ku=c(".help .marks"),ac=c(".help .key"),oc=[];function Qu(){let x=i.getBoundingClientRect(),E="",k=null;oc.forEach(([z],W)=>{let K=z.getBoundingClientRect(),V=K.left-x.left,st=K.top-x.top,ct=3;E+=`<div class="box" style="left:${V-ct}px;top:${st-ct}px;width:${K.width+ct*2}px;height:${K.height+ct*2}px"></div>`;let Bt=st<90,kt=Bt?Math.min(x.width-20,V+K.width+6):Math.max(2,V-9),Jt=Bt?st+K.height/2-9:Math.max(2,st-9);Bt&&(k&&Math.abs(Jt-k[1])<20&&Math.abs(kt-k[0])<20&&(kt=k[0]+22),k=[kt,Jt]),E+=`<div class="n" style="left:${kt}px;top:${Jt}px">${W+1}</div>`}),Ku.innerHTML=E}function js(x){x&&(Qr(!1),oc=Sm.map(([E,k,z])=>[c(E),k,z]).filter(([E])=>E&&!E.closest("[hidden]")&&E.getClientRects().length&&E.offsetWidth),ac.innerHTML=`<header><h2>What's what</h2><button data-b="help-close">Close</button></header>
        <ol>${oc.map(([,E,k],z)=>`<li><i>${z+1}</i><span><b>${E}.</b> ${k}</span></li>`).join("")}</ol>
        <h3>Settings</h3><p style="margin:0">Range rings, distance units, area sizes, place labels and the title are card settings. Edit the dashboard, open this card and change its YAML. <a href="https://github.com/Eastyuk/airspace-3d-card#configuration" target="_blank" rel="noopener">All options</a></p>
        ${He?ju+Ju:Ju+ju}
        <h3>Move the view</h3><ul>
        <li><span>Drag</span><span>Turn the view.</span></li>
        <li><span>Wheel / pinch</span><span>Zoom.</span></li>
        <li><span>Right drag / 2 fingers</span><span>Move the view sideways.</span></li></ul>
`,ac.querySelector('[data-b="help-close"]').onclick=()=>js(!1)),ds.hidden=!x,h("help").setAttribute("aria-pressed",String(x)),h("help").setAttribute("aria-expanded",String(x)),x?Qu():Ku.innerHTML=""}h("help").onclick=()=>js(ds.hidden);let Ya=()=>document.fullscreenElement||document.webkitFullscreenElement,$a=!1;function Za(x){i.classList.toggle("full",x),h("full").setAttribute("aria-pressed",String(x)),h("full").textContent=x?"Exit full":"Full",Ja()}h("full").onclick=()=>{let x=!i.classList.contains("full");Za(x);try{x?(i.requestFullscreen||i.webkitRequestFullscreen)?.call(i)?.catch?.(()=>{}):Ya()&&(document.exitFullscreen||document.webkitExitFullscreen).call(document)?.catch?.(()=>{})}catch{}};let td=()=>{Ya()?$a=!0:$a&&($a=!1,i.classList.contains("full")&&Za(!1))};for(let x of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(x,td);i.addEventListener("keydown",x=>{x.key==="Escape"&&ds.hidden&&i.classList.contains("full")&&!Ya()&&Za(!1)}),ds.addEventListener("pointerdown",x=>{ac.contains(x.target)||js(!1)}),i.addEventListener("keydown",x=>{x.key==="Escape"&&!ds.hidden&&js(!1)}),I.addEventListener("pointerup",x=>{if(!qa||Math.hypot(x.clientX-qa[0],x.clientY-qa[1])>6)return;let E=I.getBoundingClientRect(),k=x.clientX-E.left,z=x.clientY-E.top,W=null,K=26,V=new D,st=E.width,ct=E.height;for(let kt of en.values()){if(!kt.vis||(V.copy(kt.vis).project(Z),V.z>1))continue;let Jt=Math.hypot((V.x+1)/2*st-k,(1-V.y)/2*ct-z);Jt<K&&(K=Jt,W=kt.id)}let Bt=null;if(Xe()&&!He)for(let kt of Qt){if(V.set(kt.x,kt.y,kt.z).project(Z),V.z>1)continue;let Jt=Math.hypot((V.x+1)/2*st-k,(1-V.y)/2*ct-z);Jt<K&&!lc(kt.x,kt.y+30,kt.z)&&(K=Jt,Bt=kt.s)}Bt?se(Bt):di(W)});let Ks=new D,Pn=1,En=1;function ta(x,E,k){return Ks.set(x,E,k).project(Z),{sx:(Ks.x+1)/2*Pn,sy:(1-Ks.y)/2*En,ok:Ks.z<1&&Math.abs(Ks.x)<1.2&&Math.abs(Ks.y)<1.2}}function ea(x,E,k,z){let W=ta(E,k,z);return W.ok?(x.style.display="",x.style.transform=`translate(${W.sx.toFixed(1)}px, ${W.sy.toFixed(1)}px) `+(x.classList.contains("lbl")?"translate(10px,-50%)":"translate(-50%,-110%)"),W):(x.style.display="none",W)}function lc(x,E,k){let z=Z.position,W=48;for(let K=1;K<W;K++){let V=K/W,st=z.x+(x-z.x)*V,ct=z.y+(E-z.y)*V,Bt=z.z+(k-z.z)*V;if(p(st,Bt)*P>ct+5)return!0}return!1}function Ja(){Pn=Math.max(1,I.clientWidth),En=Math.max(1,I.clientHeight),F.setSize(Pn,En,!1),Z.aspect=Pn/En,Z.updateProjectionMatrix(),Au.forEach(x=>x.resolution.set(Pn,En)),Yt.forEach(x=>x.resolution.set(Pn,En)),i.classList.toggle("narrow",Pn<640),ds&&!ds.hidden&&Qu()}let wm=c(".sub"),ja=Te[0],Ka=0,ed=0,nd=0,id=0,Qs=0,Qa=0;function sd(){let x=Date.now(),E=performance.now();Ai==="demo"&&xm(x);let k=0,z=0,W=0,K=null,V=0,st=0,ct=0,Bt=0,kt=2*Math.tan(Z.fov*Math.PI/360)/En;He||Z.getWorldDirection(Gr);let Jt=E-ed>250;Jt&&(ed=E);let de=E-nd>5e3;de&&(nd=E);let xe=E-Yr>1e3,Ge=[];xe&&(Yr=E);let Re=Xa&&Qa>0,Ue=He?[]:null,pn=Xe()&&!He,fi=pn&&Hi,Ln=620*fn;if(pn){if(we.fleet.begin(),Yn.visible){let xt=kt*Math.max(1,Gi.copy(ku.set(0,$n(),0)).sub(Z.position).dot(Gr));we.fleet.add("house",ku,Math.PI*.3,0,xt,1,pm),Ln=28*xt}Ei(x,E,kt,Jt)}if(xe||!Jr.y2){let xt=c(".tl").getBoundingClientRect(),te=i.getBoundingClientRect();Jr={x1:xt.left-te.left,x2:xt.right-te.left+8,y2:xt.bottom-te.top+6}}for(let xt of en.values()){if(k>=ki)break;let te=ql(xt,x),ce=p(te.x,te.z)*P,kn=xt.onGround?ce+20:Math.max(ce+20,hi(te.altFt*We)),Kt=new D(te.x,kn,te.z);if(xt.blendFrom){let ze=Math.min(1,(E-xt.blendStart)/1500);Kt=xt.blendFrom.clone().lerp(Kt,ze),ze>=1&&(xt.blendFrom=null)}xt.vis=Kt;let Ve=xt.id===ui,Wi=!xt.demo&&te.dt>=90,no=Math.hypot(te.x,te.z);if(ja&&no<=ja.r&&W++,xt.hl&&(V<Vr&&Iu.set([Kt.x,Kt.y,Kt.z],V*3),V++),Re&&!xt.hl&&!Ve){xt.vis=null,xt.el.style.display="none";continue}xe&&(!xt.onGround||xt.hl)&&Ge.push([no,xt,te]),Mu.set([Kt.x,Kt.y,Kt.z],k*3);let Jn=Ve?Bu:xt.hl?C:Wi?Xe()?dm:cm:Xe()?zu:Fu;Su.set([Jn.r,Jn.g,Jn.b],k*3);let Hn=xt.trk*Math.PI/180,qe=xt.gs*$p*60;if(fi){let ze=Gi.copy(Kt).sub(Z.position).dot(Gr);ze>0&&we.fleet.add(xt.kind,Kt,Hn,xt.onGround||!qe?0:(hi((te.altFt+xt.vs)*We)-hi(te.altFt*We))/qe,ze*kt,xt.onGround?.6:Ve?1.3:1,Jn)}else if(Hi&&!He){let ze=Gi.copy(Kt).sub(Z.position).dot(Gr);if(ze>0){let jn=fu[xt.kind]||fu.jet,je=(Hs[xt.kind]||Hs.jet).px*(xt.onGround?.6:Ve?1.2:1)*ze*kt/2,gn=Math.sin(Hn),Kn=0,Gn=-Math.cos(Hn),rn=0,tr=1,fs=0,cc=Gi.length()||1,od=-Gi.x/cc,ld=-Gi.y/cc,cd=-Gi.z/cc,Dm=ld<0?-1:1,hd=Math.abs(ld),hc=Math.hypot(od,cd);if(hd<.5&&hc>1e-6){let ps=Math.asin(.5)-Math.asin(hd),ia=Math.cos(ps),er=Math.sin(ps);rn=od/hc*er,tr=Dm*ia,fs=cd/hc*er;let uc=gn*rn+Gn*fs;gn-=uc*rn,Kn=-uc*tr,Gn-=uc*fs;let dc=Math.hypot(gn,Kn,Gn)||1;gn/=dc,Kn/=dc,Gn/=dc}let Um=tr*Gn-fs*Kn,Nm=fs*gn-rn*Gn,Om=rn*Kn-tr*gn;for(let ps=0;ps<jn.length;ps+=2,Bt+=3){let ia=jn[ps]*je,er=jn[ps+1]*je;Fa[Bt]=Kt.x+ia*gn+er*Um,Fa[Bt+1]=Kt.y+ia*Kn+er*Nm,Fa[Bt+2]=Kt.z+ia*Gn+er*Om,Ba[Bt]=Jn.r,Ba[Bt+1]=Jn.g,Ba[Bt+2]=Jn.b}}}let na=[[Kt.x,Kt.y,Kt.z,Kt.x,ce,Kt.z,xt.hl?$:Xe()?os?fm:um:hm],[Kt.x,Kt.y,Kt.z,Kt.x+Math.sin(Hn)*qe,Kt.y+(xt.onGround?0:hi((te.altFt+xt.vs)*We)-hi(te.altFt*We)),Kt.z-Math.cos(Hn)*qe,Ve?Bu:xt.hl?C:Xe()?zu:Fu]];for(let[ze,jn,je,gn,Kn,Gn,rn]of na)wu.set([ze,jn,je,gn,Kn,Gn],z*3),Eu.set([rn.r,rn.g,rn.b,rn.r,rn.g,rn.b],z*3),z+=2;if(de&&xt.demo&&(xt.hist.push({x:te.x,z:te.z,altFt:te.altFt,g:xt.onGround}),xt.hist.length>360&&xt.hist.shift()),Ve&&(K={a:xt,s:te,p:Kt,r:Hn,lead:qe}),Ue&&Ue.push({a:xt,s:te,r:Hn,lead:qe,sel:Ve,stale:Wi}),xt.hl&&xe&&st<Vr){let ze=null,jn=xt.hist.slice(-(Pu-1)).map(je=>{let gn=p(je.x,je.z)*P;return[je.x,je.g?gn+20:Math.max(gn+20,hi(je.altFt*We)),je.z]});jn.push([Kt.x,Kt.y,Kt.z]);for(let je of jn)ze&&(Lu.set([ze[0],ze[1],ze[2],je[0],je[1],je[2]],ct*3),ct+=2),ze=je;st++}if(Hr&&!xt.onGround||Ve||xt.hl){let ze=xt.onGround?"GND":String(Math.round(te.altFt/100)).padStart(3,"0"),jn=xt.vs>300?"\u2191":xt.vs<-300?"\u2193":" ",je=xt.raw||{},gn=He?[je.airport_origin_code_iata,je.airport_destination_code_iata].filter(Boolean).join(" > "):"",Kn=xt.onGround?"GND":`${ue(Math.round(te.altFt/100)*100)} ft`,Gn=He?`A|${xt.cs}|${Kn}|${Math.round(xt.gs)}|${gn}`:`${xt.cs}|${ze}${jn} ${Math.round(xt.gs)}`;xt.el.dataset.t!==Gn&&(xt.el.dataset.t=Gn,xt.el.innerHTML=He?`${Se(xt.cs)}<br><span class="alt">${Kn} ${Math.round(xt.gs)} kt</span>${gn?`<br><span class="rt">${Se(gn)}</span>`:""}`:`${Se(xt.cs)}<br><span class="alt">${ze}${jn} ${Math.round(xt.gs)}</span>`,xt.el.setAttribute("aria-label",`${xt.cs}, ${Math.round(te.altFt)} feet, ${Math.round(xt.gs)} knots`)),xt.el.classList.toggle("sel",Ve),xt.el.classList.toggle("stale",Wi),xt.el.classList.toggle("hl",xt.hl),Jt&&xt.el.classList.toggle("masked",!He&&lc(Kt.x,Kt.y,Kt.z));let rn=ea(xt.el,Kt.x,Kt.y,Kt.z);if(rn.ok){let tr=He?130:70,fs=(He?3:2)*13;xt.el.classList.toggle("under",!Ve&&rn.sx+10<Jr.x2&&rn.sy-fs/2<Jr.y2&&rn.sx+10+tr>Jr.x1)}}else xt.el.style.display="none";k++}if(xe&&($l>0&&bm(Ge),Wr.setDrawRange(0,ct),Wr.attributes.position.needsUpdate=!0,Qa=V),Xr.setDrawRange(0,Math.min(V,Vr)),Xr.attributes.position.needsUpdate=!0,V){let xt=R?.4:E%1700/1700;Vl.size=18+24*xt,Vl.opacity=R?.7:.9*Math.pow(1-xt,1.4)}if(pn&&we.fleet.end(),Hi&&(cs.setDrawRange(0,Bt/3),cs.attributes.position.needsUpdate=!0,cs.attributes.color.needsUpdate=!0),qs.setDrawRange(0,k),qs.attributes.position.needsUpdate=!0,qs.attributes.color.needsUpdate=!0,Ys.setDrawRange(0,z),Ys.attributes.position.needsUpdate=!0,Ys.attributes.color.needsUpdate=!0,K){let{a:xt,s:te,p:ce,r:kn,lead:Kt}=K,Ve=R?1:.5+.5*Math.sin(E/1e3*Math.PI*2*1.1);ka.attributes.position.array.set([ce.x,ce.y,ce.z]),ka.attributes.position.needsUpdate=!0,Hl.size=R?34:28+12*Ve,Hl.opacity=R?1:.45+.55*Ve,$s.visible=!0;let Wi=xt.id+"|"+xt.t0+"|"+P;if(Wi!==Xl||E-Ou>2e3){Xl=Wi,Ou=E;let no=xt.trail.filter(qe=>Math.hypot(qe.x,qe.z)<r*3).slice(-80);Wl(Tu,lm([...no,{x:te.x,z:te.z}]));let Jn=[],Hn=0;for(let qe of xt.hist){let na=p(qe.x,qe.z)*P,ze=qe.g?na+20:Math.max(na+20,hi(qe.altFt*We));Jn.push(qe.x,ze,qe.z),Nu.set([qe.x,ze,qe.z,qe.x,na+50,qe.z],Hn*3),Hn+=2}Jn.push(ce.x,ce.y,ce.z),Wl(Ru,Jn),Ha.setDrawRange(0,Hn),Ha.attributes.position.needsUpdate=!0,qr.visible=Hn>0}Wl(Cu,[ce.x,ce.y,ce.z,ce.x+Math.sin(kn)*Kt,ce.y+(xt.onGround?0:hi((te.altFt+xt.vs)*We)-hi(te.altFt*We)),ce.z-Math.cos(kn)*Kt])}else $s.visible&&($s.visible=Tu.visible=Ru.visible=Cu.visible=qr.visible=!1,Xl="");Bl.forEach((xt,te)=>ea(sm[te],xt.x,p(xt.x,xt.z)*P+120,xt.z)),ea(yu,0,$n()+Ln,pn&&Zn==="top"?-Ln*.75:0),Te.forEach((xt,te)=>ea(bu[te],0,p(0,-xt.r)*P+60,-xt.r));let mn=Z.position.distanceTo(G.target);Zn==="house"?(Q.fog.near=r*.5,Q.fog.far=r*3):(Q.fog.near=mn*.7,Q.fog.far=mn*2.6+r),Xe()&&(Nl(x),we.lamp(Yn.visible)),Xe()&&we.update(R?0:E/1e3%3600,Zn==="house"?r*.3:mn,Zn==="house"?r*2.2:mn*3+r,Z,R),E-Ka>1e3&&(Ka=E,wm.textContent=`${en.size} aircraft${Qa?` \xB7 ${Qa} watched${Re?" only shown":""}`:""}${ja?` \xB7 ${W} within ${ja.t.toLowerCase()}`:""}${pn&&Zt?` \xB7 ${Zt} ship${Zt===1?"":"s"}`:""} \xB7 home ${ue(u/We)} ft \xB7 ${Zn==="house"?`eye +${ue(Jl/We)} ft \xB7 scroll to zoom${pn&&os&&ls?.up>0&&!(dn&&/rain|pour|cloudy$|fog|snow|light|hail/.test(dn.condition.replace("partlycloudy","")))?` \xB7 moon ${Ga[Math.round(ls.bearing/45)%8]}, ${ue(ls.up)}\xB0 up`:""}`:He?"ATC plan view":"vert \xD7"+ue(P,P%1?1:0)}${pn&&dn?nt():""}`),E-id>1e3&&(id=E,Zl(!1)),G.update(),He?Im(Ue,E):F.render(Q,Z)}let Vi=c(".atc"),Em=Vi.getContext("2d"),to=document.createElement("canvas"),Am=to.getContext("2d"),Tm=x=>"#"+new Nt(x).getHexString(),Rm=Te.map(x=>Tm(x.c)),rd="#"+C.getHexString(),Me=null;function Cm(){let x=ta(0,0,0),E=ta(1e3,0,0),k=ta(0,0,1e3),z=(E.sx-x.sx)/1e3,W=(E.sy-x.sy)/1e3,K=(k.sx-x.sx)/1e3,V=(k.sy-x.sy)/1e3;return{f:(st,ct)=>[x.sx+z*st+K*ct,x.sy+W*st+V*ct],k:Math.hypot(z,W),cx:x.sx,cy:x.sy}}function Pm(x){let E=Am;to.width=Vi.width,to.height=Vi.height,E.setTransform(x,0,0,x,0,0),E.fillStyle="#071012",E.fillRect(0,0,Pn,En);let k=Me.f;E.lineWidth=1,E.strokeStyle="rgba(39,149,138,.32)",E.beginPath();for(let W=0;W<Vt.length;W+=2)if(ut[W]&&Vt[W]!==2){let[K,V]=k(wt[W*3],wt[W*3+2]),[st,ct]=k(wt[W*3+3],wt[W*3+5]);E.moveTo(K,V),E.lineTo(st,ct)}E.stroke(),E.lineWidth=1.3,E.strokeStyle="rgba(110,190,255,.85)",E.beginPath();for(let W=0;W<Vt.length;W+=2)if(Vt[W]===2){let[K,V]=k(wt[W*3],wt[W*3+2]),[st,ct]=k(wt[W*3+3],wt[W*3+5]);E.moveTo(K,V),E.lineTo(st,ct)}E.stroke(),Te.forEach((W,K)=>{E.strokeStyle=Rm[K],E.globalAlpha=.7,E.lineWidth=1,E.beginPath(),E.arc(Me.cx,Me.cy,W.r*Me.k,0,Math.PI*2),E.stroke()}),E.globalAlpha=1;let z=Te.length?Te[Te.length-1].r*Me.k:Math.min(Pn,En)*.4;E.strokeStyle="rgba(95,227,207,.55)",E.lineWidth=1,E.beginPath();for(let W=0;W<360;W+=10){let K=W*A,V=W%30?6:12,st=Math.sin(K),ct=-Math.cos(K);E.moveTo(Me.cx+st*z,Me.cy+ct*z),E.lineTo(Me.cx+st*(z+V),Me.cy+ct*(z+V))}E.stroke(),E.fillStyle="rgba(191,238,230,.85)",E.font="600 12px "+getComputedStyle(i).getPropertyValue("--a3d-font-data"),E.textAlign="center",E.textBaseline="middle",[["N",0],["E",90],["S",180],["W",270]].forEach(([W,K])=>{let V=z+(K?22:38);E.fillText(W,Me.cx+Math.sin(K*A)*V,Me.cy-Math.cos(K*A)*V)}),Lm(E,k),E.strokeStyle="rgba(191,238,230,.7)",E.lineWidth=1,E.beginPath(),Bl.forEach(W=>{let[K,V]=k(W.x,W.z);E.moveTo(K-4,V),E.lineTo(K+4,V),E.moveTo(K,V-4),E.lineTo(K,V+4)}),E.stroke(),E.strokeStyle="#eafff9",E.lineWidth=1.5,E.beginPath(),E.moveTo(Me.cx,Me.cy-7),E.lineTo(Me.cx+7,Me.cy),E.lineTo(Me.cx,Me.cy+7),E.lineTo(Me.cx-7,Me.cy),E.closePath(),E.stroke()}function Lm(x,E){let k=Me.k,z=k*1e3,W=getComputedStyle(i).getPropertyValue("--a3d-font-data");x.textAlign="left",x.textBaseline="top";for(let K of Yu){let[V,st]=E(K.x,K.z);if(!(V<-20||st<-20||V>Pn+20||st>En+20)){if(x.strokeStyle="rgba(90,169,255,.9)",x.lineWidth=1.2,x.beginPath(),K.type.startsWith("NDB"))x.setLineDash([1.5,2]),x.arc(V,st,6,0,Math.PI*2),x.stroke(),x.setLineDash([]);else{for(let ct=0;ct<=6;ct++){let Bt=ct*Math.PI/3;ct?x.lineTo(V+6*Math.cos(Bt),st+6*Math.sin(Bt)):x.moveTo(V+6,st)}x.stroke(),x.beginPath(),x.arc(V,st,1.2,0,Math.PI*2),x.stroke()}z>6&&(x.fillStyle="rgba(90,169,255,.9)",x.font="10px "+W,x.fillText(K.id+(z>14&&K.fq?" "+K.fq:""),V+8,st-4))}}for(let K of jl){let V=K.type==="L"||K.type==="M";if(!V&&z<3)continue;let[st,ct]=E(K.x,K.z);if(st<-40||ct<-40||st>Pn+40||ct>En+40)continue;let Bt=K.twr?"#5aa9ff":"#d86fd6";x.strokeStyle=Bt,x.fillStyle=Bt;let kt=K.max*We*k/2,Jt=4.5;if(K.rws.length&&kt>5){x.lineWidth=Math.max(2,Math.min(5,45*k)),x.lineCap="butt",x.beginPath();for(let xe of K.rws){let[Ge,Re]=E(xe.p1.x,xe.p1.z),[Ue,pn]=E(xe.p2.x,xe.p2.z);x.moveTo(Ge,Re),x.lineTo(Ue,pn)}x.stroke(),K.max<=8069?(Jt=kt+4,x.lineWidth=1.4,x.beginPath(),x.arc(st,ct,Jt,0,Math.PI*2),x.stroke()):Jt=kt}else x.lineWidth=1.5,x.beginPath(),x.arc(st,ct,Jt,0,Math.PI*2),K.rws.some(xe=>xe.hard)?x.fill():x.stroke();let de=K.id||(z>14?K.nm:"");de&&(V||z>8)&&(x.font=(V?"600 11px ":"10px ")+W,x.fillText(de,st+Jt*.75+3,ct+Jt*.75),K.fq&&(V?z>5:z>14)&&(x.font="10px "+W,x.fillText((K.twr?"CT ":"")+K.fq,st+Jt*.75+3,ct+Jt*.75+12)))}}function Im(x,E){let k=Math.min(devicePixelRatio,2),z=Math.round(Pn*k),W=Math.round(En*k);(Vi.width!==z||Vi.height!==W)&&(Vi.width=z,Vi.height=W,Zr=""),Me=Cm();let K=[Me.cx,Me.cy,Me.k*1e4].map(Math.round).join("|")+"|"+z+"x"+W;K!==Zr&&(Zr=K,Pm(k));let V=Em;V.setTransform(1,0,0,1,0,0),V.drawImage(to,0,0),V.setTransform(k,0,0,k,0,0);let st=R?.4:E%1700/1700;for(let{a:ct,s:Bt,r:kt,lead:Jt,sel:de,stale:xe}of x){let Ge=de?"#eafff9":ct.hl?rd:xe?"#7a6a4f":"#ffb547",[Re,Ue]=Me.f(Bt.x,Bt.z);if(Re<-50||Ue<-50||Re>Pn+50||Ue>En+50)continue;if(ct.onGround&&!de&&!ct.hl){V.fillStyle="rgba(255,181,71,.45)",V.fillRect(Re-1.5,Ue-1.5,3,3);continue}V.fillStyle=Ge;let pn=ct.hist.slice(-8);pn.forEach((ce,kn)=>{let[Kt,Ve]=Me.f(ce.x,ce.z);V.globalAlpha=.25+.6*(kn+1)/pn.length,V.fillRect(Kt-1.2,Ve-1.2,2.4,2.4)}),V.globalAlpha=1,de&&ct.trail?.length&&(V.strokeStyle="rgba(234,255,249,.45)",V.lineWidth=1,V.beginPath(),ct.trail.slice(-80).forEach((ce,kn)=>{let[Kt,Ve]=Me.f(ce.x,ce.z);kn?V.lineTo(Kt,Ve):V.moveTo(Kt,Ve)}),V.lineTo(Re,Ue),V.stroke());let[fi,Ln]=Me.f(Bt.x+Math.sin(kt)*Jt,Bt.z-Math.cos(kt)*Jt);V.strokeStyle=Ge,V.lineWidth=1.2,V.beginPath(),V.moveTo(Re,Ue),V.lineTo(fi,Ln),V.stroke();let[mn,xt]=Me.f(Bt.x+Math.sin(kt)*1e3,Bt.z-Math.cos(kt)*1e3),te=Math.atan2(xt-Ue,mn-Re);if(V.save(),V.translate(Re,Ue),V.rotate(te),Hi){let ce=(Hs[ct.kind]||Hs.jet).px*.42;V.fillStyle=Ge,V.beginPath();for(let kn of du[ct.kind]||du.jet)kn.forEach(([Kt,Ve],Wi)=>Wi?V.lineTo(Kt*ce,Ve*ce):V.moveTo(Kt*ce,Ve*ce)),V.closePath();V.fill()}else V.lineWidth=1.6,V.beginPath(),V.moveTo(7,0),V.lineTo(-5,-5),V.lineTo(-5,5),V.closePath(),V.stroke();V.restore(),ct.hl&&(V.strokeStyle=rd,V.globalAlpha=R?.7:.9*Math.pow(1-st,1.4),V.beginPath(),V.arc(Re,Ue,9+12*st,0,Math.PI*2),V.stroke(),V.globalAlpha=1),de&&(V.strokeStyle="#eafff9",V.lineWidth=1,V.strokeRect(Re-10,Ue-10,20,20))}}function ad(){sd(),Qs=requestAnimationFrame(ad)}Ja(),i.classList.contains("full")&&($a=!!Ya(),Za(!0)),Ws(t.terrainStyle);let eo=x=>"\xD7"+ue(x,x%1?1:0);return h("xa").textContent=eo(_.xa),h("x2a").textContent=eo(_.x2a),h("xa").title=`Auto: ${eo(_.xa)} for the land in view`,h("x2a").title=`Twice auto: ${eo(_.x2a)}`,Zs(["x1","xa","x2a"],b),Va(t.view,t.rotate),t.atc&&t.view==="top"&&Ql(!0),{live:ym,startDemo:gm,setShips:qn,setWeather:et,setStatus:Yl,resize:Ja,frame:sd,get source(){return Ai},setWatch(x){us=Array.isArray(x)?x:[],Kr.hidden?ic=null:Zu()},getState(){return{view:Zn,vmode:He?Wa:b,atc:He,exaggeration:P,terrainStyle:Gs,showTags:Hr,focus:Xa,selectId:ui,rotating:G.autoRotate}},start(){Qs||(Ja(),Qs=requestAnimationFrame(ad))},stop(){Qs&&cancelAnimationFrame(Qs),Qs=0},dispose(){Fr=!0;for(let x of["fullscreenchange","webkitfullscreenchange"])document.removeEventListener(x,td);this.stop(),G.dispose(),F.dispose(),F.forceContextLoss?.(),Q.traverse(x=>{x.geometry?.dispose?.(),x.material?.dispose?.(),x.material?.map?.dispose?.()})},info:{homeElev:u,maxElev:f,minElev:g,n,contourFt:lt,indexEvery:vt,exag:P,autoExag:S,segs:Vt.length/2}}}var Kb="https://cdn.jsdelivr.net/gh/Eastyuk/airspace-3d-card@data/airports/{tile}.json",Qb="0.3.0",nm={mi:1609.344,km:1e3,nm:1852},im="airspace-3d-card.area",gu=i=>String(i??"").toUpperCase().replace(/[^A-Z0-9]/g,""),Da=i=>i===!1?!1:typeof i=="string"&&i.trim()?i.trim():void 0,tM=[{c:"#ffb547",o:.55},{c:"#5fe3cf",o:.35},{c:"#5fe3cf",o:.28}],xu=class extends HTMLElement{static getStubConfig(){return{entity:"sensor.flightradar24_current_in_area"}}static getConfigElement(){}setConfig(t){if(!t)throw new Error("Invalid configuration");let e=t.ring_unit||"mi";if(!nm[e])throw new Error("ring_unit must be mi, km or nm");let n={entity:t.entity||"sensor.flightradar24_current_in_area",title:t.title??"Airspace",latitude:t.latitude,longitude:t.longitude,radius_km:Math.min(80,Math.max(5,+t.radius_km||24)),radius_wide_km:t.radius_wide_km===!1||t.radius_wide_km===0?0:Math.min(80,Math.max(5,+t.radius_wide_km||40)),radius_far_km:+t.radius_far_km>0?Math.min(80,Math.max(5,+t.radius_far_km)):0,grid_m:Math.min(1e3,Math.max(50,+t.grid_m||200)),height:t.height,rings:Array.isArray(t.rings)?t.rings.map(Number).filter(r=>r>0):[3,5,10],ring_unit:e,places:Array.isArray(t.places)?t.places.filter(r=>r&&r.name&&isFinite(+r.lat)&&isFinite(+r.lon)):[],home_label:t.home_label??"Home",exaggeration:+t.exaggeration>=1&&+t.exaggeration<=20?+t.exaggeration:0,terrain_style:["grid","cartoon"].includes(t.terrain_style)?t.terrain_style:"contour",aircraft_icons:t.aircraft_icons!==!1,water_map:t.water_map!==!1,ships_entity:Da(t.ships_entity),weather:t.weather===!1?!1:Cl.includes(t.weather)?t.weather:"auto",weather_entity:Da(t.weather_entity),time_of_day:["day","dusk","night"].includes(t.time_of_day)?t.time_of_day:"auto",waves:t.waves===!1?!1:t.waves!==void 0&&t.waves!==null&&t.waves!==!0&&+t.waves>=0?+t.waves:"auto",view:["orbit","top","house"].includes(t.view)?t.view:"orbit",auto_rotate:t.auto_rotate!==!1,eye_height_ft:+t.eye_height_ft||400,contour_interval_ft:+t.contour_interval_ft||0,contour_index_every:Math.max(0,+t.contour_index_every||0),terrain_url:t.terrain_url||Il,terrain_zoom:+t.terrain_zoom||void 0,ticker:t.ticker===!1?0:Math.min(20,Math.max(0,t.ticker===void 0||t.ticker===!0?5:+t.ticker||0)),highlight:(Array.isArray(t.highlight)?t.highlight:typeof t.highlight=="string"||typeof t.highlight=="number"?String(t.highlight).split(","):[]).map(gu).filter(Boolean).slice(0,50),highlight_color:typeof t.highlight_color=="string"&&/^(#[0-9a-fA-F]{3,8}|[a-zA-Z]{3,20})$/.test(t.highlight_color.trim())?t.highlight_color.trim():"",highlight_entity:Da(t.highlight_entity),track_entity:Da(t.track_entity),untrack_entity:Da(t.untrack_entity),airports:t.airports!==!1,airports_url:typeof t.airports_url=="string"&&t.airports_url.includes("{tile}")?t.airports_url:Kb,demo:!!t.demo},s=this._cfg;this._cfg=n,s&&JSON.stringify(s)!==JSON.stringify(n)?this._rebuild():this._applyHeight()}set hass(t){if(this._hass=t,this._sc)return this._feed();if(this._building)return;let e=`${t?.config?.latitude},${t?.config?.longitude}`;this._failed&&this._failed===e||this._build()}get hass(){return this._hass}set isPanel(t){this._panel=!!t,this._applyHeight()}set layout(t){t==="panel"&&(this._panel=!0),this._grid=t==="grid",this.toggleAttribute("grid",this._grid),this._applyHeight()}getCardSize(){return 8}getGridOptions(){return{columns:"full",rows:8,min_rows:5}}connectedCallback(){this.shadowRoot||(this.attachShadow({mode:"open"}).innerHTML=`<style>${tm}</style><ha-card class="wrap">${mu}</ha-card>`,this._wrap=this.shadowRoot.querySelector(".wrap")),this._applyHeight(),this._ro||(this._ro=new ResizeObserver(()=>this._sc?.resize())),this._ro.observe(this._wrap),this._io||(this._io=new IntersectionObserver(t=>{this._visible=t.some(e=>e.isIntersecting),this._run()})),this._io.observe(this),this._vis||(this._vis=()=>this._run()),document.addEventListener("visibilitychange",this._vis),this._connected=!0,clearTimeout(this._kill);for(let t=this;t;t=t.parentNode||t.host)if(t.localName==="hui-panel-view"){this._panel=!0;break}this._applyHeight(),this._hass&&!this._sc&&!this._building&&this._build(),this._run()}disconnectedCallback(){this._connected=!1,this._ro?.disconnect(),this._io?.disconnect(),document.removeEventListener("visibilitychange",this._vis),this._sc?.stop(),this._kill=setTimeout(()=>{this._connected||this._teardown()},3e3)}_teardown(){this._failed=null,this._gen=(this._gen||0)+1,this._sc?.dispose(),this._sc=null,this._building=!1,this._stamp=""}_ents(){let t=this._cfg,e=this._hass?.states||{},n=/^sensor\.(.+)_current_in_area$/.exec(t.entity),s=n?n[1]:null,r=(o,a)=>o===!1?null:o||(a&&e[a]?a:null);return{hl:r(t.highlight_entity,s&&`sensor.${s}_additional_tracked`),add:r(t.track_entity,s&&`text.${s}_add_to_track`),del:r(t.untrack_entity,s&&`text.${s}_remove_from_track`)}}_setText(t,e){try{return this._hass.callService("text","set_value",{entity_id:t,value:e})}catch(n){console.warn("airspace-3d-card:",n)}}_hasArea(){let t=this._cfg;return!!t&&t.radius_wide_km>t.radius_km}_sizes(){let t=this._cfg,e={small:t.radius_km};return this._hasArea()&&(e.wide=t.radius_wide_km,t.radius_far_km>t.radius_wide_km&&(e.far=t.radius_far_km)),e}_area(){if(!this._hasArea())return"small";let t=null;try{t=localStorage.getItem(im)}catch{}return t&&this._sizes()[t]?t:window.innerWidth>=800?"wide":"small"}_setArea(t){try{localStorage.setItem(im,t)}catch{}this._keep=this._sc?.getState?.()||null,this._rebuild()}_run(){!this._sc||window.__A3D_TEST||(this._connected&&this._visible!==!1&&!document.hidden?this._sc.start():this._sc.stop())}_applyHeight(){if(!this._wrap||!this._cfg)return;let t=this._cfg.height||(this._grid?"100%":this._panel?"calc(100vh - var(--header-height, 56px) - env(safe-area-inset-top, 0px))":"");t?this._wrap.style.setProperty("--a3d-height",t):this._wrap.style.removeProperty("--a3d-height"),this._wrap.classList.toggle("panel",!!this._panel)}_status(t,e){let n=this.shadowRoot?.querySelector(".status");n&&(n.dataset.state=t,n.querySelector(".status-text").textContent=e)}async _build(){if(!this._cfg||!this._hass||!this.shadowRoot)return;this._building=!0;let t=this._cfg,e=this._gen=(this._gen||0)+1,n=this._hass.config||{},s=`${n.latitude},${n.longitude}`,r=t.latitude!==void 0&&t.longitude!==void 0&&t.latitude!==null&&t.longitude!==null&&isFinite(+t.latitude)&&isFinite(+t.longitude),o=r?+t.latitude:+n.latitude,a=r?+t.longitude:+n.longitude;this._wrap.innerHTML=mu,this.shadowRoot.querySelector("h1").textContent=t.title;let l=!r&&(n.latitude===void 0||n.latitude===null||n.longitude===void 0||n.longitude===null||o===0&&a===0);if(l||!isFinite(o)||!isFinite(a)||Math.abs(o)>85||Math.abs(a)>180){this._status("error",l?"Home location is not set in Home Assistant. Set it in Settings > System > General, or add latitude and longitude to the card.":"Location is not valid. Check latitude and longitude in the card."),this._failed=s,this._building=!1;return}this._failed=null;let c=this._area(),h=this._sizes(),d=h[c]*1e3,u=c==="far"?Math.round(t.grid_m*h.far/h.wide):t.grid_m,f=this._keep||{};this._keep=null;let g,v="";this._status("wait","Loading terrain");try{g=await Op({lat0:o,lon0:a,half:d,step:u,url:t.terrain_url,zoom:t.terrain_zoom,onProgress:(_,b)=>this._status("wait",`Loading terrain ${_}/${b}`)})}catch(_){g=Fp(d,u),v="Terrain download failed ("+(_.message||_)+") \xB7 flat terrain"}if(e!==this._gen)return;let m=nm[t.ring_unit],p=t.rings.filter(_=>_*m<=d*1.05).slice(0,6).map((_,b)=>({r:_*m,t:`${_} ${t.ring_unit.toUpperCase()}`,...tM[Math.min(b,2)]}));try{Qp(this._hass?.locale),this._sc=em(this._wrap,{...g,lat0:o,lon0:a,title:t.title,rings:p,places:t.places,homeLabel:t.home_label,exaggeration:t.exaggeration,vmode:f.vmode,terrainStyle:f.terrainStyle||t.terrain_style,view:f.view||t.view,autoRotate:t.auto_rotate,rotate:f.rotating,eyeHeightM:t.eye_height_ft*.3048,showTags:f.showTags,planes:t.aircraft_icons,waterMap:t.water_map,waves:t.waves,timeOfDay:t.time_of_day,focus:f.focus,atc:f.atc,airportsUrl:t.airports?t.airports_url:null,selectId:f.selectId,viewHalf:(c==="far"?h.far*.6:t.radius_km)*1e3,area:this._hasArea()?{...Object.fromEntries(Object.entries(h).map(([_,b])=>[_,b*1e3])),current:c,onChange:_=>this._setArea(_)}:null,contourIntervalFt:t.contour_interval_ft,contourIndexEvery:t.contour_index_every,distUnit:t.ring_unit,ticker:t.ticker,highlightColor:t.highlight_color,watch:{canAdd:!t.demo&&!!this._ents().add,onAdd:_=>{let b=this._ents();b.add&&this._setText(b.add,_)},onRemove:_=>{let b=this._ents();b.del&&_&&this._setText(b.del,_)}},preserve:!!window.__A3D_TEST})}catch(_){this._status("error","WebGL failed: "+(_.message||_)),this._failed=s,this._building=!1;return}this._building=!1,this._stamp="",this._shipStamp="",this._wxKey=void 0,this._note=v;let S=this.shadowRoot.querySelector(".credit:not(.ap)");S&&(S.hidden=!!g.flat||t.terrain_url!==Il),this._feed(),this._run()}_weather(t){let e=this._cfg,n=this._hass?.states||{};if(e.weather===!1)return;let s=e.weather_entity||(e.weather_entity===!1?null:Object.keys(n).find(d=>d.startsWith("weather.")&&Cl.includes(n[d].state))),r=s?n[s]:null,o=r?.attributes||{},a=e.weather!=="auto"?e.weather:Cl.includes(r?.state)?r.state:null,l=+o.wind_bearing,c=a&&{condition:a,wind:Cp(o.wind_speed,o.wind_speed_unit),windFrom:o.wind_bearing!==void 0&&o.wind_bearing!==null&&isFinite(l)?l:void 0,wave:typeof e.waves=="number"?e.waves:void 0},h=JSON.stringify(c);h!==this._wxKey&&(this._wxKey=h,t.setWeather(c))}_rebuild(){this._teardown(),this._hass&&this.shadowRoot&&this._build()}_feed(){let t=this._sc;if(!t)return;let e=this._cfg,n=e.ships_entity?this._hass?.states?.[e.ships_entity]:null;if(n&&n.last_updated!==this._shipStamp&&(this._shipStamp=n.last_updated,t.setShips(qp(n.attributes,Date.parse(n.last_updated)||Date.now()))),this._weather(t),e.demo){t.source!=="demo"&&t.startDemo(this._note||"Demo traffic");return}let s=this._hass?.states?.[e.entity],r=s?.attributes?.flights;if(!s||!Array.isArray(r)){t.source!=="live"?t.startDemo((this._note?this._note+" \xB7 ":"")+(s?`${e.entity} has no flights attribute`:`${e.entity} not found`)+" \xB7 demo traffic"):t.setStatus("stale","Sensor unavailable \xB7 showing last fix");return}let o=this._ents(),a=o.hl?this._hass.states[o.hl]:null,l=Array.isArray(a?.attributes?.flights)?a.attributes.flights.filter(b=>b&&b.id!=null):[],c=s.last_updated+"|"+(a?.last_updated||"");if(c===this._stamp)return;this._stamp=c;let h=new Set(e.highlight),d=new Set(l.map(b=>b.id)),u=new Map,f=new Map,g=b=>{if(!h.size)return null;for(let P of[b.flight_number,b.callsign,b.aircraft_registration]){let R=gu(P);if(R&&h.has(R))return R}return null},v=[];for(let b of r){if(!b||b.id==null)continue;let P=g(b);P&&f.set(P,b),u.set(b.id,b),v.push(P||d.has(b.id)?{...b,_hl:!0}:b)}let m=Date.parse(a?.last_updated)||Date.now();for(let b of l)u.has(b.id)||v.push({...b,_hl:!0,_t0:m});t.live(v,Date.parse(s.last_updated)||Date.now(),"Home Assistant");let p=Array.isArray(a?.attributes?.flights_recorded)?a.attributes.flights_recorded:l,S=new Map(l.map(b=>[b.id,b])),_=p.filter(b=>b).map(b=>{let P=S.get(b.id)||u.get(b.id),R=b.flight_number||P?.flight_number,C=b.callsign||P?.callsign,$=b.aircraft_registration||P?.aircraft_registration,M=u.has(b.id)?"in area":P?P.on_ground?"on ground":"outside area":"not flying now";return{id:b.id??null,label:R||C||$||b.tracked_query||"?",sub:[C&&C!==R?C:"",$,M].filter(Boolean).join(" \xB7 "),query:b.tracked_query||R||C||$,fixed:!1}});for(let b of h){let P=f.get(b);_.push({id:P?P.id:null,label:b,sub:P?[P.callsign&&gu(P.callsign)!==b?P.callsign:"","in area"].filter(Boolean).join(" \xB7 "):"not in area",query:b,fixed:!0})}t.setWatch(_),this._note&&t.setStatus("error",this._note+" \xB7 traffic is live")}};customElements.get("airspace-3d-card")||(customElements.define("airspace-3d-card",xu),window.customCards=window.customCards||[],window.customCards.push({type:"airspace-3d-card",name:"Airspace 3D Card",description:"Live aircraft over 3D vector terrain around your home",preview:!1,documentationURL:"https://github.com/Eastyuk/airspace-3d-card"}),console.info(`%c AIRSPACE-3D-CARD %c ${Qb} `,"color:#071012;background:#5fe3cf;font-weight:700","color:#5fe3cf;background:#071012"));
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
