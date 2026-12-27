var Xh="160",Bs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},zs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},$m=0,vd=1,Zm=2;var ep=1,jm=2,Ui=3,ss=0,cn=1,En=2;var es=0,Ar=1,Go=2,yd=3,bd=4,Jm=5,Ts=100,Km=101,Qm=102,Md=103,Sd=104,t0=200,e0=201,n0=202,i0=203,Qc=204,th=205,s0=206,r0=207,a0=208,o0=209,l0=210,c0=211,h0=212,u0=213,d0=214,f0=0,p0=1,m0=2,Vo=3,g0=4,x0=5,_0=6,v0=7,np=0,y0=1,b0=2,ns=0,M0=1,S0=2,w0=3,E0=4,T0=5,A0=6;var ip=300,Pr=301,Lr=302,eh=303,nh=304,bl=306,ih=1e3,ii=1001,sh=1002,ln=1003,wd=1004;var yc=1005;var An=1006,R0=1007;var va=1008;var is=1009,C0=1010,P0=1011,qh=1012,sp=1013,Qi=1014,ts=1015,ya=1016,rp=1017,ap=1018,Rs=1020,L0=1021,si=1023,I0=1024,D0=1025,Cs=1026,Ir=1027,Yh=1028,op=1029,U0=1030,lp=1031,cp=1033,bc=33776,Mc=33777,Sc=33778,wc=33779,Ed=35840,Td=35841,Ad=35842,Rd=35843,hp=36196,Cd=37492,Pd=37496,Ld=37808,Id=37809,Dd=37810,Ud=37811,Nd=37812,Od=37813,Fd=37814,Bd=37815,zd=37816,kd=37817,Hd=37818,Gd=37819,Vd=37820,Wd=37821,Ec=36492,Xd=36494,qd=36495,N0=36283,Yd=36284,$d=36285,Zd=36286;var Wo=2300,Xo=2301,Tc=2302,jd=2400,Jd=2401,Kd=2402;var up=3e3,Ps=3001,O0=3200,F0=3201,B0=0,z0=1,Xn="",je="srgb",Oi="srgb-linear",$h="display-p3",Ml="display-p3-linear",qo="linear",Ie="srgb",Yo="rec709",$o="p3";var ar=7680;var Qd=519,k0=512,H0=513,G0=514,dp=515,V0=516,W0=517,X0=518,q0=519,rh=35044;var tf="300 es",ah=1035,Ni=2e3,Zo=2001,xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ef=1234567,fa=Math.PI/180,ba=180/Math.PI;function mi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function Je(i,t,e){return Math.max(t,Math.min(e,i))}function Zh(i,t){return(i%t+t)%t}function Y0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function $0(i,t,e){return i!==t?(e-i)/(t-i):0}function pa(i,t,e){return(1-e)*i+e*t}function Z0(i,t,e,n){return pa(i,t,1-Math.exp(-e*n))}function j0(i,t=1){return t-Math.abs(Zh(i,t*2)-t)}function J0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function K0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Q0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function tg(i,t){return i+Math.random()*(t-i)}function eg(i){return i*(.5-Math.random())}function ng(i){i!==void 0&&(ef=i);let t=ef+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ig(i){return i*fa}function sg(i){return i*ba}function oh(i){return(i&i-1)===0&&i!==0}function rg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function jo(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ag(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ee(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Sl={DEG2RAD:fa,RAD2DEG:ba,generateUUID:mi,clamp:Je,euclideanModulo:Zh,mapLinear:Y0,inverseLerp:$0,lerp:pa,damp:Z0,pingpong:j0,smoothstep:J0,smootherstep:K0,randInt:Q0,randFloat:tg,randFloatSpread:eg,seededRandom:ng,degToRad:ig,radToDeg:sg,isPowerOfTwo:oh,ceilPowerOfTwo:rg,floorPowerOfTwo:jo,setQuaternionFromProperEuler:ag,normalize:Ee,denormalize:fi},mt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},he=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],S=s[1],v=s[4],b=s[7],C=s[2],A=s[5],P=s[8];return r[0]=o*_+a*S+l*C,r[3]=o*m+a*v+l*A,r[6]=o*p+a*b+l*P,r[1]=c*_+h*S+d*C,r[4]=c*m+h*v+d*A,r[7]=c*p+h*b+d*P,r[2]=u*_+f*S+g*C,r[5]=u*m+f*v+g*A,r[8]=u*p+f*b+g*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,g=e*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ac.makeScale(t,e)),this}rotate(t){return this.premultiply(Ac.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ac.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ac=new he;function fp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Jo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function og(){let i=Jo("canvas");return i.style.display="block",i}var nf={};function ma(i){i in nf||(nf[i]=!0,console.warn(i))}var sf=new he().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),rf=new he().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ho={[Oi]:{transfer:qo,primaries:Yo,toReference:i=>i,fromReference:i=>i},[je]:{transfer:Ie,primaries:Yo,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Ml]:{transfer:qo,primaries:$o,toReference:i=>i.applyMatrix3(rf),fromReference:i=>i.applyMatrix3(sf)},[$h]:{transfer:Ie,primaries:$o,toReference:i=>i.convertSRGBToLinear().applyMatrix3(rf),fromReference:i=>i.applyMatrix3(sf).convertLinearToSRGB()}},lg=new Set([Oi,Ml]),Te={enabled:!0,_workingColorSpace:Oi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!lg.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=ho[t].toReference,s=ho[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return ho[i].primaries},getTransfer:function(i){return i===Xn?qo:ho[i].transfer}};function Rr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var or,Ko=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{or===void 0&&(or=Jo("canvas")),or.width=t.width,or.height=t.height;let n=or.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=or}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Jo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Rr(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Rr(e[n]/255)*255):e[n]=Rr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cg=0,Qo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=mi(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Cc(s[o].image)):r.push(Cc(s[o]))}else r=Cc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Cc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hg=0,Nn=class i extends xi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ii,s=ii,r=An,o=va,a=si,l=is,c=i.DEFAULT_ANISOTROPY,h=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=mi(),this.name="",this.source=new Qo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(ma("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ps?je:Xn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ip)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ih:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case sh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ih:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case sh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ma("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===je?Ps:up}set encoding(t){ma("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Ps?je:Xn}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=ip;Nn.DEFAULT_ANISOTROPY=1;var Re=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,b=(f+1)/2,C=(p+1)/2,A=(h+u)/4,P=(d+_)/4,Z=(g+m)/4;return v>b&&v>C?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=A/n,r=P/n):b>C?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=A/s,r=Z/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=P/r,s=Z/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(d-_)/S,this.z=(u-h)/S,this.w=Math.acos((c+f+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lh=class extends xi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(ma("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ps?je:Xn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Nn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Qo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fi=class extends lh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},tl=class extends Nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ch=class extends Nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(d!==_||l!==u||c!==f||h!==g){let m=1-a,p=l*u+c*f+h*g+d*_,S=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let C=Math.sqrt(v),A=Math.atan2(C,p*S);m=Math.sin(m*A)/C,a=Math.sin(a*A)/C}let b=a*S;if(l=l*m+u*b,c=c*m+f*b,h=h*m+g*b,d=d*m+_*b,m===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=C,c*=C,h*=C,d*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-a*f,t[e+2]=c*g+h*f+a*u-l*d,t[e+3]=h*g-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Je(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(af.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(af.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Pc.copy(this).projectOnVector(t),this.sub(Pc)}reflect(t){return this.sub(Pc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pc=new D,af=new ri,Rn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),uo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uo.copy(n.boundingBox)),uo.applyMatrix4(t.matrixWorld),this.union(uo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(oa),fo.subVectors(this.max,oa),lr.subVectors(t.a,oa),cr.subVectors(t.b,oa),hr.subVectors(t.c,oa),$i.subVectors(cr,lr),Zi.subVectors(hr,cr),bs.subVectors(lr,hr);let e=[0,-$i.z,$i.y,0,-Zi.z,Zi.y,0,-bs.z,bs.y,$i.z,0,-$i.x,Zi.z,0,-Zi.x,bs.z,0,-bs.x,-$i.y,$i.x,0,-Zi.y,Zi.x,0,-bs.y,bs.x,0];return!Lc(e,lr,cr,hr,fo)||(e=[1,0,0,0,1,0,0,0,1],!Lc(e,lr,cr,hr,fo))?!1:(po.crossVectors($i,Zi),e=[po.x,po.y,po.z],Lc(e,lr,cr,hr,fo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ci=[new D,new D,new D,new D,new D,new D,new D,new D],Qn=new D,uo=new Rn,lr=new D,cr=new D,hr=new D,$i=new D,Zi=new D,bs=new D,oa=new D,fo=new D,po=new D,Ms=new D;function Lc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ms.fromArray(i,r);let a=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),l=t.dot(Ms),c=e.dot(Ms),h=n.dot(Ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ug=new Rn,la=new D,Ic=new D,On=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ug.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;la.subVectors(t,this.center);let e=la.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(la,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ic.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(la.copy(t.center).add(Ic)),this.expandByPoint(la.copy(t.center).sub(Ic))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Pi=new D,Dc=new D,mo=new D,ji=new D,Uc=new D,go=new D,Nc=new D,Ls=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Dc.copy(t).add(e).multiplyScalar(.5),mo.copy(e).sub(t).normalize(),ji.copy(this.origin).sub(Dc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(mo),a=ji.dot(this.direction),l=-ji.dot(mo),c=ji.lengthSq(),h=Math.abs(1-o*o),d,u,f,g;if(h>0)if(d=o*l-a,u=o*a-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let _=1/h;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Dc).addScaledVector(mo,u),f}intersectSphere(t,e){Pi.subVectors(t.center,this.origin);let n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,n,s,r){Uc.subVectors(e,t),go.subVectors(n,t),Nc.crossVectors(Uc,go);let o=this.direction.dot(Nc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ji.subVectors(this.origin,t);let l=a*this.direction.dot(go.crossVectors(ji,go));if(l<0)return null;let c=a*this.direction.dot(Uc.cross(ji));if(c<0||l+c>o)return null;let h=-a*ji.dot(Nc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ce=class i{constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,g,_,m)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ur.setFromMatrixColumn(t,0).length(),r=1/ur.setFromMatrixColumn(t,1).length(),o=1/ur.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,g=a*h,_=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u-_*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,g=a*h,_=a*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-u*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-_*d}else if(t.order==="XZY"){let u=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dg,t,fg)}lookAt(t,e,n){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Ji.crossVectors(n,Dn),Ji.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Ji.crossVectors(n,Dn)),Ji.normalize(),xo.crossVectors(Dn,Ji),s[0]=Ji.x,s[4]=xo.x,s[8]=Dn.x,s[1]=Ji.y,s[5]=xo.y,s[9]=Dn.y,s[2]=Ji.z,s[6]=xo.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],S=n[3],v=n[7],b=n[11],C=n[15],A=s[0],P=s[4],Z=s[8],M=s[12],E=s[1],F=s[5],K=s[9],$=s[13],L=s[2],O=s[6],q=s[10],J=s[14],j=s[3],G=s[7],ct=s[11],ht=s[15];return r[0]=o*A+a*E+l*L+c*j,r[4]=o*P+a*F+l*O+c*G,r[8]=o*Z+a*K+l*q+c*ct,r[12]=o*M+a*$+l*J+c*ht,r[1]=h*A+d*E+u*L+f*j,r[5]=h*P+d*F+u*O+f*G,r[9]=h*Z+d*K+u*q+f*ct,r[13]=h*M+d*$+u*J+f*ht,r[2]=g*A+_*E+m*L+p*j,r[6]=g*P+_*F+m*O+p*G,r[10]=g*Z+_*K+m*q+p*ct,r[14]=g*M+_*$+m*J+p*ht,r[3]=S*A+v*E+b*L+C*j,r[7]=S*P+v*F+b*O+C*G,r[11]=S*Z+v*K+b*q+C*ct,r[15]=S*M+v*$+b*J+C*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*d-s*c*d-r*a*u+n*c*u+s*a*f-n*l*f)+_*(+e*l*f-e*c*u+r*o*u-s*o*f+s*c*h-r*l*h)+m*(+e*c*d-e*a*f-r*o*d+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*d+e*a*u+s*o*d-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],S=d*m*c-_*u*c+_*l*f-a*m*f-d*l*p+a*u*p,v=g*u*c-h*m*c-g*l*f+o*m*f+h*l*p-o*u*p,b=h*_*c-g*d*c+g*a*f-o*_*f-h*a*p+o*d*p,C=g*d*l-h*_*l-g*a*u+o*_*u+h*a*m-o*d*m,A=e*S+n*v+s*b+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/A;return t[0]=S*P,t[1]=(_*u*r-d*m*r-_*s*f+n*m*f+d*s*p-n*u*p)*P,t[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*p+n*l*p)*P,t[3]=(d*l*r-a*u*r-d*s*c+n*u*c+a*s*f-n*l*f)*P,t[4]=v*P,t[5]=(h*m*r-g*u*r+g*s*f-e*m*f-h*s*p+e*u*p)*P,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*P,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*f+e*l*f)*P,t[8]=b*P,t[9]=(g*d*r-h*_*r-g*n*f+e*_*f+h*n*p-e*d*p)*P,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*p+e*a*p)*P,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*f-e*a*f)*P,t[12]=C*P,t[13]=(h*_*s-g*d*s+g*n*u-e*_*u-h*n*m+e*d*m)*P,t[14]=(g*a*s-o*_*s-g*n*l+e*_*l+o*n*m-e*a*m)*P,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*u+e*a*u)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,g=r*d,_=o*h,m=o*d,p=a*d,S=l*c,v=l*h,b=l*d,C=n.x,A=n.y,P=n.z;return s[0]=(1-(_+p))*C,s[1]=(f+b)*C,s[2]=(g-v)*C,s[3]=0,s[4]=(f-b)*A,s[5]=(1-(u+p))*A,s[6]=(m+S)*A,s[7]=0,s[8]=(g+v)*P,s[9]=(m-S)*P,s[10]=(1-(u+_))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ur.set(s[0],s[1],s[2]).length(),o=ur.set(s[4],s[5],s[6]).length(),a=ur.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ti.copy(this);let c=1/r,h=1/o,d=1/a;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=d,ti.elements[9]*=d,ti.elements[10]*=d,e.setFromRotationMatrix(ti),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ni){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),f,g;if(a===Ni)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Zo)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ni){let l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(o-r),u=(e+t)*c,f=(n+s)*h,g,_;if(a===Ni)g=(o+r)*d,_=-2*d;else if(a===Zo)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ur=new D,ti=new Ce,dg=new D(0,0,0),fg=new D(1,1,1),Ji=new D,xo=new D,Dn=new D,of=new Ce,lf=new ri,el=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return of.makeRotationFromQuaternion(t),this.setFromRotationMatrix(of,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lf.setFromEuler(this),this.setFromQuaternion(lf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};el.DEFAULT_ORDER="XYZ";var nl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pg=0,cf=new D,dr=new ri,Li=new Ce,_o=new D,ca=new D,mg=new D,gg=new ri,hf=new D(1,0,0),uf=new D(0,1,0),df=new D(0,0,1),xg={type:"added"},_g={type:"removed"},Fn=class i extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new el,n=new ri,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ce},normalMatrix:{value:new he}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.multiply(dr),this}rotateOnWorldAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.premultiply(dr),this}rotateX(t){return this.rotateOnAxis(hf,t)}rotateY(t){return this.rotateOnAxis(uf,t)}rotateZ(t){return this.rotateOnAxis(df,t)}translateOnAxis(t,e){return cf.copy(t).applyQuaternion(this.quaternion),this.position.add(cf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hf,t)}translateY(t){return this.translateOnAxis(uf,t)}translateZ(t){return this.translateOnAxis(df,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?_o.copy(t):_o.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(ca,_o,this.up):Li.lookAt(_o,ca,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),dr.setFromRotationMatrix(Li),this.quaternion.premultiply(dr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(xg)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_g)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Li.multiply(t.parent.matrixWorld)),t.applyMatrix4(Li),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,t,mg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,gg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Fn.DEFAULT_UP=new D(0,1,0);Fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new D,Ii=new D,Oc=new D,Di=new D,fr=new D,pr=new D,ff=new D,Fc=new D,Bc=new D,zc=new D,vo=!1,Sr=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ei.subVectors(t,e),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ei.subVectors(s,e),Ii.subVectors(n,e),Oc.subVectors(t,e);let o=ei.dot(ei),a=ei.dot(Ii),l=ei.dot(Oc),c=Ii.dot(Ii),h=Ii.dot(Oc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getUV(t,e,n,s,r,o,a,l){return vo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),vo=!0),this.getInterpolation(t,e,n,s,r,o,a,l)}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(o,Di.y),l.addScaledVector(a,Di.z),l)}static isFrontFacing(t,e,n,s){return ei.subVectors(n,e),Ii.subVectors(t,e),ei.cross(Ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),ei.cross(Ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return vo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),vo=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;fr.subVectors(s,n),pr.subVectors(r,n),Fc.subVectors(t,n);let l=fr.dot(Fc),c=pr.dot(Fc);if(l<=0&&c<=0)return e.copy(n);Bc.subVectors(t,s);let h=fr.dot(Bc),d=pr.dot(Bc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(fr,o);zc.subVectors(t,r);let f=fr.dot(zc),g=pr.dot(zc);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(pr,a);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return ff.subVectors(r,s),a=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(ff,a);let p=1/(m+_+u);return o=_*p,a=u*p,e.copy(n).addScaledVector(fr,o).addScaledVector(pr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},yo={h:0,s:0,l:0};function kc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Te.workingColorSpace){return this.r=t,this.g=e,this.b=n,Te.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Te.workingColorSpace){if(t=Zh(t,1),e=Je(e,0,1),n=Je(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=kc(o,r,t+1/3),this.g=kc(o,r,t),this.b=kc(o,r,t-1/3)}return Te.toWorkingColorSpace(this,s),this}setStyle(t,e=je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let n=pp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Rr(t.r),this.g=Rr(t.g),this.b=Rr(t.b),this}copyLinearToSRGB(t){return this.r=Rc(t.r),this.g=Rc(t.g),this.b=Rc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return Te.fromWorkingColorSpace(vn.copy(this),t),Math.round(Je(vn.r*255,0,255))*65536+Math.round(Je(vn.g*255,0,255))*256+Math.round(Je(vn.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.fromWorkingColorSpace(vn.copy(this),e);let n=vn.r,s=vn.g,r=vn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Te.workingColorSpace){return Te.fromWorkingColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=je){Te.fromWorkingColorSpace(vn.copy(this),t);let e=vn.r,n=vn.g,s=vn.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ki),this.setHSL(Ki.h+t,Ki.s+e,Ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ki),t.getHSL(yo);let n=pa(Ki.h,yo.h,e),s=pa(Ki.s,yo.s,e),r=pa(Ki.l,yo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Ft;Ft.NAMES=pp;var vg=0,rs=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=mi(),this.name="",this.type="Material",this.blending=Ar,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qc,this.blendDst=th,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Vo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ar,this.stencilZFail=ar,this.stencilZPass=ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ar&&(n.blending=this.blending),this.side!==ss&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qc&&(n.blendSrc=this.blendSrc),this.blendDst!==th&&(n.blendDst=this.blendDst),this.blendEquation!==Ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ar&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ar&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ar&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Bi=class extends rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=np,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ze=new D,bo=new mt,oe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ts,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)bo.fromBufferAttribute(this,e),bo.applyMatrix3(t),this.setXY(e,bo.x,bo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=fi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array),r=Ee(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rh&&(t.usage=this.usage),t}};var il=class extends oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var sl=class extends oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ve=class extends oe{constructor(t,e,n){super(new Float32Array(t),e,n)}};var yg=0,Wn=new Ce,Hc=new Fn,mr=new D,Un=new Rn,ha=new Rn,rn=new D,de=class i extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fp(t)?sl:il)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new he().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return Hc.lookAt(t),Hc.updateMatrix(),this.applyMatrix4(Hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ve(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ha.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Un.min,ha.min),Un.expandByPoint(rn),rn.addVectors(Un.max,ha.max),Un.expandByPoint(rn)):(Un.expandByPoint(ha.min),Un.expandByPoint(ha.max))}Un.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)rn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(rn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)rn.fromBufferAttribute(a,c),l&&(mr.fromBufferAttribute(t,c),rn.add(mr)),s=Math.max(s,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new oe(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let E=0;E<a;E++)c[E]=new D,h[E]=new D;let d=new D,u=new D,f=new D,g=new mt,_=new mt,m=new mt,p=new D,S=new D;function v(E,F,K){d.fromArray(s,E*3),u.fromArray(s,F*3),f.fromArray(s,K*3),g.fromArray(o,E*2),_.fromArray(o,F*2),m.fromArray(o,K*2),u.sub(d),f.sub(d),_.sub(g),m.sub(g);let $=1/(_.x*m.y-m.x*_.y);isFinite($)&&(p.copy(u).multiplyScalar(m.y).addScaledVector(f,-_.y).multiplyScalar($),S.copy(f).multiplyScalar(_.x).addScaledVector(u,-m.x).multiplyScalar($),c[E].add(p),c[F].add(p),c[K].add(p),h[E].add(S),h[F].add(S),h[K].add(S))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let E=0,F=b.length;E<F;++E){let K=b[E],$=K.start,L=K.count;for(let O=$,q=$+L;O<q;O+=3)v(n[O+0],n[O+1],n[O+2])}let C=new D,A=new D,P=new D,Z=new D;function M(E){P.fromArray(r,E*3),Z.copy(P);let F=c[E];C.copy(F),C.sub(P.multiplyScalar(P.dot(F))).normalize(),A.crossVectors(Z,F);let $=A.dot(h[E])<0?-1:1;l[E*4]=C.x,l[E*4+1]=C.y,l[E*4+2]=C.z,l[E*4+3]=$}for(let E=0,F=b.length;E<F;++E){let K=b[E],$=K.start,L=K.count;for(let O=$,q=$+L;O<q;O+=3)M(n[O+0]),M(n[O+1]),M(n[O+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new oe(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pf=new Ce,Ss=new Ls,Mo=new On,mf=new D,gr=new D,xr=new D,_r=new D,Gc=new D,So=new D,wo=new mt,Eo=new mt,To=new mt,gf=new D,xf=new D,_f=new D,Ao=new D,Ro=new D,De=class extends Fn{constructor(t=new de,e=new Bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){So.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Gc.fromBufferAttribute(d,t),o?So.addScaledVector(Gc,h):So.addScaledVector(Gc.sub(e),h))}e.add(So)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(r),Ss.copy(t.ray).recast(t.near),!(Mo.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(Mo,mf)===null||Ss.origin.distanceToSquared(mf)>(t.far-t.near)**2))&&(pf.copy(r).invert(),Ss.copy(t.ray).applyMatrix4(pf),!(n.boundingBox!==null&&Ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ss)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=S,C=v;b<C;b+=3){let A=a.getX(b),P=a.getX(b+1),Z=a.getX(b+2);s=Co(this,p,t,n,c,h,d,A,P,Z),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let S=a.getX(m),v=a.getX(m+1),b=a.getX(m+2);s=Co(this,o,t,n,c,h,d,S,v,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=S,C=v;b<C;b+=3){let A=b,P=b+1,Z=b+2;s=Co(this,p,t,n,c,h,d,A,P,Z),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let S=m,v=m+1,b=m+2;s=Co(this,o,t,n,c,h,d,S,v,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function bg(i,t,e,n,s,r,o,a){let l;if(t.side===cn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ss,a),l===null)return null;Ro.copy(a),Ro.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ro);return c<e.near||c>e.far?null:{distance:c,point:Ro.clone(),object:i}}function Co(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,gr),i.getVertexPosition(l,xr),i.getVertexPosition(c,_r);let h=bg(i,t,e,n,gr,xr,_r,Ao);if(h){s&&(wo.fromBufferAttribute(s,a),Eo.fromBufferAttribute(s,l),To.fromBufferAttribute(s,c),h.uv=Sr.getInterpolation(Ao,gr,xr,_r,wo,Eo,To,new mt)),r&&(wo.fromBufferAttribute(r,a),Eo.fromBufferAttribute(r,l),To.fromBufferAttribute(r,c),h.uv1=Sr.getInterpolation(Ao,gr,xr,_r,wo,Eo,To,new mt),h.uv2=h.uv1),o&&(gf.fromBufferAttribute(o,a),xf.fromBufferAttribute(o,l),_f.fromBufferAttribute(o,c),h.normal=Sr.getInterpolation(Ao,gr,xr,_r,gf,xf,_f,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};Sr.getNormal(gr,xr,_r,d.normal),h.face=d}return h}var an=class i extends de{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(d,2));function g(_,m,p,S,v,b,C,A,P,Z,M){let E=b/P,F=C/Z,K=b/2,$=C/2,L=A/2,O=P+1,q=Z+1,J=0,j=0,G=new D;for(let ct=0;ct<q;ct++){let ht=ct*F-$;for(let Et=0;Et<O;Et++){let Q=Et*E-K;G[_]=Q*S,G[m]=ht*v,G[p]=L,c.push(G.x,G.y,G.z),G[_]=0,G[m]=0,G[p]=A>0?1:-1,h.push(G.x,G.y,G.z),d.push(Et/P),d.push(1-ct/Z),J+=1}}for(let ct=0;ct<Z;ct++)for(let ht=0;ht<P;ht++){let Et=u+ht+O*ct,Q=u+ht+O*(ct+1),st=u+(ht+1)+O*(ct+1),yt=u+(ht+1)+O*ct;l.push(Et,Q,yt),l.push(Q,st,yt),j+=6}a.addGroup(f,j,M),f+=j,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Dr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Mn(i){let t={};for(let e=0;e<i.length;e++){let n=Dr(i[e]);for(let s in n)t[s]=n[s]}return t}function Mg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function mp(i){return i.getRenderTarget()===null?i.outputColorSpace:Te.workingColorSpace}var wl={clone:Dr,merge:Mn},Sg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qe=class extends rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sg,this.fragmentShader=wg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Dr(t.uniforms),this.uniformsGroups=Mg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},rl=class extends Fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=Ni}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Sn=class extends rl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ba*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ba*2*Math.atan(Math.tan(fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},vr=-90,yr=1,hh=class extends Fn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(vr,yr,t,e);s.layers=this.layers,this.add(s);let r=new Sn(vr,yr,t,e);r.layers=this.layers,this.add(r);let o=new Sn(vr,yr,t,e);o.layers=this.layers,this.add(o);let a=new Sn(vr,yr,t,e);a.layers=this.layers,this.add(a);let l=new Sn(vr,yr,t,e);l.layers=this.layers,this.add(l);let c=new Sn(vr,yr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},al=class extends Nn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Pr,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},uh=class extends Fi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(ma("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Ps?je:Xn),this.texture=new al(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:An}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new an(5,5,5),r=new qe({name:"CubemapFromEquirect",uniforms:Dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:es});r.uniforms.tEquirect.value=e;let o=new De(s,r),a=e.minFilter;return e.minFilter===va&&(e.minFilter=An),new hh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Vc=new D,Eg=new D,Tg=new he,ni=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Vc.subVectors(n,e).cross(Eg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Vc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Tg.getNormalMatrix(t),s=this.coplanarPoint(Vc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ws=new On,Po=new D,ol=class{constructor(t=new ni,e=new ni,n=new ni,s=new ni,r=new ni,o=new ni){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ni){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],S=s[13],v=s[14],b=s[15];if(n[0].setComponents(l-r,u-c,m-f,b-p).normalize(),n[1].setComponents(l+r,u+c,m+f,b+p).normalize(),n[2].setComponents(l+o,u+h,m+g,b+S).normalize(),n[3].setComponents(l-o,u-h,m-g,b-S).normalize(),n[4].setComponents(l-a,u-d,m-_,b-v).normalize(),e===Ni)n[5].setComponents(l+a,u+d,m+_,b+v).normalize();else if(e===Zo)n[5].setComponents(a,d,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(t){return ws.center.set(0,0,0),ws.radius=.7071067811865476,ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Po.x=s.normal.x>0?t.max.x:t.min.x,Po.y=s.normal.y>0?t.max.y:t.min.y,Po.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Po)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function gp(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ag(i,t){let e=t.isWebGL2,n=new WeakMap;function s(c,h){let d=c.array,u=c.usage,f=d.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,d,u),c.onUploadCallback();let _;if(d instanceof Float32Array)_=i.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)_=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=i.SHORT;else if(d instanceof Uint32Array)_=i.UNSIGNED_INT;else if(d instanceof Int32Array)_=i.INT;else if(d instanceof Int8Array)_=i.BYTE;else if(d instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,d){let u=h.array,f=h._updateRange,g=h.updateRanges;if(i.bindBuffer(d,c),f.count===-1&&g.length===0&&i.bufferSubData(d,0,u),g.length!==0){for(let _=0,m=g.length;_<m;_++){let p=g[_];e?i.bufferSubData(d,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count):i.bufferSubData(d,p.start*u.BYTES_PER_ELEMENT,u.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(e?i.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count):i.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let u=n.get(c);(!u||u.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let d=n.get(c);if(d===void 0)n.set(c,s(c,h));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,c,h),d.version=c.version}}return{get:o,remove:a,update:l}}var dh=class i extends de{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let S=p*u-o;for(let v=0;v<c;v++){let b=v*d-r;g.push(b,-S,0),_.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let v=S+c*p,b=S+c*(p+1),C=S+1+c*(p+1),A=S+1+c*p;f.push(v,b,A),f.push(b,C,A)}this.setIndex(f),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(_,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Rg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cg=`#ifdef USE_ALPHAHASH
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
#endif`,Pg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ig=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ug=`#ifdef USE_AOMAP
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
#endif`,Ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Og=`#ifdef USE_BATCHING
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
#endif`,Fg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Bg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hg=`#ifdef USE_IRIDESCENCE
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
#endif`,Gg=`#ifdef USE_BUMPMAP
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
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$g=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,jg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Jg=`#define PI 3.141592653589793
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
} // validated`,Kg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qg=`vec3 transformedNormal = objectNormal;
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
#endif`,tx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ex=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ix=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sx="gl_FragColor = linearToOutputTexel( gl_FragColor );",rx=`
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
}`,ax=`#ifdef USE_ENVMAP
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
#endif`,ox=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lx=`#ifdef USE_ENVMAP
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
#endif`,cx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hx=`#ifdef USE_ENVMAP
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
#endif`,ux=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,px=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mx=`#ifdef USE_GRADIENTMAP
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
}`,gx=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,xx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_x=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yx=`uniform bool receiveShadow;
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
#endif`,bx=`#ifdef USE_ENVMAP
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
#endif`,Mx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tx=`PhysicalMaterial material;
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
#endif`,Ax=`struct PhysicalMaterial {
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
}`,Rx=`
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
#endif`,Cx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Px=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ix=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Ux=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Nx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ox=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bx=`#if defined( USE_POINTS_UV )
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
#endif`,zx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hx=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gx=`#ifdef USE_MORPHNORMALS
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
#endif`,Vx=`#ifdef USE_MORPHTARGETS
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
#endif`,Wx=`#ifdef USE_MORPHTARGETS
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
#endif`,Xx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jx=`#ifdef USE_NORMALMAP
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
#endif`,Jx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,e_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,n_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,i_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,s_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,r_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,l_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,c_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,d_=`float getShadowMask() {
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
}`,f_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,p_=`#ifdef USE_SKINNING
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
#endif`,m_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,g_=`#ifdef USE_SKINNING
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
#endif`,x_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,__=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b_=`#ifdef USE_TRANSMISSION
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
#endif`,M_=`#ifdef USE_TRANSMISSION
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
#endif`,S_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,A_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,R_=`uniform sampler2D t2D;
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
}`,C_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,L_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D_=`#include <common>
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
}`,U_=`#if DEPTH_PACKING == 3200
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
}`,N_=`#define DISTANCE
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
}`,O_=`#define DISTANCE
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
}`,F_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,B_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z_=`uniform float scale;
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
}`,k_=`uniform vec3 diffuse;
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
}`,H_=`#include <common>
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
}`,G_=`uniform vec3 diffuse;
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
}`,V_=`#define LAMBERT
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
}`,W_=`#define LAMBERT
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
}`,X_=`#define MATCAP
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
}`,q_=`#define MATCAP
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
}`,Y_=`#define NORMAL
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
}`,$_=`#define NORMAL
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
}`,Z_=`#define PHONG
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
}`,j_=`#define PHONG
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
}`,J_=`#define STANDARD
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
}`,K_=`#define STANDARD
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
}`,Q_=`#define TOON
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
}`,tv=`#define TOON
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
}`,ev=`uniform float size;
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
}`,nv=`uniform vec3 diffuse;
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
}`,iv=`#include <common>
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
}`,sv=`uniform vec3 color;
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
}`,rv=`uniform float rotation;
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
}`,av=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:Rg,alphahash_pars_fragment:Cg,alphamap_fragment:Pg,alphamap_pars_fragment:Lg,alphatest_fragment:Ig,alphatest_pars_fragment:Dg,aomap_fragment:Ug,aomap_pars_fragment:Ng,batching_pars_vertex:Og,batching_vertex:Fg,begin_vertex:Bg,beginnormal_vertex:zg,bsdfs:kg,iridescence_fragment:Hg,bumpmap_pars_fragment:Gg,clipping_planes_fragment:Vg,clipping_planes_pars_fragment:Wg,clipping_planes_pars_vertex:Xg,clipping_planes_vertex:qg,color_fragment:Yg,color_pars_fragment:$g,color_pars_vertex:Zg,color_vertex:jg,common:Jg,cube_uv_reflection_fragment:Kg,defaultnormal_vertex:Qg,displacementmap_pars_vertex:tx,displacementmap_vertex:ex,emissivemap_fragment:nx,emissivemap_pars_fragment:ix,colorspace_fragment:sx,colorspace_pars_fragment:rx,envmap_fragment:ax,envmap_common_pars_fragment:ox,envmap_pars_fragment:lx,envmap_pars_vertex:cx,envmap_physical_pars_fragment:bx,envmap_vertex:hx,fog_vertex:ux,fog_pars_vertex:dx,fog_fragment:fx,fog_pars_fragment:px,gradientmap_pars_fragment:mx,lightmap_fragment:gx,lightmap_pars_fragment:xx,lights_lambert_fragment:_x,lights_lambert_pars_fragment:vx,lights_pars_begin:yx,lights_toon_fragment:Mx,lights_toon_pars_fragment:Sx,lights_phong_fragment:wx,lights_phong_pars_fragment:Ex,lights_physical_fragment:Tx,lights_physical_pars_fragment:Ax,lights_fragment_begin:Rx,lights_fragment_maps:Cx,lights_fragment_end:Px,logdepthbuf_fragment:Lx,logdepthbuf_pars_fragment:Ix,logdepthbuf_pars_vertex:Dx,logdepthbuf_vertex:Ux,map_fragment:Nx,map_pars_fragment:Ox,map_particle_fragment:Fx,map_particle_pars_fragment:Bx,metalnessmap_fragment:zx,metalnessmap_pars_fragment:kx,morphcolor_vertex:Hx,morphnormal_vertex:Gx,morphtarget_pars_vertex:Vx,morphtarget_vertex:Wx,normal_fragment_begin:Xx,normal_fragment_maps:qx,normal_pars_fragment:Yx,normal_pars_vertex:$x,normal_vertex:Zx,normalmap_pars_fragment:jx,clearcoat_normal_fragment_begin:Jx,clearcoat_normal_fragment_maps:Kx,clearcoat_pars_fragment:Qx,iridescence_pars_fragment:t_,opaque_fragment:e_,packing:n_,premultiplied_alpha_fragment:i_,project_vertex:s_,dithering_fragment:r_,dithering_pars_fragment:a_,roughnessmap_fragment:o_,roughnessmap_pars_fragment:l_,shadowmap_pars_fragment:c_,shadowmap_pars_vertex:h_,shadowmap_vertex:u_,shadowmask_pars_fragment:d_,skinbase_vertex:f_,skinning_pars_vertex:p_,skinning_vertex:m_,skinnormal_vertex:g_,specularmap_fragment:x_,specularmap_pars_fragment:__,tonemapping_fragment:v_,tonemapping_pars_fragment:y_,transmission_fragment:b_,transmission_pars_fragment:M_,uv_pars_fragment:S_,uv_pars_vertex:w_,uv_vertex:E_,worldpos_vertex:T_,background_vert:A_,background_frag:R_,backgroundCube_vert:C_,backgroundCube_frag:P_,cube_vert:L_,cube_frag:I_,depth_vert:D_,depth_frag:U_,distanceRGBA_vert:N_,distanceRGBA_frag:O_,equirect_vert:F_,equirect_frag:B_,linedashed_vert:z_,linedashed_frag:k_,meshbasic_vert:H_,meshbasic_frag:G_,meshlambert_vert:V_,meshlambert_frag:W_,meshmatcap_vert:X_,meshmatcap_frag:q_,meshnormal_vert:Y_,meshnormal_frag:$_,meshphong_vert:Z_,meshphong_frag:j_,meshphysical_vert:J_,meshphysical_frag:K_,meshtoon_vert:Q_,meshtoon_frag:tv,points_vert:ev,points_frag:nv,shadow_vert:iv,shadow_frag:sv,sprite_vert:rv,sprite_frag:av},Rt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},wn={basic:{uniforms:Mn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:Mn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:Mn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:Mn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:Mn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:Mn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:Mn([Rt.points,Rt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:Mn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:Mn([Rt.common,Rt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:Mn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:Mn([Rt.sprite,Rt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:Mn([Rt.common,Rt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:Mn([Rt.lights,Rt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};wn.physical={uniforms:Mn([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Lo={r:0,b:0,g:0};function ov(i,t,e,n,s,r,o){let a=new Ft(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function g(m,p){let S=!1,v=p.isScene===!0?p.background:null;v&&v.isTexture&&(v=(p.backgroundBlurriness>0?e:t).get(v)),v===null?_(a,l):v&&v.isColor&&(_(v,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),v&&(v.isCubeTexture||v.mapping===bl)?(h===void 0&&(h=new De(new an(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:Dr(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=Te.getTransfer(v.colorSpace)!==Ie,(d!==v||u!==v.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=v,u=v.version,f=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new De(new dh(2,2),new qe({name:"BackgroundMaterial",uniforms:Dr(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=Te.getTransfer(v.colorSpace)!==Ie,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||u!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function _(m,p){m.getRGB(Lo,mp(i)),n.buffers.color.setClear(Lo.r,Lo.g,Lo.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),l=p,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,_(a,l)},render:g}}function lv(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=m(null),c=l,h=!1;function d(L,O,q,J,j){let G=!1;if(o){let ct=_(J,q,O);c!==ct&&(c=ct,f(c.object)),G=p(L,J,q,j),G&&S(L,J,q,j)}else{let ct=O.wireframe===!0;(c.geometry!==J.id||c.program!==q.id||c.wireframe!==ct)&&(c.geometry=J.id,c.program=q.id,c.wireframe=ct,G=!0)}j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),(G||h)&&(h=!1,Z(L,O,q,J),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function u(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function f(L){return n.isWebGL2?i.bindVertexArray(L):r.bindVertexArrayOES(L)}function g(L){return n.isWebGL2?i.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function _(L,O,q){let J=q.wireframe===!0,j=a[L.id];j===void 0&&(j={},a[L.id]=j);let G=j[O.id];G===void 0&&(G={},j[O.id]=G);let ct=G[J];return ct===void 0&&(ct=m(u()),G[J]=ct),ct}function m(L){let O=[],q=[],J=[];for(let j=0;j<s;j++)O[j]=0,q[j]=0,J[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:q,attributeDivisors:J,object:L,attributes:{},index:null}}function p(L,O,q,J){let j=c.attributes,G=O.attributes,ct=0,ht=q.getAttributes();for(let Et in ht)if(ht[Et].location>=0){let st=j[Et],yt=G[Et];if(yt===void 0&&(Et==="instanceMatrix"&&L.instanceMatrix&&(yt=L.instanceMatrix),Et==="instanceColor"&&L.instanceColor&&(yt=L.instanceColor)),st===void 0||st.attribute!==yt||yt&&st.data!==yt.data)return!0;ct++}return c.attributesNum!==ct||c.index!==J}function S(L,O,q,J){let j={},G=O.attributes,ct=0,ht=q.getAttributes();for(let Et in ht)if(ht[Et].location>=0){let st=G[Et];st===void 0&&(Et==="instanceMatrix"&&L.instanceMatrix&&(st=L.instanceMatrix),Et==="instanceColor"&&L.instanceColor&&(st=L.instanceColor));let yt={};yt.attribute=st,st&&st.data&&(yt.data=st.data),j[Et]=yt,ct++}c.attributes=j,c.attributesNum=ct,c.index=J}function v(){let L=c.newAttributes;for(let O=0,q=L.length;O<q;O++)L[O]=0}function b(L){C(L,0)}function C(L,O){let q=c.newAttributes,J=c.enabledAttributes,j=c.attributeDivisors;q[L]=1,J[L]===0&&(i.enableVertexAttribArray(L),J[L]=1),j[L]!==O&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,O),j[L]=O)}function A(){let L=c.newAttributes,O=c.enabledAttributes;for(let q=0,J=O.length;q<J;q++)O[q]!==L[q]&&(i.disableVertexAttribArray(q),O[q]=0)}function P(L,O,q,J,j,G,ct){ct===!0?i.vertexAttribIPointer(L,O,q,j,G):i.vertexAttribPointer(L,O,q,J,j,G)}function Z(L,O,q,J){if(n.isWebGL2===!1&&(L.isInstancedMesh||J.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();let j=J.attributes,G=q.getAttributes(),ct=O.defaultAttributeValues;for(let ht in G){let Et=G[ht];if(Et.location>=0){let Q=j[ht];if(Q===void 0&&(ht==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),ht==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),Q!==void 0){let st=Q.normalized,yt=Q.itemSize,Ut=e.get(Q);if(Ut===void 0)continue;let Ct=Ut.buffer,kt=Ut.type,qt=Ut.bytesPerElement,Ht=n.isWebGL2===!0&&(kt===i.INT||kt===i.UNSIGNED_INT||Q.gpuType===sp);if(Q.isInterleavedBufferAttribute){let Zt=Q.data,U=Zt.stride,Mt=Q.offset;if(Zt.isInstancedInterleavedBuffer){for(let at=0;at<Et.locationSize;at++)C(Et.location+at,Zt.meshPerAttribute);L.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=Zt.meshPerAttribute*Zt.count)}else for(let at=0;at<Et.locationSize;at++)b(Et.location+at);i.bindBuffer(i.ARRAY_BUFFER,Ct);for(let at=0;at<Et.locationSize;at++)P(Et.location+at,yt/Et.locationSize,kt,st,U*qt,(Mt+yt/Et.locationSize*at)*qt,Ht)}else{if(Q.isInstancedBufferAttribute){for(let Zt=0;Zt<Et.locationSize;Zt++)C(Et.location+Zt,Q.meshPerAttribute);L.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Zt=0;Zt<Et.locationSize;Zt++)b(Et.location+Zt);i.bindBuffer(i.ARRAY_BUFFER,Ct);for(let Zt=0;Zt<Et.locationSize;Zt++)P(Et.location+Zt,yt/Et.locationSize,kt,st,yt*qt,yt/Et.locationSize*Zt*qt,Ht)}}else if(ct!==void 0){let st=ct[ht];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(Et.location,st);break;case 3:i.vertexAttrib3fv(Et.location,st);break;case 4:i.vertexAttrib4fv(Et.location,st);break;default:i.vertexAttrib1fv(Et.location,st)}}}}A()}function M(){K();for(let L in a){let O=a[L];for(let q in O){let J=O[q];for(let j in J)g(J[j].object),delete J[j];delete O[q]}delete a[L]}}function E(L){if(a[L.id]===void 0)return;let O=a[L.id];for(let q in O){let J=O[q];for(let j in J)g(J[j].object),delete J[j];delete O[q]}delete a[L.id]}function F(L){for(let O in a){let q=a[O];if(q[L.id]===void 0)continue;let J=q[L.id];for(let j in J)g(J[j].object),delete J[j];delete q[L.id]}}function K(){$(),h=!0,c!==l&&(c=l,f(c.object))}function $(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:K,resetDefaultState:$,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfProgram:F,initAttributes:v,enableAttribute:b,disableUnusedAttributes:A}}function cv(i,t,e,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,d){i.drawArrays(r,h,d),e.update(d,r,1)}function l(h,d,u){if(u===0)return;let f,g;if(s)f=i,g="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,h,d,u),e.update(d,r,u)}function c(h,d,u){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<u;g++)this.render(h[g],d[g]);else{f.multiDrawArraysWEBGL(r,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=d[_];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function hv(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=u>0,b=o||t.has("OES_texture_float"),C=v&&b,A=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:u,maxTextureSize:f,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:S,vertexTextures:v,floatFragmentTextures:b,floatVertexTextures:C,maxSamples:A}}function uv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ni,a=new he,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let S=r?0:n,v=S*4,b=p.clippingState||null;l.value=b,b=h(g,u,v,f);for(let C=0;C!==v;++C)b[C]=e[C];p.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,b=f;v!==_;++v,b+=4)o.copy(d[v]).applyMatrix4(S,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function dv(i){let t=new WeakMap;function e(o,a){return a===eh?o.mapping=Pr:a===nh&&(o.mapping=Lr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===eh||a===nh)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new uh(l.height/2);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var fh=class extends rl{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wr=4,vf=[.125,.215,.35,.446,.526,.582],As=20,Wc=new fh,yf=new Ft,Xc=null,qc=0,Yc=0,Es=(1+Math.sqrt(5))/2,br=1/Es,bf=[new D(1,1,1),new D(-1,1,1),new D(1,1,-1),new D(-1,1,-1),new D(0,Es,br),new D(0,Es,-br),new D(br,0,Es),new D(-br,0,Es),new D(Es,br,0),new D(-Es,br,0)],ll=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Xc=this._renderer.getRenderTarget(),qc=this._renderer.getActiveCubeFace(),Yc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xc,qc,Yc),t.scissorTest=!1,Io(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Pr||t.mapping===Lr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xc=this._renderer.getRenderTarget(),qc=this._renderer.getActiveCubeFace(),Yc=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:ya,format:si,colorSpace:Oi,depthBuffer:!1},s=Mf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fv(r)),this._blurMaterial=pv(r,t,e)}return s}_compileMaterial(t){let e=new De(this._lodPlanes[0],t);this._renderer.compile(e,Wc)}_sceneToCubeUV(t,e,n,s){let a=new Sn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(yf),h.toneMapping=ns,h.autoClear=!1;let f=new Bi({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),g=new De(new an,f),_=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(yf),_=!0);for(let p=0;p<6;p++){let S=p%3;S===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):S===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;Io(s,S*v,p>2?v:0,v,v),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Pr||t.mapping===Lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new De(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Io(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Wc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=bf[(s-1)%bf.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new De(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*As-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):As;m>As&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${As}`);let p=[],S=0;for(let P=0;P<As;++P){let Z=P/_,M=Math.exp(-Z*Z/2);p.push(M),P===0?S+=M:P<m&&(S+=2*M)}for(let P=0;P<p.length;P++)p[P]=p[P]/S;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-n;let b=this._sizeLods[s],C=3*b*(s>v-wr?s-v+wr:0),A=4*(this._cubeSize-b);Io(e,C,A,3*b,2*b),l.setRenderTarget(e),l.render(d,Wc)}};function fv(i){let t=[],e=[],n=[],s=i,r=i-wr+1+vf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-wr?l=vf[o-i+wr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,_=3,m=2,p=1,S=new Float32Array(_*g*f),v=new Float32Array(m*g*f),b=new Float32Array(p*g*f);for(let A=0;A<f;A++){let P=A%3*2/3-1,Z=A>2?0:-1,M=[P,Z,0,P+2/3,Z,0,P+2/3,Z+1,0,P,Z,0,P+2/3,Z+1,0,P,Z+1,0];S.set(M,_*g*A),v.set(u,m*g*A);let E=[A,A,A,A,A,A];b.set(E,p*g*A)}let C=new de;C.setAttribute("position",new oe(S,_)),C.setAttribute("uv",new oe(v,m)),C.setAttribute("faceIndex",new oe(b,p)),t.push(C),s>wr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Mf(i,t,e){let n=new Fi(i,t,e);return n.texture.mapping=bl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Io(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function pv(i,t,e){let n=new Float32Array(As),s=new D(0,1,0);return new qe({name:"SphericalGaussianBlur",defines:{n:As,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jh(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function Sf(){return new qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jh(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function wf(){return new qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function jh(){return`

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
	`}function mv(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===eh||l===nh,h=l===Pr||l===Lr;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=t.get(a);return e===null&&(e=new ll(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),t.set(a,d),d.texture}else{if(t.has(a))return t.get(a).texture;{let d=a.image;if(c&&d&&d.height>0||h&&d&&s(d)){e===null&&(e=new ll(i));let u=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,u),a.addEventListener("dispose",r),u.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function gv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function xv(i,t,e,n){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let _=u.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let g in u)t.update(u[g],i.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],i.ARRAY_BUFFER)}}function c(d){let u=[],f=d.index,g=d.attributes.position,_=0;if(f!==null){let S=f.array;_=f.version;for(let v=0,b=S.length;v<b;v+=3){let C=S[v+0],A=S[v+1],P=S[v+2];u.push(C,A,A,P,P,C)}}else if(g!==void 0){let S=g.array;_=g.version;for(let v=0,b=S.length/3-1;v<b;v+=3){let C=v+0,A=v+1,P=v+2;u.push(C,A,A,P,P,C)}}else return;let m=new(fp(u)?sl:il)(u,1);m.version=_;let p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function _v(i,t,e,n){let s=n.isWebGL2,r;function o(f){r=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function h(f,g){i.drawElements(r,g,a,f*l),e.update(g,r,1)}function d(f,g,_){if(_===0)return;let m,p;if(s)m=i,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,f*l,_),e.update(g,r,_)}function u(f,g,_){if(_===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<_;p++)this.render(f[p]/l,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,f,0,_);let p=0;for(let S=0;S<_;S++)p+=g[S];e.update(p,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=d,this.renderMultiDraw=u}function vv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function yv(i,t){return i[0]-t[0]}function bv(i,t){return Math.abs(t[1])-Math.abs(i[1])}function Mv(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new Re,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,d){let u=c.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0,_=r.get(h);if(_===void 0||_.count!==g){let L=function(){K.dispose(),r.delete(h),h.removeEventListener("dispose",L)};_!==void 0&&_.texture.dispose();let S=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,C=h.morphAttributes.position||[],A=h.morphAttributes.normal||[],P=h.morphAttributes.color||[],Z=0;S===!0&&(Z=1),v===!0&&(Z=2),b===!0&&(Z=3);let M=h.attributes.position.count*Z,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let F=new Float32Array(M*E*4*g),K=new tl(F,M,E,g);K.type=ts,K.needsUpdate=!0;let $=Z*4;for(let O=0;O<g;O++){let q=C[O],J=A[O],j=P[O],G=M*E*4*O;for(let ct=0;ct<q.count;ct++){let ht=ct*$;S===!0&&(o.fromBufferAttribute(q,ct),F[G+ht+0]=o.x,F[G+ht+1]=o.y,F[G+ht+2]=o.z,F[G+ht+3]=0),v===!0&&(o.fromBufferAttribute(J,ct),F[G+ht+4]=o.x,F[G+ht+5]=o.y,F[G+ht+6]=o.z,F[G+ht+7]=0),b===!0&&(o.fromBufferAttribute(j,ct),F[G+ht+8]=o.x,F[G+ht+9]=o.y,F[G+ht+10]=o.z,F[G+ht+11]=j.itemSize===4?o.w:1)}}_={count:g,texture:K,size:new mt(M,E)},r.set(h,_),h.addEventListener("dispose",L)}let m=0;for(let S=0;S<u.length;S++)m+=u[S];let p=h.morphTargetsRelative?1:1-m;d.getUniforms().setValue(i,"morphTargetBaseInfluence",p),d.getUniforms().setValue(i,"morphTargetInfluences",u),d.getUniforms().setValue(i,"morphTargetsTexture",_.texture,e),d.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}else{let f=u===void 0?0:u.length,g=n[h.id];if(g===void 0||g.length!==f){g=[];for(let v=0;v<f;v++)g[v]=[v,0];n[h.id]=g}for(let v=0;v<f;v++){let b=g[v];b[0]=v,b[1]=u[v]}g.sort(bv);for(let v=0;v<8;v++)v<f&&g[v][1]?(a[v][0]=g[v][0],a[v][1]=g[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(yv);let _=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let v=0;v<8;v++){let b=a[v],C=b[0],A=b[1];C!==Number.MAX_SAFE_INTEGER&&A?(_&&h.getAttribute("morphTarget"+v)!==_[C]&&h.setAttribute("morphTarget"+v,_[C]),m&&h.getAttribute("morphNormal"+v)!==m[C]&&h.setAttribute("morphNormal"+v,m[C]),s[v]=A,p+=A):(_&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),m&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}let S=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(i,"morphTargetBaseInfluence",S),d.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function Sv(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var cl=class extends Nn{constructor(t,e,n,s,r,o,a,l,c,h){if(h=h!==void 0?h:Cs,h!==Cs&&h!==Ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Cs&&(n=Qi),n===void 0&&h===Ir&&(n=Rs),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ln,this.minFilter=l!==void 0?l:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},xp=new Nn,_p=new cl(1,1);_p.compareFunction=dp;var vp=new tl,yp=new ch,bp=new al,Ef=[],Tf=[],Af=new Float32Array(16),Rf=new Float32Array(9),Cf=new Float32Array(4);function Fr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ef[s];if(r===void 0&&(r=new Float32Array(s),Ef[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function en(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function El(i,t){let e=Tf[t];e===void 0&&(e=new Int32Array(t),Tf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function wv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2fv(this.addr,t),en(e,t)}}function Tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;i.uniform3fv(this.addr,t),en(e,t)}}function Av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4fv(this.addr,t),en(e,t)}}function Rv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Cf.set(n),i.uniformMatrix2fv(this.addr,!1,Cf),en(e,n)}}function Cv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Rf.set(n),i.uniformMatrix3fv(this.addr,!1,Rf),en(e,n)}}function Pv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Af.set(n),i.uniformMatrix4fv(this.addr,!1,Af),en(e,n)}}function Lv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2iv(this.addr,t),en(e,t)}}function Dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3iv(this.addr,t),en(e,t)}}function Uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4iv(this.addr,t),en(e,t)}}function Nv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2uiv(this.addr,t),en(e,t)}}function Fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3uiv(this.addr,t),en(e,t)}}function Bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4uiv(this.addr,t),en(e,t)}}function zv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?_p:xp;e.setTexture2D(t||r,s)}function kv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||yp,s)}function Hv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||bp,s)}function Gv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||vp,s)}function Vv(i){switch(i){case 5126:return wv;case 35664:return Ev;case 35665:return Tv;case 35666:return Av;case 35674:return Rv;case 35675:return Cv;case 35676:return Pv;case 5124:case 35670:return Lv;case 35667:case 35671:return Iv;case 35668:case 35672:return Dv;case 35669:case 35673:return Uv;case 5125:return Nv;case 36294:return Ov;case 36295:return Fv;case 36296:return Bv;case 35678:case 36198:case 36298:case 36306:case 35682:return zv;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return Gv}}function Wv(i,t){i.uniform1fv(this.addr,t)}function Xv(i,t){let e=Fr(t,this.size,2);i.uniform2fv(this.addr,e)}function qv(i,t){let e=Fr(t,this.size,3);i.uniform3fv(this.addr,e)}function Yv(i,t){let e=Fr(t,this.size,4);i.uniform4fv(this.addr,e)}function $v(i,t){let e=Fr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Zv(i,t){let e=Fr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function jv(i,t){let e=Fr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Jv(i,t){i.uniform1iv(this.addr,t)}function Kv(i,t){i.uniform2iv(this.addr,t)}function Qv(i,t){i.uniform3iv(this.addr,t)}function ty(i,t){i.uniform4iv(this.addr,t)}function ey(i,t){i.uniform1uiv(this.addr,t)}function ny(i,t){i.uniform2uiv(this.addr,t)}function iy(i,t){i.uniform3uiv(this.addr,t)}function sy(i,t){i.uniform4uiv(this.addr,t)}function ry(i,t,e){let n=this.cache,s=t.length,r=El(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||xp,r[o])}function ay(i,t,e){let n=this.cache,s=t.length,r=El(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||yp,r[o])}function oy(i,t,e){let n=this.cache,s=t.length,r=El(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||bp,r[o])}function ly(i,t,e){let n=this.cache,s=t.length,r=El(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||vp,r[o])}function cy(i){switch(i){case 5126:return Wv;case 35664:return Xv;case 35665:return qv;case 35666:return Yv;case 35674:return $v;case 35675:return Zv;case 35676:return jv;case 5124:case 35670:return Jv;case 35667:case 35671:return Kv;case 35668:case 35672:return Qv;case 35669:case 35673:return ty;case 5125:return ey;case 36294:return ny;case 36295:return iy;case 36296:return sy;case 35678:case 36198:case 36298:case 36306:case 35682:return ry;case 35679:case 36299:case 36307:return ay;case 35680:case 36300:case 36308:case 36293:return oy;case 36289:case 36303:case 36311:case 36292:return ly}}var ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Vv(e.type)}},mh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cy(e.type)}},gh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},$c=/(\w+)(\])?(\[|\.)?/g;function Pf(i,t){i.seq.push(t),i.map[t.id]=t}function hy(i,t,e){let n=i.name,s=n.length;for($c.lastIndex=0;;){let r=$c.exec(n),o=$c.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Pf(e,c===void 0?new ph(a,i,t):new mh(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new gh(a),Pf(e,d)),e=d}}}var Cr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);hy(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Lf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var uy=37297,dy=0;function fy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function py(i){let t=Te.getPrimaries(Te.workingColorSpace),e=Te.getPrimaries(i),n;switch(t===e?n="":t===$o&&e===Yo?n="LinearDisplayP3ToLinearSRGB":t===Yo&&e===$o&&(n="LinearSRGBToLinearDisplayP3"),i){case Oi:case Ml:return[n,"LinearTransferOETF"];case je:case $h:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function If(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+fy(i.getShaderSource(t),o)}else return s}function my(i,t){let e=py(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function gy(i,t){let e;switch(t){case M0:e="Linear";break;case S0:e="Reinhard";break;case w0:e="OptimizedCineon";break;case E0:e="ACESFilmic";break;case A0:e="AgX";break;case T0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function xy(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Er).join(`
`)}function _y(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Er).join(`
`)}function vy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function yy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Er(i){return i!==""}function Df(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Uf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var by=/^[ \t]*#include +<([\w\d./]+)>/gm;function xh(i){return i.replace(by,Sy)}var My=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Sy(i,t){let e=le[t];if(e===void 0){let n=My.get(t);if(n!==void 0)e=le[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return xh(e)}var wy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nf(i){return i.replace(wy,Ey)}function Ey(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Of(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Ty(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ep?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===jm?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ui&&(t="SHADOWMAP_TYPE_VSM"),t}function Ay(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Pr:case Lr:t="ENVMAP_TYPE_CUBE";break;case bl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ry(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Lr:t="ENVMAP_MODE_REFRACTION";break}return t}function Cy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case np:t="ENVMAP_BLENDING_MULTIPLY";break;case y0:t="ENVMAP_BLENDING_MIX";break;case b0:t="ENVMAP_BLENDING_ADD";break}return t}function Py(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Ly(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ty(e),c=Ay(e),h=Ry(e),d=Cy(e),u=Py(e),f=e.isWebGL2?"":xy(e),g=_y(e),_=vy(r),m=s.createProgram(),p,S,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Er).join(`
`),p.length>0&&(p+=`
`),S=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Er).join(`
`),S.length>0&&(S+=`
`)):(p=[Of(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Er).join(`
`),S=[f,Of(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ns?"#define TONE_MAPPING":"",e.toneMapping!==ns?le.tonemapping_pars_fragment:"",e.toneMapping!==ns?gy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,my("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Er).join(`
`)),o=xh(o),o=Df(o,e),o=Uf(o,e),a=xh(a),a=Df(a,e),a=Uf(a,e),o=Nf(o),a=Nf(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,S=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===tf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);let b=v+p+o,C=v+S+a,A=Lf(s,s.VERTEX_SHADER,b),P=Lf(s,s.FRAGMENT_SHADER,C);s.attachShader(m,A),s.attachShader(m,P),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function Z(K){if(i.debug.checkShaderErrors){let $=s.getProgramInfoLog(m).trim(),L=s.getShaderInfoLog(A).trim(),O=s.getShaderInfoLog(P).trim(),q=!0,J=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,A,P);else{let j=If(s,A,"vertex"),G=If(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+$+`
`+j+`
`+G)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(L===""||O==="")&&(J=!1);J&&(K.diagnostics={runnable:q,programLog:$,vertexShader:{log:L,prefix:p},fragmentShader:{log:O,prefix:S}})}s.deleteShader(A),s.deleteShader(P),M=new Cr(s,m),E=yy(s,m)}let M;this.getUniforms=function(){return M===void 0&&Z(this),M};let E;this.getAttributes=function(){return E===void 0&&Z(this),E};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(m,uy)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=P,this}var Iy=0,_h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new vh(t),e.set(t,n)),n}},vh=class{constructor(t){this.id=Iy++,this.code=t,this.usedTimes=0}};function Dy(i,t,e,n,s,r,o){let a=new nl,l=new _h,c=[],h=s.isWebGL2,d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return M===0?"uv":`uv${M}`}function m(M,E,F,K,$){let L=K.fog,O=$.geometry,q=M.isMeshStandardMaterial?K.environment:null,J=(M.isMeshStandardMaterial?e:t).get(M.envMap||q),j=J&&J.mapping===bl?J.image.height:null,G=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let ct=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ht=ct!==void 0?ct.length:0,Et=0;O.morphAttributes.position!==void 0&&(Et=1),O.morphAttributes.normal!==void 0&&(Et=2),O.morphAttributes.color!==void 0&&(Et=3);let Q,st,yt,Ut;if(G){let nn=wn[G];Q=nn.vertexShader,st=nn.fragmentShader}else Q=M.vertexShader,st=M.fragmentShader,l.update(M),yt=l.getVertexShaderID(M),Ut=l.getFragmentShaderID(M);let Ct=i.getRenderTarget(),kt=$.isInstancedMesh===!0,qt=$.isBatchedMesh===!0,Ht=!!M.map,Zt=!!M.matcap,U=!!J,Mt=!!M.aoMap,at=!!M.lightMap,_t=!!M.bumpMap,ot=!!M.normalMap,Vt=!!M.displacementMap,Pt=!!M.emissiveMap,T=!!M.metalnessMap,y=!!M.roughnessMap,W=M.anisotropy>0,xt=M.clearcoat>0,gt=M.iridescence>0,V=M.sheen>0,ft=M.transmission>0,rt=W&&!!M.anisotropyMap,St=xt&&!!M.clearcoatMap,Lt=xt&&!!M.clearcoatNormalMap,Nt=xt&&!!M.clearcoatRoughnessMap,lt=gt&&!!M.iridescenceMap,ae=gt&&!!M.iridescenceThicknessMap,I=V&&!!M.sheenColorMap,pt=V&&!!M.sheenRoughnessMap,vt=!!M.specularMap,dt=!!M.specularColorMap,Dt=!!M.specularIntensityMap,Wt=ft&&!!M.transmissionMap,se=ft&&!!M.thicknessMap,Kt=!!M.gradientMap,wt=!!M.alphaMap,N=M.alphaTest>0,Tt=!!M.alphaHash,At=!!M.extensions,Yt=!!O.attributes.uv1,Xt=!!O.attributes.uv2,pe=!!O.attributes.uv3,me=ns;return M.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(me=i.toneMapping),{isWebGL2:h,shaderID:G,shaderType:M.type,shaderName:M.name,vertexShader:Q,fragmentShader:st,defines:M.defines,customVertexShaderID:yt,customFragmentShaderID:Ut,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:qt,instancing:kt,instancingColor:kt&&$.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:Ct===null?i.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:Oi,map:Ht,matcap:Zt,envMap:U,envMapMode:U&&J.mapping,envMapCubeUVHeight:j,aoMap:Mt,lightMap:at,bumpMap:_t,normalMap:ot,displacementMap:u&&Vt,emissiveMap:Pt,normalMapObjectSpace:ot&&M.normalMapType===z0,normalMapTangentSpace:ot&&M.normalMapType===B0,metalnessMap:T,roughnessMap:y,anisotropy:W,anisotropyMap:rt,clearcoat:xt,clearcoatMap:St,clearcoatNormalMap:Lt,clearcoatRoughnessMap:Nt,iridescence:gt,iridescenceMap:lt,iridescenceThicknessMap:ae,sheen:V,sheenColorMap:I,sheenRoughnessMap:pt,specularMap:vt,specularColorMap:dt,specularIntensityMap:Dt,transmission:ft,transmissionMap:Wt,thicknessMap:se,gradientMap:Kt,opaque:M.transparent===!1&&M.blending===Ar,alphaMap:wt,alphaTest:N,alphaHash:Tt,combine:M.combine,mapUv:Ht&&_(M.map.channel),aoMapUv:Mt&&_(M.aoMap.channel),lightMapUv:at&&_(M.lightMap.channel),bumpMapUv:_t&&_(M.bumpMap.channel),normalMapUv:ot&&_(M.normalMap.channel),displacementMapUv:Vt&&_(M.displacementMap.channel),emissiveMapUv:Pt&&_(M.emissiveMap.channel),metalnessMapUv:T&&_(M.metalnessMap.channel),roughnessMapUv:y&&_(M.roughnessMap.channel),anisotropyMapUv:rt&&_(M.anisotropyMap.channel),clearcoatMapUv:St&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Lt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:lt&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:I&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:pt&&_(M.sheenRoughnessMap.channel),specularMapUv:vt&&_(M.specularMap.channel),specularColorMapUv:dt&&_(M.specularColorMap.channel),specularIntensityMapUv:Dt&&_(M.specularIntensityMap.channel),transmissionMapUv:Wt&&_(M.transmissionMap.channel),thicknessMapUv:se&&_(M.thicknessMap.channel),alphaMapUv:wt&&_(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ot||W),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,vertexUv1s:Yt,vertexUv2s:Xt,vertexUv3s:pe,pointsUvs:$.isPoints===!0&&!!O.attributes.uv&&(Ht||wt),fog:!!L,useFog:M.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:$.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:Et,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Ht&&M.map.isVideoTexture===!0&&Te.getTransfer(M.map.colorSpace)===Ie,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===En,flipSided:M.side===cn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:At&&M.extensions.derivatives===!0,extensionFragDepth:At&&M.extensions.fragDepth===!0,extensionDrawBuffers:At&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:At&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:At&&M.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function p(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let F in M.defines)E.push(F),E.push(M.defines[F]);return M.isRawShaderMaterial===!1&&(S(E,M),v(E,M),E.push(i.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function S(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function v(M,E){a.disableAll(),E.isWebGL2&&a.enable(0),E.supportsVertexTextures&&a.enable(1),E.instancing&&a.enable(2),E.instancingColor&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),M.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.useLegacyLights&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function b(M){let E=g[M.type],F;if(E){let K=wn[E];F=wl.clone(K.uniforms)}else F=M.uniforms;return F}function C(M,E){let F;for(let K=0,$=c.length;K<$;K++){let L=c[K];if(L.cacheKey===E){F=L,++F.usedTimes;break}}return F===void 0&&(F=new Ly(i,E,M,r),c.push(F)),F}function A(M){if(--M.usedTimes===0){let E=c.indexOf(M);c[E]=c[c.length-1],c.pop(),M.destroy()}}function P(M){l.remove(M)}function Z(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:C,releaseProgram:A,releaseShaderCache:P,programs:c,dispose:Z}}function Uy(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function Ny(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ff(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,f,g,_,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=m),t++,p}function a(d,u,f,g,_,m){let p=o(d,u,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,u,f,g,_,m){let p=o(d,u,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||Ny),n.length>1&&n.sort(u||Ff),s.length>1&&s.sort(u||Ff)}function h(){for(let d=t,u=i.length;d<u;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Oy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Bf,i.set(n,[o])):s>=r.length?(o=new Bf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Fy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Ft};break;case"SpotLight":e={position:new D,direction:new D,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function By(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var zy=0;function ky(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Hy(i,t){let e=new Fy,n=By(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new D);let r=new D,o=new Ce,a=new Ce;function l(h,d){let u=0,f=0,g=0;for(let K=0;K<9;K++)s.probe[K].set(0,0,0);let _=0,m=0,p=0,S=0,v=0,b=0,C=0,A=0,P=0,Z=0,M=0;h.sort(ky);let E=d===!0?Math.PI:1;for(let K=0,$=h.length;K<$;K++){let L=h[K],O=L.color,q=L.intensity,J=L.distance,j=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=O.r*q*E,f+=O.g*q*E,g+=O.b*q*E;else if(L.isLightProbe){for(let G=0;G<9;G++)s.probe[G].addScaledVector(L.sh.coefficients[G],q);M++}else if(L.isDirectionalLight){let G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity*E),L.castShadow){let ct=L.shadow,ht=n.get(L);ht.shadowBias=ct.bias,ht.shadowNormalBias=ct.normalBias,ht.shadowRadius=ct.radius,ht.shadowMapSize=ct.mapSize,s.directionalShadow[_]=ht,s.directionalShadowMap[_]=j,s.directionalShadowMatrix[_]=L.shadow.matrix,b++}s.directional[_]=G,_++}else if(L.isSpotLight){let G=e.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(O).multiplyScalar(q*E),G.distance=J,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,s.spot[p]=G;let ct=L.shadow;if(L.map&&(s.spotLightMap[P]=L.map,P++,ct.updateMatrices(L),L.castShadow&&Z++),s.spotLightMatrix[p]=ct.matrix,L.castShadow){let ht=n.get(L);ht.shadowBias=ct.bias,ht.shadowNormalBias=ct.normalBias,ht.shadowRadius=ct.radius,ht.shadowMapSize=ct.mapSize,s.spotShadow[p]=ht,s.spotShadowMap[p]=j,A++}p++}else if(L.isRectAreaLight){let G=e.get(L);G.color.copy(O).multiplyScalar(q),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),s.rectArea[S]=G,S++}else if(L.isPointLight){let G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity*E),G.distance=L.distance,G.decay=L.decay,L.castShadow){let ct=L.shadow,ht=n.get(L);ht.shadowBias=ct.bias,ht.shadowNormalBias=ct.normalBias,ht.shadowRadius=ct.radius,ht.shadowMapSize=ct.mapSize,ht.shadowCameraNear=ct.camera.near,ht.shadowCameraFar=ct.camera.far,s.pointShadow[m]=ht,s.pointShadowMap[m]=j,s.pointShadowMatrix[m]=L.shadow.matrix,C++}s.point[m]=G,m++}else if(L.isHemisphereLight){let G=e.get(L);G.skyColor.copy(L.color).multiplyScalar(q*E),G.groundColor.copy(L.groundColor).multiplyScalar(q*E),s.hemi[v]=G,v++}}S>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Rt.LTC_FLOAT_1,s.rectAreaLTC2=Rt.LTC_FLOAT_2):(s.rectAreaLTC1=Rt.LTC_HALF_1,s.rectAreaLTC2=Rt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Rt.LTC_FLOAT_1,s.rectAreaLTC2=Rt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Rt.LTC_HALF_1,s.rectAreaLTC2=Rt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=u,s.ambient[1]=f,s.ambient[2]=g;let F=s.hash;(F.directionalLength!==_||F.pointLength!==m||F.spotLength!==p||F.rectAreaLength!==S||F.hemiLength!==v||F.numDirectionalShadows!==b||F.numPointShadows!==C||F.numSpotShadows!==A||F.numSpotMaps!==P||F.numLightProbes!==M)&&(s.directional.length=_,s.spot.length=p,s.rectArea.length=S,s.point.length=m,s.hemi.length=v,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=C,s.pointShadowMap.length=C,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=C,s.spotLightMatrix.length=A+P-Z,s.spotLightMap.length=P,s.numSpotLightShadowsWithMaps=Z,s.numLightProbes=M,F.directionalLength=_,F.pointLength=m,F.spotLength=p,F.rectAreaLength=S,F.hemiLength=v,F.numDirectionalShadows=b,F.numPointShadows=C,F.numSpotShadows=A,F.numSpotMaps=P,F.numLightProbes=M,s.version=zy++)}function c(h,d){let u=0,f=0,g=0,_=0,m=0,p=d.matrixWorldInverse;for(let S=0,v=h.length;S<v;S++){let b=h[S];if(b.isDirectionalLight){let C=s.directional[u];C.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(p),u++}else if(b.isSpotLight){let C=s.spot[g];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(p),C.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(p),g++}else if(b.isRectAreaLight){let C=s.rectArea[_];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(p),a.identity(),o.copy(b.matrixWorld),o.premultiply(p),a.extractRotation(o),C.halfWidth.set(b.width*.5,0,0),C.halfHeight.set(0,b.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){let C=s.point[f];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let C=s.hemi[m];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:s}}function zf(i,t){let e=new Hy(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(d){n.push(d)}function a(d){s.push(d)}function l(d){e.setup(n,d)}function c(d){e.setupView(n,d)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Gy(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),l;return a===void 0?(l=new zf(i,t),e.set(r,[l])):o>=a.length?(l=new zf(i,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:n,dispose:s}}var yh=class extends rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=O0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bh=class extends rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Vy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wy=`uniform sampler2D shadow_pass;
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
}`;function Xy(i,t,e){let n=new ol,s=new mt,r=new mt,o=new Re,a=new yh({depthPacking:F0}),l=new bh,c={},h=e.maxTextureSize,d={[ss]:cn,[cn]:ss,[En]:En},u=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:Vy,fragmentShader:Wy}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new de;g.setAttribute("position",new oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new De(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ep;let p=this.type;this.render=function(A,P,Z){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=i.getRenderTarget(),E=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),K=i.state;K.setBlending(es),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let $=p!==Ui&&this.type===Ui,L=p===Ui&&this.type!==Ui;for(let O=0,q=A.length;O<q;O++){let J=A[O],j=J.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let G=j.getFrameExtents();if(s.multiply(G),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,j.mapSize.y=r.y)),j.map===null||$===!0||L===!0){let ht=this.type!==Ui?{minFilter:ln,magFilter:ln}:{};j.map!==null&&j.map.dispose(),j.map=new Fi(s.x,s.y,ht),j.map.texture.name=J.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();let ct=j.getViewportCount();for(let ht=0;ht<ct;ht++){let Et=j.getViewport(ht);o.set(r.x*Et.x,r.y*Et.y,r.x*Et.z,r.y*Et.w),K.viewport(o),j.updateMatrices(J,ht),n=j.getFrustum(),b(P,Z,j.camera,J,this.type)}j.isPointLightShadow!==!0&&this.type===Ui&&S(j,Z),j.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,E,F)};function S(A,P){let Z=t.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Fi(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(P,null,Z,u,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(P,null,Z,f,_,null)}function v(A,P,Z,M){let E=null,F=Z.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(F!==void 0)E=F;else if(E=Z.isPointLight===!0?l:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let K=E.uuid,$=P.uuid,L=c[K];L===void 0&&(L={},c[K]=L);let O=L[$];O===void 0&&(O=E.clone(),L[$]=O,P.addEventListener("dispose",C)),E=O}if(E.visible=P.visible,E.wireframe=P.wireframe,M===Ui?E.side=P.shadowSide!==null?P.shadowSide:P.side:E.side=P.shadowSide!==null?P.shadowSide:d[P.side],E.alphaMap=P.alphaMap,E.alphaTest=P.alphaTest,E.map=P.map,E.clipShadows=P.clipShadows,E.clippingPlanes=P.clippingPlanes,E.clipIntersection=P.clipIntersection,E.displacementMap=P.displacementMap,E.displacementScale=P.displacementScale,E.displacementBias=P.displacementBias,E.wireframeLinewidth=P.wireframeLinewidth,E.linewidth=P.linewidth,Z.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let K=i.properties.get(E);K.light=Z}return E}function b(A,P,Z,M,E){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&E===Ui)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld);let $=t.update(A),L=A.material;if(Array.isArray(L)){let O=$.groups;for(let q=0,J=O.length;q<J;q++){let j=O[q],G=L[j.materialIndex];if(G&&G.visible){let ct=v(A,G,M,E);A.onBeforeShadow(i,A,P,Z,$,ct,j),i.renderBufferDirect(Z,null,$,ct,A,j),A.onAfterShadow(i,A,P,Z,$,ct,j)}}}else if(L.visible){let O=v(A,L,M,E);A.onBeforeShadow(i,A,P,Z,$,O,null),i.renderBufferDirect(Z,null,$,O,A,null),A.onAfterShadow(i,A,P,Z,$,O,null)}}let K=A.children;for(let $=0,L=K.length;$<L;$++)b(K[$],P,Z,M,E)}function C(A){A.target.removeEventListener("dispose",C);for(let Z in c){let M=c[Z],E=A.target.uuid;E in M&&(M[E].dispose(),delete M[E])}}}function qy(i,t,e){let n=e.isWebGL2;function s(){let N=!1,Tt=new Re,At=null,Yt=new Re(0,0,0,0);return{setMask:function(Xt){At!==Xt&&!N&&(i.colorMask(Xt,Xt,Xt,Xt),At=Xt)},setLocked:function(Xt){N=Xt},setClear:function(Xt,pe,me,He,nn){nn===!0&&(Xt*=He,pe*=He,me*=He),Tt.set(Xt,pe,me,He),Yt.equals(Tt)===!1&&(i.clearColor(Xt,pe,me,He),Yt.copy(Tt))},reset:function(){N=!1,At=null,Yt.set(-1,0,0,0)}}}function r(){let N=!1,Tt=null,At=null,Yt=null;return{setTest:function(Xt){Xt?qt(i.DEPTH_TEST):Ht(i.DEPTH_TEST)},setMask:function(Xt){Tt!==Xt&&!N&&(i.depthMask(Xt),Tt=Xt)},setFunc:function(Xt){if(At!==Xt){switch(Xt){case f0:i.depthFunc(i.NEVER);break;case p0:i.depthFunc(i.ALWAYS);break;case m0:i.depthFunc(i.LESS);break;case Vo:i.depthFunc(i.LEQUAL);break;case g0:i.depthFunc(i.EQUAL);break;case x0:i.depthFunc(i.GEQUAL);break;case _0:i.depthFunc(i.GREATER);break;case v0:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=Xt}},setLocked:function(Xt){N=Xt},setClear:function(Xt){Yt!==Xt&&(i.clearDepth(Xt),Yt=Xt)},reset:function(){N=!1,Tt=null,At=null,Yt=null}}}function o(){let N=!1,Tt=null,At=null,Yt=null,Xt=null,pe=null,me=null,He=null,nn=null;return{setTest:function(be){N||(be?qt(i.STENCIL_TEST):Ht(i.STENCIL_TEST))},setMask:function(be){Tt!==be&&!N&&(i.stencilMask(be),Tt=be)},setFunc:function(be,Ke,Cn){(At!==be||Yt!==Ke||Xt!==Cn)&&(i.stencilFunc(be,Ke,Cn),At=be,Yt=Ke,Xt=Cn)},setOp:function(be,Ke,Cn){(pe!==be||me!==Ke||He!==Cn)&&(i.stencilOp(be,Ke,Cn),pe=be,me=Ke,He=Cn)},setLocked:function(be){N=be},setClear:function(be){nn!==be&&(i.clearStencil(be),nn=be)},reset:function(){N=!1,Tt=null,At=null,Yt=null,Xt=null,pe=null,me=null,He=null,nn=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,d=new WeakMap,u={},f={},g=new WeakMap,_=[],m=null,p=!1,S=null,v=null,b=null,C=null,A=null,P=null,Z=null,M=new Ft(0,0,0),E=0,F=!1,K=null,$=null,L=null,O=null,q=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,G=0,ct=i.getParameter(i.VERSION);ct.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(ct)[1]),j=G>=1):ct.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(ct)[1]),j=G>=2);let ht=null,Et={},Q=i.getParameter(i.SCISSOR_BOX),st=i.getParameter(i.VIEWPORT),yt=new Re().fromArray(Q),Ut=new Re().fromArray(st);function Ct(N,Tt,At,Yt){let Xt=new Uint8Array(4),pe=i.createTexture();i.bindTexture(N,pe),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let me=0;me<At;me++)n&&(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)?i.texImage3D(Tt,0,i.RGBA,1,1,Yt,0,i.RGBA,i.UNSIGNED_BYTE,Xt):i.texImage2D(Tt+me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Xt);return pe}let kt={};kt[i.TEXTURE_2D]=Ct(i.TEXTURE_2D,i.TEXTURE_2D,1),kt[i.TEXTURE_CUBE_MAP]=Ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(kt[i.TEXTURE_2D_ARRAY]=Ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),kt[i.TEXTURE_3D]=Ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),qt(i.DEPTH_TEST),l.setFunc(Vo),Pt(!1),T(vd),qt(i.CULL_FACE),ot(es);function qt(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function Ht(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function Zt(N,Tt){return f[N]!==Tt?(i.bindFramebuffer(N,Tt),f[N]=Tt,n&&(N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Tt),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Tt)),!0):!1}function U(N,Tt){let At=_,Yt=!1;if(N)if(At=g.get(Tt),At===void 0&&(At=[],g.set(Tt,At)),N.isWebGLMultipleRenderTargets){let Xt=N.texture;if(At.length!==Xt.length||At[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,me=Xt.length;pe<me;pe++)At[pe]=i.COLOR_ATTACHMENT0+pe;At.length=Xt.length,Yt=!0}}else At[0]!==i.COLOR_ATTACHMENT0&&(At[0]=i.COLOR_ATTACHMENT0,Yt=!0);else At[0]!==i.BACK&&(At[0]=i.BACK,Yt=!0);Yt&&(e.isWebGL2?i.drawBuffers(At):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(At))}function Mt(N){return m!==N?(i.useProgram(N),m=N,!0):!1}let at={[Ts]:i.FUNC_ADD,[Km]:i.FUNC_SUBTRACT,[Qm]:i.FUNC_REVERSE_SUBTRACT};if(n)at[Md]=i.MIN,at[Sd]=i.MAX;else{let N=t.get("EXT_blend_minmax");N!==null&&(at[Md]=N.MIN_EXT,at[Sd]=N.MAX_EXT)}let _t={[t0]:i.ZERO,[e0]:i.ONE,[n0]:i.SRC_COLOR,[Qc]:i.SRC_ALPHA,[l0]:i.SRC_ALPHA_SATURATE,[a0]:i.DST_COLOR,[s0]:i.DST_ALPHA,[i0]:i.ONE_MINUS_SRC_COLOR,[th]:i.ONE_MINUS_SRC_ALPHA,[o0]:i.ONE_MINUS_DST_COLOR,[r0]:i.ONE_MINUS_DST_ALPHA,[c0]:i.CONSTANT_COLOR,[h0]:i.ONE_MINUS_CONSTANT_COLOR,[u0]:i.CONSTANT_ALPHA,[d0]:i.ONE_MINUS_CONSTANT_ALPHA};function ot(N,Tt,At,Yt,Xt,pe,me,He,nn,be){if(N===es){p===!0&&(Ht(i.BLEND),p=!1);return}if(p===!1&&(qt(i.BLEND),p=!0),N!==Jm){if(N!==S||be!==F){if((v!==Ts||A!==Ts)&&(i.blendEquation(i.FUNC_ADD),v=Ts,A=Ts),be)switch(N){case Ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Go:i.blendFunc(i.ONE,i.ONE);break;case yd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Go:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case yd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}b=null,C=null,P=null,Z=null,M.set(0,0,0),E=0,S=N,F=be}return}Xt=Xt||Tt,pe=pe||At,me=me||Yt,(Tt!==v||Xt!==A)&&(i.blendEquationSeparate(at[Tt],at[Xt]),v=Tt,A=Xt),(At!==b||Yt!==C||pe!==P||me!==Z)&&(i.blendFuncSeparate(_t[At],_t[Yt],_t[pe],_t[me]),b=At,C=Yt,P=pe,Z=me),(He.equals(M)===!1||nn!==E)&&(i.blendColor(He.r,He.g,He.b,nn),M.copy(He),E=nn),S=N,F=!1}function Vt(N,Tt){N.side===En?Ht(i.CULL_FACE):qt(i.CULL_FACE);let At=N.side===cn;Tt&&(At=!At),Pt(At),N.blending===Ar&&N.transparent===!1?ot(es):ot(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),l.setFunc(N.depthFunc),l.setTest(N.depthTest),l.setMask(N.depthWrite),a.setMask(N.colorWrite);let Yt=N.stencilWrite;c.setTest(Yt),Yt&&(c.setMask(N.stencilWriteMask),c.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),c.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),W(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?qt(i.SAMPLE_ALPHA_TO_COVERAGE):Ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(N){K!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),K=N)}function T(N){N!==$m?(qt(i.CULL_FACE),N!==$&&(N===vd?i.cullFace(i.BACK):N===Zm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ht(i.CULL_FACE),$=N}function y(N){N!==L&&(j&&i.lineWidth(N),L=N)}function W(N,Tt,At){N?(qt(i.POLYGON_OFFSET_FILL),(O!==Tt||q!==At)&&(i.polygonOffset(Tt,At),O=Tt,q=At)):Ht(i.POLYGON_OFFSET_FILL)}function xt(N){N?qt(i.SCISSOR_TEST):Ht(i.SCISSOR_TEST)}function gt(N){N===void 0&&(N=i.TEXTURE0+J-1),ht!==N&&(i.activeTexture(N),ht=N)}function V(N,Tt,At){At===void 0&&(ht===null?At=i.TEXTURE0+J-1:At=ht);let Yt=Et[At];Yt===void 0&&(Yt={type:void 0,texture:void 0},Et[At]=Yt),(Yt.type!==N||Yt.texture!==Tt)&&(ht!==At&&(i.activeTexture(At),ht=At),i.bindTexture(N,Tt||kt[N]),Yt.type=N,Yt.texture=Tt)}function ft(){let N=Et[ht];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function rt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function St(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Lt(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Nt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ae(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function I(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pt(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function vt(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function dt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(N){yt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),yt.copy(N))}function Wt(N){Ut.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Ut.copy(N))}function se(N,Tt){let At=d.get(Tt);At===void 0&&(At=new WeakMap,d.set(Tt,At));let Yt=At.get(N);Yt===void 0&&(Yt=i.getUniformBlockIndex(Tt,N.name),At.set(N,Yt))}function Kt(N,Tt){let Yt=d.get(Tt).get(N);h.get(Tt)!==Yt&&(i.uniformBlockBinding(Tt,Yt,N.__bindingPointIndex),h.set(Tt,Yt))}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ht=null,Et={},f={},g=new WeakMap,_=[],m=null,p=!1,S=null,v=null,b=null,C=null,A=null,P=null,Z=null,M=new Ft(0,0,0),E=0,F=!1,K=null,$=null,L=null,O=null,q=null,yt.set(0,0,i.canvas.width,i.canvas.height),Ut.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:qt,disable:Ht,bindFramebuffer:Zt,drawBuffers:U,useProgram:Mt,setBlending:ot,setMaterial:Vt,setFlipSided:Pt,setCullFace:T,setLineWidth:y,setPolygonOffset:W,setScissorTest:xt,activeTexture:gt,bindTexture:V,unbindTexture:ft,compressedTexImage2D:rt,compressedTexImage3D:St,texImage2D:vt,texImage3D:dt,updateUBOMapping:se,uniformBlockBinding:Kt,texStorage2D:I,texStorage3D:pt,texSubImage2D:Lt,texSubImage3D:Nt,compressedTexSubImage2D:lt,compressedTexSubImage3D:ae,scissor:Dt,viewport:Wt,reset:wt}}function Yy(i,t,e,n,s,r,o){let a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,y){return f?new OffscreenCanvas(T,y):Jo("canvas")}function _(T,y,W,xt){let gt=1;if((T.width>xt||T.height>xt)&&(gt=xt/Math.max(T.width,T.height)),gt<1||y===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){let V=y?jo:Math.floor,ft=V(gt*T.width),rt=V(gt*T.height);d===void 0&&(d=g(ft,rt));let St=W?g(ft,rt):d;return St.width=ft,St.height=rt,St.getContext("2d").drawImage(T,0,0,ft,rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+ft+"x"+rt+")."),St}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function m(T){return oh(T.width)&&oh(T.height)}function p(T){return a?!1:T.wrapS!==ii||T.wrapT!==ii||T.minFilter!==ln&&T.minFilter!==An}function S(T,y){return T.generateMipmaps&&y&&T.minFilter!==ln&&T.minFilter!==An}function v(T){i.generateMipmap(T)}function b(T,y,W,xt,gt=!1){if(a===!1)return y;if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let V=y;if(y===i.RED&&(W===i.FLOAT&&(V=i.R32F),W===i.HALF_FLOAT&&(V=i.R16F),W===i.UNSIGNED_BYTE&&(V=i.R8)),y===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(V=i.R8UI),W===i.UNSIGNED_SHORT&&(V=i.R16UI),W===i.UNSIGNED_INT&&(V=i.R32UI),W===i.BYTE&&(V=i.R8I),W===i.SHORT&&(V=i.R16I),W===i.INT&&(V=i.R32I)),y===i.RG&&(W===i.FLOAT&&(V=i.RG32F),W===i.HALF_FLOAT&&(V=i.RG16F),W===i.UNSIGNED_BYTE&&(V=i.RG8)),y===i.RGBA){let ft=gt?qo:Te.getTransfer(xt);W===i.FLOAT&&(V=i.RGBA32F),W===i.HALF_FLOAT&&(V=i.RGBA16F),W===i.UNSIGNED_BYTE&&(V=ft===Ie?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(V=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(V=i.RGB5_A1)}return(V===i.R16F||V===i.R32F||V===i.RG16F||V===i.RG32F||V===i.RGBA16F||V===i.RGBA32F)&&t.get("EXT_color_buffer_float"),V}function C(T,y,W){return S(T,W)===!0||T.isFramebufferTexture&&T.minFilter!==ln&&T.minFilter!==An?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function A(T){return T===ln||T===wd||T===yc?i.NEAREST:i.LINEAR}function P(T){let y=T.target;y.removeEventListener("dispose",P),M(y),y.isVideoTexture&&h.delete(y)}function Z(T){let y=T.target;y.removeEventListener("dispose",Z),F(y)}function M(T){let y=n.get(T);if(y.__webglInit===void 0)return;let W=T.source,xt=u.get(W);if(xt){let gt=xt[y.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&E(T),Object.keys(xt).length===0&&u.delete(W)}n.remove(T)}function E(T){let y=n.get(T);i.deleteTexture(y.__webglTexture);let W=T.source,xt=u.get(W);delete xt[y.__cacheKey],o.memory.textures--}function F(T){let y=T.texture,W=n.get(T),xt=n.get(y);if(xt.__webglTexture!==void 0&&(i.deleteTexture(xt.__webglTexture),o.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(W.__webglFramebuffer[gt]))for(let V=0;V<W.__webglFramebuffer[gt].length;V++)i.deleteFramebuffer(W.__webglFramebuffer[gt][V]);else i.deleteFramebuffer(W.__webglFramebuffer[gt]);W.__webglDepthbuffer&&i.deleteRenderbuffer(W.__webglDepthbuffer[gt])}else{if(Array.isArray(W.__webglFramebuffer))for(let gt=0;gt<W.__webglFramebuffer.length;gt++)i.deleteFramebuffer(W.__webglFramebuffer[gt]);else i.deleteFramebuffer(W.__webglFramebuffer);if(W.__webglDepthbuffer&&i.deleteRenderbuffer(W.__webglDepthbuffer),W.__webglMultisampledFramebuffer&&i.deleteFramebuffer(W.__webglMultisampledFramebuffer),W.__webglColorRenderbuffer)for(let gt=0;gt<W.__webglColorRenderbuffer.length;gt++)W.__webglColorRenderbuffer[gt]&&i.deleteRenderbuffer(W.__webglColorRenderbuffer[gt]);W.__webglDepthRenderbuffer&&i.deleteRenderbuffer(W.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let gt=0,V=y.length;gt<V;gt++){let ft=n.get(y[gt]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),o.memory.textures--),n.remove(y[gt])}n.remove(y),n.remove(T)}let K=0;function $(){K=0}function L(){let T=K;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),K+=1,T}function O(T){let y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function q(T,y){let W=n.get(T);if(T.isVideoTexture&&Vt(T),T.isRenderTargetTexture===!1&&T.version>0&&W.__version!==T.version){let xt=T.image;if(xt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{yt(W,T,y);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+y)}function J(T,y){let W=n.get(T);if(T.version>0&&W.__version!==T.version){yt(W,T,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+y)}function j(T,y){let W=n.get(T);if(T.version>0&&W.__version!==T.version){yt(W,T,y);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+y)}function G(T,y){let W=n.get(T);if(T.version>0&&W.__version!==T.version){Ut(W,T,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+y)}let ct={[ih]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[sh]:i.MIRRORED_REPEAT},ht={[ln]:i.NEAREST,[wd]:i.NEAREST_MIPMAP_NEAREST,[yc]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[R0]:i.LINEAR_MIPMAP_NEAREST,[va]:i.LINEAR_MIPMAP_LINEAR},Et={[k0]:i.NEVER,[q0]:i.ALWAYS,[H0]:i.LESS,[dp]:i.LEQUAL,[G0]:i.EQUAL,[X0]:i.GEQUAL,[V0]:i.GREATER,[W0]:i.NOTEQUAL};function Q(T,y,W){if(W?(i.texParameteri(T,i.TEXTURE_WRAP_S,ct[y.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ct[y.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ct[y.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ht[y.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ht[y.minFilter])):(i.texParameteri(T,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(T,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(y.wrapS!==ii||y.wrapT!==ii)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(T,i.TEXTURE_MAG_FILTER,A(y.magFilter)),i.texParameteri(T,i.TEXTURE_MIN_FILTER,A(y.minFilter)),y.minFilter!==ln&&y.minFilter!==An&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),y.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Et[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let xt=t.get("EXT_texture_filter_anisotropic");if(y.magFilter===ln||y.minFilter!==yc&&y.minFilter!==va||y.type===ts&&t.has("OES_texture_float_linear")===!1||a===!1&&y.type===ya&&t.has("OES_texture_half_float_linear")===!1)return;(y.anisotropy>1||n.get(y).__currentAnisotropy)&&(i.texParameterf(T,xt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy)}}function st(T,y){let W=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",P));let xt=y.source,gt=u.get(xt);gt===void 0&&(gt={},u.set(xt,gt));let V=O(y);if(V!==T.__cacheKey){gt[V]===void 0&&(gt[V]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),gt[V].usedTimes++;let ft=gt[T.__cacheKey];ft!==void 0&&(gt[T.__cacheKey].usedTimes--,ft.usedTimes===0&&E(y)),T.__cacheKey=V,T.__webglTexture=gt[V].texture}return W}function yt(T,y,W){let xt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(xt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(xt=i.TEXTURE_3D);let gt=st(T,y),V=y.source;e.bindTexture(xt,T.__webglTexture,i.TEXTURE0+W);let ft=n.get(V);if(V.version!==ft.__version||gt===!0){e.activeTexture(i.TEXTURE0+W);let rt=Te.getPrimaries(Te.workingColorSpace),St=y.colorSpace===Xn?null:Te.getPrimaries(y.colorSpace),Lt=y.colorSpace===Xn||rt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let Nt=p(y)&&m(y.image)===!1,lt=_(y.image,Nt,!1,s.maxTextureSize);lt=Pt(y,lt);let ae=m(lt)||a,I=r.convert(y.format,y.colorSpace),pt=r.convert(y.type),vt=b(y.internalFormat,I,pt,y.colorSpace,y.isVideoTexture);Q(xt,y,ae);let dt,Dt=y.mipmaps,Wt=a&&y.isVideoTexture!==!0&&vt!==hp,se=ft.__version===void 0||gt===!0,Kt=C(y,lt,ae);if(y.isDepthTexture)vt=i.DEPTH_COMPONENT,a?y.type===ts?vt=i.DEPTH_COMPONENT32F:y.type===Qi?vt=i.DEPTH_COMPONENT24:y.type===Rs?vt=i.DEPTH24_STENCIL8:vt=i.DEPTH_COMPONENT16:y.type===ts&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),y.format===Cs&&vt===i.DEPTH_COMPONENT&&y.type!==qh&&y.type!==Qi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),y.type=Qi,pt=r.convert(y.type)),y.format===Ir&&vt===i.DEPTH_COMPONENT&&(vt=i.DEPTH_STENCIL,y.type!==Rs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),y.type=Rs,pt=r.convert(y.type))),se&&(Wt?e.texStorage2D(i.TEXTURE_2D,1,vt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,vt,lt.width,lt.height,0,I,pt,null));else if(y.isDataTexture)if(Dt.length>0&&ae){Wt&&se&&e.texStorage2D(i.TEXTURE_2D,Kt,vt,Dt[0].width,Dt[0].height);for(let wt=0,N=Dt.length;wt<N;wt++)dt=Dt[wt],Wt?e.texSubImage2D(i.TEXTURE_2D,wt,0,0,dt.width,dt.height,I,pt,dt.data):e.texImage2D(i.TEXTURE_2D,wt,vt,dt.width,dt.height,0,I,pt,dt.data);y.generateMipmaps=!1}else Wt?(se&&e.texStorage2D(i.TEXTURE_2D,Kt,vt,lt.width,lt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,I,pt,lt.data)):e.texImage2D(i.TEXTURE_2D,0,vt,lt.width,lt.height,0,I,pt,lt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Wt&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,vt,Dt[0].width,Dt[0].height,lt.depth);for(let wt=0,N=Dt.length;wt<N;wt++)dt=Dt[wt],y.format!==si?I!==null?Wt?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,dt.width,dt.height,lt.depth,I,dt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,wt,vt,dt.width,dt.height,lt.depth,0,dt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?e.texSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,dt.width,dt.height,lt.depth,I,pt,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,wt,vt,dt.width,dt.height,lt.depth,0,I,pt,dt.data)}else{Wt&&se&&e.texStorage2D(i.TEXTURE_2D,Kt,vt,Dt[0].width,Dt[0].height);for(let wt=0,N=Dt.length;wt<N;wt++)dt=Dt[wt],y.format!==si?I!==null?Wt?e.compressedTexSubImage2D(i.TEXTURE_2D,wt,0,0,dt.width,dt.height,I,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,wt,vt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?e.texSubImage2D(i.TEXTURE_2D,wt,0,0,dt.width,dt.height,I,pt,dt.data):e.texImage2D(i.TEXTURE_2D,wt,vt,dt.width,dt.height,0,I,pt,dt.data)}else if(y.isDataArrayTexture)Wt?(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,vt,lt.width,lt.height,lt.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,I,pt,lt.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,vt,lt.width,lt.height,lt.depth,0,I,pt,lt.data);else if(y.isData3DTexture)Wt?(se&&e.texStorage3D(i.TEXTURE_3D,Kt,vt,lt.width,lt.height,lt.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,I,pt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,vt,lt.width,lt.height,lt.depth,0,I,pt,lt.data);else if(y.isFramebufferTexture){if(se)if(Wt)e.texStorage2D(i.TEXTURE_2D,Kt,vt,lt.width,lt.height);else{let wt=lt.width,N=lt.height;for(let Tt=0;Tt<Kt;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,vt,wt,N,0,I,pt,null),wt>>=1,N>>=1}}else if(Dt.length>0&&ae){Wt&&se&&e.texStorage2D(i.TEXTURE_2D,Kt,vt,Dt[0].width,Dt[0].height);for(let wt=0,N=Dt.length;wt<N;wt++)dt=Dt[wt],Wt?e.texSubImage2D(i.TEXTURE_2D,wt,0,0,I,pt,dt):e.texImage2D(i.TEXTURE_2D,wt,vt,I,pt,dt);y.generateMipmaps=!1}else Wt?(se&&e.texStorage2D(i.TEXTURE_2D,Kt,vt,lt.width,lt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,I,pt,lt)):e.texImage2D(i.TEXTURE_2D,0,vt,I,pt,lt);S(y,ae)&&v(xt),ft.__version=V.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function Ut(T,y,W){if(y.image.length!==6)return;let xt=st(T,y),gt=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+W);let V=n.get(gt);if(gt.version!==V.__version||xt===!0){e.activeTexture(i.TEXTURE0+W);let ft=Te.getPrimaries(Te.workingColorSpace),rt=y.colorSpace===Xn?null:Te.getPrimaries(y.colorSpace),St=y.colorSpace===Xn||ft===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Lt=y.isCompressedTexture||y.image[0].isCompressedTexture,Nt=y.image[0]&&y.image[0].isDataTexture,lt=[];for(let wt=0;wt<6;wt++)!Lt&&!Nt?lt[wt]=_(y.image[wt],!1,!0,s.maxCubemapSize):lt[wt]=Nt?y.image[wt].image:y.image[wt],lt[wt]=Pt(y,lt[wt]);let ae=lt[0],I=m(ae)||a,pt=r.convert(y.format,y.colorSpace),vt=r.convert(y.type),dt=b(y.internalFormat,pt,vt,y.colorSpace),Dt=a&&y.isVideoTexture!==!0,Wt=V.__version===void 0||xt===!0,se=C(y,ae,I);Q(i.TEXTURE_CUBE_MAP,y,I);let Kt;if(Lt){Dt&&Wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,se,dt,ae.width,ae.height);for(let wt=0;wt<6;wt++){Kt=lt[wt].mipmaps;for(let N=0;N<Kt.length;N++){let Tt=Kt[N];y.format!==si?pt!==null?Dt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,N,0,0,Tt.width,Tt.height,pt,Tt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,N,dt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,N,0,0,Tt.width,Tt.height,pt,vt,Tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,N,dt,Tt.width,Tt.height,0,pt,vt,Tt.data)}}}else{Kt=y.mipmaps,Dt&&Wt&&(Kt.length>0&&se++,e.texStorage2D(i.TEXTURE_CUBE_MAP,se,dt,lt[0].width,lt[0].height));for(let wt=0;wt<6;wt++)if(Nt){Dt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,lt[wt].width,lt[wt].height,pt,vt,lt[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,dt,lt[wt].width,lt[wt].height,0,pt,vt,lt[wt].data);for(let N=0;N<Kt.length;N++){let At=Kt[N].image[wt].image;Dt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,N+1,0,0,At.width,At.height,pt,vt,At.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,N+1,dt,At.width,At.height,0,pt,vt,At.data)}}else{Dt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,pt,vt,lt[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,dt,pt,vt,lt[wt]);for(let N=0;N<Kt.length;N++){let Tt=Kt[N];Dt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,N+1,0,0,pt,vt,Tt.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,N+1,dt,pt,vt,Tt.image[wt])}}}S(y,I)&&v(i.TEXTURE_CUBE_MAP),V.__version=gt.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function Ct(T,y,W,xt,gt,V){let ft=r.convert(W.format,W.colorSpace),rt=r.convert(W.type),St=b(W.internalFormat,ft,rt,W.colorSpace);if(!n.get(y).__hasExternalTextures){let Nt=Math.max(1,y.width>>V),lt=Math.max(1,y.height>>V);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,V,St,Nt,lt,y.depth,0,ft,rt,null):e.texImage2D(gt,V,St,Nt,lt,0,ft,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),ot(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,gt,n.get(W).__webglTexture,0,_t(y)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xt,gt,n.get(W).__webglTexture,V),e.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(T,y,W){if(i.bindRenderbuffer(i.RENDERBUFFER,T),y.depthBuffer&&!y.stencilBuffer){let xt=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(W||ot(y)){let gt=y.depthTexture;gt&&gt.isDepthTexture&&(gt.type===ts?xt=i.DEPTH_COMPONENT32F:gt.type===Qi&&(xt=i.DEPTH_COMPONENT24));let V=_t(y);ot(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,V,xt,y.width,y.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,V,xt,y.width,y.height)}else i.renderbufferStorage(i.RENDERBUFFER,xt,y.width,y.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,T)}else if(y.depthBuffer&&y.stencilBuffer){let xt=_t(y);W&&ot(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,i.DEPTH24_STENCIL8,y.width,y.height):ot(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,i.DEPTH24_STENCIL8,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,T)}else{let xt=y.isWebGLMultipleRenderTargets===!0?y.texture:[y.texture];for(let gt=0;gt<xt.length;gt++){let V=xt[gt],ft=r.convert(V.format,V.colorSpace),rt=r.convert(V.type),St=b(V.internalFormat,ft,rt,V.colorSpace),Lt=_t(y);W&&ot(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,St,y.width,y.height):ot(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt,St,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,St,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qt(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),q(y.depthTexture,0);let xt=n.get(y.depthTexture).__webglTexture,gt=_t(y);if(y.depthTexture.format===Cs)ot(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xt,0,gt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xt,0);else if(y.depthTexture.format===Ir)ot(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xt,0,gt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xt,0);else throw new Error("Unknown depthTexture format")}function Ht(T){let y=n.get(T),W=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");qt(y.__webglFramebuffer,T)}else if(W){y.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[xt]),y.__webglDepthbuffer[xt]=i.createRenderbuffer(),kt(y.__webglDepthbuffer[xt],T,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer=i.createRenderbuffer(),kt(y.__webglDepthbuffer,T,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(T,y,W){let xt=n.get(T);y!==void 0&&Ct(xt.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Ht(T)}function U(T){let y=T.texture,W=n.get(T),xt=n.get(y);T.addEventListener("dispose",Z),T.isWebGLMultipleRenderTargets!==!0&&(xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture()),xt.__version=y.version,o.memory.textures++);let gt=T.isWebGLCubeRenderTarget===!0,V=T.isWebGLMultipleRenderTargets===!0,ft=m(T)||a;if(gt){W.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(a&&y.mipmaps&&y.mipmaps.length>0){W.__webglFramebuffer[rt]=[];for(let St=0;St<y.mipmaps.length;St++)W.__webglFramebuffer[rt][St]=i.createFramebuffer()}else W.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(a&&y.mipmaps&&y.mipmaps.length>0){W.__webglFramebuffer=[];for(let rt=0;rt<y.mipmaps.length;rt++)W.__webglFramebuffer[rt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(V)if(s.drawBuffers){let rt=T.texture;for(let St=0,Lt=rt.length;St<Lt;St++){let Nt=n.get(rt[St]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&T.samples>0&&ot(T)===!1){let rt=V?y:[y];W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let St=0;St<rt.length;St++){let Lt=rt[St];W.__webglColorRenderbuffer[St]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[St]);let Nt=r.convert(Lt.format,Lt.colorSpace),lt=r.convert(Lt.type),ae=b(Lt.internalFormat,Nt,lt,Lt.colorSpace,T.isXRRenderTarget===!0),I=_t(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,I,ae,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,W.__webglColorRenderbuffer[St])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),kt(W.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,xt.__webglTexture),Q(i.TEXTURE_CUBE_MAP,y,ft);for(let rt=0;rt<6;rt++)if(a&&y.mipmaps&&y.mipmaps.length>0)for(let St=0;St<y.mipmaps.length;St++)Ct(W.__webglFramebuffer[rt][St],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St);else Ct(W.__webglFramebuffer[rt],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);S(y,ft)&&v(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(V){let rt=T.texture;for(let St=0,Lt=rt.length;St<Lt;St++){let Nt=rt[St],lt=n.get(Nt);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),Q(i.TEXTURE_2D,Nt,ft),Ct(W.__webglFramebuffer,T,Nt,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,0),S(Nt,ft)&&v(i.TEXTURE_2D)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(a?rt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(rt,xt.__webglTexture),Q(rt,y,ft),a&&y.mipmaps&&y.mipmaps.length>0)for(let St=0;St<y.mipmaps.length;St++)Ct(W.__webglFramebuffer[St],T,y,i.COLOR_ATTACHMENT0,rt,St);else Ct(W.__webglFramebuffer,T,y,i.COLOR_ATTACHMENT0,rt,0);S(y,ft)&&v(rt),e.unbindTexture()}T.depthBuffer&&Ht(T)}function Mt(T){let y=m(T)||a,W=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let xt=0,gt=W.length;xt<gt;xt++){let V=W[xt];if(S(V,y)){let ft=T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,rt=n.get(V).__webglTexture;e.bindTexture(ft,rt),v(ft),e.unbindTexture()}}}function at(T){if(a&&T.samples>0&&ot(T)===!1){let y=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],W=T.width,xt=T.height,gt=i.COLOR_BUFFER_BIT,V=[],ft=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=n.get(T),St=T.isWebGLMultipleRenderTargets===!0;if(St)for(let Lt=0;Lt<y.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,rt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let Lt=0;Lt<y.length;Lt++){V.push(i.COLOR_ATTACHMENT0+Lt),T.depthBuffer&&V.push(ft);let Nt=rt.__ignoreDepthValues!==void 0?rt.__ignoreDepthValues:!1;if(Nt===!1&&(T.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),St&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,rt.__webglColorRenderbuffer[Lt]),Nt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[ft]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[ft])),St){let lt=n.get(y[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,W,xt,0,0,W,xt,gt,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,V)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),St)for(let Lt=0;Lt<y.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,rt.__webglColorRenderbuffer[Lt]);let Nt=n.get(y[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,Nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglMultisampledFramebuffer)}}function _t(T){return Math.min(s.maxSamples,T.samples)}function ot(T){let y=n.get(T);return a&&T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Vt(T){let y=o.render.frame;h.get(T)!==y&&(h.set(T,y),T.update())}function Pt(T,y){let W=T.colorSpace,xt=T.format,gt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===ah||W!==Oi&&W!==Xn&&(Te.getTransfer(W)===Ie?a===!1?t.has("EXT_sRGB")===!0&&xt===si?(T.format=ah,T.minFilter=An,T.generateMipmaps=!1):y=Ko.sRGBToLinear(y):(xt!==si||gt!==is)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),y}this.allocateTextureUnit=L,this.resetTextureUnits=$,this.setTexture2D=q,this.setTexture2DArray=J,this.setTexture3D=j,this.setTextureCube=G,this.rebindTextures=Zt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Mt,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=ot}function $y(i,t,e){let n=e.isWebGL2;function s(r,o=Xn){let a,l=Te.getTransfer(o);if(r===is)return i.UNSIGNED_BYTE;if(r===rp)return i.UNSIGNED_SHORT_4_4_4_4;if(r===ap)return i.UNSIGNED_SHORT_5_5_5_1;if(r===C0)return i.BYTE;if(r===P0)return i.SHORT;if(r===qh)return i.UNSIGNED_SHORT;if(r===sp)return i.INT;if(r===Qi)return i.UNSIGNED_INT;if(r===ts)return i.FLOAT;if(r===ya)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===L0)return i.ALPHA;if(r===si)return i.RGBA;if(r===I0)return i.LUMINANCE;if(r===D0)return i.LUMINANCE_ALPHA;if(r===Cs)return i.DEPTH_COMPONENT;if(r===Ir)return i.DEPTH_STENCIL;if(r===ah)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Yh)return i.RED;if(r===op)return i.RED_INTEGER;if(r===U0)return i.RG;if(r===lp)return i.RG_INTEGER;if(r===cp)return i.RGBA_INTEGER;if(r===bc||r===Mc||r===Sc||r===wc)if(l===Ie)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===bc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Mc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Sc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===wc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===bc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Mc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Sc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===wc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ed||r===Td||r===Ad||r===Rd)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Ed)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Td)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ad)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Rd)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===hp)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Cd||r===Pd)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Cd)return l===Ie?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Pd)return l===Ie?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ld||r===Id||r===Dd||r===Ud||r===Nd||r===Od||r===Fd||r===Bd||r===zd||r===kd||r===Hd||r===Gd||r===Vd||r===Wd)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Ld)return l===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Id)return l===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Dd)return l===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ud)return l===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Nd)return l===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Od)return l===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Fd)return l===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Bd)return l===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===zd)return l===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===kd)return l===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Hd)return l===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Gd)return l===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Vd)return l===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Wd)return l===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ec||r===Xd||r===qd)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Ec)return l===Ie?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Xd)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===qd)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===N0||r===Yd||r===$d||r===Zd)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Ec)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Yd)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===$d)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Zd)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Rs?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Mh=class extends Sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},pi=class extends Fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zy={type:"move"},ga=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Sh=class extends xi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,_=e.getContextAttributes(),m=null,p=null,S=[],v=[],b=new mt,C=null,A=new Sn;A.layers.enable(1),A.viewport=new Re;let P=new Sn;P.layers.enable(2),P.viewport=new Re;let Z=[A,P],M=new Mh;M.layers.enable(1),M.layers.enable(2);let E=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let st=S[Q];return st===void 0&&(st=new ga,S[Q]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Q){let st=S[Q];return st===void 0&&(st=new ga,S[Q]=st),st.getGripSpace()},this.getHand=function(Q){let st=S[Q];return st===void 0&&(st=new ga,S[Q]=st),st.getHandSpace()};function K(Q){let st=v.indexOf(Q.inputSource);if(st===-1)return;let yt=S[st];yt!==void 0&&(yt.update(Q.inputSource,Q.frame,c||o),yt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function $(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",L);for(let Q=0;Q<S.length;Q++){let st=v[Q];st!==null&&(v[Q]=null,S[Q].disconnect(st))}E=null,F=null,t.setRenderTarget(m),f=null,u=null,d=null,s=null,p=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",$),s.addEventListener("inputsourceschange",L),_.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(b),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let st={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new Fi(f.framebufferWidth,f.framebufferHeight,{format:si,type:is,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let st=null,yt=null,Ut=null;_.depth&&(Ut=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=_.stencil?Ir:Cs,yt=_.stencil?Rs:Qi);let Ct={colorFormat:e.RGBA8,depthFormat:Ut,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Ct),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),p=new Fi(u.textureWidth,u.textureHeight,{format:si,type:is,depthTexture:new cl(u.textureWidth,u.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});let kt=t.properties.get(p);kt.__ignoreDepthValues=u.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Et.setContext(s),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function L(Q){for(let st=0;st<Q.removed.length;st++){let yt=Q.removed[st],Ut=v.indexOf(yt);Ut>=0&&(v[Ut]=null,S[Ut].disconnect(yt))}for(let st=0;st<Q.added.length;st++){let yt=Q.added[st],Ut=v.indexOf(yt);if(Ut===-1){for(let kt=0;kt<S.length;kt++)if(kt>=v.length){v.push(yt),Ut=kt;break}else if(v[kt]===null){v[kt]=yt,Ut=kt;break}if(Ut===-1)break}let Ct=S[Ut];Ct&&Ct.connect(yt)}}let O=new D,q=new D;function J(Q,st,yt){O.setFromMatrixPosition(st.matrixWorld),q.setFromMatrixPosition(yt.matrixWorld);let Ut=O.distanceTo(q),Ct=st.projectionMatrix.elements,kt=yt.projectionMatrix.elements,qt=Ct[14]/(Ct[10]-1),Ht=Ct[14]/(Ct[10]+1),Zt=(Ct[9]+1)/Ct[5],U=(Ct[9]-1)/Ct[5],Mt=(Ct[8]-1)/Ct[0],at=(kt[8]+1)/kt[0],_t=qt*Mt,ot=qt*at,Vt=Ut/(-Mt+at),Pt=Vt*-Mt;st.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Pt),Q.translateZ(Vt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert();let T=qt+Vt,y=Ht+Vt,W=_t-Pt,xt=ot+(Ut-Pt),gt=Zt*Ht/y*T,V=U*Ht/y*T;Q.projectionMatrix.makePerspective(W,xt,gt,V,T,y),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}function j(Q,st){st===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(st.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;M.near=P.near=A.near=Q.near,M.far=P.far=A.far=Q.far,(E!==M.near||F!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),E=M.near,F=M.far);let st=Q.parent,yt=M.cameras;j(M,st);for(let Ut=0;Ut<yt.length;Ut++)j(yt[Ut],st);yt.length===2?J(M,A,P):M.projectionMatrix.copy(A.projectionMatrix),G(Q,M,st)};function G(Q,st,yt){yt===null?Q.matrix.copy(st.matrixWorld):(Q.matrix.copy(yt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(st.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(st.projectionMatrix),Q.projectionMatrixInverse.copy(st.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ba*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)};let ct=null;function ht(Q,st){if(h=st.getViewerPose(c||o),g=st,h!==null){let yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(p,f.framebuffer),t.setRenderTarget(p));let Ut=!1;yt.length!==M.cameras.length&&(M.cameras.length=0,Ut=!0);for(let Ct=0;Ct<yt.length;Ct++){let kt=yt[Ct],qt=null;if(f!==null)qt=f.getViewport(kt);else{let Zt=d.getViewSubImage(u,kt);qt=Zt.viewport,Ct===0&&(t.setRenderTargetTextures(p,Zt.colorTexture,u.ignoreDepthValues?void 0:Zt.depthStencilTexture),t.setRenderTarget(p))}let Ht=Z[Ct];Ht===void 0&&(Ht=new Sn,Ht.layers.enable(Ct),Ht.viewport=new Re,Z[Ct]=Ht),Ht.matrix.fromArray(kt.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(kt.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(qt.x,qt.y,qt.width,qt.height),Ct===0&&(M.matrix.copy(Ht.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Ut===!0&&M.cameras.push(Ht)}}for(let yt=0;yt<S.length;yt++){let Ut=v[yt],Ct=S[yt];Ut!==null&&Ct!==void 0&&Ct.update(Ut,st,c||o)}ct&&ct(Q,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}let Et=new gp;Et.setAnimationLoop(ht),this.setAnimationLoop=function(Q){ct=Q},this.dispose=function(){}}};function jy(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,mp(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,v,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=t.get(p).envMap;if(S&&(m.envMap.value=S,m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let v=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*v,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Jy(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(S,v){let b=v.program;n.uniformBlockBinding(S,b)}function c(S,v){let b=s[S.id];b===void 0&&(g(S),b=h(S),s[S.id]=b,S.addEventListener("dispose",m));let C=v.program;n.updateUBOMapping(S,C);let A=t.render.frame;r[S.id]!==A&&(u(S),r[S.id]=A)}function h(S){let v=d();S.__bindingPointIndex=v;let b=i.createBuffer(),C=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,C,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,b),b}function d(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){let v=s[S.id],b=S.uniforms,C=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let A=0,P=b.length;A<P;A++){let Z=Array.isArray(b[A])?b[A]:[b[A]];for(let M=0,E=Z.length;M<E;M++){let F=Z[M];if(f(F,A,M,C)===!0){let K=F.__offset,$=Array.isArray(F.value)?F.value:[F.value],L=0;for(let O=0;O<$.length;O++){let q=$[O],J=_(q);typeof q=="number"||typeof q=="boolean"?(F.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,K+L,F.__data)):q.isMatrix3?(F.__data[0]=q.elements[0],F.__data[1]=q.elements[1],F.__data[2]=q.elements[2],F.__data[3]=0,F.__data[4]=q.elements[3],F.__data[5]=q.elements[4],F.__data[6]=q.elements[5],F.__data[7]=0,F.__data[8]=q.elements[6],F.__data[9]=q.elements[7],F.__data[10]=q.elements[8],F.__data[11]=0):(q.toArray(F.__data,L),L+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,K,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,v,b,C){let A=S.value,P=v+"_"+b;if(C[P]===void 0)return typeof A=="number"||typeof A=="boolean"?C[P]=A:C[P]=A.clone(),!0;{let Z=C[P];if(typeof A=="number"||typeof A=="boolean"){if(Z!==A)return C[P]=A,!0}else if(Z.equals(A)===!1)return Z.copy(A),!0}return!1}function g(S){let v=S.uniforms,b=0,C=16;for(let P=0,Z=v.length;P<Z;P++){let M=Array.isArray(v[P])?v[P]:[v[P]];for(let E=0,F=M.length;E<F;E++){let K=M[E],$=Array.isArray(K.value)?K.value:[K.value];for(let L=0,O=$.length;L<O;L++){let q=$[L],J=_(q),j=b%C;j!==0&&C-j<J.boundary&&(b+=C-j),K.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=b,b+=J.storage}}}let A=b%C;return A>0&&(b+=C-A),S.__size=b,S.__cache={},this}function _(S){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function m(S){let v=S.target;v.removeEventListener("dispose",m);let b=o.indexOf(v.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ma=class{constructor(t={}){let{canvas:e=og(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let u;n!==null?u=n.getContextAttributes().alpha:u=o;let f=new Uint32Array(4),g=new Int32Array(4),_=null,m=null,p=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=je,this._useLegacyLights=!1,this.toneMapping=ns,this.toneMappingExposure=1;let v=this,b=!1,C=0,A=0,P=null,Z=-1,M=null,E=new Re,F=new Re,K=null,$=new Ft(0),L=0,O=e.width,q=e.height,J=1,j=null,G=null,ct=new Re(0,0,O,q),ht=new Re(0,0,O,q),Et=!1,Q=new ol,st=!1,yt=!1,Ut=null,Ct=new Ce,kt=new mt,qt=new D,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Zt(){return P===null?J:1}let U=n;function Mt(R,Y){for(let tt=0;tt<R.length;tt++){let nt=R[tt],et=e.getContext(nt,Y);if(et!==null)return et}return null}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Xh}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",N,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),U===null){let Y=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&Y.shift(),U=Mt(Y,R),U===null)throw Mt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&U instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),U.getShaderPrecisionFormat===void 0&&(U.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let at,_t,ot,Vt,Pt,T,y,W,xt,gt,V,ft,rt,St,Lt,Nt,lt,ae,I,pt,vt,dt,Dt,Wt;function se(){at=new gv(U),_t=new hv(U,at,t),at.init(_t),dt=new $y(U,at,_t),ot=new qy(U,at,_t),Vt=new vv(U),Pt=new Uy,T=new Yy(U,at,ot,Pt,_t,dt,Vt),y=new dv(v),W=new mv(v),xt=new Ag(U,_t),Dt=new lv(U,at,xt,_t),gt=new xv(U,xt,Vt,Dt),V=new Sv(U,gt,xt,Vt),I=new Mv(U,_t,T),Nt=new uv(Pt),ft=new Dy(v,y,W,at,_t,Dt,Nt),rt=new jy(v,Pt),St=new Oy,Lt=new Gy(at,_t),ae=new ov(v,y,W,ot,V,u,l),lt=new Xy(v,V,_t),Wt=new Jy(U,Vt,_t,ot),pt=new cv(U,at,Vt,_t),vt=new _v(U,at,Vt,_t),Vt.programs=ft.programs,v.capabilities=_t,v.extensions=at,v.properties=Pt,v.renderLists=St,v.shadowMap=lt,v.state=ot,v.info=Vt}se();let Kt=new Sh(v,U);this.xr=Kt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let R=at.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=at.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(R){R!==void 0&&(J=R,this.setSize(O,q,!1))},this.getSize=function(R){return R.set(O,q)},this.setSize=function(R,Y,tt=!0){if(Kt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=R,q=Y,e.width=Math.floor(R*J),e.height=Math.floor(Y*J),tt===!0&&(e.style.width=R+"px",e.style.height=Y+"px"),this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set(O*J,q*J).floor()},this.setDrawingBufferSize=function(R,Y,tt){O=R,q=Y,J=tt,e.width=Math.floor(R*tt),e.height=Math.floor(Y*tt),this.setViewport(0,0,R,Y)},this.getCurrentViewport=function(R){return R.copy(E)},this.getViewport=function(R){return R.copy(ct)},this.setViewport=function(R,Y,tt,nt){R.isVector4?ct.set(R.x,R.y,R.z,R.w):ct.set(R,Y,tt,nt),ot.viewport(E.copy(ct).multiplyScalar(J).floor())},this.getScissor=function(R){return R.copy(ht)},this.setScissor=function(R,Y,tt,nt){R.isVector4?ht.set(R.x,R.y,R.z,R.w):ht.set(R,Y,tt,nt),ot.scissor(F.copy(ht).multiplyScalar(J).floor())},this.getScissorTest=function(){return Et},this.setScissorTest=function(R){ot.setScissorTest(Et=R)},this.setOpaqueSort=function(R){j=R},this.setTransparentSort=function(R){G=R},this.getClearColor=function(R){return R.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor.apply(ae,arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha.apply(ae,arguments)},this.clear=function(R=!0,Y=!0,tt=!0){let nt=0;if(R){let et=!1;if(P!==null){let Ot=P.texture.format;et=Ot===cp||Ot===lp||Ot===op}if(et){let Ot=P.texture.type,Gt=Ot===is||Ot===Qi||Ot===qh||Ot===Rs||Ot===rp||Ot===ap,jt=ae.getClearColor(),Jt=ae.getClearAlpha(),Qt=jt.r,ee=jt.g,ie=jt.b;Gt?(f[0]=Qt,f[1]=ee,f[2]=ie,f[3]=Jt,U.clearBufferuiv(U.COLOR,0,f)):(g[0]=Qt,g[1]=ee,g[2]=ie,g[3]=Jt,U.clearBufferiv(U.COLOR,0,g))}else nt|=U.COLOR_BUFFER_BIT}Y&&(nt|=U.DEPTH_BUFFER_BIT),tt&&(nt|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",N,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),St.dispose(),Lt.dispose(),Pt.dispose(),y.dispose(),W.dispose(),V.dispose(),Dt.dispose(),Wt.dispose(),ft.dispose(),Kt.dispose(),Kt.removeEventListener("sessionstart",nn),Kt.removeEventListener("sessionend",be),Ut&&(Ut.dispose(),Ut=null),Ke.stop()};function wt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let R=Vt.autoReset,Y=lt.enabled,tt=lt.autoUpdate,nt=lt.needsUpdate,et=lt.type;se(),Vt.autoReset=R,lt.enabled=Y,lt.autoUpdate=tt,lt.needsUpdate=nt,lt.type=et}function Tt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function At(R){let Y=R.target;Y.removeEventListener("dispose",At),Yt(Y)}function Yt(R){Xt(R),Pt.remove(R)}function Xt(R){let Y=Pt.get(R).programs;Y!==void 0&&(Y.forEach(function(tt){ft.releaseProgram(tt)}),R.isShaderMaterial&&ft.releaseShaderCache(R))}this.renderBufferDirect=function(R,Y,tt,nt,et,Ot){Y===null&&(Y=Ht);let Gt=et.isMesh&&et.matrixWorld.determinant()<0,jt=ds(R,Y,tt,nt,et);ot.setMaterial(nt,Gt);let Jt=tt.index,Qt=1;if(nt.wireframe===!0){if(Jt=gt.getWireframeAttribute(tt),Jt===void 0)return;Qt=2}let ee=tt.drawRange,ie=tt.attributes.position,Fe=ee.start*Qt,yn=(ee.start+ee.count)*Qt;Ot!==null&&(Fe=Math.max(Fe,Ot.start*Qt),yn=Math.min(yn,(Ot.start+Ot.count)*Qt)),Jt!==null?(Fe=Math.max(Fe,0),yn=Math.min(yn,Jt.count)):ie!=null&&(Fe=Math.max(Fe,0),yn=Math.min(yn,ie.count));let Me=yn-Fe;if(Me<0||Me===1/0)return;Dt.setup(et,nt,jt,tt,Jt);let Yn,Pe=pt;if(Jt!==null&&(Yn=xt.get(Jt),Pe=vt,Pe.setIndex(Yn)),et.isMesh)nt.wireframe===!0?(ot.setLineWidth(nt.wireframeLinewidth*Zt()),Pe.setMode(U.LINES)):Pe.setMode(U.TRIANGLES);else if(et.isLine){let re=nt.linewidth;re===void 0&&(re=1),ot.setLineWidth(re*Zt()),et.isLineSegments?Pe.setMode(U.LINES):et.isLineLoop?Pe.setMode(U.LINE_LOOP):Pe.setMode(U.LINE_STRIP)}else et.isPoints?Pe.setMode(U.POINTS):et.isSprite&&Pe.setMode(U.TRIANGLES);if(et.isBatchedMesh)Pe.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else if(et.isInstancedMesh)Pe.renderInstances(Fe,Me,et.count);else if(tt.isInstancedBufferGeometry){let re=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Wr=Math.min(tt.instanceCount,re);Pe.renderInstances(Fe,Me,Wr)}else Pe.render(Fe,Me)};function pe(R,Y,tt){R.transparent===!0&&R.side===En&&R.forceSinglePass===!1?(R.side=cn,R.needsUpdate=!0,Ys(R,Y,tt),R.side=ss,R.needsUpdate=!0,Ys(R,Y,tt),R.side=En):Ys(R,Y,tt)}this.compile=function(R,Y,tt=null){tt===null&&(tt=R),m=Lt.get(tt),m.init(),S.push(m),tt.traverseVisible(function(et){et.isLight&&et.layers.test(Y.layers)&&(m.pushLight(et),et.castShadow&&m.pushShadow(et))}),R!==tt&&R.traverseVisible(function(et){et.isLight&&et.layers.test(Y.layers)&&(m.pushLight(et),et.castShadow&&m.pushShadow(et))}),m.setupLights(v._useLegacyLights);let nt=new Set;return R.traverse(function(et){let Ot=et.material;if(Ot)if(Array.isArray(Ot))for(let Gt=0;Gt<Ot.length;Gt++){let jt=Ot[Gt];pe(jt,tt,et),nt.add(jt)}else pe(Ot,tt,et),nt.add(Ot)}),S.pop(),m=null,nt},this.compileAsync=function(R,Y,tt=null){let nt=this.compile(R,Y,tt);return new Promise(et=>{function Ot(){if(nt.forEach(function(Gt){Pt.get(Gt).currentProgram.isReady()&&nt.delete(Gt)}),nt.size===0){et(R);return}setTimeout(Ot,10)}at.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let me=null;function He(R){me&&me(R)}function nn(){Ke.stop()}function be(){Ke.start()}let Ke=new gp;Ke.setAnimationLoop(He),typeof self<"u"&&Ke.setContext(self),this.setAnimationLoop=function(R){me=R,Kt.setAnimationLoop(R),R===null?Ke.stop():Ke.start()},Kt.addEventListener("sessionstart",nn),Kt.addEventListener("sessionend",be),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Kt.enabled===!0&&Kt.isPresenting===!0&&(Kt.cameraAutoUpdate===!0&&Kt.updateCamera(Y),Y=Kt.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,Y,P),m=Lt.get(R,S.length),m.init(),S.push(m),Ct.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Q.setFromProjectionMatrix(Ct),yt=this.localClippingEnabled,st=Nt.init(this.clippingPlanes,yt),_=St.get(R,p.length),_.init(),p.push(_),Cn(R,Y,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(j,G),this.info.render.frame++,st===!0&&Nt.beginShadows();let tt=m.state.shadowsArray;if(lt.render(tt,R,Y),st===!0&&Nt.endShadows(),this.info.autoReset===!0&&this.info.reset(),ae.render(_,R),m.setupLights(v._useLegacyLights),Y.isArrayCamera){let nt=Y.cameras;for(let et=0,Ot=nt.length;et<Ot;et++){let Gt=nt[et];Ei(_,R,Gt,Gt.viewport)}}else Ei(_,R,Y);P!==null&&(T.updateMultisampleRenderTarget(P),T.updateRenderTargetMipmap(P)),R.isScene===!0&&R.onAfterRender(v,R,Y),Dt.resetDefaultState(),Z=-1,M=null,S.pop(),S.length>0?m=S[S.length-1]:m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function Cn(R,Y,tt,nt){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)tt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Q.intersectsSprite(R)){nt&&qt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ct);let Gt=V.update(R),jt=R.material;jt.visible&&_.push(R,Gt,jt,tt,qt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Q.intersectsObject(R))){let Gt=V.update(R),jt=R.material;if(nt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),qt.copy(R.boundingSphere.center)):(Gt.boundingSphere===null&&Gt.computeBoundingSphere(),qt.copy(Gt.boundingSphere.center)),qt.applyMatrix4(R.matrixWorld).applyMatrix4(Ct)),Array.isArray(jt)){let Jt=Gt.groups;for(let Qt=0,ee=Jt.length;Qt<ee;Qt++){let ie=Jt[Qt],Fe=jt[ie.materialIndex];Fe&&Fe.visible&&_.push(R,Gt,Fe,tt,qt.z,ie)}}else jt.visible&&_.push(R,Gt,jt,tt,qt.z,null)}}let Ot=R.children;for(let Gt=0,jt=Ot.length;Gt<jt;Gt++)Cn(Ot[Gt],Y,tt,nt)}function Ei(R,Y,tt,nt){let et=R.opaque,Ot=R.transmissive,Gt=R.transparent;m.setupLightsView(tt),st===!0&&Nt.setGlobalState(v.clippingPlanes,tt),Ot.length>0&&cs(et,Ot,Y,tt),nt&&ot.viewport(E.copy(nt)),et.length>0&&hs(et,Y,tt),Ot.length>0&&hs(Ot,Y,tt),Gt.length>0&&hs(Gt,Y,tt),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function cs(R,Y,tt,nt){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;let Ot=_t.isWebGL2;Ut===null&&(Ut=new Fi(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")?ya:is,minFilter:va,samples:Ot?4:0})),v.getDrawingBufferSize(kt),Ot?Ut.setSize(kt.x,kt.y):Ut.setSize(jo(kt.x),jo(kt.y));let Gt=v.getRenderTarget();v.setRenderTarget(Ut),v.getClearColor($),L=v.getClearAlpha(),L<1&&v.setClearColor(16777215,.5),v.clear();let jt=v.toneMapping;v.toneMapping=ns,hs(R,tt,nt),T.updateMultisampleRenderTarget(Ut),T.updateRenderTargetMipmap(Ut);let Jt=!1;for(let Qt=0,ee=Y.length;Qt<ee;Qt++){let ie=Y[Qt],Fe=ie.object,yn=ie.geometry,Me=ie.material,Yn=ie.group;if(Me.side===En&&Fe.layers.test(nt.layers)){let Pe=Me.side;Me.side=cn,Me.needsUpdate=!0,Gr(Fe,tt,nt,yn,Me,Yn),Me.side=Pe,Me.needsUpdate=!0,Jt=!0}}Jt===!0&&(T.updateMultisampleRenderTarget(Ut),T.updateRenderTargetMipmap(Ut)),v.setRenderTarget(Gt),v.setClearColor($,L),v.toneMapping=jt}function hs(R,Y,tt){let nt=Y.isScene===!0?Y.overrideMaterial:null;for(let et=0,Ot=R.length;et<Ot;et++){let Gt=R[et],jt=Gt.object,Jt=Gt.geometry,Qt=nt===null?Gt.material:nt,ee=Gt.group;jt.layers.test(tt.layers)&&Gr(jt,Y,tt,Jt,Qt,ee)}}function Gr(R,Y,tt,nt,et,Ot){R.onBeforeRender(v,Y,tt,nt,et,Ot),R.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),et.onBeforeRender(v,Y,tt,nt,R,Ot),et.transparent===!0&&et.side===En&&et.forceSinglePass===!1?(et.side=cn,et.needsUpdate=!0,v.renderBufferDirect(tt,Y,nt,et,R,Ot),et.side=ss,et.needsUpdate=!0,v.renderBufferDirect(tt,Y,nt,et,R,Ot),et.side=En):v.renderBufferDirect(tt,Y,nt,et,R,Ot),R.onAfterRender(v,Y,tt,nt,et,Ot)}function Ys(R,Y,tt){Y.isScene!==!0&&(Y=Ht);let nt=Pt.get(R),et=m.state.lights,Ot=m.state.shadowsArray,Gt=et.state.version,jt=ft.getParameters(R,et.state,Ot,Y,tt),Jt=ft.getProgramCacheKey(jt),Qt=nt.programs;nt.environment=R.isMeshStandardMaterial?Y.environment:null,nt.fog=Y.fog,nt.envMap=(R.isMeshStandardMaterial?W:y).get(R.envMap||nt.environment),Qt===void 0&&(R.addEventListener("dispose",At),Qt=new Map,nt.programs=Qt);let ee=Qt.get(Jt);if(ee!==void 0){if(nt.currentProgram===ee&&nt.lightsStateVersion===Gt)return us(R,jt),ee}else jt.uniforms=ft.getUniforms(R),R.onBuild(tt,jt,v),R.onBeforeCompile(jt,v),ee=ft.acquireProgram(jt,Jt),Qt.set(Jt,ee),nt.uniforms=jt.uniforms;let ie=nt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ie.clippingPlanes=Nt.uniform),us(R,jt),nt.needsLights=fn(R),nt.lightsStateVersion=Gt,nt.needsLights&&(ie.ambientLightColor.value=et.state.ambient,ie.lightProbe.value=et.state.probe,ie.directionalLights.value=et.state.directional,ie.directionalLightShadows.value=et.state.directionalShadow,ie.spotLights.value=et.state.spot,ie.spotLightShadows.value=et.state.spotShadow,ie.rectAreaLights.value=et.state.rectArea,ie.ltc_1.value=et.state.rectAreaLTC1,ie.ltc_2.value=et.state.rectAreaLTC2,ie.pointLights.value=et.state.point,ie.pointLightShadows.value=et.state.pointShadow,ie.hemisphereLights.value=et.state.hemi,ie.directionalShadowMap.value=et.state.directionalShadowMap,ie.directionalShadowMatrix.value=et.state.directionalShadowMatrix,ie.spotShadowMap.value=et.state.spotShadowMap,ie.spotLightMatrix.value=et.state.spotLightMatrix,ie.spotLightMap.value=et.state.spotLightMap,ie.pointShadowMap.value=et.state.pointShadowMap,ie.pointShadowMatrix.value=et.state.pointShadowMatrix),nt.currentProgram=ee,nt.uniformsList=null,ee}function Vr(R){if(R.uniformsList===null){let Y=R.currentProgram.getUniforms();R.uniformsList=Cr.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function us(R,Y){let tt=Pt.get(R);tt.outputColorSpace=Y.outputColorSpace,tt.batching=Y.batching,tt.instancing=Y.instancing,tt.instancingColor=Y.instancingColor,tt.skinning=Y.skinning,tt.morphTargets=Y.morphTargets,tt.morphNormals=Y.morphNormals,tt.morphColors=Y.morphColors,tt.morphTargetsCount=Y.morphTargetsCount,tt.numClippingPlanes=Y.numClippingPlanes,tt.numIntersection=Y.numClipIntersection,tt.vertexAlphas=Y.vertexAlphas,tt.vertexTangents=Y.vertexTangents,tt.toneMapping=Y.toneMapping}function ds(R,Y,tt,nt,et){Y.isScene!==!0&&(Y=Ht),T.resetTextureUnits();let Ot=Y.fog,Gt=nt.isMeshStandardMaterial?Y.environment:null,jt=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Oi,Jt=(nt.isMeshStandardMaterial?W:y).get(nt.envMap||Gt),Qt=nt.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,ee=!!tt.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),ie=!!tt.morphAttributes.position,Fe=!!tt.morphAttributes.normal,yn=!!tt.morphAttributes.color,Me=ns;nt.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Me=v.toneMapping);let Yn=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Pe=Yn!==void 0?Yn.length:0,re=Pt.get(nt),Wr=m.state.lights;if(st===!0&&(yt===!0||R!==M)){let ze=R===M&&nt.id===Z;Nt.setState(nt,R,ze)}let Ue=!1;nt.version===re.__version?(re.needsLights&&re.lightsStateVersion!==Wr.state.version||re.outputColorSpace!==jt||et.isBatchedMesh&&re.batching===!1||!et.isBatchedMesh&&re.batching===!0||et.isInstancedMesh&&re.instancing===!1||!et.isInstancedMesh&&re.instancing===!0||et.isSkinnedMesh&&re.skinning===!1||!et.isSkinnedMesh&&re.skinning===!0||et.isInstancedMesh&&re.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&re.instancingColor===!1&&et.instanceColor!==null||re.envMap!==Jt||nt.fog===!0&&re.fog!==Ot||re.numClippingPlanes!==void 0&&(re.numClippingPlanes!==Nt.numPlanes||re.numIntersection!==Nt.numIntersection)||re.vertexAlphas!==Qt||re.vertexTangents!==ee||re.morphTargets!==ie||re.morphNormals!==Fe||re.morphColors!==yn||re.toneMapping!==Me||_t.isWebGL2===!0&&re.morphTargetsCount!==Pe)&&(Ue=!0):(Ue=!0,re.__version=nt.version);let Ti=re.currentProgram;Ue===!0&&(Ti=Ys(nt,Y,et));let ge=!1,Ge=!1,pn=!1,Le=Ti.getUniforms(),Ai=re.uniforms;if(ot.useProgram(Ti.program)&&(ge=!0,Ge=!0,pn=!0),nt.id!==Z&&(Z=nt.id,Ge=!0),ge||M!==R){Le.setValue(U,"projectionMatrix",R.projectionMatrix),Le.setValue(U,"viewMatrix",R.matrixWorldInverse);let ze=Le.map.cameraPosition;ze!==void 0&&ze.setValue(U,qt.setFromMatrixPosition(R.matrixWorld)),_t.logarithmicDepthBuffer&&Le.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Le.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,Ge=!0,pn=!0)}if(et.isSkinnedMesh){Le.setOptional(U,et,"bindMatrix"),Le.setOptional(U,et,"bindMatrixInverse");let ze=et.skeleton;ze&&(_t.floatVertexTextures?(ze.boneTexture===null&&ze.computeBoneTexture(),Le.setValue(U,"boneTexture",ze.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}et.isBatchedMesh&&(Le.setOptional(U,et,"batchingTexture"),Le.setValue(U,"batchingTexture",et._matricesTexture,T));let $s=tt.morphAttributes;if(($s.position!==void 0||$s.normal!==void 0||$s.color!==void 0&&_t.isWebGL2===!0)&&I.update(et,tt,Ti),(Ge||re.receiveShadow!==et.receiveShadow)&&(re.receiveShadow=et.receiveShadow,Le.setValue(U,"receiveShadow",et.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(Ai.envMap.value=Jt,Ai.flipEnvMap.value=Jt.isCubeTexture&&Jt.isRenderTargetTexture===!1?-1:1),Ge&&(Le.setValue(U,"toneMappingExposure",v.toneMappingExposure),re.needsLights&&Vl(Ai,pn),Ot&&nt.fog===!0&&rt.refreshFogUniforms(Ai,Ot),rt.refreshMaterialUniforms(Ai,nt,J,q,Ut),Cr.upload(U,Vr(re),Ai,T)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Cr.upload(U,Vr(re),Ai,T),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Le.setValue(U,"center",et.center),Le.setValue(U,"modelViewMatrix",et.modelViewMatrix),Le.setValue(U,"normalMatrix",et.normalMatrix),Le.setValue(U,"modelMatrix",et.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){let ze=nt.uniformsGroups;for(let Zs=0,ka=ze.length;Zs<ka;Zs++)if(_t.isWebGL2){let js=ze[Zs];Wt.update(js,Ti),Wt.bind(js,Ti)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ti}function Vl(R,Y){R.ambientLightColor.needsUpdate=Y,R.lightProbe.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function fn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(R,Y,tt){Pt.get(R.texture).__webglTexture=Y,Pt.get(R.depthTexture).__webglTexture=tt;let nt=Pt.get(R);nt.__hasExternalTextures=!0,nt.__hasExternalTextures&&(nt.__autoAllocateDepthBuffer=tt===void 0,nt.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),nt.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,Y){let tt=Pt.get(R);tt.__webglFramebuffer=Y,tt.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(R,Y=0,tt=0){P=R,C=Y,A=tt;let nt=!0,et=null,Ot=!1,Gt=!1;if(R){let Jt=Pt.get(R);Jt.__useDefaultFramebuffer!==void 0?(ot.bindFramebuffer(U.FRAMEBUFFER,null),nt=!1):Jt.__webglFramebuffer===void 0?T.setupRenderTarget(R):Jt.__hasExternalTextures&&T.rebindTextures(R,Pt.get(R.texture).__webglTexture,Pt.get(R.depthTexture).__webglTexture);let Qt=R.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Gt=!0);let ee=Pt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ee[Y])?et=ee[Y][tt]:et=ee[Y],Ot=!0):_t.isWebGL2&&R.samples>0&&T.useMultisampledRTT(R)===!1?et=Pt.get(R).__webglMultisampledFramebuffer:Array.isArray(ee)?et=ee[tt]:et=ee,E.copy(R.viewport),F.copy(R.scissor),K=R.scissorTest}else E.copy(ct).multiplyScalar(J).floor(),F.copy(ht).multiplyScalar(J).floor(),K=Et;if(ot.bindFramebuffer(U.FRAMEBUFFER,et)&&_t.drawBuffers&&nt&&ot.drawBuffers(R,et),ot.viewport(E),ot.scissor(F),ot.setScissorTest(K),Ot){let Jt=Pt.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Jt.__webglTexture,tt)}else if(Gt){let Jt=Pt.get(R.texture),Qt=Y||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Jt.__webglTexture,tt||0,Qt)}Z=-1},this.readRenderTargetPixels=function(R,Y,tt,nt,et,Ot,Gt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let jt=Pt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Gt!==void 0&&(jt=jt[Gt]),jt){ot.bindFramebuffer(U.FRAMEBUFFER,jt);try{let Jt=R.texture,Qt=Jt.format,ee=Jt.type;if(Qt!==si&&dt.convert(Qt)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let ie=ee===ya&&(at.has("EXT_color_buffer_half_float")||_t.isWebGL2&&at.has("EXT_color_buffer_float"));if(ee!==is&&dt.convert(ee)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ee===ts&&(_t.isWebGL2||at.has("OES_texture_float")||at.has("WEBGL_color_buffer_float")))&&!ie){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=R.width-nt&&tt>=0&&tt<=R.height-et&&U.readPixels(Y,tt,nt,et,dt.convert(Qt),dt.convert(ee),Ot)}finally{let Jt=P!==null?Pt.get(P).__webglFramebuffer:null;ot.bindFramebuffer(U.FRAMEBUFFER,Jt)}}},this.copyFramebufferToTexture=function(R,Y,tt=0){let nt=Math.pow(2,-tt),et=Math.floor(Y.image.width*nt),Ot=Math.floor(Y.image.height*nt);T.setTexture2D(Y,0),U.copyTexSubImage2D(U.TEXTURE_2D,tt,0,0,R.x,R.y,et,Ot),ot.unbindTexture()},this.copyTextureToTexture=function(R,Y,tt,nt=0){let et=Y.image.width,Ot=Y.image.height,Gt=dt.convert(tt.format),jt=dt.convert(tt.type);T.setTexture2D(tt,0),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,tt.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,tt.unpackAlignment),Y.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,nt,R.x,R.y,et,Ot,Gt,jt,Y.image.data):Y.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,nt,R.x,R.y,Y.mipmaps[0].width,Y.mipmaps[0].height,Gt,Y.mipmaps[0].data):U.texSubImage2D(U.TEXTURE_2D,nt,R.x,R.y,Gt,jt,Y.image),nt===0&&tt.generateMipmaps&&U.generateMipmap(U.TEXTURE_2D),ot.unbindTexture()},this.copyTextureToTexture3D=function(R,Y,tt,nt,et=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ot=R.max.x-R.min.x+1,Gt=R.max.y-R.min.y+1,jt=R.max.z-R.min.z+1,Jt=dt.convert(nt.format),Qt=dt.convert(nt.type),ee;if(nt.isData3DTexture)T.setTexture3D(nt,0),ee=U.TEXTURE_3D;else if(nt.isDataArrayTexture||nt.isCompressedArrayTexture)T.setTexture2DArray(nt,0),ee=U.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,nt.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nt.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,nt.unpackAlignment);let ie=U.getParameter(U.UNPACK_ROW_LENGTH),Fe=U.getParameter(U.UNPACK_IMAGE_HEIGHT),yn=U.getParameter(U.UNPACK_SKIP_PIXELS),Me=U.getParameter(U.UNPACK_SKIP_ROWS),Yn=U.getParameter(U.UNPACK_SKIP_IMAGES),Pe=tt.isCompressedTexture?tt.mipmaps[et]:tt.image;U.pixelStorei(U.UNPACK_ROW_LENGTH,Pe.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Pe.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,R.min.x),U.pixelStorei(U.UNPACK_SKIP_ROWS,R.min.y),U.pixelStorei(U.UNPACK_SKIP_IMAGES,R.min.z),tt.isDataTexture||tt.isData3DTexture?U.texSubImage3D(ee,et,Y.x,Y.y,Y.z,Ot,Gt,jt,Jt,Qt,Pe.data):tt.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),U.compressedTexSubImage3D(ee,et,Y.x,Y.y,Y.z,Ot,Gt,jt,Jt,Pe.data)):U.texSubImage3D(ee,et,Y.x,Y.y,Y.z,Ot,Gt,jt,Jt,Qt,Pe),U.pixelStorei(U.UNPACK_ROW_LENGTH,ie),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Fe),U.pixelStorei(U.UNPACK_SKIP_PIXELS,yn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Me),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Yn),et===0&&nt.generateMipmaps&&U.generateMipmap(ee),ot.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?T.setTextureCube(R,0):R.isData3DTexture?T.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?T.setTexture2DArray(R,0):T.setTexture2D(R,0),ot.unbindTexture()},this.resetState=function(){C=0,A=0,P=null,ot.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===$h?"display-p3":"srgb",e.unpackColorSpace=Te.workingColorSpace===Ml?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===je?Ps:up}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Ps?je:Oi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},wh=class extends Ma{};wh.prototype.isWebGL1Renderer=!0;var hl=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ul=class extends Fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},dl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=rh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},bn=new D,ai=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=fi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=fi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=fi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=fi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array),r=Ee(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new oe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Sa=class extends Nn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=ln,h=ln,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _i=class extends oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Mr=new Ce,kf=new Ce,Do=[],Hf=new Rn,Ky=new Ce,ua=new De,da=new On,fl=class extends De{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _i(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ky)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mr),Hf.copy(t.boundingBox).applyMatrix4(Mr),this.boundingBox.union(Hf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mr),da.copy(t.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(da)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ua.geometry=this.geometry,ua.material=this.material,ua.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),da.copy(this.boundingSphere),da.applyMatrix4(n),t.ray.intersectsSphere(da)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Mr),kf.multiplyMatrices(n,Mr),ua.matrixWorld=kf,ua.raycast(t,Do);for(let o=0,a=Do.length;o<a;o++){let l=Do[o];l.instanceId=r,l.object=this,e.push(l)}Do.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new _i(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var oi=class extends rs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Gf=new D,Vf=new D,Wf=new Ce,Zc=new Ls,Uo=new On,wa=class extends Fn{constructor(t=new de,e=new oi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Gf.fromBufferAttribute(e,s-1),Vf.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Gf.distanceTo(Vf);t.setAttribute("lineDistance",new ve(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(s),Uo.radius+=r,t.ray.intersectsSphere(Uo)===!1)return;Wf.copy(s).invert(),Zc.copy(t.ray).applyMatrix4(Wf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new D,h=new D,d=new D,u=new D,f=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){let p=Math.max(0,o.start),S=Math.min(g.count,o.start+o.count);for(let v=p,b=S-1;v<b;v+=f){let C=g.getX(v),A=g.getX(v+1);if(c.fromBufferAttribute(m,C),h.fromBufferAttribute(m,A),Zc.distanceSqToSegment(c,h,u,d)>l)continue;u.applyMatrix4(this.matrixWorld);let Z=t.ray.origin.distanceTo(u);Z<t.near||Z>t.far||e.push({distance:Z,point:d.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,o.start),S=Math.min(m.count,o.start+o.count);for(let v=p,b=S-1;v<b;v+=f){if(c.fromBufferAttribute(m,v),h.fromBufferAttribute(m,v+1),Zc.distanceSqToSegment(c,h,u,d)>l)continue;u.applyMatrix4(this.matrixWorld);let A=t.ray.origin.distanceTo(u);A<t.near||A>t.far||e.push({distance:A,point:d.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Xf=new D,qf=new D,vi=class extends wa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Xf.fromBufferAttribute(e,s),qf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Xf.distanceTo(qf);t.setAttribute("lineDistance",new ve(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var as=class extends rs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yf=new Ce,Eh=new Ls,No=new On,Oo=new D,Is=class extends Fn{constructor(t=new de,e=new as){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(s),No.radius+=r,t.ray.intersectsSphere(No)===!1)return;Yf.copy(s).invert(),Eh.copy(t.ray).applyMatrix4(Yf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=u,_=f;g<_;g++){let m=c.getX(g);Oo.fromBufferAttribute(d,m),$f(Oo,m,l,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,_=f;g<_;g++)Oo.fromBufferAttribute(d,g),$f(Oo,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function $f(i,t,e,n,s,r,o){let a=Eh.distanceSqToPoint(i);if(a<e){let l=new D;Eh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,object:o})}}var Ur=class extends Nn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new mt:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new D,s=[],r=[],o=[],a=new D,l=new Ce;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Je(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Je(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ea=class extends qn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e){let n=e||new mt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Th=class extends Ea{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Jh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Fo=new D,jc=new Jh,Jc=new Jh,Kc=new Jh,Ah=class extends qn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Fo.subVectors(s[0],s[1]).add(s[0]),c=Fo);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Fo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Fo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),jc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,_,m),Jc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,_,m),Kc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(jc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Jc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Kc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(jc.calc(l),Jc.calc(l),Kc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Zf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Qy(i,t){let e=1-i;return e*e*t}function tb(i,t){return 2*(1-i)*i*t}function eb(i,t){return i*i*t}function xa(i,t,e,n){return Qy(i,t)+tb(i,e)+eb(i,n)}function nb(i,t){let e=1-i;return e*e*e*t}function ib(i,t){let e=1-i;return 3*e*e*i*t}function sb(i,t){return 3*(1-i)*i*i*t}function rb(i,t){return i*i*i*t}function _a(i,t,e,n,s){return nb(i,t)+ib(i,e)+sb(i,n)+rb(i,s)}var pl=class extends qn{constructor(t=new mt,e=new mt,n=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_a(t,s.x,r.x,o.x,a.x),_a(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Rh=class extends qn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_a(t,s.x,r.x,o.x,a.x),_a(t,s.y,r.y,o.y,a.y),_a(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ml=class extends qn{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ch=class extends qn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gl=class extends qn{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(xa(t,s.x,r.x,o.x),xa(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ph=class extends qn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(xa(t,s.x,r.x,o.x),xa(t,s.y,r.y,o.y),xa(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nr=class extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Zf(a,l.x,c.x,h.x,d.x),Zf(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},Lh=Object.freeze({__proto__:null,ArcCurve:Th,CatmullRomCurve3:Ah,CubicBezierCurve:pl,CubicBezierCurve3:Rh,EllipseCurve:Ea,LineCurve:ml,LineCurve3:Ch,QuadraticBezierCurve:gl,QuadraticBezierCurve3:Ph,SplineCurve:Nr}),Ih=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Lh[s.type]().fromJSON(s))}return this}},Ta=class extends Ih{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ml(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new gl(this.currentPoint.clone(),new mt(t,e),new mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new pl(this.currentPoint.clone(),new mt(t,e),new mt(n,s),new mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Nr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Ea(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Aa=class i extends de{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Je(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new D,u=new mt,f=new D,g=new D,_=new D,m=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let S=0;S<=e;S++){let v=n+S*h*s,b=Math.sin(v),C=Math.cos(v);for(let A=0;A<=t.length-1;A++){d.x=t[A].x*b,d.y=t[A].y,d.z=t[A].x*C,o.push(d.x,d.y,d.z),u.x=S/e,u.y=A/(t.length-1),a.push(u.x,u.y);let P=l[3*A+0]*b,Z=l[3*A+1],M=l[3*A+0]*C;c.push(P,Z,M)}}for(let S=0;S<e;S++)for(let v=0;v<t.length-1;v++){let b=v+S*t.length,C=b,A=b+t.length,P=b+t.length+1,Z=b+1;r.push(C,A,Z),r.push(P,Z,A)}this.setIndex(r),this.setAttribute("position",new ve(o,3)),this.setAttribute("uv",new ve(a,2)),this.setAttribute("normal",new ve(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},xl=class i extends Aa{constructor(t=1,e=1,n=4,s=8){let r=new Ta;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}};var Bn=class i extends de{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,_=[],m=n/2,p=0;S(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ve(d,3)),this.setAttribute("normal",new ve(u,3)),this.setAttribute("uv",new ve(f,2));function S(){let b=new D,C=new D,A=0,P=(e-t)/n;for(let Z=0;Z<=r;Z++){let M=[],E=Z/r,F=E*(e-t)+t;for(let K=0;K<=s;K++){let $=K/s,L=$*l+a,O=Math.sin(L),q=Math.cos(L);C.x=F*O,C.y=-E*n+m,C.z=F*q,d.push(C.x,C.y,C.z),b.set(O,P,q).normalize(),u.push(b.x,b.y,b.z),f.push($,1-E),M.push(g++)}_.push(M)}for(let Z=0;Z<s;Z++)for(let M=0;M<r;M++){let E=_[M][Z],F=_[M+1][Z],K=_[M+1][Z+1],$=_[M][Z+1];h.push(E,F,$),h.push(F,K,$),A+=6}c.addGroup(p,A,0),p+=A}function v(b){let C=g,A=new mt,P=new D,Z=0,M=b===!0?t:e,E=b===!0?1:-1;for(let K=1;K<=s;K++)d.push(0,m*E,0),u.push(0,E,0),f.push(.5,.5),g++;let F=g;for(let K=0;K<=s;K++){let L=K/s*l+a,O=Math.cos(L),q=Math.sin(L);P.x=M*q,P.y=m*E,P.z=M*O,d.push(P.x,P.y,P.z),u.push(0,E,0),A.x=O*.5+.5,A.y=q*.5*E+.5,f.push(A.x,A.y),g++}for(let K=0;K<s;K++){let $=C+K,L=F+K;b===!0?h.push(L,L+1,$):h.push(L+1,L,$),Z+=3}c.addGroup(p,Z,b===!0?1:2),p+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var zi=class extends Ta{constructor(t){super(t),this.uuid=mi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ta().fromJSON(s))}return this}},ab={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Mp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,d,u,f;if(n&&(r=ub(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)d=i[g],u=i[g+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Ra(r,o,e,a,l,f,0),o}};function Mp(i,t,e,n,s){let r,o;if(s===Mb(i,t,e,n)>0)for(r=t;r<e;r+=n)o=jf(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=jf(r,i[r],i[r+1],o);return o&&Tl(o,o.next)&&(Pa(o),o=o.next),o}function Ds(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Tl(e,e.next)||Be(e.prev,e,e.next)===0)){if(Pa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ra(i,t,e,n,s,r,o){if(!i)return;!o&&r&&gb(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?lb(i,n,s,r):ob(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Pa(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=cb(Ds(i),t,e),Ra(i,t,e,n,s,r,2)):o===2&&hb(i,t,e,n,s,r):Ra(Ds(i),t,e,n,s,r,1);break}}}function ob(i){let t=i.prev,e=i,n=i.next;if(Be(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Tr(s,a,r,l,o,c,g.x,g.y)&&Be(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function lb(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Be(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<d?h<u?h:u:d<u?d:u,_=a>l?a>c?a:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,p=Dh(f,g,t,e,n),S=Dh(_,m,t,e,n),v=i.prevZ,b=i.nextZ;for(;v&&v.z>=p&&b&&b.z<=S;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Tr(a,h,l,d,c,u,v.x,v.y)&&Be(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=f&&b.x<=_&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&Tr(a,h,l,d,c,u,b.x,b.y)&&Be(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Tr(a,h,l,d,c,u,v.x,v.y)&&Be(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=S;){if(b.x>=f&&b.x<=_&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&Tr(a,h,l,d,c,u,b.x,b.y)&&Be(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function cb(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Tl(s,r)&&Sp(s,n,n.next,r)&&Ca(s,r)&&Ca(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Pa(n),Pa(n.next),n=i=r),n=n.next}while(n!==i);return Ds(n)}function hb(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&vb(o,a)){let l=wp(o,a);o=Ds(o,o.next),l=Ds(l,l.next),Ra(o,t,e,n,s,r,0),Ra(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ub(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Mp(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(_b(c));for(s.sort(db),r=0;r<s.length;r++)e=fb(s[r],e);return e}function db(i,t){return i.x-t.x}function fb(i,t){let e=pb(i,t);if(!e)return t;let n=wp(e,i);return Ds(n,n.next),Ds(e,e.next)}function pb(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Tr(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),Ca(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&mb(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function mb(i,t){return Be(i.prev,i,t.prev)<0&&Be(t.next,i,i.next)<0}function gb(i,t,e,n){let s=i;do s.z===0&&(s.z=Dh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,xb(s)}function xb(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Dh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function _b(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Tr(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function vb(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!yb(i,t)&&(Ca(i,t)&&Ca(t,i)&&bb(i,t)&&(Be(i.prev,i,t.prev)||Be(i,t.prev,t))||Tl(i,t)&&Be(i.prev,i,i.next)>0&&Be(t.prev,t,t.next)>0)}function Be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Tl(i,t){return i.x===t.x&&i.y===t.y}function Sp(i,t,e,n){let s=zo(Be(i,t,e)),r=zo(Be(i,t,n)),o=zo(Be(e,n,i)),a=zo(Be(e,n,t));return!!(s!==r&&o!==a||s===0&&Bo(i,e,t)||r===0&&Bo(i,n,t)||o===0&&Bo(e,i,n)||a===0&&Bo(e,t,n))}function Bo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function zo(i){return i>0?1:i<0?-1:0}function yb(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Sp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ca(i,t){return Be(i.prev,i,i.next)<0?Be(i,t,i.next)>=0&&Be(i,i.prev,t)>=0:Be(i,t,i.prev)<0||Be(i,i.next,t)<0}function bb(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function wp(i,t){let e=new Uh(i.i,i.x,i.y),n=new Uh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function jf(i,t,e,n){let s=new Uh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Pa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Uh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Mb(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var gi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Jf(t),Kf(n,t);let o=t.length;e.forEach(Jf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Kf(n,e[l]);let a=ab.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Jf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Kf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var La=class i extends de{constructor(t=new zi([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ve(s,3)),this.setAttribute("uv",new ve(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Sb,v,b=!1,C,A,P,Z;p&&(v=p.getSpacedPoints(h),b=!0,u=!1,C=p.computeFrenetFrames(h,!1),A=new D,P=new D,Z=new D),u||(m=0,f=0,g=0,_=0);let M=a.extractPoints(c),E=M.shape,F=M.holes;if(!gi.isClockWise(E)){E=E.reverse();for(let U=0,Mt=F.length;U<Mt;U++){let at=F[U];gi.isClockWise(at)&&(F[U]=at.reverse())}}let $=gi.triangulateShape(E,F),L=E;for(let U=0,Mt=F.length;U<Mt;U++){let at=F[U];E=E.concat(at)}function O(U,Mt,at){return Mt||console.error("THREE.ExtrudeGeometry: vec does not exist"),U.clone().addScaledVector(Mt,at)}let q=E.length,J=$.length;function j(U,Mt,at){let _t,ot,Vt,Pt=U.x-Mt.x,T=U.y-Mt.y,y=at.x-U.x,W=at.y-U.y,xt=Pt*Pt+T*T,gt=Pt*W-T*y;if(Math.abs(gt)>Number.EPSILON){let V=Math.sqrt(xt),ft=Math.sqrt(y*y+W*W),rt=Mt.x-T/V,St=Mt.y+Pt/V,Lt=at.x-W/ft,Nt=at.y+y/ft,lt=((Lt-rt)*W-(Nt-St)*y)/(Pt*W-T*y);_t=rt+Pt*lt-U.x,ot=St+T*lt-U.y;let ae=_t*_t+ot*ot;if(ae<=2)return new mt(_t,ot);Vt=Math.sqrt(ae/2)}else{let V=!1;Pt>Number.EPSILON?y>Number.EPSILON&&(V=!0):Pt<-Number.EPSILON?y<-Number.EPSILON&&(V=!0):Math.sign(T)===Math.sign(W)&&(V=!0),V?(_t=-T,ot=Pt,Vt=Math.sqrt(xt)):(_t=Pt,ot=T,Vt=Math.sqrt(xt/2))}return new mt(_t/Vt,ot/Vt)}let G=[];for(let U=0,Mt=L.length,at=Mt-1,_t=U+1;U<Mt;U++,at++,_t++)at===Mt&&(at=0),_t===Mt&&(_t=0),G[U]=j(L[U],L[at],L[_t]);let ct=[],ht,Et=G.concat();for(let U=0,Mt=F.length;U<Mt;U++){let at=F[U];ht=[];for(let _t=0,ot=at.length,Vt=ot-1,Pt=_t+1;_t<ot;_t++,Vt++,Pt++)Vt===ot&&(Vt=0),Pt===ot&&(Pt=0),ht[_t]=j(at[_t],at[Vt],at[Pt]);ct.push(ht),Et=Et.concat(ht)}for(let U=0;U<m;U++){let Mt=U/m,at=f*Math.cos(Mt*Math.PI/2),_t=g*Math.sin(Mt*Math.PI/2)+_;for(let ot=0,Vt=L.length;ot<Vt;ot++){let Pt=O(L[ot],G[ot],_t);Ct(Pt.x,Pt.y,-at)}for(let ot=0,Vt=F.length;ot<Vt;ot++){let Pt=F[ot];ht=ct[ot];for(let T=0,y=Pt.length;T<y;T++){let W=O(Pt[T],ht[T],_t);Ct(W.x,W.y,-at)}}}let Q=g+_;for(let U=0;U<q;U++){let Mt=u?O(E[U],Et[U],Q):E[U];b?(P.copy(C.normals[0]).multiplyScalar(Mt.x),A.copy(C.binormals[0]).multiplyScalar(Mt.y),Z.copy(v[0]).add(P).add(A),Ct(Z.x,Z.y,Z.z)):Ct(Mt.x,Mt.y,0)}for(let U=1;U<=h;U++)for(let Mt=0;Mt<q;Mt++){let at=u?O(E[Mt],Et[Mt],Q):E[Mt];b?(P.copy(C.normals[U]).multiplyScalar(at.x),A.copy(C.binormals[U]).multiplyScalar(at.y),Z.copy(v[U]).add(P).add(A),Ct(Z.x,Z.y,Z.z)):Ct(at.x,at.y,d/h*U)}for(let U=m-1;U>=0;U--){let Mt=U/m,at=f*Math.cos(Mt*Math.PI/2),_t=g*Math.sin(Mt*Math.PI/2)+_;for(let ot=0,Vt=L.length;ot<Vt;ot++){let Pt=O(L[ot],G[ot],_t);Ct(Pt.x,Pt.y,d+at)}for(let ot=0,Vt=F.length;ot<Vt;ot++){let Pt=F[ot];ht=ct[ot];for(let T=0,y=Pt.length;T<y;T++){let W=O(Pt[T],ht[T],_t);b?Ct(W.x,W.y+v[h-1].y,v[h-1].x+at):Ct(W.x,W.y,d+at)}}}st(),yt();function st(){let U=s.length/3;if(u){let Mt=0,at=q*Mt;for(let _t=0;_t<J;_t++){let ot=$[_t];kt(ot[2]+at,ot[1]+at,ot[0]+at)}Mt=h+m*2,at=q*Mt;for(let _t=0;_t<J;_t++){let ot=$[_t];kt(ot[0]+at,ot[1]+at,ot[2]+at)}}else{for(let Mt=0;Mt<J;Mt++){let at=$[Mt];kt(at[2],at[1],at[0])}for(let Mt=0;Mt<J;Mt++){let at=$[Mt];kt(at[0]+q*h,at[1]+q*h,at[2]+q*h)}}n.addGroup(U,s.length/3-U,0)}function yt(){let U=s.length/3,Mt=0;Ut(L,Mt),Mt+=L.length;for(let at=0,_t=F.length;at<_t;at++){let ot=F[at];Ut(ot,Mt),Mt+=ot.length}n.addGroup(U,s.length/3-U,1)}function Ut(U,Mt){let at=U.length;for(;--at>=0;){let _t=at,ot=at-1;ot<0&&(ot=U.length-1);for(let Vt=0,Pt=h+m*2;Vt<Pt;Vt++){let T=q*Vt,y=q*(Vt+1),W=Mt+_t+T,xt=Mt+ot+T,gt=Mt+ot+y,V=Mt+_t+y;qt(W,xt,gt,V)}}}function Ct(U,Mt,at){l.push(U),l.push(Mt),l.push(at)}function kt(U,Mt,at){Ht(U),Ht(Mt),Ht(at);let _t=s.length/3,ot=S.generateTopUV(n,s,_t-3,_t-2,_t-1);Zt(ot[0]),Zt(ot[1]),Zt(ot[2])}function qt(U,Mt,at,_t){Ht(U),Ht(Mt),Ht(_t),Ht(Mt),Ht(at),Ht(_t);let ot=s.length/3,Vt=S.generateSideWallUV(n,s,ot-6,ot-3,ot-2,ot-1);Zt(Vt[0]),Zt(Vt[1]),Zt(Vt[3]),Zt(Vt[1]),Zt(Vt[2]),Zt(Vt[3])}function Ht(U){s.push(l[U*3+0]),s.push(l[U*3+1]),s.push(l[U*3+2])}function Zt(U){r.push(U.x),r.push(U.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return wb(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Lh[s.type]().fromJSON(s)),new i(n,t.options)}},Sb={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new mt(r,o),new mt(a,l),new mt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new mt(o,1-l),new mt(c,1-d),new mt(u,1-g),new mt(_,1-p)]:[new mt(a,1-l),new mt(h,1-d),new mt(f,1-g),new mt(m,1-p)]}};function wb(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var _l=class i extends de{constructor(t=new zi([new mt(0,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ve(s,3)),this.setAttribute("normal",new ve(r,3)),this.setAttribute("uv",new ve(o,2));function c(h){let d=s.length/3,u=h.extractPoints(e),f=u.shape,g=u.holes;gi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let S=g[m];gi.isClockWise(S)===!0&&(g[m]=S.reverse())}let _=gi.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let S=g[m];f=f.concat(S)}for(let m=0,p=f.length;m<p;m++){let S=f[m];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let m=0,p=_.length;m<p;m++){let S=_[m],v=S[0]+d,b=S[1]+d,C=S[2]+d;n.push(v,b,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Eb(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Eb(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var os=class i extends de{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new D,u=new D,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let S=[],v=p/n,b=0;p===0&&o===0?b=.5/e:p===n&&l===Math.PI&&(b=-.5/e);for(let C=0;C<=e;C++){let A=C/e;d.x=-t*Math.cos(s+A*r)*Math.sin(o+v*a),d.y=t*Math.cos(o+v*a),d.z=t*Math.sin(s+A*r)*Math.sin(o+v*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(A+b,1-v),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){let v=h[p][S+1],b=h[p][S],C=h[p+1][S],A=h[p+1][S+1];(p!==0||o>0)&&f.push(v,b,A),(p!==n-1||l<Math.PI)&&f.push(b,C,A)}this.setIndex(f),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(_,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var vl=class extends de{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new D,r=new D;if(t.index!==null){let o=t.attributes.position,a=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start,f=d.count;for(let g=u,_=u+f;g<_;g+=3)for(let m=0;m<3;m++){let p=a.getX(g+m),S=a.getX(g+(m+1)%3);s.fromBufferAttribute(o,p),r.fromBufferAttribute(o,S),Qf(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,d=3*a+(c+1)%3;s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,d),Qf(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new ve(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Qf(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}function ko(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Tb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Or=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nh=class extends Or{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jd,endingEnd:jd}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jd:r=t,a=2*e-n;break;case Kd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jd:o=t,l=2*n-e;break;case Kd:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,p=-u*m+2*u*_-u*g,S=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,v=(-1-f)*m+(1.5+f)*_+.5*g,b=f*m-f*_;for(let C=0;C!==a;++C)r[C]=p*o[h+C]+S*o[c+C]+v*o[l+C]+b*o[d+C];return r}},Oh=class extends Or{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Fh=class extends Or{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},li=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ko(e,this.TimeBufferType),this.values=ko(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ko(t.times,Array),values:ko(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Wo:e=this.InterpolantFactoryMethodDiscrete;break;case Xo:e=this.InterpolantFactoryMethodLinear;break;case Tc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wo;case this.InterpolantFactoryMethodLinear:return Xo;case this.InterpolantFactoryMethodSmooth:return Tc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Tb(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Tc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let _=e[d+g];if(_!==e[u+g]||_!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=Xo;var Us=class extends li{};Us.prototype.ValueTypeName="bool";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=Wo;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var Bh=class extends li{};Bh.prototype.ValueTypeName="color";var zh=class extends li{};zh.prototype.ValueTypeName="number";var kh=class extends Or{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ri.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ia=class extends li{InterpolantFactoryMethodLinear(t){return new kh(this.times,this.values,this.getValueSize(),t)}};Ia.prototype.ValueTypeName="quaternion";Ia.prototype.DefaultInterpolation=Xo;Ia.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends li{};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Wo;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Hh=class extends li{};Hh.prototype.ValueTypeName="vector";var Gh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Ab=new Gh,Vh=class{constructor(t){this.manager=t!==void 0?t:Ab,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Vh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Os=class extends de{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Kh="\\[\\]\\.:\\/",Rb=new RegExp("["+Kh+"]","g"),Qh="[^"+Kh+"]",Cb="[^"+Kh.replace("\\.","")+"]",Pb=/((?:WC+[\/:])*)/.source.replace("WC",Qh),Lb=/(WCOD+)?/.source.replace("WCOD",Cb),Ib=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qh),Db=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qh),Ub=new RegExp("^"+Pb+Lb+Ib+Db+"$"),Nb=["material","materials","bones","map"],Wh=class{constructor(t,e,n){let s=n||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rb,"")}static parseTrackName(t){let e=Ub.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Nb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=Wh;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mM=new Float32Array(1);var Fs=class extends dl{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Da=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Je(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var tp=new D,Ho=new D,yl=class{constructor(t=new D,e=new D){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){tp.subVectors(t,this.start),Ho.subVectors(this.end,this.start);let n=Ho.dot(Ho),r=Ho.dot(tp)/n;return e&&(r=Je(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xh);var Ep={type:"change"},eu={type:"start"},Tp={type:"end"},Al=new Ls,Ap=new ni,Ob=Math.cos(70*Sl.DEG2RAD),Rl=class extends xi{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Bs.ROTATE,MIDDLE:Bs.DOLLY,RIGHT:Bs.PAN},this.touches={ONE:zs.ROTATE,TWO:zs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(I){I.addEventListener("keydown",V),this._domElementKeyEvents=I},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",V),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(Ep),n.update(),r=s.NONE},this.update=function(){let I=new D,pt=new ri().setFromUnitVectors(t.up,new D(0,1,0)),vt=pt.clone().invert(),dt=new D,Dt=new ri,Wt=new D,se=2*Math.PI;return function(wt=null){let N=n.object.position;I.copy(N).sub(n.target),I.applyQuaternion(pt),a.setFromVector3(I),n.autoRotate&&r===s.NONE&&F(M(wt)),n.enableDamping?(a.theta+=l.theta*n.dampingFactor,a.phi+=l.phi*n.dampingFactor):(a.theta+=l.theta,a.phi+=l.phi);let Tt=n.minAzimuthAngle,At=n.maxAzimuthAngle;isFinite(Tt)&&isFinite(At)&&(Tt<-Math.PI?Tt+=se:Tt>Math.PI&&(Tt-=se),At<-Math.PI?At+=se:At>Math.PI&&(At-=se),Tt<=At?a.theta=Math.max(Tt,Math.min(At,a.theta)):a.theta=a.theta>(Tt+At)/2?Math.max(Tt,a.theta):Math.min(At,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&A||n.object.isOrthographicCamera?a.radius=G(a.radius):a.radius=G(a.radius*c),I.setFromSpherical(a),I.applyQuaternion(vt),N.copy(n.target).add(I),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),h.set(0,0,0));let Yt=!1;if(n.zoomToCursor&&A){let Xt=null;if(n.object.isPerspectiveCamera){let pe=I.length();Xt=G(pe*c);let me=pe-Xt;n.object.position.addScaledVector(b,me),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let pe=new D(C.x,C.y,0);pe.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),Yt=!0;let me=new D(C.x,C.y,0);me.unproject(n.object),n.object.position.sub(me).add(pe),n.object.updateMatrixWorld(),Xt=I.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;Xt!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(Xt).add(n.object.position):(Al.origin.copy(n.object.position),Al.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(Al.direction))<Ob?t.lookAt(n.target):(Ap.setFromNormalAndCoplanarPoint(n.object.up,n.target),Al.intersectPlane(Ap,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),Yt=!0);return c=1,A=!1,Yt||dt.distanceToSquared(n.object.position)>o||8*(1-Dt.dot(n.object.quaternion))>o||Wt.distanceToSquared(n.target)>0?(n.dispatchEvent(Ep),dt.copy(n.object.position),Dt.copy(n.object.quaternion),Wt.copy(n.target),!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",St),n.domElement.removeEventListener("pointerdown",Pt),n.domElement.removeEventListener("pointercancel",y),n.domElement.removeEventListener("wheel",gt),n.domElement.removeEventListener("pointermove",T),n.domElement.removeEventListener("pointerup",y),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",V),n._domElementKeyEvents=null)};let n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,o=1e-6,a=new Da,l=new Da,c=1,h=new D,d=new mt,u=new mt,f=new mt,g=new mt,_=new mt,m=new mt,p=new mt,S=new mt,v=new mt,b=new D,C=new mt,A=!1,P=[],Z={};function M(I){return I!==null?2*Math.PI/60*n.autoRotateSpeed*I:2*Math.PI/60/60*n.autoRotateSpeed}function E(I){let pt=Math.abs(I)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*pt)}function F(I){l.theta-=I}function K(I){l.phi-=I}let $=function(){let I=new D;return function(vt,dt){I.setFromMatrixColumn(dt,0),I.multiplyScalar(-vt),h.add(I)}}(),L=function(){let I=new D;return function(vt,dt){n.screenSpacePanning===!0?I.setFromMatrixColumn(dt,1):(I.setFromMatrixColumn(dt,0),I.crossVectors(n.object.up,I)),I.multiplyScalar(vt),h.add(I)}}(),O=function(){let I=new D;return function(vt,dt){let Dt=n.domElement;if(n.object.isPerspectiveCamera){let Wt=n.object.position;I.copy(Wt).sub(n.target);let se=I.length();se*=Math.tan(n.object.fov/2*Math.PI/180),$(2*vt*se/Dt.clientHeight,n.object.matrix),L(2*dt*se/Dt.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?($(vt*(n.object.right-n.object.left)/n.object.zoom/Dt.clientWidth,n.object.matrix),L(dt*(n.object.top-n.object.bottom)/n.object.zoom/Dt.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function q(I){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c/=I:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function J(I){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c*=I:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function j(I,pt){if(!n.zoomToCursor)return;A=!0;let vt=n.domElement.getBoundingClientRect(),dt=I-vt.left,Dt=pt-vt.top,Wt=vt.width,se=vt.height;C.x=dt/Wt*2-1,C.y=-(Dt/se)*2+1,b.set(C.x,C.y,1).unproject(n.object).sub(n.object.position).normalize()}function G(I){return Math.max(n.minDistance,Math.min(n.maxDistance,I))}function ct(I){d.set(I.clientX,I.clientY)}function ht(I){j(I.clientX,I.clientX),p.set(I.clientX,I.clientY)}function Et(I){g.set(I.clientX,I.clientY)}function Q(I){u.set(I.clientX,I.clientY),f.subVectors(u,d).multiplyScalar(n.rotateSpeed);let pt=n.domElement;F(2*Math.PI*f.x/pt.clientHeight),K(2*Math.PI*f.y/pt.clientHeight),d.copy(u),n.update()}function st(I){S.set(I.clientX,I.clientY),v.subVectors(S,p),v.y>0?q(E(v.y)):v.y<0&&J(E(v.y)),p.copy(S),n.update()}function yt(I){_.set(I.clientX,I.clientY),m.subVectors(_,g).multiplyScalar(n.panSpeed),O(m.x,m.y),g.copy(_),n.update()}function Ut(I){j(I.clientX,I.clientY),I.deltaY<0?J(E(I.deltaY)):I.deltaY>0&&q(E(I.deltaY)),n.update()}function Ct(I){let pt=!1;switch(I.code){case n.keys.UP:I.ctrlKey||I.metaKey||I.shiftKey?K(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):O(0,n.keyPanSpeed),pt=!0;break;case n.keys.BOTTOM:I.ctrlKey||I.metaKey||I.shiftKey?K(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):O(0,-n.keyPanSpeed),pt=!0;break;case n.keys.LEFT:I.ctrlKey||I.metaKey||I.shiftKey?F(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):O(n.keyPanSpeed,0),pt=!0;break;case n.keys.RIGHT:I.ctrlKey||I.metaKey||I.shiftKey?F(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):O(-n.keyPanSpeed,0),pt=!0;break}pt&&(I.preventDefault(),n.update())}function kt(I){if(P.length===1)d.set(I.pageX,I.pageY);else{let pt=ae(I),vt=.5*(I.pageX+pt.x),dt=.5*(I.pageY+pt.y);d.set(vt,dt)}}function qt(I){if(P.length===1)g.set(I.pageX,I.pageY);else{let pt=ae(I),vt=.5*(I.pageX+pt.x),dt=.5*(I.pageY+pt.y);g.set(vt,dt)}}function Ht(I){let pt=ae(I),vt=I.pageX-pt.x,dt=I.pageY-pt.y,Dt=Math.sqrt(vt*vt+dt*dt);p.set(0,Dt)}function Zt(I){n.enableZoom&&Ht(I),n.enablePan&&qt(I)}function U(I){n.enableZoom&&Ht(I),n.enableRotate&&kt(I)}function Mt(I){if(P.length==1)u.set(I.pageX,I.pageY);else{let vt=ae(I),dt=.5*(I.pageX+vt.x),Dt=.5*(I.pageY+vt.y);u.set(dt,Dt)}f.subVectors(u,d).multiplyScalar(n.rotateSpeed);let pt=n.domElement;F(2*Math.PI*f.x/pt.clientHeight),K(2*Math.PI*f.y/pt.clientHeight),d.copy(u)}function at(I){if(P.length===1)_.set(I.pageX,I.pageY);else{let pt=ae(I),vt=.5*(I.pageX+pt.x),dt=.5*(I.pageY+pt.y);_.set(vt,dt)}m.subVectors(_,g).multiplyScalar(n.panSpeed),O(m.x,m.y),g.copy(_)}function _t(I){let pt=ae(I),vt=I.pageX-pt.x,dt=I.pageY-pt.y,Dt=Math.sqrt(vt*vt+dt*dt);S.set(0,Dt),v.set(0,Math.pow(S.y/p.y,n.zoomSpeed)),q(v.y),p.copy(S);let Wt=(I.pageX+pt.x)*.5,se=(I.pageY+pt.y)*.5;j(Wt,se)}function ot(I){n.enableZoom&&_t(I),n.enablePan&&at(I)}function Vt(I){n.enableZoom&&_t(I),n.enableRotate&&Mt(I)}function Pt(I){n.enabled!==!1&&(P.length===0&&(n.domElement.setPointerCapture(I.pointerId),n.domElement.addEventListener("pointermove",T),n.domElement.addEventListener("pointerup",y)),Lt(I),I.pointerType==="touch"?ft(I):W(I))}function T(I){n.enabled!==!1&&(I.pointerType==="touch"?rt(I):xt(I))}function y(I){Nt(I),P.length===0&&(n.domElement.releasePointerCapture(I.pointerId),n.domElement.removeEventListener("pointermove",T),n.domElement.removeEventListener("pointerup",y)),n.dispatchEvent(Tp),r=s.NONE}function W(I){let pt;switch(I.button){case 0:pt=n.mouseButtons.LEFT;break;case 1:pt=n.mouseButtons.MIDDLE;break;case 2:pt=n.mouseButtons.RIGHT;break;default:pt=-1}switch(pt){case Bs.DOLLY:if(n.enableZoom===!1)return;ht(I),r=s.DOLLY;break;case Bs.ROTATE:if(I.ctrlKey||I.metaKey||I.shiftKey){if(n.enablePan===!1)return;Et(I),r=s.PAN}else{if(n.enableRotate===!1)return;ct(I),r=s.ROTATE}break;case Bs.PAN:if(I.ctrlKey||I.metaKey||I.shiftKey){if(n.enableRotate===!1)return;ct(I),r=s.ROTATE}else{if(n.enablePan===!1)return;Et(I),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(eu)}function xt(I){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;Q(I);break;case s.DOLLY:if(n.enableZoom===!1)return;st(I);break;case s.PAN:if(n.enablePan===!1)return;yt(I);break}}function gt(I){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(I.preventDefault(),n.dispatchEvent(eu),Ut(I),n.dispatchEvent(Tp))}function V(I){n.enabled===!1||n.enablePan===!1||Ct(I)}function ft(I){switch(lt(I),P.length){case 1:switch(n.touches.ONE){case zs.ROTATE:if(n.enableRotate===!1)return;kt(I),r=s.TOUCH_ROTATE;break;case zs.PAN:if(n.enablePan===!1)return;qt(I),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case zs.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Zt(I),r=s.TOUCH_DOLLY_PAN;break;case zs.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;U(I),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(eu)}function rt(I){switch(lt(I),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;Mt(I),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;at(I),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;ot(I),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;Vt(I),n.update();break;default:r=s.NONE}}function St(I){n.enabled!==!1&&I.preventDefault()}function Lt(I){P.push(I.pointerId)}function Nt(I){delete Z[I.pointerId];for(let pt=0;pt<P.length;pt++)if(P[pt]==I.pointerId){P.splice(pt,1);return}}function lt(I){let pt=Z[I.pointerId];pt===void 0&&(pt=new mt,Z[I.pointerId]=pt),pt.set(I.pageX,I.pageY)}function ae(I){let pt=I.pointerId===P[0]?P[1]:P[0];return Z[pt]}n.domElement.addEventListener("contextmenu",St),n.domElement.addEventListener("pointerdown",Pt),n.domElement.addEventListener("pointercancel",y),n.domElement.addEventListener("wheel",gt,{passive:!1}),this.update()}};var Rp=new Rn,Cl=new D,ki=class extends Os{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new ve(t,3)),this.setAttribute("uv",new ve(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new Fs(e,6,1);return this.setAttribute("instanceStart",new ai(n,3,0)),this.setAttribute("instanceEnd",new ai(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new Fs(e,6,1);return this.setAttribute("instanceColorStart",new ai(n,3,0)),this.setAttribute("instanceColorEnd",new ai(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new vl(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Rp.setFromBufferAttribute(e),this.boundingBox.union(Rp))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Cl.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Cl)),Cl.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Cl));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(t){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(t)}};Rt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new mt(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};wn.line={uniforms:wl.merge([Rt.common,Rt.fog,Rt.line]),vertexShader:`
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
		`};var Hi=class extends qe{constructor(t){super({type:"LineMaterial",uniforms:wl.clone(wn.line.uniforms),vertexShader:wn.line.vertexShader,fragmentShader:wn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1))}};var Cp=new D,Pp=new D,hn=new Re,un=new Re,yi=new Re,nu=new D,iu=new Ce,dn=new yl,Lp=new D,Pl=new Rn,Ll=new On,bi=new Re,Mi,ks;function Ip(i,t,e){return bi.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),bi.multiplyScalar(1/bi.w),bi.x=ks/e.width,bi.y=ks/e.height,bi.applyMatrix4(i.projectionMatrixInverse),bi.multiplyScalar(1/bi.w),Math.abs(Math.max(bi.x,bi.y))}function Fb(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,s.count);for(let a=0,l=o;a<l;a++){dn.start.fromBufferAttribute(s,a),dn.end.fromBufferAttribute(r,a),dn.applyMatrix4(e);let c=new D,h=new D;Mi.distanceSqToSegment(dn.start,dn.end,h,c),h.distanceTo(c)<ks*.5&&t.push({point:h,pointOnLine:c,distance:Mi.origin.distanceTo(h),object:i,face:null,faceIndex:a,uv:null,uv1:null})}}function Bb(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,o=i.matrixWorld,a=i.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,h=Math.min(a.instanceCount,l.count),d=-t.near;Mi.at(1,yi),yi.w=1,yi.applyMatrix4(t.matrixWorldInverse),yi.applyMatrix4(n),yi.multiplyScalar(1/yi.w),yi.x*=r.x/2,yi.y*=r.y/2,yi.z=0,nu.copy(yi),iu.multiplyMatrices(t.matrixWorldInverse,o);for(let u=0,f=h;u<f;u++){if(hn.fromBufferAttribute(l,u),un.fromBufferAttribute(c,u),hn.w=1,un.w=1,hn.applyMatrix4(iu),un.applyMatrix4(iu),hn.z>d&&un.z>d)continue;if(hn.z>d){let v=hn.z-un.z,b=(hn.z-d)/v;hn.lerp(un,b)}else if(un.z>d){let v=un.z-hn.z,b=(un.z-d)/v;un.lerp(hn,b)}hn.applyMatrix4(n),un.applyMatrix4(n),hn.multiplyScalar(1/hn.w),un.multiplyScalar(1/un.w),hn.x*=r.x/2,hn.y*=r.y/2,un.x*=r.x/2,un.y*=r.y/2,dn.start.copy(hn),dn.start.z=0,dn.end.copy(un),dn.end.z=0;let _=dn.closestPointToPointParameter(nu,!0);dn.at(_,Lp);let m=Sl.lerp(hn.z,un.z,_),p=m>=-1&&m<=1,S=nu.distanceTo(Lp)<ks*.5;if(p&&S){dn.start.fromBufferAttribute(l,u),dn.end.fromBufferAttribute(c,u),dn.start.applyMatrix4(o),dn.end.applyMatrix4(o);let v=new D,b=new D;Mi.distanceSqToSegment(dn.start,dn.end,b,v),e.push({point:b,pointOnLine:v,distance:Mi.origin.distanceTo(b),object:i,face:null,faceIndex:u,uv:null,uv1:null})}}}var Br=class extends De{constructor(t=new ki,e=new Hi({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let o=0,a=0,l=e.count;o<l;o++,a+=2)Cp.fromBufferAttribute(e,o),Pp.fromBufferAttribute(n,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Cp.distanceTo(Pp);let r=new Fs(s,2,1);return t.setAttribute("instanceDistanceStart",new ai(r,1,0)),t.setAttribute("instanceDistanceEnd",new ai(r,1,1)),this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Mi=t.ray;let o=this.matrixWorld,a=this.geometry,l=this.material;ks=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),Ll.copy(a.boundingSphere).applyMatrix4(o);let c;if(n)c=ks*.5;else{let d=Math.max(s.near,Ll.distanceToPoint(Mi.origin));c=Ip(s,d,l.resolution)}if(Ll.radius+=c,Mi.intersectsSphere(Ll)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Pl.copy(a.boundingBox).applyMatrix4(o);let h;if(n)h=ks*.5;else{let d=Math.max(s.near,Pl.distanceToPoint(Mi.origin));h=Ip(s,d,l.resolution)}Pl.expandByScalar(h),Mi.intersectsBox(Pl)!==!1&&(n?Fb(this,e):Bb(this,s,e))}};var Hs=class extends ki{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setPositions(n),this}setColors(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setColors(n),this}fromLine(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}};var Il=class extends Br{constructor(t=new Hs,e=new Hi({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}};function Dl(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new de,c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Dp(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][u]);let g=Dp(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Dp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let o=new t(r),a=0;for(let c=0;c<i.length;++c)o.set(i[c].array,a),a+=i[c].array.length;let l=new oe(o,e,n);return s!==void 0&&(l.gpuType=s),l}var su={sunny:{grey:0,n:0},"clear-night":{grey:0,n:0},partlycloudy:{grey:.08,n:7},cloudy:{grey:.6,n:15,dark:.35},fog:{grey:.6,n:3,dark:.1,fog:1},windy:{grey:.1,n:6,gust:1},"windy-variant":{grey:.35,n:11,dark:.15,gust:1},rainy:{grey:.7,n:12,dark:.72,rain:.6},pouring:{grey:.9,n:16,dark:.92,rain:1},lightning:{grey:.85,n:12,dark:.85,bolt:1},"lightning-rainy":{grey:.95,n:15,dark:.9,rain:.8,bolt:1},hail:{grey:.8,n:12,dark:.7,snow:.6},snowy:{grey:.6,n:13,dark:.2,snow:1},"snowy-rainy":{grey:.75,n:13,dark:.4,rain:.4,snow:.5},exceptional:{grey:.3,n:6}},Ul=Object.keys(su),Up={"clear-night":"clear",partlycloudy:"partly cloudy","windy-variant":"windy",pouring:"heavy rain",lightning:"thunder","lightning-rainy":"thunderstorm","snowy-rainy":"sleet",exceptional:""},Op=i=>i in Up?Up[i]:i,Fp=(i,t)=>{let e=+i;return!isFinite(e)||i===null||i===""?0:e*({mph:.44704,"km/h":1/3.6,kn:.514444,kt:.514444,"ft/s":.3048}[t]||1)};async function Bp(i,t){let e=await fetch(`https://marine-api.open-meteo.com/v1/marine?latitude=${i.toFixed(1)}&longitude=${t.toFixed(1)}&current=wave_height,wave_direction`,{mode:"cors",credentials:"omit",signal:AbortSignal.timeout?.(15e3)});if(!e.ok)throw new Error("waves HTTP "+e.status);let n=(await e.json()).current||{};if(typeof n.wave_height!="number")throw new Error("no waves for this point");return{m:n.wave_height,from:typeof n.wave_direction=="number"?n.wave_direction:null}}var Gs=16,Np=90,Vs=i=>{let t=Math.sin(i*127.1+11.7)*43758.5453;return t-Math.floor(t)};function zp({group:i,U:t,HALF:e,cell:n,topY:s}){let r={grey:0,n:0,dark:0,rain:0,snow:0,bolt:0,fog:0,wave:0},o={...r},a=!0,l={x:1,z:0,v:3},c=0,h=Array.from({length:Gs},()=>new Re(0,0,0,0)),d={uCl:{value:h},uDark:{value:0},uLit:{value:-1},uRain:{value:0},uSnowf:{value:0},uFall:{value:1},uSlant:{value:new mt},uReal:{value:0},uC:{value:n}},u=($,L,O,q)=>new os(q,14,10).scale(1,.82,1).translate($,L,O),f=Dl([u(0,.3,0,.62),u(-.62,.12,.08,.42),u(.64,.14,-.05,.46),u(.24,.12,.42,.4),u(-.26,.1,-.4,.4),u(1.02,.02,.1,.26),u(-1,.02,0,.25)]);{let $=f.attributes.position;for(let L=0;L<$.count;L++)$.setY(L,Math.max(-.08,$.getY(L)))}let g=new Os;g.index=f.index,g.attributes.position=f.attributes.position,g.attributes.normal=f.attributes.normal,g.instanceCount=Gs,g.setAttribute("aI",new _i(Float32Array.from({length:Gs},($,L)=>L),1));let _=new De(g,new qe({uniforms:{...t,...d},fog:!1,vertexShader:`attribute float aI; uniform vec4 uCl[${Gs}]; varying vec3 vN, vV; varying float vY, vL; uniform float uLit; void main(){ vec4 c = uCl[int(aI + 0.5)]; vN = normal; vV = cameraPosition - (position * c.w + c.xyz); vY = position.y; vL = abs(uLit - aI) < 0.5 ? 1.0 : 0.0; gl_Position = projectionMatrix * viewMatrix * vec4(position * c.w + c.xyz, 1.0); }`,fragmentShader:`uniform vec3 uSun; uniform float uDark, uNight, uDusk, uReal, uTime; varying vec3 vN, vV; varying float vY, vL; void main(){ float l = dot(normalize(vN), uSun) + vY * 0.25;
      vec3 top = mix(vec3(1.0), vec3(0.42, 0.46, 0.55), uDark), low = mix(vec3(0.70, 0.80, 0.92), vec3(0.17, 0.20, 0.29), uDark), c = mix(low, top, uReal > 0.5 ? smoothstep(-0.7, 1.0, l) : smoothstep(0.10, 0.16, l)); c *= mix(vec3(1.0), vec3(1.12, 0.84, 0.76), uDusk * 0.6 * (1.0 - uNight)); c = mix(c, c * vec3(0.13, 0.19, 0.38), uNight); c = mix(c, vec3(1.0, 0.95, 0.72), vL * 0.65);
      gl_FragColor = vec4(c, uReal > 0.5 ? smoothstep(0.05, 0.85, dot(normalize(vN), normalize(vV))) * 0.8 : 1.0);
      #include <colorspace_fragment>
    }`}));_.frustumCulled=!1,i.add(_);let m=new Bn(1,1,1,4,1),p=new Os,S=Gs*Np,v=new Float32Array(S*4);p.index=m.index,p.attributes.position=m.attributes.position,p.instanceCount=S;for(let $=0;$<S;$++){let L=Vs($)*Math.PI*2,O=Math.sqrt(Vs($+.3));v.set([Math.cos(L)*O*1.05,Math.sin(L)*O*.6,Vs($+.6),Math.floor($/Np)],$*4)}p.setAttribute("aO",new _i(v,4));let b=new De(p,new qe({uniforms:{...t,...d},transparent:!0,depthWrite:!1,fog:!1,vertexShader:`attribute vec4 aO; uniform vec4 uCl[${Gs}]; uniform vec2 uSlant; uniform float uTime, uRain, uSnowf, uFall, uC; varying float vS, vF;
      void main(){ vec4 c = uCl[int(aO.w + 0.5)]; float pick = fract(aO.z * 7.31), tot = max(uRain + uSnowf, 0.001); vS = step(uRain / tot, pick); float on = step(fract(aO.z * 13.7), min(1.0, tot)) * step(0.01, c.w);
        float f = fract(aO.z + uTime * mix(0.95, 0.16, vS)), H = max(c.y, 1.0); vF = f;
        vec3 size = mix(vec3(24.0, 620.0, 24.0), vec3(62.0, 62.0, 62.0), vS) * uC * on * smoothstep(500.0, 1300.0, c.w / uC), p = position * size;
        p.xz += uSlant * p.y; vec3 o = vec3(c.x + aO.x * c.w, c.y - f * H, c.z + aO.y * c.w); o.xz -= uSlant * f * H * -1.0; o.x += vS * sin(uTime * 1.3 + aO.z * 40.0) * 160.0 * uC;
        gl_Position = projectionMatrix * viewMatrix * vec4(o + p, 1.0); }`,fragmentShader:`uniform float uNight; varying float vS, vF; void main(){ gl_FragColor = vec4(mix(vec3(0.55, 0.80, 1.0), vec3(1.0), vS) * mix(vec3(1.0), vec3(0.32, 0.42, 0.66), uNight), mix(0.8, 0.95, vS) * smoothstep(0.0, 0.06, vF));
      #include <colorspace_fragment>
    }`}));b.frustumCulled=!1,b.renderOrder=5,i.add(b);let C=[[.08,0],[-.22,-.42],[0,-.42],[-.26,-1],[.24,-.32],[.04,-.32],[.3,0]],A=new De(new _l(new zi(C.map(([$,L])=>new mt($,L)))),new Bi({color:"#ffe14d",side:En,fog:!1}));A.frustumCulled=!1,A.visible=!1,i.add(A);let P=0,Z=0,M=new D;function E($){let L=su[$.condition]||su.sunny;for(let J of["grey","n","dark","rain","snow","bolt","fog"])o[J]=L[J]||0;let O=Math.max($.wind||0,L.gust?9:0),q=(($.windFrom??270)+180)*Math.PI/180;l={x:Math.sin(q),z:-Math.cos(q),v:O},o.wave=Math.max(0,Math.min(8,$.wave??Math.min(3,.021*O*O))),a&&(Object.assign(r,o),a=!1)}function F($,L,O,q){let J=q.position,j=Math.min(.5,Math.max(0,$-c));c=$;let G=O?1:1-Math.exp(-j*1.2);for(let st in r)r[st]+=(o[st]-r[st])*G;d.uDark.value=r.dark,d.uRain.value=r.rain,d.uSnowf.value=r.snow;let ct=Math.min(.55,l.v*.03);d.uSlant.value.set(l.x*ct,l.z*ct);let ht=e*2,Et=(60+l.v*22)*n,Q=s(L)+2300*n;for(let st=0;st<Gs;st++){let yt=(Vs(st+3.1)+$*Et/ht*(.8+Vs(st+9)*.4))%1-.5,Ut=(st*.618034%1-.5)*.94,Ct=(l.x*yt-l.z*Ut)*ht*1.02,kt=(l.z*yt+l.x*Ut)*ht*1.02,qt=Math.min(e-Math.abs(Ct),e-Math.abs(kt))/e,Ht=Math.max(0,Math.min(1,qt*7)),Zt=Math.max(0,Math.min(1,(Math.hypot(Ct,kt)/e-.16)*6)),U=Math.max(0,Math.min(1,r.n-st)),Mt=Q+Vs(st+5)*1500*n,at=Math.hypot(J.x-Ct,J.y-Mt,J.z-kt),_t=Math.max(0,(J.y-Mt)/at),ot=J.y<Mt?Math.max(0,Math.min(1,(at/n-2500)/2500)):Math.max(0,Math.min(1,(at/n-15e3)/12e3));h[st].set(Ct,Mt,kt,Ht*Zt*U*ot*(1-.45*_t*_t)*(1500+Vs(st+7)*1100)*n)}if(_.visible=r.n>.02,b.visible=r.rain+r.snow>.02,r.bolt>.5&&!O){if($>P){let st=Array.from(h.keys()).filter(yt=>h[yt].w<900*n?!1:(M.set(h[yt].x,h[yt].y,h[yt].z).project(q),M.z<1&&Math.abs(M.x)<.92&&Math.abs(M.y)<.95));if(P=st.length?$+2.5+Math.random()*4:$+.5,st.length){let yt=st[Math.floor(Math.random()*st.length)],Ut=h[yt];A.position.set(Ut.x,Ut.y,Ut.z),A.scale.set(Ut.w*1.1,Ut.y*.82,1),Z=$+.38,d.uLit.value=yt}}A.visible=$<Z,A.visible||(d.uLit.value=-1)}else A.visible=!1,d.uLit.value=-1;return r}function K($){d.uReal.value=$?1:0,_.material.transparent=$,_.material.depthWrite=!$,_.renderOrder=$?4:0,_.material.needsUpdate=!0}return{set:E,setReal:K,update:F,face($){A.rotation.y=Math.atan2($.x-A.position.x,$.z-A.position.z)},off(){_.visible=b.visible=A.visible=!1}}}var zr=new D(-.72,.52,.42).normalize(),Si={zenith:"#4aa8e0",horizon:"#ffe9c4",below:"#8fd0d8",shade:"#3b4f94"},ye=i=>({value:new Ft(i)}),Nl=`
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ return vnoise(p) * 0.55 + vnoise(p * 2.13 + 7.1) * 0.29 + vnoise(p * 4.31 + 3.7) * 0.16; }
/* Swell: long crests that bend a little, travelling along uWaveDir. The same phase moves the water and paints it. */
float swell(vec2 p, vec2 dir, float cell, float t){ vec2 q = p / cell; float a = dot(q, dir), b = dot(q, vec2(-dir.y, dir.x)); return a * 0.00262 + 1.15 * sin(b * 0.00058 + 0.7) + 0.5 * sin(b * 0.00143 + a * 0.0003) - t * 0.75; }
float stepAA(float e, float x){ float w = max(fwidth(x), 1e-5); return smoothstep(e - w, e + w, x); }`,zb="float swell(vec2 p, vec2 dir, float cell, float t){ vec2 q = p / cell; float a = dot(q, dir), b = dot(q, vec2(-dir.y, dir.x)); return a * 0.00262 + 1.15 * sin(b * 0.00058 + 0.7) + 0.5 * sin(b * 0.00143 + a * 0.0003) - t * 0.75; }";function ru(i,t,e){let n=a=>{let l=new Float32Array(t*t);for(let d=0;d<l.length;d++)l[d]=a(d)?1e6:0;let c=e,h=e*Math.SQRT2;for(let d=0;d<t;d++)for(let u=0;u<t;u++){let f=d*t+u,g=l[f];u&&(g=Math.min(g,l[f-1]+c)),d&&(g=Math.min(g,l[f-t]+c),u&&(g=Math.min(g,l[f-t-1]+h)),u<t-1&&(g=Math.min(g,l[f-t+1]+h))),l[f]=g}for(let d=t-1;d>=0;d--)for(let u=t-1;u>=0;u--){let f=d*t+u,g=l[f];u<t-1&&(g=Math.min(g,l[f+1]+c)),d<t-1&&(g=Math.min(g,l[f+t]+c),u<t-1&&(g=Math.min(g,l[f+t+1]+h)),u&&(g=Math.min(g,l[f+t-1]+h))),l[f]=g}return l},s=n(a=>i[a]),r=n(a=>!i[a]),o=new Float32Array(t*t);for(let a=0;a<o.length;a++)o[a]=i[a]?s[a]-e/2:e/2-r[a];return o}function Ol(i,t){let e=new Float32Array(t*t),n=new Float32Array(t*t),s=r=>r<0?0:r>t-1?t-1:r;for(let r=0;r<t;r++)for(let o=0;o<t;o++)e[r*t+o]=(i[r*t+s(o-1)]+2*i[r*t+o]+i[r*t+s(o+1)])/4;for(let r=0;r<t;r++)for(let o=0;o<t;o++)n[r*t+o]=(e[s(r-1)*t+o]+2*e[r*t+o]+e[s(r+1)*t+o])/4;return n}var kp=`attribute vec2 aGrad; attribute float aElev, aCoast, aShadow; uniform float uWave, uCell, uHalf, uTime; uniform vec2 uWaveDir; varying vec2 vG, vP; varying float vE, vC, vS, vZ; ${zb}
      void main(){ vG = aGrad; vE = aElev; vC = aCoast; vS = aShadow; vP = position.xz; vec3 P = position;
        if (aCoast > 0.0 && uWave > 0.01) { float lee = smoothstep(200.0, 2600.0, aCoast / uCell) * smoothstep(0.0, 1800.0 * uCell, uHalf - max(abs(P.x), abs(P.z))); P.y += lee * uWave * 42.0 * uCell * (1.0 + sin(swell(P.xz, uWaveDir, uCell, uTime))); }
        vec4 m = viewMatrix * vec4(P, 1.0); vZ = -m.z; gl_Position = projectionMatrix * m; }`;function Hp(i,t){let e=new Sa(i,t,t,Yh);return e.minFilter=e.magFilter=An,e.unpackAlignment=1,e.needsUpdate=!0,e}function Vp({scene:i,posAttr:t,index:e,dem:n,N:s,HALF:r,STEP:o,lat:a,minE:l,maxE:c,maxAircraft:h}){let d=new pi;d.visible=!1,i.add(d);let u={uTime:{value:0},uSun:{value:zr},uHorizon:ye(Si.horizon),uShade:ye(Si.shade),uFog:{value:new mt(2e4,8e4)},uNight:{value:0},uDusk:{value:0},uMoon:{value:new mt(1,0)},uMoonAt:{value:new D(0,1,0)},uMoonSun:{value:new D(1,0,0)},uGrey:{value:0},uWhite:{value:0},uWave:{value:0},uWaveDir:{value:new mt(1,0)},uHalf:{value:r},uCell:{value:r/24e3}},f={...u,uZenith:ye(Si.zenith),uBelow:ye(Si.below)},g=new De(new os(1e3,32,20),new qe({side:cn,depthWrite:!1,depthTest:!1,fog:!1,uniforms:f,vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }",fragmentShader:`uniform vec3 uZenith, uHorizon, uBelow, uSun; uniform float uGrey, uNight, uTime; uniform vec2 uMoon; uniform vec3 uMoonAt, uMoonSun; varying vec3 vD; ${Nl}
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
      }`}));g.frustumCulled=!1,g.renderOrder=-10,d.add(g);let _=Ol(Ol(Float32Array.from(n,V=>Math.max(0,V)),s),s),m=Uint8Array.from(n,V=>V<=0?1:0),p=new Float32Array(s*s*2),S=Float32Array.from(n),v=Ol(ru(m,s,o),s),b=new Float32Array(s*s);for(let V=0;V<s;V++)for(let ft=0;ft<s;ft++){let rt=V*s+ft,St=Math.max(0,ft-1),Lt=Math.min(s-1,ft+1),Nt=Math.max(0,V-1),lt=Math.min(s-1,V+1);p[rt*2]=(_[V*s+Lt]-_[V*s+St])/((Lt-St)*o),p[rt*2+1]=(_[lt*s+ft]-_[Nt*s+ft])/((lt-Nt)*o)}let C=new de;C.setAttribute("position",t),C.setIndex(e),C.setAttribute("aGrad",new oe(p,2)),C.setAttribute("aElev",new oe(S,1));let A=new oe(v,1);C.setAttribute("aCoast",A);let P=new oe(b,1);C.setAttribute("aShadow",P);let Z=Math.max(400,5200-55*Math.abs(a)),M=Math.max(0,l),E=Math.max(c,M+60),F={...u,uEx:{value:1},uRange:{value:new mt(M,E)},uSnow:{value:Z},uLamp:{value:1},cSand:ye("#f6dc9a"),cG1:ye("#b9dc68"),cG2:ye("#86c95a"),cG3:ye("#4fae5c"),cG4:ye("#2f8f62"),cAlp:ye("#c3b36f"),cRock:ye("#a98d78"),cRock2:ye("#8d7470"),cSnow:ye("#fbfdff"),cS1:ye("#7fe3d6"),cS2:ye("#45c3d6"),cS3:ye("#2a9ccb"),cS4:ye("#2279b5"),cFoam:ye("#f4fffb"),uLake:{value:Hp(new Uint8Array(1),1)},uFine:{value:new mt(1,1)}},K=new De(C,new qe({uniforms:F,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,fog:!1,vertexShader:kp,fragmentShader:`uniform float uTime, uEx, uSnow, uCell, uHalf, uGrey, uWhite, uWave, uNight, uDusk, uLamp; uniform vec2 uWaveDir; uniform sampler2D uLake; uniform vec2 uRange, uFog, uFine; uniform vec3 uSun, uHorizon, uShade;
      uniform vec3 cSand, cG1, cG2, cG3, cG4, cAlp, cRock, cRock2, cSnow, cS1, cS2, cS3, cS4, cFoam;
      varying vec2 vG, vP; varying float vE, vC, vS, vZ; ${Nl}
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
      }`}));K.frustumCulled=!1,d.add(K);let $=new Sa(new Uint8Array([90,100,80,255]),1,1);$.colorSpace=je,$.needsUpdate=!0;let L={...F,uSat:{value:$},uSat2:{value:$},uSatOn:{value:0},uSat2On:{value:0},uIn:{value:1},uTint:{value:new Re(1,1,1,1)}},O=K.material,q=new qe({uniforms:L,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,fog:!1,vertexShader:kp,fragmentShader:`uniform float uTime, uEx, uCell, uHalf, uGrey, uWhite, uWave, uNight, uDusk, uSatOn, uSat2On, uIn; uniform vec2 uWaveDir, uFog, uRange; uniform vec3 uSun, uHorizon; uniform vec4 uTint; uniform sampler2D uSat, uSat2;
      varying vec2 vG, vP; varying float vE, vC, vS, vZ; ${Nl}
      void main(){
        vec2 q = vP / uCell; vec3 img = texture2D(uSat, (vP / uHalf + 1.0) * 0.5).rgb; float e = max(abs(vP.x), abs(vP.y)) / uIn;
        if (uSat2On > 0.5 && e < 1.0) img = mix(img, texture2D(uSat2, (vP / uIn + 1.0) * 0.5).rgb, 1.0 - smoothstep(0.82, 1.0, e));
        float lum = dot(img, vec3(0.3, 0.6, 0.1));
        /* Water in the picture itself. The height data and the picture do not agree on every shore, so near the coast the picture decides. */
        float wet = uSatOn * smoothstep(0.98, 1.22, img.b / (img.g + 0.0015)) * smoothstep(1.2, 1.9, img.b / (img.r + 0.0015)) * (1.0 - smoothstep(0.10, 0.20, lum)) * smoothstep(-4200.0, -2600.0, vC / uCell) * (1.0 - smoothstep(25.0, 60.0, vE));
        img = mix(vec3(lum), img, uTint.w) * uTint.rgb;
        float t = clamp((vE - uRange.x) / (uRange.y - uRange.x), 0.0, 1.0); img = mix(mix(vec3(0.11, 0.15, 0.07), vec3(0.20, 0.18, 0.13), t), img, uSatOn);
        vec3 n = normalize(vec3(-vG.x * uEx, 1.0, -vG.y * uEx)); float l = dot(n, uSun), sl = length(vG);
        float shade = mix(0.42, 1.34, smoothstep(-0.15, 1.0, l)) * (1.0 - 0.34 * smoothstep(0.0, 70.0, vS) * (1.0 - 0.7 * uGrey)); shade = mix(shade, 0.92, uGrey * 0.55);
        vec3 c = img * shade;
        float sn = uWhite * smoothstep(-0.10, 0.22, fbm(q / 420.0) - 0.42 + (0.35 - sl) * 0.5); c = mix(c, vec3(0.74, 0.79, 0.87) * shade, sn * 0.88);
        if (vC > 0.0 || wet > 0.01) {
          float d = max(0.0, vC / uCell), far = smoothstep(300.0, 9000.0, d), lee = smoothstep(300.0, 2400.0, d), big = min(1.0, uWave / 3.5);
          float ph = swell(vP, uWaveDir, uCell, uTime), cr = sin(ph), rip = fbm(q / 130.0 + uWaveDir * uTime * 0.35) - 0.5, rip2 = fbm(q / 52.0 - uWaveDir * uTime * 0.5) - 0.5;
          vec3 V = normalize(cameraPosition - vec3(vP.x, 0.0, vP.y)); vec3 wn = normalize(vec3((rip + rip2 * 0.6) * 0.30 - uWaveDir.x * cos(ph) * 0.16 * big * lee, 1.0, (rip2 - rip * 0.6) * 0.30 - uWaveDir.y * cos(ph) * 0.16 * big * lee));
          float fr = 0.03 + 0.75 * pow(1.0 - max(0.0, dot(wn, V)), 4.0); vec3 sea = mix(vec3(0.020, 0.105, 0.130), vec3(0.006, 0.034, 0.068), far);
          sea = sea * (0.86 + 0.9 * dot(wn, uSun) * 0.4) * (1.0 + 0.22 * big * lee * cos(ph + 0.5)); sea = mix(sea, uHorizon * mix(0.62, 0.8, uGrey), fr);
          sea += vec3(1.0, 0.93, 0.8) * pow(max(0.0, dot(reflect(-uSun, wn), V)), 90.0) * 0.55 * (1.0 - uGrey) * (1.0 - uNight);
          vec2 k = vec2(dot(q, vec2(-uWaveDir.y, uWaveDir.x)) / 620.0, floor((ph - 1.5708) / 6.28318 + 0.5) * 3.7); float cap = vnoise(k) * 0.7 + vnoise(k * vec2(3.3, 1.0) + 5.0) * 0.3;
          sea = mix(sea, vec3(0.72, 0.78, 0.80), lee * smoothstep(0.0, 0.22, cap - (0.84 - 0.20 * big) - (1.0 - cr) * 3.2 + rip2 * 0.16) * 0.62);
          c = mix(c, sea, max(max(smoothstep(90.0, 650.0, d), wet), (1.0 - uSatOn) * step(0.0, vC)));
          float br = sin(uTime * 0.6 + fbm(q / 1700.0) * 14.0), surf = 28.0 + min(uWave, 6.0) * (17.0 + 7.0 * br); c = mix(c, vec3(0.78, 0.82, 0.82), (1.0 - smoothstep(surf * 0.3, surf * 1.7, d + (rip + rip2) * 90.0)) * 0.55 * step(0.0, vC) * (1.0 - 0.9 * wet));
        }
        c = mix(c, dot(c, vec3(0.3, 0.6, 0.1)) * vec3(0.92, 0.99, 1.06), uGrey * 0.45) * (1.0 - 0.18 * uGrey);
        c = mix(c, c * vec3(0.13, 0.20, 0.40) + vec3(0.002, 0.005, 0.016), uNight) * mix(vec3(1.0), vec3(1.30, 0.84, 0.68), uDusk * (1.0 - uNight));
        c = mix(c, uHorizon, smoothstep(uFog.x, uFog.y, vZ) * 0.78);
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`}),J=r*.075,j=(s-1)*4,G=new Float32Array(j*6*3),ct=new Float32Array(j*6),ht=new Float32Array(j*6),Et=new Float32Array(j*6*3),Q=[];for(let[V,ft]of[[rt=>(s-1)*s+rt,[0,1]],[rt=>s-1-rt,[0,-1]],[rt=>(s-1-rt)*s+s-1,[1,0]],[rt=>rt*s,[-1,0]]])for(let rt=0;rt<s-1;rt++)Q.push([V(rt),V(rt+1),ft]);let st=new de;for(let[V,ft,rt]of[["position",G,3],["aTop",ct,1],["aSea",ht,1],["normal",Et,3]])st.setAttribute(V,new oe(ft,rt));let yt=new De(st,new qe({side:En,fog:!1,uniforms:{...u,uDepth:{value:J},c1:ye("#6fb557"),c2:ye("#b98556"),c3:ye("#9a6a48"),c4:ye("#7b5342"),cW:ye("#3fb2d2"),cW2:ye("#2a86bd"),cSand:ye("#e6c787")},vertexShader:"attribute float aTop, aSea; varying float vT, vW, vZ; varying vec3 vP, vN; void main(){ vT = aTop; vW = aSea; vP = position; vN = normal; vec4 m = viewMatrix * vec4(position, 1.0); vZ = -m.z; gl_Position = projectionMatrix * m; }",fragmentShader:`uniform float uDepth, uNight, uDusk; uniform vec2 uFog; uniform vec3 uSun, uHorizon, uShade, c1, c2, c3, c4, cW, cW2, cSand; varying float vT, vW, vZ; varying vec3 vP, vN; ${Nl}
      void main(){ float along = (vP.x + vP.z) / uDepth, w = fbm(vec2(along * 1.6, vP.y / uDepth * 2.0)) - 0.5, d = (vT - vP.y) / uDepth, y = -vP.y / uDepth + w * 0.16;
        vec3 soil = mix(c1, c2, stepAA(0.055, d + w * 0.04)); soil = mix(soil, c3, stepAA(0.34, y)); soil = mix(soil, c4, stepAA(0.70, y));
        vec3 sea = mix(cW, cW2, stepAA(0.22, y)); sea = mix(sea, cSand, stepAA(0.58, y)); sea = mix(sea, c3, stepAA(0.74, y));
        vec3 c = mix(soil, sea, stepAA(0.5, vW)); float l = dot(vN, uSun);
        c = mix(c, c * mix(vec3(1.0), uShade * 2.4, 0.5) * 0.72, 1.0 - smoothstep(0.0, 0.05, l));
        c = mix(c, c * vec3(0.13, 0.215, 0.45) + vec3(0.002, 0.007, 0.024), uNight) * mix(vec3(1.0), vec3(1.30, 0.80, 0.66), uDusk * (1.0 - uNight));
        c = mix(c, uHorizon, smoothstep(uFog.x, uFog.y, vZ) * 0.8);
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`}));yt.frustumCulled=!1,d.add(yt);function Ut(V){F.uEx.value=V;let ft=t.array,rt=Math.abs(zr.x),St=Math.abs(zr.z),Lt=zr.x>0?1:-1,Nt=zr.z>0?1:-1,lt=St/rt,ae=o*Math.hypot(1,lt)*zr.y/Math.hypot(rt,St),I=new Float32Array(s*s);for(let dt=0;dt<s;dt++){let Dt=Lt>0?s-1-dt:dt;for(let Wt=0;Wt<s;Wt++){let se=Wt*s+Dt,Kt=ft[se*3+1],wt=Kt,N=Wt+Nt*lt;if(dt&&N>=0&&N<=s-1){let Tt=Math.min(s-2,Math.floor(N)),At=N-Tt,Yt=Dt+Lt;wt=Math.max(Kt,I[Tt*s+Yt]*(1-At)+I[(Tt+1)*s+Yt]*At-ae)}I[se]=wt,b[se]=wt-Kt}}P.needsUpdate=!0;let pt=0,vt=(dt,Dt,Wt)=>{G.set([ft[dt*3],Dt,ft[dt*3+2]],pt*3),Et.set([Wt[0],0,Wt[1]],pt*3),ct[pt]=ft[dt*3+1],ht[pt]=m[dt],pt++};for(let[dt,Dt,Wt]of Q){let se=ft[dt*3+1],Kt=ft[Dt*3+1];vt(dt,se,Wt),vt(dt,-J,Wt),vt(Dt,Kt,Wt),vt(Dt,Kt,Wt),vt(dt,-J,Wt),vt(Dt,-J,Wt)}for(let dt of["position","aTop","aSea","normal"])st.attributes[dt].needsUpdate=!0}function Ct({sea:V,lake:ft,m:rt,fine:St}){for(let Lt=0;Lt<m.length;Lt++)m[Lt]=n[Lt]<=0&&V[Lt]?1:0;if(ft.includes(1)){let Lt=ru(ft,rt,St),Nt=new Uint8Array(rt*rt);for(let lt=0;lt<Nt.length;lt++)Nt[lt]=Math.max(0,Math.min(255,Math.round(128+Lt[lt]/8)));F.uLake.value.dispose(),F.uLake.value=Hp(Nt,rt),F.uFine.value.set(St,rt)}v.set(Ol(ru(m,s,o),s)),A.needsUpdate=!0,Ut(F.uEx.value)}let kt=zp({group:d,U:u,HALF:r,cell:r/24e3,topY:V=>c*V}),qt={zenith:new Ft(Si.zenith),horizon:new Ft(Si.horizon),below:new Ft(Si.below)},Ht={zenith:new Ft("#7f93a6"),horizon:new Ft("#d3dbe0"),below:new Ft("#93a9b4")},Zt=!1;function U(V){if(Zt=!!V,!V){kt.off(),u.uGrey.value=u.uWhite.value=u.uWave.value=0,_t(0);return}if(kt.set(V),V.waveFrom!==null&&V.waveFrom!==void 0||V.windFrom!==void 0){let ft=((V.waveFrom??V.windFrom)+180)*Math.PI/180;u.uWaveDir.value.set(Math.sin(ft),-Math.cos(ft))}}let Mt={dusk:["#5566b0","#ff9d63","#7a78ab"],night:["#070f2b","#22376c","#0e1d42"],murk:["#0d1424","#1e2a44","#111b30"]},at=new Ft;for(let V in Mt)Mt[V]=Mt[V].map(ft=>new Ft(ft));function _t(V){let ft=u.uNight.value,rt=u.uDusk.value*(1-.75*V);[[f.uZenith,"zenith"],[u.uHorizon,"horizon"],[f.uBelow,"below"]].forEach(([St,Lt],Nt)=>St.value.lerpColors(qt[Lt],Ht[Lt],V).lerp(Mt.night[Nt],ft).lerp(at.copy(Mt.murk[Nt]),ft*V).lerp(Mt.dusk[Nt],rt*(1-.55*ft)*.85))}function ot(V,ft,rt){u.uNight.value=V,u.uDusk.value=ft,u.uMoon.value.set(rt.lit,Math.max(0,Math.min(1,(rt.up+1.5)/2))),u.uMoonAt.value.copy(rt.at),u.uMoonSun.value.copy(rt.toSun),_t(u.uGrey.value)}function Vt(){let V=-1;for(let ft=0;ft<v.length;ft++)m[ft]&&(V<0||v[ft]>v[V])&&(V=ft);return V<0||v[V]<2e3?null:{x:-r+V%s*o,z:-r+Math.floor(V/s)*o}}let Pt={cartoon:["#6fb557","#b98556","#9a6a48","#7b5342","#3fb2d2","#2a86bd","#e6c787"],real:["#4a5138","#5b5140","#4b4236","#3a342c","#1f5468","#123a50","#6f6552"]},T={cartoon:[Si.zenith,Si.horizon,Si.below],real:["#3f7fc0","#d9e4ec","#aebfca"]},y=!1;function W(V){V!==y&&(y=V,K.material=V?q:O,kt.setReal(V),["c1","c2","c3","c4","cW","cW2","cSand"].forEach((ft,rt)=>yt.material.uniforms[ft].value.set(Pt[V?"real":"cartoon"][rt])),["zenith","horizon","below"].forEach((ft,rt)=>qt[ft].set(T[V?"real":"cartoon"][rt])),_t(u.uGrey.value))}function xt(V,ft,rt,St){let Lt=new Ur(V);Lt.colorSpace=je,Lt.flipY=!1,Lt.anisotropy=St,rt?(L.uSat2.value=Lt,L.uIn.value=rt,L.uSat2On.value=1):(L.uSat.value=Lt,L.uSatOn.value=1),ft?L.uTint.value.set(1.12,1.12,1.08,1.12):L.uTint.value.set(1.35,1.45,1.5,.92)}let gt=Gb(d,u,h);return{group:d,setHeights:Ut,setWater:Ct,fleet:gt,room(V,ft){let rt=Math.round((V+r)/o),St=Math.round((ft+r)/o);return rt<0||St<0||rt>=s||St>=s?-1:v[St*s+rt]},setWeather:U,openWater:Vt,setSky:ot,setReal:W,setPicture:xt,lamp(V){F.uLamp.value=V?1:0},update(V,ft,rt,St,Lt){u.uTime.value=V;let Nt=0;if(Zt){let lt=kt.update(V,F.uEx.value,Lt,St);Nt=lt.fog,u.uGrey.value=lt.grey,u.uWhite.value=lt.snow,u.uWave.value=lt.wave,_t(lt.grey),kt.face(St.position)}u.uFog.value.set(ft*(1-.75*Nt),rt*(1-.6*Nt))}}}var au=(i,t,e,n,s=.085)=>$t(new os(s,8,6).translate(t,e,n),i,0,[t,e,n]),Fl=(i,t,e,n)=>[au(7,i,t,-e),au(8,i,t,e),au(9,n[0],n[1],0,.1)];function $t(i,t,e=0,n=[0,0,0]){i.index&&(i=i.toNonIndexed()),i.deleteAttribute("uv");let s=i.attributes.position.count;i.setAttribute("aPart",new oe(new Float32Array(s).fill(t),1));let r=new Float32Array(s*4);for(let o=0;o<s;o++)r.set([...n,e],o*4);return i.setAttribute("aSpin",new oe(r,4)),i}var ou=i=>new Aa(new Nr(i.map(([t,e])=>new mt(e,t))).getPoints(22).map(t=>new mt(Math.max(0,t.x),t.y)),14).rotateZ(-Math.PI/2),ls=(i,t,e,n,s,r)=>new os(1,12,9).scale(n,s,r).translate(i,t,e);function wi(i,t,e=0,n=.035){return new La(new zi(i.map(([r,o])=>new mt(r,o))),{depth:t,bevelEnabled:!0,bevelSize:n,bevelThickness:t*.5,bevelSegments:2,steps:1}).rotateX(Math.PI/2).translate(0,e+t/2,0)}var kr=(i,t,e)=>wi([...i,...i.slice().reverse().map(([n,s])=>[n,-s])],t,e),Ws=(i,t)=>new La(new zi(i.map(([n,s])=>new mt(n,s))),{depth:t,bevelEnabled:!0,bevelSize:.03,bevelThickness:t*.5,bevelSegments:2,steps:1}).translate(0,0,-t/2),Gp=(i,t,e,n,s)=>[$t(new Bn(s,s*.8,n,12).rotateZ(-Math.PI/2).translate(i,t,e),3),$t(new Bn(s*.74,s*.74,.02,12).rotateZ(-Math.PI/2).translate(i+n/2+.005,t,e),2)],kb=(i,t,e,n)=>{let s=[i,t,e];return[$t(ls(i,t,e,.07,.06,.06),1),...[0,Math.PI/2].map(r=>$t(new an(.025,n*2,.075).rotateX(r).translate(i,t,e),2,1,s))]},Ua={heavy:{px:58,make:()=>[$t(ou([[-1,.02],[-.72,.13],[-.3,.2],[.3,.215],[.78,.19],[.97,.09],[1.02,0]]),0),$t(kr([[.34,.1],[-.3,1],[-.46,1],[-.22,.1]],.05,-.08),1),$t(kr([[-.68,.05],[-.9,.42],[-1.02,.42],[-.96,.05]],.035,.05),1),$t(Ws([[-.62,.12],[-.92,.56],[-1.08,.56],[-.98,.08]],.045),1),$t(ls(.83,.1,0,.1,.07,.12),6),...Fl(-.38,-.05,1.04,[-1.06,.6]),...[-.42,.42].flatMap(i=>Gp(.12,-.17,i,.3,.1))]},jet:{px:48,make:()=>[$t(ou([[-1,.02],[-.7,.13],[-.3,.185],[.35,.195],[.78,.17],[.96,.08],[1.01,0]]),0),$t(kr([[.26,.1],[-.2,.92],[-.37,.92],[-.18,.1]],.05,-.07),1),$t(kr([[-.7,.05],[-.9,.38],[-1.02,.38],[-.98,.05]],.035,.05),1),$t(Ws([[-.6,.12],[-.9,.52],[-1.06,.52],[-.98,.08]],.045),1),$t(ls(.8,.09,0,.1,.07,.115),6),...Fl(-.28,-.04,.96,[-1.02,.56]),...[-.36,.36].flatMap(i=>Gp(.13,-.15,i,.26,.085))]},prop:{px:40,make:()=>[$t(ou([[-1,.03],[-.6,.09],[-.1,.2],[.35,.225],[.72,.19],[.86,.1],[.9,0]]),0),$t(kr([[.42,.06],[.36,1.05],[.1,1.05],[.06,.06]],.055,.21),1),$t(kr([[-.72,.03],[-.78,.38],[-.96,.38],[-.98,.03]],.035,.04),1),$t(Ws([[-.62,.05],[-.84,.42],[-1.02,.42],[-1,.03]],.045),1),$t(ls(.28,.12,0,.26,.13,.17),6),...Fl(.24,.23,1.1,[-.98,.46]),...[-.2,.2].map(i=>$t(ls(.2,-.31,i,.085,.085,.05),2)),$t(ls(.68,-.27,0,.07,.07,.045),2),...kb(.94,0,0,.36)]},heli:{px:42,make:()=>[$t(ls(.28,0,0,.46,.3,.29),0),$t(ls(.5,.05,0,.27,.22,.245),6),...Fl(.2,-.05,.33,[-1.06,.45]),$t(new Bn(.045,.1,.95,10).rotateZ(Math.PI/2).translate(-.5,.08,0),1),$t(Ws([[-.82,.05],[-.96,.42],[-1.08,.42],[-1.02,.02]],.045),1),$t(new Bn(.035,.035,.2,8).translate(.2,.36,0),3),...[0,Math.PI/2].map(i=>$t(new an(1.9,.025,.09).rotateY(i).translate(.2,.46,0),2,2,[.2,.46,0])),...[-.22,.22].map(i=>$t(new xl(.028,.75,3,8).rotateZ(Math.PI/2).translate(.25,-.4,i),3))]},cargo:{px:46,make:()=>[$t(wi([[1,0],[.72,.2],[-.95,.2],[-1,.14],[-1,-.14],[-.95,-.2],[.72,-.2]],.24,.06),1),$t(wi([[.86,0],[.68,.15],[-.92,.15],[-.92,-.15],[.68,-.15]],.03,.22,.01),3),$t(new an(.24,.42,.32).translate(-.74,.42,0),0),$t(new an(.26,.09,.36).translate(-.72,.54,0),6),$t(new Bn(.05,.06,.2,8).translate(-.8,.72,0),1),...[[.46,5,1],[.12,0,2],[-.22,1,2]].flatMap(([i,t,e])=>Array.from({length:e},(n,s)=>$t(new an(.29,.15,.32).translate(i,.33+s*.16,0),s?5:t)))]},ferry:{px:40,make:()=>[$t(wi([[1,0],[.66,.24],[-.94,.24],[-.94,-.24],[.66,-.24]],.22,.06),1),$t(wi([[.62,0],[.42,.2],[-.82,.2],[-.82,-.2],[.42,-.2]],.2,.3,.02),0),$t(wi([[.49,0],[.36,.215],[-.7,.215],[-.7,-.215],[.36,-.215]],.05,.32,.01),6),$t(wi([[.3,0],[.2,.16],[-.55,.16],[-.55,-.16],[.2,-.16]],.14,.5,.02),0),$t(new Bn(.08,.1,.24,10).translate(-.34,.7,0),1)]},boat:{px:27,make:()=>[$t(wi([[1,0],[.55,.34],[-.9,.32],[-.9,-.32],[.55,-.34]],.3,.1),1),$t(new an(.6,.42,.42).translate(-.05,.5,0),0),$t(new an(.62,.15,.45).translate(-.03,.56,0),6),$t(new Bn(.03,.03,.6,6).translate(-.5,.7,0),3)]},sail:{px:32,make:()=>[$t(wi([[.95,0],[.4,.24],[-.8,.2],[-.8,-.2],[.4,-.24]],.22,.08),1),$t(new Bn(.03,.03,1.75,6).translate(.08,1,0),3),$t(Ws([[0,.34],[0,1.8],[-.78,.34]],.05),0),$t(Ws([[.18,.34],[.18,1.55],[.84,.3]],.05),5)]},wake:{px:1,bare:!0,make:()=>[$t(wi([[0,0],[-1.7,.62],[-1.35,.3],[-1.5,0],[-1.35,-.3],[-1.7,-.62]],.012,.02,.01),4)]},house:{px:26,make:()=>[$t(new an(1.3,1.6,1.1).translate(0,.35,0),0),$t(Ws([[-.8,1.02],[0,1.68],[.8,1.02]],1.16),1),$t(new an(.2,.6,.2).translate(.4,1.5,-.25),3),$t(new an(.3,.62,.08).translate(0,.31,.56),1),...[-.42,.42].flatMap(i=>[.56,-.56].map(t=>$t(new an(.27,.32,.08).translate(i,.6,t),6))),...[-.66,.66].flatMap(i=>[-.27,.27].map(t=>$t(new an(.08,.32,.27).translate(i,.6,t),6)))]}};function Hb(i){let t=i.attributes.position,e=i.attributes.normal,n=new Map,s=new Float32Array(t.count*3),r=o=>[t.getX(o),t.getY(o),t.getZ(o)].map(a=>Math.round(a*2e3)).join();for(let o=0;o<t.count;o++){let a=n.get(r(o))||[0,0,0];a[0]+=e.getX(o),a[1]+=e.getY(o),a[2]+=e.getZ(o),n.set(r(o),a)}for(let o=0;o<t.count;o++){let a=n.get(r(o)),l=Math.hypot(...a)||1;s.set(a.map(c=>c/l),o*3)}i.setAttribute("aOut",new oe(s,3))}function Gb(i,t,e){let n=`attribute vec3 aOut; attribute vec4 aSpin; attribute float aPart; uniform float uTime, uNight; varying float vPart; varying vec3 vN, vC;
    vec3 spin(vec3 p, bool dir){ if (aPart > 6.5 && !dir) return aSpin.xyz + (p - aSpin.xyz) * step(0.35, uNight); if (aSpin.w < 0.5) return p; float a = uTime * (aSpin.w < 1.5 ? 17.0 : 11.0), c = cos(a), s = sin(a); vec3 o = dir ? vec3(0.0) : aSpin.xyz; p -= o;
      p = aSpin.w < 1.5 ? vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z) : vec3(c * p.x - s * p.z, p.y, s * p.x + c * p.z); return p + o; }`,s=new qe({uniforms:{...t,cBody:ye("#fffaf0"),cGlass:ye("#24506e"),cMetal:ye("#c9d3dc"),cAccent:ye("#f7b733")},fog:!1,vertexShader:n+"void main(){ vPart = aPart; vC = instanceColor; vN = normalize(mat3(instanceMatrix) * spin(normal, true)); gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(spin(position, false), 1.0); }",fragmentShader:`uniform vec3 uSun, uShade, cBody, cGlass, cMetal, cAccent; uniform float uNight, uDusk, uTime; varying float vPart; varying vec3 vN, vC;
      void main(){ vec3 c = vPart < 0.5 ? cBody : vPart < 1.5 ? vC : vPart < 2.5 ? cGlass : vPart < 3.5 ? cMetal : vPart < 4.5 ? vec3(0.93, 1.0, 0.98) : vPart < 5.5 ? cAccent : cGlass; float l = dot(normalize(vN), uSun);
        c = mix(c * mix(vec3(1.0), uShade * 2.4, 0.45) * 0.78, c, smoothstep(-0.05, 0.02, l)); c = mix(c, c * 1.1 + 0.05, smoothstep(0.72, 0.76, l));
        c = mix(c, c * vec3(0.52, 0.60, 0.88), uNight);
        if (vPart > 5.5 && vPart < 6.5) c = mix(c, vec3(1.0, 0.72, 0.28), smoothstep(0.2, 0.7, uNight));
        if (vPart > 6.5) c = vPart < 7.5 ? vec3(1.0, 0.10, 0.08) : vPart < 8.5 ? vec3(0.10, 1.0, 0.35) : vec3(1.0) * (uTime > 0.0 ? 0.25 + 0.75 * step(0.86, fract(uTime * 0.85)) : 1.0);
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`}),r=new qe({uniforms:{...t,cInk:ye("#1c2b45")},side:cn,fog:!1,vertexShader:n+"void main(){ vPart = aPart; vC = instanceColor; vN = normal; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(aPart > 6.5 ? aSpin.xyz : spin(position + aOut * 0.05, false), 1.0); }",fragmentShader:`uniform vec3 cInk; varying float vPart; varying vec3 vN, vC; void main(){ gl_FragColor = vec4(cInk, 1.0);
#include <colorspace_fragment>
}`}),o={},a=new Ce,l=new D,c=new D,h=new D;for(let d of Object.keys(Ua)){let u=Dl(Ua[d].make());Hb(u);let f=[r,s].map(g=>{let _=new fl(u,g,e);return _.count=0,_.frustumCulled=!1,(g!==r||!Ua[d].bare)&&i.add(_),_});f[0].instanceColor=f[1].instanceColor=new _i(new Float32Array(e*3),3),f[1].instanceMatrix=f[0].instanceMatrix,o[d]={mesh:f,n:0,px:Ua[d].px}}return{begin(){for(let d in o)o[d].n=0},px:d=>Ua[d].px,add(d,u,f,g,_,m,p){let S=o[d]||o.jet;if(S.n>=e)return;let v=S.px*m*_/2,b=Math.max(-.22,Math.min(.22,g));l.set(Math.sin(f),b,-Math.cos(f)).normalize(),h.set(Math.cos(f),0,Math.sin(f)),c.crossVectors(h,l),a.makeBasis(l.multiplyScalar(v),c.multiplyScalar(v),h.multiplyScalar(v)).setPosition(u),S.mesh[0].setMatrixAt(S.n,a),S.mesh[0].instanceColor.setXYZ(S.n,p.r,p.g,p.b),S.n++},end(){for(let d in o){let u=o[d];for(let f of u.mesh)f.count=u.n;u.mesh[0].instanceMatrix.needsUpdate=!0,u.mesh[0].instanceColor.needsUpdate=!0}}}}var Vb="airspace-3d-card",Na="dem";var Bl="https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png";function Wp(){return new Promise((i,t)=>{let e=indexedDB.open(Vb,1);e.onupgradeneeded=()=>e.result.createObjectStore(Na),e.onsuccess=()=>i(e.result),e.onerror=()=>t(e.error)})}async function Oa(i){try{let t=await Wp();return await new Promise(e=>{let n=t.transaction(Na).objectStore(Na).get(i);n.onsuccess=()=>e(n.result||null),n.onerror=()=>e(null)})}catch{return null}}async function Fa(i,t){try{let e=await Wp();await new Promise(n=>{let s=e.transaction(Na,"readwrite");s.objectStore(Na).put(t,i),s.oncomplete=s.onerror=()=>n()})}catch{}}var zn=256,lu=(i,t)=>(i+180)/360*zn*2**t,cu=(i,t)=>{let e=Math.sin(i*Math.PI/180);return(.5-Math.log((1+e)/(1-e))/(4*Math.PI))*zn*2**t};function Wb(i,t,e,n){let s=2*t/(40075016686e-3*Math.cos(i*Math.PI/180)),r=4;for(let o=4;o<=13;o++){let a=40075016686e-3*Math.cos(i*Math.PI/180)/(zn*2**o),l=Math.ceil(s*2**o)+1;if(l*l>n||(r=o,a<=e*.75))break}return r}async function Xb(i){let t=await fetch(i,{mode:"cors",credentials:"omit",signal:AbortSignal.timeout?.(3e4)});if(!t.ok)throw new Error("tile HTTP "+t.status);let e=await createImageBitmap(await t.blob()),s=(typeof OffscreenCanvas<"u"?new OffscreenCanvas(e.width,e.height):Object.assign(document.createElement("canvas"),{width:e.width,height:e.height})).getContext("2d",{willReadFrequently:!0});s.drawImage(e,0,0);let r=s.getImageData(0,0,e.width,e.height).data,o=new Float32Array(e.width*e.height);for(let a=0,l=0;a<o.length;a++,l+=4)o[a]=r[l]*256+r[l+1]+r[l+2]/256-32768;return{w:e.width,h:e.height,e:o}}async function Xp({lat0:i,lon0:t,half:e,step:n,url:s=Bl,zoom:r,onProgress:o}){let a=2*Math.round(e/n)+1;e=(a-1)/2*n;let l=[1,i.toFixed(4),t.toFixed(4),e,n,r||"a",s].join("|"),c=await Oa(l);if(c&&c.byteLength===a*a*2)return{dem:new Int16Array(c),n:a,half:e,step:n,cached:!0};let h=r||Wb(i,e,n,64),d=111320,u=111320*Math.cos(i*Math.PI/180),f=i+e/d,g=i-e/d,_=t-e/u,m=t+e/u,p=Math.floor(lu(_,h)/zn),S=Math.floor(lu(m,h)/zn),v=Math.floor(cu(f,h)/zn),b=Math.floor(cu(g,h)/zn),C=new Map,A=[],P=0,Z=(S-p+1)*(b-v+1);for(let F=v;F<=b;F++)for(let K=p;K<=S;K++){let $=s.replace("{z}",h).replace("{x}",K).replace("{y}",F);A.push(Xb($).then(L=>{C.set(K+","+F,L),o?.(++P,Z)}))}await Promise.all(A);let M=(F,K)=>{let $=Math.floor(F/zn),L=Math.floor(K/zn),O=C.get($+","+L);if(!O)return 0;let q=(F-$*zn)*O.w/zn-.5,J=(K-L*zn)*O.h/zn-.5,j=Math.max(0,Math.min(O.w-1,Math.floor(q))),G=Math.max(0,Math.min(O.h-1,Math.floor(J))),ct=Math.min(O.w-1,j+1),ht=Math.min(O.h-1,G+1),Et=Math.max(0,Math.min(1,q-j)),Q=Math.max(0,Math.min(1,J-G));return O.e[G*O.w+j]*(1-Et)*(1-Q)+O.e[G*O.w+ct]*Et*(1-Q)+O.e[ht*O.w+j]*(1-Et)*Q+O.e[ht*O.w+ct]*Et*Q},E=new Int16Array(a*a);for(let F=0;F<a;F++){let K=i-(-e+F*n)/d,$=cu(K,h);for(let L=0;L<a;L++)E[F*a+L]=Math.round(M(lu(t+(-e+L*n)/u,h),$))}return Fa(l,E.buffer.slice(0)),{dem:E,n:a,half:e,step:n,cached:!1,zoom:h,tiles:Z}}function qp(i,t){let e=2*Math.round(i/t)+1;return{dem:new Int16Array(e*e).fill(1),n:e,half:(e-1)/2*t,step:t,flat:!0}}var qb="https://tiles.openfreemap.org/planet",Yb=10,$b=16;function zl(i,t,e,n){let s=()=>{let r=0,o=1,a;do a=i[t++],r+=(a&127)*o,o*=128;while(a&128);return r};for(;t<e;){let r=s(),o=Math.floor(r/8),a=r&7;if(a===0)n(o,s());else if(a===2){let l=s();n(o,t,t+l),t+=l}else if(a===5)t+=4;else if(a===1)t+=8;else throw new Error("bad tile")}}var Yp=(i,t,e)=>{let n=[],s=0,r=1;for(let o=t;o<e;o++)s+=(i[o]&127)*r,i[o]&128?r*=128:(n.push(s),s=0,r=1);return n};function Zb(i){let t=[],e=new TextDecoder;return zl(i,0,i.length,(n,s,r)=>{if(n!==3)return;let o="",a=4096,l=[],c=[],h=[];if(zl(i,s,r,(d,u,f)=>{if(d===1)o=e.decode(i.subarray(u,f));else if(d===2)l.push([u,f]);else if(d===3)c.push(e.decode(i.subarray(u,f)));else if(d===5)a=u;else if(d===4){let g=null;zl(i,u,f,(_,m,p)=>{g=p===void 0?m:e.decode(i.subarray(m,p))}),h.push(g)}}),o==="water")for(let[d,u]of l){let f=0,g=[],_=[];if(zl(i,d,u,(A,P,Z)=>{A===3?f=P:A===4?g=Yp(i,P,Z):A===2&&(_=Yp(i,P,Z))}),f!==3)continue;let m=!1,p=!1;for(let A=0;A+1<_.length;A+=2){let P=c[_[A]],Z=h[_[A+1]];P==="intermittent"&&+Z==1&&(m=!0),P==="class"&&Z==="ocean"&&(p=!0)}if(m)continue;let S=[],v=0,b=0,C=null;for(let A=0;A<g.length;){let P=g[A]&7,Z=g[A++]>>3;if(P!==7)for(let M=0;M<Z;M++){let E=g[A++],F=g[A++];v+=E%2?-(E+1)/2:E/2,b+=F%2?-(F+1)/2:F/2,P===1&&S.push(C=[]),C.push([v/a,b/a])}}t.push({rings:S,ocean:p})}}),t}async function $p({lat0:i,lon0:t,n:e,half:n,step:s}){let r=Math.min(2048,(e-1)*4+1),o=2*n/(r-1),a=["water2",i.toFixed(4),t.toFixed(4),n,s].join("|"),l=await Oa(a);if(l&&l.byteLength===e*e+r*r)return{sea:new Uint8Array(l,0,e*e),lake:new Uint8Array(l,e*e),m:r,fine:o};let c=async M=>{let E=await fetch(M,{mode:"cors",credentials:"omit",signal:AbortSignal.timeout?.(2e4)});if(!E.ok)throw new Error("water map HTTP "+E.status);return E},h=(await(await c(qb)).json()).tiles[0],d=111320,u=d*Math.cos(i*Math.PI/180),f=Yb,g,_,m,p,S;for(;;f--){g=2**f;let M=F=>Math.floor((F+180)/360*g),E=F=>{let K=F*Math.PI/180;return Math.floor((1-Math.asinh(Math.tan(K))/Math.PI)/2*g)};if(_=M(t-n/u),m=M(t+n/u),p=E(i+n/d),S=E(i-n/d),(m-_+1)*(S-p+1)<=$b||f<=4)break}let v=(M,E)=>{let F=typeof OffscreenCanvas<"u"?new OffscreenCanvas(M,M):Object.assign(document.createElement("canvas"),{width:M,height:M});return{n:M,st:E,g:F.getContext("2d",{willReadFrequently:!0})}},b=v(e,s),C=v(r,o),A=[];for(let M=p;M<=S;M++)for(let E=_;E<=m;E++)A.push(c(h.replace("{z}",f).replace("{x}",(E%g+g)%g).replace("{y}",M)).then(F=>F.arrayBuffer()).then(F=>[E,M,Zb(new Uint8Array(F))]));for(let[M,E,F]of await Promise.all(A))for(let{rings:K,ocean:$}of F){let L=K.map(O=>O.map(([q,J])=>{let j=(M+q)/g*360-180,G=Math.atan(Math.sinh(Math.PI*(1-2*(E+J)/g)))*180/Math.PI;return[(j-t)*u+n,n-(G-i)*d]}));for(let{g:O,st:q}of $?[b]:[b,C]){O.beginPath();for(let J of L)J.forEach(([j,G],ct)=>ct?O.lineTo(j/q+.5,G/q+.5):O.moveTo(j/q+.5,G/q+.5)),O.closePath();O.fill("evenodd")}}let P=new Uint8Array(e*e+r*r),Z=0;for(let M of[b,C]){let E=M.g.getImageData(0,0,M.n,M.n).data;for(let F=3;F<E.length;F+=4)P[Z++]=E[F]>127?1:0}return Fa(a,P.buffer.slice(0)),{sea:P.subarray(0,e*e),lake:P.subarray(e*e),m:r,fine:o}}var Ba=Math.PI/180,xe=i=>Math.sin(i*Ba),kn=i=>Math.cos(i*Ba),uu=i=>i/864e5+24405875e-1-2451545;function Zp(i,t,e,n,s){let r=uu(i),o=23.439-36e-8*r,a=kn(s)*kn(n),l=kn(s)*xe(n),c=xe(s),h=l*kn(o)-c*xe(o),d=l*xe(o)+c*kn(o),u=280.46061837+360.98564736629*r+t,f=a*kn(u)+h*xe(u);return{x:h*kn(u)-a*xe(u),y:d*xe(e)+f*kn(e),z:-(d*kn(e)-f*xe(e))}}function jb(i){let t=uu(i),e=357.529+.98560028*t;return 280.459+.98564736*t+1.915*xe(e)+.02*xe(2*e)}var jp=(i,t,e)=>Zp(i,e,t,jb(i),0),Jb=(i,t,e)=>Math.asin(Math.max(-1,Math.min(1,jp(i,t,e).y)))/Ba;function Jp(i,t,e){let n=uu(i)/36525,s=218.3165+481267.8813*n,r=297.8502+445267.1115*n,o=357.5291+35999.0503*n,a=134.9634+477198.8676*n,l=93.2721+483202.0175*n,c=s+6.289*xe(a)+1.274*xe(2*r-a)+.658*xe(2*r)+.214*xe(2*a)-.185*xe(o)-.114*xe(2*l)+.059*xe(2*r-2*a)+.057*xe(2*r-o-a)+.053*xe(2*r+a)+.046*xe(2*r-o)-.041*xe(o-a)-.035*xe(r)-.03*xe(o+a),h=5.128*xe(l)+.281*xe(a+l)+.278*xe(a-l)+.173*xe(2*r-l)+.055*xe(2*r-a+l)+.046*xe(2*r-a-l)+.033*xe(2*r+l),d=.9508+.0518*kn(a)+.0095*kn(2*r-a)+.0078*kn(2*r)+.0028*kn(2*a),u=Zp(i,e,t,c,h),f=jp(i,t,e),g=(1-(u.x*f.x+u.y*f.y+u.z*f.z))/2;u.y-=xe(d);let _=Math.hypot(u.x,u.y,u.z);u.x/=_,u.y/=_,u.z/=_;let m=u.x*f.x+u.y*f.y+u.z*f.z,p={x:f.x-u.x*m,y:f.y-u.y*m,z:f.z-u.z*m},S=Math.hypot(p.x,p.y,p.z)||1;return p={x:p.x/S,y:p.y/S,z:p.z/S},{at:u,toSun:p,lit:g,up:Math.asin(u.y)/Ba,bearing:(Math.atan2(u.x,-u.z)/Ba+360)%360}}var hu=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};function Kp(i,t,e){let n=Jb(i,t,e);return{night:1-hu(-8,1,n),dusk:hu(-9,-1,n)*(1-hu(1,9,n))}}var du={id:"usgs",url:"https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/tile/{z}/{y}/{x}",max:16},Kb={id:"eox",url:"https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/{z}/{y}/{x}.jpg",max:14},Qb=[[24.4,49.5,-125,-66.8],[51,71.5,-170,-129.9],[18.8,22.4,-160.4,-154.7],[17.8,18.6,-67.4,-65.2]],tM=(i,t)=>Qb.some(([e,n,s,r])=>i>=e&&i<=n&&t>=s&&t<=r),kl=(i,t)=>(i+180)/360*t,Hl=(i,t)=>{let e=i*Math.PI/180;return(1-Math.asinh(Math.tan(e))/Math.PI)/2*t},Qp=(i,t)=>Math.atan(Math.sinh(Math.PI*(1-2*i/t)))*180/Math.PI,tm=(i,t)=>typeof OffscreenCanvas<"u"?new OffscreenCanvas(i,t):Object.assign(document.createElement("canvas"),{width:i,height:t});async function fu({lat0:i,lon0:t,half:e,size:n,maxTiles:s}){let r=tM(i,t),o=["sat1",r?"usgs":"eox",i.toFixed(4),t.toFixed(4),Math.round(e),n].join("|"),a=await Oa(o),l=tm(n,n),c=l.getContext("2d");if(a?.byteLength>1e3)try{return c.drawImage(await createImageBitmap(new Blob([a],{type:"image/jpeg"})),0,0),{canvas:l,us:r}}catch{}let h=111320,d=h*Math.cos(i*Math.PI/180),u=t-e/d,f=t+e/d,g=i+e/h,_=i-e/h,m=b=>(b-u)*d/(2*e)*n,p=b=>(g-b)*h/(2*e)*n;c.fillStyle="#20302a",c.fillRect(0,0,n,n);async function S(b,C){let A=5;for(let K=5;K<=b.max;K++){let $=2**K;if((Math.floor(kl(f,$))-Math.floor(kl(u,$))+1)*(Math.floor(Hl(_,$))-Math.floor(Hl(g,$))+1)>C||(A=K,40075016*Math.cos(i*Math.PI/180)/(256*$)<=2*e/n*.8))break}let P=2**A,Z=[],M=0;for(let K=Math.floor(Hl(g,P));K<=Math.floor(Hl(_,P));K++)for(let $=Math.floor(kl(u,P));$<=Math.floor(kl(f,P));$++)Z.push([$,K]);let E=async([K,$])=>{try{let L=await fetch(b.url.replace("{z}",A).replace("{y}",$).replace("{x}",(K%P+P)%P),{mode:"cors",credentials:"omit",signal:AbortSignal.timeout?.(25e3)});if(!L.ok)return;let O=await L.blob();if(M++,b===du&&O.size<1200)return;let q=await createImageBitmap(O);if(b===du){let ht=tm(q.width,q.height),Et=ht.getContext("2d",{willReadFrequently:!0});Et.drawImage(q,0,0);let Q=Et.getImageData(0,0,q.width,q.height),st=0;for(let yt=0;yt<Q.data.length;yt+=4)Q.data[yt]+Q.data[yt+1]+Q.data[yt+2]<9&&(Q.data[yt+3]=0,st++);st>40&&(Et.putImageData(Q,0,0),q=ht)}let J=m(K/P*360-180),j=m((K+1)/P*360-180),G=p(Qp($,P)),ct=p(Qp($+1,P));c.drawImage(q,J,G,j-J+.6,ct-G+.6)}catch{}},F=0;return await Promise.all(Array.from({length:12},async()=>{for(;F<Z.length;)await E(Z[F++])})),M/Z.length}let v=await S(Kb,r?30:s);if(r&&(v=Math.max(v>.9?.5:0,await S(du,s))),v<.4)throw new Error("satellite pictures not available");if(v>.95){let b=C=>C?.arrayBuffer().then(A=>Fa(o,A));l.convertToBlob?l.convertToBlob({type:"image/jpeg",quality:.86}).then(b,()=>{}):l.toBlob(b,"image/jpeg",.86)}return{canvas:l,us:r}}var eM=new Set(["aton","base_station","sart_epirb","sar","sar_aircraft","helicopter","aircraft"]),Xs=(...i)=>{for(let t of i)if(t!=null&&t!==""&&isFinite(+t))return+t;return null};function nM(i,t){let e=String(i||"").toLowerCase(),n=+t||0;return/cargo|tanker|container|bulk/.test(e)||n>=70&&n<=89?"cargo":/passenger|ferry|cruise|highspeed|high_speed/.test(e)||n>=40&&n<=49||n>=60&&n<=69?"ferry":/sail|pleasure|yacht/.test(e)||n===36||n===37?"sail":"boat"}var pu={class_b:"Small craft",cargo:"Cargo ship",tanker:"Tanker",passenger:"Passenger ship",fishing:"Fishing boat",sailing:"Sailing boat",pleasure:"Pleasure boat",tug:"Tug",pilot:"Pilot boat",military:"Military",highspeed:"High-speed craft",high_speed:"High-speed craft",other:"",unknown:""},em={cargo:"Cargo ship",ferry:"Passenger ship",sail:"Sailing boat",boat:"Boat"},mu=["Under way, engine","At anchor","Not under command","Restricted in its movement","Limited by its draught","Moored","Aground","Fishing","Under way, sailing"],nm=i=>{let t=String(i??"").replace(/_/g," ").trim();return t&&t[0].toUpperCase()+t.slice(1)};function iM(i,t,e){let n=String(i||"").toLowerCase(),s=+t||0;return pu[n]?pu[n]:n&&!(n in pu)?nm(n):s===30?"Fishing boat":s===31||s===32||s===52?"Tug":s===35?"Military":s===36?"Sailing boat":s===37?"Pleasure boat":s>=40&&s<=49?"High-speed craft":s===50?"Pilot boat":s===51?"Rescue vessel":s>=60&&s<=69?"Passenger ship":s>=70&&s<=79?"Cargo ship":s>=80&&s<=89?"Tanker":em[e]||"Boat"}var sM=i=>i==null||i===""?"":isFinite(+i)?mu[+i]||"":{under_way_engine:mu[0],under_way_sailing:mu[8],undefined:"",unknown:"",not_defined:""}[i]??nm(i);function im(i,t){let e=[i?.data,i?.ships,i?.vessels].find(Array.isArray)||[],n=[];for(let s of e){if(!s||eM.has(String(s.class||"").toLowerCase()))continue;let r=String(s.mmsi??s.id??""),o=Xs(s.lat,s.latitude),a=Xs(s.lon,s.lng,s.longitude);if(!r||o===null||a===null||Math.abs(o)>90||Math.abs(a)>180||/^(99|00|111)/.test(r)&&r.length===9)continue;let l=Xs(s.speed_kn,s.sog,s.speed)??0,c=Xs(s.course_deg,s.cog,s.course),h=Xs(s.heading_deg,s.heading),d=Xs(s.age_s)??0;if(d>1800)continue;let u=m=>m!==null&&m>=0&&m<360,f=s.class??s.ship_class,g=s.ship_type??s.shiptype??s.type,_=nM(f,g);if(n.push({id:r,name:String(s.name||s.shipname||"").trim(),kind:_,type:iM(f,g,_),status:sM(s.nav_status??s.navStat??s.status),len:Xs(s.length_m,s.length)||0,to:String(s.bound_for||s.destination||"").trim(),flag:String(s.country||s.flag||"").trim(),call:String(s.callsign||"").trim(),lat:o,lon:a,kn:l>0&&l<100?l:0,dir:l>=.5&&u(c)?c:u(h)?h:u(c)?c:0,t:t-d*1e3}),n.length>=300)break}return n}function gu(i,t){let e=Math.max(0,Math.min(180,(t-i.t)/1e3)),n=i.kn>=.5?i.kn*.514444*e:0,s=i.dir*Math.PI/180;return{x:i.x+Math.sin(s)*n,z:i.z-Math.cos(s)*n,dir:i.dir}}function sm(i,t){let e=[],n=[],s=i/14;for(let o=-i*.86;o<=i*.86;o+=s)for(let a=-i*.86;a<=i*.86;a+=s){let l=t(a,o);l>700&&e.push({x:a,z:o,c:l})}let r=[["Demo Trader","cargo",13],["Demo Ferry","ferry",18],["Demo Breeze","sail",6],["Demo Catch","boat",8],["Demo Star","cargo",11]];for(let[o,[a,l,c]]of r.entries()){let h=null,d=-1;for(let u of e){let f=n.reduce((_,m)=>Math.min(_,Math.hypot(u.x-m.cx,u.z-m.cz)),i*.6),g=f-Math.hypot(u.x,u.z)*.55;f>i*.12&&(h===null||g>d)&&(h=u,d=g)}if(!h)break;n.push({id:"demo"+o,name:a,kind:l,type:em[l],kn:c,cx:h.x,cz:h.z,rad:Math.min(h.c*.55,2500),a0:o*1.9,demo:!0})}return n}function xu(i,t){let e=i.a0+t/1e3*i.kn*.514444/i.rad%(Math.PI*2);return{x:i.cx+Math.sin(e)*i.rad,z:i.cz-Math.cos(e)*i.rad,dir:e*180/Math.PI+90}}var Ye=.3048,rm=.514444,Hr=111320,we=i=>String(i??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),lm,cm=!0;function hm(i){let t=i?.number_format,e=i?.language;cm=t!=="none",lm=t==="comma_decimal"?"en-US":t==="decimal_comma"?"de":t==="space_comma"?"fr":t==="system"?void 0:e||void 0}var fe=(i,t=0)=>{try{return Number(i).toLocaleString(lm,{maximumFractionDigits:t,minimumFractionDigits:t,useGrouping:cm})}catch{return Number(i).toFixed(t)}},Gl={mi:1609.344,km:1e3,nm:1852},am=(i,t,e,n)=>{let s=Math.cos(t),r=Math.sin(t);return[[-e,-n],[e,-n],[e,n],[-e,n]].map(([o,a])=>[i+o*s-a*r,o*r+a*s])},qs={heavy:{px:34,half:[[1,0],[.93,.08],[.4,.11],[-.2,1.04],[-.38,1.04],[-.1,.11],[-.68,.09],[-.92,.42],[-1.03,.42],[-.9,.06],[-1,0]]},jet:{px:26,half:[[1,0],[.9,.07],[.3,.09],[-.2,.95],[-.36,.95],[-.14,.09],[-.7,.07],[-.93,.36],[-1.02,.36],[-.92,.05],[-1,0]]},prop:{px:20,half:[[1,0],[.9,.1],[.46,.12],[.43,1.1],[.12,1.1],[.1,.11],[-.7,.05],[-.72,.42],[-.93,.42],[-.94,.04],[-1,0]]},heli:{px:22,half:[[.62,0],[.5,.2],[.12,.27],[-.2,.2],[-.36,.05],[-.84,.04],[-.84,.2],[-.97,.2],[-.97,0]],extra:[am(.08,Math.PI/4,1,.045),am(.08,-Math.PI/4,1,.045)]}},yu=Object.keys(qs),_u=Object.fromEntries(yu.map(i=>{let t=qs[i].half;return[i,[[...t,...t.slice(1,-1).reverse().map(([e,n])=>[e,-n])],...qs[i].extra||[]]]})),vu=Object.fromEntries(yu.map(i=>[i,_u[i].flatMap(t=>{let e=t.map(([n,s])=>new mt(n,s));return gi.triangulateShape(e,[]).flatMap(n=>n.flatMap(s=>t[s]))})])),om=Math.max(...yu.map(i=>vu[i].length/2)),rM=/^(A109|A119|A139|A149|A169|A189|AS\d\d|B06|B105|B212|B222|B230|B407|B412|B427|B429|B430|B47[GJ]|B505|BK17|EC\d\d|EH10|EXPL|G2CA|H1[2-7]\d|H2[12]5|H47|H500|H53|H60|H64|K\d\d\d|MD5\d|MD60|MI\d\d?|NH90|R22|R44|R66|S61|S64|S76|S92|UH\d\d?|V22)/,aM=/^(A30\d|A310|A33\d|A34\d|A35\d|A38\d|A3ST|A124|A225|B74\d|B76\d|B77\w|B78\w|BLCF|BSCA|C17$|C5M?$|DC10|IL62|IL76|IL86|IL96|K35\w|KC10|L101|MD11)/,oM=/^(A400|AC\d\d|AN(12|2\d|3\d)|AT[3-8]\w|ATP|B190|B350|BE(?!40)\w\w|BN2\w|C1\d\d|C2[01]\d|C27J|C295|C30J|C3\d\d|C4\d\d|C72R|C77R|C82\w?|CN35|COL\d|D[23]28|DA\d\d|DH\w\w|DV20|E1[12]0|E314|F27|F50|G115|GLID|JS\d\d|KODI|L4\d\d|L8|M20\w|M28|P180|P28\w|P32\w|P46\w|P68|P750|PA\d\d|PC(?!24)\w\w?|RV\d\w?|S22T|SB20|SC7|SF34|SH3\d|SR2\d|SW[34]|T6|TB\d\d|TBM\w|TOBA|TRIN|ULAC)/;function lM(i){let t=String(i||"").toUpperCase().trim();return t?rM.test(t)?"heli":aM.test(t)?"heavy":oM.test(t)?"prop":"jet":"jet"}var cM={jet:'<path d="M70 158C74 140 96 132 130 130L470 130C505 130 532 140 548 156C534 170 506 178 470 178L130 178C100 178 78 172 70 158Z"/><path d="M440 130L498 52L528 52L506 130"/><path d="M452 152L540 140L548 150L470 164"/><path d="M236 172L330 236L372 236L318 172"/><path d="M262 206C262 196 300 196 300 206C300 216 262 216 262 206Z" fill="#0a1a1d"/><path d="M84 150L108 142L118 150"/><path d="M142 148.500H432" stroke-dasharray="6 7" stroke-width="5"/>',prop:'<path d="M112 160C114 140 150 128 200 126L300 126C380 128 470 146 520 152L520 160C460 168 380 182 300 184L200 184C150 184 116 178 112 160Z"/><path d="M104 104L104 216"/><path d="M196 110L324 110L324 122L196 122Z"/><path d="M252 122L232 182"/><path d="M214 134L290 134L298 154L208 154Z"/><path d="M470 148L512 84L534 84L522 152"/><path d="M486 150L548 146L548 154L492 158"/><path d="M232 184L224 212M152 182L148 210"/><circle cx="224" cy="222" r="10"/><circle cx="148" cy="219" r="9"/>',heli:'<path d="M150 152C150 120 190 106 240 106L300 106C330 106 350 122 356 142L520 152L520 162L350 170C340 192 310 202 270 202L200 202C170 202 150 182 150 152Z"/><path d="M168 152C170 128 196 116 232 116L232 152Z"/><path d="M262 106L262 84M92 84L436 84"/><path d="M506 152L526 110L540 110L528 158"/><circle cx="532" cy="130" r="22"/><path d="M186 202L178 228M300 202L308 228M150 230L342 230"/>'},hM={C172:"prop",PC12:"prop",SR22:"prop",EC35:"heli"},uM=i=>"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300"><rect width="600" height="300" fill="#0a1a1d"/><path d="M46 0V300M92 0V300M138 0V300M184 0V300M230 0V300M276 0V300M322 0V300M368 0V300M414 0V300M460 0V300M506 0V300M552 0V300M0 46H600M0 92H600M0 138H600M0 184H600M0 230H600M0 276H600" stroke="#12343a"/><g fill="none" stroke="#5fe3cf" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+cM[hM[i]||"jet"]+'</g><text x="20" y="282" fill="#6fa59d" font-family="monospace" font-size="15" letter-spacing="2">DEMO AIRCRAFT \xB7 PLACEHOLDER PICTURE</text></svg>'),bu=`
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
<div class="pop menu scales" hidden role="dialog" aria-label="Vertical scale choices">
  <button data-b="x1"><b>\xD71</b><span>True scale</span></button>
  <button data-b="xa"><b></b><span>Auto, set for this land</span></button>
  <button data-b="x2a"><b></b><span>Twice auto, extra tall</span></button>
</div>
<div class="pop menu ranges" hidden role="dialog" aria-label="Range choices">
  <button data-b="a-small" hidden><b></b><span>Small</span></button>
  <button data-b="a-wide" hidden><b></b><span>Large</span></button>
  <button data-b="a-far" hidden><b></b><span>Largest</span></button>
  <form class="any" novalidate><label for="a3d-any">Any range</label><div class="prow"><input id="a3d-any" type="text" inputmode="decimal" maxlength="6" autocomplete="off"><span class="u"></span><button type="submit">Go</button></div><div class="hint" aria-live="polite"></div></form>
</div>
<div class="pop menu styles" hidden role="dialog" aria-label="Terrain style choices">
  <button data-b="s-contour"><b>Contour</b><span>Glowing height lines</span></button>
  <button data-b="s-grid"><b>Grid</b><span>Wireframe</span></button>
  <button data-b="s-cartoon"><b>Cartoon</b><span>Painted land, toy aircraft</span></button>
  <button data-b="s-realistic"><b>Realistic</b><span>Satellite pictures</span></button>
</div>
<div class="help" hidden role="dialog" aria-label="Help"><div class="marks"></div><div class="key"></div></div>
<div class="bot"><div class="ticker" aria-label="Nearest aircraft"></div>
<nav class="bar" aria-label="View controls">
  <div class="grp" role="group" aria-label="View"><button data-b="v-orbit" aria-pressed="true">Orbit</button><button data-b="v-house" aria-pressed="false">From home</button><button data-b="v-top" aria-pressed="false">Top</button><button data-b="v-atc" aria-pressed="false" hidden title="Radar-style plan view">ATC</button></div>
  <div class="grp" role="group" aria-label="Vertical scale"><button data-b="scale" aria-haspopup="dialog" aria-expanded="false" aria-pressed="false" title="Vertical scale: how tall the land is drawn"><span class="val"></span><span class="car" aria-hidden="true">\u25B4</span></button></div>
  <div class="grp" role="group" aria-label="Terrain style"><button data-b="style" aria-haspopup="dialog" aria-expanded="false" aria-pressed="false" title="Choose how the land is drawn"><span class="sty"></span><span class="car" aria-hidden="true">\u25B4</span></button></div>
  <div class="grp area" role="group" aria-label="Terrain area" hidden><button data-b="range" aria-haspopup="dialog" aria-expanded="false" aria-pressed="false" title="Range: how far the land reaches from home"><span class="val"></span><span class="car" aria-hidden="true">\u25B4</span></button></div>
  <div class="grp" role="group" aria-label="Traffic"><button data-b="t-labels" aria-pressed="false" aria-haspopup="dialog" aria-expanded="false">Traffic</button><button data-b="help" class="qm" aria-pressed="false" aria-haspopup="dialog" aria-expanded="false" aria-label="Help: what the controls do" title="Help">?</button></div>
  <div class="grp" role="group" aria-label="Screen"><button data-b="full" aria-pressed="false" title="Fill the screen">Full</button></div>
  <a class="credit" href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md" target="_blank" rel="noopener">Terrain: Mapzen Terrain Tiles</a>
  <a class="credit ap" hidden href="https://ourairports.com/data/" target="_blank" rel="noopener">Airports: OurAirports \xB7 not for navigation</a>
  <a class="credit osm" hidden href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">Water: OpenFreeMap \xA9 OpenMapTiles \xB7 Data from OpenStreetMap</a>
  <a class="credit sea" hidden href="https://open-meteo.com/" target="_blank" rel="noopener">Waves: Open-Meteo.com</a>
  <a class="credit sat" hidden target="_blank" rel="noopener"></a>
</nav></div>`,um=`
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
.bar .credit.ap,.bar .credit.osm,.bar .credit.sea,.bar .credit.sat{margin-left:10px}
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
.pop.menu{background:#0a1719;width:auto;min-width:190px;gap:4px;padding:6px}
.pop.menu>button{display:grid;gap:2px;text-align:left;padding:7px 10px}
.pop.menu>button b{font-weight:400}
.pop.menu>button[hidden]{display:none}
.pop.menu .any{display:grid;gap:5px;padding:6px 4px 2px;margin-top:2px;border-top:1px solid var(--a3d-line)}
.pop.menu .any label,.pop.menu .any .hint{color:var(--a3d-muted);font-size:10px;letter-spacing:.03em}
.pop.menu .any label{letter-spacing:.1em;text-transform:uppercase}
.pop.menu .any input{width:64px;flex:1}
.pop.menu .any.on input{border-color:var(--a3d-grid)}
.pop.menu .any .hint.bad{color:var(--a3d-warn)}
.pop.menu>button span{font-size:10px;letter-spacing:.03em;text-transform:none;opacity:.7}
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
.wrap.toon.dark:not(.atcon) .place,.wrap.toon.dark:not(.atcon) .bar .credit,.wrap.toon.photo:not(.atcon) .place,.wrap.toon.photo:not(.atcon) .bar .credit{color:#e6eeff;text-shadow:0 0 3px #0a1230,0 0 3px #0a1230,0 0 5px #0a1230}
.wrap.toon.photo:not(.atcon) .lbl{margin-left:4px}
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
`;function dm(i,t){let{dem:e,n,step:s,half:r,lat0:o,lon0:a}=t,l=Hr*Math.cos(o*Math.PI/180),c=x=>i.querySelector(x),h=x=>i.querySelector(`[data-b="${x}"]`),d=(x,w)=>Math.max(0,e[w*n+x]),u=Math.max(0,e[(n-1)/2*n+(n-1)/2]),f=1,g=1e9;for(let x=0;x<e.length;x++){let w=e[x];w>f&&(f=w),w>0&&w<g&&(g=w)}g>f&&(g=0);let _=f-g,m=(x,w)=>({x:(w-a)*l,z:-(x-o)*Hr});function p(x,w){let z=(x+r)/s,B=(w+r)/s;if(z<0||B<0||z>n-1||B>n-1)return 0;let k=Math.min(n-2,Math.floor(z)),X=Math.min(n-2,Math.floor(B)),H=z-k,it=B-X;return d(k,X)*(1-H)*(1-it)+d(k+1,X)*H*(1-it)+d(k,X+1)*(1-H)*it+d(k+1,X+1)*H*it}let S=t.exaggeration||Math.min(10,Math.max(1,Math.round(2*.06*2*r/Math.max(_,1))/2)),v={x1:1,xa:S,x2a:Math.min(20,S*2),flat:.001},b=v[t.vmode]&&t.vmode!=="flat"?t.vmode:"xa",C=v[b],A=matchMedia("(prefers-reduced-motion: reduce)").matches,P=new Ft("#ff5fd2");try{t.highlightColor&&P.set(t.highlightColor)}catch{}let Z=P.clone().multiplyScalar(.42);i.style.setProperty("--a3d-hl","#"+P.getHexString());let M=63710088e-1,E=Math.PI/180,F=15e4;function K(x,w){let z=o*E,B=(o-w/Hr)*E,k=x/l*E,X=Math.sin((B-z)/2)**2+Math.cos(z)*Math.cos(B)*Math.sin(k/2)**2;return{d:2*M*Math.asin(Math.min(1,Math.sqrt(X))),brg:(Math.atan2(Math.sin(k)*Math.cos(B),Math.cos(z)*Math.sin(B)-Math.sin(z)*Math.cos(B)*Math.cos(k))/E+360)%360}}let $=t.viewHalf||r;c("h1").textContent=t.title;let L=c(".scope"),O=new Ma({canvas:L,antialias:!0,preserveDrawingBuffer:!!t.preserve});O.setPixelRatio(Math.min(devicePixelRatio,2));let q=new Ft("#071012");O.setClearColor(q);let J=new ul;J.fog=new hl(q,2e4,8e4);let j=new Sn(50,1,5,25e4+r*4),G=new Rl(j,L);G.enableDamping=!0,G.dampingFactor=.08;let ct=new Float32Array(n*n*3),ht=new Float32Array(n*n*3),Et=new Ft("#1c5a54"),Q=new Ft("#8ffff0"),st=new Ft("#123a4a");for(let x=0;x<n;x++)for(let w=0;w<n;w++){let z=x*n+w,B=e[z],k=new Ft;B<=0?k.copy(st):k.copy(Et).lerp(Q,Math.pow(Math.min(1,B/f),.8)),ct[z*3]=-r+w*s,ct[z*3+2]=-r+x*s,ht[z*3]=k.r,ht[z*3+1]=k.g,ht[z*3+2]=k.b}let yt=new oe(ct,3);function Ut(){for(let x=0;x<n*n;x++)ct[x*3+1]=Math.max(0,e[x])*C;yt.needsUpdate=!0}Ut();let Ct=new Uint32Array((n-1)*(n-1)*6),kt=0;for(let x=0;x<n-1;x++)for(let w=0;w<n-1;w++){let z=x*n+w,B=z+1,k=z+n,X=k+1;Ct[kt++]=z,Ct[kt++]=k,Ct[kt++]=B,Ct[kt++]=B,Ct[kt++]=k,Ct[kt++]=X}let qt=new de;qt.setAttribute("position",yt),qt.setIndex(new oe(Ct,1));let Ht=new De(qt,new Bi({color:q,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}));J.add(Ht);let Zt=[],U=[],Mt=Math.max(1,Math.round(400/s)),at=Mt*4,_t=x=>e[x]<=0;for(let x=0;x<n;x++)for(let w=0;w<n-1;w++){let z=x*n+w,B=z+1;_t(z)&&_t(B)?x%at===0&&U.push(z,B):x%Mt===0&&Zt.push(z,B)}for(let x=0;x<n;x++)for(let w=0;w<n-1;w++){let z=w*n+x,B=z+n;_t(z)&&_t(B)?x%at===0&&U.push(z,B):x%Mt===0&&Zt.push(z,B)}let ot=new oe(ht,3),Vt=new oi({vertexColors:!0,transparent:!0,opacity:.9,fog:!0}),Pt=new de;Pt.setAttribute("position",yt),Pt.setAttribute("color",ot),Pt.setIndex(Zt);let T=new vi(Pt,Vt);J.add(T);let y=new de;y.setAttribute("position",yt),y.setAttribute("color",ot),y.setIndex(U);let W=new vi(y,Vt);J.add(W);let xt=[[10,5],[20,5],[25,4],[50,4],[100,5],[200,5],[250,4],[500,4],[1e3,5],[2e3,5]],gt=xt.find(([x])=>_/Ye/x<=28)||xt[xt.length-1],V=t.contourIntervalFt||gt[0],ft=V*Ye,rt=t.contourIndexEvery||(t.contourIntervalFt?4:gt[1]),St=[],Lt=[],Nt=[],lt=[],ae=new Ft("#a8fff4"),I=new Ft("#27958a"),pt=new Ft("#7fe9ff"),vt=[0,0,0,0],dt=[0,0,0,0],Dt=[0,0,0,0],Wt=[];function se(x,w,z){Wt.length=0;for(let B=0;B<4;B++){let k=B,X=(B+1)%4,H=vt[k],it=vt[X];if(H<x!=it<x){let ut=(x-H)/(it-H);Wt.push(dt[k]+(dt[X]-dt[k])*ut,Dt[k]+(Dt[X]-Dt[k])*ut)}}for(let B=0;B+3<Wt.length;B+=4)St.push(Wt[B],0,Wt[B+1],Wt[B+2],0,Wt[B+3]),Lt.push(w.r,w.g,w.b,w.r,w.g,w.b),Nt.push(x,x),lt.push(z,z)}for(let x=0;x<n-1;x++)for(let w=0;w<n-1;w++){vt[0]=Math.max(0,e[x*n+w]),vt[1]=Math.max(0,e[x*n+w+1]),vt[2]=Math.max(0,e[(x+1)*n+w+1]),vt[3]=Math.max(0,e[(x+1)*n+w]);let z=Math.min(vt[0],vt[1],vt[2],vt[3]),B=Math.max(vt[0],vt[1],vt[2],vt[3]);if(!(B<2)){dt[0]=dt[3]=-r+w*s,dt[1]=dt[2]=dt[0]+s,Dt[0]=Dt[1]=-r+x*s,Dt[2]=Dt[3]=Dt[0]+s,z<2&&B>=2&&se(2,pt,1);for(let k=Math.max(1,Math.floor(z/ft)+1);k*ft<=B;k++){let X=k*ft;X>z&&se(X,k%rt===0?ae:I,k%rt===0?1:0)}}}let Kt=new Float32Array(St),wt=new de;wt.setAttribute("position",new oe(Kt,3)),wt.setAttribute("color",new oe(new Float32Array(Lt),3));function N(){for(let x=0;x<Nt.length;x++)Kt[x*3+1]=Nt[x]*C+4;wt.attributes.position.needsUpdate=!0,wt.computeBoundingSphere()}N();let Tt=new vi(wt,new oi({vertexColors:!0,transparent:!0,opacity:.95,fog:!0}));J.add(Tt);let At=[];for(let x=0;x<Nt.length;x+=2)lt[x]&&At.push(x);let Yt=[];function Xt(x,w){let z=new Hi({color:6284239,linewidth:x,transparent:!0,opacity:w,blending:Go,depthWrite:!1,fog:!1});Yt.push(z);let B=new Br(new ki,z);return B.frustumCulled=!1,J.add(B),B}let pe=Xt(7,.1),me=Xt(3,.22);function He(){let x=new Float32Array(At.length*6);At.forEach((w,z)=>{x.set(Kt.subarray(w*3,w*3+6),z*6)});for(let w of[pe,me])w.geometry.dispose(),w.geometry=new ki,x.length&&w.geometry.setPositions(x)}He();let nn=Math.max(1,Math.round(1e3/s)),be=[];for(let x=0;x<n;x+=nn)for(let w=0;w<n;w+=nn)e[x*n+w]>0&&be.push(x*n+w);let Ke=new de;Ke.setAttribute("position",yt),Ke.setIndex(be);let Cn=new Is(Ke,new as({color:"#6ff5e4",size:2,sizeAttenuation:!1,transparent:!0,opacity:.55,fog:!0}));J.add(Cn);let Ei="contour",cs=!1,hs=!1,Gr=()=>{c(".credit.sea").hidden=!(R&&fn&&pn()),c(".credit.osm").hidden=!(hs&&pn())};async function Ys(){if(!(t.flat||t.waterMap===!1))try{let x=await $p({lat0:o,lon0:a,n,half:r,step:s});if(cs)return;ge.setWater(x),jt=null,Ot(),hs=!0,Gr()}catch(x){console.warn("airspace-3d-card: no water map, using heights only.",x)}}let Vr=0,us=!1,ds=null;function Vl(x){if(Math.abs(x-Vr)<3e4)return;Vr=x;let w=t.timeOfDay==="day"?{night:0,dusk:0}:t.timeOfDay==="night"?{night:1,dusk:0}:t.timeOfDay==="dusk"?{night:.35,dusk:1}:Kp(x,o,a);ds=Jp(x,o,a),ge.setSky(w.night,w.dusk,ds),us=w.night>.55,i.classList.toggle("dark",us)}let fn=null,R=null,Y=0;function tt(){ge&&(ge.setWeather(fn&&{...fn,wave:fn.wave??R?.m,waveFrom:R?.from}),_s=0),fn&&Ot()}function nt(){let x=Op(fn.condition),w=R&&fn.wave===void 0?R.m:fn.wave;return(x?" \xB7 "+x:"")+(w!==void 0&&ge.openWater()?` \xB7 waves ${t.distUnit==="km"?fe(w,1)+" m":fe(w/Ye)+" ft"}`:"")}function et(x){fn=x,tt()}async function Ot(){if(!fn||!ge||!pn()||t.waves===!1||fn.wave!==void 0||Date.now()-Y<36e5)return;let x=ge.openWater();if(x){Y=Date.now();try{let w=await Bp(o-x.z/Hr,a+x.x/l);if(cs)return;R=w,c(".credit.sea").hidden=!pn(),tt()}catch(w){console.warn("airspace-3d-card: no wave height, using the wind.",w)}}}let Gt=[],jt=null,Jt=0,Qt=null,ee=[],ie=[],Fe={cargo:new Ft("#c8452f"),ferry:new Ft("#2b6cc4"),boat:new Ft("#1f9c8a"),sail:new Ft("#3a5a9c")},yn=new Ft("#ffffff"),Me=new D;function Yn(x){Gt=x.map(w=>({...w,...m(w.lat,w.lon)})).sort((w,z)=>z.kn-w.kn)}function Pe(){let x=Ha("place ship","");return x.tabIndex=0,x.setAttribute("role","button"),x.addEventListener("click",w=>{w.stopPropagation(),re(x.ship)}),x.addEventListener("keydown",w=>{(w.key==="Enter"||w.key===" ")&&(w.preventDefault(),re(x.ship))}),x}function re(x,w){hi=null,Qt=x?{id:x.id,group:!w&&!!x.mates?.length}:null,Jr=0;let z=x&&ee.find(B=>B.s.id===x.id);z&&Pn.classList.toggle("up",ia(z.x,z.y,z.z).sy>Tn*.45),nc(!0)}let Wr=()=>Gt.length?Gt:Ri==="demo"&&jt||[];function Ue(x,w){let z=Date.now(),B=x.demo?xu(x,z):gu(x,z),k=Math.hypot(B.x,B.z),X=(Math.atan2(B.x,-B.z)*180/Math.PI+360)%360,H=t.distUnit,it=Qt.group&&x.mates?.length?[x,...x.mates]:null,ut="ship|"+x.id+"|"+(it?it.map(zt=>zt.id+zt.name).join():"");if(w||ut!==Kr){let zt=(ue,_e)=>`<header><div><h2>${we(ue)}</h2><div class="type">${we(_e)}</div></div><span class="hb"><button class="x" aria-label="Close">Close</button></span></header>`;Pn.innerHTML=it?zt(`${it.length} boats`,"Moored close together")+'<dl></dl><div class="mates">'+it.map((ue,_e)=>`<button data-i="${_e}">${we(ue.name||"MMSI "+ue.id)}<span>${we(ue.type)}</span></button>`).join("")+"</div>":zt(x.name||"Unnamed boat",x.type)+"<dl></dl>"+(x.demo?"":`<div class="links"><a href="https://www.vesselfinder.com/?mmsi=${encodeURIComponent(x.id)}" target="_blank" rel="noopener">VesselFinder</a></div>`),Pn.querySelector("button.x").addEventListener("click",()=>re(null)),Pn.querySelectorAll(".mates button").forEach(ue=>ue.addEventListener("click",()=>re(it[+ue.dataset.i],!0))),Kr=ut,Pn.hidden=!1}let Bt=Math.max(0,(z-x.t)/1e3),It=[["Look",`<span class="look">${fe(X)}\xB0 ${Za[Math.round(X/45)%8]}</span>`],["Range",`${fe(k/Gl[H],1)} ${H}`]];it||It.push(["Speed",x.kn>=.5?`${fe(x.kn,1)} kt \xB7 ${fe(x.kn*1.15078,1)} mph`:"Stopped"],...x.kn>=.5?[["Course",`${fe((B.dir%360+360)%360)}\xB0`]]:[],...x.status?[["Status",we(x.status)]]:[],...x.len?[["Length",`${fe(x.len/Ye)} ft \xB7 ${fe(x.len)} m`]]:[],...x.to?[["To",we(x.to)]]:[],...x.flag?[["Flag",we(x.flag)]]:[],...x.call?[["Call sign",we(x.call)]]:[],...x.demo?[]:[["MMSI",we(x.id)]],["Last heard",x.demo?"demo":Bt<90?`${fe(Bt)} s ago`:`${fe(Bt/60)} min ago`]),Pn.querySelector("dl").innerHTML=It.map(([zt,ue])=>`<dt>${zt}</dt><dd>${ue}</dd>`).join("")}function Ti(x,w,z,B){Ri==="demo"&&!Gt.length&&(jt||(jt=sm(r,ge.room)));let k=Gt.length?Gt:Ri==="demo"?jt:[],X=[],H=[];Jt=0,ee=[];for(let it of k){let ut=it.demo?xu(it,x):gu(it,x);if(Math.abs(ut.x)>r||Math.abs(ut.z)>r)continue;Jt++,Me.set(ut.x,p(ut.x,ut.z)*C,ut.z);let Bt=Xi.copy(Me).sub(j.position).dot(qr);if(Bt<=0)continue;let It=Bt*z;if(it.kn<.5){let Ae=H.find(Ne=>Math.hypot(Ne.x-ut.x,Ne.z-ut.z)<34*It);if(Ae){Ae.tag.mates.push(it);continue}H.push({x:ut.x,z:ut.z,tag:it}),it.mates=[]}let zt=Qt&&(Qt.id===it.id||it.mates?.some(Ae=>Ae.id===Qt.id)),ue=zt?1.35:1;ee.push({s:it,x:Me.x,y:Me.y,z:Me.z});let _e=ut.dir*Math.PI/180,We=A?0:.035*Math.sin(w/700+(it.x||it.cx)%7);ge.fleet.add(it.kind,Me,_e,We,It,ue,Fe[it.kind]),it.kn>=2&&ge.fleet.add("wake",Me,_e,0,It,ge.fleet.px(it.kind)*ue*(.7+Math.min(.5,it.kn/40)),yn),(it.name||it.kn<.5)&&X.push([Bt,it,Me.x,Me.y+It*ge.fleet.px(it.kind)*.55,Me.z-($n==="top"?It*ge.fleet.px(it.kind)*.6:0)])}X.sort((it,ut)=>it[0]-ut[0]);for(let it=0;it<Math.max(12,ie.length);it++){let ut=Xr&&it<12?X[it]:null,Bt=ie[it]||ut&&(ie[it]=Pe());if(!Bt)continue;if(!ut){Bt.style.display="none";continue}let It=ut[1],zt=It.kn>=.5?`${It.name} ${Math.round(It.kn)} kt`:It.mates?.length?`${It.mates.length+1} boats`:It.name||"Boat";Bt.ship=It,Bt.textContent!==zt&&(Bt.textContent=zt),B&&Bt.classList.toggle("masked",mc(ut[2],ut[3],ut[4])),sa(Bt,ut[2],ut[3],ut[4])}}let ge=null,Ge=()=>Ei==="cartoon",pn=()=>Ge()||Ei==="realistic",Le="";async function Ai(){if(Le)return;Le="loading",_s=0;let x=innerWidth<800,w=O.capabilities,z=Math.min(w.maxTextureSize,x?2048:4096),B=Math.min(8,w.getMaxAnisotropy()),k=Math.min(r*.5,5e3);try{let X=await fu({lat0:o,lon0:a,half:r,size:z,maxTiles:x?100:180});if(cs)return;ge.setPicture(X.canvas,X.us,0,B),Le="done",_s=0;let H=c(".credit.sat");H.textContent=X.us?"Pictures: USGS The National Map \xB7 Sentinel-2 cloudless by EOX (Copernicus Sentinel data 2016)":"Pictures: Sentinel-2 cloudless by EOX (Copernicus Sentinel data 2016)",H.href=X.us?"https://basemap.nationalmap.gov/":"https://cloudless.eox.at",H.hidden=Ei!=="realistic";let it=await fu({lat0:o,lon0:a,half:k,size:2048,maxTiles:64});cs||ge.setPicture(it.canvas,it.us,k,B)}catch(X){Le!=="done"&&(Le="failed",_s=0),console.warn("airspace-3d-card: satellite pictures:",X)}}function $s(x){Ei=x;let w=pn();w&&!ge&&(ge=Vp({scene:J,posAttr:yt,index:qt.index,dem:e,N:n,HALF:r,STEP:s,lat:o,minE:g,maxE:f,maxAircraft:Vi}),ge.setHeights(C),Ys(),tt()),ge&&(ge.group.visible=w,ge.setReal(x==="realistic")),x==="realistic"&&Ai(),c(".credit.sat").hidden=!(x==="realistic"&&Le==="done"),Ge()||(Jt=0,ee=[],ie.forEach(z=>{z.style.display="none"})),Ht.visible=W.visible=!w,T.visible=x==="grid",Tt.visible=Cn.visible=pe.visible=me.visible=x==="contour",qa.visible=Wi&&!Ge(),Va.visible=!(Ge()&&Wi),Zs.forEach(({R:z,line:B})=>{B.material.color.set(w?"#ffffff":z.c),B.material.opacity=w?.8:z.o}),Yl.material.opacity=w?1:.85,fs.children[0].visible=!Ge(),i.classList.toggle("toon",w),i.classList.toggle("photo",x==="realistic"),tr(["s-contour","s-grid","s-cartoon","s-realistic"],"s-"+x),c(".sty").textContent=x,Gr()}let ze=t.rings,Zs=ze.map(x=>{let w=new de,z=new Float32Array(361*3);w.setAttribute("position",new oe(z,3));let B=new wa(w,new oi({color:x.c,transparent:!0,opacity:x.o}));return J.add(B),{R:x,arr:z,g:w,line:B}});function ka(){for(let{R:x,arr:w,g:z}of Zs){for(let B=0;B<=360;B++){let k=B*Math.PI/180,X=Math.sin(k)*x.r,H=-Math.cos(k)*x.r;w[B*3]=X,w[B*3+1]=p(X,H)*C+25,w[B*3+2]=H}z.attributes.position.needsUpdate=!0,z.computeBoundingSphere()}}ka();let js=$/24e3,fs=new pi;J.add(fs);let pm=[[0,0],[0,450],[-90,450],[0,540],[0,540],[90,450],[90,450],[0,360],[0,360],[-90,450]].map(([x,w])=>new D(x*js,w*js,0));fs.add(new vi(new de().setFromPoints(pm),new oi({color:"#eafff9"})));let Gi=()=>u*C,Wl=Math.max(f+600,1500),ci=x=>C<=1||x<=Wl?x*C:Wl*C+(x-Wl);function Eu(){fs.position.set(0,Gi(),0)}Eu();let Xl=(t.places||[]).map(x=>({name:x.name,...m(+x.lat,+x.lon)})),Tu=c(".labels"),Ha=(x,w)=>{let z=document.createElement("div");return z.className=x,z.textContent=w,Tu.appendChild(z),z},mm=Xl.map(x=>Ha("place",x.name)),Au=Ha("place home",t.homeLabel),Ru=ze.map(x=>Ha("place ring",x.t)),sn=new Map,hi=null,Xr=t.showTags!==!1,Ri="wait",Ga=t.selectId??null,Vi=400,Js=new de,Cu=new Float32Array(Vi*3),Pu=new Float32Array(Vi*3);Js.setAttribute("position",new oe(Cu,3)),Js.setAttribute("color",new oe(Pu,3));let ql=x=>{let w=document.createElement("canvas");return w.width=w.height=x.s,x(w.getContext("2d")),new Ur(w)},gm=ql(Object.assign(x=>{x.strokeStyle="#fff",x.lineWidth=3,x.beginPath(),x.arc(16,16,9,0,Math.PI*2),x.stroke(),x.fillStyle="#fff",x.beginPath(),x.arc(16,16,3.5,0,Math.PI*2),x.fill()},{s:32})),Va=new Is(Js,new as({size:15,sizeAttenuation:!1,map:gm,vertexColors:!0,transparent:!0,depthWrite:!1,fog:!1}));Va.frustumCulled=!1,J.add(Va);let Wi=t.planes!==!1,ps=new de,Wa=new Float32Array(Vi*om*3),Xa=new Float32Array(Vi*om*3);ps.setAttribute("position",new oe(Wa,3)),ps.setAttribute("color",new oe(Xa,3)),ps.setDrawRange(0,0);let qa=new De(ps,new Bi({vertexColors:!0,side:En,transparent:!0,opacity:.95,depthWrite:!1,fog:!1}));qa.frustumCulled=!1,qa.visible=Wi,J.add(qa),Wi&&(Va.material.size=6);let qr=new D,Xi=new D,Ks=new de,Lu=new Float32Array(Vi*4*3),Iu=new Float32Array(Vi*4*3);Ks.setAttribute("position",new oe(Lu,3)),Ks.setAttribute("color",new oe(Iu,3));let Yl=new vi(Ks,new oi({vertexColors:!0,transparent:!0,opacity:.85,fog:!1}));Yl.frustumCulled=!1,J.add(Yl);let xm=ql(Object.assign(x=>{x.strokeStyle="#fff",x.lineWidth=3,x.beginPath(),x.arc(32,32,19,0,Math.PI*2),x.stroke();for(let[w,z,B,k]of[[32,2,32,10],[32,54,32,62],[2,32,10,32],[54,32,62,32]])x.beginPath(),x.moveTo(w,z),x.lineTo(B,k),x.stroke()},{s:64})),Ya=new de;Ya.setAttribute("position",new oe(new Float32Array(3),3));let $l=new as({size:34,sizeAttenuation:!1,map:xm,color:"#eafff9",transparent:!0,depthWrite:!1,depthTest:!1,fog:!1}),Qs=new Is(Ya,$l);Qs.visible=!1,Qs.frustumCulled=!1,J.add(Qs);let Du=[];function Zl(x,w,z){let B=new Hi({color:x,linewidth:w,transparent:!0,opacity:z,fog:!1});Du.push(B);let k=new Il(new Hs,B);return k.visible=!1,k.frustumCulled=!1,J.add(k),k}let Uu=Zl(16758087,1.5,.45),Nu=Zl(16758087,4,.95),Ou=Zl(15400953,2.5,.95),Yr=12,Fu=360,$r=new de,Bu=new Float32Array(Yr*Fu*2*3);$r.setAttribute("position",new oe(Bu,3));let _m=ql(Object.assign(x=>{x.strokeStyle="#fff",x.lineWidth=4,x.beginPath(),x.arc(32,32,27,0,Math.PI*2),x.stroke()},{s:64})),Zr=new de,zu=new Float32Array(Yr*3);Zr.setAttribute("position",new oe(zu,3)),Zr.setDrawRange(0,0);let jl=new as({size:26,sizeAttenuation:!1,map:_m,color:P,transparent:!0,depthWrite:!1,depthTest:!1,fog:!1}),ku=new Is(Zr,jl);ku.frustumCulled=!1,J.add(ku);let Hu=new vi($r,new oi({color:P,transparent:!0,opacity:.8,fog:!1}));Hu.frustumCulled=!1,$r.setDrawRange(0,0),J.add(Hu);let $a=new de,Gu=new Float32Array(361*2*3);$a.setAttribute("position",new oe(Gu,3));let jr=new vi($a,new oi({color:"#ffb547",transparent:!0,opacity:.28,fog:!1}));jr.frustumCulled=!1,jr.visible=!1,J.add(jr);function Jl(x,w){if(w.length<6){x.visible=!1;return}x.geometry.dispose(),x.geometry=new Hs,x.geometry.setPositions(w),x.visible=!0}function vm(x){let w=[];for(let z=0;z<x.length;z++){let B=x[z];if(z===0){w.push(B.x,p(B.x,B.z)*C+50,B.z);continue}let k=x[z-1],X=Math.max(1,Math.ceil(Math.hypot(B.x-k.x,B.z-k.z)/150));for(let H=1;H<=X;H++){let it=k.x+(B.x-k.x)*H/X,ut=k.z+(B.z-k.z)*H/X;w.push(it,p(it,ut)*C+50,ut)}}return w}let Kl="",Vu=0,Wu=new Ft("#ffb547"),Xu=new Ft("#eafff9"),ym=new Ft("#7a6a4f"),bm=new Ft("#5a4a2a"),qu=new Ft("#ff8a1f"),Mm=new Ft("#33466b"),Sm=new Ft("#9aa3ad"),Yu=new Ft("#ffb01f"),wm=new Ft("#8ea6de"),Em=new Ft("#e2503f"),$u=new D;function Zu(x,w,z=!1){let B=+x.latitude,k=+x.longitude;if(!isFinite(B)||!isFinite(k))return null;let X=sn.get(x.id),{x:H,z:it}=m(B,k);if(X?X.vis&&(X.blendFrom=X.vis.clone(),X.blendStart=performance.now()):(X={id:x.id,el:null,vis:null,hist:[]},X.el=document.createElement("div"),X.el.className="lbl",X.el.tabIndex=0,X.el.setAttribute("role","button"),X.el.addEventListener("click",ut=>{ut.stopPropagation(),ui(X.id)}),X.el.addEventListener("keydown",ut=>{(ut.key==="Enter"||ut.key===" ")&&(ut.preventDefault(),ui(X.id))}),Tu.appendChild(X.el),sn.set(x.id,X)),!z){let ut=X.hist[X.hist.length-1],Bt=+x.altitude||0;(!ut||ut.x!==H||ut.z!==it||ut.altFt!==Bt)&&(X.hist.push({x:H,z:it,altFt:Bt,g:!!x.on_ground||!(Bt>0)}),X.hist.length>360&&X.hist.shift())}return Object.assign(X,{raw:x,demo:z,t0:x._t0||w,hl:!!x._hl,x0:H,z0:it,altFt:+x.altitude||0,gs:+x.ground_speed||0,trk:+x.heading||0,vs:+x.vertical_speed||0,onGround:!!x.on_ground||!(+x.altitude>0),seen:!0}),X.kind=lM(x.aircraft_code),X.cs=(x.callsign||x.aircraft_registration||x.flight_number||"UNKNOWN").toString().trim(),X.trail=Array.isArray(x.coordinates)?x.coordinates.filter(ut=>Array.isArray(ut)&&ut.length>=2).map(([ut,Bt])=>m(+ut,+Bt)):[],X}function ju(x,w,z=!1){for(let B of sn.values())B.seen=!1;for(let B of x)B&&B.id!=null&&Zu(B,w,z);for(let[B,k]of sn)k.seen||(k.el.remove(),sn.delete(B),hi===B&&ui(null))}function Ql(x,w){let z=x.demo?(w-x.t0)/1e3:Math.min(90,Math.max(0,(w-x.t0)/1e3)),B=x.gs*rm*z,k=x.trk*Math.PI/180;return{x:x.x0+Math.sin(k)*B,z:x.z0-Math.cos(k)*B,altFt:x.onGround?0:Math.max(0,x.altFt+x.vs*z/60),dt:z}}let Tm=[["DEMO01","B738","Boeing 737-800",140,320,11e3,290,-1200],["DEMO02","A320","Airbus A320",170,345,14e3,300,-800],["DEMO03","C172","Cessna 172",250,70,3500,105,0],["DEMO04","B77W","Boeing 777-300ER",330,150,33e3,470,0],["DEMO05","PC12","Pilatus PC-12",60,230,8500,220,300],["DEMO06","EC35","Airbus H135",200,20,4200,120,0],["DEMO07","E75L","Embraer 175",100,285,18e3,330,1500],["DEMO08","SR22","Cirrus SR22",15,195,6500,160,-300]];function Ju(x=0){return Tm.map(([w,z,B,k,X,H,it,ut],Bt)=>{let It=r*(.92-(x*37+Bt*2900)%18e3/24e3),zt=k*Math.PI/180,ue=Math.sin(zt)*It,_e=-Math.cos(zt)*It;return{id:"demo-"+Bt,callsign:w,aircraft_code:z,aircraft_model:B+" (demo)",latitude:o-_e/Hr,longitude:a+ue/l,altitude:H,ground_speed:it,heading:X,vertical_speed:ut,on_ground:0,airline:"Demo traffic",aircraft_photo_medium:uM(z)}})}function Am(x){if(Ri!=="demo"){for(let w of sn.values())w.el.remove();sn.clear(),ui(null),ju(Ju(0),Date.now(),!0),Ri="demo",Ku()}tc("demo",x||"Demo traffic")}function Rm(x){for(let w of sn.values()){if(!w.demo)continue;let z=Ql(w,x);if(Math.hypot(z.x,z.z)>r*1.12){let B=Ju(Math.floor(x/1e3))[+w.id.split("-")[1]],k=Zu(B,x,!0);k&&(k.blendFrom=null)}}}let Cm=c(".status"),Pm=c(".status-text");function tc(x,w){Cm.dataset.state=x,Pm.textContent=w}function Lm(x,w,z){if(Ri==="demo"){for(let[B,k]of sn)k.demo&&(k.el.remove(),sn.delete(B));hi?.startsWith?.("demo-")&&ui(null)}ju(x,w,!1),Ri="live",Ku(),tc("live","Live \xB7 "+z+" \xB7 fix "+new Date(w).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",second:"2-digit"}))}function Ku(){Ga!==null&&sn.has(Ga)&&ui(Ga),Ga=null}let Pn=c(".card");function ui(x){hi=x,Qt=null,Pn.classList.remove("up"),Jr=0,nc(!0)}let ec=t.ticker|0,Qu=c(".ticker"),Jr=0,td="";Qu.addEventListener("click",x=>{let w=x.target.closest("button[data-id]");if(w){for(let z of sn.values())if(String(z.id)===w.dataset.id){ui(z.id===hi?null:z.id);break}}});let Za=["N","NE","E","SE","S","SW","W","NW"];function Im(x){x.sort((X,H)=>H[1].hl-X[1].hl||X[0]-H[0]);let w=t.distUnit,z=Gl[w],B=x.filter(X=>X[1].hl).length,k=x.slice(0,Math.max(ec,Math.min(B,ec+3))).map(([X,H,it])=>{let ut=X>F,Bt=ut?K(it.x,it.z):null,It=ut?Bt.brg:(Math.atan2(it.x,-it.z)*180/Math.PI+360)%360,zt=Math.atan2(it.altFt*Ye-u,Math.max(X,1))*180/Math.PI,ue=H.vs>300?" \u2191":H.vs<-300?" \u2193":"",_e=H.hl&&H.raw.flight_number&&H.raw.flight_number!==H.cs?`${H.raw.flight_number} ${H.cs}`:H.cs,We=[H.id===hi?"sel":"",H.hl?"hl":""].filter(Boolean).join(" ");return`<button data-id="${we(H.id)}"${We?` class="${We}"`:""}><span class="cs">${we(_e)}</span> <span class="k">${we(H.raw.aircraft_code||"")}</span> ${ut?fe(Bt.d/z):fe(X/z,1)} ${w} ${Za[Math.round(It/45)%8]} \xB7 ${H.onGround?"on ground":fe(Math.round(it.altFt/100)*100)+" ft"+ue}${ut||H.onGround?"":` <span class="k">el ${fe(zt)}\xB0</span>`}</button>`}).join("");k!==td&&(td=k,Qu.innerHTML=k)}let Kr="";function nc(x){if(Qt){let ne=Ge()&&!Ve&&Wr().find(ce=>ce.id===Qt.id);if(ne)return Ue(ne,x);Qt=null}let w=hi&&sn.get(hi);if(!w){Pn.hidden=!0,Kr="";return}let z=Date.now(),B=Ql(w,z),k=w.raw,X=Math.hypot(B.x,B.z),H=B.altFt*Ye,it=H-u,ut=(Math.atan2(B.x,-B.z)*180/Math.PI+360)%360,Bt=Math.atan2(it,Math.max(X,1))*180/Math.PI,It=X>F,zt=It?K(B.x,B.z):null,ue=Math.abs(B.x)>r||Math.abs(B.z)>r,_e=Za[Math.round((It?zt.brg:ut)/45)%8],We=t.distUnit,Ae=Gl[We],Ne=+k.time_estimated_arrival>0?new Date(+k.time_estimated_arrival*1e3).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}):"",mn=[["Look",It?`<span class="look">Bearing ${fe(zt.brg)}\xB0 ${_e} \xB7 below horizon</span>`:`<span class="look">AZ ${fe(ut)}\xB0 ${_e} \xB7 EL ${fe(Bt,1)}\xB0</span>`],["Range",It?`${fe(zt.d/Ae)} ${We}`:`${fe(X/Ae,1)} ${We} \xB7 slant ${fe(Math.hypot(X,Math.max(it,0))/Ae,1)} ${We}`],["Above home",w.onGround?"On ground":`${fe(it/Ye)} ft`],["Altitude",w.onGround?"\u2014":`${fe(B.altFt)} ft baro`],["Speed",`${fe(w.gs)} kt \xB7 ${fe(w.gs*1.15078)} mph`],["Vertical",`${w.vs>0?"+":""}${fe(w.vs)} fpm`],["Track",`${fe(w.trk)}\xB0`],["Ground",ue?"outside the terrain area":`${fe(p(B.x,B.z)/Ye)} ft terrain below`],["Reg / hex",[k.aircraft_registration,k.aircraft_icao_24bit].filter(Boolean).map(we).join(" / ")||"\u2014"],["Operator",we(k.airline||k.airline_short||"\u2014")],["From",we([k.airport_origin_code_iata,k.airport_origin_city].filter(Boolean).join(" \xB7 ")||"\u2014")],["To",we([k.airport_destination_code_iata,k.airport_destination_city].filter(Boolean).join(" \xB7 ")||"\u2014")],...Ne?[["ETA",we(Ne)]]:[],["Fix age",w.demo?"demo":`${fe(B.dt)} s${B.dt>=90?" (stale)":""}`]],di=gs.find(ne=>ne.id===w.id),In=k.flight_number||k.aircraft_registration||(/^(blocked|n\/a|unknown)?$/i.test((k.callsign||"").trim())?"":k.callsign),gn=w.demo?"":w.hl?di&&!di.fixed&&t.watch?.onRemove?"unwatch":"watched":t.watch?.canAdd&&In?"watch":"",bt=w.id+"|"+(k.aircraft_photo_medium||"")+"|"+gn;if(x||bt!==Kr){let ne=gn==="watch"?`<button class="wb" title="Add ${we(In)} to the watch list">Watch</button>`:gn==="unwatch"?'<button class="wb" title="Remove from the watch list">Unwatch</button>':gn==="watched"?'<button class="wb" disabled title="Watched from the card config">Watched</button>':"";Pn.innerHTML=`<header><div><h2>${we(w.cs)}</h2><div class="type">${we([k.aircraft_model,k.aircraft_code].filter(Boolean).join(" \xB7 "))}</div></div><span class="hb">${ne}<button class="x" aria-label="Close">Close</button></span></header>`+(k.aircraft_photo_medium?`<img alt="Photo of ${we(w.cs)}" src="${we(k.aircraft_photo_medium)}">`:"")+"<dl></dl>"+(w.demo?"":`<div class="links"><a href="https://www.flightradar24.com/${encodeURIComponent(w.cs)}/${encodeURIComponent(w.id)}" target="_blank" rel="noopener">Flightradar24</a>${k.aircraft_icao_24bit?`<a href="https://globe.adsbexchange.com/?icao=${encodeURIComponent(String(k.aircraft_icao_24bit).toLowerCase())}" target="_blank" rel="noopener">ADS-B Exchange</a>`:""}</div>`),Pn.querySelector("button.x").addEventListener("click",()=>ui(null));let ce=Pn.querySelector("button.wb:not(:disabled)");ce&&ce.addEventListener("click",()=>{gn==="watch"?t.watch.onAdd(In.toUpperCase()):di&&t.watch.onRemove(di.query),ce.disabled=!0,ce.textContent="Sent"}),Kr=bt,Pn.hidden=!1}Pn.querySelector("dl").innerHTML=mn.map(([ne,ce])=>`<dt>${ne}</dt><dd>${ce}</dd>`).join("")}let $n="orbit",ic=t.eyeHeightM;function tr(x,w){x.forEach(z=>h(z).setAttribute("aria-pressed",String(z===w)))}function ja(x,w){x!=="top"&&Ve&&ac(!1),h("v-atc").hidden=x!=="top",$n=x,tr(["v-orbit","v-house","v-top"],"v-"+x),G.enableZoom=G.enablePan=G.enableRotate=!0,G.minDistance=50,G.maxDistance=r*6,G.minPolarAngle=0,G.maxPolarAngle=Math.PI*.495,G.autoRotate=!1,j.fov=50;let z=$/24e3,B=r/24e3;if(x==="orbit"){let k=ci(4e4*Ye)-Gi(),X=Math.hypot(9e3,15e3,27e3)*z,H=Math.min(X*1.2,Math.max(X,k/.337)),it=Math.min(H*.25,Math.max(0,k-.337*H)),ut=H/X*z;G.target.set(0,Gi()+it,0),j.position.set(9e3*ut,Gi()+it+15e3*ut,27e3*ut),G.autoRotate=!A&&t.autoRotate&&w!==!1,G.autoRotateSpeed=.35}else if(x==="top")G.target.set(0,0,0),j.position.set(0,62e3*B,1),G.enableRotate=!1;else{b!=="x1"&&Ka("x1");let k=Gi()+ic;j.position.set(0,k,0),G.target.set(0,k+.6*Math.tan(4*Math.PI/180),-.6),G.enableZoom=!1,G.enablePan=!1,G.minDistance=.01,G.maxDistance=2,G.minPolarAngle=.05,G.maxPolarAngle=Math.PI*.62,G.rotateSpeed=.35,j.fov=60}x!=="house"&&(G.rotateSpeed=1),fs.visible=x!=="house",Au.hidden=x==="house",Ru.forEach(k=>{k.hidden=x==="house"}),j.updateProjectionMatrix(),G.update()}function Ja(x){return"\xD7"+fe(x,x%1?1:0)}function Ka(x,w){let z=v[x],B=w?1:z/C,k=G.target.clone().sub(j.position);b=x,C=z,tr(["x1","xa","x2a"],x),x!=="flat"&&(h("scale").querySelector(".val").textContent=Ja(z)),Ut(),ge?.setHeights(C),N(),He(),qt.computeBoundingSphere(),Pt.computeBoundingSphere(),y.computeBoundingSphere(),ka(),Eu(),$n==="house"?(j.position.y=Gi()+ic,G.target.copy(j.position).add(k)):(G.target.y*=B,j.position.y*=B),G.update()}let Ve=!1,Qa=null,Qr="",ta={x1:0,x2:0,y2:0},sc=[],ed=[],rc="";async function Dm(){if(rc||!t.airportsUrl)return;rc="loading";let x=r/Hr,w=r/l,z=[];for(let H=Math.floor(o-x);H<=Math.floor(o+x);H++)for(let it=Math.floor(a-w);it<=Math.floor(a+w);it++)z.push(H+"_"+(((it+180)%360+360)%360-180));let B=await Promise.all(z.map(H=>fetch(t.airportsUrl.replace("{tile}",H)).then(it=>it.ok?it.json():null).catch(()=>null))),k=(H,it)=>m(H,it),X=r*1.5;for(let H of B)if(H){for(let[it,ut,Bt,It,zt,ue,_e,We,Ae]of H.a||[]){let Ne=/^[A-Z]{2}-\d+$/.test(it),mn=Ne?"":it,di=Ne?String(ut||"").replace(/\s+(Airport|Airfield|Airstrip|Field|Ranch)$/i,"").slice(0,18):"",In=k(Bt,It);Math.abs(In.x)>X||Math.abs(In.z)>X||sc.push({id:mn,nm:di,...In,type:ue,twr:_e,fq:We?(+We).toFixed(3).replace(/0{1,2}$/,""):"",rws:(Ae||[]).map(([gn,bt,ne,ce,Hn,te])=>({p1:k(gn,bt),p2:k(ne,ce),len:Hn,hard:te})),max:Math.max(0,...(Ae||[]).map(gn=>gn[4]))})}for(let[it,ut,Bt,It,zt]of H.n||[]){let ue=k(Bt,It);Math.abs(ue.x)<=X&&Math.abs(ue.z)<=X&&ed.push({id:it,type:ut,fq:zt,...ue})}}sc.sort((H,it)=>"SWML".indexOf(H.type)-"SWML".indexOf(it.type)),rc="done",Qr=""}function ac(x){if(x&&$n!=="top"||x===Ve)return;x&&Dm();let w=c(".credit.ap");w&&(w.hidden=!x||!t.airportsUrl),Ve=x,h("v-atc").setAttribute("aria-pressed",String(x)),i.classList.toggle("atcon",x),qi.hidden=!x,x?(Qa=b,Ka("flat",!0)):(Ka(Qa||"xa",!0),Qa=null),c('[aria-label="Vertical scale"]').hidden=x,Qr="",_s=0,sn.forEach(z=>{z.el.dataset.t=""})}h("v-atc").onclick=()=>ac(!Ve),h("v-orbit").onclick=()=>ja("orbit"),h("v-house").onclick=()=>ja("house"),h("v-top").onclick=()=>ja("top");for(let x of["x1","xa","x2a"])h(x).onclick=()=>{Ka(x),Zn(null)};for(let x of["contour","grid","cartoon","realistic"])h("s-"+x).onclick=()=>{$s(x),Zn(null)};let ms={scale:c(".pop.scales"),range:c(".pop.ranges"),style:c(".pop.styles")};function Zn(x){for(let k in ms){let X=k===x;ms[k].hidden=!X,h(k).setAttribute("aria-expanded",String(X)),h(k).setAttribute("aria-pressed",String(X))}if(!x)return;let w=ms[x],z=i.getBoundingClientRect(),B=h(x).getBoundingClientRect();w.style.bottom=z.bottom-B.top+6+"px",w.style.left=Math.max(8,Math.min(B.left-z.left,z.width-w.offsetWidth-8))+"px",w.style.maxHeight=Math.max(120,B.top-z.top-16)+"px"}for(let x in ms)h(x).onclick=()=>{let w=ms[x].hidden;er(!1),na(!1),Zn(w?x:null)};c(".bar").addEventListener("click",x=>{x.target.closest("button")&&!x.target.closest("[data-b=scale],[data-b=range],[data-b=style]")&&Zn(null)}),i.onkeydown=x=>{let w=Object.keys(ms).find(z=>!ms[z].hidden);x.key==="Escape"&&w&&(x.stopImmediatePropagation(),Zn(null),h(w).focus())};let ea=c(".pop"),nd=c(".wl"),oc=c(".note"),lc=c("form.add"),cc=lc.querySelector("input"),gs=[],hc=null,to=!!t.focus;function uc(x){to=x,tr(["fc-all","fc-hl"],x?"fc-hl":"fc-all"),Jr=0}function dc(x){Xr=x,tr(["tg-on","tg-off"],x?"tg-on":"tg-off")}function id(){let x=JSON.stringify(gs);x!==hc&&(hc=x,nd.innerHTML=gs.length?gs.map((w,z)=>`<div class="w"><button class="wsel" data-i="${z}" title="${we(w.title||"")}"><b>${we(w.label)}</b> <span class="k">${we(w.sub||"")}</span></button>${w.fixed?'<span class="k fx">config</span>':`<button class="wx" data-i="${z}" aria-label="Stop watching ${we(w.label)}">\xD7</button>`}</div>`).join(""):'<div class="k">None.</div>')}function na(x){ea.hidden=!x,h("t-labels").setAttribute("aria-expanded",String(x)),h("t-labels").setAttribute("aria-pressed",String(x)),x&&(ea.style.bottom=i.clientHeight-c(".bot").offsetTop+8+"px",oc.textContent="",id())}lc.hidden=!t.watch?.canAdd,h("t-labels").onclick=()=>{er(!1),Zn(null),na(ea.hidden)},h("tg-on").onclick=()=>dc(!0),h("tg-off").onclick=()=>dc(!1),h("pop-close").onclick=()=>na(!1),h("fc-all").onclick=()=>uc(!1),h("fc-hl").onclick=()=>uc(!0);for(let x of["keydown","keyup","keypress"])cc.addEventListener(x,w=>w.stopPropagation());if(lc.addEventListener("submit",x=>{x.preventDefault();let w=cc.value.trim().toUpperCase().replace(/[^A-Z0-9-]/g,"");!w||!t.watch?.canAdd||(t.watch.onAdd(w),cc.value="",oc.textContent=`Sent ${w}. It shows in this list when Flightradar24 finds the flight. Nothing happens if it is not found.`)}),nd.addEventListener("click",x=>{let w=x.target.closest("button.wx"),z=x.target.closest("button.wsel");if(w){let B=gs[+w.dataset.i];B&&t.watch?.onRemove&&(t.watch.onRemove(B.query),oc.textContent=`Removing ${B.label}.`);return}if(z){let B=gs[+z.dataset.i];B&&B.id!=null&&sn.has(B.id)&&ui(B.id)}}),dc(Xr),uc(to),t.area){c(".grp.area").hidden=!1;let x=Gl[t.distUnit],w=It=>{let zt=It/x;return fe(zt,zt<10&&Math.abs(zt-Math.round(zt))>.05?1:0)},z=t.area.current,B=It=>{Zn(null),t.area.onChange(It)};for(let It of["small","wide","far"]){let zt=h("a-"+It);zt.hidden=!t.area[It],!zt.hidden&&(zt.querySelector("b").textContent=`${w(t.area[It])} ${t.distUnit}`,zt.setAttribute("aria-pressed",String(z===It)),zt.onclick=()=>{z!==It?B(It):Zn(null)})}h("range").querySelector(".val").textContent=`${w(t.area.now)} ${t.distUnit}`;let k=c("form.any"),X=k.querySelector("input"),H=k.querySelector(".hint"),it=Math.ceil(5e3/x),ut=Math.round(8e4/x),Bt=`${it} to ${ut} ${t.distUnit}`;k.classList.toggle("on",z==="custom"),k.querySelector(".u").textContent=t.distUnit,X.value=z==="custom"?w(t.area.now):"",X.placeholder=String(ut),H.textContent=Bt,H.classList.remove("bad");for(let It of["onkeydown","onkeyup","onkeypress"])X[It]=zt=>{zt.key!=="Escape"&&zt.stopPropagation()};k.onsubmit=It=>{It.preventDefault();let zt=parseFloat(X.value.trim().replace(",","."));if(!(zt>=it&&zt<=ut)){H.textContent=`Type ${Bt}`,H.classList.add("bad"),X.focus();return}B(Math.max(5,Math.min(80,zt*x/1e3)))}}G.addEventListener("start",()=>{G.autoRotate=!1}),L.addEventListener("wheel",x=>{$n==="house"&&(x.preventDefault(),j.fov=Math.min(75,Math.max(6,j.fov*(x.deltaY>0?1.1:.9))),j.updateProjectionMatrix())},{passive:!1});let eo=null;L.addEventListener("pointerdown",x=>{eo=[x.clientX,x.clientY],ea.hidden||na(!1),Zn(null)});let Um=[[".tl .sub","Summary","Aircraft count, watched count, aircraft inside the first ring, ground height at home, vertical scale."],[".status","Status","Data source and time of the last position fix. Red means a problem; the text says what."],[".ticker","Ticker","Nearest aircraft: distance and direction from home, altitude, angle above the horizon. Tap one to select it."],['[aria-label="View"]',"View","<b>Orbit</b> turns slowly around home until you touch it. <b>From home</b> looks around from above your house. <b>Top</b> is a map view."],['[data-b="v-atc"]',"ATC",'Only in Top view. A flat radar-style plan view with airports and navaids. See "ATC view" below.'],['[aria-label="Vertical scale"]',"Vertical scale","Shows the scale in use. Opens a list: <b>\xD71</b> is true scale. <b>Auto</b> stretches heights so low hills and high mountains look equally steep; its value changes with the land in view. The last one doubles it."],['[aria-label="Terrain style"]',"Terrain style","Shows the style in use. Opens a list: <b>Contour</b> lines, a wireframe <b>Grid</b>, <b>Cartoon</b>, painted land and sea with toy aircraft, or <b>Realistic</b>, satellite pictures."],[".grp.area","Range","How far the land reaches from home. Opens a list with set sizes, and a box to type any range. Each device keeps its own choice."],['[data-b="t-labels"]',"Traffic","Tags on or off, all aircraft or watched only, and the list of watched flights."],['[data-b="full"]',"Full screen","Fills the screen and hides the Home Assistant header and sidebar. Press it again, or Esc, to go back."],['[data-b="help"]',"Help","This key."]],sd=`<h3>Aircraft</h3><ul>
        <li><code>BAW123</code><span>Callsign. Tap it, or the marker, for the data card.</span></li>
        <li><code>350\u2193 420</code><span>Altitude in hundreds of feet, climbing \u2191 or descending \u2193, ground speed in knots.</span></li>
        <li><span>Plane shape</span><span>Points along the track. Wide-body, jet, propeller and helicopter have their own shapes.</span></li>
        <li><span>Lines</span><span>The vertical line drops to the ground point. The short line ahead is one minute of travel.</span></li></ul>`,rd=`<h3>ATC view</h3><ul>
        <li><span>Plane shape</span><span>Aircraft, pointing along its track. The shape shows the type: wide-body, jet, propeller or helicopter. Dots behind it are its last positions; the line ahead is one minute of travel.</span></li>
        <li><code>SKW6052</code><span>Data block: callsign, then altitude in feet and ground speed in knots, then route (from &gt; to).</span></li>
        <li><span style="color:#5aa9ff">Blue airport</span><span>Has a control tower. <code>CT 124.0</code> is the tower frequency.</span></li>
        <li><span style="color:#d86fd6">Magenta airport</span><span>No tower. The number is the CTAF or UNICOM frequency.</span></li>
        <li><span>Runways</span><span>Drawn to scale. A circle marks airports with runways up to 8,069 ft. A dot or ring marks an airport without runway data.</span></li>
        <li><span style="color:#5aa9ff">Hexagon</span><span>VOR, with ident and frequency. A dotted circle is an NDB.</span></li>
        <li><span>Not for navigation</span><span>Airport data from OurAirports. It can be out of date.</span></li></ul>`,xs=c(".help"),ad=c(".help .marks"),fc=c(".help .key"),pc=[];function od(){let x=i.getBoundingClientRect(),w="",z=null;pc.forEach(([B],k)=>{let X=B.getBoundingClientRect(),H=X.left-x.left,it=X.top-x.top,ut=3;w+=`<div class="box" style="left:${H-ut}px;top:${it-ut}px;width:${X.width+ut*2}px;height:${X.height+ut*2}px"></div>`;let Bt=it<90,It=Bt?Math.min(x.width-20,H+X.width+6):Math.max(2,H-9),zt=Bt?it+X.height/2-9:Math.max(2,it-9);Bt&&(z&&Math.abs(zt-z[1])<20&&Math.abs(It-z[0])<20&&(It=z[0]+22),z=[It,zt]),w+=`<div class="n" style="left:${It}px;top:${zt}px">${k+1}</div>`}),ad.innerHTML=w}function er(x){x&&(na(!1),Zn(null),pc=Um.map(([w,z,B])=>[c(w),z,B]).filter(([w])=>w&&!w.closest("[hidden]")&&w.getClientRects().length&&w.offsetWidth),fc.innerHTML=`<header><h2>What's what</h2><button data-b="help-close">Close</button></header>
        <ol>${pc.map(([,w,z],B)=>`<li><i>${B+1}</i><span><b>${w}.</b> ${z}</span></li>`).join("")}</ol>
        <h3>Settings</h3><p style="margin:0">Range rings, distance units, area sizes, place labels and the title are card settings. Edit the dashboard, open this card and change its YAML. <a href="https://github.com/Eastyuk/airspace-3d-card#configuration" target="_blank" rel="noopener">All options</a></p>
        ${Ve?rd+sd:sd+rd}
        <h3>Move the view</h3><ul>
        <li><span>Drag</span><span>Turn the view.</span></li>
        <li><span>Wheel / pinch</span><span>Zoom.</span></li>
        <li><span>Right drag / 2 fingers</span><span>Move the view sideways.</span></li></ul>
`,fc.querySelector('[data-b="help-close"]').onclick=()=>er(!1)),xs.hidden=!x,h("help").setAttribute("aria-pressed",String(x)),h("help").setAttribute("aria-expanded",String(x)),x?od():ad.innerHTML=""}h("help").onclick=()=>er(xs.hidden);let no=()=>document.fullscreenElement||document.webkitFullscreenElement,io=!1;function so(x){i.classList.toggle("full",x),h("full").setAttribute("aria-pressed",String(x)),h("full").textContent=x?"Exit full":"Full",ro()}h("full").onclick=()=>{let x=!i.classList.contains("full");so(x);try{x?(i.requestFullscreen||i.webkitRequestFullscreen)?.call(i)?.catch?.(()=>{}):no()&&(document.exitFullscreen||document.webkitExitFullscreen).call(document)?.catch?.(()=>{})}catch{}};let ld=()=>{no()?io=!0:io&&(io=!1,i.classList.contains("full")&&so(!1))};for(let x of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(x,ld);i.addEventListener("keydown",x=>{x.key==="Escape"&&xs.hidden&&i.classList.contains("full")&&!no()&&so(!1)}),xs.addEventListener("pointerdown",x=>{fc.contains(x.target)||er(!1)}),i.addEventListener("keydown",x=>{x.key==="Escape"&&!xs.hidden&&er(!1)}),L.addEventListener("pointerup",x=>{if(!eo||Math.hypot(x.clientX-eo[0],x.clientY-eo[1])>6)return;let w=L.getBoundingClientRect(),z=x.clientX-w.left,B=x.clientY-w.top,k=null,X=26,H=new D,it=w.width,ut=w.height;for(let It of sn.values()){if(!It.vis||(H.copy(It.vis).project(j),H.z>1))continue;let zt=Math.hypot((H.x+1)/2*it-z,(1-H.y)/2*ut-B);zt<X&&(X=zt,k=It.id)}let Bt=null;if(Ge()&&!Ve)for(let It of ee){if(H.set(It.x,It.y,It.z).project(j),H.z>1)continue;let zt=Math.hypot((H.x+1)/2*it-z,(1-H.y)/2*ut-B);zt<X&&!mc(It.x,It.y+30,It.z)&&(X=zt,Bt=It.s)}Bt?re(Bt):ui(k)});let nr=new D,Ln=1,Tn=1;function ia(x,w,z){return nr.set(x,w,z).project(j),{sx:(nr.x+1)/2*Ln,sy:(1-nr.y)/2*Tn,ok:nr.z<1&&Math.abs(nr.x)<1.2&&Math.abs(nr.y)<1.2}}function sa(x,w,z,B){let k=ia(w,z,B);return k.ok?(x.style.display="",x.style.transform=`translate(${k.sx.toFixed(1)}px, ${k.sy.toFixed(1)}px) `+(x.classList.contains("lbl")?"translate(10px,-50%)":"translate(-50%,-110%)"),k):(x.style.display="none",k)}function mc(x,w,z){let B=j.position,k=48;for(let X=1;X<k;X++){let H=X/k,it=B.x+(x-B.x)*H,ut=B.y+(w-B.y)*H,Bt=B.z+(z-B.z)*H;if(p(it,Bt)*C>ut+5)return!0}return!1}function ro(){Ln=Math.max(1,L.clientWidth),Tn=Math.max(1,L.clientHeight),O.setSize(Ln,Tn,!1),j.aspect=Ln/Tn,j.updateProjectionMatrix(),Du.forEach(x=>x.resolution.set(Ln,Tn)),Yt.forEach(x=>x.resolution.set(Ln,Tn)),i.classList.toggle("narrow",Ln<640),xs&&!xs.hidden&&od()}let Nm=c(".sub"),ao=ze[0],_s=0,cd=0,hd=0,ud=0,ir=0,oo=0;function dd(){let x=Date.now(),w=performance.now();Ri==="demo"&&Rm(x);let z=0,B=0,k=0,X=null,H=0,it=0,ut=0,Bt=0,It=2*Math.tan(j.fov*Math.PI/360)/Tn;Ve||j.getWorldDirection(qr);let zt=w-cd>250;zt&&(cd=w);let ue=w-hd>5e3;ue&&(hd=w);let _e=w-Jr>1e3,We=[];_e&&(Jr=w);let Ae=to&&oo>0,Ne=Ve?[]:null,mn=pn()&&!Ve,di=mn&&Ge()&&Wi,In=620*js;if(mn){if(ge.fleet.begin(),fs.visible&&Ge()){let bt=It*Math.max(1,Xi.copy($u.set(0,Gi(),0)).sub(j.position).dot(qr));ge.fleet.add("house",$u,Math.PI*.3,0,bt,1,Em),In=28*bt}Ge()&&Ti(x,w,It,zt)}if(_e||!ta.y2){let bt=c(".tl").getBoundingClientRect(),ne=i.getBoundingClientRect();ta={x1:bt.left-ne.left,x2:bt.right-ne.left+8,y2:bt.bottom-ne.top+6}}for(let bt of sn.values()){if(z>=Vi)break;let ne=Ql(bt,x),ce=p(ne.x,ne.z)*C,Hn=bt.onGround?ce+20:Math.max(ce+20,ci(ne.altFt*Ye)),te=new D(ne.x,Hn,ne.z);if(bt.blendFrom){let ke=Math.min(1,(w-bt.blendStart)/1500);te=bt.blendFrom.clone().lerp(te,ke),ke>=1&&(bt.blendFrom=null)}bt.vis=te;let Xe=bt.id===hi,Yi=!bt.demo&&ne.dt>=90,co=Math.hypot(ne.x,ne.z);if(ao&&co<=ao.r&&k++,bt.hl&&(H<Yr&&zu.set([te.x,te.y,te.z],H*3),H++),Ae&&!bt.hl&&!Xe){bt.vis=null,bt.el.style.display="none";continue}_e&&(!bt.onGround||bt.hl)&&We.push([co,bt,ne]),Cu.set([te.x,te.y,te.z],z*3);let jn=Xe?Xu:bt.hl?P:Yi?pn()?Sm:ym:Ge()?qu:pn()?Yu:Wu;Pu.set([jn.r,jn.g,jn.b],z*3);let Gn=bt.trk*Math.PI/180,$e=bt.gs*rm*60;if(di){let ke=Xi.copy(te).sub(j.position).dot(qr);ke>0&&ge.fleet.add(bt.kind,te,Gn,bt.onGround||!$e?0:(ci((ne.altFt+bt.vs)*Ye)-ci(ne.altFt*Ye))/$e,ke*It,bt.onGround?.6:Xe?1.3:1,jn)}else if(Wi&&!Ve){let ke=Xi.copy(te).sub(j.position).dot(qr);if(ke>0){let Jn=vu[bt.kind]||vu.jet,Qe=(qs[bt.kind]||qs.jet).px*(bt.onGround?.6:Xe?1.2:1)*ke*It/2,xn=Math.sin(Gn),Kn=0,Vn=-Math.cos(Gn),on=0,sr=1,vs=0,gc=Xi.length()||1,md=-Xi.x/gc,gd=-Xi.y/gc,xd=-Xi.z/gc,Wm=gd<0?-1:1,_d=Math.abs(gd),xc=Math.hypot(md,xd);if(_d<.5&&xc>1e-6){let ys=Math.asin(.5)-Math.asin(_d),aa=Math.cos(ys),rr=Math.sin(ys);on=md/xc*rr,sr=Wm*aa,vs=xd/xc*rr;let _c=xn*on+Vn*vs;xn-=_c*on,Kn=-_c*sr,Vn-=_c*vs;let vc=Math.hypot(xn,Kn,Vn)||1;xn/=vc,Kn/=vc,Vn/=vc}let Xm=sr*Vn-vs*Kn,qm=vs*xn-on*Vn,Ym=on*Kn-sr*xn;for(let ys=0;ys<Jn.length;ys+=2,Bt+=3){let aa=Jn[ys]*Qe,rr=Jn[ys+1]*Qe;Wa[Bt]=te.x+aa*xn+rr*Xm,Wa[Bt+1]=te.y+aa*Kn+rr*qm,Wa[Bt+2]=te.z+aa*Vn+rr*Ym,Xa[Bt]=jn.r,Xa[Bt+1]=jn.g,Xa[Bt+2]=jn.b}}}let ra=[[te.x,te.y,te.z,te.x,ce,te.z,bt.hl?Z:pn()?us||!Ge()?wm:Mm:bm],[te.x,te.y,te.z,te.x+Math.sin(Gn)*$e,te.y+(bt.onGround?0:ci((ne.altFt+bt.vs)*Ye)-ci(ne.altFt*Ye)),te.z-Math.cos(Gn)*$e,Xe?Xu:bt.hl?P:Ge()?qu:pn()?Yu:Wu]];for(let[ke,Jn,Qe,xn,Kn,Vn,on]of ra)Lu.set([ke,Jn,Qe,xn,Kn,Vn],B*3),Iu.set([on.r,on.g,on.b,on.r,on.g,on.b],B*3),B+=2;if(ue&&bt.demo&&(bt.hist.push({x:ne.x,z:ne.z,altFt:ne.altFt,g:bt.onGround}),bt.hist.length>360&&bt.hist.shift()),Xe&&(X={a:bt,s:ne,p:te,r:Gn,lead:$e}),Ne&&Ne.push({a:bt,s:ne,r:Gn,lead:$e,sel:Xe,stale:Yi}),bt.hl&&_e&&it<Yr){let ke=null,Jn=bt.hist.slice(-(Fu-1)).map(Qe=>{let xn=p(Qe.x,Qe.z)*C;return[Qe.x,Qe.g?xn+20:Math.max(xn+20,ci(Qe.altFt*Ye)),Qe.z]});Jn.push([te.x,te.y,te.z]);for(let Qe of Jn)ke&&(Bu.set([ke[0],ke[1],ke[2],Qe[0],Qe[1],Qe[2]],ut*3),ut+=2),ke=Qe;it++}if(Xr&&!bt.onGround||Xe||bt.hl){let ke=bt.onGround?"GND":String(Math.round(ne.altFt/100)).padStart(3,"0"),Jn=bt.vs>300?"\u2191":bt.vs<-300?"\u2193":" ",Qe=bt.raw||{},xn=Ve?[Qe.airport_origin_code_iata,Qe.airport_destination_code_iata].filter(Boolean).join(" > "):"",Kn=bt.onGround?"GND":`${fe(Math.round(ne.altFt/100)*100)} ft`,Vn=Ve?`A|${bt.cs}|${Kn}|${Math.round(bt.gs)}|${xn}`:`${bt.cs}|${ke}${Jn} ${Math.round(bt.gs)}`;bt.el.dataset.t!==Vn&&(bt.el.dataset.t=Vn,bt.el.innerHTML=Ve?`${we(bt.cs)}<br><span class="alt">${Kn} ${Math.round(bt.gs)} kt</span>${xn?`<br><span class="rt">${we(xn)}</span>`:""}`:`${we(bt.cs)}<br><span class="alt">${ke}${Jn} ${Math.round(bt.gs)}</span>`,bt.el.setAttribute("aria-label",`${bt.cs}, ${Math.round(ne.altFt)} feet, ${Math.round(bt.gs)} knots`)),bt.el.classList.toggle("sel",Xe),bt.el.classList.toggle("stale",Yi),bt.el.classList.toggle("hl",bt.hl),zt&&bt.el.classList.toggle("masked",!Ve&&mc(te.x,te.y,te.z));let on=sa(bt.el,te.x,te.y,te.z);if(on.ok){let sr=Ve?130:70,vs=(Ve?3:2)*13;bt.el.classList.toggle("under",!Xe&&on.sx+10<ta.x2&&on.sy-vs/2<ta.y2&&on.sx+10+sr>ta.x1)}}else bt.el.style.display="none";z++}if(_e&&(ec>0&&Im(We),$r.setDrawRange(0,ut),$r.attributes.position.needsUpdate=!0,oo=H),Zr.setDrawRange(0,Math.min(H,Yr)),Zr.attributes.position.needsUpdate=!0,H){let bt=A?.4:w%1700/1700;jl.size=18+24*bt,jl.opacity=A?.7:.9*Math.pow(1-bt,1.4)}if(mn&&ge.fleet.end(),Wi&&(ps.setDrawRange(0,Bt/3),ps.attributes.position.needsUpdate=!0,ps.attributes.color.needsUpdate=!0),Js.setDrawRange(0,z),Js.attributes.position.needsUpdate=!0,Js.attributes.color.needsUpdate=!0,Ks.setDrawRange(0,B),Ks.attributes.position.needsUpdate=!0,Ks.attributes.color.needsUpdate=!0,X){let{a:bt,s:ne,p:ce,r:Hn,lead:te}=X,Xe=A?1:.5+.5*Math.sin(w/1e3*Math.PI*2*1.1);Ya.attributes.position.array.set([ce.x,ce.y,ce.z]),Ya.attributes.position.needsUpdate=!0,$l.size=A?34:28+12*Xe,$l.opacity=A?1:.45+.55*Xe,Qs.visible=!0;let Yi=bt.id+"|"+bt.t0+"|"+C;if(Yi!==Kl||w-Vu>2e3){Kl=Yi,Vu=w;let co=bt.trail.filter($e=>Math.hypot($e.x,$e.z)<r*3).slice(-80);Jl(Uu,vm([...co,{x:ne.x,z:ne.z}]));let jn=[],Gn=0;for(let $e of bt.hist){let ra=p($e.x,$e.z)*C,ke=$e.g?ra+20:Math.max(ra+20,ci($e.altFt*Ye));jn.push($e.x,ke,$e.z),Gu.set([$e.x,ke,$e.z,$e.x,ra+50,$e.z],Gn*3),Gn+=2}jn.push(ce.x,ce.y,ce.z),Jl(Nu,jn),$a.setDrawRange(0,Gn),$a.attributes.position.needsUpdate=!0,jr.visible=Gn>0}Jl(Ou,[ce.x,ce.y,ce.z,ce.x+Math.sin(Hn)*te,ce.y+(bt.onGround?0:ci((ne.altFt+bt.vs)*Ye)-ci(ne.altFt*Ye)),ce.z-Math.cos(Hn)*te])}else Qs.visible&&(Qs.visible=Uu.visible=Nu.visible=Ou.visible=jr.visible=!1,Kl="");Xl.forEach((bt,ne)=>sa(mm[ne],bt.x,p(bt.x,bt.z)*C+120,bt.z)),sa(Au,0,Gi()+In,mn&&Ge()&&$n==="top"?-In*.75:0),ze.forEach((bt,ne)=>sa(Ru[ne],0,p(0,-bt.r)*C+60,-bt.r));let gn=j.position.distanceTo(G.target);$n==="house"?(J.fog.near=r*.5,J.fog.far=r*3):(J.fog.near=gn*.7,J.fog.far=gn*2.6+r),pn()&&(Vl(x),ge.lamp(fs.visible&&Ge())),pn()&&ge.update(A?0:w/1e3%3600,$n==="house"?r*.3:gn,$n==="house"?r*2.2:gn*3+r,j,A),w-_s>1e3&&(_s=w,Nm.textContent=`${sn.size} aircraft${oo?` \xB7 ${oo} watched${Ae?" only shown":""}`:""}${ao?` \xB7 ${k} within ${ao.t.toLowerCase()}`:""}${mn&&Jt?` \xB7 ${Jt} ship${Jt===1?"":"s"}`:""} \xB7 home ${fe(u/Ye)} ft \xB7 ${$n==="house"?`eye +${fe(ic/Ye)} ft \xB7 scroll to zoom${mn&&us&&ds?.up>0&&!(fn&&/rain|pour|cloudy$|fog|snow|light|hail/.test(fn.condition.replace("partlycloudy","")))?` \xB7 moon ${Za[Math.round(ds.bearing/45)%8]}, ${fe(ds.up)}\xB0 up`:""}`:Ve?"ATC plan view":"vert \xD7"+fe(C,C%1?1:0)}${mn&&fn?nt():""}${Ei==="realistic"&&Le!=="done"?Le==="failed"?" \xB7 no satellite pictures":" \xB7 loading pictures":""}`),w-ud>1e3&&(ud=w,nc(!1)),G.update(),Ve?Vm(Ne,w):O.render(J,j)}let qi=c(".atc"),Om=qi.getContext("2d"),lo=document.createElement("canvas"),Fm=lo.getContext("2d"),Bm=x=>"#"+new Ft(x).getHexString(),zm=ze.map(x=>Bm(x.c)),fd="#"+P.getHexString(),Se=null;function km(){let x=ia(0,0,0),w=ia(1e3,0,0),z=ia(0,0,1e3),B=(w.sx-x.sx)/1e3,k=(w.sy-x.sy)/1e3,X=(z.sx-x.sx)/1e3,H=(z.sy-x.sy)/1e3;return{f:(it,ut)=>[x.sx+B*it+X*ut,x.sy+k*it+H*ut],k:Math.hypot(B,k),cx:x.sx,cy:x.sy}}function Hm(x){let w=Fm;lo.width=qi.width,lo.height=qi.height,w.setTransform(x,0,0,x,0,0),w.fillStyle="#071012",w.fillRect(0,0,Ln,Tn);let z=Se.f;w.lineWidth=1,w.strokeStyle="rgba(39,149,138,.32)",w.beginPath();for(let k=0;k<Nt.length;k+=2)if(lt[k]&&Nt[k]!==2){let[X,H]=z(St[k*3],St[k*3+2]),[it,ut]=z(St[k*3+3],St[k*3+5]);w.moveTo(X,H),w.lineTo(it,ut)}w.stroke(),w.lineWidth=1.3,w.strokeStyle="rgba(110,190,255,.85)",w.beginPath();for(let k=0;k<Nt.length;k+=2)if(Nt[k]===2){let[X,H]=z(St[k*3],St[k*3+2]),[it,ut]=z(St[k*3+3],St[k*3+5]);w.moveTo(X,H),w.lineTo(it,ut)}w.stroke(),ze.forEach((k,X)=>{w.strokeStyle=zm[X],w.globalAlpha=.7,w.lineWidth=1,w.beginPath(),w.arc(Se.cx,Se.cy,k.r*Se.k,0,Math.PI*2),w.stroke()}),w.globalAlpha=1;let B=ze.length?ze[ze.length-1].r*Se.k:Math.min(Ln,Tn)*.4;w.strokeStyle="rgba(95,227,207,.55)",w.lineWidth=1,w.beginPath();for(let k=0;k<360;k+=10){let X=k*E,H=k%30?6:12,it=Math.sin(X),ut=-Math.cos(X);w.moveTo(Se.cx+it*B,Se.cy+ut*B),w.lineTo(Se.cx+it*(B+H),Se.cy+ut*(B+H))}w.stroke(),w.fillStyle="rgba(191,238,230,.85)",w.font="600 12px "+getComputedStyle(i).getPropertyValue("--a3d-font-data"),w.textAlign="center",w.textBaseline="middle",[["N",0],["E",90],["S",180],["W",270]].forEach(([k,X])=>{let H=B+(X?22:38);w.fillText(k,Se.cx+Math.sin(X*E)*H,Se.cy-Math.cos(X*E)*H)}),Gm(w,z),w.strokeStyle="rgba(191,238,230,.7)",w.lineWidth=1,w.beginPath(),Xl.forEach(k=>{let[X,H]=z(k.x,k.z);w.moveTo(X-4,H),w.lineTo(X+4,H),w.moveTo(X,H-4),w.lineTo(X,H+4)}),w.stroke(),w.strokeStyle="#eafff9",w.lineWidth=1.5,w.beginPath(),w.moveTo(Se.cx,Se.cy-7),w.lineTo(Se.cx+7,Se.cy),w.lineTo(Se.cx,Se.cy+7),w.lineTo(Se.cx-7,Se.cy),w.closePath(),w.stroke()}function Gm(x,w){let z=Se.k,B=z*1e3,k=getComputedStyle(i).getPropertyValue("--a3d-font-data");x.textAlign="left",x.textBaseline="top";for(let X of ed){let[H,it]=w(X.x,X.z);if(!(H<-20||it<-20||H>Ln+20||it>Tn+20)){if(x.strokeStyle="rgba(90,169,255,.9)",x.lineWidth=1.2,x.beginPath(),X.type.startsWith("NDB"))x.setLineDash([1.5,2]),x.arc(H,it,6,0,Math.PI*2),x.stroke(),x.setLineDash([]);else{for(let ut=0;ut<=6;ut++){let Bt=ut*Math.PI/3;ut?x.lineTo(H+6*Math.cos(Bt),it+6*Math.sin(Bt)):x.moveTo(H+6,it)}x.stroke(),x.beginPath(),x.arc(H,it,1.2,0,Math.PI*2),x.stroke()}B>6&&(x.fillStyle="rgba(90,169,255,.9)",x.font="10px "+k,x.fillText(X.id+(B>14&&X.fq?" "+X.fq:""),H+8,it-4))}}for(let X of sc){let H=X.type==="L"||X.type==="M";if(!H&&B<3)continue;let[it,ut]=w(X.x,X.z);if(it<-40||ut<-40||it>Ln+40||ut>Tn+40)continue;let Bt=X.twr?"#5aa9ff":"#d86fd6";x.strokeStyle=Bt,x.fillStyle=Bt;let It=X.max*Ye*z/2,zt=4.5;if(X.rws.length&&It>5){x.lineWidth=Math.max(2,Math.min(5,45*z)),x.lineCap="butt",x.beginPath();for(let _e of X.rws){let[We,Ae]=w(_e.p1.x,_e.p1.z),[Ne,mn]=w(_e.p2.x,_e.p2.z);x.moveTo(We,Ae),x.lineTo(Ne,mn)}x.stroke(),X.max<=8069?(zt=It+4,x.lineWidth=1.4,x.beginPath(),x.arc(it,ut,zt,0,Math.PI*2),x.stroke()):zt=It}else x.lineWidth=1.5,x.beginPath(),x.arc(it,ut,zt,0,Math.PI*2),X.rws.some(_e=>_e.hard)?x.fill():x.stroke();let ue=X.id||(B>14?X.nm:"");ue&&(H||B>8)&&(x.font=(H?"600 11px ":"10px ")+k,x.fillText(ue,it+zt*.75+3,ut+zt*.75),X.fq&&(H?B>5:B>14)&&(x.font="10px "+k,x.fillText((X.twr?"CT ":"")+X.fq,it+zt*.75+3,ut+zt*.75+12)))}}function Vm(x,w){let z=Math.min(devicePixelRatio,2),B=Math.round(Ln*z),k=Math.round(Tn*z);(qi.width!==B||qi.height!==k)&&(qi.width=B,qi.height=k,Qr=""),Se=km();let X=[Se.cx,Se.cy,Se.k*1e4].map(Math.round).join("|")+"|"+B+"x"+k;X!==Qr&&(Qr=X,Hm(z));let H=Om;H.setTransform(1,0,0,1,0,0),H.drawImage(lo,0,0),H.setTransform(z,0,0,z,0,0);let it=A?.4:w%1700/1700;for(let{a:ut,s:Bt,r:It,lead:zt,sel:ue,stale:_e}of x){let We=ue?"#eafff9":ut.hl?fd:_e?"#7a6a4f":"#ffb547",[Ae,Ne]=Se.f(Bt.x,Bt.z);if(Ae<-50||Ne<-50||Ae>Ln+50||Ne>Tn+50)continue;if(ut.onGround&&!ue&&!ut.hl){H.fillStyle="rgba(255,181,71,.45)",H.fillRect(Ae-1.5,Ne-1.5,3,3);continue}H.fillStyle=We;let mn=ut.hist.slice(-8);mn.forEach((ce,Hn)=>{let[te,Xe]=Se.f(ce.x,ce.z);H.globalAlpha=.25+.6*(Hn+1)/mn.length,H.fillRect(te-1.2,Xe-1.2,2.4,2.4)}),H.globalAlpha=1,ue&&ut.trail?.length&&(H.strokeStyle="rgba(234,255,249,.45)",H.lineWidth=1,H.beginPath(),ut.trail.slice(-80).forEach((ce,Hn)=>{let[te,Xe]=Se.f(ce.x,ce.z);Hn?H.lineTo(te,Xe):H.moveTo(te,Xe)}),H.lineTo(Ae,Ne),H.stroke());let[di,In]=Se.f(Bt.x+Math.sin(It)*zt,Bt.z-Math.cos(It)*zt);H.strokeStyle=We,H.lineWidth=1.2,H.beginPath(),H.moveTo(Ae,Ne),H.lineTo(di,In),H.stroke();let[gn,bt]=Se.f(Bt.x+Math.sin(It)*1e3,Bt.z-Math.cos(It)*1e3),ne=Math.atan2(bt-Ne,gn-Ae);if(H.save(),H.translate(Ae,Ne),H.rotate(ne),Wi){let ce=(qs[ut.kind]||qs.jet).px*.42;H.fillStyle=We,H.beginPath();for(let Hn of _u[ut.kind]||_u.jet)Hn.forEach(([te,Xe],Yi)=>Yi?H.lineTo(te*ce,Xe*ce):H.moveTo(te*ce,Xe*ce)),H.closePath();H.fill()}else H.lineWidth=1.6,H.beginPath(),H.moveTo(7,0),H.lineTo(-5,-5),H.lineTo(-5,5),H.closePath(),H.stroke();H.restore(),ut.hl&&(H.strokeStyle=fd,H.globalAlpha=A?.7:.9*Math.pow(1-it,1.4),H.beginPath(),H.arc(Ae,Ne,9+12*it,0,Math.PI*2),H.stroke(),H.globalAlpha=1),ue&&(H.strokeStyle="#eafff9",H.lineWidth=1,H.strokeRect(Ae-10,Ne-10,20,20))}}function pd(){dd(),ir=requestAnimationFrame(pd)}return ro(),i.classList.contains("full")&&(io=!!no(),so(!0)),$s(t.terrainStyle),h("xa").querySelector("b").textContent=Ja(v.xa),h("x2a").querySelector("b").textContent=Ja(v.x2a),h("scale").querySelector(".val").textContent=Ja(C),Zn(null),tr(["x1","xa","x2a"],b),ja(t.view,t.rotate),t.atc&&t.view==="top"&&ac(!0),{live:Lm,startDemo:Am,setShips:Yn,setWeather:et,setStatus:tc,resize:ro,frame:dd,get source(){return Ri},setWatch(x){gs=Array.isArray(x)?x:[],ea.hidden?hc=null:id()},getState(){return{view:$n,vmode:Ve?Qa:b,atc:Ve,exaggeration:C,terrainStyle:Ei,showTags:Xr,focus:to,selectId:hi,rotating:G.autoRotate}},start(){ir||(ro(),ir=requestAnimationFrame(pd))},stop(){ir&&cancelAnimationFrame(ir),ir=0},dispose(){cs=!0;for(let x of["fullscreenchange","webkitfullscreenchange"])document.removeEventListener(x,ld);this.stop(),G.dispose(),O.dispose(),O.forceContextLoss?.(),J.traverse(x=>{x.geometry?.dispose?.(),x.material?.dispose?.(),x.material?.map?.dispose?.()})},info:{homeElev:u,maxElev:f,minElev:g,n,contourFt:V,indexEvery:rt,exag:C,autoExag:S,segs:Nt.length/2}}}var dM="https://cdn.jsdelivr.net/gh/Eastyuk/airspace-3d-card@data/airports/{tile}.json",fM="0.3.0",fm={mi:1609.344,km:1e3,nm:1852},Mu="airspace-3d-card.area",Su=i=>String(i??"").toUpperCase().replace(/[^A-Z0-9]/g,""),za=i=>i===!1?!1:typeof i=="string"&&i.trim()?i.trim():void 0,pM=[{c:"#ffb547",o:.55},{c:"#5fe3cf",o:.35},{c:"#5fe3cf",o:.28}],wu=class extends HTMLElement{static getStubConfig(){return{entity:"sensor.flightradar24_current_in_area"}}static getConfigElement(){}setConfig(t){if(!t)throw new Error("Invalid configuration");let e=t.ring_unit||"mi";if(!fm[e])throw new Error("ring_unit must be mi, km or nm");let n={entity:t.entity||"sensor.flightradar24_current_in_area",title:t.title??"Airspace",latitude:t.latitude,longitude:t.longitude,radius_km:Math.min(80,Math.max(5,+t.radius_km||24)),radius_wide_km:t.radius_wide_km===!1||t.radius_wide_km===0?0:Math.min(80,Math.max(5,+t.radius_wide_km||40)),radius_far_km:+t.radius_far_km>0?Math.min(80,Math.max(5,+t.radius_far_km)):0,grid_m:Math.min(1e3,Math.max(50,+t.grid_m||200)),height:t.height,rings:Array.isArray(t.rings)?t.rings.map(Number).filter(r=>r>0):[3,5,10],ring_unit:e,places:Array.isArray(t.places)?t.places.filter(r=>r&&r.name&&isFinite(+r.lat)&&isFinite(+r.lon)):[],home_label:t.home_label??"Home",exaggeration:+t.exaggeration>=1&&+t.exaggeration<=20?+t.exaggeration:0,terrain_style:["grid","cartoon","realistic"].includes(t.terrain_style)?t.terrain_style:"contour",aircraft_icons:t.aircraft_icons!==!1,water_map:t.water_map!==!1,ships_entity:za(t.ships_entity),weather:t.weather===!1?!1:Ul.includes(t.weather)?t.weather:"auto",weather_entity:za(t.weather_entity),time_of_day:["day","dusk","night"].includes(t.time_of_day)?t.time_of_day:"auto",waves:t.waves===!1?!1:t.waves!==void 0&&t.waves!==null&&t.waves!==!0&&+t.waves>=0?+t.waves:"auto",view:["orbit","top","house"].includes(t.view)?t.view:"orbit",auto_rotate:t.auto_rotate!==!1,eye_height_ft:+t.eye_height_ft||400,contour_interval_ft:+t.contour_interval_ft||0,contour_index_every:Math.max(0,+t.contour_index_every||0),terrain_url:t.terrain_url||Bl,terrain_zoom:+t.terrain_zoom||void 0,ticker:t.ticker===!1?0:Math.min(20,Math.max(0,t.ticker===void 0||t.ticker===!0?5:+t.ticker||0)),highlight:(Array.isArray(t.highlight)?t.highlight:typeof t.highlight=="string"||typeof t.highlight=="number"?String(t.highlight).split(","):[]).map(Su).filter(Boolean).slice(0,50),highlight_color:typeof t.highlight_color=="string"&&/^(#[0-9a-fA-F]{3,8}|[a-zA-Z]{3,20})$/.test(t.highlight_color.trim())?t.highlight_color.trim():"",highlight_entity:za(t.highlight_entity),track_entity:za(t.track_entity),untrack_entity:za(t.untrack_entity),airports:t.airports!==!1,airports_url:typeof t.airports_url=="string"&&t.airports_url.includes("{tile}")?t.airports_url:dM,demo:!!t.demo},s=this._cfg;this._cfg=n,s&&JSON.stringify(s)!==JSON.stringify(n)?this._rebuild():this._applyHeight()}set hass(t){if(this._hass=t,this._sc)return this._feed();if(this._building)return;let e=`${t?.config?.latitude},${t?.config?.longitude}`;this._failed&&this._failed===e||this._build()}get hass(){return this._hass}set isPanel(t){this._panel=!!t,this._applyHeight()}set layout(t){t==="panel"&&(this._panel=!0),this._grid=t==="grid",this.toggleAttribute("grid",this._grid),this._applyHeight()}getCardSize(){return 8}getGridOptions(){return{columns:"full",rows:8,min_rows:5}}connectedCallback(){this.shadowRoot||(this.attachShadow({mode:"open"}).innerHTML=`<style>${um}</style><ha-card class="wrap">${bu}</ha-card>`,this._wrap=this.shadowRoot.querySelector(".wrap")),this._applyHeight(),this._ro||(this._ro=new ResizeObserver(()=>this._sc?.resize())),this._ro.observe(this._wrap),this._io||(this._io=new IntersectionObserver(t=>{this._visible=t.some(e=>e.isIntersecting),this._run()})),this._io.observe(this),this._vis||(this._vis=()=>this._run()),document.addEventListener("visibilitychange",this._vis),this._connected=!0,clearTimeout(this._kill);for(let t=this;t;t=t.parentNode||t.host)if(t.localName==="hui-panel-view"){this._panel=!0;break}this._applyHeight(),this._hass&&!this._sc&&!this._building&&this._build(),this._run()}disconnectedCallback(){this._connected=!1,this._ro?.disconnect(),this._io?.disconnect(),document.removeEventListener("visibilitychange",this._vis),this._sc?.stop(),this._kill=setTimeout(()=>{this._connected||this._teardown()},3e3)}_teardown(){this._failed=null,this._gen=(this._gen||0)+1,this._sc?.dispose(),this._sc=null,this._building=!1,this._stamp=""}_ents(){let t=this._cfg,e=this._hass?.states||{},n=/^sensor\.(.+)_current_in_area$/.exec(t.entity),s=n?n[1]:null,r=(o,a)=>o===!1?null:o||(a&&e[a]?a:null);return{hl:r(t.highlight_entity,s&&`sensor.${s}_additional_tracked`),add:r(t.track_entity,s&&`text.${s}_add_to_track`),del:r(t.untrack_entity,s&&`text.${s}_remove_from_track`)}}_setText(t,e){try{return this._hass.callService("text","set_value",{entity_id:t,value:e})}catch(n){console.warn("airspace-3d-card:",n)}}_hasArea(){let t=this._cfg;return!!t&&t.radius_wide_km>t.radius_km}_sizes(){let t=this._cfg,e={small:t.radius_km};return this._hasArea()&&(e.wide=t.radius_wide_km,t.radius_far_km>t.radius_wide_km&&(e.far=t.radius_far_km)),e}_customKm(t){let e=/^custom:([\d.]+)$/.exec(t||""),n=e?+e[1]:0;return n>=5&&n<=80?n:0}_area(){if(!this._hasArea())return"small";let t=null;try{t=localStorage.getItem(Mu)}catch{}return t&&this._sizes()[t]?t:this._customKm(t)?"custom":window.innerWidth>=800?"wide":"small"}_setArea(t){if(typeof t=="number"){let e=this._sizes();t=Object.keys(e).find(s=>Math.abs(e[s]-t)<.5)||"custom:"+t.toFixed(2)}try{localStorage.setItem(Mu,t)}catch{}this._keep=this._sc?.getState?.()||null,this._rebuild()}_run(){!this._sc||window.__A3D_TEST||(this._connected&&this._visible!==!1&&!document.hidden?this._sc.start():this._sc.stop())}_applyHeight(){if(!this._wrap||!this._cfg)return;let t=this._cfg.height||(this._grid?"100%":this._panel?"calc(100vh - var(--header-height, 56px) - env(safe-area-inset-top, 0px))":"");t?this._wrap.style.setProperty("--a3d-height",t):this._wrap.style.removeProperty("--a3d-height"),this._wrap.classList.toggle("panel",!!this._panel)}_status(t,e){let n=this.shadowRoot?.querySelector(".status");n&&(n.dataset.state=t,n.querySelector(".status-text").textContent=e)}async _build(){if(!this._cfg||!this._hass||!this.shadowRoot)return;this._building=!0;let t=this._cfg,e=this._gen=(this._gen||0)+1,n=this._hass.config||{},s=`${n.latitude},${n.longitude}`,r=t.latitude!==void 0&&t.longitude!==void 0&&t.latitude!==null&&t.longitude!==null&&isFinite(+t.latitude)&&isFinite(+t.longitude),o=r?+t.latitude:+n.latitude,a=r?+t.longitude:+n.longitude;this._wrap.innerHTML=bu,this.shadowRoot.querySelector("h1").textContent=t.title;let l=!r&&(n.latitude===void 0||n.latitude===null||n.longitude===void 0||n.longitude===null||o===0&&a===0);if(l||!isFinite(o)||!isFinite(a)||Math.abs(o)>85||Math.abs(a)>180){this._status("error",l?"Home location is not set in Home Assistant. Set it in Settings > System > General, or add latitude and longitude to the card.":"Location is not valid. Check latitude and longitude in the card."),this._failed=s,this._building=!1;return}this._failed=null;let c=this._area(),h=this._sizes(),d=0;if(c==="custom")try{d=this._customKm(localStorage.getItem(Mu))}catch{}let u=d||h[c]||t.radius_km,f=u*1e3,g=u>h.wide?Math.round(t.grid_m*u/h.wide):u<t.radius_km?Math.max(50,Math.round(t.grid_m*u/t.radius_km)):t.grid_m,_=this._keep||{};this._keep=null;let m,p="";this._status("wait","Loading terrain");try{m=await Xp({lat0:o,lon0:a,half:f,step:g,url:t.terrain_url,zoom:t.terrain_zoom,onProgress:(C,A)=>this._status("wait",`Loading terrain ${C}/${A}`)})}catch(C){m=qp(f,g),p="Terrain download failed ("+(C.message||C)+") \xB7 flat terrain"}if(e!==this._gen)return;let S=fm[t.ring_unit],v=t.rings.filter(C=>C*S<=f*1.05).slice(0,6).map((C,A)=>({r:C*S,t:`${C} ${t.ring_unit.toUpperCase()}`,...pM[Math.min(A,2)]}));try{hm(this._hass?.locale),this._sc=dm(this._wrap,{...m,lat0:o,lon0:a,title:t.title,rings:v,places:t.places,homeLabel:t.home_label,exaggeration:t.exaggeration,vmode:_.vmode,terrainStyle:_.terrainStyle||t.terrain_style,view:_.view||t.view,autoRotate:t.auto_rotate,rotate:_.rotating,eyeHeightM:t.eye_height_ft*.3048,showTags:_.showTags,planes:t.aircraft_icons,waterMap:t.water_map,waves:t.waves,timeOfDay:t.time_of_day,focus:_.focus,atc:_.atc,airportsUrl:t.airports?t.airports_url:null,selectId:_.selectId,viewHalf:(u>h.wide?u*.6:Math.min(u,t.radius_km))*1e3,area:this._hasArea()?{...Object.fromEntries(Object.entries(h).map(([C,A])=>[C,A*1e3])),current:c,now:f,onChange:C=>this._setArea(C)}:null,contourIntervalFt:t.contour_interval_ft,contourIndexEvery:t.contour_index_every,distUnit:t.ring_unit,ticker:t.ticker,highlightColor:t.highlight_color,watch:{canAdd:!t.demo&&!!this._ents().add,onAdd:C=>{let A=this._ents();A.add&&this._setText(A.add,C)},onRemove:C=>{let A=this._ents();A.del&&C&&this._setText(A.del,C)}},preserve:!!window.__A3D_TEST})}catch(C){this._status("error","WebGL failed: "+(C.message||C)),this._failed=s,this._building=!1;return}this._building=!1,this._stamp="",this._shipStamp="",this._wxKey=void 0,this._note=p;let b=this.shadowRoot.querySelector(".credit:not(.ap)");b&&(b.hidden=!!m.flat||t.terrain_url!==Bl),this._feed(),this._run()}_weather(t){let e=this._cfg,n=this._hass?.states||{};if(e.weather===!1)return;let s=e.weather_entity||(e.weather_entity===!1?null:Object.keys(n).find(d=>d.startsWith("weather.")&&Ul.includes(n[d].state))),r=s?n[s]:null,o=r?.attributes||{},a=e.weather!=="auto"?e.weather:Ul.includes(r?.state)?r.state:null,l=+o.wind_bearing,c=a&&{condition:a,wind:Fp(o.wind_speed,o.wind_speed_unit),windFrom:o.wind_bearing!==void 0&&o.wind_bearing!==null&&isFinite(l)?l:void 0,wave:typeof e.waves=="number"?e.waves:void 0},h=JSON.stringify(c);h!==this._wxKey&&(this._wxKey=h,t.setWeather(c))}_rebuild(){this._teardown(),this._hass&&this.shadowRoot&&this._build()}_feed(){let t=this._sc;if(!t)return;let e=this._cfg,n=e.ships_entity?this._hass?.states?.[e.ships_entity]:null;if(n&&n.last_updated!==this._shipStamp&&(this._shipStamp=n.last_updated,t.setShips(im(n.attributes,Date.parse(n.last_updated)||Date.now()))),this._weather(t),e.demo){t.source!=="demo"&&t.startDemo(this._note||"Demo traffic");return}let s=this._hass?.states?.[e.entity],r=s?.attributes?.flights;if(!s||!Array.isArray(r)){t.source!=="live"?t.startDemo((this._note?this._note+" \xB7 ":"")+(s?`${e.entity} has no flights attribute`:`${e.entity} not found`)+" \xB7 demo traffic"):t.setStatus("stale","Sensor unavailable \xB7 showing last fix");return}let o=this._ents(),a=o.hl?this._hass.states[o.hl]:null,l=Array.isArray(a?.attributes?.flights)?a.attributes.flights.filter(b=>b&&b.id!=null):[],c=s.last_updated+"|"+(a?.last_updated||"");if(c===this._stamp)return;this._stamp=c;let h=new Set(e.highlight),d=new Set(l.map(b=>b.id)),u=new Map,f=new Map,g=b=>{if(!h.size)return null;for(let C of[b.flight_number,b.callsign,b.aircraft_registration]){let A=Su(C);if(A&&h.has(A))return A}return null},_=[];for(let b of r){if(!b||b.id==null)continue;let C=g(b);C&&f.set(C,b),u.set(b.id,b),_.push(C||d.has(b.id)?{...b,_hl:!0}:b)}let m=Date.parse(a?.last_updated)||Date.now();for(let b of l)u.has(b.id)||_.push({...b,_hl:!0,_t0:m});t.live(_,Date.parse(s.last_updated)||Date.now(),"Home Assistant");let p=Array.isArray(a?.attributes?.flights_recorded)?a.attributes.flights_recorded:l,S=new Map(l.map(b=>[b.id,b])),v=p.filter(b=>b).map(b=>{let C=S.get(b.id)||u.get(b.id),A=b.flight_number||C?.flight_number,P=b.callsign||C?.callsign,Z=b.aircraft_registration||C?.aircraft_registration,M=u.has(b.id)?"in area":C?C.on_ground?"on ground":"outside area":"not flying now";return{id:b.id??null,label:A||P||Z||b.tracked_query||"?",sub:[P&&P!==A?P:"",Z,M].filter(Boolean).join(" \xB7 "),query:b.tracked_query||A||P||Z,fixed:!1}});for(let b of h){let C=f.get(b);v.push({id:C?C.id:null,label:b,sub:C?[C.callsign&&Su(C.callsign)!==b?C.callsign:"","in area"].filter(Boolean).join(" \xB7 "):"not in area",query:b,fixed:!0})}t.setWatch(v),this._note&&t.setStatus("error",this._note+" \xB7 traffic is live")}};customElements.get("airspace-3d-card")||(customElements.define("airspace-3d-card",wu),window.customCards=window.customCards||[],window.customCards.push({type:"airspace-3d-card",name:"Airspace 3D Card",description:"Live aircraft over 3D vector terrain around your home",preview:!1,documentationURL:"https://github.com/Eastyuk/airspace-3d-card"}),console.info(`%c AIRSPACE-3D-CARD %c ${fM} `,"color:#071012;background:#5fe3cf;font-weight:700","color:#5fe3cf;background:#071012"));
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
