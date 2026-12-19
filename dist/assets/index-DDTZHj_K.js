(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const Xl="180",Hu=0,Uc=1,Gu=2,vh=1,_h=2,pi=3,Bi=0,cn=1,Ke=2,Ui=0,Fs=1,Fc=2,Oc=3,Bc=4,Wu=5,Ji=100,Xu=101,qu=102,ju=103,Yu=104,Zu=200,Ku=201,$u=202,Ju=203,$a=204,Ja=205,Qu=206,td=207,ed=208,nd=209,id=210,sd=211,rd=212,od=213,ad=214,Qa=0,tl=1,el=2,ks=3,nl=4,il=5,sl=6,rl=7,ql=0,ld=1,cd=2,Fi=0,fd=1,hd=2,ud=3,dd=4,pd=5,md=6,gd=7,xh=300,Vs=301,Hs=302,ol=303,al=304,Xo=306,Gs=1e3,es=1001,ll=1002,Mn=1003,vd=1004,Jr=1005,Zn=1006,la=1007,ns=1008,zn=1009,yh=1010,Mh=1011,br=1012,jl=1013,as=1014,Kn=1015,Zs=1016,Yl=1017,Zl=1018,wr=1020,Sh=35902,bh=35899,wh=1021,Eh=1022,Un=1023,Er=1026,Tr=1027,Kl=1028,$l=1029,Th=1030,Jl=1031,Ql=1033,Po=33776,Lo=33777,Io=33778,Do=33779,cl=35840,fl=35841,hl=35842,ul=35843,dl=36196,pl=37492,ml=37496,gl=37808,vl=37809,_l=37810,xl=37811,yl=37812,Ml=37813,Sl=37814,bl=37815,wl=37816,El=37817,Tl=37818,Al=37819,Rl=37820,Cl=37821,Pl=36492,Ll=36494,Il=36495,Dl=36283,Nl=36284,Ul=36285,Fl=36286,_d=3200,xd=3201,Ah=0,yd=1,gi="",xn="srgb",Ws="srgb-linear",Oo="linear",_e="srgb",us=7680,zc=519,Md=512,Sd=513,bd=514,Rh=515,wd=516,Ed=517,Td=518,Ad=519,kc=35044,Rd=35048,Vc="300 es",$n=2e3,Bo=2001;class Ks{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const $e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Hc=1234567;const mr=Math.PI/180,Ar=180/Math.PI;function fs(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[s&255]+$e[s>>8&255]+$e[s>>16&255]+$e[s>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function se(s,t,e){return Math.max(t,Math.min(e,s))}function tc(s,t){return(s%t+t)%t}function Cd(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Pd(s,t,e){return s!==t?(e-s)/(t-s):0}function gr(s,t,e){return(1-e)*s+e*t}function Ld(s,t,e,n){return gr(s,t,1-Math.exp(-e*n))}function Id(s,t=1){return t-Math.abs(tc(s,t*2)-t)}function Dd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Nd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Ud(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Fd(s,t){return s+Math.random()*(t-s)}function Od(s){return s*(.5-Math.random())}function Bd(s){s!==void 0&&(Hc=s);let t=Hc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zd(s){return s*mr}function kd(s){return s*Ar}function Vd(s){return(s&s-1)===0&&s!==0}function Hd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Gd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Wd(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),f=o((t+n)/2),u=r((t-n)/2),h=o((t-n)/2),d=r((n-t)/2),x=o((n-t)/2);switch(i){case"XYX":s.set(a*f,l*u,l*h,a*c);break;case"YZY":s.set(l*h,a*f,l*u,a*c);break;case"ZXZ":s.set(l*u,l*h,a*f,a*c);break;case"XZX":s.set(a*f,l*x,l*d,a*c);break;case"YXY":s.set(l*d,a*f,l*x,a*c);break;case"ZYZ":s.set(l*x,l*d,a*f,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ps(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function on(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Ls={DEG2RAD:mr,RAD2DEG:Ar,generateUUID:fs,clamp:se,euclideanModulo:tc,mapLinear:Cd,inverseLerp:Pd,lerp:gr,damp:Ld,pingpong:Id,smoothstep:Dd,smootherstep:Nd,randInt:Ud,randFloat:Fd,randFloatSpread:Od,seededRandom:Bd,degToRad:zd,radToDeg:kd,isPowerOfTwo:Vd,ceilPowerOfTwo:Hd,floorPowerOfTwo:Gd,setQuaternionFromProperEuler:Wd,normalize:on,denormalize:Ps};class wt{constructor(t=0,e=0){wt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}let $s=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],f=n[i+2],u=n[i+3];const h=r[o+0],d=r[o+1],x=r[o+2],w=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=f,t[e+3]=u;return}if(a===1){t[e+0]=h,t[e+1]=d,t[e+2]=x,t[e+3]=w;return}if(u!==w||l!==h||c!==d||f!==x){let v=1-a;const m=l*h+c*d+f*x+u*w,A=m>=0?1:-1,C=1-m*m;if(C>Number.EPSILON){const T=Math.sqrt(C),p=Math.atan2(T,m*A);v=Math.sin(v*p)/T,a=Math.sin(a*p)/T}const b=a*A;if(l=l*v+h*b,c=c*v+d*b,f=f*v+x*b,u=u*v+w*b,v===1-a){const T=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=T,c*=T,f*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],f=n[i+3],u=r[o],h=r[o+1],d=r[o+2],x=r[o+3];return t[e]=a*x+f*u+l*d-c*h,t[e+1]=l*x+f*h+c*u-a*d,t[e+2]=c*x+f*d+a*h-l*u,t[e+3]=f*x-a*u-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(i/2),u=a(r/2),h=l(n/2),d=l(i/2),x=l(r/2);switch(o){case"XYZ":this._x=h*f*u+c*d*x,this._y=c*d*u-h*f*x,this._z=c*f*x+h*d*u,this._w=c*f*u-h*d*x;break;case"YXZ":this._x=h*f*u+c*d*x,this._y=c*d*u-h*f*x,this._z=c*f*x-h*d*u,this._w=c*f*u+h*d*x;break;case"ZXY":this._x=h*f*u-c*d*x,this._y=c*d*u+h*f*x,this._z=c*f*x+h*d*u,this._w=c*f*u-h*d*x;break;case"ZYX":this._x=h*f*u-c*d*x,this._y=c*d*u+h*f*x,this._z=c*f*x-h*d*u,this._w=c*f*u+h*d*x;break;case"YZX":this._x=h*f*u+c*d*x,this._y=c*d*u+h*f*x,this._z=c*f*x-h*d*u,this._w=c*f*u-h*d*x;break;case"XZY":this._x=h*f*u-c*d*x,this._y=c*d*u-h*f*x,this._z=c*f*x+h*d*u,this._w=c*f*u+h*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],u=e[10],h=n+a+u;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(f-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+f)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+o*a+i*c-r*l,this._y=i*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-i*a,this._w=o*f-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,a),u=Math.sin((1-e)*f)/c,h=Math.sin(e*f)/c;return this._w=o*u+this._w*h,this._x=n*u+this._x*h,this._y=i*u+this._y*h,this._z=r*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};class X{constructor(t=0,e=0,n=0){X.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),f=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*f,this.y=n+l*f+a*c-r*u,this.z=i+l*u+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ca.copy(this).projectOnVector(t),this.sub(ca)}reflect(t){return this.sub(ca.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ca=new X,Gc=new $s;class ne{constructor(t,e,n,i,r,o,a,l,c){ne.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const f=this.elements;return f[0]=t,f[1]=i,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],u=n[7],h=n[2],d=n[5],x=n[8],w=i[0],v=i[3],m=i[6],A=i[1],C=i[4],b=i[7],T=i[2],p=i[5],g=i[8];return r[0]=o*w+a*A+l*T,r[3]=o*v+a*C+l*p,r[6]=o*m+a*b+l*g,r[1]=c*w+f*A+u*T,r[4]=c*v+f*C+u*p,r[7]=c*m+f*b+u*g,r[2]=h*w+d*A+x*T,r[5]=h*v+d*C+x*p,r[8]=h*m+d*b+x*g,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-n*r*f+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],u=f*o-a*c,h=a*l-f*r,d=c*r-o*l,x=e*u+n*h+i*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/x;return t[0]=u*w,t[1]=(i*c-f*n)*w,t[2]=(a*n-i*o)*w,t[3]=h*w,t[4]=(f*e-i*l)*w,t[5]=(i*r-a*e)*w,t[6]=d*w,t[7]=(n*l-c*e)*w,t[8]=(o*e-n*r)*w,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(fa.makeScale(t,e)),this}rotate(t){return this.premultiply(fa.makeRotation(-t)),this}translate(t,e){return this.premultiply(fa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const fa=new ne;function Ch(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function zo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Xd(){const s=zo("canvas");return s.style.display="block",s}const Wc={};function Rr(s){s in Wc||(Wc[s]=!0,console.warn(s))}function qd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Xc=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qc=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jd(){const s={enabled:!0,workingColorSpace:Ws,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_e&&(i.r=xi(i.r),i.g=xi(i.g),i.b=xi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(i.r=Os(i.r),i.g=Os(i.g),i.b=Os(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===gi?Oo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Rr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Rr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ws]:{primaries:t,whitePoint:n,transfer:Oo,toXYZ:Xc,fromXYZ:qc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:Xc,fromXYZ:qc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),s}const fe=jd();function xi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Os(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ds;class Yd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ds===void 0&&(ds=zo("canvas")),ds.width=t.width,ds.height=t.height;const i=ds.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ds}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=zo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=xi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xi(e[n]/255)*255):e[n]=xi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Zd=0;class ec{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ha(i[o].image)):r.push(ha(i[o]))}else r=ha(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function ha(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Yd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Kd=0;const ua=new X;class nn extends Ks{constructor(t=nn.DEFAULT_IMAGE,e=nn.DEFAULT_MAPPING,n=es,i=es,r=Zn,o=ns,a=Un,l=zn,c=nn.DEFAULT_ANISOTROPY,f=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=fs(),this.name="",this.source=new ec(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ua).x}get height(){return this.source.getSize(ua).y}get depth(){return this.source.getSize(ua).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gs:t.x=t.x-Math.floor(t.x);break;case es:t.x=t.x<0?0:1;break;case ll:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gs:t.y=t.y-Math.floor(t.y);break;case es:t.y=t.y<0?0:1;break;case ll:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=xh;nn.DEFAULT_ANISOTROPY=1;class pe{constructor(t=0,e=0,n=0,i=1){pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],f=l[4],u=l[8],h=l[1],d=l[5],x=l[9],w=l[2],v=l[6],m=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-w)<.01&&Math.abs(x-v)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+w)<.1&&Math.abs(x+v)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const C=(c+1)/2,b=(d+1)/2,T=(m+1)/2,p=(f+h)/4,g=(u+w)/4,_=(x+v)/4;return C>b&&C>T?C<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(C),i=p/n,r=g/n):b>T?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=p/i,r=_/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=g/r,i=_/r),this.set(n,i,r,e),this}let A=Math.sqrt((v-x)*(v-x)+(u-w)*(u-w)+(h-f)*(h-f));return Math.abs(A)<.001&&(A=1),this.x=(v-x)/A,this.y=(u-w)/A,this.z=(h-f)/A,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $d extends Ks{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);const i={width:t,height:e,depth:n.depth},r=new nn(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Zn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new ec(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zi extends $d{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ph extends nn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jd extends nn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wi{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pn):Pn.fromBufferAttribute(r,o),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qr.copy(n.boundingBox)),Qr.applyMatrix4(t.matrixWorld),this.union(Qr)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(er),to.subVectors(this.max,er),ps.subVectors(t.a,er),ms.subVectors(t.b,er),gs.subVectors(t.c,er),Ei.subVectors(ms,ps),Ti.subVectors(gs,ms),Wi.subVectors(ps,gs);let e=[0,-Ei.z,Ei.y,0,-Ti.z,Ti.y,0,-Wi.z,Wi.y,Ei.z,0,-Ei.x,Ti.z,0,-Ti.x,Wi.z,0,-Wi.x,-Ei.y,Ei.x,0,-Ti.y,Ti.x,0,-Wi.y,Wi.x,0];return!da(e,ps,ms,gs,to)||(e=[1,0,0,0,1,0,0,0,1],!da(e,ps,ms,gs,to))?!1:(eo.crossVectors(Ei,Ti),e=[eo.x,eo.y,eo.z],da(e,ps,ms,gs,to))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const si=[new X,new X,new X,new X,new X,new X,new X,new X],Pn=new X,Qr=new wi,ps=new X,ms=new X,gs=new X,Ei=new X,Ti=new X,Wi=new X,er=new X,to=new X,eo=new X,Xi=new X;function da(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Xi.fromArray(s,r);const a=i.x*Math.abs(Xi.x)+i.y*Math.abs(Xi.y)+i.z*Math.abs(Xi.z),l=t.dot(Xi),c=e.dot(Xi),f=n.dot(Xi);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}const Qd=new wi,nr=new X,pa=new X;class Vr{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Qd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;nr.subVectors(t,this.center);const e=nr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(nr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(nr.copy(t.center).add(pa)),this.expandByPoint(nr.copy(t.center).sub(pa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ri=new X,ma=new X,no=new X,Ai=new X,ga=new X,io=new X,va=new X;let Lh=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ma.copy(t).add(e).multiplyScalar(.5),no.copy(e).sub(t).normalize(),Ai.copy(this.origin).sub(ma);const r=t.distanceTo(e)*.5,o=-this.direction.dot(no),a=Ai.dot(this.direction),l=-Ai.dot(no),c=Ai.lengthSq(),f=Math.abs(1-o*o);let u,h,d,x;if(f>0)if(u=o*l-a,h=o*a-l,x=r*f,u>=0)if(h>=-x)if(h<=x){const w=1/f;u*=w,h*=w,d=u*(u+o*h+2*a)+h*(o*u+h+2*l)+c}else h=r,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+c;else h<=-x?(u=Math.max(0,-(-o*r+a)),h=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+h*(h+2*l)+c):h<=x?(u=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(u=Math.max(0,-(o*r+a)),h=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+h*(h+2*l)+c);else h=o>0?-r:r,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ma).addScaledVector(no,h),d}intersectSphere(t,e){ri.subVectors(t.center,this.origin);const n=ri.dot(this.direction),i=ri.dot(ri)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),f>=0?(r=(t.min.y-h.y)*f,o=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,o=(t.min.y-h.y)*f),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-h.z)*u,l=(t.max.z-h.z)*u):(a=(t.max.z-h.z)*u,l=(t.min.z-h.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,n,i,r){ga.subVectors(e,t),io.subVectors(n,t),va.crossVectors(ga,io);let o=this.direction.dot(va),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ai.subVectors(this.origin,t);const l=a*this.direction.dot(io.crossVectors(Ai,io));if(l<0)return null;const c=a*this.direction.dot(ga.cross(Ai));if(c<0||l+c>o)return null;const f=-a*Ai.dot(va);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};class ge{constructor(t,e,n,i,r,o,a,l,c,f,u,h,d,x,w,v){ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,f,u,h,d,x,w,v)}set(t,e,n,i,r,o,a,l,c,f,u,h,d,x,w,v){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=f,m[10]=u,m[14]=h,m[3]=d,m[7]=x,m[11]=w,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/vs.setFromMatrixColumn(t,0).length(),r=1/vs.setFromMatrixColumn(t,1).length(),o=1/vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),f=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const h=o*f,d=o*u,x=a*f,w=a*u;e[0]=l*f,e[4]=-l*u,e[8]=c,e[1]=d+x*c,e[5]=h-w*c,e[9]=-a*l,e[2]=w-h*c,e[6]=x+d*c,e[10]=o*l}else if(t.order==="YXZ"){const h=l*f,d=l*u,x=c*f,w=c*u;e[0]=h+w*a,e[4]=x*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*f,e[9]=-a,e[2]=d*a-x,e[6]=w+h*a,e[10]=o*l}else if(t.order==="ZXY"){const h=l*f,d=l*u,x=c*f,w=c*u;e[0]=h-w*a,e[4]=-o*u,e[8]=x+d*a,e[1]=d+x*a,e[5]=o*f,e[9]=w-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const h=o*f,d=o*u,x=a*f,w=a*u;e[0]=l*f,e[4]=x*c-d,e[8]=h*c+w,e[1]=l*u,e[5]=w*c+h,e[9]=d*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const h=o*l,d=o*c,x=a*l,w=a*c;e[0]=l*f,e[4]=w-h*u,e[8]=x*u+d,e[1]=u,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=d*u+x,e[10]=h-w*u}else if(t.order==="XZY"){const h=o*l,d=o*c,x=a*l,w=a*c;e[0]=l*f,e[4]=-u,e[8]=c*f,e[1]=h*u+w,e[5]=o*f,e[9]=d*u-x,e[2]=x*u-d,e[6]=a*f,e[10]=w*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(t0,t,e0)}lookAt(t,e,n){const i=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Ri.crossVectors(n,gn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Ri.crossVectors(n,gn)),Ri.normalize(),so.crossVectors(gn,Ri),i[0]=Ri.x,i[4]=so.x,i[8]=gn.x,i[1]=Ri.y,i[5]=so.y,i[9]=gn.y,i[2]=Ri.z,i[6]=so.z,i[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],u=n[5],h=n[9],d=n[13],x=n[2],w=n[6],v=n[10],m=n[14],A=n[3],C=n[7],b=n[11],T=n[15],p=i[0],g=i[4],_=i[8],M=i[12],E=i[1],D=i[5],F=i[9],L=i[13],N=i[2],I=i[6],S=i[10],y=i[14],R=i[3],P=i[7],U=i[11],k=i[15];return r[0]=o*p+a*E+l*N+c*R,r[4]=o*g+a*D+l*I+c*P,r[8]=o*_+a*F+l*S+c*U,r[12]=o*M+a*L+l*y+c*k,r[1]=f*p+u*E+h*N+d*R,r[5]=f*g+u*D+h*I+d*P,r[9]=f*_+u*F+h*S+d*U,r[13]=f*M+u*L+h*y+d*k,r[2]=x*p+w*E+v*N+m*R,r[6]=x*g+w*D+v*I+m*P,r[10]=x*_+w*F+v*S+m*U,r[14]=x*M+w*L+v*y+m*k,r[3]=A*p+C*E+b*N+T*R,r[7]=A*g+C*D+b*I+T*P,r[11]=A*_+C*F+b*S+T*U,r[15]=A*M+C*L+b*y+T*k,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],u=t[6],h=t[10],d=t[14],x=t[3],w=t[7],v=t[11],m=t[15];return x*(+r*l*u-i*c*u-r*a*h+n*c*h+i*a*d-n*l*d)+w*(+e*l*d-e*c*h+r*o*h-i*o*d+i*c*f-r*l*f)+v*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*f-n*c*f)+m*(-i*a*f-e*l*u+e*a*h+i*o*u-n*o*h+n*l*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],u=t[9],h=t[10],d=t[11],x=t[12],w=t[13],v=t[14],m=t[15],A=u*v*c-w*h*c+w*l*d-a*v*d-u*l*m+a*h*m,C=x*h*c-f*v*c-x*l*d+o*v*d+f*l*m-o*h*m,b=f*w*c-x*u*c+x*a*d-o*w*d-f*a*m+o*u*m,T=x*u*l-f*w*l-x*a*h+o*w*h+f*a*v-o*u*v,p=e*A+n*C+i*b+r*T;if(p===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const g=1/p;return t[0]=A*g,t[1]=(w*h*r-u*v*r-w*i*d+n*v*d+u*i*m-n*h*m)*g,t[2]=(a*v*r-w*l*r+w*i*c-n*v*c-a*i*m+n*l*m)*g,t[3]=(u*l*r-a*h*r-u*i*c+n*h*c+a*i*d-n*l*d)*g,t[4]=C*g,t[5]=(f*v*r-x*h*r+x*i*d-e*v*d-f*i*m+e*h*m)*g,t[6]=(x*l*r-o*v*r-x*i*c+e*v*c+o*i*m-e*l*m)*g,t[7]=(o*h*r-f*l*r+f*i*c-e*h*c-o*i*d+e*l*d)*g,t[8]=b*g,t[9]=(x*u*r-f*w*r-x*n*d+e*w*d+f*n*m-e*u*m)*g,t[10]=(o*w*r-x*a*r+x*n*c-e*w*c-o*n*m+e*a*m)*g,t[11]=(f*a*r-o*u*r-f*n*c+e*u*c+o*n*d-e*a*d)*g,t[12]=T*g,t[13]=(f*w*i-x*u*i+x*n*h-e*w*h-f*n*v+e*u*v)*g,t[14]=(x*a*i-o*w*i-x*n*l+e*w*l+o*n*v-e*a*v)*g,t[15]=(o*u*i-f*a*i+f*n*l-e*u*l-o*n*h+e*a*h)*g,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,f*a+n,f*l-i*o,0,c*l-i*a,f*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,u=a+a,h=r*c,d=r*f,x=r*u,w=o*f,v=o*u,m=a*u,A=l*c,C=l*f,b=l*u,T=n.x,p=n.y,g=n.z;return i[0]=(1-(w+m))*T,i[1]=(d+b)*T,i[2]=(x-C)*T,i[3]=0,i[4]=(d-b)*p,i[5]=(1-(h+m))*p,i[6]=(v+A)*p,i[7]=0,i[8]=(x+C)*g,i[9]=(v-A)*g,i[10]=(1-(h+w))*g,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=vs.set(i[0],i[1],i[2]).length();const o=vs.set(i[4],i[5],i[6]).length(),a=vs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Ln.copy(this);const c=1/r,f=1/o,u=1/a;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=f,Ln.elements[5]*=f,Ln.elements[6]*=f,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,e.setFromRotationMatrix(Ln),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=$n,l=!1){const c=this.elements,f=2*r/(e-t),u=2*r/(n-i),h=(e+t)/(e-t),d=(n+i)/(n-i);let x,w;if(l)x=r/(o-r),w=o*r/(o-r);else if(a===$n)x=-(o+r)/(o-r),w=-2*o*r/(o-r);else if(a===Bo)x=-o/(o-r),w=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=$n,l=!1){const c=this.elements,f=2/(e-t),u=2/(n-i),h=-(e+t)/(e-t),d=-(n+i)/(n-i);let x,w;if(l)x=1/(o-r),w=o/(o-r);else if(a===$n)x=-2/(o-r),w=-(o+r)/(o-r);else if(a===Bo)x=-1/(o-r),w=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const vs=new X,Ln=new ge,t0=new X(0,0,0),e0=new X(1,1,1),Ri=new X,so=new X,gn=new X,jc=new ge,Yc=new $s;class Qn{constructor(t=0,e=0,n=0,i=Qn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],f=i[9],u=i[2],h=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yc.setFromEuler(this),this.setFromQuaternion(Yc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qn.DEFAULT_ORDER="XYZ";class Ih{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let n0=0;const Zc=new X,_s=new $s,oi=new ge,ro=new X,ir=new X,i0=new X,s0=new $s,Kc=new X(1,0,0),$c=new X(0,1,0),Jc=new X(0,0,1),Qc={type:"added"},r0={type:"removed"},xs={type:"childadded",child:null},_a={type:"childremoved",child:null};class Ve extends Ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ve.DEFAULT_UP.clone();const t=new X,e=new Qn,n=new $s,i=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ge},normalMatrix:{value:new ne}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ih,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.multiply(_s),this}rotateOnWorldAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.premultiply(_s),this}rotateX(t){return this.rotateOnAxis(Kc,t)}rotateY(t){return this.rotateOnAxis($c,t)}rotateZ(t){return this.rotateOnAxis(Jc,t)}translateOnAxis(t,e){return Zc.copy(t).applyQuaternion(this.quaternion),this.position.add(Zc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kc,t)}translateY(t){return this.translateOnAxis($c,t)}translateZ(t){return this.translateOnAxis(Jc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ro.copy(t):ro.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(ir,ro,this.up):oi.lookAt(ro,ir,this.up),this.quaternion.setFromRotationMatrix(oi),i&&(oi.extractRotation(i.matrixWorld),_s.setFromRotationMatrix(oi),this.quaternion.premultiply(_s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qc),xs.child=t,this.dispatchEvent(xs),xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(r0),_a.child=t,this.dispatchEvent(_a),_a.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qc),xs.child=t,this.dispatchEvent(xs),xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,t,i0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,s0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),u=o(t.shapes),h=o(t.skeletons),d=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=i,n;function o(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ve.DEFAULT_UP=new X(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const In=new X,ai=new X,xa=new X,li=new X,ys=new X,Ms=new X,tf=new X,ya=new X,Ma=new X,Sa=new X,ba=new pe,wa=new pe,Ea=new pe;class Nn{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),In.subVectors(t,e),i.cross(In);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){In.subVectors(i,e),ai.subVectors(n,e),xa.subVectors(t,e);const o=In.dot(In),a=In.dot(ai),l=In.dot(xa),c=ai.dot(ai),f=ai.dot(xa),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const h=1/u,d=(c*l-a*f)*h,x=(o*f-a*l)*h;return r.set(1-d-x,x,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,li.x),l.addScaledVector(o,li.y),l.addScaledVector(a,li.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return ba.setScalar(0),wa.setScalar(0),Ea.setScalar(0),ba.fromBufferAttribute(t,e),wa.fromBufferAttribute(t,n),Ea.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ba,r.x),o.addScaledVector(wa,r.y),o.addScaledVector(Ea,r.z),o}static isFrontFacing(t,e,n,i){return In.subVectors(n,e),ai.subVectors(t,e),In.cross(ai).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),In.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Nn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Nn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return Nn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return Nn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Nn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;ys.subVectors(i,n),Ms.subVectors(r,n),ya.subVectors(t,n);const l=ys.dot(ya),c=Ms.dot(ya);if(l<=0&&c<=0)return e.copy(n);Ma.subVectors(t,i);const f=ys.dot(Ma),u=Ms.dot(Ma);if(f>=0&&u<=f)return e.copy(i);const h=l*u-f*c;if(h<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(n).addScaledVector(ys,o);Sa.subVectors(t,r);const d=ys.dot(Sa),x=Ms.dot(Sa);if(x>=0&&d<=x)return e.copy(r);const w=d*c-l*x;if(w<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(n).addScaledVector(Ms,a);const v=f*x-d*u;if(v<=0&&u-f>=0&&d-x>=0)return tf.subVectors(r,i),a=(u-f)/(u-f+(d-x)),e.copy(i).addScaledVector(tf,a);const m=1/(v+w+h);return o=w*m,a=h*m,e.copy(n).addScaledVector(ys,o).addScaledVector(Ms,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},oo={h:0,s:0,l:0};function Ta(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class te{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=fe.workingColorSpace){if(t=tc(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ta(o,r,t+1/3),this.g=Ta(o,r,t),this.b=Ta(o,r,t-1/3)}return fe.colorSpaceToWorking(this,i),this}setStyle(t,e=xn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){const n=Dh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xi(t.r),this.g=xi(t.g),this.b=xi(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return fe.workingToColorSpace(Je.copy(this),t),Math.round(se(Je.r*255,0,255))*65536+Math.round(se(Je.g*255,0,255))*256+Math.round(se(Je.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(Je.copy(this),e);const n=Je.r,i=Je.g,r=Je.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const f=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=f<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=xn){fe.workingToColorSpace(Je.copy(this),t);const e=Je.r,n=Je.g,i=Je.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ci),this.setHSL(Ci.h+t,Ci.s+e,Ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ci),t.getHSL(oo);const n=gr(Ci.h,oo.h,e),i=gr(Ci.s,oo.s,e),r=gr(Ci.l,oo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Je=new te;te.NAMES=Dh;let o0=0,Hr=class extends Ks{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=Fs,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$a,this.blendDst=Ja,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fs&&(n.blending=this.blending),this.side!==Bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$a&&(n.blendSrc=this.blendSrc),this.blendDst!==Ja&&(n.blendDst=this.blendDst),this.blendEquation!==Ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ks&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==us&&(n.stencilFail=this.stencilFail),this.stencilZFail!==us&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==us&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};class Ze extends Hr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Be=new X,ao=new wt;let a0=0;class en{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:a0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=kc,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ao.fromBufferAttribute(this,e),ao.applyMatrix3(t),this.setXY(e,ao.x,ao.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ps(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=on(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ps(e,this.array)),e}setX(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ps(e,this.array)),e}setY(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ps(e,this.array)),e}setZ(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ps(e,this.array)),e}setW(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),n=on(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),n=on(n,this.array),i=on(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),n=on(n,this.array),i=on(i,this.array),r=on(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==kc&&(t.usage=this.usage),t}}class Nh extends en{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Uh extends en{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ae extends en{constructor(t,e,n){super(new Float32Array(t),e,n)}}let l0=0;const En=new ge,Aa=new Ve,Ss=new X,vn=new wi,sr=new wi,je=new X;class He extends Ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ch(t)?Uh:Nh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return Aa.lookAt(t),Aa.updateMatrix(),this.applyMatrix4(Aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ae(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){const n=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];sr.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(vn.min,sr.min),vn.expandByPoint(je),je.addVectors(vn.max,sr.max),vn.expandByPoint(je)):(vn.expandByPoint(sr.min),vn.expandByPoint(sr.max))}vn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)je.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(je));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)je.fromBufferAttribute(a,c),l&&(Ss.fromBufferAttribute(t,c),je.add(Ss)),i=Math.max(i,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let _=0;_<n.count;_++)a[_]=new X,l[_]=new X;const c=new X,f=new X,u=new X,h=new wt,d=new wt,x=new wt,w=new X,v=new X;function m(_,M,E){c.fromBufferAttribute(n,_),f.fromBufferAttribute(n,M),u.fromBufferAttribute(n,E),h.fromBufferAttribute(r,_),d.fromBufferAttribute(r,M),x.fromBufferAttribute(r,E),f.sub(c),u.sub(c),d.sub(h),x.sub(h);const D=1/(d.x*x.y-x.x*d.y);isFinite(D)&&(w.copy(f).multiplyScalar(x.y).addScaledVector(u,-d.y).multiplyScalar(D),v.copy(u).multiplyScalar(d.x).addScaledVector(f,-x.x).multiplyScalar(D),a[_].add(w),a[M].add(w),a[E].add(w),l[_].add(v),l[M].add(v),l[E].add(v))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let _=0,M=A.length;_<M;++_){const E=A[_],D=E.start,F=E.count;for(let L=D,N=D+F;L<N;L+=3)m(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const C=new X,b=new X,T=new X,p=new X;function g(_){T.fromBufferAttribute(i,_),p.copy(T);const M=a[_];C.copy(M),C.sub(T.multiplyScalar(T.dot(M))).normalize(),b.crossVectors(p,M);const D=b.dot(l[_])<0?-1:1;o.setXYZW(_,C.x,C.y,C.z,D)}for(let _=0,M=A.length;_<M;++_){const E=A[_],D=E.start,F=E.count;for(let L=D,N=D+F;L<N;L+=3)g(t.getX(L+0)),g(t.getX(L+1)),g(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);const i=new X,r=new X,o=new X,a=new X,l=new X,c=new X,f=new X,u=new X;if(t)for(let h=0,d=t.count;h<d;h+=3){const x=t.getX(h+0),w=t.getX(h+1),v=t.getX(h+2);i.fromBufferAttribute(e,x),r.fromBufferAttribute(e,w),o.fromBufferAttribute(e,v),f.subVectors(o,r),u.subVectors(i,r),f.cross(u),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,w),c.fromBufferAttribute(n,v),a.add(f),l.add(f),c.add(f),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(w,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)i.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),f.subVectors(o,r),u.subVectors(i,r),f.cross(u),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,l){const c=a.array,f=a.itemSize,u=a.normalized,h=new c.constructor(l.length*f);let d=0,x=0;for(let w=0,v=l.length;w<v;w++){a.isInterleavedBufferAttribute?d=l[w]*a.data.stride+a.offset:d=l[w]*f;for(let m=0;m<f;m++)h[x++]=c[d++]}return new en(h,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new He,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let f=0,u=c.length;f<u;f++){const h=c[f],d=t(h,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let u=0,h=c.length;u<h;u++){const d=c[u];f.push(d.toJSON(t.data))}f.length>0&&(i[l]=f,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const f=i[c];this.setAttribute(c,f.clone(e))}const r=t.morphAttributes;for(const c in r){const f=[],u=r[c];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,f=o.length;c<f;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ef=new ge,qi=new Lh,lo=new Vr,nf=new X,co=new X,fo=new X,ho=new X,Ra=new X,uo=new X,sf=new X,po=new X;class ln extends Ve{constructor(t=new He,e=new Ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){uo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const f=a[l],u=r[l];f!==0&&(Ra.fromBufferAttribute(u,t),o?uo.addScaledVector(Ra,f):uo.addScaledVector(Ra.sub(e),f))}e.add(uo)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(r),qi.copy(t.ray).recast(t.near),!(lo.containsPoint(qi.origin)===!1&&(qi.intersectSphere(lo,nf)===null||qi.origin.distanceToSquared(nf)>(t.far-t.near)**2))&&(ef.copy(r).invert(),qi.copy(t.ray).applyMatrix4(ef),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qi)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,w=h.length;x<w;x++){const v=h[x],m=o[v.materialIndex],A=Math.max(v.start,d.start),C=Math.min(a.count,Math.min(v.start+v.count,d.start+d.count));for(let b=A,T=C;b<T;b+=3){const p=a.getX(b),g=a.getX(b+1),_=a.getX(b+2);i=mo(this,m,t,n,c,f,u,p,g,_),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=v.materialIndex,e.push(i))}}else{const x=Math.max(0,d.start),w=Math.min(a.count,d.start+d.count);for(let v=x,m=w;v<m;v+=3){const A=a.getX(v),C=a.getX(v+1),b=a.getX(v+2);i=mo(this,o,t,n,c,f,u,A,C,b),i&&(i.faceIndex=Math.floor(v/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,w=h.length;x<w;x++){const v=h[x],m=o[v.materialIndex],A=Math.max(v.start,d.start),C=Math.min(l.count,Math.min(v.start+v.count,d.start+d.count));for(let b=A,T=C;b<T;b+=3){const p=b,g=b+1,_=b+2;i=mo(this,m,t,n,c,f,u,p,g,_),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=v.materialIndex,e.push(i))}}else{const x=Math.max(0,d.start),w=Math.min(l.count,d.start+d.count);for(let v=x,m=w;v<m;v+=3){const A=v,C=v+1,b=v+2;i=mo(this,o,t,n,c,f,u,A,C,b),i&&(i.faceIndex=Math.floor(v/3),e.push(i))}}}}function c0(s,t,e,n,i,r,o,a){let l;if(t.side===cn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Bi,a),l===null)return null;po.copy(a),po.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(po);return c<e.near||c>e.far?null:{distance:c,point:po.clone(),object:s}}function mo(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,co),s.getVertexPosition(l,fo),s.getVertexPosition(c,ho);const f=c0(s,t,e,n,co,fo,ho,sf);if(f){const u=new X;Nn.getBarycoord(sf,co,fo,ho,u),i&&(f.uv=Nn.getInterpolatedAttribute(i,a,l,c,u,new wt)),r&&(f.uv1=Nn.getInterpolatedAttribute(r,a,l,c,u,new wt)),o&&(f.normal=Nn.getInterpolatedAttribute(o,a,l,c,u,new X),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new X,materialIndex:0};Nn.getNormal(co,fo,ho,h.normal),f.face=h,f.barycoord=u}return f}class Vi extends He{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],f=[],u=[];let h=0,d=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,i,o,2),x("x","z","y",1,-1,t,n,-e,i,o,3),x("x","y","z",1,-1,t,e,n,i,r,4),x("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(f,3)),this.setAttribute("uv",new ae(u,2));function x(w,v,m,A,C,b,T,p,g,_,M){const E=b/g,D=T/_,F=b/2,L=T/2,N=p/2,I=g+1,S=_+1;let y=0,R=0;const P=new X;for(let U=0;U<S;U++){const k=U*D-L;for(let G=0;G<I;G++){const tt=G*E-F;P[w]=tt*A,P[v]=k*C,P[m]=N,c.push(P.x,P.y,P.z),P[w]=0,P[v]=0,P[m]=p>0?1:-1,f.push(P.x,P.y,P.z),u.push(G/g),u.push(1-U/_),y+=1}}for(let U=0;U<_;U++)for(let k=0;k<g;k++){const G=h+k+I*U,tt=h+k+I*(U+1),et=h+(k+1)+I*(U+1),J=h+(k+1)+I*U;l.push(G,tt,J),l.push(tt,et,J),R+=6}a.addGroup(d,R,M),d+=R,h+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Xs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function an(s){const t={};for(let e=0;e<s.length;e++){const n=Xs(s[e]);for(const i in n)t[i]=n[i]}return t}function f0(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Fh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}const Oh={clone:Xs,merge:an};var h0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kn extends Hr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h0,this.fragmentShader=u0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xs(t.uniforms),this.uniformsGroups=f0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Bh extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Pi=new X,rf=new wt,of=new wt;class un extends Bh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(mr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,rf,of),e.subVectors(of,rf)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(mr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const bs=-90,ws=1;class d0 extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new un(bs,ws,t,e);i.layers=this.layers,this.add(i);const r=new un(bs,ws,t,e);r.layers=this.layers,this.add(r);const o=new un(bs,ws,t,e);o.layers=this.layers,this.add(o);const a=new un(bs,ws,t,e);a.layers=this.layers,this.add(a);const l=new un(bs,ws,t,e);l.layers=this.layers,this.add(l);const c=new un(bs,ws,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Bo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,f]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const w=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=w,t.setRenderTarget(n,5,i),t.render(e,f),t.setRenderTarget(u,h,d),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class zh extends nn{constructor(t=[],e=Vs,n,i,r,o,a,l,c,f){super(t,e,n,i,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class p0 extends zi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new zh(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Vi(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:Xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Ui});r.uniforms.tEquirect.value=e;const o=new ln(i,r),a=e.minFilter;return e.minFilter===ns&&(e.minFilter=Zn),new d0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class dn extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const m0={type:"move"};class Ca{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const w of t.hand.values()){const v=e.getJointPose(w,n),m=this._getHandJoint(c,w);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}const f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,x=.005;c.inputState.pinching&&h>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(m0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class nc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new te(t),this.density=e}clone(){return new nc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class g0 extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class v0 extends nn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Mn,f=Mn,u,h){super(null,o,a,l,c,f,i,r,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class af extends en{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Es=new ge,lf=new ge,go=[],cf=new wi,_0=new ge,rr=new ln,or=new Vr;class ic extends ln{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new af(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,_0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),cf.copy(t.boundingBox).applyMatrix4(Es),this.boundingBox.union(cf)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),or.copy(t.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(or)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(rr.geometry=this.geometry,rr.material=this.material,rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),or.copy(this.boundingSphere),or.applyMatrix4(n),t.ray.intersectsSphere(or)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Es),lf.multiplyMatrices(n,Es),rr.matrixWorld=lf,rr.raycast(t,go);for(let o=0,a=go.length;o<a;o++){const l=go[o];l.instanceId=r,l.object=this,e.push(l)}go.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new af(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new v0(new Float32Array(i*this.count),i,this.count,Kl,Kn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Pa=new X,x0=new X,y0=new ne;let Ii=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Pa.subVectors(n,e).cross(x0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Pa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||y0.getNormalMatrix(t),i=this.coplanarPoint(Pa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}};const ji=new Vr,M0=new wt(.5,.5),vo=new X;class sc{constructor(t=new Ii,e=new Ii,n=new Ii,i=new Ii,r=new Ii,o=new Ii){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n,n=!1){const i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],u=r[5],h=r[6],d=r[7],x=r[8],w=r[9],v=r[10],m=r[11],A=r[12],C=r[13],b=r[14],T=r[15];if(i[0].setComponents(c-o,d-f,m-x,T-A).normalize(),i[1].setComponents(c+o,d+f,m+x,T+A).normalize(),i[2].setComponents(c+a,d+u,m+w,T+C).normalize(),i[3].setComponents(c-a,d-u,m-w,T-C).normalize(),n)i[4].setComponents(l,h,v,b).normalize(),i[5].setComponents(c-l,d-h,m-v,T-b).normalize();else if(i[4].setComponents(c-l,d-h,m-v,T-b).normalize(),e===$n)i[5].setComponents(c+l,d+h,m+v,T+b).normalize();else if(e===Bo)i[5].setComponents(l,h,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(t){ji.center.set(0,0,0);const e=M0.distanceTo(t.center);return ji.radius=.7071067811865476+e,ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(vo.x=i.normal.x>0?t.max.x:t.min.x,vo.y=i.normal.y>0?t.max.y:t.min.y,vo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(vo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class S0 extends nn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class kh extends nn{constructor(t,e,n=as,i,r,o,a=Mn,l=Mn,c,f=Er,u=1){if(f!==Er&&f!==Tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:u};super(h,i,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ec(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Vh extends nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class sn extends He{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const f=[],u=[],h=[],d=[];let x=0;const w=[],v=n/2;let m=0;A(),o===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(f),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(d,2));function A(){const b=new X,T=new X;let p=0;const g=(e-t)/n;for(let _=0;_<=r;_++){const M=[],E=_/r,D=E*(e-t)+t;for(let F=0;F<=i;F++){const L=F/i,N=L*l+a,I=Math.sin(N),S=Math.cos(N);T.x=D*I,T.y=-E*n+v,T.z=D*S,u.push(T.x,T.y,T.z),b.set(I,g,S).normalize(),h.push(b.x,b.y,b.z),d.push(L,1-E),M.push(x++)}w.push(M)}for(let _=0;_<i;_++)for(let M=0;M<r;M++){const E=w[M][_],D=w[M+1][_],F=w[M+1][_+1],L=w[M][_+1];(t>0||M!==0)&&(f.push(E,D,L),p+=3),(e>0||M!==r-1)&&(f.push(D,F,L),p+=3)}c.addGroup(m,p,0),m+=p}function C(b){const T=x,p=new wt,g=new X;let _=0;const M=b===!0?t:e,E=b===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,v*E,0),h.push(0,E,0),d.push(.5,.5),x++;const D=x;for(let F=0;F<=i;F++){const N=F/i*l+a,I=Math.cos(N),S=Math.sin(N);g.x=M*S,g.y=v*E,g.z=M*I,u.push(g.x,g.y,g.z),h.push(0,E,0),p.x=I*.5+.5,p.y=S*.5*E+.5,d.push(p.x,p.y),x++}for(let F=0;F<i;F++){const L=T+F,N=D+F;b===!0?f.push(N,N+1,L):f.push(N+1,N,L),_+=3}c.addGroup(m,_,b===!0?1:2),m+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class rc extends sn{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new rc(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class oc extends He{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),c(n),f(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(A){const C=new X,b=new X,T=new X;for(let p=0;p<e.length;p+=3)d(e[p+0],C),d(e[p+1],b),d(e[p+2],T),l(C,b,T,A)}function l(A,C,b,T){const p=T+1,g=[];for(let _=0;_<=p;_++){g[_]=[];const M=A.clone().lerp(b,_/p),E=C.clone().lerp(b,_/p),D=p-_;for(let F=0;F<=D;F++)F===0&&_===p?g[_][F]=M:g[_][F]=M.clone().lerp(E,F/D)}for(let _=0;_<p;_++)for(let M=0;M<2*(p-_)-1;M++){const E=Math.floor(M/2);M%2===0?(h(g[_][E+1]),h(g[_+1][E]),h(g[_][E])):(h(g[_][E+1]),h(g[_+1][E+1]),h(g[_+1][E]))}}function c(A){const C=new X;for(let b=0;b<r.length;b+=3)C.x=r[b+0],C.y=r[b+1],C.z=r[b+2],C.normalize().multiplyScalar(A),r[b+0]=C.x,r[b+1]=C.y,r[b+2]=C.z}function f(){const A=new X;for(let C=0;C<r.length;C+=3){A.x=r[C+0],A.y=r[C+1],A.z=r[C+2];const b=v(A)/2/Math.PI+.5,T=m(A)/Math.PI+.5;o.push(b,1-T)}x(),u()}function u(){for(let A=0;A<o.length;A+=6){const C=o[A+0],b=o[A+2],T=o[A+4],p=Math.max(C,b,T),g=Math.min(C,b,T);p>.9&&g<.1&&(C<.2&&(o[A+0]+=1),b<.2&&(o[A+2]+=1),T<.2&&(o[A+4]+=1))}}function h(A){r.push(A.x,A.y,A.z)}function d(A,C){const b=A*3;C.x=t[b+0],C.y=t[b+1],C.z=t[b+2]}function x(){const A=new X,C=new X,b=new X,T=new X,p=new wt,g=new wt,_=new wt;for(let M=0,E=0;M<r.length;M+=9,E+=6){A.set(r[M+0],r[M+1],r[M+2]),C.set(r[M+3],r[M+4],r[M+5]),b.set(r[M+6],r[M+7],r[M+8]),p.set(o[E+0],o[E+1]),g.set(o[E+2],o[E+3]),_.set(o[E+4],o[E+5]),T.copy(A).add(C).add(b).divideScalar(3);const D=v(T);w(p,E+0,A,D),w(g,E+2,C,D),w(_,E+4,b,D)}}function w(A,C,b,T){T<0&&A.x===1&&(o[C]=A.x-1),b.x===0&&b.z===0&&(o[C]=T/2/Math.PI+.5)}function v(A){return Math.atan2(A.z,-A.x)}function m(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oc(t.vertices,t.indices,t.radius,t.details)}}class ac extends oc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ac(t.radius,t.detail)}}class ni{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const f=n[i],h=n[i+1]-f,d=(o-f)/h;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new wt:new X);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new X,i=[],r=[],o=[],a=new X,l=new ge;for(let d=0;d<=t;d++){const x=d/t;i[d]=this.getTangentAt(x,new X)}r[0]=new X,o[0]=new X;let c=Number.MAX_VALUE;const f=Math.abs(i[0].x),u=Math.abs(i[0].y),h=Math.abs(i[0].z);f<=c&&(c=f,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(se(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,x))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(se(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(i[x],d*x)),o[x].crossVectors(i[x],r[x])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class lc extends ni{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new wt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*f-d*u+this.aX,c=h*u+d*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class b0 extends lc{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function cc(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,u){let h=(o-r)/c-(a-r)/(c+f)+(a-o)/f,d=(a-o)/f-(l-o)/(f+u)+(l-a)/u;h*=f,d*=f,i(o,a,h,d)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const _o=new X,La=new cc,Ia=new cc,Da=new cc;class Ds extends ni{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new X){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=i[(a-1)%r]:(_o.subVectors(i[0],i[1]).add(i[0]),c=_o);const u=i[a%r],h=i[(a+1)%r];if(this.closed||a+2<r?f=i[(a+2)%r]:(_o.subVectors(i[r-1],i[r-2]).add(i[r-1]),f=_o),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let x=Math.pow(c.distanceToSquared(u),d),w=Math.pow(u.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d);w<1e-4&&(w=1),x<1e-4&&(x=w),v<1e-4&&(v=w),La.initNonuniformCatmullRom(c.x,u.x,h.x,f.x,x,w,v),Ia.initNonuniformCatmullRom(c.y,u.y,h.y,f.y,x,w,v),Da.initNonuniformCatmullRom(c.z,u.z,h.z,f.z,x,w,v)}else this.curveType==="catmullrom"&&(La.initCatmullRom(c.x,u.x,h.x,f.x,this.tension),Ia.initCatmullRom(c.y,u.y,h.y,f.y,this.tension),Da.initCatmullRom(c.z,u.z,h.z,f.z,this.tension));return n.set(La.calc(l),Ia.calc(l),Da.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new X().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ff(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function w0(s,t){const e=1-s;return e*e*t}function E0(s,t){return 2*(1-s)*s*t}function T0(s,t){return s*s*t}function vr(s,t,e,n){return w0(s,t)+E0(s,e)+T0(s,n)}function A0(s,t){const e=1-s;return e*e*e*t}function R0(s,t){const e=1-s;return 3*e*e*s*t}function C0(s,t){return 3*(1-s)*s*s*t}function P0(s,t){return s*s*s*t}function _r(s,t,e,n,i){return A0(s,t)+R0(s,e)+C0(s,n)+P0(s,i)}class Hh extends ni{constructor(t=new wt,e=new wt,n=new wt,i=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new wt){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_r(t,i.x,r.x,o.x,a.x),_r(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class L0 extends ni{constructor(t=new X,e=new X,n=new X,i=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new X){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_r(t,i.x,r.x,o.x,a.x),_r(t,i.y,r.y,o.y,a.y),_r(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Gh extends ni{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class I0 extends ni{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wh extends ni{constructor(t=new wt,e=new wt,n=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new wt){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(vr(t,i.x,r.x,o.x),vr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xh extends ni{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(vr(t,i.x,r.x,o.x),vr(t,i.y,r.y,o.y),vr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qh extends ni{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],f=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(ff(a,l.x,c.x,f.x,u.x),ff(a,l.y,c.y,f.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new wt().fromArray(i))}return this}}var ko=Object.freeze({__proto__:null,ArcCurve:b0,CatmullRomCurve3:Ds,CubicBezierCurve:Hh,CubicBezierCurve3:L0,EllipseCurve:lc,LineCurve:Gh,LineCurve3:I0,QuadraticBezierCurve:Wh,QuadraticBezierCurve3:Xh,SplineCurve:qh});class D0 extends ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ko[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const f=l[c];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new ko[i.type]().fromJSON(i))}return this}}class hf extends D0{constructor(t){super(),this.type="Path",this.currentPoint=new wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Gh(this.currentPoint.clone(),new wt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Wh(this.currentPoint.clone(),new wt(t,e),new wt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new Hh(this.currentPoint.clone(),new wt(t,e),new wt(n,i),new wt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new qh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){const c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){const c=new lc(t,e,n,i,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}let Cr=class extends hf{constructor(t){super(t),this.uuid=fs(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new hf().fromJSON(i))}return this}};function N0(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=jh(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=z0(s,t,r,e)),s.length>80*e){a=1/0,l=1/0;let f=-1/0,u=-1/0;for(let h=e;h<i;h+=e){const d=s[h],x=s[h+1];d<a&&(a=d),x<l&&(l=x),d>f&&(f=d),x>u&&(u=x)}c=Math.max(f-a,u-l),c=c!==0?32767/c:0}return Pr(r,o,e,a,l,c,0),o}function jh(s,t,e,n,i){let r;if(i===K0(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=uf(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=uf(o/n|0,s[o],s[o+1],r);return r&&qs(r,r.next)&&(Ir(r),r=r.next),r}function ls(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(qs(e,e.next)||Pe(e.prev,e,e.next)===0)){if(Ir(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Pr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&W0(s,n,i,r);let a=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?F0(s,n,i,r):U0(s)){t.push(l.i,s.i,c.i),Ir(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=O0(ls(s),t),Pr(s,t,e,n,i,r,2)):o===2&&B0(s,t,e,n,i,r):Pr(ls(s),t,e,n,i,r,1);break}}}function U0(s){const t=s.prev,e=s,n=s.next;if(Pe(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,f=Math.min(i,r,o),u=Math.min(a,l,c),h=Math.max(i,r,o),d=Math.max(a,l,c);let x=n.next;for(;x!==t;){if(x.x>=f&&x.x<=h&&x.y>=u&&x.y<=d&&dr(i,a,r,l,o,c,x.x,x.y)&&Pe(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function F0(s,t,e,n){const i=s.prev,r=s,o=s.next;if(Pe(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,f=i.y,u=r.y,h=o.y,d=Math.min(a,l,c),x=Math.min(f,u,h),w=Math.max(a,l,c),v=Math.max(f,u,h),m=Ol(d,x,t,e,n),A=Ol(w,v,t,e,n);let C=s.prevZ,b=s.nextZ;for(;C&&C.z>=m&&b&&b.z<=A;){if(C.x>=d&&C.x<=w&&C.y>=x&&C.y<=v&&C!==i&&C!==o&&dr(a,f,l,u,c,h,C.x,C.y)&&Pe(C.prev,C,C.next)>=0||(C=C.prevZ,b.x>=d&&b.x<=w&&b.y>=x&&b.y<=v&&b!==i&&b!==o&&dr(a,f,l,u,c,h,b.x,b.y)&&Pe(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;C&&C.z>=m;){if(C.x>=d&&C.x<=w&&C.y>=x&&C.y<=v&&C!==i&&C!==o&&dr(a,f,l,u,c,h,C.x,C.y)&&Pe(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;b&&b.z<=A;){if(b.x>=d&&b.x<=w&&b.y>=x&&b.y<=v&&b!==i&&b!==o&&dr(a,f,l,u,c,h,b.x,b.y)&&Pe(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function O0(s,t){let e=s;do{const n=e.prev,i=e.next.next;!qs(n,i)&&Zh(n,e,e.next,i)&&Lr(n,i)&&Lr(i,n)&&(t.push(n.i,e.i,i.i),Ir(e),Ir(e.next),e=s=i),e=e.next}while(e!==s);return ls(e)}function B0(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&j0(o,a)){let l=Kh(o,a);o=ls(o,o.next),l=ls(l,l.next),Pr(o,t,e,n,i,r,0),Pr(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function z0(s,t,e,n){const i=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=jh(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(q0(c))}i.sort(k0);for(let r=0;r<i.length;r++)e=V0(i[r],e);return e}function k0(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function V0(s,t){const e=H0(s,t);if(!e)return t;const n=Kh(e,s);return ls(n,n.next),ls(e,e.next)}function H0(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,o;if(qs(s,e))return e;do{if(qs(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let f=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Yh(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);Lr(e,s)&&(u<f||u===f&&(e.x>o.x||e.x===o.x&&G0(o,e)))&&(o=e,f=u)}e=e.next}while(e!==a);return o}function G0(s,t){return Pe(s.prev,s,t.prev)<0&&Pe(t.next,s,s.next)<0}function W0(s,t,e,n){let i=s;do i.z===0&&(i.z=Ol(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,X0(i)}function X0(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Ol(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function q0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Yh(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function dr(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Yh(s,t,e,n,i,r,o,a)}function j0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Y0(s,t)&&(Lr(s,t)&&Lr(t,s)&&Z0(s,t)&&(Pe(s.prev,s,t.prev)||Pe(s,t.prev,t))||qs(s,t)&&Pe(s.prev,s,s.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function qs(s,t){return s.x===t.x&&s.y===t.y}function Zh(s,t,e,n){const i=yo(Pe(s,t,e)),r=yo(Pe(s,t,n)),o=yo(Pe(e,n,s)),a=yo(Pe(e,n,t));return!!(i!==r&&o!==a||i===0&&xo(s,e,t)||r===0&&xo(s,n,t)||o===0&&xo(e,s,n)||a===0&&xo(e,t,n))}function xo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function yo(s){return s>0?1:s<0?-1:0}function Y0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Zh(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Lr(s,t){return Pe(s.prev,s,s.next)<0?Pe(s,t,s.next)>=0&&Pe(s,s.prev,t)>=0:Pe(s,t,s.prev)<0||Pe(s,s.next,t)<0}function Z0(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Kh(s,t){const e=Bl(s.i,s.x,s.y),n=Bl(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function uf(s,t,e,n){const i=Bl(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ir(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Bl(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function K0(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class $0{static triangulate(t,e,n=2){return N0(t,e,n)}}class _i{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return _i.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];df(t),pf(n,t);let o=t.length;e.forEach(df);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,pf(n,e[l]);const a=$0.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function df(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function pf(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class fc extends He{constructor(t=new Cr([new wt(.5,.5),new wt(-.5,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new ae(i,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:d-.1,w=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:J0;let C,b=!1,T,p,g,_;m&&(C=m.getSpacedPoints(f),b=!0,h=!1,T=m.computeFrenetFrames(f,!1),p=new X,g=new X,_=new X),h||(v=0,d=0,x=0,w=0);const M=a.extractPoints(c);let E=M.shape;const D=M.holes;if(!_i.isClockWise(E)){E=E.reverse();for(let ft=0,it=D.length;ft<it;ft++){const ot=D[ft];_i.isClockWise(ot)&&(D[ft]=ot.reverse())}}function L(ft){const ot=10000000000000001e-36;let at=ft[0];for(let vt=1;vt<=ft.length;vt++){const gt=vt%ft.length,bt=ft[gt],Xt=bt.x-at.x,Ht=bt.y-at.y,V=Xt*Xt+Ht*Ht,O=Math.max(Math.abs(bt.x),Math.abs(bt.y),Math.abs(at.x),Math.abs(at.y)),Y=ot*O*O;if(V<=Y){ft.splice(gt,1),vt--;continue}at=bt}}L(E),D.forEach(L);const N=D.length,I=E;for(let ft=0;ft<N;ft++){const it=D[ft];E=E.concat(it)}function S(ft,it,ot){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(it,ot)}const y=E.length;function R(ft,it,ot){let at,vt,gt;const bt=ft.x-it.x,Xt=ft.y-it.y,Ht=ot.x-ft.x,V=ot.y-ft.y,O=bt*bt+Xt*Xt,Y=bt*V-Xt*Ht;if(Math.abs(Y)>Number.EPSILON){const nt=Math.sqrt(O),mt=Math.sqrt(Ht*Ht+V*V),ut=it.x-Xt/nt,Gt=it.y+bt/nt,Et=ot.x-V/mt,zt=ot.y+Ht/mt,kt=((Et-ut)*V-(zt-Gt)*Ht)/(bt*V-Xt*Ht);at=ut+bt*kt-ft.x,vt=Gt+Xt*kt-ft.y;const _t=at*at+vt*vt;if(_t<=2)return new wt(at,vt);gt=Math.sqrt(_t/2)}else{let nt=!1;bt>Number.EPSILON?Ht>Number.EPSILON&&(nt=!0):bt<-Number.EPSILON?Ht<-Number.EPSILON&&(nt=!0):Math.sign(Xt)===Math.sign(V)&&(nt=!0),nt?(at=-Xt,vt=bt,gt=Math.sqrt(O)):(at=bt,vt=Xt,gt=Math.sqrt(O/2))}return new wt(at/gt,vt/gt)}const P=[];for(let ft=0,it=I.length,ot=it-1,at=ft+1;ft<it;ft++,ot++,at++)ot===it&&(ot=0),at===it&&(at=0),P[ft]=R(I[ft],I[ot],I[at]);const U=[];let k,G=P.concat();for(let ft=0,it=N;ft<it;ft++){const ot=D[ft];k=[];for(let at=0,vt=ot.length,gt=vt-1,bt=at+1;at<vt;at++,gt++,bt++)gt===vt&&(gt=0),bt===vt&&(bt=0),k[at]=R(ot[at],ot[gt],ot[bt]);U.push(k),G=G.concat(k)}let tt;if(v===0)tt=_i.triangulateShape(I,D);else{const ft=[],it=[];for(let ot=0;ot<v;ot++){const at=ot/v,vt=d*Math.cos(at*Math.PI/2),gt=x*Math.sin(at*Math.PI/2)+w;for(let bt=0,Xt=I.length;bt<Xt;bt++){const Ht=S(I[bt],P[bt],gt);ct(Ht.x,Ht.y,-vt),at===0&&ft.push(Ht)}for(let bt=0,Xt=N;bt<Xt;bt++){const Ht=D[bt];k=U[bt];const V=[];for(let O=0,Y=Ht.length;O<Y;O++){const nt=S(Ht[O],k[O],gt);ct(nt.x,nt.y,-vt),at===0&&V.push(nt)}at===0&&it.push(V)}}tt=_i.triangulateShape(ft,it)}const et=tt.length,J=x+w;for(let ft=0;ft<y;ft++){const it=h?S(E[ft],G[ft],J):E[ft];b?(g.copy(T.normals[0]).multiplyScalar(it.x),p.copy(T.binormals[0]).multiplyScalar(it.y),_.copy(C[0]).add(g).add(p),ct(_.x,_.y,_.z)):ct(it.x,it.y,0)}for(let ft=1;ft<=f;ft++)for(let it=0;it<y;it++){const ot=h?S(E[it],G[it],J):E[it];b?(g.copy(T.normals[ft]).multiplyScalar(ot.x),p.copy(T.binormals[ft]).multiplyScalar(ot.y),_.copy(C[ft]).add(g).add(p),ct(_.x,_.y,_.z)):ct(ot.x,ot.y,u/f*ft)}for(let ft=v-1;ft>=0;ft--){const it=ft/v,ot=d*Math.cos(it*Math.PI/2),at=x*Math.sin(it*Math.PI/2)+w;for(let vt=0,gt=I.length;vt<gt;vt++){const bt=S(I[vt],P[vt],at);ct(bt.x,bt.y,u+ot)}for(let vt=0,gt=D.length;vt<gt;vt++){const bt=D[vt];k=U[vt];for(let Xt=0,Ht=bt.length;Xt<Ht;Xt++){const V=S(bt[Xt],k[Xt],at);b?ct(V.x,V.y+C[f-1].y,C[f-1].x+ot):ct(V.x,V.y,u+ot)}}}W(),q();function W(){const ft=i.length/3;if(h){let it=0,ot=y*it;for(let at=0;at<et;at++){const vt=tt[at];dt(vt[2]+ot,vt[1]+ot,vt[0]+ot)}it=f+v*2,ot=y*it;for(let at=0;at<et;at++){const vt=tt[at];dt(vt[0]+ot,vt[1]+ot,vt[2]+ot)}}else{for(let it=0;it<et;it++){const ot=tt[it];dt(ot[2],ot[1],ot[0])}for(let it=0;it<et;it++){const ot=tt[it];dt(ot[0]+y*f,ot[1]+y*f,ot[2]+y*f)}}n.addGroup(ft,i.length/3-ft,0)}function q(){const ft=i.length/3;let it=0;Q(I,it),it+=I.length;for(let ot=0,at=D.length;ot<at;ot++){const vt=D[ot];Q(vt,it),it+=vt.length}n.addGroup(ft,i.length/3-ft,1)}function Q(ft,it){let ot=ft.length;for(;--ot>=0;){const at=ot;let vt=ot-1;vt<0&&(vt=ft.length-1);for(let gt=0,bt=f+v*2;gt<bt;gt++){const Xt=y*gt,Ht=y*(gt+1),V=it+at+Xt,O=it+vt+Xt,Y=it+vt+Ht,nt=it+at+Ht;At(V,O,Y,nt)}}}function ct(ft,it,ot){l.push(ft),l.push(it),l.push(ot)}function dt(ft,it,ot){Ct(ft),Ct(it),Ct(ot);const at=i.length/3,vt=A.generateTopUV(n,i,at-3,at-2,at-1);H(vt[0]),H(vt[1]),H(vt[2])}function At(ft,it,ot,at){Ct(ft),Ct(it),Ct(at),Ct(it),Ct(ot),Ct(at);const vt=i.length/3,gt=A.generateSideWallUV(n,i,vt-6,vt-3,vt-2,vt-1);H(gt[0]),H(gt[1]),H(gt[3]),H(gt[1]),H(gt[2]),H(gt[3])}function Ct(ft){i.push(l[ft*3+0]),i.push(l[ft*3+1]),i.push(l[ft*3+2])}function H(ft){r.push(ft.x),r.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Q0(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ko[i.type]().fromJSON(i)),new fc(n,t.options)}}const J0={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],f=t[i*3+1];return[new wt(r,o),new wt(a,l),new wt(c,f)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],f=t[n*3+1],u=t[n*3+2],h=t[i*3],d=t[i*3+1],x=t[i*3+2],w=t[r*3],v=t[r*3+1],m=t[r*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new wt(o,1-l),new wt(c,1-u),new wt(h,1-x),new wt(w,1-m)]:[new wt(a,1-l),new wt(f,1-u),new wt(d,1-x),new wt(v,1-m)]}};function Q0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ti extends He{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,f=l+1,u=t/a,h=e/l,d=[],x=[],w=[],v=[];for(let m=0;m<f;m++){const A=m*h-o;for(let C=0;C<c;C++){const b=C*u-r;x.push(b,-A,0),w.push(0,0,1),v.push(C/a),v.push(1-m/l)}}for(let m=0;m<l;m++)for(let A=0;A<a;A++){const C=A+c*m,b=A+c*(m+1),T=A+1+c*(m+1),p=A+1+c*m;d.push(C,b,p),d.push(b,T,p)}this.setIndex(d),this.setAttribute("position",new ae(x,3)),this.setAttribute("normal",new ae(w,3)),this.setAttribute("uv",new ae(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ti(t.width,t.height,t.widthSegments,t.heightSegments)}}class Gr extends He{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],f=[];let u=t;const h=(e-t)/i,d=new X,x=new wt;for(let w=0;w<=i;w++){for(let v=0;v<=n;v++){const m=r+v/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),x.x=(d.x/e+1)/2,x.y=(d.y/e+1)/2,f.push(x.x,x.y)}u+=h}for(let w=0;w<i;w++){const v=w*(n+1);for(let m=0;m<n;m++){const A=m+v,C=A,b=A+n+1,T=A+n+2,p=A+1;a.push(C,b,p),a.push(b,T,p)}}this.setIndex(a),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class qo extends He{constructor(t=new Cr([new wt(0,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let f=0;f<t.length;f++)c(t[f]),this.addGroup(a,l,f),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ae(i,3)),this.setAttribute("normal",new ae(r,3)),this.setAttribute("uv",new ae(o,2));function c(f){const u=i.length/3,h=f.extractPoints(e);let d=h.shape;const x=h.holes;_i.isClockWise(d)===!1&&(d=d.reverse());for(let v=0,m=x.length;v<m;v++){const A=x[v];_i.isClockWise(A)===!0&&(x[v]=A.reverse())}const w=_i.triangulateShape(d,x);for(let v=0,m=x.length;v<m;v++){const A=x[v];d=d.concat(A)}for(let v=0,m=d.length;v<m;v++){const A=d[v];i.push(A.x,A.y,0),r.push(0,0,1),o.push(A.x,A.y)}for(let v=0,m=w.length;v<m;v++){const A=w[v],C=A[0]+u,b=A[1]+u,T=A[2]+u;n.push(C,b,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return tp(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const o=e[t.shapes[i]];n.push(o)}return new qo(n,t.curveSegments)}}function tp(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class Cn extends He{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const f=[],u=new X,h=new X,d=[],x=[],w=[],v=[];for(let m=0;m<=n;m++){const A=[],C=m/n;let b=0;m===0&&o===0?b=.5/e:m===n&&l===Math.PI&&(b=-.5/e);for(let T=0;T<=e;T++){const p=T/e;u.x=-t*Math.cos(i+p*r)*Math.sin(o+C*a),u.y=t*Math.cos(o+C*a),u.z=t*Math.sin(i+p*r)*Math.sin(o+C*a),x.push(u.x,u.y,u.z),h.copy(u).normalize(),w.push(h.x,h.y,h.z),v.push(p+b,1-C),A.push(c++)}f.push(A)}for(let m=0;m<n;m++)for(let A=0;A<e;A++){const C=f[m][A+1],b=f[m][A],T=f[m+1][A],p=f[m+1][A+1];(m!==0||o>0)&&d.push(C,b,p),(m!==n-1||l<Math.PI)&&d.push(b,T,p)}this.setIndex(d),this.setAttribute("position",new ae(x,3)),this.setAttribute("normal",new ae(w,3)),this.setAttribute("uv",new ae(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class jo extends He{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],f=new X,u=new X,h=new X;for(let d=0;d<=n;d++)for(let x=0;x<=i;x++){const w=x/i*r,v=d/n*Math.PI*2;u.x=(t+e*Math.cos(v))*Math.cos(w),u.y=(t+e*Math.cos(v))*Math.sin(w),u.z=e*Math.sin(v),a.push(u.x,u.y,u.z),f.x=t*Math.cos(w),f.y=t*Math.sin(w),h.subVectors(u,f).normalize(),l.push(h.x,h.y,h.z),c.push(x/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let x=1;x<=i;x++){const w=(i+1)*d+x-1,v=(i+1)*(d-1)+x-1,m=(i+1)*(d-1)+x,A=(i+1)*d+x;o.push(w,v,A),o.push(v,m,A)}this.setIndex(o),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jo(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Yo extends He{constructor(t=new Xh(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new X,l=new X,c=new wt;let f=new X;const u=[],h=[],d=[],x=[];w(),this.setIndex(x),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(d,2));function w(){for(let C=0;C<e;C++)v(C);v(r===!1?e:0),A(),m()}function v(C){f=t.getPointAt(C/e,f);const b=o.normals[C],T=o.binormals[C];for(let p=0;p<=i;p++){const g=p/i*Math.PI*2,_=Math.sin(g),M=-Math.cos(g);l.x=M*b.x+_*T.x,l.y=M*b.y+_*T.y,l.z=M*b.z+_*T.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=f.x+n*l.x,a.y=f.y+n*l.y,a.z=f.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let C=1;C<=e;C++)for(let b=1;b<=i;b++){const T=(i+1)*(C-1)+(b-1),p=(i+1)*C+(b-1),g=(i+1)*C+b,_=(i+1)*(C-1)+b;x.push(T,p,_),x.push(p,g,_)}}function A(){for(let C=0;C<=e;C++)for(let b=0;b<=i;b++)c.x=C/e,c.y=b/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Yo(new ko[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class We extends Hr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ah,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ep extends Hr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class np extends Hr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class hc extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class ip extends hc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Na=new ge,mf=new X,gf=new X;class $h{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sc,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;mf.setFromMatrixPosition(t.matrixWorld),e.position.copy(mf),gf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gf),e.updateMatrixWorld(),Na.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Na,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Na)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const vf=new ge,ar=new X,Ua=new X;class sp extends $h{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new wt(4,2),this._viewportCount=6,this._viewports=[new pe(2,1,1,1),new pe(0,1,1,1),new pe(3,1,1,1),new pe(1,1,1,1),new pe(3,0,1,1),new pe(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ar.setFromMatrixPosition(t.matrixWorld),n.position.copy(ar),Ua.copy(n.position),Ua.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ua),n.updateMatrixWorld(),i.makeTranslation(-ar.x,-ar.y,-ar.z),vf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vf,n.coordinateSystem,n.reversedDepth)}}class rp extends hc{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new sp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Jh extends Bh{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class op extends $h{constructor(){super(new Jh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ap extends hc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new op}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class lp extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function _f(s,t,e,n){const i=cp(n);switch(e){case wh:return s*t;case Kl:return s*t/i.components*i.byteLength;case $l:return s*t/i.components*i.byteLength;case Th:return s*t*2/i.components*i.byteLength;case Jl:return s*t*2/i.components*i.byteLength;case Eh:return s*t*3/i.components*i.byteLength;case Un:return s*t*4/i.components*i.byteLength;case Ql:return s*t*4/i.components*i.byteLength;case Po:case Lo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Io:case Do:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case fl:case ul:return Math.max(s,16)*Math.max(t,8)/4;case cl:case hl:return Math.max(s,8)*Math.max(t,8)/2;case dl:case pl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ml:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case _l:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case xl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case yl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case bl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case wl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case El:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Al:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Pl:case Ll:case Il:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Dl:case Nl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ul:case Fl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cp(s){switch(s){case zn:case yh:return{byteLength:1,components:1};case br:case Mh:case Zs:return{byteLength:2,components:1};case Yl:case Zl:return{byteLength:2,components:4};case as:case jl:case Kn:return{byteLength:4,components:1};case Sh:case bh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xl);function Qh(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function fp(s){const t=new WeakMap;function e(a,l){const c=a.array,f=a.usage,u=c.byteLength,h=s.createBuffer();s.bindBuffer(l,h),s.bufferData(l,c,f),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const f=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,f);else{u.sort((d,x)=>d.start-x.start);let h=0;for(let d=1;d<u.length;d++){const x=u[h],w=u[d];w.start<=x.start+x.count+1?x.count=Math.max(x.count,w.start+w.count-x.start):(++h,u[h]=w)}u.length=h+1;for(let d=0,x=u.length;d<x;d++){const w=u[d];s.bufferSubData(c,w.start*f.BYTES_PER_ELEMENT,f,w.start,w.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var hp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,up=`#ifdef USE_ALPHAHASH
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
#endif`,dp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vp=`#ifdef USE_AOMAP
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
#endif`,_p=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xp=`#ifdef USE_BATCHING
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
#endif`,yp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ep=`#ifdef USE_BUMPMAP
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
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Np=`#define PI 3.141592653589793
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
} // validated`,Up=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fp=`vec3 transformedNormal = objectNormal;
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
#endif`,Op=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xp=`#ifdef USE_ENVMAP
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
#endif`,qp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$p=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jp=`#ifdef USE_GRADIENTMAP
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
}`,Qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n1=`uniform bool receiveShadow;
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
#endif`,i1=`#ifdef USE_ENVMAP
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
#endif`,s1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l1=`PhysicalMaterial material;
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
#endif`,c1=`struct PhysicalMaterial {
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
}`,f1=`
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
#endif`,h1=`#if defined( RE_IndirectDiffuse )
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
#endif`,u1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y1=`#if defined( USE_POINTS_UV )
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
#endif`,M1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T1=`#ifdef USE_MORPHTARGETS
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
#endif`,A1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,C1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,D1=`#ifdef USE_NORMALMAP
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
#endif`,N1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,k1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,G1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,j1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z1=`float getShadowMask() {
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
}`,K1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$1=`#ifdef USE_SKINNING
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
#endif`,J1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q1=`#ifdef USE_SKINNING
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
#endif`,tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,em=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,im=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sm=`#ifdef USE_TRANSMISSION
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
#endif`,rm=`#ifdef USE_TRANSMISSION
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hm=`uniform sampler2D t2D;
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
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gm=`#include <common>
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
}`,vm=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,_m=`#define DISTANCE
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
}`,xm=`#define DISTANCE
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`uniform float scale;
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
}`,bm=`uniform vec3 diffuse;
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
}`,wm=`#include <common>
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
}`,Em=`uniform vec3 diffuse;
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
}`,Tm=`#define LAMBERT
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
}`,Am=`#define LAMBERT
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
}`,Rm=`#define MATCAP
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
}`,Cm=`#define MATCAP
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
}`,Pm=`#define NORMAL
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
}`,Lm=`#define NORMAL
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
}`,Im=`#define PHONG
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
}`,Dm=`#define PHONG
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
}`,Nm=`#define STANDARD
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
}`,Um=`#define STANDARD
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
}`,Fm=`#define TOON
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
}`,Om=`#define TOON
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
}`,Bm=`uniform float size;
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
}`,zm=`uniform vec3 diffuse;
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
}`,km=`#include <common>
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
}`,Vm=`uniform vec3 color;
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
}`,Hm=`uniform float rotation;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:hp,alphahash_pars_fragment:up,alphamap_fragment:dp,alphamap_pars_fragment:pp,alphatest_fragment:mp,alphatest_pars_fragment:gp,aomap_fragment:vp,aomap_pars_fragment:_p,batching_pars_vertex:xp,batching_vertex:yp,begin_vertex:Mp,beginnormal_vertex:Sp,bsdfs:bp,iridescence_fragment:wp,bumpmap_pars_fragment:Ep,clipping_planes_fragment:Tp,clipping_planes_pars_fragment:Ap,clipping_planes_pars_vertex:Rp,clipping_planes_vertex:Cp,color_fragment:Pp,color_pars_fragment:Lp,color_pars_vertex:Ip,color_vertex:Dp,common:Np,cube_uv_reflection_fragment:Up,defaultnormal_vertex:Fp,displacementmap_pars_vertex:Op,displacementmap_vertex:Bp,emissivemap_fragment:zp,emissivemap_pars_fragment:kp,colorspace_fragment:Vp,colorspace_pars_fragment:Hp,envmap_fragment:Gp,envmap_common_pars_fragment:Wp,envmap_pars_fragment:Xp,envmap_pars_vertex:qp,envmap_physical_pars_fragment:i1,envmap_vertex:jp,fog_vertex:Yp,fog_pars_vertex:Zp,fog_fragment:Kp,fog_pars_fragment:$p,gradientmap_pars_fragment:Jp,lightmap_pars_fragment:Qp,lights_lambert_fragment:t1,lights_lambert_pars_fragment:e1,lights_pars_begin:n1,lights_toon_fragment:s1,lights_toon_pars_fragment:r1,lights_phong_fragment:o1,lights_phong_pars_fragment:a1,lights_physical_fragment:l1,lights_physical_pars_fragment:c1,lights_fragment_begin:f1,lights_fragment_maps:h1,lights_fragment_end:u1,logdepthbuf_fragment:d1,logdepthbuf_pars_fragment:p1,logdepthbuf_pars_vertex:m1,logdepthbuf_vertex:g1,map_fragment:v1,map_pars_fragment:_1,map_particle_fragment:x1,map_particle_pars_fragment:y1,metalnessmap_fragment:M1,metalnessmap_pars_fragment:S1,morphinstance_vertex:b1,morphcolor_vertex:w1,morphnormal_vertex:E1,morphtarget_pars_vertex:T1,morphtarget_vertex:A1,normal_fragment_begin:R1,normal_fragment_maps:C1,normal_pars_fragment:P1,normal_pars_vertex:L1,normal_vertex:I1,normalmap_pars_fragment:D1,clearcoat_normal_fragment_begin:N1,clearcoat_normal_fragment_maps:U1,clearcoat_pars_fragment:F1,iridescence_pars_fragment:O1,opaque_fragment:B1,packing:z1,premultiplied_alpha_fragment:k1,project_vertex:V1,dithering_fragment:H1,dithering_pars_fragment:G1,roughnessmap_fragment:W1,roughnessmap_pars_fragment:X1,shadowmap_pars_fragment:q1,shadowmap_pars_vertex:j1,shadowmap_vertex:Y1,shadowmask_pars_fragment:Z1,skinbase_vertex:K1,skinning_pars_vertex:$1,skinning_vertex:J1,skinnormal_vertex:Q1,specularmap_fragment:tm,specularmap_pars_fragment:em,tonemapping_fragment:nm,tonemapping_pars_fragment:im,transmission_fragment:sm,transmission_pars_fragment:rm,uv_pars_fragment:om,uv_pars_vertex:am,uv_vertex:lm,worldpos_vertex:cm,background_vert:fm,background_frag:hm,backgroundCube_vert:um,backgroundCube_frag:dm,cube_vert:pm,cube_frag:mm,depth_vert:gm,depth_frag:vm,distanceRGBA_vert:_m,distanceRGBA_frag:xm,equirect_vert:ym,equirect_frag:Mm,linedashed_vert:Sm,linedashed_frag:bm,meshbasic_vert:wm,meshbasic_frag:Em,meshlambert_vert:Tm,meshlambert_frag:Am,meshmatcap_vert:Rm,meshmatcap_frag:Cm,meshnormal_vert:Pm,meshnormal_frag:Lm,meshphong_vert:Im,meshphong_frag:Dm,meshphysical_vert:Nm,meshphysical_frag:Um,meshtoon_vert:Fm,meshtoon_frag:Om,points_vert:Bm,points_frag:zm,shadow_vert:km,shadow_frag:Vm,sprite_vert:Hm,sprite_frag:Gm},Pt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},jn={basic:{uniforms:an([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:an([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new te(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:an([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:an([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:an([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new te(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:an([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:an([Pt.points,Pt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:an([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:an([Pt.common,Pt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:an([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:an([Pt.sprite,Pt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:an([Pt.common,Pt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:an([Pt.lights,Pt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};jn.physical={uniforms:an([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const Mo={r:0,b:0,g:0},Yi=new Qn,Wm=new ge;function Xm(s,t,e,n,i,r,o){const a=new te(0);let l=r===!0?0:1,c,f,u=null,h=0,d=null;function x(C){let b=C.isScene===!0?C.background:null;return b&&b.isTexture&&(b=(C.backgroundBlurriness>0?e:t).get(b)),b}function w(C){let b=!1;const T=x(C);T===null?m(a,l):T&&T.isColor&&(m(T,1),b=!0);const p=s.xr.getEnvironmentBlendMode();p==="additive"?n.buffers.color.setClear(0,0,0,1,o):p==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(C,b){const T=x(b);T&&(T.isCubeTexture||T.mapping===Xo)?(f===void 0&&(f=new ln(new Vi(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Xs(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(p,g,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),Yi.copy(b.backgroundRotation),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),f.material.uniforms.envMap.value=T,f.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Wm.makeRotationFromEuler(Yi)),f.material.toneMapped=fe.getTransfer(T.colorSpace)!==_e,(u!==T||h!==T.version||d!==s.toneMapping)&&(f.material.needsUpdate=!0,u=T,h=T.version,d=s.toneMapping),f.layers.enableAll(),C.unshift(f,f.geometry,f.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new ln(new ti(2,2),new kn({name:"BackgroundMaterial",uniforms:Xs(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=fe.getTransfer(T.colorSpace)!==_e,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||h!==T.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=T,h=T.version,d=s.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null))}function m(C,b){C.getRGB(Mo,Fh(s)),n.buffers.color.setClear(Mo.r,Mo.g,Mo.b,b,o)}function A(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(C,b=1){a.set(C),l=b,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(C){l=C,m(a,l)},render:w,addToRenderList:v,dispose:A}}function qm(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null);let r=i,o=!1;function a(E,D,F,L,N){let I=!1;const S=u(L,F,D);r!==S&&(r=S,c(r.object)),I=d(E,L,F,N),I&&x(E,L,F,N),N!==null&&t.update(N,s.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,b(E,D,F,L),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return s.createVertexArray()}function c(E){return s.bindVertexArray(E)}function f(E){return s.deleteVertexArray(E)}function u(E,D,F){const L=F.wireframe===!0;let N=n[E.id];N===void 0&&(N={},n[E.id]=N);let I=N[D.id];I===void 0&&(I={},N[D.id]=I);let S=I[L];return S===void 0&&(S=h(l()),I[L]=S),S}function h(E){const D=[],F=[],L=[];for(let N=0;N<e;N++)D[N]=0,F[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:L,object:E,attributes:{},index:null}}function d(E,D,F,L){const N=r.attributes,I=D.attributes;let S=0;const y=F.getAttributes();for(const R in y)if(y[R].location>=0){const U=N[R];let k=I[R];if(k===void 0&&(R==="instanceMatrix"&&E.instanceMatrix&&(k=E.instanceMatrix),R==="instanceColor"&&E.instanceColor&&(k=E.instanceColor)),U===void 0||U.attribute!==k||k&&U.data!==k.data)return!0;S++}return r.attributesNum!==S||r.index!==L}function x(E,D,F,L){const N={},I=D.attributes;let S=0;const y=F.getAttributes();for(const R in y)if(y[R].location>=0){let U=I[R];U===void 0&&(R==="instanceMatrix"&&E.instanceMatrix&&(U=E.instanceMatrix),R==="instanceColor"&&E.instanceColor&&(U=E.instanceColor));const k={};k.attribute=U,U&&U.data&&(k.data=U.data),N[R]=k,S++}r.attributes=N,r.attributesNum=S,r.index=L}function w(){const E=r.newAttributes;for(let D=0,F=E.length;D<F;D++)E[D]=0}function v(E){m(E,0)}function m(E,D){const F=r.newAttributes,L=r.enabledAttributes,N=r.attributeDivisors;F[E]=1,L[E]===0&&(s.enableVertexAttribArray(E),L[E]=1),N[E]!==D&&(s.vertexAttribDivisor(E,D),N[E]=D)}function A(){const E=r.newAttributes,D=r.enabledAttributes;for(let F=0,L=D.length;F<L;F++)D[F]!==E[F]&&(s.disableVertexAttribArray(F),D[F]=0)}function C(E,D,F,L,N,I,S){S===!0?s.vertexAttribIPointer(E,D,F,N,I):s.vertexAttribPointer(E,D,F,L,N,I)}function b(E,D,F,L){w();const N=L.attributes,I=F.getAttributes(),S=D.defaultAttributeValues;for(const y in I){const R=I[y];if(R.location>=0){let P=N[y];if(P===void 0&&(y==="instanceMatrix"&&E.instanceMatrix&&(P=E.instanceMatrix),y==="instanceColor"&&E.instanceColor&&(P=E.instanceColor)),P!==void 0){const U=P.normalized,k=P.itemSize,G=t.get(P);if(G===void 0)continue;const tt=G.buffer,et=G.type,J=G.bytesPerElement,W=et===s.INT||et===s.UNSIGNED_INT||P.gpuType===jl;if(P.isInterleavedBufferAttribute){const q=P.data,Q=q.stride,ct=P.offset;if(q.isInstancedInterleavedBuffer){for(let dt=0;dt<R.locationSize;dt++)m(R.location+dt,q.meshPerAttribute);E.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let dt=0;dt<R.locationSize;dt++)v(R.location+dt);s.bindBuffer(s.ARRAY_BUFFER,tt);for(let dt=0;dt<R.locationSize;dt++)C(R.location+dt,k/R.locationSize,et,U,Q*J,(ct+k/R.locationSize*dt)*J,W)}else{if(P.isInstancedBufferAttribute){for(let q=0;q<R.locationSize;q++)m(R.location+q,P.meshPerAttribute);E.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let q=0;q<R.locationSize;q++)v(R.location+q);s.bindBuffer(s.ARRAY_BUFFER,tt);for(let q=0;q<R.locationSize;q++)C(R.location+q,k/R.locationSize,et,U,k*J,k/R.locationSize*q*J,W)}}else if(S!==void 0){const U=S[y];if(U!==void 0)switch(U.length){case 2:s.vertexAttrib2fv(R.location,U);break;case 3:s.vertexAttrib3fv(R.location,U);break;case 4:s.vertexAttrib4fv(R.location,U);break;default:s.vertexAttrib1fv(R.location,U)}}}}A()}function T(){_();for(const E in n){const D=n[E];for(const F in D){const L=D[F];for(const N in L)f(L[N].object),delete L[N];delete D[F]}delete n[E]}}function p(E){if(n[E.id]===void 0)return;const D=n[E.id];for(const F in D){const L=D[F];for(const N in L)f(L[N].object),delete L[N];delete D[F]}delete n[E.id]}function g(E){for(const D in n){const F=n[D];if(F[E.id]===void 0)continue;const L=F[E.id];for(const N in L)f(L[N].object),delete L[N];delete F[E.id]}}function _(){M(),o=!0,r!==i&&(r=i,c(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:_,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:p,releaseStatesOfProgram:g,initAttributes:w,enableAttribute:v,disableUnusedAttributes:A}}function jm(s,t,e){let n;function i(c){n=c}function r(c,f){s.drawArrays(n,c,f),e.update(f,n,1)}function o(c,f,u){u!==0&&(s.drawArraysInstanced(n,c,f,u),e.update(f,n,u))}function a(c,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,u);let d=0;for(let x=0;x<u;x++)d+=f[x];e.update(d,n,1)}function l(c,f,u,h){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<c.length;x++)o(c[x],f[x],h[x]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,f,0,h,0,u);let x=0;for(let w=0;w<u;w++)x+=f[w]*h[w];e.update(x,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ym(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const g=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(g){return!(g!==Un&&n.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){const _=g===Zs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==zn&&n.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&g!==Kn&&!_)}function l(g){if(g==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const u=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_TEXTURE_SIZE),v=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),A=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),C=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=x>0,p=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:x,maxTextureSize:w,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:A,maxVaryings:C,maxFragmentUniforms:b,vertexTextures:T,maxSamples:p}}function Zm(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new Ii,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const d=u.length!==0||h||n!==0||i;return i=h,n=u.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=f(u,h,0)},this.setState=function(u,h,d){const x=u.clippingPlanes,w=u.clipIntersection,v=u.clipShadows,m=s.get(u);if(!i||x===null||x.length===0||r&&!v)r?f(null):c();else{const A=r?0:n,C=A*4;let b=m.clippingState||null;l.value=b,b=f(x,h,C,d);for(let T=0;T!==C;++T)b[T]=e[T];m.clippingState=b,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(u,h,d,x){const w=u!==null?u.length:0;let v=null;if(w!==0){if(v=l.value,x!==!0||v===null){const m=d+w*4,A=h.matrixWorldInverse;a.getNormalMatrix(A),(v===null||v.length<m)&&(v=new Float32Array(m));for(let C=0,b=d;C!==w;++C,b+=4)o.copy(u[C]).applyMatrix4(A,a),o.normal.toArray(v,b),v[b+3]=o.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,v}}function Km(s){let t=new WeakMap;function e(o,a){return a===ol?o.mapping=Vs:a===al&&(o.mapping=Hs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ol||a===al)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new p0(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ns=4,xf=[.125,.215,.35,.446,.526,.582],Qi=20,Fa=new Jh,yf=new te;let Oa=null,Ba=0,za=0,ka=!1;const $i=(1+Math.sqrt(5))/2,Ts=1/$i,Mf=[new X(-$i,Ts,0),new X($i,Ts,0),new X(-Ts,0,$i),new X(Ts,0,$i),new X(0,$i,-Ts),new X(0,$i,Ts),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],$m=new X;class Sf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=$m}=r;Oa=this._renderer.getRenderTarget(),Ba=this._renderer.getActiveCubeFace(),za=this._renderer.getActiveMipmapLevel(),ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ef(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Oa,Ba,za),this._renderer.xr.enabled=ka,t.scissorTest=!1,So(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Vs||t.mapping===Hs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Oa=this._renderer.getRenderTarget(),Ba=this._renderer.getActiveCubeFace(),za=this._renderer.getActiveMipmapLevel(),ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Zn,minFilter:Zn,generateMipmaps:!1,type:Zs,format:Un,colorSpace:Ws,depthBuffer:!1},i=bf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bf(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jm(r)),this._blurMaterial=Qm(r,t,e)}return i}_compileMaterial(t){const e=new ln(this._lodPlanes[0],t);this._renderer.compile(e,Fa)}_sceneToCubeUV(t,e,n,i,r){const l=new un(90,1,e,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(yf),u.toneMapping=Fi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const w=new Ze({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),v=new ln(new Vi,w);let m=!1;const A=t.background;A?A.isColor&&(w.color.copy(A),t.background=null,m=!0):(w.color.copy(yf),m=!0);for(let C=0;C<6;C++){const b=C%3;b===0?(l.up.set(0,c[C],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[C],r.y,r.z)):b===1?(l.up.set(0,0,c[C]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[C],r.z)):(l.up.set(0,c[C],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[C]));const T=this._cubeSize;So(i,b*T,C>2?T:0,T,T),u.setRenderTarget(i),m&&u.render(v,l),u.render(t,l)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=A}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Vs||t.mapping===Hs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ef()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wf());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new ln(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;So(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Fa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Mf[(i-r-1)%Mf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,u=new ln(this._lodPlanes[i],c),h=c.uniforms,d=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Qi-1),w=r/x,v=isFinite(r)?1+Math.floor(f*w):Qi;v>Qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Qi}`);const m=[];let A=0;for(let g=0;g<Qi;++g){const _=g/w,M=Math.exp(-_*_/2);m.push(M),g===0?A+=M:g<v&&(A+=2*M)}for(let g=0;g<m.length;g++)m[g]=m[g]/A;h.envMap.value=t.texture,h.samples.value=v,h.weights.value=m,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:C}=this;h.dTheta.value=x,h.mipInt.value=C-n;const b=this._sizeLods[i],T=3*b*(i>C-Ns?i-C+Ns:0),p=4*(this._cubeSize-b);So(e,T,p,3*b,2*b),l.setRenderTarget(e),l.render(u,Fa)}}function Jm(s){const t=[],e=[],n=[];let i=s;const r=s-Ns+1+xf.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>s-Ns?l=xf[o-s+Ns-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),f=-c,u=1+c,h=[f,f,u,f,u,u,f,f,u,u,f,u],d=6,x=6,w=3,v=2,m=1,A=new Float32Array(w*x*d),C=new Float32Array(v*x*d),b=new Float32Array(m*x*d);for(let p=0;p<d;p++){const g=p%3*2/3-1,_=p>2?0:-1,M=[g,_,0,g+2/3,_,0,g+2/3,_+1,0,g,_,0,g+2/3,_+1,0,g,_+1,0];A.set(M,w*x*p),C.set(h,v*x*p);const E=[p,p,p,p,p,p];b.set(E,m*x*p)}const T=new He;T.setAttribute("position",new en(A,w)),T.setAttribute("uv",new en(C,v)),T.setAttribute("faceIndex",new en(b,m)),t.push(T),i>Ns&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function bf(s,t,e){const n=new zi(s,t,e);return n.texture.mapping=Xo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function So(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Qm(s,t,e){const n=new Float32Array(Qi),i=new X(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:Qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:uc(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function wf(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uc(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Ef(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function uc(){return`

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
	`}function t2(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===ol||l===al,f=l===Vs||l===Hs;if(c||f){let u=t.get(a);const h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new Sf(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||f&&d&&i(d)?(e===null&&(e=new Sf(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function e2(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Rr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function n2(s,t,e,n){const i={},r=new WeakMap;function o(u){const h=u.target;h.index!==null&&t.remove(h.index);for(const x in h.attributes)t.remove(h.attributes[x]);h.removeEventListener("dispose",o),delete i[h.id];const d=r.get(h);d&&(t.remove(d),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(u,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,e.memory.geometries++),h}function l(u){const h=u.attributes;for(const d in h)t.update(h[d],s.ARRAY_BUFFER)}function c(u){const h=[],d=u.index,x=u.attributes.position;let w=0;if(d!==null){const A=d.array;w=d.version;for(let C=0,b=A.length;C<b;C+=3){const T=A[C+0],p=A[C+1],g=A[C+2];h.push(T,p,p,g,g,T)}}else if(x!==void 0){const A=x.array;w=x.version;for(let C=0,b=A.length/3-1;C<b;C+=3){const T=C+0,p=C+1,g=C+2;h.push(T,p,p,g,g,T)}}else return;const v=new(Ch(h)?Uh:Nh)(h,1);v.version=w;const m=r.get(u);m&&t.remove(m),r.set(u,v)}function f(u){const h=r.get(u);if(h){const d=u.index;d!==null&&h.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:f}}function i2(s,t,e){let n;function i(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){s.drawElements(n,d,r,h*o),e.update(d,n,1)}function c(h,d,x){x!==0&&(s.drawElementsInstanced(n,d,r,h*o,x),e.update(d,n,x))}function f(h,d,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,x);let v=0;for(let m=0;m<x;m++)v+=d[m];e.update(v,n,1)}function u(h,d,x,w){if(x===0)return;const v=t.get("WEBGL_multi_draw");if(v===null)for(let m=0;m<h.length;m++)c(h[m]/o,d[m],w[m]);else{v.multiDrawElementsInstancedWEBGL(n,d,0,r,h,0,w,0,x);let m=0;for(let A=0;A<x;A++)m+=d[A]*w[A];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function s2(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function r2(s,t,e){const n=new WeakMap,i=new pe;function r(o,a,l){const c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0;let h=n.get(a);if(h===void 0||h.count!==u){let E=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",E)};var d=E;h!==void 0&&h.texture.dispose();const x=a.morphAttributes.position!==void 0,w=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],A=a.morphAttributes.normal||[],C=a.morphAttributes.color||[];let b=0;x===!0&&(b=1),w===!0&&(b=2),v===!0&&(b=3);let T=a.attributes.position.count*b,p=1;T>t.maxTextureSize&&(p=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const g=new Float32Array(T*p*4*u),_=new Ph(g,T,p,u);_.type=Kn,_.needsUpdate=!0;const M=b*4;for(let D=0;D<u;D++){const F=m[D],L=A[D],N=C[D],I=T*p*4*D;for(let S=0;S<F.count;S++){const y=S*M;x===!0&&(i.fromBufferAttribute(F,S),g[I+y+0]=i.x,g[I+y+1]=i.y,g[I+y+2]=i.z,g[I+y+3]=0),w===!0&&(i.fromBufferAttribute(L,S),g[I+y+4]=i.x,g[I+y+5]=i.y,g[I+y+6]=i.z,g[I+y+7]=0),v===!0&&(i.fromBufferAttribute(N,S),g[I+y+8]=i.x,g[I+y+9]=i.y,g[I+y+10]=i.z,g[I+y+11]=N.itemSize===4?i.w:1)}}h={count:u,texture:_,size:new wt(T,p)},n.set(a,h),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let x=0;for(let v=0;v<c.length;v++)x+=c[v];const w=a.morphTargetsRelative?1:1-x;l.getUniforms().setValue(s,"morphTargetBaseInfluence",w),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function o2(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,f=l.geometry,u=t.get(l,f);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;i.get(h)!==c&&(h.update(),i.set(h,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const tu=new nn,Tf=new kh(1,1),eu=new Ph,nu=new Jd,iu=new zh,Af=[],Rf=[],Cf=new Float32Array(16),Pf=new Float32Array(9),Lf=new Float32Array(4);function Js(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Af[i];if(r===void 0&&(r=new Float32Array(i),Af[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Xe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function qe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Zo(s,t){let e=Rf[t];e===void 0&&(e=new Int32Array(t),Rf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function a2(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function l2(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2fv(this.addr,t),qe(e,t)}}function c2(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;s.uniform3fv(this.addr,t),qe(e,t)}}function f2(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4fv(this.addr,t),qe(e,t)}}function h2(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Lf.set(n),s.uniformMatrix2fv(this.addr,!1,Lf),qe(e,n)}}function u2(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Pf.set(n),s.uniformMatrix3fv(this.addr,!1,Pf),qe(e,n)}}function d2(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Cf.set(n),s.uniformMatrix4fv(this.addr,!1,Cf),qe(e,n)}}function p2(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function m2(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2iv(this.addr,t),qe(e,t)}}function g2(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;s.uniform3iv(this.addr,t),qe(e,t)}}function v2(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4iv(this.addr,t),qe(e,t)}}function _2(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function x2(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2uiv(this.addr,t),qe(e,t)}}function y2(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;s.uniform3uiv(this.addr,t),qe(e,t)}}function M2(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4uiv(this.addr,t),qe(e,t)}}function S2(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Tf.compareFunction=Rh,r=Tf):r=tu,e.setTexture2D(t||r,i)}function b2(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||nu,i)}function w2(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||iu,i)}function E2(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||eu,i)}function T2(s){switch(s){case 5126:return a2;case 35664:return l2;case 35665:return c2;case 35666:return f2;case 35674:return h2;case 35675:return u2;case 35676:return d2;case 5124:case 35670:return p2;case 35667:case 35671:return m2;case 35668:case 35672:return g2;case 35669:case 35673:return v2;case 5125:return _2;case 36294:return x2;case 36295:return y2;case 36296:return M2;case 35678:case 36198:case 36298:case 36306:case 35682:return S2;case 35679:case 36299:case 36307:return b2;case 35680:case 36300:case 36308:case 36293:return w2;case 36289:case 36303:case 36311:case 36292:return E2}}function A2(s,t){s.uniform1fv(this.addr,t)}function R2(s,t){const e=Js(t,this.size,2);s.uniform2fv(this.addr,e)}function C2(s,t){const e=Js(t,this.size,3);s.uniform3fv(this.addr,e)}function P2(s,t){const e=Js(t,this.size,4);s.uniform4fv(this.addr,e)}function L2(s,t){const e=Js(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function I2(s,t){const e=Js(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function D2(s,t){const e=Js(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function N2(s,t){s.uniform1iv(this.addr,t)}function U2(s,t){s.uniform2iv(this.addr,t)}function F2(s,t){s.uniform3iv(this.addr,t)}function O2(s,t){s.uniform4iv(this.addr,t)}function B2(s,t){s.uniform1uiv(this.addr,t)}function z2(s,t){s.uniform2uiv(this.addr,t)}function k2(s,t){s.uniform3uiv(this.addr,t)}function V2(s,t){s.uniform4uiv(this.addr,t)}function H2(s,t,e){const n=this.cache,i=t.length,r=Zo(e,i);Xe(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||tu,r[o])}function G2(s,t,e){const n=this.cache,i=t.length,r=Zo(e,i);Xe(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||nu,r[o])}function W2(s,t,e){const n=this.cache,i=t.length,r=Zo(e,i);Xe(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||iu,r[o])}function X2(s,t,e){const n=this.cache,i=t.length,r=Zo(e,i);Xe(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||eu,r[o])}function q2(s){switch(s){case 5126:return A2;case 35664:return R2;case 35665:return C2;case 35666:return P2;case 35674:return L2;case 35675:return I2;case 35676:return D2;case 5124:case 35670:return N2;case 35667:case 35671:return U2;case 35668:case 35672:return F2;case 35669:case 35673:return O2;case 5125:return B2;case 36294:return z2;case 36295:return k2;case 36296:return V2;case 35678:case 36198:case 36298:case 36306:case 35682:return H2;case 35679:case 36299:case 36307:return G2;case 35680:case 36300:case 36308:case 36293:return W2;case 36289:case 36303:case 36311:case 36292:return X2}}class j2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=T2(e.type)}}class Y2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=q2(e.type)}}class Z2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const Va=/(\w+)(\])?(\[|\.)?/g;function If(s,t){s.seq.push(t),s.map[t.id]=t}function K2(s,t,e){const n=s.name,i=n.length;for(Va.lastIndex=0;;){const r=Va.exec(n),o=Va.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){If(e,c===void 0?new j2(a,s,t):new Y2(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Z2(a),If(e,u)),e=u}}}class No{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);K2(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Df(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const $2=37297;let J2=0;function Q2(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Nf=new ne;function tg(s){fe._getMatrix(Nf,fe.workingColorSpace,s);const t=`mat3( ${Nf.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(s)){case Oo:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Uf(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Q2(s.getShaderSource(t),a)}else return r}function eg(s,t){const e=tg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ng(s,t){let e;switch(t){case fd:e="Linear";break;case hd:e="Reinhard";break;case ud:e="Cineon";break;case dd:e="ACESFilmic";break;case md:e="AgX";break;case gd:e="Neutral";break;case pd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const bo=new X;function ig(){fe.getLuminanceCoefficients(bo);const s=bo.x.toFixed(4),t=bo.y.toFixed(4),e=bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pr).join(`
`)}function rg(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function og(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function pr(s){return s!==""}function Ff(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Of(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function zl(s){return s.replace(ag,cg)}const lg=new Map;function cg(s,t){let e=ie[t];if(e===void 0){const n=lg.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return zl(e)}const fg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bf(s){return s.replace(fg,hg)}function hg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function zf(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ug(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===vh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===_h?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===pi&&(t="SHADOWMAP_TYPE_VSM"),t}function dg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Vs:case Hs:t="ENVMAP_TYPE_CUBE";break;case Xo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function pg(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Hs&&(t="ENVMAP_MODE_REFRACTION"),t}function mg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ql:t="ENVMAP_BLENDING_MULTIPLY";break;case ld:t="ENVMAP_BLENDING_MIX";break;case cd:t="ENVMAP_BLENDING_ADD";break}return t}function gg(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function vg(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=ug(e),c=dg(e),f=pg(e),u=mg(e),h=gg(e),d=sg(e),x=rg(r),w=i.createProgram();let v,m,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(pr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(pr).join(`
`),m.length>0&&(m+=`
`)):(v=[zf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pr).join(`
`),m=[zf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fi?"#define TONE_MAPPING":"",e.toneMapping!==Fi?ie.tonemapping_pars_fragment:"",e.toneMapping!==Fi?ng("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,eg("linearToOutputTexel",e.outputColorSpace),ig(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pr).join(`
`)),o=zl(o),o=Ff(o,e),o=Of(o,e),a=zl(a),a=Ff(a,e),a=Of(a,e),o=Bf(o),a=Bf(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const C=A+v+o,b=A+m+a,T=Df(i,i.VERTEX_SHADER,C),p=Df(i,i.FRAGMENT_SHADER,b);i.attachShader(w,T),i.attachShader(w,p),e.index0AttributeName!==void 0?i.bindAttribLocation(w,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(w,0,"position"),i.linkProgram(w);function g(D){if(s.debug.checkShaderErrors){const F=i.getProgramInfoLog(w)||"",L=i.getShaderInfoLog(T)||"",N=i.getShaderInfoLog(p)||"",I=F.trim(),S=L.trim(),y=N.trim();let R=!0,P=!0;if(i.getProgramParameter(w,i.LINK_STATUS)===!1)if(R=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,w,T,p);else{const U=Uf(i,T,"vertex"),k=Uf(i,p,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(w,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+I+`
`+U+`
`+k)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(S===""||y==="")&&(P=!1);P&&(D.diagnostics={runnable:R,programLog:I,vertexShader:{log:S,prefix:v},fragmentShader:{log:y,prefix:m}})}i.deleteShader(T),i.deleteShader(p),_=new No(i,w),M=og(i,w)}let _;this.getUniforms=function(){return _===void 0&&g(this),_};let M;this.getAttributes=function(){return M===void 0&&g(this),M};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(w,$2)),E},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(w),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=J2++,this.cacheKey=t,this.usedTimes=1,this.program=w,this.vertexShader=T,this.fragmentShader=p,this}let _g=0;class xg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new yg(t),e.set(t,n)),n}}class yg{constructor(t){this.id=_g++,this.code=t,this.usedTimes=0}}function Mg(s,t,e,n,i,r,o){const a=new Ih,l=new xg,c=new Set,f=[],u=i.logarithmicDepthBuffer,h=i.vertexTextures;let d=i.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(M){return c.add(M),M===0?"uv":`uv${M}`}function v(M,E,D,F,L){const N=F.fog,I=L.geometry,S=M.isMeshStandardMaterial?F.environment:null,y=(M.isMeshStandardMaterial?e:t).get(M.envMap||S),R=y&&y.mapping===Xo?y.image.height:null,P=x[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const U=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,k=U!==void 0?U.length:0;let G=0;I.morphAttributes.position!==void 0&&(G=1),I.morphAttributes.normal!==void 0&&(G=2),I.morphAttributes.color!==void 0&&(G=3);let tt,et,J,W;if(P){const de=jn[P];tt=de.vertexShader,et=de.fragmentShader}else tt=M.vertexShader,et=M.fragmentShader,l.update(M),J=l.getVertexShaderID(M),W=l.getFragmentShaderID(M);const q=s.getRenderTarget(),Q=s.state.buffers.depth.getReversed(),ct=L.isInstancedMesh===!0,dt=L.isBatchedMesh===!0,At=!!M.map,Ct=!!M.matcap,H=!!y,ft=!!M.aoMap,it=!!M.lightMap,ot=!!M.bumpMap,at=!!M.normalMap,vt=!!M.displacementMap,gt=!!M.emissiveMap,bt=!!M.metalnessMap,Xt=!!M.roughnessMap,Ht=M.anisotropy>0,V=M.clearcoat>0,O=M.dispersion>0,Y=M.iridescence>0,nt=M.sheen>0,mt=M.transmission>0,ut=Ht&&!!M.anisotropyMap,Gt=V&&!!M.clearcoatMap,Et=V&&!!M.clearcoatNormalMap,zt=V&&!!M.clearcoatRoughnessMap,kt=Y&&!!M.iridescenceMap,_t=Y&&!!M.iridescenceThicknessMap,Dt=nt&&!!M.sheenColorMap,Kt=nt&&!!M.sheenRoughnessMap,Wt=!!M.specularMap,Lt=!!M.specularColorMap,ee=!!M.specularIntensityMap,j=mt&&!!M.transmissionMap,St=mt&&!!M.thicknessMap,Rt=!!M.gradientMap,Ot=!!M.alphaMap,xt=M.alphaTest>0,pt=!!M.alphaHash,Vt=!!M.extensions;let Qt=Fi;M.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Qt=s.toneMapping);const Se={shaderID:P,shaderType:M.type,shaderName:M.name,vertexShader:tt,fragmentShader:et,defines:M.defines,customVertexShaderID:J,customFragmentShaderID:W,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:dt,batchingColor:dt&&L._colorsTexture!==null,instancing:ct,instancingColor:ct&&L.instanceColor!==null,instancingMorph:ct&&L.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:q===null?s.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Ws,alphaToCoverage:!!M.alphaToCoverage,map:At,matcap:Ct,envMap:H,envMapMode:H&&y.mapping,envMapCubeUVHeight:R,aoMap:ft,lightMap:it,bumpMap:ot,normalMap:at,displacementMap:h&&vt,emissiveMap:gt,normalMapObjectSpace:at&&M.normalMapType===yd,normalMapTangentSpace:at&&M.normalMapType===Ah,metalnessMap:bt,roughnessMap:Xt,anisotropy:Ht,anisotropyMap:ut,clearcoat:V,clearcoatMap:Gt,clearcoatNormalMap:Et,clearcoatRoughnessMap:zt,dispersion:O,iridescence:Y,iridescenceMap:kt,iridescenceThicknessMap:_t,sheen:nt,sheenColorMap:Dt,sheenRoughnessMap:Kt,specularMap:Wt,specularColorMap:Lt,specularIntensityMap:ee,transmission:mt,transmissionMap:j,thicknessMap:St,gradientMap:Rt,opaque:M.transparent===!1&&M.blending===Fs&&M.alphaToCoverage===!1,alphaMap:Ot,alphaTest:xt,alphaHash:pt,combine:M.combine,mapUv:At&&w(M.map.channel),aoMapUv:ft&&w(M.aoMap.channel),lightMapUv:it&&w(M.lightMap.channel),bumpMapUv:ot&&w(M.bumpMap.channel),normalMapUv:at&&w(M.normalMap.channel),displacementMapUv:vt&&w(M.displacementMap.channel),emissiveMapUv:gt&&w(M.emissiveMap.channel),metalnessMapUv:bt&&w(M.metalnessMap.channel),roughnessMapUv:Xt&&w(M.roughnessMap.channel),anisotropyMapUv:ut&&w(M.anisotropyMap.channel),clearcoatMapUv:Gt&&w(M.clearcoatMap.channel),clearcoatNormalMapUv:Et&&w(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:zt&&w(M.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&w(M.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&w(M.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&w(M.sheenColorMap.channel),sheenRoughnessMapUv:Kt&&w(M.sheenRoughnessMap.channel),specularMapUv:Wt&&w(M.specularMap.channel),specularColorMapUv:Lt&&w(M.specularColorMap.channel),specularIntensityMapUv:ee&&w(M.specularIntensityMap.channel),transmissionMapUv:j&&w(M.transmissionMap.channel),thicknessMapUv:St&&w(M.thicknessMap.channel),alphaMapUv:Ot&&w(M.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(at||Ht),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(At||Ot),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Q,skinning:L.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:G,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:Qt,decodeVideoTexture:At&&M.map.isVideoTexture===!0&&fe.getTransfer(M.map.colorSpace)===_e,decodeVideoTextureEmissive:gt&&M.emissiveMap.isVideoTexture===!0&&fe.getTransfer(M.emissiveMap.colorSpace)===_e,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ke,flipSided:M.side===cn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Vt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&M.extensions.multiDraw===!0||dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Se.vertexUv1s=c.has(1),Se.vertexUv2s=c.has(2),Se.vertexUv3s=c.has(3),c.clear(),Se}function m(M){const E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(const D in M.defines)E.push(D),E.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(A(E,M),C(E,M),E.push(s.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function A(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function C(M,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),M.push(a.mask)}function b(M){const E=x[M.type];let D;if(E){const F=jn[E];D=Oh.clone(F.uniforms)}else D=M.uniforms;return D}function T(M,E){let D;for(let F=0,L=f.length;F<L;F++){const N=f[F];if(N.cacheKey===E){D=N,++D.usedTimes;break}}return D===void 0&&(D=new vg(s,E,M,r),f.push(D)),D}function p(M){if(--M.usedTimes===0){const E=f.indexOf(M);f[E]=f[f.length-1],f.pop(),M.destroy()}}function g(M){l.remove(M)}function _(){l.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:b,acquireProgram:T,releaseProgram:p,releaseShaderCache:g,programs:f,dispose:_}}function Sg(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function bg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function kf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Vf(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,h,d,x,w,v){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:h,material:d,groupOrder:x,renderOrder:u.renderOrder,z:w,group:v},s[t]=m):(m.id=u.id,m.object=u,m.geometry=h,m.material=d,m.groupOrder=x,m.renderOrder=u.renderOrder,m.z=w,m.group=v),t++,m}function a(u,h,d,x,w,v){const m=o(u,h,d,x,w,v);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):e.push(m)}function l(u,h,d,x,w,v){const m=o(u,h,d,x,w,v);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):e.unshift(m)}function c(u,h){e.length>1&&e.sort(u||bg),n.length>1&&n.sort(h||kf),i.length>1&&i.sort(h||kf)}function f(){for(let u=t,h=s.length;u<h;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:f,sort:c}}function wg(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new Vf,s.set(n,[o])):i>=r.length?(o=new Vf,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Eg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new X,color:new te};break;case"SpotLight":e={position:new X,direction:new X,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new X,halfWidth:new X,halfHeight:new X};break}return s[t.id]=e,e}}}function Tg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Ag=0;function Rg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Cg(s){const t=new Eg,e=Tg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);const i=new X,r=new ge,o=new ge;function a(c){let f=0,u=0,h=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,x=0,w=0,v=0,m=0,A=0,C=0,b=0,T=0,p=0,g=0;c.sort(Rg);for(let M=0,E=c.length;M<E;M++){const D=c[M],F=D.color,L=D.intensity,N=D.distance,I=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)f+=F.r*L,u+=F.g*L,h+=F.b*L;else if(D.isLightProbe){for(let S=0;S<9;S++)n.probe[S].addScaledVector(D.sh.coefficients[S],L);g++}else if(D.isDirectionalLight){const S=t.get(D);if(S.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const y=D.shadow,R=e.get(D);R.shadowIntensity=y.intensity,R.shadowBias=y.bias,R.shadowNormalBias=y.normalBias,R.shadowRadius=y.radius,R.shadowMapSize=y.mapSize,n.directionalShadow[d]=R,n.directionalShadowMap[d]=I,n.directionalShadowMatrix[d]=D.shadow.matrix,A++}n.directional[d]=S,d++}else if(D.isSpotLight){const S=t.get(D);S.position.setFromMatrixPosition(D.matrixWorld),S.color.copy(F).multiplyScalar(L),S.distance=N,S.coneCos=Math.cos(D.angle),S.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),S.decay=D.decay,n.spot[w]=S;const y=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,y.updateMatrices(D),D.castShadow&&p++),n.spotLightMatrix[w]=y.matrix,D.castShadow){const R=e.get(D);R.shadowIntensity=y.intensity,R.shadowBias=y.bias,R.shadowNormalBias=y.normalBias,R.shadowRadius=y.radius,R.shadowMapSize=y.mapSize,n.spotShadow[w]=R,n.spotShadowMap[w]=I,b++}w++}else if(D.isRectAreaLight){const S=t.get(D);S.color.copy(F).multiplyScalar(L),S.halfWidth.set(D.width*.5,0,0),S.halfHeight.set(0,D.height*.5,0),n.rectArea[v]=S,v++}else if(D.isPointLight){const S=t.get(D);if(S.color.copy(D.color).multiplyScalar(D.intensity),S.distance=D.distance,S.decay=D.decay,D.castShadow){const y=D.shadow,R=e.get(D);R.shadowIntensity=y.intensity,R.shadowBias=y.bias,R.shadowNormalBias=y.normalBias,R.shadowRadius=y.radius,R.shadowMapSize=y.mapSize,R.shadowCameraNear=y.camera.near,R.shadowCameraFar=y.camera.far,n.pointShadow[x]=R,n.pointShadowMap[x]=I,n.pointShadowMatrix[x]=D.shadow.matrix,C++}n.point[x]=S,x++}else if(D.isHemisphereLight){const S=t.get(D);S.skyColor.copy(D.color).multiplyScalar(L),S.groundColor.copy(D.groundColor).multiplyScalar(L),n.hemi[m]=S,m++}}v>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=h;const _=n.hash;(_.directionalLength!==d||_.pointLength!==x||_.spotLength!==w||_.rectAreaLength!==v||_.hemiLength!==m||_.numDirectionalShadows!==A||_.numPointShadows!==C||_.numSpotShadows!==b||_.numSpotMaps!==T||_.numLightProbes!==g)&&(n.directional.length=d,n.spot.length=w,n.rectArea.length=v,n.point.length=x,n.hemi.length=m,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=C,n.pointShadowMap.length=C,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=C,n.spotLightMatrix.length=b+T-p,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=p,n.numLightProbes=g,_.directionalLength=d,_.pointLength=x,_.spotLength=w,_.rectAreaLength=v,_.hemiLength=m,_.numDirectionalShadows=A,_.numPointShadows=C,_.numSpotShadows=b,_.numSpotMaps=T,_.numLightProbes=g,n.version=Ag++)}function l(c,f){let u=0,h=0,d=0,x=0,w=0;const v=f.matrixWorldInverse;for(let m=0,A=c.length;m<A;m++){const C=c[m];if(C.isDirectionalLight){const b=n.directional[u];b.direction.setFromMatrixPosition(C.matrixWorld),i.setFromMatrixPosition(C.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(v),u++}else if(C.isSpotLight){const b=n.spot[d];b.position.setFromMatrixPosition(C.matrixWorld),b.position.applyMatrix4(v),b.direction.setFromMatrixPosition(C.matrixWorld),i.setFromMatrixPosition(C.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(v),d++}else if(C.isRectAreaLight){const b=n.rectArea[x];b.position.setFromMatrixPosition(C.matrixWorld),b.position.applyMatrix4(v),o.identity(),r.copy(C.matrixWorld),r.premultiply(v),o.extractRotation(r),b.halfWidth.set(C.width*.5,0,0),b.halfHeight.set(0,C.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(C.isPointLight){const b=n.point[h];b.position.setFromMatrixPosition(C.matrixWorld),b.position.applyMatrix4(v),h++}else if(C.isHemisphereLight){const b=n.hemi[w];b.direction.setFromMatrixPosition(C.matrixWorld),b.direction.transformDirection(v),w++}}}return{setup:a,setupView:l,state:n}}function Hf(s){const t=new Cg(s),e=[],n=[];function i(f){c.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function o(f){n.push(f)}function a(){t.setup(e)}function l(f){t.setupView(e,f)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Pg(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new Hf(s),t.set(i,[a])):r>=o.length?(a=new Hf(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Lg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ig=`uniform sampler2D shadow_pass;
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
}`;function Dg(s,t,e){let n=new sc;const i=new wt,r=new wt,o=new pe,a=new ep({depthPacking:xd}),l=new np,c={},f=e.maxTextureSize,u={[Bi]:cn,[cn]:Bi,[Ke]:Ke},h=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:Lg,fragmentShader:Ig}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const x=new He;x.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new ln(x,h),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vh;let m=this.type;this.render=function(p,g,_){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||p.length===0)return;const M=s.getRenderTarget(),E=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Ui),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const L=m!==pi&&this.type===pi,N=m===pi&&this.type!==pi;for(let I=0,S=p.length;I<S;I++){const y=p[I],R=y.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",y,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;i.copy(R.mapSize);const P=R.getFrameExtents();if(i.multiply(P),r.copy(R.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(r.x=Math.floor(f/P.x),i.x=r.x*P.x,R.mapSize.x=r.x),i.y>f&&(r.y=Math.floor(f/P.y),i.y=r.y*P.y,R.mapSize.y=r.y)),R.map===null||L===!0||N===!0){const k=this.type!==pi?{minFilter:Mn,magFilter:Mn}:{};R.map!==null&&R.map.dispose(),R.map=new zi(i.x,i.y,k),R.map.texture.name=y.name+".shadowMap",R.camera.updateProjectionMatrix()}s.setRenderTarget(R.map),s.clear();const U=R.getViewportCount();for(let k=0;k<U;k++){const G=R.getViewport(k);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),F.viewport(o),R.updateMatrices(y,k),n=R.getFrustum(),b(g,_,R.camera,y,this.type)}R.isPointLightShadow!==!0&&this.type===pi&&A(R,_),R.needsUpdate=!1}m=this.type,v.needsUpdate=!1,s.setRenderTarget(M,E,D)};function A(p,g){const _=t.update(w);h.defines.VSM_SAMPLES!==p.blurSamples&&(h.defines.VSM_SAMPLES=p.blurSamples,d.defines.VSM_SAMPLES=p.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),p.mapPass===null&&(p.mapPass=new zi(i.x,i.y)),h.uniforms.shadow_pass.value=p.map.texture,h.uniforms.resolution.value=p.mapSize,h.uniforms.radius.value=p.radius,s.setRenderTarget(p.mapPass),s.clear(),s.renderBufferDirect(g,null,_,h,w,null),d.uniforms.shadow_pass.value=p.mapPass.texture,d.uniforms.resolution.value=p.mapSize,d.uniforms.radius.value=p.radius,s.setRenderTarget(p.map),s.clear(),s.renderBufferDirect(g,null,_,d,w,null)}function C(p,g,_,M){let E=null;const D=_.isPointLight===!0?p.customDistanceMaterial:p.customDepthMaterial;if(D!==void 0)E=D;else if(E=_.isPointLight===!0?l:a,s.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const F=E.uuid,L=g.uuid;let N=c[F];N===void 0&&(N={},c[F]=N);let I=N[L];I===void 0&&(I=E.clone(),N[L]=I,g.addEventListener("dispose",T)),E=I}if(E.visible=g.visible,E.wireframe=g.wireframe,M===pi?E.side=g.shadowSide!==null?g.shadowSide:g.side:E.side=g.shadowSide!==null?g.shadowSide:u[g.side],E.alphaMap=g.alphaMap,E.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,E.map=g.map,E.clipShadows=g.clipShadows,E.clippingPlanes=g.clippingPlanes,E.clipIntersection=g.clipIntersection,E.displacementMap=g.displacementMap,E.displacementScale=g.displacementScale,E.displacementBias=g.displacementBias,E.wireframeLinewidth=g.wireframeLinewidth,E.linewidth=g.linewidth,_.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const F=s.properties.get(E);F.light=_}return E}function b(p,g,_,M,E){if(p.visible===!1)return;if(p.layers.test(g.layers)&&(p.isMesh||p.isLine||p.isPoints)&&(p.castShadow||p.receiveShadow&&E===pi)&&(!p.frustumCulled||n.intersectsObject(p))){p.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,p.matrixWorld);const L=t.update(p),N=p.material;if(Array.isArray(N)){const I=L.groups;for(let S=0,y=I.length;S<y;S++){const R=I[S],P=N[R.materialIndex];if(P&&P.visible){const U=C(p,P,M,E);p.onBeforeShadow(s,p,g,_,L,U,R),s.renderBufferDirect(_,null,L,U,p,R),p.onAfterShadow(s,p,g,_,L,U,R)}}}else if(N.visible){const I=C(p,N,M,E);p.onBeforeShadow(s,p,g,_,L,I,null),s.renderBufferDirect(_,null,L,I,p,null),p.onAfterShadow(s,p,g,_,L,I,null)}}const F=p.children;for(let L=0,N=F.length;L<N;L++)b(F[L],g,_,M,E)}function T(p){p.target.removeEventListener("dispose",T);for(const _ in c){const M=c[_],E=p.target.uuid;E in M&&(M[E].dispose(),delete M[E])}}}const Ng={[Qa]:tl,[el]:sl,[nl]:rl,[ks]:il,[tl]:Qa,[sl]:el,[rl]:nl,[il]:ks};function Ug(s,t){function e(){let j=!1;const St=new pe;let Rt=null;const Ot=new pe(0,0,0,0);return{setMask:function(xt){Rt!==xt&&!j&&(s.colorMask(xt,xt,xt,xt),Rt=xt)},setLocked:function(xt){j=xt},setClear:function(xt,pt,Vt,Qt,Se){Se===!0&&(xt*=Qt,pt*=Qt,Vt*=Qt),St.set(xt,pt,Vt,Qt),Ot.equals(St)===!1&&(s.clearColor(xt,pt,Vt,Qt),Ot.copy(St))},reset:function(){j=!1,Rt=null,Ot.set(-1,0,0,0)}}}function n(){let j=!1,St=!1,Rt=null,Ot=null,xt=null;return{setReversed:function(pt){if(St!==pt){const Vt=t.get("EXT_clip_control");pt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),St=pt;const Qt=xt;xt=null,this.setClear(Qt)}},getReversed:function(){return St},setTest:function(pt){pt?q(s.DEPTH_TEST):Q(s.DEPTH_TEST)},setMask:function(pt){Rt!==pt&&!j&&(s.depthMask(pt),Rt=pt)},setFunc:function(pt){if(St&&(pt=Ng[pt]),Ot!==pt){switch(pt){case Qa:s.depthFunc(s.NEVER);break;case tl:s.depthFunc(s.ALWAYS);break;case el:s.depthFunc(s.LESS);break;case ks:s.depthFunc(s.LEQUAL);break;case nl:s.depthFunc(s.EQUAL);break;case il:s.depthFunc(s.GEQUAL);break;case sl:s.depthFunc(s.GREATER);break;case rl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ot=pt}},setLocked:function(pt){j=pt},setClear:function(pt){xt!==pt&&(St&&(pt=1-pt),s.clearDepth(pt),xt=pt)},reset:function(){j=!1,Rt=null,Ot=null,xt=null,St=!1}}}function i(){let j=!1,St=null,Rt=null,Ot=null,xt=null,pt=null,Vt=null,Qt=null,Se=null;return{setTest:function(de){j||(de?q(s.STENCIL_TEST):Q(s.STENCIL_TEST))},setMask:function(de){St!==de&&!j&&(s.stencilMask(de),St=de)},setFunc:function(de,ii,Hn){(Rt!==de||Ot!==ii||xt!==Hn)&&(s.stencilFunc(de,ii,Hn),Rt=de,Ot=ii,xt=Hn)},setOp:function(de,ii,Hn){(pt!==de||Vt!==ii||Qt!==Hn)&&(s.stencilOp(de,ii,Hn),pt=de,Vt=ii,Qt=Hn)},setLocked:function(de){j=de},setClear:function(de){Se!==de&&(s.clearStencil(de),Se=de)},reset:function(){j=!1,St=null,Rt=null,Ot=null,xt=null,pt=null,Vt=null,Qt=null,Se=null}}}const r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let f={},u={},h=new WeakMap,d=[],x=null,w=!1,v=null,m=null,A=null,C=null,b=null,T=null,p=null,g=new te(0,0,0),_=0,M=!1,E=null,D=null,F=null,L=null,N=null;const I=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let S=!1,y=0;const R=s.getParameter(s.VERSION);R.indexOf("WebGL")!==-1?(y=parseFloat(/^WebGL (\d)/.exec(R)[1]),S=y>=1):R.indexOf("OpenGL ES")!==-1&&(y=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),S=y>=2);let P=null,U={};const k=s.getParameter(s.SCISSOR_BOX),G=s.getParameter(s.VIEWPORT),tt=new pe().fromArray(k),et=new pe().fromArray(G);function J(j,St,Rt,Ot){const xt=new Uint8Array(4),pt=s.createTexture();s.bindTexture(j,pt),s.texParameteri(j,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(j,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Vt=0;Vt<Rt;Vt++)j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?s.texImage3D(St,0,s.RGBA,1,1,Ot,0,s.RGBA,s.UNSIGNED_BYTE,xt):s.texImage2D(St+Vt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,xt);return pt}const W={};W[s.TEXTURE_2D]=J(s.TEXTURE_2D,s.TEXTURE_2D,1),W[s.TEXTURE_CUBE_MAP]=J(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[s.TEXTURE_2D_ARRAY]=J(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),W[s.TEXTURE_3D]=J(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(s.DEPTH_TEST),o.setFunc(ks),ot(!1),at(Uc),q(s.CULL_FACE),ft(Ui);function q(j){f[j]!==!0&&(s.enable(j),f[j]=!0)}function Q(j){f[j]!==!1&&(s.disable(j),f[j]=!1)}function ct(j,St){return u[j]!==St?(s.bindFramebuffer(j,St),u[j]=St,j===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=St),j===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=St),!0):!1}function dt(j,St){let Rt=d,Ot=!1;if(j){Rt=h.get(St),Rt===void 0&&(Rt=[],h.set(St,Rt));const xt=j.textures;if(Rt.length!==xt.length||Rt[0]!==s.COLOR_ATTACHMENT0){for(let pt=0,Vt=xt.length;pt<Vt;pt++)Rt[pt]=s.COLOR_ATTACHMENT0+pt;Rt.length=xt.length,Ot=!0}}else Rt[0]!==s.BACK&&(Rt[0]=s.BACK,Ot=!0);Ot&&s.drawBuffers(Rt)}function At(j){return x!==j?(s.useProgram(j),x=j,!0):!1}const Ct={[Ji]:s.FUNC_ADD,[Xu]:s.FUNC_SUBTRACT,[qu]:s.FUNC_REVERSE_SUBTRACT};Ct[ju]=s.MIN,Ct[Yu]=s.MAX;const H={[Zu]:s.ZERO,[Ku]:s.ONE,[$u]:s.SRC_COLOR,[$a]:s.SRC_ALPHA,[id]:s.SRC_ALPHA_SATURATE,[ed]:s.DST_COLOR,[Qu]:s.DST_ALPHA,[Ju]:s.ONE_MINUS_SRC_COLOR,[Ja]:s.ONE_MINUS_SRC_ALPHA,[nd]:s.ONE_MINUS_DST_COLOR,[td]:s.ONE_MINUS_DST_ALPHA,[sd]:s.CONSTANT_COLOR,[rd]:s.ONE_MINUS_CONSTANT_COLOR,[od]:s.CONSTANT_ALPHA,[ad]:s.ONE_MINUS_CONSTANT_ALPHA};function ft(j,St,Rt,Ot,xt,pt,Vt,Qt,Se,de){if(j===Ui){w===!0&&(Q(s.BLEND),w=!1);return}if(w===!1&&(q(s.BLEND),w=!0),j!==Wu){if(j!==v||de!==M){if((m!==Ji||b!==Ji)&&(s.blendEquation(s.FUNC_ADD),m=Ji,b=Ji),de)switch(j){case Fs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fc:s.blendFunc(s.ONE,s.ONE);break;case Oc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Bc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case Fs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Oc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}A=null,C=null,T=null,p=null,g.set(0,0,0),_=0,v=j,M=de}return}xt=xt||St,pt=pt||Rt,Vt=Vt||Ot,(St!==m||xt!==b)&&(s.blendEquationSeparate(Ct[St],Ct[xt]),m=St,b=xt),(Rt!==A||Ot!==C||pt!==T||Vt!==p)&&(s.blendFuncSeparate(H[Rt],H[Ot],H[pt],H[Vt]),A=Rt,C=Ot,T=pt,p=Vt),(Qt.equals(g)===!1||Se!==_)&&(s.blendColor(Qt.r,Qt.g,Qt.b,Se),g.copy(Qt),_=Se),v=j,M=!1}function it(j,St){j.side===Ke?Q(s.CULL_FACE):q(s.CULL_FACE);let Rt=j.side===cn;St&&(Rt=!Rt),ot(Rt),j.blending===Fs&&j.transparent===!1?ft(Ui):ft(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),r.setMask(j.colorWrite);const Ot=j.stencilWrite;a.setTest(Ot),Ot&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),gt(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?q(s.SAMPLE_ALPHA_TO_COVERAGE):Q(s.SAMPLE_ALPHA_TO_COVERAGE)}function ot(j){E!==j&&(j?s.frontFace(s.CW):s.frontFace(s.CCW),E=j)}function at(j){j!==Hu?(q(s.CULL_FACE),j!==D&&(j===Uc?s.cullFace(s.BACK):j===Gu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Q(s.CULL_FACE),D=j}function vt(j){j!==F&&(S&&s.lineWidth(j),F=j)}function gt(j,St,Rt){j?(q(s.POLYGON_OFFSET_FILL),(L!==St||N!==Rt)&&(s.polygonOffset(St,Rt),L=St,N=Rt)):Q(s.POLYGON_OFFSET_FILL)}function bt(j){j?q(s.SCISSOR_TEST):Q(s.SCISSOR_TEST)}function Xt(j){j===void 0&&(j=s.TEXTURE0+I-1),P!==j&&(s.activeTexture(j),P=j)}function Ht(j,St,Rt){Rt===void 0&&(P===null?Rt=s.TEXTURE0+I-1:Rt=P);let Ot=U[Rt];Ot===void 0&&(Ot={type:void 0,texture:void 0},U[Rt]=Ot),(Ot.type!==j||Ot.texture!==St)&&(P!==Rt&&(s.activeTexture(Rt),P=Rt),s.bindTexture(j,St||W[j]),Ot.type=j,Ot.texture=St)}function V(){const j=U[P];j!==void 0&&j.type!==void 0&&(s.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function O(){try{s.compressedTexImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Y(){try{s.compressedTexImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function nt(){try{s.texSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function mt(){try{s.texSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ut(){try{s.compressedTexSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Gt(){try{s.compressedTexSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Et(){try{s.texStorage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function zt(){try{s.texStorage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function kt(){try{s.texImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function _t(){try{s.texImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Dt(j){tt.equals(j)===!1&&(s.scissor(j.x,j.y,j.z,j.w),tt.copy(j))}function Kt(j){et.equals(j)===!1&&(s.viewport(j.x,j.y,j.z,j.w),et.copy(j))}function Wt(j,St){let Rt=c.get(St);Rt===void 0&&(Rt=new WeakMap,c.set(St,Rt));let Ot=Rt.get(j);Ot===void 0&&(Ot=s.getUniformBlockIndex(St,j.name),Rt.set(j,Ot))}function Lt(j,St){const Ot=c.get(St).get(j);l.get(St)!==Ot&&(s.uniformBlockBinding(St,Ot,j.__bindingPointIndex),l.set(St,Ot))}function ee(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},P=null,U={},u={},h=new WeakMap,d=[],x=null,w=!1,v=null,m=null,A=null,C=null,b=null,T=null,p=null,g=new te(0,0,0),_=0,M=!1,E=null,D=null,F=null,L=null,N=null,tt.set(0,0,s.canvas.width,s.canvas.height),et.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:Q,bindFramebuffer:ct,drawBuffers:dt,useProgram:At,setBlending:ft,setMaterial:it,setFlipSided:ot,setCullFace:at,setLineWidth:vt,setPolygonOffset:gt,setScissorTest:bt,activeTexture:Xt,bindTexture:Ht,unbindTexture:V,compressedTexImage2D:O,compressedTexImage3D:Y,texImage2D:kt,texImage3D:_t,updateUBOMapping:Wt,uniformBlockBinding:Lt,texStorage2D:Et,texStorage3D:zt,texSubImage2D:nt,texSubImage3D:mt,compressedTexSubImage2D:ut,compressedTexSubImage3D:Gt,scissor:Dt,viewport:Kt,reset:ee}}function Fg(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wt,f=new WeakMap;let u;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(V,O){return d?new OffscreenCanvas(V,O):zo("canvas")}function w(V,O,Y){let nt=1;const mt=Ht(V);if((mt.width>Y||mt.height>Y)&&(nt=Y/Math.max(mt.width,mt.height)),nt<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){const ut=Math.floor(nt*mt.width),Gt=Math.floor(nt*mt.height);u===void 0&&(u=x(ut,Gt));const Et=O?x(ut,Gt):u;return Et.width=ut,Et.height=Gt,Et.getContext("2d").drawImage(V,0,0,ut,Gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+ut+"x"+Gt+")."),Et}else return"data"in V&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),V;return V}function v(V){return V.generateMipmaps}function m(V){s.generateMipmap(V)}function A(V){return V.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?s.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function C(V,O,Y,nt,mt=!1){if(V!==null){if(s[V]!==void 0)return s[V];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let ut=O;if(O===s.RED&&(Y===s.FLOAT&&(ut=s.R32F),Y===s.HALF_FLOAT&&(ut=s.R16F),Y===s.UNSIGNED_BYTE&&(ut=s.R8)),O===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ut=s.R8UI),Y===s.UNSIGNED_SHORT&&(ut=s.R16UI),Y===s.UNSIGNED_INT&&(ut=s.R32UI),Y===s.BYTE&&(ut=s.R8I),Y===s.SHORT&&(ut=s.R16I),Y===s.INT&&(ut=s.R32I)),O===s.RG&&(Y===s.FLOAT&&(ut=s.RG32F),Y===s.HALF_FLOAT&&(ut=s.RG16F),Y===s.UNSIGNED_BYTE&&(ut=s.RG8)),O===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ut=s.RG8UI),Y===s.UNSIGNED_SHORT&&(ut=s.RG16UI),Y===s.UNSIGNED_INT&&(ut=s.RG32UI),Y===s.BYTE&&(ut=s.RG8I),Y===s.SHORT&&(ut=s.RG16I),Y===s.INT&&(ut=s.RG32I)),O===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ut=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(ut=s.RGB16UI),Y===s.UNSIGNED_INT&&(ut=s.RGB32UI),Y===s.BYTE&&(ut=s.RGB8I),Y===s.SHORT&&(ut=s.RGB16I),Y===s.INT&&(ut=s.RGB32I)),O===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ut=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(ut=s.RGBA16UI),Y===s.UNSIGNED_INT&&(ut=s.RGBA32UI),Y===s.BYTE&&(ut=s.RGBA8I),Y===s.SHORT&&(ut=s.RGBA16I),Y===s.INT&&(ut=s.RGBA32I)),O===s.RGB&&(Y===s.UNSIGNED_INT_5_9_9_9_REV&&(ut=s.RGB9_E5),Y===s.UNSIGNED_INT_10F_11F_11F_REV&&(ut=s.R11F_G11F_B10F)),O===s.RGBA){const Gt=mt?Oo:fe.getTransfer(nt);Y===s.FLOAT&&(ut=s.RGBA32F),Y===s.HALF_FLOAT&&(ut=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(ut=Gt===_e?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT_4_4_4_4&&(ut=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(ut=s.RGB5_A1)}return(ut===s.R16F||ut===s.R32F||ut===s.RG16F||ut===s.RG32F||ut===s.RGBA16F||ut===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function b(V,O){let Y;return V?O===null||O===as||O===wr?Y=s.DEPTH24_STENCIL8:O===Kn?Y=s.DEPTH32F_STENCIL8:O===br&&(Y=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):O===null||O===as||O===wr?Y=s.DEPTH_COMPONENT24:O===Kn?Y=s.DEPTH_COMPONENT32F:O===br&&(Y=s.DEPTH_COMPONENT16),Y}function T(V,O){return v(V)===!0||V.isFramebufferTexture&&V.minFilter!==Mn&&V.minFilter!==Zn?Math.log2(Math.max(O.width,O.height))+1:V.mipmaps!==void 0&&V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?O.mipmaps.length:1}function p(V){const O=V.target;O.removeEventListener("dispose",p),_(O),O.isVideoTexture&&f.delete(O)}function g(V){const O=V.target;O.removeEventListener("dispose",g),E(O)}function _(V){const O=n.get(V);if(O.__webglInit===void 0)return;const Y=V.source,nt=h.get(Y);if(nt){const mt=nt[O.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&M(V),Object.keys(nt).length===0&&h.delete(Y)}n.remove(V)}function M(V){const O=n.get(V);s.deleteTexture(O.__webglTexture);const Y=V.source,nt=h.get(Y);delete nt[O.__cacheKey],o.memory.textures--}function E(V){const O=n.get(V);if(V.depthTexture&&(V.depthTexture.dispose(),n.remove(V.depthTexture)),V.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(O.__webglFramebuffer[nt]))for(let mt=0;mt<O.__webglFramebuffer[nt].length;mt++)s.deleteFramebuffer(O.__webglFramebuffer[nt][mt]);else s.deleteFramebuffer(O.__webglFramebuffer[nt]);O.__webglDepthbuffer&&s.deleteRenderbuffer(O.__webglDepthbuffer[nt])}else{if(Array.isArray(O.__webglFramebuffer))for(let nt=0;nt<O.__webglFramebuffer.length;nt++)s.deleteFramebuffer(O.__webglFramebuffer[nt]);else s.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&s.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&s.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let nt=0;nt<O.__webglColorRenderbuffer.length;nt++)O.__webglColorRenderbuffer[nt]&&s.deleteRenderbuffer(O.__webglColorRenderbuffer[nt]);O.__webglDepthRenderbuffer&&s.deleteRenderbuffer(O.__webglDepthRenderbuffer)}const Y=V.textures;for(let nt=0,mt=Y.length;nt<mt;nt++){const ut=n.get(Y[nt]);ut.__webglTexture&&(s.deleteTexture(ut.__webglTexture),o.memory.textures--),n.remove(Y[nt])}n.remove(V)}let D=0;function F(){D=0}function L(){const V=D;return V>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+V+" texture units while this GPU supports only "+i.maxTextures),D+=1,V}function N(V){const O=[];return O.push(V.wrapS),O.push(V.wrapT),O.push(V.wrapR||0),O.push(V.magFilter),O.push(V.minFilter),O.push(V.anisotropy),O.push(V.internalFormat),O.push(V.format),O.push(V.type),O.push(V.generateMipmaps),O.push(V.premultiplyAlpha),O.push(V.flipY),O.push(V.unpackAlignment),O.push(V.colorSpace),O.join()}function I(V,O){const Y=n.get(V);if(V.isVideoTexture&&bt(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&Y.__version!==V.version){const nt=V.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(Y,V,O);return}}else V.isExternalTexture&&(Y.__webglTexture=V.sourceTexture?V.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+O)}function S(V,O){const Y=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&Y.__version!==V.version){W(Y,V,O);return}e.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+O)}function y(V,O){const Y=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&Y.__version!==V.version){W(Y,V,O);return}e.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+O)}function R(V,O){const Y=n.get(V);if(V.version>0&&Y.__version!==V.version){q(Y,V,O);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+O)}const P={[Gs]:s.REPEAT,[es]:s.CLAMP_TO_EDGE,[ll]:s.MIRRORED_REPEAT},U={[Mn]:s.NEAREST,[vd]:s.NEAREST_MIPMAP_NEAREST,[Jr]:s.NEAREST_MIPMAP_LINEAR,[Zn]:s.LINEAR,[la]:s.LINEAR_MIPMAP_NEAREST,[ns]:s.LINEAR_MIPMAP_LINEAR},k={[Md]:s.NEVER,[Ad]:s.ALWAYS,[Sd]:s.LESS,[Rh]:s.LEQUAL,[bd]:s.EQUAL,[Td]:s.GEQUAL,[wd]:s.GREATER,[Ed]:s.NOTEQUAL};function G(V,O){if(O.type===Kn&&t.has("OES_texture_float_linear")===!1&&(O.magFilter===Zn||O.magFilter===la||O.magFilter===Jr||O.magFilter===ns||O.minFilter===Zn||O.minFilter===la||O.minFilter===Jr||O.minFilter===ns)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(V,s.TEXTURE_WRAP_S,P[O.wrapS]),s.texParameteri(V,s.TEXTURE_WRAP_T,P[O.wrapT]),(V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY)&&s.texParameteri(V,s.TEXTURE_WRAP_R,P[O.wrapR]),s.texParameteri(V,s.TEXTURE_MAG_FILTER,U[O.magFilter]),s.texParameteri(V,s.TEXTURE_MIN_FILTER,U[O.minFilter]),O.compareFunction&&(s.texParameteri(V,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(V,s.TEXTURE_COMPARE_FUNC,k[O.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(O.magFilter===Mn||O.minFilter!==Jr&&O.minFilter!==ns||O.type===Kn&&t.has("OES_texture_float_linear")===!1)return;if(O.anisotropy>1||n.get(O).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");s.texParameterf(V,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(O.anisotropy,i.getMaxAnisotropy())),n.get(O).__currentAnisotropy=O.anisotropy}}}function tt(V,O){let Y=!1;V.__webglInit===void 0&&(V.__webglInit=!0,O.addEventListener("dispose",p));const nt=O.source;let mt=h.get(nt);mt===void 0&&(mt={},h.set(nt,mt));const ut=N(O);if(ut!==V.__cacheKey){mt[ut]===void 0&&(mt[ut]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),mt[ut].usedTimes++;const Gt=mt[V.__cacheKey];Gt!==void 0&&(mt[V.__cacheKey].usedTimes--,Gt.usedTimes===0&&M(O)),V.__cacheKey=ut,V.__webglTexture=mt[ut].texture}return Y}function et(V,O,Y){return Math.floor(Math.floor(V/Y)/O)}function J(V,O,Y,nt){const ut=V.updateRanges;if(ut.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,O.width,O.height,Y,nt,O.data);else{ut.sort((_t,Dt)=>_t.start-Dt.start);let Gt=0;for(let _t=1;_t<ut.length;_t++){const Dt=ut[Gt],Kt=ut[_t],Wt=Dt.start+Dt.count,Lt=et(Kt.start,O.width,4),ee=et(Dt.start,O.width,4);Kt.start<=Wt+1&&Lt===ee&&et(Kt.start+Kt.count-1,O.width,4)===Lt?Dt.count=Math.max(Dt.count,Kt.start+Kt.count-Dt.start):(++Gt,ut[Gt]=Kt)}ut.length=Gt+1;const Et=s.getParameter(s.UNPACK_ROW_LENGTH),zt=s.getParameter(s.UNPACK_SKIP_PIXELS),kt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,O.width);for(let _t=0,Dt=ut.length;_t<Dt;_t++){const Kt=ut[_t],Wt=Math.floor(Kt.start/4),Lt=Math.ceil(Kt.count/4),ee=Wt%O.width,j=Math.floor(Wt/O.width),St=Lt,Rt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,ee),s.pixelStorei(s.UNPACK_SKIP_ROWS,j),e.texSubImage2D(s.TEXTURE_2D,0,ee,j,St,Rt,Y,nt,O.data)}V.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,Et),s.pixelStorei(s.UNPACK_SKIP_PIXELS,zt),s.pixelStorei(s.UNPACK_SKIP_ROWS,kt)}}function W(V,O,Y){let nt=s.TEXTURE_2D;(O.isDataArrayTexture||O.isCompressedArrayTexture)&&(nt=s.TEXTURE_2D_ARRAY),O.isData3DTexture&&(nt=s.TEXTURE_3D);const mt=tt(V,O),ut=O.source;e.bindTexture(nt,V.__webglTexture,s.TEXTURE0+Y);const Gt=n.get(ut);if(ut.version!==Gt.__version||mt===!0){e.activeTexture(s.TEXTURE0+Y);const Et=fe.getPrimaries(fe.workingColorSpace),zt=O.colorSpace===gi?null:fe.getPrimaries(O.colorSpace),kt=O.colorSpace===gi||Et===zt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,O.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,O.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let _t=w(O.image,!1,i.maxTextureSize);_t=Xt(O,_t);const Dt=r.convert(O.format,O.colorSpace),Kt=r.convert(O.type);let Wt=C(O.internalFormat,Dt,Kt,O.colorSpace,O.isVideoTexture);G(nt,O);let Lt;const ee=O.mipmaps,j=O.isVideoTexture!==!0,St=Gt.__version===void 0||mt===!0,Rt=ut.dataReady,Ot=T(O,_t);if(O.isDepthTexture)Wt=b(O.format===Tr,O.type),St&&(j?e.texStorage2D(s.TEXTURE_2D,1,Wt,_t.width,_t.height):e.texImage2D(s.TEXTURE_2D,0,Wt,_t.width,_t.height,0,Dt,Kt,null));else if(O.isDataTexture)if(ee.length>0){j&&St&&e.texStorage2D(s.TEXTURE_2D,Ot,Wt,ee[0].width,ee[0].height);for(let xt=0,pt=ee.length;xt<pt;xt++)Lt=ee[xt],j?Rt&&e.texSubImage2D(s.TEXTURE_2D,xt,0,0,Lt.width,Lt.height,Dt,Kt,Lt.data):e.texImage2D(s.TEXTURE_2D,xt,Wt,Lt.width,Lt.height,0,Dt,Kt,Lt.data);O.generateMipmaps=!1}else j?(St&&e.texStorage2D(s.TEXTURE_2D,Ot,Wt,_t.width,_t.height),Rt&&J(O,_t,Dt,Kt)):e.texImage2D(s.TEXTURE_2D,0,Wt,_t.width,_t.height,0,Dt,Kt,_t.data);else if(O.isCompressedTexture)if(O.isCompressedArrayTexture){j&&St&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ot,Wt,ee[0].width,ee[0].height,_t.depth);for(let xt=0,pt=ee.length;xt<pt;xt++)if(Lt=ee[xt],O.format!==Un)if(Dt!==null)if(j){if(Rt)if(O.layerUpdates.size>0){const Vt=_f(Lt.width,Lt.height,O.format,O.type);for(const Qt of O.layerUpdates){const Se=Lt.data.subarray(Qt*Vt/Lt.data.BYTES_PER_ELEMENT,(Qt+1)*Vt/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,xt,0,0,Qt,Lt.width,Lt.height,1,Dt,Se)}O.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,xt,0,0,0,Lt.width,Lt.height,_t.depth,Dt,Lt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,xt,Wt,Lt.width,Lt.height,_t.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?Rt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,xt,0,0,0,Lt.width,Lt.height,_t.depth,Dt,Kt,Lt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,xt,Wt,Lt.width,Lt.height,_t.depth,0,Dt,Kt,Lt.data)}else{j&&St&&e.texStorage2D(s.TEXTURE_2D,Ot,Wt,ee[0].width,ee[0].height);for(let xt=0,pt=ee.length;xt<pt;xt++)Lt=ee[xt],O.format!==Un?Dt!==null?j?Rt&&e.compressedTexSubImage2D(s.TEXTURE_2D,xt,0,0,Lt.width,Lt.height,Dt,Lt.data):e.compressedTexImage2D(s.TEXTURE_2D,xt,Wt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?Rt&&e.texSubImage2D(s.TEXTURE_2D,xt,0,0,Lt.width,Lt.height,Dt,Kt,Lt.data):e.texImage2D(s.TEXTURE_2D,xt,Wt,Lt.width,Lt.height,0,Dt,Kt,Lt.data)}else if(O.isDataArrayTexture)if(j){if(St&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ot,Wt,_t.width,_t.height,_t.depth),Rt)if(O.layerUpdates.size>0){const xt=_f(_t.width,_t.height,O.format,O.type);for(const pt of O.layerUpdates){const Vt=_t.data.subarray(pt*xt/_t.data.BYTES_PER_ELEMENT,(pt+1)*xt/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,pt,_t.width,_t.height,1,Dt,Kt,Vt)}O.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Dt,Kt,_t.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Wt,_t.width,_t.height,_t.depth,0,Dt,Kt,_t.data);else if(O.isData3DTexture)j?(St&&e.texStorage3D(s.TEXTURE_3D,Ot,Wt,_t.width,_t.height,_t.depth),Rt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Dt,Kt,_t.data)):e.texImage3D(s.TEXTURE_3D,0,Wt,_t.width,_t.height,_t.depth,0,Dt,Kt,_t.data);else if(O.isFramebufferTexture){if(St)if(j)e.texStorage2D(s.TEXTURE_2D,Ot,Wt,_t.width,_t.height);else{let xt=_t.width,pt=_t.height;for(let Vt=0;Vt<Ot;Vt++)e.texImage2D(s.TEXTURE_2D,Vt,Wt,xt,pt,0,Dt,Kt,null),xt>>=1,pt>>=1}}else if(ee.length>0){if(j&&St){const xt=Ht(ee[0]);e.texStorage2D(s.TEXTURE_2D,Ot,Wt,xt.width,xt.height)}for(let xt=0,pt=ee.length;xt<pt;xt++)Lt=ee[xt],j?Rt&&e.texSubImage2D(s.TEXTURE_2D,xt,0,0,Dt,Kt,Lt):e.texImage2D(s.TEXTURE_2D,xt,Wt,Dt,Kt,Lt);O.generateMipmaps=!1}else if(j){if(St){const xt=Ht(_t);e.texStorage2D(s.TEXTURE_2D,Ot,Wt,xt.width,xt.height)}Rt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Dt,Kt,_t)}else e.texImage2D(s.TEXTURE_2D,0,Wt,Dt,Kt,_t);v(O)&&m(nt),Gt.__version=ut.version,O.onUpdate&&O.onUpdate(O)}V.__version=O.version}function q(V,O,Y){if(O.image.length!==6)return;const nt=tt(V,O),mt=O.source;e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+Y);const ut=n.get(mt);if(mt.version!==ut.__version||nt===!0){e.activeTexture(s.TEXTURE0+Y);const Gt=fe.getPrimaries(fe.workingColorSpace),Et=O.colorSpace===gi?null:fe.getPrimaries(O.colorSpace),zt=O.colorSpace===gi||Gt===Et?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,O.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,O.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);const kt=O.isCompressedTexture||O.image[0].isCompressedTexture,_t=O.image[0]&&O.image[0].isDataTexture,Dt=[];for(let pt=0;pt<6;pt++)!kt&&!_t?Dt[pt]=w(O.image[pt],!0,i.maxCubemapSize):Dt[pt]=_t?O.image[pt].image:O.image[pt],Dt[pt]=Xt(O,Dt[pt]);const Kt=Dt[0],Wt=r.convert(O.format,O.colorSpace),Lt=r.convert(O.type),ee=C(O.internalFormat,Wt,Lt,O.colorSpace),j=O.isVideoTexture!==!0,St=ut.__version===void 0||nt===!0,Rt=mt.dataReady;let Ot=T(O,Kt);G(s.TEXTURE_CUBE_MAP,O);let xt;if(kt){j&&St&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ot,ee,Kt.width,Kt.height);for(let pt=0;pt<6;pt++){xt=Dt[pt].mipmaps;for(let Vt=0;Vt<xt.length;Vt++){const Qt=xt[Vt];O.format!==Un?Wt!==null?j?Rt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Vt,0,0,Qt.width,Qt.height,Wt,Qt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Vt,ee,Qt.width,Qt.height,0,Qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Vt,0,0,Qt.width,Qt.height,Wt,Lt,Qt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Vt,ee,Qt.width,Qt.height,0,Wt,Lt,Qt.data)}}}else{if(xt=O.mipmaps,j&&St){xt.length>0&&Ot++;const pt=Ht(Dt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ot,ee,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(_t){j?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Dt[pt].width,Dt[pt].height,Wt,Lt,Dt[pt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ee,Dt[pt].width,Dt[pt].height,0,Wt,Lt,Dt[pt].data);for(let Vt=0;Vt<xt.length;Vt++){const Se=xt[Vt].image[pt].image;j?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Vt+1,0,0,Se.width,Se.height,Wt,Lt,Se.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Vt+1,ee,Se.width,Se.height,0,Wt,Lt,Se.data)}}else{j?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Wt,Lt,Dt[pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ee,Wt,Lt,Dt[pt]);for(let Vt=0;Vt<xt.length;Vt++){const Qt=xt[Vt];j?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Vt+1,0,0,Wt,Lt,Qt.image[pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Vt+1,ee,Wt,Lt,Qt.image[pt])}}}v(O)&&m(s.TEXTURE_CUBE_MAP),ut.__version=mt.version,O.onUpdate&&O.onUpdate(O)}V.__version=O.version}function Q(V,O,Y,nt,mt,ut){const Gt=r.convert(Y.format,Y.colorSpace),Et=r.convert(Y.type),zt=C(Y.internalFormat,Gt,Et,Y.colorSpace),kt=n.get(O),_t=n.get(Y);if(_t.__renderTarget=O,!kt.__hasExternalTextures){const Dt=Math.max(1,O.width>>ut),Kt=Math.max(1,O.height>>ut);mt===s.TEXTURE_3D||mt===s.TEXTURE_2D_ARRAY?e.texImage3D(mt,ut,zt,Dt,Kt,O.depth,0,Gt,Et,null):e.texImage2D(mt,ut,zt,Dt,Kt,0,Gt,Et,null)}e.bindFramebuffer(s.FRAMEBUFFER,V),gt(O)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,nt,mt,_t.__webglTexture,0,vt(O)):(mt===s.TEXTURE_2D||mt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,nt,mt,_t.__webglTexture,ut),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ct(V,O,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,V),O.depthBuffer){const nt=O.depthTexture,mt=nt&&nt.isDepthTexture?nt.type:null,ut=b(O.stencilBuffer,mt),Gt=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Et=vt(O);gt(O)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Et,ut,O.width,O.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,Et,ut,O.width,O.height):s.renderbufferStorage(s.RENDERBUFFER,ut,O.width,O.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Gt,s.RENDERBUFFER,V)}else{const nt=O.textures;for(let mt=0;mt<nt.length;mt++){const ut=nt[mt],Gt=r.convert(ut.format,ut.colorSpace),Et=r.convert(ut.type),zt=C(ut.internalFormat,Gt,Et,ut.colorSpace),kt=vt(O);Y&&gt(O)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,kt,zt,O.width,O.height):gt(O)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,kt,zt,O.width,O.height):s.renderbufferStorage(s.RENDERBUFFER,zt,O.width,O.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function dt(V,O){if(O&&O.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,V),!(O.depthTexture&&O.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=n.get(O.depthTexture);nt.__renderTarget=O,(!nt.__webglTexture||O.depthTexture.image.width!==O.width||O.depthTexture.image.height!==O.height)&&(O.depthTexture.image.width=O.width,O.depthTexture.image.height=O.height,O.depthTexture.needsUpdate=!0),I(O.depthTexture,0);const mt=nt.__webglTexture,ut=vt(O);if(O.depthTexture.format===Er)gt(O)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,mt,0,ut):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,mt,0);else if(O.depthTexture.format===Tr)gt(O)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,mt,0,ut):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function At(V){const O=n.get(V),Y=V.isWebGLCubeRenderTarget===!0;if(O.__boundDepthTexture!==V.depthTexture){const nt=V.depthTexture;if(O.__depthDisposeCallback&&O.__depthDisposeCallback(),nt){const mt=()=>{delete O.__boundDepthTexture,delete O.__depthDisposeCallback,nt.removeEventListener("dispose",mt)};nt.addEventListener("dispose",mt),O.__depthDisposeCallback=mt}O.__boundDepthTexture=nt}if(V.depthTexture&&!O.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");const nt=V.texture.mipmaps;nt&&nt.length>0?dt(O.__webglFramebuffer[0],V):dt(O.__webglFramebuffer,V)}else if(Y){O.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(s.FRAMEBUFFER,O.__webglFramebuffer[nt]),O.__webglDepthbuffer[nt]===void 0)O.__webglDepthbuffer[nt]=s.createRenderbuffer(),ct(O.__webglDepthbuffer[nt],V,!1);else{const mt=V.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=O.__webglDepthbuffer[nt];s.bindRenderbuffer(s.RENDERBUFFER,ut),s.framebufferRenderbuffer(s.FRAMEBUFFER,mt,s.RENDERBUFFER,ut)}}else{const nt=V.texture.mipmaps;if(nt&&nt.length>0?e.bindFramebuffer(s.FRAMEBUFFER,O.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,O.__webglFramebuffer),O.__webglDepthbuffer===void 0)O.__webglDepthbuffer=s.createRenderbuffer(),ct(O.__webglDepthbuffer,V,!1);else{const mt=V.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=O.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ut),s.framebufferRenderbuffer(s.FRAMEBUFFER,mt,s.RENDERBUFFER,ut)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ct(V,O,Y){const nt=n.get(V);O!==void 0&&Q(nt.__webglFramebuffer,V,V.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&At(V)}function H(V){const O=V.texture,Y=n.get(V),nt=n.get(O);V.addEventListener("dispose",g);const mt=V.textures,ut=V.isWebGLCubeRenderTarget===!0,Gt=mt.length>1;if(Gt||(nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture()),nt.__version=O.version,o.memory.textures++),ut){Y.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(O.mipmaps&&O.mipmaps.length>0){Y.__webglFramebuffer[Et]=[];for(let zt=0;zt<O.mipmaps.length;zt++)Y.__webglFramebuffer[Et][zt]=s.createFramebuffer()}else Y.__webglFramebuffer[Et]=s.createFramebuffer()}else{if(O.mipmaps&&O.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Et=0;Et<O.mipmaps.length;Et++)Y.__webglFramebuffer[Et]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(Gt)for(let Et=0,zt=mt.length;Et<zt;Et++){const kt=n.get(mt[Et]);kt.__webglTexture===void 0&&(kt.__webglTexture=s.createTexture(),o.memory.textures++)}if(V.samples>0&&gt(V)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Et=0;Et<mt.length;Et++){const zt=mt[Et];Y.__webglColorRenderbuffer[Et]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[Et]);const kt=r.convert(zt.format,zt.colorSpace),_t=r.convert(zt.type),Dt=C(zt.internalFormat,kt,_t,zt.colorSpace,V.isXRRenderTarget===!0),Kt=vt(V);s.renderbufferStorageMultisample(s.RENDERBUFFER,Kt,Dt,V.width,V.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,Y.__webglColorRenderbuffer[Et])}s.bindRenderbuffer(s.RENDERBUFFER,null),V.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),ct(Y.__webglDepthRenderbuffer,V,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ut){e.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture),G(s.TEXTURE_CUBE_MAP,O);for(let Et=0;Et<6;Et++)if(O.mipmaps&&O.mipmaps.length>0)for(let zt=0;zt<O.mipmaps.length;zt++)Q(Y.__webglFramebuffer[Et][zt],V,O,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,zt);else Q(Y.__webglFramebuffer[Et],V,O,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);v(O)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Gt){for(let Et=0,zt=mt.length;Et<zt;Et++){const kt=mt[Et],_t=n.get(kt);let Dt=s.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(Dt=V.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Dt,_t.__webglTexture),G(Dt,kt),Q(Y.__webglFramebuffer,V,kt,s.COLOR_ATTACHMENT0+Et,Dt,0),v(kt)&&m(Dt)}e.unbindTexture()}else{let Et=s.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(Et=V.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Et,nt.__webglTexture),G(Et,O),O.mipmaps&&O.mipmaps.length>0)for(let zt=0;zt<O.mipmaps.length;zt++)Q(Y.__webglFramebuffer[zt],V,O,s.COLOR_ATTACHMENT0,Et,zt);else Q(Y.__webglFramebuffer,V,O,s.COLOR_ATTACHMENT0,Et,0);v(O)&&m(Et),e.unbindTexture()}V.depthBuffer&&At(V)}function ft(V){const O=V.textures;for(let Y=0,nt=O.length;Y<nt;Y++){const mt=O[Y];if(v(mt)){const ut=A(V),Gt=n.get(mt).__webglTexture;e.bindTexture(ut,Gt),m(ut),e.unbindTexture()}}}const it=[],ot=[];function at(V){if(V.samples>0){if(gt(V)===!1){const O=V.textures,Y=V.width,nt=V.height;let mt=s.COLOR_BUFFER_BIT;const ut=V.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Gt=n.get(V),Et=O.length>1;if(Et)for(let kt=0;kt<O.length;kt++)e.bindFramebuffer(s.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+kt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+kt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer);const zt=V.texture.mipmaps;zt&&zt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let kt=0;kt<O.length;kt++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(mt|=s.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(mt|=s.STENCIL_BUFFER_BIT)),Et){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Gt.__webglColorRenderbuffer[kt]);const _t=n.get(O[kt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,_t,0)}s.blitFramebuffer(0,0,Y,nt,0,0,Y,nt,mt,s.NEAREST),l===!0&&(it.length=0,ot.length=0,it.push(s.COLOR_ATTACHMENT0+kt),V.depthBuffer&&V.resolveDepthBuffer===!1&&(it.push(ut),ot.push(ut),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ot)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Et)for(let kt=0;kt<O.length;kt++){e.bindFramebuffer(s.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+kt,s.RENDERBUFFER,Gt.__webglColorRenderbuffer[kt]);const _t=n.get(O[kt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+kt,s.TEXTURE_2D,_t,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.resolveDepthBuffer===!1&&l){const O=V.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[O])}}}function vt(V){return Math.min(i.maxSamples,V.samples)}function gt(V){const O=n.get(V);return V.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&O.__useRenderToTexture!==!1}function bt(V){const O=o.render.frame;f.get(V)!==O&&(f.set(V,O),V.update())}function Xt(V,O){const Y=V.colorSpace,nt=V.format,mt=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||Y!==Ws&&Y!==gi&&(fe.getTransfer(Y)===_e?(nt!==Un||mt!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),O}function Ht(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(c.width=V.naturalWidth||V.width,c.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(c.width=V.displayWidth,c.height=V.displayHeight):(c.width=V.width,c.height=V.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=F,this.setTexture2D=I,this.setTexture2DArray=S,this.setTexture3D=y,this.setTextureCube=R,this.rebindTextures=Ct,this.setupRenderTarget=H,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=gt}function Og(s,t){function e(n,i=gi){let r;const o=fe.getTransfer(i);if(n===zn)return s.UNSIGNED_BYTE;if(n===Yl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Zl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Sh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===bh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===yh)return s.BYTE;if(n===Mh)return s.SHORT;if(n===br)return s.UNSIGNED_SHORT;if(n===jl)return s.INT;if(n===as)return s.UNSIGNED_INT;if(n===Kn)return s.FLOAT;if(n===Zs)return s.HALF_FLOAT;if(n===wh)return s.ALPHA;if(n===Eh)return s.RGB;if(n===Un)return s.RGBA;if(n===Er)return s.DEPTH_COMPONENT;if(n===Tr)return s.DEPTH_STENCIL;if(n===Kl)return s.RED;if(n===$l)return s.RED_INTEGER;if(n===Th)return s.RG;if(n===Jl)return s.RG_INTEGER;if(n===Ql)return s.RGBA_INTEGER;if(n===Po||n===Lo||n===Io||n===Do)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cl||n===fl||n===hl||n===ul)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dl||n===pl||n===ml)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dl||n===pl)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ml)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gl||n===vl||n===_l||n===xl||n===yl||n===Ml||n===Sl||n===bl||n===wl||n===El||n===Tl||n===Al||n===Rl||n===Cl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_l)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ml)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===El)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Al)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pl||n===Ll||n===Il)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Pl)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dl||n===Nl||n===Ul||n===Fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Bg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zg=`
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

}`;class kg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Vh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new kn({vertexShader:Bg,fragmentShader:zg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ln(new ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Vg extends Ks{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,u=null,h=null,d=null,x=null;const w=typeof XRWebGLBinding<"u",v=new kg,m={},A=e.getContextAttributes();let C=null,b=null;const T=[],p=[],g=new wt;let _=null;const M=new un;M.viewport=new pe;const E=new un;E.viewport=new pe;const D=[M,E],F=new lp;let L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let q=T[W];return q===void 0&&(q=new Ca,T[W]=q),q.getTargetRaySpace()},this.getControllerGrip=function(W){let q=T[W];return q===void 0&&(q=new Ca,T[W]=q),q.getGripSpace()},this.getHand=function(W){let q=T[W];return q===void 0&&(q=new Ca,T[W]=q),q.getHandSpace()};function I(W){const q=p.indexOf(W.inputSource);if(q===-1)return;const Q=T[q];Q!==void 0&&(Q.update(W.inputSource,W.frame,c||o),Q.dispatchEvent({type:W.type,data:W.inputSource}))}function S(){i.removeEventListener("select",I),i.removeEventListener("selectstart",I),i.removeEventListener("selectend",I),i.removeEventListener("squeeze",I),i.removeEventListener("squeezestart",I),i.removeEventListener("squeezeend",I),i.removeEventListener("end",S),i.removeEventListener("inputsourceschange",y);for(let W=0;W<T.length;W++){const q=p[W];q!==null&&(p[W]=null,T[W].disconnect(q))}L=null,N=null,v.reset();for(const W in m)delete m[W];t.setRenderTarget(C),d=null,h=null,u=null,i=null,b=null,J.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(g.width,g.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&w&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(C=t.getRenderTarget(),i.addEventListener("select",I),i.addEventListener("selectstart",I),i.addEventListener("selectend",I),i.addEventListener("squeeze",I),i.addEventListener("squeezestart",I),i.addEventListener("squeezeend",I),i.addEventListener("end",S),i.addEventListener("inputsourceschange",y),A.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(g),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,ct=null,dt=null;A.depth&&(dt=A.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=A.stencil?Tr:Er,ct=A.stencil?wr:as);const At={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(At),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),b=new zi(h.textureWidth,h.textureHeight,{format:Un,type:zn,depthTexture:new kh(h.textureWidth,h.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:A.stencil,colorSpace:t.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const Q={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,Q),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new zi(d.framebufferWidth,d.framebufferHeight,{format:Un,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),J.setContext(i),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function y(W){for(let q=0;q<W.removed.length;q++){const Q=W.removed[q],ct=p.indexOf(Q);ct>=0&&(p[ct]=null,T[ct].disconnect(Q))}for(let q=0;q<W.added.length;q++){const Q=W.added[q];let ct=p.indexOf(Q);if(ct===-1){for(let At=0;At<T.length;At++)if(At>=p.length){p.push(Q),ct=At;break}else if(p[At]===null){p[At]=Q,ct=At;break}if(ct===-1)break}const dt=T[ct];dt&&dt.connect(Q)}}const R=new X,P=new X;function U(W,q,Q){R.setFromMatrixPosition(q.matrixWorld),P.setFromMatrixPosition(Q.matrixWorld);const ct=R.distanceTo(P),dt=q.projectionMatrix.elements,At=Q.projectionMatrix.elements,Ct=dt[14]/(dt[10]-1),H=dt[14]/(dt[10]+1),ft=(dt[9]+1)/dt[5],it=(dt[9]-1)/dt[5],ot=(dt[8]-1)/dt[0],at=(At[8]+1)/At[0],vt=Ct*ot,gt=Ct*at,bt=ct/(-ot+at),Xt=bt*-ot;if(q.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Xt),W.translateZ(bt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),dt[10]===-1)W.projectionMatrix.copy(q.projectionMatrix),W.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{const Ht=Ct+bt,V=H+bt,O=vt-Xt,Y=gt+(ct-Xt),nt=ft*H/V*Ht,mt=it*H/V*Ht;W.projectionMatrix.makePerspective(O,Y,nt,mt,Ht,V),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function k(W,q){q===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(q.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let q=W.near,Q=W.far;v.texture!==null&&(v.depthNear>0&&(q=v.depthNear),v.depthFar>0&&(Q=v.depthFar)),F.near=E.near=M.near=q,F.far=E.far=M.far=Q,(L!==F.near||N!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),L=F.near,N=F.far),F.layers.mask=W.layers.mask|6,M.layers.mask=F.layers.mask&3,E.layers.mask=F.layers.mask&5;const ct=W.parent,dt=F.cameras;k(F,ct);for(let At=0;At<dt.length;At++)k(dt[At],ct);dt.length===2?U(F,M,E):F.projectionMatrix.copy(M.projectionMatrix),G(W,F,ct)};function G(W,q,Q){Q===null?W.matrix.copy(q.matrixWorld):(W.matrix.copy(Q.matrixWorld),W.matrix.invert(),W.matrix.multiply(q.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(q.projectionMatrix),W.projectionMatrixInverse.copy(q.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ar*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(W){l=W,h!==null&&(h.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(F)},this.getCameraTexture=function(W){return m[W]};let tt=null;function et(W,q){if(f=q.getViewerPose(c||o),x=q,f!==null){const Q=f.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let ct=!1;Q.length!==F.cameras.length&&(F.cameras.length=0,ct=!0);for(let H=0;H<Q.length;H++){const ft=Q[H];let it=null;if(d!==null)it=d.getViewport(ft);else{const at=u.getViewSubImage(h,ft);it=at.viewport,H===0&&(t.setRenderTargetTextures(b,at.colorTexture,at.depthStencilTexture),t.setRenderTarget(b))}let ot=D[H];ot===void 0&&(ot=new un,ot.layers.enable(H),ot.viewport=new pe,D[H]=ot),ot.matrix.fromArray(ft.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(ft.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(it.x,it.y,it.width,it.height),H===0&&(F.matrix.copy(ot.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),ct===!0&&F.cameras.push(ot)}const dt=i.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&w){u=n.getBinding();const H=u.getDepthInformation(Q[0]);H&&H.isValid&&H.texture&&v.init(H,i.renderState)}if(dt&&dt.includes("camera-access")&&w){t.state.unbindTexture(),u=n.getBinding();for(let H=0;H<Q.length;H++){const ft=Q[H].camera;if(ft){let it=m[ft];it||(it=new Vh,m[ft]=it);const ot=u.getCameraImage(ft);it.sourceTexture=ot}}}}for(let Q=0;Q<T.length;Q++){const ct=p[Q],dt=T[Q];ct!==null&&dt!==void 0&&dt.update(ct,q,c||o)}tt&&tt(W,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),x=null}const J=new Qh;J.setAnimationLoop(et),this.setAnimationLoop=function(W){tt=W},this.dispose=function(){}}}const Zi=new Qn,Hg=new ge;function Gg(s,t){function e(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function n(v,m){m.color.getRGB(v.fogColor.value,Fh(s)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function i(v,m,A,C,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(v,m):m.isMeshToonMaterial?(r(v,m),u(v,m)):m.isMeshPhongMaterial?(r(v,m),f(v,m)):m.isMeshStandardMaterial?(r(v,m),h(v,m),m.isMeshPhysicalMaterial&&d(v,m,b)):m.isMeshMatcapMaterial?(r(v,m),x(v,m)):m.isMeshDepthMaterial?r(v,m):m.isMeshDistanceMaterial?(r(v,m),w(v,m)):m.isMeshNormalMaterial?r(v,m):m.isLineBasicMaterial?(o(v,m),m.isLineDashedMaterial&&a(v,m)):m.isPointsMaterial?l(v,m,A,C):m.isSpriteMaterial?c(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,e(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,e(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,e(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===cn&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,e(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===cn&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,e(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,e(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);const A=t.get(m),C=A.envMap,b=A.envMapRotation;C&&(v.envMap.value=C,Zi.copy(b),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),v.envMapRotation.value.setFromMatrix4(Hg.makeRotationFromEuler(Zi)),v.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,v.aoMapTransform))}function o(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,e(m.map,v.mapTransform))}function a(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function l(v,m,A,C){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*A,v.scale.value=C*.5,m.map&&(v.map.value=m.map,e(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,e(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function c(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,e(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,e(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function f(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function u(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function h(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function d(v,m,A){v.ior.value=m.ior,m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===cn&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=A.texture,v.transmissionSamplerSize.value.set(A.width,A.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,v.specularIntensityMapTransform))}function x(v,m){m.matcap&&(v.matcap.value=m.matcap)}function w(v,m){const A=t.get(m).light;v.referencePosition.value.setFromMatrixPosition(A.matrixWorld),v.nearDistance.value=A.shadow.camera.near,v.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Wg(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,C){const b=C.program;n.uniformBlockBinding(A,b)}function c(A,C){let b=i[A.id];b===void 0&&(x(A),b=f(A),i[A.id]=b,A.addEventListener("dispose",v));const T=C.program;n.updateUBOMapping(A,T);const p=t.render.frame;r[A.id]!==p&&(h(A),r[A.id]=p)}function f(A){const C=u();A.__bindingPointIndex=C;const b=s.createBuffer(),T=A.__size,p=A.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,T,p),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,C,b),b}function u(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(A){const C=i[A.id],b=A.uniforms,T=A.__cache;s.bindBuffer(s.UNIFORM_BUFFER,C);for(let p=0,g=b.length;p<g;p++){const _=Array.isArray(b[p])?b[p]:[b[p]];for(let M=0,E=_.length;M<E;M++){const D=_[M];if(d(D,p,M,T)===!0){const F=D.__offset,L=Array.isArray(D.value)?D.value:[D.value];let N=0;for(let I=0;I<L.length;I++){const S=L[I],y=w(S);typeof S=="number"||typeof S=="boolean"?(D.__data[0]=S,s.bufferSubData(s.UNIFORM_BUFFER,F+N,D.__data)):S.isMatrix3?(D.__data[0]=S.elements[0],D.__data[1]=S.elements[1],D.__data[2]=S.elements[2],D.__data[3]=0,D.__data[4]=S.elements[3],D.__data[5]=S.elements[4],D.__data[6]=S.elements[5],D.__data[7]=0,D.__data[8]=S.elements[6],D.__data[9]=S.elements[7],D.__data[10]=S.elements[8],D.__data[11]=0):(S.toArray(D.__data,N),N+=y.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,D.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(A,C,b,T){const p=A.value,g=C+"_"+b;if(T[g]===void 0)return typeof p=="number"||typeof p=="boolean"?T[g]=p:T[g]=p.clone(),!0;{const _=T[g];if(typeof p=="number"||typeof p=="boolean"){if(_!==p)return T[g]=p,!0}else if(_.equals(p)===!1)return _.copy(p),!0}return!1}function x(A){const C=A.uniforms;let b=0;const T=16;for(let g=0,_=C.length;g<_;g++){const M=Array.isArray(C[g])?C[g]:[C[g]];for(let E=0,D=M.length;E<D;E++){const F=M[E],L=Array.isArray(F.value)?F.value:[F.value];for(let N=0,I=L.length;N<I;N++){const S=L[N],y=w(S),R=b%T,P=R%y.boundary,U=R+P;b+=P,U!==0&&T-U<y.storage&&(b+=T-U),F.__data=new Float32Array(y.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=b,b+=y.storage}}}const p=b%T;return p>0&&(b+=T-p),A.__size=b,A.__cache={},this}function w(A){const C={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(C.boundary=4,C.storage=4):A.isVector2?(C.boundary=8,C.storage=8):A.isVector3||A.isColor?(C.boundary=16,C.storage=12):A.isVector4?(C.boundary=16,C.storage=16):A.isMatrix3?(C.boundary=48,C.storage=48):A.isMatrix4?(C.boundary=64,C.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),C}function v(A){const C=A.target;C.removeEventListener("dispose",v);const b=o.indexOf(C.__bindingPointIndex);o.splice(b,1),s.deleteBuffer(i[C.id]),delete i[C.id],delete r[C.id]}function m(){for(const A in i)s.deleteBuffer(i[A]);o=[],i={},r={}}return{bind:l,update:c,dispose:m}}class Xg{constructor(t={}){const{canvas:e=Xd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const x=new Uint32Array(4),w=new Int32Array(4);let v=null,m=null;const A=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let T=!1;this._outputColorSpace=xn;let p=0,g=0,_=null,M=-1,E=null;const D=new pe,F=new pe;let L=null;const N=new te(0);let I=0,S=e.width,y=e.height,R=1,P=null,U=null;const k=new pe(0,0,S,y),G=new pe(0,0,S,y);let tt=!1;const et=new sc;let J=!1,W=!1;const q=new ge,Q=new X,ct=new pe,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let At=!1;function Ct(){return _===null?R:1}let H=n;function ft(z,K){return e.getContext(z,K)}try{const z={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Xl}`),e.addEventListener("webglcontextlost",Rt,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",xt,!1),H===null){const K="webgl2";if(H=ft(K,z),H===null)throw ft(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}let it,ot,at,vt,gt,bt,Xt,Ht,V,O,Y,nt,mt,ut,Gt,Et,zt,kt,_t,Dt,Kt,Wt,Lt,ee;function j(){it=new e2(H),it.init(),Wt=new Og(H,it),ot=new Ym(H,it,t,Wt),at=new Ug(H,it),ot.reversedDepthBuffer&&h&&at.buffers.depth.setReversed(!0),vt=new s2(H),gt=new Sg,bt=new Fg(H,it,at,gt,ot,Wt,vt),Xt=new Km(b),Ht=new t2(b),V=new fp(H),Lt=new qm(H,V),O=new n2(H,V,vt,Lt),Y=new o2(H,O,V,vt),_t=new r2(H,ot,bt),Et=new Zm(gt),nt=new Mg(b,Xt,Ht,it,ot,Lt,Et),mt=new Gg(b,gt),ut=new wg,Gt=new Pg(it),kt=new Xm(b,Xt,Ht,at,Y,d,l),zt=new Dg(b,Y,ot),ee=new Wg(H,vt,ot,at),Dt=new jm(H,it,vt),Kt=new i2(H,it,vt),vt.programs=nt.programs,b.capabilities=ot,b.extensions=it,b.properties=gt,b.renderLists=ut,b.shadowMap=zt,b.state=at,b.info=vt}j();const St=new Vg(b,H);this.xr=St,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const z=it.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){const z=it.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(z){z!==void 0&&(R=z,this.setSize(S,y,!1))},this.getSize=function(z){return z.set(S,y)},this.setSize=function(z,K,st=!0){if(St.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}S=z,y=K,e.width=Math.floor(z*R),e.height=Math.floor(K*R),st===!0&&(e.style.width=z+"px",e.style.height=K+"px"),this.setViewport(0,0,z,K)},this.getDrawingBufferSize=function(z){return z.set(S*R,y*R).floor()},this.setDrawingBufferSize=function(z,K,st){S=z,y=K,R=st,e.width=Math.floor(z*st),e.height=Math.floor(K*st),this.setViewport(0,0,z,K)},this.getCurrentViewport=function(z){return z.copy(D)},this.getViewport=function(z){return z.copy(k)},this.setViewport=function(z,K,st,rt){z.isVector4?k.set(z.x,z.y,z.z,z.w):k.set(z,K,st,rt),at.viewport(D.copy(k).multiplyScalar(R).round())},this.getScissor=function(z){return z.copy(G)},this.setScissor=function(z,K,st,rt){z.isVector4?G.set(z.x,z.y,z.z,z.w):G.set(z,K,st,rt),at.scissor(F.copy(G).multiplyScalar(R).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(z){at.setScissorTest(tt=z)},this.setOpaqueSort=function(z){P=z},this.setTransparentSort=function(z){U=z},this.getClearColor=function(z){return z.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(z=!0,K=!0,st=!0){let rt=0;if(z){let $=!1;if(_!==null){const yt=_.texture.format;$=yt===Ql||yt===Jl||yt===$l}if($){const yt=_.texture.type,It=yt===zn||yt===as||yt===br||yt===wr||yt===Yl||yt===Zl,Bt=kt.getClearColor(),Nt=kt.getClearAlpha(),Zt=Bt.r,$t=Bt.g,jt=Bt.b;It?(x[0]=Zt,x[1]=$t,x[2]=jt,x[3]=Nt,H.clearBufferuiv(H.COLOR,0,x)):(w[0]=Zt,w[1]=$t,w[2]=jt,w[3]=Nt,H.clearBufferiv(H.COLOR,0,w))}else rt|=H.COLOR_BUFFER_BIT}K&&(rt|=H.DEPTH_BUFFER_BIT),st&&(rt|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),kt.dispose(),ut.dispose(),Gt.dispose(),gt.dispose(),Xt.dispose(),Ht.dispose(),Y.dispose(),Lt.dispose(),ee.dispose(),nt.dispose(),St.dispose(),St.removeEventListener("sessionstart",Hn),St.removeEventListener("sessionend",Cc),Hi.stop()};function Rt(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ot(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const z=vt.autoReset,K=zt.enabled,st=zt.autoUpdate,rt=zt.needsUpdate,$=zt.type;j(),vt.autoReset=z,zt.enabled=K,zt.autoUpdate=st,zt.needsUpdate=rt,zt.type=$}function xt(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function pt(z){const K=z.target;K.removeEventListener("dispose",pt),Vt(K)}function Vt(z){Qt(z),gt.remove(z)}function Qt(z){const K=gt.get(z).programs;K!==void 0&&(K.forEach(function(st){nt.releaseProgram(st)}),z.isShaderMaterial&&nt.releaseShaderCache(z))}this.renderBufferDirect=function(z,K,st,rt,$,yt){K===null&&(K=dt);const It=$.isMesh&&$.matrixWorld.determinant()<0,Bt=Fu(z,K,st,rt,$);at.setMaterial(rt,It);let Nt=st.index,Zt=1;if(rt.wireframe===!0){if(Nt=O.getWireframeAttribute(st),Nt===void 0)return;Zt=2}const $t=st.drawRange,jt=st.attributes.position;let re=$t.start*Zt,ve=($t.start+$t.count)*Zt;yt!==null&&(re=Math.max(re,yt.start*Zt),ve=Math.min(ve,(yt.start+yt.count)*Zt)),Nt!==null?(re=Math.max(re,0),ve=Math.min(ve,Nt.count)):jt!=null&&(re=Math.max(re,0),ve=Math.min(ve,jt.count));const Ie=ve-re;if(Ie<0||Ie===1/0)return;Lt.setup($,rt,Bt,st,Nt);let be,ye=Dt;if(Nt!==null&&(be=V.get(Nt),ye=Kt,ye.setIndex(be)),$.isMesh)rt.wireframe===!0?(at.setLineWidth(rt.wireframeLinewidth*Ct()),ye.setMode(H.LINES)):ye.setMode(H.TRIANGLES);else if($.isLine){let Yt=rt.linewidth;Yt===void 0&&(Yt=1),at.setLineWidth(Yt*Ct()),$.isLineSegments?ye.setMode(H.LINES):$.isLineLoop?ye.setMode(H.LINE_LOOP):ye.setMode(H.LINE_STRIP)}else $.isPoints?ye.setMode(H.POINTS):$.isSprite&&ye.setMode(H.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Rr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))ye.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Yt=$._multiDrawStarts,Re=$._multiDrawCounts,ce=$._multiDrawCount,pn=Nt?V.get(Nt).bytesPerElement:1,hs=gt.get(rt).currentProgram.getUniforms();for(let mn=0;mn<ce;mn++)hs.setValue(H,"_gl_DrawID",mn),ye.render(Yt[mn]/pn,Re[mn])}else if($.isInstancedMesh)ye.renderInstances(re,Ie,$.count);else if(st.isInstancedBufferGeometry){const Yt=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Re=Math.min(st.instanceCount,Yt);ye.renderInstances(re,Ie,Re)}else ye.render(re,Ie)};function Se(z,K,st){z.transparent===!0&&z.side===Ke&&z.forceSinglePass===!1?(z.side=cn,z.needsUpdate=!0,$r(z,K,st),z.side=Bi,z.needsUpdate=!0,$r(z,K,st),z.side=Ke):$r(z,K,st)}this.compile=function(z,K,st=null){st===null&&(st=z),m=Gt.get(st),m.init(K),C.push(m),st.traverseVisible(function($){$.isLight&&$.layers.test(K.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),z!==st&&z.traverseVisible(function($){$.isLight&&$.layers.test(K.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),m.setupLights();const rt=new Set;return z.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const yt=$.material;if(yt)if(Array.isArray(yt))for(let It=0;It<yt.length;It++){const Bt=yt[It];Se(Bt,st,$),rt.add(Bt)}else Se(yt,st,$),rt.add(yt)}),m=C.pop(),rt},this.compileAsync=function(z,K,st=null){const rt=this.compile(z,K,st);return new Promise($=>{function yt(){if(rt.forEach(function(It){gt.get(It).currentProgram.isReady()&&rt.delete(It)}),rt.size===0){$(z);return}setTimeout(yt,10)}it.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let de=null;function ii(z){de&&de(z)}function Hn(){Hi.stop()}function Cc(){Hi.start()}const Hi=new Qh;Hi.setAnimationLoop(ii),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(z){de=z,St.setAnimationLoop(z),z===null?Hi.stop():Hi.start()},St.addEventListener("sessionstart",Hn),St.addEventListener("sessionend",Cc),this.render=function(z,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(St.cameraAutoUpdate===!0&&St.updateCamera(K),K=St.getCamera()),z.isScene===!0&&z.onBeforeRender(b,z,K,_),m=Gt.get(z,C.length),m.init(K),C.push(m),q.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),et.setFromProjectionMatrix(q,$n,K.reversedDepth),W=this.localClippingEnabled,J=Et.init(this.clippingPlanes,W),v=ut.get(z,A.length),v.init(),A.push(v),St.enabled===!0&&St.isPresenting===!0){const yt=b.xr.getDepthSensingMesh();yt!==null&&oa(yt,K,-1/0,b.sortObjects)}oa(z,K,0,b.sortObjects),v.finish(),b.sortObjects===!0&&v.sort(P,U),At=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,At&&kt.addToRenderList(v,z),this.info.render.frame++,J===!0&&Et.beginShadows();const st=m.state.shadowsArray;zt.render(st,z,K),J===!0&&Et.endShadows(),this.info.autoReset===!0&&this.info.reset();const rt=v.opaque,$=v.transmissive;if(m.setupLights(),K.isArrayCamera){const yt=K.cameras;if($.length>0)for(let It=0,Bt=yt.length;It<Bt;It++){const Nt=yt[It];Lc(rt,$,z,Nt)}At&&kt.render(z);for(let It=0,Bt=yt.length;It<Bt;It++){const Nt=yt[It];Pc(v,z,Nt,Nt.viewport)}}else $.length>0&&Lc(rt,$,z,K),At&&kt.render(z),Pc(v,z,K);_!==null&&g===0&&(bt.updateMultisampleRenderTarget(_),bt.updateRenderTargetMipmap(_)),z.isScene===!0&&z.onAfterRender(b,z,K),Lt.resetDefaultState(),M=-1,E=null,C.pop(),C.length>0?(m=C[C.length-1],J===!0&&Et.setGlobalState(b.clippingPlanes,m.state.camera)):m=null,A.pop(),A.length>0?v=A[A.length-1]:v=null};function oa(z,K,st,rt){if(z.visible===!1)return;if(z.layers.test(K.layers)){if(z.isGroup)st=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(K);else if(z.isLight)m.pushLight(z),z.castShadow&&m.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||et.intersectsSprite(z)){rt&&ct.setFromMatrixPosition(z.matrixWorld).applyMatrix4(q);const It=Y.update(z),Bt=z.material;Bt.visible&&v.push(z,It,Bt,st,ct.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||et.intersectsObject(z))){const It=Y.update(z),Bt=z.material;if(rt&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),ct.copy(z.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),ct.copy(It.boundingSphere.center)),ct.applyMatrix4(z.matrixWorld).applyMatrix4(q)),Array.isArray(Bt)){const Nt=It.groups;for(let Zt=0,$t=Nt.length;Zt<$t;Zt++){const jt=Nt[Zt],re=Bt[jt.materialIndex];re&&re.visible&&v.push(z,It,re,st,ct.z,jt)}}else Bt.visible&&v.push(z,It,Bt,st,ct.z,null)}}const yt=z.children;for(let It=0,Bt=yt.length;It<Bt;It++)oa(yt[It],K,st,rt)}function Pc(z,K,st,rt){const $=z.opaque,yt=z.transmissive,It=z.transparent;m.setupLightsView(st),J===!0&&Et.setGlobalState(b.clippingPlanes,st),rt&&at.viewport(D.copy(rt)),$.length>0&&Kr($,K,st),yt.length>0&&Kr(yt,K,st),It.length>0&&Kr(It,K,st),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Lc(z,K,st,rt){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[rt.id]===void 0&&(m.state.transmissionRenderTarget[rt.id]=new zi(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?Zs:zn,minFilter:ns,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));const yt=m.state.transmissionRenderTarget[rt.id],It=rt.viewport||D;yt.setSize(It.z*b.transmissionResolutionScale,It.w*b.transmissionResolutionScale);const Bt=b.getRenderTarget(),Nt=b.getActiveCubeFace(),Zt=b.getActiveMipmapLevel();b.setRenderTarget(yt),b.getClearColor(N),I=b.getClearAlpha(),I<1&&b.setClearColor(16777215,.5),b.clear(),At&&kt.render(st);const $t=b.toneMapping;b.toneMapping=Fi;const jt=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),m.setupLightsView(rt),J===!0&&Et.setGlobalState(b.clippingPlanes,rt),Kr(z,st,rt),bt.updateMultisampleRenderTarget(yt),bt.updateRenderTargetMipmap(yt),it.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let ve=0,Ie=K.length;ve<Ie;ve++){const be=K[ve],ye=be.object,Yt=be.geometry,Re=be.material,ce=be.group;if(Re.side===Ke&&ye.layers.test(rt.layers)){const pn=Re.side;Re.side=cn,Re.needsUpdate=!0,Ic(ye,st,rt,Yt,Re,ce),Re.side=pn,Re.needsUpdate=!0,re=!0}}re===!0&&(bt.updateMultisampleRenderTarget(yt),bt.updateRenderTargetMipmap(yt))}b.setRenderTarget(Bt,Nt,Zt),b.setClearColor(N,I),jt!==void 0&&(rt.viewport=jt),b.toneMapping=$t}function Kr(z,K,st){const rt=K.isScene===!0?K.overrideMaterial:null;for(let $=0,yt=z.length;$<yt;$++){const It=z[$],Bt=It.object,Nt=It.geometry,Zt=It.group;let $t=It.material;$t.allowOverride===!0&&rt!==null&&($t=rt),Bt.layers.test(st.layers)&&Ic(Bt,K,st,Nt,$t,Zt)}}function Ic(z,K,st,rt,$,yt){z.onBeforeRender(b,K,st,rt,$,yt),z.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),$.onBeforeRender(b,K,st,rt,z,yt),$.transparent===!0&&$.side===Ke&&$.forceSinglePass===!1?($.side=cn,$.needsUpdate=!0,b.renderBufferDirect(st,K,rt,$,z,yt),$.side=Bi,$.needsUpdate=!0,b.renderBufferDirect(st,K,rt,$,z,yt),$.side=Ke):b.renderBufferDirect(st,K,rt,$,z,yt),z.onAfterRender(b,K,st,rt,$,yt)}function $r(z,K,st){K.isScene!==!0&&(K=dt);const rt=gt.get(z),$=m.state.lights,yt=m.state.shadowsArray,It=$.state.version,Bt=nt.getParameters(z,$.state,yt,K,st),Nt=nt.getProgramCacheKey(Bt);let Zt=rt.programs;rt.environment=z.isMeshStandardMaterial?K.environment:null,rt.fog=K.fog,rt.envMap=(z.isMeshStandardMaterial?Ht:Xt).get(z.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&z.envMap===null?K.environmentRotation:z.envMapRotation,Zt===void 0&&(z.addEventListener("dispose",pt),Zt=new Map,rt.programs=Zt);let $t=Zt.get(Nt);if($t!==void 0){if(rt.currentProgram===$t&&rt.lightsStateVersion===It)return Nc(z,Bt),$t}else Bt.uniforms=nt.getUniforms(z),z.onBeforeCompile(Bt,b),$t=nt.acquireProgram(Bt,Nt),Zt.set(Nt,$t),rt.uniforms=Bt.uniforms;const jt=rt.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(jt.clippingPlanes=Et.uniform),Nc(z,Bt),rt.needsLights=Bu(z),rt.lightsStateVersion=It,rt.needsLights&&(jt.ambientLightColor.value=$.state.ambient,jt.lightProbe.value=$.state.probe,jt.directionalLights.value=$.state.directional,jt.directionalLightShadows.value=$.state.directionalShadow,jt.spotLights.value=$.state.spot,jt.spotLightShadows.value=$.state.spotShadow,jt.rectAreaLights.value=$.state.rectArea,jt.ltc_1.value=$.state.rectAreaLTC1,jt.ltc_2.value=$.state.rectAreaLTC2,jt.pointLights.value=$.state.point,jt.pointLightShadows.value=$.state.pointShadow,jt.hemisphereLights.value=$.state.hemi,jt.directionalShadowMap.value=$.state.directionalShadowMap,jt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,jt.spotShadowMap.value=$.state.spotShadowMap,jt.spotLightMatrix.value=$.state.spotLightMatrix,jt.spotLightMap.value=$.state.spotLightMap,jt.pointShadowMap.value=$.state.pointShadowMap,jt.pointShadowMatrix.value=$.state.pointShadowMatrix),rt.currentProgram=$t,rt.uniformsList=null,$t}function Dc(z){if(z.uniformsList===null){const K=z.currentProgram.getUniforms();z.uniformsList=No.seqWithValue(K.seq,z.uniforms)}return z.uniformsList}function Nc(z,K){const st=gt.get(z);st.outputColorSpace=K.outputColorSpace,st.batching=K.batching,st.batchingColor=K.batchingColor,st.instancing=K.instancing,st.instancingColor=K.instancingColor,st.instancingMorph=K.instancingMorph,st.skinning=K.skinning,st.morphTargets=K.morphTargets,st.morphNormals=K.morphNormals,st.morphColors=K.morphColors,st.morphTargetsCount=K.morphTargetsCount,st.numClippingPlanes=K.numClippingPlanes,st.numIntersection=K.numClipIntersection,st.vertexAlphas=K.vertexAlphas,st.vertexTangents=K.vertexTangents,st.toneMapping=K.toneMapping}function Fu(z,K,st,rt,$){K.isScene!==!0&&(K=dt),bt.resetTextureUnits();const yt=K.fog,It=rt.isMeshStandardMaterial?K.environment:null,Bt=_===null?b.outputColorSpace:_.isXRRenderTarget===!0?_.texture.colorSpace:Ws,Nt=(rt.isMeshStandardMaterial?Ht:Xt).get(rt.envMap||It),Zt=rt.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,$t=!!st.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),jt=!!st.morphAttributes.position,re=!!st.morphAttributes.normal,ve=!!st.morphAttributes.color;let Ie=Fi;rt.toneMapped&&(_===null||_.isXRRenderTarget===!0)&&(Ie=b.toneMapping);const be=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,ye=be!==void 0?be.length:0,Yt=gt.get(rt),Re=m.state.lights;if(J===!0&&(W===!0||z!==E)){const rn=z===E&&rt.id===M;Et.setState(rt,z,rn)}let ce=!1;rt.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Re.state.version||Yt.outputColorSpace!==Bt||$.isBatchedMesh&&Yt.batching===!1||!$.isBatchedMesh&&Yt.batching===!0||$.isBatchedMesh&&Yt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Yt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Yt.instancing===!1||!$.isInstancedMesh&&Yt.instancing===!0||$.isSkinnedMesh&&Yt.skinning===!1||!$.isSkinnedMesh&&Yt.skinning===!0||$.isInstancedMesh&&Yt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Yt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Yt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Yt.instancingMorph===!1&&$.morphTexture!==null||Yt.envMap!==Nt||rt.fog===!0&&Yt.fog!==yt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==Et.numPlanes||Yt.numIntersection!==Et.numIntersection)||Yt.vertexAlphas!==Zt||Yt.vertexTangents!==$t||Yt.morphTargets!==jt||Yt.morphNormals!==re||Yt.morphColors!==ve||Yt.toneMapping!==Ie||Yt.morphTargetsCount!==ye)&&(ce=!0):(ce=!0,Yt.__version=rt.version);let pn=Yt.currentProgram;ce===!0&&(pn=$r(rt,K,$));let hs=!1,mn=!1,tr=!1;const Ce=pn.getUniforms(),bn=Yt.uniforms;if(at.useProgram(pn.program)&&(hs=!0,mn=!0,tr=!0),rt.id!==M&&(M=rt.id,mn=!0),hs||E!==z){at.buffers.depth.getReversed()&&z.reversedDepth!==!0&&(z._reversedDepth=!0,z.updateProjectionMatrix()),Ce.setValue(H,"projectionMatrix",z.projectionMatrix),Ce.setValue(H,"viewMatrix",z.matrixWorldInverse);const fn=Ce.map.cameraPosition;fn!==void 0&&fn.setValue(H,Q.setFromMatrixPosition(z.matrixWorld)),ot.logarithmicDepthBuffer&&Ce.setValue(H,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Ce.setValue(H,"isOrthographic",z.isOrthographicCamera===!0),E!==z&&(E=z,mn=!0,tr=!0)}if($.isSkinnedMesh){Ce.setOptional(H,$,"bindMatrix"),Ce.setOptional(H,$,"bindMatrixInverse");const rn=$.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Ce.setValue(H,"boneTexture",rn.boneTexture,bt))}$.isBatchedMesh&&(Ce.setOptional(H,$,"batchingTexture"),Ce.setValue(H,"batchingTexture",$._matricesTexture,bt),Ce.setOptional(H,$,"batchingIdTexture"),Ce.setValue(H,"batchingIdTexture",$._indirectTexture,bt),Ce.setOptional(H,$,"batchingColorTexture"),$._colorsTexture!==null&&Ce.setValue(H,"batchingColorTexture",$._colorsTexture,bt));const wn=st.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&_t.update($,st,pn),(mn||Yt.receiveShadow!==$.receiveShadow)&&(Yt.receiveShadow=$.receiveShadow,Ce.setValue(H,"receiveShadow",$.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(bn.envMap.value=Nt,bn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&K.environment!==null&&(bn.envMapIntensity.value=K.environmentIntensity),mn&&(Ce.setValue(H,"toneMappingExposure",b.toneMappingExposure),Yt.needsLights&&Ou(bn,tr),yt&&rt.fog===!0&&mt.refreshFogUniforms(bn,yt),mt.refreshMaterialUniforms(bn,rt,R,y,m.state.transmissionRenderTarget[z.id]),No.upload(H,Dc(Yt),bn,bt)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(No.upload(H,Dc(Yt),bn,bt),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Ce.setValue(H,"center",$.center),Ce.setValue(H,"modelViewMatrix",$.modelViewMatrix),Ce.setValue(H,"normalMatrix",$.normalMatrix),Ce.setValue(H,"modelMatrix",$.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){const rn=rt.uniformsGroups;for(let fn=0,aa=rn.length;fn<aa;fn++){const Gi=rn[fn];ee.update(Gi,pn),ee.bind(Gi,pn)}}return pn}function Ou(z,K){z.ambientLightColor.needsUpdate=K,z.lightProbe.needsUpdate=K,z.directionalLights.needsUpdate=K,z.directionalLightShadows.needsUpdate=K,z.pointLights.needsUpdate=K,z.pointLightShadows.needsUpdate=K,z.spotLights.needsUpdate=K,z.spotLightShadows.needsUpdate=K,z.rectAreaLights.needsUpdate=K,z.hemisphereLights.needsUpdate=K}function Bu(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return p},this.getActiveMipmapLevel=function(){return g},this.getRenderTarget=function(){return _},this.setRenderTargetTextures=function(z,K,st){const rt=gt.get(z);rt.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),gt.get(z.texture).__webglTexture=K,gt.get(z.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:st,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,K){const st=gt.get(z);st.__webglFramebuffer=K,st.__useDefaultFramebuffer=K===void 0};const zu=H.createFramebuffer();this.setRenderTarget=function(z,K=0,st=0){_=z,p=K,g=st;let rt=!0,$=null,yt=!1,It=!1;if(z){const Nt=gt.get(z);if(Nt.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(H.FRAMEBUFFER,null),rt=!1;else if(Nt.__webglFramebuffer===void 0)bt.setupRenderTarget(z);else if(Nt.__hasExternalTextures)bt.rebindTextures(z,gt.get(z.texture).__webglTexture,gt.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){const jt=z.depthTexture;if(Nt.__boundDepthTexture!==jt){if(jt!==null&&gt.has(jt)&&(z.width!==jt.image.width||z.height!==jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");bt.setupDepthRenderbuffer(z)}}const Zt=z.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(It=!0);const $t=gt.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray($t[K])?$=$t[K][st]:$=$t[K],yt=!0):z.samples>0&&bt.useMultisampledRTT(z)===!1?$=gt.get(z).__webglMultisampledFramebuffer:Array.isArray($t)?$=$t[st]:$=$t,D.copy(z.viewport),F.copy(z.scissor),L=z.scissorTest}else D.copy(k).multiplyScalar(R).floor(),F.copy(G).multiplyScalar(R).floor(),L=tt;if(st!==0&&($=zu),at.bindFramebuffer(H.FRAMEBUFFER,$)&&rt&&at.drawBuffers(z,$),at.viewport(D),at.scissor(F),at.setScissorTest(L),yt){const Nt=gt.get(z.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+K,Nt.__webglTexture,st)}else if(It){const Nt=K;for(let Zt=0;Zt<z.textures.length;Zt++){const $t=gt.get(z.textures[Zt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Zt,$t.__webglTexture,st,Nt)}}else if(z!==null&&st!==0){const Nt=gt.get(z.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Nt.__webglTexture,st)}M=-1},this.readRenderTargetPixels=function(z,K,st,rt,$,yt,It,Bt=0){if(!(z&&z.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=gt.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&It!==void 0&&(Nt=Nt[It]),Nt){at.bindFramebuffer(H.FRAMEBUFFER,Nt);try{const Zt=z.textures[Bt],$t=Zt.format,jt=Zt.type;if(!ot.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=z.width-rt&&st>=0&&st<=z.height-$&&(z.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Bt),H.readPixels(K,st,rt,$,Wt.convert($t),Wt.convert(jt),yt))}finally{const Zt=_!==null?gt.get(_).__webglFramebuffer:null;at.bindFramebuffer(H.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(z,K,st,rt,$,yt,It,Bt=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=gt.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&It!==void 0&&(Nt=Nt[It]),Nt)if(K>=0&&K<=z.width-rt&&st>=0&&st<=z.height-$){at.bindFramebuffer(H.FRAMEBUFFER,Nt);const Zt=z.textures[Bt],$t=Zt.format,jt=Zt.type;if(!ot.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const re=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,re),H.bufferData(H.PIXEL_PACK_BUFFER,yt.byteLength,H.STREAM_READ),z.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Bt),H.readPixels(K,st,rt,$,Wt.convert($t),Wt.convert(jt),0);const ve=_!==null?gt.get(_).__webglFramebuffer:null;at.bindFramebuffer(H.FRAMEBUFFER,ve);const Ie=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await qd(H,Ie,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,re),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,yt),H.deleteBuffer(re),H.deleteSync(Ie),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,K=null,st=0){const rt=Math.pow(2,-st),$=Math.floor(z.image.width*rt),yt=Math.floor(z.image.height*rt),It=K!==null?K.x:0,Bt=K!==null?K.y:0;bt.setTexture2D(z,0),H.copyTexSubImage2D(H.TEXTURE_2D,st,0,0,It,Bt,$,yt),at.unbindTexture()};const ku=H.createFramebuffer(),Vu=H.createFramebuffer();this.copyTextureToTexture=function(z,K,st=null,rt=null,$=0,yt=null){yt===null&&($!==0?(Rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),yt=$,$=0):yt=0);let It,Bt,Nt,Zt,$t,jt,re,ve,Ie;const be=z.isCompressedTexture?z.mipmaps[yt]:z.image;if(st!==null)It=st.max.x-st.min.x,Bt=st.max.y-st.min.y,Nt=st.isBox3?st.max.z-st.min.z:1,Zt=st.min.x,$t=st.min.y,jt=st.isBox3?st.min.z:0;else{const wn=Math.pow(2,-$);It=Math.floor(be.width*wn),Bt=Math.floor(be.height*wn),z.isDataArrayTexture?Nt=be.depth:z.isData3DTexture?Nt=Math.floor(be.depth*wn):Nt=1,Zt=0,$t=0,jt=0}rt!==null?(re=rt.x,ve=rt.y,Ie=rt.z):(re=0,ve=0,Ie=0);const ye=Wt.convert(K.format),Yt=Wt.convert(K.type);let Re;K.isData3DTexture?(bt.setTexture3D(K,0),Re=H.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(bt.setTexture2DArray(K,0),Re=H.TEXTURE_2D_ARRAY):(bt.setTexture2D(K,0),Re=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,K.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,K.unpackAlignment);const ce=H.getParameter(H.UNPACK_ROW_LENGTH),pn=H.getParameter(H.UNPACK_IMAGE_HEIGHT),hs=H.getParameter(H.UNPACK_SKIP_PIXELS),mn=H.getParameter(H.UNPACK_SKIP_ROWS),tr=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,be.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,be.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Zt),H.pixelStorei(H.UNPACK_SKIP_ROWS,$t),H.pixelStorei(H.UNPACK_SKIP_IMAGES,jt);const Ce=z.isDataArrayTexture||z.isData3DTexture,bn=K.isDataArrayTexture||K.isData3DTexture;if(z.isDepthTexture){const wn=gt.get(z),rn=gt.get(K),fn=gt.get(wn.__renderTarget),aa=gt.get(rn.__renderTarget);at.bindFramebuffer(H.READ_FRAMEBUFFER,fn.__webglFramebuffer),at.bindFramebuffer(H.DRAW_FRAMEBUFFER,aa.__webglFramebuffer);for(let Gi=0;Gi<Nt;Gi++)Ce&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,gt.get(z).__webglTexture,$,jt+Gi),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,gt.get(K).__webglTexture,yt,Ie+Gi)),H.blitFramebuffer(Zt,$t,It,Bt,re,ve,It,Bt,H.DEPTH_BUFFER_BIT,H.NEAREST);at.bindFramebuffer(H.READ_FRAMEBUFFER,null),at.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if($!==0||z.isRenderTargetTexture||gt.has(z)){const wn=gt.get(z),rn=gt.get(K);at.bindFramebuffer(H.READ_FRAMEBUFFER,ku),at.bindFramebuffer(H.DRAW_FRAMEBUFFER,Vu);for(let fn=0;fn<Nt;fn++)Ce?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,wn.__webglTexture,$,jt+fn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,wn.__webglTexture,$),bn?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,rn.__webglTexture,yt,Ie+fn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,rn.__webglTexture,yt),$!==0?H.blitFramebuffer(Zt,$t,It,Bt,re,ve,It,Bt,H.COLOR_BUFFER_BIT,H.NEAREST):bn?H.copyTexSubImage3D(Re,yt,re,ve,Ie+fn,Zt,$t,It,Bt):H.copyTexSubImage2D(Re,yt,re,ve,Zt,$t,It,Bt);at.bindFramebuffer(H.READ_FRAMEBUFFER,null),at.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else bn?z.isDataTexture||z.isData3DTexture?H.texSubImage3D(Re,yt,re,ve,Ie,It,Bt,Nt,ye,Yt,be.data):K.isCompressedArrayTexture?H.compressedTexSubImage3D(Re,yt,re,ve,Ie,It,Bt,Nt,ye,be.data):H.texSubImage3D(Re,yt,re,ve,Ie,It,Bt,Nt,ye,Yt,be):z.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,yt,re,ve,It,Bt,ye,Yt,be.data):z.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,yt,re,ve,be.width,be.height,ye,be.data):H.texSubImage2D(H.TEXTURE_2D,yt,re,ve,It,Bt,ye,Yt,be);H.pixelStorei(H.UNPACK_ROW_LENGTH,ce),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,pn),H.pixelStorei(H.UNPACK_SKIP_PIXELS,hs),H.pixelStorei(H.UNPACK_SKIP_ROWS,mn),H.pixelStorei(H.UNPACK_SKIP_IMAGES,tr),yt===0&&K.generateMipmaps&&H.generateMipmap(Re),at.unbindTexture()},this.initRenderTarget=function(z){gt.get(z).__webglFramebuffer===void 0&&bt.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?bt.setTextureCube(z,0):z.isData3DTexture?bt.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?bt.setTexture2DArray(z,0):bt.setTexture2D(z,0),at.unbindTexture()},this.resetState=function(){p=0,g=0,_=null,at.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}const ht=X,Z=Math.PI,Jn=Z*2,Mt=Math.sin,Tt=Math.cos,ki=Ls.clamp;let Ha=120608;function lt(){return Ha=Ha*16807%2147483647,Ha/2147483647}const me=s=>s[Math.floor(lt()*s.length)];function Te(s,t,e){const n=document.createElement("canvas");n.width=s,n.height=t,e(n.getContext("2d"),s,t);const i=new S0(n);return i.colorSpace=xn,i.anisotropy=4,i}function Ae(s,t,e,n,i,r,o=0){s.fillStyle=r,s.beginPath(),s.ellipse(t,e,n,i,o,0,Jn),s.fill()}function cs(s){const t=s==="rock",e=s==="grass",n=s==="brick";let i=Te(512,512,r=>{if(r.fillStyle=e?"#90cf64":t?"#e6bb88":n?"#8e9da5":"#e5e0d8",r.fillRect(0,0,512,512),!t&&!e){let o=128,a=n?52:86;for(let l=0;l<Math.round(512/a);l++)for(let c=-1;c<5;c++){let f=(c+l%2*.5)*o,u=l*512/Math.round(512/a);r.fillStyle="rgba(95,95,130,"+lt()*.085+")",r.fillRect(f,u,o,a),r.strokeStyle=n?"#5f6b7b":"#bebec1",r.lineWidth=n?3:1.6,r.strokeRect(f,u,o,512/Math.round(512/a)),r.strokeStyle="#ffffef99",r.strokeRect(f+2,u+2,o-4,512/Math.round(512/a)-4)}}for(let o=0;o<(t?74e3:18e3);o++){const a=lt()*512,l=lt()*512,c=lt();e?Ae(r,a,l,c*4,c*1.3,me(["#d6ee794f","#34964932","#fff9763a"]),lt()*Z):(r.globalAlpha=lt()*(t?.28:.09),r.fillStyle=me(["#933f1c","#fffcdd","#554448","#ffffee"]),r.fillRect(a,l,1+c*2,1+c*2))}if(t)for(let o=0;o<450;o++)Ae(r,lt()*512,lt()*512,lt()*13,lt()*2,me(["#925b30","#ffeecc"]),lt()*1.3-.65)});return i.wrapS=i.wrapT=Gs,i}function qg(s,t){return Te(512,512,e=>{let n=[];for(let i=0;i<130;i++){let r=lt()*Jn,o=Math.sqrt(lt()),a=251+Tt(r)*o*200,l=265+Mt(r)*o*174;n.push({x:a,y:l,s:(.35+lt()*.65)*65,l:ki((470-l-.24*(a-256))/410+lt()*.28-.14,0,1)})}n.sort((i,r)=>i.l-r.l);for(let{x:i,y:r,s:o,l:a}of n){let l=Math.min(4,Math.floor(a*5));Ae(e,i,r,o*.81,o*.66,s[l]);for(let c=0;c<140;c++){let f=lt()*Jn,u=Math.sqrt(lt()),h=Tt(f)*u,d=Mt(f)*u,x=ki(l+Math.floor(-d*.86+lt()*1.3),0,5);Ae(e,i+o*h,r+o*.83*d,2+lt()*6,2+lt()*2.8,s[x],f+lt())}if(t)for(let c=0;c<35;c++)Ae(e,i+(lt()-.5)*o*1.4,r-lt()*.73*o,2,2,me(["#fffcee","#fff1ff","#feb9db"]))}})}function jg(){return[["#194e43","#33774b","#539c48","#80bd4a","#a1d755","#d2ec72"],["#1d574d","#287758","#40995a","#63b955","#88cf57","#b9e968"],["#954c71","#ce6a8d","#ef8eac","#ffb3cb","#ffcee0","#ffedea"],["#3f7638","#599638","#7fbb38","#a1d644","#c6e853","#f6f98d"]].map((s,t)=>new Ze({map:qg(s,t===2),alphaTest:.46,side:Ke}))}function Yg(){return[["#f52f6f","#ff91a8","#ffc1de"],["#ffac19","#ffe546","#fffde0"],["#8061de","#bab0ff","#fcf4ff"]].map(s=>new Ze({map:Te(256,128,t=>{for(let e=0;e<140;e++){let n=lt()*256,i=18+lt()*115;if(Ae(t,n,i+22,5,24,me(["#297634","#68a72c","#96d33d"]),lt()*1.7-.85),lt()<.56){let r=me(s),o=3+lt()*4;for(let a=0;a<5;a++)Ae(t,n+Tt(a*1.257)*o,i+Mt(a*1.257)*o,o*.84,o*.85,r);Ae(t,n,i,o*.55,o*.5,"#fff57f")}}}),alphaTest:.4,side:Ke}))}function Zg(s){const t=Te(4096,1024,(i,r,o)=>{let a=i.createLinearGradient(0,0,0,o);a.addColorStop(0,"#227bdf"),a.addColorStop(.48,"#4abaff"),a.addColorStop(.8,"#92e1ff"),a.addColorStop(1,"#fffade"),i.fillStyle=a,i.fillRect(0,0,r,o);for(let l=0;l<67;l++){const c=lt()*r,f=875-lt()**2*565,u=(920-f)*(.08+lt()*.24)+27;let h=[];for(let d=0;d<34;d++){let x=lt()*2-1,w=(1-x*x*.85)*(.35+lt()*.7)*u;h.push([c+x*u*2.5,f-w*(.5+lt()),w])}for(let d of[-r,0,r])if(!(c+d<-u*4||c+d>r+u*4)){i.globalAlpha=.91;for(let[x,w,v]of h)Ae(i,x+d,w,v,v*.92,"#d1edff"),Ae(i,x+d,f,v*1.9,v*.15,"#d1edff");for(let[x,w,v]of h)Ae(i,x+d-v*.09,w-v*.23,v*.92,v*.81,"#fffefa");for(let x=0;x<21;x++)Ae(i,c+d+(lt()-.5)*u*8,f+lt()*u*.4,lt()*u*.54,lt()*2.3,"#ffffffad")}}});t.wrapS=Gs;const e=new kn({side:cn,depthWrite:!1,uniforms:{pic:{value:t},time:{value:0},dusk:{value:0}},vertexShader:`
 varying vec3 d;
 void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
 varying vec3 d;uniform sampler2D pic;uniform float time,dusk;
 void main(){vec3 n=normalize(d);vec2 uv=vec2(atan(n.x,n.z)/6.283185+time,.07+asin(n.y)*.79);vec3 color=textureLod(pic,uv,0.0).rgb;
 float up=smoothstep(.0,.62,n.y);
 float cloud=smoothstep(.47,.98,color.r);
 vec3 rose=mix(vec3(1.,.47,.23),vec3(.135,.177,.48),pow(up,.49));
 rose=mix(rose,mix(vec3(1.,.77,.51),vec3(.89,.4,.41),up),cloud);
 color=mix(color,rose,dusk);
 vec3 sun=normalize(mix(vec3(63.,96.,50.),vec3(-124.,48.,-46.),dusk));
 float facing=max(0.,dot(n,sun));
 color+=vec3(1.,.67,.32)*(pow(facing,15.)*.35+pow(facing,168.)*.68);
 color=mix(color,vec3(1.9,1.71,1.29),smoothstep(.99948,.99959,facing));
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
 }`});let n=new ln(new Cn(680,48,32),e);return s.add(n),n.renderOrder=-5,(i,r,o)=>{e.uniforms.dusk.value=o,n.position.copy(i.position),e.uniforms.time.value=r*6e-4}}const Kg=new Vi,$g=new ti,Gf=new sn(1,1,1,9),Wf=new Cn(1,10,7),Ga=new Map;function kl(s){return s.isMaterial?s:(Ga.has(s)||Ga.set(s,new We({color:s})),Ga.get(s))}function Ue(s,t,e,n,i,r,o=!0){const a=new ln(t,kl(e));return a.position.set(n,i,r),a.castShadow=o,a.receiveShadow=!0,s.add(a),a}const su=new Ze({transparent:!0,depthWrite:!1,map:Te(128,128,s=>{const t=s.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"#1a254a89"),t.addColorStop(.55,"#1a244946"),t.addColorStop(1,"#1a244900"),s.fillStyle=t,s.fillRect(0,0,128,128)})});function ru(s){const t=new Map,e=new Ve,n=new ht(0,1,0);function i(u,h,d,x,w,v,m,A,C=0,b=0,T=0,p=!0){let g=kl(h),_=typeof h=="string",M=[u.id,_?"mix":g.id,Math.round(d/86),Math.round(w/86),p].join("|");t.has(M)||t.set(M,{g:u,m:_?kl("#ffffff"):g,shadow:p,list:[]}),e.position.set(d,x,w),e.scale.set(v,m,A),C.isQuaternion?e.quaternion.copy(C):e.rotation.set(b,C,T,"YXZ"),e.updateMatrix(),t.get(M).list.push([e.matrix.clone(),_?h:null])}const r=(u,h,d,x,w,v,m,...A)=>i(Kg,m,u,h,d,x,w,v,...A),o=(u,h,d,x,w,v,m=0,A=0,C=0,b=!1)=>i($g,v,u,h,d,x,w,1,m,A,C,b),a=(u,h,d,x,w,v,m,A=0)=>i(Wf,m,u,h,d,x,w,v,A),l=(u,h,d,x,w=.056)=>o(u,w,h,d,x,su,0,-Z/2);function c(u,h,d,x){let w=h.clone().sub(u),v=u.clone().lerp(h,.5);i(Gf,x,v.x,v.y,v.z,d,w.length(),d,new $s().setFromUnitVectors(n,w.normalize()))}function f(){for(let{g:u,m:h,shadow:d,list:x}of t.values()){let w=new ic(u,h,x.length);x.forEach(([v,m],A)=>{w.setMatrixAt(A,v),m&&w.setColorAt(A,new te(m))}),w.castShadow=d,w.receiveShadow=!0,w.computeBoundingSphere(),w.userData.static=!0,w.userData.detail=(u===Gf||u===Wf||u.type==="DodecahedronGeometry")&&Math.abs(w.boundingSphere.center.x-100)<480,s.add(w)}t.clear()}return{add:i,box:r,card:o,blob:a,shade:l,pole:c,finish:f}}function Me(s,t=1024,e=192,n="#203345",i="",r="Microsoft YaHei, sans-serif",o=700){const a=Te(t,e,l=>{i&&(l.fillStyle=i,l.fillRect(0,0,t,e)),l.fillStyle=n,l.font=o+" "+e*.75+"px "+r,l.textAlign="center",l.textBaseline="middle",l.fillText(s,t/2,e*.53,t*.96)});return new Ze({map:a,transparent:!0,depthWrite:!1})}const js=[],ou=[],dc=new Map;function Fe(s,t,e,n=5,i=0,r=""){const o=[];for(const[l,c,f,u,h=n]of e){const d=[(l+f)/2,(c+u)/2,f-l,u-c,h,o.length?"":t,i,s];o.push(d),js.push(d)}const a={id:s,name:t,wings:o,alias:r};dc.set(s,a),ou.push(a)}const le=(s,t,e,n,i,r,o=5,a=0,l="")=>Fe(s,t,[[e,n,e+i,n+r]],o,a,l);function Wr(s,t,e,n,i,r,o=5,a=0,l=""){const c=Math.min(14,r*.32),f=Math.min(13,i*.25);Fe(s,t,[[e,n,e+i,n+c],[e,n+r-c,e+i,n+r],[e,n+c,e+f,n+r-c],[e+i-f,n+c,e+i,n+r-c]],o,a,l)}Fe(45,"钱伟长楼",[[103,-310,186,-286,5],[111,-286,129,-248,4],[102,-248,164,-234,3],[143,-258,158,-248,2]],5,5,"原理学院 光电信息与物理科学学院 数学与数据科学学院 信息与计算科学 信计 光电学院 信计学院 理学院楼");Wr(59,"田家炳楼",185,-276,53,62,5,2,"人文学院");Wr(88,"校医院",300,-298,58,46,3,3,"医务室 基建处");le(95,"游泳馆",337,-435,73,82,2,4);le(75,"体育训练馆",365,-496,48,53,3,4);le(35,"校友会",294,-363,39,20,2);le(36,"继续教育与网络教育学院",-92,-669,47,22,3);le(20,"笃学楼",-90,-624,39,19,4);le(42,"快递超市",384,-777,30,50,2,3);Fe(78,"外国语学院",[[322,206,379,221],[321,221,334,243],[319,243,390,260]],5,2);le(50,"马克思主义学院",283,208,35,21,4);le(21,"法学院",282,246,34,22,5);le(24,"国际教育学院",282,270,69,21,4,0,"北美学院");Fe(62,"商学院",[[310,330,375,353],[284,350,310,369],[363,353,383,412],[284,411,363,429],[308,429,363,443,3]],6,2);Wr(4,"长广溪宾馆",-834,-907,96,56,4,2);le(81,"温室花房",-614,-980,76,32,2,4);le(10,"第二食堂",-703,-873,112,52,3,3,"梁溪苑 二食堂");Fe(9,"第一食堂",[[-121,-787,-71,-716],[-163,-749,-121,-717,2]],3,3,"江南苑 一食堂");le(15,"雕塑房",-510,-327,108,27,2,4);le(19,"动物房",-548,-354,66,19,2);Fe(33,"机电实践中心",[[-522,-257,-484,-187],[-484,-249,-396,-211],[-457,-270,-396,-249,2]],3,4);le(32,"环境与生态学院",-356,-376,93,24,5,2,"环境科学与工程学院");Fe(34,"机械学院",[[-358,-308,-225,-284],[-242,-349,-225,-308],[-285,-349,-242,-333]],5);le(41,"君远学院",-285,-395,64,17,5,2);Fe(22,"纺织科学与工程学院",[[-301,-532,-222,-511],[-301,-511,-286,-475],[-236,-511,-222,-475],[-286,-488,-236,-472]],5,2);le(52,"民间服饰传习馆",-277,-450,48,24,3,4);le(55,"钱绍武艺术馆",-182,-563,110,19,4,2);Fe(60,"人文学院艺术系",[[-180,-529,-72,-510],[-180,-544,-165,-529],[-90,-544,-72,-529]],4);Fe(8,"大学生活动中心",[[-186,-498,-155,-454],[-155,-475,-74,-454]],4,2,"北活");Fe(63,"设计学院",[[-182,-424,-101,-404],[-182,-453,-112,-438],[-112,-454,-98,-424]],5,0,"设计馆 美术馆");Wr(91,"逸夫楼",-315,-258,75,62,5,0,"信息化中心");Fe(58,"人工智能与计算机学院",[[-239,-222,-178,-203],[-239,-171,-178,-151],[-239,-203,-225,-171],[-191,-203,-178,-171]],5,0,"计算机学院");Fe(83,"物联网工程学院",[[-152,-244,-55,-226],[-69,-226,-55,-188],[-135,-205,-69,-188],[-168,-178,-101,-160],[-168,-137,-106,-120],[-168,-160,-155,-137],[-119,-160,-106,-137]],5,2,"物联网学院 自动化与智能科学学院");Wr(84,"无锡医学院",-576,14,84,71,6,2,"医学院");le(65,"生命科学与健康工程学院",-433,155,67,24,5,2,"药学院");Fe(31,"化学与材料工程学院",[[-337,171,-224,199],[-224,191,-214,243],[-307,223,-224,245],[-337,199,-315,216]],5,0,"化工学院 化材学院");le(49,"粮食发酵与食品制造",-559,225,76,21,5,2,"粮食发酵与食品生物制造国家工程研究中心");le(69,"食品学科史馆",-505,198,26,24,3,0);le(25,"国家功能食品中心",-433,244,66,25,5,2,"国家功能食品工程技术研究中心");Fe(70,"食品学院",[[-366,262,-287,285],[-302,285,-286,307]],6,0,"食院");Fe(64,"生物工程学院",[[-369,323,-284,347],[-314,347,-284,359]],6,2,"生工学院 生工院");le(40,"酒科技馆",-426,357,65,26,4);le(72,"食品科学国家重点实验室",-308,375,83,23,5,0,"食品科学与资源挖掘全国重点实验室");Fe(89,"协同创新大楼",[[-638,365,-479,388],[-572,336,-506,365],[-597,306,-519,331]],8,2);Fe(87,"先进技术研究院",[[-572,489,-465,513],[-577,513,-557,552],[-488,513,-465,552]],6,2);le(80,"未来食品科学中心",-568,553,93,24,7,0);le(68,"室内球场西",-532,699,60,94,1,4);le(96,"臻善楼",-452,708,125,44,4,3);le(30,"后勤管理处",-448,672,98,20,2);le(67,"室内球场东",-243,698,76,55,1,4);le(94,"医学院动物房",-315,686,42,20,2);le(11,"第三食堂",-91,486,80,27,3,3,"蠡溪苑 三食堂");le(37,"教工活动中心",-77,518,63,67,4,2,"南活");Fe(12,"第四食堂",[[169,645,259,678],[203,610,257,645]],3,3,"广溪苑 四食堂");const au={51:[1,5],23:[6,11],48:[12,17],73:[18,21],46:[22,25],93:[26,29],38:[30,33],27:[60,63],61:[64,69],28:[70,72],5:[73,76],56:[77,80],39:[81,84],86:[85,86],47:[89,90],26:[91,92]};function Oe(s,t,e,n=6){Fe(s,t,e.map(([i,r,o,a=16])=>[i,r,i+o,r+a]),n,1,"宿舍 学生公寓 "+(s===47?"留学生公寓 国际学生":""))}Oe(6,"橙园",[[-441,-972,52],[-385,-972,62],[-317,-976,47],[-266,-976,46],[-175,-997,54],[-105,-1008,56],[-171,-960,54],[-105,-972,56]],10);Oe(38,"桔园",[[-177,-909,54],[-106,-908,53],[-177,-876,54],[-106,-877,53]]);Oe(93,"杏园",[[-186,-820,50],[-128,-820,49],[-189,-849,53],[-128,-850,53]]);Oe(73,"桃园",[[-460,-913,54],[-406,-913,32],[-359,-909,51],[-283,-909,57],[-359,-851,57],[-276,-851,52]]);Oe(46,"李园",[[-555,-902,59],[-481,-870,53],[-539,-849,59],[-455,-841,52]]);Oe(48,"榴园",[[-697,-773,52],[-697,-736,52],[-694,-697,52],[-640,-675,33],[-599,-747,44],[-599,-714,44],[-599,-676,44],[-598,-643,38]]);Oe(23,"桂园",[[-516,-735,48],[-515,-701,44],[-516,-645,48],[-460,-777,53],[-450,-748,51],[-449,-709,51],[-469,-663,43],[-420,-682,37]]);Oe(51,"梅园",[[-355,-775,49],[-355,-746,49],[-354,-697,46],[-283,-762,54],[-273,-723,44]]);Oe(97,"竹园",[[49,-976,73],[49,-939,73],[49,-902,73],[49,-865,73],[49,-828,73]]);Oe(44,"蠡湖家园",[[140,-956,85],[140,-918,85],[140,-881,85],[147,-841,73],[168,-802,67],[244,-902,57],[244,-869,57],[244,-839,57],[244,-802,57]]);Oe(43,"兰园",[[320,-877,49],[319,-842,88],[319,-802,88]]);Oe(57,"青教公寓",[[139,-767,18,49],[163,-765,47],[165,-733,45],[220,-767,57],[220,-733,57],[284,-767,47],[284,-733,47],[337,-767,16,50]]);Oe(39,"涓苑",[[-414,485,54],[-348,485,48],[-414,526,54],[-349,526,51]]);Oe(56,"清苑",[[-414,575,54],[-349,575,51],[-414,626,54],[-349,626,51]]);Oe(86,"溪苑",[[-261,485,55],[-194,485,50],[-261,526,55],[-194,526,52]]);Oe(5,"澈苑",[[-261,575,55],[-194,575,54],[-261,626,55],[-194,626,54]]);Oe(61,"润苑",[[44,489,45],[97,489,45],[44,526,45],[97,526,45],[157,489,51],[214,489,36]]);Oe(28,"鸿苑",[[44,573,44],[94,573,44],[44,621,44],[94,621,44]]);Oe(27,"浩苑",[[296,554,59],[309,594,46],[303,633,52],[291,672,61],[275,575,14,92]]);Oe(26,"瀚苑",[[64,715,56],[64,768,56]],10);Oe(47,"淳苑",[[-53,711,63],[-49,752,58]],8);le(79,"危化品仓库",-499,-427,37,11,1,4);le(90,"谢家旧宅",180,562,33,13,2,3);const Xr=[[268,-549,62,101],[-634,-512,52,91]],Ys=[[99,-612,101,96,4,3],[96,-516,110,44,6,1],[62,-455,37,91,2,3],[400,-560,56,96,1,1],[-519,-487,66,99,1,1],[-786,-648,68,80,3,2],[-727,-595,50,85,2,3],[323,521,92,56,4,2]],lu=[[26,-1015,Math.PI,"北大门"],[26,799,0,"南大门"],[438,-691,Math.PI/2,"东侧门"],[387,467,Math.PI/2,"东南侧门"],[-939,-952,-Math.PI/2,"西侧门"]],qr=[[-942,-1011],[-35,-1014],[26,-1030],[65,-1011],[321,-1085],[440,-992],[477,-30],[477,25],[407,325],[399,466],[340,808],[28,821],[-563,811],[-608,615],[-700,402],[-708,235],[-639,32],[-644,-168],[-702,-374],[-896,-610],[-935,-775]],Ye=Math.PI,pc={stone:436,ding:239,tower:18},cu=[[124,-94,58,21,5,1],[206,-94,64,21,5,1],[163.5,-101,25,19,5,1,5.7],[127,-139,61,20,5,1],[210,-160,61,18,5,1],[198,-129,11,47,5,1,4.8],[227,-128,12,51,5,1,4.8],[169,-139,23,7.5,4,1,4.8],[106,-117,8,26,4,1,4.8],[87,229,89,24,5,2],[198,229,99,24,5,2],[140,229,19,24,5,2,5.6],[97,280,100,19,5,2],[210,280,75,19,5,2],[160,280,26,18,5,2,5.6],[65,193,54,18,4,2],[76,209,8,17,3,2,4.8],[74,255.5,9,30,4,2,4.8],[149,256,10,31,4,2,4.8],[185,256,10,31,4,2,4.8],[231,256,10,31,4,2,4.8]],fu=[...cu.map(([s,t,e,n])=>[s,t,e,n]),[39,-11,57,165],[18,0,36,38],[53,47,40,50],[328,-79,77,55],[337,59,83,17],[370,91,17,48],[344,90,7,46],[354,85,15,7],[354,110,15,7],[315,74,33,12],[435,33,17,8],[435,-33,17,8]],Dr=[[[-325,-76],[-304,-124],[-270,-138],[-231,-102],[-198,-85],[-167,-89],[-144,-65],[-98,-88],[-65,-87],[-65,-102],[-48,-102],[-48,-91],[-36,-91],[-36,-82],[-31,-82],[-31,-44],[-48,-42],[-48,-21],[-54,-21],[-54,21],[-48,21],[-48,41],[-37,41],[-31,78],[-23,90],[-8,92],[13,85],[29,96],[48,103],[66,104],[84,98],[91,112],[110,122],[151,138],[191,147],[235,142],[263,147],[301,144],[335,131],[370,134],[404,127],[462,131],[462,160],[402,162],[339,167],[270,168],[210,190],[167,182],[126,178],[85,176],[34,176],[10,181],[-16,188],[-65,188],[-91,193],[-155,190],[-174,183],[-189,160],[-207,146],[-241,153],[-300,157],[-326,119],[-358,84],[-353,9],[-334,-30]],[[-54,-89],[-55,-195],[-51,-255],[-82,-256],[-84,-349],[-54,-356],[-39,-553],[-41,-682],[-63,-803],[-40,-812],[-38,-1007],[-14,-1012],[-17,-795],[-31,-701],[-15,-562],[-24,-338],[-18,-258],[-29,-192],[-35,-88]],[[-200,141],[-174,199],[-169,319],[-130,467],[-92,596],[-18,603],[11,599],[10,688],[-77,680],[-66,787],[-181,801],[-185,812],[72,812],[105,790],[-48,779],[-65,686],[20,684],[184,698],[344,740],[349,726],[145,684],[19,667],[15,584],[-4,573],[-6,593],[-84,588],[-122,467],[-154,309],[-167,198],[-183,143]],[[-258,-9],[-329,-35],[-413,-77],[-522,-114],[-618,-201],[-674,-200],[-594,-115],[-438,-63],[-351,-30],[-265,9]],[[-938,-958],[-915,-950],[-887,-754],[-860,-631],[-697,-405],[-624,-176],[-621,21],[-685,228],[-677,387],[-587,622],[-547,843],[-584,845],[-634,616],[-726,393],[-721,228],[-675,-10],[-670,-158],[-739,-365],[-939,-607],[-976,-789]],[[424,-658],[441,-651],[449,-150],[481,-92],[483,65],[429,163],[401,466],[348,811],[334,807],[375,626],[386,460],[412,155],[470,67],[468,-98],[434,-151]],[[-754,-702],[-727,-815],[-571,-817],[-302,-813],[-187,-801],[-54,-800],[-55,-794],[-285,-802],[-698,-799],[-728,-698]],[[-204,-327],[-134,-319],[-85,-341],[-78,-298],[-164,-298]]],mc=[[-205,82,23,26],[-222,-28,40,15],[-188,-40,24,16]],Ko=[[4,[-45,586.5],[-45,613],[-45,629]],[5,[214,679.7],[214,722]],[4,[-21,668],[-21,709.5]],[4,[-162,-802.5],[-162,-790]],[3,[-320,-123],[-296,-116],[-277,-88],[-240,-52],[-224,-35]],[4,[-422,14],[-454,-25],[-503,-40],[-520,-78],[-559,-102]],[5,[-542,-589],[-549,-553],[-550,-416]],[6,[-322,162],[-316,124],[-276,105],[-252,120],[-230,142]],[6,[340,-206],[339,-120]],[5,[282,-152],[390,-152]],[6,[184,-420],[184,-545]],[6,[47,-684],[47,-454],[87,-432]],[8,[-374,-672],[-385,-734],[-389,-806]],[5,[143,589],[164,595],[207,595],[230,576],[225,543],[203,536],[165,544],[143,566],[143,589]],[5,[229,576],[266,576]],[5,[202,595],[204,606]],[11,[-19,-242],[-19,-98],[-21,24],[-19,89]],[11,[17,174],[27,198],[27,414]],[10,[-276,319],[27,319],[268,319],[398,319]],[7,[27,200],[36,180],[88,180],[123,187],[146,196],[182,196],[267,196],[455,196]],[6,[27,213],[74,213],[139,207],[178,208],[248,206],[267,206]],[6,[27,255],[266,255]],[5,[27,304],[267,304]],[6,[114,181],[114,216]],[6,[139,201],[139,257],[160,265],[160,318]],[6,[27,193],[14,196],[-32,200],[-105,201],[-163,199],[-194,162]],[4,[-170,199],[-188,171],[-185,161],[-169,158]],[4,[-164,201],[-121,221],[-91,225],[-62,218],[-16,221],[26,222]],[4,[-142,320],[-164,264],[-107,227],[-46,250],[-43,294],[-142,320]],[4,[-81,319],[-79,229],[-50,219],[-47,201]],[13,[-644,461],[-447,467],[-123,467],[27,467],[267,467],[390,467]],[12,[-862,-951],[-875,-811],[-753,-793],[-737,-695],[-651,-631],[-542,-605],[-417,-588],[-373,-542],[-374,-261],[-372,-98],[-380,-64],[-426,21],[-450,88],[-450,464],[-459,666],[-462,809]],[11,[-453,314],[-350,314],[-253,314],[-190,314],[-164,316],[-23,318]],[10,[27,412],[26,815]],[11,[26,-1029],[24,-695],[23,-548],[24,-337],[15,-177],[-19,-127]],[12,[-928,-953],[-863,-954],[-572,-931],[-195,-933],[23,-948],[130,-945],[130,-931],[237,-929],[346,-917]],[12,[-881,-788],[-580,-791],[-364,-798],[-210,-792],[-127,-794],[26,-795],[130,-792]],[13,[-380,-604],[-351,-658],[-218,-689],[25,-690],[439,-691]],[9,[-605,-452],[-551,-411],[-373,-410],[-205,-399],[-56,-397]],[11,[-495,-280],[-375,-278],[-200,-266],[-40,-260],[24,-261],[82,-261]],[10,[-199,-933],[-199,-633],[-198,-406],[-195,-364],[-199,-265],[-195,-238]],[9,[-367,-944],[-367,-797],[-367,-695],[-372,-598]],[8,[-572,-943],[-546,-797],[-542,-614]],[9,[-628,-612],[-553,-604],[-502,-600]],[9,[129,-941],[129,-815],[129,-691]],[13,[266,-690],[267,-662]],[11,[185,-689],[185,-554],[185,-484],[205,-416],[204,-335]],[12,[26,-337],[266,-331],[425,-332]],[10,[268,-449],[266,-331],[267,-287]],[8,[23,-546],[178,-546]],[8,[83,-337],[84,-258],[84,-199]],[8,[26,-201],[89,-199],[260,-198],[406,-196]],[7,[174,-204],[174,-237],[175,-281],[186,-282],[238,-282],[266,-280]],[9,[406,-330],[405,-266]],[9,[-448,77],[-363,82],[-309,120],[-247,126],[-190,148]],[8,[-452,228],[-440,230],[-440,316],[-440,351],[-340,351],[-340,417],[-340,466]],[8,[-449,351],[-340,351],[-337,369],[-257,369],[-250,359],[-226,359],[-193,347]],[8,[-344,215],[-344,155],[-202,155],[-183,320],[-190,416],[-170,465]],[7,[-448,417],[-181,420]],[8,[-628,411],[-490,416],[-450,416]],[8,[-585,467],[-587,579],[-554,680],[-548,795]],[8,[-283,463],[-282,650],[-261,676],[-258,806]],[7,[-414,552],[-285,553],[-125,553]],[7,[-407,661],[-281,660],[-136,656]],[8,[27,555],[135,555],[152,600],[267,600]],[8,[26,695],[257,696],[348,702]],[7,[144,467],[148,577]],[7,[267,467],[267,704]],[8,[377,471],[357,684],[332,790]],[7,[266,316],[265,470]],[8,[390,279],[389,420],[388,468]],[7,[-200,-544],[-192,-585],[-51,-581],[-19,-550],[24,-550]],[7,[267,-197],[168,-197],[84,-197],[84,-72],[267,-72]],[7,[87,-119],[-21,-119],[-84,-109],[-204,-105]],[6,[87,-119],[264,-119]],[6,[92,-119],[92,-71]],[6,[163.5,-16],[163.5,-120]],[6,[110,-170],[169,-170],[169,-196]],[6,[28,-202],[28,-120]],[6,[257,-195],[257,-70]],[6,[95,-230],[95,-197]],[5,[92,-71],[92,-42],[92,-15]],[5,[84,-199],[85,-229],[85,-265]],[4,[171,-200],[168,-183],[168,-146]],[5,[-193,-264],[-192,-245],[-168,-235]],[4,[-146,-213],[-114,-213],[-79,-214]],[5,[-301,-350],[-302,-315]],[6,[-17,69],[8,78],[24,85],[49,91],[68,90],[83,77],[93,59]],[4,[13,82],[27,91],[43,96],[62,96],[75,92],[89,82],[100,74]],[5,[-54,16],[-20,16],[-1,16]],[5,[-48,-24],[-19,-24],[4,-24]],[7,[267,190],[267,326]],[6,[404,190],[393,320]],[6,[303,180],[303,197],[393,197]],[6,[285,-187],[284,-115],[400,-115]],[6,[287,-121],[287,-49],[264,-46]],[7,[248,-184],[251,-216],[406,-215]]],gc=[[13,[267,-295],[267,213]],[8,[405,-277],[405,218]],[10,[470,-21],[272,-21],[253,-13],[91,-13]],[10,[470,21],[272,21],[253,13],[91,13]],[6,[91,-70],[91,57]],[6,[268,-38],[405,-38]],[6,[338,-44],[338,46]],[6,[67,0],[232,0]],[8,[405,0],[460,0]],[6,[99,-69],[99,-16]],[3,[147,-69],[147,-16]],[6,[215,-69],[215,-16]],[5,[103,16],[103,33],[134,52],[191,52],[219,34],[219,16]],[5,[91,54],[134,52]],[5,[191,52],[263,51]],[5,[305,23],[305,49.4]],[5,[341,23],[341,49.4]],[3.5,[112,51],[146,66],[156,82],[179,96],[176,110],[195,122],[231,116],[263,100]],[3.5,[181,52],[163,65],[158,79],[141,89],[124,105],[97,95],[86,72],[92,56]],[3.5,[219,34],[223,62],[211,75],[195,80],[179,96]],[4,[118,54],[114,78],[124,105]],[5,[382,-37],[382,-56]],[7,[0,-114],[93,-114]]];function jr(s,t,e){let n=!1;for(let i=0,r=s.length-1;i<s.length;r=i++){const[o,a]=s[i],[l,c]=s[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n}const Jg=[...Ko,...gc].flatMap(([s,...t])=>t.slice(1).map(([e,n],i)=>{const[r,o]=t[i];return{a:r,b:o,u:e-r,v:n-o,inv:1/((e-r)**2+(n-o)**2),r:s/2}}));function yn(s,t,e=0){if(Math.hypot(s-266,t+331)<e+17.7)return!0;for(const{a:n,b:i,u:r,v:o,r:a,inv:l}of Jg){const c=Math.max(0,Math.min(1,((s-n)*r+(t-i)*o)*l));if((s-n-r*c)**2+(t-i-o*c)**2<(e+a)**2)return!0}return!1}function yi(s,t){return Dr.some(e=>jr(e,s,t))&&!mc.some(([e,n,i,r])=>((s-e)/i)**2+((t-n)/r)**2<1)}const Vl={start:87,halfWidth:6.45};function Rn(s){const t=(s-87)/87;return-19+3*t+33*t*t}function An(s){const t=(s-87)/87;return Math.max(0,6.7*4*t*(1-t))}function Nr(s,t,e=0){return t>=87-e&&t<=174+e&&Math.abs(s-Rn(t))<=Vl.halfWidth+e}function vc(s,t){return Nr(s,t)?An(t)+.09:s>59&&s<78&&Math.abs(t)<19.4?.09+Math.min(1.68,Math.ceil((78-s)/.46)*.14):s>418&&s<454&&Math.hypot(s-436,t)<16.6?.16:.09}const _c=[[17,87],[46,100],[77,98]];function Vo(s,t){return Math.abs(s+169)<15.45&&Math.abs(t-158)<4.44||_c.some(([e,n])=>Math.hypot(s-e,t-n)<5.5)}function hu(s,t){return yi(s,t)&&!Nr(s,t)&&!Vo(s,t)&&!yn(s,t)}const De=[["江南大学东门",454,0,-Ye/2,"东门题名石与环岛 东大门"],["公益图书馆",144,0,-Ye/2,"至善学院 档案馆 校史馆 玻璃塔冠与东入口柱廊"],["太湖神鼋",-49,1,2.77,"小蠡湖畔的守护者"],["曲水桥",Rn(153),153,3.05,"循石拱北望图书馆"],["小蠡湖",-169,158,2.18,"柳岸与湖心小岛"],["第二教学楼",160,320,Ye,"二教 · 曲水桥南的教学区"],["第一教学楼",163.5,-49,Ye,"一教 · 江南大道以北"],["体育中心",267,-420,Ye,"体育部 · 主体育场与西看台"],["北区生活区",-370,-789,3.46,"桃园、李园与梅园"],["牡丹园",-282,-590,3.23,"北区田径场东侧"],["南区生活区",-280,548,1.62,"溪苑、澈苑与清苑"],["南大门",26,816,Ye,"校园南端"],["百年九鼎",254.5,0,-Ye/2,"馆前青铜鼎与叠水池"],["文浩馆",348,-18,3.34,"文浩科学馆 · 东门北侧"],["东门大草坪",390,0,-Ye/2,"东门中轴全景"],["图书馆南翼",111,85,-2.31,"弧形玻璃幕墙"],["一教内庭",158,-118,1.59,"架空连廊与庭院"],["二教北广场",133,190,.2,"北入口与临湖林荫道"],["曲水桥南岸",-28,205,2.97,"隔湖看三孔石拱"],["钱伟长楼",72,-267,Ye/2,"原理学院 · 理学院楼 · 黄山路 · 光电信息与物理科学学院 · 数学与数据科学学院 · 信息与计算科学 · 信计学院 · 光电学院 · 数科院",45],["钱伟长楼内庭",169,-268,-1.45,"光电、信计 · 院楼东侧内庭"],["体育馆",149,-344,Ye,"圆顶体育馆"],["北大门",26,-1026,0,"北门与北区公寓"],["北区运动场",-627,-406,Ye,"西北田径场"],["东侧门",439,-691,-Ye/2,"北区东门"],["东南侧门",390,467,-Ye/2,"商学院南侧"],["西侧门",-932,-952,Ye/2,"长广溪宾馆以北"],["百草园",-105,249,.83,"赤乌里遗址 · 百草园"],["小蠡湖西桥",-372,-95,.48,"三江路跨湖"],["爱晚亭",-240,-52,.79,"小蠡湖 · 湖心岛",1],["后乐园",195,42,0,"林荫步道",29],["生态停车场",328,-167,1.36,"校医院南侧",66],["素质拓展中心",-520,-78,Ye,"湖西素质拓展",71],["行政楼",338,29,0,"江南大道南侧",92],["足球场",-525,-543,0,"北区运动场东面 · 西足球场",98],["足球训练场",399,-622,0,"东足球场 · 体育场东侧",99],...ou.filter(s=>s.id!==45).map(({id:s,name:t,wings:e,alias:n})=>{if(s===21)return[t,299,238,0,n||t,s];if(s===93)return[t,-162,-792,Ye,n||t,s];if(s===90)return[t,196,590,Ye,n||t,s];if(s===70)return[t,-337,228,.238,n||t,s];if(s===83)return[t,-96,-271,-.15,n||t,s];const[i,r,o,a]=e[0],l=[28,22,17,13,10,34,39,49,56].flatMap(u=>[-1,1].flatMap(h=>[0,-7,7,-16,16].map(d=>[i+d,r+h*(a/2+u),h]))),[c,f]=l.find(([u,h,d])=>!js.some(([x,w,v,m])=>Math.abs(x-u)<v/2+2&&Math.abs(w-h-d*4)<m/2+6)&&!js.some(([x,w,v,m])=>(x!==i||w!==r)&&Math.abs(x-(i+u)/2)<v/2+Math.abs(i-u)/2+1&&Math.abs(w-(h+r)/2)<m/2+Math.abs(h-r)/2)&&!e.some(([x,w,v,m],A)=>A>0&&Math.abs(x-u)<v/2+1&&(w-r)*d>0)&&!Xr.some(([x,w,v,m])=>Math.abs(x-u)<v+10&&Math.abs(w-h)<m+10)&&Math.hypot(u-149,h+413)>55&&jr(qr,u,h)&&!hu(u,h)&&!fu.some(([x,w,v,m])=>Math.abs(x-u)<v/2+3&&Math.abs(w-h)<m/2+5)&&!Ys.some(([x,w,v,m])=>Math.abs(x-u)<v/2&&Math.abs(w-h)<m/2))||[i,r+a/2+16,1];return[t,c,f,Math.atan2(i-c,r-f),n||t,s]}),["积木海岛",0,20,Ye,"独立虚构破坏沙盒"]],Qg={0:17,1:77,5:14,6:13,7:76,9:53,11:54,13:82,21:74,22:2,23:3,24:16,25:18,26:85,27:7};for(const[s,t]of Object.entries(Qg))De[s][5]=t;const Bs=De.length-1;function Xf(s){const t=au[s];return t?t.join("–")+" 号楼":""}function uu(s){return s.toLowerCase().replace(/\s/g,"").replace(/[０-９]/g,t=>String(t.charCodeAt(0)-65296)).replace(/(\d)(?:号楼|栋|号|楼|#)$/,"$1#")}function du(s,t){const[e,,,,n,i]=s,r=t.match(/^(?:校图)?(\d+)$/);if(r)return Number(r[1])===i;const o=t.match(/^(.*?)(\d+)#$/);if(o){const a=au[i];return!!a&&Number(o[2])>=a[0]&&Number(o[2])<=a[1]&&(!o[1]||e.includes(o[1])||o[1]==="宿舍")}return(e+" "+n).toLowerCase().includes(t)}function tv(s){if(!s)return 0;const t=De.findIndex(([n])=>n===s);if(t!==-1)return t;const e=uu(s);return Math.max(0,De.findIndex(n=>du(n,e)))}function xr(s,t,e=0){return De.some(([,n,i,r],o)=>{if(o<36)return!1;const a=Math.sin(r),l=Math.cos(r),c=(s-n)*a+(t-i)*l;return c>-11-e&&c<33+e&&Math.abs((s-n)*l-(t-i)*a)<5.8+e})}function $o(){return[0,1,2].map(s=>{const t=Te(384,384,(e,n,i)=>{const r=e.createLinearGradient(0,0,55,i),o=[["#416b83","#86b5c2","#436680"],["#283e51","#597989","#233b49"],["#5a97b1","#a0cbd6","#457891"]][s];r.addColorStop(0,o[0]),r.addColorStop(.66,o[1]),r.addColorStop(1,o[2]),e.fillStyle=r,e.fillRect(0,0,n,i);for(let a=0;a<3;a++){e.fillStyle=a===1?"#112d4544":"#f0fbff16",e.fillRect(a*128,0,128,i);for(let l=0;l<20;l++)e.fillStyle=l%3?"#162d4211":"#ffffff16",e.fillRect(a*128,80+l*14,125,3);e.fillStyle="#344857",e.fillRect(a*128,0,6,i),e.fillStyle="#c3dce2",e.fillRect(6+a*128,0,2,i)}for(let a of[0,79,304,380])e.fillStyle="#344757",e.fillRect(0,a,n,6),e.fillStyle="#acc5d2",e.fillRect(0,a+6,n,2);e.fillStyle="#ffffff13",e.beginPath(),e.moveTo(105,0),e.lineTo(305,0),e.lineTo(128,i),e.lineTo(0,i),e.lineTo(0,214),e.fill()});return new We({map:t,emissive:"#142833"})})}function ev(s,t,e,n,i){const{add:r,box:o,card:a,blob:l,pole:c,shade:f}=t,u="#f4e1c9",h="#fff3dc",d="#d0b599",x="#475361",w="#69737c",v="#e6d6c6",m="#46758b",A=(y,R,P,U,k,G=Z/2,tt=0)=>a(y,R,P,U,k,n[tt],G);function C(y,R,P,U,k,G=u){o(y,k*.5,R,P,k,U,G),e(y,R,P,U,k),o(y,k+.16,R,P+.52,.38,U+.55,x),o(y,k-.36,R,P+.76,.36,U+.76,h),f(y,R,P*1.49,U*1.39,.095)}function b(y,R,P,U,k,G,tt,et=0){const J=Tt(tt),W=-Mt(tt),q=Mt(tt),Q=Tt(tt),ct=P/U,dt=k/G;function At(Ct,H,ft,it,ot,at,vt){o(y+J*Ct+q*ft,H+et,R+W*Ct+Q*ft,it,ot,at,vt,tt)}for(let Ct=0;Ct<G;Ct++){const H=(Ct+.53)*dt;At(0,dt*Ct+.22,.08,P,.15,.41,d),At(0,H-dt*.34,.12,P,.18,.61,h),At(0,H+dt*.34,.05,P,.19,.23,d);for(let ft=0;ft<U;ft++){const it=ct*(ft+.5)-P/2;A(y+J*it+q*.08,et+H,R+W*it+Q*.08,ct-.62,dt*.64,tt,(Ct*7+ft*13)%11===1?1:0)}}for(let Ct=0;Ct<=U;Ct++){let H=ct*Ct-P/2;At(H,k/2,.15,Ct%2?.39:.67,k,Ct%2?.53:.92,h)}}C(39,-58,57,76,21.9),C(39,46,57,52,21.9),C(30,0,49,41,21.9),C(60.8,0,13.4,42,22.2,x);for(let y of[-1,1]){let R=y===1?50:74,P=y*(20+R/2);b(67.5,P,R,Math.round(R/4.5),21.4,5,Z/2),b(10.5,P,R,Math.round(R/3.5),20.9,5,-Z/2),b(39,y===1?72:-96,55,13,21.4,5,y===1?0:Z),C(20,y===1?67:-91,11,10,24.2,h),o(20,16,y===1?72.11:-96.11,1.9,15.6,.25,w);for(let U=0;U<6;U++)o(20,9+U*2.51,y===1?72.29:-96.29,2,.14,.12,h);for(let U=0;U<6;U++){let k=y*(24+U*7.92);o(61.6,22.76,k,5,1.31,3.6,w),o(61.6,23.5,k,5.31,.15,3.94,v)}}for(let[y,R,P,U]of[[39,-56,37,41],[42,39,24,19]]){o(y,22.31,R,P,.21,U,"#25333f"),o(y,22.53,R,P-2,.26,U-2,"#526669"),o(y,22.74,R,P*.66,.28,U*.8,"#91babd");for(let k=-4;k<=4;k++)o(y+k*P*.076,22.95,R,.17,.14,U*.81,x);for(let k=-3;k<=3;k++)o(y,22.96,R+k*U*.13,P*.67,.16,.16,w);for(let k of[-1,1])o(y+k*P/2,22.78,R,1,1.49,U+1,u),o(y,22.78,R+k*U/2,P,1.49,1,u),o(39,22.56,R+k*(U/2+5.91),55,.49,.41,h)}for(let y of[11,67])for(let[R,P]of[[-58,76],[46,52]])o(y,22.48,R,.51,1.17,P,d),o(y,23.12,R,.75,.16,P,h);const T=53,p=45,g=30,_=new sn(1,1,1,90);function M(y,R,P,U){r(_,U,T,y,p,R,P,R)}M(7.86,g,15.72,x);for(let y of[.64,5.15,9.73,14.34,15.72])M(y,g+.52,y===15.72?.84:.6,h);for(let y=0;y<24;y++){const R=-1.025+y*.125;for(let U of[2.92,7.44,12.05])A(T+(g+.181)*Tt(R),U,p+(g+.181)*Mt(R),3.82,3.95,Z/2-R,2);const P=R+.0625;o(T+g*Tt(P),7.7,p+g*Mt(P),.64,14.15,.48,h,-P)}for(let y=-29;y<=29;y+=2){const R=2*Math.sqrt(g*g-y*y);e(T+y,p,2.03,R,15.7)}o(-.21,4.86,0,.77,9.6,34.8,"#cfb59e");for(let y=-2;y<=2;y++)A(-.67,3.08,5.44*y,5.33,5.93,-Z/2,1),A(-.71,7.9,5.44*y,4.22,.77,-Z/2,1);for(let y=0;y<6;y++)o(-1.04,3.14,(y-2.5)*5.44,1.25,6.24,1.33,u);o(-.71,6.57,0,1.42,.74,31,h),o(-.69,9.31,0,1.43,.61,34.86,u),e(-.63,0,1.41,29,9.5);for(let y of[-1,1])for(let R=0;R<5;R++)A(4.92,2.21+R*4.16,y*18.51,4.21,3.64,-Z/2);const E=pc.tower;C(E,0,35.8,36,66,v);for(let y of[-1,1]){const R=y===1?Z/2:-Z/2,P=E+y*17.9;o(P+y*.28,39.2,0,.81,54,4.76,m);for(let U=0;U<12;U++)A(P+y*.739,11.55+U*4.04,0,4.54,3.98,R,2);for(let U=-2;U<=2;U++)o(P+y*.76,39.1,U*.94,.13,54,.111,x);for(let U=0;U<36;U++)o(P+y*.77,12.6+U*1.5,0,.13,.076,4.75,w);for(let U of[-1,1]){const k=U*10.1;o(P+y*.29,35.71,k,.85,52.8,15.15,u);for(let G=0;G<4;G++){let tt=U*(4.63+3.07*G+(G>=2?1.34:0));for(let et=0;et<12;et++){const J=11.5+4.04*et;A(P+y*.923,J,tt,2.46,3.36,R,et%5===3?1:0),o(P+y*.83,J-1.76,tt,.48,.21,2.58,h)}}for(let G=0;G<6;G++)A(P+y*.943,60.31,U*(4.25+G*2.23),.94,2.15,R,1);for(let G=0;G<13;G++)o(P+y*.828,9.48+G*4.04,k,.32,.127,15.12,d);for(let G of[2.87,9.9,17.34])o(P+y*.8,35.9,U*G,.46,52.76,G===9.9?.89:.58,h);o(P+y*.67,62,k,1.46,.36,15.53,h),o(P+y*.55,62.32,k,1.33,.19,15.47,w)}for(let U of[-1,1])b(E+U*12.64,y*18,9.4,3,48.48,12,y===1?0:Z,9.4);o(E,40,y*18.21,12.6,56,2.43,u),o(E,40,y*19.51,1.44,55,.45,x);for(let U=0;U<13;U++){o(E,14.05+U*4.04,y*19.65,12.7,.148,.44,d);for(let k of[-1,1])o(E+k*4.58,15.88+U*4.04,y*19.55,.38,.52,.32,w)}o(E,68.23,y*18.31,13,.4,2.69,x)}o(E,67,0,27,8.2,20,m),o(E,66.08,0,36.81,.74,36.87,x);for(const y of[-1,1]){o(E+y*18.16,63.61,0,.73,1.08,36.65,w);for(let R=-6;R<=6;R++)o(E+y*18.21,64.98,R*2.76,.95,2.08,.47,u)}let L=new sn(Math.SQRT2*5.45,Math.SQRT2*10,6.6,4);L.rotateY(Z/4);let N=Ue(s,L,"#70a4b9",E,74.31,0);N.scale.x=1.35;for(let y of[-1,1])for(let R=-7;R<=7;R++)for(let P of[!1,!0]){let U=(k,G)=>P?new ht(E+13.5*G*R/7,k,y*10.04*G):new ht(E+y*13.55*G,k,10*G*R/7);c(U(63,1),U(71,1),.068,x),c(U(71,1),U(77.6,.545),.068,x)}for(let y=0;y<=9;y++){let R=1-Math.max(0,y-5)*.455/4;o(E,63.03+(y<=5?y*1.59:7.95+(y-5)*1.65),0,27.17*R,.1,20.23*R,x)}const I=Me("公益图书馆    ·    LIBRARY",960,126,"#ffedbc","#264043"),S=new Ze({map:Te(256,256,y=>{y.fillStyle="#145b58",y.fillRect(0,0,256,256),y.strokeStyle="#ffe8ae",y.lineWidth=6,y.beginPath(),y.arc(128,128,110,0,2*Z),y.stroke();for(let R of[-1,1])y.beginPath(),y.moveTo(128,99),y.lineTo(128+R*68,73),y.lineTo(128+R*68,151),y.lineTo(128,179),y.closePath(),y.stroke(),y.beginPath(),y.moveTo(128+R*12,95),y.lineTo(128+R*12,160),y.stroke()})});o(66,20.25,0,8.05,5.22,42.5,u),o(67.2,22.95,0,6.1,.32,43.33,x);for(let y=-2;y<=2;y++){const R=y*8.03;for(let P of[-1,1])A(70.07,20,R+P*1.67,3.29,2.84,Z/2,0);o(70.17,21.9,R,.18,.34,.5,w);for(let P=0;P<3;P++){for(let U of[-1,1])A(67.62,5.03+P*4.48,R+U*1.82,3.57,3.99,Z/2,1);o(67.75,7.16+4.49*P,R,.3,.39,7.8,w)}for(let P of[-1,1])o(67.99,3.13,R+P*1.06,.22,2.8,2,x),A(68.123,3.15,R+P*1.06,1.89,2.62,Z/2,0),o(68.15,3.1,R+P*1.06,.05,.139,1.96,v),o(68.12,3.13,R+P*.12,.12,2.84,.1,h),o(68.24,3.13,R+P*.34,.1,.69,.068,"#d2ac59");for(let P=-2;P<=2;P++)o(68.88,4.71,R+P*1.365,2.91,.086,1.32,"#6c98a2"),o(68.88,4.699,R+(P+.5)*1.365,2.93,.166,.078,x);o(70.36,4.69,R,.142,.205,6.95,x),o(68.26,4.351,R,.23,.49,4.27,x),a(68.384,4.36,R,3.61,.436,I,Z/2),o(68.304,1.799,R,.44,.055,4.32,d);for(let P of[-1,1]){o(68.37,3.062,R+P*2.145,.49,2.69,.124,w);for(let U=0;U<2;U++)o(68.26,1.88+U*2.16,R+P,.12,.075,1.99,x);for(let U=0;U<2;U++)o(68.297,2.81+.58*U,R+P*.34,.14,.057,.084,d);o(68.37,3.1,R+P*.34,.057,.645,.07,"#e4c087"),o(69.27,4.611,R+P*1.83,.62,.049,.231,"#fff4dd"),a(68.207,3.46,R+P*1.38,.293,.293,S,Z/2)}e(68,R,.48,4,4.7);for(let P of[-1,1])c(new ht(68,5.85,R+P*2.75),new ht(70.33,4.85,R+P*2.75),.033,x)}for(let y=0;y<=5;y++){let R=(y-2.5)*8.03;o(69.12,9.58,R,3.17,16.1,1.37,"#38424b"),o(70.73,9.62,R,.12,15.69,.89,"#515966"),o(69.08,1.95,R,3.61,.5,1.86,w);for(let P=0;P<9;P++)o(70.81,2.3+1.78*P,R,.067,.031,1.34,"#27343d");for(let P of[-1,1])o(70.82,9.62,R+.49*P,.079,15.64,.049,"#c5b693");e(69.1,R,3.31,1.42,18)}o(68.08,12.24,0,.6,1.93,7.7,"#75412a"),a(68.42,12.24,0,7.54,1.87,Me("公益图书馆",1024,218,"#ffe3a1","","STXingkai,KaiTi,serif",500),Z/2);for(let y of[-1,1]){o(68.41,12.24+y*.925,0,.055,.062,7.63,"#cab078"),o(68.41,12.24,y*3.78,.055,1.87,.061,"#cab078");for(let R=0;R<3;R++){const P=y*(12.23+R*2.33);o(71.01,2.09,P,1.31,.711,2.18,"#957054"),o(71.01,2.427,P,1.412,.14,2.23,"#edd5af"),l(71.01,2.56,P,.69,.392,1.12,"#558741"),i(71,2.86,P,1.63,.942,R%2),e(71.01,P,1.31,2.18,2.96)}}for(let y=0;y<12;y++){const R=1.73-.14*y;o(72.71+y*.46,R/2,0,.47,R,38.8,v),o(72.93+y*.46,R-.014,0,.05,.041,38.8,d)}o(69.88,.865,0,5.2,1.73,38.8,v);for(let y of[-1,1]){for(let R of[10.6,19.3]){for(let P=0;P<=3;P++){let U=72.42+P*1.78;c(new ht(U,1.85-P*.53,y*R),new ht(U,2.78-P*.53,y*R),.044,w)}c(new ht(72.42,2.78,y*R),new ht(77.76,1.19,y*R),.065,w)}o(74.5,1,y*21.11,7.6,1.96,3.3,d);for(let R=0;R<6;R++)l(72+R*1.02,2.44,y*21,1.1,.92,1.62,"#498454"),i(72+R,2.84,y*20.3,1.91,1.14,0);e(74.5,y*21.11,7.6,3.3,2.9)}}function nv(s,t){const{box:e,card:n,add:i}=s,r=$o(),o="#f7f3e6",a="#486978",l="#374956",c="#a32d25",f="#cabda7";for(const[d,x]of[[70,-1],[63,1],[83,-1],[84,-1],[59,-1],[64,-1],[31,-1],[62,-1],[34,-1],[58,-1],[89,1],[22,-1],[88,-1]]){const{wings:w,name:v}=dc.get(d),[m,A,C,b,T]=w[0],p=T*3.13,g=A+x*b*.5,_=x===1?0:Z,M=(N,I,S,y,R,P,U)=>e(m+x*N,I,g+x*S,y,R,P,U),E=(N,I,S,y,R,P)=>n(m+x*N,I,g+x*S,y,R,P,_),D=(N,I,S,y,R,P,U,k="")=>E(N,I,S,y,R,Me(P,Math.round(y/R*120),120,U,k,"Microsoft YaHei, sans-serif")),F=(N,I,S,y=2.24)=>{const R=p+S;return M(N,R/2,y*.5,I,R,y,o),M(N,R,y*.52,I+.81,.43,y+.82,l),t(m+N*x,g+x*y/2,I,y,R),R},L=(N,I,S,y)=>{const R=Math.ceil(I/3.3),P=I/R;for(let U=0;U<y;U++){for(let k=0;k<R;k++)E(N+(k+.5-R/2)*P,1.7+U*3.13,S+.058,P-.12,2.84,r[(k+U)%3===1?1:2]);M(N,.16+U*3.13,S+.15,I,.21,.51,a)}for(let U=0;U<=R;U++)M(N+(U-R/2)*P,y*1.565,S+.16,.143,y*3.13,.49,l)};if(d===70){const I=F(-14,10,5,3.21);L(-14,8.56,3.21,T),M(-14,p+2.47,3.28,9.21,4.8,.25,o),D(-14,p+2.94,3.44,8.36,2.57,"SFST",c),D(-14,p+.84,3.44,7.78,1.43,"食品学院",l),M(-14,I+.45,0,11.1,.37,7.3,o);for(let S=0;S<5;S++)M(-14+2*S-4,I+.67,0,.23,.33,7.91,l);for(let S of[-1,1])for(let y=0;y<6;y++)M(S*25,2.96+y*3.13,1.14,20.6,.23,1.52,o)}else if(d===63){M(0,p-2.3,1.56,23.3,5.34,1.57,o),D(0,p-1.63,2.371,18.4,2.46,"江南大学设计学院",l),D(0,p-3.81,2.371,16.8,1.09,"School of Design  Jiangnan University",l);for(let N of[-1,1]){F(22*N,18,.87),L(22*N,16.78,2.24,T);for(let I=0;I<=T;I++)M(22*N,3.13*I,2.38,17.44,.34,.82,o)}M(0,3.84,2.1,22,.31,5.23,l);for(let N=-3;N<=3;N++)M(N*2.98,3.56,3.11,2.31,.24,2.72,"#bfd3d1")}else if(d===83||d===64||d===31||d===58||d===22){const N=-C*.27,I=F(N,6,3.17,3),S=Te(192,1344,y=>{y.textBaseline="middle",y.textAlign="center",y.fillStyle=l,y.font="bold 133px KaiTi,serif";const R=Math.min(166,1314/v.length);Array.from(v).forEach((P,U)=>y.fillText(P,96,672+R*(U-(v.length-1)/2)))});E(N,I*.54,3.05,2.44,I*.86,new Ze({map:S,transparent:!0}));for(let y of[-1,1])M(N+2.69*y,I*.5,3.06,.49,I,.46,a);for(let y=0;y<3;y++){const R=C*.236+3.16*y;F(R,2.67,y===1?2:1,1.74),L(R,2.3,1.74,T)}if(d===83)for(let y=0;y<11;y++)M(-9+y*1.82,p+.15,0,.36,.47,8.5,l)}else if(d===59||d===62){for(let N of[-1,1]){const I=N*(C*.5-8);F(I,8.4,3,2.7);for(let S=0;S<T;S++)E(I,1.68+S*3.13,2.79,4.72,2.44,r[2]),M(I,.32+S*3.13,2.91,5.43,.4,.83,f);for(let S=0;S<5;S++)M(I-2.6+S*1.3,p/2,3.15,.22,p,.8,o);M(I,p+1.3,2.88,4.87,1.1,.21,a)}d===59?D(0,p-2.28,1.87,9.47,1.91,"人 文 学 院",o,l):D(0,p-2.28,1.87,11.24,1.53,"SCHOOL  OF  BUSINESS",o,l)}else{for(let N of[-1,1]){const I=N*C*.293;F(I,C*.196,1.54),L(I,C*.163,2.24,T);for(let S=0;S<T;S++)M(I,.33+S*3.13,2.55,C*.2,.31,.74,o)}d===88&&(M(0,p+1,1.28,7.2,6.22,.81,o),M(0,p+1,1.79,4.4,1.31,.23,c),M(0,p+1,1.79,1.31,4.4,.23,c))}}const u=196.5,h=568.5;e(u,2.09,h,33,4.18,13,"#f2f0e5"),t(u,h,33,13,7);for(let d of[-1,1]){e(u,5.36,h+d*3.64,35,.32,8.45,"#414850",0,d*.367),e(u,3.91,h+d*7.49,35.66,.32,.71,l);for(let x=-4;x<=4;x++){const w=u+3.6*x;e(w,1.89,h+d*6.63,2.37,x===0?3.6:2.2,.3,"#5e3831");for(let v=-3;v<=3;v++)e(w+.283*v,2.07,h+d*6.81,.112,1.51,.11,"#bf995f");e(w+1.71,1.96,h+d*7.18,.24,3.98,.24,"#623b2d")}n(u,3.12,h+d*7.44,4.31,1.13,Me("谢家旧宅",630,150,"#ecd384","#452d28","KaiTi,serif"),d===1?0:Z);for(let x=-2;x<=2;x++){const w=7.34-Math.abs(x)*1.12;e(u+16.5*d,w/2,h+x*2.82,.56,w,2.82,o),e(u+16.5*d,w,h+x*2.82,.83,.21,3,l)}}e(u,6.94,h,35.1,.42,.53,l)}function iv(s,t,e,n,i,r){const{pole:o,box:a,add:l,card:c,blob:f,shade:u}=s,h="#53697a",d="#eee5d2",x="#fffcf3",w="#266967",v=new sn(1,1,1,56);for(const[T,p,g,_]of[[158,-673,13,9.6],[355,-642,14,8.7],[89,-499,14,9.4],[36,-674,33,9.3],[411,-655,5,8.1]])for(let M=0;M<g;M++){const E=p+M*_;!yn(T,E,1.1)&&!xr(T,E)&&!Ys.some(([D,F,L,N])=>Math.abs(T-D)<L/2+1&&Math.abs(E-F)<N/2+1)&&Math.hypot(T-149,E+413)>54&&n(T,E,M%6===2?2:0,1.12)}for(let T=0;T<128;T++){const p=(156+2*Z*62)/128,g=T%32*p,_=Math.floor(T/32)%2===0?g:32*p-g,M=Math.max(0,(_-39)/62),E=Tt(M)*(T>32&&T<96?-1:1),D=Mt(M)*(T>=64?-1:1),F=Math.atan2(E,D),L=(S,y)=>new ht(268+(62+S)*E,y,-549+(T<64?1:-1)*Math.min(39,_)+(62+S)*D),N=(S,y,R,P,U,k)=>{const G=L(S,y);a(G.x,G.y,G.z,R,P,U,k,F)};if(T%16===0||T===31||T===33)N(9,6.05,p*1.39,1.77,2.52,d),N(9.48,6.99,p*1.69,.35,3.66,x),T%16===0&&c(L(10.41,0).x,5.94,L(10.41,0).z,1.21,.83,Me(String(T/16+1).padStart(2,"0"),168,107,x,w),F);else{N(8.94,3.32,p*1.28,6.65,1.13,h);for(let S=0;S<7;S++){const y=T%8===0?x:["#217b9e","#e4ad47","#369ab7","#f8d473"][Math.floor(T/8)%4];N(.34+S*1.3,.65+S*.86,p*1.17,.49,1.91,y),N(.34+S*1.3,.37+S*.86,p*1.18,.56,1.92,d)}N(9.27,5.38,p*1.2,2.13,.74,h),N(9.43,6.65,p*1.2,.59,1.62,x),N(8.93,1.76,p*1.2,3.57,1.19,"#788990"),N(9.68,3.26,p*1.19,.22,.72,x),N(9.71,4.75,p*1.15,1.98,.42,"#48788b");for(let S=-1;S<=1;S++){const y=L(10,0);a(y.x+Tt(F)*S*p*.34,4.76,y.z-Mt(F)*S*p*.34,.119,2.17,.19,x,F)}if(T%4===2&&(N(9.72,1.49,2.23,2.98,.32,"#385366"),N(9.95,1.51,.094,3.07,.14,d)),T%2===1){N(10.42,3.6,.91,7.33,1.65,d);const S=L(9,0);t(S.x,S.z,p*1.73,p*1.73,7)}}}for(const T of[-1,1]){const p=268+T*12;a(p,7.51,-439.1,17.52,1.88,1.75,x),c(p,7.51,-438.17,15.97,1.52,Me(T<0?"江 南 大 学":"体 育 中 心",1024,148,w));for(const g of[-5.74,5.74])a(p+g,5.36,-439.22,.44,3.33,.44,h)}for(let T of[-1,1]){const p=-549+T*55.5;for(let g of[-1,1])o(new ht(268+3.7*g,.1,p),new ht(268+3.7*g,2.56,p),.08,x);a(268,2.55,p,7.56,.16,.16,x);for(let g=0;g<2;g++){let _=g?40:18,M=g?16:5.5;a(268,.166,p-T*M,_,.03,.175,x);for(const E of[-1,1])a(268+E*_*.5,.166,p-T*M*.5,.175,.03,M,x)}}for(let T=-4;T<5;T++)a(268+T*7.9,.127,-549,7.9,.012,112,T%2?"#6ab961":"#72bf65");const m=-225,A=-34,C=new sn(1,1,1,6);l(C,d,m,.31,A,5.46,.54,5.46);for(let T=0;T<6;T++){const p=T*Z/3,g=m+3.39*Mt(p),_=A+3.39*Tt(p);a(g,2.43,_,.41,4.62,.41,"#87442f",p),o(new ht(g,3.8,_),new ht(m+5.86*Mt(p),4.96,A+5.86*Tt(p)),.146,h),t(g,_,.47,.47,4.8)}for(let T=0;T<7;T++)l(C,T%2?h:"#374e5c",m,4.68+T*.36,A,5.87-T*.74,.4,5.87-T*.74);f(m,7.4,A,.28,.62,.28,"#da9e44");for(let T=0;T<23;T++){const p=-270+T*2,g=-79+T*2.04;a(p,.064,g,3.1,.093,2.92,"#bb9066",.78)}for(const[T,p,g,_]of[[-376,-58,24,-.14],[-53,-260,55,Z/2],[-44,-691,30,Z/2],[-114,467,30,Z/2],[-163,315,24,Z/2]])for(let M of[-1,1]){const E=T+M*5.28*Tt(_),D=p-M*5.28*Mt(_);a(E,1.01,D,.14,.16,g,h,_);for(let F=-g/2;F<=g/2;F+=2.4){const L=E+F*Mt(_),N=D+F*Tt(_);a(L,.57,N,.26,1.08,.26,d,_)}}for(let T=0;T<=18;T++){const p=(T-9)*.135,g=195+33*Mt(p),_=561-33*Tt(p);a(g,4.23,_,4.91,.42,7.83,"#7196aa",-p);for(const M of[-1,1]){const E=g+M*2.78*Mt(p),D=_-M*2.78*Tt(p);a(E,2.11,D,.36,4.22,.36,x,-p),t(E,D,.36,.36,4.34)}}for(let T=0;T<2;T++)l(v,T?"#66a852":d,195,.096+T*.19,568,22-T,.16,22-T);for(let T=0;T<22;T++)i(195+19.5*Tt(T*.286),.65,568+19.5*Mt(T*.286),2.7,1.22,T%3);e(337,-153,107,69,0,.071);for(let T=0;T<6;T++)for(let p=0;p<19;p++){const g=291+17*T,_=-181+3.16*p;if(a(g,.093,_,5.68,.02,.098,x),p%6===1)a(g,.19,_+1.42,5.87,.24,2.38,"#7db551"),T!==2&&T!==3&&n(g,_+1.42,0,.9);else if((T+p)%3===0&&Math.abs(_+164)>5){const M=["#faf6ed","#b04642","#7595ac","#48667a"][p%4];a(g,.55,_+1.53,4.26,.73,1.92,M),a(g,1.076,_+1.53,2.56,.62,1.81,h),a(g,1.427,_+1.53,2.37,.116,1.91,M);for(let E of[-1,1])for(let D of[-1,1])f(g+1.44*E,.36,_+1.53+D*.91,.346,.346,.163,"#2f3a45");t(g,_+1.53,4.3,1.91,1.46)}}for(const[T,p]of[[-514,-94],[-290,-590],[-96,255],[183,70]]){const g=T===-96?40:19;for(let _=0;_<32;_++){const M=_*Z/16,E=T+Mt(M)*g,D=p+Tt(M)*g;e(E,D,g*.216,2.46,M,.073),_%4===0&&(n(E+Mt(M)*4,D+Tt(M)*4,_%3,1.09),i(E-Mt(M)*3,.74,D-Tt(M)*3,3.08,1.51,_%3))}}for(const[T,p,g,_]of[[-53,-699,0,"第一食堂"],[34,-533,Z/2,"体育中心"],[276,-288,Z/2,"校医院"],[258,-62,-Z/2,"世纪广场"],[258,61,-Z/2,"世纪广场"],[255,283,-Z/2,"第二教学楼"],[255,612,-Z/2,"第四食堂"],[7,475,0,"第三食堂"],[-272,459,Z,"溪苑"],[-333,-695,Z,"梅园公寓"],[-527,-785,0,"桂园公寓"],[-462,112,-Z/2,"无锡医学院"],[-441,169,Z/2,"生命科学与健康工程学院"],[-385,-278,-Z/2,"机电中心"],[-364,-375,Z/2,"环境与生态学院"]]){const M=Tt(g),E=Mt(g),D=(F,L,N,I,S,y,R)=>a(T+M*F+E*N,L,p-E*F+M*N,I,S,y,R,g);for(let F of[-1,1])D(F*3.32,1.61,0,.13,3.21,.14,h),t(T+M*F*3.32,p-E*F*3.32,.17,.17,3.19),D(F*1.75,.29,.71,.17,.56,.69,h);D(0,3.27,.71,7.72,.22,2.92,h),D(0,3.42,.71,7.89,.12,3.04,"#8ab3bf"),D(0,.59,.67,4.24,.12,.62,"#b87949"),D(0,2.48,.06,6.55,.89,.17,w);for(const F of[-1,1])c(T+E*.18*F,2.48,p+M*.18*F,5.95,.66,Me(_+"站",672,94,x),g+(F<0?Z:0))}const b=(T,p)=>xr(T,p)||yi(T,p)||yn(T,p,1.05)||!jr(qr,T,p)||T>0&&p>-335&&p<348||T>40&&p<-340&&p>-697||T<-480&&p<-387&&p>-580||Math.abs(T+217)<76&&Math.abs(p+27)<75||js.some(([g,_,M,E])=>Math.abs(g-T)<M/2+2.4&&Math.abs(_-p)<E/2+2.4)||De.some(([,g,_])=>Math.hypot(g-T,_-p)<11)||Ys.some(([g,_,M,E])=>Math.abs(T-g)<M/2+1.4&&Math.abs(p-_)<E/2+1.4)||Xr.some(([g,_,M,E])=>Math.hypot(T-g,Math.max(0,Math.abs(p-_)-E+M))<M+12);for(const[T,...p]of Ko)if(!(T<8))for(let g=1;g<p.length;g++){const[_,M]=p[g-1],[E,D]=p[g],F=Math.hypot(E-_,D-M);for(let L=6;L<F-3;L+=10.5)for(let N of[-1,1]){const I=_+((E-_)*L+N*(D-M)*(T/2+2.76))/F,S=M+((D-M)*L-N*(E-_)*(T/2+2.76))/F;b(I,S)||(n(I,S,L%4===0?2:1,.82+lt()*.51),L%3===0&&i(I,.61,S,2.4,1.24,g%3))}}for(let T=0;T<8700;T++){const p=lt()*1420-945,g=lt()*1870-1050;if(b(p,g))continue;const _=5.2+lt()*6.1,M=T%7===1?2:T%2;a(p,_*.31,g,.28,_*.62,.29,"#654c3a");for(let E=0;E<3;E++)c(p,_*.71,g,_*1.04,_*.79,r[M],E*Z/3,.07,0,!0);u(p,g,_*.94,_*.88,.075),t(p,g,.28,.28,_*.61)}}function sv(s,t,e,n,i,r){const{box:o,card:a,shade:l,blob:c,pole:f}=s,u=$o(),h="#f1e9d9",d="#2b4457",x="#9b9d96",w="#485765",v="#d4cebf",m=new We({map:Te(256,256,p=>{p.fillStyle="#a8a9a4",p.fillRect(0,0,256,256);for(let g=0;g<32;g++)for(let _=-1;_<12;_++)p.fillStyle=["#c4c2b8","#c9c8be","#cccac2","#c6c6bd"][(_+2+g*3+_*g)%4],p.fillRect(_*24+g%2*12,g*8,23,7)})}),A=(p,g,_,M,E,D,F=-Z/2,L="",N="#ffefc2")=>a(g,_,M,E,D,Me(p,Math.min(1536,Math.round(180*E/D)),180,N,L,"STKaiti,KaiTi,serif"),F);for(const[p,[g,_,M,E,D]]of dc.get(45).wings.entries()){const F=D*4.05;t(g,_,M,E,F+.7),o(g,F/2,_,M,F,E,m),o(g,.45,_,M+.32,.89,E+.32,d),o(g,F-.31,_,M+.6,.22,E+.64,w),o(g,F+.16,_,M+1.16,.59,E+1.16,h),o(g,F+.46,_,M-.62,.16,E-.62,w),l(g,_,M+12,E+14,.095);for(let L=0;L<4;L++){const N=L*Z/2,I=L%2?E:M,S=(L%2?M:E)/2,y=Math.cos(N),R=Math.sin(N),P=(G,tt,et,J,W,q,Q)=>o(g+y*G+R*(S+et),tt,_-R*G+y*(S+et),J,W,q,Q,N),U=Math.max(2,Math.round((I-3)/4.06)),k=(I-3)/U;if(!(p===1&&L%2===0||p===3&&L===0)){for(let G=0;G<D;G++){const tt=G*4.05+2.24;P(0,tt-1.39,.17,I-.39,.23,.64,x),P(0,tt+1.42,.215,I-.24,.24,.76,h);for(let et=0;et<U;et++){const J=k*(et-(U-1)/2);if(!(L===3&&p===1&&Math.abs(J)<7)){P(J,tt,.045,k-.31,2.64,.17,d),a(g+y*J+R*(S+.136),tt,_-R*J+y*(S+.136),k-.52,2.44,u[(et+G)%6===0?1:2],N),P(J,tt+.67,.19,k-.39,.087,.12,w);for(let W of[-1,1])P(J+W*k*.16,tt,.18,.068,2.55,.122,w)}}}for(let G=0;G<=U;G++){const tt=(G-U*.5)*k;L===3&&p===1&&Math.abs(tt)<7||P(tt,F*.5,.27,G%4===0?.63:.34,F,.86,G%4===0?v:h)}for(let G of[-1,1])P(G*(I/2-.66),F*.5,.16,1.31,F+.33,.59,m)}}for(let L=0;L<Math.floor(M/13);L++){const N=g+(L+.5-Math.floor(M/13)/2)*12.3;o(N,F+1.1,_,4.6,1.27,2.81,"#90a3ab"),o(N,F+1.8,_,4.74,.16,3.02,h);for(let I=0;I<5;I++)o(N,F+.67+I*.194,_+1.44,3.94,.082,.106,d)}}for(const p of[110,174])o(p,21.63,-298,6,2.51,16,m),o(p,22.94,-298,6.47,.22,16.6,h);const C=-267;o(110,8.37,C,2.3,16.74,15.81,d);for(let p=-4;p<=4;p++){const g=C+p*1.57;for(let _=0;_<4;_++)a(108.79,2.13+_*3.88,g,1.53,3.76,u[2],-Z/2);o(108.64,8.36,g+.78,.27,16.48,.088,x)}for(let p=-1;p<=1;p++){o(108.52,1.67,C+p*3.13,.38,3.34,3.09,w);for(let g of[-1,1]){const _=C+p*3.13+g*.757;a(108.298,1.72,_,1.396,2.94,u[1],-Z/2),o(108.181,1.48,_-g*.55,.125,1.26,.072,"#e8ca8c"),o(108.24,1.59,_,.06,.09,1.43,h)}}for(let p of[-1,1]){const g=C+p*7.81;o(108.51,8.67,g,3.39,17.34,1.67,m),o(106.72,8.74,g,.29,17.2,1.29,h),o(108.52,.62,g,3.81,1.24,2.01,w),t(108.5,g,3.48,1.69,17.52);for(let M=0;M<18;M++)o(106.55,.67+M*.91,g,.053,.026,1.37,x);const _=104.6;o(_,2.06,g,.37,4.12,.43,d),t(_,g,.45,.46,4.12);for(let M=0;M<4;M++)f(new ht(103.27,4.52,C+p*(1.51+1.8*M)),new ht(108.36,6.16,C+p*(1.51+1.8*M)),.049,w)}o(108.39,17.09,C,4,.57,17.74,h),o(106.13,4.15,C,6.57,.48,17.98,d),o(106.13,4.44,C,6.7,.155,18.12,v);for(let p=-5;p<=5;p++)o(106,3.877,C+p*1.48,4,.074,.16,"#fff8cf");o(108.22,5.29,C,.81,1.23,13.86,"#231f2b"),A("厚 重 数 理    博 学 至 新",107.78,5.33,C,10.6,.737,-Z/2,"","#ff6546"),o(108.23,7.4,C,1.23,2.8,14.73,m),A("钱 伟 长 楼",107.57,7.48,C,9.72,2.04,-Z/2,"","#41372e");for(let p of[8.96,12.24,15.88])o(108.16,p,C,1.44,.31,14.43,v);t(109.8,C,3.43,14.08,17),o(102.35,10.59,-292.9,1.65,21.21,6.45,m),o(101.45,10.73,-292.9,.17,20.1,5.53,h),o(102.1,21.16,-292.9,2.47,.36,6.82,w);const b=Te(256,1536,p=>{p.textAlign="center",p.textBaseline="middle",p.font="bold 128px KaiTi,serif",p.fillStyle="#283e51",Array.from("光电信息与物理科学学院").forEach((g,_)=>p.fillText(g,128,72+_*139))});a(101.32,10.92,-292.9,2.76,17.47,new Ze({map:b,transparent:!0}),-Z/2),o(101.37,7.72,-240.85,1.6,4.83,12.64,m),A("数学与数据科学学院",100.52,8.09,-240.85,11.13,1.35,-Z/2,"","#234f69"),A("SCHOOL  OF  MATHEMATICS  AND  DATA  SCIENCE",100.52,6.96,-240.85,10.6,.428,-Z/2,"","#255471"),t(102,-292.9,1.5,6.4,21),t(101.5,-240.85,1.72,12.4,12),e(92,-267,39,40,0,.075),e(71,-267,7,7,0,.077),e(149,-266,42,35,0,.072);for(let p of[-1,1]){for(let _=0;_<3;_++)o(95,.083,C+p*(7.2+_*.37),22,.012,.19,w);const g=C+p*13.54;o(95,.318,g,9,.64,3.2,x),o(95,.684,g,9.28,.13,3.43,v),t(95,g,9,3.4,.72);for(let _=-1;_<=1;_++)c(95+_*2.83,.91,g,1.56,.48,1.41,"#468354"),i(95+_*2.83,1.41,g,2.77,1.32,_+1);n(94,g+p*15.3,p===1?2:0,1.04),n(102,g,p===1?0:1,.79);for(let _=0;_<6;_++)n(90+_*9,-321+p*4,_%3,1.26)}for(const[p,g]of[[136,-257],[148,-218],[128,-218],[100,-217],[189,-303]]){n(p,g,2,1.36);for(let _=0;_<3;_++)a(p,.94,g,5.1,2,r[1],_*Z/3);l(p,g,7,5,.088)}for(let p=0;p<21;p++){let g=126+4.2*p;o(g,.21,-195,3.9,.39,4.02,x),o(g,.5,-195,3.78,.34,3.81,"#53934d")}for(let p=0;p<3;p++){let g=56+p*6;for(let _=0;_<15;_++)o(g,.084,-299+_*2.74,5.1,.018,.11,h)}e(57,-280,27,44,0,.066),o(59,.043,-228,40,.063,41,"#889296");for(let p=0;p<4;p++)for(let g=0;g<13;g++){const _=43+p*9.91,M=-247+g*3.13;o(_,.082,M,5.35,.014,.112,h),g%5===1&&(o(_,.27,M+1.52,5.95,.51,2.26,x),o(_,.54,M+1.52,5.64,.19,2.09,"#739454"),n(_,M+1.52,p%2,.96))}for(let p=0;p<4;p++)n(38+p*11,-313,0,1.39);for(let p=0;p<8;p++)n(105+p*7.9,-226,p%3,1.19);e(144,-268,54,38,0,.076);for(let p=0;p<=10;p++)o(130+3.88*p,.081,-271,.062,.008,30,x),o(149,.081,-284+p*2.72,42,.008,.073,x);for(const p of[131,163])for(const g of[-281,-261])o(p,.26,g,.37,.52,.37,w),f(new ht(p,.3,g),new ht(p,4.4,g),.076,d),o(p,4.36,g,1.24,.136,.43,d),o(p,4.26,g,1.14,.085,.31,"#fffadd"),t(p,g,.31,.31,4.34),l(p,g,1.86,1.45,.091);o(218,.05,-303,62,.084,39,"#68747d");for(let p=0;p<20;p++)for(const g of[-318,-289]){const _=190+2.94*p;o(_,.104,g,.086,.014,5.64,"#f7d575"),!(p%5!==1||Math.abs(_-211)<6)&&(o(_+1.47,.52,g,1.87,.78,4.18,p%2?"#c3d5d9":"#9b4e42"),o(_+1.47,1.06,g,1.71,.61,2.37,d),o(_+1.47,1.39,g,1.68,.09,2.22,p%2?"#e7eff1":"#b75848"),t(_+1.47,g,1.8,4.1,1.42))}const T=new sn(1,1,1,64);for(const[p,g,_,M]of[[17.7,.064,.092,v],[16.97,.094,.076,"#7c8790"],[7.18,.161,.165,h],[6.63,.28,.22,x],[6.44,.393,.118,"#83ae5d"]])s.add(T,M,266,g,-331,p,_,p);for(let p=0;p<26;p++){const g=2*Z*p/26,_=Math.cos(g),M=Math.sin(g);o(266+M*11.4,.141,-331+_*11.4,1.44,.01,.138,h,g),i(266+M*5.78,.77,-331+_*5.78,1.42,1.12,p%2)}t(266,-331,8,8,.49),n(266,-331,0,1.36);for(let p of[-1,1])for(let g=-5;g<=5;g++)o(266+21*p,.099,-331+g*.89,3.22,.014,.42,h),o(266+g*.89,.099,-331+21*p,.42,.014,3.22,h);for(const[p,g]of[[248,-342],[284,-320],[94,-325],[94,-206]]){f(new ht(p,0,g),new ht(p,3.85,g),.073,d),t(p,g,.18,.18,3.81);for(const _ of[-1,1])A(p===94&&g===-206?"华山路":"黄山路",p,3.53,g+_*.084,3.38,.78,_===1?0:Z,"#247674","#fff"),p>200&&A("两江路",p+_*.084,2.72,g,3.38,.78,_*Z/2,"#247674","#fff")}}function rv(s,t,e,n,i){const{box:r,card:o,add:a,pole:l,blob:c}=s,f="#fffbef",u="#597181",h="#244258",d="#e3d6bd",x=new sn(1,1,1,80),w=(b,T,p,g,_,M)=>a(x,M,b,T,p,g,_,g),v=149,m=-413;e(v,m,117,115,0),w(v,7.2,m,48,14.4,"#668997");for(let b=0;b<32;b++){const T=b*Z/16,p=Tt(T),g=Mt(T);t(v+42*g,m+42*p,11.5,11.5,18),r(v+g*48,7.25,m+p*48,1.66,14.5,1.32,d,T),r(v+g*48.71,7.29,m+p*48,.58,14.4,.28,f,T);for(let _ of[4.18,9.75,14.1])r(v+g*48.36,_,m+p*48,9.71,.34,.54,f,T);for(let _=0;_<8;_++){const M=_*6,E=M+6,D=F=>new ht(v+g*F,14.7+13.14*Math.sqrt(Math.max(0,1-(F/50)**2)),m+p*F);l(D(M),D(E),.16,d)}}t(v,m,60,60,26),w(v,14.39,m,50.2,1.12,f),a(new Cn(1,64,18,0,Z*2,0,Z/2),f,v,14.68,m,50,12.81,50),w(v,27.68,m,12.94,.88,u),w(v,28.18,m,12.31,.61,"#abc9d5"),r(v,4.5,m+48.81,23.2,8.7,3.5,h),r(v,4.5,m+50.64,25.56,.62,7,f);for(let b=-5;b<=5;b++)r(v+b*1.87,2.16,m+50.7,1.68,4.02,.2,"#7697a6"),r(v+b*1.87,2.1,m+51,.098,4.31,.21,d);o(v,6.66,m+50.66,13,2.5,Me("体 育 馆",755,170,"#fff3b8"));for(let b of[-1,1])for(let T=0;T<5;T++)i(v+b*(22+7*T),-348,T%3,1.14);for(let b=-18;b<=18;b++){const T=Math.sign(b)*Math.max(0,Math.abs(b)*3.1-39)/65,p=65,g=268-p*Tt(T),_=-549+Math.max(-39,Math.min(39,b*3.1))+p*Mt(T);r(g,10+.89*Tt(T*4),_,22,.49,3.6,f,T*.72,0,.109),b%3===0&&(l(new ht(g-7,0,_),new ht(g-6,11,_),.21,u),l(new ht(g-6,8,_),new ht(g+8,11,_),.15,u))}const A=new We({map:Te(256,512,b=>{b.fillStyle="#408d80",b.fillRect(0,0,256,512),b.strokeStyle="#f9efcb",b.lineWidth=3,b.strokeRect(21,21,214,470),b.strokeRect(44,21,168,470),b.strokeRect(44,115,168,282),b.beginPath(),b.moveTo(128,115),b.lineTo(128,397),b.moveTo(0,256),b.lineTo(256,256),b.stroke()})}),C=new We({map:Te(512,960,b=>{for(let T=0;T<12;T++)b.fillStyle=T%2?"#509455":"#65a461",b.fillRect(0,T*80,512,80);b.strokeStyle="#f3f4db",b.lineWidth=4,b.strokeRect(16,19,480,922),b.beginPath(),b.arc(256,480,67,0,2*Z),b.moveTo(16,480),b.lineTo(496,480),b.stroke();for(let T of[19,941]){let p=T===19?1:-1;b.strokeRect(113,T,286,139*p),b.strokeRect(190,T,132,51*p)}})});for(const[b,T,p,g,_,M]of Ys){if(_===1&&M===1){o(b,.083,T,p,g,C,0,-Z/2);for(let E of[-1,1]){r(b,2.53,T+E*g*.48,7.46,.18,.18,f);for(let D of[-1,1])r(b+D*3.61,1.31,T+E*g*.48,.18,2.61,.18,f)}continue}r(b,.04,T,p,.079,g,"#c36d51");for(let E=0;E<_;E++)for(let D=0;D<M;D++){const F=b+((E+.5)/_-.5)*p,L=T+((D+.5)/M-.5)*g;o(F,.088,L,p/_*.89,g/M*.89,A,0,-Z/2);for(let N of[-1,1])r(F+p/_*.441*N,.59,L,.087,1.17,.09,u);r(F,1.09,L,p/_*.88,.067,.087,f)}}for(let[b,T,p,g]of lu){const _=Tt(p),M=Mt(p),E=(L,N,I,S,y,R,P)=>r(b+_*L+M*I,N,T-M*L+_*I,S,y,R,P,p);e(b,T,54,33,p);for(const L of[-1,1]){E(L*12,3.31,0,3.1,6.62,4.36,d),E(L*12,3.21,2.21,1.74,5.66,.32,u),E(L*18,2.34,0,8.4,4.68,5.6,h),E(L*18,4.8,0,9.6,.49,6.6,f);for(let N=-2;N<=2;N++)E(L*18+N*1.51,2.54,2.81,1.34,2.43,.146,"#87b5bf");t(b+L*16.4*_,T-L*16.4*M,_*_*7+5,5+M*M*7,6.6);for(let N=0;N<5;N++)E(L*(6.33+N*.84),.46,2,.18,.92,.18,u)}const D=Math.abs(M)>.5,F=g==="南大门"?"#784733":D?"#4c6b75":h;E(0,6.7,0,31,1.74,5.6,F);for(const L of[-1,1]){for(let N=-3;N<=3;N++)E(L*18+1.12*N,2.64,-2.84,.95,2.19,.17,"#8dadb9");for(let N=0;N<4;N++)E(L*12,1.12+N,2.36,2.78,.12,.32,f),E(L*12,1.12+N,-2.36,2.78,.12,.32,f);for(const N of[-1,1]){const I=L*18.6,S=N*5.18;E(I,.31,S,9.5,.58,2.81,d);for(let y=-2;y<=2;y++){const R=I+y*1.77;n(b+_*R+M*S,.96,T-M*R+_*S,1.99,1.66,(y+2)%3),c(b+_*R+M*S,.58,T-M*R+_*S,1.15,.43,.94,"#598743")}}if(D)E(L*11.12,7.98,0,8.6,.49,6.14,F);else{for(let N=0;N<9;N++)E(L*(6.34+N*1.09),8.41,0,.17,.61,5.72,u);E(L*10.7,8.88,0,9.73,.39,5.89,d),E(L*10.7,9.16,0,10.16,.19,6.47,F)}}E(0,7.72,0,32,.42,6.29,f);for(const L of[-1,1])o(b+M*L*2.831,6.71,T+_*L*2.831,11.3,1.59,Me("江 南 大 学   "+g,1024,144,"#ffedb6"),p+(L>0?0:Z))}for(const[b,T]of[[267,467],[-448,467],[26,-691]]){w(b,.09,T,18,.079,"#808992"),w(b,.22,T,6,.31,d),w(b,.42,T,5.7,.22,"#6db553"),t(b,T,8,8,1.63);for(let p=0;p<18;p++)n(b+4.6*Mt(p*.35),.94,T+4.6*Tt(p*.35),1.84,1.3,p%3);c(b,1,T,2.37,1.27,2.36,"#488254")}}class Ur extends ln{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new un;const n=this,i=e.color!==void 0?new te(e.color):new te(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,l=e.shader||Ur.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,f=new Ii,u=new X,h=new X,d=new X,x=new ge,w=new X(0,0,-1),v=new pe,m=new X,A=new X,C=new pe,b=new ge,T=this.camera,p=new zi(r,o,{samples:c,type:Zs}),g=new kn({name:l.name!==void 0?l.name:"unspecified",uniforms:Oh.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});g.uniforms.tDiffuse.value=p.texture,g.uniforms.color.value=i,g.uniforms.textureMatrix.value=b,this.material=g,this.onBeforeRender=function(_,M,E){if(h.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(E.matrixWorld),x.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(x),m.subVectors(h,d),m.dot(u)>0===!0&&this.forceUpdate===!1)return;m.reflect(u).negate(),m.add(h),x.extractRotation(E.matrixWorld),w.set(0,0,-1),w.applyMatrix4(x),w.add(d),A.subVectors(h,w),A.reflect(u).negate(),A.add(h),T.position.copy(m),T.up.set(0,1,0),T.up.applyMatrix4(x),T.up.reflect(u),T.lookAt(A),T.far=E.far,T.updateMatrixWorld(),T.projectionMatrix.copy(E.projectionMatrix),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(T.projectionMatrix),b.multiply(T.matrixWorldInverse),b.multiply(n.matrixWorld),f.setFromNormalAndCoplanarPoint(u,h),f.applyMatrix4(T.matrixWorldInverse),v.set(f.normal.x,f.normal.y,f.normal.z,f.constant);const F=T.projectionMatrix;C.x=(Math.sign(v.x)+F.elements[8])/F.elements[0],C.y=(Math.sign(v.y)+F.elements[9])/F.elements[5],C.z=-1,C.w=(1+F.elements[10])/F.elements[14],v.multiplyScalar(2/v.dot(C)),F.elements[2]=v.x,F.elements[6]=v.y,F.elements[10]=v.z+1-a,F.elements[14]=v.w,n.visible=!1;const L=_.getRenderTarget(),N=_.xr.enabled,I=_.shadowMap.autoUpdate;_.xr.enabled=!1,_.shadowMap.autoUpdate=!1,_.setRenderTarget(p),_.state.buffers.depth.setMask(!0),_.autoClear===!1&&_.clear(),_.render(M,T),_.xr.enabled=N,_.shadowMap.autoUpdate=I,_.setRenderTarget(L);const S=E.viewport;S!==void 0&&_.state.viewport(S),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return p},this.dispose=function(){p.dispose(),n.material.dispose()}}}Ur.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function pu(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new He;let c=0;for(let f=0;f<s.length;++f){const u=s[f];let h=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,f),c+=d}}if(e){let f=0;const u=[];for(let h=0;h<s.length;++h){const d=s[h].index;for(let x=0;x<d.count;++x)u.push(d.getX(x)+f);f+=s[h].attributes.position.count}l.setIndex(u)}for(const f in r){const u=qf(r[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,u)}for(const f in o){const u=o[f][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let h=0;h<u;++h){const d=[];for(let w=0;w<o[f].length;++w)d.push(o[f][w][h]);const x=qf(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(x)}}return l}function qf(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const f=s[c];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=f.gpuType),i!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}const o=new t(r),a=new en(o,e,n);let l=0;for(let c=0;c<s.length;++c){const f=s[c];if(f.isInterleavedBufferAttribute){const u=l/e;for(let h=0,d=f.count;h<d;h++)for(let x=0;x<e;x++){const w=f.getComponent(h,x);a.setComponent(h+u,x,w)}}else o.set(f.array,l);l+=f.count*e}return i!==void 0&&(a.gpuType=i),a}function ov(s,t){const e={value:0};for(const i of s){const r=i===t;i.customProgramCacheKey=()=>r?"willow":"leaf",i.onBeforeCompile=o=>{o.uniforms.uWind=e,o.vertexShader=`uniform float uWind;
`+o.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      #ifdef USE_INSTANCING
      float phase = dot(instanceMatrix[3].xz,vec2(.31,.24));
      float tip = ${r?"1.-uv.y":"uv.y"};
      transformed.x+=tip*tip*(.019*sin(phase+uWind*1.7)+.008*sin(phase*.53+uWind*2.63+position.y*4.));
      #endif
    `)}}const n=new te("#edbdab");return(i,r)=>{e.value=i;for(const o of s)o.color.set(16777215).lerp(n,r)}}function av(s,t,e,n){const{card:i,box:r,add:o,pole:a,blob:l,shade:c}=s,f="#c3bbad",u="#645a50",h="#35454d",d="#be875a",x=new sn(1,1,1,48);for(const[v,m]of _c){o(x,f,v,-.071,m,5.58,.28,5.58),o(x,"#e7d9bf",v,.074,m,5.24,.021,5.24);for(let A=-7;A<=7;A++){const C=A*Z/11,b=v+Mt(C)*5.32,T=m+Tt(C)*5.32;if(r(b,.63,T,.2,1.19,.2,f,C),r(b,1.25,T,.25,.14,.25,h,C),t(b,T,.29,.29,1.25),A!==7)for(const p of[.46,1.09]){const g=C+Z/22;r(v+Mt(g)*5.27,p,m+Tt(g)*5.27,1.57,.089,.091,h,g)}}}for(let v=0;v<81;v++)r(-169+(v-40)*.382,.005,158,.37,.156,9,v%4===0?"#ae7854":d);for(const[v,m,A,C]of[[-184,154,15,0],[-184,162,15,0],[-154,154,4,Z/2],[-53.87,-20,20,Z/2],[-47.86,-41,10,Z/2],[-47.86,21,10,Z/2]])for(let b=0;b<=A;b++){const T=v+2*b*Tt(C),p=m+2*b*Mt(C),g=v<-100;if(r(T,.49,p,.24,1.07,.24,g?u:f),r(T,1.056,p,.31,.143,.31,g?h:"#e4ddcc"),t(T,p,.25,.25,1.12),b<A){for(let _ of[.42,.936])r(T+Tt(C),_,p+Mt(C),2.02,.114,.125,g?u:f,-C);r(T+Tt(C),.024,p+Mt(C),2.03,.17,.38,g?u:f,-C)}}const w=new Ze({side:Ke,alphaTest:.5,map:Te(192,160,v=>{for(let m=0;m<88;m++){const A=lt()*144+24,C=lt()*105+34,b=lt()*68-34;v.fillStyle=me(["#468359","#7baa42","#a2cf4d","#c4dd75","#488855"]),v.beginPath(),v.moveTo(A,160),v.quadraticCurveTo(A,166-C,A+b,161-C),v.quadraticCurveTo(A+7,176-C,A+6,160),v.fill()}})});for(let[v,m,A,C,b]of[[-158,190,-92,193,40],[-80,191,-15,188,40],[38,176,105,178,39],[-39,41,-32,76,27],[91,112,151,138,49],[26,95,48,103,14],[49,103,84,98,17],[-52,-16,-56,25,22]])for(let T=0;T<b;T++){const p=(T+lt())/b,g=v+p*(A-v)+lt()*1.7-.85,_=m+p*(C-m)+lt()*1.7-.85;if(!(Vo(g,_)||Nr(g,_,2)||yn(g,_,.5))){for(let M of[0,1.26,2.17])i(g,.473,_,2.11,1.13,w,M);if(T%4===2)for(let M=0;M<5;M++){const E=new ht(g+lt()-.5,lt()*.57+.89,_+lt()-.5);a(new ht(E.x,.02,E.z),E,.018,"#638034"),l(E.x,E.y,E.z,.048,.215,.047,"#95613c")}yi(g,_)||(c(g,_,2.63,1.92),T%4===0&&e(g,.72,_,1.91,1.34,T%3))}}for(const[v,m,A,C]of[[-20,25,-19,87],[17,174,27,198],[27,198,27,313]]){const b=Math.hypot(A-v,C-m),T=Math.atan2(A-v,C-m);r((A+v)/2,.052,(C+m)/2,8.88,.048,b,"#788890",T);for(let p of[-1,1])r((A+v)/2+p*4.18*Tt(T),.08,(C+m)/2-p*4.18*Mt(T),.12,.006,b,"#f2ebd1",T);for(let p=1.1;p<b-1.1;p+=5.1)Math.abs(m+p-83)<3||Math.abs(m+p-205)<3||r(v+p*Mt(T),.08,m+p*Tt(T),.122,.008,2.22,"#f4df9b",T)}for(let v of[-1,1])for(let m=0;m<9;m++){const A=-19+v*8.27,C=44+m*4.74;yn(A,C,.56)||yi(A,C)||(i(A,.72,C,5,1.68,n[1],Z/2),e(A-v*.69,.59,C,3.16,1.24,m%3))}for(let[v,m,A]of[[-19,83,7],[27,205,7],[160,319,9],[163,-72,7]])for(let C=0;C<A;C++){let b=v===27||v===-19;r(v+(b?1:0)*(C-(A-1)/2)*1.22,.084,m+(b?0:1)*(C-(A-1)/2)*1.22,b?.58:4.5,.012,b?3.3:.54,"#fff9e8")}return w}function lv(s,t,e){const{box:n,pole:i,blob:r,card:o}=t,a="#96a1a7",l="#f3ecdc",c="#d4d2c6",f="#64737e",u=[[103.5,10.6,3.06],[130.5,14.2,5.03],[157.5,10.6,3.06]],h=[],d=[],x=[];function w(g,_,M,E,D){const[F,L,N]=g,I=Math.abs(E[0]-F)>8||Math.abs(_[0]-F)>8;for(const S of[g,_,M,g,M,E])h.push(...S),d.push((I?S[0]:S[2])*.33,(I?S[2]:S[1])*.33),x.push(D,D,D)}const v=g=>{for(const[_,M,E]of u){const D=(g-_)/M;if(Math.abs(D)<=1)return E*Math.sqrt(1-D*D)}return-.44},m=(g,_,M)=>[Rn(g)+_,M,g],A=Vl.halfWidth;for(let g=0;g<348;g++){const _=Vl.start+g*.25,M=_+.25;for(let E of[-1,1]){const D=(A-.17)*E;w(m(_,D,v(_)),m(M,D,v(M)),m(M,D,An(M)),m(_,D,An(_)),.94)}w(m(_,-A+.17,v(_)),m(_,A-.17,v(_)),m(M,A-.17,v(M)),m(M,-A+.17,v(M)),.6),w(m(_,-A,An(_)+.058),m(M,-A,An(M)+.058),m(M,A,An(M)+.058),m(_,A,An(_)+.058),1.45)}const C=new He;for(const[g,_,M]of[["position",h,3],["uv",d,2],["color",x,3]])C.setAttribute(g,new ae(_,M));C.computeVertexNormals();const b=cs("brick");Ue(s,C,new We({map:b,side:Ke,vertexColors:!0}),0,0,0);const T=Me("曲 水 桥",960,242,"#364c4b","#ece6d9","KaiTi,STKaiti,serif");function p(g,_,M,E,D,F,L){const N=new ht(...m(g,M,An(g)+E)),I=new ht(...m(_,M,An(_)+E)),S=I.clone().sub(N),y=N.lerp(I,.5);n(y.x,y.y,y.z,D,F,S.length()+.035,L,Math.atan2(S.x,S.z),-Math.asin(S.y/S.length()))}for(const g of[-1,1]){for(const[D,F,L]of u)for(let N=0;N<47;N++){const I=Z*(N+.5)/47,S=D-F*Tt(I),y=L*Mt(I),R=F*Mt(I),P=R*(3+66*(S-87)/87)/87,U=L*Tt(I),k=Math.hypot(P,U,R);n(Rn(S)+g*(A-.13),y+.205,S,.31,.38,k*Z/47*.976,N%3?a:"#c5c3b6",Math.atan2(P,R),-Math.asin(U/k))}for(let D=0;D<40;D++){const F=87+D*87/40,L=F+87/40,N=g*(A-.29);p(F,L,g*A,-.087,.48,.27,c),p(F,L,N,.246,.48,.28,a),p(F,L,N,1.25,.26,.19,l),p(F,L,N,.59,.205,.11,c),p(F,L,g*(A-1.77),.072,.11,.019,"#ece8d0");for(let S=1;S<=3;S++){const y=F+(L-F)*S/4;n(Rn(y)+N,An(y)+.806,y,.13,.85,.127,l)}const I=Rn((F+L)/2)+N;e(I,(F+L)/2,Math.abs(Rn(L)-Rn(F))+.25,L-F,An((F+L)/2)+1.6)}for(let D=0;D<=40;D++){const F=87+D*87/40,L=Rn(F)+g*(A-.29),N=An(F),I=Math.atan((3+66*D/40)/87);n(L,N+.875,F,.381,1.53,.389,c,I);for(let S of[.33,1.41,1.62])n(L,N+S,F,.462,.113,.47,l,I);if(r(L,N+1.787,F,.156,.179,.156,c),D%10===0){i(new ht(L,N+1.64,F),new ht(L,N+4.86,F),.068,f),i(new ht(L,N+1.64,F),new ht(L,N+2.32,F),.11,a);for(let S of[-1,1])i(new ht(L,N+4.3,F),new ht(L,N+4.78,F+.57*S),.049,f),r(L,N+4.92,F+.57*S,.173,.243,.173,"#fff3bd"),r(L,N+5.11,F+.57*S,.281,.064,.281,f)}}const _=130.5,M=Rn(_)+g*(A-.29),E=Math.atan(36/87);n(M,7.57,_,.53,1.25,4.5,c,E),n(M,8.21,_,.66,.163,4.71,l,E);for(const D of[-1,1])o(M+.28*D*Tt(E),7.57,_-.28*D*Mt(E),3.69,.98,T,E+D*Z/2)}}function cv(s,t,e,n,i,r){const{box:o,card:a,shade:l,pole:c,add:f,blob:u}=s,h=$o(),d="#fff1d7",x="#d4c4aa",w="#495963",v="#a6afb3",m="#286466",A=new We({map:Te(128,256,g=>{g.fillStyle="#4a6071",g.fillRect(0,0,128,256);for(let _=0;_<26;_++)g.fillStyle="#bbbfbe",g.fillRect(0,_*10,128,4)})});function C(g,_,M,E,D,F,L=0){const I=D*3.91,S=F===1?"#ede3cf":"#efe4d9",y=F===1?"#baa283":"#9c8175";if(o(g,L+I/2,_,M,I,E,S),o(g,L+.36,_,M+.21,.71,E+.23,y),o(g,L+I,_,M+.94,.31,E+.86,w),o(g,L+I+.25,_,M+.55,.23,E+.5,d),o(g,L+I+.42,_,M-.56,.18,E-.56,"#8b9497"),!L)t(g,_,M,E,I);else{t(g,_,M,E,I+L,L);for(let R of[-1,1])for(let P of[-1,1]){const U=g+R*(M/2-1.09),k=_+P*(E/2-1.09);o(U,L*.5,k,.91,L,.91,d),o(U,.456,k,1.23,.91,1.23,x),t(U,k,.93,.93,L)}}l(g,_,M+12,E+11,.096);for(let R=0;R<4;R++){const P=R*Z/2,U=Tt(P),k=-Mt(P),G=R%2?E:M,tt=R%2?M:E,et=g-k*tt/2,J=_+U*tt/2,W=(At,Ct,H,ft,it,ot,at)=>o(et+U*At-k*H,Ct+L,J+k*At+U*H,ft,it,ot,at,P),q=(At,Ct,H,ft,it,ot)=>a(et+U*At-k*H,L+Ct,J+k*At+U*H,ft,it,ot,P),Q=Math.max(2,Math.round(G/4.1)),ct=(G-.64)/Q,dt=G<23&&!L;W(0,I-.27,.1,G,.16,.52,y),W(0,I+.41,.06,G,.53,.36,d);for(let At=0;At<D;At++){let Ct=At*3.91+2.03;W(0,Ct-1.42,.165,G,.22,.62,x),W(0,Ct+1.27,.168,G,.16,.64,d);for(let H=0;H<Q;H++){let ft=(H+.5-Q/2)*ct;const it=dt&&(H===0||H===Q-1);q(ft,Ct,.075,ct-(it?1.68:.43),2.52,it?A:h[(At+H+F)%6===0?1:0]),it||W(ft,Ct-1.22,.093,ct-.29,.13,.46,w)}}for(let At=0;At<=Q;At++){const Ct=At%3===0||At===Q;W((At-Q/2)*ct,I/2,.2,Ct?.57:.235,I-.22,Ct?1:.48,Ct?S:d)}if(!L&&G>30)for(let At of[-1,1]){const Ct=At*(G*.5-ct*1.51);W(Ct,I*.52,.63,ct*.95,I*1.04,1.22,x);for(let H=0;H<D;H++)q(Ct,2.18+H*3.91,1.314,ct*.74,2.88,h[1]),W(Ct,.62+H*3.91,1.28,ct*.91,.128,.43,w);W(Ct,I+.97,.62,ct+1.05,.33,2.55,d)}}if(M>32&&!L)for(let R=-1;R<=1;R++){let P=g+R*M*.322;o(P,I+1.03,_,4.24,1.3,3.5,v),o(P,I+1.79,_,4.56,.29,3.8,d);for(let U of[-1,1])a(P,I+1.04,_+U*1.761,3.7,.96,A,U===1?0:Z)}}for(const g of cu)C(...g);const b=[null,"①","②"].map(g=>g&&Me(g,320,320,"#694934","","Arial, sans-serif"));for(const[g,_,M,E,D,F]of[[96,-94,21,20,-1,1],[237,-94,21,20,1,1],[97,-139,20,20,-1,1],[39,193,18,16,-1,2],[43,229,24,20,-1,2],[48,280,19,20,-1,2],[247,229,24,20,1,2],[247,280,19,20,1,2]]){o(g,E*.51,_,5.18,E*1.02,M+.52,d),o(g+D*2.65,E*.5,_,.23,E,M*.38,"#ded1b8"),a(g+D*2.8,E-3.33,_,4.55,4.55,b[F],D*Z/2);for(let N=0;N<4;N++)for(let I of[-1,1])a(g+D*2.61,2+N*3.62,_+I*M*.34,1.3,2.37,h[1],D*Z/2);o(g,E+.55,_,5.65,.33,M+1.06,x),t(g,_,5.18,M+.53,E);const L=g-D*6.3;for(let N of[-1,1]){o(L+N*2.52,E+1.92,_,.51,4.1,M-.4,d),o(L+N*2.52,E+5.46,_,.61,.88,M,x);for(let I=-2;I<=2;I++)o(L+N*2.52,E+4.36,_+I*(M-.88)/4,.44,2.37,.46,d)}o(L,E+3.96,_,6.27,.33,M+.08,w),o(L,E+6,_,6.22,.24,M+.21,d);for(let N of[-1,1])o(L,E+1.79,_+N*(M/2-.41),4.96,3.66,.49,x)}function T(g,_,M,E){const D=M===1?0:Z,F=E===1?"第一教学楼":"第二教学楼",L=E===1?20.3:21.7;for(let N of[-1,1]){const I=g+N*L/2;o(I,13,_,2.34,26,4.4,d),o(I,13,_+M*2.24,.99,24,.16,x),o(I,.64,_,2.53,1.28,4.84,w),t(I,_,2.34,4.4,26);for(let S=0;S<6;S++)o(I,3.5+S*3.85,_+M*2.36,1.06,.092,.18,w);for(let S=0;S<3;S++){const y=I+N*(2.38+S*1.29);o(y,10,_-M*1.03,.27,20,.41,x)}}o(g,25.59,_,L+3.2,1.57,4.86,d),o(g,26.43,_,L+3.64,.2,5.12,w),o(g,13.89,_-M*1.1,L-1.17,16.51,1.02,w);for(let N=-3;N<=3;N++){let I=g+N*2.62;for(let S=0;S<4;S++)a(I,8+S*3.8,_-M*.53,2.51,3.66,h[2],D);o(I+1.29,13.97,_-M*.41,.116,15.63,.29,v)}o(g,6.03,_+M*.86,L+1,.64,6.16,w),o(g,6.44,_+M*.86,L+1.27,.18,6.35,d),o(g,7.82,_+M*.12,12.96,2.36,.55,m),a(g,7.83,_+M*.43,11.98,2.23,Me(F,1152,202,"#ffedb9","","STXingkai,KaiTi,serif"),D);for(let N=-3;N<=3;N++)o(g+N*2.58,5.68,_+2*M,1.38,.132,.49,"#fff1c5");if(E===2){for(let N=-4;N<=4;N++)o(g+N*2.06,16.94,_+M*.116,.23,14.56,.57,d),o(g+N*2.06,24.17,_+M*.49,.23,.21,2.32,w);o(g,24.34,_+M*.76,L,.3,2.54,x)}else for(let N=0;N<4;N++)o(g,10.1+N*3.76,_+M*.18,L-.89,.23,1.21,d);for(let N of[-1,1]){for(let y=0;y<6;y++)o(g+N*7.83,5.61,_-M*(y*2.71+2.7),.3,.13,1.91,"#fff5cf");const I=g+N*13.4,S=_+M*9.42;if(o(I,.285,S,5.9,.58,4.18,x),t(I,S,5.9,4.18,.58),o(I,.7,S,5.54,.29,3.75,"#508943"),M===1)for(let y=0;y<3;y++)a(I,1.51,S,4.45,2.42,r[E===2?1:2],y*Z/3);for(let y=-1;y<=1;y++)i(I+y*1.71,1.03,S+M*1.33,1.99,1.25,E===2?1:2),a(I+y*1.71,1.06,S,2.8,1.34,r[0])}t(g,_,L,4.2,26,5.58)}T(163.5,-86,1,1),T(160,291,1,2),T(139.5,214,-1,2);for(let[g,_,M,E]of[[125,-129,1,1],[216,-83,1,1],[102,217,-1,2],[207,289.5,1,2],[62,217,-1,2],[58,202,1,2]]){const D=M===1?0:Z;o(g,2.37,_,9,4.74,1.26,w),o(g,4.49,_+M*1.28,10,.31,4.24,d),o(g,4.73,_+M*1.22,10.3,.19,4.5,w);for(let F of[-1,1])o(g+4.2*F,2.14,_+M*2.78,.38,4.3,.53,v),t(g+4.2*F,_+M*2.78,.39,.52,4.55);for(let F=-2;F<=2;F++)a(g+F*1.6,1.67,_+M*.66,1.51,3.2,h[1],D),o(g+F*1.6,1.32,_+M*.69,1.54,.115,.055,x);a(g,3.82,_+M*.68,6.46,.782,Me(E===1?"第一教学楼":"第二教学楼",720,90,"#fff4ce",m),D),t(g,_,9,1.32,4.77)}e(163,-83,34,21,0),e(159,303,61,25,0),e(140,206,42,21,0),e(92,230,4,102,0);for(const[g,_,M,E]of[[140,-110,19,7],[124,-124,23,5],[181,-126,15,5],[103,247,55,8],[110,265,43,6],[170,247,17,8],[208,247,27,8],[209,265,28,7],[191,202,47,6],[116,300,39,5],[212,300,46,5]]){o(g,.147,_,M,.27,E,x),o(g,.294,_,M-.43,.081,E-.45,"#78b750");for(let D=0;D<M/7;D++){const F=g-M/2+3.47+6.67*D;if(F>g+M/2-1.5)break;n(F,_,D%3===0?2:0,1.14);for(let L=0;L<3;L++)a(F,.717,_,4.1,1.81,r[1],L*Z/3);i(F,.63,_+E/2-.35,3.1,1.08,D%3)}}for(const[g,_,M]of[[135,-59,1],[190,-60,1],[130,-112,-1],[181,-114,-1],[147,307,1],[175,302,1],[162,201,-1],[127,251,1],[198,260,-1],[101,261,-1]]){for(let E of[-1,1])o(g+E*1.14,.28,_,.146,.59,.76,w),o(g+E*1.14,.738,_-M*.35,.145,.79,.119,w);for(let E=-2;E<=2;E++)o(g,.557,_+.139*E,2.96,.097,.119,"#ab6b3c");for(let E=0;E<3;E++)o(g,.749+.17*E,_-.374*M,2.96,.136,.125,"#bd8050");t(g,_,2.96,.81,1.16),l(g,_,4.7,1.6,.114)}const p=new jo(.328,.032,6,18);for(let[g,_]of[[54,295],[91,295],[181,297],[207,-78],[109,209],[202,211]]){for(let M=0;M<11;M++){const E=g+M*1.26,D=me(["#db853e","#60abc3","#335165","#3a8269"]);for(let F of[-1,1])f(p,w,E,.394,_+F*.54,1,1,1,Z/2),c(new ht(E,.39,_+F*.54),new ht(E,.76,_+F*.33),.029,D),c(new ht(E,.39,_+F*.54),new ht(E,.36,_),.029,w);o(E,.77,_,.059,.061,.78,D),o(E,.92,_-.3,.176,.098,.24,w),c(new ht(E,.76,_+.323),new ht(E,1.106,_+.43),.032,v),o(E,1.12,_+.43,.522,.073,.094,w)}t(g+6.3,_,13.36,1.88,1.14)}}function fv(s,t,e,n){const{box:i,blob:r,card:o,pole:a,shade:l,add:c}=s,f="#43515a",u="#e6d6bc",h="#fff9e7",d="#126256",x=(D,F)=>new Ze({map:Te(864,548,(L,N,I)=>{L.fillStyle=d,L.fillRect(0,0,N,I),L.fillStyle="#f8cc7c",L.fillRect(0,0,13,I),L.font="bold 53px Microsoft YaHei,sans-serif",L.fillText(F,46,70),L.font="23px Arial",L.fillText("JIANGNAN UNIVERSITY",505,64);for(const[S,[y,R]]of D.entries()){const P=106+S*144;L.fillStyle="#e8fffbab",L.fillRect(42,P,778,2),L.fillStyle=h,L.font="bold 65px Microsoft YaHei,sans-serif",L.fillText(y,51,P+96,615),L.font="bold 82px Arial",L.fillText(R,684,P+97)}})}),w=x([["东门","↑"],["文浩科学馆","←"],["行政楼","→"]],"蠡湖校区");function v(D,F,L,N){i(D,.24,F,.67,.45,2.65,u);for(const I of[-1,1])i(D,1.47,F+I*.93,.129,2.76,.13,f);i(D,2.17,F,.16,1.48,2.34,f),i(D,2.946,F,.26,.08,2.47,"#be9f66"),o(D+.086,2.17,F,2.29,1.44,x(N,L),Z/2),o(D-.086,2.17,F,2.29,1.44,w,-Z/2),l(D,F,3.6,5,.085),t(D,F,.6,2.57,2.97)}v(414,-14,"东门",[["公益图书馆","↑"],["文浩科学馆","→"],["行政楼","←"]]),v(277,12,"江南大道",[["百年九鼎","↑"],["公益图书馆","↑"],["第一教学楼","→"]]),v(220,-8.05,"馆前广场",[["公益图书馆","↑"],["第一教学楼","→"],["湖畔花园","←"]]),v(95,22,"公益图书馆",[["图书馆东入口","↑"],["小蠡湖","↖"],["曲水桥","↖"]]);const m=Me("人 行 通 道",700,160,h,d),A=Me("江南大学  ·  东门",1024,160,"#fffddd","#235358","KaiTi,serif"),C=Me("↑",128,152,"#daffdd","#078571"),b=new He,T=[],p=[];function g(D,F){T.push(...D),p.push(...new te(F).toArray())}for(let D=0;D<30;D++){const F=D*2.39996,L=.56+.62*D/30,N=(S,y=0)=>[Tt(F)*S*L+Mt(F)*y,S*(1.42-(.37+.64*D/30)*S),Mt(F)*S*L-Tt(F)*y],I=["#3c8033","#779c27","#286037","#88b536"][D%4];for(let S=1;S<16;S++){const y=S/16;for(let R of[-1,1])g(N(y),I),g(N(y+.09),I),g(N(y+.16,.152*R*Mt(Z*y)),D%2?"#98c850":"#5b9b30")}}b.setAttribute("position",new ae(T,3)),b.setAttribute("color",new ae(p,3)),b.computeVertexNormals();const _=new Ze({vertexColors:!0,side:Ke}),M=new We({map:Te(128,256,(D,F,L)=>{D.fillStyle="#666875",D.fillRect(0,0,F,L),D.fillStyle="#2d3940";for(let N=0;N<12;N++)for(let I of[10,69])D.fillRect(I,8+20*N,49,13)})}),E=new Ze({map:Te(288,688,(D,F,L)=>{D.fillStyle="#166859",D.fillRect(0,0,F,L),D.fillStyle="#e9bf6a",D.fillRect(0,0,F,18),D.fillStyle="#fef8df",D.textAlign="center",D.font="bold 135px KaiTi,serif",Array.from("江南大道").forEach((N,I)=>D.fillText(N,144,155+135*I)),D.font="28px Arial",D.fillText("JIANGNAN AVE",144,638)})});for(let D of[-1,1]){for(const L of[6.54,12.7,17.46])r(458,.61,L*D,.196,.45,.196,"#654333"),c(b,_,458,.74,L*D,1.12,1.12,1.12,D*L);const F=32.3*D;for(let L=-5;L<=5;L++)i(443.19,2.06,F+L*.734,.19,3.97,.074,"#88634a");i(443.52,3.62,F,.24,.81,7.95,u),o(443.66,3.59,F,4.83,.71,A,Z/2);for(let L=0;L<4;L++){const N=D*(16.9+L*3.31);if(i(433.47,.56,N,.18,.77,.49,"#d1d1ca"),i(433.57,.74,N,.05,.106,.477,"#52ceb4"),o(433.61,.51,N,.245,.282,C,Z/2),i(432.5,.472,N,.82,.068,.486,"#90afba"),L!==3)for(let I=0;I<8;I++)i(435.43,.065,N+D*(.49+I*.334),2.91,.012,.181,h)}i(433,2.21,27.34*D,.15,4.42,.151,f),i(433,4.03,25.35*D,.22,.77,4.07,u),o(433.12,4.03,25.35*D,3.84,.685,m,Z/2),t(433,27.34*D,.2,.2,4.42);for(let L of[395,354,307,284])i(L,4.82,D*14.31,.109,.08,1.36,f),o(L,4.09,D*14.23,.603,1.42,E,Z/2),o(L-.015,4.09,D*14.23,.603,1.42,E,-Z/2);for(let L=282;L<=397;L+=11)o(L,.065,25.54*D,.49,.76,M,0,-Z/2),!(L>332&&L<344)&&(i(L,.191,D*15.2,.63,.13,.43,f),i(L,.268,D*15.2,.52,.04,.35,"#fff3bc"));for(let L=0;L<15;L++){const N=102+8.4*L,I=19.34*D;for(let S=0;S<3;S++){const y=S*Jn/3;a(new ht(N+Tt(y)*1.31,.08,I+Mt(y)*1.31),new ht(N,2.43,I),.061,"#86613f")}a(new ht(N,2.15,I),new ht(N,2.32,I),.325,"#535e4a"),L%3===0&&o(N,.089,17.26*D,.65,.92,M,0,-Z/2)}for(const L of[116,155.53,195.06]){for(let N=0;N<16;N++){const I=L-14.96+N*1.99;for(let S of[2.43,8.31])S===2.43&&Math.abs(I-155.5)<5||o(I,.57,S*D,2.19,.771,n[S>6?1:0],Z/2)}for(let N=0;N<4;N++){const I=L-11.77+N*7.81;for(let S=0;S<3;S++)o(I,.87,D*6.35,2.08,1.54,e[1],S*Z/3)}}for(let L=0;L<7;L++){const N=101.3+L*19;i(N,.34,1.93*D,.46,.52,.41,f),i(N,.646,1.93*D,.45,.15,.399,h),i(N,.745,1.93*D,.54,.08,.51,"#505e65"),t(N,D*1.93,.46,.42,.78)}for(let L=0;L<9;L++){const N=D*(1.55+3.1*L);i(86,.072,N,16,.012,.085,"#abada8"),L>1&&i(85,.079,N,.32,.012,.32,"#777d7c",Z/4)}for(let L of[79,90.8,94])i(L,.073,D*14,.18,.013,28,"#a39b8c");for(let L of[98,136,174.5,215])i(L,.097,D*6.2,.28,.028,6.6,"#b09f85");for(let L of[99,142,211,252,316,379]){let N=D*(L<270?24.6:28.9);i(L,.58,N,.78,1.08,1.66,f);for(let I of[-1,1])i(L,.47,N+I*.4,.82,.73,.67,I===1?"#468990":"#4f7465"),i(L,.956,N+I*.4,.82,.18,.56,"#192b34");i(L,1.18,N,.93,.1,1.83,u),t(L,N,.8,1.66,1.24)}}}function hv(s,t,e,n,i,r,o){const{add:a,box:l,card:c,blob:f,shade:u,pole:h}=t,d=pc.stone,x="#e9d8c3",w="#667985",v="#a4b1b0",m=new sn(1,1,1,104);a(m,"#d4cfba",d,.067,0,16.67,.146,16.67);const A=cs("brick");A.repeat.set(8,8),a(m,new We({map:A,color:"#d9dfdf"}),d,.087,0,16.38,.129,16.38);for(let I of[12.4,15.77])a(new Gr(I-.14,I,112),"#8a928e",d,.158,0,1,1,1,0,-Z/2);u(d,0,21,26,.165),a(m,"#689142",d,.25,0,4.6,.47,10.68);const C=new ac(1,1);for(let I=0;I<74;I++){const S=Jn*I/74,y=d+4.68*Tt(S),R=10.62*Mt(S);a(C,me(["#946451","#a97353","#775346","#b1755d","#ca986c"]),y,.35,R,.51+lt()*.18,.37+lt()*.1,.61,lt()*Z,.1,lt()*.2),I%2===0&&e(y,R,1,1,.66)}e(d,0,7.78,17.95,.85);for(let I=0;I<28;I++){let S=I*Jn/28;const y=d+3.47*Tt(S),R=8.92*Mt(S);for(let P=0;P<3;P++)c(y,.84,R,2.7,1.32,o[1],P*Z/3);(I<14||I>19)&&i(y,.89,R,1.86,.88,Math.abs(R)>5?0:I%2)}for(let I of[-1,1])for(let S=0;S<4;S++){let y=d-1.32+S*.46,R=I*(6.3+lt());for(let P=0;P<3;P++)c(y,I===1?1.63:2.11,R,4.89,I===1?3.3:4.56,o[S%2],P*1.03)}const b=[[-5.18,.1],[-5.55,.77],[-5.42,1.7],[-4.92,2.49],[-4.63,2.72],[-4.31,3.33],[-3.22,3.46],[-2.77,3.28],[-1.09,3.38],[-.32,3.23],[1.37,3.44],[1.96,3.29],[3.81,3.48],[4.36,3.33],[4.68,2.86],[4.82,2.22],[5.62,.77],[5.7,.48],[5.14,.11],[3.9,.02],[1.88,.1],[-1.4,.05],[-3.3,.13]];let T=[[-1.34,.8],[-.81,.985],[.42,1],[.93,.965],[1.23,.899],[1.28,.77]],p=[],g=[],_=[];const M=T.map(([I,S],y)=>b.map(([R,P])=>[I+(y>=4?0:.22*(lt()-.5)),1.76+(P-1.76)*S+(y===5?0:.138*(lt()-.5)),-R*S]));function E(I,S,y,R){for(let P of[I,S,y])p.push(...P),g.push((-P[2]+.4*P[0])/3.7,(P[1]+.12*P[0])/3.7),_.push(R,R,R)}for(let I=0;I<b.length;I++){const S=(I+1)%b.length;for(let y=0;y<T.length-1;y++){let R=M[y],P=M[y+1],U=y===4?.96:.7+lt()*.27;E(R[I],R[S],P[S],U),E(R[I],P[S],P[I],U*.974)}E(M[5][I],M[5][S],[1.28,1.7,0],1),E(M[0][I],M[0][S],[-1.41,1.7,0],.89)}let D=new He;for(let[I,S,y]of[["position",p,3],["uv",g,2],["color",_,3]])D.setAttribute(I,new ae(S,y));D.computeVertexNormals();const F=cs("rock"),L=F.image.getContext("2d");for(let I=0;I<420;I++){let S=lt()*512,y=lt()*512;L.strokeStyle=me(["#fffae527","#6f482b17","#9d69331f"]),L.lineWidth=lt()*3.9,L.beginPath(),L.moveTo(S,y);for(let R=0;R<12;R++)S+=lt()*8-3,y+=lt()*7,L.lineTo(S,y);L.stroke()}Ue(s,D,new We({map:F,vertexColors:!0,side:Ke}),d,.49,0),e(d,0,2.76,10.66,3.98);const N=Te(2048,560,(I,S,y)=>{I.font="500 465px STXingkai,华文行楷,KaiTi,STKaiti,serif",I.textAlign="center",I.textBaseline="middle";for(let[R,P]of[..."江南大学"].entries())I.save(),I.translate([269,791,1256,1767][R],[300,291,319,290][R]),I.rotate([-.06,-.08,.027,-.11][R]),I.transform(.953,0,-.116,[.93,1,.81,.99][R],0,0),I.fillStyle="#fff1bb",I.fillText(P,4,7),I.fillStyle="#37293a",I.fillText(P,0,0),I.fillStyle="#162037",I.fillText(P,1,-4),I.restore()});c(d+1.296,2.256,0,8.02,2.19,new Ze({map:N,transparent:!0,depthWrite:!1}),Z/2);for(let I=0;I<22;I++){let S=(I+.5)*Jn/22,y=d+15.49*Tt(S),R=15.49*Mt(S);Math.abs(Tt(S))<.29||(l(y,.39,R,.39,.47,.39,"#dedaca",-S),l(y,.518,R,.417,.128,.416,w,-S),l(y,.62,R,.49,.125,.49,x,-S),u(y,R,1.29,1.29,.166),e(y,R,.41,.41,.622))}for(let I of[-1,1]){for(let S=0;S<16;S++){const y=(S-7)*.065,R=457+.99*Tt(y),P=I*(6.4+S*.77);f(R,.27,P,1.93,.3,.8,"#569242"),i(R-.94,.62,P,2.54,1.01,S%4===0?2:0)}for(let S=0;S<14;S++){let y=I*(1.07+S*.55),R=436+3.71*Math.sqrt(1-y*y/95);i(R,.859,y,1.3,.905,S<6?1:0)}for(let S=0;S<4;S++){let y=I*(26.24+S*2.86);n(448+S*2.8,y,S%2===0?0:2,1.48)}}for(let I=-8;I<=8;I++){let S=I*1.26;i(462,.64,S,1.88,1.11,Math.abs(I)<3?2:0),i(462.61,.65,S,1.66,.89,Math.abs(I)<3?0:1)}l(462,.19,0,3.24,.37,22.82,"#619e35"),l(463.54,.133,0,.26,.26,23,x);for(let I of[-1,1]){let S=I*32.3;l(435,1.94,S,15,3.86,7.6,x),e(435,S,15,7.6,4),l(435,2.17,S,15.23,1.72,7.72,w);for(let y=-2;y<=2;y++)c(435+2.9*y,2.16,S-I*3.88,2.78,1.55,r[1],I>0?Z:0);for(let y=-1;y<=1;y++)c(442.65,2.16,S+2.4*y,2.24,1.55,r[0],Z/2);l(435,4.03,S,18,.68,9.72,w),l(435,4.45,S,18.41,.19,10.13,x),l(437,5.75,S,10,.58,9.54,x);for(let y of[-1,1])l(441.67,3,S+y*4.52,.66,6,.62,x),e(441.67,S+y*4.52,.66,.62,6);l(435,5.74,S+I*11,3.23,.6,14,x),l(435,2.8,S+I*17.5,3.3,5.67,.56,x),l(435,.95,S+I*14,1.2,1.9,20,w),c(442.71,3.43,S,3.3,.61,Me("江南大学   东门",880,132,"#294738"),Z/2);for(let y=0;y<4;y++){let R=I*(16.9+y*3.31);l(432,.48,R,2.9,.96,.46,w),l(432,1,R,2.94,.09,.49,v),l(433.08,1.34,R,.15,.65,.24,w),l(433.2,1.65,R,.086,.32,.31,"#195c68"),l(433.25,1.69,R,.039,.12,.208,"#81f5b0"),e(432,R,2.9,.49,1.15)}for(let y of[0,1]){const R=421+24*y,P=I*26.4;h(new ht(R,0,P),new ht(R,5.91,P),.087,w),l(R,5.15,P,1.34,.098,.15,w);for(let U of[-1,1])l(R+U*.54,5.31,P,.52,.2,.23,x,0,0,-.2)}for(let y=0;y<21;y++){let R=419+y*1.97,P=I*29.19;if(!(R>425&&R<445)){l(R,.49,P,.082,.97,.09,v),l(R,.92,P,1.98,.087,.09,x);for(let U=0;U<5;U++)l(R-.77+.38*U,.55,P,.04,.67,.039,x)}}for(let y=0;y<9;y++)n(404+y*7.2,I*(40+lt()*5),y%3===0?2:1,1.52);for(let y=0;y<7;y++){for(let R=0;R<3;R++)c(415,.74,I*(1+y*2.1),3.3,1.62,o[1],R*Z/3);i(415.8,.83,I*(1+y*2.05),2.92,1.12,y%3)}}}function uv(s,t,e){const{box:n,pole:i,add:r,blob:o,card:a,shade:l}=t,c=pc.ding,f="#352e29",u="#454d43",h="#a28356",d="#884839",x="#a46752",w=(b,T,p,g)=>n(c,b,0,T,p,T,g);e(c,0,14.64,14.64,1.89),e(c,0,3.5,3.5,4.98),l(c,0,23,23,.089),w(.23,15.75,.36,"#d3c3a9"),w(.52,14.7,.59,d),w(.815,14.86,.078,x);const v=new kn({uniforms:{clock:{value:0}},vertexShader:`
      varying vec2 pt;
      void main(){
        vec4 local=instanceMatrix*vec4(position,1.);
        pt=local.xz-vec2(${c.toFixed(1)},0.);
        gl_Position=projectionMatrix*modelViewMatrix*local;
      }`,fragmentShader:`
      varying vec2 pt; uniform float clock;
      void main(){
        float r=length(pt);
        float a=atan(pt.y,pt.x);
        float n=sin(pt.x*9.+sin(pt.y*3.+clock)+clock)*.4+cos(pt.y*10.+pt.x*3.+clock*1.4)*.25;
        float glint=sin(r*19.-clock*5.+n+cos(24.*a)*.21);
        float foam=1.-smoothstep(.01,.47,abs(r-2.05));
        vec3 c=mix(vec3(.016,.232,.28),vec3(.06,.581,.59),.59+.24*n+.11*glint);
        c+=smoothstep(.73,1.,glint)*(.097+foam*.5)+foam*vec3(.19,.27,.26);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`});w(.867,14.24,.048,v),w(1.11,10.3,.64,d),w(1.44,10.42,.09,x),w(1.496,9.87,.028,v),w(1.71,2.74,.46,d),w(1.96,2.92,.11,x);const m=Te(1536,650,(b,T,p)=>{b.fillStyle="#373b2e",b.fillRect(0,0,T,p);for(let g of[-1,1]){b.save(),b.translate(T/2,0),b.scale(g,1);for(let _=0;_<10;_++){let M=_*74+4;for(let E of[22,541])b.lineJoin="round",b.strokeStyle="#847858",b.lineWidth=9,b.beginPath(),b.moveTo(M,E),b.lineTo(M+58,E),b.lineTo(M+58,E+69),b.lineTo(M+15,E+69),b.lineTo(M+15,E+19),b.lineTo(M+39,E+19),b.lineTo(M+39,E+54),b.stroke()}for(let _ of[0,1,2])b.strokeStyle=["#1a211b","#847555","#575a44"][_],b.lineWidth=[38,24,15][_],b.stroke(new Path2D("M30 479 V192 H102 V412 H228 V350 H166 V266 H288 L338 323 H463 L482 295 H627 V375 H546 V419 H698 V246 H500 L434 171 H227 V205 H397 L445 255 H306 M625 209 H536 V149 H692 M172 201 V126 H39 M111 479 H271 L339 389 H378 V485 H322 M424 392 V462 H484 L498 497 H698"));b.restore()}});for(let b of[-1,1]){a(c+b*1.065,3.745,0,2.34,.942,new We({map:m}),b*Z/2);for(let p of[-1,1]){let g=b*.737,_=c+p*.879;i(new ht(_,2,g),new ht(_,3.24,g),.176,f);for(let M of[2.09,2.27,2.89,3.12])o(_,M,g,.209,.07,.21,u)}const T=b*1.11;for(let p of[-1,1])n(c+p*.51,4.57,T,.139,.69,.176,u);n(c,4.88,T,1.15,.16,.186,f);for(let p=-3;p<4;p++){let g=c+p*.255;n(g,3.76,b*1.21,.107,.54,.069,u,0,0,p*.24)}for(let p of[-1,1]){let g=c+b*.96,_=p*.59;n(g,3.72,_,.092,.78,1.03,u);for(let M of[-1,1])n(g+b*.117,3.74,_+M*.54,.092,.92,.042,u);o(g+b*.13,3.71,_,.081,.07,.071,h)}}for(let b=0;b<4;b++){let T=b*Z/2;for(let p=-5;p<=5;p++)n(c+Tt(T)*7.371+Mt(T)*p*1.29,.55,Mt(T)*7.371-Tt(T)*p*1.29,.079,.47,.018,"#674137",-T);for(let p=-4;p<=4;p++)n(c+Tt(T)*5.162+Mt(T)*p*1.2,1.14,Mt(T)*5.162-Tt(T)*p*1.2,.05,.6,.021,"#623e38",-T)}n(c,3.75,0,1.89,1.14,2.39,f);for(let b of[3.22,4.17,4.31])n(c,b,0,2.09,.128,2.65,u);a(c+7.46,.57,0,2.22,.47,Me("百 年 九 鼎",720,137,"#403327","#d9c598","KaiTi,serif"),Z/2);for(let b=0;b<4;b++){const T=b*Z/2,p=Tt(T),g=Mt(T);for(let _ of[-1,0,1]){const M=c+p*5.29-g*3.1*_,E=g*5.29+p*3.1*_;n(M,1.272,E,.22,.22,.32,u,-T),i(new ht(M,1.29,E),new ht(M+.253*p,1.29,E+.253*g),.092,h)}for(let _=-6;_<=6;_++)n(c+p*7.628-g*1.17*_,.432,g*7.628+p*1.17*_,.419,.058,1.142,"#c1aa91",-T)}const A=new ic(new Cn(1,6,5),new Ze({color:"#d0faff",transparent:!0,opacity:.82,depthWrite:!1}),480);s.add(A),A.frustumCulled=!1;const C=new Ve;return(b,T,p)=>{if(v.uniforms.clock.value=b,A.visible=Math.hypot(T.x-c,T.z)<95,!!A.visible){A.count=p?480:240;for(let g=0;g<A.count;g++){let _=g%24*Z/12,M=(g/A.count+b*1.65)%1,E=4.36-2.31*M;C.position.set(c+E*Tt(_),1.5+M*(1-M)*(3.76+.86*Mt(b*2+_*4)),E*Mt(_)),C.scale.set(.024,.045,.024),C.updateMatrix(),A.setMatrixAt(g,C.matrix)}A.instanceMatrix.needsUpdate=!0}}}function dv(s,t,e,n,i,r,o,a,l){const{add:c,box:f,card:u,blob:h,shade:d,pole:x}=t,w="#fff9ea",v="#edddc5",m="#465662",A="#365064",C="#7d8b90",b="#d6c8b1",T=$o(),p=Te(256,256,S=>{S.fillStyle="#9097a1",S.fillRect(0,0,256,256);for(let y=0;y<33e3;y++)S.fillStyle=y%3?"#2838432a":"#fffcf541",S.fillRect(lt()*256,lt()*256,lt()*2.8,lt()*2.4)});p.wrapS=p.wrapT=Gs;const g=new We({map:p});g.onBeforeCompile=S=>{S.vertexShader=`varying vec2 worldTile;
`+S.vertexShader.replace("#include <project_vertex>",`
 worldTile=(instanceMatrix*vec4(transformed,1.)).xz*.32;
 #include <project_vertex>`),S.fragmentShader=`varying vec2 worldTile;
`+S.fragmentShader.replace("#include <map_fragment>","diffuseColor *= texture2D(map,worldTile);")};for(let[S,...y]of gc)for(let R=1;R<y.length;R++){let[P,U]=y[R-1],[k,G]=y[R],tt=Math.atan2(k-P,G-U),et=Math.hypot(k-P,G-U);S<8?r((k+P)/2,(U+G)/2,S,et+S*.55,tt):f((P+k)/2,.022,(U+G)/2,S,.052,et+1.65,g,tt)}for(let S of[267,405]){const y=S===267?13:8;for(let R=-279;R<=210;R+=6)Math.abs(R)>30&&f(S,.054,R,.117,.008,3,w);for(let R of[-1,1]){for(let P=-4;P<=4;P++)f(S+P*(y-1)/9,.056,R*29,.56,.011,4.36,w),f(S+R*(y*.5+2.43),.056,R*21+P*.94,4.37,.011,.44,w);for(let P of[-1,1])f(S+P*(y*.5-.21),.061,R*72,.08,.012,79,w),r(S+P*(y*.5+1.63),R*75,2.64,84,0)}}r(83,-14,21,121,0),r(168,0,170,19.49,0),r(241.95,0,37.12,58,0),r(172,-75,170,10,0),r(337,0,14,13,0),r(344,-43,112,10,0),r(346,44,106,13,0),r(47,82,45,6,0),f(437,.017,0,59,.056,46,g),f(468,.016,0,11,.057,531,g);for(let S=-50;S<=50;S++)Math.abs(S)>21&&f(468,.048,S*5,.11,.011,2.49,w);for(let S=-108;S<=108;S+=5)Math.abs(S)>26&&f(468,.048,S,.11,.011,2.49,w);f(338,.078,0,6.48,.078,12.6,b);for(let S=0;S<3;S++)f(339,.135+S*.18,0,3.72-S*.39,.19,7.81-S*.38,v);e(339,0,3.8,7.81,.618);const _=[],M=Te(384,256,S=>{S.fillStyle="#e63328",S.fillRect(0,0,384,256);for(let[y,R,P]of[[63,65,37],[124,16,12],[149,49,12],[150,86,12],[122,116,12]]){S.fillStyle="#ffdf55",S.beginPath();for(let U=0;U<10;U++){let k=U*Z/5-Z/2,G=U%2?P*.4:P;S.lineTo(y+Tt(k)*G,R+Mt(k)*G)}S.fill()}});for(let S=-1;S<=1;S++){let y=S*2.71,R=S?8.7:9.64;if(x(new ht(339,.5,y),new ht(339,R,y),.088,C),e(339,y,.2,.2,R),h(339,R,y,.154,.154,.154,"#e9c65b"),!S){const P=new ti(3.9,2.6,25,8),U=Ue(s,P,new We({map:M,side:Ke}),340.39,R-1.66,y-1.38);U.rotation.y=.78,_.push(U)}}for(let S of[-1,1]){for(let y=0;y<14;y++)f(294+y*7.8,.058,21*S,3.51,.012,.1,w);for(let y of[304,370])for(let R of[1,-1])f(y,.084,S*21+R*4.91,56,.18,.24,b),f(y,.083,S*21+R*4.73,56,.14,.077,w);for(let y=0;y<27;y++)f(99.4+y*4.74,.079,S*17.86,4.69,.15,.37,v);if(S===1)for(let y=0;y<5;y++)f(337.95+y*.08,.076,0,.043,.036,30.95,"#d2a65a")}function E(S,y,R=5.25){const P=(U,k=0,G=0)=>new ht(S+k,U,y+G);x(P(0),P(1.24),.245,m),x(P(1.1),P(R-.41),.122,w);for(let U=0;U<6;U++)x(P(.18+U*.18),P(.23+U*.18),.26,C);for(let U of[-1,1])for(let k of[-1,1])x(P(R-.9),P(R,U*.4,k*.4),.041,A);h(S,R-.34,y,.25,.31,.25,"#fffae1"),h(S,R,y,.75,.094,.75,A),d(S,y,1.6,1.61,.089),e(S,y,.4,.4,R)}function D(S,y,R){for(let P of[-1,1])f(S+P*1.1,.28,y,.18,.49,.6,m);for(let P=-2;P<=2;P++)f(S,.526,y+P*.13,2.83,.098,.11,"#ac6746");for(let P=0;P<3;P++)f(S,.71+P*.132,y+R*.28,2.84,.11,.089,"#a76347");d(S,y,4,1.53,.09),e(S,y,2.85,.61,.92)}for(let S of[-1,1]){for(let y of[284,307,329,354,372,395])E(y,S*15,5.71),y!==329&&y!==354&&D(y,S*14.56-2*S,S);for(let y=279;y<404;y+=8){if(y>321&&y<363)continue;const R=S*29.8;n(y,R,y%3===0?2:0,1.34);for(let P=0;P<3;P++)u(y,.81,R,6.55,2.16,a[1],P*Z/3)}for(let y of[304,370])for(let R=0;R<2;R++){let P=S*(14.71+R*.68);f(y,.12,P,54,.16,.21,b)}for(let y=0;y<3;y++){const R=116+y*39.53;f(R,.125,S*5.39,32.1,.21,7.39,b),f(R,.238,S*5.39,31.86,.12,6.93,"#6aa440");for(let P=0;P<5;P++){let U=R+6.26*(P-2);for(let k=0;k<4;k++){let G=S*(2.43+1.43*k);u(U,.55,G,6.57,1.04,l[(y+P+k)%3])}for(let k of[-1,1])f(U,.38,S*(5.4+3.27*k),.56,.52,.56,v)}}for(let y=103;y<=222;y+=12)E(y,S*10.2);for(let y=102;y<=220;y+=8.4){n(y,S*19.34,me([0,0,1,3,2]),1.28);for(let R=0;R<3;R++)u(y,.78,S*19.32,5.28,2.56,a[1],R*Z/3)}for(let y=0;y<5;y++){const R=224+y*7.3;D(R,S*19,S),D(R,S*26,S),f(R,.16,S*22.52,4.69,.22,4.85,b),n(R,S*22.5,0,.87)}for(let y=0;y<4;y++){let R=288+y*33;for(let P=-2;P<=2;P++)i(R+P*1.42,.48,S*15.2,1.84,.89,P===0?1:0)}}for(let S of[-1,1]){for(let y=0;y<10;y++){const R=92+y*14;f(R,.075,9.69*S,13.72,.08,.14,b)}for(let y=1;y<6;y++)f(84,.15,S*3.2*y,.47,.34,.47,b),f(84,.382,S*3.2*y,.5,.14,.5,w),e(84,S*3.2*y,.5,.5,.45)}const F=(S,y,R,P,U,k=v)=>{f(S,U*.5,y,R,U,P,k),e(S,y,R,P,U),f(S,U-.42,y,R+.59,.18,P+.67,m),f(S,U+.08,y,R+.86,.55,P+.91,w),f(S,.62,y,R+.37,1.19,P+.47,b),d(S,y,R*1.54,P*1.51,.082)};F(328,-82,76,48,17.56),F(315,-55,50,7,16.53),F(353,-54,22,7,15.1),F(316,-81,47,34,19,b);for(let S=0;S<3;S++)L(322,-51.38,7,2,1.6+4.41*S,3.3,0,1),L(305,-51.41,26,7,1.6+4.41*S,3.3,0,0);for(let S=0;S<3;S++)L(340,-50.36,32,9,1.19+S*4.26,3.56,0,1),f(339.6,4.98+S*4.29,-50.22,32,.22,.51,m);f(341,16.28,-50.89,49,1.93,9.64,v),f(341,17.3,-50.89,49,.17,9.64,m),f(359.45,9.87,-49.98,7.52,10.86,1.16,"#b65431");for(let S=0;S<2;S++)f(359.88,6.56+S*3.95,-48.1,8.66,.6,2.48,w,0,0,S?.453:-.453),f(359.88,7.42+S*3.95,-46.91,8.66,.64,.18,v,0,0,S?.453:-.453);f(363.6,8.1,-48.65,2.81,16.14,5.4,v),e(363.6,-48.65,2.81,5.4,16);for(let S=0;S<7;S++)e(329+S*4.16,-44.13,.43,.48,4.31);e(359.88,-48.1,8.66,3.6,12);for(let S=0;S<5;S++){let y=332.77+S*3.91;f(y,1.82,-49.94,3.64,3.64,.37,A);for(let R of[-1,1])u(y+.85*R,1.83,-49.73,1.59,3.34,T[0]),f(y+.21*R,1.65,-49.66,.047,.92,.081,"#deb066")}for(let S=0;S<2;S++)for(let y=0;y<3;y++)f(364.25,13.13+S*.63,-49.22+y*.71,1.8,.41,.43,m);f(319.6,8.14,-48.61,3.64,16.09,5.34,v),e(319.6,-48.61,3.64,5.34,16.1),f(341.75,4.32,-46.95,27.3,.48,7.2,m);for(let S=0;S<7;S++)f(329+S*4.16,2.14,-44.13,.42,4.31,.46,w);for(let S=0;S<5;S++)u(363.6,13.36-S*1.45,-45.88,1.53,1.53,Me("文浩科学馆 ".charAt(S),160,160,"#573f2b","","KaiTi,serif"));for(let S=0;S<9;S++)f(366.17,8.93,-65-S*4.46,.28,16.7,.81,w);for(let S of[-58,-63,-77,-90]){f(366.32,11,S,1.13,11.62,3.2,b);for(let y=0;y<9;y++)f(366.92,8+y*.92,S,.13,.13,2.73,m)}for(let S=0;S<3;S++)L(364.19,-54.52,6,2,1.1+S*4.32,3.21,Z/2,1),f(364.36,4.38+S*4.32,-54.32,.66,.23,6.61,m),L(366.2,-80,40,9,1.93+S*4.53,2.54,Z/2,1),L(289.88,-81,42,10,2+S*4.53,2.53,-Z/2,1),L(328,-106.13,69,16,2+S*4.52,2.53,Z,1);for(let S=0;S<5;S++)L(337,67.45,79,19,1.08+S*3.7,2.36,0,0),L(369,115.62,15,4,1.08+S*3.7,2.36,0,0);function L(S,y,R,P,U,k,G,tt){for(let et=0;et<P;et++){let J=(et+.5-P/2)*R/P;u(S+Tt(G)*J,U+k/2,y-Mt(G)*J,R/P-.15,k,T[tt],G)}}F(337,59,83,16.55,19.4),F(370,83,17,65,19.44),F(344,86,7,55,19.32);for(let S of[85,110])F(354,S,15,7,19.3);F(315,74,33,12,12.9);for(let S=0;S<5;S++)L(337,50.63,80,23,1.12+S*3.72,2.47,Z,0),L(378.61,83,61,18,1.13+S*3.72,2.53,Z/2,0),f(337,3.53+S*3.72,50.24,82,.18,1.01,m),f(379,3.53+S*3.72,83,1.16,.18,64,m);for(let S=0;S<5;S++)L(295.37,59,15.4,4,1.12+S*3.72,2.48,-Z/2,0),L(340.39,90.6,44,11,1.12+S*3.72,2.48,-Z/2,0),L(361.37,75,13,3,1.12+S*3.72,2.48,-Z/2,1),L(361.37,97,16,4,1.12+S*3.72,2.48,-Z/2,1);for(let S=-6;S<=6;S++)f(337+S*6.72,9.6,50,.64,19.1,1.73,w);for(let S=-4;S<=4;S++)f(379,9.6,83+S*7.5,1.78,19.1,.68,w);f(339,9.64,49.66,15.6,19.21,1.13,m);for(let S=0;S<5;S++)L(339,48.99,14,4,1.08+3.69*S,2.96,Z,1);f(339,4.26,46.93,17,.52,6.81,v),u(339,6.22,48.86,7,1.78,Me("行 政 楼",702,164,"#fff1cc","#334854"),Z);for(let S=0;S<5;S++)L(377.1,50.62,4.4,2,1.2+3.73*S,2.5,Z,0);for(let S=0;S<5;S++){for(let y of[106.42,113.58])L(354,y,14.7,4,1.19+S*3.7,2.39,y>110?0:Z,0);L(344,113.62,6.1,2,1.19+S*3.7,2.39,0,0)}for(let S=0;S<3;S++)L(315,80.18,31,9,1.22+S*3.94,2.54,0,2),L(298.32,74,11,3,1.22+S*3.94,2.54,-Z/2,2);for(let S of[132,181]){for(let y of[-1,1])for(let R of[-1,1])x(new ht(S+7*R,0,52+2.7*y),new ht(S+7*R,3.61,52+2.7*y),.14,w);for(let y=0;y<=14;y++)f(S-7+y,3.8,52,.17,.28,6.44,v);for(let y of[-1,1])f(S,3.52,52+y*2.67,15,.4,.18,w),D(S,52+y*1.99,y)}for(let S=0;S<210;S++){let y=84+lt()*368,R=lt()*219-106;Math.abs(R)<32||Math.abs(y-267)<13||Math.abs(y-405)<10||Math.abs(R-52)<6||Math.abs(R+71)<7||Math.abs(R+39)<5||yn(y,R,1.2)||y<126&&R>51||y<102||y>277&&y<389||R<-69&&y<263||[99,151,215].some(P=>Math.abs(y-P)<5)||n(y,R,me([0,0,1,2,3]),.88+lt()*.96)}for(let S of[-1,1])for(let y=0;y<6;y++)n(3,S*(26+y*10),y%3?1:2,1.46);for(let S of[-113,-74,86,110])for(let y=283;y<402;y+=10)y>=290&&S!==-113&&y<381||n(y,S,0,1.37);const N=new jo(.32,.037,6,24);for(let S=0;S<16;S++){let y=109+S*1.57,R=-78.5,P=me(["#089fa5","#eb9934","#527aaf"]);for(let U of[-1,1])c(N,m,y,.385,R+U*.59,1,1,1,Z/2),x(new ht(y,.38,R+U*.59),new ht(y,.81,R+U*.33),.031,P),x(new ht(y,.38,R+U*.59),new ht(y,.39,R),.032,m);f(y,.81,R,.064,.062,.8,P),f(y,.95,R-.29,.19,.08,.27,A),x(new ht(y,.79,R+.34),new ht(y,1.19,R+.42),.032,C),f(y,1.19,R+.42,.53,.065,.07,m)}e(120.8,-78.5,24,2,1.13),ev(s,t,e,T,i),hv(s,t,e,n,i,T,a);for(let S=0;S<530;S++){const y=95+lt()*159,R=59+lt()*83;if(!(yn(y,R,1.7)||yi(y,R+2)||y<124&&R<98))if(S%2)n(y,R,me([0,0,1,3,2]),.88+lt()*1.21);else{for(let P=0;P<3;P++)u(y,.89,R,4.5,2.31,a[S%3],P*Z/3);S%4===0&&i(y+.5,.51,R,2.66,1.1,2)}}for(let S=288;S<392;S+=5)for(let y of[-112,119])yn(S,y,1.4)||n(S,y,me([0,1,3]),1+lt()*.83);for(let S of[-1,1])for(let y=0;y<16;y++){const R=S*(31.5+y*5.9);for(let P of[414,425,452])Math.abs(R)<49||yn(P,R,1.2)||n(P+lt()*4,R,y%5===0?2:1,.94+lt()*.97)}for(let S of[135,188,232]){const y=S===135?95:S===188?119:121;D(S,y,1),E(S+2.9,y)}for(let S of[-1,1]){f(155.5,.39,S*3.61,9.86,.51,3.74,v),f(155.5,.67,S*3.61,9.4,.16,3.39,"#98af72");for(let y=-2;y<=2;y++)i(155.5+y*1.68,1.02,S*3.53,2.23,1.1,0);e(155.5,S*3.61,9.86,3.74,.74)}f(483,.018,0,18.9,.052,531,g),f(502,.018,0,14.4,.052,531,g),f(528,.018,0,73,.052,19,g),r(512,0,5,530,0);for(let S of[-1,1]){for(let y=0;y<22;y++){const R=S*(17+y*11.5);for(let P of[475,493.6,516])if(!(P===475&&y<2)){n(P,R,y%4===1?1:0,1.27+.26*Mt(y*3));for(let U=-1;U<=1;U++)u(P,1.01,R+3.5*U,5.11,2.54,a[0],Z/2)}y%2===0&&E(510,R,8.27)}for(let y=0;y<44;y++){let R=S*(13.5+5.7*y);for(let P of[480,484.3,488.6,499.5,504])f(P,.051,R,.11,.009,2.67,w)}for(let y=0;y<17;y++)f(480+y*1.65,.061,S*12,.94,.011,4.16,w);for(let y of[473.5,478.6,492.6,494.6,509.3])f(y,.103,139*S,.27,.209,250,b);for(let y=45;y<255;y+=37){const R=14+y%5*3;F(552,y*S,30,27,R,"#d3d6c9");for(let P=1;P<R-1;P+=3.15)L(536.83,y*S,23,7,P,2.05,-Z/2,0)}r(87,S*32,15,22,0);for(let y=0;y<=7;y++)f(88,.077,S*(23+2.62*y),5.4,.014,.129,w);for(let y=0;y<7;y++)f(85.91,.148,S*(24.31+2.62*y),.18,.18,1.32,m)}for(let S=-55;S<=55;S+=10)Math.abs(S)>10&&n(530,S,1,1.55);fv(t,e,a,l);const I=uv(s,t,e);return(S,y,R)=>{I(S,y,R);for(let P of _){const U=P.geometry.attributes.position;for(let k=0;k<U.count;k++){const G=U.getX(k)+1.95;U.setZ(k,.107*G*Mt(3*G-S*4+1.43*U.getY(k)))}U.needsUpdate=!0}}}function pv(s,t,e,n,i,r,o){const{add:a,box:l,card:c,shade:f,blob:u,pole:h}=t,d="#fff9ea",x="#ccb49a",w="#344b66",v="#5497ad",m="#7a99a6";function A(p,g,_,M,E,D,F=0,L="#2a4d59",N=""){c(p,g,_,M,E,Me(D,Math.max(384,104*M/E),104,L,N),F)}function C(p,g,_,M,E){const D=[[-.5,.12],[-.46,.59],[-.39,.91],[-.2,.98],[.05,.96],[.32,1],[.43,.88],[.505,.34],[.475,.08],[.24,.025],[-.44,0]],F=new Cr(D.map(([y,R])=>new wt(y*_,R*M))),L=new fc(F,{depth:M*.43,bevelSize:M*.085,bevelThickness:M*.1,bevelSegments:2});L.rotateY(Z/2);let N=L.attributes.uv,I=L.attributes.position;for(let y=0;y<I.count;y++)N.setXY(y,(I.getZ(y)+I.getX(y)*.3)/M,I.getY(y)/M);Ue(s,L,new We({map:cs("rock")}),p-M*.25,.24,g),c(p+M*.29,M*.55+.25,g,_*.92,M*.84,Me(E,1300,390,"#a32f22","",'"STXingkai","华文行楷","KaiTi",serif',500),Z/2),e(p,g,M*.73,_*1.1,M+.52)}const b=new We({map:Te(1024,1792,(p,g,_)=>{p.fillStyle="#c75b42",p.fillRect(0,0,g,_);for(let M=0;M<=8;M++){const E=4+M*10.35;p.beginPath(),p.roundRect(E,E,g-E*2,_-E*2,g/2-E),M===8&&(p.fillStyle="#65ab5e",p.fill()),p.lineWidth=2.05,p.strokeStyle="#ffebe2",p.stroke()}p.fillStyle="#fffbe4";for(let M=0;M<8;M++)p.fillRect(4+M*10.35,_*.623-M*9,10.35,2),p.fillRect(g-14-M*10.35,_*.339+M*9,10.35,2)})});T({box:(p,g,_,...M)=>l(p-25,g,_-11,...M),blob:(p,g,_,...M)=>u(p-25,g,_-11,...M),pole:(p,g,..._)=>h(p.add(new ht(-25,0,-11)),g.add(new ht(-25,0,-11)),..._),add:(p,g,_,M,E,...D)=>a(p,g,_-25,M,E-11,...D),label:(p,g,_,...M)=>A(p-25,g,_-11,...M),solid:(p,g,..._)=>e(p-25,g-11,..._)});function T({box:p,blob:g,pole:_,add:M,label:E,solid:D}){const F="#64503f",L="#52796a",N="#bd8d51";p(-19,.45,0,7,.87,6,x),p(-19,.94,0,7.33,.24,6.35,d),D(-19,0,7,6,4.5),g(-18.67,1.99,0,2.59,1.32,1.82,F),g(-18.6,2.18,0,2.83,.17,1.97,L);for(let I=-2;I<=2;I++)for(let S=-1;S<=1;S++){let y=I*.83,R=S*.94,P=2.1+1.26*Math.sqrt(Math.max(0,1-y*y/7-R*R/3.3));M(new sn(.49,.6,.18,6),L,-18.65+y,P,R,1,1,1,0,R*.41,-y*.23),g(-18.65+y,P+.09,R,.29,.08,.28,N)}g(-20.98,2.73,0,.57,1.49,.61,F),g(-21.32,4,0,.83,.65,.65,F),g(-22.01,3.86,0,.56,.39,.48,L);for(let I of[-1,1]){_(new ht(-21,4.42,I*.38),new ht(-20.57,5.2,I*.65),.109,N),g(-21.59,4.17,I*.56,.18,.16,.09,N);for(let S of[-1,1]){g(-18.7+S*1.76,1.35,I*1.55,.65,.4,.63,L);for(let y=-1;y<=1;y++)g(-19.21+S*1.76,1.23,I*1.55+y*.3,.24,.16,.14,N)}}E(-19,.56,3.03,3,.63,"太 湖 神 鼋",0,"#fff3b7","#385e54");for(let I of[-1,1]){for(let S=0;S<7;S++){let y=-18.7+2.11*Tt(S*Z/6),R=I*1.67*Mt(S*Z/6);g(y,2.54,R,.205,.157,.18,N)}for(let S=0;S<5;S++)g(-21.45,2.25+S*.25,I*.21,.18,.079,.15,L);_(new ht(-21.03,4.46,I*.42),new ht(-20.21,4.97,I*.79),.107,N),_(new ht(-21.9,3.76,I*.32),new ht(-22.27,3.41,I*.76),.054,N),g(-21.61,4.19,I*.675,.101,.115,.061,"#192834")}}C(-295,-589,4.4,2.15,"牡丹园");for(let p=0;p<75;p++){let g=-308+lt()*38,_=-629+lt()*31;n(g,.56,_,2.63,1.65,p%3)}for(let[p,g,_,M,E,D,F,L]of js){if(F===5||L===90)continue;let N=E*3.13,I=F===1?"#ffedd2":me(["#fffaec","#efe6d7","#f9e7cc"]),S=F===2?"#be8861":F===3?"#bc5940":F===4?"#668591":"#c8b299";if(e(p,g,_,M,N+.6),l(p,N/2,g,_,N,M,I),F!==1&&F!==3){l(p,N+.56,g,_-.43,.26,M-.45,"#838e90");for(const y of[-1,1])l(p,N+.82,g+y*(M/2-.26),_,.61,.4,I),l(p+y*(_/2-.26),N+.82,g,.4,.61,M,I);if(_>=21)for(let y=-1;y<=1;y++)l(p+.232*_*y,N+1.14,g,4.62,1.36,3.17,m),l(p+.232*_*y,N+1.86,g,4.88,.16,3.42,d)}if(f(p,g,_*1.7,M*2.22,.102),F===3){l(p,N+.78,g,_+1.91,.88,M+1.82,"#bc6947");for(let y=0;y<4;y++)l(p,N+1.42+y*.51,g,_-y*2,.66,M*(.93-.215*y),"#ac573d")}if(F===4&&(l(p,N*.69,g,_+.75,N*.31,M+.67,m),l(p,N+.83,g,_+1.41,.96,M+.72,d)),F===2&&_>24)for(const y of[-1,1]){const R=p+y*(_*.5-3.35);l(R,N*.51,g,4.43,N*1.03,M+1.27,x),l(R,N+.64,g,5.2,.58,M+1.65,d);for(let P=0;P<E;P++)for(const U of[-1,1])l(R,P*3.13+1.78,g+U*(M/2+.71),2.49,2.35,.22,w)}if(F===1){for(const y of[-1,1]){l(p,N+1.15,g+y*M*.26,_+1.56,.42,M*.59,"#6889a5",0,y*.224);for(let R=0;R<Math.floor(_/5);R++)l(p-_/2+2.68+R*5,N+1.53,g+y*M*.26,4.26,.14,M*.46,"#53809b",0,y*.224)}l(p,N+2.19,g,_+1.18,.36,.6,w);for(let y of[-1,1])for(let R=0;R<4;R++)l(p-_*.32+R*_*.2,N+.67,g+y*2,2.42,.57,1.56,"#919fa0"),l(p-_*.32+R*_*.2,N+.97,g+y*2,2.81,.15,1.82,"#546f79",0,.13)}l(p,.78,g,_+.19,1.56,M+.2,S),l(p,N,g,_+.82,.41,M+.86,w),l(p,N+.34,g,_+1.38,.33,M+1.23,I),l(p-_*.3,N+.78,g,4.8,1.4,M*.49,S);for(let y of[-1,1]){let R=g+y*(M*.5+.08),P=p+y*(_*.5+.08);for(let U=0;U<E;U++){const k=1.84+U*3.13;l(p,k,R,_-1.42,1.98,.17,U%3===1?"#528aa3":"#497087"),l(P,k,g,.25,1.94,M*.56,v),l(P+y*.18,k+.48,g,.15,.085,M*.58,d),l(P+y*.18,k-1,g,.49,.17,M*.58,S),l(p,k+.42,R+y*.107,_-1.42,.081,.115,d),l(p,k+1.05,R,_-.75,.18,.69,x),l(p,k-.98,R,_-.62,.19,F===1?1.51:.53,S),F===1&&l(p,k-.28,R+y*.71,_-1,.15,.19,w)}for(let U=1;U<_-1;U+=2.35)l(p-_/2+U,N*.5,R,.36,N,.54,I),l(p-_/2+U+1,N*.5,R,.08,N,.36,x);for(let U=1;U<M*.56;U+=1.8)l(P,N*.5,g-M*.28+U,.4,N,.32,I);if(F===1&&_>19)for(let U=0;U<E;U++){const k=1.78+U*3.13;l(p,k-.39,R+y*.76,_-1.54,.45,.089,"#74949e");for(let G=1;G<_/4.36;G++){const tt=p-_/2+G*4.36;l(tt,k-.58,R+y*.749,.121,.94,.14,I),l(tt+.75,k-.78,R+y*.41,1.04,.68,.56,"#d3d8d1"),l(tt+.75,k-.78,R+y*.712,.71,.42,.05,"#8294a0")}}if(D&&_>=10){l(p,3.2,R,6.75,6.38,.72,w),l(p,N-.26,R,9.5,.58,2.4,d),l(p,N*.5,R,5.81,N-1.1,.59,v);for(let W=-2;W<=2;W++)l(p+W*1.27,N*.5+3.1,R+y*.32,.16,N-6.4,.14,m);for(let W of[-1,1])l(p+W*4.12,N*.5,R,.59,N,1.91,I);for(let W=0;W<3;W++)l(p,.106*W+.13,R+y*(1.51-W*.51),8.86,.131,2.38,x);l(p,3.28,R+y*.89,7.2,.4,2.36,d);for(let W of[-1,1])l(p+W*3.43,N*.5,R,.69,N,1.4,S);for(let W=-2;W<=2;W++)l(p+1.13*W,1.53,R+y*.44,.14,3,.17,m);const U=Math.min(_-.53,Math.max(7.91,D.length*1.32));let k=0;for(let W=1;W<26;W++){const q=W<13?Math.min(11,_/2):2.25;if([-q,0,q].some(Q=>yi(p+Q,R+y*W)))break;k=W}const G=Math.min(13,k);G&&o(p,R+y*G/2,Math.min(22,_),G,0,.064),k>G&&o(p,R+y*(G+k)/2,4.5,k-G,0,.061);const tt=[59,62,34,84,70,65].includes(L),et=[63,70,64,83,58,89,22].includes(L),J=tt?"#b48163":et?"#365b69":"#827462";if(F!==1&&_>28){for(const W of[-1,1]){const q=p+W*(U/2+1.01);l(q,N*.51,R+y*.73,1.35,N*1.035,1.65,J);for(let ct=0;ct<E;ct++)l(q,2.3+ct*3.13,R+y*1.62,1.46,.125,.19,d);if(et){l(q,N+1.45,R,1.35,2.9,2.28,J);for(let ct=1;ct<5;ct++)l(q+W*(ct+1)*1.55,N*.5,R+y*.481,.38,N,1.36,d)}tt&&(l(q+W*1.51,N*.51,R+y*.52,1.22,N*1.035,1.56,I),l(q+W*.81,N+1.25,R,4,2.47,2.63,d));const Q=p+W*(U/2+2.2);l(Q,.33,R+y*5.8,4.71,.64,2.62,x),l(Q,.724,R+y*5.8,4.88,.17,2.72,d);for(let ct=-1;ct<=1;ct++)u(Q+ct*1.45,.96,R+y*5.8,.92,.44,.96,"#52a04b"),n(Q+ct*1.45,1.23,R+y*5.8,1.57,1.12,(L+ct+3)%3)}if(et&&l(p,N+2.72,R,U+4.16,.42,2.28,J),tt||et)for(let W=0;W<E-2;W++)l(p,6.61+W*3.13,R+y*.645,U+2,.24,1.82,I)}l(p,3.63,R+y*1.73,U+.81,.24,3.93,J);for(const W of[-1,1])l(p+W*(U*.5-.51),1.74,R+y*2.84,.29,3.48,.29,m);for(let W=-2;W<=2;W++)l(p+1.18*W,1.76,R+y*.67,1.06,2.9,.14,"#4d7688"),l(p+1.18*W,1.5,R+y*.77,1.1,.077,.074,d);l(p,4.83,R+y*1.68,U,1.67,.43,w),A(p,4.83,R+y*1.92,U-.36,1.31,D,y>0?0:Z,"#fff3cb")}}}for(let[p,g,_,M]of Xr){const E=new Cr,D=M-_;E.moveTo(_,-D),E.lineTo(_,D),E.absarc(0,D,_,0,Z),E.lineTo(-_,-D),E.absarc(0,-D,_,Z,Z*2);const F=new qo(E,48),L=F.attributes.position;for(let N=0;N<L.count;N++)F.attributes.uv.setXY(N,.5+L.getX(N)/(_*2),.5+L.getY(N)/(M*2));a(F,b,p,.112,g,1,1,1,0,-Z/2);for(let N of[-1,1])if(l(p+N*_*.58,.143,g,.15,.02,M*1.1,d),l(p,.143,g+N*M*.55,_*1.16,.02,.15,d),N===1&&p<0){for(let I=0;I<6;I++)l(p-_-4.2+I*.85,2-I*.316,g,.87,4-I*.631,M,I%2?"#2a969f":"#5b99bb");for(let I=-2;I<=2;I++)l(p-_-4.1,3.32,g+I*M*.23,.27,6.64,.27,m);l(p-_-1,6.53,g,9,.3,M+2,d,0,0,.14),e(p-_-2,g,5,M,5)}l(p,.14,g,_*1.15,.02,.18,d),a(new Gr(9,9.2,56),d,p,.16,g,1,1,1,0,-Z/2)}}function mv(s){const t=pu(Dr.map(l=>new qo(new Cr(l.map(([c,f])=>new wt(c,-f)))))),e=Te(1024,1024,l=>{l.fillStyle="black",l.fillRect(0,0,1024,1024),l.scale(.5,.5),l.translate(1130,1150),l.beginPath();for(const c of Dr){l.moveTo(...c[0]);for(const f of c)l.lineTo(...f);l.closePath()}l.lineJoin="round";for(let c=16;c>0;c--)l.lineWidth=c*1.3,l.strokeStyle="rgb("+Array(3).fill(Math.round(255*(1-c/17)**2)).join(",")+")",l.stroke()});e.flipY=!1,e.colorSpace=gi;let n=Ur.ReflectorShader;const i=new Ur(t,{textureWidth:768,textureHeight:512,multisample:0,clipBias:1e-4,shader:{...n,uniforms:{...n.uniforms,t:{value:0},reflect:{value:0},dusk:{value:0},banks:{value:null},wakes:{value:Array.from({length:8},()=>new wt)}},vertexShader:`varying vec2 coords;
`+n.vertexShader.replace("vUv =","coords=position.xy; vUv ="),fragmentShader:`
 varying vec4 vUv;varying vec2 coords;uniform float t;uniform float reflect; uniform sampler2D tDiffuse,banks;uniform float dusk;uniform vec2 wakes[8];
 float hash(vec2 p){return fract(sin(dot(p,vec2(66.31,87.67)))*4231.81);}
 float noise(vec2 p){vec2 i=floor(p);vec2 f=smoothstep(0.,1.,fract(p));
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){
 vec2 pos=vec2(coords.x,-coords.y);
 vec3 v=cameraPosition-vec3(pos.x,.038,pos.y);
 float dist=length(v);
 float horizon=pow(1.-abs(normalize(v).y),3.);
 float nearWave=1.-smoothstep(22.,145.,dist);
 float shelf=texture2D(banks,(pos+vec2(1130.,1150.))/2048.).r;
 vec2 p=coords*vec2(.55,2.46);
 float low=noise(pos*.115+vec2(.13,-.05)*t);
 float r=noise(p+vec2(t*.25,t*.56))-.5;
 float wave=r*.69+(.67*nearWave+.13)*(noise(p*2.1-vec2(.38,.84)*t)-.5);
 float rings=0.;
 if(nearWave>.01){
   for(int i=0;i<8;i++){
     float d=length(pos-wakes[i]);
     rings+=pow(max(0.,sin(13.*d-4.*t)),5.)*(1.-smoothstep(.47,2.8,d))*smoothstep(.34,.64,d);
   }
 }
 vec2 offset=vec2(wave*.63,sin(4.*wave+low)*.76+r+rings)*(.0029+.006*nearWave);
 vec3 base=mix(vec3(.34,.72,.95),vec3(1.,.53,.31),dusk);
 if(reflect>.5)base=texture2D(tDiffuse,clamp(vUv.xy/vUv.w+offset,.002,.998)).rgb;
 vec3 aqua=mix(vec3(.009,.214,.296),vec3(.045,.53,.552),low*.56+.22+wave*.19);
 aqua=mix(aqua,vec3(.16,.68,.51),shelf*.76);
 aqua*=mix(vec3(1.),vec3(1.,.54,.72),dusk);
 float b=(pos.y-87.)/87.;
 float under=(1.-smoothstep(5.,10.,abs(pos.x+19.-3.*b-33.*b*b)))*smoothstep(.0,.07,b)*(1.-smoothstep(.93,1.,b));
 vec3 lake=mix(aqua,base,(.22+horizon*.43)*(.48+.52*min(1.,reflect)))*(1.-.54*under);
 float glint=smoothstep(.389,.498,wave)*nearWave;
 float edge=smoothstep(.59,.82,shelf+wave*.2)*(.53+.47*sin(1.65*t+low*16.));
 lake+=mix(vec3(.65,.96,1.),vec3(1.,.69,.33),dusk)*(glint*.26+rings*.51+edge*.29);
 gl_FragColor=vec4(lake,1.);
 #include <colorspace_fragment>
 }`}});i.material.uniforms.banks.value=e,i.rotation.x=-Z/2,i.position.y=.038,s.add(i);let r=new ge,o=i.onBeforeRender,a=0;return i.onBeforeRender=function(...l){const c=this.material.uniforms.reflect.value,f=l[2];c&&(c===2||a++%2===0||!r.equals(f.matrixWorld))&&(r.copy(f.matrixWorld),o.apply(this,l))},i}function gv(s){const t=ru(s),{card:e,box:n,blob:i,pole:r,add:o,shade:a}=t,l=[];function c(P,U,k,G,tt,et=0){l.push(new wi(new ht(P-k/2,et,U-G/2),new ht(P+k/2,tt,U+G/2)))}const f=jg(),u=Yg();function h(P,U,k,G,tt,et){P>20&&P<461&&Math.abs(k)<25&&(a(P,k,G*1.54,G*.93,.1),i(P,.26,k,G*.57,.283,G*.42,"#599d39"));for(let J of[0,1.57,2.48])e(P,U,k,G,tt,u[et],J)}function d(P,U,k=0,G=1){xr(P,U)||P>145&&P<185&&U<-34&&U>-82||P>143&&P<179&&U>289&&U<345||P>119&&P<154&&U>181&&U<213||P>-45&&P<4&&U>186&&U<223||x(P,U,k,G)}function x(P,U,k,G){const tt=G*(5+lt()*2),et=G*(2.25+lt()*1.23),J=me(["#805139","#684239","#8d6241"]);r(new ht(P,0,U),new ht(P,tt*.8,U),G*.203,J);for(let W=0;W<4;W++){let q=W*1.57+lt(),Q=Tt(q)*et*.52,ct=Mt(q)*et*.52;r(new ht(P,tt*.38,U),new ht(P+Q,tt*.79,U+ct),G*.104,J);for(let dt=0;dt<2;dt++)e(P+Q,tt*.83+lt()*.6,U+ct,et*1.62,et*1.49,f[k],q+dt*Z/2,.07,0,!0)}for(let W=0;W<3;W++)e(P,tt*1.06,U,et*2,et*1.6,f[k],W*1.047,.1,0,!0);a(P,U,et*2.25,et*2.21,.1),c(P,U,G*.4,G*.4,tt*.67)}const w=cs("grass");w.repeat.set(320,320);const v=Ue(s,new ti(3360,3360),new We({map:w}),0,0,0,!1);v.rotation.x=-Z/2;const m=mv(s),A=cs("tile"),C=new We({map:A}),b=[];function T(P,U,k,G,tt,et=.062){let J=new ti(k,G);J.rotateX(-Z/2),J.rotateY(tt),J.translate(P,et,U);let W=J.attributes.uv,q=J.attributes.position;for(let Q=0;Q<4;Q++)W.setXY(Q,q.getX(Q)/5.8,q.getZ(Q)/5.8);b.push(J)}T(-31,0,46,42,0,.079),T(-30,-31,33,21,0,.079),T(-30,31,33,21,0,.079),T(-17,60,14,40,0),T(-169,158,31,9,0,.045),T(-25,197,61,10,0),T(18,177,13,9,0);for(let[P,...U]of Ko)for(let k=1;k<U.length;k++){let[G,tt]=U[k-1],[et,J]=U[k],W=Math.atan2(et-G,J-tt),q=Math.hypot(G-et,tt-J);if(T((G+et)/2,(tt+J)/2,P,q+P*.32,W),P>=9&&(tt<-306||G<-342||tt>401||J>445)){const Q=(G+et)*.5,ct=(tt+J)*.5;n(Q,.041,ct,P-.61,.062,q+.21,"#83919a",W);for(let dt=1.5;dt<q-1;dt+=5.8)n(G+Mt(W)*dt,.078,tt+Tt(W)*dt,.123,.009,2.65,"#f7e5b1",W)}if(P>=6)for(let Q of[-1,1])n((G+et)/2+Q*(P*.5-.16)*Tt(W),.07,(tt+J)/2-Q*(P*.5-.16)*Mt(W),.22,.025,q,"#b0a292",W)}for(let[P,U,k,G]of mc){i(P,-.41,U,k,1.1,G,"#79be47");for(let tt=0;tt<5;tt++)d(P+(lt()-.5)*k,U+(lt()-.5)*G,me([0,1,2]),.8)}pv(s,t,c,h,d,A,T),nv(t,c),sv(t,c,T,x,h,f),rv(t,c,T,h,x),lv(s,t,c),cv(t,c,T,d,h,f);let p=Me("江南",310,190,"#fffbe1","#11857b","STXingkai,KaiTi,serif",500);function g(P,U,k=1){let G="#354b5b";c(P,U,.26,.26,4.95),a(P,U,1.7,1.23,.104),r(new ht(P,0,U),new ht(P,4.86,U),.075,G),r(new ht(P,0,U),new ht(P,.8,U),.17,G);for(let tt of[-1,1])r(new ht(P,4,U),new ht(P,4.42,U+tt*.63),.065,G),i(P,4.62,U+tt*.63,.18,.29,.18,"#fffad5"),i(P,4.91,U+tt*.63,.24,.07,.24,G);i(P,5.07,U,.17,.29,.17,"#fff4c1"),k&&(n(P,3.53,U+k*.57,.1,.065,1.27,G),e(P,3.1,U+k*.66,1.08,.77,p,Z/2))}for(let P of[-1,1]){for(let U of[-197,-174,-151,-131,-103,-81,-54,-28,28,51,74])g(-20+P*6.8,U,0);for(let U of[199,222,245,268,291,309,331,355,380])g(27+P*6.8,U,0);for(let U=46;U<246;U+=24)g(U,319+P*6,0)}const _=new Ze({side:Ke,alphaTest:.42,map:Te(256,512,P=>{for(let U=0;U<24;U++){let k=lt()*256,G=235+lt()*277,tt=me(["#639b2d","#95c73d","#b5e15c","#779f3a"]);for(let et=0;et<G;et+=6)Ae(P,k+Mt(et*.018+U)*11,et,3,9,tt,et%12===0?.3:-.3)}})});for(let[P,U]of[[-32,-41],[-44,-57],[-53,-76],[-43,34],[-34,51],[-32,65],[-11,80],[26,87],[86,94],[102,106],[189,137],[311,123],[-197,163],[-154,198],[-124,194],[-76,197],[-51,197],[1,192],[51,182],[99,183],[185,198]]){d(P,U,1,1.2);for(let k=0;k<14;k++)e(P+Tt(k*.45)*3.45,4.1,U+Mt(k*.45)*3.45,2.17,4.8+lt()*2,_,Z*.5-k*.45)}for(let P=0;P<12100;P++){let U=lt()*1420-944,k=lt()*1860-1041;if(!(!jr(qr,U,k)||xr(U,k)||U>38&&U<264&&k>-338&&k<-202||U>282&&U<395&&k<-118&&k>-199||U>148&&U<241&&k>500&&k<609||U<-200&&U>-250&&k>-62&&k<-13||Math.hypot(U-149,k+413)<54||Ys.some(([G,tt,et,J])=>Math.abs(U-G)<et/2+2&&Math.abs(k-tt)<J/2+2)||lu.some(([G,tt])=>Math.hypot(U-G,k-tt)<26)||U>100&&U<195&&k>-388&&k<-334||U>189&&U<349&&k>-686&&k<-447||U>-73&&U<37&&k>-590&&k<-542||U>-219&&U<-41&&k>-303&&k<-257||U<-250&&k>186&&k<303&&U>-380||U>-380&&U<-211&&k>-325&&k<-268||yn(U,k,1.35)||yi(U,k)||U>-25&&k>-120&&k<121||Nr(U,k,4)||U>-57&&U<0&&Math.abs(k)<89||U>25&&U<268&&k>178&&k<323||U>85&&U<258&&k<-69&&k>-191||Xr.some(([G,tt,et,J])=>Math.hypot(U-G,Math.max(0,Math.abs(k-tt)-J+et))<et+13)||l.some(G=>U>G.min.x-1.7&&U<G.max.x+1.7&&k>G.min.z-1.7&&k<G.max.z+1.7)||De.some(([,G,tt,et])=>Math.hypot(U-G,k-tt)<7||Math.hypot(U-G+Mt(et)*6,k-tt+Tt(et)*6)<5)))if(lt()<.49)d(U,k,me([0,1,0,3,1,2]),.72+lt()*.66);else{for(let G=0;G<3;G++)e(U,.72,k,3.8,2.15,f[me([0,1,3])],G*Z/3);lt()<.6&&h(U+1,.52,k,2,1.29,Math.floor(lt()*3))}}for(let[P,U,k,G,tt]of[[-66,-203,-66,-293,10],[-80,-217,-80,-296,9],[20,192,20,315,13],[35,210,35,312,11],[-32,222,-32,312,9],[49,309,242,309,16],[55,325,240,325,18],[123,190,222,190,9],[-122,-110,-66,-110,7],[39,-669,39,-354,27],[12,-669,12,-360,26],[83,-337,83,-284,6],[82,-246,82,-222,4],[-360,-531,-360,-292,21],[-386,-514,-386,-288,20],[-436,50,-436,414,30],[38,487,38,769,24],[-420,453,247,453,55],[-420,478,253,478,56],[-539,-782,10,-782,43],[40,-708,400,-708,28],[-200,-279,10,-279,17],[-220,-255,-19,-255,19],[120,-188,249,-188,13],[18,335,18,388,5]])for(let et=0;et<tt;et++){let J=et/(tt-1),W=P+(k-P)*J,q=U+(G-U)*J;if(!(l.some(Q=>W>Q.min.x-1&&W<Q.max.x+1&&q>Q.min.z-1&&q<Q.max.z+1)||yi(W,q)||xr(W,q)||yn(W,q,.64)||De.some(([,Q,ct])=>Math.hypot(W-Q,q-ct)<8))&&!(W>143&&W<179&&q>289&&q<345||W>119&&W<154&&q>181&&q<213)){d(W,q,et%3===0?2:et%2,.92);for(let Q=0;Q<3;Q++)e(W,.55,q,3.75,1.82,f[1],Q*Z/3);h(W,.54,q+1.1,2.4,1.29,et%3)}}for(let P of[-26,26]){let U=-12;for(let k of[-1,1])n(U+1.24*k,1.03,P,.13,2.16,.13,"#674632");n(U,1.79,P,2.9,1,.13,"#197364"),e(U,1.79,P+.08,2.6,.69,Me("小蠡湖  ←",512,142,"#fffee2"))}for(let P of Dr.slice(0,1))for(let U=0;U<P.length;U++){let[k,G]=P[U],[tt,et]=P[(U+1)%P.length];for(let J=0;J<Math.hypot(k-tt,G-et);J++){let W=lt(),q=k+(tt-k)*W,Q=G+(et-G)*W;if(!(Vo(q,Q)||yn(q,Q,1.5)||Nr(q,Q,3)||q>-57&&q<0&&Q<85||Q>82&&Q<106&&q<90&&q>0)){i(q,.04,Q,.52+lt()*.6,.19+lt()*.38,.58,me(["#96a383","#bdb691","#838e83"])),lt()<.36&&h(q,.55,Q,1.89,1,1);for(let ct=0;ct<4;ct++){let dt=q+lt()*6-3,At=Q+lt()*6-3,Ct=.11+lt()*.31;if(yi(dt,At)&&!Vo(dt,At)&&(i(dt,.054,At,Ct,.025,Ct,me(["#5cbd66","#8cc644","#4ca063"])),lt()<.095)){for(let H=0;H<6;H++)i(dt+.106*Mt(H*Z/3),.169,At+.106*Tt(H*Z/3),.076,.098,.122,H%2?"#ffb3c7":"#ffe4ec",H*Z/3);i(dt,.251,At,.083,.071,.083,"#ffd456")}}}}}for(let P=0;P<80;P++){let U=P*Jn/80,k=1430+lt()*157;i(-210+Tt(U)*k,-18,-120+Mt(U)*k,80+lt()*40,44+lt()*56,79,"#559998")}const M=dv(s,t,c,d,h,T,A,f,u);for(let P=0;P<65;P++){const U=-275+P*12;for(let k=0;k<3;k++){const G=-1109-k*18+lt()*8;for(let tt=0;tt<2;tt++)e(U,7,G,28,23,f[(P+k)%2],tt*Z/2)}}iv(t,c,T,x,h,f);const E=av(t,c,h,f);for(const[P,U,k]of[[138,-64,2],[136,-51,1],[181,-64,2],[189,-56,1],[145,308,2],[175,308,2],[124,203,0],[156,206,2],[144,-115,2],[170,-125,0],[177,-115,1],[132,247,2],[120,247,0],[169,265,2],[202,247,0],[100,265,2]])if(!yn(P,U,1.1)){x(P,U,k,1.22),a(P,U,6.2,4.3,.113);for(let G=0;G<4;G++){const tt=G*Z/2;h(P+Tt(tt)*1.54,.724,U+Mt(tt)*1.54,2.62,1.38,G%3)}}for(const[P,U]of[[-9,68],[11,194],[123,183],[179,-62],[142,313]]){const k=U>150?"曲水桥  ·  第二教学楼":U<0?"第一教学楼  ·  公益图书馆":"曲水桥  ·  公益图书馆";n(P,1.32,U,.142,2.64,.14,"#3e5055"),n(P,2.58,U,3.89,.836,.186,"#245e60"),n(P,3.04,U,3.98,.103,.27,"#d6ac6e");for(const G of[-1,1])e(P,2.58,U+G*.106,3.49,.411,Me(k,875,99,"#ffffe8"),G>0?0:Z);c(P,U,.2,.2,3.1)}const D=ov([...f,...u,_,E],_);t.finish(),Ue(s,pu(b),C,0,0,0,!1);const F=new Map,L=(P,U)=>P*2048+U;for(const P of l)for(let U=Math.floor((P.min.x-1)/25);U<=Math.floor((P.max.x+1)/25);U++)for(let k=Math.floor((P.min.z-1)/25);k<=Math.floor((P.max.z+1)/25);k++){const G=L(U,k);F.has(G)||F.set(G,[]),F.get(G).push(P)}const N=s.children.filter(P=>P.userData.static),I=new ic(new Cn(1,6,4),new Ze({color:"#ffc4d9"}),145);I.frustumCulled=!1,s.add(I);const S=Array.from({length:145},()=>[lt()*56-28,lt()*12,lt()*56-28,.022+lt()*.034]),y=new Ve;let R=[];for(let[P,U]of[[-59,25],[-61,23],[-155,143],[-158,146],[-31,137],[-36,139],[49,116],[46,119]]){let k=new dn;s.add(k),R.push([k,P,U]);let G=new Cn(1,16,10);Ue(k,G,"#fffcf2",0,.26,0).scale.set(.31,.26,.61),Ue(k,new Yo(new Ds([new ht(0,.25,.31),new ht(0,.58,.5),new ht(0,.93,.41),new ht(0,1,.6)]),13,.086,8),"#fffdf2",0,0,0),Ue(k,G,"#fffdf6",0,1,.59).scale.set(.14,.13,.18),Ue(k,G,"#ed8225",0,.96,.76).scale.set(.079,.054,.13)}return{blocks:l,around:(P,U)=>F.get(L(Math.floor(P/25),Math.floor(U/25)))||[],mirror:m,tick(P,U,k,G){M(P,U,k),D(P,G);for(let et of N){let J=et.boundingSphere;const W=J.center.distanceTo(U)-J.radius,q=J.center.x>-10&&Math.abs(J.center.z)<112,Q=Math.abs(J.center.x-25)<60&&Math.abs(J.center.z)<112,ct=q||Q?550:[184,292,405][k],dt=et.userData.detail&&J.radius<110;et.visible=U.y>80&&W<Math.min(970,U.y+632)&&(!dt||W<310)||W<(dt?Math.min(ct,[105,166,260][k]):ct)}I.count=k?145:50;for(let et=0;et<I.count;et++){let[J,W,q,Q]=S[et],ct=U.x+((J+P*.83+28-U.x)%56+56)%56-28+.55*Mt(P+W),dt=U.z+((q+P*.31+28-U.z)%56+56)%56-28+.37*Mt(P+J);y.position.set(ct,12-(W+P*.72)%12,dt),y.scale.set(Q,Q*.49,Q*.16),y.rotation.set(J+P*2.3,W+P,q+P*.65),y.updateMatrix(),I.setMatrixAt(et,y.matrix)}I.instanceMatrix.needsUpdate=!0;for(let[et,J,W]of R)et.position.set(J+2*Mt(P*.23+J),.04+Mt(P*2+J)*.03,W+2*Tt(P*.23+J)),et.rotation.y=Z/2+P*.23+J;let tt=m.material.uniforms;tt.t.value=P,tt.dusk.value=G,R.forEach(([et],J)=>tt.wakes.value[J].set(et.position.x,et.position.z)),tt.reflect.value=(U.x<145||U.z>80)&&U.z>-139&&U.z<256||U.y<20&&(Math.abs(U.x+30)<102||U.x<-556||U.z>439&&U.x<100||Math.abs(U.z+798)<60)?k:0}}}const lr=new X;function Tn(s,t,e,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;lr.copy(t),lr[n]=0,lr.normalize();const c=.5*o/(o+a),f=1-lr.angleTo(s)/l;return Math.sign(lr[e])===1?f*c:a/(o+a)+c+c*(1-f)}class Jo extends Vi{constructor(t=1,e=1,n=1,i=2,r=.1){const o=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new X,c=new X,f=new X(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,x=u.length/6,w=new X,v=.5/o;for(let m=0,A=0;m<u.length;m+=3,A+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),u[m+0]=f.x*Math.sign(l.x)+c.x*r,u[m+1]=f.y*Math.sign(l.y)+c.y*r,u[m+2]=f.z*Math.sign(l.z)+c.z*r,h[m+0]=c.x,h[m+1]=c.y,h[m+2]=c.z,Math.floor(m/x)){case 0:w.set(1,0,0),d[A+0]=Tn(w,c,"z","y",r,n),d[A+1]=1-Tn(w,c,"y","z",r,e);break;case 1:w.set(-1,0,0),d[A+0]=1-Tn(w,c,"z","y",r,n),d[A+1]=1-Tn(w,c,"y","z",r,e);break;case 2:w.set(0,1,0),d[A+0]=1-Tn(w,c,"x","z",r,t),d[A+1]=Tn(w,c,"z","x",r,n);break;case 3:w.set(0,-1,0),d[A+0]=1-Tn(w,c,"x","z",r,t),d[A+1]=1-Tn(w,c,"z","x",r,n);break;case 4:w.set(0,0,1),d[A+0]=1-Tn(w,c,"x","y",r,t),d[A+1]=1-Tn(w,c,"y","x",r,e);break;case 5:w.set(0,0,-1),d[A+0]=Tn(w,c,"x","y",r,t),d[A+1]=1-Tn(w,c,"y","x",r,e);break}}static fromJSON(t){return new Jo(t.width,t.height,t.depth,t.segments,t.radius)}}function vv(s){const t=new dn,e=new dn,n=new dn;s.add(t),t.add(e),e.add(n);const i=new Cn(1,32,24);function r(J,W,q,Q,ct,dt,At=1,Ct=1,H=1){const ft=Ue(J,W,q,Q,ct,dt);return ft.scale.set(At,Ct,H),ft}const o=(J,W,q,Q,ct,dt,At,Ct)=>r(J,i,W,q,Q,ct,dt,At,Ct),a=(J,W,q,Q,ct,dt,At,Ct,H)=>r(J,new Jo(dt,At,Ct,3,H),W,q,Q,ct),l="#ff912e",c="#ff593a",f="#137481",u="#fff7cf",h=new te("#ffcc35"),d=new te("#795123"),x=new We({vertexColors:!0});x.onBeforeCompile=J=>{J.fragmentShader=J.fragmentShader.replace("#include <opaque_fragment>",`
      float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
      outgoingLight=outgoingLight*vec3(1.,.99,.91)+vec3(.15,.085,.012)*edge;
      #include <opaque_fragment>`)};const w=[[.001,.665,.001,0],[.23,.684,.21,0],[.42,.756,.396,.015],[.57,.914,.546,.028],[.635,1.118,.621,.052],[.62,1.354,.592,.065],[.556,1.55,.51,.048],[.46,1.767,.407,.012],[.358,1.946,.315,.029],[.308,2.076,.278,.104],[.301,2.181,.301,.161],[.28,2.299,.268,.184],[.219,2.395,.196,.189],[.122,2.445,.11,.186],[.001,2.463,.001,.18]],v=new Ds(w.map(([J,W,q])=>new ht(J,W,q))),m=new Ds(w.map(([J,W,q,Q])=>new ht(0,W,Q))),A=new Cn(1,80,78),C=A.attributes.position,b=new en(new Float32Array(C.count),1);A.setAttribute("patchDist",b);const T=new en(new Float32Array(C.count*3),3),p=Ls.smoothstep;for(let J=0;J<=78;J++){const W=1-J/78,{x:q,y:Q,z:ct}=v.getPoint(W);for(let dt=0;dt<=80;dt++){const At=dt*Jn/80,Ct=-Tt(At),H=Mt(At),ft=J*81+dt,it=Math.exp(-(((Q-2.165)/.053)**2))*Math.max(0,H)**5;C.setXYZ(ft,q*Ct,Q,m.getPoint(W).z+H*ct+.047*it);const ot=((Q-1.383)/.389)**2+(Ct/.86)**2,at=h.clone().lerp(new te("#ffed56"),p(Q,1.7,2.43)*.69);at.lerp(new te("#e99522"),.68*(1-p(Q,.71,1.23))),b.setX(ft,H>0?ot:4),T.setXYZ(ft,at.r,at.g,at.b)}}A.setAttribute("color",T),A.computeVertexNormals();for(let J=0;J<=78;J++){const W=A.attributes.normal,q=J*81,Q=new ht().fromBufferAttribute(W,q).add(new ht().fromBufferAttribute(W,q+80)).normalize();for(let ct of[q,q+80])W.setXYZ(ct,Q.x,Q.y,Q.z)}const g=x.clone();g.onBeforeCompile=J=>{x.onBeforeCompile(J),J.vertexShader=`varying float bib;
`+J.vertexShader.replace("#include <begin_vertex>",`bib=patchDist;
#include <begin_vertex>`),J.vertexShader=`attribute float patchDist;
`+J.vertexShader,J.fragmentShader=`varying float bib;
`+J.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      diffuseColor.rgb=mix(vec3(1.,.822,.48),diffuseColor.rgb,smoothstep(.92,1.10,bib));`)},r(e,A,g,0,0,0);const _=[],M=[],E=[],D=[],F=[],L=new Ds(Array.from({length:11},(J,W)=>{const q=(W-5)/5;return new ht(.107*q,2.162+.007*q*q,.509-.036*q*q)}));r(e,new Yo(L,30,.0069,8),"#512a16",0,0,0);function N(J,W){const ct=new He,dt=new en(new Float32Array(400*3),3),At=new en(new Float32Array(dt.count*3),3),Ct=[];for(let Xt=0;Xt<=24;Xt++){const Ht=Xt/24,V=h.clone().lerp(d,p(Ht,W?.82:.51,1));for(let O=0;O<16;O++){const Y=Xt*16+O,nt=Xt*16+(O+1)%16;At.setXYZ(Y,V.r,V.g,V.b),Xt<24&&Ct.push(Y,nt,Y+16,nt,nt+16,Y+16)}}dt.setUsage(Rd),ct.setIndex(Ct),ct.setAttribute("position",dt),ct.setAttribute("color",At);const H=r(J,ct,x,0,0,0);H.frustumCulled=!1;const ft=new Ds,it=new ht,ot=new ht,at=new ht,vt=new ht,gt=new ht,bt=W?[.046,.141,.161,.148,.13,.094,.064]:[.104,.218,.206,.184,.132,.081,.048];return Xt=>{ft.points=Xt,at.set(0,0,1);for(let Ht=0;Ht<=24;Ht++){const V=Ht/24;ft.getPoint(V,it),ft.getTangent(V,ot),vt.crossVectors(ot,at).normalize(),at.crossVectors(vt,ot).normalize();const O=Math.min(5,Math.floor(V*6)),Y=Ls.lerp(bt[O],bt[O+1],V*6-O);for(let nt=0;nt<16;nt++){const mt=nt*Jn/16;gt.copy(it).addScaledVector(at,Tt(mt)*Y).addScaledVector(vt,Mt(mt)*Y),dt.setXYZ(Ht*16+nt,gt.x,gt.y,gt.z)}}dt.needsUpdate=!0,ct.computeVertexNormals()}}for(let J of[-1,1]){const W=new dn;e.add(W),_.push(W),W.position.set(J*.174,2.297,.391),W.rotation.y=.48*J,o(W,"#638437",0,0,0,.083,.079,.051),o(W,"#96c578",0,0,.016,.074,.071,.047),o(W,"#0b1110",-J*.009,-.006,.052,.044,.046,.021),o(W,"#ecffe6",-.013-J*.01,.013,.072,.007,.007,.003);const q=new dn,Q=new dn;e.add(q),t.add(Q),F.push(q),M.push(Q),E.push(N(e,!0)),D.push(N(t,!1)),o(q,"#795022",0,.041,0,.091,.104,.064),o(q,"#795022",0,.001,0,.069,.07,.068);for(let ct=-1;ct<=2;ct++){const dt=(ct-.5)*.039;o(q,"#704b21",dt,.139-Math.abs(dt)*.35,0,.024,.065-Math.abs(dt)*.17,.032).rotation.z=-dt*1.42}o(q,"#835528",J*.079,.06,.01,.033,.058,.037).rotation.z=-J*.54,o(Q,"#805123",0,.064,.052,.132,.072,.187);for(let ct=-1;ct<=1;ct++)o(Q,"#62401d",ct*.074,.043,.191-.024*Math.abs(ct),.052,.047,.106)}n.position.set(-.936,1.04,.083);function I(J,W,q,Q){let ct=r(n,new sn(W,W,q,28),Q,0,0,J,1,1,1);ct.rotation.x=Z/2}I(0,.18,1.26,S()),I(-.26,.195,.57,f),I(-.55,.219,.14,l),I(-.65,.251,.14,S()),I(-.73,.154,.031,"#112338"),I(-.756,.09,.023,l),I(.248,.217,.52,"#2caaac"),I(.425,.223,.068,u),I(.55,.28,.22,c),I(.672,.238,.054,l),I(.71,.18,.052,S()),I(.74,.134,.04,"#172335");for(let J of[-1,1])a(n,l,J*.181,0,-.43,.13,.34,.31,.04);a(n,S(),0,.235,.04,.087,.124,.23,.03);function S(){return"#253954"}const y=Ue(s,new ti(2.1,1.53),su,0,0,0,!1);y.rotation.x=-Z/2;let R=0,P=0,U=0,k=0,G=0,tt=0,et=0;return n.visible=!1,{root:t,shadow:y,gun:n,wave(){k=3.35,tt=0},reset(J){k=U=tt=G=P=0,et=0,n.visible=J},fire(){U=1,k=0,tt=1.62},update(J,W,q,Q,ct,dt,At){(Q||q>.1)&&(k=0),k=Math.max(0,k-W),tt=Math.max(0,tt-W),P=Ls.damp(P,q,14,W),et=Ls.damp(et,k>0?1:0,10,W),R+=W*(8+P*6.8),U=Math.max(0,U-W*4.5),G=Ls.damp(G,At&&k<=0||tt>0?1:0,24,W),n.visible=G>.09,n.scale.setScalar(G),n.rotation.x=dt-.055-U*.42,n.position.z=.083-U*.24;const Ct=Q?-.087:P*.121,H=.235*et;e.position.y=-H+.071*P*Mt(R)**2,e.rotation.set(Ct-U*.065,.047*Mt(J*1.53)+P*.106*Mt(R)+.365*et,-.031*P*Mt(R)-.043*et),e.scale.y=1+.006*Mt(J*2.83);const ft=(J+1.13)%4.33;for(const it of _)it.scale.y=.08+.92*p(Math.abs(ft-.094),.009,.094);for(let it=0;it<2;it++){const ot=it?1:-1,at=Mt(R+it*Z)*P,vt=Q?.18+(it?.15:0):.24*Math.max(0,Tt(R+it*Z))*P,gt=M[it],bt=F[it];gt.position.set(ot*(.255+.349*et+.087*P),vt,Q?.16*ot:.406*at),gt.rotation.set(-.42*vt,ot*(.22+.35*et),0);const Xt=gt.position.clone().add(new ht(0,.105,0));D[it]([new ht(ot*.245,.933-H,0),new ht(ot*(.291+.134*et),.748-H,.018),new ht(ot*(.302+.363*et),.493+.61*vt+.031*et,.065+.306*at+.148*et),Xt.clone().lerp(new ht(ot*(.31+.43*et),.5+vt,.14+.31*at),.44),Xt]);const Ht=it?et:0,V=it?0:G,O=new ht(ot*(.59+.116*Ht+.079*V+.063*P),1.31+.353*Ht-.091*V,.284-.192*at-.154*V),Y=new ht(ot*(.274+.396*P+.09*et),1.307+.129*et-.212*P,.661-.27*P-.352*at);Y.lerp(new ht(-.802,1.11,.165),V),Y.lerp(new ht(.996,1.945+.029*Tt(J*10),.239),Ht),bt.position.copy(Y),bt.rotation.set(.15+.074*at,0,ot*(1.446+1.363*P-.44*et-1.29*V)-Ht*(1.58+.27*Mt(J*11)));const nt=O.clone().lerp(Y,.45);nt.z+=.05*(1-Ht),E[it]([new ht(ot*.282,1.78,.032),new ht(ot*.49,1.642+.085*Ht,.088),O,nt,Y])}y.position.set(t.position.x,ct+.017,t.position.z),y.scale.setScalar((1+.22*et)/(1+Math.max(0,t.position.y-ct)*.21))}}}class Fn{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){const t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){const t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){const e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new B);const e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new B);const n=this.elements,i=t.x,r=t.y,o=t.z;return e.x=n[0]*i+n[1]*r+n[2]*o,e.y=n[3]*i+n[4]*r+n[5]*o,e.z=n[6]*i+n[7]*r+n[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new Fn);const n=this.elements,i=t.elements,r=e.elements,o=n[0],a=n[1],l=n[2],c=n[3],f=n[4],u=n[5],h=n[6],d=n[7],x=n[8],w=i[0],v=i[1],m=i[2],A=i[3],C=i[4],b=i[5],T=i[6],p=i[7],g=i[8];return r[0]=o*w+a*A+l*T,r[1]=o*v+a*C+l*p,r[2]=o*m+a*b+l*g,r[3]=c*w+f*A+u*T,r[4]=c*v+f*C+u*p,r[5]=c*m+f*b+u*g,r[6]=h*w+d*A+x*T,r[7]=h*v+d*C+x*p,r[8]=h*m+d*b+x*g,e}scale(t,e){e===void 0&&(e=new Fn);const n=this.elements,i=e.elements;for(let r=0;r!==3;r++)i[3*r+0]=t.x*n[3*r+0],i[3*r+1]=t.y*n[3*r+1],i[3*r+2]=t.z*n[3*r+2];return e}solve(t,e){e===void 0&&(e=new B);const n=3,i=4,r=[];let o,a;for(o=0;o<n*i;o++)r.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)r[o+i*a]=this.elements[o+3*a];r[3]=t.x,r[7]=t.y,r[11]=t.z;let l=3;const c=l;let f;const u=4;let h;do{if(o=c-l,r[o+i*o]===0){for(a=o+1;a<c;a++)if(r[o+i*a]!==0){f=u;do h=u-f,r[h+i*o]+=r[h+i*a];while(--f);break}}if(r[o+i*o]!==0)for(a=o+1;a<c;a++){const d=r[o+i*a]/r[o+i*o];f=u;do h=u-f,r[h+i*a]=h<=o?0:r[h+i*a]-r[h+i*o]*d;while(--f)}}while(--l);if(e.z=r[2*i+3]/r[2*i+2],e.y=(r[1*i+3]-r[1*i+2]*e.z)/r[1*i+1],e.x=(r[0*i+3]-r[0*i+2]*e.z-r[0*i+1]*e.y)/r[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new Fn);const e=3,n=6,i=_v;let r,o;for(r=0;r<3;r++)for(o=0;o<3;o++)i[r+n*o]=this.elements[r+3*o];i[3]=1,i[9]=0,i[15]=0,i[4]=0,i[10]=1,i[16]=0,i[5]=0,i[11]=0,i[17]=1;let a=3;const l=a;let c;const f=n;let u;do{if(r=l-a,i[r+n*r]===0){for(o=r+1;o<l;o++)if(i[r+n*o]!==0){c=f;do u=f-c,i[u+n*r]+=i[u+n*o];while(--c);break}}if(i[r+n*r]!==0)for(o=r+1;o<l;o++){const h=i[r+n*o]/i[r+n*r];c=f;do u=f-c,i[u+n*o]=u<=r?0:i[u+n*o]-i[u+n*r]*h;while(--c)}}while(--a);r=2;do{o=r-1;do{const h=i[r+n*o]/i[r+n*r];c=n;do u=n-c,i[u+n*o]=i[u+n*o]-i[u+n*r]*h;while(--c)}while(o--)}while(--r);r=2;do{const h=1/i[r+n*r];c=n;do u=n-c,i[u+n*r]=i[u+n*r]*h;while(--c)}while(r--);r=2;do{o=2;do{if(u=i[e+o+n*r],isNaN(u)||u===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(r,o,u)}while(o--)}while(r--);return t}setRotationFromQuaternion(t){const e=t.x,n=t.y,i=t.z,r=t.w,o=e+e,a=n+n,l=i+i,c=e*o,f=e*a,u=e*l,h=n*a,d=n*l,x=i*l,w=r*o,v=r*a,m=r*l,A=this.elements;return A[0]=1-(h+x),A[1]=f-m,A[2]=u+v,A[3]=f+m,A[4]=1-(c+x),A[5]=d-w,A[6]=u-v,A[7]=d+w,A[8]=1-(c+h),this}transpose(t){t===void 0&&(t=new Fn);const e=this.elements,n=t.elements;let i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}}const _v=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];class B{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new B);const n=t.x,i=t.y,r=t.z,o=this.x,a=this.y,l=this.z;return e.x=a*r-l*i,e.y=l*n-o*r,e.z=o*i-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new B(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new B(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new Fn([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){const t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){const r=1/i;this.x*=r,this.y*=r,this.z*=r}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new B);const e=this.x,n=this.y,i=this.z;let r=Math.sqrt(e*e+n*n+i*i);return r>0?(r=1/r,t.x=e*r,t.y=n*r,t.z=i*r):(t.x=1,t.y=0,t.z=0),t}length(){const t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z;return Math.sqrt((r-e)*(r-e)+(o-n)*(o-n)+(a-i)*(a-i))}distanceSquared(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z;return(r-e)*(r-e)+(o-n)*(o-n)+(a-i)*(a-i)}scale(t,e){e===void 0&&(e=new B);const n=this.x,i=this.y,r=this.z;return e.x=t*n,e.y=t*i,e.z=t*r,e}vmul(t,e){return e===void 0&&(e=new B),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new B),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new B),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){const n=this.length();if(n>0){const i=xv,r=1/n;i.set(this.x*r,this.y*r,this.z*r);const o=yv;Math.abs(i.x)<.9?(o.set(1,0,0),i.cross(o,t)):(o.set(0,1,0),i.cross(o,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){const i=this.x,r=this.y,o=this.z;n.x=i+(t.x-i)*e,n.y=r+(t.y-r)*e,n.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(jf),jf.almostEquals(t,e)}clone(){return new B(this.x,this.y,this.z)}}B.ZERO=new B(0,0,0);B.UNIT_X=new B(1,0,0);B.UNIT_Y=new B(0,1,0);B.UNIT_Z=new B(0,0,1);const xv=new B,yv=new B,jf=new B;class Sn{constructor(t){t===void 0&&(t={}),this.lowerBound=new B,this.upperBound=new B,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){const r=this.lowerBound,o=this.upperBound,a=n;r.copy(t[0]),a&&a.vmult(r,r),o.copy(r);for(let l=1;l<t.length;l++){let c=t[l];a&&(a.vmult(c,Yf),c=Yf),c.x>o.x&&(o.x=c.x),c.x<r.x&&(r.x=c.x),c.y>o.y&&(o.y=c.y),c.y<r.y&&(r.y=c.y),c.z>o.z&&(o.z=c.z),c.z<r.z&&(r.z=c.z)}return e&&(e.vadd(r,r),e.vadd(o,o)),i&&(r.x-=i,r.y-=i,r.z-=i,o.x+=i,o.y+=i,o.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new Sn().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){const e=this.lowerBound,n=this.upperBound,i=t.lowerBound,r=t.upperBound,o=i.x<=n.x&&n.x<=r.x||e.x<=r.x&&r.x<=n.x,a=i.y<=n.y&&n.y<=r.y||e.y<=r.y&&r.y<=n.y,l=i.z<=n.z&&n.z<=r.z||e.z<=r.z&&r.z<=n.z;return o&&a&&l}volume(){const t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){const e=this.lowerBound,n=this.upperBound,i=t.lowerBound,r=t.upperBound;return e.x<=i.x&&n.x>=r.x&&e.y<=i.y&&n.y>=r.y&&e.z<=i.z&&n.z>=r.z}getCorners(t,e,n,i,r,o,a,l){const c=this.lowerBound,f=this.upperBound;t.copy(c),e.set(f.x,c.y,c.z),n.set(f.x,f.y,c.z),i.set(c.x,f.y,f.z),r.set(f.x,c.y,f.z),o.set(c.x,f.y,c.z),a.set(c.x,c.y,f.z),l.copy(f)}toLocalFrame(t,e){const n=Zf,i=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],f=n[6],u=n[7];this.getCorners(i,r,o,a,l,c,f,u);for(let h=0;h!==8;h++){const d=n[h];t.pointToLocal(d,d)}return e.setFromPoints(n)}toWorldFrame(t,e){const n=Zf,i=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],f=n[6],u=n[7];this.getCorners(i,r,o,a,l,c,f,u);for(let h=0;h!==8;h++){const d=n[h];t.pointToWorld(d,d)}return e.setFromPoints(n)}overlapsRay(t){const{direction:e,from:n}=t,i=1/e.x,r=1/e.y,o=1/e.z,a=(this.lowerBound.x-n.x)*i,l=(this.upperBound.x-n.x)*i,c=(this.lowerBound.y-n.y)*r,f=(this.upperBound.y-n.y)*r,u=(this.lowerBound.z-n.z)*o,h=(this.upperBound.z-n.z)*o,d=Math.max(Math.max(Math.min(a,l),Math.min(c,f)),Math.min(u,h)),x=Math.min(Math.min(Math.max(a,l),Math.max(c,f)),Math.max(u,h));return!(x<0||d>x)}}const Yf=new B,Zf=[new B,new B,new B,new B,new B,new B,new B,new B];class Kf{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){const r=i;i=n,n=r}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:r}=e;if(r>i){const o=r;r=i,i=o}this.matrix[(i*(i+1)>>1)+r-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}}class mu{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;const n=this._listeners;if(n[t]===void 0)return this;const i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;const n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,r=n.length;i<r;i++)n[i].call(this,t)}return this}}class ke{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){const n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new B),this.normalize();const e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){const n=Mv,i=Sv;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{const n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new ke);const n=this.x,i=this.y,r=this.z,o=this.w,a=t.x,l=t.y,c=t.z,f=t.w;return e.x=n*f+o*a+i*c-r*l,e.y=i*f+o*l+r*a-n*c,e.z=r*f+o*c+n*l-i*a,e.w=o*f-n*a-i*l-r*c,e}inverse(t){t===void 0&&(t=new ke);const e=this.x,n=this.y,i=this.z,r=this.w;this.conjugate(t);const o=1/(e*e+n*n+i*i+r*r);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new ke),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){const t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new B);const n=t.x,i=t.y,r=t.z,o=this.x,a=this.y,l=this.z,c=this.w,f=c*n+a*r-l*i,u=c*i+l*n-o*r,h=c*r+o*i-a*n,d=-o*n-a*i-l*r;return e.x=f*c+d*-o+u*-l-h*-a,e.y=u*c+d*-a+h*-o-f*-l,e.z=h*c+d*-l+f*-a-u*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,r;const o=this.x,a=this.y,l=this.z,c=this.w;switch(e){case"YZX":const f=o*a+l*c;if(f>.499&&(n=2*Math.atan2(o,c),i=Math.PI/2,r=0),f<-.499&&(n=-2*Math.atan2(o,c),i=-Math.PI/2,r=0),n===void 0){const u=o*o,h=a*a,d=l*l;n=Math.atan2(2*a*c-2*o*l,1-2*h-2*d),i=Math.asin(2*f),r=Math.atan2(2*o*c-2*a*l,1-2*u-2*d)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=r}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");const r=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(n/2),l=Math.sin(t/2),c=Math.sin(e/2),f=Math.sin(n/2);return i==="XYZ"?(this.x=l*o*a+r*c*f,this.y=r*c*a-l*o*f,this.z=r*o*f+l*c*a,this.w=r*o*a-l*c*f):i==="YXZ"?(this.x=l*o*a+r*c*f,this.y=r*c*a-l*o*f,this.z=r*o*f-l*c*a,this.w=r*o*a+l*c*f):i==="ZXY"?(this.x=l*o*a-r*c*f,this.y=r*c*a+l*o*f,this.z=r*o*f+l*c*a,this.w=r*o*a-l*c*f):i==="ZYX"?(this.x=l*o*a-r*c*f,this.y=r*c*a+l*o*f,this.z=r*o*f-l*c*a,this.w=r*o*a+l*c*f):i==="YZX"?(this.x=l*o*a+r*c*f,this.y=r*c*a+l*o*f,this.z=r*o*f-l*c*a,this.w=r*o*a-l*c*f):i==="XZY"&&(this.x=l*o*a-r*c*f,this.y=r*c*a-l*o*f,this.z=r*o*f+l*c*a,this.w=r*o*a+l*c*f),this}clone(){return new ke(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new ke);const i=this.x,r=this.y,o=this.z,a=this.w;let l=t.x,c=t.y,f=t.z,u=t.w,h,d,x,w,v;return d=i*l+r*c+o*f+a*u,d<0&&(d=-d,l=-l,c=-c,f=-f,u=-u),1-d>1e-6?(h=Math.acos(d),x=Math.sin(h),w=Math.sin((1-e)*h)/x,v=Math.sin(e*h)/x):(w=1-e,v=e),n.x=w*i+v*l,n.y=w*r+v*c,n.z=w*o+v*f,n.w=w*a+v*u,n}integrate(t,e,n,i){i===void 0&&(i=new ke);const r=t.x*n.x,o=t.y*n.y,a=t.z*n.z,l=this.x,c=this.y,f=this.z,u=this.w,h=e*.5;return i.x+=h*(r*u+o*f-a*c),i.y+=h*(o*u+a*l-r*f),i.z+=h*(a*u+r*c-o*l),i.w+=h*(-r*l-o*c-a*f),i}}const Mv=new B,Sv=new B,bv={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256};class Ft{constructor(t){t===void 0&&(t={}),this.id=Ft.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}}Ft.idCounter=0;Ft.types=bv;class he{constructor(t){t===void 0&&(t={}),this.position=new B,this.quaternion=new ke,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return he.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return he.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new B),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new B),n.vsub(t,i),e.conjugate($f),$f.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new B),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new B),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new B),e.w*=-1,e.vmult(n,i),e.w*=-1,i}}const $f=new ke;class yr extends Ft{constructor(t){t===void 0&&(t={});const{vertices:e=[],faces:n=[],normals:i=[],axes:r,boundingSphereRadius:o}=t;super({type:Ft.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=r?r.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){const t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;const i=new B;for(let r=0;r!==t.length;r++){const o=t[r],a=o.length;for(let l=0;l!==a;l++){const c=(l+1)%a;e[o[l]].vsub(e[o[c]],i),i.normalize();let f=!1;for(let u=0;u!==n.length;u++)if(n[u].almostEquals(i)||n[u].almostEquals(i)){f=!0;break}f||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);const e=this.faceNormals[t]||new B;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;const n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){const n=this.faces[t],i=this.vertices[n[0]],r=this.vertices[n[1]],o=this.vertices[n[2]];yr.computeNormal(i,r,o,e)}static computeNormal(t,e,n,i){const r=new B,o=new B;e.vsub(t,o),n.vsub(e,r),r.cross(o,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,r,o,a,l,c){const f=new B;let u=-1,h=-Number.MAX_VALUE;for(let x=0;x<n.faces.length;x++){f.copy(n.faceNormals[x]),r.vmult(f,f);const w=f.dot(o);w>h&&(h=w,u=x)}const d=[];for(let x=0;x<n.faces[u].length;x++){const w=n.vertices[n.faces[u][x]],v=new B;v.copy(w),r.vmult(v,v),i.vadd(v,v),d.push(v)}u>=0&&this.clipFaceAgainstHull(o,t,e,d,a,l,c)}findSeparatingAxis(t,e,n,i,r,o,a,l){const c=new B,f=new B,u=new B,h=new B,d=new B,x=new B;let w=Number.MAX_VALUE;const v=this;if(v.uniqueAxes)for(let m=0;m!==v.uniqueAxes.length;m++){n.vmult(v.uniqueAxes[m],c);const A=v.testSepAxis(c,t,e,n,i,r);if(A===!1)return!1;A<w&&(w=A,o.copy(c))}else{const m=a?a.length:v.faces.length;for(let A=0;A<m;A++){const C=a?a[A]:A;c.copy(v.faceNormals[C]),n.vmult(c,c);const b=v.testSepAxis(c,t,e,n,i,r);if(b===!1)return!1;b<w&&(w=b,o.copy(c))}}if(t.uniqueAxes)for(let m=0;m!==t.uniqueAxes.length;m++){r.vmult(t.uniqueAxes[m],f);const A=v.testSepAxis(f,t,e,n,i,r);if(A===!1)return!1;A<w&&(w=A,o.copy(f))}else{const m=l?l.length:t.faces.length;for(let A=0;A<m;A++){const C=l?l[A]:A;f.copy(t.faceNormals[C]),r.vmult(f,f);const b=v.testSepAxis(f,t,e,n,i,r);if(b===!1)return!1;b<w&&(w=b,o.copy(f))}}for(let m=0;m!==v.uniqueEdges.length;m++){n.vmult(v.uniqueEdges[m],h);for(let A=0;A!==t.uniqueEdges.length;A++)if(r.vmult(t.uniqueEdges[A],d),h.cross(d,x),!x.almostZero()){x.normalize();const C=v.testSepAxis(x,t,e,n,i,r);if(C===!1)return!1;C<w&&(w=C,o.copy(x))}}return i.vsub(e,u),u.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,n,i,r,o){const a=this;yr.project(a,t,n,i,Wa),yr.project(e,t,r,o,Xa);const l=Wa[0],c=Wa[1],f=Xa[0],u=Xa[1];if(l<u||f<c)return!1;const h=l-u,d=f-c;return h<d?h:d}calculateLocalInertia(t,e){const n=new B,i=new B;this.computeLocalAABB(i,n);const r=n.x-i.x,o=n.y-i.y,a=n.z-i.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*r*2*r+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*r*2*r)}getPlaneConstantOfFace(t){const e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,r,o,a){const l=new B,c=new B,f=new B,u=new B,h=new B,d=new B,x=new B,w=new B,v=this,m=[],A=i,C=m;let b=-1,T=Number.MAX_VALUE;for(let E=0;E<v.faces.length;E++){l.copy(v.faceNormals[E]),n.vmult(l,l);const D=l.dot(t);D<T&&(T=D,b=E)}if(b<0)return;const p=v.faces[b];p.connectedFaces=[];for(let E=0;E<v.faces.length;E++)for(let D=0;D<v.faces[E].length;D++)p.indexOf(v.faces[E][D])!==-1&&E!==b&&p.connectedFaces.indexOf(E)===-1&&p.connectedFaces.push(E);const g=p.length;for(let E=0;E<g;E++){const D=v.vertices[p[E]],F=v.vertices[p[(E+1)%g]];D.vsub(F,c),f.copy(c),n.vmult(f,f),e.vadd(f,f),u.copy(this.faceNormals[b]),n.vmult(u,u),e.vadd(u,u),f.cross(u,h),h.negate(h),d.copy(D),n.vmult(d,d),e.vadd(d,d);const L=p.connectedFaces[E];x.copy(this.faceNormals[L]);const N=this.getPlaneConstantOfFace(L);w.copy(x),n.vmult(w,w);const I=N-w.dot(e);for(this.clipFaceAgainstPlane(A,C,w,I);A.length;)A.shift();for(;C.length;)A.push(C.shift())}x.copy(this.faceNormals[b]);const _=this.getPlaneConstantOfFace(b);w.copy(x),n.vmult(w,w);const M=_-w.dot(e);for(let E=0;E<A.length;E++){let D=w.dot(A[E])+M;if(D<=r&&(console.log(`clamped: depth=${D} to minDist=${r}`),D=r),D<=o){const F=A[E];if(D<=1e-6){const L={point:F,normal:w,depth:D};a.push(L)}}}}clipFaceAgainstPlane(t,e,n,i){let r,o;const a=t.length;if(a<2)return e;let l=t[t.length-1],c=t[0];r=n.dot(l)+i;for(let f=0;f<a;f++){if(c=t[f],o=n.dot(c)+i,r<0)if(o<0){const u=new B;u.copy(c),e.push(u)}else{const u=new B;l.lerp(c,r/(r-o),u),e.push(u)}else if(o<0){const u=new B;l.lerp(c,r/(r-o),u),e.push(u),e.push(c)}l=c,r=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new B);const n=this.vertices,i=this.worldVertices;for(let r=0;r!==this.vertices.length;r++)e.vmult(n[r],i[r]),t.vadd(i[r],i[r]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){const n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){const r=n[i];r.x<t.x?t.x=r.x:r.x>e.x&&(e.x=r.x),r.y<t.y?t.y=r.y:r.y>e.y&&(e.y=r.y),r.z<t.z?t.z=r.z:r.z>e.z&&(e.z=r.z)}}computeWorldFaceNormals(t){const e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new B);const n=this.faceNormals,i=this.worldFaceNormals;for(let r=0;r!==e;r++)t.vmult(n[r],i[r]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0;const e=this.vertices;for(let n=0;n!==e.length;n++){const i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){const r=this.vertices;let o,a,l,c,f,u,h=new B;for(let d=0;d<r.length;d++){h.copy(r[d]),e.vmult(h,h),t.vadd(h,h);const x=h;(o===void 0||x.x<o)&&(o=x.x),(c===void 0||x.x>c)&&(c=x.x),(a===void 0||x.y<a)&&(a=x.y),(f===void 0||x.y>f)&&(f=x.y),(l===void 0||x.z<l)&&(l=x.z),(u===void 0||x.z>u)&&(u=x.z)}n.set(o,a,l),i.set(c,f,u)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new B);const e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){const n=this.vertices.length,i=this.vertices;if(e){for(let r=0;r<n;r++){const o=i[r];e.vmult(o,o)}for(let r=0;r<this.faceNormals.length;r++){const o=this.faceNormals[r];e.vmult(o,o)}}if(t)for(let r=0;r<n;r++){const o=i[r];o.vadd(t,o)}}pointIsInside(t){const e=this.vertices,n=this.faces,i=this.faceNormals,r=new B;this.getAveragePointLocal(r);for(let o=0;o<this.faces.length;o++){let a=i[o];const l=e[n[o][0]],c=new B;t.vsub(l,c);const f=a.dot(c),u=new B;r.vsub(l,u);const h=a.dot(u);if(f<0&&h>0||f>0&&h<0)return!1}return-1}static project(t,e,n,i,r){const o=t.vertices.length,a=wv;let l=0,c=0;const f=Ev,u=t.vertices;f.setZero(),he.vectorToLocalFrame(n,i,e,a),he.pointToLocalFrame(n,i,f,f);const h=f.dot(a);c=l=u[0].dot(a);for(let d=1;d<o;d++){const x=u[d].dot(a);x>l&&(l=x),x<c&&(c=x)}if(c-=h,l-=h,c>l){const d=c;c=l,l=d}r[0]=l,r[1]=c}}const Wa=[],Xa=[];new B;const wv=new B,Ev=new B;class Fr extends Ft{constructor(t){super({type:Ft.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){const t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=B,r=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],l=new yr({vertices:r,faces:o,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new B),Fr.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){const i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){const n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let r=0;r!==n.length;r++)e.vmult(n[r],n[r]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){const i=this.halfExtents,r=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let o=0;o<r.length;o++)Li.set(r[o][0],r[o][1],r[o][2]),e.vmult(Li,Li),t.vadd(Li,Li),n(Li.x,Li.y,Li.z)}calculateWorldAABB(t,e,n,i){const r=this.halfExtents;Gn[0].set(r.x,r.y,r.z),Gn[1].set(-r.x,r.y,r.z),Gn[2].set(-r.x,-r.y,r.z),Gn[3].set(-r.x,-r.y,-r.z),Gn[4].set(r.x,-r.y,-r.z),Gn[5].set(r.x,r.y,-r.z),Gn[6].set(-r.x,r.y,-r.z),Gn[7].set(r.x,-r.y,r.z);const o=Gn[0];e.vmult(o,o),t.vadd(o,o),i.copy(o),n.copy(o);for(let a=1;a<8;a++){const l=Gn[a];e.vmult(l,l),t.vadd(l,l);const c=l.x,f=l.y,u=l.z;c>i.x&&(i.x=c),f>i.y&&(i.y=f),u>i.z&&(i.z=u),c<n.x&&(n.x=c),f<n.y&&(n.y=f),u<n.z&&(n.z=u)}}}const Li=new B,Gn=[new B,new B,new B,new B,new B,new B,new B,new B],xc={DYNAMIC:1,STATIC:2,KINEMATIC:4},yc={AWAKE:0,SLEEPY:1,SLEEPING:2};class Ut extends mu{constructor(t){t===void 0&&(t={}),super(),this.id=Ut.idCounter++,this.index=-1,this.world=null,this.vlambda=new B,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new B,this.previousPosition=new B,this.interpolatedPosition=new B,this.initPosition=new B,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new B,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new B,this.force=new B;const e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?Ut.STATIC:Ut.DYNAMIC,typeof t.type==typeof Ut.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=Ut.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new B,this.quaternion=new ke,this.initQuaternion=new ke,this.previousQuaternion=new ke,this.interpolatedQuaternion=new ke,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new B,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new B,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new B,this.invInertia=new B,this.invInertiaWorld=new Fn,this.invMassSolve=0,this.invInertiaSolve=new B,this.invInertiaWorldSolve=new Fn,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new B(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new B(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new Sn,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new B,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){const t=this.sleepState;this.sleepState=Ut.AWAKE,this.wakeUpAfterNarrowphase=!1,t===Ut.SLEEPING&&this.dispatchEvent(Ut.wakeupEvent)}sleep(){this.sleepState=Ut.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){const e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===Ut.AWAKE&&n<i?(this.sleepState=Ut.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(Ut.sleepyEvent)):e===Ut.SLEEPY&&n>i?this.wakeUp():e===Ut.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(Ut.sleepEvent))}}updateSolveMassProperties(){this.sleepState===Ut.SLEEPING||this.type===Ut.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new B),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new B),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new B),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new B),this.quaternion.vmult(t,e),e}addShape(t,e,n){const i=new B,r=new ke;return e&&i.copy(e),n&&r.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(r),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){const e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){const t=this.shapes,e=this.shapeOffsets,n=t.length;let i=0;for(let r=0;r!==n;r++){const o=t[r];o.updateBoundingSphereRadius();const a=e[r].length(),l=o.boundingSphereRadius;a+l>i&&(i=a+l)}this.boundingRadius=i}updateAABB(){const t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,r=Tv,o=Av,a=this.quaternion,l=this.aabb,c=Rv;for(let f=0;f!==i;f++){const u=t[f];a.vmult(e[f],r),r.vadd(this.position,r),a.mult(n[f],o),u.calculateWorldAABB(r,o,c.lowerBound,c.upperBound),f===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){const e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){const n=Cv,i=Pv;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new B),this.type!==Ut.DYNAMIC)return;this.sleepState===Ut.SLEEPING&&this.wakeUp();const n=Lv;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new B),this.type!==Ut.DYNAMIC)return;const n=Iv,i=Dv;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===Ut.DYNAMIC&&(this.sleepState===Ut.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new B),this.type!==Ut.DYNAMIC)return;this.sleepState===Ut.SLEEPING&&this.wakeUp();const n=e,i=Nv;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);const r=Uv;n.cross(t,r),this.invInertiaWorld.vmult(r,r),this.angularVelocity.vadd(r,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new B),this.type!==Ut.DYNAMIC)return;const n=Fv,i=Ov;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){const t=Bv;this.invMass=this.mass>0?1/this.mass:0;const e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Fr.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){const n=new B;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===Ut.DYNAMIC||this.type===Ut.KINEMATIC)||this.sleepState===Ut.SLEEPING)return;const i=this.velocity,r=this.angularVelocity,o=this.position,a=this.force,l=this.torque,c=this.quaternion,f=this.invMass,u=this.invInertiaWorld,h=this.linearFactor,d=f*t;i.x+=a.x*d*h.x,i.y+=a.y*d*h.y,i.z+=a.z*d*h.z;const x=u.elements,w=this.angularFactor,v=l.x*w.x,m=l.y*w.y,A=l.z*w.z;r.x+=t*(x[0]*v+x[1]*m+x[2]*A),r.y+=t*(x[3]*v+x[4]*m+x[5]*A),r.z+=t*(x[6]*v+x[7]*m+x[8]*A),o.x+=i.x*t,o.y+=i.y*t,o.z+=i.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}}Ut.idCounter=0;Ut.COLLIDE_EVENT_NAME="collide";Ut.DYNAMIC=xc.DYNAMIC;Ut.STATIC=xc.STATIC;Ut.KINEMATIC=xc.KINEMATIC;Ut.AWAKE=yc.AWAKE;Ut.SLEEPY=yc.SLEEPY;Ut.SLEEPING=yc.SLEEPING;Ut.wakeupEvent={type:"wakeup"};Ut.sleepyEvent={type:"sleepy"};Ut.sleepEvent={type:"sleep"};const Tv=new B,Av=new ke,Rv=new Sn,Cv=new Fn,Pv=new Fn;new Fn;const Lv=new B,Iv=new B,Dv=new B,Nv=new B,Uv=new B,Fv=new B,Ov=new B,Bv=new B;class gu{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&Ut.STATIC)!==0||t.sleepState===Ut.SLEEPING)&&((e.type&Ut.STATIC)!==0||e.sleepState===Ut.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){const r=zv;e.position.vsub(t.position,r);const o=(t.boundingRadius+e.boundingRadius)**2;r.lengthSquared()<o&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){const n=kv,i=Vv,r=Hv,o=t.length;for(let a=0;a!==o;a++)i[a]=t[a],r[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){const l=i[a].id,c=r[a].id,f=l<c?`${l},${c}`:`${c},${l}`;n[f]=a,n.keys.push(f)}for(let a=0;a!==n.keys.length;a++){const l=n.keys.pop(),c=n[l];t.push(i[c]),e.push(r[c]),delete n[l]}}setWorld(t){}static boundingSphereCheck(t,e){const n=new B;t.position.vsub(e.position,n);const i=t.shapes[0],r=e.shapes[0];return Math.pow(i.boundingSphereRadius+r.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}}const zv=new B;new B;new ke;new B;const kv={keys:[]},Vv=[],Hv=[];new B;new B;new B;class Gv extends gu{constructor(){super()}collisionPairs(t,e,n){const i=t.bodies,r=i.length;let o,a;for(let l=0;l!==r;l++)for(let c=0;c!==l;c++)o=i[l],a=i[c],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){const r=t.bodies[i];r.aabbNeedsUpdate&&r.updateAABB(),r.aabb.overlaps(e)&&n.push(r)}return n}}class Ho{constructor(){this.rayFromWorld=new B,this.rayToWorld=new B,this.hitNormalWorld=new B,this.hitPointWorld=new B,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,r,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=r,this.body=o,this.distance=a}}let vu,_u,xu,yu,Mu,Su,bu;const Mc={CLOSEST:1,ANY:2,ALL:4};vu=Ft.types.SPHERE;_u=Ft.types.PLANE;xu=Ft.types.BOX;yu=Ft.types.CYLINDER;Mu=Ft.types.CONVEXPOLYHEDRON;Su=Ft.types.HEIGHTFIELD;bu=Ft.types.TRIMESH;class ze{get[vu](){return this._intersectSphere}get[_u](){return this._intersectPlane}get[xu](){return this._intersectBox}get[yu](){return this._intersectConvex}get[Mu](){return this._intersectConvex}get[Su](){return this._intersectHeightfield}get[bu](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new B),e===void 0&&(e=new B),this.from=t.clone(),this.to=e.clone(),this.direction=new B,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=ze.ANY,this.result=new Ho,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||ze.ANY,this.result=e.result||new Ho,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(Jf),qa.length=0,t.broadphase.aabbQuery(t,Jf,qa),this.intersectBodies(qa),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());const n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;const i=Wv,r=Xv;for(let o=0,a=t.shapes.length;o<a;o++){const l=t.shapes[o];if(!(n&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],r),t.quaternion.vmult(t.shapeOffsets[o],i),i.vadd(t.position,i),this.intersectShape(l,r,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){const r=this.from;if(r_(r,this.direction,n)>t.boundingSphereRadius)return;const a=this[t.type];a&&a.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,r){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,r)}_intersectPlane(t,e,n,i,r){const o=this.from,a=this.to,l=this.direction,c=new B(0,0,1);e.vmult(c,c);const f=new B;o.vsub(n,f);const u=f.dot(c);a.vsub(n,f);const h=f.dot(c);if(u*h>0||o.distanceTo(a)<u)return;const d=c.dot(l);if(Math.abs(d)<this.precision)return;const x=new B,w=new B,v=new B;o.vsub(n,x);const m=-c.dot(x)/d;l.scale(m,w),o.vadd(w,v),this.reportIntersection(c,v,r,i,-1)}getAABB(t){const{lowerBound:e,upperBound:n}=t,i=this.to,r=this.from;e.x=Math.min(i.x,r.x),e.y=Math.min(i.y,r.y),e.z=Math.min(i.z,r.z),n.x=Math.max(i.x,r.x),n.y=Math.max(i.y,r.y),n.z=Math.max(i.z,r.z)}_intersectHeightfield(t,e,n,i,r){t.data,t.elementSize;const o=qv;o.from.copy(this.from),o.to.copy(this.to),he.pointToLocalFrame(n,e,o.from,o.from),he.pointToLocalFrame(n,e,o.to,o.to),o.updateDirection();const a=jv;let l,c,f,u;l=c=0,f=u=t.data.length-1;const h=new Sn;o.getAABB(h),t.getIndexOfPosition(h.lowerBound.x,h.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),t.getIndexOfPosition(h.upperBound.x,h.upperBound.y,a,!0),f=Math.min(f,a[0]+1),u=Math.min(u,a[1]+1);for(let d=l;d<f;d++)for(let x=c;x<u;x++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(d,x,h),!!h.overlapsRay(o)){if(t.getConvexTrianglePillar(d,x,!1),he.pointToWorldFrame(n,e,t.pillarOffset,wo),this._intersectConvex(t.pillarConvex,e,wo,i,r,Qf),this.result.shouldStop)return;t.getConvexTrianglePillar(d,x,!0),he.pointToWorldFrame(n,e,t.pillarOffset,wo),this._intersectConvex(t.pillarConvex,e,wo,i,r,Qf)}}}_intersectSphere(t,e,n,i,r){const o=this.from,a=this.to,l=t.radius,c=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,f=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),u=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-l**2,h=f**2-4*c*u,d=Yv,x=Zv;if(!(h<0))if(h===0)o.lerp(a,h,d),d.vsub(n,x),x.normalize(),this.reportIntersection(x,d,r,i,-1);else{const w=(-f-Math.sqrt(h))/(2*c),v=(-f+Math.sqrt(h))/(2*c);if(w>=0&&w<=1&&(o.lerp(a,w,d),d.vsub(n,x),x.normalize(),this.reportIntersection(x,d,r,i,-1)),this.result.shouldStop)return;v>=0&&v<=1&&(o.lerp(a,v,d),d.vsub(n,x),x.normalize(),this.reportIntersection(x,d,r,i,-1))}}_intersectConvex(t,e,n,i,r,o){const a=Kv,l=th,c=o&&o.faceList||null,f=t.faces,u=t.vertices,h=t.faceNormals,d=this.direction,x=this.from,w=this.to,v=x.distanceTo(w),m=c?c.length:f.length,A=this.result;for(let C=0;!A.shouldStop&&C<m;C++){const b=c?c[C]:C,T=f[b],p=h[b],g=e,_=n;l.copy(u[T[0]]),g.vmult(l,l),l.vadd(_,l),l.vsub(x,l),g.vmult(p,a);const M=d.dot(a);if(Math.abs(M)<this.precision)continue;const E=a.dot(l)/M;if(!(E<0)){d.scale(E,hn),hn.vadd(x,hn),Dn.copy(u[T[0]]),g.vmult(Dn,Dn),_.vadd(Dn,Dn);for(let D=1;!A.shouldStop&&D<T.length-1;D++){Wn.copy(u[T[D]]),Xn.copy(u[T[D+1]]),g.vmult(Wn,Wn),g.vmult(Xn,Xn),_.vadd(Wn,Wn),_.vadd(Xn,Xn);const F=hn.distanceTo(x);!(ze.pointInTriangle(hn,Dn,Wn,Xn)||ze.pointInTriangle(hn,Wn,Dn,Xn))||F>v||this.reportIntersection(a,hn,r,i,b)}}}}_intersectTrimesh(t,e,n,i,r,o){const a=$v,l=i_,c=s_,f=th,u=Jv,h=Qv,d=t_,x=n_,w=e_,v=t.indices;t.vertices;const m=this.from,A=this.to,C=this.direction;c.position.copy(n),c.quaternion.copy(e),he.vectorToLocalFrame(n,e,C,u),he.pointToLocalFrame(n,e,m,h),he.pointToLocalFrame(n,e,A,d),d.x*=t.scale.x,d.y*=t.scale.y,d.z*=t.scale.z,h.x*=t.scale.x,h.y*=t.scale.y,h.z*=t.scale.z,d.vsub(h,u),u.normalize();const b=h.distanceSquared(d);t.tree.rayQuery(this,c,l);for(let T=0,p=l.length;!this.result.shouldStop&&T!==p;T++){const g=l[T];t.getNormal(g,a),t.getVertex(v[g*3],Dn),Dn.vsub(h,f);const _=u.dot(a),M=a.dot(f)/_;if(M<0)continue;u.scale(M,hn),hn.vadd(h,hn),t.getVertex(v[g*3+1],Wn),t.getVertex(v[g*3+2],Xn);const E=hn.distanceSquared(h);!(ze.pointInTriangle(hn,Wn,Dn,Xn)||ze.pointInTriangle(hn,Dn,Wn,Xn))||E>b||(he.vectorToWorldFrame(e,a,w),he.pointToWorldFrame(n,e,hn,x),this.reportIntersection(w,x,r,i,g))}l.length=0}reportIntersection(t,e,n,i,r){const o=this.from,a=this.to,l=o.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof r<"u"?r:-1,this.mode){case ze.ALL:this.hasHit=!0,c.set(o,a,t,e,n,i,l),c.hasHit=!0,this.callback(c);break;case ze.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,i,l));break;case ze.ANY:this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,i,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,ts),n.vsub(e,cr),t.vsub(e,ja);const r=ts.dot(ts),o=ts.dot(cr),a=ts.dot(ja),l=cr.dot(cr),c=cr.dot(ja);let f,u;return(f=l*a-o*c)>=0&&(u=r*c-o*a)>=0&&f+u<r*l-o*o}}ze.CLOSEST=Mc.CLOSEST;ze.ANY=Mc.ANY;ze.ALL=Mc.ALL;const Jf=new Sn,qa=[],cr=new B,ja=new B,Wv=new B,Xv=new ke,hn=new B,Dn=new B,Wn=new B,Xn=new B;new B;new Ho;const Qf={faceList:[0]},wo=new B,qv=new ze,jv=[],Yv=new B,Zv=new B,Kv=new B;new B;new B;const th=new B,$v=new B,Jv=new B,Qv=new B,t_=new B,e_=new B,n_=new B;new Sn;const i_=[],s_=new he,ts=new B,Eo=new B;function r_(s,t,e){e.vsub(s,ts);const n=ts.dot(t);return t.scale(n,Eo),Eo.vadd(s,Eo),e.distanceTo(Eo)}class Us extends gu{static checkBounds(t,e,n){let i,r;n===0?(i=t.position.x,r=e.position.x):n===1?(i=t.position.y,r=e.position.y):n===2&&(i=t.position.z,r=e.position.z);const o=t.boundingRadius,a=e.boundingRadius,l=i+o;return r-a<l}static insertionSortX(t){for(let e=1,n=t.length;e<n;e++){const i=t[e];let r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.x<=i.aabb.lowerBound.x);r--)t[r+1]=t[r];t[r+1]=i}return t}static insertionSortY(t){for(let e=1,n=t.length;e<n;e++){const i=t[e];let r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.y<=i.aabb.lowerBound.y);r--)t[r+1]=t[r];t[r+1]=i}return t}static insertionSortZ(t){for(let e=1,n=t.length;e<n;e++){const i=t[e];let r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.z<=i.aabb.lowerBound.z);r--)t[r+1]=t[r];t[r+1]=i}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;const e=this.axisList;this._addBodyHandler=n=>{e.push(n.body)},this._removeBodyHandler=n=>{const i=e.indexOf(n.body);i!==-1&&e.splice(i,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,n){const i=this.axisList,r=i.length,o=this.axisIndex;let a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==r;a++){const c=i[a];for(l=a+1;l<r;l++){const f=i[l];if(this.needBroadphaseCollision(c,f)){if(!Us.checkBounds(c,f,o))break;this.intersectionTest(c,f,e,n)}}}}sortList(){const t=this.axisList,e=this.axisIndex,n=t.length;for(let i=0;i!==n;i++){const r=t[i];r.aabbNeedsUpdate&&r.updateAABB()}e===0?Us.insertionSortX(t):e===1?Us.insertionSortY(t):e===2&&Us.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,n=0,i=0,r=0,o=0;const a=this.axisList,l=a.length,c=1/l;for(let d=0;d!==l;d++){const x=a[d],w=x.position.x;t+=w,e+=w*w;const v=x.position.y;n+=v,i+=v*v;const m=x.position.z;r+=m,o+=m*m}const f=e-t*t*c,u=i-n*n*c,h=o-r*r*c;f>u?f>h?this.axisIndex=0:this.axisIndex=2:u>h?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);const i=this.axisIndex;let r="x";i===1&&(r="y"),i===2&&(r="z");const o=this.axisList;e.lowerBound[r],e.upperBound[r];for(let a=0;a<o.length;a++){const l=o[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(e)&&n.push(l)}return n}}class o_{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}}class eh{constructor(){this.spatial=new B,this.rotational=new B}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}}class Yr{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=Yr.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new eh,this.jacobianElementB=new eh,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){const i=e,r=t,o=n;this.a=4/(o*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(o*o*r*(1+4*i))}computeB(t,e,n){const i=this.computeGW(),r=this.computeGq(),o=this.computeGiMf();return-r*t-i*e-o*n}computeGq(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.position,o=i.position;return t.spatial.dot(r)+e.spatial.dot(o)}computeGW(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.velocity,o=i.velocity,a=n.angularVelocity,l=i.angularVelocity;return t.multiplyVectors(r,a)+e.multiplyVectors(o,l)}computeGWlambda(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.vlambda,o=i.vlambda,a=n.wlambda,l=i.wlambda;return t.multiplyVectors(r,a)+e.multiplyVectors(o,l)}computeGiMf(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.force,o=n.torque,a=i.force,l=i.torque,c=n.invMassSolve,f=i.invMassSolve;return r.scale(c,nh),a.scale(f,ih),n.invInertiaWorldSolve.vmult(o,sh),i.invInertiaWorldSolve.vmult(l,rh),t.multiplyVectors(nh,sh)+e.multiplyVectors(ih,rh)}computeGiMGt(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.invMassSolve,o=i.invMassSolve,a=n.invInertiaWorldSolve,l=i.invInertiaWorldSolve;let c=r+o;return a.vmult(t.rotational,To),c+=To.dot(t.rotational),l.vmult(e.rotational,To),c+=To.dot(e.rotational),c}addToWlambda(t){const e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,r=this.bj,o=a_;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),r.vlambda.addScaledVector(r.invMassSolve*t,n.spatial,r.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,o),i.wlambda.addScaledVector(t,o,i.wlambda),r.invInertiaWorldSolve.vmult(n.rotational,o),r.wlambda.addScaledVector(t,o,r.wlambda)}computeC(){return this.computeGiMGt()+this.eps}}Yr.idCounter=0;const nh=new B,ih=new B,sh=new B,rh=new B,To=new B,a_=new B;class l_ extends Yr{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new B,this.rj=new B,this.ni=new B}computeB(t){const e=this.a,n=this.b,i=this.bi,r=this.bj,o=this.ri,a=this.rj,l=c_,c=f_,f=i.velocity,u=i.angularVelocity;i.force,i.torque;const h=r.velocity,d=r.angularVelocity;r.force,r.torque;const x=h_,w=this.jacobianElementA,v=this.jacobianElementB,m=this.ni;o.cross(m,l),a.cross(m,c),m.negate(w.spatial),l.negate(w.rotational),v.spatial.copy(m),v.rotational.copy(c),x.copy(r.position),x.vadd(a,x),x.vsub(i.position,x),x.vsub(o,x);const A=m.dot(x),C=this.restitution+1,b=C*h.dot(m)-C*f.dot(m)+d.dot(c)-u.dot(l),T=this.computeGiMf();return-A*e-b*n-t*T}getImpactVelocityAlongNormal(){const t=u_,e=d_,n=p_,i=m_,r=g_;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,r),this.ni.dot(r)}}const c_=new B,f_=new B,h_=new B,u_=new B,d_=new B,p_=new B,m_=new B,g_=new B;new B;new B;new B;new B;new B;new B;new B;new B;new B;new B;class oh extends Yr{constructor(t,e,n){super(t,e,-n,n),this.ri=new B,this.rj=new B,this.t=new B}computeB(t){this.a;const e=this.b;this.bi,this.bj;const n=this.ri,i=this.rj,r=v_,o=__,a=this.t;n.cross(a,r),i.cross(a,o);const l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),r.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(o);const f=this.computeGW(),u=this.computeGiMf();return-f*e-t*u}}const v_=new B,__=new B;class Qo{constructor(t,e,n){n=o_.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=Qo.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}}Qo.idCounter=0;class ta{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=ta.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}}ta.idCounter=0;new B;new B;new B;new B;new B;new B;new B;new B;new B;new B;new B;new B;new B;new B;new B;new B;new B;new B;new B;new ze;new B;new B;new B;new B(1,0,0),new B(0,1,0),new B(0,0,1);new B;new B;new B;new B;new B;new B;new B;new B;new B;new B;new B;new B;new B;new B;new B;new B;new B;new B;new B;new B;class x_ extends Ft{constructor(){super({type:Ft.types.PLANE}),this.worldNormal=new B,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(t){const e=this.worldNormal;e.set(0,0,1),t.vmult(e,e),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(t,e){return e===void 0&&(e=new B),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,n,i){ci.set(0,0,1),e.vmult(ci,ci);const r=Number.MAX_VALUE;n.set(-r,-r,-r),i.set(r,r,r),ci.x===1?i.x=t.x:ci.x===-1&&(n.x=t.x),ci.y===1?i.y=t.y:ci.y===-1&&(n.y=t.y),ci.z===1?i.z=t.z:ci.z===-1&&(n.z=t.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}}const ci=new B;new B;new B;new B;new B;new B;new B;new B;new B;new B;new B;new Sn;new B;new Sn;new B;new B;new B;new B;new B;new B;new B;new Sn;new B;new he;new Sn;class y_{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){const e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}}class M_ extends y_{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0;const i=this.iterations,r=this.tolerance*this.tolerance,o=this.equations,a=o.length,l=e.bodies,c=l.length,f=t;let u,h,d,x,w,v;if(a!==0)for(let b=0;b!==c;b++)l[b].updateSolveMassProperties();const m=b_,A=w_,C=S_;m.length=a,A.length=a,C.length=a;for(let b=0;b!==a;b++){const T=o[b];C[b]=0,A[b]=T.computeB(f),m[b]=1/T.computeC()}if(a!==0){for(let p=0;p!==c;p++){const g=l[p],_=g.vlambda,M=g.wlambda;_.set(0,0,0),M.set(0,0,0)}for(n=0;n!==i;n++){x=0;for(let p=0;p!==a;p++){const g=o[p];u=A[p],h=m[p],v=C[p],w=g.computeGWlambda(),d=h*(u-w-g.eps*v),v+d<g.minForce?d=g.minForce-v:v+d>g.maxForce&&(d=g.maxForce-v),C[p]+=d,x+=d>0?d:-d,g.addToWlambda(d)}if(x*x<r)break}for(let p=0;p!==c;p++){const g=l[p],_=g.velocity,M=g.angularVelocity;g.vlambda.vmul(g.linearFactor,g.vlambda),_.vadd(g.vlambda,_),g.wlambda.vmul(g.angularFactor,g.wlambda),M.vadd(g.wlambda,M)}let b=o.length;const T=1/f;for(;b--;)o[b].multiplier=C[b]*T}return n}}const S_=[],b_=[],w_=[];class E_{constructor(){this.objects=[],this.type=Object}release(){const t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){const e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}}class T_ extends E_{constructor(){super(...arguments),this.type=B}constructObject(){return new B}}const we={sphereSphere:Ft.types.SPHERE,spherePlane:Ft.types.SPHERE|Ft.types.PLANE,boxBox:Ft.types.BOX|Ft.types.BOX,sphereBox:Ft.types.SPHERE|Ft.types.BOX,planeBox:Ft.types.PLANE|Ft.types.BOX,convexConvex:Ft.types.CONVEXPOLYHEDRON,sphereConvex:Ft.types.SPHERE|Ft.types.CONVEXPOLYHEDRON,planeConvex:Ft.types.PLANE|Ft.types.CONVEXPOLYHEDRON,boxConvex:Ft.types.BOX|Ft.types.CONVEXPOLYHEDRON,sphereHeightfield:Ft.types.SPHERE|Ft.types.HEIGHTFIELD,boxHeightfield:Ft.types.BOX|Ft.types.HEIGHTFIELD,convexHeightfield:Ft.types.CONVEXPOLYHEDRON|Ft.types.HEIGHTFIELD,sphereParticle:Ft.types.PARTICLE|Ft.types.SPHERE,planeParticle:Ft.types.PLANE|Ft.types.PARTICLE,boxParticle:Ft.types.BOX|Ft.types.PARTICLE,convexParticle:Ft.types.PARTICLE|Ft.types.CONVEXPOLYHEDRON,cylinderCylinder:Ft.types.CYLINDER,sphereCylinder:Ft.types.SPHERE|Ft.types.CYLINDER,planeCylinder:Ft.types.PLANE|Ft.types.CYLINDER,boxCylinder:Ft.types.BOX|Ft.types.CYLINDER,convexCylinder:Ft.types.CONVEXPOLYHEDRON|Ft.types.CYLINDER,heightfieldCylinder:Ft.types.HEIGHTFIELD|Ft.types.CYLINDER,particleCylinder:Ft.types.PARTICLE|Ft.types.CYLINDER,sphereTrimesh:Ft.types.SPHERE|Ft.types.TRIMESH,planeTrimesh:Ft.types.PLANE|Ft.types.TRIMESH};class A_{get[we.sphereSphere](){return this.sphereSphere}get[we.spherePlane](){return this.spherePlane}get[we.boxBox](){return this.boxBox}get[we.sphereBox](){return this.sphereBox}get[we.planeBox](){return this.planeBox}get[we.convexConvex](){return this.convexConvex}get[we.sphereConvex](){return this.sphereConvex}get[we.planeConvex](){return this.planeConvex}get[we.boxConvex](){return this.boxConvex}get[we.sphereHeightfield](){return this.sphereHeightfield}get[we.boxHeightfield](){return this.boxHeightfield}get[we.convexHeightfield](){return this.convexHeightfield}get[we.sphereParticle](){return this.sphereParticle}get[we.planeParticle](){return this.planeParticle}get[we.boxParticle](){return this.boxParticle}get[we.convexParticle](){return this.convexParticle}get[we.cylinderCylinder](){return this.convexConvex}get[we.sphereCylinder](){return this.sphereConvex}get[we.planeCylinder](){return this.planeConvex}get[we.boxCylinder](){return this.boxConvex}get[we.convexCylinder](){return this.convexConvex}get[we.heightfieldCylinder](){return this.heightfieldCylinder}get[we.particleCylinder](){return this.particleCylinder}get[we.sphereTrimesh](){return this.sphereTrimesh}get[we.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new T_,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,r,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new l_(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;const l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);const c=n.material||t.material,f=i.material||e.material;return c&&f&&c.restitution>=0&&f.restitution>=0&&(a.restitution=c.restitution*f.restitution),a.si=r||n,a.sj=o||i,a}createFrictionEquationsFromContact(t,e){const n=t.bi,i=t.bj,r=t.si,o=t.sj,a=this.world,l=this.currentContactMaterial;let c=l.friction;const f=r.material||n.material,u=o.material||i.material;if(f&&u&&f.friction>=0&&u.friction>=0&&(c=f.friction*u.friction),c>0){const h=c*(a.frictionGravity||a.gravity).length();let d=n.invMass+i.invMass;d>0&&(d=1/d);const x=this.frictionEquationPool,w=x.length?x.pop():new oh(n,i,h*d),v=x.length?x.pop():new oh(n,i,h*d);return w.bi=v.bi=n,w.bj=v.bj=i,w.minForce=v.minForce=-h*d,w.maxForce=v.maxForce=h*d,w.ri.copy(t.ri),w.rj.copy(t.rj),v.ri.copy(t.ri),v.rj.copy(t.rj),t.ni.tangents(w.t,v.t),w.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),v.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),w.enabled=v.enabled=t.enabled,e.push(w,v),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;const n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];Ki.setZero(),As.setZero(),Rs.setZero();const r=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==r?(Ki.vadd(e.ni,Ki),As.vadd(e.ri,As),Rs.vadd(e.rj,Rs)):(Ki.vsub(e.ni,Ki),As.vadd(e.rj,As),Rs.vadd(e.ri,Rs));const o=1/t;As.scale(o,n.ri),Rs.scale(o,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),Ki.normalize(),Ki.tangents(n.t,i.t)}getContacts(t,e,n,i,r,o,a){this.contactPointPool=r,this.frictionEquationPool=a,this.result=i,this.frictionResult=o;const l=P_,c=L_,f=R_,u=C_;for(let h=0,d=t.length;h!==d;h++){const x=t[h],w=e[h];let v=null;x.material&&w.material&&(v=n.getContactMaterial(x.material,w.material)||null);const m=x.type&Ut.KINEMATIC&&w.type&Ut.STATIC||x.type&Ut.STATIC&&w.type&Ut.KINEMATIC||x.type&Ut.KINEMATIC&&w.type&Ut.KINEMATIC;for(let A=0;A<x.shapes.length;A++){x.quaternion.mult(x.shapeOrientations[A],l),x.quaternion.vmult(x.shapeOffsets[A],f),f.vadd(x.position,f);const C=x.shapes[A];for(let b=0;b<w.shapes.length;b++){w.quaternion.mult(w.shapeOrientations[b],c),w.quaternion.vmult(w.shapeOffsets[b],u),u.vadd(w.position,u);const T=w.shapes[b];if(!(C.collisionFilterMask&T.collisionFilterGroup&&T.collisionFilterMask&C.collisionFilterGroup)||f.distanceTo(u)>C.boundingSphereRadius+T.boundingSphereRadius)continue;let p=null;C.material&&T.material&&(p=n.getContactMaterial(C.material,T.material)||null),this.currentContactMaterial=p||v||n.defaultContactMaterial;const g=C.type|T.type,_=this[g];if(_){let M=!1;C.type<T.type?M=_.call(this,C,T,f,u,l,c,x,w,C,T,m):M=_.call(this,T,C,u,f,c,l,w,x,C,T,m),M&&m&&(n.shapeOverlapKeeper.set(C.id,T.id),n.bodyOverlapKeeper.set(x.id,w.id))}}}}}sphereSphere(t,e,n,i,r,o,a,l,c,f,u){if(u)return n.distanceSquared(i)<(t.radius+e.radius)**2;const h=this.createContactEquation(a,l,t,e,c,f);i.vsub(n,h.ni),h.ni.normalize(),h.ri.copy(h.ni),h.rj.copy(h.ni),h.ri.scale(t.radius,h.ri),h.rj.scale(-e.radius,h.rj),h.ri.vadd(n,h.ri),h.ri.vsub(a.position,h.ri),h.rj.vadd(i,h.rj),h.rj.vsub(l.position,h.rj),this.result.push(h),this.createFrictionEquationsFromContact(h,this.frictionResult)}spherePlane(t,e,n,i,r,o,a,l,c,f,u){const h=this.createContactEquation(a,l,t,e,c,f);if(h.ni.set(0,0,1),o.vmult(h.ni,h.ni),h.ni.negate(h.ni),h.ni.normalize(),h.ni.scale(t.radius,h.ri),n.vsub(i,Ao),h.ni.scale(h.ni.dot(Ao),ah),Ao.vsub(ah,h.rj),-Ao.dot(h.ni)<=t.radius){if(u)return!0;const d=h.ri,x=h.rj;d.vadd(n,d),d.vsub(a.position,d),x.vadd(i,x),x.vsub(l.position,x),this.result.push(h),this.createFrictionEquationsFromContact(h,this.frictionResult)}}boxBox(t,e,n,i,r,o,a,l,c,f,u){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,r,o,a,l,t,e,u)}sphereBox(t,e,n,i,r,o,a,l,c,f,u){const h=this.v3pool,d=ix;n.vsub(i,Ro),e.getSideNormals(d,o);const x=t.radius;let w=!1;const v=rx,m=ox,A=ax;let C=null,b=0,T=0,p=0,g=null;for(let S=0,y=d.length;S!==y&&w===!1;S++){const R=tx;R.copy(d[S]);const P=R.length();R.normalize();const U=Ro.dot(R);if(U<P+x&&U>0){const k=ex,G=nx;k.copy(d[(S+1)%3]),G.copy(d[(S+2)%3]);const tt=k.length(),et=G.length();k.normalize(),G.normalize();const J=Ro.dot(k),W=Ro.dot(G);if(J<tt&&J>-tt&&W<et&&W>-et){const q=Math.abs(U-P-x);if((g===null||q<g)&&(g=q,T=J,p=W,C=P,v.copy(R),m.copy(k),A.copy(G),b++,u))return!0}}}if(b){w=!0;const S=this.createContactEquation(a,l,t,e,c,f);v.scale(-x,S.ri),S.ni.copy(v),S.ni.negate(S.ni),v.scale(C,v),m.scale(T,m),v.vadd(m,v),A.scale(p,A),v.vadd(A,S.rj),S.ri.vadd(n,S.ri),S.ri.vsub(a.position,S.ri),S.rj.vadd(i,S.rj),S.rj.vsub(l.position,S.rj),this.result.push(S),this.createFrictionEquationsFromContact(S,this.frictionResult)}let _=h.get();const M=sx;for(let S=0;S!==2&&!w;S++)for(let y=0;y!==2&&!w;y++)for(let R=0;R!==2&&!w;R++)if(_.set(0,0,0),S?_.vadd(d[0],_):_.vsub(d[0],_),y?_.vadd(d[1],_):_.vsub(d[1],_),R?_.vadd(d[2],_):_.vsub(d[2],_),i.vadd(_,M),M.vsub(n,M),M.lengthSquared()<x*x){if(u)return!0;w=!0;const P=this.createContactEquation(a,l,t,e,c,f);P.ri.copy(M),P.ri.normalize(),P.ni.copy(P.ri),P.ri.scale(x,P.ri),P.rj.copy(_),P.ri.vadd(n,P.ri),P.ri.vsub(a.position,P.ri),P.rj.vadd(i,P.rj),P.rj.vsub(l.position,P.rj),this.result.push(P),this.createFrictionEquationsFromContact(P,this.frictionResult)}h.release(_),_=null;const E=h.get(),D=h.get(),F=h.get(),L=h.get(),N=h.get(),I=d.length;for(let S=0;S!==I&&!w;S++)for(let y=0;y!==I&&!w;y++)if(S%3!==y%3){d[y].cross(d[S],E),E.normalize(),d[S].vadd(d[y],D),F.copy(n),F.vsub(D,F),F.vsub(i,F);const R=F.dot(E);E.scale(R,L);let P=0;for(;P===S%3||P===y%3;)P++;N.copy(n),N.vsub(L,N),N.vsub(D,N),N.vsub(i,N);const U=Math.abs(R),k=N.length();if(U<d[P].length()&&k<x){if(u)return!0;w=!0;const G=this.createContactEquation(a,l,t,e,c,f);D.vadd(L,G.rj),G.rj.copy(G.rj),N.negate(G.ni),G.ni.normalize(),G.ri.copy(G.rj),G.ri.vadd(i,G.ri),G.ri.vsub(n,G.ri),G.ri.normalize(),G.ri.scale(x,G.ri),G.ri.vadd(n,G.ri),G.ri.vsub(a.position,G.ri),G.rj.vadd(i,G.rj),G.rj.vsub(l.position,G.rj),this.result.push(G),this.createFrictionEquationsFromContact(G,this.frictionResult)}}h.release(E,D,F,L,N)}planeBox(t,e,n,i,r,o,a,l,c,f,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,r,o,a,l,t,e,u)}convexConvex(t,e,n,i,r,o,a,l,c,f,u,h,d){const x=Sx;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,r,i,o,x,h,d)){const w=[],v=bx;t.clipAgainstHull(n,r,e,i,o,x,-100,100,w);let m=0;for(let A=0;A!==w.length;A++){if(u)return!0;const C=this.createContactEquation(a,l,t,e,c,f),b=C.ri,T=C.rj;x.negate(C.ni),w[A].normal.negate(v),v.scale(w[A].depth,v),w[A].point.vadd(v,b),T.copy(w[A].point),b.vsub(n,b),T.vsub(i,T),b.vadd(n,b),b.vsub(a.position,b),T.vadd(i,T),T.vsub(l.position,T),this.result.push(C),m++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(C,this.frictionResult)}this.enableFrictionReduction&&m&&this.createFrictionFromAverage(m)}}sphereConvex(t,e,n,i,r,o,a,l,c,f,u){const h=this.v3pool;n.vsub(i,lx);const d=e.faceNormals,x=e.faces,w=e.vertices,v=t.radius;let m=!1;for(let A=0;A!==w.length;A++){const C=w[A],b=ux;o.vmult(C,b),i.vadd(b,b);const T=hx;if(b.vsub(n,T),T.lengthSquared()<v*v){if(u)return!0;m=!0;const p=this.createContactEquation(a,l,t,e,c,f);p.ri.copy(T),p.ri.normalize(),p.ni.copy(p.ri),p.ri.scale(v,p.ri),b.vsub(i,p.rj),p.ri.vadd(n,p.ri),p.ri.vsub(a.position,p.ri),p.rj.vadd(i,p.rj),p.rj.vsub(l.position,p.rj),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult);return}}for(let A=0,C=x.length;A!==C&&m===!1;A++){const b=d[A],T=x[A],p=dx;o.vmult(b,p);const g=px;o.vmult(w[T[0]],g),g.vadd(i,g);const _=mx;p.scale(-v,_),n.vadd(_,_);const M=gx;_.vsub(g,M);const E=M.dot(p),D=vx;if(n.vsub(g,D),E<0&&D.dot(p)>0){const F=[];for(let L=0,N=T.length;L!==N;L++){const I=h.get();o.vmult(w[T[L]],I),i.vadd(I,I),F.push(I)}if(Q_(F,p,n)){if(u)return!0;m=!0;const L=this.createContactEquation(a,l,t,e,c,f);p.scale(-v,L.ri),p.negate(L.ni);const N=h.get();p.scale(-E,N);const I=h.get();p.scale(-v,I),n.vsub(i,L.rj),L.rj.vadd(I,L.rj),L.rj.vadd(N,L.rj),L.rj.vadd(i,L.rj),L.rj.vsub(l.position,L.rj),L.ri.vadd(n,L.ri),L.ri.vsub(a.position,L.ri),h.release(N),h.release(I),this.result.push(L),this.createFrictionEquationsFromContact(L,this.frictionResult);for(let S=0,y=F.length;S!==y;S++)h.release(F[S]);return}else for(let L=0;L!==T.length;L++){const N=h.get(),I=h.get();o.vmult(w[T[(L+1)%T.length]],N),o.vmult(w[T[(L+2)%T.length]],I),i.vadd(N,N),i.vadd(I,I);const S=cx;I.vsub(N,S);const y=fx;S.unit(y);const R=h.get(),P=h.get();n.vsub(N,P);const U=P.dot(y);y.scale(U,R),R.vadd(N,R);const k=h.get();if(R.vsub(n,k),U>0&&U*U<S.lengthSquared()&&k.lengthSquared()<v*v){if(u)return!0;const G=this.createContactEquation(a,l,t,e,c,f);R.vsub(i,G.rj),R.vsub(n,G.ni),G.ni.normalize(),G.ni.scale(v,G.ri),G.rj.vadd(i,G.rj),G.rj.vsub(l.position,G.rj),G.ri.vadd(n,G.ri),G.ri.vsub(a.position,G.ri),this.result.push(G),this.createFrictionEquationsFromContact(G,this.frictionResult);for(let tt=0,et=F.length;tt!==et;tt++)h.release(F[tt]);h.release(N),h.release(I),h.release(R),h.release(k),h.release(P);return}h.release(N),h.release(I),h.release(R),h.release(k),h.release(P)}for(let L=0,N=F.length;L!==N;L++)h.release(F[L])}}}planeConvex(t,e,n,i,r,o,a,l,c,f,u){const h=_x,d=xx;d.set(0,0,1),r.vmult(d,d);let x=0;const w=yx;for(let v=0;v!==e.vertices.length;v++)if(h.copy(e.vertices[v]),o.vmult(h,h),i.vadd(h,h),h.vsub(n,w),d.dot(w)<=0){if(u)return!0;const A=this.createContactEquation(a,l,t,e,c,f),C=Mx;d.scale(d.dot(w),C),h.vsub(C,C),C.vsub(n,A.ri),A.ni.copy(d),h.vsub(i,A.rj),A.ri.vadd(n,A.ri),A.ri.vsub(a.position,A.ri),A.rj.vadd(i,A.rj),A.rj.vsub(l.position,A.rj),this.result.push(A),x++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(A,this.frictionResult)}this.enableFrictionReduction&&x&&this.createFrictionFromAverage(x)}boxConvex(t,e,n,i,r,o,a,l,c,f,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,r,o,a,l,t,e,u)}sphereHeightfield(t,e,n,i,r,o,a,l,c,f,u){const h=e.data,d=t.radius,x=e.elementSize,w=Ux,v=Nx;he.pointToLocalFrame(i,o,n,v);let m=Math.floor((v.x-d)/x)-1,A=Math.ceil((v.x+d)/x)+1,C=Math.floor((v.y-d)/x)-1,b=Math.ceil((v.y+d)/x)+1;if(A<0||b<0||m>h.length||C>h[0].length)return;m<0&&(m=0),A<0&&(A=0),C<0&&(C=0),b<0&&(b=0),m>=h.length&&(m=h.length-1),A>=h.length&&(A=h.length-1),b>=h[0].length&&(b=h[0].length-1),C>=h[0].length&&(C=h[0].length-1);const T=[];e.getRectMinMax(m,C,A,b,T);const p=T[0],g=T[1];if(v.z-d>g||v.z+d<p)return;const _=this.result;for(let M=m;M<A;M++)for(let E=C;E<b;E++){const D=_.length;let F=!1;if(e.getConvexTrianglePillar(M,E,!1),he.pointToWorldFrame(i,o,e.pillarOffset,w),n.distanceTo(w)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(F=this.sphereConvex(t,e.pillarConvex,n,w,r,o,a,l,t,e,u)),u&&F||(e.getConvexTrianglePillar(M,E,!0),he.pointToWorldFrame(i,o,e.pillarOffset,w),n.distanceTo(w)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(F=this.sphereConvex(t,e.pillarConvex,n,w,r,o,a,l,t,e,u)),u&&F))return!0;if(_.length-D>2)return}}boxHeightfield(t,e,n,i,r,o,a,l,c,f,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,r,o,a,l,t,e,u)}convexHeightfield(t,e,n,i,r,o,a,l,c,f,u){const h=e.data,d=e.elementSize,x=t.boundingSphereRadius,w=Ix,v=Dx,m=Lx;he.pointToLocalFrame(i,o,n,m);let A=Math.floor((m.x-x)/d)-1,C=Math.ceil((m.x+x)/d)+1,b=Math.floor((m.y-x)/d)-1,T=Math.ceil((m.y+x)/d)+1;if(C<0||T<0||A>h.length||b>h[0].length)return;A<0&&(A=0),C<0&&(C=0),b<0&&(b=0),T<0&&(T=0),A>=h.length&&(A=h.length-1),C>=h.length&&(C=h.length-1),T>=h[0].length&&(T=h[0].length-1),b>=h[0].length&&(b=h[0].length-1);const p=[];e.getRectMinMax(A,b,C,T,p);const g=p[0],_=p[1];if(!(m.z-x>_||m.z+x<g))for(let M=A;M<C;M++)for(let E=b;E<T;E++){let D=!1;if(e.getConvexTrianglePillar(M,E,!1),he.pointToWorldFrame(i,o,e.pillarOffset,w),n.distanceTo(w)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(D=this.convexConvex(t,e.pillarConvex,n,w,r,o,a,l,null,null,u,v,null)),u&&D||(e.getConvexTrianglePillar(M,E,!0),he.pointToWorldFrame(i,o,e.pillarOffset,w),n.distanceTo(w)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(D=this.convexConvex(t,e.pillarConvex,n,w,r,o,a,l,null,null,u,v,null)),u&&D))return!0}}sphereParticle(t,e,n,i,r,o,a,l,c,f,u){const h=Ax;if(h.set(0,0,1),i.vsub(n,h),h.lengthSquared()<=t.radius*t.radius){if(u)return!0;const x=this.createContactEquation(l,a,e,t,c,f);h.normalize(),x.rj.copy(h),x.rj.scale(t.radius,x.rj),x.ni.copy(h),x.ni.negate(x.ni),x.ri.set(0,0,0),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}}planeParticle(t,e,n,i,r,o,a,l,c,f,u){const h=wx;h.set(0,0,1),a.quaternion.vmult(h,h);const d=Ex;if(i.vsub(a.position,d),h.dot(d)<=0){if(u)return!0;const w=this.createContactEquation(l,a,e,t,c,f);w.ni.copy(h),w.ni.negate(w.ni),w.ri.set(0,0,0);const v=Tx;h.scale(h.dot(i),v),i.vsub(v,v),w.rj.copy(v),this.result.push(w),this.createFrictionEquationsFromContact(w,this.frictionResult)}}boxParticle(t,e,n,i,r,o,a,l,c,f,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,r,o,a,l,t,e,u)}convexParticle(t,e,n,i,r,o,a,l,c,f,u){let h=-1;const d=Cx,x=Px;let w=null;const v=Rx;if(v.copy(i),v.vsub(n,v),r.conjugate(lh),lh.vmult(v,v),t.pointIsInside(v)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,r),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(r);for(let m=0,A=t.faces.length;m!==A;m++){const C=[t.worldVertices[t.faces[m][0]]],b=t.worldFaceNormals[m];i.vsub(C[0],ch);const T=-b.dot(ch);if(w===null||Math.abs(T)<Math.abs(w)){if(u)return!0;w=T,h=m,d.copy(b)}}if(h!==-1){const m=this.createContactEquation(l,a,e,t,c,f);d.scale(w,x),x.vadd(i,x),x.vsub(n,x),m.rj.copy(x),d.negate(m.ni),m.ri.set(0,0,0);const A=m.ri,C=m.rj;A.vadd(i,A),A.vsub(l.position,A),C.vadd(n,C),C.vsub(a.position,C),this.result.push(m),this.createFrictionEquationsFromContact(m,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,r,o,a,l,c,f,u){return this.convexHeightfield(e,t,i,n,o,r,l,a,c,f,u)}particleCylinder(t,e,n,i,r,o,a,l,c,f,u){return this.convexParticle(e,t,i,n,o,r,l,a,c,f,u)}sphereTrimesh(t,e,n,i,r,o,a,l,c,f,u){const h=z_,d=k_,x=V_,w=H_,v=G_,m=W_,A=Y_,C=B_,b=F_,T=Z_;he.pointToLocalFrame(i,o,n,v);const p=t.radius;A.lowerBound.set(v.x-p,v.y-p,v.z-p),A.upperBound.set(v.x+p,v.y+p,v.z+p),e.getTrianglesInAABB(A,T);const g=O_,_=t.radius*t.radius;for(let L=0;L<T.length;L++)for(let N=0;N<3;N++)if(e.getVertex(e.indices[T[L]*3+N],g),g.vsub(v,b),b.lengthSquared()<=_){if(C.copy(g),he.pointToWorldFrame(i,o,C,g),g.vsub(n,b),u)return!0;let I=this.createContactEquation(a,l,t,e,c,f);I.ni.copy(b),I.ni.normalize(),I.ri.copy(I.ni),I.ri.scale(t.radius,I.ri),I.ri.vadd(n,I.ri),I.ri.vsub(a.position,I.ri),I.rj.copy(g),I.rj.vsub(l.position,I.rj),this.result.push(I),this.createFrictionEquationsFromContact(I,this.frictionResult)}for(let L=0;L<T.length;L++)for(let N=0;N<3;N++){e.getVertex(e.indices[T[L]*3+N],h),e.getVertex(e.indices[T[L]*3+(N+1)%3],d),d.vsub(h,x),v.vsub(d,m);const I=m.dot(x);v.vsub(h,m);let S=m.dot(x);if(S>0&&I<0&&(v.vsub(h,m),w.copy(x),w.normalize(),S=m.dot(w),w.scale(S,m),m.vadd(h,m),m.distanceTo(v)<t.radius)){if(u)return!0;const R=this.createContactEquation(a,l,t,e,c,f);m.vsub(v,R.ni),R.ni.normalize(),R.ni.scale(t.radius,R.ri),R.ri.vadd(n,R.ri),R.ri.vsub(a.position,R.ri),he.pointToWorldFrame(i,o,m,m),m.vsub(l.position,R.rj),he.vectorToWorldFrame(o,R.ni,R.ni),he.vectorToWorldFrame(o,R.ri,R.ri),this.result.push(R),this.createFrictionEquationsFromContact(R,this.frictionResult)}}const M=X_,E=q_,D=j_,F=U_;for(let L=0,N=T.length;L!==N;L++){e.getTriangleVertices(T[L],M,E,D),e.getNormal(T[L],F),v.vsub(M,m);let I=m.dot(F);if(F.scale(I,m),v.vsub(m,m),I=m.distanceTo(v),ze.pointInTriangle(m,M,E,D)&&I<t.radius){if(u)return!0;let S=this.createContactEquation(a,l,t,e,c,f);m.vsub(v,S.ni),S.ni.normalize(),S.ni.scale(t.radius,S.ri),S.ri.vadd(n,S.ri),S.ri.vsub(a.position,S.ri),he.pointToWorldFrame(i,o,m,m),m.vsub(l.position,S.rj),he.vectorToWorldFrame(o,S.ni,S.ni),he.vectorToWorldFrame(o,S.ri,S.ri),this.result.push(S),this.createFrictionEquationsFromContact(S,this.frictionResult)}}T.length=0}planeTrimesh(t,e,n,i,r,o,a,l,c,f,u){const h=new B,d=I_;d.set(0,0,1),r.vmult(d,d);for(let x=0;x<e.vertices.length/3;x++){e.getVertex(x,h);const w=new B;w.copy(h),he.pointToWorldFrame(i,o,w,h);const v=D_;if(h.vsub(n,v),d.dot(v)<=0){if(u)return!0;const A=this.createContactEquation(a,l,t,e,c,f);A.ni.copy(d);const C=N_;d.scale(v.dot(d),C),h.vsub(C,C),A.ri.copy(C),A.ri.vsub(a.position,A.ri),A.rj.copy(h),A.rj.vsub(l.position,A.rj),this.result.push(A),this.createFrictionEquationsFromContact(A,this.frictionResult)}}}}const Ki=new B,As=new B,Rs=new B,R_=new B,C_=new B,P_=new ke,L_=new ke,I_=new B,D_=new B,N_=new B,U_=new B,F_=new B;new B;const O_=new B,B_=new B,z_=new B,k_=new B,V_=new B,H_=new B,G_=new B,W_=new B,X_=new B,q_=new B,j_=new B,Y_=new Sn,Z_=[],Ao=new B,ah=new B,K_=new B,$_=new B,J_=new B;function Q_(s,t,e){let n=null;const i=s.length;for(let r=0;r!==i;r++){const o=s[r],a=K_;s[(r+1)%i].vsub(o,a);const l=$_;a.cross(t,l);const c=J_;e.vsub(o,c);const f=l.dot(c);if(n===null||f>0&&n===!0||f<=0&&n===!1){n===null&&(n=f>0);continue}else return!1}return!0}const Ro=new B,tx=new B,ex=new B,nx=new B,ix=[new B,new B,new B,new B,new B,new B],sx=new B,rx=new B,ox=new B,ax=new B,lx=new B,cx=new B,fx=new B,hx=new B,ux=new B,dx=new B,px=new B,mx=new B,gx=new B,vx=new B;new B;new B;const _x=new B,xx=new B,yx=new B,Mx=new B,Sx=new B,bx=new B,wx=new B,Ex=new B,Tx=new B,Ax=new B,lh=new ke,Rx=new B;new B;const Cx=new B,ch=new B,Px=new B,Lx=new B,Ix=new B,Dx=[0],Nx=new B,Ux=new B;class fh{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){const n=e;e=t,t=n}return t<<16|e}set(t,e){const n=this.getKey(t,e),i=this.current;let r=0;for(;n>i[r];)r++;if(n!==i[r]){for(let o=i.length-1;o>=r;o--)i[o+1]=i[o];i[r]=n}}tick(){const t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){const n=this.current,i=this.previous,r=n.length,o=i.length;let a=0;for(let l=0;l<r;l++){let c=!1;const f=n[l];for(;f>i[a];)a++;c=f===i[a],c||hh(t,f)}a=0;for(let l=0;l<o;l++){let c=!1;const f=i[l];for(;f>n[a];)a++;c=n[a]===f,c||hh(e,f)}}}function hh(s,t){s.push((t&4294901760)>>16,t&65535)}const Ya=(s,t)=>s<t?`${s}-${t}`:`${t}-${s}`;class Fx{constructor(){this.data={keys:[]}}get(t,e){const n=Ya(t,e);return this.data[n]}set(t,e,n){const i=Ya(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){const n=Ya(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){const t=this.data,e=t.keys;for(;e.length>0;){const n=e.pop();delete t[n]}}}class Ox extends mu{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new B,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new B,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new Gv,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new M_,this.constraints=[],this.narrowphase=new A_(this),this.collisionMatrix=new Kf,this.collisionMatrixPrevious=new Kf,this.bodyOverlapKeeper=new fh,this.shapeOverlapKeeper=new fh,this.contactmaterials=[],this.contactMaterialTable=new Fx,this.defaultMaterial=new ta("default"),this.defaultContactMaterial=new Qo(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){const t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){const e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof Ho?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=ze.ALL,n.from=t,n.to=e,n.callback=i,Za.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=ze.ANY,n.from=t,n.to=e,n.result=i,Za.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=ze.CLOSEST,n.from=t,n.to=e,n.result=i,Za.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof Ut&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;const e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let r=0;r!==n.length;r++)n[r].index=r;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){const e=this.bodies;for(let n=0;n<e.length;n++){const i=e[n].shapes;for(let r=0;r<i.length;r++){const o=i[r];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){const e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);const n=Ge.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{const i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;const i=Ge.now();let r=0;for(;this.accumulator>=t&&r<n&&(this.internalStep(t),this.accumulator-=t,r++,!(Ge.now()-i>t*1e3)););this.accumulator=this.accumulator%t;const o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){const l=this.bodies[a];l.previousPosition.lerp(l.position,o,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,o,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;const e=this.contacts,n=Hx,i=Gx,r=this.bodies.length,o=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,f=this.profile,u=Ut.DYNAMIC;let h=-1/0;const d=this.constraints,x=Vx;l.length();const w=l.x,v=l.y,m=l.z;let A=0;for(c&&(h=Ge.now()),A=0;A!==r;A++){const L=o[A];if(L.type===u){const N=L.force,I=L.mass;N.x+=I*w,N.y+=I*v,N.z+=I*m}}for(let L=0,N=this.subsystems.length;L!==N;L++)this.subsystems[L].update();c&&(h=Ge.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),c&&(f.broadphase=Ge.now()-h);let C=d.length;for(A=0;A!==C;A++){const L=d[A];if(!L.collideConnected)for(let N=n.length-1;N>=0;N-=1)(L.bodyA===n[N]&&L.bodyB===i[N]||L.bodyB===n[N]&&L.bodyA===i[N])&&(n.splice(N,1),i.splice(N,1))}this.collisionMatrixTick(),c&&(h=Ge.now());const b=kx,T=e.length;for(A=0;A!==T;A++)b.push(e[A]);e.length=0;const p=this.frictionEquations.length;for(A=0;A!==p;A++)x.push(this.frictionEquations[A]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,b,this.frictionEquations,x),c&&(f.narrowphase=Ge.now()-h),c&&(h=Ge.now()),A=0;A<this.frictionEquations.length;A++)a.addEquation(this.frictionEquations[A]);const g=e.length;for(let L=0;L!==g;L++){const N=e[L],I=N.bi,S=N.bj,y=N.si,R=N.sj;let P;if(I.material&&S.material?P=this.getContactMaterial(I.material,S.material)||this.defaultContactMaterial:P=this.defaultContactMaterial,P.friction,I.material&&S.material&&(I.material.friction>=0&&S.material.friction>=0&&I.material.friction*S.material.friction,I.material.restitution>=0&&S.material.restitution>=0&&(N.restitution=I.material.restitution*S.material.restitution)),a.addEquation(N),I.allowSleep&&I.type===Ut.DYNAMIC&&I.sleepState===Ut.SLEEPING&&S.sleepState===Ut.AWAKE&&S.type!==Ut.STATIC){const U=S.velocity.lengthSquared()+S.angularVelocity.lengthSquared(),k=S.sleepSpeedLimit**2;U>=k*2&&(I.wakeUpAfterNarrowphase=!0)}if(S.allowSleep&&S.type===Ut.DYNAMIC&&S.sleepState===Ut.SLEEPING&&I.sleepState===Ut.AWAKE&&I.type!==Ut.STATIC){const U=I.velocity.lengthSquared()+I.angularVelocity.lengthSquared(),k=I.sleepSpeedLimit**2;U>=k*2&&(S.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(I,S,!0),this.collisionMatrixPrevious.get(I,S)||(fr.body=S,fr.contact=N,I.dispatchEvent(fr),fr.body=I,S.dispatchEvent(fr)),this.bodyOverlapKeeper.set(I.id,S.id),this.shapeOverlapKeeper.set(y.id,R.id)}for(this.emitContactEvents(),c&&(f.makeContactConstraints=Ge.now()-h,h=Ge.now()),A=0;A!==r;A++){const L=o[A];L.wakeUpAfterNarrowphase&&(L.wakeUp(),L.wakeUpAfterNarrowphase=!1)}for(C=d.length,A=0;A!==C;A++){const L=d[A];L.update();for(let N=0,I=L.equations.length;N!==I;N++){const S=L.equations[N];a.addEquation(S)}}a.solve(t,this),c&&(f.solve=Ge.now()-h),a.removeAllEquations();const _=Math.pow;for(A=0;A!==r;A++){const L=o[A];if(L.type&u){const N=_(1-L.linearDamping,t),I=L.velocity;I.scale(N,I);const S=L.angularVelocity;if(S){const y=_(1-L.angularDamping,t);S.scale(y,S)}}}this.dispatchEvent(zx),c&&(h=Ge.now());const E=this.stepnumber%(this.quatNormalizeSkip+1)===0,D=this.quatNormalizeFast;for(A=0;A!==r;A++)o[A].integrate(t,E,D);this.clearForces(),this.broadphase.dirty=!0,c&&(f.integrate=Ge.now()-h),this.stepnumber+=1,this.dispatchEvent(Bx);let F=!0;if(this.allowSleep)for(F=!1,A=0;A!==r;A++){const L=o[A];L.sleepTick(this.time),L.sleepState!==Ut.SLEEPING&&(F=!0)}this.hasActiveBodies=F}emitContactEvents(){const t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(fi,hi),t){for(let r=0,o=fi.length;r<o;r+=2)hr.bodyA=this.getBodyById(fi[r]),hr.bodyB=this.getBodyById(fi[r+1]),this.dispatchEvent(hr);hr.bodyA=hr.bodyB=null}if(e){for(let r=0,o=hi.length;r<o;r+=2)ur.bodyA=this.getBodyById(hi[r]),ur.bodyB=this.getBodyById(hi[r+1]),this.dispatchEvent(ur);ur.bodyA=ur.bodyB=null}fi.length=hi.length=0;const n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(fi,hi),n){for(let r=0,o=fi.length;r<o;r+=2){const a=this.getShapeById(fi[r]),l=this.getShapeById(fi[r+1]);ui.shapeA=a,ui.shapeB=l,a&&(ui.bodyA=a.body),l&&(ui.bodyB=l.body),this.dispatchEvent(ui)}ui.bodyA=ui.bodyB=ui.shapeA=ui.shapeB=null}if(i){for(let r=0,o=hi.length;r<o;r+=2){const a=this.getShapeById(hi[r]),l=this.getShapeById(hi[r+1]);di.shapeA=a,di.shapeB=l,a&&(di.bodyA=a.body),l&&(di.bodyB=l.body),this.dispatchEvent(di)}di.bodyA=di.bodyB=di.shapeA=di.shapeB=null}}clearForces(){const t=this.bodies,e=t.length;for(let n=0;n!==e;n++){const i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}}new Sn;const Za=new ze,Ge=globalThis.performance||{};if(!Ge.now){let s=Date.now();Ge.timing&&Ge.timing.navigationStart&&(s=Ge.timing.navigationStart),Ge.now=()=>Date.now()-s}new B;const Bx={type:"postStep"},zx={type:"preStep"},fr={type:Ut.COLLIDE_EVENT_NAME,body:null,contact:null},kx=[],Vx=[],Hx=[],Gx=[],fi=[],hi=[],hr={type:"beginContact",bodyA:null,bodyB:null},ur={type:"endContact",bodyA:null,bodyB:null},ui={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},di={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};function Wx(s){const t=ru(s),{box:e,card:n,add:i,blob:r}=t,o=cs("tile");o.repeat.set(12,12),Ue(s,new sn(38,40,1,96),new We({map:o}),0,-.49,0).receiveShadow=!0;const a=Ue(s,new ti(900,900),"#38c3c6",0,-1,0,!1);a.rotation.x=-Z/2;for(let p=0;p<70;p++){const g=p*.57,_=54+lt()*128,M=lt()*18+4;r(_*Tt(g),-4,_*Mt(g),13,M,13,"#f9d991"),r(_*Tt(g),-3,_*Mt(g),12.8,M,12.8,"#85c963")}for(let p=0;p<15;p++){const g=p*2.399,_=39+lt()*3,M=_*Tt(g),E=_*Mt(g);r(M,-.31,E,3,1.3,3,"#ffe3a7"),t.pole(new ht(M,.1,E),new ht(M+1,6,E),.235,"#a86737");for(let D=0;D<8;D++){const F=D*Z/4;i(new Cn(1,12,7),D%2?"#6ac648":"#27965a",M+1+1.6*Tt(F),5.66,E+1.6*Mt(F),2.35,.27,.65,-F,0,-.26)}for(let D of[-1,1])r(M+1+D*.4,5.5,E,.4,.49,.41,"#9a512e")}for(let p=0;p<64;p++){let g=p*Z/32;e(36*Tt(g),.16,36*Mt(g),3.37,.28,.81,p%2?"#ffad37":"#fff7e6",Z/2-g)}for(let p of[-1,1])e(16*p,4,-21,.22,8,.22,"#506380"),n(16*p,6.31,-20.9,4,3,Me("BOOM!",512,256,"#fffde8","#ef7042"));for(let p of[6,15,23,31])i(new Gr(p-.17,p,96),"#f8ac3b",0,.029,0,1,1,1,0,-Z/2);t.finish();const l=new Ox({gravity:new B(0,-18,0),allowSleep:!0});l.broadphase=new Us(l),l.solver.iterations=6,l.defaultContactMaterial.friction=.57,l.defaultContactMaterial.restitution=.22;let c=new Ut({mass:0,shape:new x_});c.quaternion.setFromEuler(-Z/2,0,0),l.addBody(c);const f=[],u=[],h=[],d=new Jo(1,1,1,2,.055),x=["#ffb337","#ff7d54","#4bbabc","#ffd987","#ffebe0"];function w(p,g,_,M,E,D,F,L){const N=Ue(s,d,F,p,g,_);N.scale.set(M,E,D);const I=new wi().setFromCenterAndSize(N.position,N.scale),S=new Ut({mass:0,shape:new Fr(new B(M*.5,E*.5,D*.5))});S.position.copy(N.position),l.addBody(S),f.push({o:N,aabb:I,house:L,c:F,body:S,start:N.position.clone(),broken:!1})}function v(p,g,_,M,E){const D=h.length;h.push({x:p,z:g,w:_,n:M});for(let F=0;F<M;F++)for(let L=0;L<_;L++)L>0&&L<_-1&&(F<2&&Math.abs(L-(_-1)/2)<1||F%3===2&&L%2)||w(p+(L-(_-1)/2)*1.48,.61+F*1.22,g,1.431,1.187,2.37,F%3===0?"#fff0cd":L%2?E:"#ffb146",D);for(let F=0;F<2;F++)w(p,1.22*M+.24+F*.49,g,1.48*_+.76-F,.459,3.17-F*.49,F?"#195b7d":"#30aeaf",D);for(let F of[-1,1])w(p+F*.72*(_-1),1.22*M+1.62,g,1.14,1.29,1.33,"#ff6c49",D)}v(0,0,7,6,"#ff8653"),v(-12,-6,5,8,"#ff7183"),v(12,-6,5,8,"#54c7db"),v(0,-15,7,9,"#83d18b");for(let p of[-1,1]){for(let g=0;g<3;g++)for(let _=0;_<3-g;_++)w(p*(7+_*1.37+g*.69),.66+g*1.32,8,1.31,1.3,1.3,me(x),-1);for(let g=0;g<5;g++)w(p*18,.85+1.7*g,8,2.4,1.68,2.4,me(x),-1)}function m(p,g,_){if(p.broken)return;p.broken=!0,p.o.visible=!1,l.removeBody(p.body);const M=_?2:1;for(let E=0;E<M;E++){const D=p.o.scale.clone();D.x/=M;let F=Ue(s,d,p.c,0,0,0);F.scale.copy(D),F.position.copy(p.start),F.position.x+=(E-(M-1)/2)*D.x;const L=new Ut({mass:Math.max(.8,D.x*D.y*D.z),shape:new Fr(new B(D.x/2,D.y/2,D.z/2)),sleepTimeLimit:.6,sleepSpeedLimit:.6});L.position.copy(F.position);let N=F.position.clone().sub(g),I=17/(1+N.length()*.38);N.normalize().multiplyScalar(I),L.velocity.set(N.x+lt()*5-2.5,Math.max(0,N.y)+I*.56,N.z+lt()*5-2.5),L.angularVelocity.set(lt()*6-3,lt()*6-3,lt()*6-3),l.addBody(L),u.push({body:L,o:F})}}function A(p){for(let g of f)!g.broken&&g.aabb.distanceToPoint(p)<3.75&&m(g,p,!0);for(let g=0;g<h.length;g++){let _=f.filter(E=>E.house===g),M=_.filter(E=>E.broken);if(M.length>=_.length*.23||M.filter(E=>E.start.y<2.45).length>=h[g].w-1)for(let E of _)m(E,p,!1);else if(M.length){let E=_.filter(D=>!D.broken&&D.start.y<1);for(let D of _.filter(F=>!F.broken&&F.start.y>1))E.some(F=>D.start.y>F.start.y&&D.aabb.min.y-F.aabb.max.y<.14&&F.aabb.max.x+.12>D.aabb.min.x&&F.aabb.min.x-.12<D.aabb.max.x)?E.push(D):m(D,p,!1)}}for(let g of f)!g.broken&&g.house===-1&&g.start.y>1&&f.some(_=>_.broken&&_.house===-1&&Math.abs(g.start.x-_.start.x)<1&&_.start.y<g.start.y)&&m(g,p,!1);for(let{o:g,body:_}of u)if(g.position.distanceTo(p)<6){let M=g.position.clone().sub(p).normalize().multiplyScalar(4);_.wakeUp(),_.velocity.x+=M.x,_.velocity.z+=M.z,_.velocity.y+=3}}function C(){for(let{body:p,o:g}of u)l.removeBody(p),s.remove(g);u.length=0}function b(){C();for(let p of f)p.broken&&l.addBody(p.body),p.broken=!1,p.o.visible=!0}function T(p){if(u.length){l.step(1/60,p,5);for(let{body:g,o:_}of u)_.position.copy(g.position),_.quaternion.copy(g.quaternion)}}return{explode:A,reset:b,update:T,blocks:f,obstacles:()=>f.filter(p=>!p.broken).map(p=>p.aabb)}}let _n;function Xx(s,t){if(t)try{let i=function(r,o,a,l,c,f=0){const u=_n.createOscillator(),h=_n.createGain();let d=n+f;u.type=c,u.frequency.setValueAtTime(r,d),u.frequency.exponentialRampToValueAtTime(o,d+a),u.connect(h),h.connect(_n.destination),h.gain.setValueAtTime(l*.7,d),h.gain.exponentialRampToValueAtTime(1e-4,d+a),u.start(d),u.stop(d+a+.03)};var e=i;_n??=new AudioContext,_n.state==="suspended"&&_n.resume();const n=_n.currentTime;if(s==="jump"&&i(275,750,.24,.12,"sine"),s==="move"&&(i(527,525,.26,.09,"sine"),i(789,794,.38,.08,"sine",.1)),s==="fire"&&i(657,71,.36,.13,"triangle"),s==="burst"){i(117,25,.65,.32,"triangle");const r=_n.sampleRate*.73,o=_n.createBuffer(1,r,_n.sampleRate),a=o.getChannelData(0);for(let f=0;f<r;f++)a[f]=(Math.random()-.5)*.7*Math.pow(1-f/r,4);const l=_n.createBufferSource(),c=_n.createBiquadFilter();c.frequency.setValueAtTime(1700,n),c.frequency.exponentialRampToValueAtTime(96,n+.59),l.buffer=o,l.connect(c),c.connect(_n.destination),l.start()}}catch{}}function qx(s){const t=[],e=[],n=new Cn(1,10,7),i=new Vi,r=new sn(.15,.14,.79,14),o=new rc(.173,.32,14),a=["#ff6235","#ffad34","#fff596","#fffbe5"],l=["#fff7ea","#ffe4c8","#ddd6d9"],c={},f=[];let u=new rp(16749591,0,16);s.add(u);function h(m,A,C,b,T,p=0,g=!1){const _=g?i:n;c[C]||(c[C]=new Ze({color:C}));let M=f.pop()||new ln(_,c[C]);M.geometry=_,M.material=c[C],s.add(M),M.position.copy(m),M.scale.setScalar(b),e.push({o:M,v:A,w:b,life:T,left:T,fall:p,chip:g})}function d(m,A){let C=new dn;s.add(C),C.position.copy(m),Ue(C,r,"#ffab36",0,0,0),Ue(C,o,"#fa4131",0,.54,0),Ue(C,n,"#fff863",0,-.48,0).scale.set(.14,.4,.14);for(let b of[-1,1])Ue(C,i,"#dd4230",b*.16,-.26,0).scale.set(.15,.25,.07);t.push({o:C,v:A.clone().multiplyScalar(44),time:0})}function x(m){u.position.copy(m),u.position.y+=1,u.intensity=60;for(let A=0;A<84;A++){const C=new ht(lt()-.5,lt()-.24,lt()-.5).normalize().multiplyScalar(3+lt()*12);h(m,C,me(A<51?a:["#61f9e6","#ffc83b","#ff7895","#fff3b0"]),.05+lt()*.22,.47+lt()*.65,17,A>50)}for(let A=0;A<25;A++)h(m,new ht(lt()-.5,lt()-.1,lt()-.5).multiplyScalar(6),me(A<12?a:l),.67+lt()*.68,A<12?.39:1.27,-.57)}function w(m,A,C){u.intensity*=Math.exp(-12*m);for(let b=t.length-1;b>=0;b--){const T=t[b],p=T.o.position;T.v.y-=3*m,T.time+=m;const g=T.v.clone().normalize(),_=m*T.v.length();T.o.quaternion.setFromUnitVectors(new ht(0,1,0),g);const M=A(p,g,_+.28);if(M||T.time>2.7){let E=M||p;x(E),C(E),s.remove(T.o),t.splice(b,1)}else p.addScaledVector(g,_),h(p,new ht(0,.6,0),me(l),.26+lt()*.17,.57),h(p,new ht(0,0,0),me(a),.18,.24)}for(let b=e.length-1;b>=0;b--){let T=e[b];if(T.left-=m,T.left<=0){s.remove(T.o),f.push(T.o),e.splice(b,1);continue}T.v.y-=T.fall*m,T.o.position.addScaledVector(T.v,m),T.o.position.y<.12&&(T.o.position.y=.12,T.v.y*=-.39),T.o.rotation.x+=m*6,T.o.rotation.z+=m*5,T.o.scale.setScalar(T.w*Math.sin(Math.PI*Math.pow(T.left/T.life,1.7)))}}function v(){for(let m of[...t,...e])s.remove(m.o);t.length=e.length=0,u.intensity=0}return{launch:d,update:w,clear:v,puff:h}}function jx(s){const t=document.querySelector("#atlas"),e=t.querySelector("canvas"),n=document.querySelector("#radar canvas"),i=n.getContext("2d"),r=document.createElement("canvas");r.width=3520,r.height=4160;const o=r.getContext("2d");o.scale(2,2),o.translate(1120,1170);function a(b,T,p){o.beginPath(),b.forEach(([g,_],M)=>M?o.lineTo(g,_):o.moveTo(g,_)),p?(o.strokeStyle=T,o.lineWidth=p,o.stroke()):(o.closePath(),o.fillStyle=T,o.fill())}o.fillStyle="#cfe8b7",o.fillRect(-1120,-1170,1760,2080),a(qr,"#a5d98f");for(let b of Dr)a(b,"#62cad6");for(let[b,T,p,g]of mc)Ae(o,b,T,p,g,"#8dce75");o.lineCap="round",o.lineJoin="round";for(let[b,...T]of[...Ko,...gc])a(T,"#fffce4",b);o.fillStyle="#fffce4",o.fillRect(62,-19,28,38),o.fillRect(226,-12,27,24),o.fillRect(413,-22,46,44),o.fillRect(462,-265,12,531),Ae(o,266,-331,17.7,17.7,"#fffce4"),Ae(o,266,-331,7,7,"#6cbb71");for(let b of[116,155,195])for(let T of[-1,1])o.fillStyle="#77ba62",o.fillRect(b-16,5.39*T-3.5,32,7);for(let b of[304,370])o.fillStyle="#88cc6b",o.fillRect(b-27,-15,54,30);o.fillStyle="#ffaf75",o.fillRect(337,-4,4,8),a(Array.from({length:88},(b,T)=>[Rn(T+87),T+87]),"#fff4da",13);for(const[b,T]of _c)Ae(o,b,T,5.5,5.5,"#f2dfb8");o.fillStyle="#f2dfb8",o.fillRect(-184,153.5,31,9),o.fillRect(-54,-21,37,42);for(let[b,T,p,g,,_]of[...js,...fu])o.fillStyle=_?"#91aba0":"#8bb0a0",o.fillRect(b-p/2,T-g/2+2,p,g),o.fillStyle=_?"#ffddad":"#fff1ce",o.fillRect(b-p/2,T-g/2,p,g);o.fillStyle="#ffc280",o.fillRect(0,-18,36,36),Ae(o,53,45,30,30,"#ffdfb4"),Ae(o,149,-413,50,50,"#fff6d8");for(let[b,T,p,g]of Ys)o.fillStyle="#e9946c",o.fillRect(b-p/2,T-g/2,p,g),o.fillStyle="#59a28f",o.fillRect(b-p/2+4,T-g/2+4,p-8,g-8);o.fillStyle="#3a8574",o.textAlign="center",o.font="bold 30px sans-serif";for(const[b,T,p]of[["北区",-491,-996],["南区",-215,765],["小蠡湖",-119,71],["东门",516,8],["长广溪",-842,212],["体育中心",277,-412]])o.fillText(b,T,p);Ae(o,436,0,15,16,"#bfd1cc"),Ae(o,436,0,5,10,"#ff9693"),o.fillStyle="#48bdd2",o.fillRect(231,-8,16,16),o.fillStyle="#8d583c",o.fillRect(236,-3,6,6);for(let[b,T,p,g]of Xr)for(let _ of[0,9])o.fillStyle=_?"#61bc84":"#ef9883",o.beginPath(),o.roundRect(b-p+_,T-g+_,2*(p-_),2*(g-_),p-_),o.fill();const l=document.querySelector("#lookup"),c=document.querySelector("#spots"),f=document.querySelector("#districts"),u=[],h=["常用","院楼","北区","南区","生活","全校"];let d=0;const x=h.map((b,T)=>{const p=document.createElement("button");return p.textContent=b,p.onclick=()=>{d=T,l.value="",v()},f.append(p),p}),w=[11,22,24,25,26];De.forEach(([b,T,p,g,_,M],E)=>{const D=M?String(M).padStart(2,"0"):E===Bs?"岛":"·";function F(S,y){const R=document.createElement("button");return S.append(R),R.innerHTML=y,R.title=[b,Xf(M),_].filter(Boolean).join(" · "),R.setAttribute("aria-label",b),R.onclick=()=>s(E),R}const L=E===Bs?null:F(t,D),N=F(c,"<i>"+D+"</i><span>"+b+"</span>");if(L){const S=()=>L.classList.add("hot"),y=()=>L.classList.remove("hot");N.onmouseenter=N.onfocus=S,N.onmouseleave=N.onblur=y}const I=[E<20||E===21||E===22||E===Bs,!!M&&/院|系$|中心$|馆$|楼$|工程|科学/.test(b),p<-325,p>190,/苑$|园$|食堂|超市|球场|公寓|宾馆|医院/.test(b)||E===7||E===21||w.includes(E),!0];u.push({marker:L,entry:N,x:T,z:p,tags:I})});function v(){const b=uu(l.value),T=[];x.forEach((M,E)=>M.classList.toggle("active",E===d&&!b));let p=0,g=0;for(const[M,{marker:E,entry:D,x:F,z:L,tags:N}]of u.entries()){if(D.hidden=b?!du(De[M],b):!N[d],D.hidden||(p++,g=De[M][5]),!E)continue;E.classList.remove("hot");const I=(F+1120)/1760,S=(L+1170)/2080;if(E.style.left=100*I+"%",E.style.top=100*S+"%",E.hidden=D.hidden,E.hidden)continue;const y=T.every(([R,P])=>Math.hypot(I-R,(S-P)*1.18)>(t.clientWidth<335?.071:.054));E.classList.toggle("dot",!y||!De[M][5]),y&&De[M][5]&&T.push([I,S])}c.scrollTop=0;const _=g===45?"原理学院 · 光电、数学与数据科学":Xf(g);document.querySelector("#matches").textContent=p?p===1&&_?_:p+" 个地点 · 数字查校图，楼号加“号楼”":"未找到地点，试试简称"}l.oninput=v,l.onkeydown=b=>{b.key==="Enter"&&!b.isComposing&&u.find(T=>!T.entry.hidden)?.entry.click()},v();function m(b,T,p,g,_){b.save(),b.translate(T,p),b.rotate(-g),b.scale(_,_),b.lineWidth=2,b.lineJoin="round",b.beginPath(),b.moveTo(0,13),b.lineTo(-9,-10),b.lineTo(0,-6),b.lineTo(9,-10),b.closePath(),b.fillStyle="#f26a31",b.strokeStyle="#fff",b.stroke(),b.fill(),b.restore()}function A(b,T,p){const g=e.getContext("2d");l.value="",d=0,v(),g.drawImage(r,0,0,1320,1560),g.fillStyle="#206c66",g.font="bold 30px Arial",g.fillText("↑ N",46,66),p||m(g,(b.x+1120)*.75,(b.z+1170)*.75,T,2.68)}function C(b,T,p){if(i.fillStyle="#65cddf",i.fillRect(0,0,320,320),p){Ae(i,160-b.x*3,160-b.z*3,114,114,"#fff3ce");for(let[g,_]of[[0,0],[-12,-6],[12,-6],[0,-15]])i.fillStyle="#ef936b",i.fillRect(147+(g-b.x)*3,155+(_-b.z)*3,26,10)}else{i.drawImage(r,(b.x+1120)*2-108,(b.z+1170)*2-108,216,216,0,0,320,320);for(let[,g,_]of De.slice(0,-1)){let M=160+(g-b.x)*320/108,E=160+(_-b.z)*320/108;Math.hypot(M-160,E-160)>25&&(Ae(i,M,E,10,10,"#fff"),Ae(i,M,E,7,7,"#158880"))}}i.beginPath(),i.moveTo(160,160),i.arc(160,160,85,Z*.5-T-.6,Z*.5-T+.6),i.fillStyle="#067a9844",i.fill(),m(i,160,160,T,2)}return{large:A,small:C}}const qt=s=>document.querySelector(s),wu={switch:"M3 8l9-5 9 5v9l-9 5-9-5z M3 8l9 5 9-5M12 13v9M7.5 5.5l9 5",reset:"M3 11a9 9 0 1 1 2 7M3 4v7h7",photo:"M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0",cog:"M4 6h9m4 0h3M4 12h3m4 0h9M4 18h10m4 0h2 M17 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0M11 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0M18 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0",jump:"M4 12l8-8 8 8M12 4v15M5 21h14"},Eu=s=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="'+wu[s]+'"/></svg>';for(const s in wu)qt("#"+s).innerHTML=Eu(s);let Ne={quality:innerWidth<800?0:1,sound:!0,dusk:0,shake:!0,sensitivity:100,touch:matchMedia("(pointer: coarse)").matches};try{Object.assign(Ne,JSON.parse(localStorage.jnuSpring||"{}"))}catch{}const Sc=()=>{try{localStorage.jnuSpring=JSON.stringify(Ne)}catch{}};let Vn=new g0,oe=new un(54,1,.264,820),ei;try{ei=new Xg({antialias:!0,powerPreference:"high-performance"})}catch(s){throw qt("#loading p").textContent="请使用支持 WebGL 2 的浏览器并开启硬件加速",s}const Si=ei.domElement;qt("#game").append(Si);ei.shadowMap.enabled=!0;ei.shadowMap.type=_h;Vn.background=new te("#9ad9ff");Vn.fog=new nc(11658233,.0046);const xe=new ap(16773327,2.25),Uo=new ip(16775679,16769003,1.97);Vn.add(xe,xe.target,Uo);xe.castShadow=!0;xe.shadow.normalBias=.038;xe.shadow.bias=-25e-5;Object.assign(xe.shadow.camera,{left:-68,right:68,top:68,bottom:-68,near:.5,far:290});xe.shadow.camera.updateProjectionMatrix();const bc=new dn,wc=new dn;Vn.add(bc,wc);const Hl=Zg(Vn),Qs=gv(bc),Or=Wx(wc),tn=vv(Vn),Ec=qx(Vn);!ei.extensions.has("EXT_color_buffer_float")&&!ei.extensions.has("EXT_color_buffer_half_float")&&(Qs.mirror.getRenderTarget().texture.type=zn);const Tu=jx(sa),Jt=tn.root.position,mi=new ht,Yn=new Set,Oi=new wt,Co=new Lh,Cs=new ht,Gl=new ht(0,1,0);let ue=!1,Zr=Qs.blocks,Le=0,rs=-.06,is=7,Mr=0,vi=!0,zs=0,Br=0,Di=0,os=0,On="",ss=!1,qn=0,Au=0,Go=0,uh=-1,zr=null,Qe=null,dh,Is=1,Fo=!1,ea=!1;const na=s=>Xx(s,Ne.sound);function Tc(s){qt("#toast").textContent=s,qt("#toast").classList.add("show"),clearTimeout(dh),dh=setTimeout(()=>qt("#toast").classList.remove("show"),2e3)}const bi=[["自由取景"],["东门题名石",[477,3.18,0],[436,3.65,0],33],["鼎前望塔",[261,2.05,0],[239,4.45,0],28],["小蠡湖西岸",[-164,4.9,154],[2,27,37],31],["中轴鸟瞰",[350,330,292],[233,1,0],38],["馆前花径",[136,2.73,0],[68,20.88,0],48]];bi.push(["曲水桥侧影",[-103,4.25,163],[0,10,124],36],["桥上望塔",[Rn(133),9.7,133],[19,29,4],49],["一教南庭",[146,3.55,-34],[162,11,-94],44],["二教正门",[179,3.1,341],[158,10.8,285],48],["教学区鸟瞰",[-200,292,152],[80,0,68],49]);bi.push(["钱伟长楼西门",[48,4.01,-268],[110,9,-267],43],["钱伟长楼内庭",[178,3.46,-253],[124,7.54,-270],44],["黄山路上空",[21,176,-138],[170,1,-314],46],["体育中心全景",[35,257,-253],[202,0,-514],44],["北区公寓",[-435,245,-544],[-373,1,-841],47],["南区水岸",[154,228,710],[-150,0,529],48],["湖西学区",[-62,223,55],[-371,0,232],47]);const Bn=bi.length;bi.push(["奶蛙合影"]);let Ee=0,ph=0;function Ru(s){ia(),Ee===Bn&&(tn.root.rotation.y=ph),s===Bn&&(ph=tn.root.rotation.y,tn.root.rotation.y=Le+Z,mi.set(0,0,0)),Ee=s,tn.root.visible=tn.shadow.visible=s===0||s===Bn,qt("#pose").hidden=!!s&&s!==Bn,qt("#views").value=String(s),Ac()}bi.forEach(([s],t)=>qt("#views").add(new Option(s,t)));qt("#views").onchange=s=>Ru(Number(s.target.value));function Ac(){oe.aspect=innerWidth/innerHeight,oe.fov=oe.aspect<.85?68:54,Ee===Bn?oe.fov=oe.aspect<.75?Math.max(59,Math.atan(.26/oe.aspect)*360/Z):47:Ee&&(oe.fov=Math.min(91,bi[Ee][3]*Math.max(1,Math.sqrt(1.42/oe.aspect)))),Ee===4&&oe.aspect<1.42&&(oe.fov=Math.min(88,Math.atan(.57/oe.aspect)*360/Z));const s=Ee&&Ee!==Bn&&bi[Ee][1][1]>80;oe.near=s?24:.264,oe.far=s?1200:820;const t=s?318:68;Object.assign(xe.shadow.camera,{left:-t,right:t,top:t,bottom:-t,far:s?1210:290}),xe.shadow.normalBias=s?.16:.038,xe.shadow.camera.updateProjectionMatrix(),oe.updateProjectionMatrix(),ei.setPixelRatio(Math.min(devicePixelRatio,[.83,1.25,2][Ne.quality],Math.sqrt([11e5,21e5,42e5][Ne.quality]/(innerWidth*innerHeight)))),ei.setSize(innerWidth,innerHeight,!1)}function Cu(s){Ne.quality=s,Ac(),xe.castShadow=s>0,Vn.fog.density=[.00222,.00144,.00123][s],xe.shadow.mapSize.setScalar(s===2?3072:1536),xe.shadow.map&&(xe.shadow.map.dispose(),xe.shadow.map=null),qt(".choices").querySelectorAll("button").forEach((t,e)=>t.classList.toggle("selected",s===e)),qt("#detail").textContent=["降低分辨率，保留接触阴影与水面波纹","柔和动态阴影，开启湖面实时倒影","高分辨率渲染，精细阴影与实时倒影"][s],Sc()}window.addEventListener("resize",Ac);qt(".choices").querySelectorAll("button").forEach((s,t)=>s.onclick=()=>Cu(t));Cu(Ne.quality);const Sr=new ht;function Pu(s){Ne.dusk=s,qt("#sunlight").value=String(s),Sr.set(...s?[-124,48,-46]:[63,96,50]),xe.color.set(s?16757353:16773845),xe.intensity=s?2.72:2.52,Uo.color.set(s?12372735:14807807),Uo.groundColor.set(s?16757649:16770509),Uo.intensity=s?1.49:1.82,Vn.fog.color.set(s?15180955:11658233),Sc()}qt("#sunlight").onchange=s=>Pu(+s.target.value);Pu(Ne.dusk);for(let s of["sensitivity","shake","sound","touch"]){const t=qt("#"+s),e=s==="sensitivity";e?t.value=Ne[s]:t.checked=Ne[s],t.oninput=()=>{Ne[s]=e?+t.value:t.checked,Sc(),document.body.classList.toggle("touch",Ne.touch)}}document.body.classList.toggle("touch",Ne.touch);for(let[s,t]of[["移动 / 奔跑","WASD / Shift"],["跳跃 / 挥手","空格 / G"],["旋转 / 缩放","拖动 / 滚轮"],["瞄准发射","单击 / F"],["地图 / 海岛","M / B"],["拍照 / 重置","P / R"],["说明 / 返回","H / Esc"]])qt("#keys").insertAdjacentHTML("beforeend","<div>"+s+"<kbd>"+t+"</kbd></div>");function ia(){Yn.clear(),Oi.set(0,0),qt("#joystick i").style.transform="",zr=null,Qe=null,ea=!1}function Mi(s=""){s===On&&(s=""),On=s,ia(),qt("#overlay").hidden=!s;for(let t of["options","map","guide"])qt("#"+t).hidden=t!==s;qt("h1").textContent={options:"游戏设置",map:"校园地图 · 点击传送",guide:"操作说明"}[s]||"",s==="map"&&Tu.large(Jt,Le,ue)}function Wl(){ss=!ss,qt("#views").hidden=ue,Ru(0),qt("#toast").classList.remove("show"),qt("#hud").hidden=ss,qt("#cameraBar").classList.toggle("active",ss),ia()}qt("#photo").onclick=qt("#back").onclick=Wl;qt("#save").onclick=()=>{ei.render(Vn,oe),Si.toBlob(s=>{if(!s)return;let t=document.createElement("a");t.href=URL.createObjectURL(s),t.download="江南大学-"+(Ee?bi[Ee][0]:De[Go][0])+".png",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),2500)})};qt("#help").onclick=()=>Mi("guide");qt("#cog").onclick=()=>Mi("options");qt("#radar").onclick=()=>Mi("map");qt("#close").onclick=()=>Mi();qt("#overlay").onclick=s=>{s.target===qt("#overlay")&&Mi()};function sa(s,t=!1){Mi(),ue||(Au=qn),qn=s,Go=s,ue=s===Bs,tn.reset(ue),bc.visible=!ue,wc.visible=ue;const[e,n,i,r]=De[s];Le=r,rs={0:-.009,1:-.219,2:-.065,3:-.132,4:-.105,5:-.21,6:-.173,16:-.109,17:-.25,18:-.122,7:-.049,19:-.144,20:-.114,21:-.211,22:-.04,11:-.039,9:.05,10:.026,74:-.206,67:-.16,12:-.07,13:-.21,14:-.07,15:-.27,[Bs]:-.056}[s]??(s>=36?-.168:s>=19?-.144:-.09),is=s===0?10.35:s===19?11.5:s===4?8.7:8.35,tn.root.rotation.y=Le+(s===0?Z:0),Jt.set(n,ue?.09:vc(n,i),i),mi.set(0,0,0),vi=!0,Mr=zs=Br=os=0,Ec.clear(),Is=1,Fo=!1,Zr=ue?Or.obstacles():Qs.blocks,qt("#switch").innerHTML=Eu("switch")+(ue?"返回校园":"积木海岛"),qt("#region").textContent=ue?"虚构 · 破坏沙盒":"无锡 · 蠡湖校区",qt("#weapon").textContent=ue?"积木火箭":"烟花火箭",qt("#near").textContent=e,t||(na("move"),Tc(ue?"积木海岛　·　发射拆塔，R 恢复":e))}function Lu(){ue&&Or.reset(),sa(qn),Tc(ue?"积木与场景已恢复":"已返回传送点")}function Iu(){sa(ue?Au:Bs)}qt("#switch").onclick=Iu;qt("#reset").onclick=qt("#restore").onclick=Lu;const Yx=new URLSearchParams(location.search).get("place"),Zx=tv(Yx);sa(Zx,!0);function Rc(){On||!vi||Ee&&Ee!==Bn||(tn.root.rotation.y=Le+Z,tn.wave())}qt("#avatar").onclick=Rc;qt("#pose").onclick=Rc;function Du(){!On&&vi&&(Mr=8.45,vi=!1,na("jump"))}const Wo=(s,t)=>ue?.09:vc(s,t);function Ni(s,t,e,n=!0){Co.set(s,t);let i=e,r=!1;for(let o of Zr)if(Co.intersectBox(o,Cs)){let a=Cs.distanceTo(s);a<i&&(i=a,r=!0)}if(n){for(let o=.05;o<=i;o+=.23)if(Co.at(o,Cs),Cs.y<=Wo(Cs.x,Cs.z)){i=o,r=!0;break}}return r?Co.at(i,new ht):null}function ra(){if(zs>0||On||ss)return;zs=.67,os=.45,tn.root.rotation.y=Le,tn.fire(),na("fire");const s=oe.getWorldDirection(new ht),t=oe.position,e=Ni(t,s,105)||t.clone().addScaledVector(s,100);let n=Jt.clone().add(new ht(-Tt(Le)*.936+.8*Mt(Le),1.04,Mt(Le)*.936+.8*Tt(Le)));const i=Jt.clone().add(new ht(0,1.04,0)),r=n.clone().sub(i);Ni(i,r.clone().normalize(),r.length(),!1)&&(n=i);const o=e.clone().sub(n);o.y+=77e-5*o.lengthSq(),Ec.launch(n,o.normalize()),Br=.054}qt("#jump").onpointerdown=Du;qt("#fire").onpointerdown=s=>{s.currentTarget.setPointerCapture(s.pointerId),ea=!0,ra()};qt("#fire").onlostpointercapture=()=>ea=!1;window.addEventListener("keydown",s=>{if(!(s.target.id==="lookup"&&s.code!=="Escape")&&(s.code==="Space"&&s.preventDefault(),!On&&!Ee&&Yn.add(s.code),!s.repeat)){if(s.code==="Escape"){ss?Wl():Mi(On?"":"options");return}s.code==="KeyP"&&!On&&Wl(),s.code==="KeyG"&&Rc(),!ss&&(s.code==="KeyH"&&Mi("guide"),s.code==="KeyM"&&Mi("map"),!On&&(s.code==="KeyB"&&Iu(),s.code==="KeyR"&&Lu(),s.code==="Space"&&Du(),s.code==="KeyF"&&ra()))}});window.addEventListener("keyup",s=>Yn.delete(s.code));window.addEventListener("blur",ia);Si.oncontextmenu=s=>s.preventDefault();Si.onpointerdown=s=>{On||Qe||Ee&&Ee!==Bn||(Si.setPointerCapture(s.pointerId),Qe={id:s.pointerId,x:s.clientX,y:s.clientY,len:0})};Si.onpointermove=s=>{if(!Qe||s.pointerId!==Qe.id)return;let t=s.clientX-Qe.x,e=s.clientY-Qe.y;Qe.len+=Math.abs(t)+Math.abs(e),Qe.x=s.clientX,Qe.y=s.clientY,Le-=t*45e-6*Ne.sensitivity,Ee!==Bn&&(rs=ki(rs+e*38e-6*Ne.sensitivity,-.94,1.07))};Si.onpointerup=s=>{Qe&&s.pointerId===Qe.id&&(Qe.len<5&&s.button===0&&s.pointerType==="mouse"&&ra(),Qe=null)};Si.onpointercancel=()=>Qe=null;Si.onwheel=s=>!Ee&&(is=ki(is+s.deltaY*.005,4.4,13));const kr=qt("#joystick");function Nu(s){if(zr!==s.pointerId)return;let t=kr.getBoundingClientRect();Oi.set((s.clientX-t.left-t.width/2)/42,(s.clientY-t.top-t.height/2)/42).clampLength(0,1),qt("#joystick i").style.transform="translate("+Oi.x*35+"px,"+Oi.y*35+"px)"}kr.onpointerdown=s=>{zr=s.pointerId,kr.setPointerCapture(zr),Nu(s)};kr.onpointermove=Nu;kr.onlostpointercapture=()=>{Oi.set(0,0),zr=null,qt("#joystick i").style.transform=""};function mh(s,t){if(Math.abs(t)<1e-5)return;let e=s==="x"?Jt.x+t:Jt.x,n=s==="z"?Jt.z+t:Jt.z;if(!(!ue&&Math.abs(n)<19.4&&Jt.y<1.5&&vc(e,n)-Jt.y>.24&&e>57&&e<78)&&!(ue?Math.hypot(e,n)>35:!jr(qr,e,n))){if(!ue&&hu(e,n)){Di-uh>4&&(Tc("沿岸行走，或从桥上过湖"),uh=Di);return}for(let i of ue?Zr:Qs.around(e,n)){if(i.min.y>Jt.y+2.45||i.max.y<Jt.y-.01&&i.max.y<1.76)continue;const r=ki(e,i.min.x,i.max.x),o=ki(n,i.min.z,i.max.z);if((e-r)**2+(n-o)**2<.39**2&&(e-r)**2+(n-o)**2<(Jt.x-r)**2+(Jt.z-o)**2)return}Jt[s]+=t}}function Kx(s){let t=+Yn.has("KeyD")-Yn.has("KeyA")+Oi.x,e=+Yn.has("KeyW")-Yn.has("KeyS")-Oi.y,n=new ht(Mt(Le)*e-Tt(Le)*t,0,Tt(Le)*e+Mt(Le)*t).clampLength(0,1),i=(Yn.has("ShiftLeft")||Yn.has("ShiftRight")||Oi.length()>.93)&&n.lengthSq()>.1&&!Fo;Is=ki(Is+(i?-.039:.19)*s,0,1),Is===0&&(Fo=!0),Is>.29&&(Fo=!1),mi.lerp(n.multiplyScalar(i?12:5.3),1-Math.exp(-14*s));let o=(os>0?Le:mi.length()>.25?Math.atan2(mi.x,mi.z):tn.root.rotation.y)-tn.root.rotation.y;tn.root.rotation.y+=Math.atan2(Mt(o),Tt(o))*(1-Math.exp(-17*s));let a=Math.ceil(s/.016);for(let l=0;l<a;l++){mh("x",mi.x*s/a),mh("z",mi.z*s/a);let c=Wo(Jt.x,Jt.z);for(let f of ue?Zr:Qs.around(Jt.x,Jt.z))f.max.y<1.76&&Jt.y>=f.max.y-.02&&Jt.x>=f.min.x-.26&&Jt.x<=f.max.x+.26&&Jt.z>=f.min.z-.26&&Jt.z<=f.max.z+.26&&(c=Math.max(c,f.max.y));Mr-=21*s/a,Jt.y+=Mr*s/a,vi&&Jt.y-c>.24&&(vi=!1),(Jt.y<=c||vi)&&(Jt.y=c,Mr=0,vi=!0)}tn.update(Di,s,Math.min(mi.length()/9,1),!vi,Wo(Jt.x,Jt.z),os>0?rs:0,ue),qt(".bar span").style.width=Is*100+"%",qt("#status").textContent=i?"奔跑中":ue?"破坏沙盒":"自由探索"}function $x(s){let t=new ht(Mt(Le)*Tt(rs),-Mt(rs),Tt(Le)*Tt(rs)),e=Jt.clone().addScaledVector(Gl,Math.min(3.71,is*.378)),n=t.clone().negate(),i=Ni(e,n,is,!1);const r=i?Math.max(.4,i.distanceTo(e)-.26):is;if(e.y-=Math.max(0,e.y-Jt.y-1.32)*(1-r/is),oe.position.copy(e).addScaledVector(n,r),oe.position.y=Math.max(oe.position.y,Wo(oe.position.x,oe.position.z)+.34),Ne.shake&&oe.position.add(new ht(lt()-.5,lt()-.5,lt()-.5).multiplyScalar(Br)),(qn>=36||qn===19||qn===20)&&!ue&&Math.hypot(Jt.x-De[qn][1],Jt.z-De[qn][2])<9){const o=1-Math.hypot(Jt.x-De[qn][1],Jt.z-De[qn][2])/9,a=new ht(t.z,0,-t.x).normalize(),l=2.89*o;Ni(oe.position,a,l+.22,!1)||(oe.position.addScaledVector(a,l),e.addScaledVector(a,l*.54))}oe.lookAt(e),Br*=Math.exp(-10*s),xe.target.position.set(Math.round(Jt.x),0,Math.round(Jt.z)),xe.position.copy(xe.target.position).add(Sr),Hl(oe,Di,Ne.dusk)}function Jx(s){ue&&(Or.explode(s),Zr=Or.obstacles()),na("burst"),Br=.52}let gh=performance.now(),Ka=0;function Uu(s){let t=ki((s-gh)/1e3,1e-4,.08);if(gh=s,!On){if(Di+=t,zs=Math.max(0,zs-t),os=Math.max(0,os-t),(!Ee||Ee===Bn)&&Kx(t),(ea||Yn.has("KeyF"))&&ra(),Ec.update(t,Ni,Jx),ue&&Or.update(t),Ee===Bn){const e=Jt.clone().addScaledVector(Gl,1.18),n=new ht(-Mt(Le),.063,-Tt(Le)).normalize(),i=new ht(Tt(Le),0,-Mt(Le)),r=Math.min(2.4,Math.max(0,oe.aspect-.84)*2.98),o=Ni(e,i,r+.27,!1);let a=o?Math.max(0,o.distanceTo(e)-.27):r,l=4.86;if(e.addScaledVector(i,a),Ni(e,n,l+.21,!1)){a=0,e.copy(Jt).addScaledVector(Gl,1.18);const c=Ni(e,n,l+.21,!1);c&&(l=Math.max(.55,c.distanceTo(e)-.21))}oe.position.copy(e).addScaledVector(n,l),oe.lookAt(e.addScaledVector(i,-a*.255)),xe.target.position.copy(Jt),xe.position.copy(Jt).add(Sr),Hl(oe,Di,Ne.dusk)}else if(Ee){let[,e,n]=bi[Ee];oe.position.set(...e),oe.lookAt(...n),e[1]>80?(xe.target.position.set(...n),xe.position.copy(xe.target.position).addScaledVector(Sr,4.8)):(xe.target.position.set((e[0]+n[0])*.5,0,(e[2]+n[2])*.5),xe.position.copy(xe.target.position).add(Sr)),Hl(oe,Di,Ne.dusk)}else $x(t);if(ue||Qs.tick(Di,Ee?oe.position:Jt,Ne.quality,Ne.dusk),!Ee&&Ka%4===0){if(!ue){let e=1/0;De.slice(0,-1).forEach(([,n,i],r)=>{let o=Math.hypot(Jt.x-n,Jt.z-i);o<e&&(e=o,Go=r)}),qt("#near").textContent=De[Go][0]}Tu.small(Jt,Le,ue),qt("#hud").classList.toggle("aiming",ue||os>0||!!Qe),qt("#fire").classList.toggle("cool",zs>0)}ei.render(Vn,oe),Ka++,Ka===2&&qt("#loading").remove()}requestAnimationFrame(Uu)}requestAnimationFrame(Uu);
