var Zh="160",ks={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Hs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},i0=0,Td=1,s0=2;var lp=1,r0=2,Ni=3,as=0,un=1,Pn=2;var is=0,Dr=1,$o=2,Ad=3,Rd=4,a0=5,Rs=100,o0=101,l0=102,Cd=103,Pd=104,c0=200,h0=201,u0=202,d0=203,ih=204,sh=205,f0=206,p0=207,m0=208,g0=209,x0=210,_0=211,v0=212,y0=213,b0=214,M0=0,S0=1,w0=2,Zo=3,E0=4,T0=5,A0=6,R0=7,cp=0,C0=1,P0=2,ss=0,L0=1,I0=2,D0=3,U0=4,N0=5,O0=6;var hp=300,Or=301,Fr=302,rh=303,ah=304,Al=306,oh=1e3,oi=1001,lh=1002,hn=1003,Ld=1004;var wc=1005;var Dn=1006,F0=1007;var Aa=1008;var rs=1009,z0=1010,B0=1011,jh=1012,up=1013,es=1014,ns=1015,Ra=1016,dp=1017,fp=1018,Ps=1020,k0=1021,li=1023,H0=1024,G0=1025,Ls=1026,zr=1027,Jh=1028,pp=1029,V0=1030,mp=1031,gp=1033,Ec=33776,Tc=33777,Ac=33778,Rc=33779,Id=35840,Dd=35841,Ud=35842,Nd=35843,xp=36196,Od=37492,Fd=37496,zd=37808,Bd=37809,kd=37810,Hd=37811,Gd=37812,Vd=37813,Wd=37814,Xd=37815,qd=37816,Yd=37817,$d=37818,Zd=37819,jd=37820,Jd=37821,Cc=36492,Kd=36494,Qd=36495,W0=36283,tf=36284,ef=36285,nf=36286;var jo=2300,Jo=2301,Pc=2302,sf=2400,rf=2401,af=2402;var _p=3e3,Is=3001,X0=3200,q0=3201,Y0=0,$0=1,Zn="",Qe="srgb",Fi="srgb-linear",Kh="display-p3",Rl="display-p3-linear",Ko="linear",De="srgb",Qo="rec709",tl="p3";var dr=7680;var of=519,Z0=512,j0=513,J0=514,vp=515,K0=516,Q0=517,tg=518,eg=519,ch=35044;var lf="300 es",hh=1035,Oi=2e3,el=2001,_i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cf=1234567,ba=Math.PI/180,Ca=180/Math.PI;function gi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function tn(i,t,e){return Math.max(t,Math.min(e,i))}function Qh(i,t){return(i%t+t)%t}function ng(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ig(i,t,e){return i!==t?(e-i)/(t-i):0}function Ma(i,t,e){return(1-e)*i+e*t}function sg(i,t,e,n){return Ma(i,t,1-Math.exp(-e*n))}function rg(i,t=1){return t-Math.abs(Qh(i,t*2)-t)}function ag(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function og(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function lg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function cg(i,t){return i+Math.random()*(t-i)}function hg(i){return i*(.5-Math.random())}function ug(i){i!==void 0&&(cf=i);let t=cf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function dg(i){return i*ba}function fg(i){return i*Ca}function uh(i){return(i&i-1)===0&&i!==0}function pg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function nl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function mg(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*x,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*x,a*c);break;case"ZYZ":i.set(l*x,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Te(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Cl={DEG2RAD:ba,RAD2DEG:Ca,generateUUID:gi,clamp:tn,euclideanModulo:Qh,mapLinear:ng,inverseLerp:ig,lerp:Ma,damp:sg,pingpong:rg,smoothstep:ag,smootherstep:og,randInt:lg,randFloat:cg,randFloatSpread:hg,seededRandom:ug,degToRad:dg,radToDeg:fg,isPowerOfTwo:uh,ceilPowerOfTwo:pg,floorPowerOfTwo:nl,setQuaternionFromProperEuler:mg,normalize:Te,denormalize:pi},ft=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(tn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fe=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],x=n[8],_=s[0],m=s[3],p=s[6],w=s[1],v=s[4],y=s[7],C=s[2],A=s[5],P=s[8];return r[0]=o*_+a*w+l*C,r[3]=o*m+a*v+l*A,r[6]=o*p+a*y+l*P,r[1]=c*_+h*w+d*C,r[4]=c*m+h*v+d*A,r[7]=c*p+h*y+d*P,r[2]=u*_+f*w+x*C,r[5]=u*m+f*v+x*A,r[8]=u*p+f*y+x*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,x=e*d+n*u+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Lc.makeScale(t,e)),this}rotate(t){return this.premultiply(Lc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Lc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Lc=new fe;function yp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function il(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gg(){let i=il("canvas");return i.style.display="block",i}var hf={};function Sa(i){i in hf||(hf[i]=!0,console.warn(i))}var uf=new fe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),df=new fe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),xo={[Fi]:{transfer:Ko,primaries:Qo,toReference:i=>i,fromReference:i=>i},[Qe]:{transfer:De,primaries:Qo,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Rl]:{transfer:Ko,primaries:tl,toReference:i=>i.applyMatrix3(df),fromReference:i=>i.applyMatrix3(uf)},[Kh]:{transfer:De,primaries:tl,toReference:i=>i.convertSRGBToLinear().applyMatrix3(df),fromReference:i=>i.applyMatrix3(uf).convertLinearToSRGB()}},xg=new Set([Fi,Rl]),Ae={enabled:!0,_workingColorSpace:Fi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!xg.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=xo[t].toReference,s=xo[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return xo[i].primaries},getTransfer:function(i){return i===Zn?Ko:xo[i].transfer}};function Ur(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ic(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fr,sl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{fr===void 0&&(fr=il("canvas")),fr.width=t.width,fr.height=t.height;let n=fr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=fr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=il("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ur(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ur(e[n]/255)*255):e[n]=Ur(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_g=0,rl=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=gi(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Dc(s[o].image)):r.push(Dc(s[o]))}else r=Dc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Dc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vg=0,Bn=class i extends _i{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=oi,s=oi,r=Dn,o=Aa,a=li,l=rs,c=i.DEFAULT_ANISOTROPY,h=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=gi(),this.name="",this.source=new rl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Sa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Is?Qe:Zn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oh:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case lh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oh:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case lh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Sa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Qe?Is:_p}set encoding(t){Sa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Is?Qe:Zn}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=hp;Bn.DEFAULT_ANISOTROPY=1;var Ce=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],x=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(f+1)/2,C=(p+1)/2,A=(h+u)/4,P=(d+_)/4,Z=(x+m)/4;return v>y&&v>C?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=A/n,r=P/n):y>C?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=A/s,r=Z/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=P/r,s=Z/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-x)*(m-x)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(m-x)/w,this.y=(d-_)/w,this.z=(u-h)/w,this.w=Math.acos((c+f+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dh=class extends _i{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(Sa("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Is?Qe:Zn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Bn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new rl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zi=class extends dh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},al=class extends Bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fh=class extends Bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ci=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],x=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=x,t[e+3]=_;return}if(d!==_||l!==u||c!==f||h!==x){let m=1-a,p=l*u+c*f+h*x+d*_,w=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let C=Math.sqrt(v),A=Math.atan2(C,p*w);m=Math.sin(m*A)/C,a=Math.sin(a*A)/C}let y=a*w;if(l=l*m+u*y,c=c*m+f*y,h=h*m+x*y,d=d*m+_*y,m===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=C,c*=C,h*=C,d*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],x=r[o+3];return t[e]=a*x+h*d+l*f-c*u,t[e+1]=l*x+h*u+c*d-a*f,t[e+2]=c*x+h*f+a*u-l*d,t[e+3]=h*x-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d-u*f*x;break;case"YXZ":this._x=u*h*d+c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d+u*f*x;break;case"ZXY":this._x=u*h*d-c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d-u*f*x;break;case"ZYX":this._x=u*h*d-c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d+u*f*x;break;case"YZX":this._x=u*h*d+c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d-u*f*x;break;case"XZY":this._x=u*h*d-c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d+u*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(tn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ff.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ff.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Uc.copy(this).projectOnVector(t),this.sub(Uc)}reflect(t){return this.sub(Uc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(tn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uc=new D,ff=new ci,Un=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ii):ii.fromBufferAttribute(r,o),ii.applyMatrix4(t.matrixWorld),this.expandByPoint(ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_o.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_o.copy(n.boundingBox)),_o.applyMatrix4(t.matrixWorld),this.union(_o)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,ii),ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ma),vo.subVectors(this.max,ma),pr.subVectors(t.a,ma),mr.subVectors(t.b,ma),gr.subVectors(t.c,ma),ji.subVectors(mr,pr),Ji.subVectors(gr,mr),Ss.subVectors(pr,gr);let e=[0,-ji.z,ji.y,0,-Ji.z,Ji.y,0,-Ss.z,Ss.y,ji.z,0,-ji.x,Ji.z,0,-Ji.x,Ss.z,0,-Ss.x,-ji.y,ji.x,0,-Ji.y,Ji.x,0,-Ss.y,Ss.x,0];return!Nc(e,pr,mr,gr,vo)||(e=[1,0,0,0,1,0,0,0,1],!Nc(e,pr,mr,gr,vo))?!1:(yo.crossVectors(ji,Ji),e=[yo.x,yo.y,yo.z],Nc(e,pr,mr,gr,vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Pi=[new D,new D,new D,new D,new D,new D,new D,new D],ii=new D,_o=new Un,pr=new D,mr=new D,gr=new D,ji=new D,Ji=new D,Ss=new D,ma=new D,vo=new D,yo=new D,ws=new D;function Nc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ws.fromArray(i,r);let a=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),l=t.dot(ws),c=e.dot(ws),h=n.dot(ws);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var yg=new Un,ga=new D,Oc=new D,kn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):yg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ga.subVectors(t,this.center);let e=ga.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ga,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ga.copy(t.center).add(Oc)),this.expandByPoint(ga.copy(t.center).sub(Oc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Li=new D,Fc=new D,bo=new D,Ki=new D,zc=new D,Mo=new D,Bc=new D,Ds=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fc.copy(t).add(e).multiplyScalar(.5),bo.copy(e).sub(t).normalize(),Ki.copy(this.origin).sub(Fc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(bo),a=Ki.dot(this.direction),l=-Ki.dot(bo),c=Ki.lengthSq(),h=Math.abs(1-o*o),d,u,f,x;if(h>0)if(d=o*l-a,u=o*a-l,x=r*h,d>=0)if(u>=-x)if(u<=x){let _=1/h;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-x?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=x?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Fc).addScaledVector(bo,u),f}intersectSphere(t,e){Li.subVectors(t.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,n,s,r){zc.subVectors(e,t),Mo.subVectors(n,t),Bc.crossVectors(zc,Mo);let o=this.direction.dot(Bc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ki.subVectors(this.origin,t);let l=a*this.direction.dot(Mo.crossVectors(Ki,Mo));if(l<0)return null;let c=a*this.direction.dot(zc.cross(Ki));if(c<0||l+c>o)return null;let h=-a*Ki.dot(Bc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class i{constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,x,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,x,_,m)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,x,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=x,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/xr.setFromMatrixColumn(t,0).length(),r=1/xr.setFromMatrixColumn(t,1).length(),o=1/xr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,x=a*h,_=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+x*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=x+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,x=c*h,_=c*d;e[0]=u+_*a,e[4]=x*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-x,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,x=c*h,_=c*d;e[0]=u-_*a,e[4]=-o*d,e[8]=x+f*a,e[1]=f+x*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,x=a*h,_=a*d;e[0]=l*h,e[4]=x*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,x=a*l,_=a*c;e[0]=l*h,e[4]=_-u*d,e[8]=x*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+x,e[10]=u-_*d}else if(t.order==="XZY"){let u=o*l,f=o*c,x=a*l,_=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=o*h,e[9]=f*d-x,e[2]=x*d-f,e[6]=a*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bg,t,Mg)}lookAt(t,e,n){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Qi.crossVectors(n,Fn),Qi.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Qi.crossVectors(n,Fn)),Qi.normalize(),So.crossVectors(Fn,Qi),s[0]=Qi.x,s[4]=So.x,s[8]=Fn.x,s[1]=Qi.y,s[5]=So.y,s[9]=Fn.y,s[2]=Qi.z,s[6]=So.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],x=n[2],_=n[6],m=n[10],p=n[14],w=n[3],v=n[7],y=n[11],C=n[15],A=s[0],P=s[4],Z=s[8],M=s[12],E=s[1],z=s[5],J=s[9],$=s[13],L=s[2],F=s[6],X=s[10],j=s[14],W=s[3],G=s[7],ht=s[11],ut=s[15];return r[0]=o*A+a*E+l*L+c*W,r[4]=o*P+a*z+l*F+c*G,r[8]=o*Z+a*J+l*X+c*ht,r[12]=o*M+a*$+l*j+c*ut,r[1]=h*A+d*E+u*L+f*W,r[5]=h*P+d*z+u*F+f*G,r[9]=h*Z+d*J+u*X+f*ht,r[13]=h*M+d*$+u*j+f*ut,r[2]=x*A+_*E+m*L+p*W,r[6]=x*P+_*z+m*F+p*G,r[10]=x*Z+_*J+m*X+p*ht,r[14]=x*M+_*$+m*j+p*ut,r[3]=w*A+v*E+y*L+C*W,r[7]=w*P+v*z+y*F+C*G,r[11]=w*Z+v*J+y*X+C*ht,r[15]=w*M+v*$+y*j+C*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],x=t[3],_=t[7],m=t[11],p=t[15];return x*(+r*l*d-s*c*d-r*a*u+n*c*u+s*a*f-n*l*f)+_*(+e*l*f-e*c*u+r*o*u-s*o*f+s*c*h-r*l*h)+m*(+e*c*d-e*a*f-r*o*d+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*d+e*a*u+s*o*d-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],x=t[12],_=t[13],m=t[14],p=t[15],w=d*m*c-_*u*c+_*l*f-a*m*f-d*l*p+a*u*p,v=x*u*c-h*m*c-x*l*f+o*m*f+h*l*p-o*u*p,y=h*_*c-x*d*c+x*a*f-o*_*f-h*a*p+o*d*p,C=x*d*l-h*_*l-x*a*u+o*_*u+h*a*m-o*d*m,A=e*w+n*v+s*y+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/A;return t[0]=w*P,t[1]=(_*u*r-d*m*r-_*s*f+n*m*f+d*s*p-n*u*p)*P,t[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*p+n*l*p)*P,t[3]=(d*l*r-a*u*r-d*s*c+n*u*c+a*s*f-n*l*f)*P,t[4]=v*P,t[5]=(h*m*r-x*u*r+x*s*f-e*m*f-h*s*p+e*u*p)*P,t[6]=(x*l*r-o*m*r-x*s*c+e*m*c+o*s*p-e*l*p)*P,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*f+e*l*f)*P,t[8]=y*P,t[9]=(x*d*r-h*_*r-x*n*f+e*_*f+h*n*p-e*d*p)*P,t[10]=(o*_*r-x*a*r+x*n*c-e*_*c-o*n*p+e*a*p)*P,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*f-e*a*f)*P,t[12]=C*P,t[13]=(h*_*s-x*d*s+x*n*u-e*_*u-h*n*m+e*d*m)*P,t[14]=(x*a*s-o*_*s-x*n*l+e*_*l+o*n*m-e*a*m)*P,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*u+e*a*u)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,x=r*d,_=o*h,m=o*d,p=a*d,w=l*c,v=l*h,y=l*d,C=n.x,A=n.y,P=n.z;return s[0]=(1-(_+p))*C,s[1]=(f+y)*C,s[2]=(x-v)*C,s[3]=0,s[4]=(f-y)*A,s[5]=(1-(u+p))*A,s[6]=(m+w)*A,s[7]=0,s[8]=(x+v)*P,s[9]=(m-w)*P,s[10]=(1-(u+_))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=xr.set(s[0],s[1],s[2]).length(),o=xr.set(s[4],s[5],s[6]).length(),a=xr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],si.copy(this);let c=1/r,h=1/o,d=1/a;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=d,si.elements[9]*=d,si.elements[10]*=d,e.setFromRotationMatrix(si),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Oi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),f,x;if(a===Oi)f=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===el)f=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Oi){let l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(o-r),u=(e+t)*c,f=(n+s)*h,x,_;if(a===Oi)x=(o+r)*d,_=-2*d;else if(a===el)x=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},xr=new D,si=new Pe,bg=new D(0,0,0),Mg=new D(1,1,1),Qi=new D,So=new D,Fn=new D,pf=new Pe,mf=new ci,ol=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(tn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(tn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mf.setFromEuler(this),this.setFromQuaternion(mf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ol.DEFAULT_ORDER="XYZ";var ll=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sg=0,gf=new D,_r=new ci,Ii=new Pe,wo=new D,xa=new D,wg=new D,Eg=new ci,xf=new D(1,0,0),_f=new D(0,1,0),vf=new D(0,0,1),Tg={type:"added"},Ag={type:"removed"},Hn=class i extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new ol,n=new ci,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pe},normalMatrix:{value:new fe}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ll,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.multiply(_r),this}rotateOnWorldAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.premultiply(_r),this}rotateX(t){return this.rotateOnAxis(xf,t)}rotateY(t){return this.rotateOnAxis(_f,t)}rotateZ(t){return this.rotateOnAxis(vf,t)}translateOnAxis(t,e){return gf.copy(t).applyQuaternion(this.quaternion),this.position.add(gf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xf,t)}translateY(t){return this.translateOnAxis(_f,t)}translateZ(t){return this.translateOnAxis(vf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wo.copy(t):wo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(xa,wo,this.up):Ii.lookAt(wo,xa,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),_r.setFromRotationMatrix(Ii),this.quaternion.premultiply(_r.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Tg)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ag)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ii),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,t,wg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,Eg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Hn.DEFAULT_UP=new D(0,1,0);Hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ri=new D,Di=new D,kc=new D,Ui=new D,vr=new D,yr=new D,yf=new D,Hc=new D,Gc=new D,Vc=new D,Eo=!1,Cr=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ri.subVectors(t,e),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ri.subVectors(s,e),Di.subVectors(n,e),kc.subVectors(t,e);let o=ri.dot(ri),a=ri.dot(Di),l=ri.dot(kc),c=Di.dot(Di),h=Di.dot(kc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,x=(o*h-a*l)*u;return r.set(1-f-x,x,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getUV(t,e,n,s,r,o,a,l){return Eo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Eo=!0),this.getInterpolation(t,e,n,s,r,o,a,l)}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(o,Ui.y),l.addScaledVector(a,Ui.z),l)}static isFrontFacing(t,e,n,s){return ri.subVectors(n,e),Di.subVectors(t,e),ri.cross(Di).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ri.cross(Di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return Eo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Eo=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;vr.subVectors(s,n),yr.subVectors(r,n),Hc.subVectors(t,n);let l=vr.dot(Hc),c=yr.dot(Hc);if(l<=0&&c<=0)return e.copy(n);Gc.subVectors(t,s);let h=vr.dot(Gc),d=yr.dot(Gc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(vr,o);Vc.subVectors(t,r);let f=vr.dot(Vc),x=yr.dot(Vc);if(x>=0&&f<=x)return e.copy(r);let _=f*c-l*x;if(_<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(n).addScaledVector(yr,a);let m=h*x-f*d;if(m<=0&&d-h>=0&&f-x>=0)return yf.subVectors(r,s),a=(d-h)/(d-h+(f-x)),e.copy(s).addScaledVector(yf,a);let p=1/(m+_+u);return o=_*p,a=u*p,e.copy(n).addScaledVector(vr,o).addScaledVector(yr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},To={h:0,s:0,l:0};function Wc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ae.workingColorSpace){if(t=Qh(t,1),e=tn(e,0,1),n=tn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Wc(o,r,t+1/3),this.g=Wc(o,r,t),this.b=Wc(o,r,t-1/3)}return Ae.toWorkingColorSpace(this,s),this}setStyle(t,e=Qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){let n=bp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ur(t.r),this.g=Ur(t.g),this.b=Ur(t.b),this}copyLinearToSRGB(t){return this.r=Ic(t.r),this.g=Ic(t.g),this.b=Ic(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return Ae.fromWorkingColorSpace(Sn.copy(this),t),Math.round(tn(Sn.r*255,0,255))*65536+Math.round(tn(Sn.g*255,0,255))*256+Math.round(tn(Sn.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.fromWorkingColorSpace(Sn.copy(this),e);let n=Sn.r,s=Sn.g,r=Sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ae.workingColorSpace){return Ae.fromWorkingColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=Qe){Ae.fromWorkingColorSpace(Sn.copy(this),t);let e=Sn.r,n=Sn.g,s=Sn.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ts),this.setHSL(ts.h+t,ts.s+e,ts.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ts),t.getHSL(To);let n=Ma(ts.h,To.h,e),s=Ma(ts.s,To.s,e),r=Ma(ts.l,To.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new zt;zt.NAMES=bp;var Rg=0,os=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=gi(),this.name="",this.type="Material",this.blending=Dr,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ih,this.blendDst=sh,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Zo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dr,this.stencilZFail=dr,this.stencilZPass=dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Dr&&(n.blending=this.blending),this.side!==as&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ih&&(n.blendSrc=this.blendSrc),this.blendDst!==sh&&(n.blendDst=this.blendDst),this.blendEquation!==Rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==of&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==dr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==dr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==dr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Bi=class extends os{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=cp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ke=new D,Ao=new ft,ae=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ch,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ns,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ao.fromBufferAttribute(this,e),Ao.applyMatrix3(t),this.setXY(e,Ao.x,Ao.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=pi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Te(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=pi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=pi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=pi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=pi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),s=Te(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),s=Te(s,this.array),r=Te(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ch&&(t.usage=this.usage),t}};var cl=class extends ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var hl=class extends ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ye=class extends ae{constructor(t,e,n){super(new Float32Array(t),e,n)}};var Cg=0,$n=new Pe,Xc=new Hn,br=new D,zn=new Un,_a=new Un,on=new D,pe=class i extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=gi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yp(t)?hl:cl)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new fe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,e,n){return $n.makeTranslation(t,e,n),this.applyMatrix4($n),this}scale(t,e,n){return $n.makeScale(t,e,n),this.applyMatrix4($n),this}lookAt(t){return Xc.lookAt(t),Xc.updateMatrix(),this.applyMatrix4(Xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ye(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_a.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(zn.min,_a.min),zn.expandByPoint(on),on.addVectors(zn.max,_a.max),zn.expandByPoint(on)):(zn.expandByPoint(_a.min),zn.expandByPoint(_a.max))}zn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)on.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(on));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)on.fromBufferAttribute(a,c),l&&(br.fromBufferAttribute(t,c),on.add(br)),s=Math.max(s,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ae(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let E=0;E<a;E++)c[E]=new D,h[E]=new D;let d=new D,u=new D,f=new D,x=new ft,_=new ft,m=new ft,p=new D,w=new D;function v(E,z,J){d.fromArray(s,E*3),u.fromArray(s,z*3),f.fromArray(s,J*3),x.fromArray(o,E*2),_.fromArray(o,z*2),m.fromArray(o,J*2),u.sub(d),f.sub(d),_.sub(x),m.sub(x);let $=1/(_.x*m.y-m.x*_.y);isFinite($)&&(p.copy(u).multiplyScalar(m.y).addScaledVector(f,-_.y).multiplyScalar($),w.copy(f).multiplyScalar(_.x).addScaledVector(u,-m.x).multiplyScalar($),c[E].add(p),c[z].add(p),c[J].add(p),h[E].add(w),h[z].add(w),h[J].add(w))}let y=this.groups;y.length===0&&(y=[{start:0,count:n.length}]);for(let E=0,z=y.length;E<z;++E){let J=y[E],$=J.start,L=J.count;for(let F=$,X=$+L;F<X;F+=3)v(n[F+0],n[F+1],n[F+2])}let C=new D,A=new D,P=new D,Z=new D;function M(E){P.fromArray(r,E*3),Z.copy(P);let z=c[E];C.copy(z),C.sub(P.multiplyScalar(P.dot(z))).normalize(),A.crossVectors(Z,z);let $=A.dot(h[E])<0?-1:1;l[E*4]=C.x,l[E*4+1]=C.y,l[E*4+2]=C.z,l[E*4+3]=$}for(let E=0,z=y.length;E<z;++E){let J=y[E],$=J.start,L=J.count;for(let F=$,X=$+L;F<X;F+=3)M(n[F+0]),M(n[F+1]),M(n[F+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let u=0,f=t.count;u<f;u+=3){let x=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)on.fromBufferAttribute(t,e),on.normalize(),t.setXYZ(e,on.x,on.y,on.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,x=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)u[x++]=c[f++]}return new ae(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bf=new Pe,Es=new Ds,Ro=new kn,Mf=new D,Mr=new D,Sr=new D,wr=new D,qc=new D,Co=new D,Po=new ft,Lo=new ft,Io=new ft,Sf=new D,wf=new D,Ef=new D,Do=new D,Uo=new D,Ue=class extends Hn{constructor(t=new pe,e=new Bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Co.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(qc.fromBufferAttribute(d,t),o?Co.addScaledVector(qc,h):Co.addScaledVector(qc.sub(e),h))}e.add(Co)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(r),Es.copy(t.ray).recast(t.near),!(Ro.containsPoint(Es.origin)===!1&&(Es.intersectSphere(Ro,Mf)===null||Es.origin.distanceToSquared(Mf)>(t.far-t.near)**2))&&(bf.copy(r).invert(),Es.copy(t.ray).applyMatrix4(bf),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Es)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=u.length;x<_;x++){let m=u[x],p=o[m.materialIndex],w=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=w,C=v;y<C;y+=3){let A=a.getX(y),P=a.getX(y+1),Z=a.getX(y+2);s=No(this,p,t,n,c,h,d,A,P,Z),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=x,p=_;m<p;m+=3){let w=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);s=No(this,o,t,n,c,h,d,w,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,_=u.length;x<_;x++){let m=u[x],p=o[m.materialIndex],w=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=w,C=v;y<C;y+=3){let A=y,P=y+1,Z=y+2;s=No(this,p,t,n,c,h,d,A,P,Z),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=x,p=_;m<p;m+=3){let w=m,v=m+1,y=m+2;s=No(this,o,t,n,c,h,d,w,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Pg(i,t,e,n,s,r,o,a){let l;if(t.side===un?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===as,a),l===null)return null;Uo.copy(a),Uo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Uo);return c<e.near||c>e.far?null:{distance:c,point:Uo.clone(),object:i}}function No(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Mr),i.getVertexPosition(l,Sr),i.getVertexPosition(c,wr);let h=Pg(i,t,e,n,Mr,Sr,wr,Do);if(h){s&&(Po.fromBufferAttribute(s,a),Lo.fromBufferAttribute(s,l),Io.fromBufferAttribute(s,c),h.uv=Cr.getInterpolation(Do,Mr,Sr,wr,Po,Lo,Io,new ft)),r&&(Po.fromBufferAttribute(r,a),Lo.fromBufferAttribute(r,l),Io.fromBufferAttribute(r,c),h.uv1=Cr.getInterpolation(Do,Mr,Sr,wr,Po,Lo,Io,new ft),h.uv2=h.uv1),o&&(Sf.fromBufferAttribute(o,a),wf.fromBufferAttribute(o,l),Ef.fromBufferAttribute(o,c),h.normal=Cr.getInterpolation(Do,Mr,Sr,wr,Sf,wf,Ef,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};Cr.getNormal(Mr,Sr,wr,d.normal),h.face=d}return h}var ln=class i extends pe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(d,2));function x(_,m,p,w,v,y,C,A,P,Z,M){let E=y/P,z=C/Z,J=y/2,$=C/2,L=A/2,F=P+1,X=Z+1,j=0,W=0,G=new D;for(let ht=0;ht<X;ht++){let ut=ht*z-$;for(let Tt=0;Tt<F;Tt++){let Q=Tt*E-J;G[_]=Q*w,G[m]=ut*v,G[p]=L,c.push(G.x,G.y,G.z),G[_]=0,G[m]=0,G[p]=A>0?1:-1,h.push(G.x,G.y,G.z),d.push(Tt/P),d.push(1-ht/Z),j+=1}}for(let ht=0;ht<Z;ht++)for(let ut=0;ut<P;ut++){let Tt=u+ut+F*ht,Q=u+ut+F*(ht+1),rt=u+(ut+1)+F*(ht+1),vt=u+(ut+1)+F*ht;l.push(Tt,Q,vt),l.push(Q,rt,vt),W+=6}a.addGroup(f,W,M),f+=W,u+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Br(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function An(i){let t={};for(let e=0;e<i.length;e++){let n=Br(i[e]);for(let s in n)t[s]=n[s]}return t}function Lg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Mp(i){return i.getRenderTarget()===null?i.outputColorSpace:Ae.workingColorSpace}var Pl={clone:Br,merge:An},Ig=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,je=class extends os{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ig,this.fragmentShader=Dg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Br(t.uniforms),this.uniformsGroups=Lg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ul=class extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Oi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Rn=class extends ul{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ca*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ba*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ca*2*Math.atan(Math.tan(ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ba*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Er=-90,Tr=1,ph=class extends Hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(Er,Tr,t,e);s.layers=this.layers,this.add(s);let r=new Rn(Er,Tr,t,e);r.layers=this.layers,this.add(r);let o=new Rn(Er,Tr,t,e);o.layers=this.layers,this.add(o);let a=new Rn(Er,Tr,t,e);a.layers=this.layers,this.add(a);let l=new Rn(Er,Tr,t,e);l.layers=this.layers,this.add(l);let c=new Rn(Er,Tr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===el)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},dl=class extends Bn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Or,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},mh=class extends zi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(Sa("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Is?Qe:Zn),this.texture=new dl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Dn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ln(5,5,5),r=new je({name:"CubemapFromEquirect",uniforms:Br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:is});r.uniforms.tEquirect.value=e;let o=new Ue(s,r),a=e.minFilter;return e.minFilter===Aa&&(e.minFilter=Dn),new ph(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Yc=new D,Ug=new D,Ng=new fe,ai=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Yc.subVectors(n,e).cross(Ug.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Yc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ng.getNormalMatrix(t),s=this.coplanarPoint(Yc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ts=new kn,Oo=new D,fl=class{constructor(t=new ai,e=new ai,n=new ai,s=new ai,r=new ai,o=new ai){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Oi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],x=s[9],_=s[10],m=s[11],p=s[12],w=s[13],v=s[14],y=s[15];if(n[0].setComponents(l-r,u-c,m-f,y-p).normalize(),n[1].setComponents(l+r,u+c,m+f,y+p).normalize(),n[2].setComponents(l+o,u+h,m+x,y+w).normalize(),n[3].setComponents(l-o,u-h,m-x,y-w).normalize(),n[4].setComponents(l-a,u-d,m-_,y-v).normalize(),e===Oi)n[5].setComponents(l+a,u+d,m+_,y+v).normalize();else if(e===el)n[5].setComponents(a,d,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(t){return Ts.center.set(0,0,0),Ts.radius=.7071067811865476,Ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Oo.x=s.normal.x>0?t.max.x:t.min.x,Oo.y=s.normal.y>0?t.max.y:t.min.y,Oo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Oo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Sp(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Og(i,t){let e=t.isWebGL2,n=new WeakMap;function s(c,h){let d=c.array,u=c.usage,f=d.byteLength,x=i.createBuffer();i.bindBuffer(h,x),i.bufferData(h,d,u),c.onUploadCallback();let _;if(d instanceof Float32Array)_=i.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)_=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=i.SHORT;else if(d instanceof Uint32Array)_=i.UNSIGNED_INT;else if(d instanceof Int32Array)_=i.INT;else if(d instanceof Int8Array)_=i.BYTE;else if(d instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:x,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,d){let u=h.array,f=h._updateRange,x=h.updateRanges;if(i.bindBuffer(d,c),f.count===-1&&x.length===0&&i.bufferSubData(d,0,u),x.length!==0){for(let _=0,m=x.length;_<m;_++){let p=x[_];e?i.bufferSubData(d,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count):i.bufferSubData(d,p.start*u.BYTES_PER_ELEMENT,u.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(e?i.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count):i.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let u=n.get(c);(!u||u.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let d=n.get(c);if(d===void 0)n.set(c,s(c,h));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,c,h),d.version=c.version}}return{get:o,remove:a,update:l}}var gh=class i extends pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],x=[],_=[],m=[];for(let p=0;p<h;p++){let w=p*u-o;for(let v=0;v<c;v++){let y=v*d-r;x.push(y,-w,0),_.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){let v=w+c*p,y=w+c*(p+1),C=w+1+c*(p+1),A=w+1+c*p;f.push(v,y,A),f.push(y,C,A)}this.setIndex(f),this.setAttribute("position",new ye(x,3)),this.setAttribute("normal",new ye(_,3)),this.setAttribute("uv",new ye(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Fg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zg=`#ifdef USE_ALPHAHASH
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
#endif`,Bg=`#ifdef USE_ALPHAMAP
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
} // validated`,jg=`#ifdef USE_IRIDESCENCE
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
#endif`,Jg=`#ifdef USE_BUMPMAP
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
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ix=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,rx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,ax=`#define PI 3.141592653589793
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
} // validated`,ox=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lx=`vec3 transformedNormal = objectNormal;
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
#endif`,cx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ux=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fx="gl_FragColor = linearToOutputTexel( gl_FragColor );",px=`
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
}`,mx=`#ifdef USE_ENVMAP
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
#endif`,gx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xx=`#ifdef USE_ENVMAP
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
#endif`,_x=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vx=`#ifdef USE_ENVMAP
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
#endif`,yx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wx=`#ifdef USE_GRADIENTMAP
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
}`,Ex=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Tx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ax=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cx=`uniform bool receiveShadow;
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
#endif`,Px=`#ifdef USE_ENVMAP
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
#endif`,Lx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nx=`PhysicalMaterial material;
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
#endif`,Ox=`struct PhysicalMaterial {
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
}`,Fx=`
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
#endif`,zx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Vx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Wx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yx=`#if defined( USE_POINTS_UV )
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
#endif`,$x=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jx=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jx=`#ifdef USE_MORPHNORMALS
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
#endif`,Kx=`#ifdef USE_MORPHTARGETS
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
#endif`,Qx=`#ifdef USE_MORPHTARGETS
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
#endif`,x_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,__=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,T_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A_=`#ifdef USE_SPECULARMAP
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
}`,z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,j_=`#include <common>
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
}`,J_=`uniform vec3 diffuse;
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
}`,tv=`#define MATCAP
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
}`,ev=`#define MATCAP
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
}`,nv=`#define NORMAL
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
}`,iv=`#define NORMAL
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
}`,sv=`#define PHONG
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
}`,rv=`#define PHONG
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
}`,av=`#define STANDARD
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
}`,ov=`#define STANDARD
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
}`,lv=`#define TOON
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
}`,cv=`#define TOON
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
}`,hv=`uniform float size;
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
}`,uv=`uniform vec3 diffuse;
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
}`,dv=`#include <common>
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
}`,fv=`uniform vec3 color;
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
}`,pv=`uniform float rotation;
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
}`,mv=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:Fg,alphahash_pars_fragment:zg,alphamap_fragment:Bg,alphamap_pars_fragment:kg,alphatest_fragment:Hg,alphatest_pars_fragment:Gg,aomap_fragment:Vg,aomap_pars_fragment:Wg,batching_pars_vertex:Xg,batching_vertex:qg,begin_vertex:Yg,beginnormal_vertex:$g,bsdfs:Zg,iridescence_fragment:jg,bumpmap_pars_fragment:Jg,clipping_planes_fragment:Kg,clipping_planes_pars_fragment:Qg,clipping_planes_pars_vertex:tx,clipping_planes_vertex:ex,color_fragment:nx,color_pars_fragment:ix,color_pars_vertex:sx,color_vertex:rx,common:ax,cube_uv_reflection_fragment:ox,defaultnormal_vertex:lx,displacementmap_pars_vertex:cx,displacementmap_vertex:hx,emissivemap_fragment:ux,emissivemap_pars_fragment:dx,colorspace_fragment:fx,colorspace_pars_fragment:px,envmap_fragment:mx,envmap_common_pars_fragment:gx,envmap_pars_fragment:xx,envmap_pars_vertex:_x,envmap_physical_pars_fragment:Px,envmap_vertex:vx,fog_vertex:yx,fog_pars_vertex:bx,fog_fragment:Mx,fog_pars_fragment:Sx,gradientmap_pars_fragment:wx,lightmap_fragment:Ex,lightmap_pars_fragment:Tx,lights_lambert_fragment:Ax,lights_lambert_pars_fragment:Rx,lights_pars_begin:Cx,lights_toon_fragment:Lx,lights_toon_pars_fragment:Ix,lights_phong_fragment:Dx,lights_phong_pars_fragment:Ux,lights_physical_fragment:Nx,lights_physical_pars_fragment:Ox,lights_fragment_begin:Fx,lights_fragment_maps:zx,lights_fragment_end:Bx,logdepthbuf_fragment:kx,logdepthbuf_pars_fragment:Hx,logdepthbuf_pars_vertex:Gx,logdepthbuf_vertex:Vx,map_fragment:Wx,map_pars_fragment:Xx,map_particle_fragment:qx,map_particle_pars_fragment:Yx,metalnessmap_fragment:$x,metalnessmap_pars_fragment:Zx,morphcolor_vertex:jx,morphnormal_vertex:Jx,morphtarget_pars_vertex:Kx,morphtarget_vertex:Qx,normal_fragment_begin:t_,normal_fragment_maps:e_,normal_pars_fragment:n_,normal_pars_vertex:i_,normal_vertex:s_,normalmap_pars_fragment:r_,clearcoat_normal_fragment_begin:a_,clearcoat_normal_fragment_maps:o_,clearcoat_pars_fragment:l_,iridescence_pars_fragment:c_,opaque_fragment:h_,packing:u_,premultiplied_alpha_fragment:d_,project_vertex:f_,dithering_fragment:p_,dithering_pars_fragment:m_,roughnessmap_fragment:g_,roughnessmap_pars_fragment:x_,shadowmap_pars_fragment:__,shadowmap_pars_vertex:v_,shadowmap_vertex:y_,shadowmask_pars_fragment:b_,skinbase_vertex:M_,skinning_pars_vertex:S_,skinning_vertex:w_,skinnormal_vertex:E_,specularmap_fragment:T_,specularmap_pars_fragment:A_,tonemapping_fragment:R_,tonemapping_pars_fragment:C_,transmission_fragment:P_,transmission_pars_fragment:L_,uv_pars_fragment:I_,uv_pars_vertex:D_,uv_vertex:U_,worldpos_vertex:N_,background_vert:O_,background_frag:F_,backgroundCube_vert:z_,backgroundCube_frag:B_,cube_vert:k_,cube_frag:H_,depth_vert:G_,depth_frag:V_,distanceRGBA_vert:W_,distanceRGBA_frag:X_,equirect_vert:q_,equirect_frag:Y_,linedashed_vert:$_,linedashed_frag:Z_,meshbasic_vert:j_,meshbasic_frag:J_,meshlambert_vert:K_,meshlambert_frag:Q_,meshmatcap_vert:tv,meshmatcap_frag:ev,meshnormal_vert:nv,meshnormal_frag:iv,meshphong_vert:sv,meshphong_frag:rv,meshphysical_vert:av,meshphysical_frag:ov,meshtoon_vert:lv,meshtoon_frag:cv,points_vert:hv,points_frag:uv,shadow_vert:dv,shadow_frag:fv,sprite_vert:pv,sprite_frag:mv},Rt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Cn={basic:{uniforms:An([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:An([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new zt(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:An([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:An([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:An([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new zt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:An([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:An([Rt.points,Rt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:An([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:An([Rt.common,Rt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:An([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:An([Rt.sprite,Rt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:An([Rt.common,Rt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:An([Rt.lights,Rt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Cn.physical={uniforms:An([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Fo={r:0,b:0,g:0};function gv(i,t,e,n,s,r,o){let a=new zt(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function x(m,p){let w=!1,v=p.isScene===!0?p.background:null;v&&v.isTexture&&(v=(p.backgroundBlurriness>0?e:t).get(v)),v===null?_(a,l):v&&v.isColor&&(_(v,1),w=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||w)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Al)?(h===void 0&&(h=new Ue(new ln(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:Br(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=Ae.getTransfer(v.colorSpace)!==De,(d!==v||u!==v.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=v,u=v.version,f=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ue(new gh(2,2),new je({name:"BackgroundMaterial",uniforms:Br(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=Ae.getTransfer(v.colorSpace)!==De,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||u!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function _(m,p){m.getRGB(Fo,Mp(i)),n.buffers.color.setClear(Fo.r,Fo.g,Fo.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),l=p,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,_(a,l)},render:x}}function xv(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=m(null),c=l,h=!1;function d(L,F,X,j,W){let G=!1;if(o){let ht=_(j,X,F);c!==ht&&(c=ht,f(c.object)),G=p(L,j,X,W),G&&w(L,j,X,W)}else{let ht=F.wireframe===!0;(c.geometry!==j.id||c.program!==X.id||c.wireframe!==ht)&&(c.geometry=j.id,c.program=X.id,c.wireframe=ht,G=!0)}W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(G||h)&&(h=!1,Z(L,F,X,j),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function u(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function f(L){return n.isWebGL2?i.bindVertexArray(L):r.bindVertexArrayOES(L)}function x(L){return n.isWebGL2?i.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function _(L,F,X){let j=X.wireframe===!0,W=a[L.id];W===void 0&&(W={},a[L.id]=W);let G=W[F.id];G===void 0&&(G={},W[F.id]=G);let ht=G[j];return ht===void 0&&(ht=m(u()),G[j]=ht),ht}function m(L){let F=[],X=[],j=[];for(let W=0;W<s;W++)F[W]=0,X[W]=0,j[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:X,attributeDivisors:j,object:L,attributes:{},index:null}}function p(L,F,X,j){let W=c.attributes,G=F.attributes,ht=0,ut=X.getAttributes();for(let Tt in ut)if(ut[Tt].location>=0){let rt=W[Tt],vt=G[Tt];if(vt===void 0&&(Tt==="instanceMatrix"&&L.instanceMatrix&&(vt=L.instanceMatrix),Tt==="instanceColor"&&L.instanceColor&&(vt=L.instanceColor)),rt===void 0||rt.attribute!==vt||vt&&rt.data!==vt.data)return!0;ht++}return c.attributesNum!==ht||c.index!==j}function w(L,F,X,j){let W={},G=F.attributes,ht=0,ut=X.getAttributes();for(let Tt in ut)if(ut[Tt].location>=0){let rt=G[Tt];rt===void 0&&(Tt==="instanceMatrix"&&L.instanceMatrix&&(rt=L.instanceMatrix),Tt==="instanceColor"&&L.instanceColor&&(rt=L.instanceColor));let vt={};vt.attribute=rt,rt&&rt.data&&(vt.data=rt.data),W[Tt]=vt,ht++}c.attributes=W,c.attributesNum=ht,c.index=j}function v(){let L=c.newAttributes;for(let F=0,X=L.length;F<X;F++)L[F]=0}function y(L){C(L,0)}function C(L,F){let X=c.newAttributes,j=c.enabledAttributes,W=c.attributeDivisors;X[L]=1,j[L]===0&&(i.enableVertexAttribArray(L),j[L]=1),W[L]!==F&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,F),W[L]=F)}function A(){let L=c.newAttributes,F=c.enabledAttributes;for(let X=0,j=F.length;X<j;X++)F[X]!==L[X]&&(i.disableVertexAttribArray(X),F[X]=0)}function P(L,F,X,j,W,G,ht){ht===!0?i.vertexAttribIPointer(L,F,X,W,G):i.vertexAttribPointer(L,F,X,j,W,G)}function Z(L,F,X,j){if(n.isWebGL2===!1&&(L.isInstancedMesh||j.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();let W=j.attributes,G=X.getAttributes(),ht=F.defaultAttributeValues;for(let ut in G){let Tt=G[ut];if(Tt.location>=0){let Q=W[ut];if(Q===void 0&&(ut==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),ut==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),Q!==void 0){let rt=Q.normalized,vt=Q.itemSize,It=e.get(Q);if(It===void 0)continue;let Ct=It.buffer,Bt=It.type,Zt=It.bytesPerElement,kt=n.isWebGL2===!0&&(Bt===i.INT||Bt===i.UNSIGNED_INT||Q.gpuType===up);if(Q.isInterleavedBufferAttribute){let Jt=Q.data,U=Jt.stride,Mt=Q.offset;if(Jt.isInstancedInterleavedBuffer){for(let ot=0;ot<Tt.locationSize;ot++)C(Tt.location+ot,Jt.meshPerAttribute);L.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=Jt.meshPerAttribute*Jt.count)}else for(let ot=0;ot<Tt.locationSize;ot++)y(Tt.location+ot);i.bindBuffer(i.ARRAY_BUFFER,Ct);for(let ot=0;ot<Tt.locationSize;ot++)P(Tt.location+ot,vt/Tt.locationSize,Bt,rt,U*Zt,(Mt+vt/Tt.locationSize*ot)*Zt,kt)}else{if(Q.isInstancedBufferAttribute){for(let Jt=0;Jt<Tt.locationSize;Jt++)C(Tt.location+Jt,Q.meshPerAttribute);L.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Jt=0;Jt<Tt.locationSize;Jt++)y(Tt.location+Jt);i.bindBuffer(i.ARRAY_BUFFER,Ct);for(let Jt=0;Jt<Tt.locationSize;Jt++)P(Tt.location+Jt,vt/Tt.locationSize,Bt,rt,vt*Zt,vt/Tt.locationSize*Jt*Zt,kt)}}else if(ht!==void 0){let rt=ht[ut];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(Tt.location,rt);break;case 3:i.vertexAttrib3fv(Tt.location,rt);break;case 4:i.vertexAttrib4fv(Tt.location,rt);break;default:i.vertexAttrib1fv(Tt.location,rt)}}}}A()}function M(){J();for(let L in a){let F=a[L];for(let X in F){let j=F[X];for(let W in j)x(j[W].object),delete j[W];delete F[X]}delete a[L]}}function E(L){if(a[L.id]===void 0)return;let F=a[L.id];for(let X in F){let j=F[X];for(let W in j)x(j[W].object),delete j[W];delete F[X]}delete a[L.id]}function z(L){for(let F in a){let X=a[F];if(X[L.id]===void 0)continue;let j=X[L.id];for(let W in j)x(j[W].object),delete j[W];delete X[L.id]}}function J(){$(),h=!0,c!==l&&(c=l,f(c.object))}function $(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:J,resetDefaultState:$,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfProgram:z,initAttributes:v,enableAttribute:y,disableUnusedAttributes:A}}function _v(i,t,e,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,d){i.drawArrays(r,h,d),e.update(d,r,1)}function l(h,d,u){if(u===0)return;let f,x;if(s)f=i,x="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[x](r,h,d,u),e.update(d,r,u)}function c(h,d,u){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<u;x++)this.render(h[x],d[x]);else{f.multiDrawArraysWEBGL(r,h,0,d,0,u);let x=0;for(let _=0;_<u;_++)x+=d[_];e.update(x,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function vv(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=u>0,y=o||t.has("OES_texture_float"),C=v&&y,A=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:u,maxTextureSize:f,maxCubemapSize:x,maxAttributes:_,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:w,vertexTextures:v,floatFragmentTextures:y,floatVertexTextures:C,maxSamples:A}}function yv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ai,a=new fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let x=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,v=w*4,y=p.clippingState||null;l.value=y,y=h(x,u,v,f);for(let C=0;C!==v;++C)y[C]=e[C];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,x){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,x!==!0||m===null){let p=f+_*4,w=u.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=f;v!==_;++v,y+=4)o.copy(d[v]).applyMatrix4(w,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function bv(i){let t=new WeakMap;function e(o,a){return a===rh?o.mapping=Or:a===ah&&(o.mapping=Fr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===rh||a===ah)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new mh(l.height/2);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var xh=class extends ul{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Pr=4,Tf=[.125,.215,.35,.446,.526,.582],Cs=20,$c=new xh,Af=new zt,Zc=null,jc=0,Jc=0,As=(1+Math.sqrt(5))/2,Ar=1/As,Rf=[new D(1,1,1),new D(-1,1,1),new D(1,1,-1),new D(-1,1,-1),new D(0,As,Ar),new D(0,As,-Ar),new D(Ar,0,As),new D(-Ar,0,As),new D(As,Ar,0),new D(-As,Ar,0)],pl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Zc=this._renderer.getRenderTarget(),jc=this._renderer.getActiveCubeFace(),Jc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zc,jc,Jc),t.scissorTest=!1,zo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Or||t.mapping===Fr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zc=this._renderer.getRenderTarget(),jc=this._renderer.getActiveCubeFace(),Jc=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:Ra,format:li,colorSpace:Fi,depthBuffer:!1},s=Cf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mv(r)),this._blurMaterial=Sv(r,t,e)}return s}_compileMaterial(t){let e=new Ue(this._lodPlanes[0],t);this._renderer.compile(e,$c)}_sceneToCubeUV(t,e,n,s){let a=new Rn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Af),h.toneMapping=ss,h.autoClear=!1;let f=new Bi({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),x=new Ue(new ln,f),_=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(Af),_=!0);for(let p=0;p<6;p++){let w=p%3;w===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):w===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;zo(s,w*v,p>2?v:0,v,v),h.setRenderTarget(s),_&&h.render(x,a),h.render(t,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Or||t.mapping===Fr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ue(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;zo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,$c)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Rf[(s-1)%Rf.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Ue(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Cs-1),_=r/x,m=isFinite(r)?1+Math.floor(h*_):Cs;m>Cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Cs}`);let p=[],w=0;for(let P=0;P<Cs;++P){let Z=P/_,M=Math.exp(-Z*Z/2);p.push(M),P===0?w+=M:P<m&&(w+=2*M)}for(let P=0;P<p.length;P++)p[P]=p[P]/w;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=x,u.mipInt.value=v-n;let y=this._sizeLods[s],C=3*y*(s>v-Pr?s-v+Pr:0),A=4*(this._cubeSize-y);zo(e,C,A,3*y,2*y),l.setRenderTarget(e),l.render(d,$c)}};function Mv(i){let t=[],e=[],n=[],s=i,r=i-Pr+1+Tf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Pr?l=Tf[o-i+Pr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,x=6,_=3,m=2,p=1,w=new Float32Array(_*x*f),v=new Float32Array(m*x*f),y=new Float32Array(p*x*f);for(let A=0;A<f;A++){let P=A%3*2/3-1,Z=A>2?0:-1,M=[P,Z,0,P+2/3,Z,0,P+2/3,Z+1,0,P,Z,0,P+2/3,Z+1,0,P,Z+1,0];w.set(M,_*x*A),v.set(u,m*x*A);let E=[A,A,A,A,A,A];y.set(E,p*x*A)}let C=new pe;C.setAttribute("position",new ae(w,_)),C.setAttribute("uv",new ae(v,m)),C.setAttribute("faceIndex",new ae(y,p)),t.push(C),s>Pr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Cf(i,t,e){let n=new zi(i,t,e);return n.texture.mapping=Al,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function zo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Sv(i,t,e){let n=new Float32Array(Cs),s=new D(0,1,0);return new je({name:"SphericalGaussianBlur",defines:{n:Cs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tu(),fragmentShader:`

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
		`,blending:is,depthTest:!1,depthWrite:!1})}function Pf(){return new je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tu(),fragmentShader:`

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
		`,blending:is,depthTest:!1,depthWrite:!1})}function Lf(){return new je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:is,depthTest:!1,depthWrite:!1})}function tu(){return`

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
	`}function wv(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===rh||l===ah,h=l===Or||l===Fr;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=t.get(a);return e===null&&(e=new pl(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),t.set(a,d),d.texture}else{if(t.has(a))return t.get(a).texture;{let d=a.image;if(c&&d&&d.height>0||h&&d&&s(d)){e===null&&(e=new pl(i));let u=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,u),a.addEventListener("dispose",r),u.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Ev(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Tv(i,t,e,n){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let x in u.attributes)t.remove(u.attributes[x]);for(let x in u.morphAttributes){let _=u.morphAttributes[x];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let x in u)t.update(u[x],i.ARRAY_BUFFER);let f=d.morphAttributes;for(let x in f){let _=f[x];for(let m=0,p=_.length;m<p;m++)t.update(_[m],i.ARRAY_BUFFER)}}function c(d){let u=[],f=d.index,x=d.attributes.position,_=0;if(f!==null){let w=f.array;_=f.version;for(let v=0,y=w.length;v<y;v+=3){let C=w[v+0],A=w[v+1],P=w[v+2];u.push(C,A,A,P,P,C)}}else if(x!==void 0){let w=x.array;_=x.version;for(let v=0,y=w.length/3-1;v<y;v+=3){let C=v+0,A=v+1,P=v+2;u.push(C,A,A,P,P,C)}}else return;let m=new(yp(u)?hl:cl)(u,1);m.version=_;let p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Av(i,t,e,n){let s=n.isWebGL2,r;function o(f){r=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function h(f,x){i.drawElements(r,x,a,f*l),e.update(x,r,1)}function d(f,x,_){if(_===0)return;let m,p;if(s)m=i,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,x,a,f*l,_),e.update(x,r,_)}function u(f,x,_){if(_===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<_;p++)this.render(f[p]/l,x[p]);else{m.multiDrawElementsWEBGL(r,x,0,a,f,0,_);let p=0;for(let w=0;w<_;w++)p+=x[w];e.update(p,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=d,this.renderMultiDraw=u}function Rv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Cv(i,t){return i[0]-t[0]}function Pv(i,t){return Math.abs(t[1])-Math.abs(i[1])}function Lv(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new Ce,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,d){let u=c.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=f!==void 0?f.length:0,_=r.get(h);if(_===void 0||_.count!==x){let L=function(){J.dispose(),r.delete(h),h.removeEventListener("dispose",L)};_!==void 0&&_.texture.dispose();let w=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,C=h.morphAttributes.position||[],A=h.morphAttributes.normal||[],P=h.morphAttributes.color||[],Z=0;w===!0&&(Z=1),v===!0&&(Z=2),y===!0&&(Z=3);let M=h.attributes.position.count*Z,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let z=new Float32Array(M*E*4*x),J=new al(z,M,E,x);J.type=ns,J.needsUpdate=!0;let $=Z*4;for(let F=0;F<x;F++){let X=C[F],j=A[F],W=P[F],G=M*E*4*F;for(let ht=0;ht<X.count;ht++){let ut=ht*$;w===!0&&(o.fromBufferAttribute(X,ht),z[G+ut+0]=o.x,z[G+ut+1]=o.y,z[G+ut+2]=o.z,z[G+ut+3]=0),v===!0&&(o.fromBufferAttribute(j,ht),z[G+ut+4]=o.x,z[G+ut+5]=o.y,z[G+ut+6]=o.z,z[G+ut+7]=0),y===!0&&(o.fromBufferAttribute(W,ht),z[G+ut+8]=o.x,z[G+ut+9]=o.y,z[G+ut+10]=o.z,z[G+ut+11]=W.itemSize===4?o.w:1)}}_={count:x,texture:J,size:new ft(M,E)},r.set(h,_),h.addEventListener("dispose",L)}let m=0;for(let w=0;w<u.length;w++)m+=u[w];let p=h.morphTargetsRelative?1:1-m;d.getUniforms().setValue(i,"morphTargetBaseInfluence",p),d.getUniforms().setValue(i,"morphTargetInfluences",u),d.getUniforms().setValue(i,"morphTargetsTexture",_.texture,e),d.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}else{let f=u===void 0?0:u.length,x=n[h.id];if(x===void 0||x.length!==f){x=[];for(let v=0;v<f;v++)x[v]=[v,0];n[h.id]=x}for(let v=0;v<f;v++){let y=x[v];y[0]=v,y[1]=u[v]}x.sort(Pv);for(let v=0;v<8;v++)v<f&&x[v][1]?(a[v][0]=x[v][0],a[v][1]=x[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(Cv);let _=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let v=0;v<8;v++){let y=a[v],C=y[0],A=y[1];C!==Number.MAX_SAFE_INTEGER&&A?(_&&h.getAttribute("morphTarget"+v)!==_[C]&&h.setAttribute("morphTarget"+v,_[C]),m&&h.getAttribute("morphNormal"+v)!==m[C]&&h.setAttribute("morphNormal"+v,m[C]),s[v]=A,p+=A):(_&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),m&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}let w=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(i,"morphTargetBaseInfluence",w),d.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function Iv(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var ml=class extends Bn{constructor(t,e,n,s,r,o,a,l,c,h){if(h=h!==void 0?h:Ls,h!==Ls&&h!==zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ls&&(n=es),n===void 0&&h===zr&&(n=Ps),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:hn,this.minFilter=l!==void 0?l:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},wp=new Bn,Ep=new ml(1,1);Ep.compareFunction=vp;var Tp=new al,Ap=new fh,Rp=new dl,If=[],Df=[],Uf=new Float32Array(16),Nf=new Float32Array(9),Of=new Float32Array(4);function Vr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=If[s];if(r===void 0&&(r=new Float32Array(s),If[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ll(i,t){let e=Df[t];e===void 0&&(e=new Int32Array(t),Df[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Dv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),rn(e,t)}}function Nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),rn(e,t)}}function Ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),rn(e,t)}}function Fv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Of.set(n),i.uniformMatrix2fv(this.addr,!1,Of),rn(e,n)}}function zv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Nf.set(n),i.uniformMatrix3fv(this.addr,!1,Nf),rn(e,n)}}function Bv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Uf.set(n),i.uniformMatrix4fv(this.addr,!1,Uf),rn(e,n)}}function kv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Hv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),rn(e,t)}}function Gv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),rn(e,t)}}function Vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),rn(e,t)}}function Wv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Xv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),rn(e,t)}}function qv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),rn(e,t)}}function Yv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),rn(e,t)}}function $v(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Ep:wp;e.setTexture2D(t||r,s)}function Zv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ap,s)}function jv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Rp,s)}function Jv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Tp,s)}function Kv(i){switch(i){case 5126:return Dv;case 35664:return Uv;case 35665:return Nv;case 35666:return Ov;case 35674:return Fv;case 35675:return zv;case 35676:return Bv;case 5124:case 35670:return kv;case 35667:case 35671:return Hv;case 35668:case 35672:return Gv;case 35669:case 35673:return Vv;case 5125:return Wv;case 36294:return Xv;case 36295:return qv;case 36296:return Yv;case 35678:case 36198:case 36298:case 36306:case 35682:return $v;case 35679:case 36299:case 36307:return Zv;case 35680:case 36300:case 36308:case 36293:return jv;case 36289:case 36303:case 36311:case 36292:return Jv}}function Qv(i,t){i.uniform1fv(this.addr,t)}function ty(i,t){let e=Vr(t,this.size,2);i.uniform2fv(this.addr,e)}function ey(i,t){let e=Vr(t,this.size,3);i.uniform3fv(this.addr,e)}function ny(i,t){let e=Vr(t,this.size,4);i.uniform4fv(this.addr,e)}function iy(i,t){let e=Vr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function sy(i,t){let e=Vr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ry(i,t){let e=Vr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ay(i,t){i.uniform1iv(this.addr,t)}function oy(i,t){i.uniform2iv(this.addr,t)}function ly(i,t){i.uniform3iv(this.addr,t)}function cy(i,t){i.uniform4iv(this.addr,t)}function hy(i,t){i.uniform1uiv(this.addr,t)}function uy(i,t){i.uniform2uiv(this.addr,t)}function dy(i,t){i.uniform3uiv(this.addr,t)}function fy(i,t){i.uniform4uiv(this.addr,t)}function py(i,t,e){let n=this.cache,s=t.length,r=Ll(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||wp,r[o])}function my(i,t,e){let n=this.cache,s=t.length,r=Ll(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ap,r[o])}function gy(i,t,e){let n=this.cache,s=t.length,r=Ll(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Rp,r[o])}function xy(i,t,e){let n=this.cache,s=t.length,r=Ll(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Tp,r[o])}function _y(i){switch(i){case 5126:return Qv;case 35664:return ty;case 35665:return ey;case 35666:return ny;case 35674:return iy;case 35675:return sy;case 35676:return ry;case 5124:case 35670:return ay;case 35667:case 35671:return oy;case 35668:case 35672:return ly;case 35669:case 35673:return cy;case 5125:return hy;case 36294:return uy;case 36295:return dy;case 36296:return fy;case 35678:case 36198:case 36298:case 36306:case 35682:return py;case 35679:case 36299:case 36307:return my;case 35680:case 36300:case 36308:case 36293:return gy;case 36289:case 36303:case 36311:case 36292:return xy}}var _h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Kv(e.type)}},vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_y(e.type)}},yh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Kc=/(\w+)(\])?(\[|\.)?/g;function Ff(i,t){i.seq.push(t),i.map[t.id]=t}function vy(i,t,e){let n=i.name,s=n.length;for(Kc.lastIndex=0;;){let r=Kc.exec(n),o=Kc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ff(e,c===void 0?new _h(a,i,t):new vh(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new yh(a),Ff(e,d)),e=d}}}var Nr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);vy(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function zf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var yy=37297,by=0;function My(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Sy(i){let t=Ae.getPrimaries(Ae.workingColorSpace),e=Ae.getPrimaries(i),n;switch(t===e?n="":t===tl&&e===Qo?n="LinearDisplayP3ToLinearSRGB":t===Qo&&e===tl&&(n="LinearSRGBToLinearDisplayP3"),i){case Fi:case Rl:return[n,"LinearTransferOETF"];case Qe:case Kh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Bf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+My(i.getShaderSource(t),o)}else return s}function wy(i,t){let e=Sy(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Ey(i,t){let e;switch(t){case L0:e="Linear";break;case I0:e="Reinhard";break;case D0:e="OptimizedCineon";break;case U0:e="ACESFilmic";break;case O0:e="AgX";break;case N0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Ty(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Lr).join(`
`)}function Ay(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Lr).join(`
`)}function Ry(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Cy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Lr(i){return i!==""}function kf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Py=/^[ \t]*#include +<([\w\d./]+)>/gm;function bh(i){return i.replace(Py,Iy)}var Ly=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Iy(i,t){let e=ce[t];if(e===void 0){let n=Ly.get(t);if(n!==void 0)e=ce[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return bh(e)}var Dy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gf(i){return i.replace(Dy,Uy)}function Uy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vf(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Ny(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===lp?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===r0?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ni&&(t="SHADOWMAP_TYPE_VSM"),t}function Oy(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Or:case Fr:t="ENVMAP_TYPE_CUBE";break;case Al:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Fy(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Fr:t="ENVMAP_MODE_REFRACTION";break}return t}function zy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case cp:t="ENVMAP_BLENDING_MULTIPLY";break;case C0:t="ENVMAP_BLENDING_MIX";break;case P0:t="ENVMAP_BLENDING_ADD";break}return t}function By(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function ky(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ny(e),c=Oy(e),h=Fy(e),d=zy(e),u=By(e),f=e.isWebGL2?"":Ty(e),x=Ay(e),_=Ry(r),m=s.createProgram(),p,w,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Lr).join(`
`),p.length>0&&(p+=`
`),w=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Lr).join(`
`),w.length>0&&(w+=`
`)):(p=[Vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),w=[f,Vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ss?"#define TONE_MAPPING":"",e.toneMapping!==ss?ce.tonemapping_pars_fragment:"",e.toneMapping!==ss?Ey("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,wy("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Lr).join(`
`)),o=bh(o),o=kf(o,e),o=Hf(o,e),a=bh(a),a=kf(a,e),a=Hf(a,e),o=Gf(o),a=Gf(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,w=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===lf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+w);let y=v+p+o,C=v+w+a,A=zf(s,s.VERTEX_SHADER,y),P=zf(s,s.FRAGMENT_SHADER,C);s.attachShader(m,A),s.attachShader(m,P),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function Z(J){if(i.debug.checkShaderErrors){let $=s.getProgramInfoLog(m).trim(),L=s.getShaderInfoLog(A).trim(),F=s.getShaderInfoLog(P).trim(),X=!0,j=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,A,P);else{let W=Bf(s,A,"vertex"),G=Bf(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+$+`
`+W+`
`+G)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(L===""||F==="")&&(j=!1);j&&(J.diagnostics={runnable:X,programLog:$,vertexShader:{log:L,prefix:p},fragmentShader:{log:F,prefix:w}})}s.deleteShader(A),s.deleteShader(P),M=new Nr(s,m),E=Cy(s,m)}let M;this.getUniforms=function(){return M===void 0&&Z(this),M};let E;this.getAttributes=function(){return E===void 0&&Z(this),E};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(m,yy)),z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=by++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=P,this}var Hy=0,Mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Sh(t),e.set(t,n)),n}},Sh=class{constructor(t){this.id=Hy++,this.code=t,this.usedTimes=0}};function Gy(i,t,e,n,s,r,o){let a=new ll,l=new Mh,c=[],h=s.isWebGL2,d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return M===0?"uv":`uv${M}`}function m(M,E,z,J,$){let L=J.fog,F=$.geometry,X=M.isMeshStandardMaterial?J.environment:null,j=(M.isMeshStandardMaterial?e:t).get(M.envMap||X),W=j&&j.mapping===Al?j.image.height:null,G=x[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let ht=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ut=ht!==void 0?ht.length:0,Tt=0;F.morphAttributes.position!==void 0&&(Tt=1),F.morphAttributes.normal!==void 0&&(Tt=2),F.morphAttributes.color!==void 0&&(Tt=3);let Q,rt,vt,It;if(G){let an=Cn[G];Q=an.vertexShader,rt=an.fragmentShader}else Q=M.vertexShader,rt=M.fragmentShader,l.update(M),vt=l.getVertexShaderID(M),It=l.getFragmentShaderID(M);let Ct=i.getRenderTarget(),Bt=$.isInstancedMesh===!0,Zt=$.isBatchedMesh===!0,kt=!!M.map,Jt=!!M.matcap,U=!!j,Mt=!!M.aoMap,ot=!!M.lightMap,gt=!!M.bumpMap,lt=!!M.normalMap,Wt=!!M.displacementMap,Pt=!!M.emissiveMap,T=!!M.metalnessMap,b=!!M.roughnessMap,q=M.anisotropy>0,pt=M.clearcoat>0,mt=M.iridescence>0,dt=M.sheen>0,Ht=M.transmission>0,K=q&&!!M.anisotropyMap,at=pt&&!!M.clearcoatMap,yt=pt&&!!M.clearcoatNormalMap,Dt=pt&&!!M.clearcoatRoughnessMap,st=mt&&!!M.iridescenceMap,Yt=mt&&!!M.iridescenceThicknessMap,I=dt&&!!M.sheenColorMap,xt=dt&&!!M.sheenRoughnessMap,St=!!M.specularMap,_t=!!M.specularColorMap,Nt=!!M.specularIntensityMap,Gt=Ht&&!!M.transmissionMap,ne=Ht&&!!M.thicknessMap,qt=!!M.gradientMap,wt=!!M.alphaMap,N=M.alphaTest>0,At=!!M.alphaHash,Et=!!M.extensions,$t=!!F.attributes.uv1,Xt=!!F.attributes.uv2,ue=!!F.attributes.uv3,me=ss;return M.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(me=i.toneMapping),{isWebGL2:h,shaderID:G,shaderType:M.type,shaderName:M.name,vertexShader:Q,fragmentShader:rt,defines:M.defines,customVertexShaderID:vt,customFragmentShaderID:It,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Zt,instancing:Bt,instancingColor:Bt&&$.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:Ct===null?i.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:Fi,map:kt,matcap:Jt,envMap:U,envMapMode:U&&j.mapping,envMapCubeUVHeight:W,aoMap:Mt,lightMap:ot,bumpMap:gt,normalMap:lt,displacementMap:u&&Wt,emissiveMap:Pt,normalMapObjectSpace:lt&&M.normalMapType===$0,normalMapTangentSpace:lt&&M.normalMapType===Y0,metalnessMap:T,roughnessMap:b,anisotropy:q,anisotropyMap:K,clearcoat:pt,clearcoatMap:at,clearcoatNormalMap:yt,clearcoatRoughnessMap:Dt,iridescence:mt,iridescenceMap:st,iridescenceThicknessMap:Yt,sheen:dt,sheenColorMap:I,sheenRoughnessMap:xt,specularMap:St,specularColorMap:_t,specularIntensityMap:Nt,transmission:Ht,transmissionMap:Gt,thicknessMap:ne,gradientMap:qt,opaque:M.transparent===!1&&M.blending===Dr,alphaMap:wt,alphaTest:N,alphaHash:At,combine:M.combine,mapUv:kt&&_(M.map.channel),aoMapUv:Mt&&_(M.aoMap.channel),lightMapUv:ot&&_(M.lightMap.channel),bumpMapUv:gt&&_(M.bumpMap.channel),normalMapUv:lt&&_(M.normalMap.channel),displacementMapUv:Wt&&_(M.displacementMap.channel),emissiveMapUv:Pt&&_(M.emissiveMap.channel),metalnessMapUv:T&&_(M.metalnessMap.channel),roughnessMapUv:b&&_(M.roughnessMap.channel),anisotropyMapUv:K&&_(M.anisotropyMap.channel),clearcoatMapUv:at&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:yt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:I&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:xt&&_(M.sheenRoughnessMap.channel),specularMapUv:St&&_(M.specularMap.channel),specularColorMapUv:_t&&_(M.specularColorMap.channel),specularIntensityMapUv:Nt&&_(M.specularIntensityMap.channel),transmissionMapUv:Gt&&_(M.transmissionMap.channel),thicknessMapUv:ne&&_(M.thicknessMap.channel),alphaMapUv:wt&&_(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(lt||q),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,vertexUv1s:$t,vertexUv2s:Xt,vertexUv3s:ue,pointsUvs:$.isPoints===!0&&!!F.attributes.uv&&(kt||wt),fog:!!L,useFog:M.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:$.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:Tt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,useLegacyLights:i._useLegacyLights,decodeVideoTexture:kt&&M.map.isVideoTexture===!0&&Ae.getTransfer(M.map.colorSpace)===De,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Pn,flipSided:M.side===un,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:Et&&M.extensions.derivatives===!0,extensionFragDepth:Et&&M.extensions.fragDepth===!0,extensionDrawBuffers:Et&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:Et&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Et&&M.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function p(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let z in M.defines)E.push(z),E.push(M.defines[z]);return M.isRawShaderMaterial===!1&&(w(E,M),v(E,M),E.push(i.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function w(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function v(M,E){a.disableAll(),E.isWebGL2&&a.enable(0),E.supportsVertexTextures&&a.enable(1),E.instancing&&a.enable(2),E.instancingColor&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),M.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.useLegacyLights&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function y(M){let E=x[M.type],z;if(E){let J=Cn[E];z=Pl.clone(J.uniforms)}else z=M.uniforms;return z}function C(M,E){let z;for(let J=0,$=c.length;J<$;J++){let L=c[J];if(L.cacheKey===E){z=L,++z.usedTimes;break}}return z===void 0&&(z=new ky(i,E,M,r),c.push(z)),z}function A(M){if(--M.usedTimes===0){let E=c.indexOf(M);c[E]=c[c.length-1],c.pop(),M.destroy()}}function P(M){l.remove(M)}function Z(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:C,releaseProgram:A,releaseShaderCache:P,programs:c,dispose:Z}}function Vy(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function Wy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Wf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Xf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,f,x,_,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:x,renderOrder:d.renderOrder,z:_,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=x,p.renderOrder=d.renderOrder,p.z=_,p.group=m),t++,p}function a(d,u,f,x,_,m){let p=o(d,u,f,x,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,u,f,x,_,m){let p=o(d,u,f,x,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||Wy),n.length>1&&n.sort(u||Wf),s.length>1&&s.sort(u||Wf)}function h(){for(let d=t,u=i.length;d<u;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Xy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Xf,i.set(n,[o])):s>=r.length?(o=new Xf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function qy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new zt};break;case"SpotLight":e={position:new D,direction:new D,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function Yy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var $y=0;function Zy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function jy(i,t){let e=new qy,n=Yy(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new D);let r=new D,o=new Pe,a=new Pe;function l(h,d){let u=0,f=0,x=0;for(let J=0;J<9;J++)s.probe[J].set(0,0,0);let _=0,m=0,p=0,w=0,v=0,y=0,C=0,A=0,P=0,Z=0,M=0;h.sort(Zy);let E=d===!0?Math.PI:1;for(let J=0,$=h.length;J<$;J++){let L=h[J],F=L.color,X=L.intensity,j=L.distance,W=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=F.r*X*E,f+=F.g*X*E,x+=F.b*X*E;else if(L.isLightProbe){for(let G=0;G<9;G++)s.probe[G].addScaledVector(L.sh.coefficients[G],X);M++}else if(L.isDirectionalLight){let G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity*E),L.castShadow){let ht=L.shadow,ut=n.get(L);ut.shadowBias=ht.bias,ut.shadowNormalBias=ht.normalBias,ut.shadowRadius=ht.radius,ut.shadowMapSize=ht.mapSize,s.directionalShadow[_]=ut,s.directionalShadowMap[_]=W,s.directionalShadowMatrix[_]=L.shadow.matrix,y++}s.directional[_]=G,_++}else if(L.isSpotLight){let G=e.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(F).multiplyScalar(X*E),G.distance=j,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,s.spot[p]=G;let ht=L.shadow;if(L.map&&(s.spotLightMap[P]=L.map,P++,ht.updateMatrices(L),L.castShadow&&Z++),s.spotLightMatrix[p]=ht.matrix,L.castShadow){let ut=n.get(L);ut.shadowBias=ht.bias,ut.shadowNormalBias=ht.normalBias,ut.shadowRadius=ht.radius,ut.shadowMapSize=ht.mapSize,s.spotShadow[p]=ut,s.spotShadowMap[p]=W,A++}p++}else if(L.isRectAreaLight){let G=e.get(L);G.color.copy(F).multiplyScalar(X),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),s.rectArea[w]=G,w++}else if(L.isPointLight){let G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity*E),G.distance=L.distance,G.decay=L.decay,L.castShadow){let ht=L.shadow,ut=n.get(L);ut.shadowBias=ht.bias,ut.shadowNormalBias=ht.normalBias,ut.shadowRadius=ht.radius,ut.shadowMapSize=ht.mapSize,ut.shadowCameraNear=ht.camera.near,ut.shadowCameraFar=ht.camera.far,s.pointShadow[m]=ut,s.pointShadowMap[m]=W,s.pointShadowMatrix[m]=L.shadow.matrix,C++}s.point[m]=G,m++}else if(L.isHemisphereLight){let G=e.get(L);G.skyColor.copy(L.color).multiplyScalar(X*E),G.groundColor.copy(L.groundColor).multiplyScalar(X*E),s.hemi[v]=G,v++}}w>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Rt.LTC_FLOAT_1,s.rectAreaLTC2=Rt.LTC_FLOAT_2):(s.rectAreaLTC1=Rt.LTC_HALF_1,s.rectAreaLTC2=Rt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Rt.LTC_FLOAT_1,s.rectAreaLTC2=Rt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Rt.LTC_HALF_1,s.rectAreaLTC2=Rt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=u,s.ambient[1]=f,s.ambient[2]=x;let z=s.hash;(z.directionalLength!==_||z.pointLength!==m||z.spotLength!==p||z.rectAreaLength!==w||z.hemiLength!==v||z.numDirectionalShadows!==y||z.numPointShadows!==C||z.numSpotShadows!==A||z.numSpotMaps!==P||z.numLightProbes!==M)&&(s.directional.length=_,s.spot.length=p,s.rectArea.length=w,s.point.length=m,s.hemi.length=v,s.directionalShadow.length=y,s.directionalShadowMap.length=y,s.pointShadow.length=C,s.pointShadowMap.length=C,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=y,s.pointShadowMatrix.length=C,s.spotLightMatrix.length=A+P-Z,s.spotLightMap.length=P,s.numSpotLightShadowsWithMaps=Z,s.numLightProbes=M,z.directionalLength=_,z.pointLength=m,z.spotLength=p,z.rectAreaLength=w,z.hemiLength=v,z.numDirectionalShadows=y,z.numPointShadows=C,z.numSpotShadows=A,z.numSpotMaps=P,z.numLightProbes=M,s.version=$y++)}function c(h,d){let u=0,f=0,x=0,_=0,m=0,p=d.matrixWorldInverse;for(let w=0,v=h.length;w<v;w++){let y=h[w];if(y.isDirectionalLight){let C=s.directional[u];C.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(p),u++}else if(y.isSpotLight){let C=s.spot[x];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(p),C.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(p),x++}else if(y.isRectAreaLight){let C=s.rectArea[_];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(p),a.identity(),o.copy(y.matrixWorld),o.premultiply(p),a.extractRotation(o),C.halfWidth.set(y.width*.5,0,0),C.halfHeight.set(0,y.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let C=s.point[f];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let C=s.hemi[m];C.direction.setFromMatrixPosition(y.matrixWorld),C.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:s}}function qf(i,t){let e=new jy(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(d){n.push(d)}function a(d){s.push(d)}function l(d){e.setup(n,d)}function c(d){e.setupView(n,d)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Jy(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),l;return a===void 0?(l=new qf(i,t),e.set(r,[l])):o>=a.length?(l=new qf(i,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:n,dispose:s}}var wh=class extends os{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=X0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Eh=class extends os{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ky=`void main() {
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
}`;function tb(i,t,e){let n=new fl,s=new ft,r=new ft,o=new Ce,a=new wh({depthPacking:q0}),l=new Eh,c={},h=e.maxTextureSize,d={[as]:un,[un]:as,[Pn]:Pn},u=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:Ky,fragmentShader:Qy}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let x=new pe;x.setAttribute("position",new ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ue(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lp;let p=this.type;this.render=function(A,P,Z){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=i.getRenderTarget(),E=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),J=i.state;J.setBlending(is),J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let $=p!==Ni&&this.type===Ni,L=p===Ni&&this.type!==Ni;for(let F=0,X=A.length;F<X;F++){let j=A[F],W=j.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let G=W.getFrameExtents();if(s.multiply(G),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,W.mapSize.y=r.y)),W.map===null||$===!0||L===!0){let ut=this.type!==Ni?{minFilter:hn,magFilter:hn}:{};W.map!==null&&W.map.dispose(),W.map=new zi(s.x,s.y,ut),W.map.texture.name=j.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let ht=W.getViewportCount();for(let ut=0;ut<ht;ut++){let Tt=W.getViewport(ut);o.set(r.x*Tt.x,r.y*Tt.y,r.x*Tt.z,r.y*Tt.w),J.viewport(o),W.updateMatrices(j,ut),n=W.getFrustum(),y(P,Z,W.camera,j,this.type)}W.isPointLightShadow!==!0&&this.type===Ni&&w(W,Z),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,E,z)};function w(A,P){let Z=t.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new zi(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(P,null,Z,u,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(P,null,Z,f,_,null)}function v(A,P,Z,M){let E=null,z=Z.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(z!==void 0)E=z;else if(E=Z.isPointLight===!0?l:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let J=E.uuid,$=P.uuid,L=c[J];L===void 0&&(L={},c[J]=L);let F=L[$];F===void 0&&(F=E.clone(),L[$]=F,P.addEventListener("dispose",C)),E=F}if(E.visible=P.visible,E.wireframe=P.wireframe,M===Ni?E.side=P.shadowSide!==null?P.shadowSide:P.side:E.side=P.shadowSide!==null?P.shadowSide:d[P.side],E.alphaMap=P.alphaMap,E.alphaTest=P.alphaTest,E.map=P.map,E.clipShadows=P.clipShadows,E.clippingPlanes=P.clippingPlanes,E.clipIntersection=P.clipIntersection,E.displacementMap=P.displacementMap,E.displacementScale=P.displacementScale,E.displacementBias=P.displacementBias,E.wireframeLinewidth=P.wireframeLinewidth,E.linewidth=P.linewidth,Z.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let J=i.properties.get(E);J.light=Z}return E}function y(A,P,Z,M,E){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&E===Ni)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld);let $=t.update(A),L=A.material;if(Array.isArray(L)){let F=$.groups;for(let X=0,j=F.length;X<j;X++){let W=F[X],G=L[W.materialIndex];if(G&&G.visible){let ht=v(A,G,M,E);A.onBeforeShadow(i,A,P,Z,$,ht,W),i.renderBufferDirect(Z,null,$,ht,A,W),A.onAfterShadow(i,A,P,Z,$,ht,W)}}}else if(L.visible){let F=v(A,L,M,E);A.onBeforeShadow(i,A,P,Z,$,F,null),i.renderBufferDirect(Z,null,$,F,A,null),A.onAfterShadow(i,A,P,Z,$,F,null)}}let J=A.children;for(let $=0,L=J.length;$<L;$++)y(J[$],P,Z,M,E)}function C(A){A.target.removeEventListener("dispose",C);for(let Z in c){let M=c[Z],E=A.target.uuid;E in M&&(M[E].dispose(),delete M[E])}}}function eb(i,t,e){let n=e.isWebGL2;function s(){let N=!1,At=new Ce,Et=null,$t=new Ce(0,0,0,0);return{setMask:function(Xt){Et!==Xt&&!N&&(i.colorMask(Xt,Xt,Xt,Xt),Et=Xt)},setLocked:function(Xt){N=Xt},setClear:function(Xt,ue,me,Ye,an){an===!0&&(Xt*=Ye,ue*=Ye,me*=Ye),At.set(Xt,ue,me,Ye),$t.equals(At)===!1&&(i.clearColor(Xt,ue,me,Ye),$t.copy(At))},reset:function(){N=!1,Et=null,$t.set(-1,0,0,0)}}}function r(){let N=!1,At=null,Et=null,$t=null;return{setTest:function(Xt){Xt?Zt(i.DEPTH_TEST):kt(i.DEPTH_TEST)},setMask:function(Xt){At!==Xt&&!N&&(i.depthMask(Xt),At=Xt)},setFunc:function(Xt){if(Et!==Xt){switch(Xt){case M0:i.depthFunc(i.NEVER);break;case S0:i.depthFunc(i.ALWAYS);break;case w0:i.depthFunc(i.LESS);break;case Zo:i.depthFunc(i.LEQUAL);break;case E0:i.depthFunc(i.EQUAL);break;case T0:i.depthFunc(i.GEQUAL);break;case A0:i.depthFunc(i.GREATER);break;case R0:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=Xt}},setLocked:function(Xt){N=Xt},setClear:function(Xt){$t!==Xt&&(i.clearDepth(Xt),$t=Xt)},reset:function(){N=!1,At=null,Et=null,$t=null}}}function o(){let N=!1,At=null,Et=null,$t=null,Xt=null,ue=null,me=null,Ye=null,an=null;return{setTest:function(Me){N||(Me?Zt(i.STENCIL_TEST):kt(i.STENCIL_TEST))},setMask:function(Me){At!==Me&&!N&&(i.stencilMask(Me),At=Me)},setFunc:function(Me,en,Nn){(Et!==Me||$t!==en||Xt!==Nn)&&(i.stencilFunc(Me,en,Nn),Et=Me,$t=en,Xt=Nn)},setOp:function(Me,en,Nn){(ue!==Me||me!==en||Ye!==Nn)&&(i.stencilOp(Me,en,Nn),ue=Me,me=en,Ye=Nn)},setLocked:function(Me){N=Me},setClear:function(Me){an!==Me&&(i.clearStencil(Me),an=Me)},reset:function(){N=!1,At=null,Et=null,$t=null,Xt=null,ue=null,me=null,Ye=null,an=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,d=new WeakMap,u={},f={},x=new WeakMap,_=[],m=null,p=!1,w=null,v=null,y=null,C=null,A=null,P=null,Z=null,M=new zt(0,0,0),E=0,z=!1,J=null,$=null,L=null,F=null,X=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,G=0,ht=i.getParameter(i.VERSION);ht.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(ht)[1]),W=G>=1):ht.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(ht)[1]),W=G>=2);let ut=null,Tt={},Q=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),vt=new Ce().fromArray(Q),It=new Ce().fromArray(rt);function Ct(N,At,Et,$t){let Xt=new Uint8Array(4),ue=i.createTexture();i.bindTexture(N,ue),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let me=0;me<Et;me++)n&&(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)?i.texImage3D(At,0,i.RGBA,1,1,$t,0,i.RGBA,i.UNSIGNED_BYTE,Xt):i.texImage2D(At+me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Xt);return ue}let Bt={};Bt[i.TEXTURE_2D]=Ct(i.TEXTURE_2D,i.TEXTURE_2D,1),Bt[i.TEXTURE_CUBE_MAP]=Ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Bt[i.TEXTURE_2D_ARRAY]=Ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Bt[i.TEXTURE_3D]=Ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Zt(i.DEPTH_TEST),l.setFunc(Zo),Pt(!1),T(Td),Zt(i.CULL_FACE),lt(is);function Zt(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function kt(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function Jt(N,At){return f[N]!==At?(i.bindFramebuffer(N,At),f[N]=At,n&&(N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=At),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=At)),!0):!1}function U(N,At){let Et=_,$t=!1;if(N)if(Et=x.get(At),Et===void 0&&(Et=[],x.set(At,Et)),N.isWebGLMultipleRenderTargets){let Xt=N.texture;if(Et.length!==Xt.length||Et[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,me=Xt.length;ue<me;ue++)Et[ue]=i.COLOR_ATTACHMENT0+ue;Et.length=Xt.length,$t=!0}}else Et[0]!==i.COLOR_ATTACHMENT0&&(Et[0]=i.COLOR_ATTACHMENT0,$t=!0);else Et[0]!==i.BACK&&(Et[0]=i.BACK,$t=!0);$t&&(e.isWebGL2?i.drawBuffers(Et):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Et))}function Mt(N){return m!==N?(i.useProgram(N),m=N,!0):!1}let ot={[Rs]:i.FUNC_ADD,[o0]:i.FUNC_SUBTRACT,[l0]:i.FUNC_REVERSE_SUBTRACT};if(n)ot[Cd]=i.MIN,ot[Pd]=i.MAX;else{let N=t.get("EXT_blend_minmax");N!==null&&(ot[Cd]=N.MIN_EXT,ot[Pd]=N.MAX_EXT)}let gt={[c0]:i.ZERO,[h0]:i.ONE,[u0]:i.SRC_COLOR,[ih]:i.SRC_ALPHA,[x0]:i.SRC_ALPHA_SATURATE,[m0]:i.DST_COLOR,[f0]:i.DST_ALPHA,[d0]:i.ONE_MINUS_SRC_COLOR,[sh]:i.ONE_MINUS_SRC_ALPHA,[g0]:i.ONE_MINUS_DST_COLOR,[p0]:i.ONE_MINUS_DST_ALPHA,[_0]:i.CONSTANT_COLOR,[v0]:i.ONE_MINUS_CONSTANT_COLOR,[y0]:i.CONSTANT_ALPHA,[b0]:i.ONE_MINUS_CONSTANT_ALPHA};function lt(N,At,Et,$t,Xt,ue,me,Ye,an,Me){if(N===is){p===!0&&(kt(i.BLEND),p=!1);return}if(p===!1&&(Zt(i.BLEND),p=!0),N!==a0){if(N!==w||Me!==z){if((v!==Rs||A!==Rs)&&(i.blendEquation(i.FUNC_ADD),v=Rs,A=Rs),Me)switch(N){case Dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $o:i.blendFunc(i.ONE,i.ONE);break;case Ad:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $o:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ad:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,C=null,P=null,Z=null,M.set(0,0,0),E=0,w=N,z=Me}return}Xt=Xt||At,ue=ue||Et,me=me||$t,(At!==v||Xt!==A)&&(i.blendEquationSeparate(ot[At],ot[Xt]),v=At,A=Xt),(Et!==y||$t!==C||ue!==P||me!==Z)&&(i.blendFuncSeparate(gt[Et],gt[$t],gt[ue],gt[me]),y=Et,C=$t,P=ue,Z=me),(Ye.equals(M)===!1||an!==E)&&(i.blendColor(Ye.r,Ye.g,Ye.b,an),M.copy(Ye),E=an),w=N,z=!1}function Wt(N,At){N.side===Pn?kt(i.CULL_FACE):Zt(i.CULL_FACE);let Et=N.side===un;At&&(Et=!Et),Pt(Et),N.blending===Dr&&N.transparent===!1?lt(is):lt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),l.setFunc(N.depthFunc),l.setTest(N.depthTest),l.setMask(N.depthWrite),a.setMask(N.colorWrite);let $t=N.stencilWrite;c.setTest($t),$t&&(c.setMask(N.stencilWriteMask),c.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),c.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),q(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Zt(i.SAMPLE_ALPHA_TO_COVERAGE):kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(N){J!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),J=N)}function T(N){N!==i0?(Zt(i.CULL_FACE),N!==$&&(N===Td?i.cullFace(i.BACK):N===s0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):kt(i.CULL_FACE),$=N}function b(N){N!==L&&(W&&i.lineWidth(N),L=N)}function q(N,At,Et){N?(Zt(i.POLYGON_OFFSET_FILL),(F!==At||X!==Et)&&(i.polygonOffset(At,Et),F=At,X=Et)):kt(i.POLYGON_OFFSET_FILL)}function pt(N){N?Zt(i.SCISSOR_TEST):kt(i.SCISSOR_TEST)}function mt(N){N===void 0&&(N=i.TEXTURE0+j-1),ut!==N&&(i.activeTexture(N),ut=N)}function dt(N,At,Et){Et===void 0&&(ut===null?Et=i.TEXTURE0+j-1:Et=ut);let $t=Tt[Et];$t===void 0&&($t={type:void 0,texture:void 0},Tt[Et]=$t),($t.type!==N||$t.texture!==At)&&(ut!==Et&&(i.activeTexture(Et),ut=Et),i.bindTexture(N,At||Bt[N]),$t.type=N,$t.texture=At)}function Ht(){let N=Tt[ut];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function at(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function yt(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Yt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function I(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xt(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function St(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _t(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Nt(N){vt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),vt.copy(N))}function Gt(N){It.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),It.copy(N))}function ne(N,At){let Et=d.get(At);Et===void 0&&(Et=new WeakMap,d.set(At,Et));let $t=Et.get(N);$t===void 0&&($t=i.getUniformBlockIndex(At,N.name),Et.set(N,$t))}function qt(N,At){let $t=d.get(At).get(N);h.get(At)!==$t&&(i.uniformBlockBinding(At,$t,N.__bindingPointIndex),h.set(At,$t))}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ut=null,Tt={},f={},x=new WeakMap,_=[],m=null,p=!1,w=null,v=null,y=null,C=null,A=null,P=null,Z=null,M=new zt(0,0,0),E=0,z=!1,J=null,$=null,L=null,F=null,X=null,vt.set(0,0,i.canvas.width,i.canvas.height),It.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Zt,disable:kt,bindFramebuffer:Jt,drawBuffers:U,useProgram:Mt,setBlending:lt,setMaterial:Wt,setFlipSided:Pt,setCullFace:T,setLineWidth:b,setPolygonOffset:q,setScissorTest:pt,activeTexture:mt,bindTexture:dt,unbindTexture:Ht,compressedTexImage2D:K,compressedTexImage3D:at,texImage2D:St,texImage3D:_t,updateUBOMapping:ne,uniformBlockBinding:qt,texStorage2D:I,texStorage3D:xt,texSubImage2D:yt,texSubImage3D:Dt,compressedTexSubImage2D:st,compressedTexSubImage3D:Yt,scissor:Nt,viewport:Gt,reset:wt}}function nb(i,t,e,n,s,r,o){let a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(T,b){return f?new OffscreenCanvas(T,b):il("canvas")}function _(T,b,q,pt){let mt=1;if((T.width>pt||T.height>pt)&&(mt=pt/Math.max(T.width,T.height)),mt<1||b===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){let dt=b?nl:Math.floor,Ht=dt(mt*T.width),K=dt(mt*T.height);d===void 0&&(d=x(Ht,K));let at=q?x(Ht,K):d;return at.width=Ht,at.height=K,at.getContext("2d").drawImage(T,0,0,Ht,K),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+Ht+"x"+K+")."),at}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function m(T){return uh(T.width)&&uh(T.height)}function p(T){return a?!1:T.wrapS!==oi||T.wrapT!==oi||T.minFilter!==hn&&T.minFilter!==Dn}function w(T,b){return T.generateMipmaps&&b&&T.minFilter!==hn&&T.minFilter!==Dn}function v(T){i.generateMipmap(T)}function y(T,b,q,pt,mt=!1){if(a===!1)return b;if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let dt=b;if(b===i.RED&&(q===i.FLOAT&&(dt=i.R32F),q===i.HALF_FLOAT&&(dt=i.R16F),q===i.UNSIGNED_BYTE&&(dt=i.R8)),b===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(dt=i.R8UI),q===i.UNSIGNED_SHORT&&(dt=i.R16UI),q===i.UNSIGNED_INT&&(dt=i.R32UI),q===i.BYTE&&(dt=i.R8I),q===i.SHORT&&(dt=i.R16I),q===i.INT&&(dt=i.R32I)),b===i.RG&&(q===i.FLOAT&&(dt=i.RG32F),q===i.HALF_FLOAT&&(dt=i.RG16F),q===i.UNSIGNED_BYTE&&(dt=i.RG8)),b===i.RGBA){let Ht=mt?Ko:Ae.getTransfer(pt);q===i.FLOAT&&(dt=i.RGBA32F),q===i.HALF_FLOAT&&(dt=i.RGBA16F),q===i.UNSIGNED_BYTE&&(dt=Ht===De?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function C(T,b,q){return w(T,q)===!0||T.isFramebufferTexture&&T.minFilter!==hn&&T.minFilter!==Dn?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function A(T){return T===hn||T===Ld||T===wc?i.NEAREST:i.LINEAR}function P(T){let b=T.target;b.removeEventListener("dispose",P),M(b),b.isVideoTexture&&h.delete(b)}function Z(T){let b=T.target;b.removeEventListener("dispose",Z),z(b)}function M(T){let b=n.get(T);if(b.__webglInit===void 0)return;let q=T.source,pt=u.get(q);if(pt){let mt=pt[b.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&E(T),Object.keys(pt).length===0&&u.delete(q)}n.remove(T)}function E(T){let b=n.get(T);i.deleteTexture(b.__webglTexture);let q=T.source,pt=u.get(q);delete pt[b.__cacheKey],o.memory.textures--}function z(T){let b=T.texture,q=n.get(T),pt=n.get(b);if(pt.__webglTexture!==void 0&&(i.deleteTexture(pt.__webglTexture),o.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(q.__webglFramebuffer[mt]))for(let dt=0;dt<q.__webglFramebuffer[mt].length;dt++)i.deleteFramebuffer(q.__webglFramebuffer[mt][dt]);else i.deleteFramebuffer(q.__webglFramebuffer[mt]);q.__webglDepthbuffer&&i.deleteRenderbuffer(q.__webglDepthbuffer[mt])}else{if(Array.isArray(q.__webglFramebuffer))for(let mt=0;mt<q.__webglFramebuffer.length;mt++)i.deleteFramebuffer(q.__webglFramebuffer[mt]);else i.deleteFramebuffer(q.__webglFramebuffer);if(q.__webglDepthbuffer&&i.deleteRenderbuffer(q.__webglDepthbuffer),q.__webglMultisampledFramebuffer&&i.deleteFramebuffer(q.__webglMultisampledFramebuffer),q.__webglColorRenderbuffer)for(let mt=0;mt<q.__webglColorRenderbuffer.length;mt++)q.__webglColorRenderbuffer[mt]&&i.deleteRenderbuffer(q.__webglColorRenderbuffer[mt]);q.__webglDepthRenderbuffer&&i.deleteRenderbuffer(q.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let mt=0,dt=b.length;mt<dt;mt++){let Ht=n.get(b[mt]);Ht.__webglTexture&&(i.deleteTexture(Ht.__webglTexture),o.memory.textures--),n.remove(b[mt])}n.remove(b),n.remove(T)}let J=0;function $(){J=0}function L(){let T=J;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),J+=1,T}function F(T){let b=[];return b.push(T.wrapS),b.push(T.wrapT),b.push(T.wrapR||0),b.push(T.magFilter),b.push(T.minFilter),b.push(T.anisotropy),b.push(T.internalFormat),b.push(T.format),b.push(T.type),b.push(T.generateMipmaps),b.push(T.premultiplyAlpha),b.push(T.flipY),b.push(T.unpackAlignment),b.push(T.colorSpace),b.join()}function X(T,b){let q=n.get(T);if(T.isVideoTexture&&Wt(T),T.isRenderTargetTexture===!1&&T.version>0&&q.__version!==T.version){let pt=T.image;if(pt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{vt(q,T,b);return}}e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+b)}function j(T,b){let q=n.get(T);if(T.version>0&&q.__version!==T.version){vt(q,T,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+b)}function W(T,b){let q=n.get(T);if(T.version>0&&q.__version!==T.version){vt(q,T,b);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+b)}function G(T,b){let q=n.get(T);if(T.version>0&&q.__version!==T.version){It(q,T,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+b)}let ht={[oh]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[lh]:i.MIRRORED_REPEAT},ut={[hn]:i.NEAREST,[Ld]:i.NEAREST_MIPMAP_NEAREST,[wc]:i.NEAREST_MIPMAP_LINEAR,[Dn]:i.LINEAR,[F0]:i.LINEAR_MIPMAP_NEAREST,[Aa]:i.LINEAR_MIPMAP_LINEAR},Tt={[Z0]:i.NEVER,[eg]:i.ALWAYS,[j0]:i.LESS,[vp]:i.LEQUAL,[J0]:i.EQUAL,[tg]:i.GEQUAL,[K0]:i.GREATER,[Q0]:i.NOTEQUAL};function Q(T,b,q){if(q?(i.texParameteri(T,i.TEXTURE_WRAP_S,ht[b.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ht[b.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ht[b.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ut[b.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ut[b.minFilter])):(i.texParameteri(T,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(T,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(b.wrapS!==oi||b.wrapT!==oi)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(T,i.TEXTURE_MAG_FILTER,A(b.magFilter)),i.texParameteri(T,i.TEXTURE_MIN_FILTER,A(b.minFilter)),b.minFilter!==hn&&b.minFilter!==Dn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Tt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let pt=t.get("EXT_texture_filter_anisotropic");if(b.magFilter===hn||b.minFilter!==wc&&b.minFilter!==Aa||b.type===ns&&t.has("OES_texture_float_linear")===!1||a===!1&&b.type===Ra&&t.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||n.get(b).__currentAnisotropy)&&(i.texParameterf(T,pt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy)}}function rt(T,b){let q=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",P));let pt=b.source,mt=u.get(pt);mt===void 0&&(mt={},u.set(pt,mt));let dt=F(b);if(dt!==T.__cacheKey){mt[dt]===void 0&&(mt[dt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),mt[dt].usedTimes++;let Ht=mt[T.__cacheKey];Ht!==void 0&&(mt[T.__cacheKey].usedTimes--,Ht.usedTimes===0&&E(b)),T.__cacheKey=dt,T.__webglTexture=mt[dt].texture}return q}function vt(T,b,q){let pt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(pt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(pt=i.TEXTURE_3D);let mt=rt(T,b),dt=b.source;e.bindTexture(pt,T.__webglTexture,i.TEXTURE0+q);let Ht=n.get(dt);if(dt.version!==Ht.__version||mt===!0){e.activeTexture(i.TEXTURE0+q);let K=Ae.getPrimaries(Ae.workingColorSpace),at=b.colorSpace===Zn?null:Ae.getPrimaries(b.colorSpace),yt=b.colorSpace===Zn||K===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Dt=p(b)&&m(b.image)===!1,st=_(b.image,Dt,!1,s.maxTextureSize);st=Pt(b,st);let Yt=m(st)||a,I=r.convert(b.format,b.colorSpace),xt=r.convert(b.type),St=y(b.internalFormat,I,xt,b.colorSpace,b.isVideoTexture);Q(pt,b,Yt);let _t,Nt=b.mipmaps,Gt=a&&b.isVideoTexture!==!0&&St!==xp,ne=Ht.__version===void 0||mt===!0,qt=C(b,st,Yt);if(b.isDepthTexture)St=i.DEPTH_COMPONENT,a?b.type===ns?St=i.DEPTH_COMPONENT32F:b.type===es?St=i.DEPTH_COMPONENT24:b.type===Ps?St=i.DEPTH24_STENCIL8:St=i.DEPTH_COMPONENT16:b.type===ns&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===Ls&&St===i.DEPTH_COMPONENT&&b.type!==jh&&b.type!==es&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=es,xt=r.convert(b.type)),b.format===zr&&St===i.DEPTH_COMPONENT&&(St=i.DEPTH_STENCIL,b.type!==Ps&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=Ps,xt=r.convert(b.type))),ne&&(Gt?e.texStorage2D(i.TEXTURE_2D,1,St,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,St,st.width,st.height,0,I,xt,null));else if(b.isDataTexture)if(Nt.length>0&&Yt){Gt&&ne&&e.texStorage2D(i.TEXTURE_2D,qt,St,Nt[0].width,Nt[0].height);for(let wt=0,N=Nt.length;wt<N;wt++)_t=Nt[wt],Gt?e.texSubImage2D(i.TEXTURE_2D,wt,0,0,_t.width,_t.height,I,xt,_t.data):e.texImage2D(i.TEXTURE_2D,wt,St,_t.width,_t.height,0,I,xt,_t.data);b.generateMipmaps=!1}else Gt?(ne&&e.texStorage2D(i.TEXTURE_2D,qt,St,st.width,st.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,st.width,st.height,I,xt,st.data)):e.texImage2D(i.TEXTURE_2D,0,St,st.width,st.height,0,I,xt,st.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Gt&&ne&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,St,Nt[0].width,Nt[0].height,st.depth);for(let wt=0,N=Nt.length;wt<N;wt++)_t=Nt[wt],b.format!==li?I!==null?Gt?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,_t.width,_t.height,st.depth,I,_t.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,wt,St,_t.width,_t.height,st.depth,0,_t.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?e.texSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,_t.width,_t.height,st.depth,I,xt,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,wt,St,_t.width,_t.height,st.depth,0,I,xt,_t.data)}else{Gt&&ne&&e.texStorage2D(i.TEXTURE_2D,qt,St,Nt[0].width,Nt[0].height);for(let wt=0,N=Nt.length;wt<N;wt++)_t=Nt[wt],b.format!==li?I!==null?Gt?e.compressedTexSubImage2D(i.TEXTURE_2D,wt,0,0,_t.width,_t.height,I,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,wt,St,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?e.texSubImage2D(i.TEXTURE_2D,wt,0,0,_t.width,_t.height,I,xt,_t.data):e.texImage2D(i.TEXTURE_2D,wt,St,_t.width,_t.height,0,I,xt,_t.data)}else if(b.isDataArrayTexture)Gt?(ne&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,St,st.width,st.height,st.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,I,xt,st.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,St,st.width,st.height,st.depth,0,I,xt,st.data);else if(b.isData3DTexture)Gt?(ne&&e.texStorage3D(i.TEXTURE_3D,qt,St,st.width,st.height,st.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,I,xt,st.data)):e.texImage3D(i.TEXTURE_3D,0,St,st.width,st.height,st.depth,0,I,xt,st.data);else if(b.isFramebufferTexture){if(ne)if(Gt)e.texStorage2D(i.TEXTURE_2D,qt,St,st.width,st.height);else{let wt=st.width,N=st.height;for(let At=0;At<qt;At++)e.texImage2D(i.TEXTURE_2D,At,St,wt,N,0,I,xt,null),wt>>=1,N>>=1}}else if(Nt.length>0&&Yt){Gt&&ne&&e.texStorage2D(i.TEXTURE_2D,qt,St,Nt[0].width,Nt[0].height);for(let wt=0,N=Nt.length;wt<N;wt++)_t=Nt[wt],Gt?e.texSubImage2D(i.TEXTURE_2D,wt,0,0,I,xt,_t):e.texImage2D(i.TEXTURE_2D,wt,St,I,xt,_t);b.generateMipmaps=!1}else Gt?(ne&&e.texStorage2D(i.TEXTURE_2D,qt,St,st.width,st.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,I,xt,st)):e.texImage2D(i.TEXTURE_2D,0,St,I,xt,st);w(b,Yt)&&v(pt),Ht.__version=dt.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function It(T,b,q){if(b.image.length!==6)return;let pt=rt(T,b),mt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+q);let dt=n.get(mt);if(mt.version!==dt.__version||pt===!0){e.activeTexture(i.TEXTURE0+q);let Ht=Ae.getPrimaries(Ae.workingColorSpace),K=b.colorSpace===Zn?null:Ae.getPrimaries(b.colorSpace),at=b.colorSpace===Zn||Ht===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let yt=b.isCompressedTexture||b.image[0].isCompressedTexture,Dt=b.image[0]&&b.image[0].isDataTexture,st=[];for(let wt=0;wt<6;wt++)!yt&&!Dt?st[wt]=_(b.image[wt],!1,!0,s.maxCubemapSize):st[wt]=Dt?b.image[wt].image:b.image[wt],st[wt]=Pt(b,st[wt]);let Yt=st[0],I=m(Yt)||a,xt=r.convert(b.format,b.colorSpace),St=r.convert(b.type),_t=y(b.internalFormat,xt,St,b.colorSpace),Nt=a&&b.isVideoTexture!==!0,Gt=dt.__version===void 0||pt===!0,ne=C(b,Yt,I);Q(i.TEXTURE_CUBE_MAP,b,I);let qt;if(yt){Nt&&Gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,_t,Yt.width,Yt.height);for(let wt=0;wt<6;wt++){qt=st[wt].mipmaps;for(let N=0;N<qt.length;N++){let At=qt[N];b.format!==li?xt!==null?Nt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,N,0,0,At.width,At.height,xt,At.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,N,_t,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,N,0,0,At.width,At.height,xt,St,At.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,N,_t,At.width,At.height,0,xt,St,At.data)}}}else{qt=b.mipmaps,Nt&&Gt&&(qt.length>0&&ne++,e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,_t,st[0].width,st[0].height));for(let wt=0;wt<6;wt++)if(Dt){Nt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,st[wt].width,st[wt].height,xt,St,st[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,_t,st[wt].width,st[wt].height,0,xt,St,st[wt].data);for(let N=0;N<qt.length;N++){let Et=qt[N].image[wt].image;Nt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,N+1,0,0,Et.width,Et.height,xt,St,Et.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,N+1,_t,Et.width,Et.height,0,xt,St,Et.data)}}else{Nt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,xt,St,st[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,_t,xt,St,st[wt]);for(let N=0;N<qt.length;N++){let At=qt[N];Nt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,N+1,0,0,xt,St,At.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,N+1,_t,xt,St,At.image[wt])}}}w(b,I)&&v(i.TEXTURE_CUBE_MAP),dt.__version=mt.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function Ct(T,b,q,pt,mt,dt){let Ht=r.convert(q.format,q.colorSpace),K=r.convert(q.type),at=y(q.internalFormat,Ht,K,q.colorSpace);if(!n.get(b).__hasExternalTextures){let Dt=Math.max(1,b.width>>dt),st=Math.max(1,b.height>>dt);mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?e.texImage3D(mt,dt,at,Dt,st,b.depth,0,Ht,K,null):e.texImage2D(mt,dt,at,Dt,st,0,Ht,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),lt(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,mt,n.get(q).__webglTexture,0,gt(b)):(mt===i.TEXTURE_2D||mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pt,mt,n.get(q).__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(T,b,q){if(i.bindRenderbuffer(i.RENDERBUFFER,T),b.depthBuffer&&!b.stencilBuffer){let pt=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(q||lt(b)){let mt=b.depthTexture;mt&&mt.isDepthTexture&&(mt.type===ns?pt=i.DEPTH_COMPONENT32F:mt.type===es&&(pt=i.DEPTH_COMPONENT24));let dt=gt(b);lt(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,pt,b.width,b.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,pt,b.width,b.height)}else i.renderbufferStorage(i.RENDERBUFFER,pt,b.width,b.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,T)}else if(b.depthBuffer&&b.stencilBuffer){let pt=gt(b);q&&lt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,i.DEPTH24_STENCIL8,b.width,b.height):lt(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,i.DEPTH24_STENCIL8,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,T)}else{let pt=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let mt=0;mt<pt.length;mt++){let dt=pt[mt],Ht=r.convert(dt.format,dt.colorSpace),K=r.convert(dt.type),at=y(dt.internalFormat,Ht,K,dt.colorSpace),yt=gt(b);q&&lt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,at,b.width,b.height):lt(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,at,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,at,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Zt(T,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),X(b.depthTexture,0);let pt=n.get(b.depthTexture).__webglTexture,mt=gt(b);if(b.depthTexture.format===Ls)lt(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0);else if(b.depthTexture.format===zr)lt(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0);else throw new Error("Unknown depthTexture format")}function kt(T){let b=n.get(T),q=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!b.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");Zt(b.__webglFramebuffer,T)}else if(q){b.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[pt]),b.__webglDepthbuffer[pt]=i.createRenderbuffer(),Bt(b.__webglDepthbuffer[pt],T,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=i.createRenderbuffer(),Bt(b.__webglDepthbuffer,T,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(T,b,q){let pt=n.get(T);b!==void 0&&Ct(pt.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&kt(T)}function U(T){let b=T.texture,q=n.get(T),pt=n.get(b);T.addEventListener("dispose",Z),T.isWebGLMultipleRenderTargets!==!0&&(pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture()),pt.__version=b.version,o.memory.textures++);let mt=T.isWebGLCubeRenderTarget===!0,dt=T.isWebGLMultipleRenderTargets===!0,Ht=m(T)||a;if(mt){q.__webglFramebuffer=[];for(let K=0;K<6;K++)if(a&&b.mipmaps&&b.mipmaps.length>0){q.__webglFramebuffer[K]=[];for(let at=0;at<b.mipmaps.length;at++)q.__webglFramebuffer[K][at]=i.createFramebuffer()}else q.__webglFramebuffer[K]=i.createFramebuffer()}else{if(a&&b.mipmaps&&b.mipmaps.length>0){q.__webglFramebuffer=[];for(let K=0;K<b.mipmaps.length;K++)q.__webglFramebuffer[K]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(dt)if(s.drawBuffers){let K=T.texture;for(let at=0,yt=K.length;at<yt;at++){let Dt=n.get(K[at]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&T.samples>0&&lt(T)===!1){let K=dt?b:[b];q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let at=0;at<K.length;at++){let yt=K[at];q.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[at]);let Dt=r.convert(yt.format,yt.colorSpace),st=r.convert(yt.type),Yt=y(yt.internalFormat,Dt,st,yt.colorSpace,T.isXRRenderTarget===!0),I=gt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,I,Yt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,q.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Bt(q.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture),Q(i.TEXTURE_CUBE_MAP,b,Ht);for(let K=0;K<6;K++)if(a&&b.mipmaps&&b.mipmaps.length>0)for(let at=0;at<b.mipmaps.length;at++)Ct(q.__webglFramebuffer[K][at],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,at);else Ct(q.__webglFramebuffer[K],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);w(b,Ht)&&v(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(dt){let K=T.texture;for(let at=0,yt=K.length;at<yt;at++){let Dt=K[at],st=n.get(Dt);e.bindTexture(i.TEXTURE_2D,st.__webglTexture),Q(i.TEXTURE_2D,Dt,Ht),Ct(q.__webglFramebuffer,T,Dt,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,0),w(Dt,Ht)&&v(i.TEXTURE_2D)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(a?K=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(K,pt.__webglTexture),Q(K,b,Ht),a&&b.mipmaps&&b.mipmaps.length>0)for(let at=0;at<b.mipmaps.length;at++)Ct(q.__webglFramebuffer[at],T,b,i.COLOR_ATTACHMENT0,K,at);else Ct(q.__webglFramebuffer,T,b,i.COLOR_ATTACHMENT0,K,0);w(b,Ht)&&v(K),e.unbindTexture()}T.depthBuffer&&kt(T)}function Mt(T){let b=m(T)||a,q=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let pt=0,mt=q.length;pt<mt;pt++){let dt=q[pt];if(w(dt,b)){let Ht=T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,K=n.get(dt).__webglTexture;e.bindTexture(Ht,K),v(Ht),e.unbindTexture()}}}function ot(T){if(a&&T.samples>0&&lt(T)===!1){let b=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],q=T.width,pt=T.height,mt=i.COLOR_BUFFER_BIT,dt=[],Ht=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=n.get(T),at=T.isWebGLMultipleRenderTargets===!0;if(at)for(let yt=0;yt<b.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,K.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,K.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglFramebuffer);for(let yt=0;yt<b.length;yt++){dt.push(i.COLOR_ATTACHMENT0+yt),T.depthBuffer&&dt.push(Ht);let Dt=K.__ignoreDepthValues!==void 0?K.__ignoreDepthValues:!1;if(Dt===!1&&(T.depthBuffer&&(mt|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&(mt|=i.STENCIL_BUFFER_BIT)),at&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,K.__webglColorRenderbuffer[yt]),Dt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Ht]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Ht])),at){let st=n.get(b[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,q,pt,0,0,q,pt,mt,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dt)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let yt=0;yt<b.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,K.__webglColorRenderbuffer[yt]);let Dt=n.get(b[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,K.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,Dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglMultisampledFramebuffer)}}function gt(T){return Math.min(s.maxSamples,T.samples)}function lt(T){let b=n.get(T);return a&&T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Wt(T){let b=o.render.frame;h.get(T)!==b&&(h.set(T,b),T.update())}function Pt(T,b){let q=T.colorSpace,pt=T.format,mt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===hh||q!==Fi&&q!==Zn&&(Ae.getTransfer(q)===De?a===!1?t.has("EXT_sRGB")===!0&&pt===li?(T.format=hh,T.minFilter=Dn,T.generateMipmaps=!1):b=sl.sRGBToLinear(b):(pt!==li||mt!==rs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),b}this.allocateTextureUnit=L,this.resetTextureUnits=$,this.setTexture2D=X,this.setTexture2DArray=j,this.setTexture3D=W,this.setTextureCube=G,this.rebindTextures=Jt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Mt,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=lt}function ib(i,t,e){let n=e.isWebGL2;function s(r,o=Zn){let a,l=Ae.getTransfer(o);if(r===rs)return i.UNSIGNED_BYTE;if(r===dp)return i.UNSIGNED_SHORT_4_4_4_4;if(r===fp)return i.UNSIGNED_SHORT_5_5_5_1;if(r===z0)return i.BYTE;if(r===B0)return i.SHORT;if(r===jh)return i.UNSIGNED_SHORT;if(r===up)return i.INT;if(r===es)return i.UNSIGNED_INT;if(r===ns)return i.FLOAT;if(r===Ra)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===k0)return i.ALPHA;if(r===li)return i.RGBA;if(r===H0)return i.LUMINANCE;if(r===G0)return i.LUMINANCE_ALPHA;if(r===Ls)return i.DEPTH_COMPONENT;if(r===zr)return i.DEPTH_STENCIL;if(r===hh)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Jh)return i.RED;if(r===pp)return i.RED_INTEGER;if(r===V0)return i.RG;if(r===mp)return i.RG_INTEGER;if(r===gp)return i.RGBA_INTEGER;if(r===Ec||r===Tc||r===Ac||r===Rc)if(l===De)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Ec)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Tc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ac)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Rc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Ec)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Tc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ac)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Rc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Id||r===Dd||r===Ud||r===Nd)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Id)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Dd)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ud)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Nd)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===xp)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Od||r===Fd)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Od)return l===De?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Fd)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===zd||r===Bd||r===kd||r===Hd||r===Gd||r===Vd||r===Wd||r===Xd||r===qd||r===Yd||r===$d||r===Zd||r===jd||r===Jd)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===zd)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Bd)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===kd)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Hd)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Gd)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Vd)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Wd)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Xd)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===qd)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Yd)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===$d)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Zd)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===jd)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Jd)return l===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Cc||r===Kd||r===Qd)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Cc)return l===De?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Kd)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Qd)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===W0||r===tf||r===ef||r===nf)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Cc)return a.COMPRESSED_RED_RGTC1_EXT;if(r===tf)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ef)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===nf)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ps?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Th=class extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},mi=class extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},sb={type:"move"},wa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,x=.005;c.inputState.pinching&&u>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sb)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new mi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ah=class extends _i{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,x=null,_=e.getContextAttributes(),m=null,p=null,w=[],v=[],y=new ft,C=null,A=new Rn;A.layers.enable(1),A.viewport=new Ce;let P=new Rn;P.layers.enable(2),P.viewport=new Ce;let Z=[A,P],M=new Th;M.layers.enable(1),M.layers.enable(2);let E=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let rt=w[Q];return rt===void 0&&(rt=new wa,w[Q]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Q){let rt=w[Q];return rt===void 0&&(rt=new wa,w[Q]=rt),rt.getGripSpace()},this.getHand=function(Q){let rt=w[Q];return rt===void 0&&(rt=new wa,w[Q]=rt),rt.getHandSpace()};function J(Q){let rt=v.indexOf(Q.inputSource);if(rt===-1)return;let vt=w[rt];vt!==void 0&&(vt.update(Q.inputSource,Q.frame,c||o),vt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function $(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",L);for(let Q=0;Q<w.length;Q++){let rt=v[Q];rt!==null&&(v[Q]=null,w[Q].disconnect(rt))}E=null,z=null,t.setRenderTarget(m),f=null,u=null,d=null,s=null,p=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(y.width,y.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",$),s.addEventListener("inputsourceschange",L),_.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(y),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let rt={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new zi(f.framebufferWidth,f.framebufferHeight,{format:li,type:rs,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let rt=null,vt=null,It=null;_.depth&&(It=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=_.stencil?zr:Ls,vt=_.stencil?Ps:es);let Ct={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Ct),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),p=new zi(u.textureWidth,u.textureHeight,{format:li,type:rs,depthTexture:new ml(u.textureWidth,u.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});let Bt=t.properties.get(p);Bt.__ignoreDepthValues=u.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function L(Q){for(let rt=0;rt<Q.removed.length;rt++){let vt=Q.removed[rt],It=v.indexOf(vt);It>=0&&(v[It]=null,w[It].disconnect(vt))}for(let rt=0;rt<Q.added.length;rt++){let vt=Q.added[rt],It=v.indexOf(vt);if(It===-1){for(let Bt=0;Bt<w.length;Bt++)if(Bt>=v.length){v.push(vt),It=Bt;break}else if(v[Bt]===null){v[Bt]=vt,It=Bt;break}if(It===-1)break}let Ct=w[It];Ct&&Ct.connect(vt)}}let F=new D,X=new D;function j(Q,rt,vt){F.setFromMatrixPosition(rt.matrixWorld),X.setFromMatrixPosition(vt.matrixWorld);let It=F.distanceTo(X),Ct=rt.projectionMatrix.elements,Bt=vt.projectionMatrix.elements,Zt=Ct[14]/(Ct[10]-1),kt=Ct[14]/(Ct[10]+1),Jt=(Ct[9]+1)/Ct[5],U=(Ct[9]-1)/Ct[5],Mt=(Ct[8]-1)/Ct[0],ot=(Bt[8]+1)/Bt[0],gt=Zt*Mt,lt=Zt*ot,Wt=It/(-Mt+ot),Pt=Wt*-Mt;rt.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Pt),Q.translateZ(Wt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert();let T=Zt+Wt,b=kt+Wt,q=gt-Pt,pt=lt+(It-Pt),mt=Jt*kt/b*T,dt=U*kt/b*T;Q.projectionMatrix.makePerspective(q,pt,mt,dt,T,b),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}function W(Q,rt){rt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(rt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;M.near=P.near=A.near=Q.near,M.far=P.far=A.far=Q.far,(E!==M.near||z!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),E=M.near,z=M.far);let rt=Q.parent,vt=M.cameras;W(M,rt);for(let It=0;It<vt.length;It++)W(vt[It],rt);vt.length===2?j(M,A,P):M.projectionMatrix.copy(A.projectionMatrix),G(Q,M,rt)};function G(Q,rt,vt){vt===null?Q.matrix.copy(rt.matrixWorld):(Q.matrix.copy(vt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(rt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(rt.projectionMatrix),Q.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Ca*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)};let ht=null;function ut(Q,rt){if(h=rt.getViewerPose(c||o),x=rt,h!==null){let vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(p,f.framebuffer),t.setRenderTarget(p));let It=!1;vt.length!==M.cameras.length&&(M.cameras.length=0,It=!0);for(let Ct=0;Ct<vt.length;Ct++){let Bt=vt[Ct],Zt=null;if(f!==null)Zt=f.getViewport(Bt);else{let Jt=d.getViewSubImage(u,Bt);Zt=Jt.viewport,Ct===0&&(t.setRenderTargetTextures(p,Jt.colorTexture,u.ignoreDepthValues?void 0:Jt.depthStencilTexture),t.setRenderTarget(p))}let kt=Z[Ct];kt===void 0&&(kt=new Rn,kt.layers.enable(Ct),kt.viewport=new Ce,Z[Ct]=kt),kt.matrix.fromArray(Bt.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(Bt.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),Ct===0&&(M.matrix.copy(kt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),It===!0&&M.cameras.push(kt)}}for(let vt=0;vt<w.length;vt++){let It=v[vt],Ct=w[vt];It!==null&&Ct!==void 0&&Ct.update(It,rt,c||o)}ht&&ht(Q,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),x=null}let Tt=new Sp;Tt.setAnimationLoop(ut),this.setAnimationLoop=function(Q){ht=Q},this.dispose=function(){}}};function rb(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Mp(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,w,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===un&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===un&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=t.get(p).envMap;if(w&&(m.envMap.value=w,m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let v=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*v,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ab(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(w,v){let y=v.program;n.uniformBlockBinding(w,y)}function c(w,v){let y=s[w.id];y===void 0&&(x(w),y=h(w),s[w.id]=y,w.addEventListener("dispose",m));let C=v.program;n.updateUBOMapping(w,C);let A=t.render.frame;r[w.id]!==A&&(u(w),r[w.id]=A)}function h(w){let v=d();w.__bindingPointIndex=v;let y=i.createBuffer(),C=w.__size,A=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,C,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function d(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){let v=s[w.id],y=w.uniforms,C=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let A=0,P=y.length;A<P;A++){let Z=Array.isArray(y[A])?y[A]:[y[A]];for(let M=0,E=Z.length;M<E;M++){let z=Z[M];if(f(z,A,M,C)===!0){let J=z.__offset,$=Array.isArray(z.value)?z.value:[z.value],L=0;for(let F=0;F<$.length;F++){let X=$[F],j=_(X);typeof X=="number"||typeof X=="boolean"?(z.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,J+L,z.__data)):X.isMatrix3?(z.__data[0]=X.elements[0],z.__data[1]=X.elements[1],z.__data[2]=X.elements[2],z.__data[3]=0,z.__data[4]=X.elements[3],z.__data[5]=X.elements[4],z.__data[6]=X.elements[5],z.__data[7]=0,z.__data[8]=X.elements[6],z.__data[9]=X.elements[7],z.__data[10]=X.elements[8],z.__data[11]=0):(X.toArray(z.__data,L),L+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,J,z.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(w,v,y,C){let A=w.value,P=v+"_"+y;if(C[P]===void 0)return typeof A=="number"||typeof A=="boolean"?C[P]=A:C[P]=A.clone(),!0;{let Z=C[P];if(typeof A=="number"||typeof A=="boolean"){if(Z!==A)return C[P]=A,!0}else if(Z.equals(A)===!1)return Z.copy(A),!0}return!1}function x(w){let v=w.uniforms,y=0,C=16;for(let P=0,Z=v.length;P<Z;P++){let M=Array.isArray(v[P])?v[P]:[v[P]];for(let E=0,z=M.length;E<z;E++){let J=M[E],$=Array.isArray(J.value)?J.value:[J.value];for(let L=0,F=$.length;L<F;L++){let X=$[L],j=_(X),W=y%C;W!==0&&C-W<j.boundary&&(y+=C-W),J.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=y,y+=j.storage}}}let A=y%C;return A>0&&(y+=C-A),w.__size=y,w.__cache={},this}function _(w){let v={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(v.boundary=4,v.storage=4):w.isVector2?(v.boundary=8,v.storage=8):w.isVector3||w.isColor?(v.boundary=16,v.storage=12):w.isVector4?(v.boundary=16,v.storage=16):w.isMatrix3?(v.boundary=48,v.storage=48):w.isMatrix4?(v.boundary=64,v.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),v}function m(w){let v=w.target;v.removeEventListener("dispose",m);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Pa=class{constructor(t={}){let{canvas:e=gg(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let u;n!==null?u=n.getContextAttributes().alpha:u=o;let f=new Uint32Array(4),x=new Int32Array(4),_=null,m=null,p=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qe,this._useLegacyLights=!1,this.toneMapping=ss,this.toneMappingExposure=1;let v=this,y=!1,C=0,A=0,P=null,Z=-1,M=null,E=new Ce,z=new Ce,J=null,$=new zt(0),L=0,F=e.width,X=e.height,j=1,W=null,G=null,ht=new Ce(0,0,F,X),ut=new Ce(0,0,F,X),Tt=!1,Q=new fl,rt=!1,vt=!1,It=null,Ct=new Pe,Bt=new ft,Zt=new D,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Jt(){return P===null?j:1}let U=n;function Mt(R,Y){for(let tt=0;tt<R.length;tt++){let it=R[tt],et=e.getContext(it,Y);if(et!==null)return et}return null}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Zh}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",N,!1),e.addEventListener("webglcontextcreationerror",At,!1),U===null){let Y=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&Y.shift(),U=Mt(Y,R),U===null)throw Mt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&U instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),U.getShaderPrecisionFormat===void 0&&(U.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ot,gt,lt,Wt,Pt,T,b,q,pt,mt,dt,Ht,K,at,yt,Dt,st,Yt,I,xt,St,_t,Nt,Gt;function ne(){ot=new Ev(U),gt=new vv(U,ot,t),ot.init(gt),_t=new ib(U,ot,gt),lt=new eb(U,ot,gt),Wt=new Rv(U),Pt=new Vy,T=new nb(U,ot,lt,Pt,gt,_t,Wt),b=new bv(v),q=new wv(v),pt=new Og(U,gt),Nt=new xv(U,ot,pt,gt),mt=new Tv(U,pt,Wt,Nt),dt=new Iv(U,mt,pt,Wt),I=new Lv(U,gt,T),Dt=new yv(Pt),Ht=new Gy(v,b,q,ot,gt,Nt,Dt),K=new rb(v,Pt),at=new Xy,yt=new Jy(ot,gt),Yt=new gv(v,b,q,lt,dt,u,l),st=new tb(v,dt,gt),Gt=new ab(U,Wt,gt,lt),xt=new _v(U,ot,Wt,gt),St=new Av(U,ot,Wt,gt),Wt.programs=Ht.programs,v.capabilities=gt,v.extensions=ot,v.properties=Pt,v.renderLists=at,v.shadowMap=st,v.state=lt,v.info=Wt}ne();let qt=new Ah(v,U);this.xr=qt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let R=ot.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ot.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(R){R!==void 0&&(j=R,this.setSize(F,X,!1))},this.getSize=function(R){return R.set(F,X)},this.setSize=function(R,Y,tt=!0){if(qt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=R,X=Y,e.width=Math.floor(R*j),e.height=Math.floor(Y*j),tt===!0&&(e.style.width=R+"px",e.style.height=Y+"px"),this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set(F*j,X*j).floor()},this.setDrawingBufferSize=function(R,Y,tt){F=R,X=Y,j=tt,e.width=Math.floor(R*tt),e.height=Math.floor(Y*tt),this.setViewport(0,0,R,Y)},this.getCurrentViewport=function(R){return R.copy(E)},this.getViewport=function(R){return R.copy(ht)},this.setViewport=function(R,Y,tt,it){R.isVector4?ht.set(R.x,R.y,R.z,R.w):ht.set(R,Y,tt,it),lt.viewport(E.copy(ht).multiplyScalar(j).floor())},this.getScissor=function(R){return R.copy(ut)},this.setScissor=function(R,Y,tt,it){R.isVector4?ut.set(R.x,R.y,R.z,R.w):ut.set(R,Y,tt,it),lt.scissor(z.copy(ut).multiplyScalar(j).floor())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(R){lt.setScissorTest(Tt=R)},this.setOpaqueSort=function(R){W=R},this.setTransparentSort=function(R){G=R},this.getClearColor=function(R){return R.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(R=!0,Y=!0,tt=!0){let it=0;if(R){let et=!1;if(P!==null){let Ft=P.texture.format;et=Ft===gp||Ft===mp||Ft===pp}if(et){let Ft=P.texture.type,Vt=Ft===rs||Ft===es||Ft===jh||Ft===Ps||Ft===dp||Ft===fp,Kt=Yt.getClearColor(),Qt=Yt.getClearAlpha(),te=Kt.r,ie=Kt.g,se=Kt.b;Vt?(f[0]=te,f[1]=ie,f[2]=se,f[3]=Qt,U.clearBufferuiv(U.COLOR,0,f)):(x[0]=te,x[1]=ie,x[2]=se,x[3]=Qt,U.clearBufferiv(U.COLOR,0,x))}else it|=U.COLOR_BUFFER_BIT}Y&&(it|=U.DEPTH_BUFFER_BIT),tt&&(it|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",N,!1),e.removeEventListener("webglcontextcreationerror",At,!1),at.dispose(),yt.dispose(),Pt.dispose(),b.dispose(),q.dispose(),dt.dispose(),Nt.dispose(),Gt.dispose(),Ht.dispose(),qt.dispose(),qt.removeEventListener("sessionstart",an),qt.removeEventListener("sessionend",Me),It&&(It.dispose(),It=null),en.stop()};function wt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let R=Wt.autoReset,Y=st.enabled,tt=st.autoUpdate,it=st.needsUpdate,et=st.type;ne(),Wt.autoReset=R,st.enabled=Y,st.autoUpdate=tt,st.needsUpdate=it,st.type=et}function At(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Et(R){let Y=R.target;Y.removeEventListener("dispose",Et),$t(Y)}function $t(R){Xt(R),Pt.remove(R)}function Xt(R){let Y=Pt.get(R).programs;Y!==void 0&&(Y.forEach(function(tt){Ht.releaseProgram(tt)}),R.isShaderMaterial&&Ht.releaseShaderCache(R))}this.renderBufferDirect=function(R,Y,tt,it,et,Ft){Y===null&&(Y=kt);let Vt=et.isMesh&&et.matrixWorld.determinant()<0,Kt=ps(R,Y,tt,it,et);lt.setMaterial(it,Vt);let Qt=tt.index,te=1;if(it.wireframe===!0){if(Qt=mt.getWireframeAttribute(tt),Qt===void 0)return;te=2}let ie=tt.drawRange,se=tt.attributes.position,ke=ie.start*te,wn=(ie.start+ie.count)*te;Ft!==null&&(ke=Math.max(ke,Ft.start*te),wn=Math.min(wn,(Ft.start+Ft.count)*te)),Qt!==null?(ke=Math.max(ke,0),wn=Math.min(wn,Qt.count)):se!=null&&(ke=Math.max(ke,0),wn=Math.min(wn,se.count));let Se=wn-ke;if(Se<0||Se===1/0)return;Nt.setup(et,it,Kt,tt,Qt);let Jn,Le=xt;if(Qt!==null&&(Jn=pt.get(Qt),Le=St,Le.setIndex(Jn)),et.isMesh)it.wireframe===!0?(lt.setLineWidth(it.wireframeLinewidth*Jt()),Le.setMode(U.LINES)):Le.setMode(U.TRIANGLES);else if(et.isLine){let re=it.linewidth;re===void 0&&(re=1),lt.setLineWidth(re*Jt()),et.isLineSegments?Le.setMode(U.LINES):et.isLineLoop?Le.setMode(U.LINE_LOOP):Le.setMode(U.LINE_STRIP)}else et.isPoints?Le.setMode(U.POINTS):et.isSprite&&Le.setMode(U.TRIANGLES);if(et.isBatchedMesh)Le.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else if(et.isInstancedMesh)Le.renderInstances(ke,Se,et.count);else if(tt.isInstancedBufferGeometry){let re=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,jr=Math.min(tt.instanceCount,re);Le.renderInstances(ke,Se,jr)}else Le.render(ke,Se)};function ue(R,Y,tt){R.transparent===!0&&R.side===Pn&&R.forceSinglePass===!1?(R.side=un,R.needsUpdate=!0,Zs(R,Y,tt),R.side=as,R.needsUpdate=!0,Zs(R,Y,tt),R.side=Pn):Zs(R,Y,tt)}this.compile=function(R,Y,tt=null){tt===null&&(tt=R),m=yt.get(tt),m.init(),w.push(m),tt.traverseVisible(function(et){et.isLight&&et.layers.test(Y.layers)&&(m.pushLight(et),et.castShadow&&m.pushShadow(et))}),R!==tt&&R.traverseVisible(function(et){et.isLight&&et.layers.test(Y.layers)&&(m.pushLight(et),et.castShadow&&m.pushShadow(et))}),m.setupLights(v._useLegacyLights);let it=new Set;return R.traverse(function(et){let Ft=et.material;if(Ft)if(Array.isArray(Ft))for(let Vt=0;Vt<Ft.length;Vt++){let Kt=Ft[Vt];ue(Kt,tt,et),it.add(Kt)}else ue(Ft,tt,et),it.add(Ft)}),w.pop(),m=null,it},this.compileAsync=function(R,Y,tt=null){let it=this.compile(R,Y,tt);return new Promise(et=>{function Ft(){if(it.forEach(function(Vt){Pt.get(Vt).currentProgram.isReady()&&it.delete(Vt)}),it.size===0){et(R);return}setTimeout(Ft,10)}ot.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let me=null;function Ye(R){me&&me(R)}function an(){en.stop()}function Me(){en.start()}let en=new Sp;en.setAnimationLoop(Ye),typeof self<"u"&&en.setContext(self),this.setAnimationLoop=function(R){me=R,qt.setAnimationLoop(R),R===null?en.stop():en.start()},qt.addEventListener("sessionstart",an),qt.addEventListener("sessionend",Me),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),qt.enabled===!0&&qt.isPresenting===!0&&(qt.cameraAutoUpdate===!0&&qt.updateCamera(Y),Y=qt.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,Y,P),m=yt.get(R,w.length),m.init(),w.push(m),Ct.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Q.setFromProjectionMatrix(Ct),vt=this.localClippingEnabled,rt=Dt.init(this.clippingPlanes,vt),_=at.get(R,p.length),_.init(),p.push(_),Nn(R,Y,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(W,G),this.info.render.frame++,rt===!0&&Dt.beginShadows();let tt=m.state.shadowsArray;if(st.render(tt,R,Y),rt===!0&&Dt.endShadows(),this.info.autoReset===!0&&this.info.reset(),Yt.render(_,R),m.setupLights(v._useLegacyLights),Y.isArrayCamera){let it=Y.cameras;for(let et=0,Ft=it.length;et<Ft;et++){let Vt=it[et];Ti(_,R,Vt,Vt.viewport)}}else Ti(_,R,Y);P!==null&&(T.updateMultisampleRenderTarget(P),T.updateRenderTargetMipmap(P)),R.isScene===!0&&R.onAfterRender(v,R,Y),Nt.resetDefaultState(),Z=-1,M=null,w.pop(),w.length>0?m=w[w.length-1]:m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function Nn(R,Y,tt,it){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)tt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Q.intersectsSprite(R)){it&&Zt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ct);let Vt=dt.update(R),Kt=R.material;Kt.visible&&_.push(R,Vt,Kt,tt,Zt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Q.intersectsObject(R))){let Vt=dt.update(R),Kt=R.material;if(it&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Zt.copy(R.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),Zt.copy(Vt.boundingSphere.center)),Zt.applyMatrix4(R.matrixWorld).applyMatrix4(Ct)),Array.isArray(Kt)){let Qt=Vt.groups;for(let te=0,ie=Qt.length;te<ie;te++){let se=Qt[te],ke=Kt[se.materialIndex];ke&&ke.visible&&_.push(R,Vt,ke,tt,Zt.z,se)}}else Kt.visible&&_.push(R,Vt,Kt,tt,Zt.z,null)}}let Ft=R.children;for(let Vt=0,Kt=Ft.length;Vt<Kt;Vt++)Nn(Ft[Vt],Y,tt,it)}function Ti(R,Y,tt,it){let et=R.opaque,Ft=R.transmissive,Vt=R.transparent;m.setupLightsView(tt),rt===!0&&Dt.setGlobalState(v.clippingPlanes,tt),Ft.length>0&&us(et,Ft,Y,tt),it&&lt.viewport(E.copy(it)),et.length>0&&ds(et,Y,tt),Ft.length>0&&ds(Ft,Y,tt),Vt.length>0&&ds(Vt,Y,tt),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function us(R,Y,tt,it){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;let Ft=gt.isWebGL2;It===null&&(It=new zi(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")?Ra:rs,minFilter:Aa,samples:Ft?4:0})),v.getDrawingBufferSize(Bt),Ft?It.setSize(Bt.x,Bt.y):It.setSize(nl(Bt.x),nl(Bt.y));let Vt=v.getRenderTarget();v.setRenderTarget(It),v.getClearColor($),L=v.getClearAlpha(),L<1&&v.setClearColor(16777215,.5),v.clear();let Kt=v.toneMapping;v.toneMapping=ss,ds(R,tt,it),T.updateMultisampleRenderTarget(It),T.updateRenderTargetMipmap(It);let Qt=!1;for(let te=0,ie=Y.length;te<ie;te++){let se=Y[te],ke=se.object,wn=se.geometry,Se=se.material,Jn=se.group;if(Se.side===Pn&&ke.layers.test(it.layers)){let Le=Se.side;Se.side=un,Se.needsUpdate=!0,$r(ke,tt,it,wn,Se,Jn),Se.side=Le,Se.needsUpdate=!0,Qt=!0}}Qt===!0&&(T.updateMultisampleRenderTarget(It),T.updateRenderTargetMipmap(It)),v.setRenderTarget(Vt),v.setClearColor($,L),v.toneMapping=Kt}function ds(R,Y,tt){let it=Y.isScene===!0?Y.overrideMaterial:null;for(let et=0,Ft=R.length;et<Ft;et++){let Vt=R[et],Kt=Vt.object,Qt=Vt.geometry,te=it===null?Vt.material:it,ie=Vt.group;Kt.layers.test(tt.layers)&&$r(Kt,Y,tt,Qt,te,ie)}}function $r(R,Y,tt,it,et,Ft){R.onBeforeRender(v,Y,tt,it,et,Ft),R.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),et.onBeforeRender(v,Y,tt,it,R,Ft),et.transparent===!0&&et.side===Pn&&et.forceSinglePass===!1?(et.side=un,et.needsUpdate=!0,v.renderBufferDirect(tt,Y,it,et,R,Ft),et.side=as,et.needsUpdate=!0,v.renderBufferDirect(tt,Y,it,et,R,Ft),et.side=Pn):v.renderBufferDirect(tt,Y,it,et,R,Ft),R.onAfterRender(v,Y,tt,it,et,Ft)}function Zs(R,Y,tt){Y.isScene!==!0&&(Y=kt);let it=Pt.get(R),et=m.state.lights,Ft=m.state.shadowsArray,Vt=et.state.version,Kt=Ht.getParameters(R,et.state,Ft,Y,tt),Qt=Ht.getProgramCacheKey(Kt),te=it.programs;it.environment=R.isMeshStandardMaterial?Y.environment:null,it.fog=Y.fog,it.envMap=(R.isMeshStandardMaterial?q:b).get(R.envMap||it.environment),te===void 0&&(R.addEventListener("dispose",Et),te=new Map,it.programs=te);let ie=te.get(Qt);if(ie!==void 0){if(it.currentProgram===ie&&it.lightsStateVersion===Vt)return fs(R,Kt),ie}else Kt.uniforms=Ht.getUniforms(R),R.onBuild(tt,Kt,v),R.onBeforeCompile(Kt,v),ie=Ht.acquireProgram(Kt,Qt),te.set(Qt,ie),it.uniforms=Kt.uniforms;let se=it.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(se.clippingPlanes=Dt.uniform),fs(R,Kt),it.needsLights=mn(R),it.lightsStateVersion=Vt,it.needsLights&&(se.ambientLightColor.value=et.state.ambient,se.lightProbe.value=et.state.probe,se.directionalLights.value=et.state.directional,se.directionalLightShadows.value=et.state.directionalShadow,se.spotLights.value=et.state.spot,se.spotLightShadows.value=et.state.spotShadow,se.rectAreaLights.value=et.state.rectArea,se.ltc_1.value=et.state.rectAreaLTC1,se.ltc_2.value=et.state.rectAreaLTC2,se.pointLights.value=et.state.point,se.pointLightShadows.value=et.state.pointShadow,se.hemisphereLights.value=et.state.hemi,se.directionalShadowMap.value=et.state.directionalShadowMap,se.directionalShadowMatrix.value=et.state.directionalShadowMatrix,se.spotShadowMap.value=et.state.spotShadowMap,se.spotLightMatrix.value=et.state.spotLightMatrix,se.spotLightMap.value=et.state.spotLightMap,se.pointShadowMap.value=et.state.pointShadowMap,se.pointShadowMatrix.value=et.state.pointShadowMatrix),it.currentProgram=ie,it.uniformsList=null,ie}function Zr(R){if(R.uniformsList===null){let Y=R.currentProgram.getUniforms();R.uniformsList=Nr.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function fs(R,Y){let tt=Pt.get(R);tt.outputColorSpace=Y.outputColorSpace,tt.batching=Y.batching,tt.instancing=Y.instancing,tt.instancingColor=Y.instancingColor,tt.skinning=Y.skinning,tt.morphTargets=Y.morphTargets,tt.morphNormals=Y.morphNormals,tt.morphColors=Y.morphColors,tt.morphTargetsCount=Y.morphTargetsCount,tt.numClippingPlanes=Y.numClippingPlanes,tt.numIntersection=Y.numClipIntersection,tt.vertexAlphas=Y.vertexAlphas,tt.vertexTangents=Y.vertexTangents,tt.toneMapping=Y.toneMapping}function ps(R,Y,tt,it,et){Y.isScene!==!0&&(Y=kt),T.resetTextureUnits();let Ft=Y.fog,Vt=it.isMeshStandardMaterial?Y.environment:null,Kt=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Fi,Qt=(it.isMeshStandardMaterial?q:b).get(it.envMap||Vt),te=it.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,ie=!!tt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),se=!!tt.morphAttributes.position,ke=!!tt.morphAttributes.normal,wn=!!tt.morphAttributes.color,Se=ss;it.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Se=v.toneMapping);let Jn=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Le=Jn!==void 0?Jn.length:0,re=Pt.get(it),jr=m.state.lights;if(rt===!0&&(vt===!0||R!==M)){let We=R===M&&it.id===Z;Dt.setState(it,R,We)}let Ne=!1;it.version===re.__version?(re.needsLights&&re.lightsStateVersion!==jr.state.version||re.outputColorSpace!==Kt||et.isBatchedMesh&&re.batching===!1||!et.isBatchedMesh&&re.batching===!0||et.isInstancedMesh&&re.instancing===!1||!et.isInstancedMesh&&re.instancing===!0||et.isSkinnedMesh&&re.skinning===!1||!et.isSkinnedMesh&&re.skinning===!0||et.isInstancedMesh&&re.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&re.instancingColor===!1&&et.instanceColor!==null||re.envMap!==Qt||it.fog===!0&&re.fog!==Ft||re.numClippingPlanes!==void 0&&(re.numClippingPlanes!==Dt.numPlanes||re.numIntersection!==Dt.numIntersection)||re.vertexAlphas!==te||re.vertexTangents!==ie||re.morphTargets!==se||re.morphNormals!==ke||re.morphColors!==wn||re.toneMapping!==Se||gt.isWebGL2===!0&&re.morphTargetsCount!==Le)&&(Ne=!0):(Ne=!0,re.__version=it.version);let Ai=re.currentProgram;Ne===!0&&(Ai=Zs(it,Y,et));let xe=!1,$e=!1,gn=!1,Ie=Ai.getUniforms(),Ri=re.uniforms;if(lt.useProgram(Ai.program)&&(xe=!0,$e=!0,gn=!0),it.id!==Z&&(Z=it.id,$e=!0),xe||M!==R){Ie.setValue(U,"projectionMatrix",R.projectionMatrix),Ie.setValue(U,"viewMatrix",R.matrixWorldInverse);let We=Ie.map.cameraPosition;We!==void 0&&We.setValue(U,Zt.setFromMatrixPosition(R.matrixWorld)),gt.logarithmicDepthBuffer&&Ie.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&Ie.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,$e=!0,gn=!0)}if(et.isSkinnedMesh){Ie.setOptional(U,et,"bindMatrix"),Ie.setOptional(U,et,"bindMatrixInverse");let We=et.skeleton;We&&(gt.floatVertexTextures?(We.boneTexture===null&&We.computeBoneTexture(),Ie.setValue(U,"boneTexture",We.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}et.isBatchedMesh&&(Ie.setOptional(U,et,"batchingTexture"),Ie.setValue(U,"batchingTexture",et._matricesTexture,T));let js=tt.morphAttributes;if((js.position!==void 0||js.normal!==void 0||js.color!==void 0&&gt.isWebGL2===!0)&&I.update(et,tt,Ai),($e||re.receiveShadow!==et.receiveShadow)&&(re.receiveShadow=et.receiveShadow,Ie.setValue(U,"receiveShadow",et.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(Ri.envMap.value=Qt,Ri.flipEnvMap.value=Qt.isCubeTexture&&Qt.isRenderTargetTexture===!1?-1:1),$e&&(Ie.setValue(U,"toneMappingExposure",v.toneMappingExposure),re.needsLights&&Zl(Ri,gn),Ft&&it.fog===!0&&K.refreshFogUniforms(Ri,Ft),K.refreshMaterialUniforms(Ri,it,j,X,It),Nr.upload(U,Zr(re),Ri,T)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Nr.upload(U,Zr(re),Ri,T),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&Ie.setValue(U,"center",et.center),Ie.setValue(U,"modelViewMatrix",et.modelViewMatrix),Ie.setValue(U,"normalMatrix",et.normalMatrix),Ie.setValue(U,"modelMatrix",et.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let We=it.uniformsGroups;for(let Js=0,$a=We.length;Js<$a;Js++)if(gt.isWebGL2){let Ks=We[Js];Gt.update(Ks,Ai),Gt.bind(Ks,Ai)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ai}function Zl(R,Y){R.ambientLightColor.needsUpdate=Y,R.lightProbe.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function mn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(R,Y,tt){Pt.get(R.texture).__webglTexture=Y,Pt.get(R.depthTexture).__webglTexture=tt;let it=Pt.get(R);it.__hasExternalTextures=!0,it.__hasExternalTextures&&(it.__autoAllocateDepthBuffer=tt===void 0,it.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),it.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,Y){let tt=Pt.get(R);tt.__webglFramebuffer=Y,tt.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(R,Y=0,tt=0){P=R,C=Y,A=tt;let it=!0,et=null,Ft=!1,Vt=!1;if(R){let Qt=Pt.get(R);Qt.__useDefaultFramebuffer!==void 0?(lt.bindFramebuffer(U.FRAMEBUFFER,null),it=!1):Qt.__webglFramebuffer===void 0?T.setupRenderTarget(R):Qt.__hasExternalTextures&&T.rebindTextures(R,Pt.get(R.texture).__webglTexture,Pt.get(R.depthTexture).__webglTexture);let te=R.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Vt=!0);let ie=Pt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ie[Y])?et=ie[Y][tt]:et=ie[Y],Ft=!0):gt.isWebGL2&&R.samples>0&&T.useMultisampledRTT(R)===!1?et=Pt.get(R).__webglMultisampledFramebuffer:Array.isArray(ie)?et=ie[tt]:et=ie,E.copy(R.viewport),z.copy(R.scissor),J=R.scissorTest}else E.copy(ht).multiplyScalar(j).floor(),z.copy(ut).multiplyScalar(j).floor(),J=Tt;if(lt.bindFramebuffer(U.FRAMEBUFFER,et)&&gt.drawBuffers&&it&&lt.drawBuffers(R,et),lt.viewport(E),lt.scissor(z),lt.setScissorTest(J),Ft){let Qt=Pt.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Qt.__webglTexture,tt)}else if(Vt){let Qt=Pt.get(R.texture),te=Y||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Qt.__webglTexture,tt||0,te)}Z=-1},this.readRenderTargetPixels=function(R,Y,tt,it,et,Ft,Vt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=Pt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Vt!==void 0&&(Kt=Kt[Vt]),Kt){lt.bindFramebuffer(U.FRAMEBUFFER,Kt);try{let Qt=R.texture,te=Qt.format,ie=Qt.type;if(te!==li&&_t.convert(te)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let se=ie===Ra&&(ot.has("EXT_color_buffer_half_float")||gt.isWebGL2&&ot.has("EXT_color_buffer_float"));if(ie!==rs&&_t.convert(ie)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ie===ns&&(gt.isWebGL2||ot.has("OES_texture_float")||ot.has("WEBGL_color_buffer_float")))&&!se){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=R.width-it&&tt>=0&&tt<=R.height-et&&U.readPixels(Y,tt,it,et,_t.convert(te),_t.convert(ie),Ft)}finally{let Qt=P!==null?Pt.get(P).__webglFramebuffer:null;lt.bindFramebuffer(U.FRAMEBUFFER,Qt)}}},this.copyFramebufferToTexture=function(R,Y,tt=0){let it=Math.pow(2,-tt),et=Math.floor(Y.image.width*it),Ft=Math.floor(Y.image.height*it);T.setTexture2D(Y,0),U.copyTexSubImage2D(U.TEXTURE_2D,tt,0,0,R.x,R.y,et,Ft),lt.unbindTexture()},this.copyTextureToTexture=function(R,Y,tt,it=0){let et=Y.image.width,Ft=Y.image.height,Vt=_t.convert(tt.format),Kt=_t.convert(tt.type);T.setTexture2D(tt,0),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,tt.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,tt.unpackAlignment),Y.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,it,R.x,R.y,et,Ft,Vt,Kt,Y.image.data):Y.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,it,R.x,R.y,Y.mipmaps[0].width,Y.mipmaps[0].height,Vt,Y.mipmaps[0].data):U.texSubImage2D(U.TEXTURE_2D,it,R.x,R.y,Vt,Kt,Y.image),it===0&&tt.generateMipmaps&&U.generateMipmap(U.TEXTURE_2D),lt.unbindTexture()},this.copyTextureToTexture3D=function(R,Y,tt,it,et=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ft=R.max.x-R.min.x+1,Vt=R.max.y-R.min.y+1,Kt=R.max.z-R.min.z+1,Qt=_t.convert(it.format),te=_t.convert(it.type),ie;if(it.isData3DTexture)T.setTexture3D(it,0),ie=U.TEXTURE_3D;else if(it.isDataArrayTexture||it.isCompressedArrayTexture)T.setTexture2DArray(it,0),ie=U.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,it.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,it.unpackAlignment);let se=U.getParameter(U.UNPACK_ROW_LENGTH),ke=U.getParameter(U.UNPACK_IMAGE_HEIGHT),wn=U.getParameter(U.UNPACK_SKIP_PIXELS),Se=U.getParameter(U.UNPACK_SKIP_ROWS),Jn=U.getParameter(U.UNPACK_SKIP_IMAGES),Le=tt.isCompressedTexture?tt.mipmaps[et]:tt.image;U.pixelStorei(U.UNPACK_ROW_LENGTH,Le.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Le.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,R.min.x),U.pixelStorei(U.UNPACK_SKIP_ROWS,R.min.y),U.pixelStorei(U.UNPACK_SKIP_IMAGES,R.min.z),tt.isDataTexture||tt.isData3DTexture?U.texSubImage3D(ie,et,Y.x,Y.y,Y.z,Ft,Vt,Kt,Qt,te,Le.data):tt.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),U.compressedTexSubImage3D(ie,et,Y.x,Y.y,Y.z,Ft,Vt,Kt,Qt,Le.data)):U.texSubImage3D(ie,et,Y.x,Y.y,Y.z,Ft,Vt,Kt,Qt,te,Le),U.pixelStorei(U.UNPACK_ROW_LENGTH,se),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ke),U.pixelStorei(U.UNPACK_SKIP_PIXELS,wn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Se),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Jn),et===0&&it.generateMipmaps&&U.generateMipmap(ie),lt.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?T.setTextureCube(R,0):R.isData3DTexture?T.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?T.setTexture2DArray(R,0):T.setTexture2D(R,0),lt.unbindTexture()},this.resetState=function(){C=0,A=0,P=null,lt.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Kh?"display-p3":"srgb",e.unpackColorSpace=Ae.workingColorSpace===Rl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Qe?Is:_p}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Is?Qe:Fi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Rh=class extends Pa{};Rh.prototype.isWebGL1Renderer=!0;var gl=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new zt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},xl=class extends Hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},_l=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ch,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=gi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Tn=new D,hi=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=pi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=pi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=pi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=pi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),s=Te(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),s=Te(s,this.array),r=Te(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var La=class extends Bn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=hn,h=hn,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vi=class extends ae{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Rr=new Pe,Yf=new Pe,Bo=[],$f=new Un,ob=new Pe,va=new Ue,ya=new kn,vl=class extends Ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vi(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ob)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Un),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rr),$f.copy(t.boundingBox).applyMatrix4(Rr),this.boundingBox.union($f)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rr),ya.copy(t.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(ya)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(va.geometry=this.geometry,va.material=this.material,va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ya.copy(this.boundingSphere),ya.applyMatrix4(n),t.ray.intersectsSphere(ya)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rr),Yf.multiplyMatrices(n,Rr),va.matrixWorld=Yf,va.raycast(t,Bo);for(let o=0,a=Bo.length;o<a;o++){let l=Bo[o];l.instanceId=r,l.object=this,e.push(l)}Bo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new vi(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var ui=class extends os{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Zf=new D,jf=new D,Jf=new Pe,Qc=new Ds,ko=new kn,Ia=class extends Hn{constructor(t=new pe,e=new ui){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Zf.fromBufferAttribute(e,s-1),jf.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Zf.distanceTo(jf);t.setAttribute("lineDistance",new ye(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(s),ko.radius+=r,t.ray.intersectsSphere(ko)===!1)return;Jf.copy(s).invert(),Qc.copy(t.ray).applyMatrix4(Jf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new D,h=new D,d=new D,u=new D,f=this.isLineSegments?2:1,x=n.index,m=n.attributes.position;if(x!==null){let p=Math.max(0,o.start),w=Math.min(x.count,o.start+o.count);for(let v=p,y=w-1;v<y;v+=f){let C=x.getX(v),A=x.getX(v+1);if(c.fromBufferAttribute(m,C),h.fromBufferAttribute(m,A),Qc.distanceSqToSegment(c,h,u,d)>l)continue;u.applyMatrix4(this.matrixWorld);let Z=t.ray.origin.distanceTo(u);Z<t.near||Z>t.far||e.push({distance:Z,point:d.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,o.start),w=Math.min(m.count,o.start+o.count);for(let v=p,y=w-1;v<y;v+=f){if(c.fromBufferAttribute(m,v),h.fromBufferAttribute(m,v+1),Qc.distanceSqToSegment(c,h,u,d)>l)continue;u.applyMatrix4(this.matrixWorld);let A=t.ray.origin.distanceTo(u);A<t.near||A>t.far||e.push({distance:A,point:d.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Kf=new D,Qf=new D,yi=class extends Ia{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Kf.fromBufferAttribute(e,s),Qf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Kf.distanceTo(Qf);t.setAttribute("lineDistance",new ye(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ls=class extends os{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},tp=new Pe,Ch=new Ds,Ho=new kn,Go=new D,Us=class extends Hn{constructor(t=new pe,e=new ls){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(s),Ho.radius+=r,t.ray.intersectsSphere(Ho)===!1)return;tp.copy(s).invert(),Ch.copy(t.ray).applyMatrix4(tp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let x=u,_=f;x<_;x++){let m=c.getX(x);Go.fromBufferAttribute(d,m),ep(Go,m,l,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let x=u,_=f;x<_;x++)Go.fromBufferAttribute(d,x),ep(Go,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ep(i,t,e,n,s,r,o){let a=Ch.distanceSqToPoint(i);if(a<e){let l=new D;Ch.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,object:o})}}var kr=class extends Bn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ft:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new D,s=[],r=[],o=[],a=new D,l=new Pe;for(let f=0;f<=t;f++){let x=f/t;s[f]=this.getTangentAt(x,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(tn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,x))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(tn(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],f*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Da=class extends jn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e){let n=e||new ft,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ph=class extends Da{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function eu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Vo=new D,th=new eu,eh=new eu,nh=new eu,Lh=class extends jn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Vo.subVectors(s[0],s[1]).add(s[0]),c=Vo);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Vo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Vo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),x<1e-4&&(x=_),m<1e-4&&(m=_),th.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,x,_,m),eh.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,x,_,m),nh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,x,_,m)}else this.curveType==="catmullrom"&&(th.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),eh.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),nh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(th.calc(l),eh.calc(l),nh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function np(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function lb(i,t){let e=1-i;return e*e*t}function cb(i,t){return 2*(1-i)*i*t}function hb(i,t){return i*i*t}function Ea(i,t,e,n){return lb(i,t)+cb(i,e)+hb(i,n)}function ub(i,t){let e=1-i;return e*e*e*t}function db(i,t){let e=1-i;return 3*e*e*i*t}function fb(i,t){return 3*(1-i)*i*i*t}function pb(i,t){return i*i*i*t}function Ta(i,t,e,n,s){return ub(i,t)+db(i,e)+fb(i,n)+pb(i,s)}var yl=class extends jn{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ta(t,s.x,r.x,o.x,a.x),Ta(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ih=class extends jn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ta(t,s.x,r.x,o.x,a.x),Ta(t,s.y,r.y,o.y,a.y),Ta(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},bl=class extends jn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dh=class extends jn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ml=class extends jn{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ea(t,s.x,r.x,o.x),Ea(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uh=class extends jn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ea(t,s.x,r.x,o.x),Ea(t,s.y,r.y,o.y),Ea(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hr=class extends jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(np(a,l.x,c.x,h.x,d.x),np(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ft().fromArray(s))}return this}},Nh=Object.freeze({__proto__:null,ArcCurve:Ph,CatmullRomCurve3:Lh,CubicBezierCurve:yl,CubicBezierCurve3:Ih,EllipseCurve:Da,LineCurve:bl,LineCurve3:Dh,QuadraticBezierCurve:Ml,QuadraticBezierCurve3:Uh,SplineCurve:Hr}),Oh=class extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Nh[s.type]().fromJSON(s))}return this}},Ua=class extends Oh{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new bl(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ml(this.currentPoint.clone(),new ft(t,e),new ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new yl(this.currentPoint.clone(),new ft(t,e),new ft(n,s),new ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Hr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Da(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Na=class i extends pe{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=tn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new D,u=new ft,f=new D,x=new D,_=new D,m=0,p=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:m=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(x)}for(let w=0;w<=e;w++){let v=n+w*h*s,y=Math.sin(v),C=Math.cos(v);for(let A=0;A<=t.length-1;A++){d.x=t[A].x*y,d.y=t[A].y,d.z=t[A].x*C,o.push(d.x,d.y,d.z),u.x=w/e,u.y=A/(t.length-1),a.push(u.x,u.y);let P=l[3*A+0]*y,Z=l[3*A+1],M=l[3*A+0]*C;c.push(P,Z,M)}}for(let w=0;w<e;w++)for(let v=0;v<t.length-1;v++){let y=v+w*t.length,C=y,A=y+t.length,P=y+t.length+1,Z=y+1;r.push(C,A,Z),r.push(P,Z,A)}this.setIndex(r),this.setAttribute("position",new ye(o,3)),this.setAttribute("uv",new ye(a,2)),this.setAttribute("normal",new ye(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Sl=class i extends Na{constructor(t=1,e=1,n=4,s=8){let r=new Ua;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}};var Gn=class i extends pe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],x=0,_=[],m=n/2,p=0;w(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ye(d,3)),this.setAttribute("normal",new ye(u,3)),this.setAttribute("uv",new ye(f,2));function w(){let y=new D,C=new D,A=0,P=(e-t)/n;for(let Z=0;Z<=r;Z++){let M=[],E=Z/r,z=E*(e-t)+t;for(let J=0;J<=s;J++){let $=J/s,L=$*l+a,F=Math.sin(L),X=Math.cos(L);C.x=z*F,C.y=-E*n+m,C.z=z*X,d.push(C.x,C.y,C.z),y.set(F,P,X).normalize(),u.push(y.x,y.y,y.z),f.push($,1-E),M.push(x++)}_.push(M)}for(let Z=0;Z<s;Z++)for(let M=0;M<r;M++){let E=_[M][Z],z=_[M+1][Z],J=_[M+1][Z+1],$=_[M][Z+1];h.push(E,z,$),h.push(z,J,$),A+=6}c.addGroup(p,A,0),p+=A}function v(y){let C=x,A=new ft,P=new D,Z=0,M=y===!0?t:e,E=y===!0?1:-1;for(let J=1;J<=s;J++)d.push(0,m*E,0),u.push(0,E,0),f.push(.5,.5),x++;let z=x;for(let J=0;J<=s;J++){let L=J/s*l+a,F=Math.cos(L),X=Math.sin(L);P.x=M*X,P.y=m*E,P.z=M*F,d.push(P.x,P.y,P.z),u.push(0,E,0),A.x=F*.5+.5,A.y=X*.5*E+.5,f.push(A.x,A.y),x++}for(let J=0;J<s;J++){let $=C+J,L=z+J;y===!0?h.push(L,L+1,$):h.push(L+1,L,$),Z+=3}c.addGroup(p,Z,y===!0?1:2),p+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ki=class extends Ua{constructor(t){super(t),this.uuid=gi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ua().fromJSON(s))}return this}},mb={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Cp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,d,u,f;if(n&&(r=yb(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let x=e;x<s;x+=e)d=i[x],u=i[x+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Oa(r,o,e,a,l,f,0),o}};function Cp(i,t,e,n,s){let r,o;if(s===Lb(i,t,e,n)>0)for(r=t;r<e;r+=n)o=ip(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=ip(r,i[r],i[r+1],o);return o&&Il(o,o.next)&&(za(o),o=o.next),o}function Ns(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Il(e,e.next)||Ge(e.prev,e,e.next)===0)){if(za(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Oa(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Eb(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?xb(i,n,s,r):gb(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),za(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=_b(Ns(i),t,e),Oa(i,t,e,n,s,r,2)):o===2&&vb(i,t,e,n,s,r):Oa(Ns(i),t,e,n,s,r,1);break}}}function gb(i){let t=i.prev,e=i,n=i.next;if(Ge(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=u&&x.y>=d&&x.y<=f&&Ir(s,a,r,l,o,c,x.x,x.y)&&Ge(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function xb(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ge(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=a<l?a<c?a:c:l<c?l:c,x=h<d?h<u?h:u:d<u?d:u,_=a>l?a>c?a:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,p=Fh(f,x,t,e,n),w=Fh(_,m,t,e,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=p&&y&&y.z<=w;){if(v.x>=f&&v.x<=_&&v.y>=x&&v.y<=m&&v!==s&&v!==o&&Ir(a,h,l,d,c,u,v.x,v.y)&&Ge(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=_&&y.y>=x&&y.y<=m&&y!==s&&y!==o&&Ir(a,h,l,d,c,u,y.x,y.y)&&Ge(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=_&&v.y>=x&&v.y<=m&&v!==s&&v!==o&&Ir(a,h,l,d,c,u,v.x,v.y)&&Ge(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=w;){if(y.x>=f&&y.x<=_&&y.y>=x&&y.y<=m&&y!==s&&y!==o&&Ir(a,h,l,d,c,u,y.x,y.y)&&Ge(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function _b(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Il(s,r)&&Pp(s,n,n.next,r)&&Fa(s,r)&&Fa(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),za(n),za(n.next),n=i=r),n=n.next}while(n!==i);return Ns(n)}function vb(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Rb(o,a)){let l=Lp(o,a);o=Ns(o,o.next),l=Ns(l,l.next),Oa(o,t,e,n,s,r,0),Oa(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function yb(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Cp(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Ab(c));for(s.sort(bb),r=0;r<s.length;r++)e=Mb(s[r],e);return e}function bb(i,t){return i.x-t.x}function Mb(i,t){let e=Sb(i,t);if(!e)return t;let n=Lp(e,i);return Ns(n,n.next),Ns(e,e.next)}function Sb(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ir(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),Fa(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&wb(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function wb(i,t){return Ge(i.prev,i,t.prev)<0&&Ge(t.next,i,i.next)<0}function Eb(i,t,e,n){let s=i;do s.z===0&&(s.z=Fh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Tb(s)}function Tb(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Fh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ab(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ir(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Rb(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Cb(i,t)&&(Fa(i,t)&&Fa(t,i)&&Pb(i,t)&&(Ge(i.prev,i,t.prev)||Ge(i,t.prev,t))||Il(i,t)&&Ge(i.prev,i,i.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Il(i,t){return i.x===t.x&&i.y===t.y}function Pp(i,t,e,n){let s=Xo(Ge(i,t,e)),r=Xo(Ge(i,t,n)),o=Xo(Ge(e,n,i)),a=Xo(Ge(e,n,t));return!!(s!==r&&o!==a||s===0&&Wo(i,e,t)||r===0&&Wo(i,n,t)||o===0&&Wo(e,i,n)||a===0&&Wo(e,t,n))}function Wo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Xo(i){return i>0?1:i<0?-1:0}function Cb(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Pp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Fa(i,t){return Ge(i.prev,i,i.next)<0?Ge(i,t,i.next)>=0&&Ge(i,i.prev,t)>=0:Ge(i,t,i.prev)<0||Ge(i,i.next,t)<0}function Pb(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Lp(i,t){let e=new zh(i.i,i.x,i.y),n=new zh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ip(i,t,e,n){let s=new zh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function za(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Lb(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var xi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];sp(t),rp(n,t);let o=t.length;e.forEach(sp);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,rp(n,e[l]);let a=mb.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function sp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function rp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ba=class i extends pe{constructor(t=new ki([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ye(s,3)),this.setAttribute("uv",new ye(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:Ib,v,y=!1,C,A,P,Z;p&&(v=p.getSpacedPoints(h),y=!0,u=!1,C=p.computeFrenetFrames(h,!1),A=new D,P=new D,Z=new D),u||(m=0,f=0,x=0,_=0);let M=a.extractPoints(c),E=M.shape,z=M.holes;if(!xi.isClockWise(E)){E=E.reverse();for(let U=0,Mt=z.length;U<Mt;U++){let ot=z[U];xi.isClockWise(ot)&&(z[U]=ot.reverse())}}let $=xi.triangulateShape(E,z),L=E;for(let U=0,Mt=z.length;U<Mt;U++){let ot=z[U];E=E.concat(ot)}function F(U,Mt,ot){return Mt||console.error("THREE.ExtrudeGeometry: vec does not exist"),U.clone().addScaledVector(Mt,ot)}let X=E.length,j=$.length;function W(U,Mt,ot){let gt,lt,Wt,Pt=U.x-Mt.x,T=U.y-Mt.y,b=ot.x-U.x,q=ot.y-U.y,pt=Pt*Pt+T*T,mt=Pt*q-T*b;if(Math.abs(mt)>Number.EPSILON){let dt=Math.sqrt(pt),Ht=Math.sqrt(b*b+q*q),K=Mt.x-T/dt,at=Mt.y+Pt/dt,yt=ot.x-q/Ht,Dt=ot.y+b/Ht,st=((yt-K)*q-(Dt-at)*b)/(Pt*q-T*b);gt=K+Pt*st-U.x,lt=at+T*st-U.y;let Yt=gt*gt+lt*lt;if(Yt<=2)return new ft(gt,lt);Wt=Math.sqrt(Yt/2)}else{let dt=!1;Pt>Number.EPSILON?b>Number.EPSILON&&(dt=!0):Pt<-Number.EPSILON?b<-Number.EPSILON&&(dt=!0):Math.sign(T)===Math.sign(q)&&(dt=!0),dt?(gt=-T,lt=Pt,Wt=Math.sqrt(pt)):(gt=Pt,lt=T,Wt=Math.sqrt(pt/2))}return new ft(gt/Wt,lt/Wt)}let G=[];for(let U=0,Mt=L.length,ot=Mt-1,gt=U+1;U<Mt;U++,ot++,gt++)ot===Mt&&(ot=0),gt===Mt&&(gt=0),G[U]=W(L[U],L[ot],L[gt]);let ht=[],ut,Tt=G.concat();for(let U=0,Mt=z.length;U<Mt;U++){let ot=z[U];ut=[];for(let gt=0,lt=ot.length,Wt=lt-1,Pt=gt+1;gt<lt;gt++,Wt++,Pt++)Wt===lt&&(Wt=0),Pt===lt&&(Pt=0),ut[gt]=W(ot[gt],ot[Wt],ot[Pt]);ht.push(ut),Tt=Tt.concat(ut)}for(let U=0;U<m;U++){let Mt=U/m,ot=f*Math.cos(Mt*Math.PI/2),gt=x*Math.sin(Mt*Math.PI/2)+_;for(let lt=0,Wt=L.length;lt<Wt;lt++){let Pt=F(L[lt],G[lt],gt);Ct(Pt.x,Pt.y,-ot)}for(let lt=0,Wt=z.length;lt<Wt;lt++){let Pt=z[lt];ut=ht[lt];for(let T=0,b=Pt.length;T<b;T++){let q=F(Pt[T],ut[T],gt);Ct(q.x,q.y,-ot)}}}let Q=x+_;for(let U=0;U<X;U++){let Mt=u?F(E[U],Tt[U],Q):E[U];y?(P.copy(C.normals[0]).multiplyScalar(Mt.x),A.copy(C.binormals[0]).multiplyScalar(Mt.y),Z.copy(v[0]).add(P).add(A),Ct(Z.x,Z.y,Z.z)):Ct(Mt.x,Mt.y,0)}for(let U=1;U<=h;U++)for(let Mt=0;Mt<X;Mt++){let ot=u?F(E[Mt],Tt[Mt],Q):E[Mt];y?(P.copy(C.normals[U]).multiplyScalar(ot.x),A.copy(C.binormals[U]).multiplyScalar(ot.y),Z.copy(v[U]).add(P).add(A),Ct(Z.x,Z.y,Z.z)):Ct(ot.x,ot.y,d/h*U)}for(let U=m-1;U>=0;U--){let Mt=U/m,ot=f*Math.cos(Mt*Math.PI/2),gt=x*Math.sin(Mt*Math.PI/2)+_;for(let lt=0,Wt=L.length;lt<Wt;lt++){let Pt=F(L[lt],G[lt],gt);Ct(Pt.x,Pt.y,d+ot)}for(let lt=0,Wt=z.length;lt<Wt;lt++){let Pt=z[lt];ut=ht[lt];for(let T=0,b=Pt.length;T<b;T++){let q=F(Pt[T],ut[T],gt);y?Ct(q.x,q.y+v[h-1].y,v[h-1].x+ot):Ct(q.x,q.y,d+ot)}}}rt(),vt();function rt(){let U=s.length/3;if(u){let Mt=0,ot=X*Mt;for(let gt=0;gt<j;gt++){let lt=$[gt];Bt(lt[2]+ot,lt[1]+ot,lt[0]+ot)}Mt=h+m*2,ot=X*Mt;for(let gt=0;gt<j;gt++){let lt=$[gt];Bt(lt[0]+ot,lt[1]+ot,lt[2]+ot)}}else{for(let Mt=0;Mt<j;Mt++){let ot=$[Mt];Bt(ot[2],ot[1],ot[0])}for(let Mt=0;Mt<j;Mt++){let ot=$[Mt];Bt(ot[0]+X*h,ot[1]+X*h,ot[2]+X*h)}}n.addGroup(U,s.length/3-U,0)}function vt(){let U=s.length/3,Mt=0;It(L,Mt),Mt+=L.length;for(let ot=0,gt=z.length;ot<gt;ot++){let lt=z[ot];It(lt,Mt),Mt+=lt.length}n.addGroup(U,s.length/3-U,1)}function It(U,Mt){let ot=U.length;for(;--ot>=0;){let gt=ot,lt=ot-1;lt<0&&(lt=U.length-1);for(let Wt=0,Pt=h+m*2;Wt<Pt;Wt++){let T=X*Wt,b=X*(Wt+1),q=Mt+gt+T,pt=Mt+lt+T,mt=Mt+lt+b,dt=Mt+gt+b;Zt(q,pt,mt,dt)}}}function Ct(U,Mt,ot){l.push(U),l.push(Mt),l.push(ot)}function Bt(U,Mt,ot){kt(U),kt(Mt),kt(ot);let gt=s.length/3,lt=w.generateTopUV(n,s,gt-3,gt-2,gt-1);Jt(lt[0]),Jt(lt[1]),Jt(lt[2])}function Zt(U,Mt,ot,gt){kt(U),kt(Mt),kt(gt),kt(Mt),kt(ot),kt(gt);let lt=s.length/3,Wt=w.generateSideWallUV(n,s,lt-6,lt-3,lt-2,lt-1);Jt(Wt[0]),Jt(Wt[1]),Jt(Wt[3]),Jt(Wt[1]),Jt(Wt[2]),Jt(Wt[3])}function kt(U){s.push(l[U*3+0]),s.push(l[U*3+1]),s.push(l[U*3+2])}function Jt(U){r.push(U.x),r.push(U.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Db(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Nh[s.type]().fromJSON(s)),new i(n,t.options)}},Ib={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ft(r,o),new ft(a,l),new ft(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],x=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ft(o,1-l),new ft(c,1-d),new ft(u,1-x),new ft(_,1-p)]:[new ft(a,1-l),new ft(h,1-d),new ft(f,1-x),new ft(m,1-p)]}};function Db(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var wl=class i extends pe{constructor(t=new ki([new ft(0,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ye(s,3)),this.setAttribute("normal",new ye(r,3)),this.setAttribute("uv",new ye(o,2));function c(h){let d=s.length/3,u=h.extractPoints(e),f=u.shape,x=u.holes;xi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=x.length;m<p;m++){let w=x[m];xi.isClockWise(w)===!0&&(x[m]=w.reverse())}let _=xi.triangulateShape(f,x);for(let m=0,p=x.length;m<p;m++){let w=x[m];f=f.concat(w)}for(let m=0,p=f.length;m<p;m++){let w=f[m];s.push(w.x,w.y,0),r.push(0,0,1),o.push(w.x,w.y)}for(let m=0,p=_.length;m<p;m++){let w=_[m],v=w[0]+d,y=w[1]+d,C=w[2]+d;n.push(v,y,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Ub(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Ub(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var cs=class i extends pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new D,u=new D,f=[],x=[],_=[],m=[];for(let p=0;p<=n;p++){let w=[],v=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let C=0;C<=e;C++){let A=C/e;d.x=-t*Math.cos(s+A*r)*Math.sin(o+v*a),d.y=t*Math.cos(o+v*a),d.z=t*Math.sin(s+A*r)*Math.sin(o+v*a),x.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(A+y,1-v),w.push(c++)}h.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){let v=h[p][w+1],y=h[p][w],C=h[p+1][w],A=h[p+1][w+1];(p!==0||o>0)&&f.push(v,y,A),(p!==n-1||l<Math.PI)&&f.push(y,C,A)}this.setIndex(f),this.setAttribute("position",new ye(x,3)),this.setAttribute("normal",new ye(_,3)),this.setAttribute("uv",new ye(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var El=class extends pe{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new D,r=new D;if(t.index!==null){let o=t.attributes.position,a=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start,f=d.count;for(let x=u,_=u+f;x<_;x+=3)for(let m=0;m<3;m++){let p=a.getX(x+m),w=a.getX(x+(m+1)%3);s.fromBufferAttribute(o,p),r.fromBufferAttribute(o,w),ap(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,d=3*a+(c+1)%3;s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,d),ap(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new ye(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function ap(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}function qo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Nb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Gr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bh=class extends Gr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sf,endingEnd:sf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case rf:r=t,a=2*e-n;break;case af:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case rf:o=t,l=2*n-e;break;case af:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,x=(n-e)/(s-e),_=x*x,m=_*x,p=-u*m+2*u*_-u*x,w=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*x+1,v=(-1-f)*m+(1.5+f)*_+.5*x,y=f*m-f*_;for(let C=0;C!==a;++C)r[C]=p*o[h+C]+w*o[c+C]+v*o[l+C]+y*o[d+C];return r}},kh=class extends Gr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Hh=class extends Gr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},di=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qo(e,this.TimeBufferType),this.values=qo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qo(t.times,Array),values:qo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Hh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new kh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case jo:e=this.InterpolantFactoryMethodDiscrete;break;case Jo:e=this.InterpolantFactoryMethodLinear;break;case Pc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jo;case this.InterpolantFactoryMethodLinear:return Jo;case this.InterpolantFactoryMethodSmooth:return Pc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Nb(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let x=0;x!==n;++x){let _=e[d+x];if(_!==e[u+x]||_!==e[f+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=Jo;var Os=class extends di{};Os.prototype.ValueTypeName="bool";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=jo;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var Gh=class extends di{};Gh.prototype.ValueTypeName="color";var Vh=class extends di{};Vh.prototype.ValueTypeName="number";var Wh=class extends Gr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ci.slerpFlat(r,0,o,c-a,o,c,l);return r}},ka=class extends di{InterpolantFactoryMethodLinear(t){return new Wh(this.times,this.values,this.getValueSize(),t)}};ka.prototype.ValueTypeName="quaternion";ka.prototype.DefaultInterpolation=Jo;ka.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends di{};Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=jo;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Xh=class extends di{};Xh.prototype.ValueTypeName="vector";var qh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],x=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null}}},Ob=new qh,Yh=class{constructor(t){this.manager=t!==void 0?t:Ob,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Yh.DEFAULT_MATERIAL_NAME="__DEFAULT";var zs=class extends pe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var nu="\\[\\]\\.:\\/",Fb=new RegExp("["+nu+"]","g"),iu="[^"+nu+"]",zb="[^"+nu.replace("\\.","")+"]",Bb=/((?:WC+[\/:])*)/.source.replace("WC",iu),kb=/(WCOD+)?/.source.replace("WCOD",zb),Hb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",iu),Gb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",iu),Vb=new RegExp("^"+Bb+kb+Hb+Gb+"$"),Wb=["material","materials","bones","map"],$h=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Fb,"")}static parseTrackName(t){let e=Vb.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Wb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=$h;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wM=new Float32Array(1);var Bs=class extends _l{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Ha=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(tn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var op=new D,Yo=new D,Tl=class{constructor(t=new D,e=new D){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){op.subVectors(t,this.start),Yo.subVectors(this.end,this.start);let n=Yo.dot(Yo),r=Yo.dot(op)/n;return e&&(r=tn(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zh);var Ip={type:"change"},ru={type:"start"},Dp={type:"end"},Dl=new Ds,Up=new ai,Xb=Math.cos(70*Cl.DEG2RAD),Ul=class extends _i{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ks.ROTATE,MIDDLE:ks.DOLLY,RIGHT:ks.PAN},this.touches={ONE:Hs.ROTATE,TWO:Hs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(I){I.addEventListener("keydown",dt),this._domElementKeyEvents=I},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",dt),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(Ip),n.update(),r=s.NONE},this.update=function(){let I=new D,xt=new ci().setFromUnitVectors(t.up,new D(0,1,0)),St=xt.clone().invert(),_t=new D,Nt=new ci,Gt=new D,ne=2*Math.PI;return function(wt=null){let N=n.object.position;I.copy(N).sub(n.target),I.applyQuaternion(xt),a.setFromVector3(I),n.autoRotate&&r===s.NONE&&z(M(wt)),n.enableDamping?(a.theta+=l.theta*n.dampingFactor,a.phi+=l.phi*n.dampingFactor):(a.theta+=l.theta,a.phi+=l.phi);let At=n.minAzimuthAngle,Et=n.maxAzimuthAngle;isFinite(At)&&isFinite(Et)&&(At<-Math.PI?At+=ne:At>Math.PI&&(At-=ne),Et<-Math.PI?Et+=ne:Et>Math.PI&&(Et-=ne),At<=Et?a.theta=Math.max(At,Math.min(Et,a.theta)):a.theta=a.theta>(At+Et)/2?Math.max(At,a.theta):Math.min(Et,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&A||n.object.isOrthographicCamera?a.radius=G(a.radius):a.radius=G(a.radius*c),I.setFromSpherical(a),I.applyQuaternion(St),N.copy(n.target).add(I),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),h.set(0,0,0));let $t=!1;if(n.zoomToCursor&&A){let Xt=null;if(n.object.isPerspectiveCamera){let ue=I.length();Xt=G(ue*c);let me=ue-Xt;n.object.position.addScaledVector(y,me),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let ue=new D(C.x,C.y,0);ue.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),$t=!0;let me=new D(C.x,C.y,0);me.unproject(n.object),n.object.position.sub(me).add(ue),n.object.updateMatrixWorld(),Xt=I.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;Xt!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(Xt).add(n.object.position):(Dl.origin.copy(n.object.position),Dl.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(Dl.direction))<Xb?t.lookAt(n.target):(Up.setFromNormalAndCoplanarPoint(n.object.up,n.target),Dl.intersectPlane(Up,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),$t=!0);return c=1,A=!1,$t||_t.distanceToSquared(n.object.position)>o||8*(1-Nt.dot(n.object.quaternion))>o||Gt.distanceToSquared(n.target)>0?(n.dispatchEvent(Ip),_t.copy(n.object.position),Nt.copy(n.object.quaternion),Gt.copy(n.target),!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",at),n.domElement.removeEventListener("pointerdown",Pt),n.domElement.removeEventListener("pointercancel",b),n.domElement.removeEventListener("wheel",mt),n.domElement.removeEventListener("pointermove",T),n.domElement.removeEventListener("pointerup",b),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",dt),n._domElementKeyEvents=null)};let n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,o=1e-6,a=new Ha,l=new Ha,c=1,h=new D,d=new ft,u=new ft,f=new ft,x=new ft,_=new ft,m=new ft,p=new ft,w=new ft,v=new ft,y=new D,C=new ft,A=!1,P=[],Z={};function M(I){return I!==null?2*Math.PI/60*n.autoRotateSpeed*I:2*Math.PI/60/60*n.autoRotateSpeed}function E(I){let xt=Math.abs(I)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*xt)}function z(I){l.theta-=I}function J(I){l.phi-=I}let $=function(){let I=new D;return function(St,_t){I.setFromMatrixColumn(_t,0),I.multiplyScalar(-St),h.add(I)}}(),L=function(){let I=new D;return function(St,_t){n.screenSpacePanning===!0?I.setFromMatrixColumn(_t,1):(I.setFromMatrixColumn(_t,0),I.crossVectors(n.object.up,I)),I.multiplyScalar(St),h.add(I)}}(),F=function(){let I=new D;return function(St,_t){let Nt=n.domElement;if(n.object.isPerspectiveCamera){let Gt=n.object.position;I.copy(Gt).sub(n.target);let ne=I.length();ne*=Math.tan(n.object.fov/2*Math.PI/180),$(2*St*ne/Nt.clientHeight,n.object.matrix),L(2*_t*ne/Nt.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?($(St*(n.object.right-n.object.left)/n.object.zoom/Nt.clientWidth,n.object.matrix),L(_t*(n.object.top-n.object.bottom)/n.object.zoom/Nt.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function X(I){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c/=I:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function j(I){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c*=I:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function W(I,xt){if(!n.zoomToCursor)return;A=!0;let St=n.domElement.getBoundingClientRect(),_t=I-St.left,Nt=xt-St.top,Gt=St.width,ne=St.height;C.x=_t/Gt*2-1,C.y=-(Nt/ne)*2+1,y.set(C.x,C.y,1).unproject(n.object).sub(n.object.position).normalize()}function G(I){return Math.max(n.minDistance,Math.min(n.maxDistance,I))}function ht(I){d.set(I.clientX,I.clientY)}function ut(I){W(I.clientX,I.clientX),p.set(I.clientX,I.clientY)}function Tt(I){x.set(I.clientX,I.clientY)}function Q(I){u.set(I.clientX,I.clientY),f.subVectors(u,d).multiplyScalar(n.rotateSpeed);let xt=n.domElement;z(2*Math.PI*f.x/xt.clientHeight),J(2*Math.PI*f.y/xt.clientHeight),d.copy(u),n.update()}function rt(I){w.set(I.clientX,I.clientY),v.subVectors(w,p),v.y>0?X(E(v.y)):v.y<0&&j(E(v.y)),p.copy(w),n.update()}function vt(I){_.set(I.clientX,I.clientY),m.subVectors(_,x).multiplyScalar(n.panSpeed),F(m.x,m.y),x.copy(_),n.update()}function It(I){W(I.clientX,I.clientY),I.deltaY<0?j(E(I.deltaY)):I.deltaY>0&&X(E(I.deltaY)),n.update()}function Ct(I){let xt=!1;switch(I.code){case n.keys.UP:I.ctrlKey||I.metaKey||I.shiftKey?J(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(0,n.keyPanSpeed),xt=!0;break;case n.keys.BOTTOM:I.ctrlKey||I.metaKey||I.shiftKey?J(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(0,-n.keyPanSpeed),xt=!0;break;case n.keys.LEFT:I.ctrlKey||I.metaKey||I.shiftKey?z(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(n.keyPanSpeed,0),xt=!0;break;case n.keys.RIGHT:I.ctrlKey||I.metaKey||I.shiftKey?z(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(-n.keyPanSpeed,0),xt=!0;break}xt&&(I.preventDefault(),n.update())}function Bt(I){if(P.length===1)d.set(I.pageX,I.pageY);else{let xt=Yt(I),St=.5*(I.pageX+xt.x),_t=.5*(I.pageY+xt.y);d.set(St,_t)}}function Zt(I){if(P.length===1)x.set(I.pageX,I.pageY);else{let xt=Yt(I),St=.5*(I.pageX+xt.x),_t=.5*(I.pageY+xt.y);x.set(St,_t)}}function kt(I){let xt=Yt(I),St=I.pageX-xt.x,_t=I.pageY-xt.y,Nt=Math.sqrt(St*St+_t*_t);p.set(0,Nt)}function Jt(I){n.enableZoom&&kt(I),n.enablePan&&Zt(I)}function U(I){n.enableZoom&&kt(I),n.enableRotate&&Bt(I)}function Mt(I){if(P.length==1)u.set(I.pageX,I.pageY);else{let St=Yt(I),_t=.5*(I.pageX+St.x),Nt=.5*(I.pageY+St.y);u.set(_t,Nt)}f.subVectors(u,d).multiplyScalar(n.rotateSpeed);let xt=n.domElement;z(2*Math.PI*f.x/xt.clientHeight),J(2*Math.PI*f.y/xt.clientHeight),d.copy(u)}function ot(I){if(P.length===1)_.set(I.pageX,I.pageY);else{let xt=Yt(I),St=.5*(I.pageX+xt.x),_t=.5*(I.pageY+xt.y);_.set(St,_t)}m.subVectors(_,x).multiplyScalar(n.panSpeed),F(m.x,m.y),x.copy(_)}function gt(I){let xt=Yt(I),St=I.pageX-xt.x,_t=I.pageY-xt.y,Nt=Math.sqrt(St*St+_t*_t);w.set(0,Nt),v.set(0,Math.pow(w.y/p.y,n.zoomSpeed)),X(v.y),p.copy(w);let Gt=(I.pageX+xt.x)*.5,ne=(I.pageY+xt.y)*.5;W(Gt,ne)}function lt(I){n.enableZoom&&gt(I),n.enablePan&&ot(I)}function Wt(I){n.enableZoom&&gt(I),n.enableRotate&&Mt(I)}function Pt(I){n.enabled!==!1&&(P.length===0&&(n.domElement.setPointerCapture(I.pointerId),n.domElement.addEventListener("pointermove",T),n.domElement.addEventListener("pointerup",b)),yt(I),I.pointerType==="touch"?Ht(I):q(I))}function T(I){n.enabled!==!1&&(I.pointerType==="touch"?K(I):pt(I))}function b(I){Dt(I),P.length===0&&(n.domElement.releasePointerCapture(I.pointerId),n.domElement.removeEventListener("pointermove",T),n.domElement.removeEventListener("pointerup",b)),n.dispatchEvent(Dp),r=s.NONE}function q(I){let xt;switch(I.button){case 0:xt=n.mouseButtons.LEFT;break;case 1:xt=n.mouseButtons.MIDDLE;break;case 2:xt=n.mouseButtons.RIGHT;break;default:xt=-1}switch(xt){case ks.DOLLY:if(n.enableZoom===!1)return;ut(I),r=s.DOLLY;break;case ks.ROTATE:if(I.ctrlKey||I.metaKey||I.shiftKey){if(n.enablePan===!1)return;Tt(I),r=s.PAN}else{if(n.enableRotate===!1)return;ht(I),r=s.ROTATE}break;case ks.PAN:if(I.ctrlKey||I.metaKey||I.shiftKey){if(n.enableRotate===!1)return;ht(I),r=s.ROTATE}else{if(n.enablePan===!1)return;Tt(I),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(ru)}function pt(I){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;Q(I);break;case s.DOLLY:if(n.enableZoom===!1)return;rt(I);break;case s.PAN:if(n.enablePan===!1)return;vt(I);break}}function mt(I){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(I.preventDefault(),n.dispatchEvent(ru),It(I),n.dispatchEvent(Dp))}function dt(I){n.enabled===!1||n.enablePan===!1||Ct(I)}function Ht(I){switch(st(I),P.length){case 1:switch(n.touches.ONE){case Hs.ROTATE:if(n.enableRotate===!1)return;Bt(I),r=s.TOUCH_ROTATE;break;case Hs.PAN:if(n.enablePan===!1)return;Zt(I),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case Hs.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Jt(I),r=s.TOUCH_DOLLY_PAN;break;case Hs.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;U(I),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(ru)}function K(I){switch(st(I),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;Mt(I),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;ot(I),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;lt(I),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;Wt(I),n.update();break;default:r=s.NONE}}function at(I){n.enabled!==!1&&I.preventDefault()}function yt(I){P.push(I.pointerId)}function Dt(I){delete Z[I.pointerId];for(let xt=0;xt<P.length;xt++)if(P[xt]==I.pointerId){P.splice(xt,1);return}}function st(I){let xt=Z[I.pointerId];xt===void 0&&(xt=new ft,Z[I.pointerId]=xt),xt.set(I.pageX,I.pageY)}function Yt(I){let xt=I.pointerId===P[0]?P[1]:P[0];return Z[xt]}n.domElement.addEventListener("contextmenu",at),n.domElement.addEventListener("pointerdown",Pt),n.domElement.addEventListener("pointercancel",b),n.domElement.addEventListener("wheel",mt,{passive:!1}),this.update()}};var Np=new Un,Nl=new D,Hi=class extends zs{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new ye(t,3)),this.setAttribute("uv",new ye(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new Bs(e,6,1);return this.setAttribute("instanceStart",new hi(n,3,0)),this.setAttribute("instanceEnd",new hi(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new Bs(e,6,1);return this.setAttribute("instanceColorStart",new hi(n,3,0)),this.setAttribute("instanceColorEnd",new hi(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new El(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Np.setFromBufferAttribute(e),this.boundingBox.union(Np))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Nl.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Nl)),Nl.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Nl));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(t){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(t)}};Rt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ft(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Cn.line={uniforms:Pl.merge([Rt.common,Rt.fog,Rt.line]),vertexShader:`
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
		`};var Gi=class extends je{constructor(t){super({type:"LineMaterial",uniforms:Pl.clone(Cn.line.uniforms),vertexShader:Cn.line.vertexShader,fragmentShader:Cn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1))}};var Op=new D,Fp=new D,dn=new Ce,fn=new Ce,bi=new Ce,au=new D,ou=new Pe,pn=new Tl,zp=new D,Ol=new Un,Fl=new kn,Mi=new Ce,Si,Gs;function Bp(i,t,e){return Mi.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),Mi.multiplyScalar(1/Mi.w),Mi.x=Gs/e.width,Mi.y=Gs/e.height,Mi.applyMatrix4(i.projectionMatrixInverse),Mi.multiplyScalar(1/Mi.w),Math.abs(Math.max(Mi.x,Mi.y))}function qb(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,s.count);for(let a=0,l=o;a<l;a++){pn.start.fromBufferAttribute(s,a),pn.end.fromBufferAttribute(r,a),pn.applyMatrix4(e);let c=new D,h=new D;Si.distanceSqToSegment(pn.start,pn.end,h,c),h.distanceTo(c)<Gs*.5&&t.push({point:h,pointOnLine:c,distance:Si.origin.distanceTo(h),object:i,face:null,faceIndex:a,uv:null,uv1:null})}}function Yb(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,o=i.matrixWorld,a=i.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,h=Math.min(a.instanceCount,l.count),d=-t.near;Si.at(1,bi),bi.w=1,bi.applyMatrix4(t.matrixWorldInverse),bi.applyMatrix4(n),bi.multiplyScalar(1/bi.w),bi.x*=r.x/2,bi.y*=r.y/2,bi.z=0,au.copy(bi),ou.multiplyMatrices(t.matrixWorldInverse,o);for(let u=0,f=h;u<f;u++){if(dn.fromBufferAttribute(l,u),fn.fromBufferAttribute(c,u),dn.w=1,fn.w=1,dn.applyMatrix4(ou),fn.applyMatrix4(ou),dn.z>d&&fn.z>d)continue;if(dn.z>d){let v=dn.z-fn.z,y=(dn.z-d)/v;dn.lerp(fn,y)}else if(fn.z>d){let v=fn.z-dn.z,y=(fn.z-d)/v;fn.lerp(dn,y)}dn.applyMatrix4(n),fn.applyMatrix4(n),dn.multiplyScalar(1/dn.w),fn.multiplyScalar(1/fn.w),dn.x*=r.x/2,dn.y*=r.y/2,fn.x*=r.x/2,fn.y*=r.y/2,pn.start.copy(dn),pn.start.z=0,pn.end.copy(fn),pn.end.z=0;let _=pn.closestPointToPointParameter(au,!0);pn.at(_,zp);let m=Cl.lerp(dn.z,fn.z,_),p=m>=-1&&m<=1,w=au.distanceTo(zp)<Gs*.5;if(p&&w){pn.start.fromBufferAttribute(l,u),pn.end.fromBufferAttribute(c,u),pn.start.applyMatrix4(o),pn.end.applyMatrix4(o);let v=new D,y=new D;Si.distanceSqToSegment(pn.start,pn.end,y,v),e.push({point:y,pointOnLine:v,distance:Si.origin.distanceTo(y),object:i,face:null,faceIndex:u,uv:null,uv1:null})}}}var Wr=class extends Ue{constructor(t=new Hi,e=new Gi({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let o=0,a=0,l=e.count;o<l;o++,a+=2)Op.fromBufferAttribute(e,o),Fp.fromBufferAttribute(n,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Op.distanceTo(Fp);let r=new Bs(s,2,1);return t.setAttribute("instanceDistanceStart",new hi(r,1,0)),t.setAttribute("instanceDistanceEnd",new hi(r,1,1)),this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Si=t.ray;let o=this.matrixWorld,a=this.geometry,l=this.material;Gs=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),Fl.copy(a.boundingSphere).applyMatrix4(o);let c;if(n)c=Gs*.5;else{let d=Math.max(s.near,Fl.distanceToPoint(Si.origin));c=Bp(s,d,l.resolution)}if(Fl.radius+=c,Si.intersectsSphere(Fl)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Ol.copy(a.boundingBox).applyMatrix4(o);let h;if(n)h=Gs*.5;else{let d=Math.max(s.near,Ol.distanceToPoint(Si.origin));h=Bp(s,d,l.resolution)}Ol.expandByScalar(h),Si.intersectsBox(Ol)!==!1&&(n?qb(this,e):Yb(this,s,e))}};var Vs=class extends Hi{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setPositions(n),this}setColors(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setColors(n),this}fromLine(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}};var zl=class extends Wr{constructor(t=new Vs,e=new Gi({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}};function Bl(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new pe,c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let x=0;x<f.count;++x)d.push(f.getX(x)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=kp(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][u]);let x=kp(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function kp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let o=new t(r),a=0;for(let c=0;c<i.length;++c)o.set(i[c].array,a),a+=i[c].array.length;let l=new ae(o,e,n);return s!==void 0&&(l.gpuType=s),l}var lu={sunny:{grey:0,n:0},"clear-night":{grey:0,n:0},partlycloudy:{grey:.08,n:7},cloudy:{grey:.6,n:15,dark:.35},fog:{grey:.6,n:3,dark:.1,fog:1},windy:{grey:.1,n:6,gust:1},"windy-variant":{grey:.35,n:11,dark:.15,gust:1},rainy:{grey:.7,n:12,dark:.72,rain:.6},pouring:{grey:.9,n:16,dark:.92,rain:1},lightning:{grey:.85,n:12,dark:.85,bolt:1},"lightning-rainy":{grey:.95,n:15,dark:.9,rain:.8,bolt:1},hail:{grey:.8,n:12,dark:.7,snow:.6},snowy:{grey:.6,n:13,dark:.2,snow:1},"snowy-rainy":{grey:.75,n:13,dark:.4,rain:.4,snow:.5},exceptional:{grey:.3,n:6}},kl=Object.keys(lu),Hp={"clear-night":"clear",partlycloudy:"partly cloudy","windy-variant":"windy",pouring:"heavy rain",lightning:"thunder","lightning-rainy":"thunderstorm","snowy-rainy":"sleet",exceptional:""},Vp=i=>i in Hp?Hp[i]:i,Wp=(i,t)=>{let e=+i;return!isFinite(e)||i===null||i===""?0:e*({mph:.44704,"km/h":1/3.6,kn:.514444,kt:.514444,"ft/s":.3048}[t]||1)};async function Xp(i,t){let e=await fetch(`https://marine-api.open-meteo.com/v1/marine?latitude=${i.toFixed(1)}&longitude=${t.toFixed(1)}&current=wave_height,wave_direction`,{mode:"cors",credentials:"omit",signal:AbortSignal.timeout?.(15e3)});if(!e.ok)throw new Error("waves HTTP "+e.status);let n=(await e.json()).current||{};if(typeof n.wave_height!="number")throw new Error("no waves for this point");return{m:n.wave_height,from:typeof n.wave_direction=="number"?n.wave_direction:null}}var Ws=16,Gp=90,Xs=i=>{let t=Math.sin(i*127.1+11.7)*43758.5453;return t-Math.floor(t)};function qp({group:i,U:t,HALF:e,cell:n,topY:s}){let r={grey:0,n:0,dark:0,rain:0,snow:0,bolt:0,fog:0,wave:0},o={...r},a=!0,l={x:1,z:0,v:3},c=0,h=Array.from({length:Ws},()=>new Ce(0,0,0,0)),d={uCl:{value:h},uDark:{value:0},uLit:{value:-1},uRain:{value:0},uSnowf:{value:0},uFall:{value:1},uSlant:{value:new ft},uReal:{value:0},uC:{value:n}},u=($,L,F,X)=>new cs(X,14,10).scale(1,.82,1).translate($,L,F),f=Bl([u(0,.3,0,.62),u(-.62,.12,.08,.42),u(.64,.14,-.05,.46),u(.24,.12,.42,.4),u(-.26,.1,-.4,.4),u(1.02,.02,.1,.26),u(-1,.02,0,.25)]);{let $=f.attributes.position;for(let L=0;L<$.count;L++)$.setY(L,Math.max(-.08,$.getY(L)))}let x=new zs;x.index=f.index,x.attributes.position=f.attributes.position,x.attributes.normal=f.attributes.normal,x.instanceCount=Ws,x.setAttribute("aI",new vi(Float32Array.from({length:Ws},($,L)=>L),1));let _=new Ue(x,new je({uniforms:{...t,...d},fog:!1,vertexShader:`attribute float aI; uniform vec4 uCl[${Ws}]; varying vec3 vN, vV; varying float vY, vL; uniform float uLit; void main(){ vec4 c = uCl[int(aI + 0.5)]; vN = normal; vV = cameraPosition - (position * c.w + c.xyz); vY = position.y; vL = abs(uLit - aI) < 0.5 ? 1.0 : 0.0; gl_Position = projectionMatrix * viewMatrix * vec4(position * c.w + c.xyz, 1.0); }`,fragmentShader:`uniform vec3 uSun; uniform float uDark, uNight, uDusk, uReal, uTime; varying vec3 vN, vV; varying float vY, vL; void main(){ float l = dot(normalize(vN), uSun) + vY * 0.25;
      vec3 top = mix(vec3(1.0), vec3(0.42, 0.46, 0.55), uDark), low = mix(vec3(0.70, 0.80, 0.92), vec3(0.17, 0.20, 0.29), uDark), c = mix(low, top, uReal > 0.5 ? smoothstep(-0.7, 1.0, l) : smoothstep(0.10, 0.16, l)); c *= mix(vec3(1.0), vec3(1.12, 0.84, 0.76), uDusk * 0.6 * (1.0 - uNight)); c = mix(c, c * vec3(0.13, 0.19, 0.38), uNight); c = mix(c, vec3(1.0, 0.95, 0.72), vL * 0.65);
      gl_FragColor = vec4(c, uReal > 0.5 ? smoothstep(0.05, 0.85, dot(normalize(vN), normalize(vV))) * 0.8 : 1.0);
      #include <colorspace_fragment>
    }`}));_.frustumCulled=!1,i.add(_);let m=new Gn(1,1,1,4,1),p=new zs,w=Ws*Gp,v=new Float32Array(w*4);p.index=m.index,p.attributes.position=m.attributes.position,p.instanceCount=w;for(let $=0;$<w;$++){let L=Xs($)*Math.PI*2,F=Math.sqrt(Xs($+.3));v.set([Math.cos(L)*F*1.05,Math.sin(L)*F*.6,Xs($+.6),Math.floor($/Gp)],$*4)}p.setAttribute("aO",new vi(v,4));let y=new Ue(p,new je({uniforms:{...t,...d},transparent:!0,depthWrite:!1,fog:!1,vertexShader:`attribute vec4 aO; uniform vec4 uCl[${Ws}]; uniform vec2 uSlant; uniform float uTime, uRain, uSnowf, uFall, uC; varying float vS, vF;
      void main(){ vec4 c = uCl[int(aO.w + 0.5)]; float pick = fract(aO.z * 7.31), tot = max(uRain + uSnowf, 0.001); vS = step(uRain / tot, pick); float on = step(fract(aO.z * 13.7), min(1.0, tot)) * step(0.01, c.w);
        float f = fract(aO.z + uTime * mix(0.95, 0.16, vS)), H = max(c.y, 1.0); vF = f;
        vec3 size = mix(vec3(24.0, 620.0, 24.0), vec3(62.0, 62.0, 62.0), vS) * uC * on * smoothstep(500.0, 1300.0, c.w / uC), p = position * size;
        p.xz += uSlant * p.y; vec3 o = vec3(c.x + aO.x * c.w, c.y - f * H, c.z + aO.y * c.w); o.xz -= uSlant * f * H * -1.0; o.x += vS * sin(uTime * 1.3 + aO.z * 40.0) * 160.0 * uC;
        gl_Position = projectionMatrix * viewMatrix * vec4(o + p, 1.0); }`,fragmentShader:`uniform float uNight; varying float vS, vF; void main(){ gl_FragColor = vec4(mix(vec3(0.55, 0.80, 1.0), vec3(1.0), vS) * mix(vec3(1.0), vec3(0.32, 0.42, 0.66), uNight), mix(0.8, 0.95, vS) * smoothstep(0.0, 0.06, vF));
      #include <colorspace_fragment>
    }`}));y.frustumCulled=!1,y.renderOrder=5,i.add(y);let C=[[.08,0],[-.22,-.42],[0,-.42],[-.26,-1],[.24,-.32],[.04,-.32],[.3,0]],A=new Ue(new wl(new ki(C.map(([$,L])=>new ft($,L)))),new Bi({color:"#ffe14d",side:Pn,fog:!1}));A.frustumCulled=!1,A.visible=!1,i.add(A);let P=0,Z=0,M=new D;function E($){let L=lu[$.condition]||lu.sunny;for(let j of["grey","n","dark","rain","snow","bolt","fog"])o[j]=L[j]||0;let F=Math.max($.wind||0,L.gust?9:0),X=(($.windFrom??270)+180)*Math.PI/180;l={x:Math.sin(X),z:-Math.cos(X),v:F},o.wave=Math.max(0,Math.min(8,$.wave??Math.min(3,.021*F*F))),a&&(Object.assign(r,o),a=!1)}function z($,L,F,X){let j=X.position,W=Math.min(.5,Math.max(0,$-c));c=$;let G=F?1:1-Math.exp(-W*1.2);for(let rt in r)r[rt]+=(o[rt]-r[rt])*G;d.uDark.value=r.dark,d.uRain.value=r.rain,d.uSnowf.value=r.snow;let ht=Math.min(.55,l.v*.03);d.uSlant.value.set(l.x*ht,l.z*ht);let ut=e*2,Tt=(60+l.v*22)*n,Q=s(L)+2300*n;for(let rt=0;rt<Ws;rt++){let vt=(Xs(rt+3.1)+$*Tt/ut*(.8+Xs(rt+9)*.4))%1-.5,It=(rt*.618034%1-.5)*.94,Ct=(l.x*vt-l.z*It)*ut*1.02,Bt=(l.z*vt+l.x*It)*ut*1.02,Zt=Math.min(e-Math.abs(Ct),e-Math.abs(Bt))/e,kt=Math.max(0,Math.min(1,Zt*7)),Jt=Math.max(0,Math.min(1,(Math.hypot(Ct,Bt)/e-.16)*6)),U=Math.max(0,Math.min(1,r.n-rt)),Mt=Q+Xs(rt+5)*1500*n,ot=Math.hypot(j.x-Ct,j.y-Mt,j.z-Bt),gt=Math.max(0,(j.y-Mt)/ot),lt=j.y<Mt||X.userData.flying?Math.max(0,Math.min(1,(ot/n-2500)/2500)):Math.max(0,Math.min(1,(ot/n-15e3)/12e3));h[rt].set(Ct,Mt,Bt,kt*Jt*U*lt*(1-.45*gt*gt)*(1500+Xs(rt+7)*1100)*n)}if(_.visible=r.n>.02,y.visible=r.rain+r.snow>.02,r.bolt>.5&&!F){if($>P){let rt=Array.from(h.keys()).filter(vt=>h[vt].w<900*n?!1:(M.set(h[vt].x,h[vt].y,h[vt].z).project(X),M.z<1&&Math.abs(M.x)<.92&&Math.abs(M.y)<.95));if(P=rt.length?$+2.5+Math.random()*4:$+.5,rt.length){let vt=rt[Math.floor(Math.random()*rt.length)],It=h[vt];A.position.set(It.x,It.y,It.z),A.scale.set(It.w*1.1,It.y*.82,1),Z=$+.38,d.uLit.value=vt}}A.visible=$<Z,A.visible||(d.uLit.value=-1)}else A.visible=!1,d.uLit.value=-1;return r}function J($){d.uReal.value=$?1:0,_.material.transparent=$,_.material.depthWrite=!$,_.renderOrder=$?4:0,_.material.needsUpdate=!0}return{set:E,setReal:J,update:z,face($){A.rotation.y=Math.atan2($.x-A.position.x,$.z-A.position.z)},off(){_.visible=y.visible=A.visible=!1}}}var Xr=new D(-.72,.52,.42).normalize(),wi={zenith:"#4aa8e0",horizon:"#ffe9c4",below:"#8fd0d8",shade:"#3b4f94"},be=i=>({value:new zt(i)}),Hl=`
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ return vnoise(p) * 0.55 + vnoise(p * 2.13 + 7.1) * 0.29 + vnoise(p * 4.31 + 3.7) * 0.16; }
/* Swell: long crests that bend a little, travelling along uWaveDir. The same phase moves the water and paints it. */
float swell(vec2 p, vec2 dir, float cell, float t){ vec2 q = p / cell; float a = dot(q, dir), b = dot(q, vec2(-dir.y, dir.x)); return a * 0.00262 + 1.15 * sin(b * 0.00058 + 0.7) + 0.5 * sin(b * 0.00143 + a * 0.0003) - t * 0.75; }
float stepAA(float e, float x){ float w = max(fwidth(x), 1e-5); return smoothstep(e - w, e + w, x); }`,$b="float swell(vec2 p, vec2 dir, float cell, float t){ vec2 q = p / cell; float a = dot(q, dir), b = dot(q, vec2(-dir.y, dir.x)); return a * 0.00262 + 1.15 * sin(b * 0.00058 + 0.7) + 0.5 * sin(b * 0.00143 + a * 0.0003) - t * 0.75; }";function cu(i,t,e){let n=a=>{let l=new Float32Array(t*t);for(let d=0;d<l.length;d++)l[d]=a(d)?1e6:0;let c=e,h=e*Math.SQRT2;for(let d=0;d<t;d++)for(let u=0;u<t;u++){let f=d*t+u,x=l[f];u&&(x=Math.min(x,l[f-1]+c)),d&&(x=Math.min(x,l[f-t]+c),u&&(x=Math.min(x,l[f-t-1]+h)),u<t-1&&(x=Math.min(x,l[f-t+1]+h))),l[f]=x}for(let d=t-1;d>=0;d--)for(let u=t-1;u>=0;u--){let f=d*t+u,x=l[f];u<t-1&&(x=Math.min(x,l[f+1]+c)),d<t-1&&(x=Math.min(x,l[f+t]+c),u<t-1&&(x=Math.min(x,l[f+t+1]+h)),u&&(x=Math.min(x,l[f+t-1]+h))),l[f]=x}return l},s=n(a=>i[a]),r=n(a=>!i[a]),o=new Float32Array(t*t);for(let a=0;a<o.length;a++)o[a]=i[a]?s[a]-e/2:e/2-r[a];return o}function Gl(i,t){let e=new Float32Array(t*t),n=new Float32Array(t*t),s=r=>r<0?0:r>t-1?t-1:r;for(let r=0;r<t;r++)for(let o=0;o<t;o++)e[r*t+o]=(i[r*t+s(o-1)]+2*i[r*t+o]+i[r*t+s(o+1)])/4;for(let r=0;r<t;r++)for(let o=0;o<t;o++)n[r*t+o]=(e[s(r-1)*t+o]+2*e[r*t+o]+e[s(r+1)*t+o])/4;return n}var Yp=`attribute vec2 aGrad; attribute float aElev, aCoast, aShadow; uniform float uWave, uCell, uHalf, uTime; uniform vec2 uWaveDir; varying vec2 vG, vP; varying float vE, vC, vS, vZ; ${$b}
      void main(){ vG = aGrad; vE = aElev; vC = aCoast; vS = aShadow; vP = position.xz; vec3 P = position;
        if (aCoast > 0.0 && uWave > 0.01) { float lee = smoothstep(200.0, 2600.0, aCoast / uCell) * smoothstep(0.0, 1800.0 * uCell, uHalf - max(abs(P.x), abs(P.z))); P.y += lee * uWave * 42.0 * uCell * (1.0 + sin(swell(P.xz, uWaveDir, uCell, uTime))); }
        vec4 m = viewMatrix * vec4(P, 1.0); vZ = -m.z; gl_Position = projectionMatrix * m; }`;function $p(i,t){let e=new La(i,t,t,Jh);return e.minFilter=e.magFilter=Dn,e.unpackAlignment=1,e.needsUpdate=!0,e}function jp({scene:i,posAttr:t,index:e,dem:n,N:s,HALF:r,STEP:o,lat:a,minE:l,maxE:c,maxAircraft:h}){let d=new mi;d.visible=!1,i.add(d);let u={uTime:{value:0},uSun:{value:Xr},uHorizon:be(wi.horizon),uShade:be(wi.shade),uFog:{value:new ft(2e4,8e4)},uHaze:{value:.8},uNight:{value:0},uDusk:{value:0},uMoon:{value:new ft(1,0)},uMoonAt:{value:new D(0,1,0)},uMoonSun:{value:new D(1,0,0)},uGrey:{value:0},uWhite:{value:0},uWave:{value:0},uWaveDir:{value:new ft(1,0)},uHalf:{value:r},uCell:{value:r/24e3}},f={...u,uZenith:be(wi.zenith),uBelow:be(wi.below)},x=new Ue(new cs(1e3,32,20),new je({side:un,depthWrite:!1,depthTest:!1,fog:!1,uniforms:f,vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }",fragmentShader:`uniform vec3 uZenith, uHorizon, uBelow, uSun; uniform float uGrey, uNight, uTime; uniform vec2 uMoon; uniform vec3 uMoonAt, uMoonSun; varying vec3 vD; ${Hl}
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
      }`}));x.frustumCulled=!1,x.renderOrder=-10,d.add(x);let _=Gl(Gl(Float32Array.from(n,K=>Math.max(0,K)),s),s),m=Uint8Array.from(n,K=>K<=0?1:0),p=new Float32Array(s*s*2),w=Float32Array.from(n),v=Gl(cu(m,s,o),s),y=new Float32Array(s*s);for(let K=0;K<s;K++)for(let at=0;at<s;at++){let yt=K*s+at,Dt=Math.max(0,at-1),st=Math.min(s-1,at+1),Yt=Math.max(0,K-1),I=Math.min(s-1,K+1);p[yt*2]=(_[K*s+st]-_[K*s+Dt])/((st-Dt)*o),p[yt*2+1]=(_[I*s+at]-_[Yt*s+at])/((I-Yt)*o)}let C=new pe;C.setAttribute("position",t),C.setIndex(e),C.setAttribute("aGrad",new ae(p,2)),C.setAttribute("aElev",new ae(w,1));let A=new ae(v,1);C.setAttribute("aCoast",A);let P=new ae(y,1);C.setAttribute("aShadow",P);let Z=Math.max(400,5200-55*Math.abs(a)),M=Math.max(0,l),E=Math.max(c,M+60),z={...u,uEx:{value:1},uRange:{value:new ft(M,E)},uSnow:{value:Z},uLamp:{value:1},cSand:be("#f6dc9a"),cG1:be("#b9dc68"),cG2:be("#86c95a"),cG3:be("#4fae5c"),cG4:be("#2f8f62"),cAlp:be("#c3b36f"),cRock:be("#a98d78"),cRock2:be("#8d7470"),cSnow:be("#fbfdff"),cS1:be("#7fe3d6"),cS2:be("#45c3d6"),cS3:be("#2a9ccb"),cS4:be("#2279b5"),cFoam:be("#f4fffb"),uLake:{value:$p(new Uint8Array(1),1)},uFine:{value:new ft(1,1)}},J=new Ue(C,new je({uniforms:z,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,fog:!1,vertexShader:Yp,fragmentShader:`uniform float uHaze, uTime, uEx, uSnow, uCell, uHalf, uGrey, uWhite, uWave, uNight, uDusk, uLamp; uniform vec2 uWaveDir; uniform sampler2D uLake; uniform vec2 uRange, uFog, uFine; uniform vec3 uSun, uHorizon, uShade;
      uniform vec3 cSand, cG1, cG2, cG3, cG4, cAlp, cRock, cRock2, cSnow, cS1, cS2, cS3, cS4, cFoam;
      varying vec2 vG, vP; varying float vE, vC, vS, vZ; ${Hl}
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
        c = mix(c, uHorizon, smoothstep(uFog.x, uFog.y, vZ) * uHaze);
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`}));J.frustumCulled=!1,d.add(J);let $=new La(new Uint8Array([90,100,80,255]),1,1);$.colorSpace=Qe,$.needsUpdate=!0;let L={...z,uSat:{value:$},uSat2:{value:$},uSatOn:{value:0},uSat2On:{value:0},uIn:{value:1},uTint:{value:new Ce(1,1,1,1)}},F=J.material,X=new je({uniforms:L,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,fog:!1,vertexShader:Yp,fragmentShader:`uniform float uHaze, uTime, uEx, uCell, uHalf, uGrey, uWhite, uWave, uNight, uDusk, uSatOn, uSat2On, uIn; uniform vec2 uWaveDir, uFog, uRange; uniform vec3 uSun, uHorizon; uniform vec4 uTint; uniform sampler2D uSat, uSat2;
      varying vec2 vG, vP; varying float vE, vC, vS, vZ; ${Hl}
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
        c = mix(c, uHorizon, smoothstep(uFog.x, uFog.y, vZ) * uHaze * 0.975);
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`}),j=r*.075,W=(s-1)*4,G=new Float32Array(W*6*3),ht=new Float32Array(W*6),ut=new Float32Array(W*6),Tt=new Float32Array(W*6*3),Q=[];for(let[K,at]of[[yt=>(s-1)*s+yt,[0,1]],[yt=>s-1-yt,[0,-1]],[yt=>(s-1-yt)*s+s-1,[1,0]],[yt=>yt*s,[-1,0]]])for(let yt=0;yt<s-1;yt++)Q.push([K(yt),K(yt+1),at]);let rt=new pe;for(let[K,at,yt]of[["position",G,3],["aTop",ht,1],["aSea",ut,1],["normal",Tt,3]])rt.setAttribute(K,new ae(at,yt));let vt=new Ue(rt,new je({side:Pn,fog:!1,uniforms:{...u,uDepth:{value:j},c1:be("#6fb557"),c2:be("#b98556"),c3:be("#9a6a48"),c4:be("#7b5342"),cW:be("#3fb2d2"),cW2:be("#2a86bd"),cSand:be("#e6c787")},vertexShader:"attribute float aTop, aSea; varying float vT, vW, vZ; varying vec3 vP, vN; void main(){ vT = aTop; vW = aSea; vP = position; vN = normal; vec4 m = viewMatrix * vec4(position, 1.0); vZ = -m.z; gl_Position = projectionMatrix * m; }",fragmentShader:`uniform float uHaze, uDepth, uNight, uDusk; uniform vec2 uFog; uniform vec3 uSun, uHorizon, uShade, c1, c2, c3, c4, cW, cW2, cSand; varying float vT, vW, vZ; varying vec3 vP, vN; ${Hl}
      void main(){ float along = (vP.x + vP.z) / uDepth, w = fbm(vec2(along * 1.6, vP.y / uDepth * 2.0)) - 0.5, d = (vT - vP.y) / uDepth, y = -vP.y / uDepth + w * 0.16;
        vec3 soil = mix(c1, c2, stepAA(0.055, d + w * 0.04)); soil = mix(soil, c3, stepAA(0.34, y)); soil = mix(soil, c4, stepAA(0.70, y));
        vec3 sea = mix(cW, cW2, stepAA(0.22, y)); sea = mix(sea, cSand, stepAA(0.58, y)); sea = mix(sea, c3, stepAA(0.74, y));
        vec3 c = mix(soil, sea, stepAA(0.5, vW)); float l = dot(vN, uSun);
        c = mix(c, c * mix(vec3(1.0), uShade * 2.4, 0.5) * 0.72, 1.0 - smoothstep(0.0, 0.05, l));
        c = mix(c, c * vec3(0.13, 0.215, 0.45) + vec3(0.002, 0.007, 0.024), uNight) * mix(vec3(1.0), vec3(1.30, 0.80, 0.66), uDusk * (1.0 - uNight));
        c = mix(c, uHorizon, smoothstep(uFog.x, uFog.y, vZ) * uHaze);
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`}));vt.frustumCulled=!1,d.add(vt);function It(K){z.uEx.value=K;let at=t.array,yt=Math.abs(Xr.x),Dt=Math.abs(Xr.z),st=Xr.x>0?1:-1,Yt=Xr.z>0?1:-1,I=Dt/yt,xt=o*Math.hypot(1,I)*Xr.y/Math.hypot(yt,Dt),St=new Float32Array(s*s);for(let Gt=0;Gt<s;Gt++){let ne=st>0?s-1-Gt:Gt;for(let qt=0;qt<s;qt++){let wt=qt*s+ne,N=at[wt*3+1],At=N,Et=qt+Yt*I;if(Gt&&Et>=0&&Et<=s-1){let $t=Math.min(s-2,Math.floor(Et)),Xt=Et-$t,ue=ne+st;At=Math.max(N,St[$t*s+ue]*(1-Xt)+St[($t+1)*s+ue]*Xt-xt)}St[wt]=At,y[wt]=At-N}}P.needsUpdate=!0;let _t=0,Nt=(Gt,ne,qt)=>{G.set([at[Gt*3],ne,at[Gt*3+2]],_t*3),Tt.set([qt[0],0,qt[1]],_t*3),ht[_t]=at[Gt*3+1],ut[_t]=m[Gt],_t++};for(let[Gt,ne,qt]of Q){let wt=at[Gt*3+1],N=at[ne*3+1];Nt(Gt,wt,qt),Nt(Gt,-j,qt),Nt(ne,N,qt),Nt(ne,N,qt),Nt(Gt,-j,qt),Nt(ne,-j,qt)}for(let Gt of["position","aTop","aSea","normal"])rt.attributes[Gt].needsUpdate=!0}function Ct({sea:K,lake:at,m:yt,fine:Dt}){for(let st=0;st<m.length;st++)m[st]=n[st]<=0&&K[st]?1:0;if(at.includes(1)){let st=cu(at,yt,Dt),Yt=new Uint8Array(yt*yt);for(let I=0;I<Yt.length;I++)Yt[I]=Math.max(0,Math.min(255,Math.round(128+st[I]/8)));z.uLake.value.dispose(),z.uLake.value=$p(Yt,yt),z.uFine.value.set(Dt,yt)}v.set(Gl(cu(m,s,o),s)),A.needsUpdate=!0,It(z.uEx.value)}let Bt=qp({group:d,U:u,HALF:r,cell:r/24e3,topY:K=>c*K}),Zt={zenith:new zt(wi.zenith),horizon:new zt(wi.horizon),below:new zt(wi.below)},kt={zenith:new zt("#7f93a6"),horizon:new zt("#d3dbe0"),below:new zt("#93a9b4")},Jt=!1;function U(K){if(Jt=!!K,!K){Bt.off(),u.uGrey.value=u.uWhite.value=u.uWave.value=0,gt(0);return}if(Bt.set(K),K.waveFrom!==null&&K.waveFrom!==void 0||K.windFrom!==void 0){let at=((K.waveFrom??K.windFrom)+180)*Math.PI/180;u.uWaveDir.value.set(Math.sin(at),-Math.cos(at))}}let Mt={dusk:["#5566b0","#ff9d63","#7a78ab"],night:["#070f2b","#22376c","#0e1d42"],murk:["#0d1424","#1e2a44","#111b30"]},ot=new zt;for(let K in Mt)Mt[K]=Mt[K].map(at=>new zt(at));function gt(K){let at=u.uNight.value,yt=u.uDusk.value*(1-.75*K);[[f.uZenith,"zenith"],[u.uHorizon,"horizon"],[f.uBelow,"below"]].forEach(([Dt,st],Yt)=>Dt.value.lerpColors(Zt[st],kt[st],K).lerp(Mt.night[Yt],at).lerp(ot.copy(Mt.murk[Yt]),at*K).lerp(Mt.dusk[Yt],yt*(1-.55*at)*.85)),lt&&f.uBelow.value.copy(u.uHorizon.value)}let lt=!1;function Wt(K){K!==lt&&(lt=K,u.uHaze.value=K?1:.8,gt(u.uGrey.value))}function Pt(K,at,yt){u.uNight.value=K,u.uDusk.value=at,u.uMoon.value.set(yt.lit,Math.max(0,Math.min(1,(yt.up+1.5)/2))),u.uMoonAt.value.copy(yt.at),u.uMoonSun.value.copy(yt.toSun),gt(u.uGrey.value)}function T(){let K=-1;for(let at=0;at<v.length;at++)m[at]&&(K<0||v[at]>v[K])&&(K=at);return K<0||v[K]<2e3?null:{x:-r+K%s*o,z:-r+Math.floor(K/s)*o}}let b={cartoon:["#6fb557","#b98556","#9a6a48","#7b5342","#3fb2d2","#2a86bd","#e6c787"],real:["#4a5138","#5b5140","#4b4236","#3a342c","#1f5468","#123a50","#6f6552"]},q={cartoon:[wi.zenith,wi.horizon,wi.below],real:["#3f7fc0","#d9e4ec","#aebfca"]},pt=!1;function mt(K){K!==pt&&(pt=K,J.material=K?X:F,Bt.setReal(K),["c1","c2","c3","c4","cW","cW2","cSand"].forEach((at,yt)=>vt.material.uniforms[at].value.set(b[K?"real":"cartoon"][yt])),["zenith","horizon","below"].forEach((at,yt)=>Zt[at].set(q[K?"real":"cartoon"][yt])),gt(u.uGrey.value))}function dt(K,at,yt,Dt){let st=new kr(K);st.colorSpace=Qe,st.flipY=!1,st.anisotropy=Dt,yt?(L.uSat2.value=st,L.uIn.value=yt,L.uSat2On.value=1):(L.uSat.value=st,L.uSatOn.value=1),at?L.uTint.value.set(1.12,1.12,1.08,1.12):L.uTint.value.set(1.35,1.45,1.5,.92)}let Ht=Jb(d,u,h);return{group:d,setHeights:It,setWater:Ct,fleet:Ht,room(K,at){let yt=Math.round((K+r)/o),Dt=Math.round((at+r)/o);return yt<0||Dt<0||yt>=s||Dt>=s?-1:v[Dt*s+yt]},setWeather:U,openWater:T,setSky:Pt,setFlying:Wt,setReal:mt,setPicture:dt,lamp(K){z.uLamp.value=K?1:0},update(K,at,yt,Dt,st){u.uTime.value=K;let Yt=0;if(Jt){let I=Bt.update(K,z.uEx.value,st,Dt);Yt=I.fog,u.uGrey.value=I.grey,u.uWhite.value=I.snow,u.uWave.value=I.wave,gt(I.grey),Bt.face(Dt.position)}u.uFog.value.set(at*(1-.75*Yt),yt*(1-.6*Yt))}}}var hu=(i,t,e,n,s=.085)=>jt(new cs(s,8,6).translate(t,e,n),i,0,[t,e,n]),Vl=(i,t,e,n)=>[hu(7,i,t,-e),hu(8,i,t,e),hu(9,n[0],n[1],0,.1)];function jt(i,t,e=0,n=[0,0,0]){i.index&&(i=i.toNonIndexed()),i.deleteAttribute("uv");let s=i.attributes.position.count;i.setAttribute("aPart",new ae(new Float32Array(s).fill(t),1));let r=new Float32Array(s*4);for(let o=0;o<s;o++)r.set([...n,e],o*4);return i.setAttribute("aSpin",new ae(r,4)),i}var uu=i=>new Na(new Hr(i.map(([t,e])=>new ft(e,t))).getPoints(22).map(t=>new ft(Math.max(0,t.x),t.y)),14).rotateZ(-Math.PI/2),hs=(i,t,e,n,s,r)=>new cs(1,12,9).scale(n,s,r).translate(i,t,e);function Ei(i,t,e=0,n=.035){return new Ba(new ki(i.map(([r,o])=>new ft(r,o))),{depth:t,bevelEnabled:!0,bevelSize:n,bevelThickness:t*.5,bevelSegments:2,steps:1}).rotateX(Math.PI/2).translate(0,e+t/2,0)}var qr=(i,t,e)=>Ei([...i,...i.slice().reverse().map(([n,s])=>[n,-s])],t,e),qs=(i,t)=>new Ba(new ki(i.map(([n,s])=>new ft(n,s))),{depth:t,bevelEnabled:!0,bevelSize:.03,bevelThickness:t*.5,bevelSegments:2,steps:1}).translate(0,0,-t/2),Zp=(i,t,e,n,s)=>[jt(new Gn(s,s*.8,n,12).rotateZ(-Math.PI/2).translate(i,t,e),3),jt(new Gn(s*.74,s*.74,.02,12).rotateZ(-Math.PI/2).translate(i+n/2+.005,t,e),2)],Zb=(i,t,e,n)=>{let s=[i,t,e];return[jt(hs(i,t,e,.07,.06,.06),1),...[0,Math.PI/2].map(r=>jt(new ln(.025,n*2,.075).rotateX(r).translate(i,t,e),2,1,s))]},Ga={heavy:{px:58,make:()=>[jt(uu([[-1,.02],[-.72,.13],[-.3,.2],[.3,.215],[.78,.19],[.97,.09],[1.02,0]]),0),jt(qr([[.34,.1],[-.3,1],[-.46,1],[-.22,.1]],.05,-.08),1),jt(qr([[-.68,.05],[-.9,.42],[-1.02,.42],[-.96,.05]],.035,.05),1),jt(qs([[-.62,.12],[-.92,.56],[-1.08,.56],[-.98,.08]],.045),1),jt(hs(.83,.1,0,.1,.07,.12),6),...Vl(-.38,-.05,1.04,[-1.06,.6]),...[-.42,.42].flatMap(i=>Zp(.12,-.17,i,.3,.1))]},jet:{px:48,make:()=>[jt(uu([[-1,.02],[-.7,.13],[-.3,.185],[.35,.195],[.78,.17],[.96,.08],[1.01,0]]),0),jt(qr([[.26,.1],[-.2,.92],[-.37,.92],[-.18,.1]],.05,-.07),1),jt(qr([[-.7,.05],[-.9,.38],[-1.02,.38],[-.98,.05]],.035,.05),1),jt(qs([[-.6,.12],[-.9,.52],[-1.06,.52],[-.98,.08]],.045),1),jt(hs(.8,.09,0,.1,.07,.115),6),...Vl(-.28,-.04,.96,[-1.02,.56]),...[-.36,.36].flatMap(i=>Zp(.13,-.15,i,.26,.085))]},prop:{px:40,make:()=>[jt(uu([[-1,.03],[-.6,.09],[-.1,.2],[.35,.225],[.72,.19],[.86,.1],[.9,0]]),0),jt(qr([[.42,.06],[.36,1.05],[.1,1.05],[.06,.06]],.055,.21),1),jt(qr([[-.72,.03],[-.78,.38],[-.96,.38],[-.98,.03]],.035,.04),1),jt(qs([[-.62,.05],[-.84,.42],[-1.02,.42],[-1,.03]],.045),1),jt(hs(.28,.12,0,.26,.13,.17),6),...Vl(.24,.23,1.1,[-.98,.46]),...[-.2,.2].map(i=>jt(hs(.2,-.31,i,.085,.085,.05),2)),jt(hs(.68,-.27,0,.07,.07,.045),2),...Zb(.94,0,0,.36)]},heli:{px:42,make:()=>[jt(hs(.28,0,0,.46,.3,.29),0),jt(hs(.5,.05,0,.27,.22,.245),6),...Vl(.2,-.05,.33,[-1.06,.45]),jt(new Gn(.045,.1,.95,10).rotateZ(Math.PI/2).translate(-.5,.08,0),1),jt(qs([[-.82,.05],[-.96,.42],[-1.08,.42],[-1.02,.02]],.045),1),jt(new Gn(.035,.035,.2,8).translate(.2,.36,0),3),...[0,Math.PI/2].map(i=>jt(new ln(1.9,.025,.09).rotateY(i).translate(.2,.46,0),2,2,[.2,.46,0])),...[-.22,.22].map(i=>jt(new Sl(.028,.75,3,8).rotateZ(Math.PI/2).translate(.25,-.4,i),3))]},cargo:{px:46,make:()=>[jt(Ei([[1,0],[.72,.2],[-.95,.2],[-1,.14],[-1,-.14],[-.95,-.2],[.72,-.2]],.24,.06),1),jt(Ei([[.86,0],[.68,.15],[-.92,.15],[-.92,-.15],[.68,-.15]],.03,.22,.01),3),jt(new ln(.24,.42,.32).translate(-.74,.42,0),0),jt(new ln(.26,.09,.36).translate(-.72,.54,0),6),jt(new Gn(.05,.06,.2,8).translate(-.8,.72,0),1),...[[.46,5,1],[.12,0,2],[-.22,1,2]].flatMap(([i,t,e])=>Array.from({length:e},(n,s)=>jt(new ln(.29,.15,.32).translate(i,.33+s*.16,0),s?5:t)))]},ferry:{px:40,make:()=>[jt(Ei([[1,0],[.66,.24],[-.94,.24],[-.94,-.24],[.66,-.24]],.22,.06),1),jt(Ei([[.62,0],[.42,.2],[-.82,.2],[-.82,-.2],[.42,-.2]],.2,.3,.02),0),jt(Ei([[.49,0],[.36,.215],[-.7,.215],[-.7,-.215],[.36,-.215]],.05,.32,.01),6),jt(Ei([[.3,0],[.2,.16],[-.55,.16],[-.55,-.16],[.2,-.16]],.14,.5,.02),0),jt(new Gn(.08,.1,.24,10).translate(-.34,.7,0),1)]},boat:{px:27,make:()=>[jt(Ei([[1,0],[.55,.34],[-.9,.32],[-.9,-.32],[.55,-.34]],.3,.1),1),jt(new ln(.6,.42,.42).translate(-.05,.5,0),0),jt(new ln(.62,.15,.45).translate(-.03,.56,0),6),jt(new Gn(.03,.03,.6,6).translate(-.5,.7,0),3)]},sail:{px:32,make:()=>[jt(Ei([[.95,0],[.4,.24],[-.8,.2],[-.8,-.2],[.4,-.24]],.22,.08),1),jt(new Gn(.03,.03,1.75,6).translate(.08,1,0),3),jt(qs([[0,.34],[0,1.8],[-.78,.34]],.05),0),jt(qs([[.18,.34],[.18,1.55],[.84,.3]],.05),5)]},wake:{px:1,bare:!0,make:()=>[jt(Ei([[0,0],[-1.7,.62],[-1.35,.3],[-1.5,0],[-1.35,-.3],[-1.7,-.62]],.012,.02,.01),4)]},house:{px:26,make:()=>[jt(new ln(1.3,1.6,1.1).translate(0,.35,0),0),jt(qs([[-.8,1.02],[0,1.68],[.8,1.02]],1.16),1),jt(new ln(.2,.6,.2).translate(.4,1.5,-.25),3),jt(new ln(.3,.62,.08).translate(0,.31,.56),1),...[-.42,.42].flatMap(i=>[.56,-.56].map(t=>jt(new ln(.27,.32,.08).translate(i,.6,t),6))),...[-.66,.66].flatMap(i=>[-.27,.27].map(t=>jt(new ln(.08,.32,.27).translate(i,.6,t),6)))]}};function jb(i){let t=i.attributes.position,e=i.attributes.normal,n=new Map,s=new Float32Array(t.count*3),r=o=>[t.getX(o),t.getY(o),t.getZ(o)].map(a=>Math.round(a*2e3)).join();for(let o=0;o<t.count;o++){let a=n.get(r(o))||[0,0,0];a[0]+=e.getX(o),a[1]+=e.getY(o),a[2]+=e.getZ(o),n.set(r(o),a)}for(let o=0;o<t.count;o++){let a=n.get(r(o)),l=Math.hypot(...a)||1;s.set(a.map(c=>c/l),o*3)}i.setAttribute("aOut",new ae(s,3))}function Jb(i,t,e){let n=`attribute vec3 aOut; attribute vec4 aSpin; attribute float aPart; uniform float uTime, uNight; varying float vPart; varying vec3 vN, vC;
    vec3 spin(vec3 p, bool dir){ if (aPart > 6.5 && !dir) return aSpin.xyz + (p - aSpin.xyz) * step(0.35, uNight); if (aSpin.w < 0.5) return p; float a = uTime * (aSpin.w < 1.5 ? 17.0 : 11.0), c = cos(a), s = sin(a); vec3 o = dir ? vec3(0.0) : aSpin.xyz; p -= o;
      p = aSpin.w < 1.5 ? vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z) : vec3(c * p.x - s * p.z, p.y, s * p.x + c * p.z); return p + o; }`,s=new je({uniforms:{...t,cBody:be("#fffaf0"),cGlass:be("#24506e"),cMetal:be("#c9d3dc"),cAccent:be("#f7b733")},fog:!1,vertexShader:n+"void main(){ vPart = aPart; vC = instanceColor; vN = normalize(mat3(instanceMatrix) * spin(normal, true)); gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(spin(position, false), 1.0); }",fragmentShader:`uniform vec3 uSun, uShade, cBody, cGlass, cMetal, cAccent; uniform float uNight, uDusk, uTime; varying float vPart; varying vec3 vN, vC;
      void main(){ vec3 c = vPart < 0.5 ? cBody : vPart < 1.5 ? vC : vPart < 2.5 ? cGlass : vPart < 3.5 ? cMetal : vPart < 4.5 ? vec3(0.93, 1.0, 0.98) : vPart < 5.5 ? cAccent : cGlass; float l = dot(normalize(vN), uSun);
        c = mix(c * mix(vec3(1.0), uShade * 2.4, 0.45) * 0.78, c, smoothstep(-0.05, 0.02, l)); c = mix(c, c * 1.1 + 0.05, smoothstep(0.72, 0.76, l));
        c = mix(c, c * vec3(0.52, 0.60, 0.88), uNight);
        if (vPart > 5.5 && vPart < 6.5) c = mix(c, vec3(1.0, 0.72, 0.28), smoothstep(0.2, 0.7, uNight));
        if (vPart > 6.5) c = vPart < 7.5 ? vec3(1.0, 0.10, 0.08) : vPart < 8.5 ? vec3(0.10, 1.0, 0.35) : vec3(1.0) * (uTime > 0.0 ? 0.25 + 0.75 * step(0.86, fract(uTime * 0.85)) : 1.0);
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`}),r=new je({uniforms:{...t,cInk:be("#1c2b45")},side:un,fog:!1,vertexShader:n+"void main(){ vPart = aPart; vC = instanceColor; vN = normal; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(aPart > 6.5 ? aSpin.xyz : spin(position + aOut * 0.05, false), 1.0); }",fragmentShader:`uniform vec3 cInk; varying float vPart; varying vec3 vN, vC; void main(){ gl_FragColor = vec4(cInk, 1.0);
#include <colorspace_fragment>
}`}),o={},a=new Pe,l=new D,c=new D,h=new D;for(let d of Object.keys(Ga)){let u=Bl(Ga[d].make());jb(u);let f=[r,s].map(x=>{let _=new vl(u,x,e);return _.count=0,_.frustumCulled=!1,(x!==r||!Ga[d].bare)&&i.add(_),_});f[0].instanceColor=f[1].instanceColor=new vi(new Float32Array(e*3),3),f[1].instanceMatrix=f[0].instanceMatrix,o[d]={mesh:f,n:0,px:Ga[d].px}}return{begin(){for(let d in o)o[d].n=0},px:d=>Ga[d].px,add(d,u,f,x,_,m,p){let w=o[d]||o.jet;if(w.n>=e)return;let v=w.px*m*_/2,y=Math.max(-.22,Math.min(.22,x));l.set(Math.sin(f),y,-Math.cos(f)).normalize(),h.set(Math.cos(f),0,Math.sin(f)),c.crossVectors(h,l),a.makeBasis(l.multiplyScalar(v),c.multiplyScalar(v),h.multiplyScalar(v)).setPosition(u),w.mesh[0].setMatrixAt(w.n,a),w.mesh[0].instanceColor.setXYZ(w.n,p.r,p.g,p.b),w.n++},end(){for(let d in o){let u=o[d];for(let f of u.mesh)f.count=u.n;u.mesh[0].instanceMatrix.needsUpdate=!0,u.mesh[0].instanceColor.needsUpdate=!0}}}}var Kb="airspace-3d-card",Va="dem";var Wl="https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png";function Jp(){return new Promise((i,t)=>{let e=indexedDB.open(Kb,1);e.onupgradeneeded=()=>e.result.createObjectStore(Va),e.onsuccess=()=>i(e.result),e.onerror=()=>t(e.error)})}async function Wa(i){try{let t=await Jp();return await new Promise(e=>{let n=t.transaction(Va).objectStore(Va).get(i);n.onsuccess=()=>e(n.result||null),n.onerror=()=>e(null)})}catch{return null}}async function Xa(i,t){try{let e=await Jp();await new Promise(n=>{let s=e.transaction(Va,"readwrite");s.objectStore(Va).put(t,i),s.oncomplete=s.onerror=()=>n()})}catch{}}var Vn=256,du=(i,t)=>(i+180)/360*Vn*2**t,fu=(i,t)=>{let e=Math.sin(i*Math.PI/180);return(.5-Math.log((1+e)/(1-e))/(4*Math.PI))*Vn*2**t};function Qb(i,t,e,n){let s=2*t/(40075016686e-3*Math.cos(i*Math.PI/180)),r=4;for(let o=4;o<=13;o++){let a=40075016686e-3*Math.cos(i*Math.PI/180)/(Vn*2**o),l=Math.ceil(s*2**o)+1;if(l*l>n||(r=o,a<=e*.75))break}return r}async function tM(i){let t=await fetch(i,{mode:"cors",credentials:"omit",signal:AbortSignal.timeout?.(3e4)});if(!t.ok)throw new Error("tile HTTP "+t.status);let e=await createImageBitmap(await t.blob()),s=(typeof OffscreenCanvas<"u"?new OffscreenCanvas(e.width,e.height):Object.assign(document.createElement("canvas"),{width:e.width,height:e.height})).getContext("2d",{willReadFrequently:!0});s.drawImage(e,0,0);let r=s.getImageData(0,0,e.width,e.height).data,o=new Float32Array(e.width*e.height);for(let a=0,l=0;a<o.length;a++,l+=4)o[a]=r[l]*256+r[l+1]+r[l+2]/256-32768;return{w:e.width,h:e.height,e:o}}async function Kp({lat0:i,lon0:t,half:e,step:n,url:s=Wl,zoom:r,onProgress:o}){let a=2*Math.round(e/n)+1;e=(a-1)/2*n;let l=[1,i.toFixed(4),t.toFixed(4),e,n,r||"a",s].join("|"),c=await Wa(l);if(c&&c.byteLength===a*a*2)return{dem:new Int16Array(c),n:a,half:e,step:n,cached:!0};let h=r||Qb(i,e,n,64),d=111320,u=111320*Math.cos(i*Math.PI/180),f=i+e/d,x=i-e/d,_=t-e/u,m=t+e/u,p=Math.floor(du(_,h)/Vn),w=Math.floor(du(m,h)/Vn),v=Math.floor(fu(f,h)/Vn),y=Math.floor(fu(x,h)/Vn),C=new Map,A=[],P=0,Z=(w-p+1)*(y-v+1);for(let z=v;z<=y;z++)for(let J=p;J<=w;J++){let $=s.replace("{z}",h).replace("{x}",J).replace("{y}",z);A.push(tM($).then(L=>{C.set(J+","+z,L),o?.(++P,Z)}))}await Promise.all(A);let M=(z,J)=>{let $=Math.floor(z/Vn),L=Math.floor(J/Vn),F=C.get($+","+L);if(!F)return 0;let X=(z-$*Vn)*F.w/Vn-.5,j=(J-L*Vn)*F.h/Vn-.5,W=Math.max(0,Math.min(F.w-1,Math.floor(X))),G=Math.max(0,Math.min(F.h-1,Math.floor(j))),ht=Math.min(F.w-1,W+1),ut=Math.min(F.h-1,G+1),Tt=Math.max(0,Math.min(1,X-W)),Q=Math.max(0,Math.min(1,j-G));return F.e[G*F.w+W]*(1-Tt)*(1-Q)+F.e[G*F.w+ht]*Tt*(1-Q)+F.e[ut*F.w+W]*(1-Tt)*Q+F.e[ut*F.w+ht]*Tt*Q},E=new Int16Array(a*a);for(let z=0;z<a;z++){let J=i-(-e+z*n)/d,$=fu(J,h);for(let L=0;L<a;L++)E[z*a+L]=Math.round(M(du(t+(-e+L*n)/u,h),$))}return Xa(l,E.buffer.slice(0)),{dem:E,n:a,half:e,step:n,cached:!1,zoom:h,tiles:Z}}function Qp(i,t){let e=2*Math.round(i/t)+1;return{dem:new Int16Array(e*e).fill(1),n:e,half:(e-1)/2*t,step:t,flat:!0}}var eM="https://tiles.openfreemap.org/planet",nM=10,iM=16;function Xl(i,t,e,n){let s=()=>{let r=0,o=1,a;do a=i[t++],r+=(a&127)*o,o*=128;while(a&128);return r};for(;t<e;){let r=s(),o=Math.floor(r/8),a=r&7;if(a===0)n(o,s());else if(a===2){let l=s();n(o,t,t+l),t+=l}else if(a===5)t+=4;else if(a===1)t+=8;else throw new Error("bad tile")}}var tm=(i,t,e)=>{let n=[],s=0,r=1;for(let o=t;o<e;o++)s+=(i[o]&127)*r,i[o]&128?r*=128:(n.push(s),s=0,r=1);return n};function sM(i){let t=[],e=new TextDecoder;return Xl(i,0,i.length,(n,s,r)=>{if(n!==3)return;let o="",a=4096,l=[],c=[],h=[];if(Xl(i,s,r,(d,u,f)=>{if(d===1)o=e.decode(i.subarray(u,f));else if(d===2)l.push([u,f]);else if(d===3)c.push(e.decode(i.subarray(u,f)));else if(d===5)a=u;else if(d===4){let x=null;Xl(i,u,f,(_,m,p)=>{x=p===void 0?m:e.decode(i.subarray(m,p))}),h.push(x)}}),o==="water")for(let[d,u]of l){let f=0,x=[],_=[];if(Xl(i,d,u,(A,P,Z)=>{A===3?f=P:A===4?x=tm(i,P,Z):A===2&&(_=tm(i,P,Z))}),f!==3)continue;let m=!1,p=!1;for(let A=0;A+1<_.length;A+=2){let P=c[_[A]],Z=h[_[A+1]];P==="intermittent"&&+Z==1&&(m=!0),P==="class"&&Z==="ocean"&&(p=!0)}if(m)continue;let w=[],v=0,y=0,C=null;for(let A=0;A<x.length;){let P=x[A]&7,Z=x[A++]>>3;if(P!==7)for(let M=0;M<Z;M++){let E=x[A++],z=x[A++];v+=E%2?-(E+1)/2:E/2,y+=z%2?-(z+1)/2:z/2,P===1&&w.push(C=[]),C.push([v/a,y/a])}}t.push({rings:w,ocean:p})}}),t}async function em({lat0:i,lon0:t,n:e,half:n,step:s}){let r=Math.min(2048,(e-1)*4+1),o=2*n/(r-1),a=["water2",i.toFixed(4),t.toFixed(4),n,s].join("|"),l=await Wa(a);if(l&&l.byteLength===e*e+r*r)return{sea:new Uint8Array(l,0,e*e),lake:new Uint8Array(l,e*e),m:r,fine:o};let c=async M=>{let E=await fetch(M,{mode:"cors",credentials:"omit",signal:AbortSignal.timeout?.(2e4)});if(!E.ok)throw new Error("water map HTTP "+E.status);return E},h=(await(await c(eM)).json()).tiles[0],d=111320,u=d*Math.cos(i*Math.PI/180),f=nM,x,_,m,p,w;for(;;f--){x=2**f;let M=z=>Math.floor((z+180)/360*x),E=z=>{let J=z*Math.PI/180;return Math.floor((1-Math.asinh(Math.tan(J))/Math.PI)/2*x)};if(_=M(t-n/u),m=M(t+n/u),p=E(i+n/d),w=E(i-n/d),(m-_+1)*(w-p+1)<=iM||f<=4)break}let v=(M,E)=>{let z=typeof OffscreenCanvas<"u"?new OffscreenCanvas(M,M):Object.assign(document.createElement("canvas"),{width:M,height:M});return{n:M,st:E,g:z.getContext("2d",{willReadFrequently:!0})}},y=v(e,s),C=v(r,o),A=[];for(let M=p;M<=w;M++)for(let E=_;E<=m;E++)A.push(c(h.replace("{z}",f).replace("{x}",(E%x+x)%x).replace("{y}",M)).then(z=>z.arrayBuffer()).then(z=>[E,M,sM(new Uint8Array(z))]));for(let[M,E,z]of await Promise.all(A))for(let{rings:J,ocean:$}of z){let L=J.map(F=>F.map(([X,j])=>{let W=(M+X)/x*360-180,G=Math.atan(Math.sinh(Math.PI*(1-2*(E+j)/x)))*180/Math.PI;return[(W-t)*u+n,n-(G-i)*d]}));for(let{g:F,st:X}of $?[y]:[y,C]){F.beginPath();for(let j of L)j.forEach(([W,G],ht)=>ht?F.lineTo(W/X+.5,G/X+.5):F.moveTo(W/X+.5,G/X+.5)),F.closePath();F.fill("evenodd")}}let P=new Uint8Array(e*e+r*r),Z=0;for(let M of[y,C]){let E=M.g.getImageData(0,0,M.n,M.n).data;for(let z=3;z<E.length;z+=4)P[Z++]=E[z]>127?1:0}return Xa(a,P.buffer.slice(0)),{sea:P.subarray(0,e*e),lake:P.subarray(e*e),m:r,fine:o}}var qa=Math.PI/180,_e=i=>Math.sin(i*qa),Wn=i=>Math.cos(i*qa),mu=i=>i/864e5+24405875e-1-2451545;function nm(i,t,e,n,s){let r=mu(i),o=23.439-36e-8*r,a=Wn(s)*Wn(n),l=Wn(s)*_e(n),c=_e(s),h=l*Wn(o)-c*_e(o),d=l*_e(o)+c*Wn(o),u=280.46061837+360.98564736629*r+t,f=a*Wn(u)+h*_e(u);return{x:h*Wn(u)-a*_e(u),y:d*_e(e)+f*Wn(e),z:-(d*Wn(e)-f*_e(e))}}function rM(i){let t=mu(i),e=357.529+.98560028*t;return 280.459+.98564736*t+1.915*_e(e)+.02*_e(2*e)}var im=(i,t,e)=>nm(i,e,t,rM(i),0),aM=(i,t,e)=>Math.asin(Math.max(-1,Math.min(1,im(i,t,e).y)))/qa;function sm(i,t,e){let n=mu(i)/36525,s=218.3165+481267.8813*n,r=297.8502+445267.1115*n,o=357.5291+35999.0503*n,a=134.9634+477198.8676*n,l=93.2721+483202.0175*n,c=s+6.289*_e(a)+1.274*_e(2*r-a)+.658*_e(2*r)+.214*_e(2*a)-.185*_e(o)-.114*_e(2*l)+.059*_e(2*r-2*a)+.057*_e(2*r-o-a)+.053*_e(2*r+a)+.046*_e(2*r-o)-.041*_e(o-a)-.035*_e(r)-.03*_e(o+a),h=5.128*_e(l)+.281*_e(a+l)+.278*_e(a-l)+.173*_e(2*r-l)+.055*_e(2*r-a+l)+.046*_e(2*r-a-l)+.033*_e(2*r+l),d=.9508+.0518*Wn(a)+.0095*Wn(2*r-a)+.0078*Wn(2*r)+.0028*Wn(2*a),u=nm(i,e,t,c,h),f=im(i,t,e),x=(1-(u.x*f.x+u.y*f.y+u.z*f.z))/2;u.y-=_e(d);let _=Math.hypot(u.x,u.y,u.z);u.x/=_,u.y/=_,u.z/=_;let m=u.x*f.x+u.y*f.y+u.z*f.z,p={x:f.x-u.x*m,y:f.y-u.y*m,z:f.z-u.z*m},w=Math.hypot(p.x,p.y,p.z)||1;return p={x:p.x/w,y:p.y/w,z:p.z/w},{at:u,toSun:p,lit:x,up:Math.asin(u.y)/qa,bearing:(Math.atan2(u.x,-u.z)/qa+360)%360}}var pu=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};function rm(i,t,e){let n=aM(i,t,e);return{night:1-pu(-8,1,n),dusk:pu(-9,-1,n)*(1-pu(1,9,n))}}var gu={id:"usgs",url:"https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/tile/{z}/{y}/{x}",max:16},oM={id:"eox",url:"https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/{z}/{y}/{x}.jpg",max:14},lM=[[24.4,49.5,-125,-66.8],[51,71.5,-170,-129.9],[18.8,22.4,-160.4,-154.7],[17.8,18.6,-67.4,-65.2]],cM=(i,t)=>lM.some(([e,n,s,r])=>i>=e&&i<=n&&t>=s&&t<=r),ql=(i,t)=>(i+180)/360*t,Yl=(i,t)=>{let e=i*Math.PI/180;return(1-Math.asinh(Math.tan(e))/Math.PI)/2*t},am=(i,t)=>Math.atan(Math.sinh(Math.PI*(1-2*i/t)))*180/Math.PI,om=(i,t)=>typeof OffscreenCanvas<"u"?new OffscreenCanvas(i,t):Object.assign(document.createElement("canvas"),{width:i,height:t});async function xu({lat0:i,lon0:t,half:e,size:n,maxTiles:s}){let r=cM(i,t),o=["sat1",r?"usgs":"eox",i.toFixed(4),t.toFixed(4),Math.round(e),n].join("|"),a=await Wa(o),l=om(n,n),c=l.getContext("2d");if(a?.byteLength>1e3)try{return c.drawImage(await createImageBitmap(new Blob([a],{type:"image/jpeg"})),0,0),{canvas:l,us:r}}catch{}let h=111320,d=h*Math.cos(i*Math.PI/180),u=t-e/d,f=t+e/d,x=i+e/h,_=i-e/h,m=y=>(y-u)*d/(2*e)*n,p=y=>(x-y)*h/(2*e)*n;c.fillStyle="#20302a",c.fillRect(0,0,n,n);async function w(y,C){let A=5;for(let J=5;J<=y.max;J++){let $=2**J;if((Math.floor(ql(f,$))-Math.floor(ql(u,$))+1)*(Math.floor(Yl(_,$))-Math.floor(Yl(x,$))+1)>C||(A=J,40075016*Math.cos(i*Math.PI/180)/(256*$)<=2*e/n*.8))break}let P=2**A,Z=[],M=0;for(let J=Math.floor(Yl(x,P));J<=Math.floor(Yl(_,P));J++)for(let $=Math.floor(ql(u,P));$<=Math.floor(ql(f,P));$++)Z.push([$,J]);let E=async([J,$])=>{try{let L=await fetch(y.url.replace("{z}",A).replace("{y}",$).replace("{x}",(J%P+P)%P),{mode:"cors",credentials:"omit",signal:AbortSignal.timeout?.(25e3)});if(!L.ok)return;let F=await L.blob();if(M++,y===gu&&F.size<1200)return;let X=await createImageBitmap(F);if(y===gu){let ut=om(X.width,X.height),Tt=ut.getContext("2d",{willReadFrequently:!0});Tt.drawImage(X,0,0);let Q=Tt.getImageData(0,0,X.width,X.height),rt=0;for(let vt=0;vt<Q.data.length;vt+=4)Q.data[vt]+Q.data[vt+1]+Q.data[vt+2]<9&&(Q.data[vt+3]=0,rt++);rt>40&&(Tt.putImageData(Q,0,0),X=ut)}let j=m(J/P*360-180),W=m((J+1)/P*360-180),G=p(am($,P)),ht=p(am($+1,P));c.drawImage(X,j,G,W-j+.6,ht-G+.6)}catch{}},z=0;return await Promise.all(Array.from({length:12},async()=>{for(;z<Z.length;)await E(Z[z++])})),M/Z.length}let v=await w(oM,r?30:s);if(r&&(v=Math.max(v>.9?.5:0,await w(gu,s))),v<.4)throw new Error("satellite pictures not available");if(v>.95){let y=C=>C?.arrayBuffer().then(A=>Xa(o,A));l.convertToBlob?l.convertToBlob({type:"image/jpeg",quality:.86}).then(y,()=>{}):l.toBlob(y,"image/jpeg",.86)}return{canvas:l,us:r}}var hM=new Set(["aton","base_station","sart_epirb","sar","sar_aircraft","helicopter","aircraft"]),Ys=(...i)=>{for(let t of i)if(t!=null&&t!==""&&isFinite(+t))return+t;return null};function uM(i,t){let e=String(i||"").toLowerCase(),n=+t||0;return/cargo|tanker|container|bulk/.test(e)||n>=70&&n<=89?"cargo":/passenger|ferry|cruise|highspeed|high_speed/.test(e)||n>=40&&n<=49||n>=60&&n<=69?"ferry":/sail|pleasure|yacht/.test(e)||n===36||n===37?"sail":"boat"}var _u={class_b:"Small craft",cargo:"Cargo ship",tanker:"Tanker",passenger:"Passenger ship",fishing:"Fishing boat",sailing:"Sailing boat",pleasure:"Pleasure boat",tug:"Tug",pilot:"Pilot boat",military:"Military",highspeed:"High-speed craft",high_speed:"High-speed craft",other:"",unknown:""},lm={cargo:"Cargo ship",ferry:"Passenger ship",sail:"Sailing boat",boat:"Boat"},vu=["Under way, engine","At anchor","Not under command","Restricted in its movement","Limited by its draught","Moored","Aground","Fishing","Under way, sailing"],cm=i=>{let t=String(i??"").replace(/_/g," ").trim();return t&&t[0].toUpperCase()+t.slice(1)};function dM(i,t,e){let n=String(i||"").toLowerCase(),s=+t||0;return _u[n]?_u[n]:n&&!(n in _u)?cm(n):s===30?"Fishing boat":s===31||s===32||s===52?"Tug":s===35?"Military":s===36?"Sailing boat":s===37?"Pleasure boat":s>=40&&s<=49?"High-speed craft":s===50?"Pilot boat":s===51?"Rescue vessel":s>=60&&s<=69?"Passenger ship":s>=70&&s<=79?"Cargo ship":s>=80&&s<=89?"Tanker":lm[e]||"Boat"}var fM=i=>i==null||i===""?"":isFinite(+i)?vu[+i]||"":{under_way_engine:vu[0],under_way_sailing:vu[8],undefined:"",unknown:"",not_defined:""}[i]??cm(i);function hm(i,t){let e=[i?.data,i?.ships,i?.vessels].find(Array.isArray)||[],n=[];for(let s of e){if(!s||hM.has(String(s.class||"").toLowerCase()))continue;let r=String(s.mmsi??s.id??""),o=Ys(s.lat,s.latitude),a=Ys(s.lon,s.lng,s.longitude);if(!r||o===null||a===null||Math.abs(o)>90||Math.abs(a)>180||/^(99|00|111)/.test(r)&&r.length===9)continue;let l=Ys(s.speed_kn,s.sog,s.speed)??0,c=Ys(s.course_deg,s.cog,s.course),h=Ys(s.heading_deg,s.heading),d=Ys(s.age_s)??0;if(d>1800)continue;let u=m=>m!==null&&m>=0&&m<360,f=s.class??s.ship_class,x=s.ship_type??s.shiptype??s.type,_=uM(f,x);if(n.push({id:r,name:String(s.name||s.shipname||"").trim(),kind:_,type:dM(f,x,_),status:fM(s.nav_status??s.navStat??s.status),len:Ys(s.length_m,s.length)||0,to:String(s.bound_for||s.destination||"").trim(),flag:String(s.country||s.flag||"").trim(),call:String(s.callsign||"").trim(),lat:o,lon:a,kn:l>0&&l<100?l:0,dir:l>=.5&&u(c)?c:u(h)?h:u(c)?c:0,t:t-d*1e3}),n.length>=300)break}return n}function yu(i,t){let e=Math.max(0,Math.min(180,(t-i.t)/1e3)),n=i.kn>=.5?i.kn*.514444*e:0,s=i.dir*Math.PI/180;return{x:i.x+Math.sin(s)*n,z:i.z-Math.cos(s)*n,dir:i.dir}}function um(i,t){let e=[],n=[],s=i/14;for(let o=-i*.86;o<=i*.86;o+=s)for(let a=-i*.86;a<=i*.86;a+=s){let l=t(a,o);l>700&&e.push({x:a,z:o,c:l})}let r=[["Demo Trader","cargo",13],["Demo Ferry","ferry",18],["Demo Breeze","sail",6],["Demo Catch","boat",8],["Demo Star","cargo",11]];for(let[o,[a,l,c]]of r.entries()){let h=null,d=-1;for(let u of e){let f=n.reduce((_,m)=>Math.min(_,Math.hypot(u.x-m.cx,u.z-m.cz)),i*.6),x=f-Math.hypot(u.x,u.z)*.55;f>i*.12&&(h===null||x>d)&&(h=u,d=x)}if(!h)break;n.push({id:"demo"+o,name:a,kind:l,type:lm[l],kn:c,cx:h.x,cz:h.z,rad:Math.min(h.c*.55,2500),a0:o*1.9,demo:!0})}return n}function bu(i,t){let e=i.a0+t/1e3*i.kn*.514444/i.rad%(Math.PI*2);return{x:i.cx+Math.sin(e)*i.rad,z:i.cz-Math.cos(e)*i.rad,dir:e*180/Math.PI+90}}var Ve=.3048,dm=.514444,Yr=111320,Ee=i=>String(i??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),mm,gm=!0;function xm(i){let t=i?.number_format,e=i?.language;gm=t!=="none",mm=t==="comma_decimal"?"en-US":t==="decimal_comma"?"de":t==="space_comma"?"fr":t==="system"?void 0:e||void 0}var le=(i,t=0)=>{try{return Number(i).toLocaleString(mm,{maximumFractionDigits:t,minimumFractionDigits:t,useGrouping:gm})}catch{return Number(i).toFixed(t)}},$l={mi:1609.344,km:1e3,nm:1852},fm=(i,t,e,n)=>{let s=Math.cos(t),r=Math.sin(t);return[[-e,-n],[e,-n],[e,n],[-e,n]].map(([o,a])=>[i+o*s-a*r,o*r+a*s])},$s={heavy:{px:34,half:[[1,0],[.93,.08],[.4,.11],[-.2,1.04],[-.38,1.04],[-.1,.11],[-.68,.09],[-.92,.42],[-1.03,.42],[-.9,.06],[-1,0]]},jet:{px:26,half:[[1,0],[.9,.07],[.3,.09],[-.2,.95],[-.36,.95],[-.14,.09],[-.7,.07],[-.93,.36],[-1.02,.36],[-.92,.05],[-1,0]]},prop:{px:20,half:[[1,0],[.9,.1],[.46,.12],[.43,1.1],[.12,1.1],[.1,.11],[-.7,.05],[-.72,.42],[-.93,.42],[-.94,.04],[-1,0]]},heli:{px:22,half:[[.62,0],[.5,.2],[.12,.27],[-.2,.2],[-.36,.05],[-.84,.04],[-.84,.2],[-.97,.2],[-.97,0]],extra:[fm(.08,Math.PI/4,1,.045),fm(.08,-Math.PI/4,1,.045)]}},wu=Object.keys($s),Mu=Object.fromEntries(wu.map(i=>{let t=$s[i].half;return[i,[[...t,...t.slice(1,-1).reverse().map(([e,n])=>[e,-n])],...$s[i].extra||[]]]})),Su=Object.fromEntries(wu.map(i=>[i,Mu[i].flatMap(t=>{let e=t.map(([n,s])=>new ft(n,s));return xi.triangulateShape(e,[]).flatMap(n=>n.flatMap(s=>t[s]))})])),pm=Math.max(...wu.map(i=>Su[i].length/2)),pM=/^(A109|A119|A139|A149|A169|A189|AS\d\d|B06|B105|B212|B222|B230|B407|B412|B427|B429|B430|B47[GJ]|B505|BK17|EC\d\d|EH10|EXPL|G2CA|H1[2-7]\d|H2[12]5|H47|H500|H53|H60|H64|K\d\d\d|MD5\d|MD60|MI\d\d?|NH90|R22|R44|R66|S61|S64|S76|S92|UH\d\d?|V22)/,mM=/^(A30\d|A310|A33\d|A34\d|A35\d|A38\d|A3ST|A124|A225|B74\d|B76\d|B77\w|B78\w|BLCF|BSCA|C17$|C5M?$|DC10|IL62|IL76|IL86|IL96|K35\w|KC10|L101|MD11)/,gM=/^(A400|AC\d\d|AN(12|2\d|3\d)|AT[3-8]\w|ATP|B190|B350|BE(?!40)\w\w|BN2\w|C1\d\d|C2[01]\d|C27J|C295|C30J|C3\d\d|C4\d\d|C72R|C77R|C82\w?|CN35|COL\d|D[23]28|DA\d\d|DH\w\w|DV20|E1[12]0|E314|F27|F50|G115|GLID|JS\d\d|KODI|L4\d\d|L8|M20\w|M28|P180|P28\w|P32\w|P46\w|P68|P750|PA\d\d|PC(?!24)\w\w?|RV\d\w?|S22T|SB20|SC7|SF34|SH3\d|SR2\d|SW[34]|T6|TB\d\d|TBM\w|TOBA|TRIN|ULAC)/;function xM(i){let t=String(i||"").toUpperCase().trim();return t?pM.test(t)?"heli":mM.test(t)?"heavy":gM.test(t)?"prop":"jet":"jet"}var _M={jet:'<path d="M70 158C74 140 96 132 130 130L470 130C505 130 532 140 548 156C534 170 506 178 470 178L130 178C100 178 78 172 70 158Z"/><path d="M440 130L498 52L528 52L506 130"/><path d="M452 152L540 140L548 150L470 164"/><path d="M236 172L330 236L372 236L318 172"/><path d="M262 206C262 196 300 196 300 206C300 216 262 216 262 206Z" fill="#0a1a1d"/><path d="M84 150L108 142L118 150"/><path d="M142 148.500H432" stroke-dasharray="6 7" stroke-width="5"/>',prop:'<path d="M112 160C114 140 150 128 200 126L300 126C380 128 470 146 520 152L520 160C460 168 380 182 300 184L200 184C150 184 116 178 112 160Z"/><path d="M104 104L104 216"/><path d="M196 110L324 110L324 122L196 122Z"/><path d="M252 122L232 182"/><path d="M214 134L290 134L298 154L208 154Z"/><path d="M470 148L512 84L534 84L522 152"/><path d="M486 150L548 146L548 154L492 158"/><path d="M232 184L224 212M152 182L148 210"/><circle cx="224" cy="222" r="10"/><circle cx="148" cy="219" r="9"/>',heli:'<path d="M150 152C150 120 190 106 240 106L300 106C330 106 350 122 356 142L520 152L520 162L350 170C340 192 310 202 270 202L200 202C170 202 150 182 150 152Z"/><path d="M168 152C170 128 196 116 232 116L232 152Z"/><path d="M262 106L262 84M92 84L436 84"/><path d="M506 152L526 110L540 110L528 158"/><circle cx="532" cy="130" r="22"/><path d="M186 202L178 228M300 202L308 228M150 230L342 230"/>'},vM={C172:"prop",PC12:"prop",SR22:"prop",EC35:"heli"},yM=i=>"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300"><rect width="600" height="300" fill="#0a1a1d"/><path d="M46 0V300M92 0V300M138 0V300M184 0V300M230 0V300M276 0V300M322 0V300M368 0V300M414 0V300M460 0V300M506 0V300M552 0V300M0 46H600M0 92H600M0 138H600M0 184H600M0 230H600M0 276H600" stroke="#12343a"/><g fill="none" stroke="#5fe3cf" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+_M[vM[i]||"jet"]+'</g><text x="20" y="282" fill="#6fa59d" font-family="monospace" font-size="15" letter-spacing="2">DEMO AIRCRAFT \xB7 PLACEHOLDER PICTURE</text></svg>'),Eu=`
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
<div class="pop menu views" hidden role="dialog" aria-label="View choices">
  <button data-b="v-orbit"><b>Orbit</b><span>Circles your home</span></button>
  <button data-b="v-house"><b>From home</b><span>Look up from your house</span></button>
  <button data-b="v-top"><b>Top</b><span>Straight down, like a map</span></button>
  <button data-b="v-atc"><b>ATC</b><span>Radar screen with airports</span></button>
  <button data-b="v-pilot"><b>Pilot's view</b><span></span></button>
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
<div class="bot"><div class="cockpit" hidden><b></b><span></span><button data-b="p-exit">Leave</button></div><div class="ticker" aria-label="Nearest aircraft"></div>
<nav class="bar" aria-label="View controls">
  <div class="grp" role="group" aria-label="View"><button data-b="view" aria-haspopup="dialog" aria-expanded="false" aria-pressed="false" title="Choose where you look from"><span class="val"></span><span class="car" aria-hidden="true">\u25B4</span></button></div>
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
</nav></div>`,_m=`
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
.pop.menu>button:disabled{opacity:.45;cursor:default}
.cockpit{pointer-events:auto;justify-self:center;display:flex;flex-wrap:wrap;gap:4px 14px;align-items:center;justify-content:center;max-width:100%;box-sizing:border-box;background:rgba(7,16,18,.86);border:1px solid var(--a3d-line);border-radius:10px;padding:7px 8px 7px 14px;font-family:var(--a3d-font-data);font-size:12px;letter-spacing:.02em;text-transform:none;color:var(--a3d-text);font-variant-numeric:tabular-nums}
.cockpit[hidden]{display:none}
.cockpit b{color:var(--a3d-amber)}
.cockpit button,.card button.pv{font-family:var(--a3d-font-ui);font-size:11px;letter-spacing:.08em;color:var(--a3d-text);background:none;border:1px solid var(--a3d-line);padding:5px 10px;cursor:pointer}
.card button.pv{display:block;width:100%;margin-top:8px;padding:7px 10px;color:var(--a3d-grid);border-color:var(--a3d-grid)}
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
`;function vm(i,t){let{dem:e,n,step:s,half:r,lat0:o,lon0:a}=t,l=Yr*Math.cos(o*Math.PI/180),c=g=>i.querySelector(g),h=g=>i.querySelector(`[data-b="${g}"]`),d=(g,S)=>Math.max(0,e[S*n+g]),u=Math.max(0,e[(n-1)/2*n+(n-1)/2]),f=1,x=1e9;for(let g=0;g<e.length;g++){let S=e[g];S>f&&(f=S),S>0&&S<x&&(x=S)}x>f&&(x=0);let _=f-x,m=(g,S)=>({x:(S-a)*l,z:-(g-o)*Yr});function p(g,S){let O=(g+r)/s,B=(S+r)/s;if(O<0||B<0||O>n-1||B>n-1)return 0;let k=Math.min(n-2,Math.floor(O)),V=Math.min(n-2,Math.floor(B)),H=O-k,nt=B-V;return d(k,V)*(1-H)*(1-nt)+d(k+1,V)*H*(1-nt)+d(k,V+1)*(1-H)*nt+d(k+1,V+1)*H*nt}let w=t.exaggeration||Math.min(10,Math.max(1,Math.round(2*.06*2*r/Math.max(_,1))/2)),v={x1:1,xa:w,x2a:Math.min(20,w*2),flat:.001},y=v[t.vmode]&&t.vmode!=="flat"?t.vmode:"xa",C=v[y],A=matchMedia("(prefers-reduced-motion: reduce)").matches,P=new zt("#ff5fd2");try{t.highlightColor&&P.set(t.highlightColor)}catch{}let Z=P.clone().multiplyScalar(.42);i.style.setProperty("--a3d-hl","#"+P.getHexString());let M=63710088e-1,E=Math.PI/180,z=15e4;function J(g,S){let O=o*E,B=(o-S/Yr)*E,k=g/l*E,V=Math.sin((B-O)/2)**2+Math.cos(O)*Math.cos(B)*Math.sin(k/2)**2;return{d:2*M*Math.asin(Math.min(1,Math.sqrt(V))),brg:(Math.atan2(Math.sin(k)*Math.cos(B),Math.cos(O)*Math.sin(B)-Math.sin(O)*Math.cos(B)*Math.cos(k))/E+360)%360}}let $=t.viewHalf||r;c("h1").textContent=t.title;let L=c(".scope"),F=new Pa({canvas:L,antialias:!0,preserveDrawingBuffer:!!t.preserve});F.setPixelRatio(Math.min(devicePixelRatio,2));let X=new zt("#071012");F.setClearColor(X);let j=new xl;j.fog=new gl(X,2e4,8e4);let W=new Rn(50,1,5,25e4+r*4),G=new Ul(W,L);G.enableDamping=!0,G.dampingFactor=.08;let ht=new Float32Array(n*n*3),ut=new Float32Array(n*n*3),Tt=new zt("#1c5a54"),Q=new zt("#8ffff0"),rt=new zt("#123a4a");for(let g=0;g<n;g++)for(let S=0;S<n;S++){let O=g*n+S,B=e[O],k=new zt;B<=0?k.copy(rt):k.copy(Tt).lerp(Q,Math.pow(Math.min(1,B/f),.8)),ht[O*3]=-r+S*s,ht[O*3+2]=-r+g*s,ut[O*3]=k.r,ut[O*3+1]=k.g,ut[O*3+2]=k.b}let vt=new ae(ht,3);function It(){for(let g=0;g<n*n;g++)ht[g*3+1]=Math.max(0,e[g])*C;vt.needsUpdate=!0}It();let Ct=new Uint32Array((n-1)*(n-1)*6),Bt=0;for(let g=0;g<n-1;g++)for(let S=0;S<n-1;S++){let O=g*n+S,B=O+1,k=O+n,V=k+1;Ct[Bt++]=O,Ct[Bt++]=k,Ct[Bt++]=B,Ct[Bt++]=B,Ct[Bt++]=k,Ct[Bt++]=V}let Zt=new pe;Zt.setAttribute("position",vt),Zt.setIndex(new ae(Ct,1));let kt=new Ue(Zt,new Bi({color:X,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}));j.add(kt);let Jt=[],U=[],Mt=Math.max(1,Math.round(400/s)),ot=Mt*4,gt=g=>e[g]<=0;for(let g=0;g<n;g++)for(let S=0;S<n-1;S++){let O=g*n+S,B=O+1;gt(O)&&gt(B)?g%ot===0&&U.push(O,B):g%Mt===0&&Jt.push(O,B)}for(let g=0;g<n;g++)for(let S=0;S<n-1;S++){let O=S*n+g,B=O+n;gt(O)&&gt(B)?g%ot===0&&U.push(O,B):g%Mt===0&&Jt.push(O,B)}let lt=new ae(ut,3),Wt=new ui({vertexColors:!0,transparent:!0,opacity:.9,fog:!0}),Pt=new pe;Pt.setAttribute("position",vt),Pt.setAttribute("color",lt),Pt.setIndex(Jt);let T=new yi(Pt,Wt);j.add(T);let b=new pe;b.setAttribute("position",vt),b.setAttribute("color",lt),b.setIndex(U);let q=new yi(b,Wt);j.add(q);let pt=[[10,5],[20,5],[25,4],[50,4],[100,5],[200,5],[250,4],[500,4],[1e3,5],[2e3,5]],mt=pt.find(([g])=>_/Ve/g<=28)||pt[pt.length-1],dt=t.contourIntervalFt||mt[0],Ht=dt*Ve,K=t.contourIndexEvery||(t.contourIntervalFt?4:mt[1]),at=[],yt=[],Dt=[],st=[],Yt=new zt("#a8fff4"),I=new zt("#27958a"),xt=new zt("#7fe9ff"),St=[0,0,0,0],_t=[0,0,0,0],Nt=[0,0,0,0],Gt=[];function ne(g,S,O){Gt.length=0;for(let B=0;B<4;B++){let k=B,V=(B+1)%4,H=St[k],nt=St[V];if(H<g!=nt<g){let ct=(g-H)/(nt-H);Gt.push(_t[k]+(_t[V]-_t[k])*ct,Nt[k]+(Nt[V]-Nt[k])*ct)}}for(let B=0;B+3<Gt.length;B+=4)at.push(Gt[B],0,Gt[B+1],Gt[B+2],0,Gt[B+3]),yt.push(S.r,S.g,S.b,S.r,S.g,S.b),Dt.push(g,g),st.push(O,O)}for(let g=0;g<n-1;g++)for(let S=0;S<n-1;S++){St[0]=Math.max(0,e[g*n+S]),St[1]=Math.max(0,e[g*n+S+1]),St[2]=Math.max(0,e[(g+1)*n+S+1]),St[3]=Math.max(0,e[(g+1)*n+S]);let O=Math.min(St[0],St[1],St[2],St[3]),B=Math.max(St[0],St[1],St[2],St[3]);if(!(B<2)){_t[0]=_t[3]=-r+S*s,_t[1]=_t[2]=_t[0]+s,Nt[0]=Nt[1]=-r+g*s,Nt[2]=Nt[3]=Nt[0]+s,O<2&&B>=2&&ne(2,xt,1);for(let k=Math.max(1,Math.floor(O/Ht)+1);k*Ht<=B;k++){let V=k*Ht;V>O&&ne(V,k%K===0?Yt:I,k%K===0?1:0)}}}let qt=new Float32Array(at),wt=new pe;wt.setAttribute("position",new ae(qt,3)),wt.setAttribute("color",new ae(new Float32Array(yt),3));function N(){for(let g=0;g<Dt.length;g++)qt[g*3+1]=Dt[g]*C+4;wt.attributes.position.needsUpdate=!0,wt.computeBoundingSphere()}N();let At=new yi(wt,new ui({vertexColors:!0,transparent:!0,opacity:.95,fog:!0}));j.add(At);let Et=[];for(let g=0;g<Dt.length;g+=2)st[g]&&Et.push(g);let $t=[];function Xt(g,S){let O=new Gi({color:6284239,linewidth:g,transparent:!0,opacity:S,blending:$o,depthWrite:!1,fog:!1});$t.push(O);let B=new Wr(new Hi,O);return B.frustumCulled=!1,j.add(B),B}let ue=Xt(7,.1),me=Xt(3,.22);function Ye(){let g=new Float32Array(Et.length*6);Et.forEach((S,O)=>{g.set(qt.subarray(S*3,S*3+6),O*6)});for(let S of[ue,me])S.geometry.dispose(),S.geometry=new Hi,g.length&&S.geometry.setPositions(g)}Ye();let an=Math.max(1,Math.round(1e3/s)),Me=[];for(let g=0;g<n;g+=an)for(let S=0;S<n;S+=an)e[g*n+S]>0&&Me.push(g*n+S);let en=new pe;en.setAttribute("position",vt),en.setIndex(Me);let Nn=new Us(en,new ls({color:"#6ff5e4",size:2,sizeAttenuation:!1,transparent:!0,opacity:.55,fog:!0}));j.add(Nn);let Ti="contour",us=!1,ds=!1,$r=()=>{c(".credit.sea").hidden=!(R&&mn&&gn()),c(".credit.osm").hidden=!(ds&&gn())};async function Zs(){if(!(t.flat||t.waterMap===!1))try{let g=await em({lat0:o,lon0:a,n,half:r,step:s});if(us)return;xe.setWater(g),Kt=null,Ft(),ds=!0,$r()}catch(g){console.warn("airspace-3d-card: no water map, using heights only.",g)}}let Zr=0,fs=!1,ps=null;function Zl(g){if(Math.abs(g-Zr)<3e4)return;Zr=g;let S=t.timeOfDay==="day"?{night:0,dusk:0}:t.timeOfDay==="night"?{night:1,dusk:0}:t.timeOfDay==="dusk"?{night:.35,dusk:1}:rm(g,o,a);ps=sm(g,o,a),xe.setSky(S.night,S.dusk,ps),fs=S.night>.55,i.classList.toggle("dark",fs)}let mn=null,R=null,Y=0;function tt(){xe&&(xe.setWeather(mn&&{...mn,wave:mn.wave??R?.m,waveFrom:R?.from}),Yi=0),mn&&Ft()}function it(){let g=Vp(mn.condition),S=R&&mn.wave===void 0?R.m:mn.wave;return(g?" \xB7 "+g:"")+(S!==void 0&&xe.openWater()?` \xB7 waves ${t.distUnit==="km"?le(S,1)+" m":le(S/Ve)+" ft"}`:"")}function et(g){mn=g,tt()}async function Ft(){if(!mn||!xe||!gn()||t.waves===!1||mn.wave!==void 0||Date.now()-Y<36e5)return;let g=xe.openWater();if(g){Y=Date.now();try{let S=await Xp(o-g.z/Yr,a+g.x/l);if(us)return;R=S,c(".credit.sea").hidden=!gn(),tt()}catch(S){console.warn("airspace-3d-card: no wave height, using the wind.",S)}}}let Vt=[],Kt=null,Qt=0,te=null,ie=[],se=[],ke={cargo:new zt("#c8452f"),ferry:new zt("#2b6cc4"),boat:new zt("#1f9c8a"),sail:new zt("#3a5a9c")},wn=new zt("#ffffff"),Se=new D;function Jn(g){Vt=g.map(S=>({...S,...m(S.lat,S.lon)})).sort((S,O)=>O.kn-S.kn)}function Le(){let g=Za("place ship","");return g.tabIndex=0,g.setAttribute("role","button"),g.addEventListener("click",S=>{S.stopPropagation(),re(g.ship)}),g.addEventListener("keydown",S=>{(S.key==="Enter"||S.key===" ")&&(S.preventDefault(),re(g.ship))}),g}function re(g,S){xn=null,te=g?{id:g.id,group:!S&&!!g.mates?.length}:null,sa=0;let O=g&&ie.find(B=>B.s.id===g.id);O&&En.classList.toggle("up",ua(O.x,O.y,O.z).sy>In*.45),no(!0)}let jr=()=>Vt.length?Vt:Ci==="demo"&&Kt||[];function Ne(g,S){let O=Date.now(),B=g.demo?bu(g,O):yu(g,O),k=Math.hypot(B.x,B.z),V=(Math.atan2(B.x,-B.z)*180/Math.PI+360)%360,H=t.distUnit,nt=te.group&&g.mates?.length?[g,...g.mates]:null,ct="ship|"+g.id+"|"+(nt?nt.map(Ut=>Ut.id+Ut.name).join():"");if(S||ct!==ir){let Ut=(he,ge)=>`<header><div><h2>${Ee(he)}</h2><div class="type">${Ee(ge)}</div></div><span class="hb"><button class="x" aria-label="Close">Close</button></span></header>`;En.innerHTML=nt?Ut(`${nt.length} boats`,"Moored close together")+'<dl></dl><div class="mates">'+nt.map((he,ge)=>`<button data-i="${ge}">${Ee(he.name||"MMSI "+he.id)}<span>${Ee(he.type)}</span></button>`).join("")+"</div>":Ut(g.name||"Unnamed boat",g.type)+"<dl></dl>"+(g.demo?"":`<div class="links"><a href="https://www.vesselfinder.com/?mmsi=${encodeURIComponent(g.id)}" target="_blank" rel="noopener">VesselFinder</a></div>`),En.querySelector("button.x").addEventListener("click",()=>re(null)),En.querySelectorAll(".mates button").forEach(he=>he.addEventListener("click",()=>re(nt[+he.dataset.i],!0))),ir=ct,En.hidden=!1}let Ot=Math.max(0,(O-g.t)/1e3),Lt=[["Look",`<span class="look">${le(V)}\xB0 ${ra[Math.round(V/45)%8]}</span>`],["Range",`${le(k/$l[H],1)} ${H}`]];nt||Lt.push(["Speed",g.kn>=.5?`${le(g.kn,1)} kt \xB7 ${le(g.kn*1.15078,1)} mph`:"Stopped"],...g.kn>=.5?[["Course",`${le((B.dir%360+360)%360)}\xB0`]]:[],...g.status?[["Status",Ee(g.status)]]:[],...g.len?[["Length",`${le(g.len/Ve)} ft \xB7 ${le(g.len)} m`]]:[],...g.to?[["To",Ee(g.to)]]:[],...g.flag?[["Flag",Ee(g.flag)]]:[],...g.call?[["Call sign",Ee(g.call)]]:[],...g.demo?[]:[["MMSI",Ee(g.id)]],["Last heard",g.demo?"demo":Ot<90?`${le(Ot)} s ago`:`${le(Ot/60)} min ago`]),En.querySelector("dl").innerHTML=Lt.map(([Ut,he])=>`<dt>${Ut}</dt><dd>${he}</dd>`).join("")}function Ai(g,S,O,B){Ci==="demo"&&!Vt.length&&(Kt||(Kt=um(r,xe.room)));let k=Vt.length?Vt:Ci==="demo"?Kt:[],V=[],H=[];Qt=0,ie=[];for(let nt of k){let ct=nt.demo?bu(nt,g):yu(nt,g);if(Math.abs(ct.x)>r||Math.abs(ct.z)>r)continue;Qt++,Se.set(ct.x,p(ct.x,ct.z)*C,ct.z);let Ot=qi.copy(Se).sub(W.position).dot(Qr);if(Ot<=0)continue;let Lt=Ot*O;if(nt.kn<.5){let Re=H.find(ze=>Math.hypot(ze.x-ct.x,ze.z-ct.z)<34*Lt);if(Re){Re.tag.mates.push(nt);continue}H.push({x:ct.x,z:ct.z,tag:nt}),nt.mates=[]}let Ut=te&&(te.id===nt.id||nt.mates?.some(Re=>Re.id===te.id)),he=Ut?1.35:1;ie.push({s:nt,x:Se.x,y:Se.y,z:Se.z});let ge=ct.dir*Math.PI/180,Fe=A?0:.035*Math.sin(S/700+(nt.x||nt.cx)%7);xe.fleet.add(nt.kind,Se,ge,Fe,Lt,he,ke[nt.kind]),nt.kn>=2&&xe.fleet.add("wake",Se,ge,0,Lt,xe.fleet.px(nt.kind)*he*(.7+Math.min(.5,nt.kn/40)),wn),(nt.name||nt.kn<.5)&&V.push([Ot,nt,Se.x,Se.y+Lt*xe.fleet.px(nt.kind)*.55,Se.z-(ve==="top"?Lt*xe.fleet.px(nt.kind)*.6:0)])}V.sort((nt,ct)=>nt[0]-ct[0]);for(let nt=0;nt<Math.max(12,se.length);nt++){let ct=Jr&&nt<12?V[nt]:null,Ot=se[nt]||ct&&(se[nt]=Le());if(!Ot)continue;if(!ct){Ot.style.display="none";continue}let Lt=ct[1],Ut=Lt.kn>=.5?`${Lt.name} ${Math.round(Lt.kn)} kt`:Lt.mates?.length?`${Lt.mates.length+1} boats`:Lt.name||"Boat";Ot.ship=Lt,Ot.textContent!==Ut&&(Ot.textContent=Ut),B&&Ot.classList.toggle("masked",vc(ct[2],ct[3],ct[4])),da(Ot,ct[2],ct[3],ct[4])}}let xe=null,$e=()=>Ti==="cartoon",gn=()=>$e()||Ti==="realistic",Ie="";async function Ri(){if(Ie)return;Ie="loading",Yi=0;let g=innerWidth<800,S=F.capabilities,O=Math.min(S.maxTextureSize,g?2048:4096),B=Math.min(8,S.getMaxAnisotropy()),k=Math.min(r*.5,5e3);try{let V=await xu({lat0:o,lon0:a,half:r,size:O,maxTiles:g?100:180});if(us)return;xe.setPicture(V.canvas,V.us,0,B),Ie="done",Yi=0;let H=c(".credit.sat");H.textContent=V.us?"Pictures: USGS The National Map \xB7 Sentinel-2 cloudless by EOX (Copernicus Sentinel data 2016)":"Pictures: Sentinel-2 cloudless by EOX (Copernicus Sentinel data 2016)",H.href=V.us?"https://basemap.nationalmap.gov/":"https://cloudless.eox.at",H.hidden=Ti!=="realistic";let nt=await xu({lat0:o,lon0:a,half:k,size:2048,maxTiles:64});us||xe.setPicture(nt.canvas,nt.us,k,B)}catch(V){Ie!=="done"&&(Ie="failed",Yi=0),console.warn("airspace-3d-card: satellite pictures:",V)}}function js(g){Ti=g;let S=gn();S&&!xe&&(xe=jp({scene:j,posAttr:vt,index:Zt.index,dem:e,N:n,HALF:r,STEP:s,lat:o,minE:x,maxE:f,maxAircraft:Wi}),xe.setHeights(C),Zs(),tt()),xe&&(xe.group.visible=S,xe.setReal(g==="realistic")),g==="realistic"&&Ri(),c(".credit.sat").hidden=!(g==="realistic"&&Ie==="done"),$e()||(Qt=0,ie=[],se.forEach(O=>{O.style.display="none"})),kt.visible=q.visible=!S,T.visible=g==="grid",At.visible=Nn.visible=ue.visible=me.visible=g==="contour",Qa.visible=Xi&&!$e(),ja.visible=!($e()&&Xi),Js.forEach(({R:O,line:B})=>{B.material.color.set(S?"#ffffff":O.c),B.material.opacity=S?.8:O.o}),Ql.material.opacity=S?1:.85,ms.children[0].visible=!$e(),i.classList.toggle("toon",S),i.classList.toggle("photo",g==="realistic"),sr(["s-contour","s-grid","s-cartoon","s-realistic"],"s-"+g),c(".sty").textContent=g,$r()}let We=t.rings,Js=We.map(g=>{let S=new pe,O=new Float32Array(361*3);S.setAttribute("position",new ae(O,3));let B=new Ia(S,new ui({color:g.c,transparent:!0,opacity:g.o}));return j.add(B),{R:g,arr:O,g:S,line:B}});function $a(){for(let{R:g,arr:S,g:O}of Js){for(let B=0;B<=360;B++){let k=B*Math.PI/180,V=Math.sin(k)*g.r,H=-Math.cos(k)*g.r;S[B*3]=V,S[B*3+1]=p(V,H)*C+25,S[B*3+2]=H}O.attributes.position.needsUpdate=!0,O.computeBoundingSphere()}}$a();let Ks=$/24e3,ms=new mi;j.add(ms);let bm=[[0,0],[0,450],[-90,450],[0,540],[0,540],[90,450],[90,450],[0,360],[0,360],[-90,450]].map(([g,S])=>new D(g*Ks,S*Ks,0));ms.add(new yi(new pe().setFromPoints(bm),new ui({color:"#eafff9"})));let Vi=()=>u*C,jl=Math.max(f+600,1500),Xn=g=>C<=1||g<=jl?g*C:jl*C+(g-jl);function Cu(){ms.position.set(0,Vi(),0)}Cu();let Jl=(t.places||[]).map(g=>({name:g.name,...m(+g.lat,+g.lon)})),Pu=c(".labels"),Za=(g,S)=>{let O=document.createElement("div");return O.className=g,O.textContent=S,Pu.appendChild(O),O},Mm=Jl.map(g=>Za("place",g.name)),Lu=Za("place home",t.homeLabel),Iu=We.map(g=>Za("place ring",g.t)),Oe=new Map,xn=null,Jr=t.showTags!==!1,Ci="wait",Kr=t.selectId??null,Wi=400,Qs=new pe,Du=new Float32Array(Wi*3),Uu=new Float32Array(Wi*3);Qs.setAttribute("position",new ae(Du,3)),Qs.setAttribute("color",new ae(Uu,3));let Kl=g=>{let S=document.createElement("canvas");return S.width=S.height=g.s,g(S.getContext("2d")),new kr(S)},Sm=Kl(Object.assign(g=>{g.strokeStyle="#fff",g.lineWidth=3,g.beginPath(),g.arc(16,16,9,0,Math.PI*2),g.stroke(),g.fillStyle="#fff",g.beginPath(),g.arc(16,16,3.5,0,Math.PI*2),g.fill()},{s:32})),ja=new Us(Qs,new ls({size:15,sizeAttenuation:!1,map:Sm,vertexColors:!0,transparent:!0,depthWrite:!1,fog:!1}));ja.frustumCulled=!1,j.add(ja);let Xi=t.planes!==!1,gs=new pe,Ja=new Float32Array(Wi*pm*3),Ka=new Float32Array(Wi*pm*3);gs.setAttribute("position",new ae(Ja,3)),gs.setAttribute("color",new ae(Ka,3)),gs.setDrawRange(0,0);let Qa=new Ue(gs,new Bi({vertexColors:!0,side:Pn,transparent:!0,opacity:.95,depthWrite:!1,fog:!1}));Qa.frustumCulled=!1,Qa.visible=Xi,j.add(Qa),Xi&&(ja.material.size=6);let Qr=new D,qi=new D,tr=new pe,Nu=new Float32Array(Wi*4*3),Ou=new Float32Array(Wi*4*3);tr.setAttribute("position",new ae(Nu,3)),tr.setAttribute("color",new ae(Ou,3));let Ql=new yi(tr,new ui({vertexColors:!0,transparent:!0,opacity:.85,fog:!1}));Ql.frustumCulled=!1,j.add(Ql);let wm=Kl(Object.assign(g=>{g.strokeStyle="#fff",g.lineWidth=3,g.beginPath(),g.arc(32,32,19,0,Math.PI*2),g.stroke();for(let[S,O,B,k]of[[32,2,32,10],[32,54,32,62],[2,32,10,32],[54,32,62,32]])g.beginPath(),g.moveTo(S,O),g.lineTo(B,k),g.stroke()},{s:64})),to=new pe;to.setAttribute("position",new ae(new Float32Array(3),3));let tc=new ls({size:34,sizeAttenuation:!1,map:wm,color:"#eafff9",transparent:!0,depthWrite:!1,depthTest:!1,fog:!1}),er=new Us(to,tc);er.visible=!1,er.frustumCulled=!1,j.add(er);let Fu=[];function ec(g,S,O){let B=new Gi({color:g,linewidth:S,transparent:!0,opacity:O,fog:!1});Fu.push(B);let k=new zl(new Vs,B);return k.visible=!1,k.frustumCulled=!1,j.add(k),k}let zu=ec(16758087,1.5,.45),Bu=ec(16758087,4,.95),ku=ec(15400953,2.5,.95),ta=12,Hu=360,ea=new pe,Gu=new Float32Array(ta*Hu*2*3);ea.setAttribute("position",new ae(Gu,3));let Em=Kl(Object.assign(g=>{g.strokeStyle="#fff",g.lineWidth=4,g.beginPath(),g.arc(32,32,27,0,Math.PI*2),g.stroke()},{s:64})),na=new pe,Vu=new Float32Array(ta*3);na.setAttribute("position",new ae(Vu,3)),na.setDrawRange(0,0);let nc=new ls({size:26,sizeAttenuation:!1,map:Em,color:P,transparent:!0,depthWrite:!1,depthTest:!1,fog:!1}),Wu=new Us(na,nc);Wu.frustumCulled=!1,j.add(Wu);let Xu=new yi(ea,new ui({color:P,transparent:!0,opacity:.8,fog:!1}));Xu.frustumCulled=!1,ea.setDrawRange(0,0),j.add(Xu);let eo=new pe,qu=new Float32Array(361*2*3);eo.setAttribute("position",new ae(qu,3));let ia=new yi(eo,new ui({color:"#ffb547",transparent:!0,opacity:.28,fog:!1}));ia.frustumCulled=!1,ia.visible=!1,j.add(ia);function ic(g,S){if(S.length<6){g.visible=!1;return}g.geometry.dispose(),g.geometry=new Vs,g.geometry.setPositions(S),g.visible=!0}function Tm(g){let S=[];for(let O=0;O<g.length;O++){let B=g[O];if(O===0){S.push(B.x,p(B.x,B.z)*C+50,B.z);continue}let k=g[O-1],V=Math.max(1,Math.ceil(Math.hypot(B.x-k.x,B.z-k.z)/150));for(let H=1;H<=V;H++){let nt=k.x+(B.x-k.x)*H/V,ct=k.z+(B.z-k.z)*H/V;S.push(nt,p(nt,ct)*C+50,ct)}}return S}let sc="",Yu=0,$u=new zt("#ffb547"),Zu=new zt("#eafff9"),Am=new zt("#7a6a4f"),Rm=new zt("#5a4a2a"),ju=new zt("#ff8a1f"),Cm=new zt("#33466b"),Pm=new zt("#9aa3ad"),Ju=new zt("#ffb01f"),Lm=new zt("#8ea6de"),Im=new zt("#e2503f"),Ku=new D;function Qu(g,S,O=!1){let B=+g.latitude,k=+g.longitude;if(!isFinite(B)||!isFinite(k))return null;let V=Oe.get(g.id),{x:H,z:nt}=m(B,k);if(V?V.vis&&(V.blendFrom=V.vis.clone(),V.blendStart=performance.now()):(V={id:g.id,el:null,vis:null,hist:[]},V.el=document.createElement("div"),V.el.className="lbl",V.el.tabIndex=0,V.el.setAttribute("role","button"),V.el.addEventListener("click",ct=>{ct.stopPropagation(),Kn(V.id)}),V.el.addEventListener("keydown",ct=>{(ct.key==="Enter"||ct.key===" ")&&(ct.preventDefault(),Kn(V.id))}),Pu.appendChild(V.el),Oe.set(g.id,V)),!O){let ct=V.hist[V.hist.length-1],Ot=+g.altitude||0;(!ct||ct.x!==H||ct.z!==nt||ct.altFt!==Ot)&&(V.hist.push({x:H,z:nt,altFt:Ot,g:!!g.on_ground||!(Ot>0)}),V.hist.length>360&&V.hist.shift())}return Object.assign(V,{raw:g,demo:O,t0:g._t0||S,hl:!!g._hl,x0:H,z0:nt,altFt:+g.altitude||0,gs:+g.ground_speed||0,trk:+g.heading||0,vs:+g.vertical_speed||0,onGround:!!g.on_ground||!(+g.altitude>0),seen:!0}),V.kind=xM(g.aircraft_code),V.cs=(g.callsign||g.aircraft_registration||g.flight_number||"UNKNOWN").toString().trim(),V.trail=Array.isArray(g.coordinates)?g.coordinates.filter(ct=>Array.isArray(ct)&&ct.length>=2).map(([ct,Ot])=>m(+ct,+Ot)):[],V}function td(g,S,O=!1){for(let B of Oe.values())B.seen=!1;for(let B of g)B&&B.id!=null&&Qu(B,S,O);for(let[B,k]of Oe)k.seen||(k.el.remove(),Oe.delete(B),xn===B&&Kn(null))}function nr(g,S){let O=g.demo?(S-g.t0)/1e3:Math.min(90,Math.max(0,(S-g.t0)/1e3)),B=g.gs*dm*O,k=g.trk*Math.PI/180;return{x:g.x0+Math.sin(k)*B,z:g.z0-Math.cos(k)*B,altFt:g.onGround?0:Math.max(0,g.altFt+g.vs*O/60),dt:O}}let Dm=[["DEMO01","B738","Boeing 737-800",140,320,11e3,290,-1200],["DEMO02","A320","Airbus A320",170,345,14e3,300,-800],["DEMO03","C172","Cessna 172",250,70,3500,105,0],["DEMO04","B77W","Boeing 777-300ER",330,150,33e3,470,0],["DEMO05","PC12","Pilatus PC-12",60,230,8500,220,300],["DEMO06","EC35","Airbus H135",200,20,4200,120,0],["DEMO07","E75L","Embraer 175",100,285,18e3,330,1500],["DEMO08","SR22","Cirrus SR22",15,195,6500,160,-300]];function ed(g=0){return Dm.map(([S,O,B,k,V,H,nt,ct],Ot)=>{let Lt=r*(.92-(g*37+Ot*2900)%18e3/24e3),Ut=k*Math.PI/180,he=Math.sin(Ut)*Lt,ge=-Math.cos(Ut)*Lt;return{id:"demo-"+Ot,callsign:S,aircraft_code:O,aircraft_model:B+" (demo)",latitude:o-ge/Yr,longitude:a+he/l,altitude:H,ground_speed:nt,heading:V,vertical_speed:ct,on_ground:0,airline:"Demo traffic",aircraft_photo_medium:yM(O)}})}function Um(g){if(Ci!=="demo"){for(let S of Oe.values())S.el.remove();Oe.clear(),Kn(null),td(ed(0),Date.now(),!0),Ci="demo",id()}rc("demo",g||"Demo traffic")}function Nm(g){for(let S of Oe.values()){if(!S.demo)continue;let O=nr(S,g);if(Math.hypot(O.x,O.z)>r*1.12){let B=ed(Math.floor(g/1e3))[+S.id.split("-")[1]],k=Qu(B,g,!0);k&&(k.blendFrom=null)}}}let Om=c(".status"),nd=c(".status-text");function rc(g,S){Om.dataset.state=g,nd.textContent=S}function Fm(g,S,O){if(Ci==="demo"){for(let[B,k]of Oe)k.demo&&(k.el.remove(),Oe.delete(B));xn?.startsWith?.("demo-")&&Kn(null)}td(g,S,!1),Ci="live",id(),rc("live","Live \xB7 "+O+" \xB7 fix "+new Date(S).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",second:"2-digit"}))}function id(){Kr!==null&&Oe.has(Kr)&&(Kn(Kr),ad&&rr(Oe.get(Kr))&&Qn("pilot")),Kr=null,ad=!1}let En=c(".card");function Kn(g){ve==="pilot"&&(g===null||!rr(Oe.get(g)))&&(xn=g,Qn("orbit")),xn=g,te=null,En.classList.remove("up"),sa=0,no(!0)}let ac=t.ticker|0,sd=c(".ticker"),sa=0,rd="";sd.addEventListener("click",g=>{let S=g.target.closest("button[data-id]");if(S){for(let O of Oe.values())if(String(O.id)===S.dataset.id){Kn(O.id===xn?null:O.id);break}}});let ra=["N","NE","E","SE","S","SW","W","NW"];function zm(g){g.sort((V,H)=>H[1].hl-V[1].hl||V[0]-H[0]);let S=t.distUnit,O=$l[S],B=g.filter(V=>V[1].hl).length,k=g.slice(0,Math.max(ac,Math.min(B,ac+3))).map(([V,H,nt])=>{let ct=V>z,Ot=ct?J(nt.x,nt.z):null,Lt=ct?Ot.brg:(Math.atan2(nt.x,-nt.z)*180/Math.PI+360)%360,Ut=Math.atan2(nt.altFt*Ve-u,Math.max(V,1))*180/Math.PI,he=H.vs>300?" \u2191":H.vs<-300?" \u2193":"",ge=H.hl&&H.raw.flight_number&&H.raw.flight_number!==H.cs?`${H.raw.flight_number} ${H.cs}`:H.cs,Fe=[H.id===xn?"sel":"",H.hl?"hl":""].filter(Boolean).join(" ");return`<button data-id="${Ee(H.id)}"${Fe?` class="${Fe}"`:""}><span class="cs">${Ee(ge)}</span> <span class="k">${Ee(H.raw.aircraft_code||"")}</span> ${ct?le(Ot.d/O):le(V/O,1)} ${S} ${ra[Math.round(Lt/45)%8]} \xB7 ${H.onGround?"on ground":le(Math.round(nt.altFt/100)*100)+" ft"+he}${ct||H.onGround?"":` <span class="k">el ${le(Ut)}\xB0</span>`}</button>`}).join("");k!==rd&&(rd=k,sd.innerHTML=k)}let ir="";function no(g){if(ve==="pilot"){En.hidden=!0,ir="";return}if(te){let de=$e()&&!He&&jr().find(Ze=>Ze.id===te.id);if(de)return Ne(de,g);te=null}let S=xn&&Oe.get(xn);if(!S){En.hidden=!0,ir="";return}let O=Date.now(),B=nr(S,O),k=S.raw,V=Math.hypot(B.x,B.z),H=B.altFt*Ve,nt=H-u,ct=(Math.atan2(B.x,-B.z)*180/Math.PI+360)%360,Ot=Math.atan2(nt,Math.max(V,1))*180/Math.PI,Lt=V>z,Ut=Lt?J(B.x,B.z):null,he=Math.abs(B.x)>r||Math.abs(B.z)>r,ge=ra[Math.round((Lt?Ut.brg:ct)/45)%8],Fe=t.distUnit,Re=$l[Fe],ze=+k.time_estimated_arrival>0?new Date(+k.time_estimated_arrival*1e3).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}):"",vn=[["Look",Lt?`<span class="look">Bearing ${le(Ut.brg)}\xB0 ${ge} \xB7 below horizon</span>`:`<span class="look">AZ ${le(ct)}\xB0 ${ge} \xB7 EL ${le(Ot,1)}\xB0</span>`],["Range",Lt?`${le(Ut.d/Re)} ${Fe}`:`${le(V/Re,1)} ${Fe} \xB7 slant ${le(Math.hypot(V,Math.max(nt,0))/Re,1)} ${Fe}`],["Above home",S.onGround?"On ground":`${le(nt/Ve)} ft`],["Altitude",S.onGround?"\u2014":`${le(B.altFt)} ft baro`],["Speed",`${le(S.gs)} kt \xB7 ${le(S.gs*1.15078)} mph`],["Vertical",`${S.vs>0?"+":""}${le(S.vs)} fpm`],["Track",`${le(S.trk)}\xB0`],["Ground",he?"outside the terrain area":`${le(p(B.x,B.z)/Ve)} ft terrain below`],["Reg / hex",[k.aircraft_registration,k.aircraft_icao_24bit].filter(Boolean).map(Ee).join(" / ")||"\u2014"],["Operator",Ee(k.airline||k.airline_short||"\u2014")],["From",Ee([k.airport_origin_code_iata,k.airport_origin_city].filter(Boolean).join(" \xB7 ")||"\u2014")],["To",Ee([k.airport_destination_code_iata,k.airport_destination_city].filter(Boolean).join(" \xB7 ")||"\u2014")],...ze?[["ETA",Ee(ze)]]:[],["Fix age",S.demo?"demo":`${le(B.dt)} s${B.dt>=90?" (stale)":""}`]],fi=vs.find(de=>de.id===S.id),On=k.flight_number||k.aircraft_registration||(/^(blocked|n\/a|unknown)?$/i.test((k.callsign||"").trim())?"":k.callsign),yn=S.demo?"":S.hl?fi&&!fi.fixed&&t.watch?.onRemove?"unwatch":"watched":t.watch?.canAdd&&On?"watch":"",bt=rr(S),oe=S.id+"|"+(k.aircraft_photo_medium||"")+"|"+yn+"|"+bt;if(g||oe!==ir){let de=yn==="watch"?`<button class="wb" title="Add ${Ee(On)} to the watch list">Watch</button>`:yn==="unwatch"?'<button class="wb" title="Remove from the watch list">Unwatch</button>':yn==="watched"?'<button class="wb" disabled title="Watched from the card config">Watched</button>':"";En.innerHTML=`<header><div><h2>${Ee(S.cs)}</h2><div class="type">${Ee([k.aircraft_model,k.aircraft_code].filter(Boolean).join(" \xB7 "))}</div></div><span class="hb">${de}<button class="x" aria-label="Close">Close</button></span></header>`+(k.aircraft_photo_medium?`<img alt="Photo of ${Ee(S.cs)}" src="${Ee(k.aircraft_photo_medium)}">`:"")+(bt?`<button class="pv">Pilot's view</button>`:"")+"<dl></dl>"+(S.demo?"":`<div class="links"><a href="https://www.flightradar24.com/${encodeURIComponent(S.cs)}/${encodeURIComponent(S.id)}" target="_blank" rel="noopener">Flightradar24</a>${k.aircraft_icao_24bit?`<a href="https://globe.adsbexchange.com/?icao=${encodeURIComponent(String(k.aircraft_icao_24bit).toLowerCase())}" target="_blank" rel="noopener">ADS-B Exchange</a>`:""}</div>`),En.querySelector("button.x").addEventListener("click",()=>Kn(null)),En.querySelector("button.pv")?.addEventListener("click",()=>Qn("pilot"));let Ze=En.querySelector("button.wb:not(:disabled)");Ze&&Ze.addEventListener("click",()=>{yn==="watch"?t.watch.onAdd(On.toUpperCase()):fi&&t.watch.onRemove(fi.query),Ze.disabled=!0,Ze.textContent="Sent"}),ir=oe,En.hidden=!1}En.querySelector("dl").innerHTML=vn.map(([de,Ze])=>`<dt>${de}</dt><dd>${Ze}</dd>`).join("")}let ve="orbit",oc=t.eyeHeightM;function sr(g,S){g.forEach(O=>h(O).setAttribute("aria-pressed",String(O===S)))}let xs=null,aa=0,lc=0,ad=t.view==="pilot";function rr(g){if(!g)return!1;let S=nr(g,Date.now()),O=r*(ve==="pilot"?1.2:1.05);return Math.abs(S.x)<O&&Math.abs(S.z)<O}let Bm=(g,S)=>(4+9*Math.min(1,S.altFt/3e4))*Math.PI/180-Math.max(-.12,Math.min(.12,g.gs>30?g.vs/101.27/g.gs:0));function km(g,S){let O=Oe.get(xn);if(!rr(O)){let Fe=O?.cs;Qn("orbit"),Fe&&(nd.textContent=`${Fe} left the area`);return}let B=nr(O,g),k=p(B.x,B.z)*C,V=new D(B.x,O.onGround?k+20:Math.max(k+20,Xn(B.altFt*Ve)),B.z);O.blendFrom&&(V=O.blendFrom.clone().lerp(V,Math.min(1,(S-O.blendStart)/1500)));let H=Math.min(.5,(S-lc)/1e3);lc=S;let nt=O.trk*Math.PI/180-aa;nt=Math.atan2(Math.sin(nt),Math.cos(nt))*(1-Math.exp(-H*1.4)),aa+=nt;let ct=G.target.clone().sub(W.position),Ot=Math.cos(nt),Lt=Math.sin(nt);ct.set(ct.x*Ot-ct.z*Lt,ct.y,ct.x*Lt+ct.z*Ot),W.position.set(V.x,V.y+8,V.z),G.target.copy(W.position).add(ct),W.lookAt(G.target),W.updateMatrixWorld();let Ut=c(".cockpit"),he=(O.trk%360+360)%360,ge=O.onGround?`on the ground \xB7 ${le(O.gs)} kt`:`${le(Math.round(B.altFt/10)*10)} ft \xB7 ${le(O.gs)} kt \xB7 heading ${le(he)}\xB0 ${ra[Math.round(he/45)%8]}${Math.abs(O.vs)>100?` \xB7 ${O.vs>0?"climbing":"descending"} ${le(Math.abs(O.vs))} fpm`:""}`;Ut.dataset.t!==O.cs+ge&&(Ut.dataset.t=O.cs+ge,Ut.querySelector("b").textContent=O.cs,Ut.querySelector("span").textContent=ge)}let Hm={orbit:"Orbit",house:"From home",top:"Top",pilot:"Pilot"};function od(){h("view").querySelector(".val").textContent=He?"ATC":Hm[ve],sr(["v-orbit","v-house","v-top","v-pilot","v-atc"],He?"v-atc":"v-"+ve)}function Qn(g,S){g==="pilot"&&!rr(Oe.get(xn))&&(g="orbit"),ve==="pilot"&&g!=="pilot"&&(xs&&y==="x1"&&ar(xs,!0),xs=null),g!=="top"&&He&&ro(!1),ve=g,od(),c(".cockpit").hidden=g!=="pilot",i.classList.toggle("piloting",g==="pilot"),W.userData.flying=g==="pilot",G.enableZoom=G.enablePan=G.enableRotate=!0,G.minDistance=50,G.maxDistance=r*6,G.minPolarAngle=0,G.maxPolarAngle=Math.PI*.495,G.autoRotate=!1,W.fov=50;let O=$/24e3,B=r/24e3;if(g==="orbit"){let k=Xn(4e4*Ve)-Vi(),V=Math.hypot(9e3,15e3,27e3)*O,H=Math.min(V*1.2,Math.max(V,k/.337)),nt=Math.min(H*.25,Math.max(0,k-.337*H)),ct=H/V*O;G.target.set(0,Vi()+nt,0),W.position.set(9e3*ct,Vi()+nt+15e3*ct,27e3*ct),G.autoRotate=!A&&t.autoRotate&&S!==!1,G.autoRotateSpeed=.35}else if(g==="top")G.target.set(0,0,0),W.position.set(0,62e3*B,1),G.enableRotate=!1;else if(g==="pilot"){let k=Oe.get(xn),V=nr(k,Date.now());xs=y==="x1"?null:y,xs&&ar("x1",!0),aa=k.trk*Math.PI/180,lc=performance.now();let H=Bm(k,V);W.position.set(V.x,Xn(V.altFt*Ve),V.z),G.target.copy(W.position).add(new D(Math.sin(aa)*Math.cos(H),-Math.sin(H),-Math.cos(aa)*Math.cos(H)).multiplyScalar(.6)),G.enableZoom=!1,G.enablePan=!1,G.minDistance=.01,G.maxDistance=2,G.minPolarAngle=.05,G.maxPolarAngle=Math.PI*.95,G.rotateSpeed=.35,W.fov=Ln<640?72:62}else{y!=="x1"&&ar("x1");let k=Vi()+oc;W.position.set(0,k,0),G.target.set(0,k+.6*Math.tan(4*Math.PI/180),-.6),G.enableZoom=!1,G.enablePan=!1,G.minDistance=.01,G.maxDistance=2,G.minPolarAngle=.05,G.maxPolarAngle=Math.PI*.62,G.rotateSpeed=.35,W.fov=60}g!=="house"&&g!=="pilot"&&(G.rotateSpeed=1),ms.visible=g!=="house",Lu.hidden=g==="house",Iu.forEach(k=>{k.hidden=g==="house"}),W.updateProjectionMatrix(),G.update(),Yi=0,no(!0)}function io(g){return"\xD7"+le(g,g%1?1:0)}function ar(g,S){let O=v[g],B=S?1:O/C,k=G.target.clone().sub(W.position);y=g,C=O,sr(["x1","xa","x2a"],g),g!=="flat"&&(h("scale").querySelector(".val").textContent=io(O)),It(),xe?.setHeights(C),N(),Ye(),Zt.computeBoundingSphere(),Pt.computeBoundingSphere(),b.computeBoundingSphere(),$a(),Cu(),ve==="house"?(W.position.y=Vi()+oc,G.target.copy(W.position).add(k)):ve!=="pilot"&&(G.target.y*=B,W.position.y*=B),G.update()}let He=!1,so=null,oa="",la={x1:0,x2:0,y2:0},cc=[],ld=[],hc="";async function Gm(){if(hc||!t.airportsUrl)return;hc="loading";let g=r/Yr,S=r/l,O=[];for(let H=Math.floor(o-g);H<=Math.floor(o+g);H++)for(let nt=Math.floor(a-S);nt<=Math.floor(a+S);nt++)O.push(H+"_"+(((nt+180)%360+360)%360-180));let B=await Promise.all(O.map(H=>fetch(t.airportsUrl.replace("{tile}",H)).then(nt=>nt.ok?nt.json():null).catch(()=>null))),k=(H,nt)=>m(H,nt),V=r*1.5;for(let H of B)if(H){for(let[nt,ct,Ot,Lt,Ut,he,ge,Fe,Re]of H.a||[]){let ze=/^[A-Z]{2}-\d+$/.test(nt),vn=ze?"":nt,fi=ze?String(ct||"").replace(/\s+(Airport|Airfield|Airstrip|Field|Ranch)$/i,"").slice(0,18):"",On=k(Ot,Lt);Math.abs(On.x)>V||Math.abs(On.z)>V||cc.push({id:vn,nm:fi,...On,type:he,twr:ge,fq:Fe?(+Fe).toFixed(3).replace(/0{1,2}$/,""):"",rws:(Re||[]).map(([yn,bt,oe,de,Ze,ee])=>({p1:k(yn,bt),p2:k(oe,de),len:Ze,hard:ee})),max:Math.max(0,...(Re||[]).map(yn=>yn[4]))})}for(let[nt,ct,Ot,Lt,Ut]of H.n||[]){let he=k(Ot,Lt);Math.abs(he.x)<=V&&Math.abs(he.z)<=V&&ld.push({id:nt,type:ct,fq:Ut,...he})}}cc.sort((H,nt)=>"SWML".indexOf(H.type)-"SWML".indexOf(nt.type)),hc="done",oa=""}function ro(g){if(g&&ve!=="top"||g===He)return;g&&Gm();let S=c(".credit.ap");S&&(S.hidden=!g||!t.airportsUrl),He=g,od(),i.classList.toggle("atcon",g),$i.hidden=!g,g?(so=y,ar("flat",!0)):(ar(so||"xa",!0),so=null),c('[aria-label="Vertical scale"]').hidden=g,oa="",Yi=0,Oe.forEach(O=>{O.el.dataset.t=""})}h("v-atc").onclick=()=>{_n(null),ve!=="top"&&Qn("top"),ro(!He)},h("v-orbit").onclick=()=>{_n(null),Qn("orbit")},h("v-house").onclick=()=>{_n(null),Qn("house")},h("v-top").onclick=()=>{_n(null),ro(!1),Qn("top")},h("v-pilot").onclick=()=>{_n(null),Qn("pilot")},h("p-exit").onclick=()=>Qn("orbit");for(let g of["x1","xa","x2a"])h(g).onclick=()=>{ar(g),_n(null)};for(let g of["contour","grid","cartoon","realistic"])h("s-"+g).onclick=()=>{js(g),_n(null)};let _s={view:c(".pop.views"),scale:c(".pop.scales"),range:c(".pop.ranges"),style:c(".pop.styles")};function _n(g){if(g==="view"){let k=Oe.get(xn),V=rr(k);h("v-pilot").disabled=!V,h("v-pilot").querySelector("span").textContent=V?`Fly along in ${k.cs}`:k?`${k.cs} is too far away`:"Tap a plane first"}for(let k in _s){let V=k===g;_s[k].hidden=!V,h(k).setAttribute("aria-expanded",String(V)),h(k).setAttribute("aria-pressed",String(V))}if(!g)return;let S=_s[g],O=i.getBoundingClientRect(),B=h(g).getBoundingClientRect();S.style.bottom=O.bottom-B.top+6+"px",S.style.left=Math.max(8,Math.min(B.left-O.left,O.width-S.offsetWidth-8))+"px",S.style.maxHeight=Math.max(120,B.top-O.top-16)+"px"}for(let g in _s)h(g).onclick=()=>{let S=_s[g].hidden;or(!1),ha(!1),_n(S?g:null)};c(".bar").addEventListener("click",g=>{g.target.closest("button")&&!g.target.closest("[data-b=view],[data-b=scale],[data-b=range],[data-b=style]")&&_n(null)}),i.onkeydown=g=>{let S=Object.keys(_s).find(O=>!_s[O].hidden);g.key==="Escape"&&S&&(g.stopImmediatePropagation(),_n(null),h(S).focus())};let ca=c(".pop"),cd=c(".wl"),uc=c(".note"),dc=c("form.add"),fc=dc.querySelector("input"),vs=[],pc=null,ao=!!t.focus;function mc(g){ao=g,sr(["fc-all","fc-hl"],g?"fc-hl":"fc-all"),sa=0}function gc(g){Jr=g,sr(["tg-on","tg-off"],g?"tg-on":"tg-off")}function hd(){let g=JSON.stringify(vs);g!==pc&&(pc=g,cd.innerHTML=vs.length?vs.map((S,O)=>`<div class="w"><button class="wsel" data-i="${O}" title="${Ee(S.title||"")}"><b>${Ee(S.label)}</b> <span class="k">${Ee(S.sub||"")}</span></button>${S.fixed?'<span class="k fx">config</span>':`<button class="wx" data-i="${O}" aria-label="Stop watching ${Ee(S.label)}">\xD7</button>`}</div>`).join(""):'<div class="k">None.</div>')}function ha(g){ca.hidden=!g,h("t-labels").setAttribute("aria-expanded",String(g)),h("t-labels").setAttribute("aria-pressed",String(g)),g&&(ca.style.bottom=i.clientHeight-c(".bot").offsetTop+8+"px",uc.textContent="",hd())}dc.hidden=!t.watch?.canAdd,h("t-labels").onclick=()=>{or(!1),_n(null),ha(ca.hidden)},h("tg-on").onclick=()=>gc(!0),h("tg-off").onclick=()=>gc(!1),h("pop-close").onclick=()=>ha(!1),h("fc-all").onclick=()=>mc(!1),h("fc-hl").onclick=()=>mc(!0);for(let g of["keydown","keyup","keypress"])fc.addEventListener(g,S=>S.stopPropagation());if(dc.addEventListener("submit",g=>{g.preventDefault();let S=fc.value.trim().toUpperCase().replace(/[^A-Z0-9-]/g,"");!S||!t.watch?.canAdd||(t.watch.onAdd(S),fc.value="",uc.textContent=`Sent ${S}. It shows in this list when Flightradar24 finds the flight. Nothing happens if it is not found.`)}),cd.addEventListener("click",g=>{let S=g.target.closest("button.wx"),O=g.target.closest("button.wsel");if(S){let B=vs[+S.dataset.i];B&&t.watch?.onRemove&&(t.watch.onRemove(B.query),uc.textContent=`Removing ${B.label}.`);return}if(O){let B=vs[+O.dataset.i];B&&B.id!=null&&Oe.has(B.id)&&Kn(B.id)}}),gc(Jr),mc(ao),t.area){c(".grp.area").hidden=!1;let g=$l[t.distUnit],S=Lt=>{let Ut=Lt/g;return le(Ut,Ut<10&&Math.abs(Ut-Math.round(Ut))>.05?1:0)},O=t.area.current,B=Lt=>{_n(null),t.area.onChange(Lt)};for(let Lt of["small","wide","far"]){let Ut=h("a-"+Lt);Ut.hidden=!t.area[Lt],!Ut.hidden&&(Ut.querySelector("b").textContent=`${S(t.area[Lt])} ${t.distUnit}`,Ut.setAttribute("aria-pressed",String(O===Lt)),Ut.onclick=()=>{O!==Lt?B(Lt):_n(null)})}h("range").querySelector(".val").textContent=`${S(t.area.now)} ${t.distUnit}`;let k=c("form.any"),V=k.querySelector("input"),H=k.querySelector(".hint"),nt=Math.ceil(5e3/g),ct=Math.round(8e4/g),Ot=`${nt} to ${ct} ${t.distUnit}`;k.classList.toggle("on",O==="custom"),k.querySelector(".u").textContent=t.distUnit,V.value=O==="custom"?S(t.area.now):"",V.placeholder=String(ct),H.textContent=Ot,H.classList.remove("bad");for(let Lt of["onkeydown","onkeyup","onkeypress"])V[Lt]=Ut=>{Ut.key!=="Escape"&&Ut.stopPropagation()};k.onsubmit=Lt=>{Lt.preventDefault();let Ut=parseFloat(V.value.trim().replace(",","."));if(!(Ut>=nt&&Ut<=ct)){H.textContent=`Type ${Ot}`,H.classList.add("bad"),V.focus();return}B(Math.max(5,Math.min(80,Ut*g/1e3)))}}G.addEventListener("start",()=>{G.autoRotate=!1}),L.addEventListener("wheel",g=>{ve!=="house"&&ve!=="pilot"||(g.preventDefault(),W.fov=Math.min(75,Math.max(6,W.fov*(g.deltaY>0?1.1:.9))),W.updateProjectionMatrix())},{passive:!1});let oo=null;L.addEventListener("pointerdown",g=>{oo=[g.clientX,g.clientY],ca.hidden||ha(!1),_n(null)});let Vm=[[".tl .sub","Summary","Aircraft count, watched count, aircraft inside the first ring, ground height at home, vertical scale."],[".status","Status","Data source and time of the last position fix. Red means a problem; the text says what."],[".ticker","Ticker","Nearest aircraft: distance and direction from home, altitude, angle above the horizon. Tap one to select it."],['[aria-label="View"]',"View",`Shows the view in use. Opens a list: <b>Orbit</b> turns slowly around home until you touch it. <b>From home</b> looks around from above your house. <b>Top</b> is a map. <b>ATC</b> is a flat radar screen with airports; see "ATC view" below. <b>Pilot's view</b> puts you in the selected aircraft: tap a plane first.`],['[aria-label="Vertical scale"]',"Vertical scale","Shows the scale in use. Opens a list: <b>\xD71</b> is true scale. <b>Auto</b> stretches heights so low hills and high mountains look equally steep; its value changes with the land in view. The last one doubles it."],['[aria-label="Terrain style"]',"Terrain style","Shows the style in use. Opens a list: <b>Contour</b> lines, a wireframe <b>Grid</b>, <b>Cartoon</b>, painted land and sea with toy aircraft, or <b>Realistic</b>, satellite pictures."],[".grp.area","Range","How far the land reaches from home. Opens a list with set sizes, and a box to type any range. Each device keeps its own choice."],['[data-b="t-labels"]',"Traffic","Tags on or off, all aircraft or watched only, and the list of watched flights."],['[data-b="full"]',"Full screen","Fills the screen and hides the Home Assistant header and sidebar. Press it again, or Esc, to go back."],['[data-b="help"]',"Help","This key."]],ud=`<h3>Aircraft</h3><ul>
        <li><code>BAW123</code><span>Callsign. Tap it, or the marker, for the data card.</span></li>
        <li><code>350\u2193 420</code><span>Altitude in hundreds of feet, climbing \u2191 or descending \u2193, ground speed in knots.</span></li>
        <li><span>Plane shape</span><span>Points along the track. Wide-body, jet, propeller and helicopter have their own shapes.</span></li>
        <li><span>Lines</span><span>The vertical line drops to the ground point. The short line ahead is one minute of travel.</span></li></ul>`,dd=`<h3>ATC view</h3><ul>
        <li><span>Plane shape</span><span>Aircraft, pointing along its track. The shape shows the type: wide-body, jet, propeller or helicopter. Dots behind it are its last positions; the line ahead is one minute of travel.</span></li>
        <li><code>SKW6052</code><span>Data block: callsign, then altitude in feet and ground speed in knots, then route (from &gt; to).</span></li>
        <li><span style="color:#5aa9ff">Blue airport</span><span>Has a control tower. <code>CT 124.0</code> is the tower frequency.</span></li>
        <li><span style="color:#d86fd6">Magenta airport</span><span>No tower. The number is the CTAF or UNICOM frequency.</span></li>
        <li><span>Runways</span><span>Drawn to scale. A circle marks airports with runways up to 8,069 ft. A dot or ring marks an airport without runway data.</span></li>
        <li><span style="color:#5aa9ff">Hexagon</span><span>VOR, with ident and frequency. A dotted circle is an NDB.</span></li>
        <li><span>Not for navigation</span><span>Airport data from OurAirports. It can be out of date.</span></li></ul>`,ys=c(".help"),fd=c(".help .marks"),xc=c(".help .key"),_c=[];function pd(){let g=i.getBoundingClientRect(),S="",O=null;_c.forEach(([B],k)=>{let V=B.getBoundingClientRect(),H=V.left-g.left,nt=V.top-g.top,ct=3;S+=`<div class="box" style="left:${H-ct}px;top:${nt-ct}px;width:${V.width+ct*2}px;height:${V.height+ct*2}px"></div>`;let Ot=nt<90,Lt=Ot?Math.min(g.width-20,H+V.width+6):Math.max(2,H-9),Ut=Ot?nt+V.height/2-9:Math.max(2,nt-9);Ot&&(O&&Math.abs(Ut-O[1])<20&&Math.abs(Lt-O[0])<20&&(Lt=O[0]+22),O=[Lt,Ut]),S+=`<div class="n" style="left:${Lt}px;top:${Ut}px">${k+1}</div>`}),fd.innerHTML=S}function or(g){g&&(ha(!1),_n(null),_c=Vm.map(([S,O,B])=>[c(S),O,B]).filter(([S])=>S&&!S.closest("[hidden]")&&S.getClientRects().length&&S.offsetWidth),xc.innerHTML=`<header><h2>What's what</h2><button data-b="help-close">Close</button></header>
        <ol>${_c.map(([,S,O],B)=>`<li><i>${B+1}</i><span><b>${S}.</b> ${O}</span></li>`).join("")}</ol>
        <h3>Settings</h3><p style="margin:0">Range rings, distance units, area sizes, place labels and the title are card settings. Edit the dashboard, open this card and change its YAML. <a href="https://github.com/Eastyuk/airspace-3d-card#configuration" target="_blank" rel="noopener">All options</a></p>
        ${He?dd+ud:ud+dd}
        <h3>Move the view</h3><ul>
        <li><span>Drag</span><span>Turn the view.</span></li>
        <li><span>Wheel / pinch</span><span>Zoom.</span></li>
        <li><span>Right drag / 2 fingers</span><span>Move the view sideways.</span></li></ul>
`,xc.querySelector('[data-b="help-close"]').onclick=()=>or(!1)),ys.hidden=!g,h("help").setAttribute("aria-pressed",String(g)),h("help").setAttribute("aria-expanded",String(g)),g?pd():fd.innerHTML=""}h("help").onclick=()=>or(ys.hidden);let lo=()=>document.fullscreenElement||document.webkitFullscreenElement,co=!1;function ho(g){i.classList.toggle("full",g),h("full").setAttribute("aria-pressed",String(g)),h("full").textContent=g?"Exit full":"Full",uo()}h("full").onclick=()=>{let g=!i.classList.contains("full");ho(g);try{g?(i.requestFullscreen||i.webkitRequestFullscreen)?.call(i)?.catch?.(()=>{}):lo()&&(document.exitFullscreen||document.webkitExitFullscreen).call(document)?.catch?.(()=>{})}catch{}};let md=()=>{lo()?co=!0:co&&(co=!1,i.classList.contains("full")&&ho(!1))};for(let g of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(g,md);i.addEventListener("keydown",g=>{g.key==="Escape"&&ys.hidden&&i.classList.contains("full")&&!lo()&&ho(!1)}),ys.addEventListener("pointerdown",g=>{xc.contains(g.target)||or(!1)}),i.addEventListener("keydown",g=>{g.key==="Escape"&&!ys.hidden&&or(!1)}),L.addEventListener("pointerup",g=>{if(!oo||Math.hypot(g.clientX-oo[0],g.clientY-oo[1])>6)return;let S=L.getBoundingClientRect(),O=g.clientX-S.left,B=g.clientY-S.top,k=null,V=26,H=new D,nt=S.width,ct=S.height;for(let Lt of Oe.values()){if(!Lt.vis||ve==="pilot"&&Lt.id===xn||(H.copy(Lt.vis).project(W),H.z>1))continue;let Ut=Math.hypot((H.x+1)/2*nt-O,(1-H.y)/2*ct-B);Ut<V&&(V=Ut,k=Lt.id)}if(ve==="pilot"){k!==null&&Kn(k);return}let Ot=null;if($e()&&!He)for(let Lt of ie){if(H.set(Lt.x,Lt.y,Lt.z).project(W),H.z>1)continue;let Ut=Math.hypot((H.x+1)/2*nt-O,(1-H.y)/2*ct-B);Ut<V&&!vc(Lt.x,Lt.y+30,Lt.z)&&(V=Ut,Ot=Lt.s)}Ot?re(Ot):Kn(k)});let lr=new D,Ln=1,In=1;function ua(g,S,O){return lr.set(g,S,O).project(W),{sx:(lr.x+1)/2*Ln,sy:(1-lr.y)/2*In,ok:lr.z<1&&Math.abs(lr.x)<1.2&&Math.abs(lr.y)<1.2}}function da(g,S,O,B){let k=ua(S,O,B);return k.ok?(g.style.display="",g.style.transform=`translate(${k.sx.toFixed(1)}px, ${k.sy.toFixed(1)}px) `+(g.classList.contains("lbl")?"translate(10px,-50%)":"translate(-50%,-110%)"),k):(g.style.display="none",k)}function vc(g,S,O){let B=W.position,k=48;for(let V=1;V<k;V++){let H=V/k,nt=B.x+(g-B.x)*H,ct=B.y+(S-B.y)*H,Ot=B.z+(O-B.z)*H;if(p(nt,Ot)*C>ct+5)return!0}return!1}function uo(){Ln=Math.max(1,L.clientWidth),In=Math.max(1,L.clientHeight),F.setSize(Ln,In,!1),W.aspect=Ln/In,W.updateProjectionMatrix(),Fu.forEach(g=>g.resolution.set(Ln,In)),$t.forEach(g=>g.resolution.set(Ln,In)),i.classList.toggle("narrow",Ln<640),ys&&!ys.hidden&&pd()}let Wm=c(".sub"),fo=We[0],Yi=0,gd=0,xd=0,_d=0,cr=0,po=0;function vd(){let g=Date.now(),S=performance.now();Ci==="demo"&&Nm(g),ve==="pilot"&&km(g,S);let O=0,B=0,k=0,V=null,H=0,nt=0,ct=0,Ot=0,Lt=2*Math.tan(W.fov*Math.PI/360)/In;He||W.getWorldDirection(Qr);let Ut=S-gd>250;Ut&&(gd=S);let he=S-xd>5e3;he&&(xd=S);let ge=S-sa>1e3,Fe=[];ge&&(sa=S);let Re=ao&&po>0,ze=He?[]:null,vn=gn()&&!He,fi=vn&&$e()&&Xi,On=620*Ks;if(vn){if(xe.fleet.begin(),ms.visible&&$e()){let bt=Lt*Math.max(1,qi.copy(Ku.set(0,Vi(),0)).sub(W.position).dot(Qr));xe.fleet.add("house",Ku,Math.PI*.3,0,bt,1,Im),On=28*bt}$e()&&Ai(g,S,Lt,Ut)}if(ge||!la.y2){let bt=c(".tl").getBoundingClientRect(),oe=i.getBoundingClientRect();la={x1:bt.left-oe.left,x2:bt.right-oe.left+8,y2:bt.bottom-oe.top+6}}for(let bt of Oe.values()){if(O>=Wi)break;let oe=nr(bt,g),de=p(oe.x,oe.z)*C,Ze=bt.onGround?de+20:Math.max(de+20,Xn(oe.altFt*Ve)),ee=new D(oe.x,Ze,oe.z);if(bt.blendFrom){let qe=Math.min(1,(S-bt.blendStart)/1500);ee=bt.blendFrom.clone().lerp(ee,qe),qe>=1&&(bt.blendFrom=null)}bt.vis=ee;let Xe=bt.id===xn,Zi=!bt.demo&&oe.dt>=90,go=Math.hypot(oe.x,oe.z);if(fo&&go<=fo.r&&k++,bt.hl&&(H<ta&&Vu.set([ee.x,ee.y,ee.z],H*3),H++),Re&&!bt.hl&&!Xe){bt.vis=null,bt.el.style.display="none";continue}if(ge&&(!bt.onGround||bt.hl)&&Fe.push([go,bt,oe]),Xe&&ve==="pilot"){bt.el.style.display="none";continue}Du.set([ee.x,ee.y,ee.z],O*3);let ti=Xe?Zu:bt.hl?P:Zi?gn()?Pm:Am:$e()?ju:gn()?Ju:$u;Uu.set([ti.r,ti.g,ti.b],O*3);let qn=bt.trk*Math.PI/180,Je=bt.gs*dm*60;if(fi){let qe=qi.copy(ee).sub(W.position).dot(Qr);qe>0&&xe.fleet.add(bt.kind,ee,qn,bt.onGround||!Je?0:(Xn((oe.altFt+bt.vs)*Ve)-Xn(oe.altFt*Ve))/Je,qe*Lt,bt.onGround?.6:Xe?1.3:1,ti)}else if(Xi&&!He){let qe=qi.copy(ee).sub(W.position).dot(Qr);if(qe>0){let ei=Su[bt.kind]||Su.jet,nn=($s[bt.kind]||$s.jet).px*(bt.onGround?.6:Xe?1.2:1)*qe*Lt/2,bn=Math.sin(qn),ni=0,Yn=-Math.cos(qn),cn=0,hr=1,bs=0,yc=qi.length()||1,Md=-qi.x/yc,Sd=-qi.y/yc,wd=-qi.z/yc,Qm=Sd<0?-1:1,Ed=Math.abs(Sd),bc=Math.hypot(Md,wd);if(Ed<.5&&bc>1e-6){let Ms=Math.asin(.5)-Math.asin(Ed),pa=Math.cos(Ms),ur=Math.sin(Ms);cn=Md/bc*ur,hr=Qm*pa,bs=wd/bc*ur;let Mc=bn*cn+Yn*bs;bn-=Mc*cn,ni=-Mc*hr,Yn-=Mc*bs;let Sc=Math.hypot(bn,ni,Yn)||1;bn/=Sc,ni/=Sc,Yn/=Sc}let t0=hr*Yn-bs*ni,e0=bs*bn-cn*Yn,n0=cn*ni-hr*bn;for(let Ms=0;Ms<ei.length;Ms+=2,Ot+=3){let pa=ei[Ms]*nn,ur=ei[Ms+1]*nn;Ja[Ot]=ee.x+pa*bn+ur*t0,Ja[Ot+1]=ee.y+pa*ni+ur*e0,Ja[Ot+2]=ee.z+pa*Yn+ur*n0,Ka[Ot]=ti.r,Ka[Ot+1]=ti.g,Ka[Ot+2]=ti.b}}}let fa=[[ee.x,ee.y,ee.z,ee.x,de,ee.z,bt.hl?Z:gn()?fs||!$e()?Lm:Cm:Rm],[ee.x,ee.y,ee.z,ee.x+Math.sin(qn)*Je,ee.y+(bt.onGround?0:Xn((oe.altFt+bt.vs)*Ve)-Xn(oe.altFt*Ve)),ee.z-Math.cos(qn)*Je,Xe?Zu:bt.hl?P:$e()?ju:gn()?Ju:$u]];for(let[qe,ei,nn,bn,ni,Yn,cn]of fa)Nu.set([qe,ei,nn,bn,ni,Yn],B*3),Ou.set([cn.r,cn.g,cn.b,cn.r,cn.g,cn.b],B*3),B+=2;if(he&&bt.demo&&(bt.hist.push({x:oe.x,z:oe.z,altFt:oe.altFt,g:bt.onGround}),bt.hist.length>360&&bt.hist.shift()),Xe&&(V={a:bt,s:oe,p:ee,r:qn,lead:Je}),ze&&ze.push({a:bt,s:oe,r:qn,lead:Je,sel:Xe,stale:Zi}),bt.hl&&ge&&nt<ta){let qe=null,ei=bt.hist.slice(-(Hu-1)).map(nn=>{let bn=p(nn.x,nn.z)*C;return[nn.x,nn.g?bn+20:Math.max(bn+20,Xn(nn.altFt*Ve)),nn.z]});ei.push([ee.x,ee.y,ee.z]);for(let nn of ei)qe&&(Gu.set([qe[0],qe[1],qe[2],nn[0],nn[1],nn[2]],ct*3),ct+=2),qe=nn;nt++}if(Jr&&!bt.onGround||Xe||bt.hl){let qe=bt.onGround?"GND":String(Math.round(oe.altFt/100)).padStart(3,"0"),ei=bt.vs>300?"\u2191":bt.vs<-300?"\u2193":" ",nn=bt.raw||{},bn=He?[nn.airport_origin_code_iata,nn.airport_destination_code_iata].filter(Boolean).join(" > "):"",ni=bt.onGround?"GND":`${le(Math.round(oe.altFt/100)*100)} ft`,Yn=He?`A|${bt.cs}|${ni}|${Math.round(bt.gs)}|${bn}`:`${bt.cs}|${qe}${ei} ${Math.round(bt.gs)}`;bt.el.dataset.t!==Yn&&(bt.el.dataset.t=Yn,bt.el.innerHTML=He?`${Ee(bt.cs)}<br><span class="alt">${ni} ${Math.round(bt.gs)} kt</span>${bn?`<br><span class="rt">${Ee(bn)}</span>`:""}`:`${Ee(bt.cs)}<br><span class="alt">${qe}${ei} ${Math.round(bt.gs)}</span>`,bt.el.setAttribute("aria-label",`${bt.cs}, ${Math.round(oe.altFt)} feet, ${Math.round(bt.gs)} knots`)),bt.el.classList.toggle("sel",Xe),bt.el.classList.toggle("stale",Zi),bt.el.classList.toggle("hl",bt.hl),Ut&&bt.el.classList.toggle("masked",!He&&vc(ee.x,ee.y,ee.z));let cn=da(bt.el,ee.x,ee.y,ee.z);if(cn.ok){let hr=He?130:70,bs=(He?3:2)*13;bt.el.classList.toggle("under",!Xe&&cn.sx+10<la.x2&&cn.sy-bs/2<la.y2&&cn.sx+10+hr>la.x1)}}else bt.el.style.display="none";O++}if(ge&&(ac>0&&zm(Fe),ea.setDrawRange(0,ct),ea.attributes.position.needsUpdate=!0,po=H),na.setDrawRange(0,Math.min(H,ta)),na.attributes.position.needsUpdate=!0,H){let bt=A?.4:S%1700/1700;nc.size=18+24*bt,nc.opacity=A?.7:.9*Math.pow(1-bt,1.4)}if(vn&&xe.fleet.end(),Xi&&(gs.setDrawRange(0,Ot/3),gs.attributes.position.needsUpdate=!0,gs.attributes.color.needsUpdate=!0),Qs.setDrawRange(0,O),Qs.attributes.position.needsUpdate=!0,Qs.attributes.color.needsUpdate=!0,tr.setDrawRange(0,B),tr.attributes.position.needsUpdate=!0,tr.attributes.color.needsUpdate=!0,V){let{a:bt,s:oe,p:de,r:Ze,lead:ee}=V,Xe=A?1:.5+.5*Math.sin(S/1e3*Math.PI*2*1.1);to.attributes.position.array.set([de.x,de.y,de.z]),to.attributes.position.needsUpdate=!0,tc.size=A?34:28+12*Xe,tc.opacity=A?1:.45+.55*Xe,er.visible=!0;let Zi=bt.id+"|"+bt.t0+"|"+C;if(Zi!==sc||S-Yu>2e3){sc=Zi,Yu=S;let go=bt.trail.filter(Je=>Math.hypot(Je.x,Je.z)<r*3).slice(-80);ic(zu,Tm([...go,{x:oe.x,z:oe.z}]));let ti=[],qn=0;for(let Je of bt.hist){let fa=p(Je.x,Je.z)*C,qe=Je.g?fa+20:Math.max(fa+20,Xn(Je.altFt*Ve));ti.push(Je.x,qe,Je.z),qu.set([Je.x,qe,Je.z,Je.x,fa+50,Je.z],qn*3),qn+=2}ti.push(de.x,de.y,de.z),ic(Bu,ti),eo.setDrawRange(0,qn),eo.attributes.position.needsUpdate=!0,ia.visible=qn>0}ic(ku,[de.x,de.y,de.z,de.x+Math.sin(Ze)*ee,de.y+(bt.onGround?0:Xn((oe.altFt+bt.vs)*Ve)-Xn(oe.altFt*Ve)),de.z-Math.cos(Ze)*ee])}else er.visible&&(er.visible=zu.visible=Bu.visible=ku.visible=ia.visible=!1,sc="");Jl.forEach((bt,oe)=>da(Mm[oe],bt.x,p(bt.x,bt.z)*C+120,bt.z)),da(Lu,0,Vi()+On,vn&&$e()&&ve==="top"?-On*.75:0),We.forEach((bt,oe)=>da(Iu[oe],0,p(0,-bt.r)*C+60,-bt.r));let yn=W.position.distanceTo(G.target);ve==="house"?(j.fog.near=r*.5,j.fog.far=r*3):ve==="pilot"?(j.fog.near=r*.6,j.fog.far=r*2.6):(j.fog.near=yn*.7,j.fog.far=yn*2.6+r),gn()&&(Zl(g),xe.lamp(ms.visible&&$e()),xe.setFlying(ve==="pilot")),gn()&&xe.update(A?0:S/1e3%3600,ve==="house"?r*.3:ve==="pilot"?r*.55:yn,ve==="house"?r*2.2:ve==="pilot"?r*1.45:yn*3+r,W,A),S-Yi>1e3&&(Yi=S,Wm.textContent=`${Oe.size} aircraft${po?` \xB7 ${po} watched${Re?" only shown":""}`:""}${fo?` \xB7 ${k} within ${fo.t.toLowerCase()}`:""}${vn&&Qt?` \xB7 ${Qt} ship${Qt===1?"":"s"}`:""} \xB7 home ${le(u/Ve)} ft \xB7 ${ve==="house"?`eye +${le(oc/Ve)} ft \xB7 scroll to zoom${vn&&fs&&ps?.up>0&&!(mn&&/rain|pour|cloudy$|fog|snow|light|hail/.test(mn.condition.replace("partlycloudy","")))?` \xB7 moon ${ra[Math.round(ps.bearing/45)%8]}, ${le(ps.up)}\xB0 up`:""}`:ve==="pilot"?"pilot's view \xB7 drag to look around":He?"ATC plan view":"vert \xD7"+le(C,C%1?1:0)}${vn&&mn?it():""}${Ti==="realistic"&&Ie!=="done"?Ie==="failed"?" \xB7 no satellite pictures":" \xB7 loading pictures":""}`),S-_d>1e3&&(_d=S,no(!1)),G.update(),He?Km(ze,S):F.render(j,W)}let $i=c(".atc"),Xm=$i.getContext("2d"),mo=document.createElement("canvas"),qm=mo.getContext("2d"),Ym=g=>"#"+new zt(g).getHexString(),$m=We.map(g=>Ym(g.c)),yd="#"+P.getHexString(),we=null;function Zm(){let g=ua(0,0,0),S=ua(1e3,0,0),O=ua(0,0,1e3),B=(S.sx-g.sx)/1e3,k=(S.sy-g.sy)/1e3,V=(O.sx-g.sx)/1e3,H=(O.sy-g.sy)/1e3;return{f:(nt,ct)=>[g.sx+B*nt+V*ct,g.sy+k*nt+H*ct],k:Math.hypot(B,k),cx:g.sx,cy:g.sy}}function jm(g){let S=qm;mo.width=$i.width,mo.height=$i.height,S.setTransform(g,0,0,g,0,0),S.fillStyle="#071012",S.fillRect(0,0,Ln,In);let O=we.f;S.lineWidth=1,S.strokeStyle="rgba(39,149,138,.32)",S.beginPath();for(let k=0;k<Dt.length;k+=2)if(st[k]&&Dt[k]!==2){let[V,H]=O(at[k*3],at[k*3+2]),[nt,ct]=O(at[k*3+3],at[k*3+5]);S.moveTo(V,H),S.lineTo(nt,ct)}S.stroke(),S.lineWidth=1.3,S.strokeStyle="rgba(110,190,255,.85)",S.beginPath();for(let k=0;k<Dt.length;k+=2)if(Dt[k]===2){let[V,H]=O(at[k*3],at[k*3+2]),[nt,ct]=O(at[k*3+3],at[k*3+5]);S.moveTo(V,H),S.lineTo(nt,ct)}S.stroke(),We.forEach((k,V)=>{S.strokeStyle=$m[V],S.globalAlpha=.7,S.lineWidth=1,S.beginPath(),S.arc(we.cx,we.cy,k.r*we.k,0,Math.PI*2),S.stroke()}),S.globalAlpha=1;let B=We.length?We[We.length-1].r*we.k:Math.min(Ln,In)*.4;S.strokeStyle="rgba(95,227,207,.55)",S.lineWidth=1,S.beginPath();for(let k=0;k<360;k+=10){let V=k*E,H=k%30?6:12,nt=Math.sin(V),ct=-Math.cos(V);S.moveTo(we.cx+nt*B,we.cy+ct*B),S.lineTo(we.cx+nt*(B+H),we.cy+ct*(B+H))}S.stroke(),S.fillStyle="rgba(191,238,230,.85)",S.font="600 12px "+getComputedStyle(i).getPropertyValue("--a3d-font-data"),S.textAlign="center",S.textBaseline="middle",[["N",0],["E",90],["S",180],["W",270]].forEach(([k,V])=>{let H=B+(V?22:38);S.fillText(k,we.cx+Math.sin(V*E)*H,we.cy-Math.cos(V*E)*H)}),Jm(S,O),S.strokeStyle="rgba(191,238,230,.7)",S.lineWidth=1,S.beginPath(),Jl.forEach(k=>{let[V,H]=O(k.x,k.z);S.moveTo(V-4,H),S.lineTo(V+4,H),S.moveTo(V,H-4),S.lineTo(V,H+4)}),S.stroke(),S.strokeStyle="#eafff9",S.lineWidth=1.5,S.beginPath(),S.moveTo(we.cx,we.cy-7),S.lineTo(we.cx+7,we.cy),S.lineTo(we.cx,we.cy+7),S.lineTo(we.cx-7,we.cy),S.closePath(),S.stroke()}function Jm(g,S){let O=we.k,B=O*1e3,k=getComputedStyle(i).getPropertyValue("--a3d-font-data");g.textAlign="left",g.textBaseline="top";for(let V of ld){let[H,nt]=S(V.x,V.z);if(!(H<-20||nt<-20||H>Ln+20||nt>In+20)){if(g.strokeStyle="rgba(90,169,255,.9)",g.lineWidth=1.2,g.beginPath(),V.type.startsWith("NDB"))g.setLineDash([1.5,2]),g.arc(H,nt,6,0,Math.PI*2),g.stroke(),g.setLineDash([]);else{for(let ct=0;ct<=6;ct++){let Ot=ct*Math.PI/3;ct?g.lineTo(H+6*Math.cos(Ot),nt+6*Math.sin(Ot)):g.moveTo(H+6,nt)}g.stroke(),g.beginPath(),g.arc(H,nt,1.2,0,Math.PI*2),g.stroke()}B>6&&(g.fillStyle="rgba(90,169,255,.9)",g.font="10px "+k,g.fillText(V.id+(B>14&&V.fq?" "+V.fq:""),H+8,nt-4))}}for(let V of cc){let H=V.type==="L"||V.type==="M";if(!H&&B<3)continue;let[nt,ct]=S(V.x,V.z);if(nt<-40||ct<-40||nt>Ln+40||ct>In+40)continue;let Ot=V.twr?"#5aa9ff":"#d86fd6";g.strokeStyle=Ot,g.fillStyle=Ot;let Lt=V.max*Ve*O/2,Ut=4.5;if(V.rws.length&&Lt>5){g.lineWidth=Math.max(2,Math.min(5,45*O)),g.lineCap="butt",g.beginPath();for(let ge of V.rws){let[Fe,Re]=S(ge.p1.x,ge.p1.z),[ze,vn]=S(ge.p2.x,ge.p2.z);g.moveTo(Fe,Re),g.lineTo(ze,vn)}g.stroke(),V.max<=8069?(Ut=Lt+4,g.lineWidth=1.4,g.beginPath(),g.arc(nt,ct,Ut,0,Math.PI*2),g.stroke()):Ut=Lt}else g.lineWidth=1.5,g.beginPath(),g.arc(nt,ct,Ut,0,Math.PI*2),V.rws.some(ge=>ge.hard)?g.fill():g.stroke();let he=V.id||(B>14?V.nm:"");he&&(H||B>8)&&(g.font=(H?"600 11px ":"10px ")+k,g.fillText(he,nt+Ut*.75+3,ct+Ut*.75),V.fq&&(H?B>5:B>14)&&(g.font="10px "+k,g.fillText((V.twr?"CT ":"")+V.fq,nt+Ut*.75+3,ct+Ut*.75+12)))}}function Km(g,S){let O=Math.min(devicePixelRatio,2),B=Math.round(Ln*O),k=Math.round(In*O);($i.width!==B||$i.height!==k)&&($i.width=B,$i.height=k,oa=""),we=Zm();let V=[we.cx,we.cy,we.k*1e4].map(Math.round).join("|")+"|"+B+"x"+k;V!==oa&&(oa=V,jm(O));let H=Xm;H.setTransform(1,0,0,1,0,0),H.drawImage(mo,0,0),H.setTransform(O,0,0,O,0,0);let nt=A?.4:S%1700/1700;for(let{a:ct,s:Ot,r:Lt,lead:Ut,sel:he,stale:ge}of g){let Fe=he?"#eafff9":ct.hl?yd:ge?"#7a6a4f":"#ffb547",[Re,ze]=we.f(Ot.x,Ot.z);if(Re<-50||ze<-50||Re>Ln+50||ze>In+50)continue;if(ct.onGround&&!he&&!ct.hl){H.fillStyle="rgba(255,181,71,.45)",H.fillRect(Re-1.5,ze-1.5,3,3);continue}H.fillStyle=Fe;let vn=ct.hist.slice(-8);vn.forEach((de,Ze)=>{let[ee,Xe]=we.f(de.x,de.z);H.globalAlpha=.25+.6*(Ze+1)/vn.length,H.fillRect(ee-1.2,Xe-1.2,2.4,2.4)}),H.globalAlpha=1,he&&ct.trail?.length&&(H.strokeStyle="rgba(234,255,249,.45)",H.lineWidth=1,H.beginPath(),ct.trail.slice(-80).forEach((de,Ze)=>{let[ee,Xe]=we.f(de.x,de.z);Ze?H.lineTo(ee,Xe):H.moveTo(ee,Xe)}),H.lineTo(Re,ze),H.stroke());let[fi,On]=we.f(Ot.x+Math.sin(Lt)*Ut,Ot.z-Math.cos(Lt)*Ut);H.strokeStyle=Fe,H.lineWidth=1.2,H.beginPath(),H.moveTo(Re,ze),H.lineTo(fi,On),H.stroke();let[yn,bt]=we.f(Ot.x+Math.sin(Lt)*1e3,Ot.z-Math.cos(Lt)*1e3),oe=Math.atan2(bt-ze,yn-Re);if(H.save(),H.translate(Re,ze),H.rotate(oe),Xi){let de=($s[ct.kind]||$s.jet).px*.42;H.fillStyle=Fe,H.beginPath();for(let Ze of Mu[ct.kind]||Mu.jet)Ze.forEach(([ee,Xe],Zi)=>Zi?H.lineTo(ee*de,Xe*de):H.moveTo(ee*de,Xe*de)),H.closePath();H.fill()}else H.lineWidth=1.6,H.beginPath(),H.moveTo(7,0),H.lineTo(-5,-5),H.lineTo(-5,5),H.closePath(),H.stroke();H.restore(),ct.hl&&(H.strokeStyle=yd,H.globalAlpha=A?.7:.9*Math.pow(1-nt,1.4),H.beginPath(),H.arc(Re,ze,9+12*nt,0,Math.PI*2),H.stroke(),H.globalAlpha=1),he&&(H.strokeStyle="#eafff9",H.lineWidth=1,H.strokeRect(Re-10,ze-10,20,20))}}function bd(){vd(),cr=requestAnimationFrame(bd)}return uo(),i.classList.contains("full")&&(co=!!lo(),ho(!0)),js(t.terrainStyle),h("xa").querySelector("b").textContent=io(v.xa),h("x2a").querySelector("b").textContent=io(v.x2a),h("scale").querySelector(".val").textContent=io(C),_n(null),sr(["x1","xa","x2a"],y),Qn(t.view,t.rotate),t.atc&&t.view==="top"&&ro(!0),{live:Fm,startDemo:Um,setShips:Jn,setWeather:et,setStatus:rc,resize:uo,frame:vd,get source(){return Ci},setWatch(g){vs=Array.isArray(g)?g:[],ca.hidden?pc=null:hd()},getState(){return{view:ve,vmode:He?so:ve==="pilot"&&xs?xs:y,atc:He,exaggeration:C,terrainStyle:Ti,showTags:Jr,focus:ao,selectId:xn,rotating:G.autoRotate}},start(){cr||(uo(),cr=requestAnimationFrame(bd))},stop(){cr&&cancelAnimationFrame(cr),cr=0},dispose(){us=!0;for(let g of["fullscreenchange","webkitfullscreenchange"])document.removeEventListener(g,md);this.stop(),G.dispose(),F.dispose(),F.forceContextLoss?.(),j.traverse(g=>{g.geometry?.dispose?.(),g.material?.dispose?.(),g.material?.map?.dispose?.()})},info:{homeElev:u,maxElev:f,minElev:x,n,contourFt:dt,indexEvery:K,exag:C,autoExag:w,segs:Dt.length/2}}}var bM="https://cdn.jsdelivr.net/gh/Eastyuk/airspace-3d-card@data/airports/{tile}.json",MM="0.4.0",ym={mi:1609.344,km:1e3,nm:1852},Tu="airspace-3d-card.area",Au=i=>String(i??"").toUpperCase().replace(/[^A-Z0-9]/g,""),Ya=i=>i===!1?!1:typeof i=="string"&&i.trim()?i.trim():void 0,SM=[{c:"#ffb547",o:.55},{c:"#5fe3cf",o:.35},{c:"#5fe3cf",o:.28}],Ru=class extends HTMLElement{static getStubConfig(){return{entity:"sensor.flightradar24_current_in_area"}}static getConfigElement(){}setConfig(t){if(!t)throw new Error("Invalid configuration");let e=t.ring_unit||"mi";if(!ym[e])throw new Error("ring_unit must be mi, km or nm");let n={entity:t.entity||"sensor.flightradar24_current_in_area",title:t.title??"Airspace",latitude:t.latitude,longitude:t.longitude,radius_km:Math.min(80,Math.max(5,+t.radius_km||24)),radius_wide_km:t.radius_wide_km===!1||t.radius_wide_km===0?0:Math.min(80,Math.max(5,+t.radius_wide_km||40)),radius_far_km:+t.radius_far_km>0?Math.min(80,Math.max(5,+t.radius_far_km)):0,grid_m:Math.min(1e3,Math.max(50,+t.grid_m||200)),height:t.height,rings:Array.isArray(t.rings)?t.rings.map(Number).filter(r=>r>0):[3,5,10],ring_unit:e,places:Array.isArray(t.places)?t.places.filter(r=>r&&r.name&&isFinite(+r.lat)&&isFinite(+r.lon)):[],home_label:t.home_label??"Home",exaggeration:+t.exaggeration>=1&&+t.exaggeration<=20?+t.exaggeration:0,terrain_style:["grid","cartoon","realistic"].includes(t.terrain_style)?t.terrain_style:"contour",aircraft_icons:t.aircraft_icons!==!1,water_map:t.water_map!==!1,ships_entity:Ya(t.ships_entity),weather:t.weather===!1?!1:kl.includes(t.weather)?t.weather:"auto",weather_entity:Ya(t.weather_entity),time_of_day:["day","dusk","night"].includes(t.time_of_day)?t.time_of_day:"auto",waves:t.waves===!1?!1:t.waves!==void 0&&t.waves!==null&&t.waves!==!0&&+t.waves>=0?+t.waves:"auto",view:["orbit","top","house"].includes(t.view)?t.view:"orbit",auto_rotate:t.auto_rotate!==!1,eye_height_ft:+t.eye_height_ft||400,contour_interval_ft:+t.contour_interval_ft||0,contour_index_every:Math.max(0,+t.contour_index_every||0),terrain_url:t.terrain_url||Wl,terrain_zoom:+t.terrain_zoom||void 0,ticker:t.ticker===!1?0:Math.min(20,Math.max(0,t.ticker===void 0||t.ticker===!0?5:+t.ticker||0)),highlight:(Array.isArray(t.highlight)?t.highlight:typeof t.highlight=="string"||typeof t.highlight=="number"?String(t.highlight).split(","):[]).map(Au).filter(Boolean).slice(0,50),highlight_color:typeof t.highlight_color=="string"&&/^(#[0-9a-fA-F]{3,8}|[a-zA-Z]{3,20})$/.test(t.highlight_color.trim())?t.highlight_color.trim():"",highlight_entity:Ya(t.highlight_entity),track_entity:Ya(t.track_entity),untrack_entity:Ya(t.untrack_entity),airports:t.airports!==!1,airports_url:typeof t.airports_url=="string"&&t.airports_url.includes("{tile}")?t.airports_url:bM,demo:!!t.demo},s=this._cfg;this._cfg=n,s&&JSON.stringify(s)!==JSON.stringify(n)?this._rebuild():this._applyHeight()}set hass(t){if(this._hass=t,this._sc)return this._feed();if(this._building)return;let e=`${t?.config?.latitude},${t?.config?.longitude}`;this._failed&&this._failed===e||this._build()}get hass(){return this._hass}set isPanel(t){this._panel=!!t,this._applyHeight()}set layout(t){t==="panel"&&(this._panel=!0),this._grid=t==="grid",this.toggleAttribute("grid",this._grid),this._applyHeight()}getCardSize(){return 8}getGridOptions(){return{columns:"full",rows:8,min_rows:5}}connectedCallback(){this.shadowRoot||(this.attachShadow({mode:"open"}).innerHTML=`<style>${_m}</style><ha-card class="wrap">${Eu}</ha-card>`,this._wrap=this.shadowRoot.querySelector(".wrap")),this._applyHeight(),this._ro||(this._ro=new ResizeObserver(()=>this._sc?.resize())),this._ro.observe(this._wrap),this._io||(this._io=new IntersectionObserver(t=>{this._visible=t.some(e=>e.isIntersecting),this._run()})),this._io.observe(this),this._vis||(this._vis=()=>this._run()),document.addEventListener("visibilitychange",this._vis),this._connected=!0,clearTimeout(this._kill);for(let t=this;t;t=t.parentNode||t.host)if(t.localName==="hui-panel-view"){this._panel=!0;break}this._applyHeight(),this._hass&&!this._sc&&!this._building&&this._build(),this._run()}disconnectedCallback(){this._connected=!1,this._ro?.disconnect(),this._io?.disconnect(),document.removeEventListener("visibilitychange",this._vis),this._sc?.stop(),this._kill=setTimeout(()=>{this._connected||this._teardown()},3e3)}_teardown(){this._failed=null,this._gen=(this._gen||0)+1,this._sc?.dispose(),this._sc=null,this._building=!1,this._stamp=""}_ents(){let t=this._cfg,e=this._hass?.states||{},n=/^sensor\.(.+)_current_in_area$/.exec(t.entity),s=n?n[1]:null,r=(o,a)=>o===!1?null:o||(a&&e[a]?a:null);return{hl:r(t.highlight_entity,s&&`sensor.${s}_additional_tracked`),add:r(t.track_entity,s&&`text.${s}_add_to_track`),del:r(t.untrack_entity,s&&`text.${s}_remove_from_track`)}}_setText(t,e){try{return this._hass.callService("text","set_value",{entity_id:t,value:e})}catch(n){console.warn("airspace-3d-card:",n)}}_hasArea(){let t=this._cfg;return!!t&&t.radius_wide_km>t.radius_km}_sizes(){let t=this._cfg,e={small:t.radius_km};return this._hasArea()&&(e.wide=t.radius_wide_km,t.radius_far_km>t.radius_wide_km&&(e.far=t.radius_far_km)),e}_customKm(t){let e=/^custom:([\d.]+)$/.exec(t||""),n=e?+e[1]:0;return n>=5&&n<=80?n:0}_area(){if(!this._hasArea())return"small";let t=null;try{t=localStorage.getItem(Tu)}catch{}return t&&this._sizes()[t]?t:this._customKm(t)?"custom":window.innerWidth>=800?"wide":"small"}_setArea(t){if(typeof t=="number"){let e=this._sizes();t=Object.keys(e).find(s=>Math.abs(e[s]-t)<.5)||"custom:"+t.toFixed(2)}try{localStorage.setItem(Tu,t)}catch{}this._keep=this._sc?.getState?.()||null,this._rebuild()}_run(){!this._sc||window.__A3D_TEST||(this._connected&&this._visible!==!1&&!document.hidden?this._sc.start():this._sc.stop())}_applyHeight(){if(!this._wrap||!this._cfg)return;let t=this._cfg.height||(this._grid?"100%":this._panel?"calc(100vh - var(--header-height, 56px) - env(safe-area-inset-top, 0px))":"");t?this._wrap.style.setProperty("--a3d-height",t):this._wrap.style.removeProperty("--a3d-height"),this._wrap.classList.toggle("panel",!!this._panel)}_status(t,e){let n=this.shadowRoot?.querySelector(".status");n&&(n.dataset.state=t,n.querySelector(".status-text").textContent=e)}async _build(){if(!this._cfg||!this._hass||!this.shadowRoot)return;this._building=!0;let t=this._cfg,e=this._gen=(this._gen||0)+1,n=this._hass.config||{},s=`${n.latitude},${n.longitude}`,r=t.latitude!==void 0&&t.longitude!==void 0&&t.latitude!==null&&t.longitude!==null&&isFinite(+t.latitude)&&isFinite(+t.longitude),o=r?+t.latitude:+n.latitude,a=r?+t.longitude:+n.longitude;this._wrap.innerHTML=Eu,this.shadowRoot.querySelector("h1").textContent=t.title;let l=!r&&(n.latitude===void 0||n.latitude===null||n.longitude===void 0||n.longitude===null||o===0&&a===0);if(l||!isFinite(o)||!isFinite(a)||Math.abs(o)>85||Math.abs(a)>180){this._status("error",l?"Home location is not set in Home Assistant. Set it in Settings > System > General, or add latitude and longitude to the card.":"Location is not valid. Check latitude and longitude in the card."),this._failed=s,this._building=!1;return}this._failed=null;let c=this._area(),h=this._sizes(),d=0;if(c==="custom")try{d=this._customKm(localStorage.getItem(Tu))}catch{}let u=d||h[c]||t.radius_km,f=u*1e3,x=u>h.wide?Math.round(t.grid_m*u/h.wide):u<t.radius_km?Math.max(50,Math.round(t.grid_m*u/t.radius_km)):t.grid_m,_=this._keep||{};this._keep=null;let m,p="";this._status("wait","Loading terrain");try{m=await Kp({lat0:o,lon0:a,half:f,step:x,url:t.terrain_url,zoom:t.terrain_zoom,onProgress:(C,A)=>this._status("wait",`Loading terrain ${C}/${A}`)})}catch(C){m=Qp(f,x),p="Terrain download failed ("+(C.message||C)+") \xB7 flat terrain"}if(e!==this._gen)return;let w=ym[t.ring_unit],v=t.rings.filter(C=>C*w<=f*1.05).slice(0,6).map((C,A)=>({r:C*w,t:`${C} ${t.ring_unit.toUpperCase()}`,...SM[Math.min(A,2)]}));try{xm(this._hass?.locale),this._sc=vm(this._wrap,{...m,lat0:o,lon0:a,title:t.title,rings:v,places:t.places,homeLabel:t.home_label,exaggeration:t.exaggeration,vmode:_.vmode,terrainStyle:_.terrainStyle||t.terrain_style,view:_.view||t.view,autoRotate:t.auto_rotate,rotate:_.rotating,eyeHeightM:t.eye_height_ft*.3048,showTags:_.showTags,planes:t.aircraft_icons,waterMap:t.water_map,waves:t.waves,timeOfDay:t.time_of_day,focus:_.focus,atc:_.atc,airportsUrl:t.airports?t.airports_url:null,selectId:_.selectId,viewHalf:(u>h.wide?u*.6:Math.min(u,t.radius_km))*1e3,area:this._hasArea()?{...Object.fromEntries(Object.entries(h).map(([C,A])=>[C,A*1e3])),current:c,now:f,onChange:C=>this._setArea(C)}:null,contourIntervalFt:t.contour_interval_ft,contourIndexEvery:t.contour_index_every,distUnit:t.ring_unit,ticker:t.ticker,highlightColor:t.highlight_color,watch:{canAdd:!t.demo&&!!this._ents().add,onAdd:C=>{let A=this._ents();A.add&&this._setText(A.add,C)},onRemove:C=>{let A=this._ents();A.del&&C&&this._setText(A.del,C)}},preserve:!!window.__A3D_TEST})}catch(C){this._status("error","WebGL failed: "+(C.message||C)),this._failed=s,this._building=!1;return}this._building=!1,this._stamp="",this._shipStamp="",this._wxKey=void 0,this._note=p;let y=this.shadowRoot.querySelector(".credit:not(.ap)");y&&(y.hidden=!!m.flat||t.terrain_url!==Wl),this._feed(),this._run()}_weather(t){let e=this._cfg,n=this._hass?.states||{};if(e.weather===!1)return;let s=e.weather_entity||(e.weather_entity===!1?null:Object.keys(n).find(d=>d.startsWith("weather.")&&kl.includes(n[d].state))),r=s?n[s]:null,o=r?.attributes||{},a=e.weather!=="auto"?e.weather:kl.includes(r?.state)?r.state:null,l=+o.wind_bearing,c=a&&{condition:a,wind:Wp(o.wind_speed,o.wind_speed_unit),windFrom:o.wind_bearing!==void 0&&o.wind_bearing!==null&&isFinite(l)?l:void 0,wave:typeof e.waves=="number"?e.waves:void 0},h=JSON.stringify(c);h!==this._wxKey&&(this._wxKey=h,t.setWeather(c))}_rebuild(){this._teardown(),this._hass&&this.shadowRoot&&this._build()}_feed(){let t=this._sc;if(!t)return;let e=this._cfg,n=e.ships_entity?this._hass?.states?.[e.ships_entity]:null;if(n&&n.last_updated!==this._shipStamp&&(this._shipStamp=n.last_updated,t.setShips(hm(n.attributes,Date.parse(n.last_updated)||Date.now()))),this._weather(t),e.demo){t.source!=="demo"&&t.startDemo(this._note||"Demo traffic");return}let s=this._hass?.states?.[e.entity],r=s?.attributes?.flights;if(!s||!Array.isArray(r)){t.source!=="live"?t.startDemo((this._note?this._note+" \xB7 ":"")+(s?`${e.entity} has no flights attribute`:`${e.entity} not found`)+" \xB7 demo traffic"):t.setStatus("stale","Sensor unavailable \xB7 showing last fix");return}let o=this._ents(),a=o.hl?this._hass.states[o.hl]:null,l=Array.isArray(a?.attributes?.flights)?a.attributes.flights.filter(y=>y&&y.id!=null):[],c=s.last_updated+"|"+(a?.last_updated||"");if(c===this._stamp)return;this._stamp=c;let h=new Set(e.highlight),d=new Set(l.map(y=>y.id)),u=new Map,f=new Map,x=y=>{if(!h.size)return null;for(let C of[y.flight_number,y.callsign,y.aircraft_registration]){let A=Au(C);if(A&&h.has(A))return A}return null},_=[];for(let y of r){if(!y||y.id==null)continue;let C=x(y);C&&f.set(C,y),u.set(y.id,y),_.push(C||d.has(y.id)?{...y,_hl:!0}:y)}let m=Date.parse(a?.last_updated)||Date.now();for(let y of l)u.has(y.id)||_.push({...y,_hl:!0,_t0:m});t.live(_,Date.parse(s.last_updated)||Date.now(),"Home Assistant");let p=Array.isArray(a?.attributes?.flights_recorded)?a.attributes.flights_recorded:l,w=new Map(l.map(y=>[y.id,y])),v=p.filter(y=>y).map(y=>{let C=w.get(y.id)||u.get(y.id),A=y.flight_number||C?.flight_number,P=y.callsign||C?.callsign,Z=y.aircraft_registration||C?.aircraft_registration,M=u.has(y.id)?"in area":C?C.on_ground?"on ground":"outside area":"not flying now";return{id:y.id??null,label:A||P||Z||y.tracked_query||"?",sub:[P&&P!==A?P:"",Z,M].filter(Boolean).join(" \xB7 "),query:y.tracked_query||A||P||Z,fixed:!1}});for(let y of h){let C=f.get(y);v.push({id:C?C.id:null,label:y,sub:C?[C.callsign&&Au(C.callsign)!==y?C.callsign:"","in area"].filter(Boolean).join(" \xB7 "):"not in area",query:y,fixed:!0})}t.setWatch(v),this._note&&t.setStatus("error",this._note+" \xB7 traffic is live")}};customElements.get("airspace-3d-card")||(customElements.define("airspace-3d-card",Ru),window.customCards=window.customCards||[],window.customCards.push({type:"airspace-3d-card",name:"Airspace 3D Card",description:"Live aircraft over 3D vector terrain around your home",preview:!1,documentationURL:"https://github.com/Eastyuk/airspace-3d-card"}),console.info(`%c AIRSPACE-3D-CARD %c ${MM} `,"color:#071012;background:#5fe3cf;font-weight:700","color:#5fe3cf;background:#071012"));
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
