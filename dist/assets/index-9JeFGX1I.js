(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=e(i);fetch(i.href,o)}})();const Kl="180",Yu=0,Bc=1,Zu=2,Sh=1,bh=2,vi=3,Bi=0,hn=1,Je=2,Fi=0,zs=1,kc=2,Vc=3,Hc=4,Ku=5,ts=100,$u=101,Ju=102,Qu=103,td=104,ed=200,nd=201,id=202,sd=203,nl=204,il=205,od=206,rd=207,ad=208,ld=209,cd=210,fd=211,hd=212,ud=213,dd=214,sl=0,ol=1,rl=2,Hs=3,al=4,ll=5,cl=6,fl=7,$l=0,pd=1,md=2,Oi=0,gd=1,vd=2,xd=3,_d=4,yd=5,Md=6,Sd=7,wh=300,Gs=301,Ws=302,hl=303,ul=304,Kr=306,Xs=1e3,is=1001,dl=1002,bn=1003,bd=1004,sr=1005,$n=1006,da=1007,ss=1008,Hn=1009,Eh=1010,Th=1011,Ro=1012,Jl=1013,fs=1014,Jn=1015,Qs=1016,Ql=1017,tc=1018,Co=1020,Ah=35902,Rh=35899,Ch=1021,Ph=1022,zn=1023,Po=1026,Lo=1027,ec=1028,nc=1029,Lh=1030,ic=1031,sc=1033,Ur=33776,Fr=33777,Or=33778,zr=33779,pl=35840,ml=35841,gl=35842,vl=35843,xl=36196,_l=37492,yl=37496,Ml=37808,Sl=37809,bl=37810,wl=37811,El=37812,Tl=37813,Al=37814,Rl=37815,Cl=37816,Pl=37817,Ll=37818,Il=37819,Dl=37820,Nl=37821,Ul=36492,Fl=36494,Ol=36495,zl=36283,Bl=36284,kl=36285,Vl=36286,wd=3200,Ed=3201,Ih=0,Td=1,_i="",Sn="srgb",qs="srgb-linear",Hr="linear",ye="srgb",ps=7680,Gc=519,Ad=512,Rd=513,Cd=514,Dh=515,Pd=516,Ld=517,Id=518,Dd=519,Wc=35044,Nd=35048,Xc="300 es",Qn=2e3,Gr=2001;class to{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const o=i.indexOf(e);o!==-1&&i.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let o=0,r=i.length;o<r;o++)i[o].call(this,t);t.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let qc=1234567;const Mo=Math.PI/180,Io=180/Math.PI;function us(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[s&255]+tn[s>>8&255]+tn[s>>16&255]+tn[s>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function se(s,t,e){return Math.max(t,Math.min(e,s))}function oc(s,t){return(s%t+t)%t}function Ud(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Fd(s,t,e){return s!==t?(e-s)/(t-s):0}function So(s,t,e){return(1-e)*s+e*t}function Od(s,t,e,n){return So(s,t,1-Math.exp(-e*n))}function zd(s,t=1){return t-Math.abs(oc(s,t*2)-t)}function Bd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function kd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Vd(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Hd(s,t){return s+Math.random()*(t-s)}function Gd(s){return s*(.5-Math.random())}function Wd(s){s!==void 0&&(qc=s);let t=qc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xd(s){return s*Mo}function qd(s){return s*Io}function jd(s){return(s&s-1)===0&&s!==0}function Yd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Zd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Kd(s,t,e,n,i){const o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),c=o((t+n)/2),f=r((t+n)/2),d=o((t-n)/2),h=r((t-n)/2),u=o((n-t)/2),x=r((n-t)/2);switch(i){case"XYX":s.set(a*f,l*d,l*h,a*c);break;case"YZY":s.set(l*h,a*f,l*d,a*c);break;case"ZXZ":s.set(l*d,l*h,a*f,a*c);break;case"XZX":s.set(a*f,l*x,l*u,a*c);break;case"YXY":s.set(l*u,a*f,l*x,a*c);break;case"ZYZ":s.set(l*x,l*u,a*f,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Is(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ln(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Ds={DEG2RAD:Mo,RAD2DEG:Io,generateUUID:us,clamp:se,euclideanModulo:oc,mapLinear:Ud,inverseLerp:Fd,lerp:So,damp:Od,pingpong:zd,smoothstep:Bd,smootherstep:kd,randInt:Vd,randFloat:Hd,randFloatSpread:Gd,seededRandom:Wd,degToRad:Xd,radToDeg:qd,isPowerOfTwo:jd,ceilPowerOfTwo:Yd,floorPowerOfTwo:Zd,setQuaternionFromProperEuler:Kd,normalize:ln,denormalize:Is};class Tt{constructor(t=0,e=0){Tt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*i+t.x,this.y=o*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}let eo=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,o,r,a){let l=n[i+0],c=n[i+1],f=n[i+2],d=n[i+3];const h=o[r+0],u=o[r+1],x=o[r+2],E=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=f,t[e+3]=d;return}if(a===1){t[e+0]=h,t[e+1]=u,t[e+2]=x,t[e+3]=E;return}if(d!==E||l!==h||c!==u||f!==x){let v=1-a;const m=l*h+c*u+f*x+d*E,R=m>=0?1:-1,P=1-m*m;if(P>Number.EPSILON){const T=Math.sqrt(P),y=Math.atan2(T,m*R);v=Math.sin(v*y)/T,a=Math.sin(a*y)/T}const S=a*R;if(l=l*v+h*S,c=c*v+u*S,f=f*v+x*S,d=d*v+E*S,v===1-a){const T=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=T,c*=T,f*=T,d*=T}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,o,r){const a=n[i],l=n[i+1],c=n[i+2],f=n[i+3],d=o[r],h=o[r+1],u=o[r+2],x=o[r+3];return t[e]=a*x+f*d+l*u-c*h,t[e+1]=l*x+f*h+c*d-a*u,t[e+2]=c*x+f*u+a*h-l*d,t[e+3]=f*x-a*d-l*h-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(i/2),d=a(o/2),h=l(n/2),u=l(i/2),x=l(o/2);switch(r){case"XYZ":this._x=h*f*d+c*u*x,this._y=c*u*d-h*f*x,this._z=c*f*x+h*u*d,this._w=c*f*d-h*u*x;break;case"YXZ":this._x=h*f*d+c*u*x,this._y=c*u*d-h*f*x,this._z=c*f*x-h*u*d,this._w=c*f*d+h*u*x;break;case"ZXY":this._x=h*f*d-c*u*x,this._y=c*u*d+h*f*x,this._z=c*f*x+h*u*d,this._w=c*f*d-h*u*x;break;case"ZYX":this._x=h*f*d-c*u*x,this._y=c*u*d+h*f*x,this._z=c*f*x-h*u*d,this._w=c*f*d+h*u*x;break;case"YZX":this._x=h*f*d+c*u*x,this._y=c*u*d+h*f*x,this._z=c*f*x-h*u*d,this._w=c*f*d-h*u*x;break;case"XZY":this._x=h*f*d-c*u*x,this._y=c*u*d-h*f*x,this._z=c*f*x+h*u*d,this._w=c*f*d+h*u*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],f=e[6],d=e[10],h=n+a+d;if(h>0){const u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(f-l)*u,this._y=(o-c)*u,this._z=(r-i)*u}else if(n>a&&n>d){const u=2*Math.sqrt(1+n-a-d);this._w=(f-l)/u,this._x=.25*u,this._y=(i+r)/u,this._z=(o+c)/u}else if(a>d){const u=2*Math.sqrt(1+a-n-d);this._w=(o-c)/u,this._x=(i+r)/u,this._y=.25*u,this._z=(l+f)/u}else{const u=2*Math.sqrt(1+d-n-a);this._w=(r-i)/u,this._x=(o+c)/u,this._y=(l+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+r*a+i*c-o*l,this._y=i*f+r*l+o*a-n*c,this._z=o*f+r*c+n*l-i*a,this._w=r*f-n*a-i*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+i*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const u=1-e;return this._w=u*r+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,a),d=Math.sin((1-e)*f)/c,h=Math.sin(e*f)/c;return this._w=r*d+this._w*h,this._x=n*d+this._x*h,this._y=i*d+this._y*h,this._z=o*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};class K{constructor(t=0,e=0,n=0){K.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*i,this.y=o[1]*e+o[4]*n+o[7]*i,this.z=o[2]*e+o[5]*n+o[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*i+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*i+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*i+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*i-a*n),f=2*(a*e-o*i),d=2*(o*n-r*e);return this.x=e+l*c+r*d-a*f,this.y=n+l*f+a*c-o*d,this.z=i+l*d+o*f-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i,this.y=o[1]*e+o[5]*n+o[9]*i,this.z=o[2]*e+o[6]*n+o[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=i*l-o*a,this.y=o*r-n*l,this.z=n*a-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pa.copy(this).projectOnVector(t),this.sub(pa)}reflect(t){return this.sub(pa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const pa=new K,jc=new eo;class ne{constructor(t,e,n,i,o,r,a,l,c){ne.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,l,c)}set(t,e,n,i,o,r,a,l,c){const f=this.elements;return f[0]=t,f[1]=i,f[2]=a,f[3]=e,f[4]=o,f[5]=l,f[6]=n,f[7]=r,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],f=n[4],d=n[7],h=n[2],u=n[5],x=n[8],E=i[0],v=i[3],m=i[6],R=i[1],P=i[4],S=i[7],T=i[2],y=i[5],p=i[8];return o[0]=r*E+a*R+l*T,o[3]=r*v+a*P+l*y,o[6]=r*m+a*S+l*p,o[1]=c*E+f*R+d*T,o[4]=c*v+f*P+d*y,o[7]=c*m+f*S+d*p,o[2]=h*E+u*R+x*T,o[5]=h*v+u*P+x*y,o[8]=h*m+u*S+x*p,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*r*f-e*a*c-n*o*f+n*a*l+i*o*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],f=t[8],d=f*r-a*c,h=a*l-f*o,u=c*o-r*l,x=e*d+n*h+i*u;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/x;return t[0]=d*E,t[1]=(i*c-f*n)*E,t[2]=(a*n-i*r)*E,t[3]=h*E,t[4]=(f*e-i*l)*E,t[5]=(i*o-a*e)*E,t[6]=u*E,t[7]=(n*l-c*e)*E,t[8]=(r*e-n*o)*E,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-i*c,i*l,-i*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ma.makeScale(t,e)),this}rotate(t){return this.premultiply(ma.makeRotation(-t)),this}translate(t,e){return this.premultiply(ma.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ma=new ne;function Nh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Wr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function $d(){const s=Wr("canvas");return s.style.display="block",s}const Yc={};function Do(s){s in Yc||(Yc[s]=!0,console.warn(s))}function Jd(s,t,e){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}const Zc=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kc=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qd(){const s={enabled:!0,workingColorSpace:qs,spaces:{},convert:function(i,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===ye&&(i.r=Si(i.r),i.g=Si(i.g),i.b=Si(i.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[o].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ye&&(i.r=Bs(i.r),i.g=Bs(i.g),i.b=Bs(i.b))),i},workingToColorSpace:function(i,o){return this.convert(i,this.workingColorSpace,o)},colorSpaceToWorking:function(i,o){return this.convert(i,o,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===_i?Hr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,o=this.workingColorSpace){return i.fromArray(this.spaces[o].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,o,r){return i.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,o){return Do("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,o)},toWorkingColorSpace:function(i,o){return Do("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[qs]:{primaries:t,whitePoint:n,transfer:Hr,toXYZ:Zc,fromXYZ:Kc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:Zc,fromXYZ:Kc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),s}const fe=Qd();function Si(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Bs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ms;class t0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ms===void 0&&(ms=Wr("canvas")),ms.width=t.width,ms.height=t.height;const i=ms.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ms}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Wr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),o=i.data;for(let r=0;r<o.length;r++)o[r]=Si(o[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Si(e[n]/255)*255):e[n]=Si(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let e0=0;class rc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?o.push(ga(i[r].image)):o.push(ga(i[r]))}else o=ga(i);n.url=o}return e||(t.images[this.uuid]=n),n}}function ga(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?t0.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let n0=0;const va=new K;class rn extends to{constructor(t=rn.DEFAULT_IMAGE,e=rn.DEFAULT_MAPPING,n=is,i=is,o=$n,r=ss,a=zn,l=Hn,c=rn.DEFAULT_ANISOTROPY,f=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=us(),this.name="",this.source=new rc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(va).x}get height(){return this.source.getSize(va).y}get depth(){return this.source.getSize(va).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xs:t.x=t.x-Math.floor(t.x);break;case is:t.x=t.x<0?0:1;break;case dl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xs:t.y=t.y-Math.floor(t.y);break;case is:t.y=t.y<0?0:1;break;case dl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=wh;rn.DEFAULT_ANISOTROPY=1;class me{constructor(t=0,e=0,n=0,i=1){me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,o;const l=t.elements,c=l[0],f=l[4],d=l[8],h=l[1],u=l[5],x=l[9],E=l[2],v=l[6],m=l[10];if(Math.abs(f-h)<.01&&Math.abs(d-E)<.01&&Math.abs(x-v)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+E)<.1&&Math.abs(x+v)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const P=(c+1)/2,S=(u+1)/2,T=(m+1)/2,y=(f+h)/4,p=(d+E)/4,_=(x+v)/4;return P>S&&P>T?P<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(P),i=y/n,o=p/n):S>T?S<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(S),n=y/i,o=_/i):T<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(T),n=p/o,i=_/o),this.set(n,i,o,e),this}let R=Math.sqrt((v-x)*(v-x)+(d-E)*(d-E)+(h-f)*(h-f));return Math.abs(R)<.001&&(R=1),this.x=(v-x)/R,this.y=(d-E)/R,this.z=(h-f)/R,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class i0 extends to{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);const i={width:t,height:e,depth:n.depth},o=new rn(i);this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new rc(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ki extends i0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Uh extends rn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=bn,this.minFilter=bn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class s0 extends rn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=bn,this.minFilter=bn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ei{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(In.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(In.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=In.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,In):In.fromBufferAttribute(o,r),In.applyMatrix4(t.matrixWorld),this.expandByPoint(In);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),or.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),or.copy(n.boundingBox)),or.applyMatrix4(t.matrixWorld),this.union(or)}const i=t.children;for(let o=0,r=i.length;o<r;o++)this.expandByObject(i[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,In),In.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(oo),rr.subVectors(this.max,oo),gs.subVectors(t.a,oo),vs.subVectors(t.b,oo),xs.subVectors(t.c,oo),Ti.subVectors(vs,gs),Ai.subVectors(xs,vs),qi.subVectors(gs,xs);let e=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-qi.z,qi.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,qi.z,0,-qi.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-qi.y,qi.x,0];return!xa(e,gs,vs,xs,rr)||(e=[1,0,0,0,1,0,0,0,1],!xa(e,gs,vs,xs,rr))?!1:(ar.crossVectors(Ti,Ai),e=[ar.x,ar.y,ar.z],xa(e,gs,vs,xs,rr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,In).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(In).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ai=[new K,new K,new K,new K,new K,new K,new K,new K],In=new K,or=new Ei,gs=new K,vs=new K,xs=new K,Ti=new K,Ai=new K,qi=new K,oo=new K,rr=new K,ar=new K,ji=new K;function xa(s,t,e,n,i){for(let o=0,r=s.length-3;o<=r;o+=3){ji.fromArray(s,o);const a=i.x*Math.abs(ji.x)+i.y*Math.abs(ji.y)+i.z*Math.abs(ji.z),l=t.dot(ji),c=e.dot(ji),f=n.dot(ji);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}const o0=new Ei,ro=new K,_a=new K;class qo{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):o0.setFromPoints(t).getCenter(n);let i=0;for(let o=0,r=t.length;o<r;o++)i=Math.max(i,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ro.subVectors(t,this.center);const e=ro.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ro,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_a.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ro.copy(t.center).add(_a)),this.expandByPoint(ro.copy(t.center).sub(_a))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const li=new K,ya=new K,lr=new K,Ri=new K,Ma=new K,cr=new K,Sa=new K;let Fh=class{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ya.copy(t).add(e).multiplyScalar(.5),lr.copy(e).sub(t).normalize(),Ri.copy(this.origin).sub(ya);const o=t.distanceTo(e)*.5,r=-this.direction.dot(lr),a=Ri.dot(this.direction),l=-Ri.dot(lr),c=Ri.lengthSq(),f=Math.abs(1-r*r);let d,h,u,x;if(f>0)if(d=r*l-a,h=r*a-l,x=o*f,d>=0)if(h>=-x)if(h<=x){const E=1/f;d*=E,h*=E,u=d*(d+r*h+2*a)+h*(r*d+h+2*l)+c}else h=o,d=Math.max(0,-(r*h+a)),u=-d*d+h*(h+2*l)+c;else h=-o,d=Math.max(0,-(r*h+a)),u=-d*d+h*(h+2*l)+c;else h<=-x?(d=Math.max(0,-(-r*o+a)),h=d>0?-o:Math.min(Math.max(-o,-l),o),u=-d*d+h*(h+2*l)+c):h<=x?(d=0,h=Math.min(Math.max(-o,-l),o),u=h*(h+2*l)+c):(d=Math.max(0,-(r*o+a)),h=d>0?o:Math.min(Math.max(-o,-l),o),u=-d*d+h*(h+2*l)+c);else h=r>0?-o:o,d=Math.max(0,-(r*h+a)),u=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(ya).addScaledVector(lr,h),u}intersectSphere(t,e){li.subVectors(t.center,this.origin);const n=li.dot(this.direction),i=li.dot(li)-n*n,o=t.radius*t.radius;if(i>o)return null;const r=Math.sqrt(o-i),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,o,r,a,l;const c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),f>=0?(o=(t.min.y-h.y)*f,r=(t.max.y-h.y)*f):(o=(t.max.y-h.y)*f,r=(t.min.y-h.y)*f),n>r||o>i||((o>n||isNaN(n))&&(n=o),(r<i||isNaN(i))&&(i=r),d>=0?(a=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,i,o){Ma.subVectors(e,t),cr.subVectors(n,t),Sa.crossVectors(Ma,cr);let r=this.direction.dot(Sa),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Ri.subVectors(this.origin,t);const l=a*this.direction.dot(cr.crossVectors(Ri,cr));if(l<0)return null;const c=a*this.direction.dot(Ma.cross(Ri));if(c<0||l+c>r)return null;const f=-a*Ri.dot(Sa);return f<0?null:this.at(f/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};class ve{constructor(t,e,n,i,o,r,a,l,c,f,d,h,u,x,E,v){ve.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,l,c,f,d,h,u,x,E,v)}set(t,e,n,i,o,r,a,l,c,f,d,h,u,x,E,v){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=o,m[5]=r,m[9]=a,m[13]=l,m[2]=c,m[6]=f,m[10]=d,m[14]=h,m[3]=u,m[7]=x,m[11]=E,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ve().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/_s.setFromMatrixColumn(t,0).length(),o=1/_s.setFromMatrixColumn(t,1).length(),r=1/_s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),f=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){const h=r*f,u=r*d,x=a*f,E=a*d;e[0]=l*f,e[4]=-l*d,e[8]=c,e[1]=u+x*c,e[5]=h-E*c,e[9]=-a*l,e[2]=E-h*c,e[6]=x+u*c,e[10]=r*l}else if(t.order==="YXZ"){const h=l*f,u=l*d,x=c*f,E=c*d;e[0]=h+E*a,e[4]=x*a-u,e[8]=r*c,e[1]=r*d,e[5]=r*f,e[9]=-a,e[2]=u*a-x,e[6]=E+h*a,e[10]=r*l}else if(t.order==="ZXY"){const h=l*f,u=l*d,x=c*f,E=c*d;e[0]=h-E*a,e[4]=-r*d,e[8]=x+u*a,e[1]=u+x*a,e[5]=r*f,e[9]=E-h*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const h=r*f,u=r*d,x=a*f,E=a*d;e[0]=l*f,e[4]=x*c-u,e[8]=h*c+E,e[1]=l*d,e[5]=E*c+h,e[9]=u*c-x,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const h=r*l,u=r*c,x=a*l,E=a*c;e[0]=l*f,e[4]=E-h*d,e[8]=x*d+u,e[1]=d,e[5]=r*f,e[9]=-a*f,e[2]=-c*f,e[6]=u*d+x,e[10]=h-E*d}else if(t.order==="XZY"){const h=r*l,u=r*c,x=a*l,E=a*c;e[0]=l*f,e[4]=-d,e[8]=c*f,e[1]=h*d+E,e[5]=r*f,e[9]=u*d-x,e[2]=x*d-u,e[6]=a*f,e[10]=E*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(r0,t,a0)}lookAt(t,e,n){const i=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ci.crossVectors(n,_n),Ci.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ci.crossVectors(n,_n)),Ci.normalize(),fr.crossVectors(_n,Ci),i[0]=Ci.x,i[4]=fr.x,i[8]=_n.x,i[1]=Ci.y,i[5]=fr.y,i[9]=_n.y,i[2]=Ci.z,i[6]=fr.z,i[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],f=n[1],d=n[5],h=n[9],u=n[13],x=n[2],E=n[6],v=n[10],m=n[14],R=n[3],P=n[7],S=n[11],T=n[15],y=i[0],p=i[4],_=i[8],g=i[12],b=i[1],D=i[5],O=i[9],I=i[13],U=i[2],L=i[6],M=i[10],w=i[14],A=i[3],C=i[7],F=i[11],B=i[15];return o[0]=r*y+a*b+l*U+c*A,o[4]=r*p+a*D+l*L+c*C,o[8]=r*_+a*O+l*M+c*F,o[12]=r*g+a*I+l*w+c*B,o[1]=f*y+d*b+h*U+u*A,o[5]=f*p+d*D+h*L+u*C,o[9]=f*_+d*O+h*M+u*F,o[13]=f*g+d*I+h*w+u*B,o[2]=x*y+E*b+v*U+m*A,o[6]=x*p+E*D+v*L+m*C,o[10]=x*_+E*O+v*M+m*F,o[14]=x*g+E*I+v*w+m*B,o[3]=R*y+P*b+S*U+T*A,o[7]=R*p+P*D+S*L+T*C,o[11]=R*_+P*O+S*M+T*F,o[15]=R*g+P*I+S*w+T*B,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],f=t[2],d=t[6],h=t[10],u=t[14],x=t[3],E=t[7],v=t[11],m=t[15];return x*(+o*l*d-i*c*d-o*a*h+n*c*h+i*a*u-n*l*u)+E*(+e*l*u-e*c*h+o*r*h-i*r*u+i*c*f-o*l*f)+v*(+e*c*d-e*a*u-o*r*d+n*r*u+o*a*f-n*c*f)+m*(-i*a*f-e*l*d+e*a*h+i*r*d-n*r*h+n*l*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],f=t[8],d=t[9],h=t[10],u=t[11],x=t[12],E=t[13],v=t[14],m=t[15],R=d*v*c-E*h*c+E*l*u-a*v*u-d*l*m+a*h*m,P=x*h*c-f*v*c-x*l*u+r*v*u+f*l*m-r*h*m,S=f*E*c-x*d*c+x*a*u-r*E*u-f*a*m+r*d*m,T=x*d*l-f*E*l-x*a*h+r*E*h+f*a*v-r*d*v,y=e*R+n*P+i*S+o*T;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const p=1/y;return t[0]=R*p,t[1]=(E*h*o-d*v*o-E*i*u+n*v*u+d*i*m-n*h*m)*p,t[2]=(a*v*o-E*l*o+E*i*c-n*v*c-a*i*m+n*l*m)*p,t[3]=(d*l*o-a*h*o-d*i*c+n*h*c+a*i*u-n*l*u)*p,t[4]=P*p,t[5]=(f*v*o-x*h*o+x*i*u-e*v*u-f*i*m+e*h*m)*p,t[6]=(x*l*o-r*v*o-x*i*c+e*v*c+r*i*m-e*l*m)*p,t[7]=(r*h*o-f*l*o+f*i*c-e*h*c-r*i*u+e*l*u)*p,t[8]=S*p,t[9]=(x*d*o-f*E*o-x*n*u+e*E*u+f*n*m-e*d*m)*p,t[10]=(r*E*o-x*a*o+x*n*c-e*E*c-r*n*m+e*a*m)*p,t[11]=(f*a*o-r*d*o-f*n*c+e*d*c+r*n*u-e*a*u)*p,t[12]=T*p,t[13]=(f*E*i-x*d*i+x*n*h-e*E*h-f*n*v+e*d*v)*p,t[14]=(x*a*i-r*E*i-x*n*l+e*E*l+r*n*v-e*a*v)*p,t[15]=(r*d*i-f*a*i+f*n*l-e*d*l-r*n*h+e*a*h)*p,this}scale(t){const e=this.elements,n=t.x,i=t.y,o=t.z;return e[0]*=n,e[4]*=i,e[8]*=o,e[1]*=n,e[5]*=i,e[9]*=o,e[2]*=n,e[6]*=i,e[10]*=o,e[3]*=n,e[7]*=i,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),o=1-n,r=t.x,a=t.y,l=t.z,c=o*r,f=o*a;return this.set(c*r+n,c*a-i*l,c*l+i*a,0,c*a+i*l,f*a+n,f*l-i*r,0,c*l-i*a,f*l+i*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,o,r){return this.set(1,n,o,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,f=r+r,d=a+a,h=o*c,u=o*f,x=o*d,E=r*f,v=r*d,m=a*d,R=l*c,P=l*f,S=l*d,T=n.x,y=n.y,p=n.z;return i[0]=(1-(E+m))*T,i[1]=(u+S)*T,i[2]=(x-P)*T,i[3]=0,i[4]=(u-S)*y,i[5]=(1-(h+m))*y,i[6]=(v+R)*y,i[7]=0,i[8]=(x+P)*p,i[9]=(v-R)*p,i[10]=(1-(h+E))*p,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let o=_s.set(i[0],i[1],i[2]).length();const r=_s.set(i[4],i[5],i[6]).length(),a=_s.set(i[8],i[9],i[10]).length();this.determinant()<0&&(o=-o),t.x=i[12],t.y=i[13],t.z=i[14],Dn.copy(this);const c=1/o,f=1/r,d=1/a;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=f,Dn.elements[5]*=f,Dn.elements[6]*=f,Dn.elements[8]*=d,Dn.elements[9]*=d,Dn.elements[10]*=d,e.setFromRotationMatrix(Dn),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,i,o,r,a=Qn,l=!1){const c=this.elements,f=2*o/(e-t),d=2*o/(n-i),h=(e+t)/(e-t),u=(n+i)/(n-i);let x,E;if(l)x=o/(r-o),E=r*o/(r-o);else if(a===Qn)x=-(r+o)/(r-o),E=-2*r*o/(r-o);else if(a===Gr)x=-r/(r-o),E=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=E,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,o,r,a=Qn,l=!1){const c=this.elements,f=2/(e-t),d=2/(n-i),h=-(e+t)/(e-t),u=-(n+i)/(n-i);let x,E;if(l)x=1/(r-o),E=r/(r-o);else if(a===Qn)x=-2/(r-o),E=-(r+o)/(r-o);else if(a===Gr)x=-1/(r-o),E=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=x,c[14]=E,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const _s=new K,Dn=new ve,r0=new K(0,0,0),a0=new K(1,1,1),Ci=new K,fr=new K,_n=new K,$c=new ve,Jc=new eo;class ei{constructor(t=0,e=0,n=0,i=ei.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,o=i[0],r=i[4],a=i[8],l=i[1],c=i[5],f=i[9],d=i[2],h=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-se(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-se(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-f,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $c.makeRotationFromQuaternion(t),this.setFromRotationMatrix($c,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jc.setFromEuler(this),this.setFromQuaternion(Jc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ei.DEFAULT_ORDER="XYZ";class Oh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let l0=0;const Qc=new K,ys=new eo,ci=new ve,hr=new K,ao=new K,c0=new K,f0=new eo,tf=new K(1,0,0),ef=new K(0,1,0),nf=new K(0,0,1),sf={type:"added"},h0={type:"removed"},Ms={type:"childadded",child:null},ba={type:"childremoved",child:null};class Xe extends to{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xe.DEFAULT_UP.clone();const t=new K,e=new ei,n=new eo,i=new K(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ve},normalMatrix:{value:new ne}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=Xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(tf,t)}rotateY(t){return this.rotateOnAxis(ef,t)}rotateZ(t){return this.rotateOnAxis(nf,t)}translateOnAxis(t,e){return Qc.copy(t).applyQuaternion(this.quaternion),this.position.add(Qc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tf,t)}translateY(t){return this.translateOnAxis(ef,t)}translateZ(t){return this.translateOnAxis(nf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?hr.copy(t):hr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(ao,hr,this.up):ci.lookAt(hr,ao,this.up),this.quaternion.setFromRotationMatrix(ci),i&&(ci.extractRotation(i.matrixWorld),ys.setFromRotationMatrix(ci),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sf),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(h0),ba.child=t,this.dispatchEvent(ba),ba.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sf),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,t,c0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,f0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const d=l[c];o(t.shapes,d)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));i.material=a}else i.material=o(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),f=r(t.images),d=r(t.shapes),h=r(t.skeletons),u=r(t.animations),x=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),x.length>0&&(n.nodes=x)}return n.object=i,n;function r(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Xe.DEFAULT_UP=new K(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Nn=new K,fi=new K,wa=new K,hi=new K,Ss=new K,bs=new K,of=new K,Ea=new K,Ta=new K,Aa=new K,Ra=new me,Ca=new me,Pa=new me;class On{constructor(t=new K,e=new K,n=new K){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Nn.subVectors(t,e),i.cross(Nn);const o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(t,e,n,i,o){Nn.subVectors(i,e),fi.subVectors(n,e),wa.subVectors(t,e);const r=Nn.dot(Nn),a=Nn.dot(fi),l=Nn.dot(wa),c=fi.dot(fi),f=fi.dot(wa),d=r*c-a*a;if(d===0)return o.set(0,0,0),null;const h=1/d,u=(c*l-a*f)*h,x=(r*f-a*l)*h;return o.set(1-u-x,x,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,n,i,o,r,a,l){return this.getBarycoord(t,e,n,i,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,hi.x),l.addScaledVector(r,hi.y),l.addScaledVector(a,hi.z),l)}static getInterpolatedAttribute(t,e,n,i,o,r){return Ra.setScalar(0),Ca.setScalar(0),Pa.setScalar(0),Ra.fromBufferAttribute(t,e),Ca.fromBufferAttribute(t,n),Pa.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Ra,o.x),r.addScaledVector(Ca,o.y),r.addScaledVector(Pa,o.z),r}static isFrontFacing(t,e,n,i){return Nn.subVectors(n,e),fi.subVectors(t,e),Nn.cross(fi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Nn.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return On.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return On.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,o){return On.getInterpolation(t,this.a,this.b,this.c,e,n,i,o)}containsPoint(t){return On.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return On.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,o=this.c;let r,a;Ss.subVectors(i,n),bs.subVectors(o,n),Ea.subVectors(t,n);const l=Ss.dot(Ea),c=bs.dot(Ea);if(l<=0&&c<=0)return e.copy(n);Ta.subVectors(t,i);const f=Ss.dot(Ta),d=bs.dot(Ta);if(f>=0&&d<=f)return e.copy(i);const h=l*d-f*c;if(h<=0&&l>=0&&f<=0)return r=l/(l-f),e.copy(n).addScaledVector(Ss,r);Aa.subVectors(t,o);const u=Ss.dot(Aa),x=bs.dot(Aa);if(x>=0&&u<=x)return e.copy(o);const E=u*c-l*x;if(E<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(n).addScaledVector(bs,a);const v=f*x-u*d;if(v<=0&&d-f>=0&&u-x>=0)return of.subVectors(o,i),a=(d-f)/(d-f+(u-x)),e.copy(i).addScaledVector(of,a);const m=1/(v+E+h);return r=E*m,a=h*m,e.copy(n).addScaledVector(Ss,r).addScaledVector(bs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},ur={h:0,s:0,l:0};function La(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Qt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=fe.workingColorSpace){if(t=oc(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=La(r,o,t+1/3),this.g=La(r,o,t),this.b=La(r,o,t-1/3)}return fe.colorSpaceToWorking(this,i),this}setStyle(t,e=Sn){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=i[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){const n=zh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return fe.workingToColorSpace(en.copy(this),t),Math.round(se(en.r*255,0,255))*65536+Math.round(se(en.g*255,0,255))*256+Math.round(se(en.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(en.copy(this),e);const n=en.r,i=en.g,o=en.b,r=Math.max(n,i,o),a=Math.min(n,i,o);let l,c;const f=(a+r)/2;if(a===r)l=0,c=0;else{const d=r-a;switch(c=f<=.5?d/(r+a):d/(2-r-a),r){case n:l=(i-o)/d+(i<o?6:0);break;case i:l=(o-n)/d+2;break;case o:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=Sn){fe.workingToColorSpace(en.copy(this),t);const e=en.r,n=en.g,i=en.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(ur);const n=So(Pi.h,ur.h,e),i=So(Pi.s,ur.s,e),o=So(Pi.l,ur.l,e);return this.setHSL(n,i,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*i,this.g=o[1]*e+o[4]*n+o[7]*i,this.b=o[2]*e+o[5]*n+o[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new Qt;Qt.NAMES=zh;let u0=0,jo=class extends to{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=us(),this.name="",this.type="Material",this.blending=zs,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nl,this.blendDst=il,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ps,this.stencilZFail=ps,this.stencilZPass=ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zs&&(n.blending=this.blending),this.side!==Bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nl&&(n.blendSrc=this.blendSrc),this.blendDst!==il&&(n.blendDst=this.blendDst),this.blendEquation!==ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=i(t.textures),r=i(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};class Be extends jo{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=$l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const He=new K,dr=new Tt;let d0=0;class on{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:d0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wc,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)dr.fromBufferAttribute(this,e),dr.applyMatrix3(t),this.setXY(e,dr.x,dr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Is(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ln(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Is(e,this.array)),e}setX(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Is(e,this.array)),e}setY(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Is(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Is(e,this.array)),e}setW(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ln(e,this.array),n=ln(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ln(e,this.array),n=ln(n,this.array),i=ln(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t*=this.itemSize,this.normalized&&(e=ln(e,this.array),n=ln(n,this.array),i=ln(i,this.array),o=ln(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wc&&(t.usage=this.usage),t}}class Bh extends on{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class kh extends on{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ae extends on{constructor(t,e,n){super(new Float32Array(t),e,n)}}let p0=0;const An=new ve,Ia=new Xe,ws=new K,yn=new Ei,lo=new Ei,Ke=new K;class ke extends to{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nh(t)?kh:Bh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new ne().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,n){return An.makeTranslation(t,e,n),this.applyMatrix4(An),this}scale(t,e,n){return An.makeScale(t,e,n),this.applyMatrix4(An),this}lookAt(t){return Ia.lookAt(t),Ia.updateMatrix(),this.applyMatrix4(Ia.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,o=t.length;i<o;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ae(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const o=e[n];yn.setFromBufferAttribute(o),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){const n=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];lo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ke.addVectors(yn.min,lo.min),yn.expandByPoint(Ke),Ke.addVectors(yn.max,lo.max),yn.expandByPoint(Ke)):(yn.expandByPoint(lo.min),yn.expandByPoint(lo.max))}yn.getCenter(n);let i=0;for(let o=0,r=t.count;o<r;o++)Ke.fromBufferAttribute(t,o),i=Math.max(i,n.distanceToSquared(Ke));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)Ke.fromBufferAttribute(a,c),l&&(ws.fromBufferAttribute(t,c),Ke.add(ws)),i=Math.max(i,n.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let _=0;_<n.count;_++)a[_]=new K,l[_]=new K;const c=new K,f=new K,d=new K,h=new Tt,u=new Tt,x=new Tt,E=new K,v=new K;function m(_,g,b){c.fromBufferAttribute(n,_),f.fromBufferAttribute(n,g),d.fromBufferAttribute(n,b),h.fromBufferAttribute(o,_),u.fromBufferAttribute(o,g),x.fromBufferAttribute(o,b),f.sub(c),d.sub(c),u.sub(h),x.sub(h);const D=1/(u.x*x.y-x.x*u.y);isFinite(D)&&(E.copy(f).multiplyScalar(x.y).addScaledVector(d,-u.y).multiplyScalar(D),v.copy(d).multiplyScalar(u.x).addScaledVector(f,-x.x).multiplyScalar(D),a[_].add(E),a[g].add(E),a[b].add(E),l[_].add(v),l[g].add(v),l[b].add(v))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let _=0,g=R.length;_<g;++_){const b=R[_],D=b.start,O=b.count;for(let I=D,U=D+O;I<U;I+=3)m(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const P=new K,S=new K,T=new K,y=new K;function p(_){T.fromBufferAttribute(i,_),y.copy(T);const g=a[_];P.copy(g),P.sub(T.multiplyScalar(T.dot(g))).normalize(),S.crossVectors(y,g);const D=S.dot(l[_])<0?-1:1;r.setXYZW(_,P.x,P.y,P.z,D)}for(let _=0,g=R.length;_<g;++_){const b=R[_],D=b.start,O=b.count;for(let I=D,U=D+O;I<U;I+=3)p(t.getX(I+0)),p(t.getX(I+1)),p(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new on(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);const i=new K,o=new K,r=new K,a=new K,l=new K,c=new K,f=new K,d=new K;if(t)for(let h=0,u=t.count;h<u;h+=3){const x=t.getX(h+0),E=t.getX(h+1),v=t.getX(h+2);i.fromBufferAttribute(e,x),o.fromBufferAttribute(e,E),r.fromBufferAttribute(e,v),f.subVectors(r,o),d.subVectors(i,o),f.cross(d),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,E),c.fromBufferAttribute(n,v),a.add(f),l.add(f),c.add(f),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(E,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let h=0,u=e.count;h<u;h+=3)i.fromBufferAttribute(e,h+0),o.fromBufferAttribute(e,h+1),r.fromBufferAttribute(e,h+2),f.subVectors(r,o),d.subVectors(i,o),f.cross(d),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(a,l){const c=a.array,f=a.itemSize,d=a.normalized,h=new c.constructor(l.length*f);let u=0,x=0;for(let E=0,v=l.length;E<v;E++){a.isInterleavedBufferAttribute?u=l[E]*a.data.stride+a.offset:u=l[E]*f;for(let m=0;m<f;m++)h[x++]=c[u++]}return new on(h,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ke,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let f=0,d=c.length;f<d;f++){const h=c[f],u=t(h,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let d=0,h=c.length;d<h;d++){const u=c[d];f.push(u.toJSON(t.data))}f.length>0&&(i[l]=f,o=!0)}o&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const f=i[c];this.setAttribute(c,f.clone(e))}const o=t.morphAttributes;for(const c in o){const f=[],d=o[c];for(let h=0,u=d.length;h<u;h++)f.push(d[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,f=r.length;c<f;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const rf=new ve,Yi=new Fh,pr=new qo,af=new K,mr=new K,gr=new K,vr=new K,Da=new K,xr=new K,lf=new K,_r=new K;class fn extends Xe{constructor(t=new ke,e=new Be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(o&&a){xr.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const f=a[l],d=o[l];f!==0&&(Da.fromBufferAttribute(d,t),r?xr.addScaledVector(Da,f):xr.addScaledVector(Da.sub(e),f))}e.add(xr)}return e}raycast(t,e){const n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere),pr.applyMatrix4(o),Yi.copy(t.ray).recast(t.near),!(pr.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(pr,af)===null||Yi.origin.distanceToSquared(af)>(t.far-t.near)**2))&&(rf.copy(o).invert(),Yi.copy(t.ray).applyMatrix4(rf),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,n){let i;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,f=o.attributes.uv1,d=o.attributes.normal,h=o.groups,u=o.drawRange;if(a!==null)if(Array.isArray(r))for(let x=0,E=h.length;x<E;x++){const v=h[x],m=r[v.materialIndex],R=Math.max(v.start,u.start),P=Math.min(a.count,Math.min(v.start+v.count,u.start+u.count));for(let S=R,T=P;S<T;S+=3){const y=a.getX(S),p=a.getX(S+1),_=a.getX(S+2);i=yr(this,m,t,n,c,f,d,y,p,_),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=v.materialIndex,e.push(i))}}else{const x=Math.max(0,u.start),E=Math.min(a.count,u.start+u.count);for(let v=x,m=E;v<m;v+=3){const R=a.getX(v),P=a.getX(v+1),S=a.getX(v+2);i=yr(this,r,t,n,c,f,d,R,P,S),i&&(i.faceIndex=Math.floor(v/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let x=0,E=h.length;x<E;x++){const v=h[x],m=r[v.materialIndex],R=Math.max(v.start,u.start),P=Math.min(l.count,Math.min(v.start+v.count,u.start+u.count));for(let S=R,T=P;S<T;S+=3){const y=S,p=S+1,_=S+2;i=yr(this,m,t,n,c,f,d,y,p,_),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=v.materialIndex,e.push(i))}}else{const x=Math.max(0,u.start),E=Math.min(l.count,u.start+u.count);for(let v=x,m=E;v<m;v+=3){const R=v,P=v+1,S=v+2;i=yr(this,r,t,n,c,f,d,R,P,S),i&&(i.faceIndex=Math.floor(v/3),e.push(i))}}}}function m0(s,t,e,n,i,o,r,a){let l;if(t.side===hn?l=n.intersectTriangle(r,o,i,!0,a):l=n.intersectTriangle(i,o,r,t.side===Bi,a),l===null)return null;_r.copy(a),_r.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(_r);return c<e.near||c>e.far?null:{distance:c,point:_r.clone(),object:s}}function yr(s,t,e,n,i,o,r,a,l,c){s.getVertexPosition(a,mr),s.getVertexPosition(l,gr),s.getVertexPosition(c,vr);const f=m0(s,t,e,n,mr,gr,vr,lf);if(f){const d=new K;On.getBarycoord(lf,mr,gr,vr,d),i&&(f.uv=On.getInterpolatedAttribute(i,a,l,c,d,new Tt)),o&&(f.uv1=On.getInterpolatedAttribute(o,a,l,c,d,new Tt)),r&&(f.normal=On.getInterpolatedAttribute(r,a,l,c,d,new K),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new K,materialIndex:0};On.getNormal(mr,gr,vr,h.normal),f.face=h,f.barycoord=d}return f}class Gi extends ke{constructor(t=1,e=1,n=1,i=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:o,depthSegments:r};const a=this;i=Math.floor(i),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],f=[],d=[];let h=0,u=0;x("z","y","x",-1,-1,n,e,t,r,o,0),x("z","y","x",1,-1,n,e,-t,r,o,1),x("x","z","y",1,1,t,n,e,i,r,2),x("x","z","y",1,-1,t,n,-e,i,r,3),x("x","y","z",1,-1,t,e,n,i,o,4),x("x","y","z",-1,-1,t,e,-n,i,o,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(f,3)),this.setAttribute("uv",new ae(d,2));function x(E,v,m,R,P,S,T,y,p,_,g){const b=S/p,D=T/_,O=S/2,I=T/2,U=y/2,L=p+1,M=_+1;let w=0,A=0;const C=new K;for(let F=0;F<M;F++){const B=F*D-I;for(let N=0;N<L;N++){const X=N*b-O;C[E]=X*R,C[v]=B*P,C[m]=U,c.push(C.x,C.y,C.z),C[E]=0,C[v]=0,C[m]=y>0?1:-1,f.push(C.x,C.y,C.z),d.push(N/p),d.push(1-F/_),w+=1}}for(let F=0;F<_;F++)for(let B=0;B<p;B++){const N=h+B+L*F,X=h+B+L*(F+1),Y=h+(B+1)+L*(F+1),j=h+(B+1)+L*F;l.push(N,X,j),l.push(X,Y,j),A+=6}a.addGroup(u,A,g),u+=A,h+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function js(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function cn(s){const t={};for(let e=0;e<s.length;e++){const n=js(s[e]);for(const i in n)t[i]=n[i]}return t}function g0(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Vh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}const Hh={clone:js,merge:cn};var v0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,x0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gn extends jo{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=v0,this.fragmentShader=x0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=js(t.uniforms),this.uniformsGroups=g0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Gh extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Li=new K,cf=new Tt,ff=new Tt;class pn extends Gh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Io*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Mo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Io*2*Math.atan(Math.tan(Mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,cf,ff),e.subVectors(ff,cf)}setViewOffset(t,e,n,i,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Mo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,o=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Es=-90,Ts=1;class _0 extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new pn(Es,Ts,t,e);i.layers=this.layers,this.add(i);const o=new pn(Es,Ts,t,e);o.layers=this.layers,this.add(o);const r=new pn(Es,Ts,t,e);r.layers=this.layers,this.add(r);const a=new pn(Es,Ts,t,e);a.layers=this.layers,this.add(a);const l=new pn(Es,Ts,t,e);l.layers=this.layers,this.add(l);const c=new pn(Es,Ts,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,f]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const E=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,o),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=E,t.setRenderTarget(n,5,i),t.render(e,f),t.setRenderTarget(d,h,u),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class Wh extends rn{constructor(t=[],e=Gs,n,i,o,r,a,l,c,f){super(t,e,n,i,o,r,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class y0 extends ki{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Wh(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Gi(5,5,5),o=new Gn({name:"CubemapFromEquirect",uniforms:js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:Fi});o.uniforms.tEquirect.value=e;const r=new fn(i,o),a=e.minFilter;return e.minFilter===ss&&(e.minFilter=$n),new _0(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(o)}}class mn extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const M0={type:"move"};class Na{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const E of t.hand.values()){const v=e.getJointPose(E,n),m=this._getHandJoint(c,E);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}const f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=f.position.distanceTo(d.position),u=.02,x=.005;c.inputState.pinching&&h>u+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=u-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(M0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ac{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Qt(t),this.density=e}clone(){return new ac(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class S0 extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class b0 extends rn{constructor(t=null,e=1,n=1,i,o,r,a,l,c=bn,f=bn,d,h){super(null,r,a,l,c,f,i,o,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class hf extends on{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const As=new ve,uf=new ve,Mr=[],df=new Ei,w0=new ve,co=new fn,fo=new qo;class lc extends fn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new hf(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,w0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,As),df.copy(t.boundingBox).applyMatrix4(As),this.boundingBox.union(df)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qo),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,As),fo.copy(t.boundingSphere).applyMatrix4(As),this.boundingSphere.union(fo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(co.geometry=this.geometry,co.material=this.material,co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fo.copy(this.boundingSphere),fo.applyMatrix4(n),t.ray.intersectsSphere(fo)!==!1))for(let o=0;o<i;o++){this.getMatrixAt(o,As),uf.multiplyMatrices(n,As),co.matrixWorld=uf,co.raycast(t,Mr);for(let r=0,a=Mr.length;r<a;r++){const l=Mr[r];l.instanceId=o,l.object=this,e.push(l)}Mr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new hf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new b0(new Float32Array(i*this.count),i,this.count,ec,Jn));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=i*t;o[l]=a,o.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ua=new K,E0=new K,T0=new ne;let Di=class{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Ua.subVectors(n,e).cross(E0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ua),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/i;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||T0.getNormalMatrix(t),i=this.coplanarPoint(Ua).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}};const Zi=new qo,A0=new Tt(.5,.5),Sr=new K;class cc{constructor(t=new Di,e=new Di,n=new Di,i=new Di,o=new Di,r=new Di){this.planes=[t,e,n,i,o,r]}set(t,e,n,i,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn,n=!1){const i=this.planes,o=t.elements,r=o[0],a=o[1],l=o[2],c=o[3],f=o[4],d=o[5],h=o[6],u=o[7],x=o[8],E=o[9],v=o[10],m=o[11],R=o[12],P=o[13],S=o[14],T=o[15];if(i[0].setComponents(c-r,u-f,m-x,T-R).normalize(),i[1].setComponents(c+r,u+f,m+x,T+R).normalize(),i[2].setComponents(c+a,u+d,m+E,T+P).normalize(),i[3].setComponents(c-a,u-d,m-E,T-P).normalize(),n)i[4].setComponents(l,h,v,S).normalize(),i[5].setComponents(c-l,u-h,m-v,T-S).normalize();else if(i[4].setComponents(c-l,u-h,m-v,T-S).normalize(),e===Qn)i[5].setComponents(c+l,u+h,m+v,T+S).normalize();else if(e===Gr)i[5].setComponents(l,h,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){Zi.center.set(0,0,0);const e=A0.distanceTo(t.center);return Zi.radius=.7071067811865476+e,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Sr.x=i.normal.x>0?t.max.x:t.min.x,Sr.y=i.normal.y>0?t.max.y:t.min.y,Sr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Sr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class R0 extends rn{constructor(t,e,n,i,o,r,a,l,c){super(t,e,n,i,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Xh extends rn{constructor(t,e,n=fs,i,o,r,a=bn,l=bn,c,f=Po,d=1){if(f!==Po&&f!==Lo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:d};super(h,i,o,r,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class qh extends rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class je extends ke{constructor(t=1,e=1,n=1,i=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),o=Math.floor(o);const f=[],d=[],h=[],u=[];let x=0;const E=[],v=n/2;let m=0;R(),r===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(f),this.setAttribute("position",new ae(d,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2));function R(){const S=new K,T=new K;let y=0;const p=(e-t)/n;for(let _=0;_<=o;_++){const g=[],b=_/o,D=b*(e-t)+t;for(let O=0;O<=i;O++){const I=O/i,U=I*l+a,L=Math.sin(U),M=Math.cos(U);T.x=D*L,T.y=-b*n+v,T.z=D*M,d.push(T.x,T.y,T.z),S.set(L,p,M).normalize(),h.push(S.x,S.y,S.z),u.push(I,1-b),g.push(x++)}E.push(g)}for(let _=0;_<i;_++)for(let g=0;g<o;g++){const b=E[g][_],D=E[g+1][_],O=E[g+1][_+1],I=E[g][_+1];(t>0||g!==0)&&(f.push(b,D,I),y+=3),(e>0||g!==o-1)&&(f.push(D,O,I),y+=3)}c.addGroup(m,y,0),m+=y}function P(S){const T=x,y=new Tt,p=new K;let _=0;const g=S===!0?t:e,b=S===!0?1:-1;for(let O=1;O<=i;O++)d.push(0,v*b,0),h.push(0,b,0),u.push(.5,.5),x++;const D=x;for(let O=0;O<=i;O++){const U=O/i*l+a,L=Math.cos(U),M=Math.sin(U);p.x=g*M,p.y=v*b,p.z=g*L,d.push(p.x,p.y,p.z),h.push(0,b,0),y.x=L*.5+.5,y.y=M*.5*b+.5,u.push(y.x,y.y),x++}for(let O=0;O<i;O++){const I=T+O,U=D+O;S===!0?f.push(U,U+1,I):f.push(U+1,U,I),_+=3}c.addGroup(m,_,S===!0?1:2),m+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new je(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class fc extends je{constructor(t=1,e=1,n=32,i=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new fc(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class hc extends ke{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const o=[],r=[];a(i),c(n),f(),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(o.slice(),3)),this.setAttribute("uv",new ae(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(R){const P=new K,S=new K,T=new K;for(let y=0;y<e.length;y+=3)u(e[y+0],P),u(e[y+1],S),u(e[y+2],T),l(P,S,T,R)}function l(R,P,S,T){const y=T+1,p=[];for(let _=0;_<=y;_++){p[_]=[];const g=R.clone().lerp(S,_/y),b=P.clone().lerp(S,_/y),D=y-_;for(let O=0;O<=D;O++)O===0&&_===y?p[_][O]=g:p[_][O]=g.clone().lerp(b,O/D)}for(let _=0;_<y;_++)for(let g=0;g<2*(y-_)-1;g++){const b=Math.floor(g/2);g%2===0?(h(p[_][b+1]),h(p[_+1][b]),h(p[_][b])):(h(p[_][b+1]),h(p[_+1][b+1]),h(p[_+1][b]))}}function c(R){const P=new K;for(let S=0;S<o.length;S+=3)P.x=o[S+0],P.y=o[S+1],P.z=o[S+2],P.normalize().multiplyScalar(R),o[S+0]=P.x,o[S+1]=P.y,o[S+2]=P.z}function f(){const R=new K;for(let P=0;P<o.length;P+=3){R.x=o[P+0],R.y=o[P+1],R.z=o[P+2];const S=v(R)/2/Math.PI+.5,T=m(R)/Math.PI+.5;r.push(S,1-T)}x(),d()}function d(){for(let R=0;R<r.length;R+=6){const P=r[R+0],S=r[R+2],T=r[R+4],y=Math.max(P,S,T),p=Math.min(P,S,T);y>.9&&p<.1&&(P<.2&&(r[R+0]+=1),S<.2&&(r[R+2]+=1),T<.2&&(r[R+4]+=1))}}function h(R){o.push(R.x,R.y,R.z)}function u(R,P){const S=R*3;P.x=t[S+0],P.y=t[S+1],P.z=t[S+2]}function x(){const R=new K,P=new K,S=new K,T=new K,y=new Tt,p=new Tt,_=new Tt;for(let g=0,b=0;g<o.length;g+=9,b+=6){R.set(o[g+0],o[g+1],o[g+2]),P.set(o[g+3],o[g+4],o[g+5]),S.set(o[g+6],o[g+7],o[g+8]),y.set(r[b+0],r[b+1]),p.set(r[b+2],r[b+3]),_.set(r[b+4],r[b+5]),T.copy(R).add(P).add(S).divideScalar(3);const D=v(T);E(y,b+0,R,D),E(p,b+2,P,D),E(_,b+4,S,D)}}function E(R,P,S,T){T<0&&R.x===1&&(r[P]=R.x-1),S.x===0&&S.z===0&&(r[P]=T/2/Math.PI+.5)}function v(R){return Math.atan2(R.z,-R.x)}function m(R){return Math.atan2(-R.y,Math.sqrt(R.x*R.x+R.z*R.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hc(t.vertices,t.indices,t.radius,t.details)}}class uc extends hc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new uc(t.radius,t.detail)}}class oi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(i),e.push(o),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(o-1);const f=n[i],h=n[i+1]-f,u=(r-f)/h;return(i+u)/(o-1)}getTangent(t,e){let i=t-1e-4,o=t+1e-4;i<0&&(i=0),o>1&&(o=1);const r=this.getPoint(i),a=this.getPoint(o),l=e||(r.isVector2?new Tt:new K);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new K,i=[],o=[],r=[],a=new K,l=new ve;for(let u=0;u<=t;u++){const x=u/t;i[u]=this.getTangentAt(x,new K)}o[0]=new K,r[0]=new K;let c=Number.MAX_VALUE;const f=Math.abs(i[0].x),d=Math.abs(i[0].y),h=Math.abs(i[0].z);f<=c&&(c=f,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),o[0].crossVectors(i[0],a),r[0].crossVectors(i[0],o[0]);for(let u=1;u<=t;u++){if(o[u]=o[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(se(i[u-1].dot(i[u]),-1,1));o[u].applyMatrix4(l.makeRotationAxis(a,x))}r[u].crossVectors(i[u],o[u])}if(e===!0){let u=Math.acos(se(o[0].dot(o[t]),-1,1));u/=t,i[0].dot(a.crossVectors(o[0],o[t]))>0&&(u=-u);for(let x=1;x<=t;x++)o[x].applyMatrix4(l.makeRotationAxis(i[x],u*x)),r[x].crossVectors(i[x],o[x])}return{tangents:i,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class dc extends oi{constructor(t=0,e=0,n=1,i=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Tt){const n=e,i=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=i;for(;o>i;)o-=i;o<Number.EPSILON&&(r?o=0:o=i),this.aClockwise===!0&&!r&&(o===i?o=-i:o=o-i);const a=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,u=c-this.aY;l=h*f-u*d+this.aX,c=h*d+u*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class C0 extends dc{constructor(t,e,n,i,o,r){super(t,e,n,n,i,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function pc(){let s=0,t=0,e=0,n=0;function i(o,r,a,l){s=o,t=a,e=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){i(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,f,d){let h=(r-o)/c-(a-o)/(c+f)+(a-r)/f,u=(a-r)/f-(l-r)/(f+d)+(l-a)/d;h*=f,u*=f,i(r,a,h,u)},calc:function(o){const r=o*o,a=r*o;return s+t*o+e*r+n*a}}}const br=new K,Fa=new pc,Oa=new pc,za=new pc;class Us extends oi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new K){const n=e,i=this.points,o=i.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,f;this.closed||a>0?c=i[(a-1)%o]:(br.subVectors(i[0],i[1]).add(i[0]),c=br);const d=i[a%o],h=i[(a+1)%o];if(this.closed||a+2<o?f=i[(a+2)%o]:(br.subVectors(i[o-1],i[o-2]).add(i[o-1]),f=br),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let x=Math.pow(c.distanceToSquared(d),u),E=Math.pow(d.distanceToSquared(h),u),v=Math.pow(h.distanceToSquared(f),u);E<1e-4&&(E=1),x<1e-4&&(x=E),v<1e-4&&(v=E),Fa.initNonuniformCatmullRom(c.x,d.x,h.x,f.x,x,E,v),Oa.initNonuniformCatmullRom(c.y,d.y,h.y,f.y,x,E,v),za.initNonuniformCatmullRom(c.z,d.z,h.z,f.z,x,E,v)}else this.curveType==="catmullrom"&&(Fa.initCatmullRom(c.x,d.x,h.x,f.x,this.tension),Oa.initCatmullRom(c.y,d.y,h.y,f.y,this.tension),za.initCatmullRom(c.z,d.z,h.z,f.z,this.tension));return n.set(Fa.calc(l),Oa.calc(l),za.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new K().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function pf(s,t,e,n,i){const o=(n-t)*.5,r=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+o+r)*l+(-3*e+3*n-2*o-r)*a+o*s+e}function P0(s,t){const e=1-s;return e*e*t}function L0(s,t){return 2*(1-s)*s*t}function I0(s,t){return s*s*t}function bo(s,t,e,n){return P0(s,t)+L0(s,e)+I0(s,n)}function D0(s,t){const e=1-s;return e*e*e*t}function N0(s,t){const e=1-s;return 3*e*e*s*t}function U0(s,t){return 3*(1-s)*s*s*t}function F0(s,t){return s*s*s*t}function wo(s,t,e,n,i){return D0(s,t)+N0(s,e)+U0(s,n)+F0(s,i)}class jh extends oi{constructor(t=new Tt,e=new Tt,n=new Tt,i=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Tt){const n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(wo(t,i.x,o.x,r.x,a.x),wo(t,i.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class O0 extends oi{constructor(t=new K,e=new K,n=new K,i=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new K){const n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(wo(t,i.x,o.x,r.x,a.x),wo(t,i.y,o.y,r.y,a.y),wo(t,i.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Yh extends oi{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class z0 extends oi{constructor(t=new K,e=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new K){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new K){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zh extends oi{constructor(t=new Tt,e=new Tt,n=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Tt){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(bo(t,i.x,o.x,r.x),bo(t,i.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kh extends oi{constructor(t=new K,e=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new K){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(bo(t,i.x,o.x,r.x),bo(t,i.y,o.y,r.y),bo(t,i.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $h extends oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){const n=e,i=this.points,o=(i.length-1)*t,r=Math.floor(o),a=o-r,l=i[r===0?r:r-1],c=i[r],f=i[r>i.length-2?i.length-1:r+1],d=i[r>i.length-3?i.length-1:r+2];return n.set(pf(a,l.x,c.x,f.x,d.x),pf(a,l.y,c.y,f.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new Tt().fromArray(i))}return this}}var Xr=Object.freeze({__proto__:null,ArcCurve:C0,CatmullRomCurve3:Us,CubicBezierCurve:jh,CubicBezierCurve3:O0,EllipseCurve:dc,LineCurve:Yh,LineCurve3:z0,QuadraticBezierCurve:Zh,QuadraticBezierCurve3:Kh,SplineCurve:$h});class B0 extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let o=0;for(;o<i.length;){if(i[o]>=n){const r=i[o]-n,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,o=this.curves;i<o.length;i++){const r=o[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const f=l[c];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Xr[i.type]().fromJSON(i))}return this}}class mf extends B0{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Yh(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const o=new Zh(this.currentPoint.clone(),new Tt(t,e),new Tt(n,i));return this.curves.push(o),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,o,r){const a=new jh(this.currentPoint.clone(),new Tt(t,e),new Tt(n,i),new Tt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new $h(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,o,r),this}absarc(t,e,n,i,o,r){return this.absellipse(t,e,n,n,i,o,r),this}ellipse(t,e,n,i,o,r,a,l){const c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,n,i,o,r,a,l),this}absellipse(t,e,n,i,o,r,a,l){const c=new dc(t,e,n,i,o,r,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}let Ys=class extends mf{constructor(t){super(t),this.uuid=us(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new mf().fromJSON(i))}return this}};function k0(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let o=Jh(s,0,i,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,l,c;if(n&&(o=X0(s,t,o,e)),s.length>80*e){a=1/0,l=1/0;let f=-1/0,d=-1/0;for(let h=e;h<i;h+=e){const u=s[h],x=s[h+1];u<a&&(a=u),x<l&&(l=x),u>f&&(f=u),x>d&&(d=x)}c=Math.max(f-a,d-l),c=c!==0?32767/c:0}return No(o,r,e,a,l,c,0),r}function Jh(s,t,e,n,i){let o;if(i===np(s,t,e,n)>0)for(let r=t;r<e;r+=n)o=gf(r/n|0,s[r],s[r+1],o);else for(let r=e-n;r>=t;r-=n)o=gf(r/n|0,s[r],s[r+1],o);return o&&Zs(o,o.next)&&(Fo(o),o=o.next),o}function hs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Zs(e,e.next)||Ie(e.prev,e,e.next)===0)){if(Fo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function No(s,t,e,n,i,o,r){if(!s)return;!r&&o&&K0(s,n,i,o);let a=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(o?H0(s,n,i,o):V0(s)){t.push(l.i,s.i,c.i),Fo(s),s=c.next,a=c.next;continue}if(s=c,s===a){r?r===1?(s=G0(hs(s),t),No(s,t,e,n,i,o,2)):r===2&&W0(s,t,e,n,i,o):No(hs(s),t,e,n,i,o,1);break}}}function V0(s){const t=s.prev,e=s,n=s.next;if(Ie(t,e,n)>=0)return!1;const i=t.x,o=e.x,r=n.x,a=t.y,l=e.y,c=n.y,f=Math.min(i,o,r),d=Math.min(a,l,c),h=Math.max(i,o,r),u=Math.max(a,l,c);let x=n.next;for(;x!==t;){if(x.x>=f&&x.x<=h&&x.y>=d&&x.y<=u&&xo(i,a,o,l,r,c,x.x,x.y)&&Ie(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function H0(s,t,e,n){const i=s.prev,o=s,r=s.next;if(Ie(i,o,r)>=0)return!1;const a=i.x,l=o.x,c=r.x,f=i.y,d=o.y,h=r.y,u=Math.min(a,l,c),x=Math.min(f,d,h),E=Math.max(a,l,c),v=Math.max(f,d,h),m=Hl(u,x,t,e,n),R=Hl(E,v,t,e,n);let P=s.prevZ,S=s.nextZ;for(;P&&P.z>=m&&S&&S.z<=R;){if(P.x>=u&&P.x<=E&&P.y>=x&&P.y<=v&&P!==i&&P!==r&&xo(a,f,l,d,c,h,P.x,P.y)&&Ie(P.prev,P,P.next)>=0||(P=P.prevZ,S.x>=u&&S.x<=E&&S.y>=x&&S.y<=v&&S!==i&&S!==r&&xo(a,f,l,d,c,h,S.x,S.y)&&Ie(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;P&&P.z>=m;){if(P.x>=u&&P.x<=E&&P.y>=x&&P.y<=v&&P!==i&&P!==r&&xo(a,f,l,d,c,h,P.x,P.y)&&Ie(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;S&&S.z<=R;){if(S.x>=u&&S.x<=E&&S.y>=x&&S.y<=v&&S!==i&&S!==r&&xo(a,f,l,d,c,h,S.x,S.y)&&Ie(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function G0(s,t){let e=s;do{const n=e.prev,i=e.next.next;!Zs(n,i)&&tu(n,e,e.next,i)&&Uo(n,i)&&Uo(i,n)&&(t.push(n.i,e.i,i.i),Fo(e),Fo(e.next),e=s=i),e=e.next}while(e!==s);return hs(e)}function W0(s,t,e,n,i,o){let r=s;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Q0(r,a)){let l=eu(r,a);r=hs(r,r.next),l=hs(l,l.next),No(r,t,e,n,i,o,0),No(l,t,e,n,i,o,0);return}a=a.next}r=r.next}while(r!==s)}function X0(s,t,e,n){const i=[];for(let o=0,r=t.length;o<r;o++){const a=t[o]*n,l=o<r-1?t[o+1]*n:s.length,c=Jh(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(J0(c))}i.sort(q0);for(let o=0;o<i.length;o++)e=j0(i[o],e);return e}function q0(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function j0(s,t){const e=Y0(s,t);if(!e)return t;const n=eu(e,s);return hs(n,n.next),hs(e,e.next)}function Y0(s,t){let e=t;const n=s.x,i=s.y;let o=-1/0,r;if(Zs(s,e))return e;do{if(Zs(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>o&&(o=d,r=e.x<e.next.x?e:e.next,d===n))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,l=r.x,c=r.y;let f=1/0;e=r;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Qh(i<c?n:o,i,l,c,i<c?o:n,i,e.x,e.y)){const d=Math.abs(i-e.y)/(n-e.x);Uo(e,s)&&(d<f||d===f&&(e.x>r.x||e.x===r.x&&Z0(r,e)))&&(r=e,f=d)}e=e.next}while(e!==a);return r}function Z0(s,t){return Ie(s.prev,s,t.prev)<0&&Ie(t.next,s,s.next)<0}function K0(s,t,e,n){let i=s;do i.z===0&&(i.z=Hl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,$0(i)}function $0(s){let t,e=1;do{let n=s,i;s=null;let o=null;for(t=0;n;){t++;let r=n,a=0;for(let c=0;c<e&&(a++,r=r.nextZ,!!r);c++);let l=e;for(;a>0||l>0&&r;)a!==0&&(l===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,a--):(i=r,r=r.nextZ,l--),o?o.nextZ=i:s=i,i.prevZ=o,o=i;n=r}o.nextZ=null,e*=2}while(t>1);return s}function Hl(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function J0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Qh(s,t,e,n,i,o,r,a){return(i-r)*(t-a)>=(s-r)*(o-a)&&(s-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(i-r)*(n-a)}function xo(s,t,e,n,i,o,r,a){return!(s===r&&t===a)&&Qh(s,t,e,n,i,o,r,a)}function Q0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!tp(s,t)&&(Uo(s,t)&&Uo(t,s)&&ep(s,t)&&(Ie(s.prev,s,t.prev)||Ie(s,t.prev,t))||Zs(s,t)&&Ie(s.prev,s,s.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Zs(s,t){return s.x===t.x&&s.y===t.y}function tu(s,t,e,n){const i=Er(Ie(s,t,e)),o=Er(Ie(s,t,n)),r=Er(Ie(e,n,s)),a=Er(Ie(e,n,t));return!!(i!==o&&r!==a||i===0&&wr(s,e,t)||o===0&&wr(s,n,t)||r===0&&wr(e,s,n)||a===0&&wr(e,t,n))}function wr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Er(s){return s>0?1:s<0?-1:0}function tp(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&tu(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Uo(s,t){return Ie(s.prev,s,s.next)<0?Ie(s,t,s.next)>=0&&Ie(s,s.prev,t)>=0:Ie(s,t,s.prev)<0||Ie(s,s.next,t)<0}function ep(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,o=(s.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&i<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function eu(s,t){const e=Gl(s.i,s.x,s.y),n=Gl(t.i,t.x,t.y),i=s.next,o=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function gf(s,t,e,n){const i=Gl(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Fo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Gl(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function np(s,t,e,n){let i=0;for(let o=t,r=e-n;o<e;o+=n)i+=(s[r]-s[o])*(s[o+1]+s[r+1]),r=o;return i}class ip{static triangulate(t,e,n=2){return k0(t,e,n)}}class Mi{static area(t){const e=t.length;let n=0;for(let i=e-1,o=0;o<e;i=o++)n+=t[i].x*t[o].y-t[o].x*t[i].y;return n*.5}static isClockWise(t){return Mi.area(t)<0}static triangulateShape(t,e){const n=[],i=[],o=[];vf(t),xf(n,t);let r=t.length;e.forEach(vf);for(let l=0;l<e.length;l++)i.push(r),r+=e[l].length,xf(n,e[l]);const a=ip.triangulate(n,i);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}}function vf(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function xf(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class $r extends ke{constructor(t=new Ys([new Tt(.5,.5),new Tt(-.5,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new ae(i,3)),this.setAttribute("uv",new ae(o,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:u-.1,E=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,R=e.UVGenerator!==void 0?e.UVGenerator:sp;let P,S=!1,T,y,p,_;m&&(P=m.getSpacedPoints(f),S=!0,h=!1,T=m.computeFrenetFrames(f,!1),y=new K,p=new K,_=new K),h||(v=0,u=0,x=0,E=0);const g=a.extractPoints(c);let b=g.shape;const D=g.holes;if(!Mi.isClockWise(b)){b=b.reverse();for(let ot=0,et=D.length;ot<et;ot++){const rt=D[ot];Mi.isClockWise(rt)&&(D[ot]=rt.reverse())}}function I(ot){const rt=10000000000000001e-36;let at=ot[0];for(let vt=1;vt<=ot.length;vt++){const pt=vt%ot.length,yt=ot[pt],Ut=yt.x-at.x,Nt=yt.y-at.y,W=Ut*Ut+Nt*Nt,z=Math.max(Math.abs(yt.x),Math.abs(yt.y),Math.abs(at.x),Math.abs(at.y)),Q=rt*z*z;if(W<=Q){ot.splice(pt,1),vt--;continue}at=yt}}I(b),D.forEach(I);const U=D.length,L=b;for(let ot=0;ot<U;ot++){const et=D[ot];b=b.concat(et)}function M(ot,et,rt){return et||console.error("THREE.ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(et,rt)}const w=b.length;function A(ot,et,rt){let at,vt,pt;const yt=ot.x-et.x,Ut=ot.y-et.y,Nt=rt.x-ot.x,W=rt.y-ot.y,z=yt*yt+Ut*Ut,Q=yt*W-Ut*Nt;if(Math.abs(Q)>Number.EPSILON){const lt=Math.sqrt(z),xt=Math.sqrt(Nt*Nt+W*W),dt=et.x-Ut/lt,Wt=et.y+yt/lt,At=rt.x-W/xt,Vt=rt.y+Nt/xt,Ht=((At-dt)*W-(Vt-Wt)*Nt)/(yt*W-Ut*Nt);at=dt+yt*Ht-ot.x,vt=Wt+Ut*Ht-ot.y;const Mt=at*at+vt*vt;if(Mt<=2)return new Tt(at,vt);pt=Math.sqrt(Mt/2)}else{let lt=!1;yt>Number.EPSILON?Nt>Number.EPSILON&&(lt=!0):yt<-Number.EPSILON?Nt<-Number.EPSILON&&(lt=!0):Math.sign(Ut)===Math.sign(W)&&(lt=!0),lt?(at=-Ut,vt=yt,pt=Math.sqrt(z)):(at=yt,vt=Ut,pt=Math.sqrt(z/2))}return new Tt(at/pt,vt/pt)}const C=[];for(let ot=0,et=L.length,rt=et-1,at=ot+1;ot<et;ot++,rt++,at++)rt===et&&(rt=0),at===et&&(at=0),C[ot]=A(L[ot],L[rt],L[at]);const F=[];let B,N=C.concat();for(let ot=0,et=U;ot<et;ot++){const rt=D[ot];B=[];for(let at=0,vt=rt.length,pt=vt-1,yt=at+1;at<vt;at++,pt++,yt++)pt===vt&&(pt=0),yt===vt&&(yt=0),B[at]=A(rt[at],rt[pt],rt[yt]);F.push(B),N=N.concat(B)}let X;if(v===0)X=Mi.triangulateShape(L,D);else{const ot=[],et=[];for(let rt=0;rt<v;rt++){const at=rt/v,vt=u*Math.cos(at*Math.PI/2),pt=x*Math.sin(at*Math.PI/2)+E;for(let yt=0,Ut=L.length;yt<Ut;yt++){const Nt=M(L[yt],C[yt],pt);tt(Nt.x,Nt.y,-vt),at===0&&ot.push(Nt)}for(let yt=0,Ut=U;yt<Ut;yt++){const Nt=D[yt];B=F[yt];const W=[];for(let z=0,Q=Nt.length;z<Q;z++){const lt=M(Nt[z],B[z],pt);tt(lt.x,lt.y,-vt),at===0&&W.push(lt)}at===0&&et.push(W)}}X=Mi.triangulateShape(ot,et)}const Y=X.length,j=x+E;for(let ot=0;ot<w;ot++){const et=h?M(b[ot],N[ot],j):b[ot];S?(p.copy(T.normals[0]).multiplyScalar(et.x),y.copy(T.binormals[0]).multiplyScalar(et.y),_.copy(P[0]).add(p).add(y),tt(_.x,_.y,_.z)):tt(et.x,et.y,0)}for(let ot=1;ot<=f;ot++)for(let et=0;et<w;et++){const rt=h?M(b[et],N[et],j):b[et];S?(p.copy(T.normals[ot]).multiplyScalar(rt.x),y.copy(T.binormals[ot]).multiplyScalar(rt.y),_.copy(P[ot]).add(p).add(y),tt(_.x,_.y,_.z)):tt(rt.x,rt.y,d/f*ot)}for(let ot=v-1;ot>=0;ot--){const et=ot/v,rt=u*Math.cos(et*Math.PI/2),at=x*Math.sin(et*Math.PI/2)+E;for(let vt=0,pt=L.length;vt<pt;vt++){const yt=M(L[vt],C[vt],at);tt(yt.x,yt.y,d+rt)}for(let vt=0,pt=D.length;vt<pt;vt++){const yt=D[vt];B=F[vt];for(let Ut=0,Nt=yt.length;Ut<Nt;Ut++){const W=M(yt[Ut],B[Ut],at);S?tt(W.x,W.y+P[f-1].y,P[f-1].x+rt):tt(W.x,W.y,d+rt)}}}H(),q();function H(){const ot=i.length/3;if(h){let et=0,rt=w*et;for(let at=0;at<Y;at++){const vt=X[at];it(vt[2]+rt,vt[1]+rt,vt[0]+rt)}et=f+v*2,rt=w*et;for(let at=0;at<Y;at++){const vt=X[at];it(vt[0]+rt,vt[1]+rt,vt[2]+rt)}}else{for(let et=0;et<Y;et++){const rt=X[et];it(rt[2],rt[1],rt[0])}for(let et=0;et<Y;et++){const rt=X[et];it(rt[0]+w*f,rt[1]+w*f,rt[2]+w*f)}}n.addGroup(ot,i.length/3-ot,0)}function q(){const ot=i.length/3;let et=0;Z(L,et),et+=L.length;for(let rt=0,at=D.length;rt<at;rt++){const vt=D[rt];Z(vt,et),et+=vt.length}n.addGroup(ot,i.length/3-ot,1)}function Z(ot,et){let rt=ot.length;for(;--rt>=0;){const at=rt;let vt=rt-1;vt<0&&(vt=ot.length-1);for(let pt=0,yt=f+v*2;pt<yt;pt++){const Ut=w*pt,Nt=w*(pt+1),W=et+at+Ut,z=et+vt+Ut,Q=et+vt+Nt,lt=et+at+Nt;_t(W,z,Q,lt)}}}function tt(ot,et,rt){l.push(ot),l.push(et),l.push(rt)}function it(ot,et,rt){mt(ot),mt(et),mt(rt);const at=i.length/3,vt=R.generateTopUV(n,i,at-3,at-2,at-1);G(vt[0]),G(vt[1]),G(vt[2])}function _t(ot,et,rt,at){mt(ot),mt(et),mt(at),mt(et),mt(rt),mt(at);const vt=i.length/3,pt=R.generateSideWallUV(n,i,vt-6,vt-3,vt-2,vt-1);G(pt[0]),G(pt[1]),G(pt[3]),G(pt[1]),G(pt[2]),G(pt[3])}function mt(ot){i.push(l[ot*3+0]),i.push(l[ot*3+1]),i.push(l[ot*3+2])}function G(ot){o.push(ot.x),o.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return op(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Xr[i.type]().fromJSON(i)),new $r(n,t.options)}}const sp={generateTopUV:function(s,t,e,n,i){const o=t[e*3],r=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],f=t[i*3+1];return[new Tt(o,r),new Tt(a,l),new Tt(c,f)]},generateSideWallUV:function(s,t,e,n,i,o){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],f=t[n*3+1],d=t[n*3+2],h=t[i*3],u=t[i*3+1],x=t[i*3+2],E=t[o*3],v=t[o*3+1],m=t[o*3+2];return Math.abs(a-f)<Math.abs(r-c)?[new Tt(r,1-l),new Tt(c,1-d),new Tt(h,1-x),new Tt(E,1-m)]:[new Tt(a,1-l),new Tt(f,1-d),new Tt(u,1-x),new Tt(v,1-m)]}};function op(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const o=s[n];e.shapes.push(o.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ni extends ke{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const o=t/2,r=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,f=l+1,d=t/a,h=e/l,u=[],x=[],E=[],v=[];for(let m=0;m<f;m++){const R=m*h-r;for(let P=0;P<c;P++){const S=P*d-o;x.push(S,-R,0),E.push(0,0,1),v.push(P/a),v.push(1-m/l)}}for(let m=0;m<l;m++)for(let R=0;R<a;R++){const P=R+c*m,S=R+c*(m+1),T=R+1+c*(m+1),y=R+1+c*m;u.push(P,S,y),u.push(S,T,y)}this.setIndex(u),this.setAttribute("position",new ae(x,3)),this.setAttribute("normal",new ae(E,3)),this.setAttribute("uv",new ae(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ni(t.width,t.height,t.widthSegments,t.heightSegments)}}class Yo extends ke{constructor(t=.5,e=1,n=32,i=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:o,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],f=[];let d=t;const h=(e-t)/i,u=new K,x=new Tt;for(let E=0;E<=i;E++){for(let v=0;v<=n;v++){const m=o+v/n*r;u.x=d*Math.cos(m),u.y=d*Math.sin(m),l.push(u.x,u.y,u.z),c.push(0,0,1),x.x=(u.x/e+1)/2,x.y=(u.y/e+1)/2,f.push(x.x,x.y)}d+=h}for(let E=0;E<i;E++){const v=E*(n+1);for(let m=0;m<n;m++){const R=m+v,P=R,S=R+n+1,T=R+n+2,y=R+1;a.push(P,S,y),a.push(S,T,y)}}this.setIndex(a),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Jr extends ke{constructor(t=new Ys([new Tt(0,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],o=[],r=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let f=0;f<t.length;f++)c(t[f]),this.addGroup(a,l,f),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ae(i,3)),this.setAttribute("normal",new ae(o,3)),this.setAttribute("uv",new ae(r,2));function c(f){const d=i.length/3,h=f.extractPoints(e);let u=h.shape;const x=h.holes;Mi.isClockWise(u)===!1&&(u=u.reverse());for(let v=0,m=x.length;v<m;v++){const R=x[v];Mi.isClockWise(R)===!0&&(x[v]=R.reverse())}const E=Mi.triangulateShape(u,x);for(let v=0,m=x.length;v<m;v++){const R=x[v];u=u.concat(R)}for(let v=0,m=u.length;v<m;v++){const R=u[v];i.push(R.x,R.y,0),o.push(0,0,1),r.push(R.x,R.y)}for(let v=0,m=E.length;v<m;v++){const R=E[v],P=R[0]+d,S=R[1]+d,T=R[2]+d;n.push(P,S,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return rp(e,t)}static fromJSON(t,e){const n=[];for(let i=0,o=t.shapes.length;i<o;i++){const r=e[t.shapes[i]];n.push(r)}return new Jr(n,t.curveSegments)}}function rp(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class Ln extends ke{constructor(t=1,e=32,n=16,i=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const f=[],d=new K,h=new K,u=[],x=[],E=[],v=[];for(let m=0;m<=n;m++){const R=[],P=m/n;let S=0;m===0&&r===0?S=.5/e:m===n&&l===Math.PI&&(S=-.5/e);for(let T=0;T<=e;T++){const y=T/e;d.x=-t*Math.cos(i+y*o)*Math.sin(r+P*a),d.y=t*Math.cos(r+P*a),d.z=t*Math.sin(i+y*o)*Math.sin(r+P*a),x.push(d.x,d.y,d.z),h.copy(d).normalize(),E.push(h.x,h.y,h.z),v.push(y+S,1-P),R.push(c++)}f.push(R)}for(let m=0;m<n;m++)for(let R=0;R<e;R++){const P=f[m][R+1],S=f[m][R],T=f[m+1][R],y=f[m+1][R+1];(m!==0||r>0)&&u.push(P,S,y),(m!==n-1||l<Math.PI)&&u.push(S,T,y)}this.setIndex(u),this.setAttribute("position",new ae(x,3)),this.setAttribute("normal",new ae(E,3)),this.setAttribute("uv",new ae(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ln(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Zo extends ke{constructor(t=1,e=.4,n=12,i=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:o},n=Math.floor(n),i=Math.floor(i);const r=[],a=[],l=[],c=[],f=new K,d=new K,h=new K;for(let u=0;u<=n;u++)for(let x=0;x<=i;x++){const E=x/i*o,v=u/n*Math.PI*2;d.x=(t+e*Math.cos(v))*Math.cos(E),d.y=(t+e*Math.cos(v))*Math.sin(E),d.z=e*Math.sin(v),a.push(d.x,d.y,d.z),f.x=t*Math.cos(E),f.y=t*Math.sin(E),h.subVectors(d,f).normalize(),l.push(h.x,h.y,h.z),c.push(x/i),c.push(u/n)}for(let u=1;u<=n;u++)for(let x=1;x<=i;x++){const E=(i+1)*u+x-1,v=(i+1)*(u-1)+x-1,m=(i+1)*(u-1)+x,R=(i+1)*u+x;r.push(E,v,R),r.push(v,m,R)}this.setIndex(r),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zo(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Qr extends ke{constructor(t=new Kh(new K(-1,-1,0),new K(-1,1,0),new K(1,1,0)),e=64,n=1,i=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new K,l=new K,c=new Tt;let f=new K;const d=[],h=[],u=[],x=[];E(),this.setIndex(x),this.setAttribute("position",new ae(d,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2));function E(){for(let P=0;P<e;P++)v(P);v(o===!1?e:0),R(),m()}function v(P){f=t.getPointAt(P/e,f);const S=r.normals[P],T=r.binormals[P];for(let y=0;y<=i;y++){const p=y/i*Math.PI*2,_=Math.sin(p),g=-Math.cos(p);l.x=g*S.x+_*T.x,l.y=g*S.y+_*T.y,l.z=g*S.z+_*T.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=f.x+n*l.x,a.y=f.y+n*l.y,a.z=f.z+n*l.z,d.push(a.x,a.y,a.z)}}function m(){for(let P=1;P<=e;P++)for(let S=1;S<=i;S++){const T=(i+1)*(P-1)+(S-1),y=(i+1)*P+(S-1),p=(i+1)*P+S,_=(i+1)*(P-1)+S;x.push(T,y,_),x.push(y,p,_)}}function R(){for(let P=0;P<=e;P++)for(let S=0;S<=i;S++)c.x=P/e,c.y=S/i,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Qr(new Xr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class ze extends jo{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ih,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=$l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ap extends jo{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class lp extends jo{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class mc extends Xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class cp extends mc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ba=new ve,_f=new K,yf=new K;class nu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cc,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;_f.setFromMatrixPosition(t.matrixWorld),e.position.copy(_f),yf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yf),e.updateMatrixWorld(),Ba.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ba,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ba)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Mf=new ve,ho=new K,ka=new K;class fp extends nu{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Tt(4,2),this._viewportCount=6,this._viewports=[new me(2,1,1,1),new me(0,1,1,1),new me(3,1,1,1),new me(1,1,1,1),new me(3,0,1,1),new me(1,0,1,1)],this._cubeDirections=[new K(1,0,0),new K(-1,0,0),new K(0,0,1),new K(0,0,-1),new K(0,1,0),new K(0,-1,0)],this._cubeUps=[new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,0,1),new K(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),ho.setFromMatrixPosition(t.matrixWorld),n.position.copy(ho),ka.copy(n.position),ka.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ka),n.updateMatrixWorld(),i.makeTranslation(-ho.x,-ho.y,-ho.z),Mf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mf,n.coordinateSystem,n.reversedDepth)}}class hp extends mc{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new fp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class iu extends Gh{constructor(t=-1,e=1,n=1,i=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class up extends nu{constructor(){super(new iu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class dp extends mc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new up}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class pp extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Sf(s,t,e,n){const i=mp(n);switch(e){case Ch:return s*t;case ec:return s*t/i.components*i.byteLength;case nc:return s*t/i.components*i.byteLength;case Lh:return s*t*2/i.components*i.byteLength;case ic:return s*t*2/i.components*i.byteLength;case Ph:return s*t*3/i.components*i.byteLength;case zn:return s*t*4/i.components*i.byteLength;case sc:return s*t*4/i.components*i.byteLength;case Ur:case Fr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Or:case zr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ml:case vl:return Math.max(s,16)*Math.max(t,8)/4;case pl:case gl:return Math.max(s,8)*Math.max(t,8)/2;case xl:case _l:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case yl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case bl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case wl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case El:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Al:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Il:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Dl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Nl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ul:case Fl:case Ol:return Math.ceil(s/4)*Math.ceil(t/4)*16;case zl:case Bl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case kl:case Vl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mp(s){switch(s){case Hn:case Eh:return{byteLength:1,components:1};case Ro:case Th:case Qs:return{byteLength:2,components:1};case Ql:case tc:return{byteLength:2,components:4};case fs:case Jl:case Jn:return{byteLength:4,components:1};case Ah:case Rh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kl);function su(){let s=null,t=!1,e=null,n=null;function i(o,r){e(o,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){s=o}}}function gp(s){const t=new WeakMap;function e(a,l){const c=a.array,f=a.usage,d=c.byteLength,h=s.createBuffer();s.bindBuffer(l,h),s.bufferData(l,c,f),a.onUploadCallback();let u;if(c instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const f=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,f);else{d.sort((u,x)=>u.start-x.start);let h=0;for(let u=1;u<d.length;u++){const x=d[h],E=d[u];E.start<=x.start+x.count+1?x.count=Math.max(x.count,E.start+E.count-x.start):(++h,d[h]=E)}d.length=h+1;for(let u=0,x=d.length;u<x;u++){const E=d[u];s.bufferSubData(c,E.start*f.BYTES_PER_ELEMENT,f,E.start,E.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:o,update:r}}var vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xp=`#ifdef USE_ALPHAHASH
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
#endif`,_p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bp=`#ifdef USE_AOMAP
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
#endif`,wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ep=`#ifdef USE_BATCHING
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
#endif`,Tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ap=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pp=`#ifdef USE_IRIDESCENCE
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
#endif`,Lp=`#ifdef USE_BUMPMAP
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
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,kp=`#define PI 3.141592653589793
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
} // validated`,Vp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hp=`vec3 transformedNormal = objectNormal;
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
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,t1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,i1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s1=`#ifdef USE_GRADIENTMAP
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
}`,o1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l1=`uniform bool receiveShadow;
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
#endif`,c1=`#ifdef USE_ENVMAP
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
#endif`,f1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p1=`PhysicalMaterial material;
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
#endif`,m1=`struct PhysicalMaterial {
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
}`,g1=`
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
#endif`,v1=`#if defined( RE_IndirectDiffuse )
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
#endif`,x1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,b1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T1=`#if defined( USE_POINTS_UV )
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
#endif`,A1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,P1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,L1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I1=`#ifdef USE_MORPHTARGETS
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
#endif`,D1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,U1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,F1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,B1=`#ifdef USE_NORMALMAP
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
#endif`,k1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,W1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,X1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,q1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,em=`float getShadowMask() {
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
}`,nm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,im=`#ifdef USE_SKINNING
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
#endif`,sm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,om=`#ifdef USE_SKINNING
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
#endif`,rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,am=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,hm=`#ifdef USE_TRANSMISSION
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
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vm=`uniform sampler2D t2D;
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
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_m=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`#include <common>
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
}`,bm=`#if DEPTH_PACKING == 3200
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
}`,wm=`#define DISTANCE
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
}`,Em=`#define DISTANCE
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Am=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`uniform float scale;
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Pm=`#include <common>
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Im=`#define LAMBERT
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
}`,Dm=`#define LAMBERT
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
}`,Nm=`#define MATCAP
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
}`,Um=`#define MATCAP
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
}`,Fm=`#define NORMAL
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
}`,Om=`#define NORMAL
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
}`,zm=`#define PHONG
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
}`,Bm=`#define PHONG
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
}`,km=`#define STANDARD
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
}`,Vm=`#define STANDARD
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
}`,Hm=`#define TOON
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
}`,Gm=`#define TOON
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
}`,Wm=`uniform float size;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,qm=`#include <common>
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
}`,jm=`uniform vec3 color;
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
}`,Ym=`uniform float rotation;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:vp,alphahash_pars_fragment:xp,alphamap_fragment:_p,alphamap_pars_fragment:yp,alphatest_fragment:Mp,alphatest_pars_fragment:Sp,aomap_fragment:bp,aomap_pars_fragment:wp,batching_pars_vertex:Ep,batching_vertex:Tp,begin_vertex:Ap,beginnormal_vertex:Rp,bsdfs:Cp,iridescence_fragment:Pp,bumpmap_pars_fragment:Lp,clipping_planes_fragment:Ip,clipping_planes_pars_fragment:Dp,clipping_planes_pars_vertex:Np,clipping_planes_vertex:Up,color_fragment:Fp,color_pars_fragment:Op,color_pars_vertex:zp,color_vertex:Bp,common:kp,cube_uv_reflection_fragment:Vp,defaultnormal_vertex:Hp,displacementmap_pars_vertex:Gp,displacementmap_vertex:Wp,emissivemap_fragment:Xp,emissivemap_pars_fragment:qp,colorspace_fragment:jp,colorspace_pars_fragment:Yp,envmap_fragment:Zp,envmap_common_pars_fragment:Kp,envmap_pars_fragment:$p,envmap_pars_vertex:Jp,envmap_physical_pars_fragment:c1,envmap_vertex:Qp,fog_vertex:t1,fog_pars_vertex:e1,fog_fragment:n1,fog_pars_fragment:i1,gradientmap_pars_fragment:s1,lightmap_pars_fragment:o1,lights_lambert_fragment:r1,lights_lambert_pars_fragment:a1,lights_pars_begin:l1,lights_toon_fragment:f1,lights_toon_pars_fragment:h1,lights_phong_fragment:u1,lights_phong_pars_fragment:d1,lights_physical_fragment:p1,lights_physical_pars_fragment:m1,lights_fragment_begin:g1,lights_fragment_maps:v1,lights_fragment_end:x1,logdepthbuf_fragment:_1,logdepthbuf_pars_fragment:y1,logdepthbuf_pars_vertex:M1,logdepthbuf_vertex:S1,map_fragment:b1,map_pars_fragment:w1,map_particle_fragment:E1,map_particle_pars_fragment:T1,metalnessmap_fragment:A1,metalnessmap_pars_fragment:R1,morphinstance_vertex:C1,morphcolor_vertex:P1,morphnormal_vertex:L1,morphtarget_pars_vertex:I1,morphtarget_vertex:D1,normal_fragment_begin:N1,normal_fragment_maps:U1,normal_pars_fragment:F1,normal_pars_vertex:O1,normal_vertex:z1,normalmap_pars_fragment:B1,clearcoat_normal_fragment_begin:k1,clearcoat_normal_fragment_maps:V1,clearcoat_pars_fragment:H1,iridescence_pars_fragment:G1,opaque_fragment:W1,packing:X1,premultiplied_alpha_fragment:q1,project_vertex:j1,dithering_fragment:Y1,dithering_pars_fragment:Z1,roughnessmap_fragment:K1,roughnessmap_pars_fragment:$1,shadowmap_pars_fragment:J1,shadowmap_pars_vertex:Q1,shadowmap_vertex:tm,shadowmask_pars_fragment:em,skinbase_vertex:nm,skinning_pars_vertex:im,skinning_vertex:sm,skinnormal_vertex:om,specularmap_fragment:rm,specularmap_pars_fragment:am,tonemapping_fragment:lm,tonemapping_pars_fragment:cm,transmission_fragment:fm,transmission_pars_fragment:hm,uv_pars_fragment:um,uv_pars_vertex:dm,uv_vertex:pm,worldpos_vertex:mm,background_vert:gm,background_frag:vm,backgroundCube_vert:xm,backgroundCube_frag:_m,cube_vert:ym,cube_frag:Mm,depth_vert:Sm,depth_frag:bm,distanceRGBA_vert:wm,distanceRGBA_frag:Em,equirect_vert:Tm,equirect_frag:Am,linedashed_vert:Rm,linedashed_frag:Cm,meshbasic_vert:Pm,meshbasic_frag:Lm,meshlambert_vert:Im,meshlambert_frag:Dm,meshmatcap_vert:Nm,meshmatcap_frag:Um,meshnormal_vert:Fm,meshnormal_frag:Om,meshphong_vert:zm,meshphong_frag:Bm,meshphysical_vert:km,meshphysical_frag:Vm,meshtoon_vert:Hm,meshtoon_frag:Gm,points_vert:Wm,points_frag:Xm,shadow_vert:qm,shadow_frag:jm,sprite_vert:Ym,sprite_frag:Zm},Pt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Zn={basic:{uniforms:cn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:cn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:cn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:cn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:cn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:cn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:cn([Pt.points,Pt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:cn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:cn([Pt.common,Pt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:cn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:cn([Pt.sprite,Pt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:cn([Pt.common,Pt.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:cn([Pt.lights,Pt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Zn.physical={uniforms:cn([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const Tr={r:0,b:0,g:0},Ki=new ei,Km=new ve;function $m(s,t,e,n,i,o,r){const a=new Qt(0);let l=o===!0?0:1,c,f,d=null,h=0,u=null;function x(P){let S=P.isScene===!0?P.background:null;return S&&S.isTexture&&(S=(P.backgroundBlurriness>0?e:t).get(S)),S}function E(P){let S=!1;const T=x(P);T===null?m(a,l):T&&T.isColor&&(m(T,1),S=!0);const y=s.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(P,S){const T=x(S);T&&(T.isCubeTexture||T.mapping===Kr)?(f===void 0&&(f=new fn(new Gi(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:js(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(y,p,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),Ki.copy(S.backgroundRotation),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),f.material.uniforms.envMap.value=T,f.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Km.makeRotationFromEuler(Ki)),f.material.toneMapped=fe.getTransfer(T.colorSpace)!==ye,(d!==T||h!==T.version||u!==s.toneMapping)&&(f.material.needsUpdate=!0,d=T,h=T.version,u=s.toneMapping),f.layers.enableAll(),P.unshift(f,f.geometry,f.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new fn(new ni(2,2),new Gn({name:"BackgroundMaterial",uniforms:js(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=fe.getTransfer(T.colorSpace)!==ye,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||h!==T.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,d=T,h=T.version,u=s.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null))}function m(P,S){P.getRGB(Tr,Vh(s)),n.buffers.color.setClear(Tr.r,Tr.g,Tr.b,S,r)}function R(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(P,S=1){a.set(P),l=S,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(P){l=P,m(a,l)},render:E,addToRenderList:v,dispose:R}}function Jm(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null);let o=i,r=!1;function a(b,D,O,I,U){let L=!1;const M=d(I,O,D);o!==M&&(o=M,c(o.object)),L=u(b,I,O,U),L&&x(b,I,O,U),U!==null&&t.update(U,s.ELEMENT_ARRAY_BUFFER),(L||r)&&(r=!1,S(b,D,O,I),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function f(b){return s.deleteVertexArray(b)}function d(b,D,O){const I=O.wireframe===!0;let U=n[b.id];U===void 0&&(U={},n[b.id]=U);let L=U[D.id];L===void 0&&(L={},U[D.id]=L);let M=L[I];return M===void 0&&(M=h(l()),L[I]=M),M}function h(b){const D=[],O=[],I=[];for(let U=0;U<e;U++)D[U]=0,O[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:I,object:b,attributes:{},index:null}}function u(b,D,O,I){const U=o.attributes,L=D.attributes;let M=0;const w=O.getAttributes();for(const A in w)if(w[A].location>=0){const F=U[A];let B=L[A];if(B===void 0&&(A==="instanceMatrix"&&b.instanceMatrix&&(B=b.instanceMatrix),A==="instanceColor"&&b.instanceColor&&(B=b.instanceColor)),F===void 0||F.attribute!==B||B&&F.data!==B.data)return!0;M++}return o.attributesNum!==M||o.index!==I}function x(b,D,O,I){const U={},L=D.attributes;let M=0;const w=O.getAttributes();for(const A in w)if(w[A].location>=0){let F=L[A];F===void 0&&(A==="instanceMatrix"&&b.instanceMatrix&&(F=b.instanceMatrix),A==="instanceColor"&&b.instanceColor&&(F=b.instanceColor));const B={};B.attribute=F,F&&F.data&&(B.data=F.data),U[A]=B,M++}o.attributes=U,o.attributesNum=M,o.index=I}function E(){const b=o.newAttributes;for(let D=0,O=b.length;D<O;D++)b[D]=0}function v(b){m(b,0)}function m(b,D){const O=o.newAttributes,I=o.enabledAttributes,U=o.attributeDivisors;O[b]=1,I[b]===0&&(s.enableVertexAttribArray(b),I[b]=1),U[b]!==D&&(s.vertexAttribDivisor(b,D),U[b]=D)}function R(){const b=o.newAttributes,D=o.enabledAttributes;for(let O=0,I=D.length;O<I;O++)D[O]!==b[O]&&(s.disableVertexAttribArray(O),D[O]=0)}function P(b,D,O,I,U,L,M){M===!0?s.vertexAttribIPointer(b,D,O,U,L):s.vertexAttribPointer(b,D,O,I,U,L)}function S(b,D,O,I){E();const U=I.attributes,L=O.getAttributes(),M=D.defaultAttributeValues;for(const w in L){const A=L[w];if(A.location>=0){let C=U[w];if(C===void 0&&(w==="instanceMatrix"&&b.instanceMatrix&&(C=b.instanceMatrix),w==="instanceColor"&&b.instanceColor&&(C=b.instanceColor)),C!==void 0){const F=C.normalized,B=C.itemSize,N=t.get(C);if(N===void 0)continue;const X=N.buffer,Y=N.type,j=N.bytesPerElement,H=Y===s.INT||Y===s.UNSIGNED_INT||C.gpuType===Jl;if(C.isInterleavedBufferAttribute){const q=C.data,Z=q.stride,tt=C.offset;if(q.isInstancedInterleavedBuffer){for(let it=0;it<A.locationSize;it++)m(A.location+it,q.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let it=0;it<A.locationSize;it++)v(A.location+it);s.bindBuffer(s.ARRAY_BUFFER,X);for(let it=0;it<A.locationSize;it++)P(A.location+it,B/A.locationSize,Y,F,Z*j,(tt+B/A.locationSize*it)*j,H)}else{if(C.isInstancedBufferAttribute){for(let q=0;q<A.locationSize;q++)m(A.location+q,C.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let q=0;q<A.locationSize;q++)v(A.location+q);s.bindBuffer(s.ARRAY_BUFFER,X);for(let q=0;q<A.locationSize;q++)P(A.location+q,B/A.locationSize,Y,F,B*j,B/A.locationSize*q*j,H)}}else if(M!==void 0){const F=M[w];if(F!==void 0)switch(F.length){case 2:s.vertexAttrib2fv(A.location,F);break;case 3:s.vertexAttrib3fv(A.location,F);break;case 4:s.vertexAttrib4fv(A.location,F);break;default:s.vertexAttrib1fv(A.location,F)}}}}R()}function T(){_();for(const b in n){const D=n[b];for(const O in D){const I=D[O];for(const U in I)f(I[U].object),delete I[U];delete D[O]}delete n[b]}}function y(b){if(n[b.id]===void 0)return;const D=n[b.id];for(const O in D){const I=D[O];for(const U in I)f(I[U].object),delete I[U];delete D[O]}delete n[b.id]}function p(b){for(const D in n){const O=n[D];if(O[b.id]===void 0)continue;const I=O[b.id];for(const U in I)f(I[U].object),delete I[U];delete O[b.id]}}function _(){g(),r=!0,o!==i&&(o=i,c(o.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:_,resetDefaultState:g,dispose:T,releaseStatesOfGeometry:y,releaseStatesOfProgram:p,initAttributes:E,enableAttribute:v,disableUnusedAttributes:R}}function Qm(s,t,e){let n;function i(c){n=c}function o(c,f){s.drawArrays(n,c,f),e.update(f,n,1)}function r(c,f,d){d!==0&&(s.drawArraysInstanced(n,c,f,d),e.update(f,n,d))}function a(c,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,d);let u=0;for(let x=0;x<d;x++)u+=f[x];e.update(u,n,1)}function l(c,f,d,h){if(d===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let x=0;x<c.length;x++)r(c[x],f[x],h[x]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,f,0,h,0,d);let x=0;for(let E=0;E<d;E++)x+=f[E]*h[E];e.update(x,n,1)}}this.setMode=i,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function t2(s,t,e,n){let i;function o(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const p=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(p){return!(p!==zn&&n.convert(p)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){const _=p===Qs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==Hn&&n.convert(p)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&p!==Jn&&!_)}function l(p){if(p==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const d=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_TEXTURE_SIZE),v=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),R=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),P=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=x>0,y=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:u,maxVertexTextures:x,maxTextureSize:E,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:R,maxVaryings:P,maxFragmentUniforms:S,vertexTextures:T,maxSamples:y}}function e2(s){const t=this;let e=null,n=0,i=!1,o=!1;const r=new Di,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const u=d.length!==0||h||n!==0||i;return i=h,n=d.length,u},this.beginShadows=function(){o=!0,f(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,h){e=f(d,h,0)},this.setState=function(d,h,u){const x=d.clippingPlanes,E=d.clipIntersection,v=d.clipShadows,m=s.get(d);if(!i||x===null||x.length===0||o&&!v)o?f(null):c();else{const R=o?0:n,P=R*4;let S=m.clippingState||null;l.value=S,S=f(x,h,P,u);for(let T=0;T!==P;++T)S[T]=e[T];m.clippingState=S,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=R}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(d,h,u,x){const E=d!==null?d.length:0;let v=null;if(E!==0){if(v=l.value,x!==!0||v===null){const m=u+E*4,R=h.matrixWorldInverse;a.getNormalMatrix(R),(v===null||v.length<m)&&(v=new Float32Array(m));for(let P=0,S=u;P!==E;++P,S+=4)r.copy(d[P]).applyMatrix4(R,a),r.normal.toArray(v,S),v[S+3]=r.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=E,t.numIntersection=0,v}}function n2(s){let t=new WeakMap;function e(r,a){return a===hl?r.mapping=Gs:a===ul&&(r.mapping=Ws),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===hl||a===ul)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new y0(l.height);return c.fromEquirectangularTexture(s,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const Fs=4,bf=[.125,.215,.35,.446,.526,.582],es=20,Va=new iu,wf=new Qt;let Ha=null,Ga=0,Wa=0,Xa=!1;const Qi=(1+Math.sqrt(5))/2,Rs=1/Qi,Ef=[new K(-Qi,Rs,0),new K(Qi,Rs,0),new K(-Rs,0,Qi),new K(Rs,0,Qi),new K(0,Qi,-Rs),new K(0,Qi,Rs),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],i2=new K;class Tf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,o={}){const{size:r=256,position:a=i2}=o;Ha=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Wa=this._renderer.getActiveMipmapLevel(),Xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ha,Ga,Wa),this._renderer.xr.enabled=Xa,t.scissorTest=!1,Ar(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gs||t.mapping===Ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ha=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Wa=this._renderer.getActiveMipmapLevel(),Xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:$n,minFilter:$n,generateMipmaps:!1,type:Qs,format:zn,colorSpace:qs,depthBuffer:!1},i=Af(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Af(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=s2(o)),this._blurMaterial=o2(o,t,e)}return i}_compileMaterial(t){const e=new fn(this._lodPlanes[0],t);this._renderer.compile(e,Va)}_sceneToCubeUV(t,e,n,i,o){const l=new pn(90,1,e,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(wf),d.toneMapping=Oi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null));const E=new Be({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),v=new fn(new Gi,E);let m=!1;const R=t.background;R?R.isColor&&(E.color.copy(R),t.background=null,m=!0):(E.color.copy(wf),m=!0);for(let P=0;P<6;P++){const S=P%3;S===0?(l.up.set(0,c[P],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+f[P],o.y,o.z)):S===1?(l.up.set(0,0,c[P]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+f[P],o.z)):(l.up.set(0,c[P],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+f[P]));const T=this._cubeSize;Ar(i,S*T,P>2?T:0,T,T),d.setRenderTarget(i),m&&d.render(v,l),d.render(t,l)}v.geometry.dispose(),v.material.dispose(),d.toneMapping=u,d.autoClear=h,t.background=R}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Gs||t.mapping===Ws;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rf());const o=i?this._cubemapMaterial:this._equirectMaterial,r=new fn(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;Ar(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Va)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let o=1;o<i;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Ef[(i-o-1)%Ef.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,i,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",o),this._halfBlur(r,t,n,n,i,"longitudinal",o)}_halfBlur(t,e,n,i,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,d=new fn(this._lodPlanes[i],c),h=c.uniforms,u=this._sizeLods[n]-1,x=isFinite(o)?Math.PI/(2*u):2*Math.PI/(2*es-1),E=o/x,v=isFinite(o)?1+Math.floor(f*E):es;v>es&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${es}`);const m=[];let R=0;for(let p=0;p<es;++p){const _=p/E,g=Math.exp(-_*_/2);m.push(g),p===0?R+=g:p<v&&(R+=2*g)}for(let p=0;p<m.length;p++)m[p]=m[p]/R;h.envMap.value=t.texture,h.samples.value=v,h.weights.value=m,h.latitudinal.value=r==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:P}=this;h.dTheta.value=x,h.mipInt.value=P-n;const S=this._sizeLods[i],T=3*S*(i>P-Fs?i-P+Fs:0),y=4*(this._cubeSize-S);Ar(e,T,y,3*S,2*S),l.setRenderTarget(e),l.render(d,Va)}}function s2(s){const t=[],e=[],n=[];let i=s;const o=s-Fs+1+bf.length;for(let r=0;r<o;r++){const a=Math.pow(2,i);e.push(a);let l=1/a;r>s-Fs?l=bf[r-s+Fs-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),f=-c,d=1+c,h=[f,f,d,f,d,d,f,f,d,d,f,d],u=6,x=6,E=3,v=2,m=1,R=new Float32Array(E*x*u),P=new Float32Array(v*x*u),S=new Float32Array(m*x*u);for(let y=0;y<u;y++){const p=y%3*2/3-1,_=y>2?0:-1,g=[p,_,0,p+2/3,_,0,p+2/3,_+1,0,p,_,0,p+2/3,_+1,0,p,_+1,0];R.set(g,E*x*y),P.set(h,v*x*y);const b=[y,y,y,y,y,y];S.set(b,m*x*y)}const T=new ke;T.setAttribute("position",new on(R,E)),T.setAttribute("uv",new on(P,v)),T.setAttribute("faceIndex",new on(S,m)),t.push(T),i>Fs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Af(s,t,e){const n=new ki(s,t,e);return n.texture.mapping=Kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ar(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function o2(s,t,e){const n=new Float32Array(es),i=new K(0,1,0);return new Gn({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:gc(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Rf(){return new Gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gc(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Cf(){return new Gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function gc(){return`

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
	`}function r2(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===hl||l===ul,f=l===Gs||l===Ws;if(c||f){let d=t.get(a);const h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new Tf(s)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const u=a.image;return c&&u&&u.height>0||f&&u&&i(u)?(e===null&&(e=new Tf(s)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function i(a){let l=0;const c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function a2(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Do("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function l2(s,t,e,n){const i={},o=new WeakMap;function r(d){const h=d.target;h.index!==null&&t.remove(h.index);for(const x in h.attributes)t.remove(h.attributes[x]);h.removeEventListener("dispose",r),delete i[h.id];const u=o.get(h);u&&(t.remove(u),o.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(d,h){return i[h.id]===!0||(h.addEventListener("dispose",r),i[h.id]=!0,e.memory.geometries++),h}function l(d){const h=d.attributes;for(const u in h)t.update(h[u],s.ARRAY_BUFFER)}function c(d){const h=[],u=d.index,x=d.attributes.position;let E=0;if(u!==null){const R=u.array;E=u.version;for(let P=0,S=R.length;P<S;P+=3){const T=R[P+0],y=R[P+1],p=R[P+2];h.push(T,y,y,p,p,T)}}else if(x!==void 0){const R=x.array;E=x.version;for(let P=0,S=R.length/3-1;P<S;P+=3){const T=P+0,y=P+1,p=P+2;h.push(T,y,y,p,p,T)}}else return;const v=new(Nh(h)?kh:Bh)(h,1);v.version=E;const m=o.get(d);m&&t.remove(m),o.set(d,v)}function f(d){const h=o.get(d);if(h){const u=d.index;u!==null&&h.version<u.version&&c(d)}else c(d);return o.get(d)}return{get:a,update:l,getWireframeAttribute:f}}function c2(s,t,e){let n;function i(h){n=h}let o,r;function a(h){o=h.type,r=h.bytesPerElement}function l(h,u){s.drawElements(n,u,o,h*r),e.update(u,n,1)}function c(h,u,x){x!==0&&(s.drawElementsInstanced(n,u,o,h*r,x),e.update(u,n,x))}function f(h,u,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,o,h,0,x);let v=0;for(let m=0;m<x;m++)v+=u[m];e.update(v,n,1)}function d(h,u,x,E){if(x===0)return;const v=t.get("WEBGL_multi_draw");if(v===null)for(let m=0;m<h.length;m++)c(h[m]/r,u[m],E[m]);else{v.multiDrawElementsInstancedWEBGL(n,u,0,o,h,0,E,0,x);let m=0;for(let R=0;R<x;R++)m+=u[R]*E[R];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function f2(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=a*(o/3);break;case s.LINES:e.lines+=a*(o/2);break;case s.LINE_STRIP:e.lines+=a*(o-1);break;case s.LINE_LOOP:e.lines+=a*o;break;case s.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function h2(s,t,e){const n=new WeakMap,i=new me;function o(r,a,l){const c=r.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=f!==void 0?f.length:0;let h=n.get(a);if(h===void 0||h.count!==d){let b=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var u=b;h!==void 0&&h.texture.dispose();const x=a.morphAttributes.position!==void 0,E=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],R=a.morphAttributes.normal||[],P=a.morphAttributes.color||[];let S=0;x===!0&&(S=1),E===!0&&(S=2),v===!0&&(S=3);let T=a.attributes.position.count*S,y=1;T>t.maxTextureSize&&(y=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const p=new Float32Array(T*y*4*d),_=new Uh(p,T,y,d);_.type=Jn,_.needsUpdate=!0;const g=S*4;for(let D=0;D<d;D++){const O=m[D],I=R[D],U=P[D],L=T*y*4*D;for(let M=0;M<O.count;M++){const w=M*g;x===!0&&(i.fromBufferAttribute(O,M),p[L+w+0]=i.x,p[L+w+1]=i.y,p[L+w+2]=i.z,p[L+w+3]=0),E===!0&&(i.fromBufferAttribute(I,M),p[L+w+4]=i.x,p[L+w+5]=i.y,p[L+w+6]=i.z,p[L+w+7]=0),v===!0&&(i.fromBufferAttribute(U,M),p[L+w+8]=i.x,p[L+w+9]=i.y,p[L+w+10]=i.z,p[L+w+11]=U.itemSize===4?i.w:1)}}h={count:d,texture:_,size:new Tt(T,y)},n.set(a,h),a.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let x=0;for(let v=0;v<c.length;v++)x+=c[v];const E=a.morphTargetsRelative?1:1-x;l.getUniforms().setValue(s,"morphTargetBaseInfluence",E),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:o}}function u2(s,t,e,n){let i=new WeakMap;function o(l){const c=n.render.frame,f=l.geometry,d=t.get(l,f);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;i.get(h)!==c&&(h.update(),i.set(h,c))}return d}function r(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}const ou=new rn,Pf=new Xh(1,1),ru=new Uh,au=new s0,lu=new Wh,Lf=[],If=[],Df=new Float32Array(16),Nf=new Float32Array(9),Uf=new Float32Array(4);function no(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let o=Lf[i];if(o===void 0&&(o=new Float32Array(i),Lf[i]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,s[r].toArray(o,a)}return o}function Ye(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ze(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ta(s,t){let e=If[t];e===void 0&&(e=new Int32Array(t),If[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function d2(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function p2(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2fv(this.addr,t),Ze(e,t)}}function m2(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;s.uniform3fv(this.addr,t),Ze(e,t)}}function g2(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4fv(this.addr,t),Ze(e,t)}}function v2(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;Uf.set(n),s.uniformMatrix2fv(this.addr,!1,Uf),Ze(e,n)}}function x2(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;Nf.set(n),s.uniformMatrix3fv(this.addr,!1,Nf),Ze(e,n)}}function _2(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;Df.set(n),s.uniformMatrix4fv(this.addr,!1,Df),Ze(e,n)}}function y2(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function M2(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2iv(this.addr,t),Ze(e,t)}}function S2(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;s.uniform3iv(this.addr,t),Ze(e,t)}}function b2(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4iv(this.addr,t),Ze(e,t)}}function w2(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function E2(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2uiv(this.addr,t),Ze(e,t)}}function T2(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;s.uniform3uiv(this.addr,t),Ze(e,t)}}function A2(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4uiv(this.addr,t),Ze(e,t)}}function R2(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?(Pf.compareFunction=Dh,o=Pf):o=ou,e.setTexture2D(t||o,i)}function C2(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||au,i)}function P2(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||lu,i)}function L2(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ru,i)}function I2(s){switch(s){case 5126:return d2;case 35664:return p2;case 35665:return m2;case 35666:return g2;case 35674:return v2;case 35675:return x2;case 35676:return _2;case 5124:case 35670:return y2;case 35667:case 35671:return M2;case 35668:case 35672:return S2;case 35669:case 35673:return b2;case 5125:return w2;case 36294:return E2;case 36295:return T2;case 36296:return A2;case 35678:case 36198:case 36298:case 36306:case 35682:return R2;case 35679:case 36299:case 36307:return C2;case 35680:case 36300:case 36308:case 36293:return P2;case 36289:case 36303:case 36311:case 36292:return L2}}function D2(s,t){s.uniform1fv(this.addr,t)}function N2(s,t){const e=no(t,this.size,2);s.uniform2fv(this.addr,e)}function U2(s,t){const e=no(t,this.size,3);s.uniform3fv(this.addr,e)}function F2(s,t){const e=no(t,this.size,4);s.uniform4fv(this.addr,e)}function O2(s,t){const e=no(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function z2(s,t){const e=no(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function B2(s,t){const e=no(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function k2(s,t){s.uniform1iv(this.addr,t)}function V2(s,t){s.uniform2iv(this.addr,t)}function H2(s,t){s.uniform3iv(this.addr,t)}function G2(s,t){s.uniform4iv(this.addr,t)}function W2(s,t){s.uniform1uiv(this.addr,t)}function X2(s,t){s.uniform2uiv(this.addr,t)}function q2(s,t){s.uniform3uiv(this.addr,t)}function j2(s,t){s.uniform4uiv(this.addr,t)}function Y2(s,t,e){const n=this.cache,i=t.length,o=ta(e,i);Ye(n,o)||(s.uniform1iv(this.addr,o),Ze(n,o));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||ou,o[r])}function Z2(s,t,e){const n=this.cache,i=t.length,o=ta(e,i);Ye(n,o)||(s.uniform1iv(this.addr,o),Ze(n,o));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||au,o[r])}function K2(s,t,e){const n=this.cache,i=t.length,o=ta(e,i);Ye(n,o)||(s.uniform1iv(this.addr,o),Ze(n,o));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||lu,o[r])}function $2(s,t,e){const n=this.cache,i=t.length,o=ta(e,i);Ye(n,o)||(s.uniform1iv(this.addr,o),Ze(n,o));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||ru,o[r])}function J2(s){switch(s){case 5126:return D2;case 35664:return N2;case 35665:return U2;case 35666:return F2;case 35674:return O2;case 35675:return z2;case 35676:return B2;case 5124:case 35670:return k2;case 35667:case 35671:return V2;case 35668:case 35672:return H2;case 35669:case 35673:return G2;case 5125:return W2;case 36294:return X2;case 36295:return q2;case 36296:return j2;case 35678:case 36198:case 36298:case 36306:case 35682:return Y2;case 35679:case 36299:case 36307:return Z2;case 35680:case 36300:case 36308:case 36293:return K2;case 36289:case 36303:case 36311:case 36292:return $2}}class Q2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=I2(e.type)}}class tg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=J2(e.type)}}class eg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let o=0,r=i.length;o!==r;++o){const a=i[o];a.setValue(t,e[a.id],n)}}}const qa=/(\w+)(\])?(\[|\.)?/g;function Ff(s,t){s.seq.push(t),s.map[t.id]=t}function ng(s,t,e){const n=s.name,i=n.length;for(qa.lastIndex=0;;){const o=qa.exec(n),r=qa.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){Ff(e,c===void 0?new Q2(a,s,t):new tg(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new eg(a),Ff(e,d)),e=d}}}class Br{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const o=t.getActiveUniform(e,i),r=t.getUniformLocation(e,o.name);ng(o,r,this)}}setValue(t,e,n,i){const o=this.map[e];o!==void 0&&o.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,o=t.length;i!==o;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function Of(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const ig=37297;let sg=0;function og(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=i;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const zf=new ne;function rg(s){fe._getMatrix(zf,fe.workingColorSpace,s);const t=`mat3( ${zf.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(s)){case Hr:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Bf(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),o=(s.getShaderInfoLog(t)||"").trim();if(n&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+og(s.getShaderSource(t),a)}else return o}function ag(s,t){const e=rg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function lg(s,t){let e;switch(t){case gd:e="Linear";break;case vd:e="Reinhard";break;case xd:e="Cineon";break;case _d:e="ACESFilmic";break;case Md:e="AgX";break;case Sd:e="Neutral";break;case yd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Rr=new K;function cg(){fe.getLuminanceCoefficients(Rr);const s=Rr.x.toFixed(4),t=Rr.y.toFixed(4),e=Rr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_o).join(`
`)}function hg(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ug(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const o=s.getActiveAttrib(t,i),r=o.name;let a=1;o.type===s.FLOAT_MAT2&&(a=2),o.type===s.FLOAT_MAT3&&(a=3),o.type===s.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:s.getAttribLocation(t,r),locationSize:a}}return e}function _o(s){return s!==""}function kf(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const dg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wl(s){return s.replace(dg,mg)}const pg=new Map;function mg(s,t){let e=ie[t];if(e===void 0){const n=pg.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Wl(e)}const gg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hf(s){return s.replace(gg,vg)}function vg(s,t,e,n){let i="";for(let o=parseInt(t);o<parseInt(e);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function Gf(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function xg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Sh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===bh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===vi&&(t="SHADOWMAP_TYPE_VSM"),t}function _g(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Gs:case Ws:t="ENVMAP_TYPE_CUBE";break;case Kr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function yg(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ws&&(t="ENVMAP_MODE_REFRACTION"),t}function Mg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case $l:t="ENVMAP_BLENDING_MULTIPLY";break;case pd:t="ENVMAP_BLENDING_MIX";break;case md:t="ENVMAP_BLENDING_ADD";break}return t}function Sg(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function bg(s,t,e,n){const i=s.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=xg(e),c=_g(e),f=yg(e),d=Mg(e),h=Sg(e),u=fg(e),x=hg(o),E=i.createProgram();let v,m,R=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(_o).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(_o).join(`
`),m.length>0&&(m+=`
`)):(v=[Gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_o).join(`
`),m=[Gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?ie.tonemapping_pars_fragment:"",e.toneMapping!==Oi?lg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,ag("linearToOutputTexel",e.outputColorSpace),cg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_o).join(`
`)),r=Wl(r),r=kf(r,e),r=Vf(r,e),a=Wl(a),a=kf(a,e),a=Vf(a,e),r=Hf(r),a=Hf(a),e.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const P=R+v+r,S=R+m+a,T=Of(i,i.VERTEX_SHADER,P),y=Of(i,i.FRAGMENT_SHADER,S);i.attachShader(E,T),i.attachShader(E,y),e.index0AttributeName!==void 0?i.bindAttribLocation(E,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(E,0,"position"),i.linkProgram(E);function p(D){if(s.debug.checkShaderErrors){const O=i.getProgramInfoLog(E)||"",I=i.getShaderInfoLog(T)||"",U=i.getShaderInfoLog(y)||"",L=O.trim(),M=I.trim(),w=U.trim();let A=!0,C=!0;if(i.getProgramParameter(E,i.LINK_STATUS)===!1)if(A=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,E,T,y);else{const F=Bf(i,T,"vertex"),B=Bf(i,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(E,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+L+`
`+F+`
`+B)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(M===""||w==="")&&(C=!1);C&&(D.diagnostics={runnable:A,programLog:L,vertexShader:{log:M,prefix:v},fragmentShader:{log:w,prefix:m}})}i.deleteShader(T),i.deleteShader(y),_=new Br(i,E),g=ug(i,E)}let _;this.getUniforms=function(){return _===void 0&&p(this),_};let g;this.getAttributes=function(){return g===void 0&&p(this),g};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(E,ig)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(E),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=sg++,this.cacheKey=t,this.usedTimes=1,this.program=E,this.vertexShader=T,this.fragmentShader=y,this}let wg=0;class Eg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Tg(t),e.set(t,n)),n}}class Tg{constructor(t){this.id=wg++,this.code=t,this.usedTimes=0}}function Ag(s,t,e,n,i,o,r){const a=new Oh,l=new Eg,c=new Set,f=[],d=i.logarithmicDepthBuffer,h=i.vertexTextures;let u=i.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(g){return c.add(g),g===0?"uv":`uv${g}`}function v(g,b,D,O,I){const U=O.fog,L=I.geometry,M=g.isMeshStandardMaterial?O.environment:null,w=(g.isMeshStandardMaterial?e:t).get(g.envMap||M),A=w&&w.mapping===Kr?w.image.height:null,C=x[g.type];g.precision!==null&&(u=i.getMaxPrecision(g.precision),u!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",u,"instead."));const F=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,B=F!==void 0?F.length:0;let N=0;L.morphAttributes.position!==void 0&&(N=1),L.morphAttributes.normal!==void 0&&(N=2),L.morphAttributes.color!==void 0&&(N=3);let X,Y,j,H;if(C){const pe=Zn[C];X=pe.vertexShader,Y=pe.fragmentShader}else X=g.vertexShader,Y=g.fragmentShader,l.update(g),j=l.getVertexShaderID(g),H=l.getFragmentShaderID(g);const q=s.getRenderTarget(),Z=s.state.buffers.depth.getReversed(),tt=I.isInstancedMesh===!0,it=I.isBatchedMesh===!0,_t=!!g.map,mt=!!g.matcap,G=!!w,ot=!!g.aoMap,et=!!g.lightMap,rt=!!g.bumpMap,at=!!g.normalMap,vt=!!g.displacementMap,pt=!!g.emissiveMap,yt=!!g.metalnessMap,Ut=!!g.roughnessMap,Nt=g.anisotropy>0,W=g.clearcoat>0,z=g.dispersion>0,Q=g.iridescence>0,lt=g.sheen>0,xt=g.transmission>0,dt=Nt&&!!g.anisotropyMap,Wt=W&&!!g.clearcoatMap,At=W&&!!g.clearcoatNormalMap,Vt=W&&!!g.clearcoatRoughnessMap,Ht=Q&&!!g.iridescenceMap,Mt=Q&&!!g.iridescenceThicknessMap,Dt=lt&&!!g.sheenColorMap,Kt=lt&&!!g.sheenRoughnessMap,Xt=!!g.specularMap,Lt=!!g.specularColorMap,ee=!!g.specularIntensityMap,J=xt&&!!g.transmissionMap,wt=xt&&!!g.thicknessMap,Rt=!!g.gradientMap,Bt=!!g.alphaMap,St=g.alphaTest>0,gt=!!g.alphaHash,Gt=!!g.extensions;let te=Oi;g.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(te=s.toneMapping);const we={shaderID:C,shaderType:g.type,shaderName:g.name,vertexShader:X,fragmentShader:Y,defines:g.defines,customVertexShaderID:j,customFragmentShaderID:H,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:u,batching:it,batchingColor:it&&I._colorsTexture!==null,instancing:tt,instancingColor:tt&&I.instanceColor!==null,instancingMorph:tt&&I.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:q===null?s.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:qs,alphaToCoverage:!!g.alphaToCoverage,map:_t,matcap:mt,envMap:G,envMapMode:G&&w.mapping,envMapCubeUVHeight:A,aoMap:ot,lightMap:et,bumpMap:rt,normalMap:at,displacementMap:h&&vt,emissiveMap:pt,normalMapObjectSpace:at&&g.normalMapType===Td,normalMapTangentSpace:at&&g.normalMapType===Ih,metalnessMap:yt,roughnessMap:Ut,anisotropy:Nt,anisotropyMap:dt,clearcoat:W,clearcoatMap:Wt,clearcoatNormalMap:At,clearcoatRoughnessMap:Vt,dispersion:z,iridescence:Q,iridescenceMap:Ht,iridescenceThicknessMap:Mt,sheen:lt,sheenColorMap:Dt,sheenRoughnessMap:Kt,specularMap:Xt,specularColorMap:Lt,specularIntensityMap:ee,transmission:xt,transmissionMap:J,thicknessMap:wt,gradientMap:Rt,opaque:g.transparent===!1&&g.blending===zs&&g.alphaToCoverage===!1,alphaMap:Bt,alphaTest:St,alphaHash:gt,combine:g.combine,mapUv:_t&&E(g.map.channel),aoMapUv:ot&&E(g.aoMap.channel),lightMapUv:et&&E(g.lightMap.channel),bumpMapUv:rt&&E(g.bumpMap.channel),normalMapUv:at&&E(g.normalMap.channel),displacementMapUv:vt&&E(g.displacementMap.channel),emissiveMapUv:pt&&E(g.emissiveMap.channel),metalnessMapUv:yt&&E(g.metalnessMap.channel),roughnessMapUv:Ut&&E(g.roughnessMap.channel),anisotropyMapUv:dt&&E(g.anisotropyMap.channel),clearcoatMapUv:Wt&&E(g.clearcoatMap.channel),clearcoatNormalMapUv:At&&E(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Vt&&E(g.clearcoatRoughnessMap.channel),iridescenceMapUv:Ht&&E(g.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&E(g.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&E(g.sheenColorMap.channel),sheenRoughnessMapUv:Kt&&E(g.sheenRoughnessMap.channel),specularMapUv:Xt&&E(g.specularMap.channel),specularColorMapUv:Lt&&E(g.specularColorMap.channel),specularIntensityMapUv:ee&&E(g.specularIntensityMap.channel),transmissionMapUv:J&&E(g.transmissionMap.channel),thicknessMapUv:wt&&E(g.thicknessMap.channel),alphaMapUv:Bt&&E(g.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(at||Nt),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(_t||Bt),fog:!!U,useFog:g.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:g.flatShading===!0&&g.wireframe===!1,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Z,skinning:I.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:N,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:te,decodeVideoTexture:_t&&g.map.isVideoTexture===!0&&fe.getTransfer(g.map.colorSpace)===ye,decodeVideoTextureEmissive:pt&&g.emissiveMap.isVideoTexture===!0&&fe.getTransfer(g.emissiveMap.colorSpace)===ye,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Je,flipSided:g.side===hn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Gt&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&g.extensions.multiDraw===!0||it)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return we.vertexUv1s=c.has(1),we.vertexUv2s=c.has(2),we.vertexUv3s=c.has(3),c.clear(),we}function m(g){const b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(const D in g.defines)b.push(D),b.push(g.defines[D]);return g.isRawShaderMaterial===!1&&(R(b,g),P(b,g),b.push(s.outputColorSpace)),b.push(g.customProgramCacheKey),b.join()}function R(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapCubeUVHeight),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.morphAttributeCount),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbes),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function P(g,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),g.push(a.mask)}function S(g){const b=x[g.type];let D;if(b){const O=Zn[b];D=Hh.clone(O.uniforms)}else D=g.uniforms;return D}function T(g,b){let D;for(let O=0,I=f.length;O<I;O++){const U=f[O];if(U.cacheKey===b){D=U,++D.usedTimes;break}}return D===void 0&&(D=new bg(s,b,g,o),f.push(D)),D}function y(g){if(--g.usedTimes===0){const b=f.indexOf(g);f[b]=f[f.length-1],f.pop(),g.destroy()}}function p(g){l.remove(g)}function _(){l.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:S,acquireProgram:T,releaseProgram:y,releaseShaderCache:p,programs:f,dispose:_}}function Rg(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function n(r){s.delete(r)}function i(r,a,l){s.get(r)[a]=l}function o(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:o}}function Cg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Wf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Xf(){const s=[];let t=0;const e=[],n=[],i=[];function o(){t=0,e.length=0,n.length=0,i.length=0}function r(d,h,u,x,E,v){let m=s[t];return m===void 0?(m={id:d.id,object:d,geometry:h,material:u,groupOrder:x,renderOrder:d.renderOrder,z:E,group:v},s[t]=m):(m.id=d.id,m.object=d,m.geometry=h,m.material=u,m.groupOrder=x,m.renderOrder=d.renderOrder,m.z=E,m.group=v),t++,m}function a(d,h,u,x,E,v){const m=r(d,h,u,x,E,v);u.transmission>0?n.push(m):u.transparent===!0?i.push(m):e.push(m)}function l(d,h,u,x,E,v){const m=r(d,h,u,x,E,v);u.transmission>0?n.unshift(m):u.transparent===!0?i.unshift(m):e.unshift(m)}function c(d,h){e.length>1&&e.sort(d||Cg),n.length>1&&n.sort(h||Wf),i.length>1&&i.sort(h||Wf)}function f(){for(let d=t,h=s.length;d<h;d++){const u=s[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:i,init:o,push:a,unshift:l,finish:f,sort:c}}function Pg(){let s=new WeakMap;function t(n,i){const o=s.get(n);let r;return o===void 0?(r=new Xf,s.set(n,[r])):i>=o.length?(r=new Xf,o.push(r)):r=o[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function Lg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new K,color:new Qt};break;case"SpotLight":e={position:new K,direction:new K,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new K,halfWidth:new K,halfHeight:new K};break}return s[t.id]=e,e}}}function Ig(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Dg=0;function Ng(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Ug(s){const t=new Lg,e=Ig(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new K);const i=new K,o=new ve,r=new ve;function a(c){let f=0,d=0,h=0;for(let g=0;g<9;g++)n.probe[g].set(0,0,0);let u=0,x=0,E=0,v=0,m=0,R=0,P=0,S=0,T=0,y=0,p=0;c.sort(Ng);for(let g=0,b=c.length;g<b;g++){const D=c[g],O=D.color,I=D.intensity,U=D.distance,L=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)f+=O.r*I,d+=O.g*I,h+=O.b*I;else if(D.isLightProbe){for(let M=0;M<9;M++)n.probe[M].addScaledVector(D.sh.coefficients[M],I);p++}else if(D.isDirectionalLight){const M=t.get(D);if(M.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const w=D.shadow,A=e.get(D);A.shadowIntensity=w.intensity,A.shadowBias=w.bias,A.shadowNormalBias=w.normalBias,A.shadowRadius=w.radius,A.shadowMapSize=w.mapSize,n.directionalShadow[u]=A,n.directionalShadowMap[u]=L,n.directionalShadowMatrix[u]=D.shadow.matrix,R++}n.directional[u]=M,u++}else if(D.isSpotLight){const M=t.get(D);M.position.setFromMatrixPosition(D.matrixWorld),M.color.copy(O).multiplyScalar(I),M.distance=U,M.coneCos=Math.cos(D.angle),M.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),M.decay=D.decay,n.spot[E]=M;const w=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,w.updateMatrices(D),D.castShadow&&y++),n.spotLightMatrix[E]=w.matrix,D.castShadow){const A=e.get(D);A.shadowIntensity=w.intensity,A.shadowBias=w.bias,A.shadowNormalBias=w.normalBias,A.shadowRadius=w.radius,A.shadowMapSize=w.mapSize,n.spotShadow[E]=A,n.spotShadowMap[E]=L,S++}E++}else if(D.isRectAreaLight){const M=t.get(D);M.color.copy(O).multiplyScalar(I),M.halfWidth.set(D.width*.5,0,0),M.halfHeight.set(0,D.height*.5,0),n.rectArea[v]=M,v++}else if(D.isPointLight){const M=t.get(D);if(M.color.copy(D.color).multiplyScalar(D.intensity),M.distance=D.distance,M.decay=D.decay,D.castShadow){const w=D.shadow,A=e.get(D);A.shadowIntensity=w.intensity,A.shadowBias=w.bias,A.shadowNormalBias=w.normalBias,A.shadowRadius=w.radius,A.shadowMapSize=w.mapSize,A.shadowCameraNear=w.camera.near,A.shadowCameraFar=w.camera.far,n.pointShadow[x]=A,n.pointShadowMap[x]=L,n.pointShadowMatrix[x]=D.shadow.matrix,P++}n.point[x]=M,x++}else if(D.isHemisphereLight){const M=t.get(D);M.skyColor.copy(D.color).multiplyScalar(I),M.groundColor.copy(D.groundColor).multiplyScalar(I),n.hemi[m]=M,m++}}v>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=h;const _=n.hash;(_.directionalLength!==u||_.pointLength!==x||_.spotLength!==E||_.rectAreaLength!==v||_.hemiLength!==m||_.numDirectionalShadows!==R||_.numPointShadows!==P||_.numSpotShadows!==S||_.numSpotMaps!==T||_.numLightProbes!==p)&&(n.directional.length=u,n.spot.length=E,n.rectArea.length=v,n.point.length=x,n.hemi.length=m,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.pointShadow.length=P,n.pointShadowMap.length=P,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=R,n.pointShadowMatrix.length=P,n.spotLightMatrix.length=S+T-y,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=p,_.directionalLength=u,_.pointLength=x,_.spotLength=E,_.rectAreaLength=v,_.hemiLength=m,_.numDirectionalShadows=R,_.numPointShadows=P,_.numSpotShadows=S,_.numSpotMaps=T,_.numLightProbes=p,n.version=Dg++)}function l(c,f){let d=0,h=0,u=0,x=0,E=0;const v=f.matrixWorldInverse;for(let m=0,R=c.length;m<R;m++){const P=c[m];if(P.isDirectionalLight){const S=n.directional[d];S.direction.setFromMatrixPosition(P.matrixWorld),i.setFromMatrixPosition(P.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(v),d++}else if(P.isSpotLight){const S=n.spot[u];S.position.setFromMatrixPosition(P.matrixWorld),S.position.applyMatrix4(v),S.direction.setFromMatrixPosition(P.matrixWorld),i.setFromMatrixPosition(P.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(v),u++}else if(P.isRectAreaLight){const S=n.rectArea[x];S.position.setFromMatrixPosition(P.matrixWorld),S.position.applyMatrix4(v),r.identity(),o.copy(P.matrixWorld),o.premultiply(v),r.extractRotation(o),S.halfWidth.set(P.width*.5,0,0),S.halfHeight.set(0,P.height*.5,0),S.halfWidth.applyMatrix4(r),S.halfHeight.applyMatrix4(r),x++}else if(P.isPointLight){const S=n.point[h];S.position.setFromMatrixPosition(P.matrixWorld),S.position.applyMatrix4(v),h++}else if(P.isHemisphereLight){const S=n.hemi[E];S.direction.setFromMatrixPosition(P.matrixWorld),S.direction.transformDirection(v),E++}}}return{setup:a,setupView:l,state:n}}function qf(s){const t=new Ug(s),e=[],n=[];function i(f){c.camera=f,e.length=0,n.length=0}function o(f){e.push(f)}function r(f){n.push(f)}function a(){t.setup(e)}function l(f){t.setupView(e,f)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function Fg(s){let t=new WeakMap;function e(i,o=0){const r=t.get(i);let a;return r===void 0?(a=new qf(s),t.set(i,[a])):o>=r.length?(a=new qf(s),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Og=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zg=`uniform sampler2D shadow_pass;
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
}`;function Bg(s,t,e){let n=new cc;const i=new Tt,o=new Tt,r=new me,a=new ap({depthPacking:Ed}),l=new lp,c={},f=e.maxTextureSize,d={[Bi]:hn,[hn]:Bi,[Je]:Je},h=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:Og,fragmentShader:zg}),u=h.clone();u.defines.HORIZONTAL_PASS=1;const x=new ke;x.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new fn(x,h),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sh;let m=this.type;this.render=function(y,p,_){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||y.length===0)return;const g=s.getRenderTarget(),b=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),O=s.state;O.setBlending(Fi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const I=m!==vi&&this.type===vi,U=m===vi&&this.type!==vi;for(let L=0,M=y.length;L<M;L++){const w=y[L],A=w.shadow;if(A===void 0){console.warn("THREE.WebGLShadowMap:",w,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;i.copy(A.mapSize);const C=A.getFrameExtents();if(i.multiply(C),o.copy(A.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(o.x=Math.floor(f/C.x),i.x=o.x*C.x,A.mapSize.x=o.x),i.y>f&&(o.y=Math.floor(f/C.y),i.y=o.y*C.y,A.mapSize.y=o.y)),A.map===null||I===!0||U===!0){const B=this.type!==vi?{minFilter:bn,magFilter:bn}:{};A.map!==null&&A.map.dispose(),A.map=new ki(i.x,i.y,B),A.map.texture.name=w.name+".shadowMap",A.camera.updateProjectionMatrix()}s.setRenderTarget(A.map),s.clear();const F=A.getViewportCount();for(let B=0;B<F;B++){const N=A.getViewport(B);r.set(o.x*N.x,o.y*N.y,o.x*N.z,o.y*N.w),O.viewport(r),A.updateMatrices(w,B),n=A.getFrustum(),S(p,_,A.camera,w,this.type)}A.isPointLightShadow!==!0&&this.type===vi&&R(A,_),A.needsUpdate=!1}m=this.type,v.needsUpdate=!1,s.setRenderTarget(g,b,D)};function R(y,p){const _=t.update(E);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,u.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new ki(i.x,i.y)),h.uniforms.shadow_pass.value=y.map.texture,h.uniforms.resolution.value=y.mapSize,h.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(p,null,_,h,E,null),u.uniforms.shadow_pass.value=y.mapPass.texture,u.uniforms.resolution.value=y.mapSize,u.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(p,null,_,u,E,null)}function P(y,p,_,g){let b=null;const D=_.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(D!==void 0)b=D;else if(b=_.isPointLight===!0?l:a,s.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){const O=b.uuid,I=p.uuid;let U=c[O];U===void 0&&(U={},c[O]=U);let L=U[I];L===void 0&&(L=b.clone(),U[I]=L,p.addEventListener("dispose",T)),b=L}if(b.visible=p.visible,b.wireframe=p.wireframe,g===vi?b.side=p.shadowSide!==null?p.shadowSide:p.side:b.side=p.shadowSide!==null?p.shadowSide:d[p.side],b.alphaMap=p.alphaMap,b.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,b.map=p.map,b.clipShadows=p.clipShadows,b.clippingPlanes=p.clippingPlanes,b.clipIntersection=p.clipIntersection,b.displacementMap=p.displacementMap,b.displacementScale=p.displacementScale,b.displacementBias=p.displacementBias,b.wireframeLinewidth=p.wireframeLinewidth,b.linewidth=p.linewidth,_.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const O=s.properties.get(b);O.light=_}return b}function S(y,p,_,g,b){if(y.visible===!1)return;if(y.layers.test(p.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&b===vi)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,y.matrixWorld);const I=t.update(y),U=y.material;if(Array.isArray(U)){const L=I.groups;for(let M=0,w=L.length;M<w;M++){const A=L[M],C=U[A.materialIndex];if(C&&C.visible){const F=P(y,C,g,b);y.onBeforeShadow(s,y,p,_,I,F,A),s.renderBufferDirect(_,null,I,F,y,A),y.onAfterShadow(s,y,p,_,I,F,A)}}}else if(U.visible){const L=P(y,U,g,b);y.onBeforeShadow(s,y,p,_,I,L,null),s.renderBufferDirect(_,null,I,L,y,null),y.onAfterShadow(s,y,p,_,I,L,null)}}const O=y.children;for(let I=0,U=O.length;I<U;I++)S(O[I],p,_,g,b)}function T(y){y.target.removeEventListener("dispose",T);for(const _ in c){const g=c[_],b=y.target.uuid;b in g&&(g[b].dispose(),delete g[b])}}}const kg={[sl]:ol,[rl]:cl,[al]:fl,[Hs]:ll,[ol]:sl,[cl]:rl,[fl]:al,[ll]:Hs};function Vg(s,t){function e(){let J=!1;const wt=new me;let Rt=null;const Bt=new me(0,0,0,0);return{setMask:function(St){Rt!==St&&!J&&(s.colorMask(St,St,St,St),Rt=St)},setLocked:function(St){J=St},setClear:function(St,gt,Gt,te,we){we===!0&&(St*=te,gt*=te,Gt*=te),wt.set(St,gt,Gt,te),Bt.equals(wt)===!1&&(s.clearColor(St,gt,Gt,te),Bt.copy(wt))},reset:function(){J=!1,Rt=null,Bt.set(-1,0,0,0)}}}function n(){let J=!1,wt=!1,Rt=null,Bt=null,St=null;return{setReversed:function(gt){if(wt!==gt){const Gt=t.get("EXT_clip_control");gt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),wt=gt;const te=St;St=null,this.setClear(te)}},getReversed:function(){return wt},setTest:function(gt){gt?q(s.DEPTH_TEST):Z(s.DEPTH_TEST)},setMask:function(gt){Rt!==gt&&!J&&(s.depthMask(gt),Rt=gt)},setFunc:function(gt){if(wt&&(gt=kg[gt]),Bt!==gt){switch(gt){case sl:s.depthFunc(s.NEVER);break;case ol:s.depthFunc(s.ALWAYS);break;case rl:s.depthFunc(s.LESS);break;case Hs:s.depthFunc(s.LEQUAL);break;case al:s.depthFunc(s.EQUAL);break;case ll:s.depthFunc(s.GEQUAL);break;case cl:s.depthFunc(s.GREATER);break;case fl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Bt=gt}},setLocked:function(gt){J=gt},setClear:function(gt){St!==gt&&(wt&&(gt=1-gt),s.clearDepth(gt),St=gt)},reset:function(){J=!1,Rt=null,Bt=null,St=null,wt=!1}}}function i(){let J=!1,wt=null,Rt=null,Bt=null,St=null,gt=null,Gt=null,te=null,we=null;return{setTest:function(pe){J||(pe?q(s.STENCIL_TEST):Z(s.STENCIL_TEST))},setMask:function(pe){wt!==pe&&!J&&(s.stencilMask(pe),wt=pe)},setFunc:function(pe,ri,Xn){(Rt!==pe||Bt!==ri||St!==Xn)&&(s.stencilFunc(pe,ri,Xn),Rt=pe,Bt=ri,St=Xn)},setOp:function(pe,ri,Xn){(gt!==pe||Gt!==ri||te!==Xn)&&(s.stencilOp(pe,ri,Xn),gt=pe,Gt=ri,te=Xn)},setLocked:function(pe){J=pe},setClear:function(pe){we!==pe&&(s.clearStencil(pe),we=pe)},reset:function(){J=!1,wt=null,Rt=null,Bt=null,St=null,gt=null,Gt=null,te=null,we=null}}}const o=new e,r=new n,a=new i,l=new WeakMap,c=new WeakMap;let f={},d={},h=new WeakMap,u=[],x=null,E=!1,v=null,m=null,R=null,P=null,S=null,T=null,y=null,p=new Qt(0,0,0),_=0,g=!1,b=null,D=null,O=null,I=null,U=null;const L=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let M=!1,w=0;const A=s.getParameter(s.VERSION);A.indexOf("WebGL")!==-1?(w=parseFloat(/^WebGL (\d)/.exec(A)[1]),M=w>=1):A.indexOf("OpenGL ES")!==-1&&(w=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),M=w>=2);let C=null,F={};const B=s.getParameter(s.SCISSOR_BOX),N=s.getParameter(s.VIEWPORT),X=new me().fromArray(B),Y=new me().fromArray(N);function j(J,wt,Rt,Bt){const St=new Uint8Array(4),gt=s.createTexture();s.bindTexture(J,gt),s.texParameteri(J,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(J,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Gt=0;Gt<Rt;Gt++)J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?s.texImage3D(wt,0,s.RGBA,1,1,Bt,0,s.RGBA,s.UNSIGNED_BYTE,St):s.texImage2D(wt+Gt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,St);return gt}const H={};H[s.TEXTURE_2D]=j(s.TEXTURE_2D,s.TEXTURE_2D,1),H[s.TEXTURE_CUBE_MAP]=j(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[s.TEXTURE_2D_ARRAY]=j(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),H[s.TEXTURE_3D]=j(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),q(s.DEPTH_TEST),r.setFunc(Hs),rt(!1),at(Bc),q(s.CULL_FACE),ot(Fi);function q(J){f[J]!==!0&&(s.enable(J),f[J]=!0)}function Z(J){f[J]!==!1&&(s.disable(J),f[J]=!1)}function tt(J,wt){return d[J]!==wt?(s.bindFramebuffer(J,wt),d[J]=wt,J===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=wt),J===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=wt),!0):!1}function it(J,wt){let Rt=u,Bt=!1;if(J){Rt=h.get(wt),Rt===void 0&&(Rt=[],h.set(wt,Rt));const St=J.textures;if(Rt.length!==St.length||Rt[0]!==s.COLOR_ATTACHMENT0){for(let gt=0,Gt=St.length;gt<Gt;gt++)Rt[gt]=s.COLOR_ATTACHMENT0+gt;Rt.length=St.length,Bt=!0}}else Rt[0]!==s.BACK&&(Rt[0]=s.BACK,Bt=!0);Bt&&s.drawBuffers(Rt)}function _t(J){return x!==J?(s.useProgram(J),x=J,!0):!1}const mt={[ts]:s.FUNC_ADD,[$u]:s.FUNC_SUBTRACT,[Ju]:s.FUNC_REVERSE_SUBTRACT};mt[Qu]=s.MIN,mt[td]=s.MAX;const G={[ed]:s.ZERO,[nd]:s.ONE,[id]:s.SRC_COLOR,[nl]:s.SRC_ALPHA,[cd]:s.SRC_ALPHA_SATURATE,[ad]:s.DST_COLOR,[od]:s.DST_ALPHA,[sd]:s.ONE_MINUS_SRC_COLOR,[il]:s.ONE_MINUS_SRC_ALPHA,[ld]:s.ONE_MINUS_DST_COLOR,[rd]:s.ONE_MINUS_DST_ALPHA,[fd]:s.CONSTANT_COLOR,[hd]:s.ONE_MINUS_CONSTANT_COLOR,[ud]:s.CONSTANT_ALPHA,[dd]:s.ONE_MINUS_CONSTANT_ALPHA};function ot(J,wt,Rt,Bt,St,gt,Gt,te,we,pe){if(J===Fi){E===!0&&(Z(s.BLEND),E=!1);return}if(E===!1&&(q(s.BLEND),E=!0),J!==Ku){if(J!==v||pe!==g){if((m!==ts||S!==ts)&&(s.blendEquation(s.FUNC_ADD),m=ts,S=ts),pe)switch(J){case zs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case kc:s.blendFunc(s.ONE,s.ONE);break;case Vc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Hc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}else switch(J){case zs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case kc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Vc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}R=null,P=null,T=null,y=null,p.set(0,0,0),_=0,v=J,g=pe}return}St=St||wt,gt=gt||Rt,Gt=Gt||Bt,(wt!==m||St!==S)&&(s.blendEquationSeparate(mt[wt],mt[St]),m=wt,S=St),(Rt!==R||Bt!==P||gt!==T||Gt!==y)&&(s.blendFuncSeparate(G[Rt],G[Bt],G[gt],G[Gt]),R=Rt,P=Bt,T=gt,y=Gt),(te.equals(p)===!1||we!==_)&&(s.blendColor(te.r,te.g,te.b,we),p.copy(te),_=we),v=J,g=!1}function et(J,wt){J.side===Je?Z(s.CULL_FACE):q(s.CULL_FACE);let Rt=J.side===hn;wt&&(Rt=!Rt),rt(Rt),J.blending===zs&&J.transparent===!1?ot(Fi):ot(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),r.setFunc(J.depthFunc),r.setTest(J.depthTest),r.setMask(J.depthWrite),o.setMask(J.colorWrite);const Bt=J.stencilWrite;a.setTest(Bt),Bt&&(a.setMask(J.stencilWriteMask),a.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),a.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),pt(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?q(s.SAMPLE_ALPHA_TO_COVERAGE):Z(s.SAMPLE_ALPHA_TO_COVERAGE)}function rt(J){b!==J&&(J?s.frontFace(s.CW):s.frontFace(s.CCW),b=J)}function at(J){J!==Yu?(q(s.CULL_FACE),J!==D&&(J===Bc?s.cullFace(s.BACK):J===Zu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Z(s.CULL_FACE),D=J}function vt(J){J!==O&&(M&&s.lineWidth(J),O=J)}function pt(J,wt,Rt){J?(q(s.POLYGON_OFFSET_FILL),(I!==wt||U!==Rt)&&(s.polygonOffset(wt,Rt),I=wt,U=Rt)):Z(s.POLYGON_OFFSET_FILL)}function yt(J){J?q(s.SCISSOR_TEST):Z(s.SCISSOR_TEST)}function Ut(J){J===void 0&&(J=s.TEXTURE0+L-1),C!==J&&(s.activeTexture(J),C=J)}function Nt(J,wt,Rt){Rt===void 0&&(C===null?Rt=s.TEXTURE0+L-1:Rt=C);let Bt=F[Rt];Bt===void 0&&(Bt={type:void 0,texture:void 0},F[Rt]=Bt),(Bt.type!==J||Bt.texture!==wt)&&(C!==Rt&&(s.activeTexture(Rt),C=Rt),s.bindTexture(J,wt||H[J]),Bt.type=J,Bt.texture=wt)}function W(){const J=F[C];J!==void 0&&J.type!==void 0&&(s.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function z(){try{s.compressedTexImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Q(){try{s.compressedTexImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function lt(){try{s.texSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function xt(){try{s.texSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function dt(){try{s.compressedTexSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Wt(){try{s.compressedTexSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function At(){try{s.texStorage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Vt(){try{s.texStorage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Ht(){try{s.texImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Mt(){try{s.texImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Dt(J){X.equals(J)===!1&&(s.scissor(J.x,J.y,J.z,J.w),X.copy(J))}function Kt(J){Y.equals(J)===!1&&(s.viewport(J.x,J.y,J.z,J.w),Y.copy(J))}function Xt(J,wt){let Rt=c.get(wt);Rt===void 0&&(Rt=new WeakMap,c.set(wt,Rt));let Bt=Rt.get(J);Bt===void 0&&(Bt=s.getUniformBlockIndex(wt,J.name),Rt.set(J,Bt))}function Lt(J,wt){const Bt=c.get(wt).get(J);l.get(wt)!==Bt&&(s.uniformBlockBinding(wt,Bt,J.__bindingPointIndex),l.set(wt,Bt))}function ee(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},C=null,F={},d={},h=new WeakMap,u=[],x=null,E=!1,v=null,m=null,R=null,P=null,S=null,T=null,y=null,p=new Qt(0,0,0),_=0,g=!1,b=null,D=null,O=null,I=null,U=null,X.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:q,disable:Z,bindFramebuffer:tt,drawBuffers:it,useProgram:_t,setBlending:ot,setMaterial:et,setFlipSided:rt,setCullFace:at,setLineWidth:vt,setPolygonOffset:pt,setScissorTest:yt,activeTexture:Ut,bindTexture:Nt,unbindTexture:W,compressedTexImage2D:z,compressedTexImage3D:Q,texImage2D:Ht,texImage3D:Mt,updateUBOMapping:Xt,uniformBlockBinding:Lt,texStorage2D:At,texStorage3D:Vt,texSubImage2D:lt,texSubImage3D:xt,compressedTexSubImage2D:dt,compressedTexSubImage3D:Wt,scissor:Dt,viewport:Kt,reset:ee}}function Hg(s,t,e,n,i,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,f=new WeakMap;let d;const h=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(W,z){return u?new OffscreenCanvas(W,z):Wr("canvas")}function E(W,z,Q){let lt=1;const xt=Nt(W);if((xt.width>Q||xt.height>Q)&&(lt=Q/Math.max(xt.width,xt.height)),lt<1)if(typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&W instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&W instanceof ImageBitmap||typeof VideoFrame<"u"&&W instanceof VideoFrame){const dt=Math.floor(lt*xt.width),Wt=Math.floor(lt*xt.height);d===void 0&&(d=x(dt,Wt));const At=z?x(dt,Wt):d;return At.width=dt,At.height=Wt,At.getContext("2d").drawImage(W,0,0,dt,Wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+dt+"x"+Wt+")."),At}else return"data"in W&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),W;return W}function v(W){return W.generateMipmaps}function m(W){s.generateMipmap(W)}function R(W){return W.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:W.isWebGL3DRenderTarget?s.TEXTURE_3D:W.isWebGLArrayRenderTarget||W.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function P(W,z,Q,lt,xt=!1){if(W!==null){if(s[W]!==void 0)return s[W];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+W+"'")}let dt=z;if(z===s.RED&&(Q===s.FLOAT&&(dt=s.R32F),Q===s.HALF_FLOAT&&(dt=s.R16F),Q===s.UNSIGNED_BYTE&&(dt=s.R8)),z===s.RED_INTEGER&&(Q===s.UNSIGNED_BYTE&&(dt=s.R8UI),Q===s.UNSIGNED_SHORT&&(dt=s.R16UI),Q===s.UNSIGNED_INT&&(dt=s.R32UI),Q===s.BYTE&&(dt=s.R8I),Q===s.SHORT&&(dt=s.R16I),Q===s.INT&&(dt=s.R32I)),z===s.RG&&(Q===s.FLOAT&&(dt=s.RG32F),Q===s.HALF_FLOAT&&(dt=s.RG16F),Q===s.UNSIGNED_BYTE&&(dt=s.RG8)),z===s.RG_INTEGER&&(Q===s.UNSIGNED_BYTE&&(dt=s.RG8UI),Q===s.UNSIGNED_SHORT&&(dt=s.RG16UI),Q===s.UNSIGNED_INT&&(dt=s.RG32UI),Q===s.BYTE&&(dt=s.RG8I),Q===s.SHORT&&(dt=s.RG16I),Q===s.INT&&(dt=s.RG32I)),z===s.RGB_INTEGER&&(Q===s.UNSIGNED_BYTE&&(dt=s.RGB8UI),Q===s.UNSIGNED_SHORT&&(dt=s.RGB16UI),Q===s.UNSIGNED_INT&&(dt=s.RGB32UI),Q===s.BYTE&&(dt=s.RGB8I),Q===s.SHORT&&(dt=s.RGB16I),Q===s.INT&&(dt=s.RGB32I)),z===s.RGBA_INTEGER&&(Q===s.UNSIGNED_BYTE&&(dt=s.RGBA8UI),Q===s.UNSIGNED_SHORT&&(dt=s.RGBA16UI),Q===s.UNSIGNED_INT&&(dt=s.RGBA32UI),Q===s.BYTE&&(dt=s.RGBA8I),Q===s.SHORT&&(dt=s.RGBA16I),Q===s.INT&&(dt=s.RGBA32I)),z===s.RGB&&(Q===s.UNSIGNED_INT_5_9_9_9_REV&&(dt=s.RGB9_E5),Q===s.UNSIGNED_INT_10F_11F_11F_REV&&(dt=s.R11F_G11F_B10F)),z===s.RGBA){const Wt=xt?Hr:fe.getTransfer(lt);Q===s.FLOAT&&(dt=s.RGBA32F),Q===s.HALF_FLOAT&&(dt=s.RGBA16F),Q===s.UNSIGNED_BYTE&&(dt=Wt===ye?s.SRGB8_ALPHA8:s.RGBA8),Q===s.UNSIGNED_SHORT_4_4_4_4&&(dt=s.RGBA4),Q===s.UNSIGNED_SHORT_5_5_5_1&&(dt=s.RGB5_A1)}return(dt===s.R16F||dt===s.R32F||dt===s.RG16F||dt===s.RG32F||dt===s.RGBA16F||dt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function S(W,z){let Q;return W?z===null||z===fs||z===Co?Q=s.DEPTH24_STENCIL8:z===Jn?Q=s.DEPTH32F_STENCIL8:z===Ro&&(Q=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):z===null||z===fs||z===Co?Q=s.DEPTH_COMPONENT24:z===Jn?Q=s.DEPTH_COMPONENT32F:z===Ro&&(Q=s.DEPTH_COMPONENT16),Q}function T(W,z){return v(W)===!0||W.isFramebufferTexture&&W.minFilter!==bn&&W.minFilter!==$n?Math.log2(Math.max(z.width,z.height))+1:W.mipmaps!==void 0&&W.mipmaps.length>0?W.mipmaps.length:W.isCompressedTexture&&Array.isArray(W.image)?z.mipmaps.length:1}function y(W){const z=W.target;z.removeEventListener("dispose",y),_(z),z.isVideoTexture&&f.delete(z)}function p(W){const z=W.target;z.removeEventListener("dispose",p),b(z)}function _(W){const z=n.get(W);if(z.__webglInit===void 0)return;const Q=W.source,lt=h.get(Q);if(lt){const xt=lt[z.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&g(W),Object.keys(lt).length===0&&h.delete(Q)}n.remove(W)}function g(W){const z=n.get(W);s.deleteTexture(z.__webglTexture);const Q=W.source,lt=h.get(Q);delete lt[z.__cacheKey],r.memory.textures--}function b(W){const z=n.get(W);if(W.depthTexture&&(W.depthTexture.dispose(),n.remove(W.depthTexture)),W.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(z.__webglFramebuffer[lt]))for(let xt=0;xt<z.__webglFramebuffer[lt].length;xt++)s.deleteFramebuffer(z.__webglFramebuffer[lt][xt]);else s.deleteFramebuffer(z.__webglFramebuffer[lt]);z.__webglDepthbuffer&&s.deleteRenderbuffer(z.__webglDepthbuffer[lt])}else{if(Array.isArray(z.__webglFramebuffer))for(let lt=0;lt<z.__webglFramebuffer.length;lt++)s.deleteFramebuffer(z.__webglFramebuffer[lt]);else s.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&s.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&s.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let lt=0;lt<z.__webglColorRenderbuffer.length;lt++)z.__webglColorRenderbuffer[lt]&&s.deleteRenderbuffer(z.__webglColorRenderbuffer[lt]);z.__webglDepthRenderbuffer&&s.deleteRenderbuffer(z.__webglDepthRenderbuffer)}const Q=W.textures;for(let lt=0,xt=Q.length;lt<xt;lt++){const dt=n.get(Q[lt]);dt.__webglTexture&&(s.deleteTexture(dt.__webglTexture),r.memory.textures--),n.remove(Q[lt])}n.remove(W)}let D=0;function O(){D=0}function I(){const W=D;return W>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+W+" texture units while this GPU supports only "+i.maxTextures),D+=1,W}function U(W){const z=[];return z.push(W.wrapS),z.push(W.wrapT),z.push(W.wrapR||0),z.push(W.magFilter),z.push(W.minFilter),z.push(W.anisotropy),z.push(W.internalFormat),z.push(W.format),z.push(W.type),z.push(W.generateMipmaps),z.push(W.premultiplyAlpha),z.push(W.flipY),z.push(W.unpackAlignment),z.push(W.colorSpace),z.join()}function L(W,z){const Q=n.get(W);if(W.isVideoTexture&&yt(W),W.isRenderTargetTexture===!1&&W.isExternalTexture!==!0&&W.version>0&&Q.__version!==W.version){const lt=W.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(Q,W,z);return}}else W.isExternalTexture&&(Q.__webglTexture=W.sourceTexture?W.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,Q.__webglTexture,s.TEXTURE0+z)}function M(W,z){const Q=n.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&Q.__version!==W.version){H(Q,W,z);return}e.bindTexture(s.TEXTURE_2D_ARRAY,Q.__webglTexture,s.TEXTURE0+z)}function w(W,z){const Q=n.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&Q.__version!==W.version){H(Q,W,z);return}e.bindTexture(s.TEXTURE_3D,Q.__webglTexture,s.TEXTURE0+z)}function A(W,z){const Q=n.get(W);if(W.version>0&&Q.__version!==W.version){q(Q,W,z);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture,s.TEXTURE0+z)}const C={[Xs]:s.REPEAT,[is]:s.CLAMP_TO_EDGE,[dl]:s.MIRRORED_REPEAT},F={[bn]:s.NEAREST,[bd]:s.NEAREST_MIPMAP_NEAREST,[sr]:s.NEAREST_MIPMAP_LINEAR,[$n]:s.LINEAR,[da]:s.LINEAR_MIPMAP_NEAREST,[ss]:s.LINEAR_MIPMAP_LINEAR},B={[Ad]:s.NEVER,[Dd]:s.ALWAYS,[Rd]:s.LESS,[Dh]:s.LEQUAL,[Cd]:s.EQUAL,[Id]:s.GEQUAL,[Pd]:s.GREATER,[Ld]:s.NOTEQUAL};function N(W,z){if(z.type===Jn&&t.has("OES_texture_float_linear")===!1&&(z.magFilter===$n||z.magFilter===da||z.magFilter===sr||z.magFilter===ss||z.minFilter===$n||z.minFilter===da||z.minFilter===sr||z.minFilter===ss)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(W,s.TEXTURE_WRAP_S,C[z.wrapS]),s.texParameteri(W,s.TEXTURE_WRAP_T,C[z.wrapT]),(W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY)&&s.texParameteri(W,s.TEXTURE_WRAP_R,C[z.wrapR]),s.texParameteri(W,s.TEXTURE_MAG_FILTER,F[z.magFilter]),s.texParameteri(W,s.TEXTURE_MIN_FILTER,F[z.minFilter]),z.compareFunction&&(s.texParameteri(W,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(W,s.TEXTURE_COMPARE_FUNC,B[z.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(z.magFilter===bn||z.minFilter!==sr&&z.minFilter!==ss||z.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(z.anisotropy>1||n.get(z).__currentAnisotropy){const Q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(W,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(z.anisotropy,i.getMaxAnisotropy())),n.get(z).__currentAnisotropy=z.anisotropy}}}function X(W,z){let Q=!1;W.__webglInit===void 0&&(W.__webglInit=!0,z.addEventListener("dispose",y));const lt=z.source;let xt=h.get(lt);xt===void 0&&(xt={},h.set(lt,xt));const dt=U(z);if(dt!==W.__cacheKey){xt[dt]===void 0&&(xt[dt]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,Q=!0),xt[dt].usedTimes++;const Wt=xt[W.__cacheKey];Wt!==void 0&&(xt[W.__cacheKey].usedTimes--,Wt.usedTimes===0&&g(z)),W.__cacheKey=dt,W.__webglTexture=xt[dt].texture}return Q}function Y(W,z,Q){return Math.floor(Math.floor(W/Q)/z)}function j(W,z,Q,lt){const dt=W.updateRanges;if(dt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,z.width,z.height,Q,lt,z.data);else{dt.sort((Mt,Dt)=>Mt.start-Dt.start);let Wt=0;for(let Mt=1;Mt<dt.length;Mt++){const Dt=dt[Wt],Kt=dt[Mt],Xt=Dt.start+Dt.count,Lt=Y(Kt.start,z.width,4),ee=Y(Dt.start,z.width,4);Kt.start<=Xt+1&&Lt===ee&&Y(Kt.start+Kt.count-1,z.width,4)===Lt?Dt.count=Math.max(Dt.count,Kt.start+Kt.count-Dt.start):(++Wt,dt[Wt]=Kt)}dt.length=Wt+1;const At=s.getParameter(s.UNPACK_ROW_LENGTH),Vt=s.getParameter(s.UNPACK_SKIP_PIXELS),Ht=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,z.width);for(let Mt=0,Dt=dt.length;Mt<Dt;Mt++){const Kt=dt[Mt],Xt=Math.floor(Kt.start/4),Lt=Math.ceil(Kt.count/4),ee=Xt%z.width,J=Math.floor(Xt/z.width),wt=Lt,Rt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,ee),s.pixelStorei(s.UNPACK_SKIP_ROWS,J),e.texSubImage2D(s.TEXTURE_2D,0,ee,J,wt,Rt,Q,lt,z.data)}W.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,At),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Vt),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ht)}}function H(W,z,Q){let lt=s.TEXTURE_2D;(z.isDataArrayTexture||z.isCompressedArrayTexture)&&(lt=s.TEXTURE_2D_ARRAY),z.isData3DTexture&&(lt=s.TEXTURE_3D);const xt=X(W,z),dt=z.source;e.bindTexture(lt,W.__webglTexture,s.TEXTURE0+Q);const Wt=n.get(dt);if(dt.version!==Wt.__version||xt===!0){e.activeTexture(s.TEXTURE0+Q);const At=fe.getPrimaries(fe.workingColorSpace),Vt=z.colorSpace===_i?null:fe.getPrimaries(z.colorSpace),Ht=z.colorSpace===_i||At===Vt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,z.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,z.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);let Mt=E(z.image,!1,i.maxTextureSize);Mt=Ut(z,Mt);const Dt=o.convert(z.format,z.colorSpace),Kt=o.convert(z.type);let Xt=P(z.internalFormat,Dt,Kt,z.colorSpace,z.isVideoTexture);N(lt,z);let Lt;const ee=z.mipmaps,J=z.isVideoTexture!==!0,wt=Wt.__version===void 0||xt===!0,Rt=dt.dataReady,Bt=T(z,Mt);if(z.isDepthTexture)Xt=S(z.format===Lo,z.type),wt&&(J?e.texStorage2D(s.TEXTURE_2D,1,Xt,Mt.width,Mt.height):e.texImage2D(s.TEXTURE_2D,0,Xt,Mt.width,Mt.height,0,Dt,Kt,null));else if(z.isDataTexture)if(ee.length>0){J&&wt&&e.texStorage2D(s.TEXTURE_2D,Bt,Xt,ee[0].width,ee[0].height);for(let St=0,gt=ee.length;St<gt;St++)Lt=ee[St],J?Rt&&e.texSubImage2D(s.TEXTURE_2D,St,0,0,Lt.width,Lt.height,Dt,Kt,Lt.data):e.texImage2D(s.TEXTURE_2D,St,Xt,Lt.width,Lt.height,0,Dt,Kt,Lt.data);z.generateMipmaps=!1}else J?(wt&&e.texStorage2D(s.TEXTURE_2D,Bt,Xt,Mt.width,Mt.height),Rt&&j(z,Mt,Dt,Kt)):e.texImage2D(s.TEXTURE_2D,0,Xt,Mt.width,Mt.height,0,Dt,Kt,Mt.data);else if(z.isCompressedTexture)if(z.isCompressedArrayTexture){J&&wt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Bt,Xt,ee[0].width,ee[0].height,Mt.depth);for(let St=0,gt=ee.length;St<gt;St++)if(Lt=ee[St],z.format!==zn)if(Dt!==null)if(J){if(Rt)if(z.layerUpdates.size>0){const Gt=Sf(Lt.width,Lt.height,z.format,z.type);for(const te of z.layerUpdates){const we=Lt.data.subarray(te*Gt/Lt.data.BYTES_PER_ELEMENT,(te+1)*Gt/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,St,0,0,te,Lt.width,Lt.height,1,Dt,we)}z.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,St,0,0,0,Lt.width,Lt.height,Mt.depth,Dt,Lt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,St,Xt,Lt.width,Lt.height,Mt.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else J?Rt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,St,0,0,0,Lt.width,Lt.height,Mt.depth,Dt,Kt,Lt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,St,Xt,Lt.width,Lt.height,Mt.depth,0,Dt,Kt,Lt.data)}else{J&&wt&&e.texStorage2D(s.TEXTURE_2D,Bt,Xt,ee[0].width,ee[0].height);for(let St=0,gt=ee.length;St<gt;St++)Lt=ee[St],z.format!==zn?Dt!==null?J?Rt&&e.compressedTexSubImage2D(s.TEXTURE_2D,St,0,0,Lt.width,Lt.height,Dt,Lt.data):e.compressedTexImage2D(s.TEXTURE_2D,St,Xt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):J?Rt&&e.texSubImage2D(s.TEXTURE_2D,St,0,0,Lt.width,Lt.height,Dt,Kt,Lt.data):e.texImage2D(s.TEXTURE_2D,St,Xt,Lt.width,Lt.height,0,Dt,Kt,Lt.data)}else if(z.isDataArrayTexture)if(J){if(wt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Bt,Xt,Mt.width,Mt.height,Mt.depth),Rt)if(z.layerUpdates.size>0){const St=Sf(Mt.width,Mt.height,z.format,z.type);for(const gt of z.layerUpdates){const Gt=Mt.data.subarray(gt*St/Mt.data.BYTES_PER_ELEMENT,(gt+1)*St/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,gt,Mt.width,Mt.height,1,Dt,Kt,Gt)}z.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Dt,Kt,Mt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Xt,Mt.width,Mt.height,Mt.depth,0,Dt,Kt,Mt.data);else if(z.isData3DTexture)J?(wt&&e.texStorage3D(s.TEXTURE_3D,Bt,Xt,Mt.width,Mt.height,Mt.depth),Rt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Dt,Kt,Mt.data)):e.texImage3D(s.TEXTURE_3D,0,Xt,Mt.width,Mt.height,Mt.depth,0,Dt,Kt,Mt.data);else if(z.isFramebufferTexture){if(wt)if(J)e.texStorage2D(s.TEXTURE_2D,Bt,Xt,Mt.width,Mt.height);else{let St=Mt.width,gt=Mt.height;for(let Gt=0;Gt<Bt;Gt++)e.texImage2D(s.TEXTURE_2D,Gt,Xt,St,gt,0,Dt,Kt,null),St>>=1,gt>>=1}}else if(ee.length>0){if(J&&wt){const St=Nt(ee[0]);e.texStorage2D(s.TEXTURE_2D,Bt,Xt,St.width,St.height)}for(let St=0,gt=ee.length;St<gt;St++)Lt=ee[St],J?Rt&&e.texSubImage2D(s.TEXTURE_2D,St,0,0,Dt,Kt,Lt):e.texImage2D(s.TEXTURE_2D,St,Xt,Dt,Kt,Lt);z.generateMipmaps=!1}else if(J){if(wt){const St=Nt(Mt);e.texStorage2D(s.TEXTURE_2D,Bt,Xt,St.width,St.height)}Rt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Dt,Kt,Mt)}else e.texImage2D(s.TEXTURE_2D,0,Xt,Dt,Kt,Mt);v(z)&&m(lt),Wt.__version=dt.version,z.onUpdate&&z.onUpdate(z)}W.__version=z.version}function q(W,z,Q){if(z.image.length!==6)return;const lt=X(W,z),xt=z.source;e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+Q);const dt=n.get(xt);if(xt.version!==dt.__version||lt===!0){e.activeTexture(s.TEXTURE0+Q);const Wt=fe.getPrimaries(fe.workingColorSpace),At=z.colorSpace===_i?null:fe.getPrimaries(z.colorSpace),Vt=z.colorSpace===_i||Wt===At?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,z.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,z.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);const Ht=z.isCompressedTexture||z.image[0].isCompressedTexture,Mt=z.image[0]&&z.image[0].isDataTexture,Dt=[];for(let gt=0;gt<6;gt++)!Ht&&!Mt?Dt[gt]=E(z.image[gt],!0,i.maxCubemapSize):Dt[gt]=Mt?z.image[gt].image:z.image[gt],Dt[gt]=Ut(z,Dt[gt]);const Kt=Dt[0],Xt=o.convert(z.format,z.colorSpace),Lt=o.convert(z.type),ee=P(z.internalFormat,Xt,Lt,z.colorSpace),J=z.isVideoTexture!==!0,wt=dt.__version===void 0||lt===!0,Rt=xt.dataReady;let Bt=T(z,Kt);N(s.TEXTURE_CUBE_MAP,z);let St;if(Ht){J&&wt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Bt,ee,Kt.width,Kt.height);for(let gt=0;gt<6;gt++){St=Dt[gt].mipmaps;for(let Gt=0;Gt<St.length;Gt++){const te=St[Gt];z.format!==zn?Xt!==null?J?Rt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt,0,0,te.width,te.height,Xt,te.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt,ee,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt,0,0,te.width,te.height,Xt,Lt,te.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt,ee,te.width,te.height,0,Xt,Lt,te.data)}}}else{if(St=z.mipmaps,J&&wt){St.length>0&&Bt++;const gt=Nt(Dt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Bt,ee,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(Mt){J?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Dt[gt].width,Dt[gt].height,Xt,Lt,Dt[gt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ee,Dt[gt].width,Dt[gt].height,0,Xt,Lt,Dt[gt].data);for(let Gt=0;Gt<St.length;Gt++){const we=St[Gt].image[gt].image;J?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt+1,0,0,we.width,we.height,Xt,Lt,we.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt+1,ee,we.width,we.height,0,Xt,Lt,we.data)}}else{J?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Xt,Lt,Dt[gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ee,Xt,Lt,Dt[gt]);for(let Gt=0;Gt<St.length;Gt++){const te=St[Gt];J?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt+1,0,0,Xt,Lt,te.image[gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt+1,ee,Xt,Lt,te.image[gt])}}}v(z)&&m(s.TEXTURE_CUBE_MAP),dt.__version=xt.version,z.onUpdate&&z.onUpdate(z)}W.__version=z.version}function Z(W,z,Q,lt,xt,dt){const Wt=o.convert(Q.format,Q.colorSpace),At=o.convert(Q.type),Vt=P(Q.internalFormat,Wt,At,Q.colorSpace),Ht=n.get(z),Mt=n.get(Q);if(Mt.__renderTarget=z,!Ht.__hasExternalTextures){const Dt=Math.max(1,z.width>>dt),Kt=Math.max(1,z.height>>dt);xt===s.TEXTURE_3D||xt===s.TEXTURE_2D_ARRAY?e.texImage3D(xt,dt,Vt,Dt,Kt,z.depth,0,Wt,At,null):e.texImage2D(xt,dt,Vt,Dt,Kt,0,Wt,At,null)}e.bindFramebuffer(s.FRAMEBUFFER,W),pt(z)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,xt,Mt.__webglTexture,0,vt(z)):(xt===s.TEXTURE_2D||xt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,lt,xt,Mt.__webglTexture,dt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function tt(W,z,Q){if(s.bindRenderbuffer(s.RENDERBUFFER,W),z.depthBuffer){const lt=z.depthTexture,xt=lt&&lt.isDepthTexture?lt.type:null,dt=S(z.stencilBuffer,xt),Wt=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=vt(z);pt(z)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,At,dt,z.width,z.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,At,dt,z.width,z.height):s.renderbufferStorage(s.RENDERBUFFER,dt,z.width,z.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Wt,s.RENDERBUFFER,W)}else{const lt=z.textures;for(let xt=0;xt<lt.length;xt++){const dt=lt[xt],Wt=o.convert(dt.format,dt.colorSpace),At=o.convert(dt.type),Vt=P(dt.internalFormat,Wt,At,dt.colorSpace),Ht=vt(z);Q&&pt(z)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ht,Vt,z.width,z.height):pt(z)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ht,Vt,z.width,z.height):s.renderbufferStorage(s.RENDERBUFFER,Vt,z.width,z.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function it(W,z){if(z&&z.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,W),!(z.depthTexture&&z.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const lt=n.get(z.depthTexture);lt.__renderTarget=z,(!lt.__webglTexture||z.depthTexture.image.width!==z.width||z.depthTexture.image.height!==z.height)&&(z.depthTexture.image.width=z.width,z.depthTexture.image.height=z.height,z.depthTexture.needsUpdate=!0),L(z.depthTexture,0);const xt=lt.__webglTexture,dt=vt(z);if(z.depthTexture.format===Po)pt(z)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xt,0,dt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xt,0);else if(z.depthTexture.format===Lo)pt(z)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xt,0,dt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xt,0);else throw new Error("Unknown depthTexture format")}function _t(W){const z=n.get(W),Q=W.isWebGLCubeRenderTarget===!0;if(z.__boundDepthTexture!==W.depthTexture){const lt=W.depthTexture;if(z.__depthDisposeCallback&&z.__depthDisposeCallback(),lt){const xt=()=>{delete z.__boundDepthTexture,delete z.__depthDisposeCallback,lt.removeEventListener("dispose",xt)};lt.addEventListener("dispose",xt),z.__depthDisposeCallback=xt}z.__boundDepthTexture=lt}if(W.depthTexture&&!z.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");const lt=W.texture.mipmaps;lt&&lt.length>0?it(z.__webglFramebuffer[0],W):it(z.__webglFramebuffer,W)}else if(Q){z.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(s.FRAMEBUFFER,z.__webglFramebuffer[lt]),z.__webglDepthbuffer[lt]===void 0)z.__webglDepthbuffer[lt]=s.createRenderbuffer(),tt(z.__webglDepthbuffer[lt],W,!1);else{const xt=W.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=z.__webglDepthbuffer[lt];s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,xt,s.RENDERBUFFER,dt)}}else{const lt=W.texture.mipmaps;if(lt&&lt.length>0?e.bindFramebuffer(s.FRAMEBUFFER,z.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,z.__webglFramebuffer),z.__webglDepthbuffer===void 0)z.__webglDepthbuffer=s.createRenderbuffer(),tt(z.__webglDepthbuffer,W,!1);else{const xt=W.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=z.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,xt,s.RENDERBUFFER,dt)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function mt(W,z,Q){const lt=n.get(W);z!==void 0&&Z(lt.__webglFramebuffer,W,W.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Q!==void 0&&_t(W)}function G(W){const z=W.texture,Q=n.get(W),lt=n.get(z);W.addEventListener("dispose",p);const xt=W.textures,dt=W.isWebGLCubeRenderTarget===!0,Wt=xt.length>1;if(Wt||(lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture()),lt.__version=z.version,r.memory.textures++),dt){Q.__webglFramebuffer=[];for(let At=0;At<6;At++)if(z.mipmaps&&z.mipmaps.length>0){Q.__webglFramebuffer[At]=[];for(let Vt=0;Vt<z.mipmaps.length;Vt++)Q.__webglFramebuffer[At][Vt]=s.createFramebuffer()}else Q.__webglFramebuffer[At]=s.createFramebuffer()}else{if(z.mipmaps&&z.mipmaps.length>0){Q.__webglFramebuffer=[];for(let At=0;At<z.mipmaps.length;At++)Q.__webglFramebuffer[At]=s.createFramebuffer()}else Q.__webglFramebuffer=s.createFramebuffer();if(Wt)for(let At=0,Vt=xt.length;At<Vt;At++){const Ht=n.get(xt[At]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=s.createTexture(),r.memory.textures++)}if(W.samples>0&&pt(W)===!1){Q.__webglMultisampledFramebuffer=s.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let At=0;At<xt.length;At++){const Vt=xt[At];Q.__webglColorRenderbuffer[At]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Q.__webglColorRenderbuffer[At]);const Ht=o.convert(Vt.format,Vt.colorSpace),Mt=o.convert(Vt.type),Dt=P(Vt.internalFormat,Ht,Mt,Vt.colorSpace,W.isXRRenderTarget===!0),Kt=vt(W);s.renderbufferStorageMultisample(s.RENDERBUFFER,Kt,Dt,W.width,W.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.RENDERBUFFER,Q.__webglColorRenderbuffer[At])}s.bindRenderbuffer(s.RENDERBUFFER,null),W.depthBuffer&&(Q.__webglDepthRenderbuffer=s.createRenderbuffer(),tt(Q.__webglDepthRenderbuffer,W,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(dt){e.bindTexture(s.TEXTURE_CUBE_MAP,lt.__webglTexture),N(s.TEXTURE_CUBE_MAP,z);for(let At=0;At<6;At++)if(z.mipmaps&&z.mipmaps.length>0)for(let Vt=0;Vt<z.mipmaps.length;Vt++)Z(Q.__webglFramebuffer[At][Vt],W,z,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+At,Vt);else Z(Q.__webglFramebuffer[At],W,z,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);v(z)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Wt){for(let At=0,Vt=xt.length;At<Vt;At++){const Ht=xt[At],Mt=n.get(Ht);let Dt=s.TEXTURE_2D;(W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(Dt=W.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Dt,Mt.__webglTexture),N(Dt,Ht),Z(Q.__webglFramebuffer,W,Ht,s.COLOR_ATTACHMENT0+At,Dt,0),v(Ht)&&m(Dt)}e.unbindTexture()}else{let At=s.TEXTURE_2D;if((W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(At=W.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(At,lt.__webglTexture),N(At,z),z.mipmaps&&z.mipmaps.length>0)for(let Vt=0;Vt<z.mipmaps.length;Vt++)Z(Q.__webglFramebuffer[Vt],W,z,s.COLOR_ATTACHMENT0,At,Vt);else Z(Q.__webglFramebuffer,W,z,s.COLOR_ATTACHMENT0,At,0);v(z)&&m(At),e.unbindTexture()}W.depthBuffer&&_t(W)}function ot(W){const z=W.textures;for(let Q=0,lt=z.length;Q<lt;Q++){const xt=z[Q];if(v(xt)){const dt=R(W),Wt=n.get(xt).__webglTexture;e.bindTexture(dt,Wt),m(dt),e.unbindTexture()}}}const et=[],rt=[];function at(W){if(W.samples>0){if(pt(W)===!1){const z=W.textures,Q=W.width,lt=W.height;let xt=s.COLOR_BUFFER_BIT;const dt=W.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Wt=n.get(W),At=z.length>1;if(At)for(let Ht=0;Ht<z.length;Ht++)e.bindFramebuffer(s.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ht,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ht,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer);const Vt=W.texture.mipmaps;Vt&&Vt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let Ht=0;Ht<z.length;Ht++){if(W.resolveDepthBuffer&&(W.depthBuffer&&(xt|=s.DEPTH_BUFFER_BIT),W.stencilBuffer&&W.resolveStencilBuffer&&(xt|=s.STENCIL_BUFFER_BIT)),At){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Wt.__webglColorRenderbuffer[Ht]);const Mt=n.get(z[Ht]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Mt,0)}s.blitFramebuffer(0,0,Q,lt,0,0,Q,lt,xt,s.NEAREST),l===!0&&(et.length=0,rt.length=0,et.push(s.COLOR_ATTACHMENT0+Ht),W.depthBuffer&&W.resolveDepthBuffer===!1&&(et.push(dt),rt.push(dt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,rt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),At)for(let Ht=0;Ht<z.length;Ht++){e.bindFramebuffer(s.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ht,s.RENDERBUFFER,Wt.__webglColorRenderbuffer[Ht]);const Mt=n.get(z[Ht]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ht,s.TEXTURE_2D,Mt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer)}else if(W.depthBuffer&&W.resolveDepthBuffer===!1&&l){const z=W.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[z])}}}function vt(W){return Math.min(i.maxSamples,W.samples)}function pt(W){const z=n.get(W);return W.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&z.__useRenderToTexture!==!1}function yt(W){const z=r.render.frame;f.get(W)!==z&&(f.set(W,z),W.update())}function Ut(W,z){const Q=W.colorSpace,lt=W.format,xt=W.type;return W.isCompressedTexture===!0||W.isVideoTexture===!0||Q!==qs&&Q!==_i&&(fe.getTransfer(Q)===ye?(lt!==zn||xt!==Hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),z}function Nt(W){return typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement?(c.width=W.naturalWidth||W.width,c.height=W.naturalHeight||W.height):typeof VideoFrame<"u"&&W instanceof VideoFrame?(c.width=W.displayWidth,c.height=W.displayHeight):(c.width=W.width,c.height=W.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=O,this.setTexture2D=L,this.setTexture2DArray=M,this.setTexture3D=w,this.setTextureCube=A,this.rebindTextures=mt,this.setupRenderTarget=G,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=pt}function Gg(s,t){function e(n,i=_i){let o;const r=fe.getTransfer(i);if(n===Hn)return s.UNSIGNED_BYTE;if(n===Ql)return s.UNSIGNED_SHORT_4_4_4_4;if(n===tc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ah)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Rh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Eh)return s.BYTE;if(n===Th)return s.SHORT;if(n===Ro)return s.UNSIGNED_SHORT;if(n===Jl)return s.INT;if(n===fs)return s.UNSIGNED_INT;if(n===Jn)return s.FLOAT;if(n===Qs)return s.HALF_FLOAT;if(n===Ch)return s.ALPHA;if(n===Ph)return s.RGB;if(n===zn)return s.RGBA;if(n===Po)return s.DEPTH_COMPONENT;if(n===Lo)return s.DEPTH_STENCIL;if(n===ec)return s.RED;if(n===nc)return s.RED_INTEGER;if(n===Lh)return s.RG;if(n===ic)return s.RG_INTEGER;if(n===sc)return s.RGBA_INTEGER;if(n===Ur||n===Fr||n===Or||n===zr)if(r===ye)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Ur)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Or)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Ur)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Or)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pl||n===ml||n===gl||n===vl)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===pl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ml)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xl||n===_l||n===yl)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===xl||n===_l)return r===ye?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===yl)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ml||n===Sl||n===bl||n===wl||n===El||n===Tl||n===Al||n===Rl||n===Cl||n===Pl||n===Ll||n===Il||n===Dl||n===Nl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Ml)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sl)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bl)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wl)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===El)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tl)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Al)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rl)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cl)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pl)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ll)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Il)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dl)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nl)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ul||n===Fl||n===Ol)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Ul)return r===ye?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ol)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zl||n===Bl||n===kl||n===Vl)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===zl)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Bl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Co?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Wg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xg=`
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

}`;class qg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new qh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Gn({vertexShader:Wg,fragmentShader:Xg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fn(new ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jg extends to{constructor(t,e){super();const n=this;let i=null,o=1,r=null,a="local-floor",l=1,c=null,f=null,d=null,h=null,u=null,x=null;const E=typeof XRWebGLBinding<"u",v=new qg,m={},R=e.getContextAttributes();let P=null,S=null;const T=[],y=[],p=new Tt;let _=null;const g=new pn;g.viewport=new me;const b=new pn;b.viewport=new me;const D=[g,b],O=new pp;let I=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let q=T[H];return q===void 0&&(q=new Na,T[H]=q),q.getTargetRaySpace()},this.getControllerGrip=function(H){let q=T[H];return q===void 0&&(q=new Na,T[H]=q),q.getGripSpace()},this.getHand=function(H){let q=T[H];return q===void 0&&(q=new Na,T[H]=q),q.getHandSpace()};function L(H){const q=y.indexOf(H.inputSource);if(q===-1)return;const Z=T[q];Z!==void 0&&(Z.update(H.inputSource,H.frame,c||r),Z.dispatchEvent({type:H.type,data:H.inputSource}))}function M(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",M),i.removeEventListener("inputsourceschange",w);for(let H=0;H<T.length;H++){const q=y[H];q!==null&&(y[H]=null,T[H].disconnect(q))}I=null,U=null,v.reset();for(const H in m)delete m[H];t.setRenderTarget(P),u=null,h=null,d=null,i=null,S=null,j.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(p.width,p.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){o=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return d===null&&E&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(H){if(i=H,i!==null){if(P=t.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",M),i.addEventListener("inputsourceschange",w),R.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(p),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,tt=null,it=null;R.depth&&(it=R.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=R.stencil?Lo:Po,tt=R.stencil?Co:fs);const _t={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:o};d=this.getBinding(),h=d.createProjectionLayer(_t),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),S=new ki(h.textureWidth,h.textureHeight,{format:zn,type:Hn,depthTexture:new Xh(h.textureWidth,h.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:R.stencil,colorSpace:t.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const Z={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:o};u=new XRWebGLLayer(i,e,Z),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new ki(u.framebufferWidth,u.framebufferHeight,{format:zn,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),j.setContext(i),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function w(H){for(let q=0;q<H.removed.length;q++){const Z=H.removed[q],tt=y.indexOf(Z);tt>=0&&(y[tt]=null,T[tt].disconnect(Z))}for(let q=0;q<H.added.length;q++){const Z=H.added[q];let tt=y.indexOf(Z);if(tt===-1){for(let _t=0;_t<T.length;_t++)if(_t>=y.length){y.push(Z),tt=_t;break}else if(y[_t]===null){y[_t]=Z,tt=_t;break}if(tt===-1)break}const it=T[tt];it&&it.connect(Z)}}const A=new K,C=new K;function F(H,q,Z){A.setFromMatrixPosition(q.matrixWorld),C.setFromMatrixPosition(Z.matrixWorld);const tt=A.distanceTo(C),it=q.projectionMatrix.elements,_t=Z.projectionMatrix.elements,mt=it[14]/(it[10]-1),G=it[14]/(it[10]+1),ot=(it[9]+1)/it[5],et=(it[9]-1)/it[5],rt=(it[8]-1)/it[0],at=(_t[8]+1)/_t[0],vt=mt*rt,pt=mt*at,yt=tt/(-rt+at),Ut=yt*-rt;if(q.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Ut),H.translateZ(yt),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),it[10]===-1)H.projectionMatrix.copy(q.projectionMatrix),H.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{const Nt=mt+yt,W=G+yt,z=vt-Ut,Q=pt+(tt-Ut),lt=ot*G/W*Nt,xt=et*G/W*Nt;H.projectionMatrix.makePerspective(z,Q,lt,xt,Nt,W),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function B(H,q){q===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(q.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(i===null)return;let q=H.near,Z=H.far;v.texture!==null&&(v.depthNear>0&&(q=v.depthNear),v.depthFar>0&&(Z=v.depthFar)),O.near=b.near=g.near=q,O.far=b.far=g.far=Z,(I!==O.near||U!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),I=O.near,U=O.far),O.layers.mask=H.layers.mask|6,g.layers.mask=O.layers.mask&3,b.layers.mask=O.layers.mask&5;const tt=H.parent,it=O.cameras;B(O,tt);for(let _t=0;_t<it.length;_t++)B(it[_t],tt);it.length===2?F(O,g,b):O.projectionMatrix.copy(g.projectionMatrix),N(H,O,tt)};function N(H,q,Z){Z===null?H.matrix.copy(q.matrixWorld):(H.matrix.copy(Z.matrixWorld),H.matrix.invert(),H.matrix.multiply(q.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(q.projectionMatrix),H.projectionMatrixInverse.copy(q.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Io*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(h===null&&u===null))return l},this.setFoveation=function(H){l=H,h!==null&&(h.fixedFoveation=H),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=H)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(O)},this.getCameraTexture=function(H){return m[H]};let X=null;function Y(H,q){if(f=q.getViewerPose(c||r),x=q,f!==null){const Z=f.views;u!==null&&(t.setRenderTargetFramebuffer(S,u.framebuffer),t.setRenderTarget(S));let tt=!1;Z.length!==O.cameras.length&&(O.cameras.length=0,tt=!0);for(let G=0;G<Z.length;G++){const ot=Z[G];let et=null;if(u!==null)et=u.getViewport(ot);else{const at=d.getViewSubImage(h,ot);et=at.viewport,G===0&&(t.setRenderTargetTextures(S,at.colorTexture,at.depthStencilTexture),t.setRenderTarget(S))}let rt=D[G];rt===void 0&&(rt=new pn,rt.layers.enable(G),rt.viewport=new me,D[G]=rt),rt.matrix.fromArray(ot.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(ot.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(et.x,et.y,et.width,et.height),G===0&&(O.matrix.copy(rt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),tt===!0&&O.cameras.push(rt)}const it=i.enabledFeatures;if(it&&it.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&E){d=n.getBinding();const G=d.getDepthInformation(Z[0]);G&&G.isValid&&G.texture&&v.init(G,i.renderState)}if(it&&it.includes("camera-access")&&E){t.state.unbindTexture(),d=n.getBinding();for(let G=0;G<Z.length;G++){const ot=Z[G].camera;if(ot){let et=m[ot];et||(et=new qh,m[ot]=et);const rt=d.getCameraImage(ot);et.sourceTexture=rt}}}}for(let Z=0;Z<T.length;Z++){const tt=y[Z],it=T[Z];tt!==null&&it!==void 0&&it.update(tt,q,c||r)}X&&X(H,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),x=null}const j=new su;j.setAnimationLoop(Y),this.setAnimationLoop=function(H){X=H},this.dispose=function(){}}}const $i=new ei,Yg=new ve;function Zg(s,t){function e(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function n(v,m){m.color.getRGB(v.fogColor.value,Vh(s)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function i(v,m,R,P,S){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(v,m):m.isMeshToonMaterial?(o(v,m),d(v,m)):m.isMeshPhongMaterial?(o(v,m),f(v,m)):m.isMeshStandardMaterial?(o(v,m),h(v,m),m.isMeshPhysicalMaterial&&u(v,m,S)):m.isMeshMatcapMaterial?(o(v,m),x(v,m)):m.isMeshDepthMaterial?o(v,m):m.isMeshDistanceMaterial?(o(v,m),E(v,m)):m.isMeshNormalMaterial?o(v,m):m.isLineBasicMaterial?(r(v,m),m.isLineDashedMaterial&&a(v,m)):m.isPointsMaterial?l(v,m,R,P):m.isSpriteMaterial?c(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,e(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,e(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,e(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===hn&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,e(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===hn&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,e(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,e(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);const R=t.get(m),P=R.envMap,S=R.envMapRotation;P&&(v.envMap.value=P,$i.copy(S),$i.x*=-1,$i.y*=-1,$i.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),v.envMapRotation.value.setFromMatrix4(Yg.makeRotationFromEuler($i)),v.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,v.aoMapTransform))}function r(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,e(m.map,v.mapTransform))}function a(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function l(v,m,R,P){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*R,v.scale.value=P*.5,m.map&&(v.map.value=m.map,e(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,e(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function c(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,e(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,e(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function f(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function d(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function h(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function u(v,m,R){v.ior.value=m.ior,m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===hn&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=R.texture,v.transmissionSamplerSize.value.set(R.width,R.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,v.specularIntensityMapTransform))}function x(v,m){m.matcap&&(v.matcap.value=m.matcap)}function E(v,m){const R=t.get(m).light;v.referencePosition.value.setFromMatrixPosition(R.matrixWorld),v.nearDistance.value=R.shadow.camera.near,v.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Kg(s,t,e,n){let i={},o={},r=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(R,P){const S=P.program;n.uniformBlockBinding(R,S)}function c(R,P){let S=i[R.id];S===void 0&&(x(R),S=f(R),i[R.id]=S,R.addEventListener("dispose",v));const T=P.program;n.updateUBOMapping(R,T);const y=t.render.frame;o[R.id]!==y&&(h(R),o[R.id]=y)}function f(R){const P=d();R.__bindingPointIndex=P;const S=s.createBuffer(),T=R.__size,y=R.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,T,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,P,S),S}function d(){for(let R=0;R<a;R++)if(r.indexOf(R)===-1)return r.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(R){const P=i[R.id],S=R.uniforms,T=R.__cache;s.bindBuffer(s.UNIFORM_BUFFER,P);for(let y=0,p=S.length;y<p;y++){const _=Array.isArray(S[y])?S[y]:[S[y]];for(let g=0,b=_.length;g<b;g++){const D=_[g];if(u(D,y,g,T)===!0){const O=D.__offset,I=Array.isArray(D.value)?D.value:[D.value];let U=0;for(let L=0;L<I.length;L++){const M=I[L],w=E(M);typeof M=="number"||typeof M=="boolean"?(D.__data[0]=M,s.bufferSubData(s.UNIFORM_BUFFER,O+U,D.__data)):M.isMatrix3?(D.__data[0]=M.elements[0],D.__data[1]=M.elements[1],D.__data[2]=M.elements[2],D.__data[3]=0,D.__data[4]=M.elements[3],D.__data[5]=M.elements[4],D.__data[6]=M.elements[5],D.__data[7]=0,D.__data[8]=M.elements[6],D.__data[9]=M.elements[7],D.__data[10]=M.elements[8],D.__data[11]=0):(M.toArray(D.__data,U),U+=w.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,O,D.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(R,P,S,T){const y=R.value,p=P+"_"+S;if(T[p]===void 0)return typeof y=="number"||typeof y=="boolean"?T[p]=y:T[p]=y.clone(),!0;{const _=T[p];if(typeof y=="number"||typeof y=="boolean"){if(_!==y)return T[p]=y,!0}else if(_.equals(y)===!1)return _.copy(y),!0}return!1}function x(R){const P=R.uniforms;let S=0;const T=16;for(let p=0,_=P.length;p<_;p++){const g=Array.isArray(P[p])?P[p]:[P[p]];for(let b=0,D=g.length;b<D;b++){const O=g[b],I=Array.isArray(O.value)?O.value:[O.value];for(let U=0,L=I.length;U<L;U++){const M=I[U],w=E(M),A=S%T,C=A%w.boundary,F=A+C;S+=C,F!==0&&T-F<w.storage&&(S+=T-F),O.__data=new Float32Array(w.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=S,S+=w.storage}}}const y=S%T;return y>0&&(S+=T-y),R.__size=S,R.__cache={},this}function E(R){const P={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(P.boundary=4,P.storage=4):R.isVector2?(P.boundary=8,P.storage=8):R.isVector3||R.isColor?(P.boundary=16,P.storage=12):R.isVector4?(P.boundary=16,P.storage=16):R.isMatrix3?(P.boundary=48,P.storage=48):R.isMatrix4?(P.boundary=64,P.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),P}function v(R){const P=R.target;P.removeEventListener("dispose",v);const S=r.indexOf(P.__bindingPointIndex);r.splice(S,1),s.deleteBuffer(i[P.id]),delete i[P.id],delete o[P.id]}function m(){for(const R in i)s.deleteBuffer(i[R]);r=[],i={},o={}}return{bind:l,update:c,dispose:m}}class $g{constructor(t={}){const{canvas:e=$d(),context:n=null,depth:i=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;const x=new Uint32Array(4),E=new Int32Array(4);let v=null,m=null;const R=[],P=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let T=!1;this._outputColorSpace=Sn;let y=0,p=0,_=null,g=-1,b=null;const D=new me,O=new me;let I=null;const U=new Qt(0);let L=0,M=e.width,w=e.height,A=1,C=null,F=null;const B=new me(0,0,M,w),N=new me(0,0,M,w);let X=!1;const Y=new cc;let j=!1,H=!1;const q=new ve,Z=new K,tt=new me,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let _t=!1;function mt(){return _===null?A:1}let G=n;function ot(V,nt){return e.getContext(V,nt)}try{const V={alpha:!0,depth:i,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Kl}`),e.addEventListener("webglcontextlost",Rt,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",St,!1),G===null){const nt="webgl2";if(G=ot(nt,V),G===null)throw ot(nt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(V){throw console.error("THREE.WebGLRenderer: "+V.message),V}let et,rt,at,vt,pt,yt,Ut,Nt,W,z,Q,lt,xt,dt,Wt,At,Vt,Ht,Mt,Dt,Kt,Xt,Lt,ee;function J(){et=new a2(G),et.init(),Xt=new Gg(G,et),rt=new t2(G,et,t,Xt),at=new Vg(G,et),rt.reversedDepthBuffer&&h&&at.buffers.depth.setReversed(!0),vt=new f2(G),pt=new Rg,yt=new Hg(G,et,at,pt,rt,Xt,vt),Ut=new n2(S),Nt=new r2(S),W=new gp(G),Lt=new Jm(G,W),z=new l2(G,W,vt,Lt),Q=new u2(G,z,W,vt),Mt=new h2(G,rt,yt),At=new e2(pt),lt=new Ag(S,Ut,Nt,et,rt,Lt,At),xt=new Zg(S,pt),dt=new Pg,Wt=new Fg(et),Ht=new $m(S,Ut,Nt,at,Q,u,l),Vt=new Bg(S,Q,rt),ee=new Kg(G,vt,rt,at),Dt=new Qm(G,et,vt),Kt=new c2(G,et,vt),vt.programs=lt.programs,S.capabilities=rt,S.extensions=et,S.properties=pt,S.renderLists=dt,S.shadowMap=Vt,S.state=at,S.info=vt}J();const wt=new jg(S,G);this.xr=wt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const V=et.get("WEBGL_lose_context");V&&V.loseContext()},this.forceContextRestore=function(){const V=et.get("WEBGL_lose_context");V&&V.restoreContext()},this.getPixelRatio=function(){return A},this.setPixelRatio=function(V){V!==void 0&&(A=V,this.setSize(M,w,!1))},this.getSize=function(V){return V.set(M,w)},this.setSize=function(V,nt,ct=!0){if(wt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}M=V,w=nt,e.width=Math.floor(V*A),e.height=Math.floor(nt*A),ct===!0&&(e.style.width=V+"px",e.style.height=nt+"px"),this.setViewport(0,0,V,nt)},this.getDrawingBufferSize=function(V){return V.set(M*A,w*A).floor()},this.setDrawingBufferSize=function(V,nt,ct){M=V,w=nt,A=ct,e.width=Math.floor(V*ct),e.height=Math.floor(nt*ct),this.setViewport(0,0,V,nt)},this.getCurrentViewport=function(V){return V.copy(D)},this.getViewport=function(V){return V.copy(B)},this.setViewport=function(V,nt,ct,ft){V.isVector4?B.set(V.x,V.y,V.z,V.w):B.set(V,nt,ct,ft),at.viewport(D.copy(B).multiplyScalar(A).round())},this.getScissor=function(V){return V.copy(N)},this.setScissor=function(V,nt,ct,ft){V.isVector4?N.set(V.x,V.y,V.z,V.w):N.set(V,nt,ct,ft),at.scissor(O.copy(N).multiplyScalar(A).round())},this.getScissorTest=function(){return X},this.setScissorTest=function(V){at.setScissorTest(X=V)},this.setOpaqueSort=function(V){C=V},this.setTransparentSort=function(V){F=V},this.getClearColor=function(V){return V.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(V=!0,nt=!0,ct=!0){let ft=0;if(V){let st=!1;if(_!==null){const bt=_.texture.format;st=bt===sc||bt===ic||bt===nc}if(st){const bt=_.texture.type,It=bt===Hn||bt===fs||bt===Ro||bt===Co||bt===Ql||bt===tc,kt=Ht.getClearColor(),Ft=Ht.getClearAlpha(),Zt=kt.r,$t=kt.g,jt=kt.b;It?(x[0]=Zt,x[1]=$t,x[2]=jt,x[3]=Ft,G.clearBufferuiv(G.COLOR,0,x)):(E[0]=Zt,E[1]=$t,E[2]=jt,E[3]=Ft,G.clearBufferiv(G.COLOR,0,E))}else ft|=G.COLOR_BUFFER_BIT}nt&&(ft|=G.DEPTH_BUFFER_BIT),ct&&(ft|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Ht.dispose(),dt.dispose(),Wt.dispose(),pt.dispose(),Ut.dispose(),Nt.dispose(),Q.dispose(),Lt.dispose(),ee.dispose(),lt.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",Xn),wt.removeEventListener("sessionend",Dc),Wi.stop()};function Rt(V){V.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Bt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const V=vt.autoReset,nt=Vt.enabled,ct=Vt.autoUpdate,ft=Vt.needsUpdate,st=Vt.type;J(),vt.autoReset=V,Vt.enabled=nt,Vt.autoUpdate=ct,Vt.needsUpdate=ft,Vt.type=st}function St(V){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",V.statusMessage)}function gt(V){const nt=V.target;nt.removeEventListener("dispose",gt),Gt(nt)}function Gt(V){te(V),pt.remove(V)}function te(V){const nt=pt.get(V).programs;nt!==void 0&&(nt.forEach(function(ct){lt.releaseProgram(ct)}),V.isShaderMaterial&&lt.releaseShaderCache(V))}this.renderBufferDirect=function(V,nt,ct,ft,st,bt){nt===null&&(nt=it);const It=st.isMesh&&st.matrixWorld.determinant()<0,kt=Hu(V,nt,ct,ft,st);at.setMaterial(ft,It);let Ft=ct.index,Zt=1;if(ft.wireframe===!0){if(Ft=z.getWireframeAttribute(ct),Ft===void 0)return;Zt=2}const $t=ct.drawRange,jt=ct.attributes.position;let oe=$t.start*Zt,_e=($t.start+$t.count)*Zt;bt!==null&&(oe=Math.max(oe,bt.start*Zt),_e=Math.min(_e,(bt.start+bt.count)*Zt)),Ft!==null?(oe=Math.max(oe,0),_e=Math.min(_e,Ft.count)):jt!=null&&(oe=Math.max(oe,0),_e=Math.min(_e,jt.count));const Ue=_e-oe;if(Ue<0||Ue===1/0)return;Lt.setup(st,ft,kt,ct,Ft);let Ee,Se=Dt;if(Ft!==null&&(Ee=W.get(Ft),Se=Kt,Se.setIndex(Ee)),st.isMesh)ft.wireframe===!0?(at.setLineWidth(ft.wireframeLinewidth*mt()),Se.setMode(G.LINES)):Se.setMode(G.TRIANGLES);else if(st.isLine){let Yt=ft.linewidth;Yt===void 0&&(Yt=1),at.setLineWidth(Yt*mt()),st.isLineSegments?Se.setMode(G.LINES):st.isLineLoop?Se.setMode(G.LINE_LOOP):Se.setMode(G.LINE_STRIP)}else st.isPoints?Se.setMode(G.POINTS):st.isSprite&&Se.setMode(G.TRIANGLES);if(st.isBatchedMesh)if(st._multiDrawInstances!==null)Do("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Se.renderMultiDrawInstances(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount,st._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))Se.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{const Yt=st._multiDrawStarts,Ce=st._multiDrawCounts,ce=st._multiDrawCount,vn=Ft?W.get(Ft).bytesPerElement:1,ds=pt.get(ft).currentProgram.getUniforms();for(let xn=0;xn<ce;xn++)ds.setValue(G,"_gl_DrawID",xn),Se.render(Yt[xn]/vn,Ce[xn])}else if(st.isInstancedMesh)Se.renderInstances(oe,Ue,st.count);else if(ct.isInstancedBufferGeometry){const Yt=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,Ce=Math.min(ct.instanceCount,Yt);Se.renderInstances(oe,Ue,Ce)}else Se.render(oe,Ue)};function we(V,nt,ct){V.transparent===!0&&V.side===Je&&V.forceSinglePass===!1?(V.side=hn,V.needsUpdate=!0,ir(V,nt,ct),V.side=Bi,V.needsUpdate=!0,ir(V,nt,ct),V.side=Je):ir(V,nt,ct)}this.compile=function(V,nt,ct=null){ct===null&&(ct=V),m=Wt.get(ct),m.init(nt),P.push(m),ct.traverseVisible(function(st){st.isLight&&st.layers.test(nt.layers)&&(m.pushLight(st),st.castShadow&&m.pushShadow(st))}),V!==ct&&V.traverseVisible(function(st){st.isLight&&st.layers.test(nt.layers)&&(m.pushLight(st),st.castShadow&&m.pushShadow(st))}),m.setupLights();const ft=new Set;return V.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;const bt=st.material;if(bt)if(Array.isArray(bt))for(let It=0;It<bt.length;It++){const kt=bt[It];we(kt,ct,st),ft.add(kt)}else we(bt,ct,st),ft.add(bt)}),m=P.pop(),ft},this.compileAsync=function(V,nt,ct=null){const ft=this.compile(V,nt,ct);return new Promise(st=>{function bt(){if(ft.forEach(function(It){pt.get(It).currentProgram.isReady()&&ft.delete(It)}),ft.size===0){st(V);return}setTimeout(bt,10)}et.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let pe=null;function ri(V){pe&&pe(V)}function Xn(){Wi.stop()}function Dc(){Wi.start()}const Wi=new su;Wi.setAnimationLoop(ri),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(V){pe=V,wt.setAnimationLoop(V),V===null?Wi.stop():Wi.start()},wt.addEventListener("sessionstart",Xn),wt.addEventListener("sessionend",Dc),this.render=function(V,nt){if(nt!==void 0&&nt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),nt.parent===null&&nt.matrixWorldAutoUpdate===!0&&nt.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(nt),nt=wt.getCamera()),V.isScene===!0&&V.onBeforeRender(S,V,nt,_),m=Wt.get(V,P.length),m.init(nt),P.push(m),q.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),Y.setFromProjectionMatrix(q,Qn,nt.reversedDepth),H=this.localClippingEnabled,j=At.init(this.clippingPlanes,H),v=dt.get(V,R.length),v.init(),R.push(v),wt.enabled===!0&&wt.isPresenting===!0){const bt=S.xr.getDepthSensingMesh();bt!==null&&ha(bt,nt,-1/0,S.sortObjects)}ha(V,nt,0,S.sortObjects),v.finish(),S.sortObjects===!0&&v.sort(C,F),_t=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,_t&&Ht.addToRenderList(v,V),this.info.render.frame++,j===!0&&At.beginShadows();const ct=m.state.shadowsArray;Vt.render(ct,V,nt),j===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const ft=v.opaque,st=v.transmissive;if(m.setupLights(),nt.isArrayCamera){const bt=nt.cameras;if(st.length>0)for(let It=0,kt=bt.length;It<kt;It++){const Ft=bt[It];Uc(ft,st,V,Ft)}_t&&Ht.render(V);for(let It=0,kt=bt.length;It<kt;It++){const Ft=bt[It];Nc(v,V,Ft,Ft.viewport)}}else st.length>0&&Uc(ft,st,V,nt),_t&&Ht.render(V),Nc(v,V,nt);_!==null&&p===0&&(yt.updateMultisampleRenderTarget(_),yt.updateRenderTargetMipmap(_)),V.isScene===!0&&V.onAfterRender(S,V,nt),Lt.resetDefaultState(),g=-1,b=null,P.pop(),P.length>0?(m=P[P.length-1],j===!0&&At.setGlobalState(S.clippingPlanes,m.state.camera)):m=null,R.pop(),R.length>0?v=R[R.length-1]:v=null};function ha(V,nt,ct,ft){if(V.visible===!1)return;if(V.layers.test(nt.layers)){if(V.isGroup)ct=V.renderOrder;else if(V.isLOD)V.autoUpdate===!0&&V.update(nt);else if(V.isLight)m.pushLight(V),V.castShadow&&m.pushShadow(V);else if(V.isSprite){if(!V.frustumCulled||Y.intersectsSprite(V)){ft&&tt.setFromMatrixPosition(V.matrixWorld).applyMatrix4(q);const It=Q.update(V),kt=V.material;kt.visible&&v.push(V,It,kt,ct,tt.z,null)}}else if((V.isMesh||V.isLine||V.isPoints)&&(!V.frustumCulled||Y.intersectsObject(V))){const It=Q.update(V),kt=V.material;if(ft&&(V.boundingSphere!==void 0?(V.boundingSphere===null&&V.computeBoundingSphere(),tt.copy(V.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),tt.copy(It.boundingSphere.center)),tt.applyMatrix4(V.matrixWorld).applyMatrix4(q)),Array.isArray(kt)){const Ft=It.groups;for(let Zt=0,$t=Ft.length;Zt<$t;Zt++){const jt=Ft[Zt],oe=kt[jt.materialIndex];oe&&oe.visible&&v.push(V,It,oe,ct,tt.z,jt)}}else kt.visible&&v.push(V,It,kt,ct,tt.z,null)}}const bt=V.children;for(let It=0,kt=bt.length;It<kt;It++)ha(bt[It],nt,ct,ft)}function Nc(V,nt,ct,ft){const st=V.opaque,bt=V.transmissive,It=V.transparent;m.setupLightsView(ct),j===!0&&At.setGlobalState(S.clippingPlanes,ct),ft&&at.viewport(D.copy(ft)),st.length>0&&nr(st,nt,ct),bt.length>0&&nr(bt,nt,ct),It.length>0&&nr(It,nt,ct),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Uc(V,nt,ct,ft){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ft.id]===void 0&&(m.state.transmissionRenderTarget[ft.id]=new ki(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Qs:Hn,minFilter:ss,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));const bt=m.state.transmissionRenderTarget[ft.id],It=ft.viewport||D;bt.setSize(It.z*S.transmissionResolutionScale,It.w*S.transmissionResolutionScale);const kt=S.getRenderTarget(),Ft=S.getActiveCubeFace(),Zt=S.getActiveMipmapLevel();S.setRenderTarget(bt),S.getClearColor(U),L=S.getClearAlpha(),L<1&&S.setClearColor(16777215,.5),S.clear(),_t&&Ht.render(ct);const $t=S.toneMapping;S.toneMapping=Oi;const jt=ft.viewport;if(ft.viewport!==void 0&&(ft.viewport=void 0),m.setupLightsView(ft),j===!0&&At.setGlobalState(S.clippingPlanes,ft),nr(V,ct,ft),yt.updateMultisampleRenderTarget(bt),yt.updateRenderTargetMipmap(bt),et.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let _e=0,Ue=nt.length;_e<Ue;_e++){const Ee=nt[_e],Se=Ee.object,Yt=Ee.geometry,Ce=Ee.material,ce=Ee.group;if(Ce.side===Je&&Se.layers.test(ft.layers)){const vn=Ce.side;Ce.side=hn,Ce.needsUpdate=!0,Fc(Se,ct,ft,Yt,Ce,ce),Ce.side=vn,Ce.needsUpdate=!0,oe=!0}}oe===!0&&(yt.updateMultisampleRenderTarget(bt),yt.updateRenderTargetMipmap(bt))}S.setRenderTarget(kt,Ft,Zt),S.setClearColor(U,L),jt!==void 0&&(ft.viewport=jt),S.toneMapping=$t}function nr(V,nt,ct){const ft=nt.isScene===!0?nt.overrideMaterial:null;for(let st=0,bt=V.length;st<bt;st++){const It=V[st],kt=It.object,Ft=It.geometry,Zt=It.group;let $t=It.material;$t.allowOverride===!0&&ft!==null&&($t=ft),kt.layers.test(ct.layers)&&Fc(kt,nt,ct,Ft,$t,Zt)}}function Fc(V,nt,ct,ft,st,bt){V.onBeforeRender(S,nt,ct,ft,st,bt),V.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,V.matrixWorld),V.normalMatrix.getNormalMatrix(V.modelViewMatrix),st.onBeforeRender(S,nt,ct,ft,V,bt),st.transparent===!0&&st.side===Je&&st.forceSinglePass===!1?(st.side=hn,st.needsUpdate=!0,S.renderBufferDirect(ct,nt,ft,st,V,bt),st.side=Bi,st.needsUpdate=!0,S.renderBufferDirect(ct,nt,ft,st,V,bt),st.side=Je):S.renderBufferDirect(ct,nt,ft,st,V,bt),V.onAfterRender(S,nt,ct,ft,st,bt)}function ir(V,nt,ct){nt.isScene!==!0&&(nt=it);const ft=pt.get(V),st=m.state.lights,bt=m.state.shadowsArray,It=st.state.version,kt=lt.getParameters(V,st.state,bt,nt,ct),Ft=lt.getProgramCacheKey(kt);let Zt=ft.programs;ft.environment=V.isMeshStandardMaterial?nt.environment:null,ft.fog=nt.fog,ft.envMap=(V.isMeshStandardMaterial?Nt:Ut).get(V.envMap||ft.environment),ft.envMapRotation=ft.environment!==null&&V.envMap===null?nt.environmentRotation:V.envMapRotation,Zt===void 0&&(V.addEventListener("dispose",gt),Zt=new Map,ft.programs=Zt);let $t=Zt.get(Ft);if($t!==void 0){if(ft.currentProgram===$t&&ft.lightsStateVersion===It)return zc(V,kt),$t}else kt.uniforms=lt.getUniforms(V),V.onBeforeCompile(kt,S),$t=lt.acquireProgram(kt,Ft),Zt.set(Ft,$t),ft.uniforms=kt.uniforms;const jt=ft.uniforms;return(!V.isShaderMaterial&&!V.isRawShaderMaterial||V.clipping===!0)&&(jt.clippingPlanes=At.uniform),zc(V,kt),ft.needsLights=Wu(V),ft.lightsStateVersion=It,ft.needsLights&&(jt.ambientLightColor.value=st.state.ambient,jt.lightProbe.value=st.state.probe,jt.directionalLights.value=st.state.directional,jt.directionalLightShadows.value=st.state.directionalShadow,jt.spotLights.value=st.state.spot,jt.spotLightShadows.value=st.state.spotShadow,jt.rectAreaLights.value=st.state.rectArea,jt.ltc_1.value=st.state.rectAreaLTC1,jt.ltc_2.value=st.state.rectAreaLTC2,jt.pointLights.value=st.state.point,jt.pointLightShadows.value=st.state.pointShadow,jt.hemisphereLights.value=st.state.hemi,jt.directionalShadowMap.value=st.state.directionalShadowMap,jt.directionalShadowMatrix.value=st.state.directionalShadowMatrix,jt.spotShadowMap.value=st.state.spotShadowMap,jt.spotLightMatrix.value=st.state.spotLightMatrix,jt.spotLightMap.value=st.state.spotLightMap,jt.pointShadowMap.value=st.state.pointShadowMap,jt.pointShadowMatrix.value=st.state.pointShadowMatrix),ft.currentProgram=$t,ft.uniformsList=null,$t}function Oc(V){if(V.uniformsList===null){const nt=V.currentProgram.getUniforms();V.uniformsList=Br.seqWithValue(nt.seq,V.uniforms)}return V.uniformsList}function zc(V,nt){const ct=pt.get(V);ct.outputColorSpace=nt.outputColorSpace,ct.batching=nt.batching,ct.batchingColor=nt.batchingColor,ct.instancing=nt.instancing,ct.instancingColor=nt.instancingColor,ct.instancingMorph=nt.instancingMorph,ct.skinning=nt.skinning,ct.morphTargets=nt.morphTargets,ct.morphNormals=nt.morphNormals,ct.morphColors=nt.morphColors,ct.morphTargetsCount=nt.morphTargetsCount,ct.numClippingPlanes=nt.numClippingPlanes,ct.numIntersection=nt.numClipIntersection,ct.vertexAlphas=nt.vertexAlphas,ct.vertexTangents=nt.vertexTangents,ct.toneMapping=nt.toneMapping}function Hu(V,nt,ct,ft,st){nt.isScene!==!0&&(nt=it),yt.resetTextureUnits();const bt=nt.fog,It=ft.isMeshStandardMaterial?nt.environment:null,kt=_===null?S.outputColorSpace:_.isXRRenderTarget===!0?_.texture.colorSpace:qs,Ft=(ft.isMeshStandardMaterial?Nt:Ut).get(ft.envMap||It),Zt=ft.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,$t=!!ct.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),jt=!!ct.morphAttributes.position,oe=!!ct.morphAttributes.normal,_e=!!ct.morphAttributes.color;let Ue=Oi;ft.toneMapped&&(_===null||_.isXRRenderTarget===!0)&&(Ue=S.toneMapping);const Ee=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Se=Ee!==void 0?Ee.length:0,Yt=pt.get(ft),Ce=m.state.lights;if(j===!0&&(H===!0||V!==b)){const an=V===b&&ft.id===g;At.setState(ft,V,an)}let ce=!1;ft.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Ce.state.version||Yt.outputColorSpace!==kt||st.isBatchedMesh&&Yt.batching===!1||!st.isBatchedMesh&&Yt.batching===!0||st.isBatchedMesh&&Yt.batchingColor===!0&&st.colorTexture===null||st.isBatchedMesh&&Yt.batchingColor===!1&&st.colorTexture!==null||st.isInstancedMesh&&Yt.instancing===!1||!st.isInstancedMesh&&Yt.instancing===!0||st.isSkinnedMesh&&Yt.skinning===!1||!st.isSkinnedMesh&&Yt.skinning===!0||st.isInstancedMesh&&Yt.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&Yt.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&Yt.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&Yt.instancingMorph===!1&&st.morphTexture!==null||Yt.envMap!==Ft||ft.fog===!0&&Yt.fog!==bt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==At.numPlanes||Yt.numIntersection!==At.numIntersection)||Yt.vertexAlphas!==Zt||Yt.vertexTangents!==$t||Yt.morphTargets!==jt||Yt.morphNormals!==oe||Yt.morphColors!==_e||Yt.toneMapping!==Ue||Yt.morphTargetsCount!==Se)&&(ce=!0):(ce=!0,Yt.__version=ft.version);let vn=Yt.currentProgram;ce===!0&&(vn=ir(ft,nt,st));let ds=!1,xn=!1,so=!1;const Pe=vn.getUniforms(),En=Yt.uniforms;if(at.useProgram(vn.program)&&(ds=!0,xn=!0,so=!0),ft.id!==g&&(g=ft.id,xn=!0),ds||b!==V){at.buffers.depth.getReversed()&&V.reversedDepth!==!0&&(V._reversedDepth=!0,V.updateProjectionMatrix()),Pe.setValue(G,"projectionMatrix",V.projectionMatrix),Pe.setValue(G,"viewMatrix",V.matrixWorldInverse);const un=Pe.map.cameraPosition;un!==void 0&&un.setValue(G,Z.setFromMatrixPosition(V.matrixWorld)),rt.logarithmicDepthBuffer&&Pe.setValue(G,"logDepthBufFC",2/(Math.log(V.far+1)/Math.LN2)),(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)&&Pe.setValue(G,"isOrthographic",V.isOrthographicCamera===!0),b!==V&&(b=V,xn=!0,so=!0)}if(st.isSkinnedMesh){Pe.setOptional(G,st,"bindMatrix"),Pe.setOptional(G,st,"bindMatrixInverse");const an=st.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Pe.setValue(G,"boneTexture",an.boneTexture,yt))}st.isBatchedMesh&&(Pe.setOptional(G,st,"batchingTexture"),Pe.setValue(G,"batchingTexture",st._matricesTexture,yt),Pe.setOptional(G,st,"batchingIdTexture"),Pe.setValue(G,"batchingIdTexture",st._indirectTexture,yt),Pe.setOptional(G,st,"batchingColorTexture"),st._colorsTexture!==null&&Pe.setValue(G,"batchingColorTexture",st._colorsTexture,yt));const Tn=ct.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&Mt.update(st,ct,vn),(xn||Yt.receiveShadow!==st.receiveShadow)&&(Yt.receiveShadow=st.receiveShadow,Pe.setValue(G,"receiveShadow",st.receiveShadow)),ft.isMeshGouraudMaterial&&ft.envMap!==null&&(En.envMap.value=Ft,En.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),ft.isMeshStandardMaterial&&ft.envMap===null&&nt.environment!==null&&(En.envMapIntensity.value=nt.environmentIntensity),xn&&(Pe.setValue(G,"toneMappingExposure",S.toneMappingExposure),Yt.needsLights&&Gu(En,so),bt&&ft.fog===!0&&xt.refreshFogUniforms(En,bt),xt.refreshMaterialUniforms(En,ft,A,w,m.state.transmissionRenderTarget[V.id]),Br.upload(G,Oc(Yt),En,yt)),ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0&&(Br.upload(G,Oc(Yt),En,yt),ft.uniformsNeedUpdate=!1),ft.isSpriteMaterial&&Pe.setValue(G,"center",st.center),Pe.setValue(G,"modelViewMatrix",st.modelViewMatrix),Pe.setValue(G,"normalMatrix",st.normalMatrix),Pe.setValue(G,"modelMatrix",st.matrixWorld),ft.isShaderMaterial||ft.isRawShaderMaterial){const an=ft.uniformsGroups;for(let un=0,ua=an.length;un<ua;un++){const Xi=an[un];ee.update(Xi,vn),ee.bind(Xi,vn)}}return vn}function Gu(V,nt){V.ambientLightColor.needsUpdate=nt,V.lightProbe.needsUpdate=nt,V.directionalLights.needsUpdate=nt,V.directionalLightShadows.needsUpdate=nt,V.pointLights.needsUpdate=nt,V.pointLightShadows.needsUpdate=nt,V.spotLights.needsUpdate=nt,V.spotLightShadows.needsUpdate=nt,V.rectAreaLights.needsUpdate=nt,V.hemisphereLights.needsUpdate=nt}function Wu(V){return V.isMeshLambertMaterial||V.isMeshToonMaterial||V.isMeshPhongMaterial||V.isMeshStandardMaterial||V.isShadowMaterial||V.isShaderMaterial&&V.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return p},this.getRenderTarget=function(){return _},this.setRenderTargetTextures=function(V,nt,ct){const ft=pt.get(V);ft.__autoAllocateDepthBuffer=V.resolveDepthBuffer===!1,ft.__autoAllocateDepthBuffer===!1&&(ft.__useRenderToTexture=!1),pt.get(V.texture).__webglTexture=nt,pt.get(V.depthTexture).__webglTexture=ft.__autoAllocateDepthBuffer?void 0:ct,ft.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(V,nt){const ct=pt.get(V);ct.__webglFramebuffer=nt,ct.__useDefaultFramebuffer=nt===void 0};const Xu=G.createFramebuffer();this.setRenderTarget=function(V,nt=0,ct=0){_=V,y=nt,p=ct;let ft=!0,st=null,bt=!1,It=!1;if(V){const Ft=pt.get(V);if(Ft.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(G.FRAMEBUFFER,null),ft=!1;else if(Ft.__webglFramebuffer===void 0)yt.setupRenderTarget(V);else if(Ft.__hasExternalTextures)yt.rebindTextures(V,pt.get(V.texture).__webglTexture,pt.get(V.depthTexture).__webglTexture);else if(V.depthBuffer){const jt=V.depthTexture;if(Ft.__boundDepthTexture!==jt){if(jt!==null&&pt.has(jt)&&(V.width!==jt.image.width||V.height!==jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");yt.setupDepthRenderbuffer(V)}}const Zt=V.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(It=!0);const $t=pt.get(V).__webglFramebuffer;V.isWebGLCubeRenderTarget?(Array.isArray($t[nt])?st=$t[nt][ct]:st=$t[nt],bt=!0):V.samples>0&&yt.useMultisampledRTT(V)===!1?st=pt.get(V).__webglMultisampledFramebuffer:Array.isArray($t)?st=$t[ct]:st=$t,D.copy(V.viewport),O.copy(V.scissor),I=V.scissorTest}else D.copy(B).multiplyScalar(A).floor(),O.copy(N).multiplyScalar(A).floor(),I=X;if(ct!==0&&(st=Xu),at.bindFramebuffer(G.FRAMEBUFFER,st)&&ft&&at.drawBuffers(V,st),at.viewport(D),at.scissor(O),at.setScissorTest(I),bt){const Ft=pt.get(V.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ft.__webglTexture,ct)}else if(It){const Ft=nt;for(let Zt=0;Zt<V.textures.length;Zt++){const $t=pt.get(V.textures[Zt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Zt,$t.__webglTexture,ct,Ft)}}else if(V!==null&&ct!==0){const Ft=pt.get(V.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ft.__webglTexture,ct)}g=-1},this.readRenderTargetPixels=function(V,nt,ct,ft,st,bt,It,kt=0){if(!(V&&V.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=pt.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&It!==void 0&&(Ft=Ft[It]),Ft){at.bindFramebuffer(G.FRAMEBUFFER,Ft);try{const Zt=V.textures[kt],$t=Zt.format,jt=Zt.type;if(!rt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}nt>=0&&nt<=V.width-ft&&ct>=0&&ct<=V.height-st&&(V.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+kt),G.readPixels(nt,ct,ft,st,Xt.convert($t),Xt.convert(jt),bt))}finally{const Zt=_!==null?pt.get(_).__webglFramebuffer:null;at.bindFramebuffer(G.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(V,nt,ct,ft,st,bt,It,kt=0){if(!(V&&V.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=pt.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&It!==void 0&&(Ft=Ft[It]),Ft)if(nt>=0&&nt<=V.width-ft&&ct>=0&&ct<=V.height-st){at.bindFramebuffer(G.FRAMEBUFFER,Ft);const Zt=V.textures[kt],$t=Zt.format,jt=Zt.type;if(!rt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const oe=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,oe),G.bufferData(G.PIXEL_PACK_BUFFER,bt.byteLength,G.STREAM_READ),V.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+kt),G.readPixels(nt,ct,ft,st,Xt.convert($t),Xt.convert(jt),0);const _e=_!==null?pt.get(_).__webglFramebuffer:null;at.bindFramebuffer(G.FRAMEBUFFER,_e);const Ue=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Jd(G,Ue,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,oe),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,bt),G.deleteBuffer(oe),G.deleteSync(Ue),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(V,nt=null,ct=0){const ft=Math.pow(2,-ct),st=Math.floor(V.image.width*ft),bt=Math.floor(V.image.height*ft),It=nt!==null?nt.x:0,kt=nt!==null?nt.y:0;yt.setTexture2D(V,0),G.copyTexSubImage2D(G.TEXTURE_2D,ct,0,0,It,kt,st,bt),at.unbindTexture()};const qu=G.createFramebuffer(),ju=G.createFramebuffer();this.copyTextureToTexture=function(V,nt,ct=null,ft=null,st=0,bt=null){bt===null&&(st!==0?(Do("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=st,st=0):bt=0);let It,kt,Ft,Zt,$t,jt,oe,_e,Ue;const Ee=V.isCompressedTexture?V.mipmaps[bt]:V.image;if(ct!==null)It=ct.max.x-ct.min.x,kt=ct.max.y-ct.min.y,Ft=ct.isBox3?ct.max.z-ct.min.z:1,Zt=ct.min.x,$t=ct.min.y,jt=ct.isBox3?ct.min.z:0;else{const Tn=Math.pow(2,-st);It=Math.floor(Ee.width*Tn),kt=Math.floor(Ee.height*Tn),V.isDataArrayTexture?Ft=Ee.depth:V.isData3DTexture?Ft=Math.floor(Ee.depth*Tn):Ft=1,Zt=0,$t=0,jt=0}ft!==null?(oe=ft.x,_e=ft.y,Ue=ft.z):(oe=0,_e=0,Ue=0);const Se=Xt.convert(nt.format),Yt=Xt.convert(nt.type);let Ce;nt.isData3DTexture?(yt.setTexture3D(nt,0),Ce=G.TEXTURE_3D):nt.isDataArrayTexture||nt.isCompressedArrayTexture?(yt.setTexture2DArray(nt,0),Ce=G.TEXTURE_2D_ARRAY):(yt.setTexture2D(nt,0),Ce=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,nt.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nt.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,nt.unpackAlignment);const ce=G.getParameter(G.UNPACK_ROW_LENGTH),vn=G.getParameter(G.UNPACK_IMAGE_HEIGHT),ds=G.getParameter(G.UNPACK_SKIP_PIXELS),xn=G.getParameter(G.UNPACK_SKIP_ROWS),so=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Ee.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ee.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Zt),G.pixelStorei(G.UNPACK_SKIP_ROWS,$t),G.pixelStorei(G.UNPACK_SKIP_IMAGES,jt);const Pe=V.isDataArrayTexture||V.isData3DTexture,En=nt.isDataArrayTexture||nt.isData3DTexture;if(V.isDepthTexture){const Tn=pt.get(V),an=pt.get(nt),un=pt.get(Tn.__renderTarget),ua=pt.get(an.__renderTarget);at.bindFramebuffer(G.READ_FRAMEBUFFER,un.__webglFramebuffer),at.bindFramebuffer(G.DRAW_FRAMEBUFFER,ua.__webglFramebuffer);for(let Xi=0;Xi<Ft;Xi++)Pe&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,pt.get(V).__webglTexture,st,jt+Xi),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,pt.get(nt).__webglTexture,bt,Ue+Xi)),G.blitFramebuffer(Zt,$t,It,kt,oe,_e,It,kt,G.DEPTH_BUFFER_BIT,G.NEAREST);at.bindFramebuffer(G.READ_FRAMEBUFFER,null),at.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(st!==0||V.isRenderTargetTexture||pt.has(V)){const Tn=pt.get(V),an=pt.get(nt);at.bindFramebuffer(G.READ_FRAMEBUFFER,qu),at.bindFramebuffer(G.DRAW_FRAMEBUFFER,ju);for(let un=0;un<Ft;un++)Pe?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Tn.__webglTexture,st,jt+un):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Tn.__webglTexture,st),En?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,an.__webglTexture,bt,Ue+un):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,an.__webglTexture,bt),st!==0?G.blitFramebuffer(Zt,$t,It,kt,oe,_e,It,kt,G.COLOR_BUFFER_BIT,G.NEAREST):En?G.copyTexSubImage3D(Ce,bt,oe,_e,Ue+un,Zt,$t,It,kt):G.copyTexSubImage2D(Ce,bt,oe,_e,Zt,$t,It,kt);at.bindFramebuffer(G.READ_FRAMEBUFFER,null),at.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else En?V.isDataTexture||V.isData3DTexture?G.texSubImage3D(Ce,bt,oe,_e,Ue,It,kt,Ft,Se,Yt,Ee.data):nt.isCompressedArrayTexture?G.compressedTexSubImage3D(Ce,bt,oe,_e,Ue,It,kt,Ft,Se,Ee.data):G.texSubImage3D(Ce,bt,oe,_e,Ue,It,kt,Ft,Se,Yt,Ee):V.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,bt,oe,_e,It,kt,Se,Yt,Ee.data):V.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,bt,oe,_e,Ee.width,Ee.height,Se,Ee.data):G.texSubImage2D(G.TEXTURE_2D,bt,oe,_e,It,kt,Se,Yt,Ee);G.pixelStorei(G.UNPACK_ROW_LENGTH,ce),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,vn),G.pixelStorei(G.UNPACK_SKIP_PIXELS,ds),G.pixelStorei(G.UNPACK_SKIP_ROWS,xn),G.pixelStorei(G.UNPACK_SKIP_IMAGES,so),bt===0&&nt.generateMipmaps&&G.generateMipmap(Ce),at.unbindTexture()},this.initRenderTarget=function(V){pt.get(V).__webglFramebuffer===void 0&&yt.setupRenderTarget(V)},this.initTexture=function(V){V.isCubeTexture?yt.setTextureCube(V,0):V.isData3DTexture?yt.setTexture3D(V,0):V.isDataArrayTexture||V.isCompressedArrayTexture?yt.setTexture2DArray(V,0):yt.setTexture2D(V,0),at.unbindTexture()},this.resetState=function(){y=0,p=0,_=null,at.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}const ut=K,$=Math.PI,ti=$*2,Et=Math.sin,Ct=Math.cos,Vi=Ds.clamp;let ja=120608;function ht(){return ja=ja*16807%2147483647,ja/2147483647}const ge=s=>s[Math.floor(ht()*s.length)];function xe(s,t,e){const n=document.createElement("canvas");n.width=s,n.height=t,e(n.getContext("2d"),s,t);const i=new R0(n);return i.colorSpace=Sn,i.anisotropy=4,i}function be(s,t,e,n,i,o,r=0){s.fillStyle=o,s.beginPath(),s.ellipse(t,e,n,i,r,0,ti),s.fill()}function Hi(s){const t=s==="rock",e=s==="grass",n=s==="brick";let i=xe(512,512,o=>{if(o.fillStyle=e?"#90cf64":t?"#e6bb88":n?"#8e9da5":"#e5e0d8",o.fillRect(0,0,512,512),!t&&!e){let r=128,a=n?52:86;for(let l=0;l<Math.round(512/a);l++)for(let c=-1;c<5;c++){let f=(c+l%2*.5)*r,d=l*512/Math.round(512/a);o.fillStyle="rgba(95,95,130,"+ht()*.085+")",o.fillRect(f,d,r,a),o.strokeStyle=n?"#5f6b7b":"#bebec1",o.lineWidth=n?3:1.6,o.strokeRect(f,d,r,512/Math.round(512/a)),o.strokeStyle="#ffffef99",o.strokeRect(f+2,d+2,r-4,512/Math.round(512/a)-4)}}for(let r=0;r<(t?74e3:18e3);r++){const a=ht()*512,l=ht()*512,c=ht();e?be(o,a,l,c*4,c*1.3,ge(["#d6ee794f","#34964932","#fff9763a"]),ht()*$):(o.globalAlpha=ht()*(t?.28:.09),o.fillStyle=ge(["#933f1c","#fffcdd","#554448","#ffffee"]),o.fillRect(a,l,1+c*2,1+c*2))}if(t)for(let r=0;r<450;r++)be(o,ht()*512,ht()*512,ht()*13,ht()*2,ge(["#925b30","#ffeecc"]),ht()*1.3-.65)});return i.wrapS=i.wrapT=Xs,i}function Jg(s,t){return xe(512,512,e=>{let n=[];for(let i=0;i<130;i++){let o=ht()*ti,r=Math.sqrt(ht()),a=251+Ct(o)*r*200,l=265+Et(o)*r*174;n.push({x:a,y:l,s:(.35+ht()*.65)*65,l:Vi((470-l-.24*(a-256))/410+ht()*.28-.14,0,1)})}n.sort((i,o)=>i.l-o.l);for(let{x:i,y:o,s:r,l:a}of n){let l=Math.min(4,Math.floor(a*5));be(e,i,o,r*.81,r*.66,s[l]);for(let c=0;c<140;c++){let f=ht()*ti,d=Math.sqrt(ht()),h=Ct(f)*d,u=Et(f)*d,x=Vi(l+Math.floor(-u*.86+ht()*1.3),0,5);be(e,i+r*h,o+r*.83*u,2+ht()*6,2+ht()*2.8,s[x],f+ht())}if(t)for(let c=0;c<35;c++)be(e,i+(ht()-.5)*r*1.4,o-ht()*.73*r,2,2,ge(["#fffcee","#fff1ff","#feb9db"]))}})}function Qg(){return[["#194e43","#33774b","#539c48","#80bd4a","#a1d755","#d2ec72"],["#1d574d","#287758","#40995a","#63b955","#88cf57","#b9e968"],["#954c71","#ce6a8d","#ef8eac","#ffb3cb","#ffcee0","#ffedea"],["#3f7638","#599638","#7fbb38","#a1d644","#c6e853","#f6f98d"]].map((s,t)=>new Be({map:Jg(s,t===2),alphaTest:.46,side:Je}))}function t3(){return[["#f52f6f","#ff91a8","#ffc1de"],["#ffac19","#ffe546","#fffde0"],["#8061de","#bab0ff","#fcf4ff"]].map(s=>new Be({map:xe(256,128,t=>{for(let e=0;e<140;e++){let n=ht()*256,i=18+ht()*115;if(be(t,n,i+22,5,24,ge(["#297634","#68a72c","#96d33d"]),ht()*1.7-.85),ht()<.56){let o=ge(s),r=3+ht()*4;for(let a=0;a<5;a++)be(t,n+Ct(a*1.257)*r,i+Et(a*1.257)*r,r*.84,r*.85,o);be(t,n,i,r*.55,r*.5,"#fff57f")}}}),alphaTest:.4,side:Je}))}function e3(s){const t=xe(4096,1024,(i,o,r)=>{let a=i.createLinearGradient(0,0,0,r);a.addColorStop(0,"#227bdf"),a.addColorStop(.48,"#4abaff"),a.addColorStop(.8,"#92e1ff"),a.addColorStop(1,"#fffade"),i.fillStyle=a,i.fillRect(0,0,o,r);for(let l=0;l<67;l++){const c=ht()*o,f=875-ht()**2*565,d=(920-f)*(.08+ht()*.24)+27;let h=[];for(let u=0;u<34;u++){let x=ht()*2-1,E=(1-x*x*.85)*(.35+ht()*.7)*d;h.push([c+x*d*2.5,f-E*(.5+ht()),E])}for(let u of[-o,0,o])if(!(c+u<-d*4||c+u>o+d*4)){i.globalAlpha=.91;for(let[x,E,v]of h)be(i,x+u,E,v,v*.92,"#d1edff"),be(i,x+u,f,v*1.9,v*.15,"#d1edff");for(let[x,E,v]of h)be(i,x+u-v*.09,E-v*.23,v*.92,v*.81,"#fffefa");for(let x=0;x<21;x++)be(i,c+u+(ht()-.5)*d*8,f+ht()*d*.4,ht()*d*.54,ht()*2.3,"#ffffffad")}}});t.wrapS=Xs;const e=new Gn({side:hn,depthWrite:!1,uniforms:{pic:{value:t},time:{value:0},dusk:{value:0}},vertexShader:`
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
 }`});let n=new fn(new Ln(680,48,32),e);return s.add(n),n.renderOrder=-5,(i,o,r)=>{e.uniforms.dusk.value=r,n.position.copy(i.position),e.uniforms.time.value=o*6e-4}}const n3=new Gi,i3=new ni,jf=new je(1,1,1,9),Yf=new Ln(1,10,7),Ya=new Map;function Xl(s){return s.isMaterial?s:(Ya.has(s)||Ya.set(s,new ze({color:s})),Ya.get(s))}function Fe(s,t,e,n,i,o,r=!0){const a=new fn(t,Xl(e));return a.position.set(n,i,o),a.castShadow=r,a.receiveShadow=!0,s.add(a),a}const cu=new Be({transparent:!0,depthWrite:!1,map:xe(128,128,s=>{const t=s.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"#1a254a89"),t.addColorStop(.55,"#1a244946"),t.addColorStop(1,"#1a244900"),s.fillStyle=t,s.fillRect(0,0,128,128)})});function fu(s){const t=new Map,e=new Xe,n=new ut(0,1,0);function i(d,h,u,x,E,v,m,R,P=0,S=0,T=0,y=!0){let p=Xl(h),_=typeof h=="string",g=[d.id,_?"mix":p.id,Math.round(u/86),Math.round(E/86),y].join("|");t.has(g)||t.set(g,{g:d,m:_?Xl("#ffffff"):p,shadow:y,list:[]}),e.position.set(u,x,E),e.scale.set(v,m,R),P.isQuaternion?e.quaternion.copy(P):e.rotation.set(S,P,T,"YXZ"),e.updateMatrix(),t.get(g).list.push([e.matrix.clone(),_?h:null])}const o=(d,h,u,x,E,v,m,...R)=>i(n3,m,d,h,u,x,E,v,...R),r=(d,h,u,x,E,v,m=0,R=0,P=0,S=!1)=>i(i3,v,d,h,u,x,E,1,m,R,P,S),a=(d,h,u,x,E,v,m,R=0)=>i(Yf,m,d,h,u,x,E,v,R),l=(d,h,u,x,E=.056)=>r(d,E,h,u,x,cu,0,-$/2);function c(d,h,u,x){let E=h.clone().sub(d),v=d.clone().lerp(h,.5);i(jf,x,v.x,v.y,v.z,u,E.length(),u,new eo().setFromUnitVectors(n,E.normalize()))}function f(){for(let{g:d,m:h,shadow:u,list:x}of t.values()){let E=new lc(d,h,x.length);x.forEach(([v,m],R)=>{E.setMatrixAt(R,v),m&&E.setColorAt(R,new Qt(m))}),E.castShadow=u,E.receiveShadow=!0,E.computeBoundingSphere(),E.userData.static=!0,E.userData.detail=(d===jf||d===Yf||d.type==="DodecahedronGeometry")&&Math.abs(E.boundingSphere.center.x-100)<480,s.add(E)}t.clear()}return{add:i,box:o,card:r,blob:a,shade:l,pole:c,finish:f}}function he(s,t=1024,e=192,n="#203345",i="",o="Microsoft YaHei, sans-serif",r=700){const a=xe(t,e,l=>{i&&(l.fillStyle=i,l.fillRect(0,0,t,e)),l.fillStyle=n,l.font=r+" "+e*.75+"px "+o,l.textAlign="center",l.textBaseline="middle",l.fillText(s,t/2,e*.53,t*.96)});return new Be({map:a,transparent:!0,depthWrite:!1})}function Te(s,t,e,n,i,o,r=0,a=!1){let l=0;const c=i.slice(1).map(([m,R],P)=>{const[S,T]=i[P],y=Math.hypot(m-S,R-T),p={x:S,z:T,dx:(m-S)/y,dz:(R-T)/y,d:y,start:l};return l+=y,p}),f=i.map(m=>m[0]),d=i.map(m=>m[1]),h=m=>.09+n*Math.sin(Math.PI*Math.max(0,Math.min(1,m/l)))**2,[u,x]=i[r],{dx:E,dz:v}=c[r];return{name:s,style:t,width:e,rise:n,points:i,parts:c,length:l,h,actual:a,site:[s,u,x,Math.atan2(E,v),o],x1:Math.min(...f)-e,z1:Math.min(...d)-e,x2:Math.max(...f)+e,z2:Math.max(...d)+e}}const Oo=[Te("七曲桥","marble",3.25,.32,[[-75,-101],[-64,-101],[-64,-92],[-52,-92],[-52,-84],[-44,-84],[-44,-74],[-29,-74]],"图书馆西北 · 物联网学院方向的折桥",0,!0),Te("正心桥","avenue",21,1.08,[[267,133],[267,185]],"两江路 · 行政楼和二教之间",0,!0),Te("即心桥","avenue",18.6,1.33,[[-373,-99],[-383,-53]],"三江路 · 医学院北侧 · 小蠡湖西桥",0,!0),Te("东岸步桥","garden",6,.83,[[407,113],[405,140],[403,173]],"行政楼东侧 · 河东端"),Te("湖心岛小桥","garden",3.45,.96,[[-166,-88],[-181,-69]],"爱晚亭 · 物联网学院南侧"),Te("湿地木栈桥","timber",2.8,.25,[[-524.2,-114.6],[-499,-102],[-504,-94],[-490,-86],[-486,-89],[-481,-86],[-480.35,-80.8]],"即心桥西侧 · 湿地折桥"),Te("拓展中心步桥","garden",4.3,.86,[[-504,-151],[-525.2,-118.74]],"素质拓展中心 · 湿地公园"),Te("物联北桥","stone",10,.43,[[-53,-260],[-22,-260]],"物联网学院北侧 · 黄山路"),Te("体育中心西桥","stone",10,.6,[[-58,-554],[-10,-549]],"体育中心西侧 · 设计片区"),Te("一食堂东桥","stone",14,.51,[[-45,-694],[1,-694]],"江南苑东侧 · 体育场北路"),Te("北区水街桥","stone",9,.47,[[-34,-812],[6,-812]],"一食堂东北 · 北区公寓"),Te("百草园西桥","garden",7,.6,[[-194,162],[-163,199]],"百草园西 · 小蠡湖南岸"),Te("食品学院东桥","stone",13,.87,[[-181,317],[-140,319]],"食品学院东侧 · 二教南路"),Te("三食堂西桥","stone",14,.76,[[-146,467],[-103,467]],"峨眉山路 · 蠡溪苑西侧"),Te("南区水庭桥","garden",4,.54,[[-45,586.5],[-45,613]],"教工活动中心南侧"),Te("南门西步桥","timber",4,.48,[[-21,663],[-21,696]],"南门西侧 · 留学生公寓"),Te("广溪苑东桥","stone",9,.38,[[267,695],[267,728]],"广溪苑东南 · 南侧试验田"),Te("南门大道桥","stone",16,.34,[[26.37,657],[26.3,691]],"南门北侧 · 鸿苑以南"),Te("淳苑西桥","stone",8,.46,[[-79,796],[-42,796]],"淳苑西南 · 南门内"),Te("浩苑南桥","stone",10,.43,[[355,708],[350,733]],"东南角 · 试验田东侧"),Te("鸿苑南步桥","garden",4,.54,[[113,666],[109,703]],"四食堂西南 · 水边小径"),Te("北门西桥","stone",13,.37,[[-47,-935],[6,-935]],"北门西南 · 桔园东北"),Te("桃园西桥","garden",9,.53,[[-378,-822],[-378,-790]],"桃园西 · 梅园西北"),Te("李园南桥","stone",9,.38,[[-558,-822],[-555,-778]],"李园南侧 · 桂园西"),Te("杏园南桥","garden",4,.3,[[-131,-804],[-131,-789]],"杏园南侧 · 一食堂西")];function hu(s,t,e=0){for(const n of Oo){if(s<n.x1-e||s>n.x2+e||t<n.z1-e||t>n.z2+e)continue;let i=(n.width*.5+e)**2,o=-1;for(const r of n.parts){const a=s-r.x,l=t-r.z,c=Math.max(0,Math.min(r.d,a*r.dx+l*r.dz)),f=(a-r.dx*c)**2+(l-r.dz*c)**2;f<i&&(i=f,o=r.start+c)}if(o>=0)return n.h(o)}return 0}function yo(s,t){return s>-334&&s<-53&&t>-281&&t<-99||s>-623&&s<-410&&t>-28&&t<127||hu(s,t,2.7)>0}const Ks=[],uu=[],zo=new Map;function Ne(s,t,e,n=5,i=0,o=""){const r=[];for(const[l,c,f,d,h=n]of e){const u=[(l+f)/2,(c+d)/2,f-l,d-c,h,r.length?"":t,i,s];r.push(u),Ks.push(u)}const a={id:s,name:t,wings:r,alias:o};zo.set(s,a),uu.push(a)}const le=(s,t,e,n,i,o,r=5,a=0,l="")=>Ne(s,t,[[e,n,e+i,n+o]],r,a,l);function vc(s,t,e,n,i,o,r=5,a=0,l=""){const c=Math.min(14,o*.32),f=Math.min(13,i*.25);Ne(s,t,[[e,n,e+i,n+c],[e,n+o-c,e+i,n+o],[e,n+c,e+f,n+o-c],[e+i-f,n+c,e+i,n+o-c]],r,a,l)}Ne(45,"钱伟长楼",[[103,-310,186,-286,5],[111,-286,129,-248,4],[102,-248,164,-234,3],[143,-258,158,-248,2]],5,5,"原理学院 光电信息与物理科学学院 数学与数据科学学院 信息与计算科学 信计 光电学院 信计学院 理学院楼");vc(59,"田家炳楼",185,-276,53,62,5,2,"人文学院");vc(88,"校医院",300,-298,58,46,3,3,"医务室 基建处");le(95,"游泳馆",337,-435,73,82,2,4);le(75,"体育训练馆",365,-496,48,53,3,4);le(35,"校友会",294,-363,39,20,2);le(36,"继续教育与网络教育学院",-92,-669,47,22,3);le(20,"笃学楼",-90,-624,39,19,4);le(42,"快递超市",384,-777,30,50,2,3);Ne(78,"外国语学院",[[322,206,379,221],[321,221,334,243],[319,243,390,260]],5,2);le(50,"马克思主义学院",283,208,35,21,4);le(21,"法学院",282,246,34,22,5);le(24,"国际教育学院",282,270,69,21,4,0,"北美学院");Ne(62,"商学院",[[310,330,375,353],[284,350,310,369],[363,353,383,412],[284,411,363,429],[308,429,363,443,3]],6,2);vc(4,"长广溪宾馆",-834,-907,96,56,4,2);le(81,"温室花房",-614,-980,76,32,2,4);le(10,"第二食堂",-703,-873,112,52,3,3,"梁溪苑 二食堂");Ne(9,"第一食堂",[[-121,-787,-71,-716],[-163,-749,-121,-717,2]],3,3,"江南苑 一食堂");le(15,"雕塑房",-510,-327,108,27,2,4);le(19,"动物房",-548,-354,66,19,2);Ne(33,"机电实践中心",[[-522,-257,-484,-187],[-484,-249,-396,-211],[-457,-270,-396,-249,2]],3,4);le(32,"环境与生态学院",-356,-376,93,24,5,2,"环境科学与工程学院");Ne(34,"机械学院",[[-358,-308,-225,-284],[-242,-349,-225,-308],[-285,-349,-242,-333]],5);le(41,"君远学院",-285,-395,64,17,5,2);Ne(22,"纺织科学与工程学院",[[-301,-532,-222,-511],[-301,-511,-286,-475],[-236,-511,-222,-475],[-286,-488,-236,-472]],5,2);le(52,"民间服饰传习馆",-277,-450,48,24,3,4);le(55,"钱绍武艺术馆",-182,-563,110,19,4,2);Ne(60,"人文学院艺术系",[[-180,-529,-72,-510],[-180,-544,-165,-529],[-90,-544,-72,-529]],4);Ne(8,"大学生活动中心",[[-186,-498,-155,-454],[-155,-475,-74,-454]],4,2,"北活");Ne(63,"设计学院",[[-182,-424,-101,-404],[-182,-453,-112,-438],[-112,-454,-98,-424]],5,0,"设计馆 美术馆");Ne(91,"逸夫楼",[[-309,-252,-263,-235],[-310,-211,-248,-195],[-311,-235,-299,-211],[-262,-235,-250,-211]],5,0,"信息化中心");Ne(58,"人工智能与计算机学院",[[-232,-223,-181,-201,6],[-236,-179,-178,-156,5],[-241,-209,-232,-201,4],[-241,-201,-229,-179,4],[-182,-201,-170,-179,5],[-181,-210,-175,-201,5]],5,0,"计算机学院 人工智能 软件学院 计院 计科 院名石 学院石");Ne(83,"物联网工程学院",[[-152,-244,-55,-226],[-69,-226,-55,-188],[-135,-205,-69,-188],[-168,-178,-101,-160],[-168,-137,-106,-120],[-168,-160,-155,-137],[-119,-160,-106,-137]],5,2,"物联网学院 自动化与智能科学学院");Ne(84,"无锡医学院",[[-567,23,-490,35],[-567,35,-551,74],[-512,35,-490,74],[-567,74,-490,87],[-611,66,-589,108,3],[-568,93,-493,107,2]],5,6,"医学大楼 医学院 Wuxi School of Medicine 三江路");le(65,"生命科学与健康工程学院",-433,155,67,24,5,2,"药学院");Ne(31,"化学与材料工程学院",[[-337,171,-224,199],[-224,191,-214,243],[-307,223,-224,245],[-337,199,-315,216]],5,0,"化工学院 化材学院");le(49,"粮食发酵与食品制造",-559,225,76,21,5,2,"粮食发酵与食品生物制造国家工程研究中心");le(69,"食品学科史馆",-505,198,26,24,3,0);le(25,"国家功能食品中心",-433,244,66,25,5,2,"国家功能食品工程技术研究中心");Ne(70,"食品学院",[[-366,262,-287,285],[-302,285,-286,307]],6,0,"食院");Ne(64,"生物工程学院",[[-369,323,-284,347],[-314,347,-284,359]],6,2,"生工学院 生工院");le(40,"酒科技馆",-426,357,65,26,4);le(72,"食品科学国家重点实验室",-308,375,83,23,5,0,"食品科学与资源挖掘全国重点实验室");Ne(89,"协同创新大楼",[[-638,365,-479,388],[-572,336,-506,365],[-597,306,-519,331]],8,2);Ne(87,"先进技术研究院",[[-572,489,-465,513],[-577,513,-557,552],[-488,513,-465,552]],6,2);le(80,"未来食品科学中心",-568,553,93,24,7,0);le(68,"室内球场西",-532,699,60,94,1,4);le(96,"臻善楼",-452,708,125,44,4,3);le(30,"后勤管理处",-448,672,98,20,2);le(67,"室内球场东",-243,698,76,55,1,4);le(94,"医学院动物房",-315,686,42,20,2);le(11,"第三食堂",-91,486,80,27,3,3,"蠡溪苑 三食堂");le(37,"教工活动中心",-77,518,63,67,4,2,"南活");Ne(12,"第四食堂",[[146,648,254,671],[181,637,254,648],[218,604,253,637],[208,671,225,684]],3,3,"广溪苑 四食堂");const du={51:[1,5],23:[6,11],48:[12,17],73:[18,21],46:[22,25],93:[26,29],38:[30,33],27:[60,63],61:[64,69],28:[70,72],5:[73,76],56:[77,80],39:[81,84],86:[85,86],47:[89,90],26:[91,92]};function Ve(s,t,e,n=6){Ne(s,t,e.map(([i,o,r,a=16])=>[i,o,i+r,o+a]),n,1,"宿舍 学生公寓 "+(s===47?"留学生公寓 国际学生":""))}Ve(6,"橙园",[[-441,-972,52],[-385,-972,62],[-317,-976,47],[-266,-976,46],[-175,-997,54],[-105,-1008,56],[-171,-960,54],[-105,-972,56]],10);Ve(38,"桔园",[[-177,-909,54],[-106,-908,53],[-177,-876,54],[-106,-877,53]]);Ve(93,"杏园",[[-186,-820,50],[-128,-820,49],[-189,-849,53],[-128,-850,53]]);Ve(73,"桃园",[[-460,-913,54],[-406,-913,32],[-359,-909,51],[-283,-909,57],[-359,-851,57],[-276,-851,52]]);Ve(46,"李园",[[-555,-902,59],[-481,-870,53],[-539,-849,59],[-455,-841,52]]);Ve(48,"榴园",[[-697,-773,52],[-697,-736,52],[-694,-697,52],[-640,-675,33],[-599,-747,44],[-599,-714,44],[-599,-676,44],[-598,-643,38]]);Ve(23,"桂园",[[-516,-735,48],[-515,-701,44],[-516,-645,48],[-460,-777,53],[-450,-748,51],[-449,-709,51],[-469,-663,43],[-420,-682,37]]);Ve(51,"梅园",[[-355,-775,49],[-355,-746,49],[-354,-697,46],[-283,-762,54],[-273,-723,44]]);Ve(97,"竹园",[[49,-976,73],[49,-939,73],[49,-902,73],[49,-865,73],[49,-828,73]]);Ve(44,"蠡湖家园",[[140,-956,85],[140,-918,85],[140,-881,85],[147,-841,73],[168,-802,67],[244,-902,57],[244,-869,57],[244,-839,57],[244,-802,57]]);Ve(43,"兰园",[[320,-877,49],[319,-842,88],[319,-802,88]]);Ve(57,"青教公寓",[[139,-767,18,49],[163,-765,47],[165,-733,45],[220,-767,57],[220,-733,57],[284,-767,47],[284,-733,47],[337,-767,16,50]]);Ve(39,"涓苑",[[-414,485,54],[-348,485,48],[-414,526,54],[-349,526,51]]);Ve(56,"清苑",[[-414,575,54],[-349,575,51],[-414,626,54],[-349,626,51]]);Ve(86,"溪苑",[[-261,485,55],[-194,485,50],[-261,526,55],[-194,526,52]]);Ve(5,"澈苑",[[-261,575,55],[-194,575,54],[-261,626,55],[-194,626,54]]);Ve(61,"润苑",[[44,489,45],[97,489,45],[44,526,45],[97,526,45],[157,489,51],[214,489,36]]);Ve(28,"鸿苑",[[44,573,44],[94,573,44],[44,621,44],[94,621,44]]);Ve(27,"浩苑",[[296,554,59],[309,594,46],[303,633,52],[291,672,61],[275,575,14,92]]);Ve(26,"瀚苑",[[64,715,56],[64,768,56]],10);Ve(47,"淳苑",[[-53,711,63],[-49,752,58]],8);le(79,"危化品仓库",-499,-427,37,11,1,4);le(90,"谢家旧宅",180,562,33,13,2,3);const Ko=[[268,-549,62,101],[-634,-512,52,91]],$s=[[99,-612,101,96,4,3],[96,-516,110,44,6,1],[62,-455,37,91,2,3],[400,-560,56,96,1,1],[-519,-487,66,99,1,1],[-786,-648,68,80,3,2],[-727,-595,50,85,2,3],[323,521,92,56,4,2]],pu=[[26,-1015,Math.PI,"北大门"],[26,807,0,"南大门"],[438,-691,Math.PI/2,"东侧门"],[387,467,Math.PI/2,"东南侧门"],[-939,-952,-Math.PI/2,"西侧门"]],$o=[[-942,-1011],[-35,-1014],[26,-1030],[65,-1011],[321,-1085],[440,-992],[477,-30],[477,25],[407,325],[399,466],[340,808],[28,821],[-563,811],[-608,615],[-700,402],[-708,235],[-639,32],[-644,-168],[-702,-374],[-896,-610],[-935,-775]],$e=Math.PI,xc={stone:436,ding:239,tower:18},mu=[[124,-94,58,21,5,1],[206,-94,64,21,5,1],[163.5,-101,25,19,5,1,5.7],[127,-139,61,20,5,1],[210,-160,61,18,5,1],[198,-129,11,47,5,1,4.8],[227,-128,12,51,5,1,4.8],[169,-139,23,7.5,4,1,4.8],[106,-117,8,26,4,1,4.8],[87,229,89,24,5,2],[198,229,99,24,5,2],[140,229,19,24,5,2,5.6],[97,280,100,19,5,2],[210,280,75,19,5,2],[160,280,26,18,5,2,5.6],[65,193,54,18,4,2],[76,209,8,17,3,2,4.8],[74,255.5,9,30,4,2,4.8],[149,256,10,31,4,2,4.8],[185,256,10,31,4,2,4.8],[231,256,10,31,4,2,4.8]],gu=[...mu.map(([s,t,e,n])=>[s,t,e,n]),[39,-11,57,165],[18,0,36,38],[53,47,40,50],[328,-79,77,55],[337,59,83,17],[370,91,17,48],[344,90,7,46],[354,85,15,7],[354,110,15,7],[315,74,33,12],[435,33,17,8],[435,-33,17,8]],Js=[[[-350,-78],[-340,-91],[-330,-132],[-303,-142],[-253,-131],[-201,-129],[-187,-117],[-175,-93],[-149,-69],[-120,-82],[-101,-89],[-80,-85],[-66,-89],[-65,-103],[-49,-102],[-36,-76],[-31,-44],[-48,-42],[-48,-21],[-54,-21],[-54,21],[-48,21],[-48,41],[-37,41],[-31,78],[-23,90],[-8,92],[13,85],[29,96],[48,103],[66,104],[84,98],[91,112],[110,122],[151,138],[191,147],[235,142],[263,147],[301,144],[335,131],[370,134],[404,127],[462,131],[462,160],[402,162],[339,167],[270,168],[210,190],[167,182],[126,178],[85,176],[34,172],[17,172],[10,173],[-16,188],[-65,188],[-91,193],[-155,190],[-174,183],[-182,154],[-207,146],[-241,145],[-300,143],[-326,119],[-358,84],[-353,9],[-334,-30]],[[-66,-86],[-66,-110],[-47,-151],[-47,-177],[-44,-181],[-44,-236],[-45,-246],[-51,-253],[-61,-275],[-76,-301],[-68,-352],[-44,-371],[-39,-553],[-33,-682],[-41,-710],[-43,-775],[-38,-791],[-31,-808],[-33,-846],[-38,-1007],[-5,-1012],[-5,-796],[-1,-786],[-1,-711],[-14,-691],[-15,-562],[-6,-369],[-4,-338],[-12,-338],[-12,-291],[-28,-291],[-28,-251],[-32,-190],[-34,-75]],[[-187,141],[-174,199],[-169,319],[-130,467],[-92,596],[-93,666],[-73,759],[-47,817],[-180,821],[-179,836],[-35,830],[-60,758],[-82,678],[-38,681],[-11,682],[15,683],[16,674],[-38,673],[-80,667],[-80,601],[-18,603],[0,600],[-10,664],[25,672],[192,702],[265,720],[358,727],[364,718],[268,712],[195,695],[22,665],[-1,662],[11,583],[-4,573],[-6,593],[-84,588],[-122,467],[-154,309],[-167,198],[-183,143]],[[-322,-63],[-361,-76],[-382,-89],[-452,-117],[-543,-143],[-592,-165],[-603,-154],[-550,-128],[-532,-121],[-526,-121],[-522,-116],[-522,-112],[-514,-105],[-515,-89],[-491,-78],[-482,-82],[-473,-83],[-440,-83],[-395,-61],[-350,-52],[-323,-38]],[[-539,-131],[-572,-85],[-583,-49],[-619,2],[-625,48],[-627,110],[-621,111],[-618,17],[-590,-33],[-560,-87],[-533,-125]],[[-949,-962],[-920,-932],[-887,-754],[-860,-631],[-697,-405],[-624,-176],[-621,21],[-685,228],[-677,387],[-587,622],[-547,843],[-584,845],[-634,616],[-726,393],[-721,228],[-675,-10],[-670,-158],[-739,-365],[-939,-607],[-976,-789]],[[424,-658],[441,-651],[449,-150],[481,-92],[483,65],[429,163],[417,466],[348,811],[334,807],[375,626],[397,460],[413,155],[406,309],[394,439],[470,67],[473,37],[473,-39],[468,-98],[434,-151]],[[-762,-728],[-758,-781],[-750,-799],[-730,-802],[-569,-800],[-570,-813],[-321,-806],[-207,-800],[-207,-795],[-293,-798],[-430,-797],[-469,-796],[-481,-793],[-512,-793],[-524,-793],[-565,-785],[-569,-790],[-730,-788],[-750,-778],[-747,-750]],[[-192,-801],[-74,-801],[-73,-799],[-74,-797],[-174,-797],[-192,-796]],[[-189,-324],[-159,-315],[-137,-317],[-143,-304],[-177,-304]]],ea=[[-205,85,22,27],[-224,-68,47,34],[-190,-51,27,33],[-209,-78,33,23]],na=[[4,[-45,586.5],[-45,613],[-45,629]],[4,[-21,655],[-21,709.5]],[7,[-133,796],[26,796]],[5,[113,666],[109,703]],[4,[-131,-826],[-131,-790]],[6,[-325,-263],[-325,-154],[-273,-151],[-248,-149],[-174,-149],[-174,-112],[-166,-88]],[4,[-180,-70],[-190,-59],[-221,-64],[-226,-66],[-233,-66]],[5,[-174,-112],[-103,-110],[-75,-101]],[4,[-29,-74],[-19,-74]],[5,[-248,-149],[-248,-186],[-251,-190],[-325,-190]],[7,[-374,-263],[-325,-263],[-251,-263],[-236,-259],[-230,-244],[-223,-236],[-213,-232],[-196,-232],[-186,-238],[-179,-250],[-179,-264]],[7,[-325,-219],[-375,-219]],[5,[-176,-253],[-175,-241],[-178,-233]],[6,[-59,-260],[-51,-240],[-51,-180],[-52,-154],[-66,-118],[-80,-103],[-80,-101],[-75,-101]],[6,[-604,13],[-532,13],[-470,13],[-423,13]],[6,[-471,13],[-469,46],[-469,87],[-451,87]],[10,[-487,46],[-471,46],[-435,46]],[7,[-451,122],[-538,122],[-615,122],[-615,90],[-615,43],[-605,14]],[4,[-423,13],[-445,-9],[-489,-18],[-526,-26],[-555,-65],[-527,-116]],[4,[-524.2,-114.6],[-527,-116],[-525.2,-118.74]],[3,[-480.35,-80.8],[-480,-78]],[4,[-504,-151],[-510,-184]],[4,[-480,-78],[-442,-72],[-415,-65],[-400,-55],[-393,-49],[-385,-47],[-383,-53]],[4,[-480,-78],[-490,-73],[-520,-88],[-527,-116]],[4,[-493,-19],[-474,-47],[-445,-43],[-415,-65]],[7,[-199,-827],[-73,-827],[-53,-812]],[5,[-542,-589],[-549,-553],[-550,-416]],[6,[340,-206],[339,-120]],[5,[282,-152],[390,-152]],[6,[184,-420],[184,-545]],[6,[47,-684],[47,-454],[87,-432]],[8,[-374,-672],[-385,-734],[-388,-797]],[5,[143,589],[164,595],[207,595],[230,576],[225,543],[203,536],[165,544],[143,566],[143,589]],[5,[229,576],[266,576]],[5,[202,595],[204,606]],[11,[-19,-242],[-19,-98],[-21,24],[-19,89]],[11,[17,174],[27,198],[27,414]],[10,[-276,319],[27,319],[268,319],[398,319]],[7,[27,200],[36,180],[88,180],[123,187],[146,196],[182,196],[267,196],[405,196]],[6,[27,213],[74,213],[139,207],[178,208],[248,206],[267,206]],[6,[27,255],[266,255]],[5,[27,304],[267,304]],[6,[114,181],[114,216]],[6,[139,201],[139,257],[160,265],[160,318]],[6,[27,193],[14,196],[-32,200],[-105,201],[-163,199],[-194,162]],[4,[-202,155],[-194,162],[-184,158]],[4,[-164,201],[-121,221],[-91,225],[-62,218],[-16,221],[26,222]],[4,[-142,320],[-146,264],[-107,227],[-46,250],[-43,294],[-142,320]],[4,[-81,319],[-79,229],[-50,219],[-47,201]],[13,[-644,461],[-447,467],[-146,467],[-103,467],[27,467],[267,467],[390,467]],[12,[-862,-951],[-875,-811],[-778,-793],[-775,-722],[-737,-695],[-651,-631],[-542,-605],[-417,-588],[-373,-542],[-374,-261],[-373,-99],[-383,-53],[-402,-16],[-421,14],[-435,46],[-449,88],[-450,464],[-459,666],[-462,809]],[11,[-453,314],[-350,314],[-253,314],[-190,314],[-181,317],[-140,319],[-23,318]],[10,[27,412],[26,815]],[11,[26,-1029],[24,-695],[23,-548],[24,-337],[15,-177],[-19,-127]],[12,[-922,-953],[-863,-954],[-572,-931],[-195,-933],[-46,-935],[23,-935],[37,-947],[130,-945],[130,-931],[237,-929],[346,-917]],[12,[-881,-788],[-778,-793],[-774,-750]],[8,[-737,-695],[-729,-747],[-723,-780],[-580,-781],[-555,-778],[-526,-783],[-364,-789],[-210,-792],[-69,-792],[-53,-812],[26,-812],[42,-798],[130,-797]],[13,[-380,-604],[-351,-658],[-218,-689],[-45,-694],[1,-694],[25,-690],[439,-691]],[9,[-605,-452],[-551,-411],[-373,-410],[-205,-399],[-56,-397]],[10,[-495,-280],[-375,-278],[-247,-268],[-199,-265],[-168,-264],[-146,-258],[-61,-260],[-22,-260],[24,-260],[82,-261]],[10,[-199,-933],[-200,-819],[-200,-779],[-199,-633],[-198,-406],[-195,-364],[-199,-265]],[9,[-367,-944],[-367,-882],[-378,-822],[-378,-798],[-367,-695],[-372,-598]],[8,[-572,-943],[-555,-797],[-542,-614]],[9,[-628,-612],[-553,-604],[-502,-600]],[9,[129,-941],[129,-815],[129,-691]],[13,[266,-690],[267,-662]],[11,[185,-689],[185,-554],[185,-484],[205,-416],[204,-335]],[12,[26,-337],[266,-331],[425,-332]],[10,[268,-449],[266,-331],[267,-287]],[8,[23,-546],[178,-546]],[8,[83,-337],[84,-258],[84,-199]],[8,[26,-201],[89,-199],[260,-198],[406,-196]],[7,[174,-204],[174,-237],[175,-281],[186,-282],[238,-282],[266,-280]],[9,[406,-330],[405,-266]],[8,[-450,140],[-387,141],[-344,155],[-202,155]],[8,[-452,228],[-440,230],[-440,316],[-440,351],[-340,351],[-340,417],[-340,466]],[8,[-449,351],[-340,351],[-337,369],[-257,369],[-250,359],[-226,359],[-193,347]],[8,[-344,215],[-344,155],[-202,155],[-183,320],[-190,416],[-170,465]],[7,[-448,417],[-181,420]],[8,[-628,411],[-490,416],[-450,416]],[8,[-585,467],[-587,579],[-554,680],[-548,795]],[8,[-283,463],[-282,650],[-261,676],[-258,806]],[7,[-414,552],[-285,553],[-125,553]],[7,[-407,661],[-281,660],[-136,656]],[8,[27,555],[135,555],[152,600],[267,600]],[8,[26,696],[133,705],[204,721],[263,728],[267,715],[267,695],[355,708]],[7,[144,467],[148,577]],[7,[267,467],[267,704]],[8,[377,471],[357,684],[355,708],[350,733],[330,790]],[7,[266,316],[265,470]],[8,[393,319],[390,380],[388,420],[384,467]],[7,[-200,-544],[-192,-585],[-61,-577],[-58,-554],[-10,-549],[24,-550]],[7,[267,-197],[168,-197],[84,-197],[84,-72],[267,-72]],[7,[87,-119],[-21,-119]],[6,[87,-119],[264,-119]],[6,[92,-119],[92,-71]],[6,[163.5,-16],[163.5,-120]],[6,[110,-170],[169,-170],[169,-196]],[6,[28,-202],[28,-120]],[6,[257,-195],[257,-70]],[6,[95,-230],[95,-197]],[5,[92,-71],[92,-42],[92,-15]],[5,[84,-199],[85,-229],[85,-265]],[4,[171,-200],[168,-183],[168,-146]],[4,[-146,-213],[-114,-213],[-79,-214]],[5,[-301,-350],[-302,-315]],[6,[-17,69],[8,78],[24,85],[49,91],[68,90],[83,77],[93,59]],[4,[13,82],[27,91],[43,96],[62,96],[75,92],[89,82],[100,74]],[5,[-54,16],[-20,16],[-1,16]],[5,[-48,-24],[-19,-24],[4,-24]],[7,[267,190],[267,326]],[6,[404,190],[393,320]],[6,[303,180],[303,197],[393,197]],[6,[285,-187],[284,-115],[400,-115]],[6,[287,-121],[287,-49],[264,-46]],[7,[248,-184],[251,-216],[406,-215]]],_c=[[13,[267,-295],[267,213]],[8,[405,-277],[405,113],[407,113],[405,140],[403,173],[405,218]],[10,[470,-21],[272,-21],[253,-13],[91,-13]],[10,[470,21],[272,21],[253,13],[91,13]],[6,[91,-70],[91,57]],[6,[268,-38],[405,-38]],[6,[338,-44],[338,46]],[6,[67,0],[232,0]],[8,[405,0],[460,0]],[6,[99,-69],[99,-16]],[3,[147,-69],[147,-16]],[6,[215,-69],[215,-16]],[5,[103,16],[103,33],[134,52],[191,52],[219,34],[219,16]],[5,[91,54],[134,52]],[5,[191,52],[263,51]],[5,[305,23],[305,49.4]],[5,[341,23],[341,49.4]],[3.5,[112,51],[146,66],[156,82],[179,96],[176,110],[195,122],[231,116],[263,100]],[3.5,[181,52],[163,65],[158,79],[141,89],[124,105],[97,95],[86,72],[92,56]],[3.5,[219,34],[223,62],[211,75],[195,80],[179,96]],[4,[118,54],[114,78],[124,105]],[5,[382,-37],[382,-56]],[7,[0,-114],[93,-114]]];function Jo(s,t,e){let n=!1;for(let i=0,o=s.length-1;i<s.length;o=i++){const[r,a]=s[i],[l,c]=s[o];a>e!=c>e&&t<(l-r)*(e-a)/(c-a)+r&&(n=!n)}return n}const vu=Oo.map(s=>[s.width,...s.points]),s3=[...na,..._c,...vu].flatMap(([s,...t])=>t.slice(1).map(([e,n],i)=>{const[o,r]=t[i];return{a:o,b:r,u:e-o,v:n-r,inv:1/((e-o)**2+(n-r)**2),r:s/2}}));function Qe(s,t,e=0){if(Math.hypot(s-266,t+331)<e+17.7)return!0;for(const{a:n,b:i,u:o,v:r,r:a,inv:l}of s3){const c=Math.max(0,Math.min(1,((s-n)*o+(t-i)*r)*l));if((s-n-o*c)**2+(t-i-r*c)**2<(e+a)**2)return!0}return!1}function gn(s,t){return Js.some(e=>Jo(e,s,t))&&!ea.some(([e,n,i,o])=>((s-e)/i)**2+((t-n)/o)**2<1)}const ql={start:87,halfWidth:6.45};function Pn(s){const t=(s-87)/87;return-19+3*t+33*t*t}function Cn(s){const t=(s-87)/87;return Math.max(0,6.7*4*t*(1-t))}function Bo(s,t,e=0){return t>=87-e&&t<=174+e&&Math.abs(s-Pn(t))<=ql.halfWidth+e}function yc(s,t){if(Math.abs(s+233)<6&&Math.abs(t+66)<6&&Math.hypot(s+233,t+66)<4.97)return .58;if(Bo(s,t))return Cn(t)+.09;const e=hu(s,t);return e||(s>59&&s<78&&Math.abs(t)<19.4?.09+Math.min(1.68,Math.ceil((78-s)/.46)*.14):s>418&&s<454&&Math.hypot(s-436,t)<16.6?.16:.09)}const Mc=[[17,87],[46,100],[77,98]];function qr(s,t){return Math.abs(s+169)<15.45&&Math.abs(t-158)<4.44||Mc.some(([e,n])=>Math.hypot(s-e,t-n)<5.5)}function xu(s,t){return gn(s,t)&&!Bo(s,t)&&!qr(s,t)&&!Qe(s,t)}const Le=[["江南大学东门",454,0,-$e/2,"东门题名石与环岛 东大门"],["公益图书馆",144,0,-$e/2,"至善学院 档案馆 校史馆 玻璃塔冠与东入口柱廊"],["太湖神鼋",-49,1,2.77,"小蠡湖畔的守护者"],["曲水桥",Pn(153),153,3.05,"循石拱北望图书馆"],["小蠡湖",-169,158,2.18,"柳岸与湖心小岛"],["第二教学楼",160,320,$e,"二教 · 曲水桥南的教学区"],["第一教学楼",163.5,-49,$e,"一教 · 江南大道以北"],["体育中心",267,-420,$e,"体育部 · 主体育场与西看台"],["北区生活区",-370,-789,3.46,"桃园、李园与梅园"],["牡丹园",-282,-590,3.23,"北区田径场东侧"],["南区生活区",-280,548,1.62,"溪苑、澈苑与清苑"],["南大门",26,816,$e,"校园南端"],["百年九鼎",254.5,0,-$e/2,"馆前青铜鼎与叠水池"],["文浩馆",348,-18,3.34,"文浩科学馆 · 东门北侧"],["东门大草坪",390,0,-$e/2,"东门中轴全景"],["图书馆南翼",111,85,-2.31,"弧形玻璃幕墙"],["一教内庭",158,-118,1.59,"架空连廊与庭院"],["二教北广场",133,190,.2,"北入口与临湖林荫道"],["曲水桥南岸",-28,205,2.97,"隔湖看三孔石拱"],["钱伟长楼",72,-267,$e/2,"原理学院 · 理学院楼 · 黄山路 · 光电信息与物理科学学院 · 数学与数据科学学院 · 信息与计算科学 · 信计学院 · 光电学院 · 数科院",45],["钱伟长楼内庭",169,-268,-1.45,"光电、信计 · 院楼东侧内庭"],["体育馆",149,-344,$e,"圆顶体育馆"],["北大门",26,-1026,0,"北门与北区公寓"],["北区运动场",-627,-406,$e,"西北田径场"],["东侧门",439,-691,-$e/2,"北区东门"],["东南侧门",390,467,-$e/2,"商学院南侧"],["西侧门",-932,-952,$e/2,"长广溪宾馆以北"],["百草园",-105,249,.83,"赤乌里遗址 · 百草园"],Oo[2].site,["爱晚亭",-202,-62,-1.67,"小蠡湖 · 湖心岛 · 爱晓亭",1],["后乐园",195,42,0,"林荫步道",29],["生态停车场",328,-167,1.36,"校医院南侧",66],["素质拓展中心",-525,-74,$e,"湖西素质拓展",71],["行政楼",338,29,0,"江南大道南侧",92],["足球场",-525,-543,0,"北区运动场东面 · 西足球场",98],["足球训练场",399,-622,0,"东足球场 · 体育场东侧",99],...uu.filter(s=>s.id!==45).map(({id:s,name:t,wings:e,alias:n})=>{if(s===21)return[t,299,238,0,n||t,s];if(s===93)return[t,-162,-792,$e,n||t,s];if(s===90)return[t,196,590,$e,n||t,s];if(s===70)return[t,-337,228,.238,n||t,s];if(s===58)return[t,-221,-266,.31,n,s];if(s===84)return[t,-427,57,-1.57,n,s];if(s===91)return[t,-285,-270,0,n,s];if(s===83)return[t,-96,-271,-.15,n||t,s];const[i,o,r,a]=e[0],l=[28,22,17,13,10,34,39,49,56].flatMap(d=>[-1,1].flatMap(h=>[0,-7,7,-16,16].map(u=>[i+u,o+h*(a/2+d),h]))),[c,f]=l.find(([d,h,u])=>!Ks.some(([x,E,v,m])=>Math.abs(x-d)<v/2+2&&Math.abs(E-h-u*4)<m/2+6)&&!Ks.some(([x,E,v,m])=>(x!==i||E!==o)&&Math.abs(x-(i+d)/2)<v/2+Math.abs(i-d)/2+1&&Math.abs(E-(h+o)/2)<m/2+Math.abs(h-o)/2)&&!e.some(([x,E,v,m],R)=>R>0&&Math.abs(x-d)<v/2+1&&(E-o)*u>0)&&!Ko.some(([x,E,v,m])=>Math.abs(x-d)<v+10&&Math.abs(E-h)<m+10)&&Math.hypot(d-149,h+413)>55&&Jo($o,d,h)&&!xu(d,h)&&!gu.some(([x,E,v,m])=>Math.abs(x-d)<v/2+3&&Math.abs(E-h)<m/2+5)&&!$s.some(([x,E,v,m])=>Math.abs(x-d)<v/2&&Math.abs(E-h)<m/2))||[i,o+a/2+16,1];return[t,c,f,Math.atan2(i-c,o-f),n||t,s]}),...Oo.filter((s,t)=>t!==2).map(s=>s.site),["积木海岛",0,20,$e,"独立虚构破坏沙盒"]],o3={0:17,1:77,5:14,6:13,7:76,9:53,11:54,13:82,21:74,22:2,23:3,24:16,25:18,26:85,27:7};for(const[s,t]of Object.entries(o3))Le[s][5]=t;const ks=Le.length-1;function Zf(s){const t=du[s];return t?t.join("–")+" 号楼":""}function Sc(s){return s.toLowerCase().replace(/\s/g,"").replace(/[０-９]/g,t=>String(t.charCodeAt(0)-65296)).replace(/(\d)(?:号楼|栋|号|楼|#)$/,"$1#")}function _u(s,t){const[e,,,,n,i]=s;if(t==="医学院")return i===84;if(t==="物联网学院")return i===83;const o=t.match(/^(?:校图)?(\d+)$/);if(o)return Number(o[1])===i;const r=t.match(/^(.*?)(\d+)#$/);if(r){const a=du[i];return!!a&&Number(r[2])>=a[0]&&Number(r[2])<=a[1]&&(!r[1]||e.includes(r[1])||r[1]==="宿舍")}return Sc(e+" "+n).includes(t)}function r3(s){if(!s)return 0;const t=Le.findIndex(([n])=>n===s);if(t!==-1)return t;const e=Sc(s);return Math.max(0,Le.findIndex(n=>_u(n,e)))}function os(s,t,e=0){return Le.some(([,n,i,o],r)=>{if(r<36)return!1;const a=Math.sin(o),l=Math.cos(o),c=(s-n)*a+(t-i)*l;return c>-11-e&&c<33+e&&Math.abs((s-n)*l-(t-i)*a)<5.8+e})}function Qo(){return[0,1,2].map(s=>{const t=xe(384,384,(e,n,i)=>{const o=e.createLinearGradient(0,0,55,i),r=[["#416b83","#86b5c2","#436680"],["#283e51","#597989","#233b49"],["#5a97b1","#a0cbd6","#457891"]][s];o.addColorStop(0,r[0]),o.addColorStop(.66,r[1]),o.addColorStop(1,r[2]),e.fillStyle=o,e.fillRect(0,0,n,i);for(let a=0;a<3;a++){e.fillStyle=a===1?"#112d4544":"#f0fbff16",e.fillRect(a*128,0,128,i);for(let l=0;l<20;l++)e.fillStyle=l%3?"#162d4211":"#ffffff16",e.fillRect(a*128,80+l*14,125,3);e.fillStyle="#344857",e.fillRect(a*128,0,6,i),e.fillStyle="#c3dce2",e.fillRect(6+a*128,0,2,i)}for(let a of[0,79,304,380])e.fillStyle="#344757",e.fillRect(0,a,n,6),e.fillStyle="#acc5d2",e.fillRect(0,a+6,n,2);e.fillStyle="#ffffff13",e.beginPath(),e.moveTo(105,0),e.lineTo(305,0),e.lineTo(128,i),e.lineTo(0,i),e.lineTo(0,214),e.fill()});return new ze({map:t,emissive:"#142833"})})}function a3(s,t,e,n,i){const{add:o,box:r,card:a,blob:l,pole:c,shade:f}=t,d="#f4e1c9",h="#fff3dc",u="#d0b599",x="#475361",E="#69737c",v="#e6d6c6",m="#46758b",R=(w,A,C,F,B,N=$/2,X=0)=>a(w,A,C,F,B,n[X],N);function P(w,A,C,F,B,N=d){r(w,B*.5,A,C,B,F,N),e(w,A,C,F,B),r(w,B+.16,A,C+.52,.38,F+.55,x),r(w,B-.36,A,C+.76,.36,F+.76,h),f(w,A,C*1.49,F*1.39,.095)}function S(w,A,C,F,B,N,X,Y=0){const j=Ct(X),H=-Et(X),q=Et(X),Z=Ct(X),tt=C/F,it=B/N;function _t(mt,G,ot,et,rt,at,vt){r(w+j*mt+q*ot,G+Y,A+H*mt+Z*ot,et,rt,at,vt,X)}for(let mt=0;mt<N;mt++){const G=(mt+.53)*it;_t(0,it*mt+.22,.08,C,.15,.41,u),_t(0,G-it*.34,.12,C,.18,.61,h),_t(0,G+it*.34,.05,C,.19,.23,u);for(let ot=0;ot<F;ot++){const et=tt*(ot+.5)-C/2;R(w+j*et+q*.08,Y+G,A+H*et+Z*.08,tt-.62,it*.64,X,(mt*7+ot*13)%11===1?1:0)}}for(let mt=0;mt<=F;mt++){let G=tt*mt-C/2;_t(G,B/2,.15,mt%2?.39:.67,B,mt%2?.53:.92,h)}}P(39,-58,57,76,21.9),P(39,46,57,52,21.9),P(30,0,49,41,21.9),P(60.8,0,13.4,42,22.2,x);for(let w of[-1,1]){let A=w===1?50:74,C=w*(20+A/2);S(67.5,C,A,Math.round(A/4.5),21.4,5,$/2),S(10.5,C,A,Math.round(A/3.5),20.9,5,-$/2),S(39,w===1?72:-96,55,13,21.4,5,w===1?0:$),P(20,w===1?67:-91,11,10,24.2,h),r(20,16,w===1?72.11:-96.11,1.9,15.6,.25,E);for(let F=0;F<6;F++)r(20,9+F*2.51,w===1?72.29:-96.29,2,.14,.12,h);for(let F=0;F<6;F++){let B=w*(24+F*7.92);r(61.6,22.76,B,5,1.31,3.6,E),r(61.6,23.5,B,5.31,.15,3.94,v)}}for(let[w,A,C,F]of[[39,-56,37,41],[42,39,24,19]]){r(w,22.31,A,C,.21,F,"#25333f"),r(w,22.53,A,C-2,.26,F-2,"#526669"),r(w,22.74,A,C*.66,.28,F*.8,"#91babd");for(let B=-4;B<=4;B++)r(w+B*C*.076,22.95,A,.17,.14,F*.81,x);for(let B=-3;B<=3;B++)r(w,22.96,A+B*F*.13,C*.67,.16,.16,E);for(let B of[-1,1])r(w+B*C/2,22.78,A,1,1.49,F+1,d),r(w,22.78,A+B*F/2,C,1.49,1,d),r(39,22.56,A+B*(F/2+5.91),55,.49,.41,h)}for(let w of[11,67])for(let[A,C]of[[-58,76],[46,52]])r(w,22.48,A,.51,1.17,C,u),r(w,23.12,A,.75,.16,C,h);const T=53,y=45,p=30,_=new je(1,1,1,90);function g(w,A,C,F){o(_,F,T,w,y,A,C,A)}g(7.86,p,15.72,x);for(let w of[.64,5.15,9.73,14.34,15.72])g(w,p+.52,w===15.72?.84:.6,h);for(let w=0;w<24;w++){const A=-1.025+w*.125;for(let F of[2.92,7.44,12.05])R(T+(p+.181)*Ct(A),F,y+(p+.181)*Et(A),3.82,3.95,$/2-A,2);const C=A+.0625;r(T+p*Ct(C),7.7,y+p*Et(C),.64,14.15,.48,h,-C)}for(let w=-29;w<=29;w+=2){const A=2*Math.sqrt(p*p-w*w);e(T+w,y,2.03,A,15.7)}r(-.21,4.86,0,.77,9.6,34.8,"#cfb59e");for(let w=-2;w<=2;w++)R(-.67,3.08,5.44*w,5.33,5.93,-$/2,1),R(-.71,7.9,5.44*w,4.22,.77,-$/2,1);for(let w=0;w<6;w++)r(-1.04,3.14,(w-2.5)*5.44,1.25,6.24,1.33,d);r(-.71,6.57,0,1.42,.74,31,h),r(-.69,9.31,0,1.43,.61,34.86,d),e(-.63,0,1.41,29,9.5);for(let w of[-1,1])for(let A=0;A<5;A++)R(4.92,2.21+A*4.16,w*18.51,4.21,3.64,-$/2);const b=xc.tower;P(b,0,35.8,36,66,v);for(let w of[-1,1]){const A=w===1?$/2:-$/2,C=b+w*17.9;r(C+w*.28,39.2,0,.81,54,4.76,m);for(let F=0;F<12;F++)R(C+w*.739,11.55+F*4.04,0,4.54,3.98,A,2);for(let F=-2;F<=2;F++)r(C+w*.76,39.1,F*.94,.13,54,.111,x);for(let F=0;F<36;F++)r(C+w*.77,12.6+F*1.5,0,.13,.076,4.75,E);for(let F of[-1,1]){const B=F*10.1;r(C+w*.29,35.71,B,.85,52.8,15.15,d);for(let N=0;N<4;N++){let X=F*(4.63+3.07*N+(N>=2?1.34:0));for(let Y=0;Y<12;Y++){const j=11.5+4.04*Y;R(C+w*.923,j,X,2.46,3.36,A,Y%5===3?1:0),r(C+w*.83,j-1.76,X,.48,.21,2.58,h)}}for(let N=0;N<6;N++)R(C+w*.943,60.31,F*(4.25+N*2.23),.94,2.15,A,1);for(let N=0;N<13;N++)r(C+w*.828,9.48+N*4.04,B,.32,.127,15.12,u);for(let N of[2.87,9.9,17.34])r(C+w*.8,35.9,F*N,.46,52.76,N===9.9?.89:.58,h);r(C+w*.67,62,B,1.46,.36,15.53,h),r(C+w*.55,62.32,B,1.33,.19,15.47,E)}for(let F of[-1,1])S(b+F*12.64,w*18,9.4,3,48.48,12,w===1?0:$,9.4);r(b,40,w*18.21,12.6,56,2.43,d),r(b,40,w*19.51,1.44,55,.45,x);for(let F=0;F<13;F++){r(b,14.05+F*4.04,w*19.65,12.7,.148,.44,u);for(let B of[-1,1])r(b+B*4.58,15.88+F*4.04,w*19.55,.38,.52,.32,E)}r(b,68.23,w*18.31,13,.4,2.69,x)}r(b,67,0,27,8.2,20,m),r(b,66.08,0,36.81,.74,36.87,x);for(const w of[-1,1]){r(b+w*18.16,63.61,0,.73,1.08,36.65,E);for(let A=-6;A<=6;A++)r(b+w*18.21,64.98,A*2.76,.95,2.08,.47,d)}let I=new je(Math.SQRT2*5.45,Math.SQRT2*10,6.6,4);I.rotateY($/4);let U=Fe(s,I,"#70a4b9",b,74.31,0);U.scale.x=1.35;for(let w of[-1,1])for(let A=-7;A<=7;A++)for(let C of[!1,!0]){let F=(B,N)=>C?new ut(b+13.5*N*A/7,B,w*10.04*N):new ut(b+w*13.55*N,B,10*N*A/7);c(F(63,1),F(71,1),.068,x),c(F(71,1),F(77.6,.545),.068,x)}for(let w=0;w<=9;w++){let A=1-Math.max(0,w-5)*.455/4;r(b,63.03+(w<=5?w*1.59:7.95+(w-5)*1.65),0,27.17*A,.1,20.23*A,x)}const L=he("公益图书馆    ·    LIBRARY",960,126,"#ffedbc","#264043"),M=new Be({map:xe(256,256,w=>{w.fillStyle="#145b58",w.fillRect(0,0,256,256),w.strokeStyle="#ffe8ae",w.lineWidth=6,w.beginPath(),w.arc(128,128,110,0,2*$),w.stroke();for(let A of[-1,1])w.beginPath(),w.moveTo(128,99),w.lineTo(128+A*68,73),w.lineTo(128+A*68,151),w.lineTo(128,179),w.closePath(),w.stroke(),w.beginPath(),w.moveTo(128+A*12,95),w.lineTo(128+A*12,160),w.stroke()})});r(66,20.25,0,8.05,5.22,42.5,d),r(67.2,22.95,0,6.1,.32,43.33,x);for(let w=-2;w<=2;w++){const A=w*8.03;for(let C of[-1,1])R(70.07,20,A+C*1.67,3.29,2.84,$/2,0);r(70.17,21.9,A,.18,.34,.5,E);for(let C=0;C<3;C++){for(let F of[-1,1])R(67.62,5.03+C*4.48,A+F*1.82,3.57,3.99,$/2,1);r(67.75,7.16+4.49*C,A,.3,.39,7.8,E)}for(let C of[-1,1])r(67.99,3.13,A+C*1.06,.22,2.8,2,x),R(68.123,3.15,A+C*1.06,1.89,2.62,$/2,0),r(68.15,3.1,A+C*1.06,.05,.139,1.96,v),r(68.12,3.13,A+C*.12,.12,2.84,.1,h),r(68.24,3.13,A+C*.34,.1,.69,.068,"#d2ac59");for(let C=-2;C<=2;C++)r(68.88,4.71,A+C*1.365,2.91,.086,1.32,"#6c98a2"),r(68.88,4.699,A+(C+.5)*1.365,2.93,.166,.078,x);r(70.36,4.69,A,.142,.205,6.95,x),r(68.26,4.351,A,.23,.49,4.27,x),a(68.384,4.36,A,3.61,.436,L,$/2),r(68.304,1.799,A,.44,.055,4.32,u);for(let C of[-1,1]){r(68.37,3.062,A+C*2.145,.49,2.69,.124,E);for(let F=0;F<2;F++)r(68.26,1.88+F*2.16,A+C,.12,.075,1.99,x);for(let F=0;F<2;F++)r(68.297,2.81+.58*F,A+C*.34,.14,.057,.084,u);r(68.37,3.1,A+C*.34,.057,.645,.07,"#e4c087"),r(69.27,4.611,A+C*1.83,.62,.049,.231,"#fff4dd"),a(68.207,3.46,A+C*1.38,.293,.293,M,$/2)}e(68,A,.48,4,4.7);for(let C of[-1,1])c(new ut(68,5.85,A+C*2.75),new ut(70.33,4.85,A+C*2.75),.033,x)}for(let w=0;w<=5;w++){let A=(w-2.5)*8.03;r(69.12,9.58,A,3.17,16.1,1.37,"#38424b"),r(70.73,9.62,A,.12,15.69,.89,"#515966"),r(69.08,1.95,A,3.61,.5,1.86,E);for(let C=0;C<9;C++)r(70.81,2.3+1.78*C,A,.067,.031,1.34,"#27343d");for(let C of[-1,1])r(70.82,9.62,A+.49*C,.079,15.64,.049,"#c5b693");e(69.1,A,3.31,1.42,18)}r(68.08,12.24,0,.6,1.93,7.7,"#75412a"),a(68.42,12.24,0,7.54,1.87,he("公益图书馆",1024,218,"#ffe3a1","","STXingkai,KaiTi,serif",500),$/2);for(let w of[-1,1]){r(68.41,12.24+w*.925,0,.055,.062,7.63,"#cab078"),r(68.41,12.24,w*3.78,.055,1.87,.061,"#cab078");for(let A=0;A<3;A++){const C=w*(12.23+A*2.33);r(71.01,2.09,C,1.31,.711,2.18,"#957054"),r(71.01,2.427,C,1.412,.14,2.23,"#edd5af"),l(71.01,2.56,C,.69,.392,1.12,"#558741"),i(71,2.86,C,1.63,.942,A%2),e(71.01,C,1.31,2.18,2.96)}}for(let w=0;w<12;w++){const A=1.73-.14*w;r(72.71+w*.46,A/2,0,.47,A,38.8,v),r(72.93+w*.46,A-.014,0,.05,.041,38.8,u)}r(69.88,.865,0,5.2,1.73,38.8,v);for(let w of[-1,1]){for(let A of[10.6,19.3]){for(let C=0;C<=3;C++){let F=72.42+C*1.78;c(new ut(F,1.85-C*.53,w*A),new ut(F,2.78-C*.53,w*A),.044,E)}c(new ut(72.42,2.78,w*A),new ut(77.76,1.19,w*A),.065,E)}r(74.5,1,w*21.11,7.6,1.96,3.3,u);for(let A=0;A<6;A++)l(72+A*1.02,2.44,w*21,1.1,.92,1.62,"#498454"),i(72+A,2.84,w*20.3,1.91,1.14,0);e(74.5,w*21.11,7.6,3.3,2.9)}}function l3(s,t,e,n,i,o){const{box:r,add:a,card:l,pole:c,blob:f,shade:d}=t,h=Qo(),u="#f9f8ee",x="#e9e7df",E="#334859",v="#7e9098",m="#ded7c5",R="#af5434",P="#47755c";function S(N,X,Y){const j=Math.cos(Y),H=Math.sin(Y),q=(mt,G,ot)=>new ut(N+j*mt+H*ot,G,X-H*mt+j*ot),Z=(mt,G,ot,et,rt,at,vt)=>{let pt=q(mt,G,ot);r(pt.x,pt.y,pt.z,et,rt,at,vt,Y)},tt=(mt,G,ot,et,rt,at)=>{let vt=q(mt,G,ot);l(vt.x,vt.y,vt.z,et,rt,at,Y)};return{beam:Z,print:tt,label:(mt,G,ot,et,rt,at,vt=E,pt="")=>tt(mt,G,ot,et,rt,he(at,Math.min(1750,Math.round(et/rt*154)),154,vt,pt)),panes:(mt,G,ot,et,rt,at,vt=0,pt=.108,yt=.18)=>{Z(mt,G,ot-.15,et,rt,.25,E);for(let Ut=0;Ut<at;Ut++){const Nt=mt+(Ut-(at-1)*.5)*et/at;tt(Nt,G,ot+.006,et/at-.076,rt-.07,h[vt]),Z(Nt-et/at*.5,G,ot+.05,pt,rt,yt,pt>.2?u:v)}Z(mt+et*.5,G,ot+.05,pt,rt,yt,pt>.2?u:v);for(let Ut of[-1,1])Z(mt,G+Ut*rt*.5,ot+.03,et+.29,.17,yt+.05,u)},pos:q}}const T=new Zo(.32,.036,6,18);function y(N,X,Y,j){const{pos:H,beam:q}=S(N,X,j);for(let Z=0;Z<Y;Z++){const tt=Z*.87,it=["#43a8c5","#eeab34","#708082","#46948e"][Z%4];for(const _t of[-1,1])a(T,"#334148",...H(tt,.41,_t*.58).toArray(),1,1,1,j+$/2),c(H(tt,.41,_t*.58),H(tt,.84,_t*.39),.036,it),c(H(tt,.41,_t*.58),H(tt,.4,0),.031,it);c(H(tt,.41,0),H(tt,.82,.38),.033,it),c(H(tt,.41,0),H(tt,.92,-.25),.031,it),q(tt,.94,-.25,.22,.082,.29,E),q(tt,1.08,.39,.51,.061,.068,E),q(tt,.96,.39,.048,.23,.048,v),q(tt,.92,.62,.34,.25,.35,v)}}function p(N,X,Y,j=0){const{beam:H,pos:q}=S(N,X,j);H(0,.61,0,1.86,.71,4.35,Y),H(0,1.13,-.14,1.7,.59,2.65,"#3b535f"),H(0,1.46,-.15,1.62,.095,2.41,Y),H(0,.47,2.19,1.28,.16,.049,E);for(const Z of[-1,1]){H(Z*.59,.75,2.18,.55,.17,.079,u),H(Z*.85,1.12,-.17,.055,.61,.09,Y);for(const tt of[-1,1]){const it=q(Z*.88,.42,tt*1.42);f(it.x,it.y,it.z,.31,.36,.31,"#27323c")}}d(N,X,j?6:3.35,j?3.5:6,.112),e(N,X,j?4.31:1.86,j?1.86:4.31,1.52)}const _=zo.get(84).wings;for(const[N,[X,Y,j,H,q]]of _.entries()){const Z=N<4,tt=Z?21.9:q*4.34;e(X,Y,j,H,tt),d(X,Y,j+12,H+14,.093),Z?(r(X,4.33,Y,j,8.66,H,x),r(X,10.4,Y,j-.1,3.48,H-.08,E),r(X,17,Y,j,9.8,H,u),r(X,21.96,Y,j+.32,.23,H+.28,v),r(X,22.13,Y,j-.76,.19,H-.83,"#8c908a")):r(X,tt/2,Y,j,tt,H,u);for(let it=0;it<4;it++){if(Z&&(N===2&&it===1||N===0&&it===0||N===3&&it===2))continue;const _t=it*$/2,mt=it%2?H:j,G=it%2?j/2:H/2,{beam:ot,panes:et}=S(X+Math.sin(_t)*G,Y+Math.cos(_t)*G,_t);Z&&(ot(0,10.34,.042,mt,3.52,.22,E),et(0,10.32,.194,mt-.62,3.1,Math.ceil(mt/2),1),ot(0,12.33,.47,mt+.12,.61,1.39,u));const rt=Math.max(2,Math.round((mt-2)/3.66));for(let at=0;at<(Z?4:q);at++){const vt=Z&&at>1?14.77+4.12*(at-2):2.39+4.21*at,pt=!Z&&N===5,yt=(mt-2)/rt;for(let Ut=0;Ut<rt;Ut++){const Nt=(Ut-(rt-1)/2)*yt,W=pt?yt-.22:at<2?1.42:yt-.55;et(Nt,vt,.15,W,3.04,2,1);for(const z of[-1,1])ot(Nt+z*W*.5,vt,.37,.19,3.31,.65,pt?R:m);pt&&ot(Nt,vt,.5,.16,3.24,.65,R)}}}}const g=S(-490,55,$/2);g.beam(0,12.26,2.91,65,.76,6.41,u),g.beam(0,21.72,2.58,65,.94,7.18,u),g.beam(0,12.76,2.74,64.7,.18,6.41,v);for(const N of[-1,1])g.beam(N*31.72,17.07,2.64,1.54,10.27,7.06,u);g.beam(-26.95,17.01,5.58,9.44,9.93,1.11,u),g.beam(-26.94,17.3,4.1,9.66,8.92,4.54,x),g.panes(-10.1,15.04,5.58,24.37,4.02,14,0,.23,1.08),g.panes(-10.1,19.13,5.58,24.37,3.86,14,0,.23,1.08),g.beam(2.5,17.03,2.94,.68,8.8,6.02,x),g.beam(30.83,17.03,2.91,.35,8.64,5.96,R);for(let N=0;N<20;N++)g.beam(30.62,17,.27+N*.278,.14,8.49,.09,"#cb724e");g.panes(16.6,17,.14,27.5,8.4,15,1),g.beam(16.6,17,.24,27.71,.15,.21,v),g.beam(16.57,13.98,5.77,27.75,.085,.105,u);for(let N=0;N<27;N++)g.beam(3.12+N*1.052,13.3,5.77,.056,1.4,.065,v);g.label(-26.82,16.78,6.43,6.66,1.68,"医 学 院","#50647a"),g.label(-26.82,15.39,6.43,7,.58,"WUXI SCHOOL OF MEDICINE"),g.print(-26.82,19.22,6.43,2.32,2.32,Kf("医","#31506c"));for(let N=0;N<31;N++)g.beam(-30.3+N*2,11.849,5.03,.31,.073,.24,"#fff7bc");g.panes(12.17,4.18,1.14,23.5,7.63,13,2),g.beam(12.17,4.24,1.24,23.72,.42,.49,u),g.beam(12,8.27,1.44,38.3,.73,3.49,x);for(let N=0;N<5;N++)g.beam(5+N*3.54,2.02,1.38,.145,3.88,.154,u),g.beam(5.46+N*3.54,1.56,1.42,.066,1.05,.08,m);g.beam(27.4,4.38,1.33,6.97,8.69,3.31,u),g.beam(-13.5,4.1,.86,26,8.2,1.83,x),e(-487.31,68.5,5.39,26,8.2),e(-488.5,27.6,3.1,7,8.7);const b=3.48;g.beam(-15,4.1,2.63,22.9,8.22,5.39,x);for(let N=0;N<28;N++){const X=N*$/54,Y=-3.54+b*Math.sin(X),j=2.02+b*Math.cos(X),H=g.pos(Y,4.1,j);r(H.x,4.1,H.z,.135,8.16,.39,u,$/2+X);const q=g.pos(Y-.29*Math.sin(X),4.1,j-.29*Math.cos(X));r(q.x,4.1,q.z,.25,8.13,.23,x,$/2+X)}for(let N=0;N<105;N++){const X=-26.54+N*.219;g.beam(X,4.1,5.52,.114,8.16,.39,u)}for(const[N,X,Y,j]of[[-24,1.84,1.51,3.45],[-19,4.8,1.18,.68],[-16,2.46,1.14,1.58],[-13,5.69,.97,.56],[-10,2.72,1.41,1.44],[-7,4.68,1.06,.7],[-5,5.21,1.25,.85]])g.panes(N,X,5.78,Y,j,1,2);for(let N=0;N<7;N++)g.beam(1.47+N*3.27,8.21,1.91,2.8,.14,1.91,"#ffe3ad");for(let N=0;N<30;N++)g.beam(-29+N*2,11.78,5.4,.215,.14,.18,"#fff1bf");for(const[N,X]of[[-468,36],[-463,56],[-480,85],[-457,40],[-458,82],[-603,18],[-522,17]])c(new ut(N,.12,X),new ut(N,4.12,X),.06,v),r(N,4.1,X,.21,.5,.21,"#fff2ce"),r(N,4.39,X,.33,.12,.33,E);r(-550,8.66,100,85.1,.47,13.4,u),r(-550,8.97,100,85,.12,12.21,"#985f47");for(let N=0;N<22;N++)r(-590+3.81*N,9.24,100,.33,.45,13.44,m);for(let N=0;N<4;N++)for(let X of[-1,1]){const Y=-587+N*5.43,j=100+X*5.26;r(Y,4.3,j,.44,8.6,.55,u),e(Y,j,.44,.55,8.6)}n(-533,55,51,41,0,.078);for(const N of[-541,-520]){r(N,.26,55,9,.49,23,m);for(let X=0;X<6;X++)o(N,.83,46+X*3.6,6.96,2.86,X%3)}for(let N=0;N<4;N++)r(-561+N*19,23.44,29,5,2.81,9.6,x);for(const[N,X,Y,j]of[[-477,61,18,53],[-458,46,43,11],[-467,52,7,77],[-460,87,23,7],[-537,10,130,8]])r(N,.048,X,Y,.071,j,"#78818b");for(let N=0;N<7;N++)r(-477,.098,64.22+N*2.93,4.82,.02,.093,u);p(-477,68.6,"#ae4735",$/2),p(-477,71.55,u,$/2),p(-477,77.4,"#396079",$/2);for(const[N,X]of[[-482,22],[-478,28],[-461,32],[-457,29],[-457,110],[-462,115],[-486,96],[-493,113],[-571,89],[-582,56],[-582,43],[-550,2],[-566,4]]){i(N,X,0,1.29);for(let Y=0;Y<3;Y++)f(N+Y*1.43,.59,X+2,1.68,.77,1.33,P)}y(-482,33,8,$/2);for(let N=0;N<10;N++)for(const X of[18,114]){const Y=-599+N*10.37;i(Y,X,N%5===1?2:0,1.03+.2*Math.cos(N));for(let j=0;j<4;j++)f(Y+j*1.5,.53,X+2,1.51,.63,1.13,j%2?P:"#79a250")}for(let N=0;N<7;N++){const X=-318+N*10.8;i(N===3?-277:X,-257,0,1.06),i(X,-145,N%4===0?2:1,1.12)}const D=new je(1,1,1,48,1,!1,0,$);a(D,x,-263,7.91,-235,17.3,15.82,17.3);for(let N=0;N<=24;N++){const X=$*N/24,Y=-263+17.29*Math.sin(X),j=-235+17.29*Math.cos(X),H=S(Y,j,X);if(r(Y,8.12,j,.28,16.19,.46,m,X),Y>-263){const q=(Y+263)*.5;e(Y-q,j,2*q+.45,2.3,15.95)}for(let q=0;q<5;q++)H.print(0,1.82+3.13*q,.09,2.18,2.24,h[(N+q)%3]),H.beam(0,3.09+3.13*q,.07,2.38,.21,.56,u),H.beam(-1.07,1.86+3.13*q,.21,.11,2.49,.32,v);H.beam(0,16.17,.08,2.36,.45,.86,m)}a(D,"#707f87",-263,15.94,-235,17.01,.21,17.01);const O=S(-153,-224,$/4);O.beam(0,7.92,0,37.2,15.84,11.31,x),O.beam(0,16.08,0,37.45,.37,12.2,u),O.beam(0,16.35,0,36.74,.24,11.49,"#73868d");for(let N=-12;N<=12;N++){const{x:X,z:Y}=O.pos(N*1.42,0,0);e(X,Y,8.69,8.69,16.32)}for(const N of[-1,1]){const{x:X,z:Y}=O.pos(0,0,5.68*N),j=S(X,Y,N===1?$/4:5*$/4);for(let H=0;H<5;H++)j.panes(0,1.86+H*3.13,.18,36.63,2.34,16,1,.239,.61),j.beam(0,3.07+H*3.13,.27,37.21,.33,1.09,m)}for(const[N,X,Y]of[[-285,-243,37],[-127,-237,42],[-130,-171,41]]){for(let j=0;j<28;j++)r(N+(j-13.5)*Y/28,17.96,X,.24,.39,9.11,m);for(let j of[-1,1]){r(N,17.74,X+j*4.27,Y,.37,.34,v);for(let H=0;H<=4;H++)r(N+(H-2)*Y/4,17.1,X+j*4.27,.31,1.8,.31,v)}}for(let N=0;N<4;N++){const X=-144+8*N;i(X,-220,0,1.1),i(X,-186,1,.97),i(-296+8*N,-216,0,1.16),o(X+1,.72,-218,3.72,1.69,N%3)}const I=zo.get(58).wings;for(const[N,[X,Y,j,H,q]]of I.entries()){const Z=4*q;e(X,Y,j,H,Z),r(X,Z/2,Y,j,Z,H,N===0?"#b9b2a8":x),r(X,Z+.09,Y,j+.43,.26,H+.52,u),r(X,Z+.29,Y,j-.72,.17,H-.74,N===1?"#8eac72":"#859199"),d(X,Y,j+14,H+12,.095);for(let tt=0;tt<4;tt++){if(N===0&&tt===2)continue;const it=tt%2?H:j,_t=tt%2?j/2:H/2,mt=tt*$/2,{panes:G,beam:ot}=S(X+_t*Math.sin(mt),Y+_t*Math.cos(mt),mt);for(let et=0;et<q;et++){const rt=2.28+et*4;G(0,rt,.11,it-1.53,2.57,Math.ceil(it/2.31),et%3===2?1:0,.162,.38),ot(0,rt+.54,.31,it-.83,.109,.143,u),ot(0,rt-1.47,.35,it,.33,.77,m)}for(let et=0;et<Math.floor(it/4.6);et++)ot(2.13+et*4.6-it/2,Z/2,.31,.54,Z,.73,u)}}const U=S(-206.5,-223,$);U.beam(0,12,.13,50.98,24,.32,u);for(let N=0;N<6;N++){const X=2.29+N*4;for(let Y of[-1,1])U.panes(Y*16.1,X,.38,14.85,2.67,8,N%3===2?1:0,.21,.81),U.beam(Y*16.1,X+.54,.64,15.18,.105,.16,u),U.beam(Y*16.1,X-1.52,.57,15.49,.32,1.18,x);U.panes(0,X,.48,14.61,3.46,7,1)}for(let N=-3;N<=3;N++)U.beam(N*2.25,14.63,.84,.16,19.28,.51,v);for(let N of[-1,1])U.beam(N*7.97,12.5,.69,1.28,25,1.19,m),U.beam(N*24.46,12.23,.72,1.89,24.42,1.42,x),U.beam(N*7.06,2.24,4,.43,4.48,.42,E),e(-206.5-N*7.06,-227,.49,.49,4.46);U.beam(0,6.39,1.24,16.7,3.61,.72,u),U.label(0,6.96,1.62,14.3,1.49,"人工智能与计算机学院"),U.label(0,5.58,1.62,14.71,.56,"SCHOOL OF ARTIFICIAL INTELLIGENCE AND COMPUTER SCIENCE"),U.beam(0,4.44,2.53,18.1,.36,5.11,v);for(let N=-5;N<=5;N++)U.beam(N*1.51,4.19,2.72,.113,.22,4.67,u);for(let N=0;N<36;N++)U.beam(-22.45+N*1.285,25.42,-11,.21,.35,14.61,m);for(let N=0;N<3;N++)U.beam(0,25.23,-4.1-N*6.87,46.42,.48,.42,u);for(let N of[-1,1])for(let X=0;X<6;X++)U.beam(N*22.41,24.78,-4.6-X*2.68,.35,1.44,.41,u);const L=xe(224,1410,N=>{N.fillStyle="#22394b",N.textBaseline="middle",N.textAlign="center",N.font="bold 121px Microsoft YaHei",Array.from("人工智能与计算机学院").forEach((X,Y)=>N.fillText(X,111,75+Y*139))});U.beam(-21.67,12.54,1.29,6.43,25.14,1.38,u),U.print(-21.67,12.08,2.02,2.43,15.31,new Be({map:L,transparent:!0})),U.print(-21.67,21.67,2.02,2.71,2.71,Kf("AI","#165c74"));for(let N=0;N<10;N++)r(-231+N*5.26,20.48,-168,.73,.23,20.6,m),N%2===0&&r(-230+N*5.26,20.75,-168,4.92,.82,2.4,v);n(-206,-229,59,11,0,.083),n(-205,-190,47,22,0,.077);for(let N of[-1,1])for(let X=0;X<4;X++)f(-205+N*13,.69,-198+X*4.1,4.38,1.22,2.53,P);for(const[N,X]of[[-95,-101],[-100,-116],[-113,-103],[-89,-95],[-119,-97],[-75,-91],[-71,-115],[-83,-110],[-28,-90],[-29,-62],[-29,-106],[-163,-96],[-147,-86],[-155,-105],[-144,-115],[-98,-142],[-98,-163],[-183,-149],[-241,-156],[-248,-159],[-254,-162],[-261,-157],[-318,-210],[-318,-227],[-318,-240],[-194,-116],[-201,-137],[-289,-151],[-306,-145]])if(!(gn(N,X)||Qe(N,X,1.3)||os(N,X))){i(N,X,N%7===0?2:N%2===0?1:0,1.11+Math.sin(X)*.17);for(let Y=0;Y<4;Y++)f(N+Y*1.21,.34,X+.43,.94,.68,.72,Y%2?"#8ab359":"#659347"),o(N+Y*1.21,.82,X+.54,1.48,1.15,Y%3)}const M=new je(1,1,1,72);a(M,"#90928e",-206,.049,-249,31,.077,21),a(M,m,-206,.102,-249,21.08,.117,12.75),a(M,"#96bf65",-206,.163,-249,20.51,.104,12.29);for(let N=0;N<62;N++){const X=N*$/31,Y=-206+19.4*Math.cos(X),j=-249+11.1*Math.sin(X);Math.sin(X)>-.65&&f(Y,.45,j,1.16,.52,1.04,N%4?"#619448":"#88ae54"),N%2===1&&o(Y,.64,j,1.62,1.42,N%3)}for(const[N,X]of[[-226,-245],[-189,-249],[-228,-252],[-193,-254],[-239,-225],[-244,-199],[-247,-220],[-250,-260],[-181,-250],[-284,-186],[-300,-185],[-258,-181],[-320,-174],[-193,-141],[-217,-143],[-228,-141],[-140,-104],[-88,-109],[-125,-116],[-136,-272]])i(N,X,0,1.28),o(N+1,.65,X,4,2,1);y(-225,-227,10,$),y(-183,-227,9,$);for(let N=0;N<9;N++)r(-243,.1,-259+N*2.85,4.35,.019,.115,u,.35);p(-241,-254.6,"#39657c",$/2),p(-242,-251.4,"#e5dcd1",$/2);const w=[[-5.3,.16],[-5.52,1.24],[-4.83,1.56],[-4.32,2.33],[-3.15,2.47],[-1.91,2.88],[-.84,2.78],[.57,3.07],[1.74,2.77],[3.24,2.66],[4.03,2.17],[5.19,1.84],[5.47,1.04],[5,.12]],A=new $r(new Ys(w.map(([N,X])=>new Tt(N,X))),{depth:1.62,bevelSize:.228,bevelThickness:.316,bevelSegments:4}),C=A.attributes.position,F=A.attributes.uv;for(let N=0;N<C.count;N++){const X=C.getX(N),Y=C.getY(N),j=C.getZ(N);C.setZ(N,j+.093*Math.sin(X*1.6+Y*.7)+.047*Math.sin(Y*3.1-X)),F.setXY(N,X/4.76+j*.12,Y/4.76)}A.computeVertexNormals(),Fe(s,A,new ze({map:Hi("rock"),color:"#e5d4bf"}),-206,.39,-254.8).rotation.y=$,e(-206,-255.6,11.5,2.38,3.47),S(-206,-257,$).print(0,1.86,.018,9.28,1.18,he("人工智能与计算机学院",1600,212,"#852b1e","","STKaiti,KaiTi,serif"));for(let N=0;N<14;N++){const X=-211.2+N*.8;f(X,.478,-257.62,.75,.36,.71,P),o(X,.773,-257.76,1.23,.86,N%3)}}function Kf(s,t){const e=xe(256,256,n=>{n.fillStyle=t,n.beginPath(),n.arc(128,128,122,0,2*$),n.fill(),n.strokeStyle="#f2efe2",n.lineWidth=6,n.beginPath(),n.arc(128,128,105,0,2*$),n.stroke(),n.fillStyle="#fff",n.font="bold 99px serif",n.textAlign="center",n.textBaseline="middle",n.fillText(s,128,133)});return new Be({map:e,transparent:!0})}function c3(s,t,e,n,i){const o=d=>{if(!d)return[s.dz,-s.dx];const h=1/(1+s.dx*d.dx+s.dz*d.dz);return[(s.dz+d.dz)*h,-(s.dx+d.dx)*h]},[r,a]=o(t),[l,c]=o(e),f=n/s.d;return[s.x+s.dx*n+(r+(l-r)*f)*i,s.z+s.dz*n+(a+(c-a)*f)*i]}function f3(s,t,e,n){const{add:i,box:o,card:r,blob:a,pole:l}=s,c="#afafa8",f="#f6f2e6",d="#344c56",h="#774931",u="#4d6268";for(const x of Oo){const{width:E,parts:v,style:m,h:R}=x,P=E/2,S=m==="timber",T=m==="marble",y=m==="avenue"||m==="stone",p=S?h:T?f:"#d1cbbd",_=S?"#bd7543":T?"#fffcf3":f,g=[],b=[],D=(U,L,M,w,A)=>{const C=new Qt(A);for(const F of[U,L,M,U,M,w])g.push(...F),b.push(C.r,C.g,C.b)};for(const[U,L]of v.entries()){const M=Math.atan2(L.dx,L.dz),w=(F,B,N=0)=>{const[X,Y]=c3(L,v[U-1],v[U+1],F,B);return[X,R(L.start+F)+N,Y]},A=(F,B,N,X,Y,j,H)=>{const[q,Z,tt]=w(F,N,X),[it,_t,mt]=w(B,N,X),G=Math.hypot(it-q,mt-tt);o((q+it)/2,(Z+_t)/2,(tt+mt)/2,Y,j,Math.hypot(G,_t-Z)+.008,H,Math.atan2(it-q,mt-tt),-Math.atan2(_t-Z,G))},C=Math.ceil(L.d/(S?.32:1.17));for(let F=0;F<C;F++){const B=L.d*F/C,N=L.d*(F+1)/C,X=(j,H,q,Z=0)=>D(w(B,j,Z),w(N,j,Z),w(N,H,Z),w(B,H,Z),q),Y=m==="avenue"?6.41:P-.42;if(y){X(-Y,Y,"#747f85");for(const j of[-1,1])X(Y*j,P*j,F%2?"#d7d2c9":"#d2cec5"),X((Y-.32)*j,(Y-.21)*j,f,.012);F%6<3&&X(-.078,.078,"#fff2b0",.012)}else X(-P,P,S?["#bb814f","#bb8559","#ab7446"][F%3]:F%2?"#e0ddcf":"#ded9cc");for(let j of[-1,1]){const H=P*j;D(w(B,H),w(N,H),w(N,H,-.47),w(B,H,-.47),S?h:c),D(w(B,H,-.13),w(N,H,-.13),w(N,H,-.19),w(B,H,-.19),_)}}for(let F of[-1,1]){const B=F*(P-.135),[N,,X]=w(0,B),[Y,,j]=w(L.d,B),H=Math.max(1,Math.round(Math.hypot(Y-N,j-X)/(S?1.51:T?1.93:2.45)));for(let q=0;q<=H;q++){const Z=L.d*q/H,tt=L.d*(q+1)/H,[it,_t,mt]=w(Z,B);if(q<H||U===v.length-1){const ot=q%4===0||q===H;o(it,_t+.51,mt,ot?.32:.21,1.11,ot?.32:.21,p,M),o(it,_t+1.095,mt,ot?.41:.28,.096,ot?.41:.28,_,M),ot&&!S&&a(it,_t+1.19,mt,.127,.14,.127,_),(!q||q%4===0)&&o(it,_t-.33,mt,.34,.83,.42,S?h:c,M)}if(q===H)continue;if(A(Z,tt,B,.092,.206,.18,p),A(Z,tt,B,.94,.15,.126,_),S||m==="stone")for(let ot of[.39,.63])A(Z,tt,B,ot,.056,.068,S?h:u);else{A(Z,tt,B,.32,.117,.09,p);const ot=T?3:6;for(let et=1;et<ot;et++){const[rt,at,vt]=w(Z+(tt-Z)*et/ot,B);o(rt,at+.607,vt,.093,.56,.086,p,M)}m==="avenue"&&A(Z,tt,B,.79,.126,.072,u)}const G=Math.ceil(Math.hypot(Y-N,j-X)/H/.52);for(let ot=0;ot<G;ot++){const[et,rt,at]=w(Z+(tt-Z)*(ot+.5)/G,B);t(et,at,.36,.36,rt+1.13,rt-.08)}}if(y&&L.d>25)for(const q of[.17,.83]){const[Z,tt,it]=w(q*L.d,B);l(new ut(Z,tt,it),new ut(Z,tt+5.64,it),.081,d),o(Z,tt+5.61,it,1.17,.15,.37,d,M),o(Z,tt+5.49,it,1.08,.099,.31,"#fff7db",M)}if(x.actual&&U===0){const q=Math.min(3,L.d*.31),[Z,tt,it]=w(q,B);o(Z,tt+.66,it,.38,1.32,2.38,p,M),o(Z,tt+1.33,it,.47,.12,2.57,f,M),r(Z-.205*L.dz*F,tt+.82,it+.205*L.dx*F,2.07,.65,he(x.name,480,150,"#67523f","#ebe3cf","KaiTi,serif"),M-F*$/2)}}}const O=new ke;O.setAttribute("position",new ae(g,3)),O.setAttribute("color",new ae(b,3)),O.computeVertexNormals(),O.computeBoundingBox();const I=O.boundingBox.getCenter(new ut);O.translate(-I.x,-I.y,-I.z),i(O,new ze({vertexColors:!0,side:Je}),I.x,I.y,I.z,1,1,1)}for(const[x,E,v,m]of ea){const R=Math.ceil((v+m)*$/.86);for(let P=0;P<R;P++){const S=P*2*$/R,T=Math.cos(S),y=Math.sin(S),p=x+v*T,_=E+m*y,g=.5+.5*Math.sin(13*S+E)*Math.sin(19*S+x);!gn(p+.3*T,_+.3*y)||Qe(p,_,1.35)||(a(p,.04,_,.48+.57*g,.21+.45*g,.73+.19*g,["#989483","#afa894","#bcb49d","#aaa497"][P%4],-S),P%4?a(p-T,.14,_-y,.62+g,.37+g*.52,.78+g,P%3?"#759e47":"#a1ba51",-S):n(p-1.6*T,.62,_-1.6*y,2.4,1.44,P%3))}}for(const[x,E]of[[-256,-55],[-241,-86],[-208,-92],[-222,-43],[-238,-48],[-181,-36],[-177,-61],[-201,-46],[-202,-25],[-253,-72],[-234,-56],[-228,-81],[-260,-67],[-245,-48],[-225,-39],[-216,-81],[-192,-75],[-175,-52],[-180,-43],[-200,-31],[-201,-85],[-248,-80],[-260,-59],[-215,-51],[-189,-58]])if(!(gn(x,E)||Qe(x,E,1.5))){e(x,E,x%5?x%2?1:0:2,1.22+Math.cos(E)*.25);for(let v=0;v<3;v++)n(x+v*2,.74,E+2,2.66,1.68,v)}}function h3(s,t){const{box:e,card:n,add:i}=s,o=Qo(),r="#f7f3e6",a="#486978",l="#374956",c="#a32d25",f="#cabda7";for(const[u,x]of[[70,-1],[63,1],[83,-1],[59,-1],[64,-1],[31,-1],[62,-1],[34,-1],[89,1],[22,-1],[88,-1]]){const{wings:E,name:v}=zo.get(u),[m,R,P,S,T]=E[0],y=T*3.13,p=R+x*S*.5,_=x===1?0:$,g=(U,L,M,w,A,C,F)=>e(m+x*U,L,p+x*M,w,A,C,F),b=(U,L,M,w,A,C)=>n(m+x*U,L,p+x*M,w,A,C,_),D=(U,L,M,w,A,C,F,B="")=>b(U,L,M,w,A,he(C,Math.round(w/A*120),120,F,B,"Microsoft YaHei, sans-serif")),O=(U,L,M,w=2.24)=>{const A=y+M;return g(U,A/2,w*.5,L,A,w,r),g(U,A,w*.52,L+.81,.43,w+.82,l),t(m+U*x,p+x*w/2,L,w,A),A},I=(U,L,M,w)=>{const A=Math.ceil(L/3.3),C=L/A;for(let F=0;F<w;F++){for(let B=0;B<A;B++)b(U+(B+.5-A/2)*C,1.7+F*3.13,M+.058,C-.12,2.84,o[(B+F)%3===1?1:2]);g(U,.16+F*3.13,M+.15,L,.21,.51,a)}for(let F=0;F<=A;F++)g(U+(F-A/2)*C,w*1.565,M+.16,.143,w*3.13,.49,l)};if(u===70){const L=O(-14,10,5,3.21);I(-14,8.56,3.21,T),g(-14,y+2.47,3.28,9.21,4.8,.25,r),D(-14,y+2.94,3.44,8.36,2.57,"SFST",c),D(-14,y+.84,3.44,7.78,1.43,"食品学院",l),g(-14,L+.45,0,11.1,.37,7.3,r);for(let M=0;M<5;M++)g(-14+2*M-4,L+.67,0,.23,.33,7.91,l);for(let M of[-1,1])for(let w=0;w<6;w++)g(M*25,2.96+w*3.13,1.14,20.6,.23,1.52,r)}else if(u===63){for(let U=0;U<3;U++){const L=-10.33+U*.51;g(L,y-2.3,2.422,.34,3.29-U*.71,.13,l)}g(0,y-2.3,1.56,23.3,5.34,1.57,r),D(0,y-1.63,2.371,18.4,2.46,"江南大学设计学院",l),D(0,y-3.81,2.371,16.8,1.09,"School of Design  Jiangnan University",l);for(let U of[-1,1]){O(22*U,18,.87),I(22*U,16.78,2.24,T);for(let L=0;L<=T;L++)g(22*U,3.13*L,2.38,17.44,.34,.82,r)}g(0,3.84,2.1,22,.31,5.23,l);for(let U=-3;U<=3;U++)g(U*2.98,3.56,3.11,2.31,.24,2.72,"#bfd3d1")}else if(u===83||u===64||u===31||u===22){const U=-P*.27,L=O(U,6,3.17,3),M=xe(192,1344,w=>{w.textBaseline="middle",w.textAlign="center",w.fillStyle=l,w.font="bold 133px KaiTi,serif";const A=Math.min(166,1314/v.length);Array.from(v).forEach((C,F)=>w.fillText(C,96,672+A*(F-(v.length-1)/2)))});b(U,L*.54,3.05,2.44,L*.86,new Be({map:M,transparent:!0}));for(let w of[-1,1])g(U+2.69*w,L*.5,3.06,.49,L,.46,a);for(let w=0;w<3;w++){const A=P*.236+3.16*w;O(A,2.67,w===1?2:1,1.74),I(A,2.3,1.74,T)}if(u===64){g(0,y-1,1.61,20.6,2.36,.45,r),D(.88,y-.96,1.86,16.89,1.24,"School of Biotechnology","#126955");const w=xe(160,160,A=>{A.strokeStyle="#126955",A.lineWidth=8,A.beginPath(),A.arc(80,80,72,0,2*$),A.stroke();for(let C of[-1,1]){A.beginPath();for(let F=0;F<=100;F++)A.lineTo(80+C*25*Math.cos(F*.078),30+F);A.stroke()}});b(-9,y-1,1.86,1.97,1.97,new Be({map:w,transparent:!0}))}if(u===83)for(let w=0;w<11;w++)g(-9+w*1.82,y+.15,0,.36,.47,8.5,l)}else if(u===59||u===62){for(let U of[-1,1]){const L=U*(P*.5-8);O(L,8.4,3,2.7);for(let M=0;M<T;M++)b(L,1.68+M*3.13,2.79,4.72,2.44,o[2]),g(L,.32+M*3.13,2.91,5.43,.4,.83,f);for(let M=0;M<5;M++)g(L-2.6+M*1.3,y/2,3.15,.22,y,.8,r);g(L,y+1.3,2.88,4.87,1.1,.21,a)}u===59?D(0,y-2.28,1.87,9.47,1.91,"人 文 学 院",r,l):D(0,y-2.28,1.87,11.24,1.53,"SCHOOL  OF  BUSINESS",r,l)}else{for(let U of[-1,1]){const L=U*P*.293;O(L,P*.196,1.54),I(L,P*.163,2.24,T);for(let M=0;M<T;M++)g(L,.33+M*3.13,2.55,P*.2,.31,.74,r)}u===88&&(g(0,y+1,1.28,7.2,6.22,.81,r),g(0,y+1,1.79,4.4,1.31,.23,c),g(0,y+1,1.79,1.31,4.4,.23,c))}}const d=196.5,h=568.5;e(d,2.09,h,33,4.18,13,"#f2f0e5"),t(d,h,33,13,7);for(let u of[-1,1]){e(d,5.36,h+u*3.64,35,.32,8.45,"#414850",0,u*.367),e(d,3.91,h+u*7.49,35.66,.32,.71,l);for(let x=-4;x<=4;x++){const E=d+3.6*x;e(E,1.89,h+u*6.63,2.37,x===0?3.6:2.2,.3,"#5e3831");for(let v=-3;v<=3;v++)e(E+.283*v,2.07,h+u*6.81,.112,1.51,.11,"#bf995f");e(E+1.71,1.96,h+u*7.18,.24,3.98,.24,"#623b2d")}n(d,3.12,h+u*7.44,4.31,1.13,he("谢家旧宅",630,150,"#ecd384","#452d28","KaiTi,serif"),u===1?0:$);for(let x=-2;x<=2;x++){const E=7.34-Math.abs(x)*1.12;e(d+16.5*u,E/2,h+x*2.82,.56,E,2.82,r),e(d+16.5*u,E,h+x*2.82,.83,.21,3,l)}}e(d,6.94,h,35.1,.42,.53,l)}function u3(s,t,e,n,i,o){const{pole:r,box:a,add:l,card:c,blob:f,shade:d}=s,h="#53697a",u="#eee5d2",x="#fffcf3",E="#266967",v=new je(1,1,1,56);for(const[T,y,p,_]of[[158,-673,13,9.6],[355,-642,14,8.7],[89,-499,14,9.4],[36,-674,33,9.3],[411,-655,5,8.1]])for(let g=0;g<p;g++){const b=y+g*_;!Qe(T,b,1.1)&&!os(T,b)&&!$s.some(([D,O,I,U])=>Math.abs(T-D)<I/2+1&&Math.abs(b-O)<U/2+1)&&Math.hypot(T-149,b+413)>54&&n(T,b,g%6===2?2:0,1.12)}for(let T=0;T<128;T++){const y=(156+2*$*62)/128,p=T%32*y,_=Math.floor(T/32)%2===0?p:32*y-p,g=Math.max(0,(_-39)/62),b=Ct(g)*(T>32&&T<96?-1:1),D=Et(g)*(T>=64?-1:1),O=Math.atan2(b,D),I=(M,w)=>new ut(268+(62+M)*b,w,-549+(T<64?1:-1)*Math.min(39,_)+(62+M)*D),U=(M,w,A,C,F,B)=>{const N=I(M,w);a(N.x,N.y,N.z,A,C,F,B,O)};if(T%16===0||T===31||T===33)U(9,6.05,y*1.39,1.77,2.52,u),U(9.48,6.99,y*1.69,.35,3.66,x),T%16===0&&c(I(10.41,0).x,5.94,I(10.41,0).z,1.21,.83,he(String(T/16+1).padStart(2,"0"),168,107,x,E),O);else{U(8.94,3.32,y*1.28,6.65,1.13,h);for(let M=0;M<7;M++){const w=T%8===0?x:["#217b9e","#e4ad47","#369ab7","#f8d473"][Math.floor(T/8)%4];U(.34+M*1.3,.65+M*.86,y*1.17,.49,1.91,w),U(.34+M*1.3,.37+M*.86,y*1.18,.56,1.92,u)}U(9.27,5.38,y*1.2,2.13,.74,h),U(9.43,6.65,y*1.2,.59,1.62,x),U(8.93,1.76,y*1.2,3.57,1.19,"#788990"),U(9.68,3.26,y*1.19,.22,.72,x),U(9.71,4.75,y*1.15,1.98,.42,"#48788b");for(let M=-1;M<=1;M++){const w=I(10,0);a(w.x+Ct(O)*M*y*.34,4.76,w.z-Et(O)*M*y*.34,.119,2.17,.19,x,O)}if(T%4===2&&(U(9.72,1.49,2.23,2.98,.32,"#385366"),U(9.95,1.51,.094,3.07,.14,u)),T%2===1){U(10.42,3.6,.91,7.33,1.65,u);const M=I(9,0);t(M.x,M.z,y*1.73,y*1.73,7)}}}for(const T of[-1,1]){const y=268+T*12;a(y,7.51,-439.1,17.52,1.88,1.75,x),c(y,7.51,-438.17,15.97,1.52,he(T<0?"江 南 大 学":"体 育 中 心",1024,148,E));for(const p of[-5.74,5.74])a(y+p,5.36,-439.22,.44,3.33,.44,h)}for(let T of[-1,1]){const y=-549+T*55.5;for(let p of[-1,1])r(new ut(268+3.7*p,.1,y),new ut(268+3.7*p,2.56,y),.08,x);a(268,2.55,y,7.56,.16,.16,x);for(let p=0;p<2;p++){let _=p?40:18,g=p?16:5.5;a(268,.166,y-T*g,_,.03,.175,x);for(const b of[-1,1])a(268+b*_*.5,.166,y-T*g*.5,.175,.03,g,x)}}for(let T=-4;T<5;T++)a(268+T*7.9,.127,-549,7.9,.012,112,T%2?"#6ab961":"#72bf65");const m=-233,R=-66,P=new je(1,1,1,6);l(P,u,m,.31,R,5.46,.54,5.46);for(let T=0;T<6;T++){const y=T*$/3,p=m+3.39*Et(y),_=R+3.39*Ct(y);a(p,2.43,_,.41,4.62,.41,"#87442f",y),r(new ut(p,3.8,_),new ut(m+5.86*Et(y),4.96,R+5.86*Ct(y)),.146,h),t(p,_,.47,.47,4.8)}for(let T=0;T<7;T++)l(P,T%2?h:"#374e5c",m,4.68+T*.36,R,5.87-T*.74,.4,5.87-T*.74);f(m,7.4,R,.28,.62,.28,"#da9e44"),c(m+3.55,3.77,R,2.72,.77,he("爱 晚 亭",540,160,"#ffedae","#4c3025","KaiTi"),$/2);for(let T=0;T<=18;T++){const y=(T-9)*.135,p=195+33*Et(y),_=561-33*Ct(y);a(p,4.23,_,4.91,.42,7.83,"#7196aa",-y);for(const g of[-1,1]){const b=p+g*2.78*Et(y),D=_-g*2.78*Ct(y);a(b,2.11,D,.36,4.22,.36,x,-y),t(b,D,.36,.36,4.34)}}for(let T=0;T<2;T++)l(v,T?"#66a852":u,195,.096+T*.19,568,22-T,.16,22-T);for(let T=0;T<22;T++)i(195+19.5*Ct(T*.286),.65,568+19.5*Et(T*.286),2.7,1.22,T%3);e(337,-153,107,69,0,.071);for(let T=0;T<6;T++)for(let y=0;y<19;y++){const p=291+17*T,_=-181+3.16*y;if(!(T===3||Math.abs(_+153)<4.5)){if(a(p,.093,_,5.68,.02,.098,x),y%6===1)a(p,.19,_+1.42,5.87,.24,2.38,"#7db551"),T!==2&&T!==3&&n(p,_+1.42,0,.9);else if(Math.abs(p-340)>6&&(T+y)%3===0&&Math.abs(_+164)>5){const g=["#faf6ed","#b04642","#7595ac","#48667a"][y%4];a(p,.55,_+1.53,4.26,.73,1.92,g),a(p,1.076,_+1.53,2.56,.62,1.81,h),a(p,1.427,_+1.53,2.37,.116,1.91,g);for(let b of[-1,1])for(let D of[-1,1])f(p+1.44*b,.36,_+1.53+D*.91,.346,.346,.163,"#2f3a45");t(p,_+1.53,4.3,1.91,1.46)}}}for(const[T,y]of[[-290,-590],[-96,255],[183,70]]){const p=T===-96?40:19;for(let _=0;_<32;_++){const g=_*$/16,b=T+Et(g)*p,D=y+Ct(g)*p;e(b,D,p*.216,2.46,g,.073),_%4===0&&(n(b+Et(g)*4,D+Ct(g)*4,_%3,1.09),i(b-Et(g)*3,.74,D-Ct(g)*3,3.08,1.51,_%3))}}for(const[T,y,p,_]of[[-53,-699,0,"第一食堂"],[34,-533,$/2,"体育中心"],[276,-288,$/2,"校医院"],[258,-62,-$/2,"世纪广场"],[258,61,-$/2,"世纪广场"],[255,283,-$/2,"第二教学楼"],[255,612,-$/2,"第四食堂"],[7,475,0,"第三食堂"],[-272,459,$,"溪苑"],[-333,-695,$,"梅园公寓"],[-527,-785,0,"桂园公寓"],[-462,104,-$/2,"无锡医学院"],[-441,169,$/2,"生命科学与健康工程学院"],[-385,-278,-$/2,"机电中心"],[-364,-375,$/2,"环境与生态学院"]]){const g=Ct(p),b=Et(p),D=(O,I,U,L,M,w,A)=>a(T+g*O+b*U,I,y-b*O+g*U,L,M,w,A,p);for(let O of[-1,1])D(O*3.32,1.61,0,.13,3.21,.14,h),t(T+g*O*3.32,y-b*O*3.32,.17,.17,3.19),D(O*1.75,.29,.71,.17,.56,.69,h);D(0,3.27,.71,7.72,.22,2.92,h),D(0,3.42,.71,7.89,.12,3.04,"#8ab3bf"),D(0,.59,.67,4.24,.12,.62,"#b87949"),D(0,2.48,.06,6.55,.89,.17,E);for(const O of[-1,1])c(T+b*.18*O,2.48,y+g*.18*O,5.95,.66,he(_+"站",672,94,x),p+(O<0?$:0))}const S=(T,y)=>yo(T,y)||os(T,y)||gn(T,y)||Qe(T,y,1.05)||!Jo($o,T,y)||T>0&&y>-335&&y<348||T>40&&y<-340&&y>-697||T<-480&&y<-387&&y>-580||Math.abs(T+217)<76&&Math.abs(y+27)<75||Ks.some(([p,_,g,b])=>Math.abs(p-T)<g/2+2.4&&Math.abs(_-y)<b/2+2.4)||Le.some(([,p,_])=>Math.hypot(p-T,_-y)<11)||$s.some(([p,_,g,b])=>Math.abs(T-p)<g/2+1.4&&Math.abs(y-_)<b/2+1.4)||Ko.some(([p,_,g,b])=>Math.hypot(T-p,Math.max(0,Math.abs(y-_)-b+g))<g+12);for(const[T,...y]of na)if(!(T<8))for(let p=1;p<y.length;p++){const[_,g]=y[p-1],[b,D]=y[p],O=Math.hypot(b-_,D-g);for(let I=6;I<O-3;I+=10.5)for(let U of[-1,1]){const L=_+((b-_)*I+U*(D-g)*(T/2+2.76))/O,M=g+((D-g)*I-U*(b-_)*(T/2+2.76))/O;S(L,M)||(n(L,M,I%4===0?2:1,.82+ht()*.51),I%3===0&&i(L,.61,M,2.4,1.24,p%3))}}for(let T=0;T<8700;T++){const y=ht()*1420-945,p=ht()*1870-1050;if(S(y,p))continue;const _=5.2+ht()*6.1,g=T%7===1?2:T%2;a(y,_*.31,p,.28,_*.62,.29,"#654c3a");for(let b=0;b<3;b++)c(y,_*.71,p,_*1.04,_*.79,o[g],b*$/3,.07,0,!0);d(y,p,_*.94,_*.88,.075),t(y,p,.28,.28,_*.61)}}function d3(s,t,e,n,i,o){const{box:r,card:a,shade:l,blob:c,pole:f}=s,d=Qo(),h="#f1e9d9",u="#2b4457",x="#9b9d96",E="#485765",v="#d4cebf",m=new ze({map:xe(256,256,y=>{y.fillStyle="#a8a9a4",y.fillRect(0,0,256,256);for(let p=0;p<32;p++)for(let _=-1;_<12;_++)y.fillStyle=["#c4c2b8","#c9c8be","#cccac2","#c6c6bd"][(_+2+p*3+_*p)%4],y.fillRect(_*24+p%2*12,p*8,23,7)})}),R=(y,p,_,g,b,D,O=-$/2,I="",U="#ffefc2")=>a(p,_,g,b,D,he(y,Math.min(1536,Math.round(180*b/D)),180,U,I,"STKaiti,KaiTi,serif"),O);for(const[y,[p,_,g,b,D]]of zo.get(45).wings.entries()){const O=D*4.05;t(p,_,g,b,O+.7),r(p,O/2,_,g,O,b,m),r(p,.45,_,g+.32,.89,b+.32,u),r(p,O-.31,_,g+.6,.22,b+.64,E),r(p,O+.16,_,g+1.16,.59,b+1.16,h),r(p,O+.46,_,g-.62,.16,b-.62,E),l(p,_,g+12,b+14,.095);for(let I=0;I<4;I++){const U=I*$/2,L=I%2?b:g,M=(I%2?g:b)/2,w=Math.cos(U),A=Math.sin(U),C=(N,X,Y,j,H,q,Z)=>r(p+w*N+A*(M+Y),X,_-A*N+w*(M+Y),j,H,q,Z,U),F=Math.max(2,Math.round((L-3)/4.06)),B=(L-3)/F;if(!(y===1&&I%2===0||y===3&&I===0)){for(let N=0;N<D;N++){const X=N*4.05+2.24;C(0,X-1.39,.17,L-.39,.23,.64,x),C(0,X+1.42,.215,L-.24,.24,.76,h);for(let Y=0;Y<F;Y++){const j=B*(Y-(F-1)/2);if(!(I===3&&y===1&&Math.abs(j)<7)){C(j,X,.045,B-.31,2.64,.17,u),a(p+w*j+A*(M+.136),X,_-A*j+w*(M+.136),B-.52,2.44,d[(Y+N)%6===0?1:2],U),C(j,X+.67,.19,B-.39,.087,.12,E);for(let H of[-1,1])C(j+H*B*.16,X,.18,.068,2.55,.122,E)}}}for(let N=0;N<=F;N++){const X=(N-F*.5)*B;I===3&&y===1&&Math.abs(X)<7||C(X,O*.5,.27,N%4===0?.63:.34,O,.86,N%4===0?v:h)}for(let N of[-1,1])C(N*(L/2-.66),O*.5,.16,1.31,O+.33,.59,m)}}for(let I=0;I<Math.floor(g/13);I++){const U=p+(I+.5-Math.floor(g/13)/2)*12.3;r(U,O+1.1,_,4.6,1.27,2.81,"#90a3ab"),r(U,O+1.8,_,4.74,.16,3.02,h);for(let L=0;L<5;L++)r(U,O+.67+L*.194,_+1.44,3.94,.082,.106,u)}}for(const y of[110,174])r(y,21.63,-298,6,2.51,16,m),r(y,22.94,-298,6.47,.22,16.6,h);const P=-267;r(110,8.37,P,2.3,16.74,15.81,u);for(let y=-4;y<=4;y++){const p=P+y*1.57;for(let _=0;_<4;_++)a(108.79,2.13+_*3.88,p,1.53,3.76,d[2],-$/2);r(108.64,8.36,p+.78,.27,16.48,.088,x)}for(let y=-1;y<=1;y++){r(108.52,1.67,P+y*3.13,.38,3.34,3.09,E);for(let p of[-1,1]){const _=P+y*3.13+p*.757;a(108.298,1.72,_,1.396,2.94,d[1],-$/2),r(108.181,1.48,_-p*.55,.125,1.26,.072,"#e8ca8c"),r(108.24,1.59,_,.06,.09,1.43,h)}}for(let y of[-1,1]){const p=P+y*7.81;r(108.51,8.67,p,3.39,17.34,1.67,m),r(106.72,8.74,p,.29,17.2,1.29,h),r(108.52,.62,p,3.81,1.24,2.01,E),t(108.5,p,3.48,1.69,17.52);for(let g=0;g<18;g++)r(106.55,.67+g*.91,p,.053,.026,1.37,x);const _=104.6;r(_,2.06,p,.37,4.12,.43,u),t(_,p,.45,.46,4.12);for(let g=0;g<4;g++)f(new ut(103.27,4.52,P+y*(1.51+1.8*g)),new ut(108.36,6.16,P+y*(1.51+1.8*g)),.049,E)}r(108.39,17.09,P,4,.57,17.74,h),r(106.13,4.15,P,6.57,.48,17.98,u),r(106.13,4.44,P,6.7,.155,18.12,v);for(let y=-5;y<=5;y++)r(106,3.877,P+y*1.48,4,.074,.16,"#fff8cf");r(108.22,5.29,P,.81,1.23,13.86,"#231f2b"),R("厚 重 数 理    博 学 至 新",107.78,5.33,P,10.6,.737,-$/2,"","#ff6546"),r(108.23,7.4,P,1.23,2.8,14.73,m),R("钱 伟 长 楼",107.57,7.48,P,9.72,2.04,-$/2,"","#41372e");for(let y of[8.96,12.24,15.88])r(108.16,y,P,1.44,.31,14.43,v);t(109.8,P,3.43,14.08,17),r(102.35,10.59,-292.9,1.65,21.21,6.45,m),r(101.45,10.73,-292.9,.17,20.1,5.53,h),r(102.1,21.16,-292.9,2.47,.36,6.82,E);const S=xe(256,1536,y=>{y.textAlign="center",y.textBaseline="middle",y.font="bold 128px KaiTi,serif",y.fillStyle="#283e51",Array.from("光电信息与物理科学学院").forEach((p,_)=>y.fillText(p,128,72+_*139))});a(101.32,10.92,-292.9,2.76,17.47,new Be({map:S,transparent:!0}),-$/2),r(101.37,7.72,-240.85,1.6,4.83,12.64,m),R("数学与数据科学学院",100.52,8.09,-240.85,11.13,1.35,-$/2,"","#234f69"),R("SCHOOL  OF  MATHEMATICS  AND  DATA  SCIENCE",100.52,6.96,-240.85,10.6,.428,-$/2,"","#255471"),t(102,-292.9,1.5,6.4,21),t(101.5,-240.85,1.72,12.4,12),e(92,-267,39,40,0,.075),e(71,-267,7,7,0,.077),e(149,-266,42,35,0,.072);for(let y of[-1,1]){for(let _=0;_<3;_++)r(95,.083,P+y*(7.2+_*.37),22,.012,.19,E);const p=P+y*13.54;r(95,.318,p,9,.64,3.2,x),r(95,.684,p,9.28,.13,3.43,v),t(95,p,9,3.4,.72);for(let _=-1;_<=1;_++)c(95+_*2.83,.91,p,1.56,.48,1.41,"#468354"),i(95+_*2.83,1.41,p,2.77,1.32,_+1);n(94,p+y*15.3,y===1?2:0,1.04),n(102,p,y===1?0:1,.79);for(let _=0;_<6;_++)n(90+_*9,-321+y*4,_%3,1.26)}for(const[y,p]of[[136,-257],[148,-218],[128,-218],[100,-217],[189,-303]]){n(y,p,2,1.36);for(let _=0;_<3;_++)a(y,.94,p,5.1,2,o[1],_*$/3);l(y,p,7,5,.088)}for(let y=0;y<21;y++){let p=126+4.2*y;r(p,.21,-195,3.9,.39,4.02,x),r(p,.5,-195,3.78,.34,3.81,"#53934d")}for(let y=0;y<3;y++){let p=56+y*6;for(let _=0;_<15;_++)r(p,.084,-299+_*2.74,5.1,.018,.11,h)}e(57,-280,27,44,0,.066),r(59,.043,-228,40,.063,41,"#889296");for(let y=0;y<4;y++)for(let p=0;p<13;p++){const _=43+y*9.91,g=-247+p*3.13;r(_,.082,g,5.35,.014,.112,h),p%5===1&&(r(_,.27,g+1.52,5.95,.51,2.26,x),r(_,.54,g+1.52,5.64,.19,2.09,"#739454"),n(_,g+1.52,y%2,.96))}for(let y=0;y<4;y++)n(38+y*11,-313,0,1.39);for(let y=0;y<8;y++)n(105+y*7.9,-226,y%3,1.19);e(144,-268,54,38,0,.076);for(let y=0;y<=10;y++)r(130+3.88*y,.081,-271,.062,.008,30,x),r(149,.081,-284+y*2.72,42,.008,.073,x);for(const y of[131,163])for(const p of[-281,-261])r(y,.26,p,.37,.52,.37,E),f(new ut(y,.3,p),new ut(y,4.4,p),.076,u),r(y,4.36,p,1.24,.136,.43,u),r(y,4.26,p,1.14,.085,.31,"#fffadd"),t(y,p,.31,.31,4.34),l(y,p,1.86,1.45,.091);r(218,.05,-303,62,.084,39,"#68747d");for(let y=0;y<20;y++)for(const p of[-318,-289]){const _=190+2.94*y;r(_,.104,p,.086,.014,5.64,"#f7d575"),!(y%5!==1||Math.abs(_-211)<6)&&(r(_+1.47,.52,p,1.87,.78,4.18,y%2?"#c3d5d9":"#9b4e42"),r(_+1.47,1.06,p,1.71,.61,2.37,u),r(_+1.47,1.39,p,1.68,.09,2.22,y%2?"#e7eff1":"#b75848"),t(_+1.47,p,1.8,4.1,1.42))}const T=new je(1,1,1,64);for(const[y,p,_,g]of[[17.7,.064,.092,v],[16.97,.094,.076,"#7c8790"],[7.18,.161,.165,h],[6.63,.28,.22,x],[6.44,.393,.118,"#83ae5d"]])s.add(T,g,266,p,-331,y,_,y);for(let y=0;y<26;y++){const p=2*$*y/26,_=Math.cos(p),g=Math.sin(p);r(266+g*11.4,.141,-331+_*11.4,1.44,.01,.138,h,p),i(266+g*5.78,.77,-331+_*5.78,1.42,1.12,y%2)}t(266,-331,8,8,.49),n(266,-331,0,1.36);for(let y of[-1,1])for(let p=-5;p<=5;p++)r(266+21*y,.099,-331+p*.89,3.22,.014,.42,h),r(266+p*.89,.099,-331+21*y,.42,.014,3.22,h);for(const[y,p]of[[248,-342],[284,-320],[94,-325],[94,-206]]){f(new ut(y,0,p),new ut(y,3.85,p),.073,u),t(y,p,.18,.18,3.81);for(const _ of[-1,1])R(y===94&&p===-206?"华山路":"黄山路",y,3.53,p+_*.084,3.38,.78,_===1?0:$,"#247674","#fff"),y>200&&R("两江路",y+_*.084,2.72,p,3.38,.78,_*$/2,"#247674","#fff")}}function p3(s,t,e,n,i){const{box:o,card:r,add:a,pole:l,blob:c}=s,f="#fffbef",d="#597181",h="#244258",u="#e3d6bd",x=new je(1,1,1,80),E=(S,T,y,p,_,g)=>a(x,g,S,T,y,p,_,p),v=149,m=-413;e(v,m,117,115,0),E(v,7.2,m,48,14.4,"#668997");for(let S=0;S<32;S++){const T=S*$/16,y=Ct(T),p=Et(T);t(v+42*p,m+42*y,11.5,11.5,18),o(v+p*48,7.25,m+y*48,1.66,14.5,1.32,u,T),o(v+p*48.71,7.29,m+y*48,.58,14.4,.28,f,T);for(let _ of[4.18,9.75,14.1])o(v+p*48.36,_,m+y*48,9.71,.34,.54,f,T);for(let _=0;_<8;_++){const g=_*6,b=g+6,D=O=>new ut(v+p*O,14.7+13.14*Math.sqrt(Math.max(0,1-(O/50)**2)),m+y*O);l(D(g),D(b),.16,u)}}t(v,m,60,60,26),E(v,14.39,m,50.2,1.12,f),a(new Ln(1,64,18,0,$*2,0,$/2),f,v,14.68,m,50,12.81,50),E(v,27.68,m,12.94,.88,d),E(v,28.18,m,12.31,.61,"#abc9d5"),o(v,4.5,m+48.81,23.2,8.7,3.5,h),o(v,4.5,m+50.64,25.56,.62,7,f);for(let S=-5;S<=5;S++)o(v+S*1.87,2.16,m+50.7,1.68,4.02,.2,"#7697a6"),o(v+S*1.87,2.1,m+51,.098,4.31,.21,u);r(v,6.66,m+50.66,13,2.5,he("体 育 馆",755,170,"#fff3b8"));for(let S of[-1,1])for(let T=0;T<5;T++)i(v+S*(22+7*T),-348,T%3,1.14);for(let S=-18;S<=18;S++){const T=Math.sign(S)*Math.max(0,Math.abs(S)*3.1-39)/65,y=65,p=268-y*Ct(T),_=-549+Math.max(-39,Math.min(39,S*3.1))+y*Et(T);o(p,10+.89*Ct(T*4),_,22,.49,3.6,f,T*.72,0,.109),S%3===0&&(l(new ut(p-7,0,_),new ut(p-6,11,_),.21,d),l(new ut(p-6,8,_),new ut(p+8,11,_),.15,d))}const R=new ze({map:xe(256,512,S=>{S.fillStyle="#408d80",S.fillRect(0,0,256,512),S.strokeStyle="#f9efcb",S.lineWidth=3,S.strokeRect(21,21,214,470),S.strokeRect(44,21,168,470),S.strokeRect(44,115,168,282),S.beginPath(),S.moveTo(128,115),S.lineTo(128,397),S.moveTo(0,256),S.lineTo(256,256),S.stroke()})}),P=new ze({map:xe(512,960,S=>{for(let T=0;T<12;T++)S.fillStyle=T%2?"#509455":"#65a461",S.fillRect(0,T*80,512,80);S.strokeStyle="#f3f4db",S.lineWidth=4,S.strokeRect(16,19,480,922),S.beginPath(),S.arc(256,480,67,0,2*$),S.moveTo(16,480),S.lineTo(496,480),S.stroke();for(let T of[19,941]){let y=T===19?1:-1;S.strokeRect(113,T,286,139*y),S.strokeRect(190,T,132,51*y)}})});for(const[S,T,y,p,_,g]of $s){if(_===1&&g===1){r(S,.083,T,y,p,P,0,-$/2);for(let b of[-1,1]){o(S,2.53,T+b*p*.48,7.46,.18,.18,f);for(let D of[-1,1])o(S+D*3.61,1.31,T+b*p*.48,.18,2.61,.18,f)}continue}o(S,.04,T,y,.079,p,"#c36d51");for(let b=0;b<_;b++)for(let D=0;D<g;D++){const O=S+((b+.5)/_-.5)*y,I=T+((D+.5)/g-.5)*p;r(O,.088,I,y/_*.89,p/g*.89,R,0,-$/2);for(let U of[-1,1])o(O+y/_*.441*U,.59,I,.087,1.17,.09,d);o(O,1.09,I,y/_*.88,.067,.087,f)}}for(let[S,T,y,p]of pu){const _=Ct(y),g=Et(y),b=(I,U,L,M,w,A,C)=>o(S+_*I+g*L,U,T-g*I+_*L,M,w,A,C,y);e(S,T,54,33,y);for(const I of[-1,1]){b(I*12,3.31,0,3.1,6.62,4.36,u),b(I*12,3.21,2.21,1.74,5.66,.32,d),b(I*18,2.34,0,8.4,4.68,5.6,h),b(I*18,4.8,0,9.6,.49,6.6,f);for(let U=-2;U<=2;U++)b(I*18+U*1.51,2.54,2.81,1.34,2.43,.146,"#87b5bf");t(S+I*16.4*_,T-I*16.4*g,_*_*7+5,5+g*g*7,6.6);for(let U=0;U<5;U++)b(I*(6.33+U*.84),.46,2,.18,.92,.18,d)}const D=Math.abs(g)>.5,O=p==="南大门"?"#784733":D?"#4c6b75":h;b(0,6.7,0,31,1.74,5.6,O);for(const I of[-1,1]){for(let U=-3;U<=3;U++)b(I*18+1.12*U,2.64,-2.84,.95,2.19,.17,"#8dadb9");for(let U=0;U<4;U++)b(I*12,1.12+U,2.36,2.78,.12,.32,f),b(I*12,1.12+U,-2.36,2.78,.12,.32,f);for(const U of[-1,1]){const L=I*18.6,M=U*5.18;b(L,.31,M,9.5,.58,2.81,u);for(let w=-2;w<=2;w++){const A=L+w*1.77;n(S+_*A+g*M,.96,T-g*A+_*M,1.99,1.66,(w+2)%3),c(S+_*A+g*M,.58,T-g*A+_*M,1.15,.43,.94,"#598743")}}if(D)b(I*11.12,7.98,0,8.6,.49,6.14,O);else{for(let U=0;U<9;U++)b(I*(6.34+U*1.09),8.41,0,.17,.61,5.72,d);b(I*10.7,8.88,0,9.73,.39,5.89,u),b(I*10.7,9.16,0,10.16,.19,6.47,O)}}b(0,7.72,0,32,.42,6.29,f);for(const I of[-1,1])r(S+g*I*2.831,6.71,T+_*I*2.831,11.3,1.59,p==="北大门"&&I<0?he("江 南 第 一 学 府",1024,144,"#ffda7d","#22476e","KaiTi,serif"):he("江 南 大 学   "+p,1024,144,"#ffedb6"),y+(I>0?0:$))}for(const[S,T]of[[267,467],[-448,467],[26,-691]]){E(S,.09,T,18,.079,"#808992"),E(S,.22,T,6,.31,u),E(S,.42,T,5.7,.22,"#6db553"),t(S,T,8,8,1.63);for(let y=0;y<18;y++)n(S+4.6*Et(y*.35),.94,T+4.6*Ct(y*.35),1.84,1.3,y%3);c(S,1,T,2.37,1.27,2.36,"#488254")}}class ko extends fn{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new pn;const n=this,i=e.color!==void 0?new Qt(e.color):new Qt(8355711),o=e.textureWidth||512,r=e.textureHeight||512,a=e.clipBias||0,l=e.shader||ko.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,f=new Di,d=new K,h=new K,u=new K,x=new ve,E=new K(0,0,-1),v=new me,m=new K,R=new K,P=new me,S=new ve,T=this.camera,y=new ki(o,r,{samples:c,type:Qs}),p=new Gn({name:l.name!==void 0?l.name:"unspecified",uniforms:Hh.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});p.uniforms.tDiffuse.value=y.texture,p.uniforms.color.value=i,p.uniforms.textureMatrix.value=S,this.material=p,this.onBeforeRender=function(_,g,b){if(h.setFromMatrixPosition(n.matrixWorld),u.setFromMatrixPosition(b.matrixWorld),x.extractRotation(n.matrixWorld),d.set(0,0,1),d.applyMatrix4(x),m.subVectors(h,u),m.dot(d)>0===!0&&this.forceUpdate===!1)return;m.reflect(d).negate(),m.add(h),x.extractRotation(b.matrixWorld),E.set(0,0,-1),E.applyMatrix4(x),E.add(u),R.subVectors(h,E),R.reflect(d).negate(),R.add(h),T.position.copy(m),T.up.set(0,1,0),T.up.applyMatrix4(x),T.up.reflect(d),T.lookAt(R),T.far=b.far,T.updateMatrixWorld(),T.projectionMatrix.copy(b.projectionMatrix),S.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),S.multiply(T.projectionMatrix),S.multiply(T.matrixWorldInverse),S.multiply(n.matrixWorld),f.setFromNormalAndCoplanarPoint(d,h),f.applyMatrix4(T.matrixWorldInverse),v.set(f.normal.x,f.normal.y,f.normal.z,f.constant);const O=T.projectionMatrix;P.x=(Math.sign(v.x)+O.elements[8])/O.elements[0],P.y=(Math.sign(v.y)+O.elements[9])/O.elements[5],P.z=-1,P.w=(1+O.elements[10])/O.elements[14],v.multiplyScalar(2/v.dot(P)),O.elements[2]=v.x,O.elements[6]=v.y,O.elements[10]=v.z+1-a,O.elements[14]=v.w,n.visible=!1;const I=_.getRenderTarget(),U=_.xr.enabled,L=_.shadowMap.autoUpdate;_.xr.enabled=!1,_.shadowMap.autoUpdate=!1,_.setRenderTarget(y),_.state.buffers.depth.setMask(!0),_.autoClear===!1&&_.clear(),_.render(g,T),_.xr.enabled=U,_.shadowMap.autoUpdate=L,_.setRenderTarget(I);const M=b.viewport;M!==void 0&&_.state.viewport(M),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return y},this.dispose=function(){y.dispose(),n.material.dispose()}}}ko.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function yu(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),o={},r={},a=s[0].morphTargetsRelative,l=new ke;let c=0;for(let f=0;f<s.length;++f){const d=s[f];let h=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;o[u]===void 0&&(o[u]=[]),o[u].push(d.attributes[u]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in d.morphAttributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.morphAttributes[u])}if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,f),c+=u}}if(e){let f=0;const d=[];for(let h=0;h<s.length;++h){const u=s[h].index;for(let x=0;x<u.count;++x)d.push(u.getX(x)+f);f+=s[h].attributes.position.count}l.setIndex(d)}for(const f in o){const d=$f(o[f]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,d)}for(const f in r){const d=r[f][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let h=0;h<d;++h){const u=[];for(let E=0;E<r[f].length;++E)u.push(r[f][E][h]);const x=$f(u);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(x)}}return l}function $f(s){let t,e,n,i=-1,o=0;for(let c=0;c<s.length;++c){const f=s[c];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=f.gpuType),i!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=f.count*e}const r=new t(o),a=new on(r,e,n);let l=0;for(let c=0;c<s.length;++c){const f=s[c];if(f.isInterleavedBufferAttribute){const d=l/e;for(let h=0,u=f.count;h<u;h++)for(let x=0;x<e;x++){const E=f.getComponent(h,x);a.setComponent(h+d,x,E)}}else r.set(f.array,l);l+=f.count*e}return i!==void 0&&(a.gpuType=i),a}function m3(s,t){const e={value:0};for(const i of s){const o=i===t;i.customProgramCacheKey=()=>o?"willow":"leaf",i.onBeforeCompile=r=>{r.uniforms.uWind=e,r.vertexShader=`uniform float uWind;
`+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      #ifdef USE_INSTANCING
      float phase = dot(instanceMatrix[3].xz,vec2(.31,.24));
      float tip = ${o?"1.-uv.y":"uv.y"};
      transformed.x+=tip*tip*(.019*sin(phase+uWind*1.7)+.008*sin(phase*.53+uWind*2.63+position.y*4.));
      #endif
    `)}}const n=new Qt("#edbdab");return(i,o)=>{e.value=i;for(const r of s)r.color.set(16777215).lerp(n,o)}}function g3(s,t,e,n){const{card:i,box:o,add:r,pole:a,blob:l,shade:c}=s,f="#c3bbad",d="#645a50",h="#35454d",u="#be875a",x=new je(1,1,1,48);for(const[v,m]of Mc){r(x,f,v,-.071,m,5.58,.28,5.58),r(x,"#e7d9bf",v,.074,m,5.24,.021,5.24);for(let R=-7;R<=7;R++){const P=R*$/11,S=v+Et(P)*5.32,T=m+Ct(P)*5.32;if(o(S,.63,T,.2,1.19,.2,f,P),o(S,1.25,T,.25,.14,.25,h,P),t(S,T,.29,.29,1.25),R!==7)for(const y of[.46,1.09]){const p=P+$/22;o(v+Et(p)*5.27,y,m+Ct(p)*5.27,1.57,.089,.091,h,p)}}}for(let v=0;v<81;v++)o(-169+(v-40)*.382,.005,158,.37,.156,9,v%4===0?"#ae7854":u);for(const[v,m,R,P]of[[-184,154,15,0],[-184,162,15,0],[-154,154,4,$/2],[-53.87,-20,20,$/2],[-47.86,-41,10,$/2],[-47.86,21,10,$/2]])for(let S=0;S<=R;S++){const T=v+2*S*Ct(P),y=m+2*S*Et(P),p=v<-100;if(o(T,.49,y,.24,1.07,.24,p?d:f),o(T,1.056,y,.31,.143,.31,p?h:"#e4ddcc"),t(T,y,.25,.25,1.12),S<R){for(let _ of[.42,.936])o(T+Ct(P),_,y+Et(P),2.02,.114,.125,p?d:f,-P);o(T+Ct(P),.024,y+Et(P),2.03,.17,.38,p?d:f,-P)}}const E=new Be({side:Je,alphaTest:.5,map:xe(192,160,v=>{for(let m=0;m<88;m++){const R=ht()*144+24,P=ht()*105+34,S=ht()*68-34;v.fillStyle=ge(["#468359","#7baa42","#a2cf4d","#c4dd75","#488855"]),v.beginPath(),v.moveTo(R,160),v.quadraticCurveTo(R,166-P,R+S,161-P),v.quadraticCurveTo(R+7,176-P,R+6,160),v.fill()}})});for(let[v,m,R,P,S]of[[-158,190,-92,193,40],[-80,191,-15,188,40],[38,176,105,178,39],[-39,41,-32,76,27],[91,112,151,138,49],[26,95,48,103,14],[49,103,84,98,17],[-52,-16,-56,25,22]])for(let T=0;T<S;T++){const y=(T+ht())/S,p=v+y*(R-v)+ht()*1.7-.85,_=m+y*(P-m)+ht()*1.7-.85;if(!(qr(p,_)||Bo(p,_,2)||Qe(p,_,.5))){for(let g of[0,1.26,2.17])i(p,.473,_,2.11,1.13,E,g);if(T%4===2)for(let g=0;g<5;g++){const b=new ut(p+ht()-.5,ht()*.57+.89,_+ht()-.5);a(new ut(b.x,.02,b.z),b,.018,"#638034"),l(b.x,b.y,b.z,.048,.215,.047,"#95613c")}gn(p,_)||(c(p,_,2.63,1.92),T%4===0&&e(p,.72,_,1.91,1.34,T%3))}}for(const v of Js.slice(1))for(let m=0;m<v.length;m++){const[R,P]=v[m],[S,T]=v[(m+1)%v.length],y=Math.ceil(Math.hypot(S-R,T-P)/1.33);for(let p=0;p<y;p++){const _=R+(S-R)*p/y,g=P+(T-P)*p/y;if(Qe(_,g,1)||Math.cos(p*.23+m)>.61||_>420||_<-615||g>750||g<-855||[[-1,0],[1,0],[0,1],[0,-1]].every(([D,O])=>gn(_+D,g+O)))continue;const b=(1+Math.sin(_*5.3+g*2.46))*.5;for(let D of[b,1.57+b])i(_,.48+b*.19,g,2.63,1.43+b*.63,E,D);p%3===0&&l(_+.42,.08,g,.83,.31+.4*b,.67,"#9a9d87",b*3),p%6===1&&e(_,.62,g,1.91,1.43,m%3)}}for(const[v,m,R,P]of[[-20,25,-19,87],[17,174,27,198],[27,198,27,313]]){const S=Math.hypot(R-v,P-m),T=Math.atan2(R-v,P-m);o((R+v)/2,.052,(P+m)/2,8.88,.048,S,"#788890",T);for(let y of[-1,1])o((R+v)/2+y*4.18*Ct(T),.08,(P+m)/2-y*4.18*Et(T),.12,.006,S,"#f2ebd1",T);for(let y=1.1;y<S-1.1;y+=5.1)Math.abs(m+y-83)<3||Math.abs(m+y-205)<3||o(v+y*Et(T),.08,m+y*Ct(T),.122,.008,2.22,"#f4df9b",T)}for(let v of[-1,1])for(let m=0;m<9;m++){const R=-19+v*8.27,P=44+m*4.74;Qe(R,P,.56)||gn(R,P)||(i(R,.72,P,5,1.68,n[1],$/2),e(R-v*.69,.59,P,3.16,1.24,m%3))}for(let[v,m,R]of[[-19,83,7],[27,205,7],[160,319,9],[163,-72,7]])for(let P=0;P<R;P++){let S=v===27||v===-19;o(v+(S?1:0)*(P-(R-1)/2)*1.22,.084,m+(S?0:1)*(P-(R-1)/2)*1.22,S?.58:4.5,.012,S?3.3:.54,"#fff9e8")}return E}function v3(s,t,e){const{box:n,pole:i,blob:o,card:r}=t,a="#96a1a7",l="#f3ecdc",c="#d4d2c6",f="#64737e",d=[[103.5,10.6,3.06],[130.5,14.2,5.03],[157.5,10.6,3.06]],h=[],u=[],x=[];function E(p,_,g,b,D){const[O,I,U]=p,L=Math.abs(b[0]-O)>8||Math.abs(_[0]-O)>8;for(const M of[p,_,g,p,g,b])h.push(...M),u.push((L?M[0]:M[2])*.33,(L?M[2]:M[1])*.33),x.push(D,D,D)}const v=p=>{for(const[_,g,b]of d){const D=(p-_)/g;if(Math.abs(D)<=1)return b*Math.sqrt(1-D*D)}return-.44},m=(p,_,g)=>[Pn(p)+_,g,p],R=ql.halfWidth;for(let p=0;p<348;p++){const _=ql.start+p*.25,g=_+.25;for(let b of[-1,1]){const D=(R-.17)*b;E(m(_,D,v(_)),m(g,D,v(g)),m(g,D,Cn(g)),m(_,D,Cn(_)),.94)}E(m(_,-R+.17,v(_)),m(_,R-.17,v(_)),m(g,R-.17,v(g)),m(g,-R+.17,v(g)),.6),E(m(_,-R,Cn(_)+.058),m(g,-R,Cn(g)+.058),m(g,R,Cn(g)+.058),m(_,R,Cn(_)+.058),1.45)}const P=new ke;for(const[p,_,g]of[["position",h,3],["uv",u,2],["color",x,3]])P.setAttribute(p,new ae(_,g));P.computeVertexNormals();const S=Hi("brick");Fe(s,P,new ze({map:S,side:Je,vertexColors:!0}),0,0,0);const T=he("曲 水 桥",960,242,"#364c4b","#ece6d9","KaiTi,STKaiti,serif");function y(p,_,g,b,D,O,I){const U=new ut(...m(p,g,Cn(p)+b)),L=new ut(...m(_,g,Cn(_)+b)),M=L.clone().sub(U),w=U.lerp(L,.5);n(w.x,w.y,w.z,D,O,M.length()+.035,I,Math.atan2(M.x,M.z),-Math.asin(M.y/M.length()))}for(const p of[-1,1]){for(const[D,O,I]of d)for(let U=0;U<47;U++){const L=$*(U+.5)/47,M=D-O*Ct(L),w=I*Et(L),A=O*Et(L),C=A*(3+66*(M-87)/87)/87,F=I*Ct(L),B=Math.hypot(C,F,A);n(Pn(M)+p*(R-.13),w+.205,M,.31,.38,B*$/47*.976,U%3?a:"#c5c3b6",Math.atan2(C,A),-Math.asin(F/B))}for(let D=0;D<40;D++){const O=87+D*87/40,I=O+87/40,U=p*(R-.29);y(O,I,p*R,-.087,.48,.27,c),y(O,I,U,.246,.48,.28,a),y(O,I,U,1.25,.26,.19,l),y(O,I,U,.59,.205,.11,c),y(O,I,p*(R-1.77),.072,.11,.019,"#ece8d0");for(let M=1;M<=3;M++){const w=O+(I-O)*M/4;n(Pn(w)+U,Cn(w)+.806,w,.13,.85,.127,l)}const L=Pn((O+I)/2)+U;e(L,(O+I)/2,Math.abs(Pn(I)-Pn(O))+.25,I-O,Cn((O+I)/2)+1.6)}for(let D=0;D<=40;D++){const O=87+D*87/40,I=Pn(O)+p*(R-.29),U=Cn(O),L=Math.atan((3+66*D/40)/87);n(I,U+.875,O,.381,1.53,.389,c,L);for(let M of[.33,1.41,1.62])n(I,U+M,O,.462,.113,.47,l,L);if(o(I,U+1.787,O,.156,.179,.156,c),D%10===0){i(new ut(I,U+1.64,O),new ut(I,U+4.86,O),.068,f),i(new ut(I,U+1.64,O),new ut(I,U+2.32,O),.11,a);for(let M of[-1,1])i(new ut(I,U+4.3,O),new ut(I,U+4.78,O+.57*M),.049,f),o(I,U+4.92,O+.57*M,.173,.243,.173,"#fff3bd"),o(I,U+5.11,O+.57*M,.281,.064,.281,f)}}const _=130.5,g=Pn(_)+p*(R-.29),b=Math.atan(36/87);n(g,7.57,_,.53,1.25,4.5,c,b),n(g,8.21,_,.66,.163,4.71,l,b);for(const D of[-1,1])r(g+.28*D*Ct(b),7.57,_-.28*D*Et(b),3.69,.98,T,b+D*$/2)}}function x3(s,t,e,n,i,o){const{box:r,card:a,shade:l,pole:c,add:f,blob:d}=s,h=Qo(),u="#fff1d7",x="#d4c4aa",E="#495963",v="#a6afb3",m="#286466",R=new ze({map:xe(128,256,p=>{p.fillStyle="#4a6071",p.fillRect(0,0,128,256);for(let _=0;_<26;_++)p.fillStyle="#bbbfbe",p.fillRect(0,_*10,128,4)})});function P(p,_,g,b,D,O,I=0){const L=D*3.91,M=O===1?"#ede3cf":"#efe4d9",w=O===1?"#baa283":"#9c8175";if(r(p,I+L/2,_,g,L,b,M),r(p,I+.36,_,g+.21,.71,b+.23,w),r(p,I+L,_,g+.94,.31,b+.86,E),r(p,I+L+.25,_,g+.55,.23,b+.5,u),r(p,I+L+.42,_,g-.56,.18,b-.56,"#8b9497"),!I)t(p,_,g,b,L);else{t(p,_,g,b,L+I,I);for(let A of[-1,1])for(let C of[-1,1]){const F=p+A*(g/2-1.09),B=_+C*(b/2-1.09);r(F,I*.5,B,.91,I,.91,u),r(F,.456,B,1.23,.91,1.23,x),t(F,B,.93,.93,I)}}l(p,_,g+12,b+11,.096);for(let A=0;A<4;A++){const C=A*$/2,F=Ct(C),B=-Et(C),N=A%2?b:g,X=A%2?g:b,Y=p-B*X/2,j=_+F*X/2,H=(_t,mt,G,ot,et,rt,at)=>r(Y+F*_t-B*G,mt+I,j+B*_t+F*G,ot,et,rt,at,C),q=(_t,mt,G,ot,et,rt)=>a(Y+F*_t-B*G,I+mt,j+B*_t+F*G,ot,et,rt,C),Z=Math.max(2,Math.round(N/4.1)),tt=(N-.64)/Z,it=N<23&&!I;H(0,L-.27,.1,N,.16,.52,w),H(0,L+.41,.06,N,.53,.36,u);for(let _t=0;_t<D;_t++){let mt=_t*3.91+2.03;H(0,mt-1.42,.165,N,.22,.62,x),H(0,mt+1.27,.168,N,.16,.64,u);for(let G=0;G<Z;G++){let ot=(G+.5-Z/2)*tt;const et=it&&(G===0||G===Z-1);q(ot,mt,.075,tt-(et?1.68:.43),2.52,et?R:h[(_t+G+O)%6===0?1:0]),et||H(ot,mt-1.22,.093,tt-.29,.13,.46,E)}}for(let _t=0;_t<=Z;_t++){const mt=_t%3===0||_t===Z;H((_t-Z/2)*tt,L/2,.2,mt?.57:.235,L-.22,mt?1:.48,mt?M:u)}if(!I&&N>30)for(let _t of[-1,1]){const mt=_t*(N*.5-tt*1.51);H(mt,L*.52,.63,tt*.95,L*1.04,1.22,x);for(let G=0;G<D;G++)q(mt,2.18+G*3.91,1.314,tt*.74,2.88,h[1]),H(mt,.62+G*3.91,1.28,tt*.91,.128,.43,E);H(mt,L+.97,.62,tt+1.05,.33,2.55,u)}}if(g>32&&!I)for(let A=-1;A<=1;A++){let C=p+A*g*.322;r(C,L+1.03,_,4.24,1.3,3.5,v),r(C,L+1.79,_,4.56,.29,3.8,u);for(let F of[-1,1])a(C,L+1.04,_+F*1.761,3.7,.96,R,F===1?0:$)}}for(const p of mu)P(...p);const S=[null,"①","②"].map(p=>p&&he(p,320,320,"#694934","","Arial, sans-serif"));for(const[p,_,g,b,D,O]of[[96,-94,21,20,-1,1],[237,-94,21,20,1,1],[97,-139,20,20,-1,1],[39,193,18,16,-1,2],[43,229,24,20,-1,2],[48,280,19,20,-1,2],[247,229,24,20,1,2],[247,280,19,20,1,2]]){r(p,b*.51,_,5.18,b*1.02,g+.52,u),r(p+D*2.65,b*.5,_,.23,b,g*.38,"#ded1b8"),a(p+D*2.8,b-3.33,_,4.55,4.55,S[O],D*$/2);for(let U=0;U<4;U++)for(let L of[-1,1])a(p+D*2.61,2+U*3.62,_+L*g*.34,1.3,2.37,h[1],D*$/2);r(p,b+.55,_,5.65,.33,g+1.06,x),t(p,_,5.18,g+.53,b);const I=p-D*6.3;for(let U of[-1,1]){r(I+U*2.52,b+1.92,_,.51,4.1,g-.4,u),r(I+U*2.52,b+5.46,_,.61,.88,g,x);for(let L=-2;L<=2;L++)r(I+U*2.52,b+4.36,_+L*(g-.88)/4,.44,2.37,.46,u)}r(I,b+3.96,_,6.27,.33,g+.08,E),r(I,b+6,_,6.22,.24,g+.21,u);for(let U of[-1,1])r(I,b+1.79,_+U*(g/2-.41),4.96,3.66,.49,x)}function T(p,_,g,b){const D=g===1?0:$,O=b===1?"第一教学楼":"第二教学楼",I=b===1?20.3:21.7;for(let U of[-1,1]){const L=p+U*I/2;r(L,13,_,2.34,26,4.4,u),r(L,13,_+g*2.24,.99,24,.16,x),r(L,.64,_,2.53,1.28,4.84,E),t(L,_,2.34,4.4,26);for(let M=0;M<6;M++)r(L,3.5+M*3.85,_+g*2.36,1.06,.092,.18,E);for(let M=0;M<3;M++){const w=L+U*(2.38+M*1.29);r(w,10,_-g*1.03,.27,20,.41,x)}}r(p,25.59,_,I+3.2,1.57,4.86,u),r(p,26.43,_,I+3.64,.2,5.12,E),r(p,13.89,_-g*1.1,I-1.17,16.51,1.02,E);for(let U=-3;U<=3;U++){let L=p+U*2.62;for(let M=0;M<4;M++)a(L,8+M*3.8,_-g*.53,2.51,3.66,h[2],D);r(L+1.29,13.97,_-g*.41,.116,15.63,.29,v)}r(p,6.03,_+g*.86,I+1,.64,6.16,E),r(p,6.44,_+g*.86,I+1.27,.18,6.35,u),r(p,7.82,_+g*.12,12.96,2.36,.55,m),a(p,7.83,_+g*.43,11.98,2.23,he(O,1152,202,"#ffedb9","","STXingkai,KaiTi,serif"),D);for(let U=-3;U<=3;U++)r(p+U*2.58,5.68,_+2*g,1.38,.132,.49,"#fff1c5");if(b===2){for(let U=-4;U<=4;U++)r(p+U*2.06,16.94,_+g*.116,.23,14.56,.57,u),r(p+U*2.06,24.17,_+g*.49,.23,.21,2.32,E);r(p,24.34,_+g*.76,I,.3,2.54,x)}else for(let U=0;U<4;U++)r(p,10.1+U*3.76,_+g*.18,I-.89,.23,1.21,u);for(let U of[-1,1]){for(let w=0;w<6;w++)r(p+U*7.83,5.61,_-g*(w*2.71+2.7),.3,.13,1.91,"#fff5cf");const L=p+U*13.4,M=_+g*9.42;if(r(L,.285,M,5.9,.58,4.18,x),t(L,M,5.9,4.18,.58),r(L,.7,M,5.54,.29,3.75,"#508943"),g===1)for(let w=0;w<3;w++)a(L,1.51,M,4.45,2.42,o[b===2?1:2],w*$/3);for(let w=-1;w<=1;w++)i(L+w*1.71,1.03,M+g*1.33,1.99,1.25,b===2?1:2),a(L+w*1.71,1.06,M,2.8,1.34,o[0])}t(p,_,I,4.2,26,5.58)}T(163.5,-86,1,1),T(160,291,1,2),T(139.5,214,-1,2);for(let[p,_,g,b]of[[125,-129,1,1],[216,-83,1,1],[102,217,-1,2],[207,289.5,1,2],[62,217,-1,2],[58,202,1,2]]){const D=g===1?0:$;r(p,2.37,_,9,4.74,1.26,E),r(p,4.49,_+g*1.28,10,.31,4.24,u),r(p,4.73,_+g*1.22,10.3,.19,4.5,E);for(let O of[-1,1])r(p+4.2*O,2.14,_+g*2.78,.38,4.3,.53,v),t(p+4.2*O,_+g*2.78,.39,.52,4.55);for(let O=-2;O<=2;O++)a(p+O*1.6,1.67,_+g*.66,1.51,3.2,h[1],D),r(p+O*1.6,1.32,_+g*.69,1.54,.115,.055,x);a(p,3.82,_+g*.68,6.46,.782,he(b===1?"第一教学楼":"第二教学楼",720,90,"#fff4ce",m),D),t(p,_,9,1.32,4.77)}e(163,-83,34,21,0),e(159,303,61,25,0),e(140,206,42,21,0),e(92,230,4,102,0);for(const[p,_,g,b]of[[140,-110,19,7],[124,-124,23,5],[181,-126,15,5],[103,247,55,8],[110,265,43,6],[170,247,17,8],[208,247,27,8],[209,265,28,7],[191,202,47,6],[116,300,39,5],[212,300,46,5]]){r(p,.147,_,g,.27,b,x),r(p,.294,_,g-.43,.081,b-.45,"#78b750");for(let D=0;D<g/7;D++){const O=p-g/2+3.47+6.67*D;if(O>p+g/2-1.5)break;n(O,_,D%3===0?2:0,1.14);for(let I=0;I<3;I++)a(O,.717,_,4.1,1.81,o[1],I*$/3);i(O,.63,_+b/2-.35,3.1,1.08,D%3)}}for(const[p,_,g]of[[135,-59,1],[190,-60,1],[130,-112,-1],[181,-114,-1],[147,307,1],[175,302,1],[162,201,-1],[127,251,1],[198,260,-1],[101,261,-1]]){for(let b of[-1,1])r(p+b*1.14,.28,_,.146,.59,.76,E),r(p+b*1.14,.738,_-g*.35,.145,.79,.119,E);for(let b=-2;b<=2;b++)r(p,.557,_+.139*b,2.96,.097,.119,"#ab6b3c");for(let b=0;b<3;b++)r(p,.749+.17*b,_-.374*g,2.96,.136,.125,"#bd8050");t(p,_,2.96,.81,1.16),l(p,_,4.7,1.6,.114)}const y=new Zo(.328,.032,6,18);for(let[p,_]of[[54,295],[91,295],[181,297],[207,-78],[109,209],[202,211]]){for(let g=0;g<11;g++){const b=p+g*1.26,D=ge(["#db853e","#60abc3","#335165","#3a8269"]);for(let O of[-1,1])f(y,E,b,.394,_+O*.54,1,1,1,$/2),c(new ut(b,.39,_+O*.54),new ut(b,.76,_+O*.33),.029,D),c(new ut(b,.39,_+O*.54),new ut(b,.36,_),.029,E);r(b,.77,_,.059,.061,.78,D),r(b,.92,_-.3,.176,.098,.24,E),c(new ut(b,.76,_+.323),new ut(b,1.106,_+.43),.032,v),r(b,1.12,_+.43,.522,.073,.094,E)}t(p+6.3,_,13.36,1.88,1.14)}}function _3(s,t,e,n){const{box:i,blob:o,card:r,pole:a,shade:l,add:c}=s,f="#43515a",d="#e6d6bc",h="#fff9e7",u="#126256",x=(D,O)=>new Be({map:xe(864,548,(I,U,L)=>{I.fillStyle=u,I.fillRect(0,0,U,L),I.fillStyle="#f8cc7c",I.fillRect(0,0,13,L),I.font="bold 53px Microsoft YaHei,sans-serif",I.fillText(O,46,70),I.font="23px Arial",I.fillText("JIANGNAN UNIVERSITY",505,64);for(const[M,[w,A]]of D.entries()){const C=106+M*144;I.fillStyle="#e8fffbab",I.fillRect(42,C,778,2),I.fillStyle=h,I.font="bold 65px Microsoft YaHei,sans-serif",I.fillText(w,51,C+96,615),I.font="bold 82px Arial",I.fillText(A,684,C+97)}})}),E=x([["东门","↑"],["文浩科学馆","←"],["行政楼","→"]],"蠡湖校区");function v(D,O,I,U){i(D,.24,O,.67,.45,2.65,d);for(const L of[-1,1])i(D,1.47,O+L*.93,.129,2.76,.13,f);i(D,2.17,O,.16,1.48,2.34,f),i(D,2.946,O,.26,.08,2.47,"#be9f66"),r(D+.086,2.17,O,2.29,1.44,x(U,I),$/2),r(D-.086,2.17,O,2.29,1.44,E,-$/2),l(D,O,3.6,5,.085),t(D,O,.6,2.57,2.97)}v(414,-14,"东门",[["公益图书馆","↑"],["文浩科学馆","→"],["行政楼","←"]]),v(277,12,"江南大道",[["百年九鼎","↑"],["公益图书馆","↑"],["第一教学楼","→"]]),v(220,-8.05,"馆前广场",[["公益图书馆","↑"],["第一教学楼","→"],["湖畔花园","←"]]),v(95,22,"公益图书馆",[["图书馆东入口","↑"],["小蠡湖","↖"],["曲水桥","↖"]]);const m=he("人 行 通 道",700,160,h,u),R=he("江南大学  ·  东门",1024,160,"#fffddd","#235358","KaiTi,serif"),P=he("↑",128,152,"#daffdd","#078571"),S=new ke,T=[],y=[];function p(D,O){T.push(...D),y.push(...new Qt(O).toArray())}for(let D=0;D<30;D++){const O=D*2.39996,I=.56+.62*D/30,U=(M,w=0)=>[Ct(O)*M*I+Et(O)*w,M*(1.42-(.37+.64*D/30)*M),Et(O)*M*I-Ct(O)*w],L=["#3c8033","#779c27","#286037","#88b536"][D%4];for(let M=1;M<16;M++){const w=M/16;for(let A of[-1,1])p(U(w),L),p(U(w+.09),L),p(U(w+.16,.152*A*Et($*w)),D%2?"#98c850":"#5b9b30")}}S.setAttribute("position",new ae(T,3)),S.setAttribute("color",new ae(y,3)),S.computeVertexNormals();const _=new Be({vertexColors:!0,side:Je}),g=new ze({map:xe(128,256,(D,O,I)=>{D.fillStyle="#666875",D.fillRect(0,0,O,I),D.fillStyle="#2d3940";for(let U=0;U<12;U++)for(let L of[10,69])D.fillRect(L,8+20*U,49,13)})}),b=new Be({map:xe(288,688,(D,O,I)=>{D.fillStyle="#166859",D.fillRect(0,0,O,I),D.fillStyle="#e9bf6a",D.fillRect(0,0,O,18),D.fillStyle="#fef8df",D.textAlign="center",D.font="bold 135px KaiTi,serif",Array.from("江南大道").forEach((U,L)=>D.fillText(U,144,155+135*L)),D.font="28px Arial",D.fillText("JIANGNAN AVE",144,638)})});for(let D of[-1,1]){for(const I of[6.54,12.7,17.46])o(458,.61,I*D,.196,.45,.196,"#654333"),c(S,_,458,.74,I*D,1.12,1.12,1.12,D*I);const O=32.3*D;for(let I=-5;I<=5;I++)i(443.19,2.06,O+I*.734,.19,3.97,.074,"#88634a");i(443.52,3.62,O,.24,.81,7.95,d),r(443.66,3.59,O,4.83,.71,R,$/2);for(let I=0;I<4;I++){const U=D*(16.9+I*3.31);if(i(433.47,.56,U,.18,.77,.49,"#d1d1ca"),i(433.57,.74,U,.05,.106,.477,"#52ceb4"),r(433.61,.51,U,.245,.282,P,$/2),i(432.5,.472,U,.82,.068,.486,"#90afba"),I!==3)for(let L=0;L<8;L++)i(435.43,.065,U+D*(.49+L*.334),2.91,.012,.181,h)}i(433,2.21,27.34*D,.15,4.42,.151,f),i(433,4.03,25.35*D,.22,.77,4.07,d),r(433.12,4.03,25.35*D,3.84,.685,m,$/2),t(433,27.34*D,.2,.2,4.42);for(let I of[395,354,307,284])i(I,4.82,D*14.31,.109,.08,1.36,f),r(I,4.09,D*14.23,.603,1.42,b,$/2),r(I-.015,4.09,D*14.23,.603,1.42,b,-$/2);for(let I=282;I<=397;I+=11)r(I,.065,25.54*D,.49,.76,g,0,-$/2),!(I>332&&I<344)&&(i(I,.191,D*15.2,.63,.13,.43,f),i(I,.268,D*15.2,.52,.04,.35,"#fff3bc"));for(let I=0;I<15;I++){const U=102+8.4*I,L=19.34*D;for(let M=0;M<3;M++){const w=M*ti/3;a(new ut(U+Ct(w)*1.31,.08,L+Et(w)*1.31),new ut(U,2.43,L),.061,"#86613f")}a(new ut(U,2.15,L),new ut(U,2.32,L),.325,"#535e4a"),I%3===0&&r(U,.089,17.26*D,.65,.92,g,0,-$/2)}for(const I of[116,155.53,195.06]){for(let U=0;U<16;U++){const L=I-14.96+U*1.99;for(let M of[2.43,8.31])M===2.43&&Math.abs(L-155.5)<5||r(L,.57,M*D,2.19,.771,n[M>6?1:0],$/2)}for(let U=0;U<4;U++){const L=I-11.77+U*7.81;for(let M=0;M<3;M++)r(L,.87,D*6.35,2.08,1.54,e[1],M*$/3)}}for(let I=0;I<7;I++){const U=101.3+I*19;i(U,.34,1.93*D,.46,.52,.41,f),i(U,.646,1.93*D,.45,.15,.399,h),i(U,.745,1.93*D,.54,.08,.51,"#505e65"),t(U,D*1.93,.46,.42,.78)}for(let I=0;I<9;I++){const U=D*(1.55+3.1*I);i(86,.072,U,16,.012,.085,"#abada8"),I>1&&i(85,.079,U,.32,.012,.32,"#777d7c",$/4)}for(let I of[79,90.8,94])i(I,.073,D*14,.18,.013,28,"#a39b8c");for(let I of[98,136,174.5,215])i(I,.097,D*6.2,.28,.028,6.6,"#b09f85");for(let I of[99,142,211,252,316,379]){let U=D*(I<270?24.6:28.9);i(I,.58,U,.78,1.08,1.66,f);for(let L of[-1,1])i(I,.47,U+L*.4,.82,.73,.67,L===1?"#468990":"#4f7465"),i(I,.956,U+L*.4,.82,.18,.56,"#192b34");i(I,1.18,U,.93,.1,1.83,d),t(I,U,.8,1.66,1.24)}}}function y3(s,t,e,n,i,o,r){const{add:a,box:l,card:c,blob:f,shade:d,pole:h}=t,u=xc.stone,x="#e9d8c3",E="#667985",v="#a4b1b0",m=new je(1,1,1,104);a(m,"#d4cfba",u,.067,0,16.67,.146,16.67);const R=Hi("brick");R.repeat.set(8,8),a(m,new ze({map:R,color:"#d9dfdf"}),u,.087,0,16.38,.129,16.38);for(let L of[12.4,15.77])a(new Yo(L-.14,L,112),"#8a928e",u,.158,0,1,1,1,0,-$/2);d(u,0,21,26,.165),a(m,"#689142",u,.25,0,4.6,.47,10.68);const P=new uc(1,1);for(let L=0;L<74;L++){const M=ti*L/74,w=u+4.68*Ct(M),A=10.62*Et(M);a(P,ge(["#946451","#a97353","#775346","#b1755d","#ca986c"]),w,.35,A,.51+ht()*.18,.37+ht()*.1,.61,ht()*$,.1,ht()*.2),L%2===0&&e(w,A,1,1,.66)}e(u,0,7.78,17.95,.85);for(let L=0;L<28;L++){let M=L*ti/28;const w=u+3.47*Ct(M),A=8.92*Et(M);for(let C=0;C<3;C++)c(w,.84,A,2.7,1.32,r[1],C*$/3);(L<14||L>19)&&i(w,.89,A,1.86,.88,Math.abs(A)>5?0:L%2)}for(let L of[-1,1])for(let M=0;M<4;M++){let w=u-1.32+M*.46,A=L*(6.3+ht());for(let C=0;C<3;C++)c(w,L===1?1.63:2.11,A,4.89,L===1?3.3:4.56,r[M%2],C*1.03)}const S=[[-5.18,.1],[-5.55,.77],[-5.42,1.7],[-4.92,2.49],[-4.63,2.72],[-4.31,3.33],[-3.22,3.46],[-2.77,3.28],[-1.09,3.38],[-.32,3.23],[1.37,3.44],[1.96,3.29],[3.81,3.48],[4.36,3.33],[4.68,2.86],[4.82,2.22],[5.62,.77],[5.7,.48],[5.14,.11],[3.9,.02],[1.88,.1],[-1.4,.05],[-3.3,.13]];let T=[[-1.34,.8],[-.81,.985],[.42,1],[.93,.965],[1.23,.899],[1.28,.77]],y=[],p=[],_=[];const g=T.map(([L,M],w)=>S.map(([A,C])=>[L+(w>=4?0:.22*(ht()-.5)),1.76+(C-1.76)*M+(w===5?0:.138*(ht()-.5)),-A*M]));function b(L,M,w,A){for(let C of[L,M,w])y.push(...C),p.push((-C[2]+.4*C[0])/3.7,(C[1]+.12*C[0])/3.7),_.push(A,A,A)}for(let L=0;L<S.length;L++){const M=(L+1)%S.length;for(let w=0;w<T.length-1;w++){let A=g[w],C=g[w+1],F=w===4?.96:.7+ht()*.27;b(A[L],A[M],C[M],F),b(A[L],C[M],C[L],F*.974)}b(g[5][L],g[5][M],[1.28,1.7,0],1),b(g[0][L],g[0][M],[-1.41,1.7,0],.89)}let D=new ke;for(let[L,M,w]of[["position",y,3],["uv",p,2],["color",_,3]])D.setAttribute(L,new ae(M,w));D.computeVertexNormals();const O=Hi("rock"),I=O.image.getContext("2d");for(let L=0;L<420;L++){let M=ht()*512,w=ht()*512;I.strokeStyle=ge(["#fffae527","#6f482b17","#9d69331f"]),I.lineWidth=ht()*3.9,I.beginPath(),I.moveTo(M,w);for(let A=0;A<12;A++)M+=ht()*8-3,w+=ht()*7,I.lineTo(M,w);I.stroke()}Fe(s,D,new ze({map:O,vertexColors:!0,side:Je}),u,.49,0),e(u,0,2.76,10.66,3.98);const U=xe(2048,560,(L,M,w)=>{L.font="500 465px STXingkai,华文行楷,KaiTi,STKaiti,serif",L.textAlign="center",L.textBaseline="middle";for(let[A,C]of[..."江南大学"].entries())L.save(),L.translate([269,791,1256,1767][A],[300,291,319,290][A]),L.rotate([-.06,-.08,.027,-.11][A]),L.transform(.953,0,-.116,[.93,1,.81,.99][A],0,0),L.fillStyle="#fff1bb",L.fillText(C,4,7),L.fillStyle="#37293a",L.fillText(C,0,0),L.fillStyle="#162037",L.fillText(C,1,-4),L.restore()});c(u+1.296,2.256,0,8.02,2.19,new Be({map:U,transparent:!0,depthWrite:!1}),$/2);for(let L=0;L<22;L++){let M=(L+.5)*ti/22,w=u+15.49*Ct(M),A=15.49*Et(M);Math.abs(Ct(M))<.29||(l(w,.39,A,.39,.47,.39,"#dedaca",-M),l(w,.518,A,.417,.128,.416,E,-M),l(w,.62,A,.49,.125,.49,x,-M),d(w,A,1.29,1.29,.166),e(w,A,.41,.41,.622))}for(let L of[-1,1]){for(let M=0;M<16;M++){const w=(M-7)*.065,A=457+.99*Ct(w),C=L*(6.4+M*.77);f(A,.27,C,1.93,.3,.8,"#569242"),i(A-.94,.62,C,2.54,1.01,M%4===0?2:0)}for(let M=0;M<14;M++){let w=L*(1.07+M*.55),A=436+3.71*Math.sqrt(1-w*w/95);i(A,.859,w,1.3,.905,M<6?1:0)}for(let M=0;M<4;M++){let w=L*(26.24+M*2.86);n(448+M*2.8,w,M%2===0?0:2,1.48)}}for(let L=-8;L<=8;L++){let M=L*1.26;i(462,.64,M,1.88,1.11,Math.abs(L)<3?2:0),i(462.61,.65,M,1.66,.89,Math.abs(L)<3?0:1)}l(462,.19,0,3.24,.37,22.82,"#619e35"),l(463.54,.133,0,.26,.26,23,x);for(let L of[-1,1]){let M=L*32.3;l(435,1.94,M,15,3.86,7.6,x),e(435,M,15,7.6,4),l(435,2.17,M,15.23,1.72,7.72,E);for(let w=-2;w<=2;w++)c(435+2.9*w,2.16,M-L*3.88,2.78,1.55,o[1],L>0?$:0);for(let w=-1;w<=1;w++)c(442.65,2.16,M+2.4*w,2.24,1.55,o[0],$/2);l(435,4.03,M,18,.68,9.72,E),l(435,4.45,M,18.41,.19,10.13,x),l(437,5.75,M,10,.58,9.54,x);for(let w of[-1,1])l(441.67,3,M+w*4.52,.66,6,.62,x),e(441.67,M+w*4.52,.66,.62,6);l(435,5.74,M+L*11,3.23,.6,14,x),l(435,2.8,M+L*17.5,3.3,5.67,.56,x),l(435,.95,M+L*14,1.2,1.9,20,E),c(442.71,3.43,M,3.3,.61,he("江南大学   东门",880,132,"#294738"),$/2);for(let w=0;w<4;w++){let A=L*(16.9+w*3.31);l(432,.48,A,2.9,.96,.46,E),l(432,1,A,2.94,.09,.49,v),l(433.08,1.34,A,.15,.65,.24,E),l(433.2,1.65,A,.086,.32,.31,"#195c68"),l(433.25,1.69,A,.039,.12,.208,"#81f5b0"),e(432,A,2.9,.49,1.15)}for(let w of[0,1]){const A=421+24*w,C=L*26.4;h(new ut(A,0,C),new ut(A,5.91,C),.087,E),l(A,5.15,C,1.34,.098,.15,E);for(let F of[-1,1])l(A+F*.54,5.31,C,.52,.2,.23,x,0,0,-.2)}for(let w=0;w<21;w++){let A=419+w*1.97,C=L*29.19;if(!(A>425&&A<445)){l(A,.49,C,.082,.97,.09,v),l(A,.92,C,1.98,.087,.09,x);for(let F=0;F<5;F++)l(A-.77+.38*F,.55,C,.04,.67,.039,x)}}for(let w=0;w<9;w++)n(404+w*7.2,L*(40+ht()*5),w%3===0?2:1,1.52);for(let w=0;w<7;w++){for(let A=0;A<3;A++)c(415,.74,L*(1+w*2.1),3.3,1.62,r[1],A*$/3);i(415.8,.83,L*(1+w*2.05),2.92,1.12,w%3)}}}function M3(s,t,e){const{box:n,pole:i,add:o,blob:r,card:a,shade:l}=t,c=xc.ding,f="#352e29",d="#454d43",h="#a28356",u="#884839",x="#a46752",E=(S,T,y,p)=>n(c,S,0,T,y,T,p);e(c,0,14.64,14.64,1.89),e(c,0,3.5,3.5,4.98),l(c,0,23,23,.089),E(.23,15.75,.36,"#d3c3a9"),E(.52,14.7,.59,u),E(.815,14.86,.078,x);const v=new Gn({uniforms:{clock:{value:0}},vertexShader:`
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
      }`});E(.867,14.24,.048,v),E(1.11,10.3,.64,u),E(1.44,10.42,.09,x),E(1.496,9.87,.028,v),E(1.71,2.74,.46,u),E(1.96,2.92,.11,x);const m=xe(1536,650,(S,T,y)=>{S.fillStyle="#373b2e",S.fillRect(0,0,T,y);for(let p of[-1,1]){S.save(),S.translate(T/2,0),S.scale(p,1);for(let _=0;_<10;_++){let g=_*74+4;for(let b of[22,541])S.lineJoin="round",S.strokeStyle="#847858",S.lineWidth=9,S.beginPath(),S.moveTo(g,b),S.lineTo(g+58,b),S.lineTo(g+58,b+69),S.lineTo(g+15,b+69),S.lineTo(g+15,b+19),S.lineTo(g+39,b+19),S.lineTo(g+39,b+54),S.stroke()}for(let _ of[0,1,2])S.strokeStyle=["#1a211b","#847555","#575a44"][_],S.lineWidth=[38,24,15][_],S.stroke(new Path2D("M30 479 V192 H102 V412 H228 V350 H166 V266 H288 L338 323 H463 L482 295 H627 V375 H546 V419 H698 V246 H500 L434 171 H227 V205 H397 L445 255 H306 M625 209 H536 V149 H692 M172 201 V126 H39 M111 479 H271 L339 389 H378 V485 H322 M424 392 V462 H484 L498 497 H698"));S.restore()}});for(let S of[-1,1]){a(c+S*1.065,3.745,0,2.34,.942,new ze({map:m}),S*$/2);for(let y of[-1,1]){let p=S*.737,_=c+y*.879;i(new ut(_,2,p),new ut(_,3.24,p),.176,f);for(let g of[2.09,2.27,2.89,3.12])r(_,g,p,.209,.07,.21,d)}const T=S*1.11;for(let y of[-1,1])n(c+y*.51,4.57,T,.139,.69,.176,d);n(c,4.88,T,1.15,.16,.186,f);for(let y=-3;y<4;y++){let p=c+y*.255;n(p,3.76,S*1.21,.107,.54,.069,d,0,0,y*.24)}for(let y of[-1,1]){let p=c+S*.96,_=y*.59;n(p,3.72,_,.092,.78,1.03,d);for(let g of[-1,1])n(p+S*.117,3.74,_+g*.54,.092,.92,.042,d);r(p+S*.13,3.71,_,.081,.07,.071,h)}}for(let S=0;S<4;S++){let T=S*$/2;for(let y=-5;y<=5;y++)n(c+Ct(T)*7.371+Et(T)*y*1.29,.55,Et(T)*7.371-Ct(T)*y*1.29,.079,.47,.018,"#674137",-T);for(let y=-4;y<=4;y++)n(c+Ct(T)*5.162+Et(T)*y*1.2,1.14,Et(T)*5.162-Ct(T)*y*1.2,.05,.6,.021,"#623e38",-T)}n(c,3.75,0,1.89,1.14,2.39,f);for(let S of[3.22,4.17,4.31])n(c,S,0,2.09,.128,2.65,d);a(c+7.46,.57,0,2.22,.47,he("百 年 九 鼎",720,137,"#403327","#d9c598","KaiTi,serif"),$/2);for(let S=0;S<4;S++){const T=S*$/2,y=Ct(T),p=Et(T);for(let _ of[-1,0,1]){const g=c+y*5.29-p*3.1*_,b=p*5.29+y*3.1*_;n(g,1.272,b,.22,.22,.32,d,-T),i(new ut(g,1.29,b),new ut(g+.253*y,1.29,b+.253*p),.092,h)}for(let _=-6;_<=6;_++)n(c+y*7.628-p*1.17*_,.432,p*7.628+y*1.17*_,.419,.058,1.142,"#c1aa91",-T)}const R=new lc(new Ln(1,6,5),new Be({color:"#d0faff",transparent:!0,opacity:.82,depthWrite:!1}),480);s.add(R),R.frustumCulled=!1;const P=new Xe;return(S,T,y)=>{if(v.uniforms.clock.value=S,R.visible=Math.hypot(T.x-c,T.z)<95,!!R.visible){R.count=y?480:240;for(let p=0;p<R.count;p++){let _=p%24*$/12,g=(p/R.count+S*1.65)%1,b=4.36-2.31*g;P.position.set(c+b*Ct(_),1.5+g*(1-g)*(3.76+.86*Et(S*2+_*4)),b*Et(_)),P.scale.set(.024,.045,.024),P.updateMatrix(),R.setMatrixAt(p,P.matrix)}R.instanceMatrix.needsUpdate=!0}}}function S3(s,t,e,n,i,o,r,a,l){const{add:c,box:f,card:d,blob:h,shade:u,pole:x}=t,E="#fff9ea",v="#edddc5",m="#465662",R="#365064",P="#7d8b90",S="#d6c8b1",T=Qo(),y=xe(256,256,M=>{M.fillStyle="#9097a1",M.fillRect(0,0,256,256);for(let w=0;w<33e3;w++)M.fillStyle=w%3?"#2838432a":"#fffcf541",M.fillRect(ht()*256,ht()*256,ht()*2.8,ht()*2.4)});y.wrapS=y.wrapT=Xs;const p=new ze({map:y});p.onBeforeCompile=M=>{M.vertexShader=`varying vec2 worldTile;
`+M.vertexShader.replace("#include <project_vertex>",`
 worldTile=(instanceMatrix*vec4(transformed,1.)).xz*.32;
 #include <project_vertex>`),M.fragmentShader=`varying vec2 worldTile;
`+M.fragmentShader.replace("#include <map_fragment>","diffuseColor *= texture2D(map,worldTile);")};for(let[M,...w]of _c)for(let A=1;A<w.length;A++){let[C,F]=w[A-1],[B,N]=w[A],X=Math.atan2(B-C,N-F),Y=Math.hypot(B-C,N-F);M<8?o((B+C)/2,(F+N)/2,M,Y+M*.55,X):f((C+B)/2,.022,(F+N)/2,M,.052,Y+1.65,p,X)}for(let M of[267,405]){const w=M===267?13:8;for(let A=-279;A<=210;A+=6)Math.abs(A)>30&&f(M,.054,A,.117,.008,3,E);for(let A of[-1,1]){for(let C=-4;C<=4;C++)f(M+C*(w-1)/9,.056,A*29,.56,.011,4.36,E),f(M+A*(w*.5+2.43),.056,A*21+C*.94,4.37,.011,.44,E);for(let C of[-1,1])f(M+C*(w*.5-.21),.061,A*72,.08,.012,79,E),o(M+C*(w*.5+1.63),A*75,2.64,84,0)}}o(83,-14,21,121,0),o(168,0,170,19.49,0),o(241.95,0,37.12,58,0),o(172,-75,170,10,0),o(337,0,14,13,0),o(344,-43,112,10,0),o(346,44,106,13,0),o(47,82,45,6,0),f(437,.017,0,59,.056,46,p),f(468,.016,0,11,.057,531,p);for(let M=-50;M<=50;M++)Math.abs(M)>21&&f(468,.048,M*5,.11,.011,2.49,E);for(let M=-108;M<=108;M+=5)Math.abs(M)>26&&f(468,.048,M,.11,.011,2.49,E);f(338,.078,0,6.48,.078,12.6,S);for(let M=0;M<3;M++)f(339,.135+M*.18,0,3.72-M*.39,.19,7.81-M*.38,v);e(339,0,3.8,7.81,.618);const _=[],g=xe(384,256,M=>{M.fillStyle="#e63328",M.fillRect(0,0,384,256);for(let[w,A,C]of[[63,65,37],[124,16,12],[149,49,12],[150,86,12],[122,116,12]]){M.fillStyle="#ffdf55",M.beginPath();for(let F=0;F<10;F++){let B=F*$/5-$/2,N=F%2?C*.4:C;M.lineTo(w+Ct(B)*N,A+Et(B)*N)}M.fill()}});for(let M=-1;M<=1;M++){let w=M*2.71,A=M?8.7:9.64;if(x(new ut(339,.5,w),new ut(339,A,w),.088,P),e(339,w,.2,.2,A),h(339,A,w,.154,.154,.154,"#e9c65b"),!M){const C=new ni(3.9,2.6,25,8),F=Fe(s,C,new ze({map:g,side:Je}),340.39,A-1.66,w-1.38);F.rotation.y=.78,_.push(F)}}for(let M of[-1,1]){for(let w=0;w<14;w++)f(294+w*7.8,.058,21*M,3.51,.012,.1,E);for(let w of[304,370])for(let A of[1,-1])f(w,.084,M*21+A*4.91,56,.18,.24,S),f(w,.083,M*21+A*4.73,56,.14,.077,E);for(let w=0;w<27;w++)f(99.4+w*4.74,.079,M*17.86,4.69,.15,.37,v);if(M===1)for(let w=0;w<5;w++)f(337.95+w*.08,.076,0,.043,.036,30.95,"#d2a65a")}function b(M,w,A=5.25){const C=(F,B=0,N=0)=>new ut(M+B,F,w+N);x(C(0),C(1.24),.245,m),x(C(1.1),C(A-.41),.122,E);for(let F=0;F<6;F++)x(C(.18+F*.18),C(.23+F*.18),.26,P);for(let F of[-1,1])for(let B of[-1,1])x(C(A-.9),C(A,F*.4,B*.4),.041,R);h(M,A-.34,w,.25,.31,.25,"#fffae1"),h(M,A,w,.75,.094,.75,R),u(M,w,1.6,1.61,.089),e(M,w,.4,.4,A)}function D(M,w,A){for(let C of[-1,1])f(M+C*1.1,.28,w,.18,.49,.6,m);for(let C=-2;C<=2;C++)f(M,.526,w+C*.13,2.83,.098,.11,"#ac6746");for(let C=0;C<3;C++)f(M,.71+C*.132,w+A*.28,2.84,.11,.089,"#a76347");u(M,w,4,1.53,.09),e(M,w,2.85,.61,.92)}for(let M of[-1,1]){for(let w of[284,307,329,354,372,395])b(w,M*15,5.71),w!==329&&w!==354&&D(w,M*14.56-2*M,M);for(let w=279;w<404;w+=8){if(w>321&&w<363)continue;const A=M*29.8;n(w,A,w%3===0?2:0,1.34);for(let C=0;C<3;C++)d(w,.81,A,6.55,2.16,a[1],C*$/3)}for(let w of[304,370])for(let A=0;A<2;A++){let C=M*(14.71+A*.68);f(w,.12,C,54,.16,.21,S)}for(let w=0;w<3;w++){const A=116+w*39.53;f(A,.125,M*5.39,32.1,.21,7.39,S),f(A,.238,M*5.39,31.86,.12,6.93,"#6aa440");for(let C=0;C<5;C++){let F=A+6.26*(C-2);for(let B=0;B<4;B++){let N=M*(2.43+1.43*B);d(F,.55,N,6.57,1.04,l[(w+C+B)%3])}for(let B of[-1,1])f(F,.38,M*(5.4+3.27*B),.56,.52,.56,v)}}for(let w=103;w<=222;w+=12)b(w,M*10.2);for(let w=102;w<=220;w+=8.4){n(w,M*19.34,ge([0,0,1,3,2]),1.28);for(let A=0;A<3;A++)d(w,.78,M*19.32,5.28,2.56,a[1],A*$/3)}for(let w=0;w<5;w++){const A=224+w*7.3;D(A,M*19,M),D(A,M*26,M),f(A,.16,M*22.52,4.69,.22,4.85,S),n(A,M*22.5,0,.87)}for(let w=0;w<4;w++){let A=288+w*33;for(let C=-2;C<=2;C++)i(A+C*1.42,.48,M*15.2,1.84,.89,C===0?1:0)}}for(let M of[-1,1]){for(let w=0;w<10;w++){const A=92+w*14;f(A,.075,9.69*M,13.72,.08,.14,S)}for(let w=1;w<6;w++)f(84,.15,M*3.2*w,.47,.34,.47,S),f(84,.382,M*3.2*w,.5,.14,.5,E),e(84,M*3.2*w,.5,.5,.45)}const O=(M,w,A,C,F,B=v)=>{f(M,F*.5,w,A,F,C,B),e(M,w,A,C,F),f(M,F-.42,w,A+.59,.18,C+.67,m),f(M,F+.08,w,A+.86,.55,C+.91,E),f(M,.62,w,A+.37,1.19,C+.47,S),u(M,w,A*1.54,C*1.51,.082)};O(328,-82,76,48,17.56),O(315,-55,50,7,16.53),O(353,-54,22,7,15.1),O(316,-81,47,34,19,S);for(let M=0;M<3;M++)I(322,-51.38,7,2,1.6+4.41*M,3.3,0,1),I(305,-51.41,26,7,1.6+4.41*M,3.3,0,0);for(let M=0;M<3;M++)I(340,-50.36,32,9,1.19+M*4.26,3.56,0,1),f(339.6,4.98+M*4.29,-50.22,32,.22,.51,m);f(341,16.28,-50.89,49,1.93,9.64,v),f(341,17.3,-50.89,49,.17,9.64,m),f(359.45,9.87,-49.98,7.52,10.86,1.16,"#b65431");for(let M=0;M<2;M++)f(359.88,6.56+M*3.95,-48.1,8.66,.6,2.48,E,0,0,M?.453:-.453),f(359.88,7.42+M*3.95,-46.91,8.66,.64,.18,v,0,0,M?.453:-.453);f(363.6,8.1,-48.65,2.81,16.14,5.4,v),e(363.6,-48.65,2.81,5.4,16);for(let M=0;M<7;M++)e(329+M*4.16,-44.13,.43,.48,4.31);e(359.88,-48.1,8.66,3.6,12);for(let M=0;M<5;M++){let w=332.77+M*3.91;f(w,1.82,-49.94,3.64,3.64,.37,R);for(let A of[-1,1])d(w+.85*A,1.83,-49.73,1.59,3.34,T[0]),f(w+.21*A,1.65,-49.66,.047,.92,.081,"#deb066")}for(let M=0;M<2;M++)for(let w=0;w<3;w++)f(364.25,13.13+M*.63,-49.22+w*.71,1.8,.41,.43,m);f(319.6,8.14,-48.61,3.64,16.09,5.34,v),e(319.6,-48.61,3.64,5.34,16.1),f(341.75,4.32,-46.95,27.3,.48,7.2,m);for(let M=0;M<7;M++)f(329+M*4.16,2.14,-44.13,.42,4.31,.46,E);for(let M=0;M<5;M++)d(363.6,13.36-M*1.45,-45.88,1.53,1.53,he("文浩科学馆 ".charAt(M),160,160,"#573f2b","","KaiTi,serif"));for(let M=0;M<9;M++)f(366.17,8.93,-65-M*4.46,.28,16.7,.81,E);for(let M of[-58,-63,-77,-90]){f(366.32,11,M,1.13,11.62,3.2,S);for(let w=0;w<9;w++)f(366.92,8+w*.92,M,.13,.13,2.73,m)}for(let M=0;M<3;M++)I(364.19,-54.52,6,2,1.1+M*4.32,3.21,$/2,1),f(364.36,4.38+M*4.32,-54.32,.66,.23,6.61,m),I(366.2,-80,40,9,1.93+M*4.53,2.54,$/2,1),I(289.88,-81,42,10,2+M*4.53,2.53,-$/2,1),I(328,-106.13,69,16,2+M*4.52,2.53,$,1);for(let M=0;M<5;M++)I(337,67.45,79,19,1.08+M*3.7,2.36,0,0),I(369,115.62,15,4,1.08+M*3.7,2.36,0,0);function I(M,w,A,C,F,B,N,X){for(let Y=0;Y<C;Y++){let j=(Y+.5-C/2)*A/C;d(M+Ct(N)*j,F+B/2,w-Et(N)*j,A/C-.15,B,T[X],N)}}O(337,59,83,16.55,19.4),O(370,83,17,65,19.44),O(344,86,7,55,19.32);for(let M of[85,110])O(354,M,15,7,19.3);O(315,74,33,12,12.9);for(let M=0;M<5;M++)I(337,50.63,80,23,1.12+M*3.72,2.47,$,0),I(378.61,83,61,18,1.13+M*3.72,2.53,$/2,0),f(337,3.53+M*3.72,50.24,82,.18,1.01,m),f(379,3.53+M*3.72,83,1.16,.18,64,m);for(let M=0;M<5;M++)I(295.37,59,15.4,4,1.12+M*3.72,2.48,-$/2,0),I(340.39,90.6,44,11,1.12+M*3.72,2.48,-$/2,0),I(361.37,75,13,3,1.12+M*3.72,2.48,-$/2,1),I(361.37,97,16,4,1.12+M*3.72,2.48,-$/2,1);for(let M=-6;M<=6;M++)f(337+M*6.72,9.6,50,.64,19.1,1.73,E);for(let M=-4;M<=4;M++)f(379,9.6,83+M*7.5,1.78,19.1,.68,E);f(339,9.64,49.66,15.6,19.21,1.13,m);for(let M=0;M<5;M++)I(339,48.99,14,4,1.08+3.69*M,2.96,$,1);f(339,4.26,46.93,17,.52,6.81,v),d(339,6.22,48.86,7,1.78,he("行 政 楼",702,164,"#fff1cc","#334854"),$);for(let M=0;M<5;M++)I(377.1,50.62,4.4,2,1.2+3.73*M,2.5,$,0);for(let M=0;M<5;M++){for(let w of[106.42,113.58])I(354,w,14.7,4,1.19+M*3.7,2.39,w>110?0:$,0);I(344,113.62,6.1,2,1.19+M*3.7,2.39,0,0)}for(let M=0;M<3;M++)I(315,80.18,31,9,1.22+M*3.94,2.54,0,2),I(298.32,74,11,3,1.22+M*3.94,2.54,-$/2,2);for(let M of[132,181]){for(let w of[-1,1])for(let A of[-1,1])x(new ut(M+7*A,0,52+2.7*w),new ut(M+7*A,3.61,52+2.7*w),.14,E);for(let w=0;w<=14;w++)f(M-7+w,3.8,52,.17,.28,6.44,v);for(let w of[-1,1])f(M,3.52,52+w*2.67,15,.4,.18,E),D(M,52+w*1.99,w)}for(let M=0;M<210;M++){let w=84+ht()*368,A=ht()*219-106;Math.abs(A)<32||Math.abs(w-267)<13||Math.abs(w-405)<10||Math.abs(A-52)<6||Math.abs(A+71)<7||Math.abs(A+39)<5||Qe(w,A,1.2)||w<126&&A>51||w<102||w>277&&w<389||A<-69&&w<263||[99,151,215].some(C=>Math.abs(w-C)<5)||n(w,A,ge([0,0,1,2,3]),.88+ht()*.96)}for(let M of[-1,1])for(let w=0;w<6;w++)n(3,M*(26+w*10),w%3?1:2,1.46);for(let M of[-113,-74,86,110])for(let w=283;w<402;w+=10)w>=290&&M!==-113&&w<381||n(w,M,0,1.37);const U=new Zo(.32,.037,6,24);for(let M=0;M<16;M++){let w=109+M*1.57,A=-78.5,C=ge(["#089fa5","#eb9934","#527aaf"]);for(let F of[-1,1])c(U,m,w,.385,A+F*.59,1,1,1,$/2),x(new ut(w,.38,A+F*.59),new ut(w,.81,A+F*.33),.031,C),x(new ut(w,.38,A+F*.59),new ut(w,.39,A),.032,m);f(w,.81,A,.064,.062,.8,C),f(w,.95,A-.29,.19,.08,.27,R),x(new ut(w,.79,A+.34),new ut(w,1.19,A+.42),.032,P),f(w,1.19,A+.42,.53,.065,.07,m)}e(120.8,-78.5,24,2,1.13),a3(s,t,e,T,i),y3(s,t,e,n,i,T,a);for(let M=0;M<530;M++){const w=95+ht()*159,A=59+ht()*83;if(!(Qe(w,A,1.7)||gn(w,A+2)||w<124&&A<98))if(M%2)n(w,A,ge([0,0,1,3,2]),.88+ht()*1.21);else{for(let C=0;C<3;C++)d(w,.89,A,4.5,2.31,a[M%3],C*$/3);M%4===0&&i(w+.5,.51,A,2.66,1.1,2)}}for(let M=288;M<392;M+=5)for(let w of[-112,119])Qe(M,w,1.4)||n(M,w,ge([0,1,3]),1+ht()*.83);for(let M of[-1,1])for(let w=0;w<16;w++){const A=M*(31.5+w*5.9);for(let C of[414,425,452])Math.abs(A)<49||Qe(C,A,1.2)||n(C+ht()*4,A,w%5===0?2:1,.94+ht()*.97)}for(let M of[135,188,232]){const w=M===135?95:M===188?119:121;D(M,w,1),b(M+2.9,w)}for(let M of[-1,1]){f(155.5,.39,M*3.61,9.86,.51,3.74,v),f(155.5,.67,M*3.61,9.4,.16,3.39,"#98af72");for(let w=-2;w<=2;w++)i(155.5+w*1.68,1.02,M*3.53,2.23,1.1,0);e(155.5,M*3.61,9.86,3.74,.74)}f(483,.018,0,18.9,.052,531,p),f(502,.018,0,14.4,.052,531,p),f(528,.018,0,73,.052,19,p),o(512,0,5,530,0);for(let M of[-1,1]){for(let w=0;w<22;w++){const A=M*(17+w*11.5);for(let C of[475,493.6,516])if(!(C===475&&w<2)){n(C,A,w%4===1?1:0,1.27+.26*Et(w*3));for(let F=-1;F<=1;F++)d(C,1.01,A+3.5*F,5.11,2.54,a[0],$/2)}w%2===0&&b(510,A,8.27)}for(let w=0;w<44;w++){let A=M*(13.5+5.7*w);for(let C of[480,484.3,488.6,499.5,504])f(C,.051,A,.11,.009,2.67,E)}for(let w=0;w<17;w++)f(480+w*1.65,.061,M*12,.94,.011,4.16,E);for(let w of[473.5,478.6,492.6,494.6,509.3])f(w,.103,139*M,.27,.209,250,S);for(let w=45;w<255;w+=37){const A=14+w%5*3;O(552,w*M,30,27,A,"#d3d6c9");for(let C=1;C<A-1;C+=3.15)I(536.83,w*M,23,7,C,2.05,-$/2,0)}o(87,M*32,15,22,0);for(let w=0;w<=7;w++)f(88,.077,M*(23+2.62*w),5.4,.014,.129,E);for(let w=0;w<7;w++)f(85.91,.148,M*(24.31+2.62*w),.18,.18,1.32,m)}for(let M=-55;M<=55;M+=10)Math.abs(M)>10&&n(530,M,1,1.55);_3(t,e,a,l);const L=M3(s,t,e);return(M,w,A)=>{L(M,w,A);for(let C of _){const F=C.geometry.attributes.position;for(let B=0;B<F.count;B++){const N=F.getX(B)+1.95;F.setZ(B,.107*N*Et(3*N-M*4+1.43*F.getY(B)))}F.needsUpdate=!0}}}function b3(s,t,e,n,i,o,r){const{add:a,box:l,card:c,shade:f,blob:d,pole:h}=t,u="#fff9ea",x="#ccb49a",E="#344b66",v="#5497ad",m="#7a99a6";function R(p,_,g,b,D,O,I=0,U="#2a4d59",L=""){c(p,_,g,b,D,he(O,Math.max(384,104*b/D),104,U,L),I)}function P(p,_,g,b,D){const O=[[-.5,.12],[-.46,.59],[-.39,.91],[-.2,.98],[.05,.96],[.32,1],[.43,.88],[.505,.34],[.475,.08],[.24,.025],[-.44,0]],I=new Ys(O.map(([A,C])=>new Tt(A*g,C*b))),U=new $r(I,{depth:b*.43,bevelSize:b*.085,bevelThickness:b*.1,bevelSegments:2});U.rotateY($/2);let L=U.attributes.uv,M=U.attributes.position;for(let A=0;A<M.count;A++)L.setXY(A,(M.getZ(A)+M.getX(A)*.3)/b,M.getY(A)/b);Fe(s,U,new ze({map:Hi("rock")}),p-b*.25,.24,_),c(p+b*.29,b*.55+.25,_,g*.92,b*.84,he(D,1300,390,"#a32f22","",'"STXingkai","华文行楷","KaiTi",serif',500),$/2),e(p,_,b*.73,g*1.1,b+.52)}const S=new ze({map:xe(1024,1792,(p,_,g)=>{p.fillStyle="#c75b42",p.fillRect(0,0,_,g);for(let b=0;b<=8;b++){const D=4+b*10.35;p.beginPath(),p.roundRect(D,D,_-D*2,g-D*2,_/2-D),b===8&&(p.fillStyle="#65ab5e",p.fill()),p.lineWidth=2.05,p.strokeStyle="#ffebe2",p.stroke()}p.fillStyle="#fffbe4";for(let b=0;b<8;b++)p.fillRect(4+b*10.35,g*.623-b*9,10.35,2),p.fillRect(_-14-b*10.35,g*.339+b*9,10.35,2)})});T({box:(p,_,g,...b)=>l(p-25,_,g-11,...b),blob:(p,_,g,...b)=>d(p-25,_,g-11,...b),pole:(p,_,...g)=>h(p.add(new ut(-25,0,-11)),_.add(new ut(-25,0,-11)),...g),add:(p,_,g,b,D,...O)=>a(p,_,g-25,b,D-11,...O),label:(p,_,g,...b)=>R(p-25,_,g-11,...b),solid:(p,_,...g)=>e(p-25,_-11,...g)});function T({box:p,blob:_,pole:g,add:b,label:D,solid:O}){const I="#64503f",U="#52796a",L="#bd8d51";p(-19,.45,0,7,.87,6,x),p(-19,.94,0,7.33,.24,6.35,u),O(-19,0,7,6,4.5),_(-18.67,1.99,0,2.59,1.32,1.82,I),_(-18.6,2.18,0,2.83,.17,1.97,U);for(let M=-2;M<=2;M++)for(let w=-1;w<=1;w++){let A=M*.83,C=w*.94,F=2.1+1.26*Math.sqrt(Math.max(0,1-A*A/7-C*C/3.3));b(new je(.49,.6,.18,6),U,-18.65+A,F,C,1,1,1,0,C*.41,-A*.23),_(-18.65+A,F+.09,C,.29,.08,.28,L)}_(-20.98,2.73,0,.57,1.49,.61,I),_(-21.32,4,0,.83,.65,.65,I),_(-22.01,3.86,0,.56,.39,.48,U);for(let M of[-1,1]){g(new ut(-21,4.42,M*.38),new ut(-20.57,5.2,M*.65),.109,L),_(-21.59,4.17,M*.56,.18,.16,.09,L);for(let w of[-1,1]){_(-18.7+w*1.76,1.35,M*1.55,.65,.4,.63,U);for(let A=-1;A<=1;A++)_(-19.21+w*1.76,1.23,M*1.55+A*.3,.24,.16,.14,L)}}D(-19,.56,3.03,3,.63,"太 湖 神 鼋",0,"#fff3b7","#385e54");for(let M of[-1,1]){for(let w=0;w<7;w++){let A=-18.7+2.11*Ct(w*$/6),C=M*1.67*Et(w*$/6);_(A,2.54,C,.205,.157,.18,L)}for(let w=0;w<5;w++)_(-21.45,2.25+w*.25,M*.21,.18,.079,.15,U);g(new ut(-21.03,4.46,M*.42),new ut(-20.21,4.97,M*.79),.107,L),g(new ut(-21.9,3.76,M*.32),new ut(-22.27,3.41,M*.76),.054,L),_(-21.61,4.19,M*.675,.101,.115,.061,"#192834")}}P(-295,-589,4.4,2.15,"牡丹园");for(let p=0;p<75;p++){let _=-308+ht()*38,g=-629+ht()*31;n(_,.56,g,2.63,1.65,p%3)}const y=Array.from({length:3},(p,_)=>new ze({map:xe(768,160,(g,b,D)=>{const O=g.createLinearGradient(0,0,0,D);O.addColorStop(0,"#344d60"),O.addColorStop(.19,["#89b2c4","#94b9c8","#89b2b0"][_]),O.addColorStop(.68,["#577691","#455969","#506d75"][_]),O.addColorStop(1,"#3c5265"),g.fillStyle=O,g.fillRect(0,0,b,D);for(let I=0;I<8;I++){const U=I*96;g.fillStyle=["#ece1be8f","#ead5aa50","#b9dada68"][(I+_)%3];const L=[9,71,9,26,43,16,17,92][(I+_*3)%8];g.fillRect(U,0,95,L),g.fillStyle="#f2faff28";for(let M=6;M<L;M+=6)g.fillRect(U,M,95,1);for(let M=0;M<2;M++)g.fillStyle=M?"#f7ffff0e":"#e1ecfa19",g.beginPath(),g.moveTo(U+18+M*26,0),g.lineTo(U+46+M*26,0),g.lineTo(U+4+M*26,D),g.lineTo(U-13+M*26,D),g.fill();g.fillStyle="#334856",g.fillRect(U,0,4,D),g.fillStyle="#e4e1cf",g.fillRect(U+3,0,2,D),g.fillStyle="#1b31414d",g.fillRect(U,0,96,8),g.fillRect(U,154,96,6)}})}));for(let[p,_,g,b,D,O,I,U]of Ks){if(I===5||U===90||U===84||U===58)continue;let L=D*3.13,M=I===1?"#ffedd2":ge(["#fffaec","#efe6d7","#f9e7cc"]),w=I===2?"#be8861":I===3?"#bc5940":I===4?"#668591":"#c8b299";if(e(p,_,g,b,L+.6),l(p,L/2,_,g,L,b,M),I!==1&&I!==3){l(p,L+.56,_,g-.43,.26,b-.45,"#838e90");for(const A of[-1,1])l(p,L+.82,_+A*(b/2-.26),g,.61,.4,M),l(p+A*(g/2-.26),L+.82,_,.4,.61,b,M);if(g>=21)for(let A=-1;A<=1;A++)l(p+.232*g*A,L+1.14,_,4.62,1.36,3.17,m),l(p+.232*g*A,L+1.86,_,4.88,.16,3.42,u)}if(f(p,_,g*1.7,b*2.22,.102),I===3){l(p,L+.78,_,g+1.91,.88,b+1.82,"#bc6947");for(let A=0;A<4;A++)l(p,L+1.42+A*.51,_,g-A*2,.66,b*(.93-.215*A),"#ac573d")}if(I===4&&(l(p,L*.69,_,g+.75,L*.31,b+.67,m),l(p,L+.83,_,g+1.41,.96,b+.72,u)),I===2&&g>24)for(const A of[-1,1]){const C=p+A*(g*.5-3.35);l(C,L*.51,_,4.43,L*1.03,b+1.27,x),l(C,L+.64,_,5.2,.58,b+1.65,u);for(let F=0;F<D;F++)for(const B of[-1,1])l(C,F*3.13+1.78,_+B*(b/2+.71),2.49,2.35,.22,E)}if(I===1){for(const A of[-1,1]){l(p,L+1.15,_+A*b*.26,g+1.56,.42,b*.59,_>0?"#687781":"#6889a5",0,A*.224);for(let C=0;C<Math.floor(g/5);C++)l(p-g/2+2.68+C*5,L+1.53,_+A*b*.26,4.26,.14,b*.46,_>0?"#607789":"#53809b",0,A*.224)}l(p,L+2.19,_,g+1.18,.36,.6,E);for(let A of[-1,1])for(let C=0;C<4;C++)l(p-g*.32+C*g*.2,L+.67,_+A*2,2.42,.57,1.56,"#919fa0"),l(p-g*.32+C*g*.2,L+.97,_+A*2,2.81,.15,1.82,"#546f79",0,.13)}l(p,.78,_,g+.19,1.56,b+.2,w),l(p,L,_,g+.82,.41,b+.86,E),l(p,L+.34,_,g+1.38,.33,b+1.23,M),l(p-g*.3,L+.78,_,4.8,1.4,b*.49,w);for(let A of[-1,1]){let C=_+A*(b*.5+.08),F=p+A*(g*.5+.08);for(let B=0;B<D;B++){const N=1.84+B*3.13,X=Math.max(1,Math.round((g-1.42)/9.4)),Y=(g-1.42)/X,j=A>0?0:$;l(p,N,C,g-1.42,1.98,.17,E);for(let H=0;H<X;H++)c(p+(H+.5-X/2)*Y,N,C+A*.094,Y,1.91,y[(H+B+U)%3],j);c(F+A*.135,N,_,b*.553,1.9,y[(B+U)%3],A*$/2),l(F,N,_,.25,1.94,b*.56,v),l(F+A*.18,N+.48,_,.15,.085,b*.58,u),l(F+A*.18,N-1,_,.49,.17,b*.58,w),l(p,N+.42,C+A*.107,g-1.42,.081,.115,u),l(p,N+1.05,C,g-.75,.18,.69,x),l(p,N-.98,C,g-.62,.19,I===1?1.51:.53,w),I===1&&l(p,N-.28,C+A*.71,g-1,.15,.19,E)}for(let B=1;B<g-1;B+=2.35)l(p-g/2+B,L*.5,C,.36,L,.54,M),l(p-g/2+B+1,L*.5,C,.08,L,.36,x);for(let B=1;B<b*.56;B+=1.8)l(F,L*.5,_-b*.28+B,.4,L,.32,M);if(I===1&&g>19)for(let B=0;B<D;B++){const N=1.78+B*3.13;l(p,N-.39,C+A*.76,g-1.54,.45,.089,"#74949e");for(let X=1;X<g/4.36;X++){const Y=p-g/2+X*4.36;l(Y,N-.58,C+A*.749,.121,.94,.14,M),l(Y+.75,N-.78,C+A*.41,1.04,.68,.56,"#d3d8d1"),l(Y+.75,N-.78,C+A*.712,.71,.42,.05,"#8294a0")}}if(O&&g>=10){l(p,3.2,C,6.75,6.38,.72,E),l(p,L-.26,C,9.5,.58,2.4,u),l(p,L*.5,C,5.81,L-1.1,.59,v);for(let q=-2;q<=2;q++)l(p+q*1.27,L*.5+3.1,C+A*.32,.16,L-6.4,.14,m);for(let q of[-1,1])l(p+q*4.12,L*.5,C,.59,L,1.91,M);for(let q=0;q<3;q++)l(p,.106*q+.13,C+A*(1.51-q*.51),8.86,.131,2.38,x);l(p,3.28,C+A*.89,7.2,.4,2.36,u);for(let q of[-1,1])l(p+q*3.43,L*.5,C,.69,L,1.4,w);for(let q=-2;q<=2;q++)l(p+1.13*q,1.53,C+A*.44,.14,3,.17,m);const B=Math.min(g-.53,Math.max(7.91,O.length*1.32));let N=0;for(let q=1;q<26;q++){const Z=q<13?Math.min(11,g/2):2.25;if([-Z,0,Z].some(tt=>gn(p+tt,C+A*q)))break;N=q}const X=Math.min(13,N);X&&r(p,C+A*X/2,Math.min(22,g),X,0,.064),N>X&&r(p,C+A*(X+N)/2,4.5,N-X,0,.061);const Y=[59,62,34,84,70,65].includes(U),j=[63,70,64,83,58,89,22].includes(U),H=Y?"#b48163":j?"#365b69":"#827462";if(I!==1&&g>28){for(const q of[-1,1]){const Z=p+q*(B/2+1.01);l(Z,L*.51,C+A*.73,1.35,L*1.035,1.65,H);for(let it=0;it<D;it++)l(Z,2.3+it*3.13,C+A*1.62,1.46,.125,.19,u);if(j){l(Z,L+1.45,C,1.35,2.9,2.28,H);for(let it=1;it<5;it++)l(Z+q*(it+1)*1.55,L*.5,C+A*.481,.38,L,1.36,u)}Y&&(l(Z+q*1.51,L*.51,C+A*.52,1.22,L*1.035,1.56,M),l(Z+q*.81,L+1.25,C,4,2.47,2.63,u));const tt=p+q*(B/2+2.2);l(tt,.33,C+A*5.8,4.71,.64,2.62,x),l(tt,.724,C+A*5.8,4.88,.17,2.72,u);for(let it=-1;it<=1;it++)d(tt+it*1.45,.96,C+A*5.8,.92,.44,.96,"#52a04b"),n(tt+it*1.45,1.23,C+A*5.8,1.57,1.12,(U+it+3)%3)}if(j&&l(p,L+2.72,C,B+4.16,.42,2.28,H),Y||j)for(let q=0;q<D-2;q++)l(p,6.61+q*3.13,C+A*.645,B+2,.24,1.82,M)}l(p,3.63,C+A*1.73,B+.81,.24,3.93,H);for(const q of[-1,1])l(p+q*(B*.5-.51),1.74,C+A*2.84,.29,3.48,.29,m);for(let q=-2;q<=2;q++)l(p+1.18*q,1.76,C+A*.67,1.06,2.9,.14,"#4d7688"),l(p+1.18*q,1.5,C+A*.77,1.1,.077,.074,u);l(p,4.83,C+A*1.68,B,1.67,.43,E),R(p,4.83,C+A*1.92,B-.36,1.31,O,A>0?0:$,"#fff3cb")}}}for(let[p,_,g,b]of Ko){const D=new Ys,O=b-g;D.moveTo(g,-O),D.lineTo(g,O),D.absarc(0,O,g,0,$),D.lineTo(-g,-O),D.absarc(0,-O,g,$,$*2);const I=new Jr(D,48),U=I.attributes.position;for(let L=0;L<U.count;L++)I.attributes.uv.setXY(L,.5+U.getX(L)/(g*2),.5+U.getY(L)/(b*2));a(I,S,p,.112,_,1,1,1,0,-$/2);for(let L of[-1,1])if(l(p+L*g*.58,.143,_,.15,.02,b*1.1,u),l(p,.143,_+L*b*.55,g*1.16,.02,.15,u),L===1&&p<0){for(let M=0;M<6;M++)l(p-g-4.2+M*.85,2-M*.316,_,.87,4-M*.631,b,M%2?"#2a969f":"#5b99bb");for(let M=-2;M<=2;M++)l(p-g-4.1,3.32,_+M*b*.23,.27,6.64,.27,m);l(p-g-1,6.53,_,9,.3,b+2,u,0,0,.14),e(p-g-2,_,5,b,5)}l(p,.14,_,g*1.15,.02,.18,u),a(new Yo(9,9.2,56),u,p,.16,_,1,1,1,0,-$/2)}}function w3(s){const t=yu(Js.map(l=>new Jr(new Ys(l.map(([c,f])=>new Tt(c,-f)))))),e=xe(1024,1024,l=>{l.fillStyle="black",l.fillRect(0,0,1024,1024),l.scale(.5,.5),l.translate(1130,1150),l.beginPath();for(const c of Js){l.moveTo(...c[0]);for(const f of c)l.lineTo(...f);l.closePath()}l.lineJoin="round";for(let c=16;c>0;c--)l.lineWidth=c*1.3,l.strokeStyle="rgb("+Array(3).fill(Math.round(255*(1-c/17)**2)).join(",")+")",l.stroke()});e.flipY=!1,e.colorSpace=_i;let n=ko.ReflectorShader;const i=new ko(t,{textureWidth:768,textureHeight:512,multisample:0,clipBias:1e-4,shader:{...n,uniforms:{...n.uniforms,t:{value:0},reflect:{value:0},dusk:{value:0},banks:{value:null},wakes:{value:Array.from({length:8},()=>new Tt)}},vertexShader:`varying vec2 coords;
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
 }`}});i.material.uniforms.banks.value=e,i.rotation.x=-$/2,i.position.y=.038,s.add(i);let o=new ve,r=i.onBeforeRender,a=0;return i.onBeforeRender=function(...l){const c=this.material.uniforms.reflect.value,f=l[2];c&&(c===2||a++%2===0||!o.equals(f.matrixWorld))&&(o.copy(f.matrixWorld),r.apply(this,l))},i}function E3(s){const t=fu(s),{card:e,box:n,blob:i,pole:o,add:r,shade:a}=t,l=[];function c(C,F,B,N,X,Y=0){l.push(new Ei(new ut(C-B/2,Y,F-N/2),new ut(C+B/2,X,F+N/2)))}const f=Qg(),d=t3();function h(C,F,B,N,X,Y){C>20&&C<461&&Math.abs(B)<25&&(a(C,B,N*1.54,N*.93,.1),i(C,.26,B,N*.57,.283,N*.42,"#599d39"));for(let j of[0,1.57,2.48])e(C,F,B,N,X,d[Y],j)}function u(C,F,B=0,N=1){yo(C,F)||os(C,F)||C>145&&C<185&&F<-34&&F>-82||C>143&&C<179&&F>289&&F<345||C>119&&C<154&&F>181&&F<213||C>-45&&C<4&&F>186&&F<223||x(C,F,B,N)}function x(C,F,B,N){const X=N*(5+ht()*2),Y=N*(2.25+ht()*1.23),j=ge(["#805139","#684239","#8d6241"]);o(new ut(C,0,F),new ut(C,X*.8,F),N*.203,j);for(let H=0;H<4;H++){let q=H*1.57+ht(),Z=Ct(q)*Y*.52,tt=Et(q)*Y*.52;o(new ut(C,X*.38,F),new ut(C+Z,X*.79,F+tt),N*.104,j);for(let it=0;it<2;it++)e(C+Z,X*.83+ht()*.6,F+tt,Y*1.62,Y*1.49,f[B],q+it*$/2,.07,0,!0)}for(let H=0;H<3;H++)e(C,X*1.06,F,Y*2,Y*1.6,f[B],H*1.047,.1,0,!0);a(C,F,Y*2.25,Y*2.21,.1),c(C,F,N*.4,N*.4,X*.67)}const E=Hi("grass");E.repeat.set(320,320);const v=Fe(s,new ni(3360,3360),new ze({map:E}),0,0,0,!1);v.rotation.x=-$/2;const m=w3(s),R=Hi("tile"),P=new ze({map:R}),S=[];function T(C,F,B,N,X,Y=.062){let j=new ni(B,N);j.rotateX(-$/2),j.rotateY(X),j.translate(C,Y,F);let H=j.attributes.uv,q=j.attributes.position;for(let Z=0;Z<4;Z++)H.setXY(Z,q.getX(Z)/5.8,q.getZ(Z)/5.8);S.push(j)}T(-31,0,46,42,0,.079),T(-30,-31,33,21,0,.079),T(-30,31,33,21,0,.079),T(-17,60,14,40,0),T(-169,158,31,9,0,.045),T(-25,197,61,10,0),T(18,177,13,9,0);for(let[C,...F]of na)for(let B=1;B<F.length;B++){let[N,X]=F[B-1],[Y,j]=F[B],H=Math.atan2(Y-N,j-X),q=Math.hypot(N-Y,X-j);if(T((N+Y)/2,(X+j)/2,C,q+C*.32,H,X<0&&N<=-180&&N>-245&&X>-90?.086:.062),C>=9&&(X<-306||N<-342||X>401||j>445)){const Z=(N+Y)*.5,tt=(X+j)*.5;n(Z,.041,tt,C-.61,.062,q+.21,"#83919a",H);for(let it=1.5;it<q-1;it+=5.8)n(N+Et(H)*it,.078,X+Ct(H)*it,.123,.009,2.65,"#f7e5b1",H)}if(C>=6)for(let Z of[-1,1])n((N+Y)/2+Z*(C*.5-.16)*Ct(H),.07,(X+j)/2-Z*(C*.5-.16)*Et(H),.22,.025,q,"#b0a292",H)}for(let[C,F,B,N]of ea)if(r(new je(1,1.018,1,54),"#7fbc53",C,-.017,F,B,.16,N),!(F<0))for(let X=0;X<5;X++)u(C+(ht()-.5)*B,F+(ht()-.5)*N,ge([0,1,2]),.8);b3(s,t,c,h,u,R,T),h3(t,c),d3(t,c,T,x,h,f),p3(t,c,T,h,x),v3(s,t,c),x3(t,c,T,u,h,f);let y=he("江南",310,190,"#fffbe1","#11857b","STXingkai,KaiTi,serif",500);function p(C,F,B=1){let N="#354b5b";c(C,F,.26,.26,4.95),a(C,F,1.7,1.23,.104),o(new ut(C,0,F),new ut(C,4.86,F),.075,N),o(new ut(C,0,F),new ut(C,.8,F),.17,N);for(let X of[-1,1])o(new ut(C,4,F),new ut(C,4.42,F+X*.63),.065,N),i(C,4.62,F+X*.63,.18,.29,.18,"#fffad5"),i(C,4.91,F+X*.63,.24,.07,.24,N);i(C,5.07,F,.17,.29,.17,"#fff4c1"),B&&(n(C,3.53,F+B*.57,.1,.065,1.27,N),e(C,3.1,F+B*.66,1.08,.77,y,$/2))}for(let C of[-1,1]){for(let F of[-197,-174,-151,-131,-103,-81,-54,-28,28,51,74])p(-20+C*6.8,F,0);for(let F of[199,222,245,268,291,309,331,355,380])p(27+C*6.8,F,0);for(let F=46;F<246;F+=24)p(F,319+C*6,0)}const _=new Be({side:Je,alphaTest:.42,map:xe(256,512,C=>{for(let F=0;F<24;F++){let B=ht()*256,N=235+ht()*277,X=ge(["#639b2d","#95c73d","#b5e15c","#779f3a"]);for(let Y=0;Y<N;Y+=6)be(C,B+Et(Y*.018+F)*11,Y,3,9,X,Y%12===0?.3:-.3)}})});for(let[C,F]of[[-32,-41],[-44,-57],[-76,-78],[-43,34],[-34,51],[-32,65],[-11,80],[26,87],[86,94],[102,106],[189,137],[311,123],[-197,163],[-154,198],[-124,194],[-76,197],[-51,197],[1,192],[51,182],[99,183],[185,198]])if(!(gn(C,F)||yo(C,F)||os(C,F))){x(C,F,1,1.2);for(let B=0;B<14;B++)e(C+Ct(B*.45)*3.45,4.1,F+Et(B*.45)*3.45,2.17,4.8+ht()*2,_,$*.5-B*.45)}for(let C=0;C<12100;C++){let F=ht()*1420-944,B=ht()*1860-1041;if(!(!Jo($o,F,B)||yo(F,B)||os(F,B)||F>38&&F<264&&B>-338&&B<-202||F>282&&F<395&&B<-118&&B>-199||F>148&&F<241&&B>500&&B<609||F<-200&&F>-250&&B>-62&&B<-13||Math.hypot(F-149,B+413)<54||$s.some(([N,X,Y,j])=>Math.abs(F-N)<Y/2+2&&Math.abs(B-X)<j/2+2)||pu.some(([N,X])=>Math.hypot(F-N,B-X)<26)||F>100&&F<195&&B>-388&&B<-334||F>189&&F<349&&B>-686&&B<-447||F>-73&&F<37&&B>-590&&B<-542||F>-219&&F<-41&&B>-303&&B<-257||F<-250&&B>186&&B<303&&F>-380||F>-380&&F<-211&&B>-325&&B<-268||Qe(F,B,1.35)||gn(F,B)||F>-25&&B>-120&&B<121||Bo(F,B,4)||F>-57&&F<0&&Math.abs(B)<89||F>25&&F<268&&B>178&&B<323||F>85&&F<258&&B<-69&&B>-191||Ko.some(([N,X,Y,j])=>Math.hypot(F-N,Math.max(0,Math.abs(B-X)-j+Y))<Y+13)||l.some(N=>F>N.min.x-1.7&&F<N.max.x+1.7&&B>N.min.z-1.7&&B<N.max.z+1.7)||Le.some(([,N,X,Y])=>Math.hypot(F-N,B-X)<7||Math.hypot(F-N+Et(Y)*6,B-X+Ct(Y)*6)<5)))if(ht()<.49)u(F,B,ge([0,1,0,3,1,2]),.72+ht()*.66);else{for(let N=0;N<3;N++)e(F,.72,B,3.8,2.15,f[ge([0,1,3])],N*$/3);ht()<.6&&h(F+1,.52,B,2,1.29,Math.floor(ht()*3))}}for(let[C,F,B,N,X]of[[-66,-203,-66,-293,10],[-80,-217,-80,-296,9],[20,192,20,315,13],[35,210,35,312,11],[-32,222,-32,312,9],[49,309,242,309,16],[55,325,240,325,18],[123,190,222,190,9],[-122,-110,-66,-110,7],[39,-669,39,-354,27],[12,-669,12,-360,26],[83,-337,83,-284,6],[82,-246,82,-222,4],[-360,-531,-360,-292,21],[-386,-514,-386,-288,20],[-436,50,-436,414,30],[38,487,38,769,24],[-420,453,247,453,55],[-420,478,253,478,56],[-539,-782,10,-782,43],[40,-708,400,-708,28],[-200,-279,10,-279,17],[120,-188,249,-188,13],[18,335,18,388,5]])for(let Y=0;Y<X;Y++){let j=Y/(X-1),H=C+(B-C)*j,q=F+(N-F)*j;if(!(l.some(Z=>H>Z.min.x-1&&H<Z.max.x+1&&q>Z.min.z-1&&q<Z.max.z+1)||gn(H,q)||yo(H,q)||os(H,q)||Qe(H,q,.64)||Le.some(([,Z,tt])=>Math.hypot(H-Z,q-tt)<8))&&!(H>143&&H<179&&q>289&&q<345||H>119&&H<154&&q>181&&q<213)){u(H,q,Y%3===0?2:Y%2,.92);for(let Z=0;Z<3;Z++)e(H,.55,q,3.75,1.82,f[1],Z*$/3);h(H,.54,q+1.1,2.4,1.29,Y%3)}}for(let C of[-26,26]){let F=-12;for(let B of[-1,1])n(F+1.24*B,1.03,C,.13,2.16,.13,"#674632");n(F,1.79,C,2.9,1,.13,"#197364"),e(F,1.79,C+.08,2.6,.69,he("小蠡湖  ←",512,142,"#fffee2"))}for(let C of Js.slice(0,1))for(let F=0;F<C.length;F++){let[B,N]=C[F],[X,Y]=C[(F+1)%C.length];for(let j=0;j<Math.hypot(B-X,N-Y);j++){let H=ht(),q=B+(X-B)*H,Z=N+(Y-N)*H;if(!(qr(q,Z)||Qe(q,Z,1.5)||Bo(q,Z,3)||q>-57&&q<0&&Z<85||Z>82&&Z<106&&q<90&&q>0)){i(q,.04,Z,.52+ht()*.6,.19+ht()*.38,.58,ge(["#96a383","#bdb691","#838e83"])),ht()<.36&&h(q,.55,Z,1.89,1,1);for(let tt=0;tt<4;tt++){let it=q+ht()*6-3,_t=Z+ht()*6-3,mt=.11+ht()*.31;if(gn(it,_t)&&!qr(it,_t)&&(i(it,.054,_t,mt,.025,mt,ge(["#5cbd66","#8cc644","#4ca063"])),ht()<.095)){for(let G=0;G<6;G++)i(it+.106*Et(G*$/3),.169,_t+.106*Ct(G*$/3),.076,.098,.122,G%2?"#ffb3c7":"#ffe4ec",G*$/3);i(it,.251,_t,.083,.071,.083,"#ffd456")}}}}}for(let C=0;C<80;C++){let F=C*ti/80,B=1430+ht()*157;i(-210+Ct(F)*B,-18,-120+Et(F)*B,80+ht()*40,44+ht()*56,79,"#559998")}const g=S3(s,t,c,u,h,T,R,f,d);for(let C=0;C<65;C++){const F=-275+C*12;for(let B=0;B<3;B++){const N=-1109-B*18+ht()*8;for(let X=0;X<2;X++)e(F,7,N,28,23,f[(C+B)%2],X*$/2)}}u3(t,c,T,x,h,f),l3(s,t,c,T,x,h),f3(t,c,x,h);const b=g3(t,c,h,f);for(const[C,F,B]of[[138,-64,2],[136,-51,1],[181,-64,2],[189,-56,1],[145,308,2],[175,308,2],[124,203,0],[156,206,2],[144,-115,2],[170,-125,0],[177,-115,1],[132,247,2],[120,247,0],[169,265,2],[202,247,0],[100,265,2]])if(!Qe(C,F,1.1)){x(C,F,B,1.22),a(C,F,6.2,4.3,.113);for(let N=0;N<4;N++){const X=N*$/2;h(C+Ct(X)*1.54,.724,F+Et(X)*1.54,2.62,1.38,N%3)}}for(const[C,F]of[[-9,68],[11,194],[123,183],[179,-62],[142,313]]){const B=F>150?"曲水桥  ·  第二教学楼":F<0?"第一教学楼  ·  公益图书馆":"曲水桥  ·  公益图书馆";n(C,1.32,F,.142,2.64,.14,"#3e5055"),n(C,2.58,F,3.89,.836,.186,"#245e60"),n(C,3.04,F,3.98,.103,.27,"#d6ac6e");for(const N of[-1,1])e(C,2.58,F+N*.106,3.49,.411,he(B,875,99,"#ffffe8"),N>0?0:$);c(C,F,.2,.2,3.1)}const D=m3([...f,...d,_,b],_);t.finish(),Fe(s,yu(S),P,0,0,0,!1);const O=new Map,I=(C,F)=>C*2048+F;for(const C of l)for(let F=Math.floor((C.min.x-1)/25);F<=Math.floor((C.max.x+1)/25);F++)for(let B=Math.floor((C.min.z-1)/25);B<=Math.floor((C.max.z+1)/25);B++){const N=I(F,B);O.has(N)||O.set(N,[]),O.get(N).push(C)}const U=s.children.filter(C=>C.userData.static),L=new lc(new Ln(1,6,4),new Be({color:"#ffc4d9"}),145);L.frustumCulled=!1,s.add(L);const M=Array.from({length:145},()=>[ht()*56-28,ht()*12,ht()*56-28,.022+ht()*.034]),w=new Xe;let A=[];for(let[C,F]of[[-59,25],[-61,23],[-155,143],[-158,146],[-31,137],[-36,139],[49,116],[46,119]]){let B=new mn;s.add(B),A.push([B,C,F]);let N=new Ln(1,16,10);Fe(B,N,"#fffcf2",0,.26,0).scale.set(.31,.26,.61),Fe(B,new Qr(new Us([new ut(0,.25,.31),new ut(0,.58,.5),new ut(0,.93,.41),new ut(0,1,.6)]),13,.086,8),"#fffdf2",0,0,0),Fe(B,N,"#fffdf6",0,1,.59).scale.set(.14,.13,.18),Fe(B,N,"#ed8225",0,.96,.76).scale.set(.079,.054,.13)}return{blocks:l,around:(C,F)=>O.get(I(Math.floor(C/25),Math.floor(F/25)))||[],mirror:m,tick(C,F,B,N){g(C,F,B),D(C,N);for(let Y of U){let j=Y.boundingSphere;const H=j.center.distanceTo(F)-j.radius,q=j.center.x>-10&&Math.abs(j.center.z)<112,Z=Math.abs(j.center.x-25)<60&&Math.abs(j.center.z)<112,tt=q||Z?550:[184,292,405][B],it=Y.userData.detail&&j.radius<110;Y.visible=F.y>80&&H<Math.min(970,F.y+632)&&(!it||H<310)||H<(it?Math.min(tt,[105,166,260][B]):tt)}L.count=B?145:50;for(let Y=0;Y<L.count;Y++){let[j,H,q,Z]=M[Y],tt=F.x+((j+C*.83+28-F.x)%56+56)%56-28+.55*Et(C+H),it=F.z+((q+C*.31+28-F.z)%56+56)%56-28+.37*Et(C+j);w.position.set(tt,12-(H+C*.72)%12,it),w.scale.set(Z,Z*.49,Z*.16),w.rotation.set(j+C*2.3,H+C,q+C*.65),w.updateMatrix(),L.setMatrixAt(Y,w.matrix)}L.instanceMatrix.needsUpdate=!0;for(let[Y,j,H]of A)Y.position.set(j+2*Et(C*.23+j),.04+Et(C*2+j)*.03,H+2*Ct(C*.23+j)),Y.rotation.y=$/2+C*.23+j;let X=m.material.uniforms;X.t.value=C,X.dusk.value=N,A.forEach(([Y],j)=>X.wakes.value[j].set(Y.position.x,Y.position.z)),X.reflect.value=(F.x<145||F.z>80)&&F.z>-139&&F.z<256||F.y<20&&(Math.abs(F.x+30)<102||F.x<-556||F.z>439&&F.x<100||Math.abs(F.z+798)<60)?B:0}}}const uo=new K;function Rn(s,t,e,n,i,o){const r=2*Math.PI*i/4,a=Math.max(o-2*i,0),l=Math.PI/4;uo.copy(t),uo[n]=0,uo.normalize();const c=.5*r/(r+a),f=1-uo.angleTo(s)/l;return Math.sign(uo[e])===1?f*c:a/(r+a)+c+c*(1-f)}class ia extends Gi{constructor(t=1,e=1,n=1,i=2,o=.1){const r=i*2+1;if(o=Math.min(t/2,e/2,n/2,o),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:o},r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new K,c=new K,f=new K(t,e,n).divideScalar(2).subScalar(o),d=this.attributes.position.array,h=this.attributes.normal.array,u=this.attributes.uv.array,x=d.length/6,E=new K,v=.5/r;for(let m=0,R=0;m<d.length;m+=3,R+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),d[m+0]=f.x*Math.sign(l.x)+c.x*o,d[m+1]=f.y*Math.sign(l.y)+c.y*o,d[m+2]=f.z*Math.sign(l.z)+c.z*o,h[m+0]=c.x,h[m+1]=c.y,h[m+2]=c.z,Math.floor(m/x)){case 0:E.set(1,0,0),u[R+0]=Rn(E,c,"z","y",o,n),u[R+1]=1-Rn(E,c,"y","z",o,e);break;case 1:E.set(-1,0,0),u[R+0]=1-Rn(E,c,"z","y",o,n),u[R+1]=1-Rn(E,c,"y","z",o,e);break;case 2:E.set(0,1,0),u[R+0]=1-Rn(E,c,"x","z",o,t),u[R+1]=Rn(E,c,"z","x",o,n);break;case 3:E.set(0,-1,0),u[R+0]=1-Rn(E,c,"x","z",o,t),u[R+1]=1-Rn(E,c,"z","x",o,n);break;case 4:E.set(0,0,1),u[R+0]=1-Rn(E,c,"x","y",o,t),u[R+1]=1-Rn(E,c,"y","x",o,e);break;case 5:E.set(0,0,-1),u[R+0]=Rn(E,c,"x","y",o,t),u[R+1]=1-Rn(E,c,"y","x",o,e);break}}static fromJSON(t){return new ia(t.width,t.height,t.depth,t.segments,t.radius)}}function T3(s){const t=new mn,e=new mn,n=new mn;s.add(t),t.add(e),e.add(n);const i=new Ln(1,32,24);function o(j,H,q,Z,tt,it,_t=1,mt=1,G=1){const ot=Fe(j,H,q,Z,tt,it);return ot.scale.set(_t,mt,G),ot}const r=(j,H,q,Z,tt,it,_t,mt)=>o(j,i,H,q,Z,tt,it,_t,mt),a=(j,H,q,Z,tt,it,_t,mt,G)=>o(j,new ia(it,_t,mt,3,G),H,q,Z,tt),l="#ff912e",c="#ff593a",f="#137481",d="#fff7cf",h=new Qt("#ffcc35"),u=new Qt("#795123"),x=new ze({vertexColors:!0});x.onBeforeCompile=j=>{j.fragmentShader=j.fragmentShader.replace("#include <opaque_fragment>",`
      float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
      outgoingLight=outgoingLight*vec3(1.,.99,.91)+vec3(.15,.085,.012)*edge;
      #include <opaque_fragment>`)};const E=[[.001,.665,.001,0],[.23,.684,.21,0],[.42,.756,.396,.015],[.57,.914,.546,.028],[.635,1.118,.621,.052],[.62,1.354,.592,.065],[.556,1.55,.51,.048],[.46,1.767,.407,.012],[.358,1.946,.315,.029],[.308,2.076,.278,.104],[.301,2.181,.301,.161],[.28,2.299,.268,.184],[.219,2.395,.196,.189],[.122,2.445,.11,.186],[.001,2.463,.001,.18]],v=new Us(E.map(([j,H,q])=>new ut(j,H,q))),m=new Us(E.map(([j,H,q,Z])=>new ut(0,H,Z))),R=new Ln(1,80,78),P=R.attributes.position,S=new on(new Float32Array(P.count),1);R.setAttribute("patchDist",S);const T=new on(new Float32Array(P.count*3),3),y=Ds.smoothstep;for(let j=0;j<=78;j++){const H=1-j/78,{x:q,y:Z,z:tt}=v.getPoint(H);for(let it=0;it<=80;it++){const _t=it*ti/80,mt=-Ct(_t),G=Et(_t),ot=j*81+it,et=Math.exp(-(((Z-2.165)/.053)**2))*Math.max(0,G)**5;P.setXYZ(ot,q*mt,Z,m.getPoint(H).z+G*tt+.047*et);const rt=((Z-1.383)/.389)**2+(mt/.86)**2,at=h.clone().lerp(new Qt("#ffed56"),y(Z,1.7,2.43)*.69);at.lerp(new Qt("#e99522"),.68*(1-y(Z,.71,1.23))),S.setX(ot,G>0?rt:4),T.setXYZ(ot,at.r,at.g,at.b)}}R.setAttribute("color",T),R.computeVertexNormals();for(let j=0;j<=78;j++){const H=R.attributes.normal,q=j*81,Z=new ut().fromBufferAttribute(H,q).add(new ut().fromBufferAttribute(H,q+80)).normalize();for(let tt of[q,q+80])H.setXYZ(tt,Z.x,Z.y,Z.z)}const p=x.clone();p.onBeforeCompile=j=>{x.onBeforeCompile(j),j.vertexShader=`varying float bib;
`+j.vertexShader.replace("#include <begin_vertex>",`bib=patchDist;
#include <begin_vertex>`),j.vertexShader=`attribute float patchDist;
`+j.vertexShader,j.fragmentShader=`varying float bib;
`+j.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      diffuseColor.rgb=mix(vec3(1.,.822,.48),diffuseColor.rgb,smoothstep(.92,1.10,bib));`)},o(e,R,p,0,0,0);const _=[],g=[],b=[],D=[],O=[],I=new Us(Array.from({length:11},(j,H)=>{const q=(H-5)/5;return new ut(.107*q,2.162+.007*q*q,.509-.036*q*q)}));o(e,new Qr(I,30,.0069,8),"#512a16",0,0,0);function U(j,H){const tt=new ke,it=new on(new Float32Array(400*3),3),_t=new on(new Float32Array(it.count*3),3),mt=[];for(let Ut=0;Ut<=24;Ut++){const Nt=Ut/24,W=h.clone().lerp(u,y(Nt,H?.82:.51,1));for(let z=0;z<16;z++){const Q=Ut*16+z,lt=Ut*16+(z+1)%16;_t.setXYZ(Q,W.r,W.g,W.b),Ut<24&&mt.push(Q,lt,Q+16,lt,lt+16,Q+16)}}it.setUsage(Nd),tt.setIndex(mt),tt.setAttribute("position",it),tt.setAttribute("color",_t);const G=o(j,tt,x,0,0,0);G.frustumCulled=!1;const ot=new Us,et=new ut,rt=new ut,at=new ut,vt=new ut,pt=new ut,yt=H?[.046,.141,.161,.148,.13,.094,.064]:[.104,.218,.206,.184,.132,.081,.048];return Ut=>{ot.points=Ut,at.set(0,0,1);for(let Nt=0;Nt<=24;Nt++){const W=Nt/24;ot.getPoint(W,et),ot.getTangent(W,rt),vt.crossVectors(rt,at).normalize(),at.crossVectors(vt,rt).normalize();const z=Math.min(5,Math.floor(W*6)),Q=Ds.lerp(yt[z],yt[z+1],W*6-z);for(let lt=0;lt<16;lt++){const xt=lt*ti/16;pt.copy(et).addScaledVector(at,Ct(xt)*Q).addScaledVector(vt,Et(xt)*Q),it.setXYZ(Nt*16+lt,pt.x,pt.y,pt.z)}}it.needsUpdate=!0,tt.computeVertexNormals()}}for(let j of[-1,1]){const H=new mn;e.add(H),_.push(H),H.position.set(j*.174,2.297,.391),H.rotation.y=.48*j,r(H,"#638437",0,0,0,.083,.079,.051),r(H,"#96c578",0,0,.016,.074,.071,.047),r(H,"#0b1110",-j*.009,-.006,.052,.044,.046,.021),r(H,"#ecffe6",-.013-j*.01,.013,.072,.007,.007,.003);const q=new mn,Z=new mn;e.add(q),t.add(Z),O.push(q),g.push(Z),b.push(U(e,!0)),D.push(U(t,!1)),r(q,"#795022",0,.041,0,.091,.104,.064),r(q,"#795022",0,.001,0,.069,.07,.068);for(let tt=-1;tt<=2;tt++){const it=(tt-.5)*.039;r(q,"#704b21",it,.139-Math.abs(it)*.35,0,.024,.065-Math.abs(it)*.17,.032).rotation.z=-it*1.42}r(q,"#835528",j*.079,.06,.01,.033,.058,.037).rotation.z=-j*.54,r(Z,"#805123",0,.064,.052,.132,.072,.187);for(let tt=-1;tt<=1;tt++)r(Z,"#62401d",tt*.074,.043,.191-.024*Math.abs(tt),.052,.047,.106)}n.position.set(-.936,1.04,.083);function L(j,H,q,Z){let tt=o(n,new je(H,H,q,28),Z,0,0,j,1,1,1);tt.rotation.x=$/2}L(0,.18,1.26,M()),L(-.26,.195,.57,f),L(-.55,.219,.14,l),L(-.65,.251,.14,M()),L(-.73,.154,.031,"#112338"),L(-.756,.09,.023,l),L(.248,.217,.52,"#2caaac"),L(.425,.223,.068,d),L(.55,.28,.22,c),L(.672,.238,.054,l),L(.71,.18,.052,M()),L(.74,.134,.04,"#172335");for(let j of[-1,1])a(n,l,j*.181,0,-.43,.13,.34,.31,.04);a(n,M(),0,.235,.04,.087,.124,.23,.03);function M(){return"#253954"}const w=Fe(s,new ni(2.1,1.53),cu,0,0,0,!1);w.rotation.x=-$/2;let A=0,C=0,F=0,B=0,N=0,X=0,Y=0;return n.visible=!1,{root:t,shadow:w,gun:n,wave(){B=3.35,X=0},reset(j){B=F=X=N=C=0,Y=0,n.visible=j},fire(){F=1,B=0,X=1.62},update(j,H,q,Z,tt,it,_t){(Z||q>.1)&&(B=0),B=Math.max(0,B-H),X=Math.max(0,X-H),C=Ds.damp(C,q,14,H),Y=Ds.damp(Y,B>0?1:0,10,H),A+=H*(8+C*6.8),F=Math.max(0,F-H*4.5),N=Ds.damp(N,_t&&B<=0||X>0?1:0,24,H),n.visible=N>.09,n.scale.setScalar(N),n.rotation.x=it-.055-F*.42,n.position.z=.083-F*.24;const mt=Z?-.087:C*.121,G=.235*Y;e.position.y=-G+.071*C*Et(A)**2,e.rotation.set(mt-F*.065,.047*Et(j*1.53)+C*.106*Et(A)+.365*Y,-.031*C*Et(A)-.043*Y),e.scale.y=1+.006*Et(j*2.83);const ot=(j+1.13)%4.33;for(const et of _)et.scale.y=.08+.92*y(Math.abs(ot-.094),.009,.094);for(let et=0;et<2;et++){const rt=et?1:-1,at=Et(A+et*$)*C,vt=Z?.18+(et?.15:0):.24*Math.max(0,Ct(A+et*$))*C,pt=g[et],yt=O[et];pt.position.set(rt*(.255+.349*Y+.087*C),vt,Z?.16*rt:.406*at),pt.rotation.set(-.42*vt,rt*(.22+.35*Y),0);const Ut=pt.position.clone().add(new ut(0,.105,0));D[et]([new ut(rt*.245,.933-G,0),new ut(rt*(.291+.134*Y),.748-G,.018),new ut(rt*(.302+.363*Y),.493+.61*vt+.031*Y,.065+.306*at+.148*Y),Ut.clone().lerp(new ut(rt*(.31+.43*Y),.5+vt,.14+.31*at),.44),Ut]);const Nt=et?Y:0,W=et?0:N,z=new ut(rt*(.59+.116*Nt+.079*W+.063*C),1.31+.353*Nt-.091*W,.284-.192*at-.154*W),Q=new ut(rt*(.274+.396*C+.09*Y),1.307+.129*Y-.212*C,.661-.27*C-.352*at);Q.lerp(new ut(-.802,1.11,.165),W),Q.lerp(new ut(.996,1.945+.029*Ct(j*10),.239),Nt),yt.position.copy(Q),yt.rotation.set(.15+.074*at,0,rt*(1.446+1.363*C-.44*Y-1.29*W)-Nt*(1.58+.27*Et(j*11)));const lt=z.clone().lerp(Q,.45);lt.z+=.05*(1-Nt),b[et]([new ut(rt*.282,1.78,.032),new ut(rt*.49,1.642+.085*Nt,.088),z,lt,Q])}w.position.set(t.position.x,tt+.017,t.position.z),w.scale.setScalar((1+.22*Y)/(1+Math.max(0,t.position.y-tt)*.21))}}}class Bn{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){const t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){const t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){const e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new k);const e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new k);const n=this.elements,i=t.x,o=t.y,r=t.z;return e.x=n[0]*i+n[1]*o+n[2]*r,e.y=n[3]*i+n[4]*o+n[5]*r,e.z=n[6]*i+n[7]*o+n[8]*r,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new Bn);const n=this.elements,i=t.elements,o=e.elements,r=n[0],a=n[1],l=n[2],c=n[3],f=n[4],d=n[5],h=n[6],u=n[7],x=n[8],E=i[0],v=i[1],m=i[2],R=i[3],P=i[4],S=i[5],T=i[6],y=i[7],p=i[8];return o[0]=r*E+a*R+l*T,o[1]=r*v+a*P+l*y,o[2]=r*m+a*S+l*p,o[3]=c*E+f*R+d*T,o[4]=c*v+f*P+d*y,o[5]=c*m+f*S+d*p,o[6]=h*E+u*R+x*T,o[7]=h*v+u*P+x*y,o[8]=h*m+u*S+x*p,e}scale(t,e){e===void 0&&(e=new Bn);const n=this.elements,i=e.elements;for(let o=0;o!==3;o++)i[3*o+0]=t.x*n[3*o+0],i[3*o+1]=t.y*n[3*o+1],i[3*o+2]=t.z*n[3*o+2];return e}solve(t,e){e===void 0&&(e=new k);const n=3,i=4,o=[];let r,a;for(r=0;r<n*i;r++)o.push(0);for(r=0;r<3;r++)for(a=0;a<3;a++)o[r+i*a]=this.elements[r+3*a];o[3]=t.x,o[7]=t.y,o[11]=t.z;let l=3;const c=l;let f;const d=4;let h;do{if(r=c-l,o[r+i*r]===0){for(a=r+1;a<c;a++)if(o[r+i*a]!==0){f=d;do h=d-f,o[h+i*r]+=o[h+i*a];while(--f);break}}if(o[r+i*r]!==0)for(a=r+1;a<c;a++){const u=o[r+i*a]/o[r+i*r];f=d;do h=d-f,o[h+i*a]=h<=r?0:o[h+i*a]-o[h+i*r]*u;while(--f)}}while(--l);if(e.z=o[2*i+3]/o[2*i+2],e.y=(o[1*i+3]-o[1*i+2]*e.z)/o[1*i+1],e.x=(o[0*i+3]-o[0*i+2]*e.z-o[0*i+1]*e.y)/o[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new Bn);const e=3,n=6,i=A3;let o,r;for(o=0;o<3;o++)for(r=0;r<3;r++)i[o+n*r]=this.elements[o+3*r];i[3]=1,i[9]=0,i[15]=0,i[4]=0,i[10]=1,i[16]=0,i[5]=0,i[11]=0,i[17]=1;let a=3;const l=a;let c;const f=n;let d;do{if(o=l-a,i[o+n*o]===0){for(r=o+1;r<l;r++)if(i[o+n*r]!==0){c=f;do d=f-c,i[d+n*o]+=i[d+n*r];while(--c);break}}if(i[o+n*o]!==0)for(r=o+1;r<l;r++){const h=i[o+n*r]/i[o+n*o];c=f;do d=f-c,i[d+n*r]=d<=o?0:i[d+n*r]-i[d+n*o]*h;while(--c)}}while(--a);o=2;do{r=o-1;do{const h=i[o+n*r]/i[o+n*o];c=n;do d=n-c,i[d+n*r]=i[d+n*r]-i[d+n*o]*h;while(--c)}while(r--)}while(--o);o=2;do{const h=1/i[o+n*o];c=n;do d=n-c,i[d+n*o]=i[d+n*o]*h;while(--c)}while(o--);o=2;do{r=2;do{if(d=i[e+r+n*o],isNaN(d)||d===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(o,r,d)}while(r--)}while(o--);return t}setRotationFromQuaternion(t){const e=t.x,n=t.y,i=t.z,o=t.w,r=e+e,a=n+n,l=i+i,c=e*r,f=e*a,d=e*l,h=n*a,u=n*l,x=i*l,E=o*r,v=o*a,m=o*l,R=this.elements;return R[0]=1-(h+x),R[1]=f-m,R[2]=d+v,R[3]=f+m,R[4]=1-(c+x),R[5]=u-E,R[6]=d-v,R[7]=u+E,R[8]=1-(c+h),this}transpose(t){t===void 0&&(t=new Bn);const e=this.elements,n=t.elements;let i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}}const A3=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];class k{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new k);const n=t.x,i=t.y,o=t.z,r=this.x,a=this.y,l=this.z;return e.x=a*o-l*i,e.y=l*n-r*o,e.z=r*i-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new k(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new k(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new Bn([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){const t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){const o=1/i;this.x*=o,this.y*=o,this.z*=o}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new k);const e=this.x,n=this.y,i=this.z;let o=Math.sqrt(e*e+n*n+i*i);return o>0?(o=1/o,t.x=e*o,t.y=n*o,t.z=i*o):(t.x=1,t.y=0,t.z=0),t}length(){const t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){const e=this.x,n=this.y,i=this.z,o=t.x,r=t.y,a=t.z;return Math.sqrt((o-e)*(o-e)+(r-n)*(r-n)+(a-i)*(a-i))}distanceSquared(t){const e=this.x,n=this.y,i=this.z,o=t.x,r=t.y,a=t.z;return(o-e)*(o-e)+(r-n)*(r-n)+(a-i)*(a-i)}scale(t,e){e===void 0&&(e=new k);const n=this.x,i=this.y,o=this.z;return e.x=t*n,e.y=t*i,e.z=t*o,e}vmul(t,e){return e===void 0&&(e=new k),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new k),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new k),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){const n=this.length();if(n>0){const i=R3,o=1/n;i.set(this.x*o,this.y*o,this.z*o);const r=C3;Math.abs(i.x)<.9?(r.set(1,0,0),i.cross(r,t)):(r.set(0,1,0),i.cross(r,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){const i=this.x,o=this.y,r=this.z;n.x=i+(t.x-i)*e,n.y=o+(t.y-o)*e,n.z=r+(t.z-r)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(Jf),Jf.almostEquals(t,e)}clone(){return new k(this.x,this.y,this.z)}}k.ZERO=new k(0,0,0);k.UNIT_X=new k(1,0,0);k.UNIT_Y=new k(0,1,0);k.UNIT_Z=new k(0,0,1);const R3=new k,C3=new k,Jf=new k;class wn{constructor(t){t===void 0&&(t={}),this.lowerBound=new k,this.upperBound=new k,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){const o=this.lowerBound,r=this.upperBound,a=n;o.copy(t[0]),a&&a.vmult(o,o),r.copy(o);for(let l=1;l<t.length;l++){let c=t[l];a&&(a.vmult(c,Qf),c=Qf),c.x>r.x&&(r.x=c.x),c.x<o.x&&(o.x=c.x),c.y>r.y&&(r.y=c.y),c.y<o.y&&(o.y=c.y),c.z>r.z&&(r.z=c.z),c.z<o.z&&(o.z=c.z)}return e&&(e.vadd(o,o),e.vadd(r,r)),i&&(o.x-=i,o.y-=i,o.z-=i,r.x+=i,r.y+=i,r.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new wn().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){const e=this.lowerBound,n=this.upperBound,i=t.lowerBound,o=t.upperBound,r=i.x<=n.x&&n.x<=o.x||e.x<=o.x&&o.x<=n.x,a=i.y<=n.y&&n.y<=o.y||e.y<=o.y&&o.y<=n.y,l=i.z<=n.z&&n.z<=o.z||e.z<=o.z&&o.z<=n.z;return r&&a&&l}volume(){const t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){const e=this.lowerBound,n=this.upperBound,i=t.lowerBound,o=t.upperBound;return e.x<=i.x&&n.x>=o.x&&e.y<=i.y&&n.y>=o.y&&e.z<=i.z&&n.z>=o.z}getCorners(t,e,n,i,o,r,a,l){const c=this.lowerBound,f=this.upperBound;t.copy(c),e.set(f.x,c.y,c.z),n.set(f.x,f.y,c.z),i.set(c.x,f.y,f.z),o.set(f.x,c.y,f.z),r.set(c.x,f.y,c.z),a.set(c.x,c.y,f.z),l.copy(f)}toLocalFrame(t,e){const n=th,i=n[0],o=n[1],r=n[2],a=n[3],l=n[4],c=n[5],f=n[6],d=n[7];this.getCorners(i,o,r,a,l,c,f,d);for(let h=0;h!==8;h++){const u=n[h];t.pointToLocal(u,u)}return e.setFromPoints(n)}toWorldFrame(t,e){const n=th,i=n[0],o=n[1],r=n[2],a=n[3],l=n[4],c=n[5],f=n[6],d=n[7];this.getCorners(i,o,r,a,l,c,f,d);for(let h=0;h!==8;h++){const u=n[h];t.pointToWorld(u,u)}return e.setFromPoints(n)}overlapsRay(t){const{direction:e,from:n}=t,i=1/e.x,o=1/e.y,r=1/e.z,a=(this.lowerBound.x-n.x)*i,l=(this.upperBound.x-n.x)*i,c=(this.lowerBound.y-n.y)*o,f=(this.upperBound.y-n.y)*o,d=(this.lowerBound.z-n.z)*r,h=(this.upperBound.z-n.z)*r,u=Math.max(Math.max(Math.min(a,l),Math.min(c,f)),Math.min(d,h)),x=Math.min(Math.min(Math.max(a,l),Math.max(c,f)),Math.max(d,h));return!(x<0||u>x)}}const Qf=new k,th=[new k,new k,new k,new k,new k,new k,new k,new k];class eh{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){const o=i;i=n,n=o}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:o}=e;if(o>i){const r=o;o=i,i=r}this.matrix[(i*(i+1)>>1)+o-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}}class Mu{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;const n=this._listeners;if(n[t]===void 0)return this;const i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;const n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,o=n.length;i<o;i++)n[i].call(this,t)}return this}}class We{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){const n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new k),this.normalize();const e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){const n=P3,i=L3;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{const n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new We);const n=this.x,i=this.y,o=this.z,r=this.w,a=t.x,l=t.y,c=t.z,f=t.w;return e.x=n*f+r*a+i*c-o*l,e.y=i*f+r*l+o*a-n*c,e.z=o*f+r*c+n*l-i*a,e.w=r*f-n*a-i*l-o*c,e}inverse(t){t===void 0&&(t=new We);const e=this.x,n=this.y,i=this.z,o=this.w;this.conjugate(t);const r=1/(e*e+n*n+i*i+o*o);return t.x*=r,t.y*=r,t.z*=r,t.w*=r,t}conjugate(t){return t===void 0&&(t=new We),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){const t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new k);const n=t.x,i=t.y,o=t.z,r=this.x,a=this.y,l=this.z,c=this.w,f=c*n+a*o-l*i,d=c*i+l*n-r*o,h=c*o+r*i-a*n,u=-r*n-a*i-l*o;return e.x=f*c+u*-r+d*-l-h*-a,e.y=d*c+u*-a+h*-r-f*-l,e.z=h*c+u*-l+f*-a-d*-r,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,o;const r=this.x,a=this.y,l=this.z,c=this.w;switch(e){case"YZX":const f=r*a+l*c;if(f>.499&&(n=2*Math.atan2(r,c),i=Math.PI/2,o=0),f<-.499&&(n=-2*Math.atan2(r,c),i=-Math.PI/2,o=0),n===void 0){const d=r*r,h=a*a,u=l*l;n=Math.atan2(2*a*c-2*r*l,1-2*h-2*u),i=Math.asin(2*f),o=Math.atan2(2*r*c-2*a*l,1-2*d-2*u)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=o}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");const o=Math.cos(t/2),r=Math.cos(e/2),a=Math.cos(n/2),l=Math.sin(t/2),c=Math.sin(e/2),f=Math.sin(n/2);return i==="XYZ"?(this.x=l*r*a+o*c*f,this.y=o*c*a-l*r*f,this.z=o*r*f+l*c*a,this.w=o*r*a-l*c*f):i==="YXZ"?(this.x=l*r*a+o*c*f,this.y=o*c*a-l*r*f,this.z=o*r*f-l*c*a,this.w=o*r*a+l*c*f):i==="ZXY"?(this.x=l*r*a-o*c*f,this.y=o*c*a+l*r*f,this.z=o*r*f+l*c*a,this.w=o*r*a-l*c*f):i==="ZYX"?(this.x=l*r*a-o*c*f,this.y=o*c*a+l*r*f,this.z=o*r*f-l*c*a,this.w=o*r*a+l*c*f):i==="YZX"?(this.x=l*r*a+o*c*f,this.y=o*c*a+l*r*f,this.z=o*r*f-l*c*a,this.w=o*r*a-l*c*f):i==="XZY"&&(this.x=l*r*a-o*c*f,this.y=o*c*a-l*r*f,this.z=o*r*f+l*c*a,this.w=o*r*a+l*c*f),this}clone(){return new We(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new We);const i=this.x,o=this.y,r=this.z,a=this.w;let l=t.x,c=t.y,f=t.z,d=t.w,h,u,x,E,v;return u=i*l+o*c+r*f+a*d,u<0&&(u=-u,l=-l,c=-c,f=-f,d=-d),1-u>1e-6?(h=Math.acos(u),x=Math.sin(h),E=Math.sin((1-e)*h)/x,v=Math.sin(e*h)/x):(E=1-e,v=e),n.x=E*i+v*l,n.y=E*o+v*c,n.z=E*r+v*f,n.w=E*a+v*d,n}integrate(t,e,n,i){i===void 0&&(i=new We);const o=t.x*n.x,r=t.y*n.y,a=t.z*n.z,l=this.x,c=this.y,f=this.z,d=this.w,h=e*.5;return i.x+=h*(o*d+r*f-a*c),i.y+=h*(r*d+a*l-o*f),i.z+=h*(a*d+o*c-r*l),i.w+=h*(-o*l-r*c-a*f),i}}const P3=new k,L3=new k,I3={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256};class zt{constructor(t){t===void 0&&(t={}),this.id=zt.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}}zt.idCounter=0;zt.types=I3;class ue{constructor(t){t===void 0&&(t={}),this.position=new k,this.quaternion=new We,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return ue.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return ue.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new k),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new k),n.vsub(t,i),e.conjugate(nh),nh.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new k),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new k),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new k),e.w*=-1,e.vmult(n,i),e.w*=-1,i}}const nh=new We;class Eo extends zt{constructor(t){t===void 0&&(t={});const{vertices:e=[],faces:n=[],normals:i=[],axes:o,boundingSphereRadius:r}=t;super({type:zt.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),r?this.boundingSphereRadius=r:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=o?o.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){const t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;const i=new k;for(let o=0;o!==t.length;o++){const r=t[o],a=r.length;for(let l=0;l!==a;l++){const c=(l+1)%a;e[r[l]].vsub(e[r[c]],i),i.normalize();let f=!1;for(let d=0;d!==n.length;d++)if(n[d].almostEquals(i)||n[d].almostEquals(i)){f=!0;break}f||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);const e=this.faceNormals[t]||new k;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;const n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){const n=this.faces[t],i=this.vertices[n[0]],o=this.vertices[n[1]],r=this.vertices[n[2]];Eo.computeNormal(i,o,r,e)}static computeNormal(t,e,n,i){const o=new k,r=new k;e.vsub(t,r),n.vsub(e,o),o.cross(r,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,o,r,a,l,c){const f=new k;let d=-1,h=-Number.MAX_VALUE;for(let x=0;x<n.faces.length;x++){f.copy(n.faceNormals[x]),o.vmult(f,f);const E=f.dot(r);E>h&&(h=E,d=x)}const u=[];for(let x=0;x<n.faces[d].length;x++){const E=n.vertices[n.faces[d][x]],v=new k;v.copy(E),o.vmult(v,v),i.vadd(v,v),u.push(v)}d>=0&&this.clipFaceAgainstHull(r,t,e,u,a,l,c)}findSeparatingAxis(t,e,n,i,o,r,a,l){const c=new k,f=new k,d=new k,h=new k,u=new k,x=new k;let E=Number.MAX_VALUE;const v=this;if(v.uniqueAxes)for(let m=0;m!==v.uniqueAxes.length;m++){n.vmult(v.uniqueAxes[m],c);const R=v.testSepAxis(c,t,e,n,i,o);if(R===!1)return!1;R<E&&(E=R,r.copy(c))}else{const m=a?a.length:v.faces.length;for(let R=0;R<m;R++){const P=a?a[R]:R;c.copy(v.faceNormals[P]),n.vmult(c,c);const S=v.testSepAxis(c,t,e,n,i,o);if(S===!1)return!1;S<E&&(E=S,r.copy(c))}}if(t.uniqueAxes)for(let m=0;m!==t.uniqueAxes.length;m++){o.vmult(t.uniqueAxes[m],f);const R=v.testSepAxis(f,t,e,n,i,o);if(R===!1)return!1;R<E&&(E=R,r.copy(f))}else{const m=l?l.length:t.faces.length;for(let R=0;R<m;R++){const P=l?l[R]:R;f.copy(t.faceNormals[P]),o.vmult(f,f);const S=v.testSepAxis(f,t,e,n,i,o);if(S===!1)return!1;S<E&&(E=S,r.copy(f))}}for(let m=0;m!==v.uniqueEdges.length;m++){n.vmult(v.uniqueEdges[m],h);for(let R=0;R!==t.uniqueEdges.length;R++)if(o.vmult(t.uniqueEdges[R],u),h.cross(u,x),!x.almostZero()){x.normalize();const P=v.testSepAxis(x,t,e,n,i,o);if(P===!1)return!1;P<E&&(E=P,r.copy(x))}}return i.vsub(e,d),d.dot(r)>0&&r.negate(r),!0}testSepAxis(t,e,n,i,o,r){const a=this;Eo.project(a,t,n,i,Za),Eo.project(e,t,o,r,Ka);const l=Za[0],c=Za[1],f=Ka[0],d=Ka[1];if(l<d||f<c)return!1;const h=l-d,u=f-c;return h<u?h:u}calculateLocalInertia(t,e){const n=new k,i=new k;this.computeLocalAABB(i,n);const o=n.x-i.x,r=n.y-i.y,a=n.z-i.z;e.x=1/12*t*(2*r*2*r+2*a*2*a),e.y=1/12*t*(2*o*2*o+2*a*2*a),e.z=1/12*t*(2*r*2*r+2*o*2*o)}getPlaneConstantOfFace(t){const e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,o,r,a){const l=new k,c=new k,f=new k,d=new k,h=new k,u=new k,x=new k,E=new k,v=this,m=[],R=i,P=m;let S=-1,T=Number.MAX_VALUE;for(let b=0;b<v.faces.length;b++){l.copy(v.faceNormals[b]),n.vmult(l,l);const D=l.dot(t);D<T&&(T=D,S=b)}if(S<0)return;const y=v.faces[S];y.connectedFaces=[];for(let b=0;b<v.faces.length;b++)for(let D=0;D<v.faces[b].length;D++)y.indexOf(v.faces[b][D])!==-1&&b!==S&&y.connectedFaces.indexOf(b)===-1&&y.connectedFaces.push(b);const p=y.length;for(let b=0;b<p;b++){const D=v.vertices[y[b]],O=v.vertices[y[(b+1)%p]];D.vsub(O,c),f.copy(c),n.vmult(f,f),e.vadd(f,f),d.copy(this.faceNormals[S]),n.vmult(d,d),e.vadd(d,d),f.cross(d,h),h.negate(h),u.copy(D),n.vmult(u,u),e.vadd(u,u);const I=y.connectedFaces[b];x.copy(this.faceNormals[I]);const U=this.getPlaneConstantOfFace(I);E.copy(x),n.vmult(E,E);const L=U-E.dot(e);for(this.clipFaceAgainstPlane(R,P,E,L);R.length;)R.shift();for(;P.length;)R.push(P.shift())}x.copy(this.faceNormals[S]);const _=this.getPlaneConstantOfFace(S);E.copy(x),n.vmult(E,E);const g=_-E.dot(e);for(let b=0;b<R.length;b++){let D=E.dot(R[b])+g;if(D<=o&&(console.log(`clamped: depth=${D} to minDist=${o}`),D=o),D<=r){const O=R[b];if(D<=1e-6){const I={point:O,normal:E,depth:D};a.push(I)}}}}clipFaceAgainstPlane(t,e,n,i){let o,r;const a=t.length;if(a<2)return e;let l=t[t.length-1],c=t[0];o=n.dot(l)+i;for(let f=0;f<a;f++){if(c=t[f],r=n.dot(c)+i,o<0)if(r<0){const d=new k;d.copy(c),e.push(d)}else{const d=new k;l.lerp(c,o/(o-r),d),e.push(d)}else if(r<0){const d=new k;l.lerp(c,o/(o-r),d),e.push(d),e.push(c)}l=c,o=r}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new k);const n=this.vertices,i=this.worldVertices;for(let o=0;o!==this.vertices.length;o++)e.vmult(n[o],i[o]),t.vadd(i[o],i[o]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){const n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){const o=n[i];o.x<t.x?t.x=o.x:o.x>e.x&&(e.x=o.x),o.y<t.y?t.y=o.y:o.y>e.y&&(e.y=o.y),o.z<t.z?t.z=o.z:o.z>e.z&&(e.z=o.z)}}computeWorldFaceNormals(t){const e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new k);const n=this.faceNormals,i=this.worldFaceNormals;for(let o=0;o!==e;o++)t.vmult(n[o],i[o]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0;const e=this.vertices;for(let n=0;n!==e.length;n++){const i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){const o=this.vertices;let r,a,l,c,f,d,h=new k;for(let u=0;u<o.length;u++){h.copy(o[u]),e.vmult(h,h),t.vadd(h,h);const x=h;(r===void 0||x.x<r)&&(r=x.x),(c===void 0||x.x>c)&&(c=x.x),(a===void 0||x.y<a)&&(a=x.y),(f===void 0||x.y>f)&&(f=x.y),(l===void 0||x.z<l)&&(l=x.z),(d===void 0||x.z>d)&&(d=x.z)}n.set(r,a,l),i.set(c,f,d)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new k);const e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){const n=this.vertices.length,i=this.vertices;if(e){for(let o=0;o<n;o++){const r=i[o];e.vmult(r,r)}for(let o=0;o<this.faceNormals.length;o++){const r=this.faceNormals[o];e.vmult(r,r)}}if(t)for(let o=0;o<n;o++){const r=i[o];r.vadd(t,r)}}pointIsInside(t){const e=this.vertices,n=this.faces,i=this.faceNormals,o=new k;this.getAveragePointLocal(o);for(let r=0;r<this.faces.length;r++){let a=i[r];const l=e[n[r][0]],c=new k;t.vsub(l,c);const f=a.dot(c),d=new k;o.vsub(l,d);const h=a.dot(d);if(f<0&&h>0||f>0&&h<0)return!1}return-1}static project(t,e,n,i,o){const r=t.vertices.length,a=D3;let l=0,c=0;const f=N3,d=t.vertices;f.setZero(),ue.vectorToLocalFrame(n,i,e,a),ue.pointToLocalFrame(n,i,f,f);const h=f.dot(a);c=l=d[0].dot(a);for(let u=1;u<r;u++){const x=d[u].dot(a);x>l&&(l=x),x<c&&(c=x)}if(c-=h,l-=h,c>l){const u=c;c=l,l=u}o[0]=l,o[1]=c}}const Za=[],Ka=[];new k;const D3=new k,N3=new k;class Vo extends zt{constructor(t){super({type:zt.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){const t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=k,o=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],r=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],l=new Eo({vertices:o,faces:r,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new k),Vo.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){const i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){const n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let o=0;o!==n.length;o++)e.vmult(n[o],n[o]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){const i=this.halfExtents,o=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let r=0;r<o.length;r++)Ii.set(o[r][0],o[r][1],o[r][2]),e.vmult(Ii,Ii),t.vadd(Ii,Ii),n(Ii.x,Ii.y,Ii.z)}calculateWorldAABB(t,e,n,i){const o=this.halfExtents;qn[0].set(o.x,o.y,o.z),qn[1].set(-o.x,o.y,o.z),qn[2].set(-o.x,-o.y,o.z),qn[3].set(-o.x,-o.y,-o.z),qn[4].set(o.x,-o.y,-o.z),qn[5].set(o.x,o.y,-o.z),qn[6].set(-o.x,o.y,-o.z),qn[7].set(o.x,-o.y,o.z);const r=qn[0];e.vmult(r,r),t.vadd(r,r),i.copy(r),n.copy(r);for(let a=1;a<8;a++){const l=qn[a];e.vmult(l,l),t.vadd(l,l);const c=l.x,f=l.y,d=l.z;c>i.x&&(i.x=c),f>i.y&&(i.y=f),d>i.z&&(i.z=d),c<n.x&&(n.x=c),f<n.y&&(n.y=f),d<n.z&&(n.z=d)}}}const Ii=new k,qn=[new k,new k,new k,new k,new k,new k,new k,new k],bc={DYNAMIC:1,STATIC:2,KINEMATIC:4},wc={AWAKE:0,SLEEPY:1,SLEEPING:2};class Ot extends Mu{constructor(t){t===void 0&&(t={}),super(),this.id=Ot.idCounter++,this.index=-1,this.world=null,this.vlambda=new k,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new k,this.previousPosition=new k,this.interpolatedPosition=new k,this.initPosition=new k,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new k,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new k,this.force=new k;const e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?Ot.STATIC:Ot.DYNAMIC,typeof t.type==typeof Ot.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=Ot.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new k,this.quaternion=new We,this.initQuaternion=new We,this.previousQuaternion=new We,this.interpolatedQuaternion=new We,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new k,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new k,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new k,this.invInertia=new k,this.invInertiaWorld=new Bn,this.invMassSolve=0,this.invInertiaSolve=new k,this.invInertiaWorldSolve=new Bn,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new k(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new k(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new wn,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new k,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){const t=this.sleepState;this.sleepState=Ot.AWAKE,this.wakeUpAfterNarrowphase=!1,t===Ot.SLEEPING&&this.dispatchEvent(Ot.wakeupEvent)}sleep(){this.sleepState=Ot.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){const e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===Ot.AWAKE&&n<i?(this.sleepState=Ot.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(Ot.sleepyEvent)):e===Ot.SLEEPY&&n>i?this.wakeUp():e===Ot.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(Ot.sleepEvent))}}updateSolveMassProperties(){this.sleepState===Ot.SLEEPING||this.type===Ot.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new k),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new k),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new k),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new k),this.quaternion.vmult(t,e),e}addShape(t,e,n){const i=new k,o=new We;return e&&i.copy(e),n&&o.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(o),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){const e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){const t=this.shapes,e=this.shapeOffsets,n=t.length;let i=0;for(let o=0;o!==n;o++){const r=t[o];r.updateBoundingSphereRadius();const a=e[o].length(),l=r.boundingSphereRadius;a+l>i&&(i=a+l)}this.boundingRadius=i}updateAABB(){const t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,o=U3,r=F3,a=this.quaternion,l=this.aabb,c=O3;for(let f=0;f!==i;f++){const d=t[f];a.vmult(e[f],o),o.vadd(this.position,o),a.mult(n[f],r),d.calculateWorldAABB(o,r,c.lowerBound,c.upperBound),f===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){const e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){const n=z3,i=B3;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new k),this.type!==Ot.DYNAMIC)return;this.sleepState===Ot.SLEEPING&&this.wakeUp();const n=k3;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new k),this.type!==Ot.DYNAMIC)return;const n=V3,i=H3;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===Ot.DYNAMIC&&(this.sleepState===Ot.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new k),this.type!==Ot.DYNAMIC)return;this.sleepState===Ot.SLEEPING&&this.wakeUp();const n=e,i=G3;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);const o=W3;n.cross(t,o),this.invInertiaWorld.vmult(o,o),this.angularVelocity.vadd(o,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new k),this.type!==Ot.DYNAMIC)return;const n=X3,i=q3;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){const t=j3;this.invMass=this.mass>0?1/this.mass:0;const e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Vo.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){const n=new k;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===Ot.DYNAMIC||this.type===Ot.KINEMATIC)||this.sleepState===Ot.SLEEPING)return;const i=this.velocity,o=this.angularVelocity,r=this.position,a=this.force,l=this.torque,c=this.quaternion,f=this.invMass,d=this.invInertiaWorld,h=this.linearFactor,u=f*t;i.x+=a.x*u*h.x,i.y+=a.y*u*h.y,i.z+=a.z*u*h.z;const x=d.elements,E=this.angularFactor,v=l.x*E.x,m=l.y*E.y,R=l.z*E.z;o.x+=t*(x[0]*v+x[1]*m+x[2]*R),o.y+=t*(x[3]*v+x[4]*m+x[5]*R),o.z+=t*(x[6]*v+x[7]*m+x[8]*R),r.x+=i.x*t,r.y+=i.y*t,r.z+=i.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}}Ot.idCounter=0;Ot.COLLIDE_EVENT_NAME="collide";Ot.DYNAMIC=bc.DYNAMIC;Ot.STATIC=bc.STATIC;Ot.KINEMATIC=bc.KINEMATIC;Ot.AWAKE=wc.AWAKE;Ot.SLEEPY=wc.SLEEPY;Ot.SLEEPING=wc.SLEEPING;Ot.wakeupEvent={type:"wakeup"};Ot.sleepyEvent={type:"sleepy"};Ot.sleepEvent={type:"sleep"};const U3=new k,F3=new We,O3=new wn,z3=new Bn,B3=new Bn;new Bn;const k3=new k,V3=new k,H3=new k,G3=new k,W3=new k,X3=new k,q3=new k,j3=new k;class Su{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&Ot.STATIC)!==0||t.sleepState===Ot.SLEEPING)&&((e.type&Ot.STATIC)!==0||e.sleepState===Ot.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){const o=Y3;e.position.vsub(t.position,o);const r=(t.boundingRadius+e.boundingRadius)**2;o.lengthSquared()<r&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){const n=Z3,i=K3,o=$3,r=t.length;for(let a=0;a!==r;a++)i[a]=t[a],o[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==r;a++){const l=i[a].id,c=o[a].id,f=l<c?`${l},${c}`:`${c},${l}`;n[f]=a,n.keys.push(f)}for(let a=0;a!==n.keys.length;a++){const l=n.keys.pop(),c=n[l];t.push(i[c]),e.push(o[c]),delete n[l]}}setWorld(t){}static boundingSphereCheck(t,e){const n=new k;t.position.vsub(e.position,n);const i=t.shapes[0],o=e.shapes[0];return Math.pow(i.boundingSphereRadius+o.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}}const Y3=new k;new k;new We;new k;const Z3={keys:[]},K3=[],$3=[];new k;new k;new k;class J3 extends Su{constructor(){super()}collisionPairs(t,e,n){const i=t.bodies,o=i.length;let r,a;for(let l=0;l!==o;l++)for(let c=0;c!==l;c++)r=i[l],a=i[c],this.needBroadphaseCollision(r,a)&&this.intersectionTest(r,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){const o=t.bodies[i];o.aabbNeedsUpdate&&o.updateAABB(),o.aabb.overlaps(e)&&n.push(o)}return n}}class jr{constructor(){this.rayFromWorld=new k,this.rayToWorld=new k,this.hitNormalWorld=new k,this.hitPointWorld=new k,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,o,r,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=o,this.body=r,this.distance=a}}let bu,wu,Eu,Tu,Au,Ru,Cu;const Ec={CLOSEST:1,ANY:2,ALL:4};bu=zt.types.SPHERE;wu=zt.types.PLANE;Eu=zt.types.BOX;Tu=zt.types.CYLINDER;Au=zt.types.CONVEXPOLYHEDRON;Ru=zt.types.HEIGHTFIELD;Cu=zt.types.TRIMESH;class Ge{get[bu](){return this._intersectSphere}get[wu](){return this._intersectPlane}get[Eu](){return this._intersectBox}get[Tu](){return this._intersectConvex}get[Au](){return this._intersectConvex}get[Ru](){return this._intersectHeightfield}get[Cu](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new k),e===void 0&&(e=new k),this.from=t.clone(),this.to=e.clone(),this.direction=new k,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=Ge.ANY,this.result=new jr,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||Ge.ANY,this.result=e.result||new jr,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(ih),$a.length=0,t.broadphase.aabbQuery(t,ih,$a),this.intersectBodies($a),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());const n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;const i=Q3,o=tv;for(let r=0,a=t.shapes.length;r<a;r++){const l=t.shapes[r];if(!(n&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[r],o),t.quaternion.vmult(t.shapeOffsets[r],i),i.vadd(t.position,i),this.intersectShape(l,o,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){const o=this.from;if(pv(o,this.direction,n)>t.boundingSphereRadius)return;const a=this[t.type];a&&a.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,o){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,o)}_intersectPlane(t,e,n,i,o){const r=this.from,a=this.to,l=this.direction,c=new k(0,0,1);e.vmult(c,c);const f=new k;r.vsub(n,f);const d=f.dot(c);a.vsub(n,f);const h=f.dot(c);if(d*h>0||r.distanceTo(a)<d)return;const u=c.dot(l);if(Math.abs(u)<this.precision)return;const x=new k,E=new k,v=new k;r.vsub(n,x);const m=-c.dot(x)/u;l.scale(m,E),r.vadd(E,v),this.reportIntersection(c,v,o,i,-1)}getAABB(t){const{lowerBound:e,upperBound:n}=t,i=this.to,o=this.from;e.x=Math.min(i.x,o.x),e.y=Math.min(i.y,o.y),e.z=Math.min(i.z,o.z),n.x=Math.max(i.x,o.x),n.y=Math.max(i.y,o.y),n.z=Math.max(i.z,o.z)}_intersectHeightfield(t,e,n,i,o){t.data,t.elementSize;const r=ev;r.from.copy(this.from),r.to.copy(this.to),ue.pointToLocalFrame(n,e,r.from,r.from),ue.pointToLocalFrame(n,e,r.to,r.to),r.updateDirection();const a=nv;let l,c,f,d;l=c=0,f=d=t.data.length-1;const h=new wn;r.getAABB(h),t.getIndexOfPosition(h.lowerBound.x,h.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),t.getIndexOfPosition(h.upperBound.x,h.upperBound.y,a,!0),f=Math.min(f,a[0]+1),d=Math.min(d,a[1]+1);for(let u=l;u<f;u++)for(let x=c;x<d;x++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(u,x,h),!!h.overlapsRay(r)){if(t.getConvexTrianglePillar(u,x,!1),ue.pointToWorldFrame(n,e,t.pillarOffset,Cr),this._intersectConvex(t.pillarConvex,e,Cr,i,o,sh),this.result.shouldStop)return;t.getConvexTrianglePillar(u,x,!0),ue.pointToWorldFrame(n,e,t.pillarOffset,Cr),this._intersectConvex(t.pillarConvex,e,Cr,i,o,sh)}}}_intersectSphere(t,e,n,i,o){const r=this.from,a=this.to,l=t.radius,c=(a.x-r.x)**2+(a.y-r.y)**2+(a.z-r.z)**2,f=2*((a.x-r.x)*(r.x-n.x)+(a.y-r.y)*(r.y-n.y)+(a.z-r.z)*(r.z-n.z)),d=(r.x-n.x)**2+(r.y-n.y)**2+(r.z-n.z)**2-l**2,h=f**2-4*c*d,u=iv,x=sv;if(!(h<0))if(h===0)r.lerp(a,h,u),u.vsub(n,x),x.normalize(),this.reportIntersection(x,u,o,i,-1);else{const E=(-f-Math.sqrt(h))/(2*c),v=(-f+Math.sqrt(h))/(2*c);if(E>=0&&E<=1&&(r.lerp(a,E,u),u.vsub(n,x),x.normalize(),this.reportIntersection(x,u,o,i,-1)),this.result.shouldStop)return;v>=0&&v<=1&&(r.lerp(a,v,u),u.vsub(n,x),x.normalize(),this.reportIntersection(x,u,o,i,-1))}}_intersectConvex(t,e,n,i,o,r){const a=ov,l=oh,c=r&&r.faceList||null,f=t.faces,d=t.vertices,h=t.faceNormals,u=this.direction,x=this.from,E=this.to,v=x.distanceTo(E),m=c?c.length:f.length,R=this.result;for(let P=0;!R.shouldStop&&P<m;P++){const S=c?c[P]:P,T=f[S],y=h[S],p=e,_=n;l.copy(d[T[0]]),p.vmult(l,l),l.vadd(_,l),l.vsub(x,l),p.vmult(y,a);const g=u.dot(a);if(Math.abs(g)<this.precision)continue;const b=a.dot(l)/g;if(!(b<0)){u.scale(b,dn),dn.vadd(x,dn),Un.copy(d[T[0]]),p.vmult(Un,Un),_.vadd(Un,Un);for(let D=1;!R.shouldStop&&D<T.length-1;D++){jn.copy(d[T[D]]),Yn.copy(d[T[D+1]]),p.vmult(jn,jn),p.vmult(Yn,Yn),_.vadd(jn,jn),_.vadd(Yn,Yn);const O=dn.distanceTo(x);!(Ge.pointInTriangle(dn,Un,jn,Yn)||Ge.pointInTriangle(dn,jn,Un,Yn))||O>v||this.reportIntersection(a,dn,o,i,S)}}}}_intersectTrimesh(t,e,n,i,o,r){const a=rv,l=uv,c=dv,f=oh,d=av,h=lv,u=cv,x=hv,E=fv,v=t.indices;t.vertices;const m=this.from,R=this.to,P=this.direction;c.position.copy(n),c.quaternion.copy(e),ue.vectorToLocalFrame(n,e,P,d),ue.pointToLocalFrame(n,e,m,h),ue.pointToLocalFrame(n,e,R,u),u.x*=t.scale.x,u.y*=t.scale.y,u.z*=t.scale.z,h.x*=t.scale.x,h.y*=t.scale.y,h.z*=t.scale.z,u.vsub(h,d),d.normalize();const S=h.distanceSquared(u);t.tree.rayQuery(this,c,l);for(let T=0,y=l.length;!this.result.shouldStop&&T!==y;T++){const p=l[T];t.getNormal(p,a),t.getVertex(v[p*3],Un),Un.vsub(h,f);const _=d.dot(a),g=a.dot(f)/_;if(g<0)continue;d.scale(g,dn),dn.vadd(h,dn),t.getVertex(v[p*3+1],jn),t.getVertex(v[p*3+2],Yn);const b=dn.distanceSquared(h);!(Ge.pointInTriangle(dn,jn,Un,Yn)||Ge.pointInTriangle(dn,Un,jn,Yn))||b>S||(ue.vectorToWorldFrame(e,a,E),ue.pointToWorldFrame(n,e,dn,x),this.reportIntersection(E,x,o,i,p))}l.length=0}reportIntersection(t,e,n,i,o){const r=this.from,a=this.to,l=r.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof o<"u"?o:-1,this.mode){case Ge.ALL:this.hasHit=!0,c.set(r,a,t,e,n,i,l),c.hasHit=!0,this.callback(c);break;case Ge.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(r,a,t,e,n,i,l));break;case Ge.ANY:this.hasHit=!0,c.hasHit=!0,c.set(r,a,t,e,n,i,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,ns),n.vsub(e,po),t.vsub(e,Ja);const o=ns.dot(ns),r=ns.dot(po),a=ns.dot(Ja),l=po.dot(po),c=po.dot(Ja);let f,d;return(f=l*a-r*c)>=0&&(d=o*c-r*a)>=0&&f+d<o*l-r*r}}Ge.CLOSEST=Ec.CLOSEST;Ge.ANY=Ec.ANY;Ge.ALL=Ec.ALL;const ih=new wn,$a=[],po=new k,Ja=new k,Q3=new k,tv=new We,dn=new k,Un=new k,jn=new k,Yn=new k;new k;new jr;const sh={faceList:[0]},Cr=new k,ev=new Ge,nv=[],iv=new k,sv=new k,ov=new k;new k;new k;const oh=new k,rv=new k,av=new k,lv=new k,cv=new k,fv=new k,hv=new k;new wn;const uv=[],dv=new ue,ns=new k,Pr=new k;function pv(s,t,e){e.vsub(s,ns);const n=ns.dot(t);return t.scale(n,Pr),Pr.vadd(s,Pr),e.distanceTo(Pr)}class Os extends Su{static checkBounds(t,e,n){let i,o;n===0?(i=t.position.x,o=e.position.x):n===1?(i=t.position.y,o=e.position.y):n===2&&(i=t.position.z,o=e.position.z);const r=t.boundingRadius,a=e.boundingRadius,l=i+r;return o-a<l}static insertionSortX(t){for(let e=1,n=t.length;e<n;e++){const i=t[e];let o;for(o=e-1;o>=0&&!(t[o].aabb.lowerBound.x<=i.aabb.lowerBound.x);o--)t[o+1]=t[o];t[o+1]=i}return t}static insertionSortY(t){for(let e=1,n=t.length;e<n;e++){const i=t[e];let o;for(o=e-1;o>=0&&!(t[o].aabb.lowerBound.y<=i.aabb.lowerBound.y);o--)t[o+1]=t[o];t[o+1]=i}return t}static insertionSortZ(t){for(let e=1,n=t.length;e<n;e++){const i=t[e];let o;for(o=e-1;o>=0&&!(t[o].aabb.lowerBound.z<=i.aabb.lowerBound.z);o--)t[o+1]=t[o];t[o+1]=i}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;const e=this.axisList;this._addBodyHandler=n=>{e.push(n.body)},this._removeBodyHandler=n=>{const i=e.indexOf(n.body);i!==-1&&e.splice(i,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,n){const i=this.axisList,o=i.length,r=this.axisIndex;let a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==o;a++){const c=i[a];for(l=a+1;l<o;l++){const f=i[l];if(this.needBroadphaseCollision(c,f)){if(!Os.checkBounds(c,f,r))break;this.intersectionTest(c,f,e,n)}}}}sortList(){const t=this.axisList,e=this.axisIndex,n=t.length;for(let i=0;i!==n;i++){const o=t[i];o.aabbNeedsUpdate&&o.updateAABB()}e===0?Os.insertionSortX(t):e===1?Os.insertionSortY(t):e===2&&Os.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,n=0,i=0,o=0,r=0;const a=this.axisList,l=a.length,c=1/l;for(let u=0;u!==l;u++){const x=a[u],E=x.position.x;t+=E,e+=E*E;const v=x.position.y;n+=v,i+=v*v;const m=x.position.z;o+=m,r+=m*m}const f=e-t*t*c,d=i-n*n*c,h=r-o*o*c;f>d?f>h?this.axisIndex=0:this.axisIndex=2:d>h?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);const i=this.axisIndex;let o="x";i===1&&(o="y"),i===2&&(o="z");const r=this.axisList;e.lowerBound[o],e.upperBound[o];for(let a=0;a<r.length;a++){const l=r[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(e)&&n.push(l)}return n}}class mv{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}}class rh{constructor(){this.spatial=new k,this.rotational=new k}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}}class tr{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=tr.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new rh,this.jacobianElementB=new rh,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){const i=e,o=t,r=n;this.a=4/(r*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(r*r*o*(1+4*i))}computeB(t,e,n){const i=this.computeGW(),o=this.computeGq(),r=this.computeGiMf();return-o*t-i*e-r*n}computeGq(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,o=n.position,r=i.position;return t.spatial.dot(o)+e.spatial.dot(r)}computeGW(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,o=n.velocity,r=i.velocity,a=n.angularVelocity,l=i.angularVelocity;return t.multiplyVectors(o,a)+e.multiplyVectors(r,l)}computeGWlambda(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,o=n.vlambda,r=i.vlambda,a=n.wlambda,l=i.wlambda;return t.multiplyVectors(o,a)+e.multiplyVectors(r,l)}computeGiMf(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,o=n.force,r=n.torque,a=i.force,l=i.torque,c=n.invMassSolve,f=i.invMassSolve;return o.scale(c,ah),a.scale(f,lh),n.invInertiaWorldSolve.vmult(r,ch),i.invInertiaWorldSolve.vmult(l,fh),t.multiplyVectors(ah,ch)+e.multiplyVectors(lh,fh)}computeGiMGt(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,o=n.invMassSolve,r=i.invMassSolve,a=n.invInertiaWorldSolve,l=i.invInertiaWorldSolve;let c=o+r;return a.vmult(t.rotational,Lr),c+=Lr.dot(t.rotational),l.vmult(e.rotational,Lr),c+=Lr.dot(e.rotational),c}addToWlambda(t){const e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,o=this.bj,r=gv;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),o.vlambda.addScaledVector(o.invMassSolve*t,n.spatial,o.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,r),i.wlambda.addScaledVector(t,r,i.wlambda),o.invInertiaWorldSolve.vmult(n.rotational,r),o.wlambda.addScaledVector(t,r,o.wlambda)}computeC(){return this.computeGiMGt()+this.eps}}tr.idCounter=0;const ah=new k,lh=new k,ch=new k,fh=new k,Lr=new k,gv=new k;class vv extends tr{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new k,this.rj=new k,this.ni=new k}computeB(t){const e=this.a,n=this.b,i=this.bi,o=this.bj,r=this.ri,a=this.rj,l=xv,c=_v,f=i.velocity,d=i.angularVelocity;i.force,i.torque;const h=o.velocity,u=o.angularVelocity;o.force,o.torque;const x=yv,E=this.jacobianElementA,v=this.jacobianElementB,m=this.ni;r.cross(m,l),a.cross(m,c),m.negate(E.spatial),l.negate(E.rotational),v.spatial.copy(m),v.rotational.copy(c),x.copy(o.position),x.vadd(a,x),x.vsub(i.position,x),x.vsub(r,x);const R=m.dot(x),P=this.restitution+1,S=P*h.dot(m)-P*f.dot(m)+u.dot(c)-d.dot(l),T=this.computeGiMf();return-R*e-S*n-t*T}getImpactVelocityAlongNormal(){const t=Mv,e=Sv,n=bv,i=wv,o=Ev;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,o),this.ni.dot(o)}}const xv=new k,_v=new k,yv=new k,Mv=new k,Sv=new k,bv=new k,wv=new k,Ev=new k;new k;new k;new k;new k;new k;new k;new k;new k;new k;new k;class hh extends tr{constructor(t,e,n){super(t,e,-n,n),this.ri=new k,this.rj=new k,this.t=new k}computeB(t){this.a;const e=this.b;this.bi,this.bj;const n=this.ri,i=this.rj,o=Tv,r=Av,a=this.t;n.cross(a,o),i.cross(a,r);const l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),o.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(r);const f=this.computeGW(),d=this.computeGiMf();return-f*e-t*d}}const Tv=new k,Av=new k;class sa{constructor(t,e,n){n=mv.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=sa.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}}sa.idCounter=0;class oa{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=oa.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}}oa.idCounter=0;new k;new k;new k;new k;new k;new k;new k;new k;new k;new k;new k;new k;new k;new k;new k;new k;new k;new k;new k;new Ge;new k;new k;new k;new k(1,0,0),new k(0,1,0),new k(0,0,1);new k;new k;new k;new k;new k;new k;new k;new k;new k;new k;new k;new k;new k;new k;new k;new k;new k;new k;new k;new k;class Rv extends zt{constructor(){super({type:zt.types.PLANE}),this.worldNormal=new k,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(t){const e=this.worldNormal;e.set(0,0,1),t.vmult(e,e),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(t,e){return e===void 0&&(e=new k),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,n,i){ui.set(0,0,1),e.vmult(ui,ui);const o=Number.MAX_VALUE;n.set(-o,-o,-o),i.set(o,o,o),ui.x===1?i.x=t.x:ui.x===-1&&(n.x=t.x),ui.y===1?i.y=t.y:ui.y===-1&&(n.y=t.y),ui.z===1?i.z=t.z:ui.z===-1&&(n.z=t.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}}const ui=new k;new k;new k;new k;new k;new k;new k;new k;new k;new k;new k;new wn;new k;new wn;new k;new k;new k;new k;new k;new k;new k;new wn;new k;new ue;new wn;class Cv{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){const e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}}class Pv extends Cv{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0;const i=this.iterations,o=this.tolerance*this.tolerance,r=this.equations,a=r.length,l=e.bodies,c=l.length,f=t;let d,h,u,x,E,v;if(a!==0)for(let S=0;S!==c;S++)l[S].updateSolveMassProperties();const m=Iv,R=Dv,P=Lv;m.length=a,R.length=a,P.length=a;for(let S=0;S!==a;S++){const T=r[S];P[S]=0,R[S]=T.computeB(f),m[S]=1/T.computeC()}if(a!==0){for(let y=0;y!==c;y++){const p=l[y],_=p.vlambda,g=p.wlambda;_.set(0,0,0),g.set(0,0,0)}for(n=0;n!==i;n++){x=0;for(let y=0;y!==a;y++){const p=r[y];d=R[y],h=m[y],v=P[y],E=p.computeGWlambda(),u=h*(d-E-p.eps*v),v+u<p.minForce?u=p.minForce-v:v+u>p.maxForce&&(u=p.maxForce-v),P[y]+=u,x+=u>0?u:-u,p.addToWlambda(u)}if(x*x<o)break}for(let y=0;y!==c;y++){const p=l[y],_=p.velocity,g=p.angularVelocity;p.vlambda.vmul(p.linearFactor,p.vlambda),_.vadd(p.vlambda,_),p.wlambda.vmul(p.angularFactor,p.wlambda),g.vadd(p.wlambda,g)}let S=r.length;const T=1/f;for(;S--;)r[S].multiplier=P[S]*T}return n}}const Lv=[],Iv=[],Dv=[];class Nv{constructor(){this.objects=[],this.type=Object}release(){const t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){const e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}}class Uv extends Nv{constructor(){super(...arguments),this.type=k}constructObject(){return new k}}const Ae={sphereSphere:zt.types.SPHERE,spherePlane:zt.types.SPHERE|zt.types.PLANE,boxBox:zt.types.BOX|zt.types.BOX,sphereBox:zt.types.SPHERE|zt.types.BOX,planeBox:zt.types.PLANE|zt.types.BOX,convexConvex:zt.types.CONVEXPOLYHEDRON,sphereConvex:zt.types.SPHERE|zt.types.CONVEXPOLYHEDRON,planeConvex:zt.types.PLANE|zt.types.CONVEXPOLYHEDRON,boxConvex:zt.types.BOX|zt.types.CONVEXPOLYHEDRON,sphereHeightfield:zt.types.SPHERE|zt.types.HEIGHTFIELD,boxHeightfield:zt.types.BOX|zt.types.HEIGHTFIELD,convexHeightfield:zt.types.CONVEXPOLYHEDRON|zt.types.HEIGHTFIELD,sphereParticle:zt.types.PARTICLE|zt.types.SPHERE,planeParticle:zt.types.PLANE|zt.types.PARTICLE,boxParticle:zt.types.BOX|zt.types.PARTICLE,convexParticle:zt.types.PARTICLE|zt.types.CONVEXPOLYHEDRON,cylinderCylinder:zt.types.CYLINDER,sphereCylinder:zt.types.SPHERE|zt.types.CYLINDER,planeCylinder:zt.types.PLANE|zt.types.CYLINDER,boxCylinder:zt.types.BOX|zt.types.CYLINDER,convexCylinder:zt.types.CONVEXPOLYHEDRON|zt.types.CYLINDER,heightfieldCylinder:zt.types.HEIGHTFIELD|zt.types.CYLINDER,particleCylinder:zt.types.PARTICLE|zt.types.CYLINDER,sphereTrimesh:zt.types.SPHERE|zt.types.TRIMESH,planeTrimesh:zt.types.PLANE|zt.types.TRIMESH};class Fv{get[Ae.sphereSphere](){return this.sphereSphere}get[Ae.spherePlane](){return this.spherePlane}get[Ae.boxBox](){return this.boxBox}get[Ae.sphereBox](){return this.sphereBox}get[Ae.planeBox](){return this.planeBox}get[Ae.convexConvex](){return this.convexConvex}get[Ae.sphereConvex](){return this.sphereConvex}get[Ae.planeConvex](){return this.planeConvex}get[Ae.boxConvex](){return this.boxConvex}get[Ae.sphereHeightfield](){return this.sphereHeightfield}get[Ae.boxHeightfield](){return this.boxHeightfield}get[Ae.convexHeightfield](){return this.convexHeightfield}get[Ae.sphereParticle](){return this.sphereParticle}get[Ae.planeParticle](){return this.planeParticle}get[Ae.boxParticle](){return this.boxParticle}get[Ae.convexParticle](){return this.convexParticle}get[Ae.cylinderCylinder](){return this.convexConvex}get[Ae.sphereCylinder](){return this.sphereConvex}get[Ae.planeCylinder](){return this.planeConvex}get[Ae.boxCylinder](){return this.boxConvex}get[Ae.convexCylinder](){return this.convexConvex}get[Ae.heightfieldCylinder](){return this.heightfieldCylinder}get[Ae.particleCylinder](){return this.particleCylinder}get[Ae.sphereTrimesh](){return this.sphereTrimesh}get[Ae.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new Uv,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,o,r){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new vv(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;const l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);const c=n.material||t.material,f=i.material||e.material;return c&&f&&c.restitution>=0&&f.restitution>=0&&(a.restitution=c.restitution*f.restitution),a.si=o||n,a.sj=r||i,a}createFrictionEquationsFromContact(t,e){const n=t.bi,i=t.bj,o=t.si,r=t.sj,a=this.world,l=this.currentContactMaterial;let c=l.friction;const f=o.material||n.material,d=r.material||i.material;if(f&&d&&f.friction>=0&&d.friction>=0&&(c=f.friction*d.friction),c>0){const h=c*(a.frictionGravity||a.gravity).length();let u=n.invMass+i.invMass;u>0&&(u=1/u);const x=this.frictionEquationPool,E=x.length?x.pop():new hh(n,i,h*u),v=x.length?x.pop():new hh(n,i,h*u);return E.bi=v.bi=n,E.bj=v.bj=i,E.minForce=v.minForce=-h*u,E.maxForce=v.maxForce=h*u,E.ri.copy(t.ri),E.rj.copy(t.rj),v.ri.copy(t.ri),v.rj.copy(t.rj),t.ni.tangents(E.t,v.t),E.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),v.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),E.enabled=v.enabled=t.enabled,e.push(E,v),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;const n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];Ji.setZero(),Cs.setZero(),Ps.setZero();const o=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==o?(Ji.vadd(e.ni,Ji),Cs.vadd(e.ri,Cs),Ps.vadd(e.rj,Ps)):(Ji.vsub(e.ni,Ji),Cs.vadd(e.rj,Cs),Ps.vadd(e.ri,Ps));const r=1/t;Cs.scale(r,n.ri),Ps.scale(r,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),Ji.normalize(),Ji.tangents(n.t,i.t)}getContacts(t,e,n,i,o,r,a){this.contactPointPool=o,this.frictionEquationPool=a,this.result=i,this.frictionResult=r;const l=Bv,c=kv,f=Ov,d=zv;for(let h=0,u=t.length;h!==u;h++){const x=t[h],E=e[h];let v=null;x.material&&E.material&&(v=n.getContactMaterial(x.material,E.material)||null);const m=x.type&Ot.KINEMATIC&&E.type&Ot.STATIC||x.type&Ot.STATIC&&E.type&Ot.KINEMATIC||x.type&Ot.KINEMATIC&&E.type&Ot.KINEMATIC;for(let R=0;R<x.shapes.length;R++){x.quaternion.mult(x.shapeOrientations[R],l),x.quaternion.vmult(x.shapeOffsets[R],f),f.vadd(x.position,f);const P=x.shapes[R];for(let S=0;S<E.shapes.length;S++){E.quaternion.mult(E.shapeOrientations[S],c),E.quaternion.vmult(E.shapeOffsets[S],d),d.vadd(E.position,d);const T=E.shapes[S];if(!(P.collisionFilterMask&T.collisionFilterGroup&&T.collisionFilterMask&P.collisionFilterGroup)||f.distanceTo(d)>P.boundingSphereRadius+T.boundingSphereRadius)continue;let y=null;P.material&&T.material&&(y=n.getContactMaterial(P.material,T.material)||null),this.currentContactMaterial=y||v||n.defaultContactMaterial;const p=P.type|T.type,_=this[p];if(_){let g=!1;P.type<T.type?g=_.call(this,P,T,f,d,l,c,x,E,P,T,m):g=_.call(this,T,P,d,f,c,l,E,x,P,T,m),g&&m&&(n.shapeOverlapKeeper.set(P.id,T.id),n.bodyOverlapKeeper.set(x.id,E.id))}}}}}sphereSphere(t,e,n,i,o,r,a,l,c,f,d){if(d)return n.distanceSquared(i)<(t.radius+e.radius)**2;const h=this.createContactEquation(a,l,t,e,c,f);i.vsub(n,h.ni),h.ni.normalize(),h.ri.copy(h.ni),h.rj.copy(h.ni),h.ri.scale(t.radius,h.ri),h.rj.scale(-e.radius,h.rj),h.ri.vadd(n,h.ri),h.ri.vsub(a.position,h.ri),h.rj.vadd(i,h.rj),h.rj.vsub(l.position,h.rj),this.result.push(h),this.createFrictionEquationsFromContact(h,this.frictionResult)}spherePlane(t,e,n,i,o,r,a,l,c,f,d){const h=this.createContactEquation(a,l,t,e,c,f);if(h.ni.set(0,0,1),r.vmult(h.ni,h.ni),h.ni.negate(h.ni),h.ni.normalize(),h.ni.scale(t.radius,h.ri),n.vsub(i,Ir),h.ni.scale(h.ni.dot(Ir),uh),Ir.vsub(uh,h.rj),-Ir.dot(h.ni)<=t.radius){if(d)return!0;const u=h.ri,x=h.rj;u.vadd(n,u),u.vsub(a.position,u),x.vadd(i,x),x.vsub(l.position,x),this.result.push(h),this.createFrictionEquationsFromContact(h,this.frictionResult)}}boxBox(t,e,n,i,o,r,a,l,c,f,d){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,o,r,a,l,t,e,d)}sphereBox(t,e,n,i,o,r,a,l,c,f,d){const h=this.v3pool,u=ux;n.vsub(i,Dr),e.getSideNormals(u,r);const x=t.radius;let E=!1;const v=px,m=mx,R=gx;let P=null,S=0,T=0,y=0,p=null;for(let M=0,w=u.length;M!==w&&E===!1;M++){const A=cx;A.copy(u[M]);const C=A.length();A.normalize();const F=Dr.dot(A);if(F<C+x&&F>0){const B=fx,N=hx;B.copy(u[(M+1)%3]),N.copy(u[(M+2)%3]);const X=B.length(),Y=N.length();B.normalize(),N.normalize();const j=Dr.dot(B),H=Dr.dot(N);if(j<X&&j>-X&&H<Y&&H>-Y){const q=Math.abs(F-C-x);if((p===null||q<p)&&(p=q,T=j,y=H,P=C,v.copy(A),m.copy(B),R.copy(N),S++,d))return!0}}}if(S){E=!0;const M=this.createContactEquation(a,l,t,e,c,f);v.scale(-x,M.ri),M.ni.copy(v),M.ni.negate(M.ni),v.scale(P,v),m.scale(T,m),v.vadd(m,v),R.scale(y,R),v.vadd(R,M.rj),M.ri.vadd(n,M.ri),M.ri.vsub(a.position,M.ri),M.rj.vadd(i,M.rj),M.rj.vsub(l.position,M.rj),this.result.push(M),this.createFrictionEquationsFromContact(M,this.frictionResult)}let _=h.get();const g=dx;for(let M=0;M!==2&&!E;M++)for(let w=0;w!==2&&!E;w++)for(let A=0;A!==2&&!E;A++)if(_.set(0,0,0),M?_.vadd(u[0],_):_.vsub(u[0],_),w?_.vadd(u[1],_):_.vsub(u[1],_),A?_.vadd(u[2],_):_.vsub(u[2],_),i.vadd(_,g),g.vsub(n,g),g.lengthSquared()<x*x){if(d)return!0;E=!0;const C=this.createContactEquation(a,l,t,e,c,f);C.ri.copy(g),C.ri.normalize(),C.ni.copy(C.ri),C.ri.scale(x,C.ri),C.rj.copy(_),C.ri.vadd(n,C.ri),C.ri.vsub(a.position,C.ri),C.rj.vadd(i,C.rj),C.rj.vsub(l.position,C.rj),this.result.push(C),this.createFrictionEquationsFromContact(C,this.frictionResult)}h.release(_),_=null;const b=h.get(),D=h.get(),O=h.get(),I=h.get(),U=h.get(),L=u.length;for(let M=0;M!==L&&!E;M++)for(let w=0;w!==L&&!E;w++)if(M%3!==w%3){u[w].cross(u[M],b),b.normalize(),u[M].vadd(u[w],D),O.copy(n),O.vsub(D,O),O.vsub(i,O);const A=O.dot(b);b.scale(A,I);let C=0;for(;C===M%3||C===w%3;)C++;U.copy(n),U.vsub(I,U),U.vsub(D,U),U.vsub(i,U);const F=Math.abs(A),B=U.length();if(F<u[C].length()&&B<x){if(d)return!0;E=!0;const N=this.createContactEquation(a,l,t,e,c,f);D.vadd(I,N.rj),N.rj.copy(N.rj),U.negate(N.ni),N.ni.normalize(),N.ri.copy(N.rj),N.ri.vadd(i,N.ri),N.ri.vsub(n,N.ri),N.ri.normalize(),N.ri.scale(x,N.ri),N.ri.vadd(n,N.ri),N.ri.vsub(a.position,N.ri),N.rj.vadd(i,N.rj),N.rj.vsub(l.position,N.rj),this.result.push(N),this.createFrictionEquationsFromContact(N,this.frictionResult)}}h.release(b,D,O,I,U)}planeBox(t,e,n,i,o,r,a,l,c,f,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,o,r,a,l,t,e,d)}convexConvex(t,e,n,i,o,r,a,l,c,f,d,h,u){const x=Lx;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,o,i,r,x,h,u)){const E=[],v=Ix;t.clipAgainstHull(n,o,e,i,r,x,-100,100,E);let m=0;for(let R=0;R!==E.length;R++){if(d)return!0;const P=this.createContactEquation(a,l,t,e,c,f),S=P.ri,T=P.rj;x.negate(P.ni),E[R].normal.negate(v),v.scale(E[R].depth,v),E[R].point.vadd(v,S),T.copy(E[R].point),S.vsub(n,S),T.vsub(i,T),S.vadd(n,S),S.vsub(a.position,S),T.vadd(i,T),T.vsub(l.position,T),this.result.push(P),m++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(P,this.frictionResult)}this.enableFrictionReduction&&m&&this.createFrictionFromAverage(m)}}sphereConvex(t,e,n,i,o,r,a,l,c,f,d){const h=this.v3pool;n.vsub(i,vx);const u=e.faceNormals,x=e.faces,E=e.vertices,v=t.radius;let m=!1;for(let R=0;R!==E.length;R++){const P=E[R],S=Mx;r.vmult(P,S),i.vadd(S,S);const T=yx;if(S.vsub(n,T),T.lengthSquared()<v*v){if(d)return!0;m=!0;const y=this.createContactEquation(a,l,t,e,c,f);y.ri.copy(T),y.ri.normalize(),y.ni.copy(y.ri),y.ri.scale(v,y.ri),S.vsub(i,y.rj),y.ri.vadd(n,y.ri),y.ri.vsub(a.position,y.ri),y.rj.vadd(i,y.rj),y.rj.vsub(l.position,y.rj),this.result.push(y),this.createFrictionEquationsFromContact(y,this.frictionResult);return}}for(let R=0,P=x.length;R!==P&&m===!1;R++){const S=u[R],T=x[R],y=Sx;r.vmult(S,y);const p=bx;r.vmult(E[T[0]],p),p.vadd(i,p);const _=wx;y.scale(-v,_),n.vadd(_,_);const g=Ex;_.vsub(p,g);const b=g.dot(y),D=Tx;if(n.vsub(p,D),b<0&&D.dot(y)>0){const O=[];for(let I=0,U=T.length;I!==U;I++){const L=h.get();r.vmult(E[T[I]],L),i.vadd(L,L),O.push(L)}if(lx(O,y,n)){if(d)return!0;m=!0;const I=this.createContactEquation(a,l,t,e,c,f);y.scale(-v,I.ri),y.negate(I.ni);const U=h.get();y.scale(-b,U);const L=h.get();y.scale(-v,L),n.vsub(i,I.rj),I.rj.vadd(L,I.rj),I.rj.vadd(U,I.rj),I.rj.vadd(i,I.rj),I.rj.vsub(l.position,I.rj),I.ri.vadd(n,I.ri),I.ri.vsub(a.position,I.ri),h.release(U),h.release(L),this.result.push(I),this.createFrictionEquationsFromContact(I,this.frictionResult);for(let M=0,w=O.length;M!==w;M++)h.release(O[M]);return}else for(let I=0;I!==T.length;I++){const U=h.get(),L=h.get();r.vmult(E[T[(I+1)%T.length]],U),r.vmult(E[T[(I+2)%T.length]],L),i.vadd(U,U),i.vadd(L,L);const M=xx;L.vsub(U,M);const w=_x;M.unit(w);const A=h.get(),C=h.get();n.vsub(U,C);const F=C.dot(w);w.scale(F,A),A.vadd(U,A);const B=h.get();if(A.vsub(n,B),F>0&&F*F<M.lengthSquared()&&B.lengthSquared()<v*v){if(d)return!0;const N=this.createContactEquation(a,l,t,e,c,f);A.vsub(i,N.rj),A.vsub(n,N.ni),N.ni.normalize(),N.ni.scale(v,N.ri),N.rj.vadd(i,N.rj),N.rj.vsub(l.position,N.rj),N.ri.vadd(n,N.ri),N.ri.vsub(a.position,N.ri),this.result.push(N),this.createFrictionEquationsFromContact(N,this.frictionResult);for(let X=0,Y=O.length;X!==Y;X++)h.release(O[X]);h.release(U),h.release(L),h.release(A),h.release(B),h.release(C);return}h.release(U),h.release(L),h.release(A),h.release(B),h.release(C)}for(let I=0,U=O.length;I!==U;I++)h.release(O[I])}}}planeConvex(t,e,n,i,o,r,a,l,c,f,d){const h=Ax,u=Rx;u.set(0,0,1),o.vmult(u,u);let x=0;const E=Cx;for(let v=0;v!==e.vertices.length;v++)if(h.copy(e.vertices[v]),r.vmult(h,h),i.vadd(h,h),h.vsub(n,E),u.dot(E)<=0){if(d)return!0;const R=this.createContactEquation(a,l,t,e,c,f),P=Px;u.scale(u.dot(E),P),h.vsub(P,P),P.vsub(n,R.ri),R.ni.copy(u),h.vsub(i,R.rj),R.ri.vadd(n,R.ri),R.ri.vsub(a.position,R.ri),R.rj.vadd(i,R.rj),R.rj.vsub(l.position,R.rj),this.result.push(R),x++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(R,this.frictionResult)}this.enableFrictionReduction&&x&&this.createFrictionFromAverage(x)}boxConvex(t,e,n,i,o,r,a,l,c,f,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,o,r,a,l,t,e,d)}sphereHeightfield(t,e,n,i,o,r,a,l,c,f,d){const h=e.data,u=t.radius,x=e.elementSize,E=Wx,v=Gx;ue.pointToLocalFrame(i,r,n,v);let m=Math.floor((v.x-u)/x)-1,R=Math.ceil((v.x+u)/x)+1,P=Math.floor((v.y-u)/x)-1,S=Math.ceil((v.y+u)/x)+1;if(R<0||S<0||m>h.length||P>h[0].length)return;m<0&&(m=0),R<0&&(R=0),P<0&&(P=0),S<0&&(S=0),m>=h.length&&(m=h.length-1),R>=h.length&&(R=h.length-1),S>=h[0].length&&(S=h[0].length-1),P>=h[0].length&&(P=h[0].length-1);const T=[];e.getRectMinMax(m,P,R,S,T);const y=T[0],p=T[1];if(v.z-u>p||v.z+u<y)return;const _=this.result;for(let g=m;g<R;g++)for(let b=P;b<S;b++){const D=_.length;let O=!1;if(e.getConvexTrianglePillar(g,b,!1),ue.pointToWorldFrame(i,r,e.pillarOffset,E),n.distanceTo(E)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(O=this.sphereConvex(t,e.pillarConvex,n,E,o,r,a,l,t,e,d)),d&&O||(e.getConvexTrianglePillar(g,b,!0),ue.pointToWorldFrame(i,r,e.pillarOffset,E),n.distanceTo(E)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(O=this.sphereConvex(t,e.pillarConvex,n,E,o,r,a,l,t,e,d)),d&&O))return!0;if(_.length-D>2)return}}boxHeightfield(t,e,n,i,o,r,a,l,c,f,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,o,r,a,l,t,e,d)}convexHeightfield(t,e,n,i,o,r,a,l,c,f,d){const h=e.data,u=e.elementSize,x=t.boundingSphereRadius,E=Vx,v=Hx,m=kx;ue.pointToLocalFrame(i,r,n,m);let R=Math.floor((m.x-x)/u)-1,P=Math.ceil((m.x+x)/u)+1,S=Math.floor((m.y-x)/u)-1,T=Math.ceil((m.y+x)/u)+1;if(P<0||T<0||R>h.length||S>h[0].length)return;R<0&&(R=0),P<0&&(P=0),S<0&&(S=0),T<0&&(T=0),R>=h.length&&(R=h.length-1),P>=h.length&&(P=h.length-1),T>=h[0].length&&(T=h[0].length-1),S>=h[0].length&&(S=h[0].length-1);const y=[];e.getRectMinMax(R,S,P,T,y);const p=y[0],_=y[1];if(!(m.z-x>_||m.z+x<p))for(let g=R;g<P;g++)for(let b=S;b<T;b++){let D=!1;if(e.getConvexTrianglePillar(g,b,!1),ue.pointToWorldFrame(i,r,e.pillarOffset,E),n.distanceTo(E)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(D=this.convexConvex(t,e.pillarConvex,n,E,o,r,a,l,null,null,d,v,null)),d&&D||(e.getConvexTrianglePillar(g,b,!0),ue.pointToWorldFrame(i,r,e.pillarOffset,E),n.distanceTo(E)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(D=this.convexConvex(t,e.pillarConvex,n,E,o,r,a,l,null,null,d,v,null)),d&&D))return!0}}sphereParticle(t,e,n,i,o,r,a,l,c,f,d){const h=Fx;if(h.set(0,0,1),i.vsub(n,h),h.lengthSquared()<=t.radius*t.radius){if(d)return!0;const x=this.createContactEquation(l,a,e,t,c,f);h.normalize(),x.rj.copy(h),x.rj.scale(t.radius,x.rj),x.ni.copy(h),x.ni.negate(x.ni),x.ri.set(0,0,0),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}}planeParticle(t,e,n,i,o,r,a,l,c,f,d){const h=Dx;h.set(0,0,1),a.quaternion.vmult(h,h);const u=Nx;if(i.vsub(a.position,u),h.dot(u)<=0){if(d)return!0;const E=this.createContactEquation(l,a,e,t,c,f);E.ni.copy(h),E.ni.negate(E.ni),E.ri.set(0,0,0);const v=Ux;h.scale(h.dot(i),v),i.vsub(v,v),E.rj.copy(v),this.result.push(E),this.createFrictionEquationsFromContact(E,this.frictionResult)}}boxParticle(t,e,n,i,o,r,a,l,c,f,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,o,r,a,l,t,e,d)}convexParticle(t,e,n,i,o,r,a,l,c,f,d){let h=-1;const u=zx,x=Bx;let E=null;const v=Ox;if(v.copy(i),v.vsub(n,v),o.conjugate(dh),dh.vmult(v,v),t.pointIsInside(v)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,o),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(o);for(let m=0,R=t.faces.length;m!==R;m++){const P=[t.worldVertices[t.faces[m][0]]],S=t.worldFaceNormals[m];i.vsub(P[0],ph);const T=-S.dot(ph);if(E===null||Math.abs(T)<Math.abs(E)){if(d)return!0;E=T,h=m,u.copy(S)}}if(h!==-1){const m=this.createContactEquation(l,a,e,t,c,f);u.scale(E,x),x.vadd(i,x),x.vsub(n,x),m.rj.copy(x),u.negate(m.ni),m.ri.set(0,0,0);const R=m.ri,P=m.rj;R.vadd(i,R),R.vsub(l.position,R),P.vadd(n,P),P.vsub(a.position,P),this.result.push(m),this.createFrictionEquationsFromContact(m,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,o,r,a,l,c,f,d){return this.convexHeightfield(e,t,i,n,r,o,l,a,c,f,d)}particleCylinder(t,e,n,i,o,r,a,l,c,f,d){return this.convexParticle(e,t,i,n,r,o,l,a,c,f,d)}sphereTrimesh(t,e,n,i,o,r,a,l,c,f,d){const h=Yv,u=Zv,x=Kv,E=$v,v=Jv,m=Qv,R=ix,P=jv,S=Xv,T=sx;ue.pointToLocalFrame(i,r,n,v);const y=t.radius;R.lowerBound.set(v.x-y,v.y-y,v.z-y),R.upperBound.set(v.x+y,v.y+y,v.z+y),e.getTrianglesInAABB(R,T);const p=qv,_=t.radius*t.radius;for(let I=0;I<T.length;I++)for(let U=0;U<3;U++)if(e.getVertex(e.indices[T[I]*3+U],p),p.vsub(v,S),S.lengthSquared()<=_){if(P.copy(p),ue.pointToWorldFrame(i,r,P,p),p.vsub(n,S),d)return!0;let L=this.createContactEquation(a,l,t,e,c,f);L.ni.copy(S),L.ni.normalize(),L.ri.copy(L.ni),L.ri.scale(t.radius,L.ri),L.ri.vadd(n,L.ri),L.ri.vsub(a.position,L.ri),L.rj.copy(p),L.rj.vsub(l.position,L.rj),this.result.push(L),this.createFrictionEquationsFromContact(L,this.frictionResult)}for(let I=0;I<T.length;I++)for(let U=0;U<3;U++){e.getVertex(e.indices[T[I]*3+U],h),e.getVertex(e.indices[T[I]*3+(U+1)%3],u),u.vsub(h,x),v.vsub(u,m);const L=m.dot(x);v.vsub(h,m);let M=m.dot(x);if(M>0&&L<0&&(v.vsub(h,m),E.copy(x),E.normalize(),M=m.dot(E),E.scale(M,m),m.vadd(h,m),m.distanceTo(v)<t.radius)){if(d)return!0;const A=this.createContactEquation(a,l,t,e,c,f);m.vsub(v,A.ni),A.ni.normalize(),A.ni.scale(t.radius,A.ri),A.ri.vadd(n,A.ri),A.ri.vsub(a.position,A.ri),ue.pointToWorldFrame(i,r,m,m),m.vsub(l.position,A.rj),ue.vectorToWorldFrame(r,A.ni,A.ni),ue.vectorToWorldFrame(r,A.ri,A.ri),this.result.push(A),this.createFrictionEquationsFromContact(A,this.frictionResult)}}const g=tx,b=ex,D=nx,O=Wv;for(let I=0,U=T.length;I!==U;I++){e.getTriangleVertices(T[I],g,b,D),e.getNormal(T[I],O),v.vsub(g,m);let L=m.dot(O);if(O.scale(L,m),v.vsub(m,m),L=m.distanceTo(v),Ge.pointInTriangle(m,g,b,D)&&L<t.radius){if(d)return!0;let M=this.createContactEquation(a,l,t,e,c,f);m.vsub(v,M.ni),M.ni.normalize(),M.ni.scale(t.radius,M.ri),M.ri.vadd(n,M.ri),M.ri.vsub(a.position,M.ri),ue.pointToWorldFrame(i,r,m,m),m.vsub(l.position,M.rj),ue.vectorToWorldFrame(r,M.ni,M.ni),ue.vectorToWorldFrame(r,M.ri,M.ri),this.result.push(M),this.createFrictionEquationsFromContact(M,this.frictionResult)}}T.length=0}planeTrimesh(t,e,n,i,o,r,a,l,c,f,d){const h=new k,u=Vv;u.set(0,0,1),o.vmult(u,u);for(let x=0;x<e.vertices.length/3;x++){e.getVertex(x,h);const E=new k;E.copy(h),ue.pointToWorldFrame(i,r,E,h);const v=Hv;if(h.vsub(n,v),u.dot(v)<=0){if(d)return!0;const R=this.createContactEquation(a,l,t,e,c,f);R.ni.copy(u);const P=Gv;u.scale(v.dot(u),P),h.vsub(P,P),R.ri.copy(P),R.ri.vsub(a.position,R.ri),R.rj.copy(h),R.rj.vsub(l.position,R.rj),this.result.push(R),this.createFrictionEquationsFromContact(R,this.frictionResult)}}}}const Ji=new k,Cs=new k,Ps=new k,Ov=new k,zv=new k,Bv=new We,kv=new We,Vv=new k,Hv=new k,Gv=new k,Wv=new k,Xv=new k;new k;const qv=new k,jv=new k,Yv=new k,Zv=new k,Kv=new k,$v=new k,Jv=new k,Qv=new k,tx=new k,ex=new k,nx=new k,ix=new wn,sx=[],Ir=new k,uh=new k,ox=new k,rx=new k,ax=new k;function lx(s,t,e){let n=null;const i=s.length;for(let o=0;o!==i;o++){const r=s[o],a=ox;s[(o+1)%i].vsub(r,a);const l=rx;a.cross(t,l);const c=ax;e.vsub(r,c);const f=l.dot(c);if(n===null||f>0&&n===!0||f<=0&&n===!1){n===null&&(n=f>0);continue}else return!1}return!0}const Dr=new k,cx=new k,fx=new k,hx=new k,ux=[new k,new k,new k,new k,new k,new k],dx=new k,px=new k,mx=new k,gx=new k,vx=new k,xx=new k,_x=new k,yx=new k,Mx=new k,Sx=new k,bx=new k,wx=new k,Ex=new k,Tx=new k;new k;new k;const Ax=new k,Rx=new k,Cx=new k,Px=new k,Lx=new k,Ix=new k,Dx=new k,Nx=new k,Ux=new k,Fx=new k,dh=new We,Ox=new k;new k;const zx=new k,ph=new k,Bx=new k,kx=new k,Vx=new k,Hx=[0],Gx=new k,Wx=new k;class mh{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){const n=e;e=t,t=n}return t<<16|e}set(t,e){const n=this.getKey(t,e),i=this.current;let o=0;for(;n>i[o];)o++;if(n!==i[o]){for(let r=i.length-1;r>=o;r--)i[r+1]=i[r];i[o]=n}}tick(){const t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){const n=this.current,i=this.previous,o=n.length,r=i.length;let a=0;for(let l=0;l<o;l++){let c=!1;const f=n[l];for(;f>i[a];)a++;c=f===i[a],c||gh(t,f)}a=0;for(let l=0;l<r;l++){let c=!1;const f=i[l];for(;f>n[a];)a++;c=n[a]===f,c||gh(e,f)}}}function gh(s,t){s.push((t&4294901760)>>16,t&65535)}const Qa=(s,t)=>s<t?`${s}-${t}`:`${t}-${s}`;class Xx{constructor(){this.data={keys:[]}}get(t,e){const n=Qa(t,e);return this.data[n]}set(t,e,n){const i=Qa(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){const n=Qa(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){const t=this.data,e=t.keys;for(;e.length>0;){const n=e.pop();delete t[n]}}}class qx extends Mu{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new k,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new k,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new J3,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new Pv,this.constraints=[],this.narrowphase=new Fv(this),this.collisionMatrix=new eh,this.collisionMatrixPrevious=new eh,this.bodyOverlapKeeper=new mh,this.shapeOverlapKeeper=new mh,this.contactmaterials=[],this.contactMaterialTable=new Xx,this.defaultMaterial=new oa("default"),this.defaultContactMaterial=new sa(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){const t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){const e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof jr?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=Ge.ALL,n.from=t,n.to=e,n.callback=i,tl.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=Ge.ANY,n.from=t,n.to=e,n.result=i,tl.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=Ge.CLOSEST,n.from=t,n.to=e,n.result=i,tl.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof Ot&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;const e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let o=0;o!==n.length;o++)n[o].index=o;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){const e=this.bodies;for(let n=0;n<e.length;n++){const i=e[n].shapes;for(let o=0;o<i.length;o++){const r=i[o];if(r.id===t)return r}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){const e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);const n=qe.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{const i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;const i=qe.now();let o=0;for(;this.accumulator>=t&&o<n&&(this.internalStep(t),this.accumulator-=t,o++,!(qe.now()-i>t*1e3)););this.accumulator=this.accumulator%t;const r=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){const l=this.bodies[a];l.previousPosition.lerp(l.position,r,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,r,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;const e=this.contacts,n=$x,i=Jx,o=this.bodies.length,r=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,f=this.profile,d=Ot.DYNAMIC;let h=-1/0;const u=this.constraints,x=Kx;l.length();const E=l.x,v=l.y,m=l.z;let R=0;for(c&&(h=qe.now()),R=0;R!==o;R++){const I=r[R];if(I.type===d){const U=I.force,L=I.mass;U.x+=L*E,U.y+=L*v,U.z+=L*m}}for(let I=0,U=this.subsystems.length;I!==U;I++)this.subsystems[I].update();c&&(h=qe.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),c&&(f.broadphase=qe.now()-h);let P=u.length;for(R=0;R!==P;R++){const I=u[R];if(!I.collideConnected)for(let U=n.length-1;U>=0;U-=1)(I.bodyA===n[U]&&I.bodyB===i[U]||I.bodyB===n[U]&&I.bodyA===i[U])&&(n.splice(U,1),i.splice(U,1))}this.collisionMatrixTick(),c&&(h=qe.now());const S=Zx,T=e.length;for(R=0;R!==T;R++)S.push(e[R]);e.length=0;const y=this.frictionEquations.length;for(R=0;R!==y;R++)x.push(this.frictionEquations[R]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,S,this.frictionEquations,x),c&&(f.narrowphase=qe.now()-h),c&&(h=qe.now()),R=0;R<this.frictionEquations.length;R++)a.addEquation(this.frictionEquations[R]);const p=e.length;for(let I=0;I!==p;I++){const U=e[I],L=U.bi,M=U.bj,w=U.si,A=U.sj;let C;if(L.material&&M.material?C=this.getContactMaterial(L.material,M.material)||this.defaultContactMaterial:C=this.defaultContactMaterial,C.friction,L.material&&M.material&&(L.material.friction>=0&&M.material.friction>=0&&L.material.friction*M.material.friction,L.material.restitution>=0&&M.material.restitution>=0&&(U.restitution=L.material.restitution*M.material.restitution)),a.addEquation(U),L.allowSleep&&L.type===Ot.DYNAMIC&&L.sleepState===Ot.SLEEPING&&M.sleepState===Ot.AWAKE&&M.type!==Ot.STATIC){const F=M.velocity.lengthSquared()+M.angularVelocity.lengthSquared(),B=M.sleepSpeedLimit**2;F>=B*2&&(L.wakeUpAfterNarrowphase=!0)}if(M.allowSleep&&M.type===Ot.DYNAMIC&&M.sleepState===Ot.SLEEPING&&L.sleepState===Ot.AWAKE&&L.type!==Ot.STATIC){const F=L.velocity.lengthSquared()+L.angularVelocity.lengthSquared(),B=L.sleepSpeedLimit**2;F>=B*2&&(M.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(L,M,!0),this.collisionMatrixPrevious.get(L,M)||(mo.body=M,mo.contact=U,L.dispatchEvent(mo),mo.body=L,M.dispatchEvent(mo)),this.bodyOverlapKeeper.set(L.id,M.id),this.shapeOverlapKeeper.set(w.id,A.id)}for(this.emitContactEvents(),c&&(f.makeContactConstraints=qe.now()-h,h=qe.now()),R=0;R!==o;R++){const I=r[R];I.wakeUpAfterNarrowphase&&(I.wakeUp(),I.wakeUpAfterNarrowphase=!1)}for(P=u.length,R=0;R!==P;R++){const I=u[R];I.update();for(let U=0,L=I.equations.length;U!==L;U++){const M=I.equations[U];a.addEquation(M)}}a.solve(t,this),c&&(f.solve=qe.now()-h),a.removeAllEquations();const _=Math.pow;for(R=0;R!==o;R++){const I=r[R];if(I.type&d){const U=_(1-I.linearDamping,t),L=I.velocity;L.scale(U,L);const M=I.angularVelocity;if(M){const w=_(1-I.angularDamping,t);M.scale(w,M)}}}this.dispatchEvent(Yx),c&&(h=qe.now());const b=this.stepnumber%(this.quatNormalizeSkip+1)===0,D=this.quatNormalizeFast;for(R=0;R!==o;R++)r[R].integrate(t,b,D);this.clearForces(),this.broadphase.dirty=!0,c&&(f.integrate=qe.now()-h),this.stepnumber+=1,this.dispatchEvent(jx);let O=!0;if(this.allowSleep)for(O=!1,R=0;R!==o;R++){const I=r[R];I.sleepTick(this.time),I.sleepState!==Ot.SLEEPING&&(O=!0)}this.hasActiveBodies=O}emitContactEvents(){const t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(di,pi),t){for(let o=0,r=di.length;o<r;o+=2)go.bodyA=this.getBodyById(di[o]),go.bodyB=this.getBodyById(di[o+1]),this.dispatchEvent(go);go.bodyA=go.bodyB=null}if(e){for(let o=0,r=pi.length;o<r;o+=2)vo.bodyA=this.getBodyById(pi[o]),vo.bodyB=this.getBodyById(pi[o+1]),this.dispatchEvent(vo);vo.bodyA=vo.bodyB=null}di.length=pi.length=0;const n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(di,pi),n){for(let o=0,r=di.length;o<r;o+=2){const a=this.getShapeById(di[o]),l=this.getShapeById(di[o+1]);mi.shapeA=a,mi.shapeB=l,a&&(mi.bodyA=a.body),l&&(mi.bodyB=l.body),this.dispatchEvent(mi)}mi.bodyA=mi.bodyB=mi.shapeA=mi.shapeB=null}if(i){for(let o=0,r=pi.length;o<r;o+=2){const a=this.getShapeById(pi[o]),l=this.getShapeById(pi[o+1]);gi.shapeA=a,gi.shapeB=l,a&&(gi.bodyA=a.body),l&&(gi.bodyB=l.body),this.dispatchEvent(gi)}gi.bodyA=gi.bodyB=gi.shapeA=gi.shapeB=null}}clearForces(){const t=this.bodies,e=t.length;for(let n=0;n!==e;n++){const i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}}new wn;const tl=new Ge,qe=globalThis.performance||{};if(!qe.now){let s=Date.now();qe.timing&&qe.timing.navigationStart&&(s=qe.timing.navigationStart),qe.now=()=>Date.now()-s}new k;const jx={type:"postStep"},Yx={type:"preStep"},mo={type:Ot.COLLIDE_EVENT_NAME,body:null,contact:null},Zx=[],Kx=[],$x=[],Jx=[],di=[],pi=[],go={type:"beginContact",bodyA:null,bodyB:null},vo={type:"endContact",bodyA:null,bodyB:null},mi={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},gi={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};function Qx(s){const t=fu(s),{box:e,card:n,add:i,blob:o}=t,r=Hi("tile");r.repeat.set(12,12),Fe(s,new je(38,40,1,96),new ze({map:r}),0,-.49,0).receiveShadow=!0;const a=Fe(s,new ni(900,900),"#38c3c6",0,-1,0,!1);a.rotation.x=-$/2;for(let y=0;y<70;y++){const p=y*.57,_=54+ht()*128,g=ht()*18+4;o(_*Ct(p),-4,_*Et(p),13,g,13,"#f9d991"),o(_*Ct(p),-3,_*Et(p),12.8,g,12.8,"#85c963")}for(let y=0;y<15;y++){const p=y*2.399,_=39+ht()*3,g=_*Ct(p),b=_*Et(p);o(g,-.31,b,3,1.3,3,"#ffe3a7"),t.pole(new ut(g,.1,b),new ut(g+1,6,b),.235,"#a86737");for(let D=0;D<8;D++){const O=D*$/4;i(new Ln(1,12,7),D%2?"#6ac648":"#27965a",g+1+1.6*Ct(O),5.66,b+1.6*Et(O),2.35,.27,.65,-O,0,-.26)}for(let D of[-1,1])o(g+1+D*.4,5.5,b,.4,.49,.41,"#9a512e")}for(let y=0;y<64;y++){let p=y*$/32;e(36*Ct(p),.16,36*Et(p),3.37,.28,.81,y%2?"#ffad37":"#fff7e6",$/2-p)}for(let y of[-1,1])e(16*y,4,-21,.22,8,.22,"#506380"),n(16*y,6.31,-20.9,4,3,he("BOOM!",512,256,"#fffde8","#ef7042"));for(let y of[6,15,23,31])i(new Yo(y-.17,y,96),"#f8ac3b",0,.029,0,1,1,1,0,-$/2);t.finish();const l=new qx({gravity:new k(0,-18,0),allowSleep:!0});l.broadphase=new Os(l),l.solver.iterations=6,l.defaultContactMaterial.friction=.57,l.defaultContactMaterial.restitution=.22;let c=new Ot({mass:0,shape:new Rv});c.quaternion.setFromEuler(-$/2,0,0),l.addBody(c);const f=[],d=[],h=[],u=new ia(1,1,1,2,.055),x=["#ffb337","#ff7d54","#4bbabc","#ffd987","#ffebe0"];function E(y,p,_,g,b,D,O,I){const U=Fe(s,u,O,y,p,_);U.scale.set(g,b,D);const L=new Ei().setFromCenterAndSize(U.position,U.scale),M=new Ot({mass:0,shape:new Vo(new k(g*.5,b*.5,D*.5))});M.position.copy(U.position),l.addBody(M),f.push({o:U,aabb:L,house:I,c:O,body:M,start:U.position.clone(),broken:!1})}function v(y,p,_,g,b){const D=h.length;h.push({x:y,z:p,w:_,n:g});for(let O=0;O<g;O++)for(let I=0;I<_;I++)I>0&&I<_-1&&(O<2&&Math.abs(I-(_-1)/2)<1||O%3===2&&I%2)||E(y+(I-(_-1)/2)*1.48,.61+O*1.22,p,1.431,1.187,2.37,O%3===0?"#fff0cd":I%2?b:"#ffb146",D);for(let O=0;O<2;O++)E(y,1.22*g+.24+O*.49,p,1.48*_+.76-O,.459,3.17-O*.49,O?"#195b7d":"#30aeaf",D);for(let O of[-1,1])E(y+O*.72*(_-1),1.22*g+1.62,p,1.14,1.29,1.33,"#ff6c49",D)}v(0,0,7,6,"#ff8653"),v(-12,-6,5,8,"#ff7183"),v(12,-6,5,8,"#54c7db"),v(0,-15,7,9,"#83d18b");for(let y of[-1,1]){for(let p=0;p<3;p++)for(let _=0;_<3-p;_++)E(y*(7+_*1.37+p*.69),.66+p*1.32,8,1.31,1.3,1.3,ge(x),-1);for(let p=0;p<5;p++)E(y*18,.85+1.7*p,8,2.4,1.68,2.4,ge(x),-1)}function m(y,p,_){if(y.broken)return;y.broken=!0,y.o.visible=!1,l.removeBody(y.body);const g=_?2:1;for(let b=0;b<g;b++){const D=y.o.scale.clone();D.x/=g;let O=Fe(s,u,y.c,0,0,0);O.scale.copy(D),O.position.copy(y.start),O.position.x+=(b-(g-1)/2)*D.x;const I=new Ot({mass:Math.max(.8,D.x*D.y*D.z),shape:new Vo(new k(D.x/2,D.y/2,D.z/2)),sleepTimeLimit:.6,sleepSpeedLimit:.6});I.position.copy(O.position);let U=O.position.clone().sub(p),L=17/(1+U.length()*.38);U.normalize().multiplyScalar(L),I.velocity.set(U.x+ht()*5-2.5,Math.max(0,U.y)+L*.56,U.z+ht()*5-2.5),I.angularVelocity.set(ht()*6-3,ht()*6-3,ht()*6-3),l.addBody(I),d.push({body:I,o:O})}}function R(y){for(let p of f)!p.broken&&p.aabb.distanceToPoint(y)<3.75&&m(p,y,!0);for(let p=0;p<h.length;p++){let _=f.filter(b=>b.house===p),g=_.filter(b=>b.broken);if(g.length>=_.length*.23||g.filter(b=>b.start.y<2.45).length>=h[p].w-1)for(let b of _)m(b,y,!1);else if(g.length){let b=_.filter(D=>!D.broken&&D.start.y<1);for(let D of _.filter(O=>!O.broken&&O.start.y>1))b.some(O=>D.start.y>O.start.y&&D.aabb.min.y-O.aabb.max.y<.14&&O.aabb.max.x+.12>D.aabb.min.x&&O.aabb.min.x-.12<D.aabb.max.x)?b.push(D):m(D,y,!1)}}for(let p of f)!p.broken&&p.house===-1&&p.start.y>1&&f.some(_=>_.broken&&_.house===-1&&Math.abs(p.start.x-_.start.x)<1&&_.start.y<p.start.y)&&m(p,y,!1);for(let{o:p,body:_}of d)if(p.position.distanceTo(y)<6){let g=p.position.clone().sub(y).normalize().multiplyScalar(4);_.wakeUp(),_.velocity.x+=g.x,_.velocity.z+=g.z,_.velocity.y+=3}}function P(){for(let{body:y,o:p}of d)l.removeBody(y),s.remove(p);d.length=0}function S(){P();for(let y of f)y.broken&&l.addBody(y.body),y.broken=!1,y.o.visible=!0}function T(y){if(d.length){l.step(1/60,y,5);for(let{body:p,o:_}of d)_.position.copy(p.position),_.quaternion.copy(p.quaternion)}}return{explode:R,reset:S,update:T,blocks:f,obstacles:()=>f.filter(y=>!y.broken).map(y=>y.aabb)}}let Mn;function t_(s,t){if(t)try{let i=function(o,r,a,l,c,f=0){const d=Mn.createOscillator(),h=Mn.createGain();let u=n+f;d.type=c,d.frequency.setValueAtTime(o,u),d.frequency.exponentialRampToValueAtTime(r,u+a),d.connect(h),h.connect(Mn.destination),h.gain.setValueAtTime(l*.7,u),h.gain.exponentialRampToValueAtTime(1e-4,u+a),d.start(u),d.stop(u+a+.03)};var e=i;Mn??=new AudioContext,Mn.state==="suspended"&&Mn.resume();const n=Mn.currentTime;if(s==="jump"&&i(275,750,.24,.12,"sine"),s==="move"&&(i(527,525,.26,.09,"sine"),i(789,794,.38,.08,"sine",.1)),s==="fire"&&i(657,71,.36,.13,"triangle"),s==="burst"){i(117,25,.65,.32,"triangle");const o=Mn.sampleRate*.73,r=Mn.createBuffer(1,o,Mn.sampleRate),a=r.getChannelData(0);for(let f=0;f<o;f++)a[f]=(Math.random()-.5)*.7*Math.pow(1-f/o,4);const l=Mn.createBufferSource(),c=Mn.createBiquadFilter();c.frequency.setValueAtTime(1700,n),c.frequency.exponentialRampToValueAtTime(96,n+.59),l.buffer=r,l.connect(c),c.connect(Mn.destination),l.start()}}catch{}}function e_(s){const t=[],e=[],n=new Ln(1,10,7),i=new Gi,o=new je(.15,.14,.79,14),r=new fc(.173,.32,14),a=["#ff6235","#ffad34","#fff596","#fffbe5"],l=["#fff7ea","#ffe4c8","#ddd6d9"],c={},f=[];let d=new hp(16749591,0,16);s.add(d);function h(m,R,P,S,T,y=0,p=!1){const _=p?i:n;c[P]||(c[P]=new Be({color:P}));let g=f.pop()||new fn(_,c[P]);g.geometry=_,g.material=c[P],s.add(g),g.position.copy(m),g.scale.setScalar(S),e.push({o:g,v:R,w:S,life:T,left:T,fall:y,chip:p})}function u(m,R){let P=new mn;s.add(P),P.position.copy(m),Fe(P,o,"#ffab36",0,0,0),Fe(P,r,"#fa4131",0,.54,0),Fe(P,n,"#fff863",0,-.48,0).scale.set(.14,.4,.14);for(let S of[-1,1])Fe(P,i,"#dd4230",S*.16,-.26,0).scale.set(.15,.25,.07);t.push({o:P,v:R.clone().multiplyScalar(44),time:0})}function x(m){d.position.copy(m),d.position.y+=1,d.intensity=60;for(let R=0;R<84;R++){const P=new ut(ht()-.5,ht()-.24,ht()-.5).normalize().multiplyScalar(3+ht()*12);h(m,P,ge(R<51?a:["#61f9e6","#ffc83b","#ff7895","#fff3b0"]),.05+ht()*.22,.47+ht()*.65,17,R>50)}for(let R=0;R<25;R++)h(m,new ut(ht()-.5,ht()-.1,ht()-.5).multiplyScalar(6),ge(R<12?a:l),.67+ht()*.68,R<12?.39:1.27,-.57)}function E(m,R,P){d.intensity*=Math.exp(-12*m);for(let S=t.length-1;S>=0;S--){const T=t[S],y=T.o.position;T.v.y-=3*m,T.time+=m;const p=T.v.clone().normalize(),_=m*T.v.length();T.o.quaternion.setFromUnitVectors(new ut(0,1,0),p);const g=R(y,p,_+.28);if(g||T.time>2.7){let b=g||y;x(b),P(b),s.remove(T.o),t.splice(S,1)}else y.addScaledVector(p,_),h(y,new ut(0,.6,0),ge(l),.26+ht()*.17,.57),h(y,new ut(0,0,0),ge(a),.18,.24)}for(let S=e.length-1;S>=0;S--){let T=e[S];if(T.left-=m,T.left<=0){s.remove(T.o),f.push(T.o),e.splice(S,1);continue}T.v.y-=T.fall*m,T.o.position.addScaledVector(T.v,m),T.o.position.y<.12&&(T.o.position.y=.12,T.v.y*=-.39),T.o.rotation.x+=m*6,T.o.rotation.z+=m*5,T.o.scale.setScalar(T.w*Math.sin(Math.PI*Math.pow(T.left/T.life,1.7)))}}function v(){for(let m of[...t,...e])s.remove(m.o);t.length=e.length=0,d.intensity=0}return{launch:u,update:E,clear:v,puff:h}}function n_(s){const t=document.querySelector("#atlas"),e=t.querySelector("canvas"),n=document.querySelector("#radar canvas"),i=n.getContext("2d"),o=document.createElement("canvas");o.width=3520,o.height=4160;const r=o.getContext("2d");r.scale(2,2),r.translate(1120,1170);function a(S,T,y){r.beginPath(),S.forEach(([p,_],g)=>g?r.lineTo(p,_):r.moveTo(p,_)),y?(r.strokeStyle=T,r.lineWidth=y,r.stroke()):(r.closePath(),r.fillStyle=T,r.fill())}r.fillStyle="#cfe8b7",r.fillRect(-1120,-1170,1760,2080),a($o,"#a5d98f");for(let S of Js)a(S,"#62cad6");for(let[S,T,y,p]of ea)be(r,S,T,y,p,"#8dce75");r.lineCap="round",r.lineJoin="round";for(let[S,...T]of[...na,..._c,...vu])a(T,"#fffce4",S);r.fillStyle="#fffce4",r.fillRect(62,-19,28,38),r.fillRect(226,-12,27,24),r.fillRect(413,-22,46,44),r.fillRect(462,-265,12,531),be(r,266,-331,17.7,17.7,"#fffce4"),be(r,266,-331,7,7,"#6cbb71");for(let S of[116,155,195])for(let T of[-1,1])r.fillStyle="#77ba62",r.fillRect(S-16,5.39*T-3.5,32,7);for(let S of[304,370])r.fillStyle="#88cc6b",r.fillRect(S-27,-15,54,30);r.fillStyle="#ffaf75",r.fillRect(337,-4,4,8),a(Array.from({length:88},(S,T)=>[Pn(T+87),T+87]),"#fff4da",13);for(const[S,T]of Mc)be(r,S,T,5.5,5.5,"#f2dfb8");r.fillStyle="#f2dfb8",r.fillRect(-184,153.5,31,9),r.fillRect(-54,-21,37,42);for(let[S,T,y,p,,_]of[...Ks,...gu])r.fillStyle=_?"#91aba0":"#8bb0a0",r.fillRect(S-y/2,T-p/2+2,y,p),r.fillStyle=_?"#ffddad":"#fff1ce",r.fillRect(S-y/2,T-p/2,y,p);be(r,-206,-249,31,21,"#fffce4"),be(r,-206,-249,20.6,12.3,"#71b368"),be(r,-206,-255.6,5.8,1.68,"#b96948"),r.fillStyle="#fff1ce",r.beginPath(),r.arc(-263,-235,17.3,-$/2,$/2),r.fill(),r.save(),r.translate(-153,-224),r.rotate(-$/4),r.fillRect(-18.6,-5.65,37.2,11.3),r.restore(),r.fillStyle="#ffc280",r.fillRect(0,-18,36,36),be(r,53,45,30,30,"#ffdfb4"),be(r,149,-413,50,50,"#fff6d8");for(let[S,T,y,p]of $s)r.fillStyle="#e9946c",r.fillRect(S-y/2,T-p/2,y,p),r.fillStyle="#59a28f",r.fillRect(S-y/2+4,T-p/2+4,y-8,p-8);r.fillStyle="#3a8574",r.textAlign="center",r.font="bold 30px sans-serif";for(const[S,T,y]of[["北区",-491,-996],["南区",-215,765],["小蠡湖",-119,71],["东门",516,8],["长广溪",-842,212],["体育中心",277,-412]])r.fillText(S,T,y);be(r,436,0,15,16,"#bfd1cc"),be(r,436,0,5,10,"#ff9693"),r.fillStyle="#48bdd2",r.fillRect(231,-8,16,16),r.fillStyle="#8d583c",r.fillRect(236,-3,6,6);for(let[S,T,y,p]of Ko)for(let _ of[0,9])r.fillStyle=_?"#61bc84":"#ef9883",r.beginPath(),r.roundRect(S-y+_,T-p+_,2*(y-_),2*(p-_),y-_),r.fill();const l=document.querySelector("#lookup"),c=document.querySelector("#spots"),f=document.querySelector("#districts"),d=[],h=["常用","院楼","北区","南区","生活","桥梁","全校"];let u=0;const x=h.map((S,T)=>{const y=document.createElement("button");return y.textContent=S,y.onclick=()=>{u=T,l.value="",v()},f.append(y),y}),E=[11,22,24,25,26];Le.forEach(([S,T,y,p,_,g],b)=>{const D=g?String(g).padStart(2,"0"):b===ks?"岛":"·";function O(M,w){const A=document.createElement("button");return M.append(A),A.innerHTML=w,A.title=[S,Zf(g),_].filter(Boolean).join(" · "),A.setAttribute("aria-label",S),A.onclick=()=>s(b),A}const I=b===ks?null:O(t,D),U=O(c,"<i>"+D+"</i><span>"+S+"</span>");if(I){const M=()=>I.classList.add("hot"),w=()=>I.classList.remove("hot");U.onmouseenter=U.onfocus=M,U.onmouseleave=U.onblur=w}const L=[b<20||b===21||b===22||g===58||g===84||b===ks,!!g&&/院|系$|中心$|馆$|楼$|工程|科学/.test(S),y<-325,y>190,/苑$|园$|食堂|超市|球场|公寓|宾馆|医院/.test(S)||b===7||b===21||E.includes(b),S.includes("桥")&&!S.endsWith("南岸"),!0];d.push({marker:I,entry:U,x:T,z:y,tags:L})});function v(){const S=Sc(l.value),T=[];x.forEach((g,b)=>g.classList.toggle("active",b===u&&!S));let y=0,p=0;for(const[g,{marker:b,entry:D,x:O,z:I,tags:U}]of d.entries()){if(D.hidden=S?!_u(Le[g],S):!U[u],D.hidden||(y++,p=Le[g][5]),!b)continue;b.classList.remove("hot");const L=(O+1120)/1760,M=(I+1170)/2080;if(b.style.left=100*L+"%",b.style.top=100*M+"%",b.hidden=D.hidden,b.hidden)continue;const w=T.every(([A,C])=>Math.hypot(L-A,(M-C)*1.18)>(t.clientWidth<335?.071:.054));b.classList.toggle("dot",!w||!Le[g][5]),w&&Le[g][5]&&T.push([L,M])}c.scrollTop=0;const _=p===45?"原理学院 · 光电、数学与数据科学":Zf(p);document.querySelector("#matches").textContent=y?y===1&&_?_:y+" 个地点 · 数字查校图，楼号加“号楼”":"未找到地点，试试简称"}l.oninput=v,l.onkeydown=S=>{S.key==="Enter"&&!S.isComposing&&d.find(T=>!T.entry.hidden)?.entry.click()},v();function m(S,T,y,p,_){S.save(),S.translate(T,y),S.rotate(-p),S.scale(_,_),S.lineWidth=2,S.lineJoin="round",S.beginPath(),S.moveTo(0,13),S.lineTo(-9,-10),S.lineTo(0,-6),S.lineTo(9,-10),S.closePath(),S.fillStyle="#f26a31",S.strokeStyle="#fff",S.stroke(),S.fill(),S.restore()}function R(S,T,y){const p=e.getContext("2d");l.value="",u=0,v(),p.drawImage(o,0,0,1320,1560),p.fillStyle="#206c66",p.font="bold 30px Arial",p.fillText("↑ N",46,66),y||m(p,(S.x+1120)*.75,(S.z+1170)*.75,T,2.68)}function P(S,T,y){if(i.fillStyle="#65cddf",i.fillRect(0,0,320,320),y){be(i,160-S.x*3,160-S.z*3,114,114,"#fff3ce");for(let[p,_]of[[0,0],[-12,-6],[12,-6],[0,-15]])i.fillStyle="#ef936b",i.fillRect(147+(p-S.x)*3,155+(_-S.z)*3,26,10)}else{i.drawImage(o,(S.x+1120)*2-108,(S.z+1170)*2-108,216,216,0,0,320,320);for(let[,p,_]of Le.slice(0,-1)){let g=160+(p-S.x)*320/108,b=160+(_-S.z)*320/108;Math.hypot(g-160,b-160)>25&&(be(i,g,b,10,10,"#fff"),be(i,g,b,7,7,"#158880"))}}i.beginPath(),i.moveTo(160,160),i.arc(160,160,85,$*.5-T-.6,$*.5-T+.6),i.fillStyle="#067a9844",i.fill(),m(i,160,160,T,2)}return{large:R,small:P}}const qt=s=>document.querySelector(s),Pu={switch:"M3 8l9-5 9 5v9l-9 5-9-5z M3 8l9 5 9-5M12 13v9M7.5 5.5l9 5",reset:"M3 11a9 9 0 1 1 2 7M3 4v7h7",photo:"M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0",cog:"M4 6h9m4 0h3M4 12h3m4 0h9M4 18h10m4 0h2 M17 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0M11 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0M18 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0",jump:"M4 12l8-8 8 8M12 4v15M5 21h14"},Lu=s=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="'+Pu[s]+'"/></svg>';for(const s in Pu)qt("#"+s).innerHTML=Lu(s);let Oe={quality:innerWidth<800?0:1,sound:!0,dusk:0,shake:!0,sensitivity:100,touch:matchMedia("(pointer: coarse)").matches};try{Object.assign(Oe,JSON.parse(localStorage.jnuSpring||"{}"))}catch{}const Tc=()=>{try{localStorage.jnuSpring=JSON.stringify(Oe)}catch{}};let Wn=new S0,re=new pn(54,1,.264,820),ii;try{ii=new $g({antialias:!0,powerPreference:"high-performance"})}catch(s){throw qt("#loading p").textContent="请使用支持 WebGL 2 的浏览器并开启硬件加速",s}const wi=ii.domElement;qt("#game").append(wi);ii.shadowMap.enabled=!0;ii.shadowMap.type=bh;Wn.background=new Qt("#9ad9ff");Wn.fog=new ac(11658233,.0046);const Me=new dp(16773327,2.25),kr=new cp(16775679,16769003,1.97);Wn.add(Me,Me.target,kr);Me.castShadow=!0;Me.shadow.normalBias=.038;Me.shadow.bias=-25e-5;Object.assign(Me.shadow.camera,{left:-68,right:68,top:68,bottom:-68,near:.5,far:290});Me.shadow.camera.updateProjectionMatrix();const Ac=new mn,Rc=new mn;Wn.add(Ac,Rc);const jl=e3(Wn),io=E3(Ac),Ho=Qx(Rc),sn=T3(Wn),Cc=e_(Wn);!ii.extensions.has("EXT_color_buffer_float")&&!ii.extensions.has("EXT_color_buffer_half_float")&&(io.mirror.getRenderTarget().texture.type=Hn);const Iu=n_(ca),Jt=sn.root.position,xi=new ut,Kn=new Set,zi=new Tt,Nr=new Fh,Ls=new ut,Yl=new ut(0,1,0);let de=!1,er=io.blocks,De=0,ls=-.06,rs=7,To=0,yi=!0,Vs=0,Go=0,Ni=0,cs=0,kn="",as=!1,Fn=0,Du=0,Yr=0,vh=-1,Wo=null,nn=null,xh,Ns=1,Vr=!1,ra=!1;const aa=s=>t_(s,Oe.sound);function Pc(s){qt("#toast").textContent=s,qt("#toast").classList.add("show"),clearTimeout(xh),xh=setTimeout(()=>qt("#toast").classList.remove("show"),2e3)}const si=[["自由取景"],["东门题名石",[477,3.18,0],[436,3.65,0],33],["鼎前望塔",[261,2.05,0],[239,4.45,0],28],["小蠡湖西岸",[-164,4.9,154],[2,27,37],31],["中轴鸟瞰",[350,330,292],[233,1,0],38],["馆前花径",[136,2.73,0],[68,20.88,0],48]];si.push(["曲水桥侧影",[-103,4.25,163],[0,10,124],36],["桥上望塔",[Pn(133),9.7,133],[19,29,4],49],["一教南庭",[146,3.55,-34],[162,11,-94],44],["二教正门",[179,3.1,341],[158,10.8,285],48],["教学区鸟瞰",[-200,292,152],[80,0,68],49]);si.push(["钱伟长楼西门",[48,4.01,-268],[110,9,-267],43],["钱伟长楼内庭",[178,3.46,-253],[124,7.54,-270],44],["黄山路上空",[21,176,-138],[170,1,-314],46],["体育中心全景",[35,257,-253],[202,0,-514],44],["北区公寓",[-435,245,-544],[-373,1,-841],47],["南区水岸",[154,228,710],[-150,0,529],48],["湖西学区",[-62,223,55],[-371,0,232],47]);si.push(["计算机学院与院名石",[-219,4.48,-276],[-204,8.42,-226],43],["计算机学院院名石",[-204,2.17,-270],[-206,1.81,-255],31],["无锡医学院东门",[-446,3.2,99],[-486,10.71,65],40],["医学大楼鸟瞰",[-345,117,169],[-526,0,52],39],["七曲桥",[-7,24,-49],[-54,.5,-90],41],["正心桥",[203,7,179],[267,3,151],37],["即心桥",[-338,14,-58],[-379,2,-76],45],["湖心岛",[-115,57,-42],[-224,0,-67],41],["湿地折桥",[-470,12,-67],[-507,1,-101],39],["北岸学院群",[-88,154,-11],[-216,0,-201],48]);const Vn=si.length;si.push(["奶蛙合影"]);let Re=0,_h=0;function Nu(s){la(),Re===Vn&&(sn.root.rotation.y=_h),s===Vn&&(_h=sn.root.rotation.y,sn.root.rotation.y=De+$,xi.set(0,0,0)),Re=s,sn.root.visible=sn.shadow.visible=s===0||s===Vn,qt("#pose").hidden=!!s&&s!==Vn,qt("#views").value=String(s),Lc()}si.forEach(([s],t)=>qt("#views").add(new Option(s,t)));qt("#views").onchange=s=>Nu(Number(s.target.value));function Lc(){re.aspect=innerWidth/innerHeight,re.fov=re.aspect<.85?68:54,Re===Vn?re.fov=re.aspect<.75?Math.max(59,Math.atan(.26/re.aspect)*360/$):47:Re&&(re.fov=Math.min(91,si[Re][3]*Math.max(1,Math.sqrt(1.42/re.aspect)))),Re===4&&re.aspect<1.42&&(re.fov=Math.min(88,Math.atan(.57/re.aspect)*360/$));const s=Re&&Re!==Vn&&si[Re][1][1]>80;re.near=s?24:.264,re.far=s?1200:820;const t=s?318:68;Object.assign(Me.shadow.camera,{left:-t,right:t,top:t,bottom:-t,far:s?1210:290}),Me.shadow.normalBias=s?.16:.038,Me.shadow.camera.updateProjectionMatrix(),re.updateProjectionMatrix(),ii.setPixelRatio(Math.min(devicePixelRatio,[.83,1.25,2][Oe.quality],Math.sqrt([11e5,21e5,42e5][Oe.quality]/(innerWidth*innerHeight)))),ii.setSize(innerWidth,innerHeight,!1)}function Uu(s){Oe.quality=s,Lc(),Me.castShadow=s>0,Wn.fog.density=[.00222,.00144,.00123][s],Me.shadow.mapSize.setScalar(s===2?3072:1536),Me.shadow.map&&(Me.shadow.map.dispose(),Me.shadow.map=null),qt(".choices").querySelectorAll("button").forEach((t,e)=>t.classList.toggle("selected",s===e)),qt("#detail").textContent=["降低分辨率，保留接触阴影与水面波纹","柔和动态阴影，开启湖面实时倒影","高分辨率渲染，精细阴影与实时倒影"][s],Tc()}window.addEventListener("resize",Lc);qt(".choices").querySelectorAll("button").forEach((s,t)=>s.onclick=()=>Uu(t));Uu(Oe.quality);const Ao=new ut;function Fu(s){Oe.dusk=s,qt("#sunlight").value=String(s),Ao.set(...s?[-124,48,-46]:[63,96,50]),Me.color.set(s?16757353:16773845),Me.intensity=s?2.72:2.52,kr.color.set(s?12372735:14807807),kr.groundColor.set(s?16757649:16770509),kr.intensity=s?1.49:1.82,Wn.fog.color.set(s?15180955:11658233),Tc()}qt("#sunlight").onchange=s=>Fu(+s.target.value);Fu(Oe.dusk);for(let s of["sensitivity","shake","sound","touch"]){const t=qt("#"+s),e=s==="sensitivity";e?t.value=Oe[s]:t.checked=Oe[s],t.oninput=()=>{Oe[s]=e?+t.value:t.checked,Tc(),document.body.classList.toggle("touch",Oe.touch)}}document.body.classList.toggle("touch",Oe.touch);for(let[s,t]of[["移动 / 奔跑","WASD / Shift"],["跳跃 / 挥手","空格 / G"],["旋转 / 缩放","拖动 / 滚轮"],["瞄准发射","单击 / F"],["地图 / 海岛","M / B"],["拍照 / 重置","P / R"],["说明 / 返回","H / Esc"]])qt("#keys").insertAdjacentHTML("beforeend","<div>"+s+"<kbd>"+t+"</kbd></div>");function la(){Kn.clear(),zi.set(0,0),qt("#joystick i").style.transform="",Wo=null,nn=null,ra=!1}function bi(s=""){s===kn&&(s=""),kn=s,la(),qt("#overlay").hidden=!s;for(let t of["options","map","guide"])qt("#"+t).hidden=t!==s;qt("h1").textContent={options:"游戏设置",map:"校园地图 · 点击传送",guide:"操作说明"}[s]||"",s==="map"&&Iu.large(Jt,De,de)}function Zl(){as=!as,qt("#views").hidden=de,Nu(0),qt("#toast").classList.remove("show"),qt("#hud").hidden=as,qt("#cameraBar").classList.toggle("active",as),la()}qt("#photo").onclick=qt("#back").onclick=Zl;qt("#save").onclick=()=>{ii.render(Wn,re),wi.toBlob(s=>{if(!s)return;let t=document.createElement("a");t.href=URL.createObjectURL(s),t.download="江南大学-"+(Re?si[Re][0]:Le[Yr][0])+".png",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),2500)})};qt("#help").onclick=()=>bi("guide");qt("#cog").onclick=()=>bi("options");qt("#radar").onclick=()=>bi("map");qt("#close").onclick=()=>bi();qt("#overlay").onclick=s=>{s.target===qt("#overlay")&&bi()};function ca(s,t=!1){bi(),de||(Du=Fn),Fn=s,Yr=s,de=s===ks,sn.reset(de),Ac.visible=!de,Rc.visible=de;const[e,n,i,o]=Le[s];De=o;const r={0:-.009,1:-.219,2:-.065,3:-.132,4:-.105,5:-.21,6:-.173,16:-.109,17:-.25,18:-.122,7:-.049,19:-.144,20:-.114,21:-.211,22:-.04,11:-.039,9:.05,10:.026,74:-.206,67:-.16,12:-.07,13:-.21,14:-.07,15:-.27,[ks]:-.056};e.includes("桥")&&s!==3&&(r[s]=.19),e==="无锡医学院"&&(r[s]=-.143),e==="人工智能与计算机学院"&&(r[s]=-.091),ls=r[s]??(s>=36?-.168:s>=19?-.144:-.09),rs=s===0?10.35:s===19?11.5:s===4?8.7:8.35,sn.root.rotation.y=De+(s===0?$:0),Jt.set(n,de?.09:yc(n,i),i),xi.set(0,0,0),yi=!0,To=Vs=Go=cs=0,Cc.clear(),Ns=1,Vr=!1,er=de?Ho.obstacles():io.blocks,qt("#switch").innerHTML=Lu("switch")+(de?"返回校园":"积木海岛"),qt("#region").textContent=de?"虚构 · 破坏沙盒":"无锡 · 蠡湖校区",qt("#weapon").textContent=de?"积木火箭":"烟花火箭",qt("#near").textContent=e,t||(aa("move"),Pc(de?"积木海岛　·　发射拆塔，R 恢复":e))}function Ou(){de&&Ho.reset(),ca(Fn),Pc(de?"积木与场景已恢复":"已返回传送点")}function zu(){ca(de?Du:ks)}qt("#switch").onclick=zu;qt("#reset").onclick=qt("#restore").onclick=Ou;const i_=new URLSearchParams(location.search).get("place"),s_=r3(i_);ca(s_,!0);function Ic(){kn||!yi||Re&&Re!==Vn||(sn.root.rotation.y=De+$,sn.wave())}qt("#avatar").onclick=Ic;qt("#pose").onclick=Ic;function Bu(){!kn&&yi&&(To=8.45,yi=!1,aa("jump"))}const Zr=(s,t)=>de?.09:yc(s,t);function Ui(s,t,e,n=!0){Nr.set(s,t);let i=e,o=!1;for(let r of er)if(Nr.intersectBox(r,Ls)){let a=Ls.distanceTo(s);a<i&&(i=a,o=!0)}if(n){for(let r=.05;r<=i;r+=.23)if(Nr.at(r,Ls),Ls.y<=Zr(Ls.x,Ls.z)){i=r,o=!0;break}}return o?Nr.at(i,new ut):null}function fa(){if(Vs>0||kn||as)return;Vs=.67,cs=.45,sn.root.rotation.y=De,sn.fire(),aa("fire");const s=re.getWorldDirection(new ut),t=re.position,e=Ui(t,s,105)||t.clone().addScaledVector(s,100);let n=Jt.clone().add(new ut(-Ct(De)*.936+.8*Et(De),1.04,Et(De)*.936+.8*Ct(De)));const i=Jt.clone().add(new ut(0,1.04,0)),o=n.clone().sub(i);Ui(i,o.clone().normalize(),o.length(),!1)&&(n=i);const r=e.clone().sub(n);r.y+=77e-5*r.lengthSq(),Cc.launch(n,r.normalize()),Go=.054}qt("#jump").onpointerdown=Bu;qt("#fire").onpointerdown=s=>{s.currentTarget.setPointerCapture(s.pointerId),ra=!0,fa()};qt("#fire").onlostpointercapture=()=>ra=!1;window.addEventListener("keydown",s=>{if(!(s.target.id==="lookup"&&s.code!=="Escape")&&(s.code==="Space"&&s.preventDefault(),!kn&&!Re&&Kn.add(s.code),!s.repeat)){if(s.code==="Escape"){as?Zl():bi(kn?"":"options");return}s.code==="KeyP"&&!kn&&Zl(),s.code==="KeyG"&&Ic(),!as&&(s.code==="KeyH"&&bi("guide"),s.code==="KeyM"&&bi("map"),!kn&&(s.code==="KeyB"&&zu(),s.code==="KeyR"&&Ou(),s.code==="Space"&&Bu(),s.code==="KeyF"&&fa()))}});window.addEventListener("keyup",s=>Kn.delete(s.code));window.addEventListener("blur",la);wi.oncontextmenu=s=>s.preventDefault();wi.onpointerdown=s=>{kn||nn||Re&&Re!==Vn||(wi.setPointerCapture(s.pointerId),nn={id:s.pointerId,x:s.clientX,y:s.clientY,len:0})};wi.onpointermove=s=>{if(!nn||s.pointerId!==nn.id)return;let t=s.clientX-nn.x,e=s.clientY-nn.y;nn.len+=Math.abs(t)+Math.abs(e),nn.x=s.clientX,nn.y=s.clientY,De-=t*45e-6*Oe.sensitivity,Re!==Vn&&(ls=Vi(ls+e*38e-6*Oe.sensitivity,-.94,1.07))};wi.onpointerup=s=>{nn&&s.pointerId===nn.id&&(nn.len<5&&s.button===0&&s.pointerType==="mouse"&&fa(),nn=null)};wi.onpointercancel=()=>nn=null;wi.onwheel=s=>!Re&&(rs=Vi(rs+s.deltaY*.005,4.4,13));const Xo=qt("#joystick");function ku(s){if(Wo!==s.pointerId)return;let t=Xo.getBoundingClientRect();zi.set((s.clientX-t.left-t.width/2)/42,(s.clientY-t.top-t.height/2)/42).clampLength(0,1),qt("#joystick i").style.transform="translate("+zi.x*35+"px,"+zi.y*35+"px)"}Xo.onpointerdown=s=>{Wo=s.pointerId,Xo.setPointerCapture(Wo),ku(s)};Xo.onpointermove=ku;Xo.onlostpointercapture=()=>{zi.set(0,0),Wo=null,qt("#joystick i").style.transform=""};function yh(s,t){if(Math.abs(t)<1e-5)return;let e=s==="x"?Jt.x+t:Jt.x,n=s==="z"?Jt.z+t:Jt.z;if(!(!de&&Math.abs(n)<19.4&&Jt.y<1.5&&yc(e,n)-Jt.y>.24&&e>57&&e<78)&&!(de?Math.hypot(e,n)>35:!Jo($o,e,n))){if(!de&&xu(e,n)){Ni-vh>4&&(Pc("沿岸行走，或从桥上过湖"),vh=Ni);return}for(let i of de?er:io.around(e,n)){if(i.min.y>Jt.y+2.45||i.max.y<Jt.y-.01&&i.max.y<1.76)continue;const o=Vi(e,i.min.x,i.max.x),r=Vi(n,i.min.z,i.max.z);if((e-o)**2+(n-r)**2<.39**2&&(e-o)**2+(n-r)**2<(Jt.x-o)**2+(Jt.z-r)**2)return}Jt[s]+=t}}function o_(s){let t=+Kn.has("KeyD")-Kn.has("KeyA")+zi.x,e=+Kn.has("KeyW")-Kn.has("KeyS")-zi.y,n=new ut(Et(De)*e-Ct(De)*t,0,Ct(De)*e+Et(De)*t).clampLength(0,1),i=(Kn.has("ShiftLeft")||Kn.has("ShiftRight")||zi.length()>.93)&&n.lengthSq()>.1&&!Vr;Ns=Vi(Ns+(i?-.039:.19)*s,0,1),Ns===0&&(Vr=!0),Ns>.29&&(Vr=!1),xi.lerp(n.multiplyScalar(i?12:5.3),1-Math.exp(-14*s));let r=(cs>0?De:xi.length()>.25?Math.atan2(xi.x,xi.z):sn.root.rotation.y)-sn.root.rotation.y;sn.root.rotation.y+=Math.atan2(Et(r),Ct(r))*(1-Math.exp(-17*s));let a=Math.ceil(s/.016);for(let l=0;l<a;l++){yh("x",xi.x*s/a),yh("z",xi.z*s/a);let c=Zr(Jt.x,Jt.z);for(let f of de?er:io.around(Jt.x,Jt.z))f.max.y<1.76&&Jt.y>=f.max.y-.02&&Jt.x>=f.min.x-.26&&Jt.x<=f.max.x+.26&&Jt.z>=f.min.z-.26&&Jt.z<=f.max.z+.26&&(c=Math.max(c,f.max.y));To-=21*s/a,Jt.y+=To*s/a,yi&&Jt.y-c>.24&&(yi=!1),(Jt.y<=c||yi)&&(Jt.y=c,To=0,yi=!0)}sn.update(Ni,s,Math.min(xi.length()/9,1),!yi,Zr(Jt.x,Jt.z),cs>0?ls:0,de),qt(".bar span").style.width=Ns*100+"%",qt("#status").textContent=i?"奔跑中":de?"破坏沙盒":"自由探索"}function r_(s){let t=new ut(Et(De)*Ct(ls),-Et(ls),Ct(De)*Ct(ls)),e=Jt.clone().addScaledVector(Yl,Math.min(3.71,rs*.378)),n=t.clone().negate(),i=Ui(e,n,rs,!1);const o=i?Math.max(.4,i.distanceTo(e)-.26):rs;if(e.y-=Math.max(0,e.y-Jt.y-1.32)*(1-o/rs),re.position.copy(e).addScaledVector(n,o),re.position.y=Math.max(re.position.y,Zr(re.position.x,re.position.z)+.34),Oe.shake&&re.position.add(new ut(ht()-.5,ht()-.5,ht()-.5).multiplyScalar(Go)),(Fn>=36&&!Le[Fn][0].includes("桥")||Fn===19||Fn===20)&&!de&&Math.hypot(Jt.x-Le[Fn][1],Jt.z-Le[Fn][2])<9){const r=1-Math.hypot(Jt.x-Le[Fn][1],Jt.z-Le[Fn][2])/9,a=new ut(t.z,0,-t.x).normalize(),l=2.89*r;Ui(re.position,a,l+.22,!1)||(re.position.addScaledVector(a,l),e.addScaledVector(a,l*.54))}re.lookAt(e),Go*=Math.exp(-10*s),Me.target.position.set(Math.round(Jt.x),0,Math.round(Jt.z)),Me.position.copy(Me.target.position).add(Ao),jl(re,Ni,Oe.dusk)}function a_(s){de&&(Ho.explode(s),er=Ho.obstacles()),aa("burst"),Go=.52}let Mh=performance.now(),el=0;function Vu(s){let t=Vi((s-Mh)/1e3,1e-4,.08);if(Mh=s,!kn){if(Ni+=t,Vs=Math.max(0,Vs-t),cs=Math.max(0,cs-t),(!Re||Re===Vn)&&o_(t),(ra||Kn.has("KeyF"))&&fa(),Cc.update(t,Ui,a_),de&&Ho.update(t),Re===Vn){const e=Jt.clone().addScaledVector(Yl,1.18),n=new ut(-Et(De),.063,-Ct(De)).normalize(),i=new ut(Ct(De),0,-Et(De)),o=Math.min(2.4,Math.max(0,re.aspect-.84)*2.98),r=Ui(e,i,o+.27,!1);let a=r?Math.max(0,r.distanceTo(e)-.27):o,l=4.86;if(e.addScaledVector(i,a),Ui(e,n,l+.21,!1)){a=0,e.copy(Jt).addScaledVector(Yl,1.18);const c=Ui(e,n,l+.21,!1);c&&(l=Math.max(.55,c.distanceTo(e)-.21))}re.position.copy(e).addScaledVector(n,l),re.lookAt(e.addScaledVector(i,-a*.255)),Me.target.position.copy(Jt),Me.position.copy(Jt).add(Ao),jl(re,Ni,Oe.dusk)}else if(Re){let[,e,n]=si[Re];re.position.set(...e),re.lookAt(...n),e[1]>80?(Me.target.position.set(...n),Me.position.copy(Me.target.position).addScaledVector(Ao,4.8)):(Me.target.position.set((e[0]+n[0])*.5,0,(e[2]+n[2])*.5),Me.position.copy(Me.target.position).add(Ao)),jl(re,Ni,Oe.dusk)}else r_(t);if(de||io.tick(Ni,Re?re.position:Jt,Oe.quality,Oe.dusk),!Re&&el%4===0){if(!de){let e=1/0;Le.slice(0,-1).forEach(([,n,i],o)=>{let r=Math.hypot(Jt.x-n,Jt.z-i);r<e&&(e=r,Yr=o)}),qt("#near").textContent=Le[Yr][0]}Iu.small(Jt,De,de),qt("#hud").classList.toggle("aiming",de||cs>0||!!nn),qt("#fire").classList.toggle("cool",Vs>0)}ii.render(Wn,re),el++,el===2&&qt("#loading").remove()}requestAnimationFrame(Vu)}requestAnimationFrame(Vu);
