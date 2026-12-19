(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();const Dl="180",Rf=0,Rc=1,Cf=2,lh=1,ch=2,ui=3,Li=0,nn=1,We=2,Ri=0,Ds=1,Cc=2,Pc=3,Lc=4,Pf=5,qi=100,Lf=101,If=102,Df=103,Nf=104,Uf=200,Ff=201,Of=202,Bf=203,Ba=204,za=205,zf=206,kf=207,Vf=208,Hf=209,Gf=210,Wf=211,Xf=212,qf=213,Yf=214,ka=0,Va=1,Ha=2,Fs=3,Ga=4,Wa=5,Xa=6,qa=7,Nl=0,jf=1,Zf=2,Ci=0,Kf=1,$f=2,Jf=3,Qf=4,td=5,ed=6,nd=7,uh=300,Os=301,Bs=302,Ya=303,ja=304,Do=306,zs=1e3,Zi=1001,Za=1002,mn=1003,id=1004,Br=1005,Hn=1006,Zo=1007,Ki=1008,Dn=1009,hh=1010,fh=1011,mr=1012,Ul=1013,is=1014,Gn=1015,Ws=1016,Fl=1017,Ol=1018,gr=1020,dh=35902,ph=35899,mh=1021,gh=1022,Pn=1023,vr=1026,_r=1027,Bl=1028,zl=1029,vh=1030,kl=1031,Vl=1033,go=33776,vo=33777,_o=33778,xo=33779,Ka=35840,$a=35841,Ja=35842,Qa=35843,tl=36196,el=37492,nl=37496,il=37808,sl=37809,rl=37810,ol=37811,al=37812,ll=37813,cl=37814,ul=37815,hl=37816,fl=37817,dl=37818,pl=37819,ml=37820,gl=37821,vl=36492,_l=36494,xl=36495,yl=36283,Ml=36284,Sl=36285,bl=36286,sd=3200,rd=3201,_h=0,od=1,fi="",pn="srgb",ks="srgb-linear",bo="linear",ve="srgb",cs=7680,Ic=519,ad=512,ld=513,cd=514,xh=515,ud=516,hd=517,fd=518,dd=519,Dc=35044,pd=35048,Nc="300 es",Wn=2e3,Eo=2001;class Xs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Uc=1234567;const cr=Math.PI/180,xr=180/Math.PI;function os(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xe[r&255]+Xe[r>>8&255]+Xe[r>>16&255]+Xe[r>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]).toLowerCase()}function se(r,t,e){return Math.max(t,Math.min(e,r))}function Hl(r,t){return(r%t+t)%t}function md(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function gd(r,t,e){return r!==t?(e-r)/(t-r):0}function ur(r,t,e){return(1-e)*r+e*t}function vd(r,t,e,n){return ur(r,t,1-Math.exp(-e*n))}function _d(r,t=1){return t-Math.abs(Hl(r,t*2)-t)}function xd(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function yd(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Md(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Sd(r,t){return r+Math.random()*(t-r)}function bd(r){return r*(.5-Math.random())}function Ed(r){r!==void 0&&(Uc=r);let t=Uc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wd(r){return r*cr}function Td(r){return r*xr}function Ad(r){return(r&r-1)===0&&r!==0}function Rd(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Cd(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Pd(r,t,e,n,i){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),u=o((t+n)/2),h=s((t-n)/2),f=o((t-n)/2),d=s((n-t)/2),v=o((n-t)/2);switch(i){case"XYX":r.set(a*u,l*h,l*f,a*c);break;case"YZY":r.set(l*f,a*u,l*h,a*c);break;case"ZXZ":r.set(l*h,l*f,a*u,a*c);break;case"XZX":r.set(a*u,l*v,l*d,a*c);break;case"YXY":r.set(l*d,a*u,l*v,a*c);break;case"ZYZ":r.set(l*v,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function As(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Qe(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Rs={DEG2RAD:cr,RAD2DEG:xr,generateUUID:os,clamp:se,euclideanModulo:Hl,mapLinear:md,inverseLerp:gd,lerp:ur,damp:vd,pingpong:_d,smoothstep:xd,smootherstep:yd,randInt:Md,randFloat:Sd,randFloatSpread:bd,seededRandom:Ed,degToRad:wd,radToDeg:Td,isPowerOfTwo:Ad,ceilPowerOfTwo:Rd,floorPowerOfTwo:Cd,setQuaternionFromProperEuler:Pd,normalize:Qe,denormalize:As};class bt{constructor(t=0,e=0){bt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}let qs=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3];const f=s[o+0],d=s[o+1],v=s[o+2],_=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=v,t[e+3]=_;return}if(h!==_||l!==f||c!==d||u!==v){let m=1-a;const p=l*f+c*d+u*v+h*_,M=p>=0?1:-1,R=1-p*p;if(R>Number.EPSILON){const L=Math.sqrt(R),T=Math.atan2(L,p*M);m=Math.sin(m*T)/L,a=Math.sin(a*T)/L}const b=a*M;if(l=l*m+f*b,c=c*m+d*b,u=u*m+v*b,h=h*m+_*b,m===1-a){const L=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=L,c*=L,u*=L,h*=L}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=s[o],f=s[o+1],d=s[o+2],v=s[o+3];return t[e]=a*v+u*h+l*d-c*f,t[e+1]=l*v+u*f+c*h-a*d,t[e+2]=c*v+u*d+a*f-l*h,t[e+3]=u*v-a*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(s/2),f=l(n/2),d=l(i/2),v=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*d*v,this._y=c*d*h-f*u*v,this._z=c*u*v+f*d*h,this._w=c*u*h-f*d*v;break;case"YXZ":this._x=f*u*h+c*d*v,this._y=c*d*h-f*u*v,this._z=c*u*v-f*d*h,this._w=c*u*h+f*d*v;break;case"ZXY":this._x=f*u*h-c*d*v,this._y=c*d*h+f*u*v,this._z=c*u*v+f*d*h,this._w=c*u*h-f*d*v;break;case"ZYX":this._x=f*u*h-c*d*v,this._y=c*d*h+f*u*v,this._z=c*u*v-f*d*h,this._w=c*u*h+f*d*v;break;case"YZX":this._x=f*u*h+c*d*v,this._y=c*d*h+f*u*v,this._z=c*u*v-f*d*h,this._w=c*u*h-f*d*v;break;case"XZY":this._x=f*u*h-c*d*v,this._y=c*d*h-f*u*v,this._z=c*u*v+f*d*h,this._w=c*u*h+f*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};class G{constructor(t=0,e=0,n=0){G.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),u=2*(a*e-s*i),h=2*(s*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=i+l*h+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ko.copy(this).projectOnVector(t),this.sub(Ko)}reflect(t){return this.sub(Ko.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ko=new G,Fc=new qs;class ee{constructor(t,e,n,i,s,o,a,l,c){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],v=n[8],_=i[0],m=i[3],p=i[6],M=i[1],R=i[4],b=i[7],L=i[2],T=i[5],S=i[8];return s[0]=o*_+a*M+l*L,s[3]=o*m+a*R+l*T,s[6]=o*p+a*b+l*S,s[1]=c*_+u*M+h*L,s[4]=c*m+u*R+h*T,s[7]=c*p+u*b+h*S,s[2]=f*_+d*M+v*L,s[5]=f*m+d*R+v*T,s[8]=f*p+d*b+v*S,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*s,d=c*s-o*l,v=e*h+n*f+i*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/v;return t[0]=h*_,t[1]=(i*c-u*n)*_,t[2]=(a*n-i*o)*_,t[3]=f*_,t[4]=(u*e-i*l)*_,t[5]=(i*s-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply($o.makeScale(t,e)),this}rotate(t){return this.premultiply($o.makeRotation(-t)),this}translate(t,e){return this.premultiply($o.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const $o=new ee;function yh(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function wo(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Ld(){const r=wo("canvas");return r.style.display="block",r}const Oc={};function yr(r){r in Oc||(Oc[r]=!0,console.warn(r))}function Id(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const Bc=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zc=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dd(){const r={enabled:!0,workingColorSpace:ks,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ve&&(i.r=mi(i.r),i.g=mi(i.g),i.b=mi(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ve&&(i.r=Ns(i.r),i.g=Ns(i.g),i.b=Ns(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===fi?bo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return yr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return yr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[ks]:{primaries:t,whitePoint:n,transfer:bo,toXYZ:Bc,fromXYZ:zc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:Bc,fromXYZ:zc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),r}const ce=Dd();function mi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ns(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let us;class Nd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{us===void 0&&(us=wo("canvas")),us.width=t.width,us.height=t.height;const i=us.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=us}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=wo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=mi(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mi(e[n]/255)*255):e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ud=0;class Gl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=os(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Jo(i[o].image)):s.push(Jo(i[o]))}else s=Jo(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Jo(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Nd.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Fd=0;const Qo=new G;class Ke extends Xs{constructor(t=Ke.DEFAULT_IMAGE,e=Ke.DEFAULT_MAPPING,n=Zi,i=Zi,s=Hn,o=Ki,a=Pn,l=Dn,c=Ke.DEFAULT_ANISOTROPY,u=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=os(),this.name="",this.source=new Gl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Qo).x}get height(){return this.source.getSize(Qo).y}get depth(){return this.source.getSize(Qo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zs:t.x=t.x-Math.floor(t.x);break;case Zi:t.x=t.x<0?0:1;break;case Za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zs:t.y=t.y-Math.floor(t.y);break;case Zi:t.y=t.y<0?0:1;break;case Za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=uh;Ke.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,n=0,i=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],v=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(v+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const R=(c+1)/2,b=(d+1)/2,L=(p+1)/2,T=(u+f)/4,S=(h+_)/4,A=(v+m)/4;return R>b&&R>L?R<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(R),i=T/n,s=S/n):b>L?b<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(b),n=T/i,s=A/i):L<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(L),n=S/s,i=A/s),this.set(n,i,s,e),this}let M=Math.sqrt((m-v)*(m-v)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(m-v)/M,this.y=(h-_)/M,this.z=(f-u)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Od extends Xs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);const i={width:t,height:e,depth:n.depth},s=new Ke(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Gl(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ii extends Od{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Mh extends Ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=mn,this.minFilter=mn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bd extends Ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=mn,this.minFilter=mn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _i{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,wn):wn.fromBufferAttribute(s,o),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zr.copy(n.boundingBox)),zr.applyMatrix4(t.matrixWorld),this.union(zr)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zs),kr.subVectors(this.max,Zs),hs.subVectors(t.a,Zs),fs.subVectors(t.b,Zs),ds.subVectors(t.c,Zs),xi.subVectors(fs,hs),yi.subVectors(ds,fs),Bi.subVectors(hs,ds);let e=[0,-xi.z,xi.y,0,-yi.z,yi.y,0,-Bi.z,Bi.y,xi.z,0,-xi.x,yi.z,0,-yi.x,Bi.z,0,-Bi.x,-xi.y,xi.x,0,-yi.y,yi.x,0,-Bi.y,Bi.x,0];return!ta(e,hs,fs,ds,kr)||(e=[1,0,0,0,1,0,0,0,1],!ta(e,hs,fs,ds,kr))?!1:(Vr.crossVectors(xi,yi),e=[Vr.x,Vr.y,Vr.z],ta(e,hs,fs,ds,kr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Qn=[new G,new G,new G,new G,new G,new G,new G,new G],wn=new G,zr=new _i,hs=new G,fs=new G,ds=new G,xi=new G,yi=new G,Bi=new G,Zs=new G,kr=new G,Vr=new G,zi=new G;function ta(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){zi.fromArray(r,s);const a=i.x*Math.abs(zi.x)+i.y*Math.abs(zi.y)+i.z*Math.abs(zi.z),l=t.dot(zi),c=e.dot(zi),u=n.dot(zi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const zd=new _i,Ks=new G,ea=new G;class Ir{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):zd.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ks.subVectors(t,this.center);const e=Ks.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ks,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ea.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ks.copy(t.center).add(ea)),this.expandByPoint(Ks.copy(t.center).sub(ea))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ti=new G,na=new G,Hr=new G,Mi=new G,ia=new G,Gr=new G,sa=new G;let Sh=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ti.copy(this.origin).addScaledVector(this.direction,e),ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){na.copy(t).add(e).multiplyScalar(.5),Hr.copy(e).sub(t).normalize(),Mi.copy(this.origin).sub(na);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Hr),a=Mi.dot(this.direction),l=-Mi.dot(Hr),c=Mi.lengthSq(),u=Math.abs(1-o*o);let h,f,d,v;if(u>0)if(h=o*l-a,f=o*a-l,v=s*u,h>=0)if(f>=-v)if(f<=v){const _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-v?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=v?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(na).addScaledVector(Hr,f),d}intersectSphere(t,e){ti.subVectors(t.center,this.origin);const n=ti.dot(this.direction),i=ti.dot(ti)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),u>=0?(s=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ti)!==null}intersectTriangle(t,e,n,i,s){ia.subVectors(e,t),Gr.subVectors(n,t),sa.crossVectors(ia,Gr);let o=this.direction.dot(sa),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Mi.subVectors(this.origin,t);const l=a*this.direction.dot(Gr.crossVectors(Mi,Gr));if(l<0)return null;const c=a*this.direction.dot(ia.cross(Mi));if(c<0||l+c>o)return null;const u=-a*Mi.dot(sa);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};class me{constructor(t,e,n,i,s,o,a,l,c,u,h,f,d,v,_,m){me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,u,h,f,d,v,_,m)}set(t,e,n,i,s,o,a,l,c,u,h,f,d,v,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=v,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new me().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ps.setFromMatrixColumn(t,0).length(),s=1/ps.setFromMatrixColumn(t,1).length(),o=1/ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const f=o*u,d=o*h,v=a*u,_=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+v*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=v+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*u,d=l*h,v=c*u,_=c*h;e[0]=f+_*a,e[4]=v*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-v,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*u,d=l*h,v=c*u,_=c*h;e[0]=f-_*a,e[4]=-o*h,e[8]=v+d*a,e[1]=d+v*a,e[5]=o*u,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*u,d=o*h,v=a*u,_=a*h;e[0]=l*u,e[4]=v*c-d,e[8]=f*c+_,e[1]=l*h,e[5]=_*c+f,e[9]=d*c-v,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,v=a*l,_=a*c;e[0]=l*u,e[4]=_-f*h,e[8]=v*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*h+v,e[10]=f-_*h}else if(t.order==="XZY"){const f=o*l,d=o*c,v=a*l,_=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+_,e[5]=o*u,e[9]=d*h-v,e[2]=v*h-d,e[6]=a*u,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kd,t,Vd)}lookAt(t,e,n){const i=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),Si.crossVectors(n,hn),Si.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),Si.crossVectors(n,hn)),Si.normalize(),Wr.crossVectors(hn,Si),i[0]=Si.x,i[4]=Wr.x,i[8]=hn.x,i[1]=Si.y,i[5]=Wr.y,i[9]=hn.y,i[2]=Si.z,i[6]=Wr.z,i[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],v=n[2],_=n[6],m=n[10],p=n[14],M=n[3],R=n[7],b=n[11],L=n[15],T=i[0],S=i[4],A=i[8],E=i[12],w=i[1],I=i[5],U=i[9],P=i[13],O=i[2],D=i[6],x=i[10],g=i[14],y=i[3],C=i[7],B=i[11],H=i[15];return s[0]=o*T+a*w+l*O+c*y,s[4]=o*S+a*I+l*D+c*C,s[8]=o*A+a*U+l*x+c*B,s[12]=o*E+a*P+l*g+c*H,s[1]=u*T+h*w+f*O+d*y,s[5]=u*S+h*I+f*D+d*C,s[9]=u*A+h*U+f*x+d*B,s[13]=u*E+h*P+f*g+d*H,s[2]=v*T+_*w+m*O+p*y,s[6]=v*S+_*I+m*D+p*C,s[10]=v*A+_*U+m*x+p*B,s[14]=v*E+_*P+m*g+p*H,s[3]=M*T+R*w+b*O+L*y,s[7]=M*S+R*I+b*D+L*C,s[11]=M*A+R*U+b*x+L*B,s[15]=M*E+R*P+b*g+L*H,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],v=t[3],_=t[7],m=t[11],p=t[15];return v*(+s*l*h-i*c*h-s*a*f+n*c*f+i*a*d-n*l*d)+_*(+e*l*d-e*c*f+s*o*f-i*o*d+i*c*u-s*l*u)+m*(+e*c*h-e*a*d-s*o*h+n*o*d+s*a*u-n*c*u)+p*(-i*a*u-e*l*h+e*a*f+i*o*h-n*o*f+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],v=t[12],_=t[13],m=t[14],p=t[15],M=h*m*c-_*f*c+_*l*d-a*m*d-h*l*p+a*f*p,R=v*f*c-u*m*c-v*l*d+o*m*d+u*l*p-o*f*p,b=u*_*c-v*h*c+v*a*d-o*_*d-u*a*p+o*h*p,L=v*h*l-u*_*l-v*a*f+o*_*f+u*a*m-o*h*m,T=e*M+n*R+i*b+s*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/T;return t[0]=M*S,t[1]=(_*f*s-h*m*s-_*i*d+n*m*d+h*i*p-n*f*p)*S,t[2]=(a*m*s-_*l*s+_*i*c-n*m*c-a*i*p+n*l*p)*S,t[3]=(h*l*s-a*f*s-h*i*c+n*f*c+a*i*d-n*l*d)*S,t[4]=R*S,t[5]=(u*m*s-v*f*s+v*i*d-e*m*d-u*i*p+e*f*p)*S,t[6]=(v*l*s-o*m*s-v*i*c+e*m*c+o*i*p-e*l*p)*S,t[7]=(o*f*s-u*l*s+u*i*c-e*f*c-o*i*d+e*l*d)*S,t[8]=b*S,t[9]=(v*h*s-u*_*s-v*n*d+e*_*d+u*n*p-e*h*p)*S,t[10]=(o*_*s-v*a*s+v*n*c-e*_*c-o*n*p+e*a*p)*S,t[11]=(u*a*s-o*h*s-u*n*c+e*h*c+o*n*d-e*a*d)*S,t[12]=L*S,t[13]=(u*_*i-v*h*i+v*n*f-e*_*f-u*n*m+e*h*m)*S,t[14]=(v*a*i-o*_*i-v*n*l+e*_*l+o*n*m-e*a*m)*S,t[15]=(o*h*i-u*a*i+u*n*l-e*h*l-o*n*f+e*a*f)*S,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,h=a+a,f=s*c,d=s*u,v=s*h,_=o*u,m=o*h,p=a*h,M=l*c,R=l*u,b=l*h,L=n.x,T=n.y,S=n.z;return i[0]=(1-(_+p))*L,i[1]=(d+b)*L,i[2]=(v-R)*L,i[3]=0,i[4]=(d-b)*T,i[5]=(1-(f+p))*T,i[6]=(m+M)*T,i[7]=0,i[8]=(v+R)*S,i[9]=(m-M)*S,i[10]=(1-(f+_))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=ps.set(i[0],i[1],i[2]).length();const o=ps.set(i[4],i[5],i[6]).length(),a=ps.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Tn.copy(this);const c=1/s,u=1/o,h=1/a;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=u,Tn.elements[5]*=u,Tn.elements[6]*=u,Tn.elements[8]*=h,Tn.elements[9]*=h,Tn.elements[10]*=h,e.setFromRotationMatrix(Tn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Wn,l=!1){const c=this.elements,u=2*s/(e-t),h=2*s/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let v,_;if(l)v=s/(o-s),_=o*s/(o-s);else if(a===Wn)v=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Eo)v=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Wn,l=!1){const c=this.elements,u=2/(e-t),h=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i);let v,_;if(l)v=1/(o-s),_=o/(o-s);else if(a===Wn)v=-2/(o-s),_=-(o+s)/(o-s);else if(a===Eo)v=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ps=new G,Tn=new me,kd=new G(0,0,0),Vd=new G(1,1,1),Si=new G,Wr=new G,hn=new G,kc=new me,Vc=new qs;class jn{constructor(t=0,e=0,n=0,i=jn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vc.setFromEuler(this),this.setFromQuaternion(Vc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}jn.DEFAULT_ORDER="XYZ";class bh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Hd=0;const Hc=new G,ms=new qs,ei=new me,Xr=new G,$s=new G,Gd=new G,Wd=new qs,Gc=new G(1,0,0),Wc=new G(0,1,0),Xc=new G(0,0,1),qc={type:"added"},Xd={type:"removed"},gs={type:"childadded",child:null},ra={type:"childremoved",child:null};class Fe extends Xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Fe.DEFAULT_UP.clone();const t=new G,e=new jn,n=new qs,i=new G(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new me},normalMatrix:{value:new ee}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Fe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.multiply(ms),this}rotateOnWorldAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.premultiply(ms),this}rotateX(t){return this.rotateOnAxis(Gc,t)}rotateY(t){return this.rotateOnAxis(Wc,t)}rotateZ(t){return this.rotateOnAxis(Xc,t)}translateOnAxis(t,e){return Hc.copy(t).applyQuaternion(this.quaternion),this.position.add(Hc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gc,t)}translateY(t){return this.translateOnAxis(Wc,t)}translateZ(t){return this.translateOnAxis(Xc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xr.copy(t):Xr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt($s,Xr,this.up):ei.lookAt(Xr,$s,this.up),this.quaternion.setFromRotationMatrix(ei),i&&(ei.extractRotation(i.matrixWorld),ms.setFromRotationMatrix(ei),this.quaternion.premultiply(ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qc),gs.child=t,this.dispatchEvent(gs),gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xd),ra.child=t,this.dispatchEvent(ra),ra.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qc),gs.child=t,this.dispatchEvent(gs),gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,t,Gd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,Wd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),v=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=i,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Fe.DEFAULT_UP=new G(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const An=new G,ni=new G,oa=new G,ii=new G,vs=new G,_s=new G,Yc=new G,aa=new G,la=new G,ca=new G,ua=new fe,ha=new fe,fa=new fe;class Cn{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),An.subVectors(t,e),i.cross(An);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){An.subVectors(i,e),ni.subVectors(n,e),oa.subVectors(t,e);const o=An.dot(An),a=An.dot(ni),l=An.dot(oa),c=ni.dot(ni),u=ni.dot(oa),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,d=(c*l-a*u)*f,v=(o*u-a*l)*f;return s.set(1-d-v,v,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ii.x),l.addScaledVector(o,ii.y),l.addScaledVector(a,ii.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return ua.setScalar(0),ha.setScalar(0),fa.setScalar(0),ua.fromBufferAttribute(t,e),ha.fromBufferAttribute(t,n),fa.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ua,s.x),o.addScaledVector(ha,s.y),o.addScaledVector(fa,s.z),o}static isFrontFacing(t,e,n,i){return An.subVectors(n,e),ni.subVectors(t,e),An.cross(ni).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),An.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Cn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Cn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;vs.subVectors(i,n),_s.subVectors(s,n),aa.subVectors(t,n);const l=vs.dot(aa),c=_s.dot(aa);if(l<=0&&c<=0)return e.copy(n);la.subVectors(t,i);const u=vs.dot(la),h=_s.dot(la);if(u>=0&&h<=u)return e.copy(i);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(vs,o);ca.subVectors(t,s);const d=vs.dot(ca),v=_s.dot(ca);if(v>=0&&d<=v)return e.copy(s);const _=d*c-l*v;if(_<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(n).addScaledVector(_s,a);const m=u*v-d*h;if(m<=0&&h-u>=0&&d-v>=0)return Yc.subVectors(s,i),a=(h-u)/(h-u+(d-v)),e.copy(i).addScaledVector(Yc,a);const p=1/(m+_+f);return o=_*p,a=f*p,e.copy(n).addScaledVector(vs,o).addScaledVector(_s,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},qr={h:0,s:0,l:0};function da(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Qt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ce.workingColorSpace){if(t=Hl(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=da(o,s,t+1/3),this.g=da(o,s,t),this.b=da(o,s,t-1/3)}return ce.colorSpaceToWorking(this,i),this}setStyle(t,e=pn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pn){const n=Eh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pn){return ce.workingToColorSpace(qe.copy(this),t),Math.round(se(qe.r*255,0,255))*65536+Math.round(se(qe.g*255,0,255))*256+Math.round(se(qe.b*255,0,255))}getHexString(t=pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(qe.copy(this),e);const n=qe.r,i=qe.g,s=qe.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=pn){ce.workingToColorSpace(qe.copy(this),t);const e=qe.r,n=qe.g,i=qe.b;return t!==pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(bi),this.setHSL(bi.h+t,bi.s+e,bi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bi),t.getHSL(qr);const n=ur(bi.h,qr.h,e),i=ur(bi.s,qr.s,e),s=ur(bi.l,qr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qe=new Qt;Qt.NAMES=Eh;let qd=0,Dr=class extends Xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=os(),this.name="",this.type="Material",this.blending=Ds,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ba,this.blendDst=za,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ic,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ds&&(n.blending=this.blending),this.side!==Li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ba&&(n.blendSrc=this.blendSrc),this.blendDst!==za&&(n.blendDst=this.blendDst),this.blendEquation!==qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ic&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};class $e extends Dr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const De=new G,Yr=new bt;let Yd=0;class Ze{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Dc,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Yr.fromBufferAttribute(this,e),Yr.applyMatrix3(t),this.setXY(e,Yr.x,Yr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=As(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=As(e,this.array)),e}setX(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=As(e,this.array)),e}setY(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=As(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=As(e,this.array)),e}setW(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),i=Qe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),i=Qe(i,this.array),s=Qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Dc&&(t.usage=this.usage),t}}class wh extends Ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Th extends Ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class oe extends Ze{constructor(t,e,n){super(new Float32Array(t),e,n)}}let jd=0;const yn=new me,pa=new Fe,xs=new G,fn=new _i,Js=new _i,Ge=new G;class Oe extends Xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yh(t)?Th:wh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new ee().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return pa.lookAt(t),pa.updateMatrix(),this.applyMatrix4(pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];fn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ir);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){const n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Js.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(fn.min,Js.min),fn.expandByPoint(Ge),Ge.addVectors(fn.max,Js.max),fn.expandByPoint(Ge)):(fn.expandByPoint(Js.min),fn.expandByPoint(Js.max))}fn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Ge.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ge));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ge.fromBufferAttribute(a,c),l&&(xs.fromBufferAttribute(t,c),Ge.add(xs)),i=Math.max(i,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ze(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new G,l[A]=new G;const c=new G,u=new G,h=new G,f=new bt,d=new bt,v=new bt,_=new G,m=new G;function p(A,E,w){c.fromBufferAttribute(n,A),u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,w),f.fromBufferAttribute(s,A),d.fromBufferAttribute(s,E),v.fromBufferAttribute(s,w),u.sub(c),h.sub(c),d.sub(f),v.sub(f);const I=1/(d.x*v.y-v.x*d.y);isFinite(I)&&(_.copy(u).multiplyScalar(v.y).addScaledVector(h,-d.y).multiplyScalar(I),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-v.x).multiplyScalar(I),a[A].add(_),a[E].add(_),a[w].add(_),l[A].add(m),l[E].add(m),l[w].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,E=M.length;A<E;++A){const w=M[A],I=w.start,U=w.count;for(let P=I,O=I+U;P<O;P+=3)p(t.getX(P+0),t.getX(P+1),t.getX(P+2))}const R=new G,b=new G,L=new G,T=new G;function S(A){L.fromBufferAttribute(i,A),T.copy(L);const E=a[A];R.copy(E),R.sub(L.multiplyScalar(L.dot(E))).normalize(),b.crossVectors(T,E);const I=b.dot(l[A])<0?-1:1;o.setXYZW(A,R.x,R.y,R.z,I)}for(let A=0,E=M.length;A<E;++A){const w=M[A],I=w.start,U=w.count;for(let P=I,O=I+U;P<O;P+=3)S(t.getX(P+0)),S(t.getX(P+1)),S(t.getX(P+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new G,s=new G,o=new G,a=new G,l=new G,c=new G,u=new G,h=new G;if(t)for(let f=0,d=t.count;f<d;f+=3){const v=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,v),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let d=0,v=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let p=0;p<u;p++)f[v++]=c[d++]}return new Ze(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Oe,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(i[l]=u,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(e))}const s=t.morphAttributes;for(const c in s){const u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const jc=new me,ki=new Sh,jr=new Ir,Zc=new G,Zr=new G,Kr=new G,$r=new G,ma=new G,Jr=new G,Kc=new G,Qr=new G;class en extends Fe{constructor(t=new Oe,e=new $e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){Jr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],h=s[l];u!==0&&(ma.fromBufferAttribute(h,t),o?Jr.addScaledVector(ma,u):Jr.addScaledVector(ma.sub(e),u))}e.add(Jr)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(s),ki.copy(t.ray).recast(t.near),!(jr.containsPoint(ki.origin)===!1&&(ki.intersectSphere(jr,Zc)===null||ki.origin.distanceToSquared(Zc)>(t.far-t.near)**2))&&(jc.copy(s).invert(),ki.copy(t.ray).applyMatrix4(jc),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ki)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,_=f.length;v<_;v++){const m=f[v],p=o[m.materialIndex],M=Math.max(m.start,d.start),R=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let b=M,L=R;b<L;b+=3){const T=a.getX(b),S=a.getX(b+1),A=a.getX(b+2);i=to(this,p,t,n,c,u,h,T,S,A),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const v=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=v,p=_;m<p;m+=3){const M=a.getX(m),R=a.getX(m+1),b=a.getX(m+2);i=to(this,o,t,n,c,u,h,M,R,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,_=f.length;v<_;v++){const m=f[v],p=o[m.materialIndex],M=Math.max(m.start,d.start),R=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=M,L=R;b<L;b+=3){const T=b,S=b+1,A=b+2;i=to(this,p,t,n,c,u,h,T,S,A),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const v=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=v,p=_;m<p;m+=3){const M=m,R=m+1,b=m+2;i=to(this,o,t,n,c,u,h,M,R,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Zd(r,t,e,n,i,s,o,a){let l;if(t.side===nn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===Li,a),l===null)return null;Qr.copy(a),Qr.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(Qr);return c<e.near||c>e.far?null:{distance:c,point:Qr.clone(),object:r}}function to(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,Zr),r.getVertexPosition(l,Kr),r.getVertexPosition(c,$r);const u=Zd(r,t,e,n,Zr,Kr,$r,Kc);if(u){const h=new G;Cn.getBarycoord(Kc,Zr,Kr,$r,h),i&&(u.uv=Cn.getInterpolatedAttribute(i,a,l,c,h,new bt)),s&&(u.uv1=Cn.getInterpolatedAttribute(s,a,l,c,h,new bt)),o&&(u.normal=Cn.getInterpolatedAttribute(o,a,l,c,h,new G),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new G,materialIndex:0};Cn.getNormal(Zr,Kr,$r,f.normal),u.face=f,u.barycoord=h}return u}class Ui extends Oe{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],h=[];let f=0,d=0;v("z","y","x",-1,-1,n,e,t,o,s,0),v("z","y","x",1,-1,n,e,-t,o,s,1),v("x","z","y",1,1,t,n,e,i,o,2),v("x","z","y",1,-1,t,n,-e,i,o,3),v("x","y","z",1,-1,t,e,n,i,s,4),v("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(h,2));function v(_,m,p,M,R,b,L,T,S,A,E){const w=b/S,I=L/A,U=b/2,P=L/2,O=T/2,D=S+1,x=A+1;let g=0,y=0;const C=new G;for(let B=0;B<x;B++){const H=B*I-P;for(let W=0;W<D;W++){const ct=W*w-U;C[_]=ct*M,C[m]=H*R,C[p]=O,c.push(C.x,C.y,C.z),C[_]=0,C[m]=0,C[p]=T>0?1:-1,u.push(C.x,C.y,C.z),h.push(W/S),h.push(1-B/A),g+=1}}for(let B=0;B<A;B++)for(let H=0;H<S;H++){const W=f+H+D*B,ct=f+H+D*(B+1),ht=f+(H+1)+D*(B+1),et=f+(H+1)+D*B;l.push(W,ct,et),l.push(ct,ht,et),y+=6}a.addGroup(d,y,E),d+=y,f+=g}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ui(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Vs(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function tn(r){const t={};for(let e=0;e<r.length;e++){const n=Vs(r[e]);for(const i in n)t[i]=n[i]}return t}function Kd(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Ah(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const Rh={clone:Vs,merge:tn};var $d=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Nn extends Dr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$d,this.fragmentShader=Jd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vs(t.uniforms),this.uniformsGroups=Kd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ch extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ei=new G,$c=new bt,Jc=new bt;class an extends Ch{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=xr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(cr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xr*2*Math.atan(Math.tan(cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,$c,Jc),e.subVectors(Jc,$c)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(cr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ys=-90,Ms=1;class Qd extends Fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new an(ys,Ms,t,e);i.layers=this.layers,this.add(i);const s=new an(ys,Ms,t,e);s.layers=this.layers,this.add(s);const o=new an(ys,Ms,t,e);o.layers=this.layers,this.add(o);const a=new an(ys,Ms,t,e);a.layers=this.layers,this.add(a);const l=new an(ys,Ms,t,e);l.layers=this.layers,this.add(l);const c=new an(ys,Ms,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Eo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Ph extends Ke{constructor(t=[],e=Os,n,i,s,o,a,l,c,u){super(t,e,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class tp extends Ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ph(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ui(5,5,5),s=new Nn({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Ri});s.uniforms.tEquirect.value=e;const o=new en(i,s),a=e.minFilter;return e.minFilter===Ki&&(e.minFilter=Hn),new Qd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}class ln extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ep={type:"move"};class ga{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,v=.005;c.inputState.pinching&&f>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ep)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ln;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Wl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Qt(t),this.density=e}clone(){return new Wl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class np extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ip extends Ke{constructor(t=null,e=1,n=1,i,s,o,a,l,c=mn,u=mn,h,f){super(null,o,a,l,c,u,i,s,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qc extends Ze{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ss=new me,tu=new me,eo=[],eu=new _i,sp=new me,Qs=new en,tr=new Ir;class Xl extends en{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,sp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),eu.copy(t.boundingBox).applyMatrix4(Ss),this.boundingBox.union(eu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ir),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),tr.copy(t.boundingSphere).applyMatrix4(Ss),this.boundingSphere.union(tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tr.copy(this.boundingSphere),tr.applyMatrix4(n),t.ray.intersectsSphere(tr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ss),tu.multiplyMatrices(n,Ss),Qs.matrixWorld=tu,Qs.raycast(t,eo);for(let o=0,a=eo.length;o<a;o++){const l=eo[o];l.instanceId=s,l.object=this,e.push(l)}eo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Qc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ip(new Float32Array(i*this.count),i,this.count,Bl,Gn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const va=new G,rp=new G,op=new ee;let Ti=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=va.subVectors(n,e).cross(rp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(va),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||op.getNormalMatrix(t),i=this.coplanarPoint(va).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}};const Vi=new Ir,ap=new bt(.5,.5),no=new G;class ql{constructor(t=new Ti,e=new Ti,n=new Ti,i=new Ti,s=new Ti,o=new Ti){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn,n=!1){const i=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],v=s[8],_=s[9],m=s[10],p=s[11],M=s[12],R=s[13],b=s[14],L=s[15];if(i[0].setComponents(c-o,d-u,p-v,L-M).normalize(),i[1].setComponents(c+o,d+u,p+v,L+M).normalize(),i[2].setComponents(c+a,d+h,p+_,L+R).normalize(),i[3].setComponents(c-a,d-h,p-_,L-R).normalize(),n)i[4].setComponents(l,f,m,b).normalize(),i[5].setComponents(c-l,d-f,p-m,L-b).normalize();else if(i[4].setComponents(c-l,d-f,p-m,L-b).normalize(),e===Wn)i[5].setComponents(c+l,d+f,p+m,L+b).normalize();else if(e===Eo)i[5].setComponents(l,f,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(t){Vi.center.set(0,0,0);const e=ap.distanceTo(t.center);return Vi.radius=.7071067811865476+e,Vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(no.x=i.normal.x>0?t.max.x:t.min.x,no.y=i.normal.y>0?t.max.y:t.min.y,no.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(no)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class lp extends Ke{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Lh extends Ke{constructor(t,e,n=is,i,s,o,a=mn,l=mn,c,u=vr,h=1){if(u!==vr&&u!==_r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ih extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class gn extends Oe{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const u=[],h=[],f=[],d=[];let v=0;const _=[],m=n/2;let p=0;M(),o===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(u),this.setAttribute("position",new oe(h,3)),this.setAttribute("normal",new oe(f,3)),this.setAttribute("uv",new oe(d,2));function M(){const b=new G,L=new G;let T=0;const S=(e-t)/n;for(let A=0;A<=s;A++){const E=[],w=A/s,I=w*(e-t)+t;for(let U=0;U<=i;U++){const P=U/i,O=P*l+a,D=Math.sin(O),x=Math.cos(O);L.x=I*D,L.y=-w*n+m,L.z=I*x,h.push(L.x,L.y,L.z),b.set(D,S,x).normalize(),f.push(b.x,b.y,b.z),d.push(P,1-w),E.push(v++)}_.push(E)}for(let A=0;A<i;A++)for(let E=0;E<s;E++){const w=_[E][A],I=_[E+1][A],U=_[E+1][A+1],P=_[E][A+1];(t>0||E!==0)&&(u.push(w,I,P),T+=3),(e>0||E!==s-1)&&(u.push(I,U,P),T+=3)}c.addGroup(p,T,0),p+=T}function R(b){const L=v,T=new bt,S=new G;let A=0;const E=b===!0?t:e,w=b===!0?1:-1;for(let U=1;U<=i;U++)h.push(0,m*w,0),f.push(0,w,0),d.push(.5,.5),v++;const I=v;for(let U=0;U<=i;U++){const O=U/i*l+a,D=Math.cos(O),x=Math.sin(O);S.x=E*x,S.y=m*w,S.z=E*D,h.push(S.x,S.y,S.z),f.push(0,w,0),T.x=D*.5+.5,T.y=x*.5*w+.5,d.push(T.x,T.y),v++}for(let U=0;U<i;U++){const P=L+U,O=I+U;b===!0?u.push(O,O+1,P):u.push(O+1,O,P),A+=3}c.addGroup(p,A,b===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Yl extends gn{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Yl(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class jl extends Oe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],o=[];a(i),c(n),u(),this.setAttribute("position",new oe(s,3)),this.setAttribute("normal",new oe(s.slice(),3)),this.setAttribute("uv",new oe(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const R=new G,b=new G,L=new G;for(let T=0;T<e.length;T+=3)d(e[T+0],R),d(e[T+1],b),d(e[T+2],L),l(R,b,L,M)}function l(M,R,b,L){const T=L+1,S=[];for(let A=0;A<=T;A++){S[A]=[];const E=M.clone().lerp(b,A/T),w=R.clone().lerp(b,A/T),I=T-A;for(let U=0;U<=I;U++)U===0&&A===T?S[A][U]=E:S[A][U]=E.clone().lerp(w,U/I)}for(let A=0;A<T;A++)for(let E=0;E<2*(T-A)-1;E++){const w=Math.floor(E/2);E%2===0?(f(S[A][w+1]),f(S[A+1][w]),f(S[A][w])):(f(S[A][w+1]),f(S[A+1][w+1]),f(S[A+1][w]))}}function c(M){const R=new G;for(let b=0;b<s.length;b+=3)R.x=s[b+0],R.y=s[b+1],R.z=s[b+2],R.normalize().multiplyScalar(M),s[b+0]=R.x,s[b+1]=R.y,s[b+2]=R.z}function u(){const M=new G;for(let R=0;R<s.length;R+=3){M.x=s[R+0],M.y=s[R+1],M.z=s[R+2];const b=m(M)/2/Math.PI+.5,L=p(M)/Math.PI+.5;o.push(b,1-L)}v(),h()}function h(){for(let M=0;M<o.length;M+=6){const R=o[M+0],b=o[M+2],L=o[M+4],T=Math.max(R,b,L),S=Math.min(R,b,L);T>.9&&S<.1&&(R<.2&&(o[M+0]+=1),b<.2&&(o[M+2]+=1),L<.2&&(o[M+4]+=1))}}function f(M){s.push(M.x,M.y,M.z)}function d(M,R){const b=M*3;R.x=t[b+0],R.y=t[b+1],R.z=t[b+2]}function v(){const M=new G,R=new G,b=new G,L=new G,T=new bt,S=new bt,A=new bt;for(let E=0,w=0;E<s.length;E+=9,w+=6){M.set(s[E+0],s[E+1],s[E+2]),R.set(s[E+3],s[E+4],s[E+5]),b.set(s[E+6],s[E+7],s[E+8]),T.set(o[w+0],o[w+1]),S.set(o[w+2],o[w+3]),A.set(o[w+4],o[w+5]),L.copy(M).add(R).add(b).divideScalar(3);const I=m(L);_(T,w+0,M,I),_(S,w+2,R,I),_(A,w+4,b,I)}}function _(M,R,b,L){L<0&&M.x===1&&(o[R]=M.x-1),b.x===0&&b.z===0&&(o[R]=L/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jl(t.vertices,t.indices,t.radius,t.details)}}class Zl extends jl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Zl(t.radius,t.detail)}}class $n{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);const u=n[i],f=n[i+1]-u,d=(o-u)/f;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new bt:new G);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new G,i=[],s=[],o=[],a=new G,l=new me;for(let d=0;d<=t;d++){const v=d/t;i[d]=this.getTangentAt(v,new G)}s[0]=new G,o[0]=new G;let c=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(se(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,v))}o[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(se(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let v=1;v<=t;v++)s[v].applyMatrix4(l.makeRotationAxis(i[v],d*v)),o[v].crossVectors(i[v],s[v])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Kl extends $n{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new bt){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class cp extends Kl{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function $l(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,i(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return r+t*s+e*o+n*a}}}const io=new G,_a=new $l,xa=new $l,ya=new $l;class Ps extends $n{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new G){const n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%s]:(io.subVectors(i[0],i[1]).add(i[0]),c=io);const h=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?u=i[(a+2)%s]:(io.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=io),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),v<1e-4&&(v=_),m<1e-4&&(m=_),_a.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,v,_,m),xa.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,v,_,m),ya.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,v,_,m)}else this.curveType==="catmullrom"&&(_a.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),xa.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),ya.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(_a.calc(l),xa.calc(l),ya.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new G().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function nu(r,t,e,n,i){const s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function up(r,t){const e=1-r;return e*e*t}function hp(r,t){return 2*(1-r)*r*t}function fp(r,t){return r*r*t}function hr(r,t,e,n){return up(r,t)+hp(r,e)+fp(r,n)}function dp(r,t){const e=1-r;return e*e*e*t}function pp(r,t){const e=1-r;return 3*e*e*r*t}function mp(r,t){return 3*(1-r)*r*r*t}function gp(r,t){return r*r*r*t}function fr(r,t,e,n,i){return dp(r,t)+pp(r,e)+mp(r,n)+gp(r,i)}class Dh extends $n{constructor(t=new bt,e=new bt,n=new bt,i=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new bt){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(fr(t,i.x,s.x,o.x,a.x),fr(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class vp extends $n{constructor(t=new G,e=new G,n=new G,i=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new G){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(fr(t,i.x,s.x,o.x,a.x),fr(t,i.y,s.y,o.y,a.y),fr(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Nh extends $n{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _p extends $n{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Uh extends $n{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(hr(t,i.x,s.x,o.x),hr(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fh extends $n{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(hr(t,i.x,s.x,o.x),hr(t,i.y,s.y,o.y),hr(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Oh extends $n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){const n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(nu(a,l.x,c.x,u.x,h.x),nu(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new bt().fromArray(i))}return this}}var To=Object.freeze({__proto__:null,ArcCurve:cp,CatmullRomCurve3:Ps,CubicBezierCurve:Dh,CubicBezierCurve3:vp,EllipseCurve:Kl,LineCurve:Nh,LineCurve3:_p,QuadraticBezierCurve:Uh,QuadraticBezierCurve3:Fh,SplineCurve:Oh});class xp extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new To[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new To[i.type]().fromJSON(i))}return this}}class iu extends xp{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Nh(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new Uh(this.currentPoint.clone(),new bt(t,e),new bt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){const a=new Dh(this.currentPoint.clone(),new bt(t,e),new bt(n,i),new bt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Oh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){const c=new Kl(t,e,n,i,s,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}let No=class extends iu{constructor(t){super(t),this.uuid=os(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new iu().fromJSON(i))}return this}};function yp(r,t,e=2){const n=t&&t.length,i=n?t[0]*e:r.length;let s=Bh(r,0,i,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=wp(r,t,s,e)),r.length>80*e){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let f=e;f<i;f+=e){const d=r[f],v=r[f+1];d<a&&(a=d),v<l&&(l=v),d>u&&(u=d),v>h&&(h=v)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Mr(s,o,e,a,l,c,0),o}function Bh(r,t,e,n,i){let s;if(i===Fp(r,t,e,n)>0)for(let o=t;o<e;o+=n)s=su(o/n|0,r[o],r[o+1],s);else for(let o=e-n;o>=t;o-=n)s=su(o/n|0,r[o],r[o+1],s);return s&&Hs(s,s.next)&&(br(s),s=s.next),s}function ss(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(Hs(e,e.next)||Te(e.prev,e,e.next)===0)){if(br(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Mr(r,t,e,n,i,s,o){if(!r)return;!o&&s&&Pp(r,n,i,s);let a=r;for(;r.prev!==r.next;){const l=r.prev,c=r.next;if(s?Sp(r,n,i,s):Mp(r)){t.push(l.i,r.i,c.i),br(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=bp(ss(r),t),Mr(r,t,e,n,i,s,2)):o===2&&Ep(r,t,e,n,i,s):Mr(ss(r),t,e,n,i,s,1);break}}}function Mp(r){const t=r.prev,e=r,n=r.next;if(Te(t,e,n)>=0)return!1;const i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(i,s,o),h=Math.min(a,l,c),f=Math.max(i,s,o),d=Math.max(a,l,c);let v=n.next;for(;v!==t;){if(v.x>=u&&v.x<=f&&v.y>=h&&v.y<=d&&ar(i,a,s,l,o,c,v.x,v.y)&&Te(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Sp(r,t,e,n){const i=r.prev,s=r,o=r.next;if(Te(i,s,o)>=0)return!1;const a=i.x,l=s.x,c=o.x,u=i.y,h=s.y,f=o.y,d=Math.min(a,l,c),v=Math.min(u,h,f),_=Math.max(a,l,c),m=Math.max(u,h,f),p=El(d,v,t,e,n),M=El(_,m,t,e,n);let R=r.prevZ,b=r.nextZ;for(;R&&R.z>=p&&b&&b.z<=M;){if(R.x>=d&&R.x<=_&&R.y>=v&&R.y<=m&&R!==i&&R!==o&&ar(a,u,l,h,c,f,R.x,R.y)&&Te(R.prev,R,R.next)>=0||(R=R.prevZ,b.x>=d&&b.x<=_&&b.y>=v&&b.y<=m&&b!==i&&b!==o&&ar(a,u,l,h,c,f,b.x,b.y)&&Te(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;R&&R.z>=p;){if(R.x>=d&&R.x<=_&&R.y>=v&&R.y<=m&&R!==i&&R!==o&&ar(a,u,l,h,c,f,R.x,R.y)&&Te(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;b&&b.z<=M;){if(b.x>=d&&b.x<=_&&b.y>=v&&b.y<=m&&b!==i&&b!==o&&ar(a,u,l,h,c,f,b.x,b.y)&&Te(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function bp(r,t){let e=r;do{const n=e.prev,i=e.next.next;!Hs(n,i)&&kh(n,e,e.next,i)&&Sr(n,i)&&Sr(i,n)&&(t.push(n.i,e.i,i.i),br(e),br(e.next),e=r=i),e=e.next}while(e!==r);return ss(e)}function Ep(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Dp(o,a)){let l=Vh(o,a);o=ss(o,o.next),l=ss(l,l.next),Mr(o,t,e,n,i,s,0),Mr(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function wp(r,t,e,n){const i=[];for(let s=0,o=t.length;s<o;s++){const a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=Bh(r,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Ip(c))}i.sort(Tp);for(let s=0;s<i.length;s++)e=Ap(i[s],e);return e}function Tp(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){const n=(r.next.y-r.y)/(r.next.x-r.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Ap(r,t){const e=Rp(r,t);if(!e)return t;const n=Vh(e,r);return ss(n,n.next),ss(e,e.next)}function Rp(r,t){let e=t;const n=r.x,i=r.y;let s=-1/0,o;if(Hs(r,e))return e;do{if(Hs(r,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const h=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>s&&(s=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&zh(i<c?n:s,i,l,c,i<c?s:n,i,e.x,e.y)){const h=Math.abs(i-e.y)/(n-e.x);Sr(e,r)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&Cp(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function Cp(r,t){return Te(r.prev,r,t.prev)<0&&Te(t.next,r,r.next)<0}function Pp(r,t,e,n){let i=r;do i.z===0&&(i.z=El(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,Lp(i)}function Lp(r){let t,e=1;do{let n=r,i;r=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=o}s.nextZ=null,e*=2}while(t>1);return r}function El(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function Ip(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function zh(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function ar(r,t,e,n,i,s,o,a){return!(r===o&&t===a)&&zh(r,t,e,n,i,s,o,a)}function Dp(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!Np(r,t)&&(Sr(r,t)&&Sr(t,r)&&Up(r,t)&&(Te(r.prev,r,t.prev)||Te(r,t.prev,t))||Hs(r,t)&&Te(r.prev,r,r.next)>0&&Te(t.prev,t,t.next)>0)}function Te(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Hs(r,t){return r.x===t.x&&r.y===t.y}function kh(r,t,e,n){const i=ro(Te(r,t,e)),s=ro(Te(r,t,n)),o=ro(Te(e,n,r)),a=ro(Te(e,n,t));return!!(i!==s&&o!==a||i===0&&so(r,e,t)||s===0&&so(r,n,t)||o===0&&so(e,r,n)||a===0&&so(e,t,n))}function so(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function ro(r){return r>0?1:r<0?-1:0}function Np(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&kh(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function Sr(r,t){return Te(r.prev,r,r.next)<0?Te(r,t,r.next)>=0&&Te(r,r.prev,t)>=0:Te(r,t,r.prev)<0||Te(r,r.next,t)<0}function Up(r,t){let e=r,n=!1;const i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Vh(r,t){const e=wl(r.i,r.x,r.y),n=wl(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function su(r,t,e,n){const i=wl(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function br(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function wl(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fp(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}class Op{static triangulate(t,e,n=2){return yp(t,e,n)}}class pi{static area(t){const e=t.length;let n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return pi.area(t)<0}static triangulateShape(t,e){const n=[],i=[],s=[];ru(t),ou(n,t);let o=t.length;e.forEach(ru);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,ou(n,e[l]);const a=Op.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function ru(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function ou(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}class Jl extends Oe{constructor(t=new No([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new oe(i,3)),this.setAttribute("uv",new oe(s,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Bp;let R,b=!1,L,T,S,A;p&&(R=p.getSpacedPoints(u),b=!0,f=!1,L=p.computeFrenetFrames(u,!1),T=new G,S=new G,A=new G),f||(m=0,d=0,v=0,_=0);const E=a.extractPoints(c);let w=E.shape;const I=E.holes;if(!pi.isClockWise(w)){w=w.reverse();for(let ot=0,J=I.length;ot<J;ot++){const nt=I[ot];pi.isClockWise(nt)&&(I[ot]=nt.reverse())}}function P(ot){const nt=10000000000000001e-36;let it=ot[0];for(let vt=1;vt<=ot.length;vt++){const mt=vt%ot.length,St=ot[mt],Xt=St.x-it.x,Ht=St.y-it.y,k=Xt*Xt+Ht*Ht,N=Math.max(Math.abs(St.x),Math.abs(St.y),Math.abs(it.x),Math.abs(it.y)),Y=nt*N*N;if(k<=Y){ot.splice(mt,1),vt--;continue}it=St}}P(w),I.forEach(P);const O=I.length,D=w;for(let ot=0;ot<O;ot++){const J=I[ot];w=w.concat(J)}function x(ot,J,nt){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(J,nt)}const g=w.length;function y(ot,J,nt){let it,vt,mt;const St=ot.x-J.x,Xt=ot.y-J.y,Ht=nt.x-ot.x,k=nt.y-ot.y,N=St*St+Xt*Xt,Y=St*k-Xt*Ht;if(Math.abs(Y)>Number.EPSILON){const $=Math.sqrt(N),pt=Math.sqrt(Ht*Ht+k*k),at=J.x-Xt/$,Gt=J.y+St/$,Et=nt.x-k/pt,zt=nt.y+Ht/pt,kt=((Et-at)*k-(zt-Gt)*Ht)/(St*k-Xt*Ht);it=at+St*kt-ot.x,vt=Gt+Xt*kt-ot.y;const _t=it*it+vt*vt;if(_t<=2)return new bt(it,vt);mt=Math.sqrt(_t/2)}else{let $=!1;St>Number.EPSILON?Ht>Number.EPSILON&&($=!0):St<-Number.EPSILON?Ht<-Number.EPSILON&&($=!0):Math.sign(Xt)===Math.sign(k)&&($=!0),$?(it=-Xt,vt=St,mt=Math.sqrt(N)):(it=St,vt=Xt,mt=Math.sqrt(N/2))}return new bt(it/mt,vt/mt)}const C=[];for(let ot=0,J=D.length,nt=J-1,it=ot+1;ot<J;ot++,nt++,it++)nt===J&&(nt=0),it===J&&(it=0),C[ot]=y(D[ot],D[nt],D[it]);const B=[];let H,W=C.concat();for(let ot=0,J=O;ot<J;ot++){const nt=I[ot];H=[];for(let it=0,vt=nt.length,mt=vt-1,St=it+1;it<vt;it++,mt++,St++)mt===vt&&(mt=0),St===vt&&(St=0),H[it]=y(nt[it],nt[mt],nt[St]);B.push(H),W=W.concat(H)}let ct;if(m===0)ct=pi.triangulateShape(D,I);else{const ot=[],J=[];for(let nt=0;nt<m;nt++){const it=nt/m,vt=d*Math.cos(it*Math.PI/2),mt=v*Math.sin(it*Math.PI/2)+_;for(let St=0,Xt=D.length;St<Xt;St++){const Ht=x(D[St],C[St],mt);dt(Ht.x,Ht.y,-vt),it===0&&ot.push(Ht)}for(let St=0,Xt=O;St<Xt;St++){const Ht=I[St];H=B[St];const k=[];for(let N=0,Y=Ht.length;N<Y;N++){const $=x(Ht[N],H[N],mt);dt($.x,$.y,-vt),it===0&&k.push($)}it===0&&J.push(k)}}ct=pi.triangulateShape(ot,J)}const ht=ct.length,et=v+_;for(let ot=0;ot<g;ot++){const J=f?x(w[ot],W[ot],et):w[ot];b?(S.copy(L.normals[0]).multiplyScalar(J.x),T.copy(L.binormals[0]).multiplyScalar(J.y),A.copy(R[0]).add(S).add(T),dt(A.x,A.y,A.z)):dt(J.x,J.y,0)}for(let ot=1;ot<=u;ot++)for(let J=0;J<g;J++){const nt=f?x(w[J],W[J],et):w[J];b?(S.copy(L.normals[ot]).multiplyScalar(nt.x),T.copy(L.binormals[ot]).multiplyScalar(nt.y),A.copy(R[ot]).add(S).add(T),dt(A.x,A.y,A.z)):dt(nt.x,nt.y,h/u*ot)}for(let ot=m-1;ot>=0;ot--){const J=ot/m,nt=d*Math.cos(J*Math.PI/2),it=v*Math.sin(J*Math.PI/2)+_;for(let vt=0,mt=D.length;vt<mt;vt++){const St=x(D[vt],C[vt],it);dt(St.x,St.y,h+nt)}for(let vt=0,mt=I.length;vt<mt;vt++){const St=I[vt];H=B[vt];for(let Xt=0,Ht=St.length;Xt<Ht;Xt++){const k=x(St[Xt],H[Xt],it);b?dt(k.x,k.y+R[u-1].y,R[u-1].x+nt):dt(k.x,k.y,h+nt)}}}X(),K();function X(){const ot=i.length/3;if(f){let J=0,nt=g*J;for(let it=0;it<ht;it++){const vt=ct[it];gt(vt[2]+nt,vt[1]+nt,vt[0]+nt)}J=u+m*2,nt=g*J;for(let it=0;it<ht;it++){const vt=ct[it];gt(vt[0]+nt,vt[1]+nt,vt[2]+nt)}}else{for(let J=0;J<ht;J++){const nt=ct[J];gt(nt[2],nt[1],nt[0])}for(let J=0;J<ht;J++){const nt=ct[J];gt(nt[0]+g*u,nt[1]+g*u,nt[2]+g*u)}}n.addGroup(ot,i.length/3-ot,0)}function K(){const ot=i.length/3;let J=0;lt(D,J),J+=D.length;for(let nt=0,it=I.length;nt<it;nt++){const vt=I[nt];lt(vt,J),J+=vt.length}n.addGroup(ot,i.length/3-ot,1)}function lt(ot,J){let nt=ot.length;for(;--nt>=0;){const it=nt;let vt=nt-1;vt<0&&(vt=ot.length-1);for(let mt=0,St=u+m*2;mt<St;mt++){const Xt=g*mt,Ht=g*(mt+1),k=J+it+Xt,N=J+vt+Xt,Y=J+vt+Ht,$=J+it+Ht;wt(k,N,Y,$)}}}function dt(ot,J,nt){l.push(ot),l.push(J),l.push(nt)}function gt(ot,J,nt){Rt(ot),Rt(J),Rt(nt);const it=i.length/3,vt=M.generateTopUV(n,i,it-3,it-2,it-1);V(vt[0]),V(vt[1]),V(vt[2])}function wt(ot,J,nt,it){Rt(ot),Rt(J),Rt(it),Rt(J),Rt(nt),Rt(it);const vt=i.length/3,mt=M.generateSideWallUV(n,i,vt-6,vt-3,vt-2,vt-1);V(mt[0]),V(mt[1]),V(mt[3]),V(mt[1]),V(mt[2]),V(mt[3])}function Rt(ot){i.push(l[ot*3+0]),i.push(l[ot*3+1]),i.push(l[ot*3+2])}function V(ot){s.push(ot.x),s.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return zp(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new To[i.type]().fromJSON(i)),new Jl(n,t.options)}}const Bp={generateTopUV:function(r,t,e,n,i){const s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new bt(s,o),new bt(a,l),new bt(c,u)]},generateSideWallUV:function(r,t,e,n,i,s){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[i*3],d=t[i*3+1],v=t[i*3+2],_=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new bt(o,1-l),new bt(c,1-h),new bt(f,1-v),new bt(_,1-p)]:[new bt(a,1-l),new bt(u,1-h),new bt(d,1-v),new bt(m,1-p)]}};function zp(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Zn extends Oe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=t/a,f=e/l,d=[],v=[],_=[],m=[];for(let p=0;p<u;p++){const M=p*f-o;for(let R=0;R<c;R++){const b=R*h-s;v.push(b,-M,0),_.push(0,0,1),m.push(R/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){const R=M+c*p,b=M+c*(p+1),L=M+1+c*(p+1),T=M+1+c*p;d.push(R,b,T),d.push(b,L,T)}this.setIndex(d),this.setAttribute("position",new oe(v,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Gs extends Oe{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],u=[];let h=t;const f=(e-t)/i,d=new G,v=new bt;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const p=s+m/n*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),v.x=(d.x/e+1)/2,v.y=(d.y/e+1)/2,u.push(v.x,v.y)}h+=f}for(let _=0;_<i;_++){const m=_*(n+1);for(let p=0;p<n;p++){const M=p+m,R=M,b=M+n+1,L=M+n+2,T=M+1;a.push(R,b,T),a.push(b,L,T)}}this.setIndex(a),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gs(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ql extends Oe{constructor(t=new No([new bt(0,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],s=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new oe(i,3)),this.setAttribute("normal",new oe(s,3)),this.setAttribute("uv",new oe(o,2));function c(u){const h=i.length/3,f=u.extractPoints(e);let d=f.shape;const v=f.holes;pi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=v.length;m<p;m++){const M=v[m];pi.isClockWise(M)===!0&&(v[m]=M.reverse())}const _=pi.triangulateShape(d,v);for(let m=0,p=v.length;m<p;m++){const M=v[m];d=d.concat(M)}for(let m=0,p=d.length;m<p;m++){const M=d[m];i.push(M.x,M.y,0),s.push(0,0,1),o.push(M.x,M.y)}for(let m=0,p=_.length;m<p;m++){const M=_[m],R=M[0]+h,b=M[1]+h,L=M[2]+h;n.push(R,b,L),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return kp(e,t)}static fromJSON(t,e){const n=[];for(let i=0,s=t.shapes.length;i<s;i++){const o=e[t.shapes[i]];n.push(o)}return new Ql(n,t.curveSegments)}}function kp(r,t){if(t.shapes=[],Array.isArray(r))for(let e=0,n=r.length;e<n;e++){const i=r[e];t.shapes.push(i.uuid)}else t.shapes.push(r.uuid);return t}class En extends Oe{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new G,f=new G,d=[],v=[],_=[],m=[];for(let p=0;p<=n;p++){const M=[],R=p/n;let b=0;p===0&&o===0?b=.5/e:p===n&&l===Math.PI&&(b=-.5/e);for(let L=0;L<=e;L++){const T=L/e;h.x=-t*Math.cos(i+T*s)*Math.sin(o+R*a),h.y=t*Math.cos(o+R*a),h.z=t*Math.sin(i+T*s)*Math.sin(o+R*a),v.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),m.push(T+b,1-R),M.push(c++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const R=u[p][M+1],b=u[p][M],L=u[p+1][M],T=u[p+1][M+1];(p!==0||o>0)&&d.push(R,b,T),(p!==n-1||l<Math.PI)&&d.push(b,L,T)}this.setIndex(d),this.setAttribute("position",new oe(v,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new En(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Uo extends Oe{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],u=new G,h=new G,f=new G;for(let d=0;d<=n;d++)for(let v=0;v<=i;v++){const _=v/i*s,m=d/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(_),h.y=(t+e*Math.cos(m))*Math.sin(_),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(v/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let v=1;v<=i;v++){const _=(i+1)*d+v-1,m=(i+1)*(d-1)+v-1,p=(i+1)*(d-1)+v,M=(i+1)*d+v;o.push(_,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Uo(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Fo extends Oe{constructor(t=new Fh(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new G,l=new G,c=new bt;let u=new G;const h=[],f=[],d=[],v=[];_(),this.setIndex(v),this.setAttribute("position",new oe(h,3)),this.setAttribute("normal",new oe(f,3)),this.setAttribute("uv",new oe(d,2));function _(){for(let R=0;R<e;R++)m(R);m(s===!1?e:0),M(),p()}function m(R){u=t.getPointAt(R/e,u);const b=o.normals[R],L=o.binormals[R];for(let T=0;T<=i;T++){const S=T/i*Math.PI*2,A=Math.sin(S),E=-Math.cos(S);l.x=E*b.x+A*L.x,l.y=E*b.y+A*L.y,l.z=E*b.z+A*L.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let R=1;R<=e;R++)for(let b=1;b<=i;b++){const L=(i+1)*(R-1)+(b-1),T=(i+1)*R+(b-1),S=(i+1)*R+b,A=(i+1)*(R-1)+b;v.push(L,T,A),v.push(T,S,A)}}function M(){for(let R=0;R<=e;R++)for(let b=0;b<=i;b++)c.x=R/e,c.y=b/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Fo(new To[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class sn extends Dr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_h,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Vp extends Dr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Hp extends Dr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class tc extends Fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Gp extends tc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ma=new me,au=new G,lu=new G;class Hh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ql,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;au.setFromMatrixPosition(t.matrixWorld),e.position.copy(au),lu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lu),e.updateMatrixWorld(),Ma.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ma,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ma)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const cu=new me,er=new G,Sa=new G;class Wp extends Hh{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new bt(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),er.setFromMatrixPosition(t.matrixWorld),n.position.copy(er),Sa.copy(n.position),Sa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Sa),n.updateMatrixWorld(),i.makeTranslation(-er.x,-er.y,-er.z),cu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cu,n.coordinateSystem,n.reversedDepth)}}class Xp extends tc{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Wp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Gh extends Ch{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class qp extends Hh{constructor(){super(new Gh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Yp extends tc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new qp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class jp extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function uu(r,t,e,n){const i=Zp(n);switch(e){case mh:return r*t;case Bl:return r*t/i.components*i.byteLength;case zl:return r*t/i.components*i.byteLength;case vh:return r*t*2/i.components*i.byteLength;case kl:return r*t*2/i.components*i.byteLength;case gh:return r*t*3/i.components*i.byteLength;case Pn:return r*t*4/i.components*i.byteLength;case Vl:return r*t*4/i.components*i.byteLength;case go:case vo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case _o:case xo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case $a:case Qa:return Math.max(r,16)*Math.max(t,8)/4;case Ka:case Ja:return Math.max(r,8)*Math.max(t,8)/2;case tl:case el:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case nl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case il:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case sl:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case rl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case ol:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case al:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case ll:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case cl:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case ul:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case hl:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case fl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case dl:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case pl:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case ml:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case gl:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case vl:case _l:case xl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case yl:case Ml:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Sl:case bl:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zp(r){switch(r){case Dn:case hh:return{byteLength:1,components:1};case mr:case fh:case Ws:return{byteLength:2,components:1};case Fl:case Ol:return{byteLength:2,components:4};case is:case Ul:case Gn:return{byteLength:4,components:1};case dh:case ph:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Dl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Dl);function Wh(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Kp(r){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,h=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(r.bindBuffer(c,a),h.length===0)r.bufferSubData(c,0,u);else{h.sort((d,v)=>d.start-v.start);let f=0;for(let d=1;d<h.length;d++){const v=h[f],_=h[d];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,v=h.length;d<v;d++){const _=h[d];r.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var $p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jp=`#ifdef USE_ALPHAHASH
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
#endif`,Qp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,t0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i0=`#ifdef USE_AOMAP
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
#endif`,s0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r0=`#ifdef USE_BATCHING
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
#endif`,o0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,u0=`#ifdef USE_IRIDESCENCE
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
#endif`,h0=`#ifdef USE_BUMPMAP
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
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,v0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,x0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,y0=`#define PI 3.141592653589793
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
} // validated`,M0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,S0=`vec3 transformedNormal = objectNormal;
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
#endif`,b0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,w0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A0="gl_FragColor = linearToOutputTexel( gl_FragColor );",R0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,O0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,B0=`#ifdef USE_GRADIENTMAP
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
}`,z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H0=`uniform bool receiveShadow;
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
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,W0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,q0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j0=`PhysicalMaterial material;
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
#endif`,Z0=`struct PhysicalMaterial {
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
}`,K0=`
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
#endif`,$0=`#if defined( RE_IndirectDiffuse )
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
#endif`,J0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,om=`#if defined( USE_POINTS_UV )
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
#endif`,am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,um=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fm=`#ifdef USE_MORPHTARGETS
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
#endif`,dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_m=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xm=`#ifdef USE_NORMALMAP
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
#endif`,ym=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Am=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Um=`float getShadowMask() {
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
}`,Fm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Om=`#ifdef USE_SKINNING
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
#endif`,Bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zm=`#ifdef USE_SKINNING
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
#endif`,km=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wm=`#ifdef USE_TRANSMISSION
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
#endif`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Km=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$m=`uniform sampler2D t2D;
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
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`#include <common>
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
}`,i1=`#if DEPTH_PACKING == 3200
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
}`,s1=`#define DISTANCE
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
}`,r1=`#define DISTANCE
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
}`,o1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l1=`uniform float scale;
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
}`,c1=`uniform vec3 diffuse;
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
}`,u1=`#include <common>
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
}`,h1=`uniform vec3 diffuse;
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
}`,f1=`#define LAMBERT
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
}`,d1=`#define LAMBERT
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
}`,p1=`#define MATCAP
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
}`,m1=`#define MATCAP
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
}`,g1=`#define NORMAL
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
}`,v1=`#define NORMAL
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
}`,_1=`#define PHONG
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
}`,x1=`#define PHONG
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
}`,y1=`#define STANDARD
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
}`,M1=`#define STANDARD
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
}`,S1=`#define TOON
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
}`,b1=`#define TOON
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
}`,E1=`uniform float size;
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
}`,w1=`uniform vec3 diffuse;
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
}`,T1=`#include <common>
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
}`,A1=`uniform vec3 color;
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
}`,R1=`uniform float rotation;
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
}`,C1=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:$p,alphahash_pars_fragment:Jp,alphamap_fragment:Qp,alphamap_pars_fragment:t0,alphatest_fragment:e0,alphatest_pars_fragment:n0,aomap_fragment:i0,aomap_pars_fragment:s0,batching_pars_vertex:r0,batching_vertex:o0,begin_vertex:a0,beginnormal_vertex:l0,bsdfs:c0,iridescence_fragment:u0,bumpmap_pars_fragment:h0,clipping_planes_fragment:f0,clipping_planes_pars_fragment:d0,clipping_planes_pars_vertex:p0,clipping_planes_vertex:m0,color_fragment:g0,color_pars_fragment:v0,color_pars_vertex:_0,color_vertex:x0,common:y0,cube_uv_reflection_fragment:M0,defaultnormal_vertex:S0,displacementmap_pars_vertex:b0,displacementmap_vertex:E0,emissivemap_fragment:w0,emissivemap_pars_fragment:T0,colorspace_fragment:A0,colorspace_pars_fragment:R0,envmap_fragment:C0,envmap_common_pars_fragment:P0,envmap_pars_fragment:L0,envmap_pars_vertex:I0,envmap_physical_pars_fragment:G0,envmap_vertex:D0,fog_vertex:N0,fog_pars_vertex:U0,fog_fragment:F0,fog_pars_fragment:O0,gradientmap_pars_fragment:B0,lightmap_pars_fragment:z0,lights_lambert_fragment:k0,lights_lambert_pars_fragment:V0,lights_pars_begin:H0,lights_toon_fragment:W0,lights_toon_pars_fragment:X0,lights_phong_fragment:q0,lights_phong_pars_fragment:Y0,lights_physical_fragment:j0,lights_physical_pars_fragment:Z0,lights_fragment_begin:K0,lights_fragment_maps:$0,lights_fragment_end:J0,logdepthbuf_fragment:Q0,logdepthbuf_pars_fragment:tm,logdepthbuf_pars_vertex:em,logdepthbuf_vertex:nm,map_fragment:im,map_pars_fragment:sm,map_particle_fragment:rm,map_particle_pars_fragment:om,metalnessmap_fragment:am,metalnessmap_pars_fragment:lm,morphinstance_vertex:cm,morphcolor_vertex:um,morphnormal_vertex:hm,morphtarget_pars_vertex:fm,morphtarget_vertex:dm,normal_fragment_begin:pm,normal_fragment_maps:mm,normal_pars_fragment:gm,normal_pars_vertex:vm,normal_vertex:_m,normalmap_pars_fragment:xm,clearcoat_normal_fragment_begin:ym,clearcoat_normal_fragment_maps:Mm,clearcoat_pars_fragment:Sm,iridescence_pars_fragment:bm,opaque_fragment:Em,packing:wm,premultiplied_alpha_fragment:Tm,project_vertex:Am,dithering_fragment:Rm,dithering_pars_fragment:Cm,roughnessmap_fragment:Pm,roughnessmap_pars_fragment:Lm,shadowmap_pars_fragment:Im,shadowmap_pars_vertex:Dm,shadowmap_vertex:Nm,shadowmask_pars_fragment:Um,skinbase_vertex:Fm,skinning_pars_vertex:Om,skinning_vertex:Bm,skinnormal_vertex:zm,specularmap_fragment:km,specularmap_pars_fragment:Vm,tonemapping_fragment:Hm,tonemapping_pars_fragment:Gm,transmission_fragment:Wm,transmission_pars_fragment:Xm,uv_pars_fragment:qm,uv_pars_vertex:Ym,uv_vertex:jm,worldpos_vertex:Zm,background_vert:Km,background_frag:$m,backgroundCube_vert:Jm,backgroundCube_frag:Qm,cube_vert:t1,cube_frag:e1,depth_vert:n1,depth_frag:i1,distanceRGBA_vert:s1,distanceRGBA_frag:r1,equirect_vert:o1,equirect_frag:a1,linedashed_vert:l1,linedashed_frag:c1,meshbasic_vert:u1,meshbasic_frag:h1,meshlambert_vert:f1,meshlambert_frag:d1,meshmatcap_vert:p1,meshmatcap_frag:m1,meshnormal_vert:g1,meshnormal_frag:v1,meshphong_vert:_1,meshphong_frag:x1,meshphysical_vert:y1,meshphysical_frag:M1,meshtoon_vert:S1,meshtoon_frag:b1,points_vert:E1,points_frag:w1,shadow_vert:T1,shadow_frag:A1,sprite_vert:R1,sprite_frag:C1},At={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},kn={basic:{uniforms:tn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:tn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Qt(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:tn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:tn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:tn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Qt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:tn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:tn([At.points,At.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:tn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:tn([At.common,At.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:tn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:tn([At.sprite,At.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:tn([At.common,At.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:tn([At.lights,At.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};kn.physical={uniforms:tn([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};const oo={r:0,b:0,g:0},Hi=new jn,P1=new me;function L1(r,t,e,n,i,s,o){const a=new Qt(0);let l=s===!0?0:1,c,u,h=null,f=0,d=null;function v(R){let b=R.isScene===!0?R.background:null;return b&&b.isTexture&&(b=(R.backgroundBlurriness>0?e:t).get(b)),b}function _(R){let b=!1;const L=v(R);L===null?p(a,l):L&&L.isColor&&(p(L,1),b=!0);const T=r.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(R,b){const L=v(b);L&&(L.isCubeTexture||L.mapping===Do)?(u===void 0&&(u=new en(new Ui(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Vs(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Hi.copy(b.backgroundRotation),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),u.material.uniforms.envMap.value=L,u.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(P1.makeRotationFromEuler(Hi)),u.material.toneMapped=ce.getTransfer(L.colorSpace)!==ve,(h!==L||f!==L.version||d!==r.toneMapping)&&(u.material.needsUpdate=!0,h=L,f=L.version,d=r.toneMapping),u.layers.enableAll(),R.unshift(u,u.geometry,u.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new en(new Zn(2,2),new Nn({name:"BackgroundMaterial",uniforms:Vs(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ce.getTransfer(L.colorSpace)!==ve,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(h!==L||f!==L.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,h=L,f=L.version,d=r.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function p(R,b){R.getRGB(oo,Ah(r)),n.buffers.color.setClear(oo.r,oo.g,oo.b,b,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(R,b=1){a.set(R),l=b,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,p(a,l)},render:_,addToRenderList:m,dispose:M}}function I1(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null);let s=i,o=!1;function a(w,I,U,P,O){let D=!1;const x=h(P,U,I);s!==x&&(s=x,c(s.object)),D=d(w,P,U,O),D&&v(w,P,U,O),O!==null&&t.update(O,r.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,b(w,I,U,P),O!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return r.createVertexArray()}function c(w){return r.bindVertexArray(w)}function u(w){return r.deleteVertexArray(w)}function h(w,I,U){const P=U.wireframe===!0;let O=n[w.id];O===void 0&&(O={},n[w.id]=O);let D=O[I.id];D===void 0&&(D={},O[I.id]=D);let x=D[P];return x===void 0&&(x=f(l()),D[P]=x),x}function f(w){const I=[],U=[],P=[];for(let O=0;O<e;O++)I[O]=0,U[O]=0,P[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:P,object:w,attributes:{},index:null}}function d(w,I,U,P){const O=s.attributes,D=I.attributes;let x=0;const g=U.getAttributes();for(const y in g)if(g[y].location>=0){const B=O[y];let H=D[y];if(H===void 0&&(y==="instanceMatrix"&&w.instanceMatrix&&(H=w.instanceMatrix),y==="instanceColor"&&w.instanceColor&&(H=w.instanceColor)),B===void 0||B.attribute!==H||H&&B.data!==H.data)return!0;x++}return s.attributesNum!==x||s.index!==P}function v(w,I,U,P){const O={},D=I.attributes;let x=0;const g=U.getAttributes();for(const y in g)if(g[y].location>=0){let B=D[y];B===void 0&&(y==="instanceMatrix"&&w.instanceMatrix&&(B=w.instanceMatrix),y==="instanceColor"&&w.instanceColor&&(B=w.instanceColor));const H={};H.attribute=B,B&&B.data&&(H.data=B.data),O[y]=H,x++}s.attributes=O,s.attributesNum=x,s.index=P}function _(){const w=s.newAttributes;for(let I=0,U=w.length;I<U;I++)w[I]=0}function m(w){p(w,0)}function p(w,I){const U=s.newAttributes,P=s.enabledAttributes,O=s.attributeDivisors;U[w]=1,P[w]===0&&(r.enableVertexAttribArray(w),P[w]=1),O[w]!==I&&(r.vertexAttribDivisor(w,I),O[w]=I)}function M(){const w=s.newAttributes,I=s.enabledAttributes;for(let U=0,P=I.length;U<P;U++)I[U]!==w[U]&&(r.disableVertexAttribArray(U),I[U]=0)}function R(w,I,U,P,O,D,x){x===!0?r.vertexAttribIPointer(w,I,U,O,D):r.vertexAttribPointer(w,I,U,P,O,D)}function b(w,I,U,P){_();const O=P.attributes,D=U.getAttributes(),x=I.defaultAttributeValues;for(const g in D){const y=D[g];if(y.location>=0){let C=O[g];if(C===void 0&&(g==="instanceMatrix"&&w.instanceMatrix&&(C=w.instanceMatrix),g==="instanceColor"&&w.instanceColor&&(C=w.instanceColor)),C!==void 0){const B=C.normalized,H=C.itemSize,W=t.get(C);if(W===void 0)continue;const ct=W.buffer,ht=W.type,et=W.bytesPerElement,X=ht===r.INT||ht===r.UNSIGNED_INT||C.gpuType===Ul;if(C.isInterleavedBufferAttribute){const K=C.data,lt=K.stride,dt=C.offset;if(K.isInstancedInterleavedBuffer){for(let gt=0;gt<y.locationSize;gt++)p(y.location+gt,K.meshPerAttribute);w.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let gt=0;gt<y.locationSize;gt++)m(y.location+gt);r.bindBuffer(r.ARRAY_BUFFER,ct);for(let gt=0;gt<y.locationSize;gt++)R(y.location+gt,H/y.locationSize,ht,B,lt*et,(dt+H/y.locationSize*gt)*et,X)}else{if(C.isInstancedBufferAttribute){for(let K=0;K<y.locationSize;K++)p(y.location+K,C.meshPerAttribute);w.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let K=0;K<y.locationSize;K++)m(y.location+K);r.bindBuffer(r.ARRAY_BUFFER,ct);for(let K=0;K<y.locationSize;K++)R(y.location+K,H/y.locationSize,ht,B,H*et,H/y.locationSize*K*et,X)}}else if(x!==void 0){const B=x[g];if(B!==void 0)switch(B.length){case 2:r.vertexAttrib2fv(y.location,B);break;case 3:r.vertexAttrib3fv(y.location,B);break;case 4:r.vertexAttrib4fv(y.location,B);break;default:r.vertexAttrib1fv(y.location,B)}}}}M()}function L(){A();for(const w in n){const I=n[w];for(const U in I){const P=I[U];for(const O in P)u(P[O].object),delete P[O];delete I[U]}delete n[w]}}function T(w){if(n[w.id]===void 0)return;const I=n[w.id];for(const U in I){const P=I[U];for(const O in P)u(P[O].object),delete P[O];delete I[U]}delete n[w.id]}function S(w){for(const I in n){const U=n[I];if(U[w.id]===void 0)continue;const P=U[w.id];for(const O in P)u(P[O].object),delete P[O];delete U[w.id]}}function A(){E(),o=!0,s!==i&&(s=i,c(s.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:E,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfProgram:S,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function D1(r,t,e){let n;function i(c){n=c}function s(c,u){r.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(r.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let v=0;v<h;v++)d+=u[v];e.update(d,n,1)}function l(c,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<c.length;v++)o(c[v],u[v],f[v]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let v=0;for(let _=0;_<h;_++)v+=u[_]*f[_];e.update(v,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function N1(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const S=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(S){return!(S!==Pn&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){const A=S===Ws&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Dn&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Gn&&!A)}function l(S){if(S==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),R=r.getParameter(r.MAX_VARYING_VECTORS),b=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),L=v>0,T=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:R,maxFragmentUniforms:b,vertexTextures:L,maxSamples:T}}function U1(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new Ti,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const v=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=r.get(h);if(!i||v===null||v.length===0||s&&!m)s?u(null):c();else{const M=s?0:n,R=M*4;let b=p.clippingState||null;l.value=b,b=u(v,f,R,d);for(let L=0;L!==R;++L)b[L]=e[L];p.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,v){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,v!==!0||m===null){const p=d+_*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let R=0,b=d;R!==_;++R,b+=4)o.copy(h[R]).applyMatrix4(M,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function F1(r){let t=new WeakMap;function e(o,a){return a===Ya?o.mapping=Os:a===ja&&(o.mapping=Bs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ya||a===ja)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new tp(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Ls=4,hu=[.125,.215,.35,.446,.526,.582],Yi=20,ba=new Gh,fu=new Qt;let Ea=null,wa=0,Ta=0,Aa=!1;const Xi=(1+Math.sqrt(5))/2,bs=1/Xi,du=[new G(-Xi,bs,0),new G(Xi,bs,0),new G(-bs,0,Xi),new G(bs,0,Xi),new G(0,Xi,-bs),new G(0,Xi,bs),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],O1=new G;class pu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:o=256,position:a=O1}=s;Ea=this._renderer.getRenderTarget(),wa=this._renderer.getActiveCubeFace(),Ta=this._renderer.getActiveMipmapLevel(),Aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ea,wa,Ta),this._renderer.xr.enabled=Aa,t.scissorTest=!1,ao(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Os||t.mapping===Bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ea=this._renderer.getRenderTarget(),wa=this._renderer.getActiveCubeFace(),Ta=this._renderer.getActiveMipmapLevel(),Aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Hn,minFilter:Hn,generateMipmaps:!1,type:Ws,format:Pn,colorSpace:ks,depthBuffer:!1},i=mu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mu(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=B1(s)),this._blurMaterial=z1(s,t,e)}return i}_compileMaterial(t){const e=new en(this._lodPlanes[0],t);this._renderer.compile(e,ba)}_sceneToCubeUV(t,e,n,i,s){const l=new an(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(fu),h.toneMapping=Ci,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));const _=new $e({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),m=new en(new Ui,_);let p=!1;const M=t.background;M?M.isColor&&(_.color.copy(M),t.background=null,p=!0):(_.color.copy(fu),p=!0);for(let R=0;R<6;R++){const b=R%3;b===0?(l.up.set(0,c[R],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[R],s.y,s.z)):b===1?(l.up.set(0,0,c[R]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[R],s.z)):(l.up.set(0,c[R],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[R]));const L=this._cubeSize;ao(i,b*L,R>2?L:0,L,L),h.setRenderTarget(i),p&&h.render(m,l),h.render(t,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Os||t.mapping===Bs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=vu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gu());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new en(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;ao(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ba)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=du[(i-s-1)%du.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new en(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,v=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Yi-1),_=s/v,m=isFinite(s)?1+Math.floor(u*_):Yi;m>Yi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Yi}`);const p=[];let M=0;for(let S=0;S<Yi;++S){const A=S/_,E=Math.exp(-A*A/2);p.push(E),S===0?M+=E:S<m&&(M+=2*E)}for(let S=0;S<p.length;S++)p[S]=p[S]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:R}=this;f.dTheta.value=v,f.mipInt.value=R-n;const b=this._sizeLods[i],L=3*b*(i>R-Ls?i-R+Ls:0),T=4*(this._cubeSize-b);ao(e,L,T,3*b,2*b),l.setRenderTarget(e),l.render(h,ba)}}function B1(r){const t=[],e=[],n=[];let i=r;const s=r-Ls+1+hu.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>r-Ls?l=hu[o-r+Ls-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,v=6,_=3,m=2,p=1,M=new Float32Array(_*v*d),R=new Float32Array(m*v*d),b=new Float32Array(p*v*d);for(let T=0;T<d;T++){const S=T%3*2/3-1,A=T>2?0:-1,E=[S,A,0,S+2/3,A,0,S+2/3,A+1,0,S,A,0,S+2/3,A+1,0,S,A+1,0];M.set(E,_*v*T),R.set(f,m*v*T);const w=[T,T,T,T,T,T];b.set(w,p*v*T)}const L=new Oe;L.setAttribute("position",new Ze(M,_)),L.setAttribute("uv",new Ze(R,m)),L.setAttribute("faceIndex",new Ze(b,p)),t.push(L),i>Ls&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function mu(r,t,e){const n=new Ii(r,t,e);return n.texture.mapping=Do,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ao(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function z1(r,t,e){const n=new Float32Array(Yi),i=new G(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ec(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function gu(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ec(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function vu(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function ec(){return`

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
	`}function k1(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ya||l===ja,u=l===Os||l===Bs;if(c||u){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new pu(r)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return c&&d&&d.height>0||u&&d&&i(d)?(e===null&&(e=new pu(r)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function i(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function V1(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&yr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function H1(r,t,e,n){const i={},s=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const v in f.attributes)t.remove(f.attributes[v]);f.removeEventListener("dispose",o),delete i[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(h){const f=h.attributes;for(const d in f)t.update(f[d],r.ARRAY_BUFFER)}function c(h){const f=[],d=h.index,v=h.attributes.position;let _=0;if(d!==null){const M=d.array;_=d.version;for(let R=0,b=M.length;R<b;R+=3){const L=M[R+0],T=M[R+1],S=M[R+2];f.push(L,T,T,S,S,L)}}else if(v!==void 0){const M=v.array;_=v.version;for(let R=0,b=M.length/3-1;R<b;R+=3){const L=R+0,T=R+1,S=R+2;f.push(L,T,T,S,S,L)}}else return;const m=new(yh(f)?Th:wh)(f,1);m.version=_;const p=s.get(h);p&&t.remove(p),s.set(h,m)}function u(h){const f=s.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function G1(r,t,e){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){r.drawElements(n,d,s,f*o),e.update(d,n,1)}function c(f,d,v){v!==0&&(r.drawElementsInstanced(n,d,s,f*o,v),e.update(d,n,v))}function u(f,d,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,v);let m=0;for(let p=0;p<v;p++)m+=d[p];e.update(m,n,1)}function h(f,d,v,_){if(v===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,_,0,v);let p=0;for(let M=0;M<v;M++)p+=d[M]*_[M];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function W1(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function X1(r,t,e){const n=new WeakMap,i=new fe;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let w=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",w)};var d=w;f!==void 0&&f.texture.dispose();const v=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],R=a.morphAttributes.color||[];let b=0;v===!0&&(b=1),_===!0&&(b=2),m===!0&&(b=3);let L=a.attributes.position.count*b,T=1;L>t.maxTextureSize&&(T=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const S=new Float32Array(L*T*4*h),A=new Mh(S,L,T,h);A.type=Gn,A.needsUpdate=!0;const E=b*4;for(let I=0;I<h;I++){const U=p[I],P=M[I],O=R[I],D=L*T*4*I;for(let x=0;x<U.count;x++){const g=x*E;v===!0&&(i.fromBufferAttribute(U,x),S[D+g+0]=i.x,S[D+g+1]=i.y,S[D+g+2]=i.z,S[D+g+3]=0),_===!0&&(i.fromBufferAttribute(P,x),S[D+g+4]=i.x,S[D+g+5]=i.y,S[D+g+6]=i.z,S[D+g+7]=0),m===!0&&(i.fromBufferAttribute(O,x),S[D+g+8]=i.x,S[D+g+9]=i.y,S[D+g+10]=i.z,S[D+g+11]=O.itemSize===4?i.w:1)}}f={count:h,texture:A,size:new bt(L,T)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let v=0;for(let m=0;m<c.length;m++)v+=c[m];const _=a.morphTargetsRelative?1:1-v;l.getUniforms().setValue(r,"morphTargetBaseInfluence",_),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function q1(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(i.get(h)!==c&&(t.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return h}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}const Xh=new Ke,_u=new Lh(1,1),qh=new Mh,Yh=new Bd,jh=new Ph,xu=[],yu=[],Mu=new Float32Array(16),Su=new Float32Array(9),bu=new Float32Array(4);function Ys(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=xu[i];if(s===void 0&&(s=new Float32Array(i),xu[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Ve(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function He(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Oo(r,t){let e=yu[t];e===void 0&&(e=new Int32Array(t),yu[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Y1(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function j1(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;r.uniform2fv(this.addr,t),He(e,t)}}function Z1(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;r.uniform3fv(this.addr,t),He(e,t)}}function K1(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;r.uniform4fv(this.addr,t),He(e,t)}}function $1(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;bu.set(n),r.uniformMatrix2fv(this.addr,!1,bu),He(e,n)}}function J1(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;Su.set(n),r.uniformMatrix3fv(this.addr,!1,Su),He(e,n)}}function Q1(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;Mu.set(n),r.uniformMatrix4fv(this.addr,!1,Mu),He(e,n)}}function tg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function eg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;r.uniform2iv(this.addr,t),He(e,t)}}function ng(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;r.uniform3iv(this.addr,t),He(e,t)}}function ig(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;r.uniform4iv(this.addr,t),He(e,t)}}function sg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function rg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;r.uniform2uiv(this.addr,t),He(e,t)}}function og(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;r.uniform3uiv(this.addr,t),He(e,t)}}function ag(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;r.uniform4uiv(this.addr,t),He(e,t)}}function lg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(_u.compareFunction=xh,s=_u):s=Xh,e.setTexture2D(t||s,i)}function cg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Yh,i)}function ug(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||jh,i)}function hg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||qh,i)}function fg(r){switch(r){case 5126:return Y1;case 35664:return j1;case 35665:return Z1;case 35666:return K1;case 35674:return $1;case 35675:return J1;case 35676:return Q1;case 5124:case 35670:return tg;case 35667:case 35671:return eg;case 35668:case 35672:return ng;case 35669:case 35673:return ig;case 5125:return sg;case 36294:return rg;case 36295:return og;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return lg;case 35679:case 36299:case 36307:return cg;case 35680:case 36300:case 36308:case 36293:return ug;case 36289:case 36303:case 36311:case 36292:return hg}}function dg(r,t){r.uniform1fv(this.addr,t)}function pg(r,t){const e=Ys(t,this.size,2);r.uniform2fv(this.addr,e)}function mg(r,t){const e=Ys(t,this.size,3);r.uniform3fv(this.addr,e)}function gg(r,t){const e=Ys(t,this.size,4);r.uniform4fv(this.addr,e)}function vg(r,t){const e=Ys(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function _g(r,t){const e=Ys(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function xg(r,t){const e=Ys(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function yg(r,t){r.uniform1iv(this.addr,t)}function Mg(r,t){r.uniform2iv(this.addr,t)}function Sg(r,t){r.uniform3iv(this.addr,t)}function bg(r,t){r.uniform4iv(this.addr,t)}function Eg(r,t){r.uniform1uiv(this.addr,t)}function wg(r,t){r.uniform2uiv(this.addr,t)}function Tg(r,t){r.uniform3uiv(this.addr,t)}function Ag(r,t){r.uniform4uiv(this.addr,t)}function Rg(r,t,e){const n=this.cache,i=t.length,s=Oo(e,i);Ve(n,s)||(r.uniform1iv(this.addr,s),He(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Xh,s[o])}function Cg(r,t,e){const n=this.cache,i=t.length,s=Oo(e,i);Ve(n,s)||(r.uniform1iv(this.addr,s),He(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Yh,s[o])}function Pg(r,t,e){const n=this.cache,i=t.length,s=Oo(e,i);Ve(n,s)||(r.uniform1iv(this.addr,s),He(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||jh,s[o])}function Lg(r,t,e){const n=this.cache,i=t.length,s=Oo(e,i);Ve(n,s)||(r.uniform1iv(this.addr,s),He(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||qh,s[o])}function Ig(r){switch(r){case 5126:return dg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return vg;case 35675:return _g;case 35676:return xg;case 5124:case 35670:return yg;case 35667:case 35671:return Mg;case 35668:case 35672:return Sg;case 35669:case 35673:return bg;case 5125:return Eg;case 36294:return wg;case 36295:return Tg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Rg;case 35679:case 36299:case 36307:return Cg;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Lg}}class Dg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=fg(e.type)}}class Ng{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ig(e.type)}}class Ug{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const Ra=/(\w+)(\])?(\[|\.)?/g;function Eu(r,t){r.seq.push(t),r.map[t.id]=t}function Fg(r,t,e){const n=r.name,i=n.length;for(Ra.lastIndex=0;;){const s=Ra.exec(n),o=Ra.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Eu(e,c===void 0?new Dg(a,r,t):new Ng(a,r,t));break}else{let h=e.map[a];h===void 0&&(h=new Ug(a),Eu(e,h)),e=h}}}class yo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);Fg(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function wu(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const Og=37297;let Bg=0;function zg(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Tu=new ee;function kg(r){ce._getMatrix(Tu,ce.workingColorSpace,r);const t=`mat3( ${Tu.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(r)){case bo:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Au(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+zg(r.getShaderSource(t),a)}else return s}function Vg(r,t){const e=kg(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Hg(r,t){let e;switch(t){case Kf:e="Linear";break;case $f:e="Reinhard";break;case Jf:e="Cineon";break;case Qf:e="ACESFilmic";break;case ed:e="AgX";break;case nd:e="Neutral";break;case td:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const lo=new G;function Gg(){ce.getLuminanceCoefficients(lo);const r=lo.x.toFixed(4),t=lo.y.toFixed(4),e=lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wg(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lr).join(`
`)}function Xg(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function qg(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function lr(r){return r!==""}function Ru(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cu(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Yg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tl(r){return r.replace(Yg,Zg)}const jg=new Map;function Zg(r,t){let e=ne[t];if(e===void 0){const n=jg.get(t);if(n!==void 0)e=ne[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Tl(e)}const Kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pu(r){return r.replace(Kg,$g)}function $g(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Lu(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Jg(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===lh?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===ch?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===ui&&(t="SHADOWMAP_TYPE_VSM"),t}function Qg(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Os:case Bs:t="ENVMAP_TYPE_CUBE";break;case Do:t="ENVMAP_TYPE_CUBE_UV";break}return t}function tv(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===Bs&&(t="ENVMAP_MODE_REFRACTION"),t}function ev(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Nl:t="ENVMAP_BLENDING_MULTIPLY";break;case jf:t="ENVMAP_BLENDING_MIX";break;case Zf:t="ENVMAP_BLENDING_ADD";break}return t}function nv(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function iv(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Jg(e),c=Qg(e),u=tv(e),h=ev(e),f=nv(e),d=Wg(e),v=Xg(s),_=i.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(lr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(lr).join(`
`),p.length>0&&(p+=`
`)):(m=[Lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lr).join(`
`),p=[Lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?ne.tonemapping_pars_fragment:"",e.toneMapping!==Ci?Hg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,Vg("linearToOutputTexel",e.outputColorSpace),Gg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lr).join(`
`)),o=Tl(o),o=Ru(o,e),o=Cu(o,e),a=Tl(a),a=Ru(a,e),a=Cu(a,e),o=Pu(o),a=Pu(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const R=M+m+o,b=M+p+a,L=wu(i,i.VERTEX_SHADER,R),T=wu(i,i.FRAGMENT_SHADER,b);i.attachShader(_,L),i.attachShader(_,T),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function S(I){if(r.debug.checkShaderErrors){const U=i.getProgramInfoLog(_)||"",P=i.getShaderInfoLog(L)||"",O=i.getShaderInfoLog(T)||"",D=U.trim(),x=P.trim(),g=O.trim();let y=!0,C=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(y=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,L,T);else{const B=Au(i,L,"vertex"),H=Au(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+D+`
`+B+`
`+H)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(x===""||g==="")&&(C=!1);C&&(I.diagnostics={runnable:y,programLog:D,vertexShader:{log:x,prefix:m},fragmentShader:{log:g,prefix:p}})}i.deleteShader(L),i.deleteShader(T),A=new yo(i,_),E=qg(i,_)}let A;this.getUniforms=function(){return A===void 0&&S(this),A};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(_,Og)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=T,this}let sv=0;class rv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new ov(t),e.set(t,n)),n}}class ov{constructor(t){this.id=sv++,this.code=t,this.usedTimes=0}}function av(r,t,e,n,i,s,o){const a=new bh,l=new rv,c=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,w,I,U,P){const O=U.fog,D=P.geometry,x=E.isMeshStandardMaterial?U.environment:null,g=(E.isMeshStandardMaterial?e:t).get(E.envMap||x),y=g&&g.mapping===Do?g.image.height:null,C=v[E.type];E.precision!==null&&(d=i.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));const B=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,H=B!==void 0?B.length:0;let W=0;D.morphAttributes.position!==void 0&&(W=1),D.morphAttributes.normal!==void 0&&(W=2),D.morphAttributes.color!==void 0&&(W=3);let ct,ht,et,X;if(C){const he=kn[C];ct=he.vertexShader,ht=he.fragmentShader}else ct=E.vertexShader,ht=E.fragmentShader,l.update(E),et=l.getVertexShaderID(E),X=l.getFragmentShaderID(E);const K=r.getRenderTarget(),lt=r.state.buffers.depth.getReversed(),dt=P.isInstancedMesh===!0,gt=P.isBatchedMesh===!0,wt=!!E.map,Rt=!!E.matcap,V=!!g,ot=!!E.aoMap,J=!!E.lightMap,nt=!!E.bumpMap,it=!!E.normalMap,vt=!!E.displacementMap,mt=!!E.emissiveMap,St=!!E.metalnessMap,Xt=!!E.roughnessMap,Ht=E.anisotropy>0,k=E.clearcoat>0,N=E.dispersion>0,Y=E.iridescence>0,$=E.sheen>0,pt=E.transmission>0,at=Ht&&!!E.anisotropyMap,Gt=k&&!!E.clearcoatMap,Et=k&&!!E.clearcoatNormalMap,zt=k&&!!E.clearcoatRoughnessMap,kt=Y&&!!E.iridescenceMap,_t=Y&&!!E.iridescenceThicknessMap,It=$&&!!E.sheenColorMap,Kt=$&&!!E.sheenRoughnessMap,Wt=!!E.specularMap,Ct=!!E.specularColorMap,te=!!E.specularIntensityMap,q=pt&&!!E.transmissionMap,Mt=pt&&!!E.thicknessMap,Tt=!!E.gradientMap,Ft=!!E.alphaMap,xt=E.alphaTest>0,ft=!!E.alphaHash,Vt=!!E.extensions;let Jt=Ci;E.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Jt=r.toneMapping);const ye={shaderID:C,shaderType:E.type,shaderName:E.name,vertexShader:ct,fragmentShader:ht,defines:E.defines,customVertexShaderID:et,customFragmentShaderID:X,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:gt,batchingColor:gt&&P._colorsTexture!==null,instancing:dt,instancingColor:dt&&P.instanceColor!==null,instancingMorph:dt&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?r.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ks,alphaToCoverage:!!E.alphaToCoverage,map:wt,matcap:Rt,envMap:V,envMapMode:V&&g.mapping,envMapCubeUVHeight:y,aoMap:ot,lightMap:J,bumpMap:nt,normalMap:it,displacementMap:f&&vt,emissiveMap:mt,normalMapObjectSpace:it&&E.normalMapType===od,normalMapTangentSpace:it&&E.normalMapType===_h,metalnessMap:St,roughnessMap:Xt,anisotropy:Ht,anisotropyMap:at,clearcoat:k,clearcoatMap:Gt,clearcoatNormalMap:Et,clearcoatRoughnessMap:zt,dispersion:N,iridescence:Y,iridescenceMap:kt,iridescenceThicknessMap:_t,sheen:$,sheenColorMap:It,sheenRoughnessMap:Kt,specularMap:Wt,specularColorMap:Ct,specularIntensityMap:te,transmission:pt,transmissionMap:q,thicknessMap:Mt,gradientMap:Tt,opaque:E.transparent===!1&&E.blending===Ds&&E.alphaToCoverage===!1,alphaMap:Ft,alphaTest:xt,alphaHash:ft,combine:E.combine,mapUv:wt&&_(E.map.channel),aoMapUv:ot&&_(E.aoMap.channel),lightMapUv:J&&_(E.lightMap.channel),bumpMapUv:nt&&_(E.bumpMap.channel),normalMapUv:it&&_(E.normalMap.channel),displacementMapUv:vt&&_(E.displacementMap.channel),emissiveMapUv:mt&&_(E.emissiveMap.channel),metalnessMapUv:St&&_(E.metalnessMap.channel),roughnessMapUv:Xt&&_(E.roughnessMap.channel),anisotropyMapUv:at&&_(E.anisotropyMap.channel),clearcoatMapUv:Gt&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:Et&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:zt&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:It&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Kt&&_(E.sheenRoughnessMap.channel),specularMapUv:Wt&&_(E.specularMap.channel),specularColorMapUv:Ct&&_(E.specularColorMap.channel),specularIntensityMapUv:te&&_(E.specularIntensityMap.channel),transmissionMapUv:q&&_(E.transmissionMap.channel),thicknessMapUv:Mt&&_(E.thicknessMap.channel),alphaMapUv:Ft&&_(E.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(it||Ht),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(wt||Ft),fog:!!O,useFog:E.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:lt,skinning:P.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:W,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:Jt,decodeVideoTexture:wt&&E.map.isVideoTexture===!0&&ce.getTransfer(E.map.colorSpace)===ve,decodeVideoTextureEmissive:mt&&E.emissiveMap.isVideoTexture===!0&&ce.getTransfer(E.emissiveMap.colorSpace)===ve,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===We,flipSided:E.side===nn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Vt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&E.extensions.multiDraw===!0||gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return ye.vertexUv1s=c.has(1),ye.vertexUv2s=c.has(2),ye.vertexUv3s=c.has(3),c.clear(),ye}function p(E){const w=[];if(E.shaderID?w.push(E.shaderID):(w.push(E.customVertexShaderID),w.push(E.customFragmentShaderID)),E.defines!==void 0)for(const I in E.defines)w.push(I),w.push(E.defines[I]);return E.isRawShaderMaterial===!1&&(M(w,E),R(w,E),w.push(r.outputColorSpace)),w.push(E.customProgramCacheKey),w.join()}function M(E,w){E.push(w.precision),E.push(w.outputColorSpace),E.push(w.envMapMode),E.push(w.envMapCubeUVHeight),E.push(w.mapUv),E.push(w.alphaMapUv),E.push(w.lightMapUv),E.push(w.aoMapUv),E.push(w.bumpMapUv),E.push(w.normalMapUv),E.push(w.displacementMapUv),E.push(w.emissiveMapUv),E.push(w.metalnessMapUv),E.push(w.roughnessMapUv),E.push(w.anisotropyMapUv),E.push(w.clearcoatMapUv),E.push(w.clearcoatNormalMapUv),E.push(w.clearcoatRoughnessMapUv),E.push(w.iridescenceMapUv),E.push(w.iridescenceThicknessMapUv),E.push(w.sheenColorMapUv),E.push(w.sheenRoughnessMapUv),E.push(w.specularMapUv),E.push(w.specularColorMapUv),E.push(w.specularIntensityMapUv),E.push(w.transmissionMapUv),E.push(w.thicknessMapUv),E.push(w.combine),E.push(w.fogExp2),E.push(w.sizeAttenuation),E.push(w.morphTargetsCount),E.push(w.morphAttributeCount),E.push(w.numDirLights),E.push(w.numPointLights),E.push(w.numSpotLights),E.push(w.numSpotLightMaps),E.push(w.numHemiLights),E.push(w.numRectAreaLights),E.push(w.numDirLightShadows),E.push(w.numPointLightShadows),E.push(w.numSpotLightShadows),E.push(w.numSpotLightShadowsWithMaps),E.push(w.numLightProbes),E.push(w.shadowMapType),E.push(w.toneMapping),E.push(w.numClippingPlanes),E.push(w.numClipIntersection),E.push(w.depthPacking)}function R(E,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),E.push(a.mask)}function b(E){const w=v[E.type];let I;if(w){const U=kn[w];I=Rh.clone(U.uniforms)}else I=E.uniforms;return I}function L(E,w){let I;for(let U=0,P=u.length;U<P;U++){const O=u[U];if(O.cacheKey===w){I=O,++I.usedTimes;break}}return I===void 0&&(I=new iv(r,w,E,s),u.push(I)),I}function T(E){if(--E.usedTimes===0){const w=u.indexOf(E);u[w]=u[u.length-1],u.pop(),E.destroy()}}function S(E){l.remove(E)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:L,releaseProgram:T,releaseShaderCache:S,programs:u,dispose:A}}function lv(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function cv(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Iu(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Du(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(h,f,d,v,_,m){let p=r[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:v,renderOrder:h.renderOrder,z:_,group:m},r[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=v,p.renderOrder=h.renderOrder,p.z=_,p.group=m),t++,p}function a(h,f,d,v,_,m){const p=o(h,f,d,v,_,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(h,f,d,v,_,m){const p=o(h,f,d,v,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(h,f){e.length>1&&e.sort(h||cv),n.length>1&&n.sort(f||Iu),i.length>1&&i.sort(f||Iu)}function u(){for(let h=t,f=r.length;h<f;h++){const d=r[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:u,sort:c}}function uv(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new Du,r.set(n,[o])):i>=s.length?(o=new Du,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function hv(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new Qt};break;case"SpotLight":e={position:new G,direction:new G,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new G,halfWidth:new G,halfHeight:new G};break}return r[t.id]=e,e}}}function fv(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let dv=0;function pv(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function mv(r){const t=new hv,e=fv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);const i=new G,s=new me,o=new me;function a(c){let u=0,h=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,v=0,_=0,m=0,p=0,M=0,R=0,b=0,L=0,T=0,S=0;c.sort(pv);for(let E=0,w=c.length;E<w;E++){const I=c[E],U=I.color,P=I.intensity,O=I.distance,D=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=U.r*P,h+=U.g*P,f+=U.b*P;else if(I.isLightProbe){for(let x=0;x<9;x++)n.probe[x].addScaledVector(I.sh.coefficients[x],P);S++}else if(I.isDirectionalLight){const x=t.get(I);if(x.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const g=I.shadow,y=e.get(I);y.shadowIntensity=g.intensity,y.shadowBias=g.bias,y.shadowNormalBias=g.normalBias,y.shadowRadius=g.radius,y.shadowMapSize=g.mapSize,n.directionalShadow[d]=y,n.directionalShadowMap[d]=D,n.directionalShadowMatrix[d]=I.shadow.matrix,M++}n.directional[d]=x,d++}else if(I.isSpotLight){const x=t.get(I);x.position.setFromMatrixPosition(I.matrixWorld),x.color.copy(U).multiplyScalar(P),x.distance=O,x.coneCos=Math.cos(I.angle),x.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),x.decay=I.decay,n.spot[_]=x;const g=I.shadow;if(I.map&&(n.spotLightMap[L]=I.map,L++,g.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[_]=g.matrix,I.castShadow){const y=e.get(I);y.shadowIntensity=g.intensity,y.shadowBias=g.bias,y.shadowNormalBias=g.normalBias,y.shadowRadius=g.radius,y.shadowMapSize=g.mapSize,n.spotShadow[_]=y,n.spotShadowMap[_]=D,b++}_++}else if(I.isRectAreaLight){const x=t.get(I);x.color.copy(U).multiplyScalar(P),x.halfWidth.set(I.width*.5,0,0),x.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=x,m++}else if(I.isPointLight){const x=t.get(I);if(x.color.copy(I.color).multiplyScalar(I.intensity),x.distance=I.distance,x.decay=I.decay,I.castShadow){const g=I.shadow,y=e.get(I);y.shadowIntensity=g.intensity,y.shadowBias=g.bias,y.shadowNormalBias=g.normalBias,y.shadowRadius=g.radius,y.shadowMapSize=g.mapSize,y.shadowCameraNear=g.camera.near,y.shadowCameraFar=g.camera.far,n.pointShadow[v]=y,n.pointShadowMap[v]=D,n.pointShadowMatrix[v]=I.shadow.matrix,R++}n.point[v]=x,v++}else if(I.isHemisphereLight){const x=t.get(I);x.skyColor.copy(I.color).multiplyScalar(P),x.groundColor.copy(I.groundColor).multiplyScalar(P),n.hemi[p]=x,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const A=n.hash;(A.directionalLength!==d||A.pointLength!==v||A.spotLength!==_||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==M||A.numPointShadows!==R||A.numSpotShadows!==b||A.numSpotMaps!==L||A.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=v,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=R,n.pointShadowMap.length=R,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=R,n.spotLightMatrix.length=b+L-T,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=S,A.directionalLength=d,A.pointLength=v,A.spotLength=_,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=M,A.numPointShadows=R,A.numSpotShadows=b,A.numSpotMaps=L,A.numLightProbes=S,n.version=dv++)}function l(c,u){let h=0,f=0,d=0,v=0,_=0;const m=u.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const R=c[p];if(R.isDirectionalLight){const b=n.directional[h];b.direction.setFromMatrixPosition(R.matrixWorld),i.setFromMatrixPosition(R.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),h++}else if(R.isSpotLight){const b=n.spot[d];b.position.setFromMatrixPosition(R.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(R.matrixWorld),i.setFromMatrixPosition(R.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),d++}else if(R.isRectAreaLight){const b=n.rectArea[v];b.position.setFromMatrixPosition(R.matrixWorld),b.position.applyMatrix4(m),o.identity(),s.copy(R.matrixWorld),s.premultiply(m),o.extractRotation(s),b.halfWidth.set(R.width*.5,0,0),b.halfHeight.set(0,R.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(R.isPointLight){const b=n.point[f];b.position.setFromMatrixPosition(R.matrixWorld),b.position.applyMatrix4(m),f++}else if(R.isHemisphereLight){const b=n.hemi[_];b.direction.setFromMatrixPosition(R.matrixWorld),b.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Nu(r){const t=new mv(r),e=[],n=[];function i(u){c.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function gv(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new Nu(r),t.set(i,[a])):s>=o.length?(a=new Nu(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const vv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_v=`uniform sampler2D shadow_pass;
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
}`;function xv(r,t,e){let n=new ql;const i=new bt,s=new bt,o=new fe,a=new Vp({depthPacking:rd}),l=new Hp,c={},u=e.maxTextureSize,h={[Li]:nn,[nn]:Li,[We]:We},f=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:vv,fragmentShader:_v}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const v=new Oe;v.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new en(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lh;let p=this.type;this.render=function(T,S,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const E=r.getRenderTarget(),w=r.getActiveCubeFace(),I=r.getActiveMipmapLevel(),U=r.state;U.setBlending(Ri),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const P=p!==ui&&this.type===ui,O=p===ui&&this.type!==ui;for(let D=0,x=T.length;D<x;D++){const g=T[D],y=g.shadow;if(y===void 0){console.warn("THREE.WebGLShadowMap:",g,"has no shadow.");continue}if(y.autoUpdate===!1&&y.needsUpdate===!1)continue;i.copy(y.mapSize);const C=y.getFrameExtents();if(i.multiply(C),s.copy(y.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/C.x),i.x=s.x*C.x,y.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/C.y),i.y=s.y*C.y,y.mapSize.y=s.y)),y.map===null||P===!0||O===!0){const H=this.type!==ui?{minFilter:mn,magFilter:mn}:{};y.map!==null&&y.map.dispose(),y.map=new Ii(i.x,i.y,H),y.map.texture.name=g.name+".shadowMap",y.camera.updateProjectionMatrix()}r.setRenderTarget(y.map),r.clear();const B=y.getViewportCount();for(let H=0;H<B;H++){const W=y.getViewport(H);o.set(s.x*W.x,s.y*W.y,s.x*W.z,s.y*W.w),U.viewport(o),y.updateMatrices(g,H),n=y.getFrustum(),b(S,A,y.camera,g,this.type)}y.isPointLightShadow!==!0&&this.type===ui&&M(y,A),y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(E,w,I)};function M(T,S){const A=t.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ii(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(S,null,A,f,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(S,null,A,d,_,null)}function R(T,S,A,E){let w=null;const I=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)w=I;else if(w=A.isPointLight===!0?l:a,r.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){const U=w.uuid,P=S.uuid;let O=c[U];O===void 0&&(O={},c[U]=O);let D=O[P];D===void 0&&(D=w.clone(),O[P]=D,S.addEventListener("dispose",L)),w=D}if(w.visible=S.visible,w.wireframe=S.wireframe,E===ui?w.side=S.shadowSide!==null?S.shadowSide:S.side:w.side=S.shadowSide!==null?S.shadowSide:h[S.side],w.alphaMap=S.alphaMap,w.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,w.map=S.map,w.clipShadows=S.clipShadows,w.clippingPlanes=S.clippingPlanes,w.clipIntersection=S.clipIntersection,w.displacementMap=S.displacementMap,w.displacementScale=S.displacementScale,w.displacementBias=S.displacementBias,w.wireframeLinewidth=S.wireframeLinewidth,w.linewidth=S.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const U=r.properties.get(w);U.light=A}return w}function b(T,S,A,E,w){if(T.visible===!1)return;if(T.layers.test(S.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&w===ui)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);const P=t.update(T),O=T.material;if(Array.isArray(O)){const D=P.groups;for(let x=0,g=D.length;x<g;x++){const y=D[x],C=O[y.materialIndex];if(C&&C.visible){const B=R(T,C,E,w);T.onBeforeShadow(r,T,S,A,P,B,y),r.renderBufferDirect(A,null,P,B,T,y),T.onAfterShadow(r,T,S,A,P,B,y)}}}else if(O.visible){const D=R(T,O,E,w);T.onBeforeShadow(r,T,S,A,P,D,null),r.renderBufferDirect(A,null,P,D,T,null),T.onAfterShadow(r,T,S,A,P,D,null)}}const U=T.children;for(let P=0,O=U.length;P<O;P++)b(U[P],S,A,E,w)}function L(T){T.target.removeEventListener("dispose",L);for(const A in c){const E=c[A],w=T.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}const yv={[ka]:Va,[Ha]:Xa,[Ga]:qa,[Fs]:Wa,[Va]:ka,[Xa]:Ha,[qa]:Ga,[Wa]:Fs};function Mv(r,t){function e(){let q=!1;const Mt=new fe;let Tt=null;const Ft=new fe(0,0,0,0);return{setMask:function(xt){Tt!==xt&&!q&&(r.colorMask(xt,xt,xt,xt),Tt=xt)},setLocked:function(xt){q=xt},setClear:function(xt,ft,Vt,Jt,ye){ye===!0&&(xt*=Jt,ft*=Jt,Vt*=Jt),Mt.set(xt,ft,Vt,Jt),Ft.equals(Mt)===!1&&(r.clearColor(xt,ft,Vt,Jt),Ft.copy(Mt))},reset:function(){q=!1,Tt=null,Ft.set(-1,0,0,0)}}}function n(){let q=!1,Mt=!1,Tt=null,Ft=null,xt=null;return{setReversed:function(ft){if(Mt!==ft){const Vt=t.get("EXT_clip_control");ft?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),Mt=ft;const Jt=xt;xt=null,this.setClear(Jt)}},getReversed:function(){return Mt},setTest:function(ft){ft?K(r.DEPTH_TEST):lt(r.DEPTH_TEST)},setMask:function(ft){Tt!==ft&&!q&&(r.depthMask(ft),Tt=ft)},setFunc:function(ft){if(Mt&&(ft=yv[ft]),Ft!==ft){switch(ft){case ka:r.depthFunc(r.NEVER);break;case Va:r.depthFunc(r.ALWAYS);break;case Ha:r.depthFunc(r.LESS);break;case Fs:r.depthFunc(r.LEQUAL);break;case Ga:r.depthFunc(r.EQUAL);break;case Wa:r.depthFunc(r.GEQUAL);break;case Xa:r.depthFunc(r.GREATER);break;case qa:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Ft=ft}},setLocked:function(ft){q=ft},setClear:function(ft){xt!==ft&&(Mt&&(ft=1-ft),r.clearDepth(ft),xt=ft)},reset:function(){q=!1,Tt=null,Ft=null,xt=null,Mt=!1}}}function i(){let q=!1,Mt=null,Tt=null,Ft=null,xt=null,ft=null,Vt=null,Jt=null,ye=null;return{setTest:function(he){q||(he?K(r.STENCIL_TEST):lt(r.STENCIL_TEST))},setMask:function(he){Mt!==he&&!q&&(r.stencilMask(he),Mt=he)},setFunc:function(he,Jn,Fn){(Tt!==he||Ft!==Jn||xt!==Fn)&&(r.stencilFunc(he,Jn,Fn),Tt=he,Ft=Jn,xt=Fn)},setOp:function(he,Jn,Fn){(ft!==he||Vt!==Jn||Jt!==Fn)&&(r.stencilOp(he,Jn,Fn),ft=he,Vt=Jn,Jt=Fn)},setLocked:function(he){q=he},setClear:function(he){ye!==he&&(r.clearStencil(he),ye=he)},reset:function(){q=!1,Mt=null,Tt=null,Ft=null,xt=null,ft=null,Vt=null,Jt=null,ye=null}}}const s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,d=[],v=null,_=!1,m=null,p=null,M=null,R=null,b=null,L=null,T=null,S=new Qt(0,0,0),A=0,E=!1,w=null,I=null,U=null,P=null,O=null;const D=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let x=!1,g=0;const y=r.getParameter(r.VERSION);y.indexOf("WebGL")!==-1?(g=parseFloat(/^WebGL (\d)/.exec(y)[1]),x=g>=1):y.indexOf("OpenGL ES")!==-1&&(g=parseFloat(/^OpenGL ES (\d)/.exec(y)[1]),x=g>=2);let C=null,B={};const H=r.getParameter(r.SCISSOR_BOX),W=r.getParameter(r.VIEWPORT),ct=new fe().fromArray(H),ht=new fe().fromArray(W);function et(q,Mt,Tt,Ft){const xt=new Uint8Array(4),ft=r.createTexture();r.bindTexture(q,ft),r.texParameteri(q,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(q,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Vt=0;Vt<Tt;Vt++)q===r.TEXTURE_3D||q===r.TEXTURE_2D_ARRAY?r.texImage3D(Mt,0,r.RGBA,1,1,Ft,0,r.RGBA,r.UNSIGNED_BYTE,xt):r.texImage2D(Mt+Vt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,xt);return ft}const X={};X[r.TEXTURE_2D]=et(r.TEXTURE_2D,r.TEXTURE_2D,1),X[r.TEXTURE_CUBE_MAP]=et(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[r.TEXTURE_2D_ARRAY]=et(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),X[r.TEXTURE_3D]=et(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(r.DEPTH_TEST),o.setFunc(Fs),nt(!1),it(Rc),K(r.CULL_FACE),ot(Ri);function K(q){u[q]!==!0&&(r.enable(q),u[q]=!0)}function lt(q){u[q]!==!1&&(r.disable(q),u[q]=!1)}function dt(q,Mt){return h[q]!==Mt?(r.bindFramebuffer(q,Mt),h[q]=Mt,q===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=Mt),q===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=Mt),!0):!1}function gt(q,Mt){let Tt=d,Ft=!1;if(q){Tt=f.get(Mt),Tt===void 0&&(Tt=[],f.set(Mt,Tt));const xt=q.textures;if(Tt.length!==xt.length||Tt[0]!==r.COLOR_ATTACHMENT0){for(let ft=0,Vt=xt.length;ft<Vt;ft++)Tt[ft]=r.COLOR_ATTACHMENT0+ft;Tt.length=xt.length,Ft=!0}}else Tt[0]!==r.BACK&&(Tt[0]=r.BACK,Ft=!0);Ft&&r.drawBuffers(Tt)}function wt(q){return v!==q?(r.useProgram(q),v=q,!0):!1}const Rt={[qi]:r.FUNC_ADD,[Lf]:r.FUNC_SUBTRACT,[If]:r.FUNC_REVERSE_SUBTRACT};Rt[Df]=r.MIN,Rt[Nf]=r.MAX;const V={[Uf]:r.ZERO,[Ff]:r.ONE,[Of]:r.SRC_COLOR,[Ba]:r.SRC_ALPHA,[Gf]:r.SRC_ALPHA_SATURATE,[Vf]:r.DST_COLOR,[zf]:r.DST_ALPHA,[Bf]:r.ONE_MINUS_SRC_COLOR,[za]:r.ONE_MINUS_SRC_ALPHA,[Hf]:r.ONE_MINUS_DST_COLOR,[kf]:r.ONE_MINUS_DST_ALPHA,[Wf]:r.CONSTANT_COLOR,[Xf]:r.ONE_MINUS_CONSTANT_COLOR,[qf]:r.CONSTANT_ALPHA,[Yf]:r.ONE_MINUS_CONSTANT_ALPHA};function ot(q,Mt,Tt,Ft,xt,ft,Vt,Jt,ye,he){if(q===Ri){_===!0&&(lt(r.BLEND),_=!1);return}if(_===!1&&(K(r.BLEND),_=!0),q!==Pf){if(q!==m||he!==E){if((p!==qi||b!==qi)&&(r.blendEquation(r.FUNC_ADD),p=qi,b=qi),he)switch(q){case Ds:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Cc:r.blendFunc(r.ONE,r.ONE);break;case Pc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Lc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Ds:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Cc:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Pc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}M=null,R=null,L=null,T=null,S.set(0,0,0),A=0,m=q,E=he}return}xt=xt||Mt,ft=ft||Tt,Vt=Vt||Ft,(Mt!==p||xt!==b)&&(r.blendEquationSeparate(Rt[Mt],Rt[xt]),p=Mt,b=xt),(Tt!==M||Ft!==R||ft!==L||Vt!==T)&&(r.blendFuncSeparate(V[Tt],V[Ft],V[ft],V[Vt]),M=Tt,R=Ft,L=ft,T=Vt),(Jt.equals(S)===!1||ye!==A)&&(r.blendColor(Jt.r,Jt.g,Jt.b,ye),S.copy(Jt),A=ye),m=q,E=!1}function J(q,Mt){q.side===We?lt(r.CULL_FACE):K(r.CULL_FACE);let Tt=q.side===nn;Mt&&(Tt=!Tt),nt(Tt),q.blending===Ds&&q.transparent===!1?ot(Ri):ot(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),s.setMask(q.colorWrite);const Ft=q.stencilWrite;a.setTest(Ft),Ft&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),mt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?K(r.SAMPLE_ALPHA_TO_COVERAGE):lt(r.SAMPLE_ALPHA_TO_COVERAGE)}function nt(q){w!==q&&(q?r.frontFace(r.CW):r.frontFace(r.CCW),w=q)}function it(q){q!==Rf?(K(r.CULL_FACE),q!==I&&(q===Rc?r.cullFace(r.BACK):q===Cf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):lt(r.CULL_FACE),I=q}function vt(q){q!==U&&(x&&r.lineWidth(q),U=q)}function mt(q,Mt,Tt){q?(K(r.POLYGON_OFFSET_FILL),(P!==Mt||O!==Tt)&&(r.polygonOffset(Mt,Tt),P=Mt,O=Tt)):lt(r.POLYGON_OFFSET_FILL)}function St(q){q?K(r.SCISSOR_TEST):lt(r.SCISSOR_TEST)}function Xt(q){q===void 0&&(q=r.TEXTURE0+D-1),C!==q&&(r.activeTexture(q),C=q)}function Ht(q,Mt,Tt){Tt===void 0&&(C===null?Tt=r.TEXTURE0+D-1:Tt=C);let Ft=B[Tt];Ft===void 0&&(Ft={type:void 0,texture:void 0},B[Tt]=Ft),(Ft.type!==q||Ft.texture!==Mt)&&(C!==Tt&&(r.activeTexture(Tt),C=Tt),r.bindTexture(q,Mt||X[q]),Ft.type=q,Ft.texture=Mt)}function k(){const q=B[C];q!==void 0&&q.type!==void 0&&(r.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function N(){try{r.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Y(){try{r.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function $(){try{r.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function pt(){try{r.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function at(){try{r.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Gt(){try{r.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Et(){try{r.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function zt(){try{r.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function kt(){try{r.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function _t(){try{r.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function It(q){ct.equals(q)===!1&&(r.scissor(q.x,q.y,q.z,q.w),ct.copy(q))}function Kt(q){ht.equals(q)===!1&&(r.viewport(q.x,q.y,q.z,q.w),ht.copy(q))}function Wt(q,Mt){let Tt=c.get(Mt);Tt===void 0&&(Tt=new WeakMap,c.set(Mt,Tt));let Ft=Tt.get(q);Ft===void 0&&(Ft=r.getUniformBlockIndex(Mt,q.name),Tt.set(q,Ft))}function Ct(q,Mt){const Ft=c.get(Mt).get(q);l.get(Mt)!==Ft&&(r.uniformBlockBinding(Mt,Ft,q.__bindingPointIndex),l.set(Mt,Ft))}function te(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),u={},C=null,B={},h={},f=new WeakMap,d=[],v=null,_=!1,m=null,p=null,M=null,R=null,b=null,L=null,T=null,S=new Qt(0,0,0),A=0,E=!1,w=null,I=null,U=null,P=null,O=null,ct.set(0,0,r.canvas.width,r.canvas.height),ht.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:K,disable:lt,bindFramebuffer:dt,drawBuffers:gt,useProgram:wt,setBlending:ot,setMaterial:J,setFlipSided:nt,setCullFace:it,setLineWidth:vt,setPolygonOffset:mt,setScissorTest:St,activeTexture:Xt,bindTexture:Ht,unbindTexture:k,compressedTexImage2D:N,compressedTexImage3D:Y,texImage2D:kt,texImage3D:_t,updateUBOMapping:Wt,uniformBlockBinding:Ct,texStorage2D:Et,texStorage3D:zt,texSubImage2D:$,texSubImage3D:pt,compressedTexSubImage2D:at,compressedTexSubImage3D:Gt,scissor:It,viewport:Kt,reset:te}}function Sv(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(k,N){return d?new OffscreenCanvas(k,N):wo("canvas")}function _(k,N,Y){let $=1;const pt=Ht(k);if((pt.width>Y||pt.height>Y)&&($=Y/Math.max(pt.width,pt.height)),$<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const at=Math.floor($*pt.width),Gt=Math.floor($*pt.height);h===void 0&&(h=v(at,Gt));const Et=N?v(at,Gt):h;return Et.width=at,Et.height=Gt,Et.getContext("2d").drawImage(k,0,0,at,Gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+at+"x"+Gt+")."),Et}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),k;return k}function m(k){return k.generateMipmaps}function p(k){r.generateMipmap(k)}function M(k){return k.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?r.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function R(k,N,Y,$,pt=!1){if(k!==null){if(r[k]!==void 0)return r[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let at=N;if(N===r.RED&&(Y===r.FLOAT&&(at=r.R32F),Y===r.HALF_FLOAT&&(at=r.R16F),Y===r.UNSIGNED_BYTE&&(at=r.R8)),N===r.RED_INTEGER&&(Y===r.UNSIGNED_BYTE&&(at=r.R8UI),Y===r.UNSIGNED_SHORT&&(at=r.R16UI),Y===r.UNSIGNED_INT&&(at=r.R32UI),Y===r.BYTE&&(at=r.R8I),Y===r.SHORT&&(at=r.R16I),Y===r.INT&&(at=r.R32I)),N===r.RG&&(Y===r.FLOAT&&(at=r.RG32F),Y===r.HALF_FLOAT&&(at=r.RG16F),Y===r.UNSIGNED_BYTE&&(at=r.RG8)),N===r.RG_INTEGER&&(Y===r.UNSIGNED_BYTE&&(at=r.RG8UI),Y===r.UNSIGNED_SHORT&&(at=r.RG16UI),Y===r.UNSIGNED_INT&&(at=r.RG32UI),Y===r.BYTE&&(at=r.RG8I),Y===r.SHORT&&(at=r.RG16I),Y===r.INT&&(at=r.RG32I)),N===r.RGB_INTEGER&&(Y===r.UNSIGNED_BYTE&&(at=r.RGB8UI),Y===r.UNSIGNED_SHORT&&(at=r.RGB16UI),Y===r.UNSIGNED_INT&&(at=r.RGB32UI),Y===r.BYTE&&(at=r.RGB8I),Y===r.SHORT&&(at=r.RGB16I),Y===r.INT&&(at=r.RGB32I)),N===r.RGBA_INTEGER&&(Y===r.UNSIGNED_BYTE&&(at=r.RGBA8UI),Y===r.UNSIGNED_SHORT&&(at=r.RGBA16UI),Y===r.UNSIGNED_INT&&(at=r.RGBA32UI),Y===r.BYTE&&(at=r.RGBA8I),Y===r.SHORT&&(at=r.RGBA16I),Y===r.INT&&(at=r.RGBA32I)),N===r.RGB&&(Y===r.UNSIGNED_INT_5_9_9_9_REV&&(at=r.RGB9_E5),Y===r.UNSIGNED_INT_10F_11F_11F_REV&&(at=r.R11F_G11F_B10F)),N===r.RGBA){const Gt=pt?bo:ce.getTransfer($);Y===r.FLOAT&&(at=r.RGBA32F),Y===r.HALF_FLOAT&&(at=r.RGBA16F),Y===r.UNSIGNED_BYTE&&(at=Gt===ve?r.SRGB8_ALPHA8:r.RGBA8),Y===r.UNSIGNED_SHORT_4_4_4_4&&(at=r.RGBA4),Y===r.UNSIGNED_SHORT_5_5_5_1&&(at=r.RGB5_A1)}return(at===r.R16F||at===r.R32F||at===r.RG16F||at===r.RG32F||at===r.RGBA16F||at===r.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function b(k,N){let Y;return k?N===null||N===is||N===gr?Y=r.DEPTH24_STENCIL8:N===Gn?Y=r.DEPTH32F_STENCIL8:N===mr&&(Y=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):N===null||N===is||N===gr?Y=r.DEPTH_COMPONENT24:N===Gn?Y=r.DEPTH_COMPONENT32F:N===mr&&(Y=r.DEPTH_COMPONENT16),Y}function L(k,N){return m(k)===!0||k.isFramebufferTexture&&k.minFilter!==mn&&k.minFilter!==Hn?Math.log2(Math.max(N.width,N.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?N.mipmaps.length:1}function T(k){const N=k.target;N.removeEventListener("dispose",T),A(N),N.isVideoTexture&&u.delete(N)}function S(k){const N=k.target;N.removeEventListener("dispose",S),w(N)}function A(k){const N=n.get(k);if(N.__webglInit===void 0)return;const Y=k.source,$=f.get(Y);if($){const pt=$[N.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&E(k),Object.keys($).length===0&&f.delete(Y)}n.remove(k)}function E(k){const N=n.get(k);r.deleteTexture(N.__webglTexture);const Y=k.source,$=f.get(Y);delete $[N.__cacheKey],o.memory.textures--}function w(k){const N=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(N.__webglFramebuffer[$]))for(let pt=0;pt<N.__webglFramebuffer[$].length;pt++)r.deleteFramebuffer(N.__webglFramebuffer[$][pt]);else r.deleteFramebuffer(N.__webglFramebuffer[$]);N.__webglDepthbuffer&&r.deleteRenderbuffer(N.__webglDepthbuffer[$])}else{if(Array.isArray(N.__webglFramebuffer))for(let $=0;$<N.__webglFramebuffer.length;$++)r.deleteFramebuffer(N.__webglFramebuffer[$]);else r.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&r.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&r.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let $=0;$<N.__webglColorRenderbuffer.length;$++)N.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(N.__webglColorRenderbuffer[$]);N.__webglDepthRenderbuffer&&r.deleteRenderbuffer(N.__webglDepthRenderbuffer)}const Y=k.textures;for(let $=0,pt=Y.length;$<pt;$++){const at=n.get(Y[$]);at.__webglTexture&&(r.deleteTexture(at.__webglTexture),o.memory.textures--),n.remove(Y[$])}n.remove(k)}let I=0;function U(){I=0}function P(){const k=I;return k>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+i.maxTextures),I+=1,k}function O(k){const N=[];return N.push(k.wrapS),N.push(k.wrapT),N.push(k.wrapR||0),N.push(k.magFilter),N.push(k.minFilter),N.push(k.anisotropy),N.push(k.internalFormat),N.push(k.format),N.push(k.type),N.push(k.generateMipmaps),N.push(k.premultiplyAlpha),N.push(k.flipY),N.push(k.unpackAlignment),N.push(k.colorSpace),N.join()}function D(k,N){const Y=n.get(k);if(k.isVideoTexture&&St(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&Y.__version!==k.version){const $=k.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(Y,k,N);return}}else k.isExternalTexture&&(Y.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,Y.__webglTexture,r.TEXTURE0+N)}function x(k,N){const Y=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&Y.__version!==k.version){X(Y,k,N);return}e.bindTexture(r.TEXTURE_2D_ARRAY,Y.__webglTexture,r.TEXTURE0+N)}function g(k,N){const Y=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&Y.__version!==k.version){X(Y,k,N);return}e.bindTexture(r.TEXTURE_3D,Y.__webglTexture,r.TEXTURE0+N)}function y(k,N){const Y=n.get(k);if(k.version>0&&Y.__version!==k.version){K(Y,k,N);return}e.bindTexture(r.TEXTURE_CUBE_MAP,Y.__webglTexture,r.TEXTURE0+N)}const C={[zs]:r.REPEAT,[Zi]:r.CLAMP_TO_EDGE,[Za]:r.MIRRORED_REPEAT},B={[mn]:r.NEAREST,[id]:r.NEAREST_MIPMAP_NEAREST,[Br]:r.NEAREST_MIPMAP_LINEAR,[Hn]:r.LINEAR,[Zo]:r.LINEAR_MIPMAP_NEAREST,[Ki]:r.LINEAR_MIPMAP_LINEAR},H={[ad]:r.NEVER,[dd]:r.ALWAYS,[ld]:r.LESS,[xh]:r.LEQUAL,[cd]:r.EQUAL,[fd]:r.GEQUAL,[ud]:r.GREATER,[hd]:r.NOTEQUAL};function W(k,N){if(N.type===Gn&&t.has("OES_texture_float_linear")===!1&&(N.magFilter===Hn||N.magFilter===Zo||N.magFilter===Br||N.magFilter===Ki||N.minFilter===Hn||N.minFilter===Zo||N.minFilter===Br||N.minFilter===Ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(k,r.TEXTURE_WRAP_S,C[N.wrapS]),r.texParameteri(k,r.TEXTURE_WRAP_T,C[N.wrapT]),(k===r.TEXTURE_3D||k===r.TEXTURE_2D_ARRAY)&&r.texParameteri(k,r.TEXTURE_WRAP_R,C[N.wrapR]),r.texParameteri(k,r.TEXTURE_MAG_FILTER,B[N.magFilter]),r.texParameteri(k,r.TEXTURE_MIN_FILTER,B[N.minFilter]),N.compareFunction&&(r.texParameteri(k,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(k,r.TEXTURE_COMPARE_FUNC,H[N.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(N.magFilter===mn||N.minFilter!==Br&&N.minFilter!==Ki||N.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(N.anisotropy>1||n.get(N).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");r.texParameterf(k,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(N.anisotropy,i.getMaxAnisotropy())),n.get(N).__currentAnisotropy=N.anisotropy}}}function ct(k,N){let Y=!1;k.__webglInit===void 0&&(k.__webglInit=!0,N.addEventListener("dispose",T));const $=N.source;let pt=f.get($);pt===void 0&&(pt={},f.set($,pt));const at=O(N);if(at!==k.__cacheKey){pt[at]===void 0&&(pt[at]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),pt[at].usedTimes++;const Gt=pt[k.__cacheKey];Gt!==void 0&&(pt[k.__cacheKey].usedTimes--,Gt.usedTimes===0&&E(N)),k.__cacheKey=at,k.__webglTexture=pt[at].texture}return Y}function ht(k,N,Y){return Math.floor(Math.floor(k/Y)/N)}function et(k,N,Y,$){const at=k.updateRanges;if(at.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,N.width,N.height,Y,$,N.data);else{at.sort((_t,It)=>_t.start-It.start);let Gt=0;for(let _t=1;_t<at.length;_t++){const It=at[Gt],Kt=at[_t],Wt=It.start+It.count,Ct=ht(Kt.start,N.width,4),te=ht(It.start,N.width,4);Kt.start<=Wt+1&&Ct===te&&ht(Kt.start+Kt.count-1,N.width,4)===Ct?It.count=Math.max(It.count,Kt.start+Kt.count-It.start):(++Gt,at[Gt]=Kt)}at.length=Gt+1;const Et=r.getParameter(r.UNPACK_ROW_LENGTH),zt=r.getParameter(r.UNPACK_SKIP_PIXELS),kt=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,N.width);for(let _t=0,It=at.length;_t<It;_t++){const Kt=at[_t],Wt=Math.floor(Kt.start/4),Ct=Math.ceil(Kt.count/4),te=Wt%N.width,q=Math.floor(Wt/N.width),Mt=Ct,Tt=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,te),r.pixelStorei(r.UNPACK_SKIP_ROWS,q),e.texSubImage2D(r.TEXTURE_2D,0,te,q,Mt,Tt,Y,$,N.data)}k.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,Et),r.pixelStorei(r.UNPACK_SKIP_PIXELS,zt),r.pixelStorei(r.UNPACK_SKIP_ROWS,kt)}}function X(k,N,Y){let $=r.TEXTURE_2D;(N.isDataArrayTexture||N.isCompressedArrayTexture)&&($=r.TEXTURE_2D_ARRAY),N.isData3DTexture&&($=r.TEXTURE_3D);const pt=ct(k,N),at=N.source;e.bindTexture($,k.__webglTexture,r.TEXTURE0+Y);const Gt=n.get(at);if(at.version!==Gt.__version||pt===!0){e.activeTexture(r.TEXTURE0+Y);const Et=ce.getPrimaries(ce.workingColorSpace),zt=N.colorSpace===fi?null:ce.getPrimaries(N.colorSpace),kt=N.colorSpace===fi||Et===zt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,N.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,N.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let _t=_(N.image,!1,i.maxTextureSize);_t=Xt(N,_t);const It=s.convert(N.format,N.colorSpace),Kt=s.convert(N.type);let Wt=R(N.internalFormat,It,Kt,N.colorSpace,N.isVideoTexture);W($,N);let Ct;const te=N.mipmaps,q=N.isVideoTexture!==!0,Mt=Gt.__version===void 0||pt===!0,Tt=at.dataReady,Ft=L(N,_t);if(N.isDepthTexture)Wt=b(N.format===_r,N.type),Mt&&(q?e.texStorage2D(r.TEXTURE_2D,1,Wt,_t.width,_t.height):e.texImage2D(r.TEXTURE_2D,0,Wt,_t.width,_t.height,0,It,Kt,null));else if(N.isDataTexture)if(te.length>0){q&&Mt&&e.texStorage2D(r.TEXTURE_2D,Ft,Wt,te[0].width,te[0].height);for(let xt=0,ft=te.length;xt<ft;xt++)Ct=te[xt],q?Tt&&e.texSubImage2D(r.TEXTURE_2D,xt,0,0,Ct.width,Ct.height,It,Kt,Ct.data):e.texImage2D(r.TEXTURE_2D,xt,Wt,Ct.width,Ct.height,0,It,Kt,Ct.data);N.generateMipmaps=!1}else q?(Mt&&e.texStorage2D(r.TEXTURE_2D,Ft,Wt,_t.width,_t.height),Tt&&et(N,_t,It,Kt)):e.texImage2D(r.TEXTURE_2D,0,Wt,_t.width,_t.height,0,It,Kt,_t.data);else if(N.isCompressedTexture)if(N.isCompressedArrayTexture){q&&Mt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Ft,Wt,te[0].width,te[0].height,_t.depth);for(let xt=0,ft=te.length;xt<ft;xt++)if(Ct=te[xt],N.format!==Pn)if(It!==null)if(q){if(Tt)if(N.layerUpdates.size>0){const Vt=uu(Ct.width,Ct.height,N.format,N.type);for(const Jt of N.layerUpdates){const ye=Ct.data.subarray(Jt*Vt/Ct.data.BYTES_PER_ELEMENT,(Jt+1)*Vt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,xt,0,0,Jt,Ct.width,Ct.height,1,It,ye)}N.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,xt,0,0,0,Ct.width,Ct.height,_t.depth,It,Ct.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,xt,Wt,Ct.width,Ct.height,_t.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?Tt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,xt,0,0,0,Ct.width,Ct.height,_t.depth,It,Kt,Ct.data):e.texImage3D(r.TEXTURE_2D_ARRAY,xt,Wt,Ct.width,Ct.height,_t.depth,0,It,Kt,Ct.data)}else{q&&Mt&&e.texStorage2D(r.TEXTURE_2D,Ft,Wt,te[0].width,te[0].height);for(let xt=0,ft=te.length;xt<ft;xt++)Ct=te[xt],N.format!==Pn?It!==null?q?Tt&&e.compressedTexSubImage2D(r.TEXTURE_2D,xt,0,0,Ct.width,Ct.height,It,Ct.data):e.compressedTexImage2D(r.TEXTURE_2D,xt,Wt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?Tt&&e.texSubImage2D(r.TEXTURE_2D,xt,0,0,Ct.width,Ct.height,It,Kt,Ct.data):e.texImage2D(r.TEXTURE_2D,xt,Wt,Ct.width,Ct.height,0,It,Kt,Ct.data)}else if(N.isDataArrayTexture)if(q){if(Mt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Ft,Wt,_t.width,_t.height,_t.depth),Tt)if(N.layerUpdates.size>0){const xt=uu(_t.width,_t.height,N.format,N.type);for(const ft of N.layerUpdates){const Vt=_t.data.subarray(ft*xt/_t.data.BYTES_PER_ELEMENT,(ft+1)*xt/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ft,_t.width,_t.height,1,It,Kt,Vt)}N.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,It,Kt,_t.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Wt,_t.width,_t.height,_t.depth,0,It,Kt,_t.data);else if(N.isData3DTexture)q?(Mt&&e.texStorage3D(r.TEXTURE_3D,Ft,Wt,_t.width,_t.height,_t.depth),Tt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,It,Kt,_t.data)):e.texImage3D(r.TEXTURE_3D,0,Wt,_t.width,_t.height,_t.depth,0,It,Kt,_t.data);else if(N.isFramebufferTexture){if(Mt)if(q)e.texStorage2D(r.TEXTURE_2D,Ft,Wt,_t.width,_t.height);else{let xt=_t.width,ft=_t.height;for(let Vt=0;Vt<Ft;Vt++)e.texImage2D(r.TEXTURE_2D,Vt,Wt,xt,ft,0,It,Kt,null),xt>>=1,ft>>=1}}else if(te.length>0){if(q&&Mt){const xt=Ht(te[0]);e.texStorage2D(r.TEXTURE_2D,Ft,Wt,xt.width,xt.height)}for(let xt=0,ft=te.length;xt<ft;xt++)Ct=te[xt],q?Tt&&e.texSubImage2D(r.TEXTURE_2D,xt,0,0,It,Kt,Ct):e.texImage2D(r.TEXTURE_2D,xt,Wt,It,Kt,Ct);N.generateMipmaps=!1}else if(q){if(Mt){const xt=Ht(_t);e.texStorage2D(r.TEXTURE_2D,Ft,Wt,xt.width,xt.height)}Tt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,It,Kt,_t)}else e.texImage2D(r.TEXTURE_2D,0,Wt,It,Kt,_t);m(N)&&p($),Gt.__version=at.version,N.onUpdate&&N.onUpdate(N)}k.__version=N.version}function K(k,N,Y){if(N.image.length!==6)return;const $=ct(k,N),pt=N.source;e.bindTexture(r.TEXTURE_CUBE_MAP,k.__webglTexture,r.TEXTURE0+Y);const at=n.get(pt);if(pt.version!==at.__version||$===!0){e.activeTexture(r.TEXTURE0+Y);const Gt=ce.getPrimaries(ce.workingColorSpace),Et=N.colorSpace===fi?null:ce.getPrimaries(N.colorSpace),zt=N.colorSpace===fi||Gt===Et?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,N.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,N.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);const kt=N.isCompressedTexture||N.image[0].isCompressedTexture,_t=N.image[0]&&N.image[0].isDataTexture,It=[];for(let ft=0;ft<6;ft++)!kt&&!_t?It[ft]=_(N.image[ft],!0,i.maxCubemapSize):It[ft]=_t?N.image[ft].image:N.image[ft],It[ft]=Xt(N,It[ft]);const Kt=It[0],Wt=s.convert(N.format,N.colorSpace),Ct=s.convert(N.type),te=R(N.internalFormat,Wt,Ct,N.colorSpace),q=N.isVideoTexture!==!0,Mt=at.__version===void 0||$===!0,Tt=pt.dataReady;let Ft=L(N,Kt);W(r.TEXTURE_CUBE_MAP,N);let xt;if(kt){q&&Mt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Ft,te,Kt.width,Kt.height);for(let ft=0;ft<6;ft++){xt=It[ft].mipmaps;for(let Vt=0;Vt<xt.length;Vt++){const Jt=xt[Vt];N.format!==Pn?Wt!==null?q?Tt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Vt,0,0,Jt.width,Jt.height,Wt,Jt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Vt,te,Jt.width,Jt.height,0,Jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?Tt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Vt,0,0,Jt.width,Jt.height,Wt,Ct,Jt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Vt,te,Jt.width,Jt.height,0,Wt,Ct,Jt.data)}}}else{if(xt=N.mipmaps,q&&Mt){xt.length>0&&Ft++;const ft=Ht(It[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Ft,te,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(_t){q?Tt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,It[ft].width,It[ft].height,Wt,Ct,It[ft].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,te,It[ft].width,It[ft].height,0,Wt,Ct,It[ft].data);for(let Vt=0;Vt<xt.length;Vt++){const ye=xt[Vt].image[ft].image;q?Tt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Vt+1,0,0,ye.width,ye.height,Wt,Ct,ye.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Vt+1,te,ye.width,ye.height,0,Wt,Ct,ye.data)}}else{q?Tt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Wt,Ct,It[ft]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,te,Wt,Ct,It[ft]);for(let Vt=0;Vt<xt.length;Vt++){const Jt=xt[Vt];q?Tt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Vt+1,0,0,Wt,Ct,Jt.image[ft]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Vt+1,te,Wt,Ct,Jt.image[ft])}}}m(N)&&p(r.TEXTURE_CUBE_MAP),at.__version=pt.version,N.onUpdate&&N.onUpdate(N)}k.__version=N.version}function lt(k,N,Y,$,pt,at){const Gt=s.convert(Y.format,Y.colorSpace),Et=s.convert(Y.type),zt=R(Y.internalFormat,Gt,Et,Y.colorSpace),kt=n.get(N),_t=n.get(Y);if(_t.__renderTarget=N,!kt.__hasExternalTextures){const It=Math.max(1,N.width>>at),Kt=Math.max(1,N.height>>at);pt===r.TEXTURE_3D||pt===r.TEXTURE_2D_ARRAY?e.texImage3D(pt,at,zt,It,Kt,N.depth,0,Gt,Et,null):e.texImage2D(pt,at,zt,It,Kt,0,Gt,Et,null)}e.bindFramebuffer(r.FRAMEBUFFER,k),mt(N)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,$,pt,_t.__webglTexture,0,vt(N)):(pt===r.TEXTURE_2D||pt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,$,pt,_t.__webglTexture,at),e.bindFramebuffer(r.FRAMEBUFFER,null)}function dt(k,N,Y){if(r.bindRenderbuffer(r.RENDERBUFFER,k),N.depthBuffer){const $=N.depthTexture,pt=$&&$.isDepthTexture?$.type:null,at=b(N.stencilBuffer,pt),Gt=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Et=vt(N);mt(N)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Et,at,N.width,N.height):Y?r.renderbufferStorageMultisample(r.RENDERBUFFER,Et,at,N.width,N.height):r.renderbufferStorage(r.RENDERBUFFER,at,N.width,N.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Gt,r.RENDERBUFFER,k)}else{const $=N.textures;for(let pt=0;pt<$.length;pt++){const at=$[pt],Gt=s.convert(at.format,at.colorSpace),Et=s.convert(at.type),zt=R(at.internalFormat,Gt,Et,at.colorSpace),kt=vt(N);Y&&mt(N)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,kt,zt,N.width,N.height):mt(N)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,kt,zt,N.width,N.height):r.renderbufferStorage(r.RENDERBUFFER,zt,N.width,N.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function gt(k,N){if(N&&N.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,k),!(N.depthTexture&&N.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(N.depthTexture);$.__renderTarget=N,(!$.__webglTexture||N.depthTexture.image.width!==N.width||N.depthTexture.image.height!==N.height)&&(N.depthTexture.image.width=N.width,N.depthTexture.image.height=N.height,N.depthTexture.needsUpdate=!0),D(N.depthTexture,0);const pt=$.__webglTexture,at=vt(N);if(N.depthTexture.format===vr)mt(N)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,pt,0,at):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,pt,0);else if(N.depthTexture.format===_r)mt(N)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,pt,0,at):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,pt,0);else throw new Error("Unknown depthTexture format")}function wt(k){const N=n.get(k),Y=k.isWebGLCubeRenderTarget===!0;if(N.__boundDepthTexture!==k.depthTexture){const $=k.depthTexture;if(N.__depthDisposeCallback&&N.__depthDisposeCallback(),$){const pt=()=>{delete N.__boundDepthTexture,delete N.__depthDisposeCallback,$.removeEventListener("dispose",pt)};$.addEventListener("dispose",pt),N.__depthDisposeCallback=pt}N.__boundDepthTexture=$}if(k.depthTexture&&!N.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");const $=k.texture.mipmaps;$&&$.length>0?gt(N.__webglFramebuffer[0],k):gt(N.__webglFramebuffer,k)}else if(Y){N.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(r.FRAMEBUFFER,N.__webglFramebuffer[$]),N.__webglDepthbuffer[$]===void 0)N.__webglDepthbuffer[$]=r.createRenderbuffer(),dt(N.__webglDepthbuffer[$],k,!1);else{const pt=k.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,at=N.__webglDepthbuffer[$];r.bindRenderbuffer(r.RENDERBUFFER,at),r.framebufferRenderbuffer(r.FRAMEBUFFER,pt,r.RENDERBUFFER,at)}}else{const $=k.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(r.FRAMEBUFFER,N.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,N.__webglFramebuffer),N.__webglDepthbuffer===void 0)N.__webglDepthbuffer=r.createRenderbuffer(),dt(N.__webglDepthbuffer,k,!1);else{const pt=k.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,at=N.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,at),r.framebufferRenderbuffer(r.FRAMEBUFFER,pt,r.RENDERBUFFER,at)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Rt(k,N,Y){const $=n.get(k);N!==void 0&&lt($.__webglFramebuffer,k,k.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),Y!==void 0&&wt(k)}function V(k){const N=k.texture,Y=n.get(k),$=n.get(N);k.addEventListener("dispose",S);const pt=k.textures,at=k.isWebGLCubeRenderTarget===!0,Gt=pt.length>1;if(Gt||($.__webglTexture===void 0&&($.__webglTexture=r.createTexture()),$.__version=N.version,o.memory.textures++),at){Y.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(N.mipmaps&&N.mipmaps.length>0){Y.__webglFramebuffer[Et]=[];for(let zt=0;zt<N.mipmaps.length;zt++)Y.__webglFramebuffer[Et][zt]=r.createFramebuffer()}else Y.__webglFramebuffer[Et]=r.createFramebuffer()}else{if(N.mipmaps&&N.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Et=0;Et<N.mipmaps.length;Et++)Y.__webglFramebuffer[Et]=r.createFramebuffer()}else Y.__webglFramebuffer=r.createFramebuffer();if(Gt)for(let Et=0,zt=pt.length;Et<zt;Et++){const kt=n.get(pt[Et]);kt.__webglTexture===void 0&&(kt.__webglTexture=r.createTexture(),o.memory.textures++)}if(k.samples>0&&mt(k)===!1){Y.__webglMultisampledFramebuffer=r.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Et=0;Et<pt.length;Et++){const zt=pt[Et];Y.__webglColorRenderbuffer[Et]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,Y.__webglColorRenderbuffer[Et]);const kt=s.convert(zt.format,zt.colorSpace),_t=s.convert(zt.type),It=R(zt.internalFormat,kt,_t,zt.colorSpace,k.isXRRenderTarget===!0),Kt=vt(k);r.renderbufferStorageMultisample(r.RENDERBUFFER,Kt,It,k.width,k.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Et,r.RENDERBUFFER,Y.__webglColorRenderbuffer[Et])}r.bindRenderbuffer(r.RENDERBUFFER,null),k.depthBuffer&&(Y.__webglDepthRenderbuffer=r.createRenderbuffer(),dt(Y.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(at){e.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture),W(r.TEXTURE_CUBE_MAP,N);for(let Et=0;Et<6;Et++)if(N.mipmaps&&N.mipmaps.length>0)for(let zt=0;zt<N.mipmaps.length;zt++)lt(Y.__webglFramebuffer[Et][zt],k,N,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,zt);else lt(Y.__webglFramebuffer[Et],k,N,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);m(N)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Gt){for(let Et=0,zt=pt.length;Et<zt;Et++){const kt=pt[Et],_t=n.get(kt);let It=r.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(It=k.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(It,_t.__webglTexture),W(It,kt),lt(Y.__webglFramebuffer,k,kt,r.COLOR_ATTACHMENT0+Et,It,0),m(kt)&&p(It)}e.unbindTexture()}else{let Et=r.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(Et=k.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Et,$.__webglTexture),W(Et,N),N.mipmaps&&N.mipmaps.length>0)for(let zt=0;zt<N.mipmaps.length;zt++)lt(Y.__webglFramebuffer[zt],k,N,r.COLOR_ATTACHMENT0,Et,zt);else lt(Y.__webglFramebuffer,k,N,r.COLOR_ATTACHMENT0,Et,0);m(N)&&p(Et),e.unbindTexture()}k.depthBuffer&&wt(k)}function ot(k){const N=k.textures;for(let Y=0,$=N.length;Y<$;Y++){const pt=N[Y];if(m(pt)){const at=M(k),Gt=n.get(pt).__webglTexture;e.bindTexture(at,Gt),p(at),e.unbindTexture()}}}const J=[],nt=[];function it(k){if(k.samples>0){if(mt(k)===!1){const N=k.textures,Y=k.width,$=k.height;let pt=r.COLOR_BUFFER_BIT;const at=k.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Gt=n.get(k),Et=N.length>1;if(Et)for(let kt=0;kt<N.length;kt++)e.bindFramebuffer(r.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+kt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Gt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+kt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer);const zt=k.texture.mipmaps;zt&&zt.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let kt=0;kt<N.length;kt++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(pt|=r.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(pt|=r.STENCIL_BUFFER_BIT)),Et){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Gt.__webglColorRenderbuffer[kt]);const _t=n.get(N[kt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,_t,0)}r.blitFramebuffer(0,0,Y,$,0,0,Y,$,pt,r.NEAREST),l===!0&&(J.length=0,nt.length=0,J.push(r.COLOR_ATTACHMENT0+kt),k.depthBuffer&&k.resolveDepthBuffer===!1&&(J.push(at),nt.push(at),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,nt)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,J))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Et)for(let kt=0;kt<N.length;kt++){e.bindFramebuffer(r.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+kt,r.RENDERBUFFER,Gt.__webglColorRenderbuffer[kt]);const _t=n.get(N[kt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Gt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+kt,r.TEXTURE_2D,_t,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&l){const N=k.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[N])}}}function vt(k){return Math.min(i.maxSamples,k.samples)}function mt(k){const N=n.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&N.__useRenderToTexture!==!1}function St(k){const N=o.render.frame;u.get(k)!==N&&(u.set(k,N),k.update())}function Xt(k,N){const Y=k.colorSpace,$=k.format,pt=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||Y!==ks&&Y!==fi&&(ce.getTransfer(Y)===ve?($!==Pn||pt!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),N}function Ht(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=U,this.setTexture2D=D,this.setTexture2DArray=x,this.setTexture3D=g,this.setTextureCube=y,this.rebindTextures=Rt,this.setupRenderTarget=V,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=mt}function bv(r,t){function e(n,i=fi){let s;const o=ce.getTransfer(i);if(n===Dn)return r.UNSIGNED_BYTE;if(n===Fl)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Ol)return r.UNSIGNED_SHORT_5_5_5_1;if(n===dh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===ph)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===hh)return r.BYTE;if(n===fh)return r.SHORT;if(n===mr)return r.UNSIGNED_SHORT;if(n===Ul)return r.INT;if(n===is)return r.UNSIGNED_INT;if(n===Gn)return r.FLOAT;if(n===Ws)return r.HALF_FLOAT;if(n===mh)return r.ALPHA;if(n===gh)return r.RGB;if(n===Pn)return r.RGBA;if(n===vr)return r.DEPTH_COMPONENT;if(n===_r)return r.DEPTH_STENCIL;if(n===Bl)return r.RED;if(n===zl)return r.RED_INTEGER;if(n===vh)return r.RG;if(n===kl)return r.RG_INTEGER;if(n===Vl)return r.RGBA_INTEGER;if(n===go||n===vo||n===_o||n===xo)if(o===ve)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===go)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_o)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===go)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_o)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ka||n===$a||n===Ja||n===Qa)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ka)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$a)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ja)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tl||n===el||n===nl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===tl||n===el)return o===ve?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===nl)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===ul||n===hl||n===fl||n===dl||n===pl||n===ml||n===gl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===il)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sl)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rl)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ol)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===al)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ll)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cl)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ul)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hl)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fl)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dl)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pl)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ml)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gl)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vl||n===_l||n===xl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===vl)return o===ve?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_l)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yl||n===Ml||n===Sl||n===bl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===yl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ml)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const Ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wv=`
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

}`;class Tv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Ih(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Nn({vertexShader:Ev,fragmentShader:wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new en(new Zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Av extends Xs{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,v=null;const _=typeof XRWebGLBinding<"u",m=new Tv,p={},M=e.getContextAttributes();let R=null,b=null;const L=[],T=[],S=new bt;let A=null;const E=new an;E.viewport=new fe;const w=new an;w.viewport=new fe;const I=[E,w],U=new jp;let P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let K=L[X];return K===void 0&&(K=new ga,L[X]=K),K.getTargetRaySpace()},this.getControllerGrip=function(X){let K=L[X];return K===void 0&&(K=new ga,L[X]=K),K.getGripSpace()},this.getHand=function(X){let K=L[X];return K===void 0&&(K=new ga,L[X]=K),K.getHandSpace()};function D(X){const K=T.indexOf(X.inputSource);if(K===-1)return;const lt=L[K];lt!==void 0&&(lt.update(X.inputSource,X.frame,c||o),lt.dispatchEvent({type:X.type,data:X.inputSource}))}function x(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",x),i.removeEventListener("inputsourceschange",g);for(let X=0;X<L.length;X++){const K=T[X];K!==null&&(T[X]=null,L[X].disconnect(K))}P=null,O=null,m.reset();for(const X in p)delete p[X];t.setRenderTarget(R),d=null,f=null,h=null,i=null,b=null,et.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(i,e)),h},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(R=t.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",x),i.addEventListener("inputsourceschange",g),M.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(S),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,dt=null,gt=null;M.depth&&(gt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=M.stencil?_r:vr,dt=M.stencil?gr:is);const wt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(wt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Ii(f.textureWidth,f.textureHeight,{format:Pn,type:Dn,depthTexture:new Lh(f.textureWidth,f.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const lt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,lt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Ii(d.framebufferWidth,d.framebufferHeight,{format:Pn,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),et.setContext(i),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function g(X){for(let K=0;K<X.removed.length;K++){const lt=X.removed[K],dt=T.indexOf(lt);dt>=0&&(T[dt]=null,L[dt].disconnect(lt))}for(let K=0;K<X.added.length;K++){const lt=X.added[K];let dt=T.indexOf(lt);if(dt===-1){for(let wt=0;wt<L.length;wt++)if(wt>=T.length){T.push(lt),dt=wt;break}else if(T[wt]===null){T[wt]=lt,dt=wt;break}if(dt===-1)break}const gt=L[dt];gt&&gt.connect(lt)}}const y=new G,C=new G;function B(X,K,lt){y.setFromMatrixPosition(K.matrixWorld),C.setFromMatrixPosition(lt.matrixWorld);const dt=y.distanceTo(C),gt=K.projectionMatrix.elements,wt=lt.projectionMatrix.elements,Rt=gt[14]/(gt[10]-1),V=gt[14]/(gt[10]+1),ot=(gt[9]+1)/gt[5],J=(gt[9]-1)/gt[5],nt=(gt[8]-1)/gt[0],it=(wt[8]+1)/wt[0],vt=Rt*nt,mt=Rt*it,St=dt/(-nt+it),Xt=St*-nt;if(K.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Xt),X.translateZ(St),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),gt[10]===-1)X.projectionMatrix.copy(K.projectionMatrix),X.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const Ht=Rt+St,k=V+St,N=vt-Xt,Y=mt+(dt-Xt),$=ot*V/k*Ht,pt=J*V/k*Ht;X.projectionMatrix.makePerspective(N,Y,$,pt,Ht,k),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function H(X,K){K===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(K.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let K=X.near,lt=X.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(lt=m.depthFar)),U.near=w.near=E.near=K,U.far=w.far=E.far=lt,(P!==U.near||O!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),P=U.near,O=U.far),U.layers.mask=X.layers.mask|6,E.layers.mask=U.layers.mask&3,w.layers.mask=U.layers.mask&5;const dt=X.parent,gt=U.cameras;H(U,dt);for(let wt=0;wt<gt.length;wt++)H(gt[wt],dt);gt.length===2?B(U,E,w):U.projectionMatrix.copy(E.projectionMatrix),W(X,U,dt)};function W(X,K,lt){lt===null?X.matrix.copy(K.matrixWorld):(X.matrix.copy(lt.matrixWorld),X.matrix.invert(),X.matrix.multiply(K.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(K.projectionMatrix),X.projectionMatrixInverse.copy(K.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=xr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(X){return p[X]};let ct=null;function ht(X,K){if(u=K.getViewerPose(c||o),v=K,u!==null){const lt=u.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let dt=!1;lt.length!==U.cameras.length&&(U.cameras.length=0,dt=!0);for(let V=0;V<lt.length;V++){const ot=lt[V];let J=null;if(d!==null)J=d.getViewport(ot);else{const it=h.getViewSubImage(f,ot);J=it.viewport,V===0&&(t.setRenderTargetTextures(b,it.colorTexture,it.depthStencilTexture),t.setRenderTarget(b))}let nt=I[V];nt===void 0&&(nt=new an,nt.layers.enable(V),nt.viewport=new fe,I[V]=nt),nt.matrix.fromArray(ot.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ot.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(J.x,J.y,J.width,J.height),V===0&&(U.matrix.copy(nt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),dt===!0&&U.cameras.push(nt)}const gt=i.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const V=h.getDepthInformation(lt[0]);V&&V.isValid&&V.texture&&m.init(V,i.renderState)}if(gt&&gt.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let V=0;V<lt.length;V++){const ot=lt[V].camera;if(ot){let J=p[ot];J||(J=new Ih,p[ot]=J);const nt=h.getCameraImage(ot);J.sourceTexture=nt}}}}for(let lt=0;lt<L.length;lt++){const dt=T[lt],gt=L[lt];dt!==null&&gt!==void 0&&gt.update(dt,K,c||o)}ct&&ct(X,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),v=null}const et=new Wh;et.setAnimationLoop(ht),this.setAnimationLoop=function(X){ct=X},this.dispose=function(){}}}const Gi=new jn,Rv=new me;function Cv(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ah(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,M,R,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,b)):p.isMeshMatcapMaterial?(s(m,p),v(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,R):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),R=M.envMap,b=M.envMapRotation;R&&(m.envMap.value=R,Gi.copy(b),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),m.envMapRotation.value.setFromMatrix4(Rv.makeRotationFromEuler(Gi)),m.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,R){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=R*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Pv(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,R){const b=R.program;n.uniformBlockBinding(M,b)}function c(M,R){let b=i[M.id];b===void 0&&(v(M),b=u(M),i[M.id]=b,M.addEventListener("dispose",m));const L=R.program;n.updateUBOMapping(M,L);const T=t.render.frame;s[M.id]!==T&&(f(M),s[M.id]=T)}function u(M){const R=h();M.__bindingPointIndex=R;const b=r.createBuffer(),L=M.__size,T=M.usage;return r.bindBuffer(r.UNIFORM_BUFFER,b),r.bufferData(r.UNIFORM_BUFFER,L,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,R,b),b}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const R=i[M.id],b=M.uniforms,L=M.__cache;r.bindBuffer(r.UNIFORM_BUFFER,R);for(let T=0,S=b.length;T<S;T++){const A=Array.isArray(b[T])?b[T]:[b[T]];for(let E=0,w=A.length;E<w;E++){const I=A[E];if(d(I,T,E,L)===!0){const U=I.__offset,P=Array.isArray(I.value)?I.value:[I.value];let O=0;for(let D=0;D<P.length;D++){const x=P[D],g=_(x);typeof x=="number"||typeof x=="boolean"?(I.__data[0]=x,r.bufferSubData(r.UNIFORM_BUFFER,U+O,I.__data)):x.isMatrix3?(I.__data[0]=x.elements[0],I.__data[1]=x.elements[1],I.__data[2]=x.elements[2],I.__data[3]=0,I.__data[4]=x.elements[3],I.__data[5]=x.elements[4],I.__data[6]=x.elements[5],I.__data[7]=0,I.__data[8]=x.elements[6],I.__data[9]=x.elements[7],I.__data[10]=x.elements[8],I.__data[11]=0):(x.toArray(I.__data,O),O+=g.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,U,I.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(M,R,b,L){const T=M.value,S=R+"_"+b;if(L[S]===void 0)return typeof T=="number"||typeof T=="boolean"?L[S]=T:L[S]=T.clone(),!0;{const A=L[S];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return L[S]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function v(M){const R=M.uniforms;let b=0;const L=16;for(let S=0,A=R.length;S<A;S++){const E=Array.isArray(R[S])?R[S]:[R[S]];for(let w=0,I=E.length;w<I;w++){const U=E[w],P=Array.isArray(U.value)?U.value:[U.value];for(let O=0,D=P.length;O<D;O++){const x=P[O],g=_(x),y=b%L,C=y%g.boundary,B=y+C;b+=C,B!==0&&L-B<g.storage&&(b+=L-B),U.__data=new Float32Array(g.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=b,b+=g.storage}}}const T=b%L;return T>0&&(b+=L-T),M.__size=b,M.__cache={},this}function _(M){const R={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(R.boundary=4,R.storage=4):M.isVector2?(R.boundary=8,R.storage=8):M.isVector3||M.isColor?(R.boundary=16,R.storage=12):M.isVector4?(R.boundary=16,R.storage=16):M.isMatrix3?(R.boundary=48,R.storage=48):M.isMatrix4?(R.boundary=64,R.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),R}function m(M){const R=M.target;R.removeEventListener("dispose",m);const b=o.indexOf(R.__bindingPointIndex);o.splice(b,1),r.deleteBuffer(i[R.id]),delete i[R.id],delete s[R.id]}function p(){for(const M in i)r.deleteBuffer(i[M]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}class Lv{constructor(t={}){const{canvas:e=Ld(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const v=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const M=[],R=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let L=!1;this._outputColorSpace=pn;let T=0,S=0,A=null,E=-1,w=null;const I=new fe,U=new fe;let P=null;const O=new Qt(0);let D=0,x=e.width,g=e.height,y=1,C=null,B=null;const H=new fe(0,0,x,g),W=new fe(0,0,x,g);let ct=!1;const ht=new ql;let et=!1,X=!1;const K=new me,lt=new G,dt=new fe,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let wt=!1;function Rt(){return A===null?y:1}let V=n;function ot(z,j){return e.getContext(z,j)}try{const z={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Dl}`),e.addEventListener("webglcontextlost",Tt,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",xt,!1),V===null){const j="webgl2";if(V=ot(j,z),V===null)throw ot(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}let J,nt,it,vt,mt,St,Xt,Ht,k,N,Y,$,pt,at,Gt,Et,zt,kt,_t,It,Kt,Wt,Ct,te;function q(){J=new V1(V),J.init(),Wt=new bv(V,J),nt=new N1(V,J,t,Wt),it=new Mv(V,J),nt.reversedDepthBuffer&&f&&it.buffers.depth.setReversed(!0),vt=new W1(V),mt=new lv,St=new Sv(V,J,it,mt,nt,Wt,vt),Xt=new F1(b),Ht=new k1(b),k=new Kp(V),Ct=new I1(V,k),N=new H1(V,k,vt,Ct),Y=new q1(V,N,k,vt),_t=new X1(V,nt,St),Et=new U1(mt),$=new av(b,Xt,Ht,J,nt,Ct,Et),pt=new Cv(b,mt),at=new uv,Gt=new gv(J),kt=new L1(b,Xt,Ht,it,Y,d,l),zt=new xv(b,Y,nt),te=new Pv(V,vt,nt,it),It=new D1(V,J,vt),Kt=new G1(V,J,vt),vt.programs=$.programs,b.capabilities=nt,b.extensions=J,b.properties=mt,b.renderLists=at,b.shadowMap=zt,b.state=it,b.info=vt}q();const Mt=new Av(b,V);this.xr=Mt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const z=J.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){const z=J.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return y},this.setPixelRatio=function(z){z!==void 0&&(y=z,this.setSize(x,g,!1))},this.getSize=function(z){return z.set(x,g)},this.setSize=function(z,j,Q=!0){if(Mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}x=z,g=j,e.width=Math.floor(z*y),e.height=Math.floor(j*y),Q===!0&&(e.style.width=z+"px",e.style.height=j+"px"),this.setViewport(0,0,z,j)},this.getDrawingBufferSize=function(z){return z.set(x*y,g*y).floor()},this.setDrawingBufferSize=function(z,j,Q){x=z,g=j,y=Q,e.width=Math.floor(z*Q),e.height=Math.floor(j*Q),this.setViewport(0,0,z,j)},this.getCurrentViewport=function(z){return z.copy(I)},this.getViewport=function(z){return z.copy(H)},this.setViewport=function(z,j,Q,tt){z.isVector4?H.set(z.x,z.y,z.z,z.w):H.set(z,j,Q,tt),it.viewport(I.copy(H).multiplyScalar(y).round())},this.getScissor=function(z){return z.copy(W)},this.setScissor=function(z,j,Q,tt){z.isVector4?W.set(z.x,z.y,z.z,z.w):W.set(z,j,Q,tt),it.scissor(U.copy(W).multiplyScalar(y).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(z){it.setScissorTest(ct=z)},this.setOpaqueSort=function(z){C=z},this.setTransparentSort=function(z){B=z},this.getClearColor=function(z){return z.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(z=!0,j=!0,Q=!0){let tt=0;if(z){let Z=!1;if(A!==null){const yt=A.texture.format;Z=yt===Vl||yt===kl||yt===zl}if(Z){const yt=A.texture.type,Lt=yt===Dn||yt===is||yt===mr||yt===gr||yt===Fl||yt===Ol,Bt=kt.getClearColor(),Dt=kt.getClearAlpha(),Zt=Bt.r,$t=Bt.g,Yt=Bt.b;Lt?(v[0]=Zt,v[1]=$t,v[2]=Yt,v[3]=Dt,V.clearBufferuiv(V.COLOR,0,v)):(_[0]=Zt,_[1]=$t,_[2]=Yt,_[3]=Dt,V.clearBufferiv(V.COLOR,0,_))}else tt|=V.COLOR_BUFFER_BIT}j&&(tt|=V.DEPTH_BUFFER_BIT),Q&&(tt|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),kt.dispose(),at.dispose(),Gt.dispose(),mt.dispose(),Xt.dispose(),Ht.dispose(),Y.dispose(),Ct.dispose(),te.dispose(),$.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",Fn),Mt.removeEventListener("sessionend",Sc),Fi.stop()};function Tt(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Ft(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const z=vt.autoReset,j=zt.enabled,Q=zt.autoUpdate,tt=zt.needsUpdate,Z=zt.type;q(),vt.autoReset=z,zt.enabled=j,zt.autoUpdate=Q,zt.needsUpdate=tt,zt.type=Z}function xt(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function ft(z){const j=z.target;j.removeEventListener("dispose",ft),Vt(j)}function Vt(z){Jt(z),mt.remove(z)}function Jt(z){const j=mt.get(z).programs;j!==void 0&&(j.forEach(function(Q){$.releaseProgram(Q)}),z.isShaderMaterial&&$.releaseShaderCache(z))}this.renderBufferDirect=function(z,j,Q,tt,Z,yt){j===null&&(j=gt);const Lt=Z.isMesh&&Z.matrixWorld.determinant()<0,Bt=Sf(z,j,Q,tt,Z);it.setMaterial(tt,Lt);let Dt=Q.index,Zt=1;if(tt.wireframe===!0){if(Dt=N.getWireframeAttribute(Q),Dt===void 0)return;Zt=2}const $t=Q.drawRange,Yt=Q.attributes.position;let re=$t.start*Zt,ge=($t.start+$t.count)*Zt;yt!==null&&(re=Math.max(re,yt.start*Zt),ge=Math.min(ge,(yt.start+yt.count)*Zt)),Dt!==null?(re=Math.max(re,0),ge=Math.min(ge,Dt.count)):Yt!=null&&(re=Math.max(re,0),ge=Math.min(ge,Yt.count));const Re=ge-re;if(Re<0||Re===1/0)return;Ct.setup(Z,tt,Bt,Q,Dt);let Me,xe=It;if(Dt!==null&&(Me=k.get(Dt),xe=Kt,xe.setIndex(Me)),Z.isMesh)tt.wireframe===!0?(it.setLineWidth(tt.wireframeLinewidth*Rt()),xe.setMode(V.LINES)):xe.setMode(V.TRIANGLES);else if(Z.isLine){let jt=tt.linewidth;jt===void 0&&(jt=1),it.setLineWidth(jt*Rt()),Z.isLineSegments?xe.setMode(V.LINES):Z.isLineLoop?xe.setMode(V.LINE_LOOP):xe.setMode(V.LINE_STRIP)}else Z.isPoints?xe.setMode(V.POINTS):Z.isSprite&&xe.setMode(V.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)yr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))xe.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const jt=Z._multiDrawStarts,Ee=Z._multiDrawCounts,ae=Z._multiDrawCount,cn=Dt?k.get(Dt).bytesPerElement:1,ls=mt.get(tt).currentProgram.getUniforms();for(let un=0;un<ae;un++)ls.setValue(V,"_gl_DrawID",un),xe.render(jt[un]/cn,Ee[un])}else if(Z.isInstancedMesh)xe.renderInstances(re,Re,Z.count);else if(Q.isInstancedBufferGeometry){const jt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ee=Math.min(Q.instanceCount,jt);xe.renderInstances(re,Re,Ee)}else xe.render(re,Re)};function ye(z,j,Q){z.transparent===!0&&z.side===We&&z.forceSinglePass===!1?(z.side=nn,z.needsUpdate=!0,Or(z,j,Q),z.side=Li,z.needsUpdate=!0,Or(z,j,Q),z.side=We):Or(z,j,Q)}this.compile=function(z,j,Q=null){Q===null&&(Q=z),p=Gt.get(Q),p.init(j),R.push(p),Q.traverseVisible(function(Z){Z.isLight&&Z.layers.test(j.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),z!==Q&&z.traverseVisible(function(Z){Z.isLight&&Z.layers.test(j.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights();const tt=new Set;return z.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const yt=Z.material;if(yt)if(Array.isArray(yt))for(let Lt=0;Lt<yt.length;Lt++){const Bt=yt[Lt];ye(Bt,Q,Z),tt.add(Bt)}else ye(yt,Q,Z),tt.add(yt)}),p=R.pop(),tt},this.compileAsync=function(z,j,Q=null){const tt=this.compile(z,j,Q);return new Promise(Z=>{function yt(){if(tt.forEach(function(Lt){mt.get(Lt).currentProgram.isReady()&&tt.delete(Lt)}),tt.size===0){Z(z);return}setTimeout(yt,10)}J.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let he=null;function Jn(z){he&&he(z)}function Fn(){Fi.stop()}function Sc(){Fi.start()}const Fi=new Wh;Fi.setAnimationLoop(Jn),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(z){he=z,Mt.setAnimationLoop(z),z===null?Fi.stop():Fi.start()},Mt.addEventListener("sessionstart",Fn),Mt.addEventListener("sessionend",Sc),this.render=function(z,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(j),j=Mt.getCamera()),z.isScene===!0&&z.onBeforeRender(b,z,j,A),p=Gt.get(z,R.length),p.init(j),R.push(p),K.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),ht.setFromProjectionMatrix(K,Wn,j.reversedDepth),X=this.localClippingEnabled,et=Et.init(this.clippingPlanes,X),m=at.get(z,M.length),m.init(),M.push(m),Mt.enabled===!0&&Mt.isPresenting===!0){const yt=b.xr.getDepthSensingMesh();yt!==null&&Yo(yt,j,-1/0,b.sortObjects)}Yo(z,j,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(C,B),wt=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,wt&&kt.addToRenderList(m,z),this.info.render.frame++,et===!0&&Et.beginShadows();const Q=p.state.shadowsArray;zt.render(Q,z,j),et===!0&&Et.endShadows(),this.info.autoReset===!0&&this.info.reset();const tt=m.opaque,Z=m.transmissive;if(p.setupLights(),j.isArrayCamera){const yt=j.cameras;if(Z.length>0)for(let Lt=0,Bt=yt.length;Lt<Bt;Lt++){const Dt=yt[Lt];Ec(tt,Z,z,Dt)}wt&&kt.render(z);for(let Lt=0,Bt=yt.length;Lt<Bt;Lt++){const Dt=yt[Lt];bc(m,z,Dt,Dt.viewport)}}else Z.length>0&&Ec(tt,Z,z,j),wt&&kt.render(z),bc(m,z,j);A!==null&&S===0&&(St.updateMultisampleRenderTarget(A),St.updateRenderTargetMipmap(A)),z.isScene===!0&&z.onAfterRender(b,z,j),Ct.resetDefaultState(),E=-1,w=null,R.pop(),R.length>0?(p=R[R.length-1],et===!0&&Et.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Yo(z,j,Q,tt){if(z.visible===!1)return;if(z.layers.test(j.layers)){if(z.isGroup)Q=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(j);else if(z.isLight)p.pushLight(z),z.castShadow&&p.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||ht.intersectsSprite(z)){tt&&dt.setFromMatrixPosition(z.matrixWorld).applyMatrix4(K);const Lt=Y.update(z),Bt=z.material;Bt.visible&&m.push(z,Lt,Bt,Q,dt.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||ht.intersectsObject(z))){const Lt=Y.update(z),Bt=z.material;if(tt&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),dt.copy(z.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),dt.copy(Lt.boundingSphere.center)),dt.applyMatrix4(z.matrixWorld).applyMatrix4(K)),Array.isArray(Bt)){const Dt=Lt.groups;for(let Zt=0,$t=Dt.length;Zt<$t;Zt++){const Yt=Dt[Zt],re=Bt[Yt.materialIndex];re&&re.visible&&m.push(z,Lt,re,Q,dt.z,Yt)}}else Bt.visible&&m.push(z,Lt,Bt,Q,dt.z,null)}}const yt=z.children;for(let Lt=0,Bt=yt.length;Lt<Bt;Lt++)Yo(yt[Lt],j,Q,tt)}function bc(z,j,Q,tt){const Z=z.opaque,yt=z.transmissive,Lt=z.transparent;p.setupLightsView(Q),et===!0&&Et.setGlobalState(b.clippingPlanes,Q),tt&&it.viewport(I.copy(tt)),Z.length>0&&Fr(Z,j,Q),yt.length>0&&Fr(yt,j,Q),Lt.length>0&&Fr(Lt,j,Q),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function Ec(z,j,Q,tt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[tt.id]===void 0&&(p.state.transmissionRenderTarget[tt.id]=new Ii(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?Ws:Dn,minFilter:Ki,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));const yt=p.state.transmissionRenderTarget[tt.id],Lt=tt.viewport||I;yt.setSize(Lt.z*b.transmissionResolutionScale,Lt.w*b.transmissionResolutionScale);const Bt=b.getRenderTarget(),Dt=b.getActiveCubeFace(),Zt=b.getActiveMipmapLevel();b.setRenderTarget(yt),b.getClearColor(O),D=b.getClearAlpha(),D<1&&b.setClearColor(16777215,.5),b.clear(),wt&&kt.render(Q);const $t=b.toneMapping;b.toneMapping=Ci;const Yt=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),p.setupLightsView(tt),et===!0&&Et.setGlobalState(b.clippingPlanes,tt),Fr(z,Q,tt),St.updateMultisampleRenderTarget(yt),St.updateRenderTargetMipmap(yt),J.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let ge=0,Re=j.length;ge<Re;ge++){const Me=j[ge],xe=Me.object,jt=Me.geometry,Ee=Me.material,ae=Me.group;if(Ee.side===We&&xe.layers.test(tt.layers)){const cn=Ee.side;Ee.side=nn,Ee.needsUpdate=!0,wc(xe,Q,tt,jt,Ee,ae),Ee.side=cn,Ee.needsUpdate=!0,re=!0}}re===!0&&(St.updateMultisampleRenderTarget(yt),St.updateRenderTargetMipmap(yt))}b.setRenderTarget(Bt,Dt,Zt),b.setClearColor(O,D),Yt!==void 0&&(tt.viewport=Yt),b.toneMapping=$t}function Fr(z,j,Q){const tt=j.isScene===!0?j.overrideMaterial:null;for(let Z=0,yt=z.length;Z<yt;Z++){const Lt=z[Z],Bt=Lt.object,Dt=Lt.geometry,Zt=Lt.group;let $t=Lt.material;$t.allowOverride===!0&&tt!==null&&($t=tt),Bt.layers.test(Q.layers)&&wc(Bt,j,Q,Dt,$t,Zt)}}function wc(z,j,Q,tt,Z,yt){z.onBeforeRender(b,j,Q,tt,Z,yt),z.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),Z.onBeforeRender(b,j,Q,tt,z,yt),Z.transparent===!0&&Z.side===We&&Z.forceSinglePass===!1?(Z.side=nn,Z.needsUpdate=!0,b.renderBufferDirect(Q,j,tt,Z,z,yt),Z.side=Li,Z.needsUpdate=!0,b.renderBufferDirect(Q,j,tt,Z,z,yt),Z.side=We):b.renderBufferDirect(Q,j,tt,Z,z,yt),z.onAfterRender(b,j,Q,tt,Z,yt)}function Or(z,j,Q){j.isScene!==!0&&(j=gt);const tt=mt.get(z),Z=p.state.lights,yt=p.state.shadowsArray,Lt=Z.state.version,Bt=$.getParameters(z,Z.state,yt,j,Q),Dt=$.getProgramCacheKey(Bt);let Zt=tt.programs;tt.environment=z.isMeshStandardMaterial?j.environment:null,tt.fog=j.fog,tt.envMap=(z.isMeshStandardMaterial?Ht:Xt).get(z.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&z.envMap===null?j.environmentRotation:z.envMapRotation,Zt===void 0&&(z.addEventListener("dispose",ft),Zt=new Map,tt.programs=Zt);let $t=Zt.get(Dt);if($t!==void 0){if(tt.currentProgram===$t&&tt.lightsStateVersion===Lt)return Ac(z,Bt),$t}else Bt.uniforms=$.getUniforms(z),z.onBeforeCompile(Bt,b),$t=$.acquireProgram(Bt,Dt),Zt.set(Dt,$t),tt.uniforms=Bt.uniforms;const Yt=tt.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(Yt.clippingPlanes=Et.uniform),Ac(z,Bt),tt.needsLights=Ef(z),tt.lightsStateVersion=Lt,tt.needsLights&&(Yt.ambientLightColor.value=Z.state.ambient,Yt.lightProbe.value=Z.state.probe,Yt.directionalLights.value=Z.state.directional,Yt.directionalLightShadows.value=Z.state.directionalShadow,Yt.spotLights.value=Z.state.spot,Yt.spotLightShadows.value=Z.state.spotShadow,Yt.rectAreaLights.value=Z.state.rectArea,Yt.ltc_1.value=Z.state.rectAreaLTC1,Yt.ltc_2.value=Z.state.rectAreaLTC2,Yt.pointLights.value=Z.state.point,Yt.pointLightShadows.value=Z.state.pointShadow,Yt.hemisphereLights.value=Z.state.hemi,Yt.directionalShadowMap.value=Z.state.directionalShadowMap,Yt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Yt.spotShadowMap.value=Z.state.spotShadowMap,Yt.spotLightMatrix.value=Z.state.spotLightMatrix,Yt.spotLightMap.value=Z.state.spotLightMap,Yt.pointShadowMap.value=Z.state.pointShadowMap,Yt.pointShadowMatrix.value=Z.state.pointShadowMatrix),tt.currentProgram=$t,tt.uniformsList=null,$t}function Tc(z){if(z.uniformsList===null){const j=z.currentProgram.getUniforms();z.uniformsList=yo.seqWithValue(j.seq,z.uniforms)}return z.uniformsList}function Ac(z,j){const Q=mt.get(z);Q.outputColorSpace=j.outputColorSpace,Q.batching=j.batching,Q.batchingColor=j.batchingColor,Q.instancing=j.instancing,Q.instancingColor=j.instancingColor,Q.instancingMorph=j.instancingMorph,Q.skinning=j.skinning,Q.morphTargets=j.morphTargets,Q.morphNormals=j.morphNormals,Q.morphColors=j.morphColors,Q.morphTargetsCount=j.morphTargetsCount,Q.numClippingPlanes=j.numClippingPlanes,Q.numIntersection=j.numClipIntersection,Q.vertexAlphas=j.vertexAlphas,Q.vertexTangents=j.vertexTangents,Q.toneMapping=j.toneMapping}function Sf(z,j,Q,tt,Z){j.isScene!==!0&&(j=gt),St.resetTextureUnits();const yt=j.fog,Lt=tt.isMeshStandardMaterial?j.environment:null,Bt=A===null?b.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ks,Dt=(tt.isMeshStandardMaterial?Ht:Xt).get(tt.envMap||Lt),Zt=tt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,$t=!!Q.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Yt=!!Q.morphAttributes.position,re=!!Q.morphAttributes.normal,ge=!!Q.morphAttributes.color;let Re=Ci;tt.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Re=b.toneMapping);const Me=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,xe=Me!==void 0?Me.length:0,jt=mt.get(tt),Ee=p.state.lights;if(et===!0&&(X===!0||z!==w)){const Je=z===w&&tt.id===E;Et.setState(tt,z,Je)}let ae=!1;tt.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==Ee.state.version||jt.outputColorSpace!==Bt||Z.isBatchedMesh&&jt.batching===!1||!Z.isBatchedMesh&&jt.batching===!0||Z.isBatchedMesh&&jt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&jt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&jt.instancing===!1||!Z.isInstancedMesh&&jt.instancing===!0||Z.isSkinnedMesh&&jt.skinning===!1||!Z.isSkinnedMesh&&jt.skinning===!0||Z.isInstancedMesh&&jt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&jt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&jt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&jt.instancingMorph===!1&&Z.morphTexture!==null||jt.envMap!==Dt||tt.fog===!0&&jt.fog!==yt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==Et.numPlanes||jt.numIntersection!==Et.numIntersection)||jt.vertexAlphas!==Zt||jt.vertexTangents!==$t||jt.morphTargets!==Yt||jt.morphNormals!==re||jt.morphColors!==ge||jt.toneMapping!==Re||jt.morphTargetsCount!==xe)&&(ae=!0):(ae=!0,jt.__version=tt.version);let cn=jt.currentProgram;ae===!0&&(cn=Or(tt,j,Z));let ls=!1,un=!1,js=!1;const we=cn.getUniforms(),_n=jt.uniforms;if(it.useProgram(cn.program)&&(ls=!0,un=!0,js=!0),tt.id!==E&&(E=tt.id,un=!0),ls||w!==z){it.buffers.depth.getReversed()&&z.reversedDepth!==!0&&(z._reversedDepth=!0,z.updateProjectionMatrix()),we.setValue(V,"projectionMatrix",z.projectionMatrix),we.setValue(V,"viewMatrix",z.matrixWorldInverse);const rn=we.map.cameraPosition;rn!==void 0&&rn.setValue(V,lt.setFromMatrixPosition(z.matrixWorld)),nt.logarithmicDepthBuffer&&we.setValue(V,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&we.setValue(V,"isOrthographic",z.isOrthographicCamera===!0),w!==z&&(w=z,un=!0,js=!0)}if(Z.isSkinnedMesh){we.setOptional(V,Z,"bindMatrix"),we.setOptional(V,Z,"bindMatrixInverse");const Je=Z.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),we.setValue(V,"boneTexture",Je.boneTexture,St))}Z.isBatchedMesh&&(we.setOptional(V,Z,"batchingTexture"),we.setValue(V,"batchingTexture",Z._matricesTexture,St),we.setOptional(V,Z,"batchingIdTexture"),we.setValue(V,"batchingIdTexture",Z._indirectTexture,St),we.setOptional(V,Z,"batchingColorTexture"),Z._colorsTexture!==null&&we.setValue(V,"batchingColorTexture",Z._colorsTexture,St));const xn=Q.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&_t.update(Z,Q,cn),(un||jt.receiveShadow!==Z.receiveShadow)&&(jt.receiveShadow=Z.receiveShadow,we.setValue(V,"receiveShadow",Z.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(_n.envMap.value=Dt,_n.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&j.environment!==null&&(_n.envMapIntensity.value=j.environmentIntensity),un&&(we.setValue(V,"toneMappingExposure",b.toneMappingExposure),jt.needsLights&&bf(_n,js),yt&&tt.fog===!0&&pt.refreshFogUniforms(_n,yt),pt.refreshMaterialUniforms(_n,tt,y,g,p.state.transmissionRenderTarget[z.id]),yo.upload(V,Tc(jt),_n,St)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(yo.upload(V,Tc(jt),_n,St),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&we.setValue(V,"center",Z.center),we.setValue(V,"modelViewMatrix",Z.modelViewMatrix),we.setValue(V,"normalMatrix",Z.normalMatrix),we.setValue(V,"modelMatrix",Z.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){const Je=tt.uniformsGroups;for(let rn=0,jo=Je.length;rn<jo;rn++){const Oi=Je[rn];te.update(Oi,cn),te.bind(Oi,cn)}}return cn}function bf(z,j){z.ambientLightColor.needsUpdate=j,z.lightProbe.needsUpdate=j,z.directionalLights.needsUpdate=j,z.directionalLightShadows.needsUpdate=j,z.pointLights.needsUpdate=j,z.pointLightShadows.needsUpdate=j,z.spotLights.needsUpdate=j,z.spotLightShadows.needsUpdate=j,z.rectAreaLights.needsUpdate=j,z.hemisphereLights.needsUpdate=j}function Ef(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(z,j,Q){const tt=mt.get(z);tt.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),mt.get(z.texture).__webglTexture=j,mt.get(z.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:Q,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,j){const Q=mt.get(z);Q.__webglFramebuffer=j,Q.__useDefaultFramebuffer=j===void 0};const wf=V.createFramebuffer();this.setRenderTarget=function(z,j=0,Q=0){A=z,T=j,S=Q;let tt=!0,Z=null,yt=!1,Lt=!1;if(z){const Dt=mt.get(z);if(Dt.__useDefaultFramebuffer!==void 0)it.bindFramebuffer(V.FRAMEBUFFER,null),tt=!1;else if(Dt.__webglFramebuffer===void 0)St.setupRenderTarget(z);else if(Dt.__hasExternalTextures)St.rebindTextures(z,mt.get(z.texture).__webglTexture,mt.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){const Yt=z.depthTexture;if(Dt.__boundDepthTexture!==Yt){if(Yt!==null&&mt.has(Yt)&&(z.width!==Yt.image.width||z.height!==Yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");St.setupDepthRenderbuffer(z)}}const Zt=z.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Lt=!0);const $t=mt.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray($t[j])?Z=$t[j][Q]:Z=$t[j],yt=!0):z.samples>0&&St.useMultisampledRTT(z)===!1?Z=mt.get(z).__webglMultisampledFramebuffer:Array.isArray($t)?Z=$t[Q]:Z=$t,I.copy(z.viewport),U.copy(z.scissor),P=z.scissorTest}else I.copy(H).multiplyScalar(y).floor(),U.copy(W).multiplyScalar(y).floor(),P=ct;if(Q!==0&&(Z=wf),it.bindFramebuffer(V.FRAMEBUFFER,Z)&&tt&&it.drawBuffers(z,Z),it.viewport(I),it.scissor(U),it.setScissorTest(P),yt){const Dt=mt.get(z.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+j,Dt.__webglTexture,Q)}else if(Lt){const Dt=j;for(let Zt=0;Zt<z.textures.length;Zt++){const $t=mt.get(z.textures[Zt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Zt,$t.__webglTexture,Q,Dt)}}else if(z!==null&&Q!==0){const Dt=mt.get(z.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Dt.__webglTexture,Q)}E=-1},this.readRenderTargetPixels=function(z,j,Q,tt,Z,yt,Lt,Bt=0){if(!(z&&z.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=mt.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Lt!==void 0&&(Dt=Dt[Lt]),Dt){it.bindFramebuffer(V.FRAMEBUFFER,Dt);try{const Zt=z.textures[Bt],$t=Zt.format,Yt=Zt.type;if(!nt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=z.width-tt&&Q>=0&&Q<=z.height-Z&&(z.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Bt),V.readPixels(j,Q,tt,Z,Wt.convert($t),Wt.convert(Yt),yt))}finally{const Zt=A!==null?mt.get(A).__webglFramebuffer:null;it.bindFramebuffer(V.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(z,j,Q,tt,Z,yt,Lt,Bt=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=mt.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Lt!==void 0&&(Dt=Dt[Lt]),Dt)if(j>=0&&j<=z.width-tt&&Q>=0&&Q<=z.height-Z){it.bindFramebuffer(V.FRAMEBUFFER,Dt);const Zt=z.textures[Bt],$t=Zt.format,Yt=Zt.type;if(!nt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const re=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,re),V.bufferData(V.PIXEL_PACK_BUFFER,yt.byteLength,V.STREAM_READ),z.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Bt),V.readPixels(j,Q,tt,Z,Wt.convert($t),Wt.convert(Yt),0);const ge=A!==null?mt.get(A).__webglFramebuffer:null;it.bindFramebuffer(V.FRAMEBUFFER,ge);const Re=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Id(V,Re,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,re),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,yt),V.deleteBuffer(re),V.deleteSync(Re),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,j=null,Q=0){const tt=Math.pow(2,-Q),Z=Math.floor(z.image.width*tt),yt=Math.floor(z.image.height*tt),Lt=j!==null?j.x:0,Bt=j!==null?j.y:0;St.setTexture2D(z,0),V.copyTexSubImage2D(V.TEXTURE_2D,Q,0,0,Lt,Bt,Z,yt),it.unbindTexture()};const Tf=V.createFramebuffer(),Af=V.createFramebuffer();this.copyTextureToTexture=function(z,j,Q=null,tt=null,Z=0,yt=null){yt===null&&(Z!==0?(yr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),yt=Z,Z=0):yt=0);let Lt,Bt,Dt,Zt,$t,Yt,re,ge,Re;const Me=z.isCompressedTexture?z.mipmaps[yt]:z.image;if(Q!==null)Lt=Q.max.x-Q.min.x,Bt=Q.max.y-Q.min.y,Dt=Q.isBox3?Q.max.z-Q.min.z:1,Zt=Q.min.x,$t=Q.min.y,Yt=Q.isBox3?Q.min.z:0;else{const xn=Math.pow(2,-Z);Lt=Math.floor(Me.width*xn),Bt=Math.floor(Me.height*xn),z.isDataArrayTexture?Dt=Me.depth:z.isData3DTexture?Dt=Math.floor(Me.depth*xn):Dt=1,Zt=0,$t=0,Yt=0}tt!==null?(re=tt.x,ge=tt.y,Re=tt.z):(re=0,ge=0,Re=0);const xe=Wt.convert(j.format),jt=Wt.convert(j.type);let Ee;j.isData3DTexture?(St.setTexture3D(j,0),Ee=V.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(St.setTexture2DArray(j,0),Ee=V.TEXTURE_2D_ARRAY):(St.setTexture2D(j,0),Ee=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,j.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,j.unpackAlignment);const ae=V.getParameter(V.UNPACK_ROW_LENGTH),cn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),ls=V.getParameter(V.UNPACK_SKIP_PIXELS),un=V.getParameter(V.UNPACK_SKIP_ROWS),js=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Me.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Me.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Zt),V.pixelStorei(V.UNPACK_SKIP_ROWS,$t),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Yt);const we=z.isDataArrayTexture||z.isData3DTexture,_n=j.isDataArrayTexture||j.isData3DTexture;if(z.isDepthTexture){const xn=mt.get(z),Je=mt.get(j),rn=mt.get(xn.__renderTarget),jo=mt.get(Je.__renderTarget);it.bindFramebuffer(V.READ_FRAMEBUFFER,rn.__webglFramebuffer),it.bindFramebuffer(V.DRAW_FRAMEBUFFER,jo.__webglFramebuffer);for(let Oi=0;Oi<Dt;Oi++)we&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,mt.get(z).__webglTexture,Z,Yt+Oi),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,mt.get(j).__webglTexture,yt,Re+Oi)),V.blitFramebuffer(Zt,$t,Lt,Bt,re,ge,Lt,Bt,V.DEPTH_BUFFER_BIT,V.NEAREST);it.bindFramebuffer(V.READ_FRAMEBUFFER,null),it.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Z!==0||z.isRenderTargetTexture||mt.has(z)){const xn=mt.get(z),Je=mt.get(j);it.bindFramebuffer(V.READ_FRAMEBUFFER,Tf),it.bindFramebuffer(V.DRAW_FRAMEBUFFER,Af);for(let rn=0;rn<Dt;rn++)we?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,xn.__webglTexture,Z,Yt+rn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,xn.__webglTexture,Z),_n?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Je.__webglTexture,yt,Re+rn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Je.__webglTexture,yt),Z!==0?V.blitFramebuffer(Zt,$t,Lt,Bt,re,ge,Lt,Bt,V.COLOR_BUFFER_BIT,V.NEAREST):_n?V.copyTexSubImage3D(Ee,yt,re,ge,Re+rn,Zt,$t,Lt,Bt):V.copyTexSubImage2D(Ee,yt,re,ge,Zt,$t,Lt,Bt);it.bindFramebuffer(V.READ_FRAMEBUFFER,null),it.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else _n?z.isDataTexture||z.isData3DTexture?V.texSubImage3D(Ee,yt,re,ge,Re,Lt,Bt,Dt,xe,jt,Me.data):j.isCompressedArrayTexture?V.compressedTexSubImage3D(Ee,yt,re,ge,Re,Lt,Bt,Dt,xe,Me.data):V.texSubImage3D(Ee,yt,re,ge,Re,Lt,Bt,Dt,xe,jt,Me):z.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,yt,re,ge,Lt,Bt,xe,jt,Me.data):z.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,yt,re,ge,Me.width,Me.height,xe,Me.data):V.texSubImage2D(V.TEXTURE_2D,yt,re,ge,Lt,Bt,xe,jt,Me);V.pixelStorei(V.UNPACK_ROW_LENGTH,ae),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,cn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,ls),V.pixelStorei(V.UNPACK_SKIP_ROWS,un),V.pixelStorei(V.UNPACK_SKIP_IMAGES,js),yt===0&&j.generateMipmaps&&V.generateMipmap(Ee),it.unbindTexture()},this.initRenderTarget=function(z){mt.get(z).__webglFramebuffer===void 0&&St.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?St.setTextureCube(z,0):z.isData3DTexture?St.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?St.setTexture2DArray(z,0):St.setTexture2D(z,0),it.unbindTexture()},this.resetState=function(){T=0,S=0,A=null,it.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}const ut=G,st=Math.PI,Yn=st*2,Pt=Math.sin,Ot=Math.cos,Di=Rs.clamp;let Ca=120608;function rt(){return Ca=Ca*16807%2147483647,Ca/2147483647}const pe=r=>r[Math.floor(rt()*r.length)];function ze(r,t,e){const n=document.createElement("canvas");n.width=r,n.height=t,e(n.getContext("2d"),r,t);const i=new lp(n);return i.colorSpace=pn,i.anisotropy=4,i}function be(r,t,e,n,i,s,o=0){r.fillStyle=s,r.beginPath(),r.ellipse(t,e,n,i,o,0,Yn),r.fill()}function rs(r){const t=r==="rock",e=r==="grass",n=r==="brick";let i=ze(512,512,s=>{if(s.fillStyle=e?"#90cf64":t?"#e6bb88":n?"#8e9da5":"#e5e0d8",s.fillRect(0,0,512,512),!t&&!e){let o=128,a=n?52:86;for(let l=0;l<Math.round(512/a);l++)for(let c=-1;c<5;c++){let u=(c+l%2*.5)*o,h=l*512/Math.round(512/a);s.fillStyle="rgba(95,95,130,"+rt()*.085+")",s.fillRect(u,h,o,a),s.strokeStyle=n?"#5f6b7b":"#bebec1",s.lineWidth=n?3:1.6,s.strokeRect(u,h,o,512/Math.round(512/a)),s.strokeStyle="#ffffef99",s.strokeRect(u+2,h+2,o-4,512/Math.round(512/a)-4)}}for(let o=0;o<(t?74e3:18e3);o++){const a=rt()*512,l=rt()*512,c=rt();e?be(s,a,l,c*4,c*1.3,pe(["#d6ee794f","#34964932","#fff9763a"]),rt()*st):(s.globalAlpha=rt()*(t?.28:.09),s.fillStyle=pe(["#933f1c","#fffcdd","#554448","#ffffee"]),s.fillRect(a,l,1+c*2,1+c*2))}if(t)for(let o=0;o<450;o++)be(s,rt()*512,rt()*512,rt()*13,rt()*2,pe(["#925b30","#ffeecc"]),rt()*1.3-.65)});return i.wrapS=i.wrapT=zs,i}function Iv(r,t){return ze(512,512,e=>{let n=[];for(let i=0;i<130;i++){let s=rt()*Yn,o=Math.sqrt(rt()),a=251+Ot(s)*o*200,l=265+Pt(s)*o*174;n.push({x:a,y:l,s:(.35+rt()*.65)*65,l:Di((470-l-.24*(a-256))/410+rt()*.28-.14,0,1)})}n.sort((i,s)=>i.l-s.l);for(let{x:i,y:s,s:o,l:a}of n){let l=Math.min(4,Math.floor(a*5));be(e,i,s,o*.81,o*.66,r[l]);for(let c=0;c<140;c++){let u=rt()*Yn,h=Math.sqrt(rt()),f=Ot(u)*h,d=Pt(u)*h,v=Di(l+Math.floor(-d*.86+rt()*1.3),0,5);be(e,i+o*f,s+o*.83*d,2+rt()*6,2+rt()*2.8,r[v],u+rt())}if(t)for(let c=0;c<35;c++)be(e,i+(rt()-.5)*o*1.4,s-rt()*.73*o,2,2,pe(["#fffcee","#fff1ff","#feb9db"]))}})}function Dv(){return[["#194e43","#33774b","#539c48","#80bd4a","#a1d755","#d2ec72"],["#1d574d","#287758","#40995a","#63b955","#88cf57","#b9e968"],["#954c71","#ce6a8d","#ef8eac","#ffb3cb","#ffcee0","#ffedea"],["#3f7638","#599638","#7fbb38","#a1d644","#c6e853","#f6f98d"]].map((r,t)=>new $e({map:Iv(r,t===2),alphaTest:.46,side:We}))}function Nv(){return[["#f52f6f","#ff91a8","#ffc1de"],["#ffac19","#ffe546","#fffde0"],["#8061de","#bab0ff","#fcf4ff"]].map(r=>new $e({map:ze(256,128,t=>{for(let e=0;e<140;e++){let n=rt()*256,i=18+rt()*115;if(be(t,n,i+22,5,24,pe(["#297634","#68a72c","#96d33d"]),rt()*1.7-.85),rt()<.56){let s=pe(r),o=3+rt()*4;for(let a=0;a<5;a++)be(t,n+Ot(a*1.257)*o,i+Pt(a*1.257)*o,o*.84,o*.85,s);be(t,n,i,o*.55,o*.5,"#fff57f")}}}),alphaTest:.4,side:We}))}function Uv(r){const t=ze(4096,1024,(i,s,o)=>{let a=i.createLinearGradient(0,0,0,o);a.addColorStop(0,"#227bdf"),a.addColorStop(.48,"#4abaff"),a.addColorStop(.8,"#92e1ff"),a.addColorStop(1,"#fffade"),i.fillStyle=a,i.fillRect(0,0,s,o);for(let l=0;l<67;l++){const c=rt()*s,u=875-rt()**2*565,h=(920-u)*(.08+rt()*.24)+27;let f=[];for(let d=0;d<34;d++){let v=rt()*2-1,_=(1-v*v*.85)*(.35+rt()*.7)*h;f.push([c+v*h*2.5,u-_*(.5+rt()),_])}for(let d of[-s,0,s])if(!(c+d<-h*4||c+d>s+h*4)){i.globalAlpha=.91;for(let[v,_,m]of f)be(i,v+d,_,m,m*.92,"#d1edff"),be(i,v+d,u,m*1.9,m*.15,"#d1edff");for(let[v,_,m]of f)be(i,v+d-m*.09,_-m*.23,m*.92,m*.81,"#fffefa");for(let v=0;v<21;v++)be(i,c+d+(rt()-.5)*h*8,u+rt()*h*.4,rt()*h*.54,rt()*2.3,"#ffffffad")}}});t.wrapS=zs;const e=new Nn({side:nn,depthWrite:!1,uniforms:{pic:{value:t},time:{value:0},dusk:{value:0}},vertexShader:`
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
 }`});let n=new en(new En(680,48,32),e);return r.add(n),n.renderOrder=-5,(i,s,o)=>{e.uniforms.dusk.value=o,n.position.copy(i.position),e.uniforms.time.value=s*6e-4}}const Fv=new Ui,Ov=new Zn,Uu=new gn(1,1,1,9),Fu=new En(1,10,7),Pa=new Map;function Al(r){return r.isMaterial?r:(Pa.has(r)||Pa.set(r,new sn({color:r})),Pa.get(r))}function Ie(r,t,e,n,i,s,o=!0){const a=new en(t,Al(e));return a.position.set(n,i,s),a.castShadow=o,a.receiveShadow=!0,r.add(a),a}const Zh=new $e({transparent:!0,depthWrite:!1,map:ze(128,128,r=>{const t=r.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"#1a254a89"),t.addColorStop(.55,"#1a244946"),t.addColorStop(1,"#1a244900"),r.fillStyle=t,r.fillRect(0,0,128,128)})});function Kh(r){const t=new Map,e=new Fe,n=new ut(0,1,0);function i(h,f,d,v,_,m,p,M,R=0,b=0,L=0,T=!0){let S=Al(f),A=typeof f=="string",E=[h.id,A?"mix":S.id,Math.round(d/86),Math.round(_/86),T].join("|");t.has(E)||t.set(E,{g:h,m:A?Al("#ffffff"):S,shadow:T,list:[]}),e.position.set(d,v,_),e.scale.set(m,p,M),R.isQuaternion?e.quaternion.copy(R):e.rotation.set(b,R,L,"YXZ"),e.updateMatrix(),t.get(E).list.push([e.matrix.clone(),A?f:null])}const s=(h,f,d,v,_,m,p,...M)=>i(Fv,p,h,f,d,v,_,m,...M),o=(h,f,d,v,_,m,p=0,M=0,R=0,b=!1)=>i(Ov,m,h,f,d,v,_,1,p,M,R,b),a=(h,f,d,v,_,m,p,M=0)=>i(Fu,p,h,f,d,v,_,m,M),l=(h,f,d,v,_=.056)=>o(h,_,f,d,v,Zh,0,-st/2);function c(h,f,d,v){let _=f.clone().sub(h),m=h.clone().lerp(f,.5);i(Uu,v,m.x,m.y,m.z,d,_.length(),d,new qs().setFromUnitVectors(n,_.normalize()))}function u(){for(let{g:h,m:f,shadow:d,list:v}of t.values()){let _=new Xl(h,f,v.length);v.forEach(([m,p],M)=>{_.setMatrixAt(M,m),p&&_.setColorAt(M,new Qt(p))}),_.castShadow=d,_.receiveShadow=!0,_.computeBoundingSphere(),_.userData.static=!0,_.userData.detail=(h===Uu||h===Fu||h.type==="DodecahedronGeometry")&&Math.abs(_.boundingSphere.center.x-100)<480,r.add(_)}t.clear()}return{add:i,box:s,card:o,blob:a,shade:l,pole:c,finish:u}}function ke(r,t=1024,e=192,n="#203345",i="",s="Microsoft YaHei, sans-serif",o=700){const a=ze(t,e,l=>{i&&(l.fillStyle=i,l.fillRect(0,0,t,e)),l.fillStyle=n,l.font=o+" "+e*.75+"px "+s,l.textAlign="center",l.textBaseline="middle",l.fillText(r,t/2,e*.53,t*.96)});return new $e({map:a,transparent:!0,depthWrite:!1})}const si=Math.PI,nc={stone:436,ding:239,tower:18},Ni=[["江南大学东门",454,0,-si/2,"东门题名石与环岛"],["公益图书馆",144,0,-si/2,"玻璃塔冠与东入口柱廊"],["太湖神鼋",-49,1,2.77,"小蠡湖畔的守护者"],["曲水桥",bn(153),153,3.05,"循石拱北望图书馆"],["小蠡湖",-169,158,2.18,"柳岸与湖心小岛"],["第二教学楼",160,320,si,"曲水桥南的教学区"],["第一教学楼",163.5,-49,si,"江南大道以北"],["体育中心",47,-231,-2.69,"穹顶与东田径场"],["北区生活区",-73,-202,si,"学生公寓与园区小径"],["牡丹园",-89,-111,3.46,"三江路畔的花园"],["南区生活区",-231,290,.02,"宿舍与南区运动场"],["南大门",27,412,si,"校园南端"],["百年九鼎",254.5,0,-si/2,"馆前青铜鼎与叠水池"],["文浩科学馆",348,-18,3.34,"东门北侧"],["东门大草坪",390,0,-si/2,"东门中轴全景"],["图书馆南翼",111,85,-2.31,"弧形玻璃幕墙"],["一教内庭",158,-118,1.59,"架空连廊与庭院"],["二教北广场",133,190,.2,"北入口与临湖林荫道"],["曲水桥南岸",-28,205,2.97,"隔湖看三孔石拱"],["积木海岛",0,20,si,"独立虚构破坏沙盒"]],Ao=Ni.length-1,$h=[[124,-94,58,21,5,1],[206,-94,64,21,5,1],[163.5,-101,25,19,5,1,5.7],[127,-139,61,20,5,1],[210,-160,61,18,5,1],[198,-129,11,47,5,1,4.8],[227,-128,12,51,5,1,4.8],[169,-139,23,7.5,4,1,4.8],[106,-117,8,26,4,1,4.8],[87,229,89,24,5,2],[198,229,99,24,5,2],[140,229,19,24,5,2,5.6],[97,280,100,19,5,2],[210,280,75,19,5,2],[160,280,26,18,5,2,5.6],[65,193,54,18,4,2],[76,209,8,17,3,2,4.8],[74,255.5,9,30,4,2,4.8],[149,256,10,31,4,2,4.8],[185,256,10,31,4,2,4.8],[231,256,10,31,4,2,4.8]],Bv=[...$h.map(([r,t,e,n])=>[r,t,e,n]),[39,-11,57,165],[18,0,36,38],[53,47,40,50],[328,-79,77,55],[337,59,83,17],[370,91,17,48],[344,90,7,46],[354,85,15,7],[354,110,15,7],[315,74,33,12],[435,33,17,8],[435,-33,17,8]],Er=[[[-280,-78],[-231,-102],[-198,-85],[-167,-89],[-144,-65],[-98,-88],[-65,-87],[-65,-102],[-48,-102],[-48,-91],[-36,-91],[-36,-82],[-31,-82],[-31,-44],[-48,-42],[-48,-21],[-54,-21],[-54,21],[-48,21],[-48,41],[-37,41],[-31,78],[-23,90],[-8,92],[13,85],[29,96],[48,103],[66,104],[84,98],[91,112],[110,122],[151,138],[191,147],[235,142],[263,147],[301,144],[335,131],[370,134],[404,127],[462,131],[462,160],[402,162],[339,167],[270,168],[210,190],[167,182],[126,178],[85,176],[34,176],[10,181],[-16,188],[-65,188],[-91,193],[-155,190],[-174,183],[-189,160],[-207,146],[-241,153],[-273,142],[-263,86],[-271,30],[-265,-24]],[[-56,-88],[-58,-196],[-42,-198],[-34,-82]],[[-13,202],[-6,202],[-9,318],[-14,371],[-25,369],[-18,309]],[[-400,-400],[-328,-380],[-308,-276],[-273,-203],[-234,-147],[-330,-85],[-318,-46],[-336,142],[-302,215],[-265,341],[-293,365],[-340,202],[-300,80],[-373,-4],[-421,-185]]],ic=[[-205,82,23,26],[-222,-28,40,15],[-188,-40,24,16]],sc=[[11,[-19,-305],[-19,-98],[-21,24],[-19,89]],[11,[17,174],[27,198],[27,414]],[10,[-276,319],[27,319],[268,319],[471,319]],[7,[27,200],[36,180],[88,180],[123,187],[146,196],[182,196],[267,196],[455,196]],[6,[27,213],[74,213],[139,207],[178,208],[248,206],[267,206]],[6,[27,255],[266,255]],[5,[27,304],[267,304]],[6,[114,181],[114,216]],[6,[139,201],[139,257],[160,265],[160,318]],[6,[27,193],[14,196],[-32,200],[-105,201],[-163,199],[-206,171],[-272,172]],[4,[-170,199],[-188,171],[-185,161],[-169,158]],[4,[-164,201],[-121,221],[-91,225],[-62,218],[-16,221],[26,222]],[4,[-142,320],[-164,264],[-107,227],[-46,250],[-43,294],[-142,320]],[4,[-81,319],[-79,229],[-50,219],[-47,201]],[7,[-292,-278],[-291,-149],[-294,-98],[-293,168],[-274,319]],[6,[-231,167],[-221,214],[-213,283],[-187,318]],[6,[-217,290],[-269,290],[-273,319]],[7,[263,-277],[125,-237],[0,-214],[-76,-214],[-116,-190],[-251,-190]],[7,[267,-197],[168,-197],[84,-197],[84,-72],[267,-72]],[7,[87,-119],[-21,-119],[-84,-119],[-204,-119]],[6,[87,-119],[264,-119]],[6,[92,-119],[92,-71]],[6,[163.5,-16],[163.5,-120]],[6,[110,-170],[169,-170],[169,-196]],[6,[28,-202],[28,-120]],[5,[-256,-89],[-263,-148],[-84,-165],[-20,-157]],[6,[257,-195],[257,-70]],[6,[95,-230],[95,-197]],[6,[-17,69],[8,78],[24,85],[49,91],[68,90],[83,77],[93,59]],[4,[13,82],[27,91],[43,96],[62,96],[75,92],[89,82],[100,74]],[5,[-54,16],[-20,16],[1,16]],[5,[-48,-24],[-19,-24],[4,-24]],[7,[268,360],[460,360]],[7,[267,190],[267,396]],[6,[405,213],[405,359]],[7,[26,363],[140,363],[267,363]],[6,[-73,-300],[-73,-204]],[6,[-260,-245],[-92,-245],[-1,-249]],[6,[-180,-278],[-180,-188],[-206,-143]],[6,[-234,-219],[-225,-180],[-131,-164]],[6,[-244,-299],[-244,-221]],[6,[-73,-119],[-73,-165],[-103,-191]],[6,[254,-180],[453,-180]],[6,[322,-182],[322,-122],[404,-122]],[5,[-249,196],[-254,259],[-254,319]],[6,[-195,183],[-190,274],[-185,319]],[6,[-121,-216],[-121,-180],[-116,-93]],[6,[-224,-212],[-241,-132]]],rc=[[13,[267,-295],[267,213]],[8,[405,-277],[405,218]],[10,[470,-21],[272,-21],[253,-13],[91,-13]],[10,[470,21],[272,21],[253,13],[91,13]],[6,[91,-70],[91,57]],[6,[268,-38],[405,-38]],[6,[338,-44],[338,46]],[6,[67,0],[232,0]],[8,[405,0],[460,0]],[6,[99,-69],[99,-16]],[3,[147,-69],[147,-16]],[6,[215,-69],[215,-16]],[5,[103,16],[103,33],[134,52],[191,52],[219,34],[219,16]],[5,[91,54],[134,52]],[5,[191,52],[263,51]],[5,[305,23],[305,52]],[5,[341,23],[341,53]],[3.5,[112,51],[146,66],[156,82],[179,96],[176,110],[195,122],[231,116],[263,100]],[3.5,[181,52],[163,65],[158,79],[141,89],[124,105],[97,95],[86,72],[92,56]],[3.5,[219,34],[223,62],[211,75],[195,80],[179,96]],[4,[118,54],[114,78],[124,105]],[5,[382,-37],[382,-56]],[7,[0,-114],[93,-114]]],oc=[];function de(r,t,e,n,i,s="",o=0){oc.push([r,t,e,n,i,s,o])}de(357,-145,58,26,5,"田家炳楼");de(145,346,45,15,5,"设计学院",2);de(197,346,26,13,4,"美术馆",2);de(321,218,49,13,5,"商学院");de(368,218,24,12,5);de(179,-245,32,37,3,"游泳馆",2);de(353,-240,55,42,4,"大学生活动中心");de(214,-232,24,27,4,"大学生活动中心东楼");de(-85,-137,23,12,4,"食品学院");de(-107,-155,17,10,4);de(-132,-134,28,9,5);de(-161,-160,27,44,5,"生物工程学院");de(-34,-162,12,16,5);de(-93,-184,30,12,5,"无锡医学院");de(-127,-167,31,11,4);de(-221,-133,29,14,4,"纺织科学与工程学院");de(-203,-160,31,12,5);de(-251,189,25,15,4,"环境科学与工程学院");de(-231,232,20,14,5);de(-273,213,26,11,5,"人文学院");de(-274,236,34,13,5);de(-274,265,35,13,5,"化学与材料工程学院");de(-226,267,35,13,5);de(-139,341,41,14,4,"人工智能与计算机学院");de(-58,344,35,12,4,"数字科技与创意设计学院");de(-44,-227,33,16,3,"第二食堂",2);de(-207,-260,45,20,3,"第三食堂",2);de(434,219,26,14,3,"第四食堂");de(-128,377,32,14,4,"科研楼");for(let[r,t,e,n,i,s,o]of[[-152,-289,3,3,34,56,16],[-214,-226,3,3,31,50,15],[20,-293,2,4,21,35,15],[129,-291,3,2,34,44,15],[298,-298,4,1,33,41,15],[-246,337,3,3,29,34,14],[110,389,8,1,34,45,15]])for(let a=0;a<e;a++)for(let l=0;l<n;l++)de(r+s*a,t+o*l,i,8,6,"",1);const ac=[[110,-247,20,31],[-256,-150,17,28]],lc=[[-298,-306],[473,-306],[473,419],[-238,419],[-284,325],[-305,159],[-304,-81]];function cc(r,t,e){let n=!1;for(let i=0,s=r.length-1;i<r.length;s=i++){const[o,a]=r[i],[l,c]=r[s];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n}function Xn(r,t,e=0){for(let[n,...i]of[...sc,...rc])for(let s=1;s<i.length;s++){const[o,a]=i[s-1],l=i[s][0]-o,c=i[s][1]-a,u=Math.max(0,Math.min(1,((r-o)*l+(t-a)*c)/(l*l+c*c)));if((r-o-l*u)**2+(t-a-c*u)**2<(e+n/2)**2)return!0}return!1}function ts(r,t){return Er.some(e=>cc(e,r,t))&&!ic.some(([e,n,i,s])=>((r-e)/i)**2+((t-n)/s)**2<1)}const Rl={start:87,halfWidth:6.45};function bn(r){const t=(r-87)/87;return-19+3*t+33*t*t}function Sn(r){const t=(r-87)/87;return Math.max(0,6.7*4*t*(1-t))}function wr(r,t,e=0){return t>=87-e&&t<=174+e&&Math.abs(r-bn(t))<=Rl.halfWidth+e}function uc(r,t){return wr(r,t)?Sn(t)+.09:r>59&&r<78&&Math.abs(t)<19.4?.09+Math.min(1.68,Math.ceil((78-r)/.46)*.14):r>418&&r<454&&Math.hypot(r-436,t)<16.6?.16:.09}const hc=[[17,87],[46,100],[77,98]];function Ro(r,t){return Math.abs(r+169)<15.45&&Math.abs(t-158)<4.44||hc.some(([e,n])=>Math.hypot(r-e,t-n)<5.5)}function zv(r,t){return ts(r,t)&&!wr(r,t)&&!Ro(r,t)&&!Xn(r,t)}class Tr extends en{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new an;const n=this,i=e.color!==void 0?new Qt(e.color):new Qt(8355711),s=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,l=e.shader||Tr.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,u=new Ti,h=new G,f=new G,d=new G,v=new me,_=new G(0,0,-1),m=new fe,p=new G,M=new G,R=new fe,b=new me,L=this.camera,T=new Ii(s,o,{samples:c,type:Ws}),S=new Nn({name:l.name!==void 0?l.name:"unspecified",uniforms:Rh.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});S.uniforms.tDiffuse.value=T.texture,S.uniforms.color.value=i,S.uniforms.textureMatrix.value=b,this.material=S,this.onBeforeRender=function(A,E,w){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(w.matrixWorld),v.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(v),p.subVectors(f,d),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(f),v.extractRotation(w.matrixWorld),_.set(0,0,-1),_.applyMatrix4(v),_.add(d),M.subVectors(f,_),M.reflect(h).negate(),M.add(f),L.position.copy(p),L.up.set(0,1,0),L.up.applyMatrix4(v),L.up.reflect(h),L.lookAt(M),L.far=w.far,L.updateMatrixWorld(),L.projectionMatrix.copy(w.projectionMatrix),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(L.projectionMatrix),b.multiply(L.matrixWorldInverse),b.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(L.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const U=L.projectionMatrix;R.x=(Math.sign(m.x)+U.elements[8])/U.elements[0],R.y=(Math.sign(m.y)+U.elements[9])/U.elements[5],R.z=-1,R.w=(1+U.elements[10])/U.elements[14],m.multiplyScalar(2/m.dot(R)),U.elements[2]=m.x,U.elements[6]=m.y,U.elements[10]=m.z+1-a,U.elements[14]=m.w,n.visible=!1;const P=A.getRenderTarget(),O=A.xr.enabled,D=A.shadowMap.autoUpdate;A.xr.enabled=!1,A.shadowMap.autoUpdate=!1,A.setRenderTarget(T),A.state.buffers.depth.setMask(!0),A.autoClear===!1&&A.clear(),A.render(E,L),A.xr.enabled=O,A.shadowMap.autoUpdate=D,A.setRenderTarget(P);const x=w.viewport;x!==void 0&&A.state.viewport(x),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),n.material.dispose()}}}Tr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Jh(r,t=!1){const e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new Oe;let c=0;for(let u=0;u<r.length;++u){const h=r[u];let f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(e){let u=0;const h=[];for(let f=0;f<r.length;++f){const d=r[f].index;for(let v=0;v<d.count;++v)h.push(d.getX(v)+u);u+=r[f].attributes.position.count}l.setIndex(h)}for(const u in s){const h=Ou(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][f]);const v=Ou(d);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(v)}}return l}function Ou(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){const u=r[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}const o=new t(s),a=new Ze(o,e,n);let l=0;for(let c=0;c<r.length;++c){const u=r[c];if(u.isInterleavedBufferAttribute){const h=l/e;for(let f=0,d=u.count;f<d;f++)for(let v=0;v<e;v++){const _=u.getComponent(f,v);a.setComponent(f+h,v,_)}}else o.set(u.array,l);l+=u.count*e}return i!==void 0&&(a.gpuType=i),a}function kv(r,t){const e={value:0};for(const i of r){const s=i===t;i.customProgramCacheKey=()=>s?"willow":"leaf",i.onBeforeCompile=o=>{o.uniforms.uWind=e,o.vertexShader=`uniform float uWind;
`+o.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      #ifdef USE_INSTANCING
      float phase = dot(instanceMatrix[3].xz,vec2(.31,.24));
      float tip = ${s?"1.-uv.y":"uv.y"};
      transformed.x+=tip*tip*(.019*sin(phase+uWind*1.7)+.008*sin(phase*.53+uWind*2.63+position.y*4.));
      #endif
    `)}}const n=new Qt("#edbdab");return(i,s)=>{e.value=i;for(const o of r)o.color.set(16777215).lerp(n,s)}}function Vv(r,t,e,n){const{card:i,box:s,add:o,pole:a,blob:l,shade:c}=r,u="#c3bbad",h="#645a50",f="#35454d",d="#be875a",v=new gn(1,1,1,48);for(const[m,p]of hc){o(v,u,m,-.071,p,5.58,.28,5.58),o(v,"#e7d9bf",m,.074,p,5.24,.021,5.24);for(let M=-7;M<=7;M++){const R=M*st/11,b=m+Pt(R)*5.32,L=p+Ot(R)*5.32;if(s(b,.63,L,.2,1.19,.2,u,R),s(b,1.25,L,.25,.14,.25,f,R),t(b,L,.29,.29,1.25),M!==7)for(const T of[.46,1.09]){const S=R+st/22;s(m+Pt(S)*5.27,T,p+Ot(S)*5.27,1.57,.089,.091,f,S)}}}for(let m=0;m<81;m++)s(-169+(m-40)*.382,.005,158,.37,.156,9,m%4===0?"#ae7854":d);for(const[m,p,M,R]of[[-184,154,15,0],[-184,162,15,0],[-154,154,4,st/2],[-53.87,-20,20,st/2],[-47.86,-41,10,st/2],[-47.86,21,10,st/2]])for(let b=0;b<=M;b++){const L=m+2*b*Ot(R),T=p+2*b*Pt(R),S=m<-100;if(s(L,.49,T,.24,1.07,.24,S?h:u),s(L,1.056,T,.31,.143,.31,S?f:"#e4ddcc"),t(L,T,.25,.25,1.12),b<M){for(let A of[.42,.936])s(L+Ot(R),A,T+Pt(R),2.02,.114,.125,S?h:u,-R);s(L+Ot(R),.024,T+Pt(R),2.03,.17,.38,S?h:u,-R)}}const _=new $e({side:We,alphaTest:.5,map:ze(192,160,m=>{for(let p=0;p<88;p++){const M=rt()*144+24,R=rt()*105+34,b=rt()*68-34;m.fillStyle=pe(["#468359","#7baa42","#a2cf4d","#c4dd75","#488855"]),m.beginPath(),m.moveTo(M,160),m.quadraticCurveTo(M,166-R,M+b,161-R),m.quadraticCurveTo(M+7,176-R,M+6,160),m.fill()}})});for(let[m,p,M,R,b]of[[-158,190,-92,193,40],[-80,191,-15,188,40],[38,176,105,178,39],[-39,41,-32,76,27],[91,112,151,138,49],[26,95,48,103,14],[49,103,84,98,17],[-52,-16,-56,25,22]])for(let L=0;L<b;L++){const T=(L+rt())/b,S=m+T*(M-m)+rt()*1.7-.85,A=p+T*(R-p)+rt()*1.7-.85;if(!(Ro(S,A)||wr(S,A,2)||Xn(S,A,.5))){for(let E of[0,1.26,2.17])i(S,.473,A,2.11,1.13,_,E);if(L%4===2)for(let E=0;E<5;E++){const w=new ut(S+rt()-.5,rt()*.57+.89,A+rt()-.5);a(new ut(w.x,.02,w.z),w,.018,"#638034"),l(w.x,w.y,w.z,.048,.215,.047,"#95613c")}ts(S,A)||(c(S,A,2.63,1.92),L%4===0&&e(S,.72,A,1.91,1.34,L%3))}}for(const[m,p,M,R]of[[-20,25,-19,87],[17,174,27,198],[27,198,27,313]]){const b=Math.hypot(M-m,R-p),L=Math.atan2(M-m,R-p);s((M+m)/2,.052,(R+p)/2,8.88,.048,b,"#788890",L);for(let T of[-1,1])s((M+m)/2+T*4.18*Ot(L),.08,(R+p)/2-T*4.18*Pt(L),.12,.006,b,"#f2ebd1",L);for(let T=1.1;T<b-1.1;T+=5.1)Math.abs(p+T-83)<3||Math.abs(p+T-205)<3||s(m+T*Pt(L),.08,p+T*Ot(L),.122,.008,2.22,"#f4df9b",L)}for(let m of[-1,1])for(let p=0;p<9;p++){const M=-19+m*8.27,R=44+p*4.74;Xn(M,R,.56)||ts(M,R)||(i(M,.72,R,5,1.68,n[1],st/2),e(M-m*.69,.59,R,3.16,1.24,p%3))}for(let[m,p,M]of[[-19,83,7],[27,205,7],[160,319,9],[163,-72,7]])for(let R=0;R<M;R++){let b=m===27||m===-19;s(m+(b?1:0)*(R-(M-1)/2)*1.22,.084,p+(b?0:1)*(R-(M-1)/2)*1.22,b?.58:4.5,.012,b?3.3:.54,"#fff9e8")}return _}function Hv(r,t,e){const{box:n,pole:i,blob:s,card:o}=t,a="#96a1a7",l="#f3ecdc",c="#d4d2c6",u="#64737e",h=[[103.5,10.6,3.06],[130.5,14.2,5.03],[157.5,10.6,3.06]],f=[],d=[],v=[];function _(S,A,E,w,I){const[U,P,O]=S,D=Math.abs(w[0]-U)>8||Math.abs(A[0]-U)>8;for(const x of[S,A,E,S,E,w])f.push(...x),d.push((D?x[0]:x[2])*.33,(D?x[2]:x[1])*.33),v.push(I,I,I)}const m=S=>{for(const[A,E,w]of h){const I=(S-A)/E;if(Math.abs(I)<=1)return w*Math.sqrt(1-I*I)}return-.44},p=(S,A,E)=>[bn(S)+A,E,S],M=Rl.halfWidth;for(let S=0;S<348;S++){const A=Rl.start+S*.25,E=A+.25;for(let w of[-1,1]){const I=(M-.17)*w;_(p(A,I,m(A)),p(E,I,m(E)),p(E,I,Sn(E)),p(A,I,Sn(A)),.94)}_(p(A,-M+.17,m(A)),p(A,M-.17,m(A)),p(E,M-.17,m(E)),p(E,-M+.17,m(E)),.6),_(p(A,-M,Sn(A)+.058),p(E,-M,Sn(E)+.058),p(E,M,Sn(E)+.058),p(A,M,Sn(A)+.058),1.45)}const R=new Oe;for(const[S,A,E]of[["position",f,3],["uv",d,2],["color",v,3]])R.setAttribute(S,new oe(A,E));R.computeVertexNormals();const b=rs("brick");Ie(r,R,new sn({map:b,side:We,vertexColors:!0}),0,0,0);const L=ke("曲 水 桥",960,242,"#364c4b","#ece6d9","KaiTi,STKaiti,serif");function T(S,A,E,w,I,U,P){const O=new ut(...p(S,E,Sn(S)+w)),D=new ut(...p(A,E,Sn(A)+w)),x=D.clone().sub(O),g=O.lerp(D,.5);n(g.x,g.y,g.z,I,U,x.length()+.035,P,Math.atan2(x.x,x.z),-Math.asin(x.y/x.length()))}for(const S of[-1,1]){for(const[I,U,P]of h)for(let O=0;O<47;O++){const D=st*(O+.5)/47,x=I-U*Ot(D),g=P*Pt(D),y=U*Pt(D),C=y*(3+66*(x-87)/87)/87,B=P*Ot(D),H=Math.hypot(C,B,y);n(bn(x)+S*(M-.13),g+.205,x,.31,.38,H*st/47*.976,O%3?a:"#c5c3b6",Math.atan2(C,y),-Math.asin(B/H))}for(let I=0;I<40;I++){const U=87+I*87/40,P=U+87/40,O=S*(M-.29);T(U,P,S*M,-.087,.48,.27,c),T(U,P,O,.246,.48,.28,a),T(U,P,O,1.25,.26,.19,l),T(U,P,O,.59,.205,.11,c),T(U,P,S*(M-1.77),.072,.11,.019,"#ece8d0");for(let x=1;x<=3;x++){const g=U+(P-U)*x/4;n(bn(g)+O,Sn(g)+.806,g,.13,.85,.127,l)}const D=bn((U+P)/2)+O;e(D,(U+P)/2,Math.abs(bn(P)-bn(U))+.25,P-U,Sn((U+P)/2)+1.6)}for(let I=0;I<=40;I++){const U=87+I*87/40,P=bn(U)+S*(M-.29),O=Sn(U),D=Math.atan((3+66*I/40)/87);n(P,O+.875,U,.381,1.53,.389,c,D);for(let x of[.33,1.41,1.62])n(P,O+x,U,.462,.113,.47,l,D);if(s(P,O+1.787,U,.156,.179,.156,c),I%10===0){i(new ut(P,O+1.64,U),new ut(P,O+4.86,U),.068,u),i(new ut(P,O+1.64,U),new ut(P,O+2.32,U),.11,a);for(let x of[-1,1])i(new ut(P,O+4.3,U),new ut(P,O+4.78,U+.57*x),.049,u),s(P,O+4.92,U+.57*x,.173,.243,.173,"#fff3bd"),s(P,O+5.11,U+.57*x,.281,.064,.281,u)}}const A=130.5,E=bn(A)+S*(M-.29),w=Math.atan(36/87);n(E,7.57,A,.53,1.25,4.5,c,w),n(E,8.21,A,.66,.163,4.71,l,w);for(const I of[-1,1])o(E+.28*I*Ot(w),7.57,A-.28*I*Pt(w),3.69,.98,L,w+I*st/2)}}function Qh(){return[0,1,2].map(r=>{const t=ze(384,384,(e,n,i)=>{const s=e.createLinearGradient(0,0,55,i),o=[["#416b83","#86b5c2","#436680"],["#283e51","#597989","#233b49"],["#5a97b1","#a0cbd6","#457891"]][r];s.addColorStop(0,o[0]),s.addColorStop(.66,o[1]),s.addColorStop(1,o[2]),e.fillStyle=s,e.fillRect(0,0,n,i);for(let a=0;a<3;a++){e.fillStyle=a===1?"#112d4544":"#f0fbff16",e.fillRect(a*128,0,128,i);for(let l=0;l<20;l++)e.fillStyle=l%3?"#162d4211":"#ffffff16",e.fillRect(a*128,80+l*14,125,3);e.fillStyle="#344857",e.fillRect(a*128,0,6,i),e.fillStyle="#c3dce2",e.fillRect(6+a*128,0,2,i)}for(let a of[0,79,304,380])e.fillStyle="#344757",e.fillRect(0,a,n,6),e.fillStyle="#acc5d2",e.fillRect(0,a+6,n,2);e.fillStyle="#ffffff13",e.beginPath(),e.moveTo(105,0),e.lineTo(305,0),e.lineTo(128,i),e.lineTo(0,i),e.lineTo(0,214),e.fill()});return new sn({map:t,emissive:"#142833"})})}function Gv(r,t,e,n,i){const{add:s,box:o,card:a,blob:l,pole:c,shade:u}=t,h="#f4e1c9",f="#fff3dc",d="#d0b599",v="#475361",_="#69737c",m="#e6d6c6",p="#46758b",M=(g,y,C,B,H,W=st/2,ct=0)=>a(g,y,C,B,H,n[ct],W);function R(g,y,C,B,H,W=h){o(g,H*.5,y,C,H,B,W),e(g,y,C,B,H),o(g,H+.16,y,C+.52,.38,B+.55,v),o(g,H-.36,y,C+.76,.36,B+.76,f),u(g,y,C*1.49,B*1.39,.095)}function b(g,y,C,B,H,W,ct,ht=0){const et=Ot(ct),X=-Pt(ct),K=Pt(ct),lt=Ot(ct),dt=C/B,gt=H/W;function wt(Rt,V,ot,J,nt,it,vt){o(g+et*Rt+K*ot,V+ht,y+X*Rt+lt*ot,J,nt,it,vt,ct)}for(let Rt=0;Rt<W;Rt++){const V=(Rt+.53)*gt;wt(0,gt*Rt+.22,.08,C,.15,.41,d),wt(0,V-gt*.34,.12,C,.18,.61,f),wt(0,V+gt*.34,.05,C,.19,.23,d);for(let ot=0;ot<B;ot++){const J=dt*(ot+.5)-C/2;M(g+et*J+K*.08,ht+V,y+X*J+lt*.08,dt-.62,gt*.64,ct,(Rt*7+ot*13)%11===1?1:0)}}for(let Rt=0;Rt<=B;Rt++){let V=dt*Rt-C/2;wt(V,H/2,.15,Rt%2?.39:.67,H,Rt%2?.53:.92,f)}}R(39,-58,57,76,21.9),R(39,46,57,52,21.9),R(30,0,49,41,21.9),R(60.8,0,13.4,42,22.2,v);for(let g of[-1,1]){let y=g===1?50:74,C=g*(20+y/2);b(67.5,C,y,Math.round(y/4.5),21.4,5,st/2),b(10.5,C,y,Math.round(y/3.5),20.9,5,-st/2),b(39,g===1?72:-96,55,13,21.4,5,g===1?0:st),R(20,g===1?67:-91,11,10,24.2,f),o(20,16,g===1?72.11:-96.11,1.9,15.6,.25,_);for(let B=0;B<6;B++)o(20,9+B*2.51,g===1?72.29:-96.29,2,.14,.12,f);for(let B=0;B<6;B++){let H=g*(24+B*7.92);o(61.6,22.76,H,5,1.31,3.6,_),o(61.6,23.5,H,5.31,.15,3.94,m)}}for(let[g,y,C,B]of[[39,-56,37,41],[42,39,24,19]]){o(g,22.31,y,C,.21,B,"#25333f"),o(g,22.53,y,C-2,.26,B-2,"#526669"),o(g,22.74,y,C*.66,.28,B*.8,"#91babd");for(let H=-4;H<=4;H++)o(g+H*C*.076,22.95,y,.17,.14,B*.81,v);for(let H=-3;H<=3;H++)o(g,22.96,y+H*B*.13,C*.67,.16,.16,_);for(let H of[-1,1])o(g+H*C/2,22.78,y,1,1.49,B+1,h),o(g,22.78,y+H*B/2,C,1.49,1,h),o(39,22.56,y+H*(B/2+5.91),55,.49,.41,f)}for(let g of[11,67])for(let[y,C]of[[-58,76],[46,52]])o(g,22.48,y,.51,1.17,C,d),o(g,23.12,y,.75,.16,C,f);const L=53,T=45,S=30,A=new gn(1,1,1,90);function E(g,y,C,B){s(A,B,L,g,T,y,C,y)}E(7.86,S,15.72,v);for(let g of[.64,5.15,9.73,14.34,15.72])E(g,S+.52,g===15.72?.84:.6,f);for(let g=0;g<24;g++){const y=-1.025+g*.125;for(let B of[2.92,7.44,12.05])M(L+(S+.181)*Ot(y),B,T+(S+.181)*Pt(y),3.82,3.95,st/2-y,2);const C=y+.0625;o(L+S*Ot(C),7.7,T+S*Pt(C),.64,14.15,.48,f,-C)}for(let g=-29;g<=29;g+=2){const y=2*Math.sqrt(S*S-g*g);e(L+g,T,2.03,y,15.7)}o(-.21,4.86,0,.77,9.6,34.8,"#cfb59e");for(let g=-2;g<=2;g++)M(-.67,3.08,5.44*g,5.33,5.93,-st/2,1),M(-.71,7.9,5.44*g,4.22,.77,-st/2,1);for(let g=0;g<6;g++)o(-1.04,3.14,(g-2.5)*5.44,1.25,6.24,1.33,h);o(-.71,6.57,0,1.42,.74,31,f),o(-.69,9.31,0,1.43,.61,34.86,h),e(-.63,0,1.41,29,9.5);for(let g of[-1,1])for(let y=0;y<5;y++)M(4.92,2.21+y*4.16,g*18.51,4.21,3.64,-st/2);const w=nc.tower;R(w,0,35.8,36,66,m);for(let g of[-1,1]){const y=g===1?st/2:-st/2,C=w+g*17.9;o(C+g*.28,39.2,0,.81,54,4.76,p);for(let B=0;B<12;B++)M(C+g*.739,11.55+B*4.04,0,4.54,3.98,y,2);for(let B=-2;B<=2;B++)o(C+g*.76,39.1,B*.94,.13,54,.111,v);for(let B=0;B<36;B++)o(C+g*.77,12.6+B*1.5,0,.13,.076,4.75,_);for(let B of[-1,1]){const H=B*10.1;o(C+g*.29,35.71,H,.85,52.8,15.15,h);for(let W=0;W<4;W++){let ct=B*(4.63+3.07*W+(W>=2?1.34:0));for(let ht=0;ht<12;ht++){const et=11.5+4.04*ht;M(C+g*.923,et,ct,2.46,3.36,y,ht%5===3?1:0),o(C+g*.83,et-1.76,ct,.48,.21,2.58,f)}}for(let W=0;W<6;W++)M(C+g*.943,60.31,B*(4.25+W*2.23),.94,2.15,y,1);for(let W=0;W<13;W++)o(C+g*.828,9.48+W*4.04,H,.32,.127,15.12,d);for(let W of[2.87,9.9,17.34])o(C+g*.8,35.9,B*W,.46,52.76,W===9.9?.89:.58,f);o(C+g*.67,62,H,1.46,.36,15.53,f),o(C+g*.55,62.32,H,1.33,.19,15.47,_)}for(let B of[-1,1])b(w+B*12.64,g*18,9.4,3,48.48,12,g===1?0:st,9.4);o(w,40,g*18.21,12.6,56,2.43,h),o(w,40,g*19.51,1.44,55,.45,v);for(let B=0;B<13;B++){o(w,14.05+B*4.04,g*19.65,12.7,.148,.44,d);for(let H of[-1,1])o(w+H*4.58,15.88+B*4.04,g*19.55,.38,.52,.32,_)}o(w,68.23,g*18.31,13,.4,2.69,v)}o(w,67,0,27,8.2,20,p),o(w,66.08,0,36.81,.74,36.87,v);for(const g of[-1,1]){o(w+g*18.16,63.61,0,.73,1.08,36.65,_);for(let y=-6;y<=6;y++)o(w+g*18.21,64.98,y*2.76,.95,2.08,.47,h)}let P=new gn(Math.SQRT2*5.45,Math.SQRT2*10,6.6,4);P.rotateY(st/4);let O=Ie(r,P,"#70a4b9",w,74.31,0);O.scale.x=1.35;for(let g of[-1,1])for(let y=-7;y<=7;y++)for(let C of[!1,!0]){let B=(H,W)=>C?new ut(w+13.5*W*y/7,H,g*10.04*W):new ut(w+g*13.55*W,H,10*W*y/7);c(B(63,1),B(71,1),.068,v),c(B(71,1),B(77.6,.545),.068,v)}for(let g=0;g<=9;g++){let y=1-Math.max(0,g-5)*.455/4;o(w,63.03+(g<=5?g*1.59:7.95+(g-5)*1.65),0,27.17*y,.1,20.23*y,v)}const D=ke("公益图书馆    ·    LIBRARY",960,126,"#ffedbc","#264043"),x=new $e({map:ze(256,256,g=>{g.fillStyle="#145b58",g.fillRect(0,0,256,256),g.strokeStyle="#ffe8ae",g.lineWidth=6,g.beginPath(),g.arc(128,128,110,0,2*st),g.stroke();for(let y of[-1,1])g.beginPath(),g.moveTo(128,99),g.lineTo(128+y*68,73),g.lineTo(128+y*68,151),g.lineTo(128,179),g.closePath(),g.stroke(),g.beginPath(),g.moveTo(128+y*12,95),g.lineTo(128+y*12,160),g.stroke()})});o(66,20.25,0,8.05,5.22,42.5,h),o(67.2,22.95,0,6.1,.32,43.33,v);for(let g=-2;g<=2;g++){const y=g*8.03;for(let C of[-1,1])M(70.07,20,y+C*1.67,3.29,2.84,st/2,0);o(70.17,21.9,y,.18,.34,.5,_);for(let C=0;C<3;C++){for(let B of[-1,1])M(67.62,5.03+C*4.48,y+B*1.82,3.57,3.99,st/2,1);o(67.75,7.16+4.49*C,y,.3,.39,7.8,_)}for(let C of[-1,1])o(67.99,3.13,y+C*1.06,.22,2.8,2,v),M(68.123,3.15,y+C*1.06,1.89,2.62,st/2,0),o(68.15,3.1,y+C*1.06,.05,.139,1.96,m),o(68.12,3.13,y+C*.12,.12,2.84,.1,f),o(68.24,3.13,y+C*.34,.1,.69,.068,"#d2ac59");for(let C=-2;C<=2;C++)o(68.88,4.71,y+C*1.365,2.91,.086,1.32,"#6c98a2"),o(68.88,4.699,y+(C+.5)*1.365,2.93,.166,.078,v);o(70.36,4.69,y,.142,.205,6.95,v),o(68.26,4.351,y,.23,.49,4.27,v),a(68.384,4.36,y,3.61,.436,D,st/2),o(68.304,1.799,y,.44,.055,4.32,d);for(let C of[-1,1]){o(68.37,3.062,y+C*2.145,.49,2.69,.124,_);for(let B=0;B<2;B++)o(68.26,1.88+B*2.16,y+C,.12,.075,1.99,v);for(let B=0;B<2;B++)o(68.297,2.81+.58*B,y+C*.34,.14,.057,.084,d);o(68.37,3.1,y+C*.34,.057,.645,.07,"#e4c087"),o(69.27,4.611,y+C*1.83,.62,.049,.231,"#fff4dd"),a(68.207,3.46,y+C*1.38,.293,.293,x,st/2)}e(68,y,.48,4,4.7);for(let C of[-1,1])c(new ut(68,5.85,y+C*2.75),new ut(70.33,4.85,y+C*2.75),.033,v)}for(let g=0;g<=5;g++){let y=(g-2.5)*8.03;o(69.12,9.58,y,3.17,16.1,1.37,"#38424b"),o(70.73,9.62,y,.12,15.69,.89,"#515966"),o(69.08,1.95,y,3.61,.5,1.86,_);for(let C=0;C<9;C++)o(70.81,2.3+1.78*C,y,.067,.031,1.34,"#27343d");for(let C of[-1,1])o(70.82,9.62,y+.49*C,.079,15.64,.049,"#c5b693");e(69.1,y,3.31,1.42,18)}o(68.08,12.24,0,.6,1.93,7.7,"#75412a"),a(68.42,12.24,0,7.54,1.87,ke("公益图书馆",1024,218,"#ffe3a1","","STXingkai,KaiTi,serif",500),st/2);for(let g of[-1,1]){o(68.41,12.24+g*.925,0,.055,.062,7.63,"#cab078"),o(68.41,12.24,g*3.78,.055,1.87,.061,"#cab078");for(let y=0;y<3;y++){const C=g*(12.23+y*2.33);o(71.01,2.09,C,1.31,.711,2.18,"#957054"),o(71.01,2.427,C,1.412,.14,2.23,"#edd5af"),l(71.01,2.56,C,.69,.392,1.12,"#558741"),i(71,2.86,C,1.63,.942,y%2),e(71.01,C,1.31,2.18,2.96)}}for(let g=0;g<12;g++){const y=1.73-.14*g;o(72.71+g*.46,y/2,0,.47,y,38.8,m),o(72.93+g*.46,y-.014,0,.05,.041,38.8,d)}o(69.88,.865,0,5.2,1.73,38.8,m);for(let g of[-1,1]){for(let y of[10.6,19.3]){for(let C=0;C<=3;C++){let B=72.42+C*1.78;c(new ut(B,1.85-C*.53,g*y),new ut(B,2.78-C*.53,g*y),.044,_)}c(new ut(72.42,2.78,g*y),new ut(77.76,1.19,g*y),.065,_)}o(74.5,1,g*21.11,7.6,1.96,3.3,d);for(let y=0;y<6;y++)l(72+y*1.02,2.44,g*21,1.1,.92,1.62,"#498454"),i(72+y,2.84,g*20.3,1.91,1.14,0);e(74.5,g*21.11,7.6,3.3,2.9)}}function Wv(r,t,e,n,i,s){const{box:o,card:a,shade:l,pole:c,add:u,blob:h}=r,f=Qh(),d="#fff1d7",v="#d4c4aa",_="#495963",m="#a6afb3",p="#286466",M=new sn({map:ze(128,256,S=>{S.fillStyle="#4a6071",S.fillRect(0,0,128,256);for(let A=0;A<26;A++)S.fillStyle="#bbbfbe",S.fillRect(0,A*10,128,4)})});function R(S,A,E,w,I,U,P=0){const D=I*3.91,x=U===1?"#ede3cf":"#efe4d9",g=U===1?"#baa283":"#9c8175";if(o(S,P+D/2,A,E,D,w,x),o(S,P+.36,A,E+.21,.71,w+.23,g),o(S,P+D,A,E+.94,.31,w+.86,_),o(S,P+D+.25,A,E+.55,.23,w+.5,d),o(S,P+D+.42,A,E-.56,.18,w-.56,"#8b9497"),!P)t(S,A,E,w,D);else{t(S,A,E,w,D+P,P);for(let y of[-1,1])for(let C of[-1,1]){const B=S+y*(E/2-1.09),H=A+C*(w/2-1.09);o(B,P*.5,H,.91,P,.91,d),o(B,.456,H,1.23,.91,1.23,v),t(B,H,.93,.93,P)}}l(S,A,E+12,w+11,.096);for(let y=0;y<4;y++){const C=y*st/2,B=Ot(C),H=-Pt(C),W=y%2?w:E,ct=y%2?E:w,ht=S-H*ct/2,et=A+B*ct/2,X=(wt,Rt,V,ot,J,nt,it)=>o(ht+B*wt-H*V,Rt+P,et+H*wt+B*V,ot,J,nt,it,C),K=(wt,Rt,V,ot,J,nt)=>a(ht+B*wt-H*V,P+Rt,et+H*wt+B*V,ot,J,nt,C),lt=Math.max(2,Math.round(W/4.1)),dt=(W-.64)/lt,gt=W<23&&!P;X(0,D-.27,.1,W,.16,.52,g),X(0,D+.41,.06,W,.53,.36,d);for(let wt=0;wt<I;wt++){let Rt=wt*3.91+2.03;X(0,Rt-1.42,.165,W,.22,.62,v),X(0,Rt+1.27,.168,W,.16,.64,d);for(let V=0;V<lt;V++){let ot=(V+.5-lt/2)*dt;const J=gt&&(V===0||V===lt-1);K(ot,Rt,.075,dt-(J?1.68:.43),2.52,J?M:f[(wt+V+U)%6===0?1:0]),J||X(ot,Rt-1.22,.093,dt-.29,.13,.46,_)}}for(let wt=0;wt<=lt;wt++){const Rt=wt%3===0||wt===lt;X((wt-lt/2)*dt,D/2,.2,Rt?.57:.235,D-.22,Rt?1:.48,Rt?x:d)}if(!P&&W>30)for(let wt of[-1,1]){const Rt=wt*(W*.5-dt*1.51);X(Rt,D*.52,.63,dt*.95,D*1.04,1.22,v);for(let V=0;V<I;V++)K(Rt,2.18+V*3.91,1.314,dt*.74,2.88,f[1]),X(Rt,.62+V*3.91,1.28,dt*.91,.128,.43,_);X(Rt,D+.97,.62,dt+1.05,.33,2.55,d)}}if(E>32&&!P)for(let y=-1;y<=1;y++){let C=S+y*E*.322;o(C,D+1.03,A,4.24,1.3,3.5,m),o(C,D+1.79,A,4.56,.29,3.8,d);for(let B of[-1,1])a(C,D+1.04,A+B*1.761,3.7,.96,M,B===1?0:st)}}for(const S of $h)R(...S);const b=[null,"①","②"].map(S=>S&&ke(S,320,320,"#694934","","Arial, sans-serif"));for(const[S,A,E,w,I,U]of[[96,-94,21,20,-1,1],[237,-94,21,20,1,1],[97,-139,20,20,-1,1],[39,193,18,16,-1,2],[43,229,24,20,-1,2],[48,280,19,20,-1,2],[247,229,24,20,1,2],[247,280,19,20,1,2]]){o(S,w*.51,A,5.18,w*1.02,E+.52,d),o(S+I*2.65,w*.5,A,.23,w,E*.38,"#ded1b8"),a(S+I*2.8,w-3.33,A,4.55,4.55,b[U],I*st/2);for(let O=0;O<4;O++)for(let D of[-1,1])a(S+I*2.61,2+O*3.62,A+D*E*.34,1.3,2.37,f[1],I*st/2);o(S,w+.55,A,5.65,.33,E+1.06,v),t(S,A,5.18,E+.53,w);const P=S-I*6.3;for(let O of[-1,1]){o(P+O*2.52,w+1.92,A,.51,4.1,E-.4,d),o(P+O*2.52,w+5.46,A,.61,.88,E,v);for(let D=-2;D<=2;D++)o(P+O*2.52,w+4.36,A+D*(E-.88)/4,.44,2.37,.46,d)}o(P,w+3.96,A,6.27,.33,E+.08,_),o(P,w+6,A,6.22,.24,E+.21,d);for(let O of[-1,1])o(P,w+1.79,A+O*(E/2-.41),4.96,3.66,.49,v)}function L(S,A,E,w){const I=E===1?0:st,U=w===1?"第一教学楼":"第二教学楼",P=w===1?20.3:21.7;for(let O of[-1,1]){const D=S+O*P/2;o(D,13,A,2.34,26,4.4,d),o(D,13,A+E*2.24,.99,24,.16,v),o(D,.64,A,2.53,1.28,4.84,_),t(D,A,2.34,4.4,26);for(let x=0;x<6;x++)o(D,3.5+x*3.85,A+E*2.36,1.06,.092,.18,_);for(let x=0;x<3;x++){const g=D+O*(2.38+x*1.29);o(g,10,A-E*1.03,.27,20,.41,v)}}o(S,25.59,A,P+3.2,1.57,4.86,d),o(S,26.43,A,P+3.64,.2,5.12,_),o(S,13.89,A-E*1.1,P-1.17,16.51,1.02,_);for(let O=-3;O<=3;O++){let D=S+O*2.62;for(let x=0;x<4;x++)a(D,8+x*3.8,A-E*.53,2.51,3.66,f[2],I);o(D+1.29,13.97,A-E*.41,.116,15.63,.29,m)}o(S,6.03,A+E*.86,P+1,.64,6.16,_),o(S,6.44,A+E*.86,P+1.27,.18,6.35,d),o(S,7.82,A+E*.12,12.96,2.36,.55,p),a(S,7.83,A+E*.43,11.98,2.23,ke(U,1152,202,"#ffedb9","","STXingkai,KaiTi,serif"),I);for(let O=-3;O<=3;O++)o(S+O*2.58,5.68,A+2*E,1.38,.132,.49,"#fff1c5");if(w===2){for(let O=-4;O<=4;O++)o(S+O*2.06,16.94,A+E*.116,.23,14.56,.57,d),o(S+O*2.06,24.17,A+E*.49,.23,.21,2.32,_);o(S,24.34,A+E*.76,P,.3,2.54,v)}else for(let O=0;O<4;O++)o(S,10.1+O*3.76,A+E*.18,P-.89,.23,1.21,d);for(let O of[-1,1]){for(let g=0;g<6;g++)o(S+O*7.83,5.61,A-E*(g*2.71+2.7),.3,.13,1.91,"#fff5cf");const D=S+O*13.4,x=A+E*9.42;if(o(D,.285,x,5.9,.58,4.18,v),t(D,x,5.9,4.18,.58),o(D,.7,x,5.54,.29,3.75,"#508943"),E===1)for(let g=0;g<3;g++)a(D,1.51,x,4.45,2.42,s[w===2?1:2],g*st/3);for(let g=-1;g<=1;g++)i(D+g*1.71,1.03,x+E*1.33,1.99,1.25,w===2?1:2),a(D+g*1.71,1.06,x,2.8,1.34,s[0])}t(S,A,P,4.2,26,5.58)}L(163.5,-86,1,1),L(160,291,1,2),L(139.5,214,-1,2);for(let[S,A,E,w]of[[125,-129,1,1],[216,-83,1,1],[102,217,-1,2],[207,289.5,1,2],[62,217,-1,2],[58,202,1,2]]){const I=E===1?0:st;o(S,2.37,A,9,4.74,1.26,_),o(S,4.49,A+E*1.28,10,.31,4.24,d),o(S,4.73,A+E*1.22,10.3,.19,4.5,_);for(let U of[-1,1])o(S+4.2*U,2.14,A+E*2.78,.38,4.3,.53,m),t(S+4.2*U,A+E*2.78,.39,.52,4.55);for(let U=-2;U<=2;U++)a(S+U*1.6,1.67,A+E*.66,1.51,3.2,f[1],I),o(S+U*1.6,1.32,A+E*.69,1.54,.115,.055,v);a(S,3.82,A+E*.68,6.46,.782,ke(w===1?"第一教学楼":"第二教学楼",720,90,"#fff4ce",p),I),t(S,A,9,1.32,4.77)}e(163,-83,34,21,0),e(159,303,61,25,0),e(140,206,42,21,0),e(92,230,4,102,0);for(const[S,A,E,w]of[[140,-110,19,7],[124,-124,23,5],[181,-126,15,5],[103,247,55,8],[110,265,43,6],[170,247,17,8],[208,247,27,8],[209,265,28,7],[191,202,47,6],[116,300,39,5],[212,300,46,5]]){o(S,.147,A,E,.27,w,v),o(S,.294,A,E-.43,.081,w-.45,"#78b750");for(let I=0;I<E/7;I++){const U=S-E/2+3.47+6.67*I;if(U>S+E/2-1.5)break;n(U,A,I%3===0?2:0,1.14);for(let P=0;P<3;P++)a(U,.717,A,4.1,1.81,s[1],P*st/3);i(U,.63,A+w/2-.35,3.1,1.08,I%3)}}for(const[S,A,E]of[[135,-59,1],[190,-60,1],[130,-112,-1],[181,-114,-1],[147,307,1],[175,302,1],[162,201,-1],[127,251,1],[198,260,-1],[101,261,-1]]){for(let w of[-1,1])o(S+w*1.14,.28,A,.146,.59,.76,_),o(S+w*1.14,.738,A-E*.35,.145,.79,.119,_);for(let w=-2;w<=2;w++)o(S,.557,A+.139*w,2.96,.097,.119,"#ab6b3c");for(let w=0;w<3;w++)o(S,.749+.17*w,A-.374*E,2.96,.136,.125,"#bd8050");t(S,A,2.96,.81,1.16),l(S,A,4.7,1.6,.114)}const T=new Uo(.328,.032,6,18);for(let[S,A]of[[54,295],[91,295],[181,297],[207,-78],[109,209],[202,211]]){for(let E=0;E<11;E++){const w=S+E*1.26,I=pe(["#db853e","#60abc3","#335165","#3a8269"]);for(let U of[-1,1])u(T,_,w,.394,A+U*.54,1,1,1,st/2),c(new ut(w,.39,A+U*.54),new ut(w,.76,A+U*.33),.029,I),c(new ut(w,.39,A+U*.54),new ut(w,.36,A),.029,_);o(w,.77,A,.059,.061,.78,I),o(w,.92,A-.3,.176,.098,.24,_),c(new ut(w,.76,A+.323),new ut(w,1.106,A+.43),.032,m),o(w,1.12,A+.43,.522,.073,.094,_)}t(S+6.3,A,13.36,1.88,1.14)}}function Xv(r,t,e,n){const{box:i,blob:s,card:o,pole:a,shade:l,add:c}=r,u="#43515a",h="#e6d6bc",f="#fff9e7",d="#126256",v=(I,U)=>new $e({map:ze(864,548,(P,O,D)=>{P.fillStyle=d,P.fillRect(0,0,O,D),P.fillStyle="#f8cc7c",P.fillRect(0,0,13,D),P.font="bold 53px Microsoft YaHei,sans-serif",P.fillText(U,46,70),P.font="23px Arial",P.fillText("JIANGNAN UNIVERSITY",505,64);for(const[x,[g,y]]of I.entries()){const C=106+x*144;P.fillStyle="#e8fffbab",P.fillRect(42,C,778,2),P.fillStyle=f,P.font="bold 65px Microsoft YaHei,sans-serif",P.fillText(g,51,C+96,615),P.font="bold 82px Arial",P.fillText(y,684,C+97)}})}),_=v([["东门","↑"],["文浩科学馆","←"],["行政楼","→"]],"蠡湖校区");function m(I,U,P,O){i(I,.24,U,.67,.45,2.65,h);for(const D of[-1,1])i(I,1.47,U+D*.93,.129,2.76,.13,u);i(I,2.17,U,.16,1.48,2.34,u),i(I,2.946,U,.26,.08,2.47,"#be9f66"),o(I+.086,2.17,U,2.29,1.44,v(O,P),st/2),o(I-.086,2.17,U,2.29,1.44,_,-st/2),l(I,U,3.6,5,.085),t(I,U,.6,2.57,2.97)}m(414,-14,"东门",[["公益图书馆","↑"],["文浩科学馆","→"],["行政楼","←"]]),m(277,12,"江南大道",[["百年九鼎","↑"],["公益图书馆","↑"],["第一教学楼","→"]]),m(220,-8.05,"馆前广场",[["公益图书馆","↑"],["第一教学楼","→"],["湖畔花园","←"]]),m(95,22,"公益图书馆",[["图书馆东入口","↑"],["小蠡湖","↖"],["曲水桥","↖"]]);const p=ke("人 行 通 道",700,160,f,d),M=ke("江南大学  ·  东门",1024,160,"#fffddd","#235358","KaiTi,serif"),R=ke("↑",128,152,"#daffdd","#078571"),b=new Oe,L=[],T=[];function S(I,U){L.push(...I),T.push(...new Qt(U).toArray())}for(let I=0;I<30;I++){const U=I*2.39996,P=.56+.62*I/30,O=(x,g=0)=>[Ot(U)*x*P+Pt(U)*g,x*(1.42-(.37+.64*I/30)*x),Pt(U)*x*P-Ot(U)*g],D=["#3c8033","#779c27","#286037","#88b536"][I%4];for(let x=1;x<16;x++){const g=x/16;for(let y of[-1,1])S(O(g),D),S(O(g+.09),D),S(O(g+.16,.152*y*Pt(st*g)),I%2?"#98c850":"#5b9b30")}}b.setAttribute("position",new oe(L,3)),b.setAttribute("color",new oe(T,3)),b.computeVertexNormals();const A=new $e({vertexColors:!0,side:We}),E=new sn({map:ze(128,256,(I,U,P)=>{I.fillStyle="#666875",I.fillRect(0,0,U,P),I.fillStyle="#2d3940";for(let O=0;O<12;O++)for(let D of[10,69])I.fillRect(D,8+20*O,49,13)})}),w=new $e({map:ze(288,688,(I,U,P)=>{I.fillStyle="#166859",I.fillRect(0,0,U,P),I.fillStyle="#e9bf6a",I.fillRect(0,0,U,18),I.fillStyle="#fef8df",I.textAlign="center",I.font="bold 135px KaiTi,serif",Array.from("江南大道").forEach((O,D)=>I.fillText(O,144,155+135*D)),I.font="28px Arial",I.fillText("JIANGNAN AVE",144,638)})});for(let I of[-1,1]){for(const P of[6.54,12.7,17.46])s(458,.61,P*I,.196,.45,.196,"#654333"),c(b,A,458,.74,P*I,1.12,1.12,1.12,I*P);const U=32.3*I;for(let P=-5;P<=5;P++)i(443.19,2.06,U+P*.734,.19,3.97,.074,"#88634a");i(443.52,3.62,U,.24,.81,7.95,h),o(443.66,3.59,U,4.83,.71,M,st/2);for(let P=0;P<4;P++){const O=I*(16.9+P*3.31);if(i(433.47,.56,O,.18,.77,.49,"#d1d1ca"),i(433.57,.74,O,.05,.106,.477,"#52ceb4"),o(433.61,.51,O,.245,.282,R,st/2),i(432.5,.472,O,.82,.068,.486,"#90afba"),P!==3)for(let D=0;D<8;D++)i(435.43,.065,O+I*(.49+D*.334),2.91,.012,.181,f)}i(433,2.21,27.34*I,.15,4.42,.151,u),i(433,4.03,25.35*I,.22,.77,4.07,h),o(433.12,4.03,25.35*I,3.84,.685,p,st/2),t(433,27.34*I,.2,.2,4.42);for(let P of[395,354,307,284])i(P,4.82,I*14.31,.109,.08,1.36,u),o(P,4.09,I*14.23,.603,1.42,w,st/2),o(P-.015,4.09,I*14.23,.603,1.42,w,-st/2);for(let P=282;P<=397;P+=11)o(P,.065,25.54*I,.49,.76,E,0,-st/2),!(P>332&&P<344)&&(i(P,.191,I*15.2,.63,.13,.43,u),i(P,.268,I*15.2,.52,.04,.35,"#fff3bc"));for(let P=0;P<15;P++){const O=102+8.4*P,D=19.34*I;for(let x=0;x<3;x++){const g=x*Yn/3;a(new ut(O+Ot(g)*1.31,.08,D+Pt(g)*1.31),new ut(O,2.43,D),.061,"#86613f")}a(new ut(O,2.15,D),new ut(O,2.32,D),.325,"#535e4a"),P%3===0&&o(O,.089,17.26*I,.65,.92,E,0,-st/2)}for(const P of[116,155.53,195.06]){for(let O=0;O<16;O++){const D=P-14.96+O*1.99;for(let x of[2.43,8.31])x===2.43&&Math.abs(D-155.5)<5||o(D,.57,x*I,2.19,.771,n[x>6?1:0],st/2)}for(let O=0;O<4;O++){const D=P-11.77+O*7.81;for(let x=0;x<3;x++)o(D,.87,I*6.35,2.08,1.54,e[1],x*st/3)}}for(let P=0;P<7;P++){const O=101.3+P*19;i(O,.34,1.93*I,.46,.52,.41,u),i(O,.646,1.93*I,.45,.15,.399,f),i(O,.745,1.93*I,.54,.08,.51,"#505e65"),t(O,I*1.93,.46,.42,.78)}for(let P=0;P<9;P++){const O=I*(1.55+3.1*P);i(86,.072,O,16,.012,.085,"#abada8"),P>1&&i(85,.079,O,.32,.012,.32,"#777d7c",st/4)}for(let P of[79,90.8,94])i(P,.073,I*14,.18,.013,28,"#a39b8c");for(let P of[98,136,174.5,215])i(P,.097,I*6.2,.28,.028,6.6,"#b09f85");for(let P of[99,142,211,252,316,379]){let O=I*(P<270?24.6:28.9);i(P,.58,O,.78,1.08,1.66,u);for(let D of[-1,1])i(P,.47,O+D*.4,.82,.73,.67,D===1?"#468990":"#4f7465"),i(P,.956,O+D*.4,.82,.18,.56,"#192b34");i(P,1.18,O,.93,.1,1.83,h),t(P,O,.8,1.66,1.24)}}}function qv(r,t,e,n,i,s,o){const{add:a,box:l,card:c,blob:u,shade:h,pole:f}=t,d=nc.stone,v="#e9d8c3",_="#667985",m="#a4b1b0",p=new gn(1,1,1,104);a(p,"#d4cfba",d,.067,0,16.67,.146,16.67);const M=rs("brick");M.repeat.set(8,8),a(p,new sn({map:M,color:"#d9dfdf"}),d,.087,0,16.38,.129,16.38);for(let D of[12.4,15.77])a(new Gs(D-.14,D,112),"#8a928e",d,.158,0,1,1,1,0,-st/2);h(d,0,21,26,.165),a(p,"#689142",d,.25,0,4.6,.47,10.68);const R=new Zl(1,1);for(let D=0;D<74;D++){const x=Yn*D/74,g=d+4.68*Ot(x),y=10.62*Pt(x);a(R,pe(["#946451","#a97353","#775346","#b1755d","#ca986c"]),g,.35,y,.51+rt()*.18,.37+rt()*.1,.61,rt()*st,.1,rt()*.2),D%2===0&&e(g,y,1,1,.66)}e(d,0,7.78,17.95,.85);for(let D=0;D<28;D++){let x=D*Yn/28;const g=d+3.47*Ot(x),y=8.92*Pt(x);for(let C=0;C<3;C++)c(g,.84,y,2.7,1.32,o[1],C*st/3);(D<14||D>19)&&i(g,.89,y,1.86,.88,Math.abs(y)>5?0:D%2)}for(let D of[-1,1])for(let x=0;x<4;x++){let g=d-1.32+x*.46,y=D*(6.3+rt());for(let C=0;C<3;C++)c(g,D===1?1.63:2.11,y,4.89,D===1?3.3:4.56,o[x%2],C*1.03)}const b=[[-5.18,.1],[-5.55,.77],[-5.42,1.7],[-4.92,2.49],[-4.63,2.72],[-4.31,3.33],[-3.22,3.46],[-2.77,3.28],[-1.09,3.38],[-.32,3.23],[1.37,3.44],[1.96,3.29],[3.81,3.48],[4.36,3.33],[4.68,2.86],[4.82,2.22],[5.62,.77],[5.7,.48],[5.14,.11],[3.9,.02],[1.88,.1],[-1.4,.05],[-3.3,.13]];let L=[[-1.34,.8],[-.81,.985],[.42,1],[.93,.965],[1.23,.899],[1.28,.77]],T=[],S=[],A=[];const E=L.map(([D,x],g)=>b.map(([y,C])=>[D+(g>=4?0:.22*(rt()-.5)),1.76+(C-1.76)*x+(g===5?0:.138*(rt()-.5)),-y*x]));function w(D,x,g,y){for(let C of[D,x,g])T.push(...C),S.push((-C[2]+.4*C[0])/3.7,(C[1]+.12*C[0])/3.7),A.push(y,y,y)}for(let D=0;D<b.length;D++){const x=(D+1)%b.length;for(let g=0;g<L.length-1;g++){let y=E[g],C=E[g+1],B=g===4?.96:.7+rt()*.27;w(y[D],y[x],C[x],B),w(y[D],C[x],C[D],B*.974)}w(E[5][D],E[5][x],[1.28,1.7,0],1),w(E[0][D],E[0][x],[-1.41,1.7,0],.89)}let I=new Oe;for(let[D,x,g]of[["position",T,3],["uv",S,2],["color",A,3]])I.setAttribute(D,new oe(x,g));I.computeVertexNormals();const U=rs("rock"),P=U.image.getContext("2d");for(let D=0;D<420;D++){let x=rt()*512,g=rt()*512;P.strokeStyle=pe(["#fffae527","#6f482b17","#9d69331f"]),P.lineWidth=rt()*3.9,P.beginPath(),P.moveTo(x,g);for(let y=0;y<12;y++)x+=rt()*8-3,g+=rt()*7,P.lineTo(x,g);P.stroke()}Ie(r,I,new sn({map:U,vertexColors:!0,side:We}),d,.49,0),e(d,0,2.76,10.66,3.98);const O=ze(2048,560,(D,x,g)=>{D.font="500 465px STXingkai,华文行楷,KaiTi,STKaiti,serif",D.textAlign="center",D.textBaseline="middle";for(let[y,C]of[..."江南大学"].entries())D.save(),D.translate([269,791,1256,1767][y],[300,291,319,290][y]),D.rotate([-.06,-.08,.027,-.11][y]),D.transform(.953,0,-.116,[.93,1,.81,.99][y],0,0),D.fillStyle="#fff1bb",D.fillText(C,4,7),D.fillStyle="#37293a",D.fillText(C,0,0),D.fillStyle="#162037",D.fillText(C,1,-4),D.restore()});c(d+1.296,2.256,0,8.02,2.19,new $e({map:O,transparent:!0,depthWrite:!1}),st/2);for(let D=0;D<22;D++){let x=(D+.5)*Yn/22,g=d+15.49*Ot(x),y=15.49*Pt(x);Math.abs(Ot(x))<.29||(l(g,.39,y,.39,.47,.39,"#dedaca",-x),l(g,.518,y,.417,.128,.416,_,-x),l(g,.62,y,.49,.125,.49,v,-x),h(g,y,1.29,1.29,.166),e(g,y,.41,.41,.622))}for(let D of[-1,1]){for(let x=0;x<16;x++){const g=(x-7)*.065,y=457+.99*Ot(g),C=D*(6.4+x*.77);u(y,.27,C,1.93,.3,.8,"#569242"),i(y-.94,.62,C,2.54,1.01,x%4===0?2:0)}for(let x=0;x<14;x++){let g=D*(1.07+x*.55),y=436+3.71*Math.sqrt(1-g*g/95);i(y,.859,g,1.3,.905,x<6?1:0)}for(let x=0;x<4;x++){let g=D*(26.24+x*2.86);n(448+x*2.8,g,x%2===0?0:2,1.48)}}for(let D=-8;D<=8;D++){let x=D*1.26;i(462,.64,x,1.88,1.11,Math.abs(D)<3?2:0),i(462.61,.65,x,1.66,.89,Math.abs(D)<3?0:1)}l(462,.19,0,3.24,.37,22.82,"#619e35"),l(463.54,.133,0,.26,.26,23,v);for(let D of[-1,1]){let x=D*32.3;l(435,1.94,x,15,3.86,7.6,v),e(435,x,15,7.6,4),l(435,2.17,x,15.23,1.72,7.72,_);for(let g=-2;g<=2;g++)c(435+2.9*g,2.16,x-D*3.88,2.78,1.55,s[1],D>0?st:0);for(let g=-1;g<=1;g++)c(442.65,2.16,x+2.4*g,2.24,1.55,s[0],st/2);l(435,4.03,x,18,.68,9.72,_),l(435,4.45,x,18.41,.19,10.13,v),l(437,5.75,x,10,.58,9.54,v);for(let g of[-1,1])l(441.67,3,x+g*4.52,.66,6,.62,v),e(441.67,x+g*4.52,.66,.62,6);l(435,5.74,x+D*11,3.23,.6,14,v),l(435,2.8,x+D*17.5,3.3,5.67,.56,v),l(435,.95,x+D*14,1.2,1.9,20,_),c(442.71,3.43,x,3.3,.61,ke("江南大学   东门",880,132,"#294738"),st/2);for(let g=0;g<4;g++){let y=D*(16.9+g*3.31);l(432,.48,y,2.9,.96,.46,_),l(432,1,y,2.94,.09,.49,m),l(433.08,1.34,y,.15,.65,.24,_),l(433.2,1.65,y,.086,.32,.31,"#195c68"),l(433.25,1.69,y,.039,.12,.208,"#81f5b0"),e(432,y,2.9,.49,1.15)}for(let g of[0,1]){const y=421+24*g,C=D*26.4;f(new ut(y,0,C),new ut(y,5.91,C),.087,_),l(y,5.15,C,1.34,.098,.15,_);for(let B of[-1,1])l(y+B*.54,5.31,C,.52,.2,.23,v,0,0,-.2)}for(let g=0;g<21;g++){let y=419+g*1.97,C=D*29.19;if(!(y>425&&y<445)){l(y,.49,C,.082,.97,.09,m),l(y,.92,C,1.98,.087,.09,v);for(let B=0;B<5;B++)l(y-.77+.38*B,.55,C,.04,.67,.039,v)}}for(let g=0;g<9;g++)n(404+g*7.2,D*(40+rt()*5),g%3===0?2:1,1.52);for(let g=0;g<7;g++){for(let y=0;y<3;y++)c(415,.74,D*(1+g*2.1),3.3,1.62,o[1],y*st/3);i(415.8,.83,D*(1+g*2.05),2.92,1.12,g%3)}}}function Yv(r,t,e){const{box:n,pole:i,add:s,blob:o,card:a,shade:l}=t,c=nc.ding,u="#352e29",h="#454d43",f="#a28356",d="#884839",v="#a46752",_=(b,L,T,S)=>n(c,b,0,L,T,L,S);e(c,0,14.64,14.64,1.89),e(c,0,3.5,3.5,4.98),l(c,0,23,23,.089),_(.23,15.75,.36,"#d3c3a9"),_(.52,14.7,.59,d),_(.815,14.86,.078,v);const m=new Nn({uniforms:{clock:{value:0}},vertexShader:`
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
      }`});_(.867,14.24,.048,m),_(1.11,10.3,.64,d),_(1.44,10.42,.09,v),_(1.496,9.87,.028,m),_(1.71,2.74,.46,d),_(1.96,2.92,.11,v);const p=ze(1536,650,(b,L,T)=>{b.fillStyle="#373b2e",b.fillRect(0,0,L,T);for(let S of[-1,1]){b.save(),b.translate(L/2,0),b.scale(S,1);for(let A=0;A<10;A++){let E=A*74+4;for(let w of[22,541])b.lineJoin="round",b.strokeStyle="#847858",b.lineWidth=9,b.beginPath(),b.moveTo(E,w),b.lineTo(E+58,w),b.lineTo(E+58,w+69),b.lineTo(E+15,w+69),b.lineTo(E+15,w+19),b.lineTo(E+39,w+19),b.lineTo(E+39,w+54),b.stroke()}for(let A of[0,1,2])b.strokeStyle=["#1a211b","#847555","#575a44"][A],b.lineWidth=[38,24,15][A],b.stroke(new Path2D("M30 479 V192 H102 V412 H228 V350 H166 V266 H288 L338 323 H463 L482 295 H627 V375 H546 V419 H698 V246 H500 L434 171 H227 V205 H397 L445 255 H306 M625 209 H536 V149 H692 M172 201 V126 H39 M111 479 H271 L339 389 H378 V485 H322 M424 392 V462 H484 L498 497 H698"));b.restore()}});for(let b of[-1,1]){a(c+b*1.065,3.745,0,2.34,.942,new sn({map:p}),b*st/2);for(let T of[-1,1]){let S=b*.737,A=c+T*.879;i(new ut(A,2,S),new ut(A,3.24,S),.176,u);for(let E of[2.09,2.27,2.89,3.12])o(A,E,S,.209,.07,.21,h)}const L=b*1.11;for(let T of[-1,1])n(c+T*.51,4.57,L,.139,.69,.176,h);n(c,4.88,L,1.15,.16,.186,u);for(let T=-3;T<4;T++){let S=c+T*.255;n(S,3.76,b*1.21,.107,.54,.069,h,0,0,T*.24)}for(let T of[-1,1]){let S=c+b*.96,A=T*.59;n(S,3.72,A,.092,.78,1.03,h);for(let E of[-1,1])n(S+b*.117,3.74,A+E*.54,.092,.92,.042,h);o(S+b*.13,3.71,A,.081,.07,.071,f)}}for(let b=0;b<4;b++){let L=b*st/2;for(let T=-5;T<=5;T++)n(c+Ot(L)*7.371+Pt(L)*T*1.29,.55,Pt(L)*7.371-Ot(L)*T*1.29,.079,.47,.018,"#674137",-L);for(let T=-4;T<=4;T++)n(c+Ot(L)*5.162+Pt(L)*T*1.2,1.14,Pt(L)*5.162-Ot(L)*T*1.2,.05,.6,.021,"#623e38",-L)}n(c,3.75,0,1.89,1.14,2.39,u);for(let b of[3.22,4.17,4.31])n(c,b,0,2.09,.128,2.65,h);a(c+7.46,.57,0,2.22,.47,ke("百 年 九 鼎",720,137,"#403327","#d9c598","KaiTi,serif"),st/2);for(let b=0;b<4;b++){const L=b*st/2,T=Ot(L),S=Pt(L);for(let A of[-1,0,1]){const E=c+T*5.29-S*3.1*A,w=S*5.29+T*3.1*A;n(E,1.272,w,.22,.22,.32,h,-L),i(new ut(E,1.29,w),new ut(E+.253*T,1.29,w+.253*S),.092,f)}for(let A=-6;A<=6;A++)n(c+T*7.628-S*1.17*A,.432,S*7.628+T*1.17*A,.419,.058,1.142,"#c1aa91",-L)}const M=new Xl(new En(1,6,5),new $e({color:"#d0faff",transparent:!0,opacity:.82,depthWrite:!1}),480);r.add(M),M.frustumCulled=!1;const R=new Fe;return(b,L,T)=>{if(m.uniforms.clock.value=b,M.visible=Math.hypot(L.x-c,L.z)<95,!!M.visible){M.count=T?480:240;for(let S=0;S<M.count;S++){let A=S%24*st/12,E=(S/M.count+b*1.65)%1,w=4.36-2.31*E;R.position.set(c+w*Ot(A),1.5+E*(1-E)*(3.76+.86*Pt(b*2+A*4)),w*Pt(A)),R.scale.set(.024,.045,.024),R.updateMatrix(),M.setMatrixAt(S,R.matrix)}M.instanceMatrix.needsUpdate=!0}}}function jv(r,t,e,n,i,s,o,a,l){const{add:c,box:u,card:h,blob:f,shade:d,pole:v}=t,_="#fff9ea",m="#edddc5",p="#465662",M="#365064",R="#7d8b90",b="#d6c8b1",L=Qh(),T=ze(256,256,x=>{x.fillStyle="#9097a1",x.fillRect(0,0,256,256);for(let g=0;g<33e3;g++)x.fillStyle=g%3?"#2838432a":"#fffcf541",x.fillRect(rt()*256,rt()*256,rt()*2.8,rt()*2.4)});T.wrapS=T.wrapT=zs;const S=new sn({map:T});S.onBeforeCompile=x=>{x.vertexShader=`varying vec2 worldTile;
`+x.vertexShader.replace("#include <project_vertex>",`
 worldTile=(instanceMatrix*vec4(transformed,1.)).xz*.32;
 #include <project_vertex>`),x.fragmentShader=`varying vec2 worldTile;
`+x.fragmentShader.replace("#include <map_fragment>","diffuseColor *= texture2D(map,worldTile);")};for(let[x,...g]of rc)for(let y=1;y<g.length;y++){let[C,B]=g[y-1],[H,W]=g[y],ct=Math.atan2(H-C,W-B),ht=Math.hypot(H-C,W-B);x<8?s((H+C)/2,(B+W)/2,x,ht+x*.55,ct):u((C+H)/2,.022,(B+W)/2,x,.052,ht+1.65,S,ct)}for(let x of[267,405]){const g=x===267?13:8;for(let y=-279;y<=210;y+=6)Math.abs(y)>30&&u(x,.054,y,.117,.008,3,_);for(let y of[-1,1]){for(let C=-4;C<=4;C++)u(x+C*(g-1)/9,.056,y*29,.56,.011,4.36,_),u(x+y*(g*.5+2.43),.056,y*21+C*.94,4.37,.011,.44,_);for(let C of[-1,1])u(x+C*(g*.5-.21),.061,y*72,.08,.012,79,_),s(x+C*(g*.5+1.63),y*75,2.64,84,0)}}s(83,-14,21,121,0),s(168,0,170,19.49,0),s(241.95,0,37.12,58,0),s(172,-75,170,10,0),s(337,0,14,13,0),s(344,-43,112,10,0),s(346,44,106,13,0),s(47,82,45,6,0),u(437,.017,0,59,.056,46,S),u(468,.016,0,11,.057,531,S);for(let x=-50;x<=50;x++)Math.abs(x)>21&&u(468,.048,x*5,.11,.011,2.49,_);for(let x=-108;x<=108;x+=5)Math.abs(x)>26&&u(468,.048,x,.11,.011,2.49,_);u(338,.078,0,6.48,.078,12.6,b);for(let x=0;x<3;x++)u(339,.135+x*.18,0,3.72-x*.39,.19,7.81-x*.38,m);e(339,0,3.8,7.81,.618);const A=[],E=ze(384,256,x=>{x.fillStyle="#e63328",x.fillRect(0,0,384,256);for(let[g,y,C]of[[63,65,37],[124,16,12],[149,49,12],[150,86,12],[122,116,12]]){x.fillStyle="#ffdf55",x.beginPath();for(let B=0;B<10;B++){let H=B*st/5-st/2,W=B%2?C*.4:C;x.lineTo(g+Ot(H)*W,y+Pt(H)*W)}x.fill()}});for(let x=-1;x<=1;x++){let g=x*2.71,y=x?8.7:9.64;if(v(new ut(339,.5,g),new ut(339,y,g),.088,R),e(339,g,.2,.2,y),f(339,y,g,.154,.154,.154,"#e9c65b"),!x){const C=new Zn(3.9,2.6,25,8),B=Ie(r,C,new sn({map:E,side:We}),340.39,y-1.66,g-1.38);B.rotation.y=.78,A.push(B)}}for(let x of[-1,1]){for(let g=0;g<14;g++)u(294+g*7.8,.058,21*x,3.51,.012,.1,_);for(let g of[304,370])for(let y of[1,-1])u(g,.084,x*21+y*4.91,56,.18,.24,b),u(g,.083,x*21+y*4.73,56,.14,.077,_);for(let g=0;g<27;g++)u(99.4+g*4.74,.079,x*17.86,4.69,.15,.37,m);if(x===1)for(let g=0;g<5;g++)u(337.95+g*.08,.076,0,.043,.036,30.95,"#d2a65a")}function w(x,g,y=5.25){const C=(B,H=0,W=0)=>new ut(x+H,B,g+W);v(C(0),C(1.24),.245,p),v(C(1.1),C(y-.41),.122,_);for(let B=0;B<6;B++)v(C(.18+B*.18),C(.23+B*.18),.26,R);for(let B of[-1,1])for(let H of[-1,1])v(C(y-.9),C(y,B*.4,H*.4),.041,M);f(x,y-.34,g,.25,.31,.25,"#fffae1"),f(x,y,g,.75,.094,.75,M),d(x,g,1.6,1.61,.089),e(x,g,.4,.4,y)}function I(x,g,y){for(let C of[-1,1])u(x+C*1.1,.28,g,.18,.49,.6,p);for(let C=-2;C<=2;C++)u(x,.526,g+C*.13,2.83,.098,.11,"#ac6746");for(let C=0;C<3;C++)u(x,.71+C*.132,g+y*.28,2.84,.11,.089,"#a76347");d(x,g,4,1.53,.09),e(x,g,2.85,.61,.92)}for(let x of[-1,1]){for(let g of[284,307,329,354,372,395])w(g,x*15,5.71),g!==329&&g!==354&&I(g,x*14.56-2*x,x);for(let g=279;g<404;g+=8){if(g>321&&g<363)continue;const y=x*29.8;n(g,y,g%3===0?2:0,1.34);for(let C=0;C<3;C++)h(g,.81,y,6.55,2.16,a[1],C*st/3)}for(let g of[304,370])for(let y=0;y<2;y++){let C=x*(14.71+y*.68);u(g,.12,C,54,.16,.21,b)}for(let g=0;g<3;g++){const y=116+g*39.53;u(y,.125,x*5.39,32.1,.21,7.39,b),u(y,.238,x*5.39,31.86,.12,6.93,"#6aa440");for(let C=0;C<5;C++){let B=y+6.26*(C-2);for(let H=0;H<4;H++){let W=x*(2.43+1.43*H);h(B,.55,W,6.57,1.04,l[(g+C+H)%3])}for(let H of[-1,1])u(B,.38,x*(5.4+3.27*H),.56,.52,.56,m)}}for(let g=103;g<=222;g+=12)w(g,x*10.2);for(let g=102;g<=220;g+=8.4){n(g,x*19.34,pe([0,0,1,3,2]),1.28);for(let y=0;y<3;y++)h(g,.78,x*19.32,5.28,2.56,a[1],y*st/3)}for(let g=0;g<5;g++){const y=224+g*7.3;I(y,x*19,x),I(y,x*26,x),u(y,.16,x*22.52,4.69,.22,4.85,b),n(y,x*22.5,0,.87)}for(let g=0;g<4;g++){let y=288+g*33;for(let C=-2;C<=2;C++)i(y+C*1.42,.48,x*15.2,1.84,.89,C===0?1:0)}}for(let x of[-1,1]){for(let g=0;g<10;g++){const y=92+g*14;u(y,.075,9.69*x,13.72,.08,.14,b)}for(let g=1;g<6;g++)u(84,.15,x*3.2*g,.47,.34,.47,b),u(84,.382,x*3.2*g,.5,.14,.5,_),e(84,x*3.2*g,.5,.5,.45)}const U=(x,g,y,C,B,H=m)=>{u(x,B*.5,g,y,B,C,H),e(x,g,y,C,B),u(x,B-.42,g,y+.59,.18,C+.67,p),u(x,B+.08,g,y+.86,.55,C+.91,_),u(x,.62,g,y+.37,1.19,C+.47,b),d(x,g,y*1.54,C*1.51,.082)};U(328,-82,76,48,17.56),U(315,-55,50,7,16.53),U(353,-54,22,7,15.1),U(316,-81,47,34,19,b);for(let x=0;x<3;x++)P(322,-51.38,7,2,1.6+4.41*x,3.3,0,1),P(305,-51.41,26,7,1.6+4.41*x,3.3,0,0);for(let x=0;x<3;x++)P(340,-50.36,32,9,1.19+x*4.26,3.56,0,1),u(339.6,4.98+x*4.29,-50.22,32,.22,.51,p);u(341,16.28,-50.89,49,1.93,9.64,m),u(341,17.3,-50.89,49,.17,9.64,p),u(359.45,9.87,-49.98,7.52,10.86,1.16,"#b65431");for(let x=0;x<2;x++)u(359.88,6.56+x*3.95,-48.1,8.66,.6,2.48,_,0,0,x?.453:-.453),u(359.88,7.42+x*3.95,-46.91,8.66,.64,.18,m,0,0,x?.453:-.453);u(363.6,8.1,-48.65,2.81,16.14,5.4,m),e(363.6,-48.65,2.81,5.4,16);for(let x=0;x<7;x++)e(329+x*4.16,-44.13,.43,.48,4.31);e(359.88,-48.1,8.66,3.6,12);for(let x=0;x<5;x++){let g=332.77+x*3.91;u(g,1.82,-49.94,3.64,3.64,.37,M);for(let y of[-1,1])h(g+.85*y,1.83,-49.73,1.59,3.34,L[0]),u(g+.21*y,1.65,-49.66,.047,.92,.081,"#deb066")}for(let x=0;x<2;x++)for(let g=0;g<3;g++)u(364.25,13.13+x*.63,-49.22+g*.71,1.8,.41,.43,p);u(319.6,8.14,-48.61,3.64,16.09,5.34,m),e(319.6,-48.61,3.64,5.34,16.1),u(341.75,4.32,-46.95,27.3,.48,7.2,p);for(let x=0;x<7;x++)u(329+x*4.16,2.14,-44.13,.42,4.31,.46,_);for(let x=0;x<5;x++)h(363.6,13.36-x*1.45,-45.88,1.53,1.53,ke("文浩科学馆 ".charAt(x),160,160,"#573f2b","","KaiTi,serif"));for(let x=0;x<9;x++)u(366.17,8.93,-65-x*4.46,.28,16.7,.81,_);for(let x of[-58,-63,-77,-90]){u(366.32,11,x,1.13,11.62,3.2,b);for(let g=0;g<9;g++)u(366.92,8+g*.92,x,.13,.13,2.73,p)}for(let x=0;x<3;x++)P(364.19,-54.52,6,2,1.1+x*4.32,3.21,st/2,1),u(364.36,4.38+x*4.32,-54.32,.66,.23,6.61,p),P(366.2,-80,40,9,1.93+x*4.53,2.54,st/2,1),P(289.88,-81,42,10,2+x*4.53,2.53,-st/2,1),P(328,-106.13,69,16,2+x*4.52,2.53,st,1);for(let x=0;x<5;x++)P(337,67.45,79,19,1.08+x*3.7,2.36,0,0),P(369,115.62,15,4,1.08+x*3.7,2.36,0,0);function P(x,g,y,C,B,H,W,ct){for(let ht=0;ht<C;ht++){let et=(ht+.5-C/2)*y/C;h(x+Ot(W)*et,B+H/2,g-Pt(W)*et,y/C-.15,H,L[ct],W)}}U(337,59,83,16.55,19.4),U(370,83,17,65,19.44),U(344,86,7,55,19.32);for(let x of[85,110])U(354,x,15,7,19.3);U(315,74,33,12,12.9);for(let x=0;x<5;x++)P(337,50.63,80,23,1.12+x*3.72,2.47,st,0),P(378.61,83,61,18,1.13+x*3.72,2.53,st/2,0),u(337,3.53+x*3.72,50.24,82,.18,1.01,p),u(379,3.53+x*3.72,83,1.16,.18,64,p);for(let x=0;x<5;x++)P(295.37,59,15.4,4,1.12+x*3.72,2.48,-st/2,0),P(340.39,90.6,44,11,1.12+x*3.72,2.48,-st/2,0),P(361.37,75,13,3,1.12+x*3.72,2.48,-st/2,1),P(361.37,97,16,4,1.12+x*3.72,2.48,-st/2,1);for(let x=-6;x<=6;x++)u(337+x*6.72,9.6,50,.64,19.1,1.73,_);for(let x=-4;x<=4;x++)u(379,9.6,83+x*7.5,1.78,19.1,.68,_);u(339,9.64,49.66,15.6,19.21,1.13,p);for(let x=0;x<5;x++)P(339,48.99,14,4,1.08+3.69*x,2.96,st,1);u(339,4.26,46.93,17,.52,6.81,m),h(339,6.22,48.86,7,1.78,ke("行 政 楼",702,164,"#fff1cc","#334854"),st);for(let x=0;x<5;x++)P(377.1,50.62,4.4,2,1.2+3.73*x,2.5,st,0);for(let x=0;x<5;x++){for(let g of[106.42,113.58])P(354,g,14.7,4,1.19+x*3.7,2.39,g>110?0:st,0);P(344,113.62,6.1,2,1.19+x*3.7,2.39,0,0)}for(let x=0;x<3;x++)P(315,80.18,31,9,1.22+x*3.94,2.54,0,2),P(298.32,74,11,3,1.22+x*3.94,2.54,-st/2,2);for(let x of[132,181]){for(let g of[-1,1])for(let y of[-1,1])v(new ut(x+7*y,0,52+2.7*g),new ut(x+7*y,3.61,52+2.7*g),.14,_);for(let g=0;g<=14;g++)u(x-7+g,3.8,52,.17,.28,6.44,m);for(let g of[-1,1])u(x,3.52,52+g*2.67,15,.4,.18,_),I(x,52+g*1.99,g)}for(let x=0;x<210;x++){let g=84+rt()*368,y=rt()*219-106;Math.abs(y)<32||Math.abs(g-267)<13||Math.abs(g-405)<10||Math.abs(y-52)<6||Math.abs(y+71)<7||Math.abs(y+39)<5||Xn(g,y,1.2)||g<126&&y>51||g<102||g>277&&g<389||y<-69&&g<263||[99,151,215].some(C=>Math.abs(g-C)<5)||n(g,y,pe([0,0,1,2,3]),.88+rt()*.96)}for(let x of[-1,1])for(let g=0;g<6;g++)n(3,x*(26+g*10),g%3?1:2,1.46);for(let x of[-113,-74,86,110])for(let g=283;g<402;g+=10)g>=290&&x!==-113&&g<381||n(g,x,0,1.37);const O=new Uo(.32,.037,6,24);for(let x=0;x<16;x++){let g=109+x*1.57,y=-78.5,C=pe(["#089fa5","#eb9934","#527aaf"]);for(let B of[-1,1])c(O,p,g,.385,y+B*.59,1,1,1,st/2),v(new ut(g,.38,y+B*.59),new ut(g,.81,y+B*.33),.031,C),v(new ut(g,.38,y+B*.59),new ut(g,.39,y),.032,p);u(g,.81,y,.064,.062,.8,C),u(g,.95,y-.29,.19,.08,.27,M),v(new ut(g,.79,y+.34),new ut(g,1.19,y+.42),.032,R),u(g,1.19,y+.42,.53,.065,.07,p)}e(120.8,-78.5,24,2,1.13),Gv(r,t,e,L,i),qv(r,t,e,n,i,L,a);for(let x=0;x<530;x++){const g=95+rt()*159,y=59+rt()*83;if(!(Xn(g,y,1.7)||ts(g,y+2)||g<124&&y<98))if(x%2)n(g,y,pe([0,0,1,3,2]),.88+rt()*1.21);else{for(let C=0;C<3;C++)h(g,.89,y,4.5,2.31,a[x%3],C*st/3);x%4===0&&i(g+.5,.51,y,2.66,1.1,2)}}for(let x=288;x<392;x+=5)for(let g of[-112,119])Xn(x,g,1.4)||n(x,g,pe([0,1,3]),1+rt()*.83);for(let x of[-1,1])for(let g=0;g<16;g++){const y=x*(31.5+g*5.9);for(let C of[414,425,452])Math.abs(y)<49||Xn(C,y,1.2)||n(C+rt()*4,y,g%5===0?2:1,.94+rt()*.97)}for(let x of[135,188,232]){const g=x===135?95:x===188?119:121;I(x,g,1),w(x+2.9,g)}for(let x of[-1,1]){u(155.5,.39,x*3.61,9.86,.51,3.74,m),u(155.5,.67,x*3.61,9.4,.16,3.39,"#98af72");for(let g=-2;g<=2;g++)i(155.5+g*1.68,1.02,x*3.53,2.23,1.1,0);e(155.5,x*3.61,9.86,3.74,.74)}u(483,.018,0,18.9,.052,531,S),u(502,.018,0,14.4,.052,531,S),u(528,.018,0,73,.052,19,S),s(512,0,5,530,0);for(let x of[-1,1]){for(let g=0;g<22;g++){const y=x*(17+g*11.5);for(let C of[475,493.6,516])if(!(C===475&&g<2)){n(C,y,g%4===1?1:0,1.27+.26*Pt(g*3));for(let B=-1;B<=1;B++)h(C,1.01,y+3.5*B,5.11,2.54,a[0],st/2)}g%2===0&&w(510,y,8.27)}for(let g=0;g<44;g++){let y=x*(13.5+5.7*g);for(let C of[480,484.3,488.6,499.5,504])u(C,.051,y,.11,.009,2.67,_)}for(let g=0;g<17;g++)u(480+g*1.65,.061,x*12,.94,.011,4.16,_);for(let g of[473.5,478.6,492.6,494.6,509.3])u(g,.103,139*x,.27,.209,250,b);for(let g=45;g<255;g+=37){const y=14+g%5*3;U(552,g*x,30,27,y,"#d3d6c9");for(let C=1;C<y-1;C+=3.15)P(536.83,g*x,23,7,C,2.05,-st/2,0)}s(87,x*32,15,22,0);for(let g=0;g<=7;g++)u(88,.077,x*(23+2.62*g),5.4,.014,.129,_);for(let g=0;g<7;g++)u(85.91,.148,x*(24.31+2.62*g),.18,.18,1.32,p)}for(let x=-55;x<=55;x+=10)Math.abs(x)>10&&n(530,x,1,1.55);Xv(t,e,a,l);const D=Yv(r,t,e);return(x,g,y)=>{D(x,g,y);for(let C of A){const B=C.geometry.attributes.position;for(let H=0;H<B.count;H++){const W=B.getX(H)+1.95;B.setZ(H,.107*W*Pt(3*W-x*4+1.43*B.getY(H)))}B.needsUpdate=!0}}}function Zv(r,t,e,n,i,s){const{add:o,box:a,card:l,shade:c,blob:u,pole:h}=t,f="#ffefd5",d="#fff9ea",v="#ccb49a",_="#344b66",m="#5497ad",p="#7a99a6";function M(T,S,A,E,w,I,U=0,P="#2a4d59",O=""){l(T,S,A,E,w,ke(I,Math.max(384,160*E/w),160,P,O),U)}function R(T,S,A,E,w){const I=[[-.5,.12],[-.46,.59],[-.39,.91],[-.2,.98],[.05,.96],[.32,1],[.43,.88],[.505,.34],[.475,.08],[.24,.025],[-.44,0]],U=new No(I.map(([g,y])=>new bt(g*A,y*E))),P=new Jl(U,{depth:E*.43,bevelSize:E*.085,bevelThickness:E*.1,bevelSegments:2});P.rotateY(st/2);let O=P.attributes.uv,D=P.attributes.position;for(let g=0;g<D.count;g++)O.setXY(g,(D.getZ(g)+D.getX(g)*.3)/E,D.getY(g)/E);Ie(r,P,new sn({map:rs("rock")}),T-E*.25,.24,S),l(T+E*.29,E*.55+.25,S,A*.92,E*.84,ke(w,1300,390,"#a32f22","",'"STXingkai","华文行楷","KaiTi",serif',500),st/2),e(T,S,E*.73,A*1.1,E+.52)}function b(T,S,A,E,w,I,U){o(new gn(1,1,1,72),U,T,S,A,E,I,w)}L({box:(T,S,A,...E)=>a(T-25,S,A-11,...E),blob:(T,S,A,...E)=>u(T-25,S,A-11,...E),pole:(T,S,...A)=>h(T.add(new ut(-25,0,-11)),S.add(new ut(-25,0,-11)),...A),add:(T,S,A,E,w,...I)=>o(T,S,A-25,E,w-11,...I),label:(T,S,A,...E)=>M(T-25,S,A-11,...E),solid:(T,S,...A)=>e(T-25,S-11,...A)});function L({box:T,blob:S,pole:A,add:E,label:w,solid:I}){const U="#64503f",P="#52796a",O="#bd8d51";T(-19,.45,0,7,.87,6,v),T(-19,.94,0,7.33,.24,6.35,d),I(-19,0,7,6,4.5),S(-18.67,1.99,0,2.59,1.32,1.82,U),S(-18.6,2.18,0,2.83,.17,1.97,P);for(let D=-2;D<=2;D++)for(let x=-1;x<=1;x++){let g=D*.83,y=x*.94,C=2.1+1.26*Math.sqrt(Math.max(0,1-g*g/7-y*y/3.3));E(new gn(.49,.6,.18,6),P,-18.65+g,C,y,1,1,1,0,y*.41,-g*.23),S(-18.65+g,C+.09,y,.29,.08,.28,O)}S(-20.98,2.73,0,.57,1.49,.61,U),S(-21.32,4,0,.83,.65,.65,U),S(-22.01,3.86,0,.56,.39,.48,P);for(let D of[-1,1]){A(new ut(-21,4.42,D*.38),new ut(-20.57,5.2,D*.65),.109,O),S(-21.59,4.17,D*.56,.18,.16,.09,O);for(let x of[-1,1]){S(-18.7+x*1.76,1.35,D*1.55,.65,.4,.63,P);for(let g=-1;g<=1;g++)S(-19.21+x*1.76,1.23,D*1.55+g*.3,.24,.16,.14,O)}}w(-19,.56,3.03,3,.63,"太 湖 神 鼋",0,"#fff3b7","#385e54");for(let D of[-1,1]){for(let x=0;x<7;x++){let g=-18.7+2.11*Ot(x*st/6),y=D*1.67*Pt(x*st/6);S(g,2.54,y,.205,.157,.18,O)}for(let x=0;x<5;x++)S(-21.45,2.25+x*.25,D*.21,.18,.079,.15,P);A(new ut(-21.03,4.46,D*.42),new ut(-20.21,4.97,D*.79),.107,O),A(new ut(-21.9,3.76,D*.32),new ut(-22.27,3.41,D*.76),.054,O),S(-21.61,4.19,D*.675,.101,.115,.061,"#192834")}}R(-104,-115,4.4,2.15,"牡丹园");for(let T=0;T<75;T++){let S=-94+rt()*15,A=-116+rt()*12;n(S,.56,A,2.63,1.65,T%3)}for(let[T,S,A,E,w,I,U]of oc){let P=w*3.13,O=U===1?"#ffedd2":pe(["#fffaec","#efe6d7","#f9e7cc"]),D=U===2?"#c07752":"#c8b299";if(e(T,S,A,E,P+.6),a(T,P/2,S,A,P,E,O),c(T,S,A*1.7,E*2.22,.102),U===1)for(let x of[-1,1])for(let g=0;g<4;g++)a(T-A*.32+g*A*.2,P+.67,S+x*2,2.42,.57,1.56,"#919fa0"),a(T-A*.32+g*A*.2,P+.97,S+x*2,2.81,.15,1.82,"#546f79",0,.13);a(T,.78,S,A+.19,1.56,E+.2,D),a(T,P,S,A+.82,.41,E+.86,_),a(T,P+.34,S,A+1.38,.33,E+1.23,O),a(T-A*.3,P+.78,S,4.8,1.4,E*.49,D);for(let x of[-1,1]){let g=S+x*(E*.5+.08),y=T+x*(A*.5+.08);for(let C=0;C<w;C++){const B=1.84+C*3.13;a(T,B,g,A-1.42,1.98,.17,C%3===1?"#528aa3":"#497087"),a(y,B,S,.25,1.94,E*.56,m),a(y+x*.18,B+.48,S,.15,.085,E*.58,d),a(y+x*.18,B-1,S,.49,.17,E*.58,D),a(T,B+.42,g+x*.107,A-1.42,.081,.115,d),a(T,B+1.05,g,A-.75,.18,.69,v),a(T,B-.98,g,A-.62,.19,U===1?1.51:.53,D),U===1&&a(T,B-.28,g+x*.71,A-1,.15,.19,_)}for(let C=1;C<A-1;C+=2.35)a(T-A/2+C,P*.5,g,.36,P,.54,O),a(T-A/2+C+1,P*.5,g,.08,P,.36,v);for(let C=1;C<E*.56;C+=1.8)a(y,P*.5,S-E*.28+C,.4,P,.32,O);if(I){a(T,3.2,g,6.75,6.38,.72,_),a(T,P-.26,g,9.5,.58,2.4,d),a(T,P*.5,g,5.81,P-1.1,.59,m);for(let C=-2;C<=2;C++)a(T+C*1.27,P*.5+3.1,g+x*.32,.16,P-6.4,.14,p);for(let C of[-1,1])a(T+C*4.12,P*.5,g,.59,P,1.91,O);for(let C=0;C<3;C++)a(T,.106*C+.13,g+x*(1.51-C*.51),8.86,.131,2.38,v);a(T,3.28,g+x*.89,7.2,.4,2.36,d);for(let C of[-1,1])a(T+C*3.43,P*.5,g,.69,P,1.4,D);for(let C=-2;C<=2;C++)a(T+1.13*C,1.53,g+x*.44,.14,3,.17,p);M(T,4.83,g+x*.42,6,1.1,I,x>0?0:st,"#ffffee")}}}for(let[T,S,A,E]of ac){b(T,.07,S,A,E,.08,"#df775c");for(let w=1;w<=6;w++){const I=new Gs(.994,1,96);o(I,d,T,.119,S,A-w*.86,E-w*.86,1,0,-st/2)}b(T,.098,S,A-6,E-6,.05,"#63bb59");for(let w of[-1,1])if(a(T+w*A*.58,.143,S,.15,.02,E*1.14,d),a(T,.143,S+w*E*.57,A*1.16,.02,.15,d),w===1){for(let I=0;I<6;I++)a(T-A-4.2+I*.85,2-I*.316,S,.87,4-I*.631,E,I%2?"#2a969f":"#5b99bb");for(let I=-2;I<=2;I++)a(T-A-4.1,3.32,S+I*E*.23,.27,6.64,.27,p);a(T-A-1,6.53,S,9,.3,E+2,d,0,0,.14),e(T-A-2,S,5,E,5)}a(T,.14,S,A*1.15,.02,.18,d),o(new Gs(3.85,4,48),d,T,.16,S,1,1,1,0,-st/2)}b(35,4,-254,16,16,8,m),e(35,-254,31.7,31.7,12),b(35,8,-254,17,17,.6,d),o(new En(1,48,20),f,35,8,-254,17,5,17);for(let T=0;T<32;T++)a(35+16*Ot(T*st/16),4,-254+16*Pt(T*st/16),.44,8,.44,d);b(35,12.8,-254,5,5,.6,p);for(let T of[1,3.9,7.6,8.68])b(35,T,-254,16.31,16.31,.19,p);a(35,4,-237.81,13,8,.58,_);for(let T of[-1,1]){a(35+6.27*T,4,-237,1,8,1.64,d);for(let S=0;S<3;S++)a(35+T*(.91+S*1.63),2,-237.45,1.46,3.91,.24,m)}a(35,4.4,-236.72,15.7,.47,3.4,f),M(35,5.86,-237.43,10,1.89,"体 育 中 心",0,"#ffffff",_);for(let T of[-1,1]){a(27+T*8,3.7,400,3,7.4,4,d),a(27+T*8,3.56,402.03,2.23,5.77,.16,v),a(27+T*8,.48,400,3.7,.87,4.5,_),a(27+T*10,5.8,400,8,.58,5.42,v);for(let S=0;S<10;S++)a(27+T*(10+S),.89,400,.19,1.8,.24,p);a(27+T*14.5,1.54,400,9,.16,.28,_),e(27+T*8,400,3,4,8)}a(27,7,400,29,1.7,5,_),a(27,8.1,400,31,.49,6,d),M(27,7,402.61,8,1.7,"江 南 大 学",0,"#ffe694")}function Kv(r){const t=Jh(Er.map(l=>new Ql(new No(l.map(([c,u])=>new bt(c,-u)))))),e=ze(1024,1024,l=>{l.fillStyle="black",l.fillRect(0,0,1024,1024),l.translate(440,430),l.beginPath();for(const c of Er){l.moveTo(...c[0]);for(const u of c)l.lineTo(...u);l.closePath()}l.lineJoin="round";for(let c=16;c>0;c--)l.lineWidth=c*1.3,l.strokeStyle="rgb("+Array(3).fill(Math.round(255*(1-c/17)**2)).join(",")+")",l.stroke()});e.flipY=!1,e.colorSpace=fi;let n=Tr.ReflectorShader;const i=new Tr(t,{textureWidth:768,textureHeight:512,multisample:0,clipBias:1e-4,shader:{...n,uniforms:{...n.uniforms,t:{value:0},reflect:{value:0},dusk:{value:0},banks:{value:null},wakes:{value:Array.from({length:8},()=>new bt)}},vertexShader:`varying vec2 coords;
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
 float shelf=texture2D(banks,(pos+vec2(440.,430.))/1024.).r;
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
 }`}});i.material.uniforms.banks.value=e,i.rotation.x=-st/2,i.position.y=.038,r.add(i);let s=new me,o=i.onBeforeRender,a=0;return i.onBeforeRender=function(...l){const c=this.material.uniforms.reflect.value,u=l[2];c&&(c===2||a++%2===0||!s.equals(u.matrixWorld))&&(s.copy(u.matrixWorld),o.apply(this,l))},i}function $v(r){const t=Kh(r),{card:e,box:n,blob:i,pole:s,add:o,shade:a}=t,l=[];function c(g,y,C,B,H,W=0){l.push(new _i(new ut(g-C/2,W,y-B/2),new ut(g+C/2,H,y+B/2)))}const u=Dv(),h=Nv();function f(g,y,C,B,H,W){g>20&&g<461&&Math.abs(C)<25&&(a(g,C,B*1.54,B*.93,.1),i(g,.26,C,B*.57,.283,B*.42,"#599d39"));for(let ct of[0,1.57,2.48])e(g,y,C,B,H,h[W],ct)}function d(g,y,C=0,B=1){g>145&&g<185&&y<-34&&y>-82||g>143&&g<179&&y>289&&y<345||g>119&&g<154&&y>181&&y<213||g>-45&&g<4&&y>186&&y<223||v(g,y,C,B)}function v(g,y,C,B){const H=B*(5+rt()*2),W=B*(2.25+rt()*1.23),ct=pe(["#805139","#684239","#8d6241"]);s(new ut(g,0,y),new ut(g,H*.8,y),B*.203,ct);for(let ht=0;ht<4;ht++){let et=ht*1.57+rt(),X=Ot(et)*W*.52,K=Pt(et)*W*.52;s(new ut(g,H*.38,y),new ut(g+X,H*.79,y+K),B*.104,ct);for(let lt=0;lt<2;lt++)e(g+X,H*.83+rt()*.6,y+K,W*1.62,W*1.49,u[C],et+lt*st/2,.07,0,!0)}for(let ht=0;ht<3;ht++)e(g,H*1.06,y,W*2,W*1.6,u[C],ht*1.047,.1,0,!0);a(g,y,W*2.25,W*2.21,.1),c(g,y,B*.4,B*.4,H*.67)}const _=rs("grass");_.repeat.set(320,320);const m=Ie(r,new Zn(2350,2350),new sn({map:_}),0,0,0,!1);m.rotation.x=-st/2;const p=Kv(r),M=rs("tile"),R=new sn({map:M}),b=[];function L(g,y,C,B,H,W=.062){let ct=new Zn(C,B);ct.rotateX(-st/2),ct.rotateY(H),ct.translate(g,W,y);let ht=ct.attributes.uv,et=ct.attributes.position;for(let X=0;X<4;X++)ht.setXY(X,et.getX(X)/5.8,et.getZ(X)/5.8);b.push(ct)}L(-31,0,46,42,0,.079),L(-30,-31,33,21,0,.079),L(-30,31,33,21,0,.079),L(-17,60,14,40,0),L(-169,158,31,9,0,.045),L(-25,197,61,10,0),L(18,177,13,9,0);for(let[g,...y]of sc)for(let C=1;C<y.length;C++){let[B,H]=y[C-1],[W,ct]=y[C],ht=Math.atan2(W-B,ct-H),et=Math.hypot(B-W,H-ct);if(L((B+W)/2,(H+ct)/2,g,et+g*.32,ht),g>=6)for(let X of[-1,1])n((B+W)/2+X*(g*.5-.16)*Ot(ht),.07,(H+ct)/2-X*(g*.5-.16)*Pt(ht),.22,.025,et,"#b0a292",ht)}for(let[g,y,C,B]of ic){i(g,-.41,y,C,1.1,B,"#79be47");for(let H=0;H<5;H++)d(g+(rt()-.5)*C,y+(rt()-.5)*B,pe([0,1,2]),.8)}Zv(r,t,c,f),Hv(r,t,c),Wv(t,c,L,d,f,u);let T=ke("江南",310,190,"#fffbe1","#11857b","STXingkai,KaiTi,serif",500);function S(g,y,C=1){let B="#354b5b";c(g,y,.26,.26,4.95),a(g,y,1.7,1.23,.104),s(new ut(g,0,y),new ut(g,4.86,y),.075,B),s(new ut(g,0,y),new ut(g,.8,y),.17,B);for(let H of[-1,1])s(new ut(g,4,y),new ut(g,4.42,y+H*.63),.065,B),i(g,4.62,y+H*.63,.18,.29,.18,"#fffad5"),i(g,4.91,y+H*.63,.24,.07,.24,B);i(g,5.07,y,.17,.29,.17,"#fff4c1"),C&&(n(g,3.53,y+C*.57,.1,.065,1.27,B),e(g,3.1,y+C*.66,1.08,.77,T,st/2))}for(let g of[-1,1]){for(let y of[-197,-174,-151,-131,-103,-81,-54,-28,28,51,74])S(-20+g*6.8,y,0);for(let y of[199,222,245,268,291,309,331,355,380])S(27+g*6.8,y,0);for(let y=46;y<246;y+=24)S(y,319+g*6,0)}const A=new $e({side:We,alphaTest:.42,map:ze(256,512,g=>{for(let y=0;y<24;y++){let C=rt()*256,B=235+rt()*277,H=pe(["#639b2d","#95c73d","#b5e15c","#779f3a"]);for(let W=0;W<B;W+=6)be(g,C+Pt(W*.018+y)*11,W,3,9,H,W%12===0?.3:-.3)}})});for(let[g,y]of[[-32,-41],[-44,-57],[-53,-76],[-43,34],[-34,51],[-32,65],[-11,80],[26,87],[86,94],[102,106],[189,137],[311,123],[-197,163],[-154,198],[-124,194],[-76,197],[-51,197],[1,192],[51,182],[99,183],[185,198]]){d(g,y,1,1.2);for(let C=0;C<14;C++)e(g+Ot(C*.45)*3.45,4.1,y+Pt(C*.45)*3.45,2.17,4.8+rt()*2,A,st*.5-C*.45)}for(let g=0;g<8200;g++){let y=rt()*770-300,C=rt()*732-310;if(!(!cc(lc,y,C)||Xn(y,C,1.35)||ts(y,C)||y>-25&&C>-120&&C<121||wr(y,C,4)||y>-57&&y<0&&Math.abs(C)<89||y>25&&y<268&&C>178&&C<323||y>85&&y<258&&C<-69&&C>-191||ac.some(([B,H,W,ct])=>((y-B)/(W+3))**2+((C-H)/(ct+3))**2<1)||l.some(B=>y>B.min.x-1.7&&y<B.max.x+1.7&&C>B.min.z-1.7&&C<B.max.z+1.7)||Ni.some(([,B,H,W])=>Math.hypot(y-B,C-H)<7||Math.hypot(y-B+Pt(W)*6,C-H+Ot(W)*6)<5)))if(rt()<.49)d(y,C,pe([0,1,0,3,1,2]),.72+rt()*.66);else{for(let B=0;B<3;B++)e(y,.72,C,3.8,2.15,u[pe([0,1,3])],B*st/3);rt()<.6&&f(y+1,.52,C,2,1.29,Math.floor(rt()*3))}}for(let[g,y,C,B,H]of[[-66,-203,-66,-293,10],[-80,-217,-80,-296,9],[20,192,20,315,13],[35,210,35,312,11],[-32,222,-32,312,9],[49,309,242,309,16],[55,325,240,325,18],[123,190,222,190,9],[-122,-110,-66,-110,7],[120,-188,249,-188,13],[18,335,18,388,5]])for(let W=0;W<H;W++){let ct=W/(H-1),ht=g+(C-g)*ct,et=y+(B-y)*ct;if(!(l.some(X=>ht>X.min.x-1&&ht<X.max.x+1&&et>X.min.z-1&&et<X.max.z+1)||ts(ht,et))&&!(ht>143&&ht<179&&et>289&&et<345||ht>119&&ht<154&&et>181&&et<213)){d(ht,et,W%3===0?2:W%2,.92);for(let X=0;X<3;X++)e(ht,.55,et,3.75,1.82,u[1],X*st/3);f(ht,.54,et+1.1,2.4,1.29,W%3)}}for(let g of[-26,26]){let y=-12;for(let C of[-1,1])n(y+1.24*C,1.03,g,.13,2.16,.13,"#674632");n(y,1.79,g,2.9,1,.13,"#197364"),e(y,1.79,g+.08,2.6,.69,ke("小蠡湖  ←",512,142,"#fffee2"))}for(let g of Er.slice(0,1))for(let y=0;y<g.length;y++){let[C,B]=g[y],[H,W]=g[(y+1)%g.length];for(let ct=0;ct<Math.hypot(C-H,B-W);ct++){let ht=rt(),et=C+(H-C)*ht,X=B+(W-B)*ht;if(!(Ro(et,X)||Xn(et,X,1.5)||wr(et,X,3)||et>-57&&et<0&&X<85||X>82&&X<106&&et<90&&et>0)){i(et,.04,X,.52+rt()*.6,.19+rt()*.38,.58,pe(["#96a383","#bdb691","#838e83"])),rt()<.36&&f(et,.55,X,1.89,1,1);for(let K=0;K<4;K++){let lt=et+rt()*6-3,dt=X+rt()*6-3,gt=.11+rt()*.31;if(ts(lt,dt)&&!Ro(lt,dt)&&(i(lt,.054,dt,gt,.025,gt,pe(["#5cbd66","#8cc644","#4ca063"])),rt()<.095)){for(let wt=0;wt<6;wt++)i(lt+.106*Pt(wt*st/3),.169,dt+.106*Ot(wt*st/3),.076,.098,.122,wt%2?"#ffb3c7":"#ffe4ec",wt*st/3);i(lt,.251,dt,.083,.071,.083,"#ffd456")}}}}}for(let g=0;g<80;g++){let y=g*Yn/80,C=550+rt()*57;i(100+Ot(y)*C,-18,Pt(y)*C,80+rt()*40,44+rt()*56,79,"#559998")}const E=jv(r,t,c,d,f,L,M,u,h);for(let g=0;g<65;g++){const y=-275+g*12;for(let C=0;C<3;C++){const B=-318-C*18+rt()*8;for(let H=0;H<2;H++)e(y,7,B,28,23,u[(g+C)%2],H*st/2)}}const w=Vv(t,c,f,u);for(const[g,y,C]of[[138,-64,2],[136,-51,1],[181,-64,2],[189,-56,1],[145,308,2],[175,308,2],[124,203,0],[156,206,2],[144,-115,2],[170,-125,0],[177,-115,1],[132,247,2],[120,247,0],[169,265,2],[202,247,0],[100,265,2]])if(!Xn(g,y,1.1)){v(g,y,C,1.22),a(g,y,6.2,4.3,.113);for(let B=0;B<4;B++){const H=B*st/2;f(g+Ot(H)*1.54,.724,y+Pt(H)*1.54,2.62,1.38,B%3)}}for(const[g,y]of[[-9,68],[11,194],[123,183],[179,-62],[142,313]]){const C=y>150?"曲水桥  ·  第二教学楼":y<0?"第一教学楼  ·  公益图书馆":"曲水桥  ·  公益图书馆";n(g,1.32,y,.142,2.64,.14,"#3e5055"),n(g,2.58,y,3.89,.836,.186,"#245e60"),n(g,3.04,y,3.98,.103,.27,"#d6ac6e");for(const B of[-1,1])e(g,2.58,y+B*.106,3.49,.411,ke(C,875,99,"#ffffe8"),B>0?0:st);c(g,y,.2,.2,3.1)}const I=kv([...u,...h,A,w],A);t.finish(),Ie(r,Jh(b),R,0,0,0,!1);const U=r.children.filter(g=>g.userData.static),P=new Xl(new En(1,6,4),new $e({color:"#ffc4d9"}),145);P.frustumCulled=!1,r.add(P);const O=Array.from({length:145},()=>[rt()*56-28,rt()*12,rt()*56-28,.022+rt()*.034]),D=new Fe;let x=[];for(let[g,y]of[[-59,25],[-61,23],[-155,143],[-158,146],[-31,137],[-36,139],[49,116],[46,119]]){let C=new ln;r.add(C),x.push([C,g,y]);let B=new En(1,16,10);Ie(C,B,"#fffcf2",0,.26,0).scale.set(.31,.26,.61),Ie(C,new Fo(new Ps([new ut(0,.25,.31),new ut(0,.58,.5),new ut(0,.93,.41),new ut(0,1,.6)]),13,.086,8),"#fffdf2",0,0,0),Ie(C,B,"#fffdf6",0,1,.59).scale.set(.14,.13,.18),Ie(C,B,"#ed8225",0,.96,.76).scale.set(.079,.054,.13)}return{blocks:l,mirror:p,tick(g,y,C,B){E(g,y,C),I(g,B);for(let W of U){let ct=W.boundingSphere;const ht=ct.center.distanceTo(y)-ct.radius,et=ct.center.x>-10&&Math.abs(ct.center.z)<112,X=Math.abs(ct.center.x-25)<60&&Math.abs(ct.center.z)<112,K=et||X?550:[184,292,405][C],lt=W.userData.detail&&ct.radius<110;W.visible=y.y>80||ht<(lt?Math.min(K,[105,166,260][C]):K)}P.count=C?145:50;for(let W=0;W<P.count;W++){let[ct,ht,et,X]=O[W],K=y.x+((ct+g*.83+28-y.x)%56+56)%56-28+.55*Pt(g+ht),lt=y.z+((et+g*.31+28-y.z)%56+56)%56-28+.37*Pt(g+ct);D.position.set(K,12-(ht+g*.72)%12,lt),D.scale.set(X,X*.49,X*.16),D.rotation.set(ct+g*2.3,ht+g,et+g*.65),D.updateMatrix(),P.setMatrixAt(W,D.matrix)}P.instanceMatrix.needsUpdate=!0;for(let[W,ct,ht]of x)W.position.set(ct+2*Pt(g*.23+ct),.04+Pt(g*2+ct)*.03,ht+2*Ot(g*.23+ct)),W.rotation.y=st/2+g*.23+ct;let H=p.material.uniforms;H.t.value=g,H.dusk.value=B,x.forEach(([W],ct)=>H.wakes.value[ct].set(W.position.x,W.position.z)),H.reflect.value=(y.x<145||y.z>80)&&y.z>-139&&y.z<256?C:0}}}const nr=new G;function Mn(r,t,e,n,i,s){const o=2*Math.PI*i/4,a=Math.max(s-2*i,0),l=Math.PI/4;nr.copy(t),nr[n]=0,nr.normalize();const c=.5*o/(o+a),u=1-nr.angleTo(r)/l;return Math.sign(nr[e])===1?u*c:a/(o+a)+c+c*(1-u)}class Bo extends Ui{constructor(t=1,e=1,n=1,i=2,s=.1){const o=i*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new G,c=new G,u=new G(t,e,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,v=h.length/6,_=new G,m=.5/o;for(let p=0,M=0;p<h.length;p+=3,M+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*s,h[p+1]=u.y*Math.sign(l.y)+c.y*s,h[p+2]=u.z*Math.sign(l.z)+c.z*s,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/v)){case 0:_.set(1,0,0),d[M+0]=Mn(_,c,"z","y",s,n),d[M+1]=1-Mn(_,c,"y","z",s,e);break;case 1:_.set(-1,0,0),d[M+0]=1-Mn(_,c,"z","y",s,n),d[M+1]=1-Mn(_,c,"y","z",s,e);break;case 2:_.set(0,1,0),d[M+0]=1-Mn(_,c,"x","z",s,t),d[M+1]=Mn(_,c,"z","x",s,n);break;case 3:_.set(0,-1,0),d[M+0]=1-Mn(_,c,"x","z",s,t),d[M+1]=1-Mn(_,c,"z","x",s,n);break;case 4:_.set(0,0,1),d[M+0]=1-Mn(_,c,"x","y",s,t),d[M+1]=1-Mn(_,c,"y","x",s,e);break;case 5:_.set(0,0,-1),d[M+0]=Mn(_,c,"x","y",s,t),d[M+1]=1-Mn(_,c,"y","x",s,e);break}}static fromJSON(t){return new Bo(t.width,t.height,t.depth,t.segments,t.radius)}}function Jv(r){const t=new ln,e=new ln,n=new ln;r.add(t),t.add(e),e.add(n);const i=new En(1,32,24);function s(et,X,K,lt,dt,gt,wt=1,Rt=1,V=1){const ot=Ie(et,X,K,lt,dt,gt);return ot.scale.set(wt,Rt,V),ot}const o=(et,X,K,lt,dt,gt,wt,Rt)=>s(et,i,X,K,lt,dt,gt,wt,Rt),a=(et,X,K,lt,dt,gt,wt,Rt,V)=>s(et,new Bo(gt,wt,Rt,3,V),X,K,lt,dt),l="#ff912e",c="#ff593a",u="#137481",h="#fff7cf",f=new Qt("#ffcc35"),d=new Qt("#795123"),v=new sn({vertexColors:!0});v.onBeforeCompile=et=>{et.fragmentShader=et.fragmentShader.replace("#include <opaque_fragment>",`
      float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
      outgoingLight=outgoingLight*vec3(1.,.99,.91)+vec3(.15,.085,.012)*edge;
      #include <opaque_fragment>`)};const _=[[.001,.665,.001,0],[.23,.684,.21,0],[.42,.756,.396,.015],[.57,.914,.546,.028],[.635,1.118,.621,.052],[.62,1.354,.592,.065],[.556,1.55,.51,.048],[.46,1.767,.407,.012],[.358,1.946,.315,.029],[.308,2.076,.278,.104],[.301,2.181,.301,.161],[.28,2.299,.268,.184],[.219,2.395,.196,.189],[.122,2.445,.11,.186],[.001,2.463,.001,.18]],m=new Ps(_.map(([et,X,K])=>new ut(et,X,K))),p=new Ps(_.map(([et,X,K,lt])=>new ut(0,X,lt))),M=new En(1,80,78),R=M.attributes.position,b=new Ze(new Float32Array(R.count),1);M.setAttribute("patchDist",b);const L=new Ze(new Float32Array(R.count*3),3),T=Rs.smoothstep;for(let et=0;et<=78;et++){const X=1-et/78,{x:K,y:lt,z:dt}=m.getPoint(X);for(let gt=0;gt<=80;gt++){const wt=gt*Yn/80,Rt=-Ot(wt),V=Pt(wt),ot=et*81+gt,J=Math.exp(-(((lt-2.165)/.053)**2))*Math.max(0,V)**5;R.setXYZ(ot,K*Rt,lt,p.getPoint(X).z+V*dt+.047*J);const nt=((lt-1.383)/.389)**2+(Rt/.86)**2,it=f.clone().lerp(new Qt("#ffed56"),T(lt,1.7,2.43)*.69);it.lerp(new Qt("#e99522"),.68*(1-T(lt,.71,1.23))),b.setX(ot,V>0?nt:4),L.setXYZ(ot,it.r,it.g,it.b)}}M.setAttribute("color",L),M.computeVertexNormals();for(let et=0;et<=78;et++){const X=M.attributes.normal,K=et*81,lt=new ut().fromBufferAttribute(X,K).add(new ut().fromBufferAttribute(X,K+80)).normalize();for(let dt of[K,K+80])X.setXYZ(dt,lt.x,lt.y,lt.z)}const S=v.clone();S.onBeforeCompile=et=>{v.onBeforeCompile(et),et.vertexShader=`varying float bib;
`+et.vertexShader.replace("#include <begin_vertex>",`bib=patchDist;
#include <begin_vertex>`),et.vertexShader=`attribute float patchDist;
`+et.vertexShader,et.fragmentShader=`varying float bib;
`+et.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      diffuseColor.rgb=mix(vec3(1.,.822,.48),diffuseColor.rgb,smoothstep(.92,1.10,bib));`)},s(e,M,S,0,0,0);const A=[],E=[],w=[],I=[],U=[],P=new Ps(Array.from({length:11},(et,X)=>{const K=(X-5)/5;return new ut(.107*K,2.162+.007*K*K,.509-.036*K*K)}));s(e,new Fo(P,30,.0069,8),"#512a16",0,0,0);function O(et,X){const dt=new Oe,gt=new Ze(new Float32Array(400*3),3),wt=new Ze(new Float32Array(gt.count*3),3),Rt=[];for(let Xt=0;Xt<=24;Xt++){const Ht=Xt/24,k=f.clone().lerp(d,T(Ht,X?.82:.51,1));for(let N=0;N<16;N++){const Y=Xt*16+N,$=Xt*16+(N+1)%16;wt.setXYZ(Y,k.r,k.g,k.b),Xt<24&&Rt.push(Y,$,Y+16,$,$+16,Y+16)}}gt.setUsage(pd),dt.setIndex(Rt),dt.setAttribute("position",gt),dt.setAttribute("color",wt);const V=s(et,dt,v,0,0,0);V.frustumCulled=!1;const ot=new Ps,J=new ut,nt=new ut,it=new ut,vt=new ut,mt=new ut,St=X?[.046,.141,.161,.148,.13,.094,.064]:[.104,.218,.206,.184,.132,.081,.048];return Xt=>{ot.points=Xt,it.set(0,0,1);for(let Ht=0;Ht<=24;Ht++){const k=Ht/24;ot.getPoint(k,J),ot.getTangent(k,nt),vt.crossVectors(nt,it).normalize(),it.crossVectors(vt,nt).normalize();const N=Math.min(5,Math.floor(k*6)),Y=Rs.lerp(St[N],St[N+1],k*6-N);for(let $=0;$<16;$++){const pt=$*Yn/16;mt.copy(J).addScaledVector(it,Ot(pt)*Y).addScaledVector(vt,Pt(pt)*Y),gt.setXYZ(Ht*16+$,mt.x,mt.y,mt.z)}}gt.needsUpdate=!0,dt.computeVertexNormals()}}for(let et of[-1,1]){const X=new ln;e.add(X),A.push(X),X.position.set(et*.174,2.297,.391),X.rotation.y=.48*et,o(X,"#638437",0,0,0,.083,.079,.051),o(X,"#96c578",0,0,.016,.074,.071,.047),o(X,"#0b1110",-et*.009,-.006,.052,.044,.046,.021),o(X,"#ecffe6",-.013-et*.01,.013,.072,.007,.007,.003);const K=new ln,lt=new ln;e.add(K),t.add(lt),U.push(K),E.push(lt),w.push(O(e,!0)),I.push(O(t,!1)),o(K,"#795022",0,.041,0,.091,.104,.064),o(K,"#795022",0,.001,0,.069,.07,.068);for(let dt=-1;dt<=2;dt++){const gt=(dt-.5)*.039;o(K,"#704b21",gt,.139-Math.abs(gt)*.35,0,.024,.065-Math.abs(gt)*.17,.032).rotation.z=-gt*1.42}o(K,"#835528",et*.079,.06,.01,.033,.058,.037).rotation.z=-et*.54,o(lt,"#805123",0,.064,.052,.132,.072,.187);for(let dt=-1;dt<=1;dt++)o(lt,"#62401d",dt*.074,.043,.191-.024*Math.abs(dt),.052,.047,.106)}n.position.set(-.936,1.04,.083);function D(et,X,K,lt){let dt=s(n,new gn(X,X,K,28),lt,0,0,et,1,1,1);dt.rotation.x=st/2}D(0,.18,1.26,x()),D(-.26,.195,.57,u),D(-.55,.219,.14,l),D(-.65,.251,.14,x()),D(-.73,.154,.031,"#112338"),D(-.756,.09,.023,l),D(.248,.217,.52,"#2caaac"),D(.425,.223,.068,h),D(.55,.28,.22,c),D(.672,.238,.054,l),D(.71,.18,.052,x()),D(.74,.134,.04,"#172335");for(let et of[-1,1])a(n,l,et*.181,0,-.43,.13,.34,.31,.04);a(n,x(),0,.235,.04,.087,.124,.23,.03);function x(){return"#253954"}const g=Ie(r,new Zn(2.1,1.53),Zh,0,0,0,!1);g.rotation.x=-st/2;let y=0,C=0,B=0,H=0,W=0,ct=0,ht=0;return n.visible=!1,{root:t,shadow:g,gun:n,wave(){H=3.35,ct=0},reset(et){H=B=ct=W=C=0,ht=0,n.visible=et},fire(){B=1,H=0,ct=1.62},update(et,X,K,lt,dt,gt,wt){(lt||K>.1)&&(H=0),H=Math.max(0,H-X),ct=Math.max(0,ct-X),C=Rs.damp(C,K,14,X),ht=Rs.damp(ht,H>0?1:0,10,X),y+=X*(8+C*6.8),B=Math.max(0,B-X*4.5),W=Rs.damp(W,wt&&H<=0||ct>0?1:0,24,X),n.visible=W>.09,n.scale.setScalar(W),n.rotation.x=gt-.055-B*.42,n.position.z=.083-B*.24;const Rt=lt?-.087:C*.121,V=.235*ht;e.position.y=-V+.071*C*Pt(y)**2,e.rotation.set(Rt-B*.065,.047*Pt(et*1.53)+C*.106*Pt(y)+.365*ht,-.031*C*Pt(y)-.043*ht),e.scale.y=1+.006*Pt(et*2.83);const ot=(et+1.13)%4.33;for(const J of A)J.scale.y=.08+.92*T(Math.abs(ot-.094),.009,.094);for(let J=0;J<2;J++){const nt=J?1:-1,it=Pt(y+J*st)*C,vt=lt?.18+(J?.15:0):.24*Math.max(0,Ot(y+J*st))*C,mt=E[J],St=U[J];mt.position.set(nt*(.255+.349*ht+.087*C),vt,lt?.16*nt:.406*it),mt.rotation.set(-.42*vt,nt*(.22+.35*ht),0);const Xt=mt.position.clone().add(new ut(0,.105,0));I[J]([new ut(nt*.245,.933-V,0),new ut(nt*(.291+.134*ht),.748-V,.018),new ut(nt*(.302+.363*ht),.493+.61*vt+.031*ht,.065+.306*it+.148*ht),Xt.clone().lerp(new ut(nt*(.31+.43*ht),.5+vt,.14+.31*it),.44),Xt]);const Ht=J?ht:0,k=J?0:W,N=new ut(nt*(.59+.116*Ht+.079*k+.063*C),1.31+.353*Ht-.091*k,.284-.192*it-.154*k),Y=new ut(nt*(.274+.396*C+.09*ht),1.307+.129*ht-.212*C,.661-.27*C-.352*it);Y.lerp(new ut(-.802,1.11,.165),k),Y.lerp(new ut(.996,1.945+.029*Ot(et*10),.239),Ht),St.position.copy(Y),St.rotation.set(.15+.074*it,0,nt*(1.446+1.363*C-.44*ht-1.29*k)-Ht*(1.58+.27*Pt(et*11)));const $=N.clone().lerp(Y,.45);$.z+=.05*(1-Ht),w[J]([new ut(nt*.282,1.78,.032),new ut(nt*.49,1.642+.085*Ht,.088),N,$,Y])}g.position.set(t.position.x,dt+.017,t.position.z),g.scale.setScalar((1+.22*ht)/(1+Math.max(0,t.position.y-dt)*.21))}}}class Ln{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){const t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){const t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){const e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new F);const e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new F);const n=this.elements,i=t.x,s=t.y,o=t.z;return e.x=n[0]*i+n[1]*s+n[2]*o,e.y=n[3]*i+n[4]*s+n[5]*o,e.z=n[6]*i+n[7]*s+n[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new Ln);const n=this.elements,i=t.elements,s=e.elements,o=n[0],a=n[1],l=n[2],c=n[3],u=n[4],h=n[5],f=n[6],d=n[7],v=n[8],_=i[0],m=i[1],p=i[2],M=i[3],R=i[4],b=i[5],L=i[6],T=i[7],S=i[8];return s[0]=o*_+a*M+l*L,s[1]=o*m+a*R+l*T,s[2]=o*p+a*b+l*S,s[3]=c*_+u*M+h*L,s[4]=c*m+u*R+h*T,s[5]=c*p+u*b+h*S,s[6]=f*_+d*M+v*L,s[7]=f*m+d*R+v*T,s[8]=f*p+d*b+v*S,e}scale(t,e){e===void 0&&(e=new Ln);const n=this.elements,i=e.elements;for(let s=0;s!==3;s++)i[3*s+0]=t.x*n[3*s+0],i[3*s+1]=t.y*n[3*s+1],i[3*s+2]=t.z*n[3*s+2];return e}solve(t,e){e===void 0&&(e=new F);const n=3,i=4,s=[];let o,a;for(o=0;o<n*i;o++)s.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)s[o+i*a]=this.elements[o+3*a];s[3]=t.x,s[7]=t.y,s[11]=t.z;let l=3;const c=l;let u;const h=4;let f;do{if(o=c-l,s[o+i*o]===0){for(a=o+1;a<c;a++)if(s[o+i*a]!==0){u=h;do f=h-u,s[f+i*o]+=s[f+i*a];while(--u);break}}if(s[o+i*o]!==0)for(a=o+1;a<c;a++){const d=s[o+i*a]/s[o+i*o];u=h;do f=h-u,s[f+i*a]=f<=o?0:s[f+i*a]-s[f+i*o]*d;while(--u)}}while(--l);if(e.z=s[2*i+3]/s[2*i+2],e.y=(s[1*i+3]-s[1*i+2]*e.z)/s[1*i+1],e.x=(s[0*i+3]-s[0*i+2]*e.z-s[0*i+1]*e.y)/s[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new Ln);const e=3,n=6,i=Qv;let s,o;for(s=0;s<3;s++)for(o=0;o<3;o++)i[s+n*o]=this.elements[s+3*o];i[3]=1,i[9]=0,i[15]=0,i[4]=0,i[10]=1,i[16]=0,i[5]=0,i[11]=0,i[17]=1;let a=3;const l=a;let c;const u=n;let h;do{if(s=l-a,i[s+n*s]===0){for(o=s+1;o<l;o++)if(i[s+n*o]!==0){c=u;do h=u-c,i[h+n*s]+=i[h+n*o];while(--c);break}}if(i[s+n*s]!==0)for(o=s+1;o<l;o++){const f=i[s+n*o]/i[s+n*s];c=u;do h=u-c,i[h+n*o]=h<=s?0:i[h+n*o]-i[h+n*s]*f;while(--c)}}while(--a);s=2;do{o=s-1;do{const f=i[s+n*o]/i[s+n*s];c=n;do h=n-c,i[h+n*o]=i[h+n*o]-i[h+n*s]*f;while(--c)}while(o--)}while(--s);s=2;do{const f=1/i[s+n*s];c=n;do h=n-c,i[h+n*s]=i[h+n*s]*f;while(--c)}while(s--);s=2;do{o=2;do{if(h=i[e+o+n*s],isNaN(h)||h===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(s,o,h)}while(o--)}while(s--);return t}setRotationFromQuaternion(t){const e=t.x,n=t.y,i=t.z,s=t.w,o=e+e,a=n+n,l=i+i,c=e*o,u=e*a,h=e*l,f=n*a,d=n*l,v=i*l,_=s*o,m=s*a,p=s*l,M=this.elements;return M[0]=1-(f+v),M[1]=u-p,M[2]=h+m,M[3]=u+p,M[4]=1-(c+v),M[5]=d-_,M[6]=h-m,M[7]=d+_,M[8]=1-(c+f),this}transpose(t){t===void 0&&(t=new Ln);const e=this.elements,n=t.elements;let i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}}const Qv=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];class F{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new F);const n=t.x,i=t.y,s=t.z,o=this.x,a=this.y,l=this.z;return e.x=a*s-l*i,e.y=l*n-o*s,e.z=o*i-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new F(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new F(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new Ln([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){const t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){const s=1/i;this.x*=s,this.y*=s,this.z*=s}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new F);const e=this.x,n=this.y,i=this.z;let s=Math.sqrt(e*e+n*n+i*i);return s>0?(s=1/s,t.x=e*s,t.y=n*s,t.z=i*s):(t.x=1,t.y=0,t.z=0),t}length(){const t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z;return Math.sqrt((s-e)*(s-e)+(o-n)*(o-n)+(a-i)*(a-i))}distanceSquared(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z;return(s-e)*(s-e)+(o-n)*(o-n)+(a-i)*(a-i)}scale(t,e){e===void 0&&(e=new F);const n=this.x,i=this.y,s=this.z;return e.x=t*n,e.y=t*i,e.z=t*s,e}vmul(t,e){return e===void 0&&(e=new F),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new F),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new F),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){const n=this.length();if(n>0){const i=t_,s=1/n;i.set(this.x*s,this.y*s,this.z*s);const o=e_;Math.abs(i.x)<.9?(o.set(1,0,0),i.cross(o,t)):(o.set(0,1,0),i.cross(o,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){const i=this.x,s=this.y,o=this.z;n.x=i+(t.x-i)*e,n.y=s+(t.y-s)*e,n.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(Bu),Bu.almostEquals(t,e)}clone(){return new F(this.x,this.y,this.z)}}F.ZERO=new F(0,0,0);F.UNIT_X=new F(1,0,0);F.UNIT_Y=new F(0,1,0);F.UNIT_Z=new F(0,0,1);const t_=new F,e_=new F,Bu=new F;class vn{constructor(t){t===void 0&&(t={}),this.lowerBound=new F,this.upperBound=new F,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){const s=this.lowerBound,o=this.upperBound,a=n;s.copy(t[0]),a&&a.vmult(s,s),o.copy(s);for(let l=1;l<t.length;l++){let c=t[l];a&&(a.vmult(c,zu),c=zu),c.x>o.x&&(o.x=c.x),c.x<s.x&&(s.x=c.x),c.y>o.y&&(o.y=c.y),c.y<s.y&&(s.y=c.y),c.z>o.z&&(o.z=c.z),c.z<s.z&&(s.z=c.z)}return e&&(e.vadd(s,s),e.vadd(o,o)),i&&(s.x-=i,s.y-=i,s.z-=i,o.x+=i,o.y+=i,o.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new vn().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){const e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound,o=i.x<=n.x&&n.x<=s.x||e.x<=s.x&&s.x<=n.x,a=i.y<=n.y&&n.y<=s.y||e.y<=s.y&&s.y<=n.y,l=i.z<=n.z&&n.z<=s.z||e.z<=s.z&&s.z<=n.z;return o&&a&&l}volume(){const t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){const e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound;return e.x<=i.x&&n.x>=s.x&&e.y<=i.y&&n.y>=s.y&&e.z<=i.z&&n.z>=s.z}getCorners(t,e,n,i,s,o,a,l){const c=this.lowerBound,u=this.upperBound;t.copy(c),e.set(u.x,c.y,c.z),n.set(u.x,u.y,c.z),i.set(c.x,u.y,u.z),s.set(u.x,c.y,u.z),o.set(c.x,u.y,c.z),a.set(c.x,c.y,u.z),l.copy(u)}toLocalFrame(t,e){const n=ku,i=n[0],s=n[1],o=n[2],a=n[3],l=n[4],c=n[5],u=n[6],h=n[7];this.getCorners(i,s,o,a,l,c,u,h);for(let f=0;f!==8;f++){const d=n[f];t.pointToLocal(d,d)}return e.setFromPoints(n)}toWorldFrame(t,e){const n=ku,i=n[0],s=n[1],o=n[2],a=n[3],l=n[4],c=n[5],u=n[6],h=n[7];this.getCorners(i,s,o,a,l,c,u,h);for(let f=0;f!==8;f++){const d=n[f];t.pointToWorld(d,d)}return e.setFromPoints(n)}overlapsRay(t){const{direction:e,from:n}=t,i=1/e.x,s=1/e.y,o=1/e.z,a=(this.lowerBound.x-n.x)*i,l=(this.upperBound.x-n.x)*i,c=(this.lowerBound.y-n.y)*s,u=(this.upperBound.y-n.y)*s,h=(this.lowerBound.z-n.z)*o,f=(this.upperBound.z-n.z)*o,d=Math.max(Math.max(Math.min(a,l),Math.min(c,u)),Math.min(h,f)),v=Math.min(Math.min(Math.max(a,l),Math.max(c,u)),Math.max(h,f));return!(v<0||d>v)}}const zu=new F,ku=[new F,new F,new F,new F,new F,new F,new F,new F];class Vu{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){const s=i;i=n,n=s}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:s}=e;if(s>i){const o=s;s=i,i=o}this.matrix[(i*(i+1)>>1)+s-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}}class tf{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;const n=this._listeners;if(n[t]===void 0)return this;const i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;const n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,s=n.length;i<s;i++)n[i].call(this,t)}return this}}class Ue{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){const n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new F),this.normalize();const e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){const n=n_,i=i_;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{const n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new Ue);const n=this.x,i=this.y,s=this.z,o=this.w,a=t.x,l=t.y,c=t.z,u=t.w;return e.x=n*u+o*a+i*c-s*l,e.y=i*u+o*l+s*a-n*c,e.z=s*u+o*c+n*l-i*a,e.w=o*u-n*a-i*l-s*c,e}inverse(t){t===void 0&&(t=new Ue);const e=this.x,n=this.y,i=this.z,s=this.w;this.conjugate(t);const o=1/(e*e+n*n+i*i+s*s);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new Ue),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){const t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new F);const n=t.x,i=t.y,s=t.z,o=this.x,a=this.y,l=this.z,c=this.w,u=c*n+a*s-l*i,h=c*i+l*n-o*s,f=c*s+o*i-a*n,d=-o*n-a*i-l*s;return e.x=u*c+d*-o+h*-l-f*-a,e.y=h*c+d*-a+f*-o-u*-l,e.z=f*c+d*-l+u*-a-h*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,s;const o=this.x,a=this.y,l=this.z,c=this.w;switch(e){case"YZX":const u=o*a+l*c;if(u>.499&&(n=2*Math.atan2(o,c),i=Math.PI/2,s=0),u<-.499&&(n=-2*Math.atan2(o,c),i=-Math.PI/2,s=0),n===void 0){const h=o*o,f=a*a,d=l*l;n=Math.atan2(2*a*c-2*o*l,1-2*f-2*d),i=Math.asin(2*u),s=Math.atan2(2*o*c-2*a*l,1-2*h-2*d)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=s}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");const s=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(n/2),l=Math.sin(t/2),c=Math.sin(e/2),u=Math.sin(n/2);return i==="XYZ"?(this.x=l*o*a+s*c*u,this.y=s*c*a-l*o*u,this.z=s*o*u+l*c*a,this.w=s*o*a-l*c*u):i==="YXZ"?(this.x=l*o*a+s*c*u,this.y=s*c*a-l*o*u,this.z=s*o*u-l*c*a,this.w=s*o*a+l*c*u):i==="ZXY"?(this.x=l*o*a-s*c*u,this.y=s*c*a+l*o*u,this.z=s*o*u+l*c*a,this.w=s*o*a-l*c*u):i==="ZYX"?(this.x=l*o*a-s*c*u,this.y=s*c*a+l*o*u,this.z=s*o*u-l*c*a,this.w=s*o*a+l*c*u):i==="YZX"?(this.x=l*o*a+s*c*u,this.y=s*c*a+l*o*u,this.z=s*o*u-l*c*a,this.w=s*o*a-l*c*u):i==="XZY"&&(this.x=l*o*a-s*c*u,this.y=s*c*a-l*o*u,this.z=s*o*u+l*c*a,this.w=s*o*a+l*c*u),this}clone(){return new Ue(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new Ue);const i=this.x,s=this.y,o=this.z,a=this.w;let l=t.x,c=t.y,u=t.z,h=t.w,f,d,v,_,m;return d=i*l+s*c+o*u+a*h,d<0&&(d=-d,l=-l,c=-c,u=-u,h=-h),1-d>1e-6?(f=Math.acos(d),v=Math.sin(f),_=Math.sin((1-e)*f)/v,m=Math.sin(e*f)/v):(_=1-e,m=e),n.x=_*i+m*l,n.y=_*s+m*c,n.z=_*o+m*u,n.w=_*a+m*h,n}integrate(t,e,n,i){i===void 0&&(i=new Ue);const s=t.x*n.x,o=t.y*n.y,a=t.z*n.z,l=this.x,c=this.y,u=this.z,h=this.w,f=e*.5;return i.x+=f*(s*h+o*u-a*c),i.y+=f*(o*h+a*l-s*u),i.z+=f*(a*h+s*c-o*l),i.w+=f*(-s*l-o*c-a*u),i}}const n_=new F,i_=new F,s_={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256};class Ut{constructor(t){t===void 0&&(t={}),this.id=Ut.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}}Ut.idCounter=0;Ut.types=s_;class ue{constructor(t){t===void 0&&(t={}),this.position=new F,this.quaternion=new Ue,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return ue.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return ue.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new F),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new F),n.vsub(t,i),e.conjugate(Hu),Hu.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new F),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new F),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new F),e.w*=-1,e.vmult(n,i),e.w*=-1,i}}const Hu=new Ue;class dr extends Ut{constructor(t){t===void 0&&(t={});const{vertices:e=[],faces:n=[],normals:i=[],axes:s,boundingSphereRadius:o}=t;super({type:Ut.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=s?s.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){const t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;const i=new F;for(let s=0;s!==t.length;s++){const o=t[s],a=o.length;for(let l=0;l!==a;l++){const c=(l+1)%a;e[o[l]].vsub(e[o[c]],i),i.normalize();let u=!1;for(let h=0;h!==n.length;h++)if(n[h].almostEquals(i)||n[h].almostEquals(i)){u=!0;break}u||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);const e=this.faceNormals[t]||new F;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;const n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){const n=this.faces[t],i=this.vertices[n[0]],s=this.vertices[n[1]],o=this.vertices[n[2]];dr.computeNormal(i,s,o,e)}static computeNormal(t,e,n,i){const s=new F,o=new F;e.vsub(t,o),n.vsub(e,s),s.cross(o,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,s,o,a,l,c){const u=new F;let h=-1,f=-Number.MAX_VALUE;for(let v=0;v<n.faces.length;v++){u.copy(n.faceNormals[v]),s.vmult(u,u);const _=u.dot(o);_>f&&(f=_,h=v)}const d=[];for(let v=0;v<n.faces[h].length;v++){const _=n.vertices[n.faces[h][v]],m=new F;m.copy(_),s.vmult(m,m),i.vadd(m,m),d.push(m)}h>=0&&this.clipFaceAgainstHull(o,t,e,d,a,l,c)}findSeparatingAxis(t,e,n,i,s,o,a,l){const c=new F,u=new F,h=new F,f=new F,d=new F,v=new F;let _=Number.MAX_VALUE;const m=this;if(m.uniqueAxes)for(let p=0;p!==m.uniqueAxes.length;p++){n.vmult(m.uniqueAxes[p],c);const M=m.testSepAxis(c,t,e,n,i,s);if(M===!1)return!1;M<_&&(_=M,o.copy(c))}else{const p=a?a.length:m.faces.length;for(let M=0;M<p;M++){const R=a?a[M]:M;c.copy(m.faceNormals[R]),n.vmult(c,c);const b=m.testSepAxis(c,t,e,n,i,s);if(b===!1)return!1;b<_&&(_=b,o.copy(c))}}if(t.uniqueAxes)for(let p=0;p!==t.uniqueAxes.length;p++){s.vmult(t.uniqueAxes[p],u);const M=m.testSepAxis(u,t,e,n,i,s);if(M===!1)return!1;M<_&&(_=M,o.copy(u))}else{const p=l?l.length:t.faces.length;for(let M=0;M<p;M++){const R=l?l[M]:M;u.copy(t.faceNormals[R]),s.vmult(u,u);const b=m.testSepAxis(u,t,e,n,i,s);if(b===!1)return!1;b<_&&(_=b,o.copy(u))}}for(let p=0;p!==m.uniqueEdges.length;p++){n.vmult(m.uniqueEdges[p],f);for(let M=0;M!==t.uniqueEdges.length;M++)if(s.vmult(t.uniqueEdges[M],d),f.cross(d,v),!v.almostZero()){v.normalize();const R=m.testSepAxis(v,t,e,n,i,s);if(R===!1)return!1;R<_&&(_=R,o.copy(v))}}return i.vsub(e,h),h.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,n,i,s,o){const a=this;dr.project(a,t,n,i,La),dr.project(e,t,s,o,Ia);const l=La[0],c=La[1],u=Ia[0],h=Ia[1];if(l<h||u<c)return!1;const f=l-h,d=u-c;return f<d?f:d}calculateLocalInertia(t,e){const n=new F,i=new F;this.computeLocalAABB(i,n);const s=n.x-i.x,o=n.y-i.y,a=n.z-i.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*s*2*s+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*s*2*s)}getPlaneConstantOfFace(t){const e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,s,o,a){const l=new F,c=new F,u=new F,h=new F,f=new F,d=new F,v=new F,_=new F,m=this,p=[],M=i,R=p;let b=-1,L=Number.MAX_VALUE;for(let w=0;w<m.faces.length;w++){l.copy(m.faceNormals[w]),n.vmult(l,l);const I=l.dot(t);I<L&&(L=I,b=w)}if(b<0)return;const T=m.faces[b];T.connectedFaces=[];for(let w=0;w<m.faces.length;w++)for(let I=0;I<m.faces[w].length;I++)T.indexOf(m.faces[w][I])!==-1&&w!==b&&T.connectedFaces.indexOf(w)===-1&&T.connectedFaces.push(w);const S=T.length;for(let w=0;w<S;w++){const I=m.vertices[T[w]],U=m.vertices[T[(w+1)%S]];I.vsub(U,c),u.copy(c),n.vmult(u,u),e.vadd(u,u),h.copy(this.faceNormals[b]),n.vmult(h,h),e.vadd(h,h),u.cross(h,f),f.negate(f),d.copy(I),n.vmult(d,d),e.vadd(d,d);const P=T.connectedFaces[w];v.copy(this.faceNormals[P]);const O=this.getPlaneConstantOfFace(P);_.copy(v),n.vmult(_,_);const D=O-_.dot(e);for(this.clipFaceAgainstPlane(M,R,_,D);M.length;)M.shift();for(;R.length;)M.push(R.shift())}v.copy(this.faceNormals[b]);const A=this.getPlaneConstantOfFace(b);_.copy(v),n.vmult(_,_);const E=A-_.dot(e);for(let w=0;w<M.length;w++){let I=_.dot(M[w])+E;if(I<=s&&(console.log(`clamped: depth=${I} to minDist=${s}`),I=s),I<=o){const U=M[w];if(I<=1e-6){const P={point:U,normal:_,depth:I};a.push(P)}}}}clipFaceAgainstPlane(t,e,n,i){let s,o;const a=t.length;if(a<2)return e;let l=t[t.length-1],c=t[0];s=n.dot(l)+i;for(let u=0;u<a;u++){if(c=t[u],o=n.dot(c)+i,s<0)if(o<0){const h=new F;h.copy(c),e.push(h)}else{const h=new F;l.lerp(c,s/(s-o),h),e.push(h)}else if(o<0){const h=new F;l.lerp(c,s/(s-o),h),e.push(h),e.push(c)}l=c,s=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new F);const n=this.vertices,i=this.worldVertices;for(let s=0;s!==this.vertices.length;s++)e.vmult(n[s],i[s]),t.vadd(i[s],i[s]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){const n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){const s=n[i];s.x<t.x?t.x=s.x:s.x>e.x&&(e.x=s.x),s.y<t.y?t.y=s.y:s.y>e.y&&(e.y=s.y),s.z<t.z?t.z=s.z:s.z>e.z&&(e.z=s.z)}}computeWorldFaceNormals(t){const e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new F);const n=this.faceNormals,i=this.worldFaceNormals;for(let s=0;s!==e;s++)t.vmult(n[s],i[s]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0;const e=this.vertices;for(let n=0;n!==e.length;n++){const i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){const s=this.vertices;let o,a,l,c,u,h,f=new F;for(let d=0;d<s.length;d++){f.copy(s[d]),e.vmult(f,f),t.vadd(f,f);const v=f;(o===void 0||v.x<o)&&(o=v.x),(c===void 0||v.x>c)&&(c=v.x),(a===void 0||v.y<a)&&(a=v.y),(u===void 0||v.y>u)&&(u=v.y),(l===void 0||v.z<l)&&(l=v.z),(h===void 0||v.z>h)&&(h=v.z)}n.set(o,a,l),i.set(c,u,h)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new F);const e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){const n=this.vertices.length,i=this.vertices;if(e){for(let s=0;s<n;s++){const o=i[s];e.vmult(o,o)}for(let s=0;s<this.faceNormals.length;s++){const o=this.faceNormals[s];e.vmult(o,o)}}if(t)for(let s=0;s<n;s++){const o=i[s];o.vadd(t,o)}}pointIsInside(t){const e=this.vertices,n=this.faces,i=this.faceNormals,s=new F;this.getAveragePointLocal(s);for(let o=0;o<this.faces.length;o++){let a=i[o];const l=e[n[o][0]],c=new F;t.vsub(l,c);const u=a.dot(c),h=new F;s.vsub(l,h);const f=a.dot(h);if(u<0&&f>0||u>0&&f<0)return!1}return-1}static project(t,e,n,i,s){const o=t.vertices.length,a=r_;let l=0,c=0;const u=o_,h=t.vertices;u.setZero(),ue.vectorToLocalFrame(n,i,e,a),ue.pointToLocalFrame(n,i,u,u);const f=u.dot(a);c=l=h[0].dot(a);for(let d=1;d<o;d++){const v=h[d].dot(a);v>l&&(l=v),v<c&&(c=v)}if(c-=f,l-=f,c>l){const d=c;c=l,l=d}s[0]=l,s[1]=c}}const La=[],Ia=[];new F;const r_=new F,o_=new F;class Ar extends Ut{constructor(t){super({type:Ut.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){const t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=F,s=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],l=new dr({vertices:s,faces:o,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new F),Ar.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){const i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){const n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let s=0;s!==n.length;s++)e.vmult(n[s],n[s]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){const i=this.halfExtents,s=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let o=0;o<s.length;o++)wi.set(s[o][0],s[o][1],s[o][2]),e.vmult(wi,wi),t.vadd(wi,wi),n(wi.x,wi.y,wi.z)}calculateWorldAABB(t,e,n,i){const s=this.halfExtents;On[0].set(s.x,s.y,s.z),On[1].set(-s.x,s.y,s.z),On[2].set(-s.x,-s.y,s.z),On[3].set(-s.x,-s.y,-s.z),On[4].set(s.x,-s.y,-s.z),On[5].set(s.x,s.y,-s.z),On[6].set(-s.x,s.y,-s.z),On[7].set(s.x,-s.y,s.z);const o=On[0];e.vmult(o,o),t.vadd(o,o),i.copy(o),n.copy(o);for(let a=1;a<8;a++){const l=On[a];e.vmult(l,l),t.vadd(l,l);const c=l.x,u=l.y,h=l.z;c>i.x&&(i.x=c),u>i.y&&(i.y=u),h>i.z&&(i.z=h),c<n.x&&(n.x=c),u<n.y&&(n.y=u),h<n.z&&(n.z=h)}}}const wi=new F,On=[new F,new F,new F,new F,new F,new F,new F,new F],fc={DYNAMIC:1,STATIC:2,KINEMATIC:4},dc={AWAKE:0,SLEEPY:1,SLEEPING:2};class Nt extends tf{constructor(t){t===void 0&&(t={}),super(),this.id=Nt.idCounter++,this.index=-1,this.world=null,this.vlambda=new F,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new F,this.previousPosition=new F,this.interpolatedPosition=new F,this.initPosition=new F,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new F,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new F,this.force=new F;const e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?Nt.STATIC:Nt.DYNAMIC,typeof t.type==typeof Nt.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=Nt.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new F,this.quaternion=new Ue,this.initQuaternion=new Ue,this.previousQuaternion=new Ue,this.interpolatedQuaternion=new Ue,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new F,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new F,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new F,this.invInertia=new F,this.invInertiaWorld=new Ln,this.invMassSolve=0,this.invInertiaSolve=new F,this.invInertiaWorldSolve=new Ln,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new F(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new F(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new vn,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new F,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){const t=this.sleepState;this.sleepState=Nt.AWAKE,this.wakeUpAfterNarrowphase=!1,t===Nt.SLEEPING&&this.dispatchEvent(Nt.wakeupEvent)}sleep(){this.sleepState=Nt.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){const e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===Nt.AWAKE&&n<i?(this.sleepState=Nt.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(Nt.sleepyEvent)):e===Nt.SLEEPY&&n>i?this.wakeUp():e===Nt.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(Nt.sleepEvent))}}updateSolveMassProperties(){this.sleepState===Nt.SLEEPING||this.type===Nt.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new F),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new F),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new F),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new F),this.quaternion.vmult(t,e),e}addShape(t,e,n){const i=new F,s=new Ue;return e&&i.copy(e),n&&s.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(s),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){const e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){const t=this.shapes,e=this.shapeOffsets,n=t.length;let i=0;for(let s=0;s!==n;s++){const o=t[s];o.updateBoundingSphereRadius();const a=e[s].length(),l=o.boundingSphereRadius;a+l>i&&(i=a+l)}this.boundingRadius=i}updateAABB(){const t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,s=a_,o=l_,a=this.quaternion,l=this.aabb,c=c_;for(let u=0;u!==i;u++){const h=t[u];a.vmult(e[u],s),s.vadd(this.position,s),a.mult(n[u],o),h.calculateWorldAABB(s,o,c.lowerBound,c.upperBound),u===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){const e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){const n=u_,i=h_;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new F),this.type!==Nt.DYNAMIC)return;this.sleepState===Nt.SLEEPING&&this.wakeUp();const n=f_;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new F),this.type!==Nt.DYNAMIC)return;const n=d_,i=p_;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===Nt.DYNAMIC&&(this.sleepState===Nt.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new F),this.type!==Nt.DYNAMIC)return;this.sleepState===Nt.SLEEPING&&this.wakeUp();const n=e,i=m_;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);const s=g_;n.cross(t,s),this.invInertiaWorld.vmult(s,s),this.angularVelocity.vadd(s,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new F),this.type!==Nt.DYNAMIC)return;const n=v_,i=__;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){const t=x_;this.invMass=this.mass>0?1/this.mass:0;const e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Ar.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){const n=new F;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===Nt.DYNAMIC||this.type===Nt.KINEMATIC)||this.sleepState===Nt.SLEEPING)return;const i=this.velocity,s=this.angularVelocity,o=this.position,a=this.force,l=this.torque,c=this.quaternion,u=this.invMass,h=this.invInertiaWorld,f=this.linearFactor,d=u*t;i.x+=a.x*d*f.x,i.y+=a.y*d*f.y,i.z+=a.z*d*f.z;const v=h.elements,_=this.angularFactor,m=l.x*_.x,p=l.y*_.y,M=l.z*_.z;s.x+=t*(v[0]*m+v[1]*p+v[2]*M),s.y+=t*(v[3]*m+v[4]*p+v[5]*M),s.z+=t*(v[6]*m+v[7]*p+v[8]*M),o.x+=i.x*t,o.y+=i.y*t,o.z+=i.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}}Nt.idCounter=0;Nt.COLLIDE_EVENT_NAME="collide";Nt.DYNAMIC=fc.DYNAMIC;Nt.STATIC=fc.STATIC;Nt.KINEMATIC=fc.KINEMATIC;Nt.AWAKE=dc.AWAKE;Nt.SLEEPY=dc.SLEEPY;Nt.SLEEPING=dc.SLEEPING;Nt.wakeupEvent={type:"wakeup"};Nt.sleepyEvent={type:"sleepy"};Nt.sleepEvent={type:"sleep"};const a_=new F,l_=new Ue,c_=new vn,u_=new Ln,h_=new Ln;new Ln;const f_=new F,d_=new F,p_=new F,m_=new F,g_=new F,v_=new F,__=new F,x_=new F;class ef{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&Nt.STATIC)!==0||t.sleepState===Nt.SLEEPING)&&((e.type&Nt.STATIC)!==0||e.sleepState===Nt.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){const s=y_;e.position.vsub(t.position,s);const o=(t.boundingRadius+e.boundingRadius)**2;s.lengthSquared()<o&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){const n=M_,i=S_,s=b_,o=t.length;for(let a=0;a!==o;a++)i[a]=t[a],s[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){const l=i[a].id,c=s[a].id,u=l<c?`${l},${c}`:`${c},${l}`;n[u]=a,n.keys.push(u)}for(let a=0;a!==n.keys.length;a++){const l=n.keys.pop(),c=n[l];t.push(i[c]),e.push(s[c]),delete n[l]}}setWorld(t){}static boundingSphereCheck(t,e){const n=new F;t.position.vsub(e.position,n);const i=t.shapes[0],s=e.shapes[0];return Math.pow(i.boundingSphereRadius+s.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}}const y_=new F;new F;new Ue;new F;const M_={keys:[]},S_=[],b_=[];new F;new F;new F;class E_ extends ef{constructor(){super()}collisionPairs(t,e,n){const i=t.bodies,s=i.length;let o,a;for(let l=0;l!==s;l++)for(let c=0;c!==l;c++)o=i[l],a=i[c],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){const s=t.bodies[i];s.aabbNeedsUpdate&&s.updateAABB(),s.aabb.overlaps(e)&&n.push(s)}return n}}class Co{constructor(){this.rayFromWorld=new F,this.rayToWorld=new F,this.hitNormalWorld=new F,this.hitPointWorld=new F,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,s,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=s,this.body=o,this.distance=a}}let nf,sf,rf,of,af,lf,cf;const pc={CLOSEST:1,ANY:2,ALL:4};nf=Ut.types.SPHERE;sf=Ut.types.PLANE;rf=Ut.types.BOX;of=Ut.types.CYLINDER;af=Ut.types.CONVEXPOLYHEDRON;lf=Ut.types.HEIGHTFIELD;cf=Ut.types.TRIMESH;class Ne{get[nf](){return this._intersectSphere}get[sf](){return this._intersectPlane}get[rf](){return this._intersectBox}get[of](){return this._intersectConvex}get[af](){return this._intersectConvex}get[lf](){return this._intersectHeightfield}get[cf](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new F),e===void 0&&(e=new F),this.from=t.clone(),this.to=e.clone(),this.direction=new F,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=Ne.ANY,this.result=new Co,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||Ne.ANY,this.result=e.result||new Co,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(Gu),Da.length=0,t.broadphase.aabbQuery(t,Gu,Da),this.intersectBodies(Da),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());const n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;const i=w_,s=T_;for(let o=0,a=t.shapes.length;o<a;o++){const l=t.shapes[o];if(!(n&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],s),t.quaternion.vmult(t.shapeOffsets[o],i),i.vadd(t.position,i),this.intersectShape(l,s,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){const s=this.from;if(k_(s,this.direction,n)>t.boundingSphereRadius)return;const a=this[t.type];a&&a.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,s){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,s)}_intersectPlane(t,e,n,i,s){const o=this.from,a=this.to,l=this.direction,c=new F(0,0,1);e.vmult(c,c);const u=new F;o.vsub(n,u);const h=u.dot(c);a.vsub(n,u);const f=u.dot(c);if(h*f>0||o.distanceTo(a)<h)return;const d=c.dot(l);if(Math.abs(d)<this.precision)return;const v=new F,_=new F,m=new F;o.vsub(n,v);const p=-c.dot(v)/d;l.scale(p,_),o.vadd(_,m),this.reportIntersection(c,m,s,i,-1)}getAABB(t){const{lowerBound:e,upperBound:n}=t,i=this.to,s=this.from;e.x=Math.min(i.x,s.x),e.y=Math.min(i.y,s.y),e.z=Math.min(i.z,s.z),n.x=Math.max(i.x,s.x),n.y=Math.max(i.y,s.y),n.z=Math.max(i.z,s.z)}_intersectHeightfield(t,e,n,i,s){t.data,t.elementSize;const o=A_;o.from.copy(this.from),o.to.copy(this.to),ue.pointToLocalFrame(n,e,o.from,o.from),ue.pointToLocalFrame(n,e,o.to,o.to),o.updateDirection();const a=R_;let l,c,u,h;l=c=0,u=h=t.data.length-1;const f=new vn;o.getAABB(f),t.getIndexOfPosition(f.lowerBound.x,f.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),t.getIndexOfPosition(f.upperBound.x,f.upperBound.y,a,!0),u=Math.min(u,a[0]+1),h=Math.min(h,a[1]+1);for(let d=l;d<u;d++)for(let v=c;v<h;v++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(d,v,f),!!f.overlapsRay(o)){if(t.getConvexTrianglePillar(d,v,!1),ue.pointToWorldFrame(n,e,t.pillarOffset,co),this._intersectConvex(t.pillarConvex,e,co,i,s,Wu),this.result.shouldStop)return;t.getConvexTrianglePillar(d,v,!0),ue.pointToWorldFrame(n,e,t.pillarOffset,co),this._intersectConvex(t.pillarConvex,e,co,i,s,Wu)}}}_intersectSphere(t,e,n,i,s){const o=this.from,a=this.to,l=t.radius,c=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,u=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),h=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-l**2,f=u**2-4*c*h,d=C_,v=P_;if(!(f<0))if(f===0)o.lerp(a,f,d),d.vsub(n,v),v.normalize(),this.reportIntersection(v,d,s,i,-1);else{const _=(-u-Math.sqrt(f))/(2*c),m=(-u+Math.sqrt(f))/(2*c);if(_>=0&&_<=1&&(o.lerp(a,_,d),d.vsub(n,v),v.normalize(),this.reportIntersection(v,d,s,i,-1)),this.result.shouldStop)return;m>=0&&m<=1&&(o.lerp(a,m,d),d.vsub(n,v),v.normalize(),this.reportIntersection(v,d,s,i,-1))}}_intersectConvex(t,e,n,i,s,o){const a=L_,l=Xu,c=o&&o.faceList||null,u=t.faces,h=t.vertices,f=t.faceNormals,d=this.direction,v=this.from,_=this.to,m=v.distanceTo(_),p=c?c.length:u.length,M=this.result;for(let R=0;!M.shouldStop&&R<p;R++){const b=c?c[R]:R,L=u[b],T=f[b],S=e,A=n;l.copy(h[L[0]]),S.vmult(l,l),l.vadd(A,l),l.vsub(v,l),S.vmult(T,a);const E=d.dot(a);if(Math.abs(E)<this.precision)continue;const w=a.dot(l)/E;if(!(w<0)){d.scale(w,on),on.vadd(v,on),Rn.copy(h[L[0]]),S.vmult(Rn,Rn),A.vadd(Rn,Rn);for(let I=1;!M.shouldStop&&I<L.length-1;I++){Bn.copy(h[L[I]]),zn.copy(h[L[I+1]]),S.vmult(Bn,Bn),S.vmult(zn,zn),A.vadd(Bn,Bn),A.vadd(zn,zn);const U=on.distanceTo(v);!(Ne.pointInTriangle(on,Rn,Bn,zn)||Ne.pointInTriangle(on,Bn,Rn,zn))||U>m||this.reportIntersection(a,on,s,i,b)}}}}_intersectTrimesh(t,e,n,i,s,o){const a=I_,l=B_,c=z_,u=Xu,h=D_,f=N_,d=U_,v=O_,_=F_,m=t.indices;t.vertices;const p=this.from,M=this.to,R=this.direction;c.position.copy(n),c.quaternion.copy(e),ue.vectorToLocalFrame(n,e,R,h),ue.pointToLocalFrame(n,e,p,f),ue.pointToLocalFrame(n,e,M,d),d.x*=t.scale.x,d.y*=t.scale.y,d.z*=t.scale.z,f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,d.vsub(f,h),h.normalize();const b=f.distanceSquared(d);t.tree.rayQuery(this,c,l);for(let L=0,T=l.length;!this.result.shouldStop&&L!==T;L++){const S=l[L];t.getNormal(S,a),t.getVertex(m[S*3],Rn),Rn.vsub(f,u);const A=h.dot(a),E=a.dot(u)/A;if(E<0)continue;h.scale(E,on),on.vadd(f,on),t.getVertex(m[S*3+1],Bn),t.getVertex(m[S*3+2],zn);const w=on.distanceSquared(f);!(Ne.pointInTriangle(on,Bn,Rn,zn)||Ne.pointInTriangle(on,Rn,Bn,zn))||w>b||(ue.vectorToWorldFrame(e,a,_),ue.pointToWorldFrame(n,e,on,v),this.reportIntersection(_,v,s,i,S))}l.length=0}reportIntersection(t,e,n,i,s){const o=this.from,a=this.to,l=o.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof s<"u"?s:-1,this.mode){case Ne.ALL:this.hasHit=!0,c.set(o,a,t,e,n,i,l),c.hasHit=!0,this.callback(c);break;case Ne.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,i,l));break;case Ne.ANY:this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,i,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,ji),n.vsub(e,ir),t.vsub(e,Na);const s=ji.dot(ji),o=ji.dot(ir),a=ji.dot(Na),l=ir.dot(ir),c=ir.dot(Na);let u,h;return(u=l*a-o*c)>=0&&(h=s*c-o*a)>=0&&u+h<s*l-o*o}}Ne.CLOSEST=pc.CLOSEST;Ne.ANY=pc.ANY;Ne.ALL=pc.ALL;const Gu=new vn,Da=[],ir=new F,Na=new F,w_=new F,T_=new Ue,on=new F,Rn=new F,Bn=new F,zn=new F;new F;new Co;const Wu={faceList:[0]},co=new F,A_=new Ne,R_=[],C_=new F,P_=new F,L_=new F;new F;new F;const Xu=new F,I_=new F,D_=new F,N_=new F,U_=new F,F_=new F,O_=new F;new vn;const B_=[],z_=new ue,ji=new F,uo=new F;function k_(r,t,e){e.vsub(r,ji);const n=ji.dot(t);return t.scale(n,uo),uo.vadd(r,uo),e.distanceTo(uo)}class Is extends ef{static checkBounds(t,e,n){let i,s;n===0?(i=t.position.x,s=e.position.x):n===1?(i=t.position.y,s=e.position.y):n===2&&(i=t.position.z,s=e.position.z);const o=t.boundingRadius,a=e.boundingRadius,l=i+o;return s-a<l}static insertionSortX(t){for(let e=1,n=t.length;e<n;e++){const i=t[e];let s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.x<=i.aabb.lowerBound.x);s--)t[s+1]=t[s];t[s+1]=i}return t}static insertionSortY(t){for(let e=1,n=t.length;e<n;e++){const i=t[e];let s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.y<=i.aabb.lowerBound.y);s--)t[s+1]=t[s];t[s+1]=i}return t}static insertionSortZ(t){for(let e=1,n=t.length;e<n;e++){const i=t[e];let s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.z<=i.aabb.lowerBound.z);s--)t[s+1]=t[s];t[s+1]=i}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;const e=this.axisList;this._addBodyHandler=n=>{e.push(n.body)},this._removeBodyHandler=n=>{const i=e.indexOf(n.body);i!==-1&&e.splice(i,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,n){const i=this.axisList,s=i.length,o=this.axisIndex;let a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==s;a++){const c=i[a];for(l=a+1;l<s;l++){const u=i[l];if(this.needBroadphaseCollision(c,u)){if(!Is.checkBounds(c,u,o))break;this.intersectionTest(c,u,e,n)}}}}sortList(){const t=this.axisList,e=this.axisIndex,n=t.length;for(let i=0;i!==n;i++){const s=t[i];s.aabbNeedsUpdate&&s.updateAABB()}e===0?Is.insertionSortX(t):e===1?Is.insertionSortY(t):e===2&&Is.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,n=0,i=0,s=0,o=0;const a=this.axisList,l=a.length,c=1/l;for(let d=0;d!==l;d++){const v=a[d],_=v.position.x;t+=_,e+=_*_;const m=v.position.y;n+=m,i+=m*m;const p=v.position.z;s+=p,o+=p*p}const u=e-t*t*c,h=i-n*n*c,f=o-s*s*c;u>h?u>f?this.axisIndex=0:this.axisIndex=2:h>f?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);const i=this.axisIndex;let s="x";i===1&&(s="y"),i===2&&(s="z");const o=this.axisList;e.lowerBound[s],e.upperBound[s];for(let a=0;a<o.length;a++){const l=o[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(e)&&n.push(l)}return n}}class V_{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}}class qu{constructor(){this.spatial=new F,this.rotational=new F}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}}class Nr{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=Nr.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new qu,this.jacobianElementB=new qu,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){const i=e,s=t,o=n;this.a=4/(o*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(o*o*s*(1+4*i))}computeB(t,e,n){const i=this.computeGW(),s=this.computeGq(),o=this.computeGiMf();return-s*t-i*e-o*n}computeGq(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.position,o=i.position;return t.spatial.dot(s)+e.spatial.dot(o)}computeGW(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.velocity,o=i.velocity,a=n.angularVelocity,l=i.angularVelocity;return t.multiplyVectors(s,a)+e.multiplyVectors(o,l)}computeGWlambda(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.vlambda,o=i.vlambda,a=n.wlambda,l=i.wlambda;return t.multiplyVectors(s,a)+e.multiplyVectors(o,l)}computeGiMf(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.force,o=n.torque,a=i.force,l=i.torque,c=n.invMassSolve,u=i.invMassSolve;return s.scale(c,Yu),a.scale(u,ju),n.invInertiaWorldSolve.vmult(o,Zu),i.invInertiaWorldSolve.vmult(l,Ku),t.multiplyVectors(Yu,Zu)+e.multiplyVectors(ju,Ku)}computeGiMGt(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.invMassSolve,o=i.invMassSolve,a=n.invInertiaWorldSolve,l=i.invInertiaWorldSolve;let c=s+o;return a.vmult(t.rotational,ho),c+=ho.dot(t.rotational),l.vmult(e.rotational,ho),c+=ho.dot(e.rotational),c}addToWlambda(t){const e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,s=this.bj,o=H_;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),s.vlambda.addScaledVector(s.invMassSolve*t,n.spatial,s.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,o),i.wlambda.addScaledVector(t,o,i.wlambda),s.invInertiaWorldSolve.vmult(n.rotational,o),s.wlambda.addScaledVector(t,o,s.wlambda)}computeC(){return this.computeGiMGt()+this.eps}}Nr.idCounter=0;const Yu=new F,ju=new F,Zu=new F,Ku=new F,ho=new F,H_=new F;class G_ extends Nr{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new F,this.rj=new F,this.ni=new F}computeB(t){const e=this.a,n=this.b,i=this.bi,s=this.bj,o=this.ri,a=this.rj,l=W_,c=X_,u=i.velocity,h=i.angularVelocity;i.force,i.torque;const f=s.velocity,d=s.angularVelocity;s.force,s.torque;const v=q_,_=this.jacobianElementA,m=this.jacobianElementB,p=this.ni;o.cross(p,l),a.cross(p,c),p.negate(_.spatial),l.negate(_.rotational),m.spatial.copy(p),m.rotational.copy(c),v.copy(s.position),v.vadd(a,v),v.vsub(i.position,v),v.vsub(o,v);const M=p.dot(v),R=this.restitution+1,b=R*f.dot(p)-R*u.dot(p)+d.dot(c)-h.dot(l),L=this.computeGiMf();return-M*e-b*n-t*L}getImpactVelocityAlongNormal(){const t=Y_,e=j_,n=Z_,i=K_,s=$_;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,s),this.ni.dot(s)}}const W_=new F,X_=new F,q_=new F,Y_=new F,j_=new F,Z_=new F,K_=new F,$_=new F;new F;new F;new F;new F;new F;new F;new F;new F;new F;new F;class $u extends Nr{constructor(t,e,n){super(t,e,-n,n),this.ri=new F,this.rj=new F,this.t=new F}computeB(t){this.a;const e=this.b;this.bi,this.bj;const n=this.ri,i=this.rj,s=J_,o=Q_,a=this.t;n.cross(a,s),i.cross(a,o);const l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),s.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(o);const u=this.computeGW(),h=this.computeGiMf();return-u*e-t*h}}const J_=new F,Q_=new F;class zo{constructor(t,e,n){n=V_.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=zo.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}}zo.idCounter=0;class ko{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=ko.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}}ko.idCounter=0;new F;new F;new F;new F;new F;new F;new F;new F;new F;new F;new F;new F;new F;new F;new F;new F;new F;new F;new F;new Ne;new F;new F;new F;new F(1,0,0),new F(0,1,0),new F(0,0,1);new F;new F;new F;new F;new F;new F;new F;new F;new F;new F;new F;new F;new F;new F;new F;new F;new F;new F;new F;new F;class tx extends Ut{constructor(){super({type:Ut.types.PLANE}),this.worldNormal=new F,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(t){const e=this.worldNormal;e.set(0,0,1),t.vmult(e,e),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(t,e){return e===void 0&&(e=new F),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,n,i){ri.set(0,0,1),e.vmult(ri,ri);const s=Number.MAX_VALUE;n.set(-s,-s,-s),i.set(s,s,s),ri.x===1?i.x=t.x:ri.x===-1&&(n.x=t.x),ri.y===1?i.y=t.y:ri.y===-1&&(n.y=t.y),ri.z===1?i.z=t.z:ri.z===-1&&(n.z=t.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}}const ri=new F;new F;new F;new F;new F;new F;new F;new F;new F;new F;new F;new vn;new F;new vn;new F;new F;new F;new F;new F;new F;new F;new vn;new F;new ue;new vn;class ex{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){const e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}}class nx extends ex{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0;const i=this.iterations,s=this.tolerance*this.tolerance,o=this.equations,a=o.length,l=e.bodies,c=l.length,u=t;let h,f,d,v,_,m;if(a!==0)for(let b=0;b!==c;b++)l[b].updateSolveMassProperties();const p=sx,M=rx,R=ix;p.length=a,M.length=a,R.length=a;for(let b=0;b!==a;b++){const L=o[b];R[b]=0,M[b]=L.computeB(u),p[b]=1/L.computeC()}if(a!==0){for(let T=0;T!==c;T++){const S=l[T],A=S.vlambda,E=S.wlambda;A.set(0,0,0),E.set(0,0,0)}for(n=0;n!==i;n++){v=0;for(let T=0;T!==a;T++){const S=o[T];h=M[T],f=p[T],m=R[T],_=S.computeGWlambda(),d=f*(h-_-S.eps*m),m+d<S.minForce?d=S.minForce-m:m+d>S.maxForce&&(d=S.maxForce-m),R[T]+=d,v+=d>0?d:-d,S.addToWlambda(d)}if(v*v<s)break}for(let T=0;T!==c;T++){const S=l[T],A=S.velocity,E=S.angularVelocity;S.vlambda.vmul(S.linearFactor,S.vlambda),A.vadd(S.vlambda,A),S.wlambda.vmul(S.angularFactor,S.wlambda),E.vadd(S.wlambda,E)}let b=o.length;const L=1/u;for(;b--;)o[b].multiplier=R[b]*L}return n}}const ix=[],sx=[],rx=[];class ox{constructor(){this.objects=[],this.type=Object}release(){const t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){const e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}}class ax extends ox{constructor(){super(...arguments),this.type=F}constructObject(){return new F}}const Se={sphereSphere:Ut.types.SPHERE,spherePlane:Ut.types.SPHERE|Ut.types.PLANE,boxBox:Ut.types.BOX|Ut.types.BOX,sphereBox:Ut.types.SPHERE|Ut.types.BOX,planeBox:Ut.types.PLANE|Ut.types.BOX,convexConvex:Ut.types.CONVEXPOLYHEDRON,sphereConvex:Ut.types.SPHERE|Ut.types.CONVEXPOLYHEDRON,planeConvex:Ut.types.PLANE|Ut.types.CONVEXPOLYHEDRON,boxConvex:Ut.types.BOX|Ut.types.CONVEXPOLYHEDRON,sphereHeightfield:Ut.types.SPHERE|Ut.types.HEIGHTFIELD,boxHeightfield:Ut.types.BOX|Ut.types.HEIGHTFIELD,convexHeightfield:Ut.types.CONVEXPOLYHEDRON|Ut.types.HEIGHTFIELD,sphereParticle:Ut.types.PARTICLE|Ut.types.SPHERE,planeParticle:Ut.types.PLANE|Ut.types.PARTICLE,boxParticle:Ut.types.BOX|Ut.types.PARTICLE,convexParticle:Ut.types.PARTICLE|Ut.types.CONVEXPOLYHEDRON,cylinderCylinder:Ut.types.CYLINDER,sphereCylinder:Ut.types.SPHERE|Ut.types.CYLINDER,planeCylinder:Ut.types.PLANE|Ut.types.CYLINDER,boxCylinder:Ut.types.BOX|Ut.types.CYLINDER,convexCylinder:Ut.types.CONVEXPOLYHEDRON|Ut.types.CYLINDER,heightfieldCylinder:Ut.types.HEIGHTFIELD|Ut.types.CYLINDER,particleCylinder:Ut.types.PARTICLE|Ut.types.CYLINDER,sphereTrimesh:Ut.types.SPHERE|Ut.types.TRIMESH,planeTrimesh:Ut.types.PLANE|Ut.types.TRIMESH};class lx{get[Se.sphereSphere](){return this.sphereSphere}get[Se.spherePlane](){return this.spherePlane}get[Se.boxBox](){return this.boxBox}get[Se.sphereBox](){return this.sphereBox}get[Se.planeBox](){return this.planeBox}get[Se.convexConvex](){return this.convexConvex}get[Se.sphereConvex](){return this.sphereConvex}get[Se.planeConvex](){return this.planeConvex}get[Se.boxConvex](){return this.boxConvex}get[Se.sphereHeightfield](){return this.sphereHeightfield}get[Se.boxHeightfield](){return this.boxHeightfield}get[Se.convexHeightfield](){return this.convexHeightfield}get[Se.sphereParticle](){return this.sphereParticle}get[Se.planeParticle](){return this.planeParticle}get[Se.boxParticle](){return this.boxParticle}get[Se.convexParticle](){return this.convexParticle}get[Se.cylinderCylinder](){return this.convexConvex}get[Se.sphereCylinder](){return this.sphereConvex}get[Se.planeCylinder](){return this.planeConvex}get[Se.boxCylinder](){return this.boxConvex}get[Se.convexCylinder](){return this.convexConvex}get[Se.heightfieldCylinder](){return this.heightfieldCylinder}get[Se.particleCylinder](){return this.particleCylinder}get[Se.sphereTrimesh](){return this.sphereTrimesh}get[Se.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new ax,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,s,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new G_(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;const l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);const c=n.material||t.material,u=i.material||e.material;return c&&u&&c.restitution>=0&&u.restitution>=0&&(a.restitution=c.restitution*u.restitution),a.si=s||n,a.sj=o||i,a}createFrictionEquationsFromContact(t,e){const n=t.bi,i=t.bj,s=t.si,o=t.sj,a=this.world,l=this.currentContactMaterial;let c=l.friction;const u=s.material||n.material,h=o.material||i.material;if(u&&h&&u.friction>=0&&h.friction>=0&&(c=u.friction*h.friction),c>0){const f=c*(a.frictionGravity||a.gravity).length();let d=n.invMass+i.invMass;d>0&&(d=1/d);const v=this.frictionEquationPool,_=v.length?v.pop():new $u(n,i,f*d),m=v.length?v.pop():new $u(n,i,f*d);return _.bi=m.bi=n,_.bj=m.bj=i,_.minForce=m.minForce=-f*d,_.maxForce=m.maxForce=f*d,_.ri.copy(t.ri),_.rj.copy(t.rj),m.ri.copy(t.ri),m.rj.copy(t.rj),t.ni.tangents(_.t,m.t),_.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),m.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),_.enabled=m.enabled=t.enabled,e.push(_,m),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;const n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];Wi.setZero(),Es.setZero(),ws.setZero();const s=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==s?(Wi.vadd(e.ni,Wi),Es.vadd(e.ri,Es),ws.vadd(e.rj,ws)):(Wi.vsub(e.ni,Wi),Es.vadd(e.rj,Es),ws.vadd(e.ri,ws));const o=1/t;Es.scale(o,n.ri),ws.scale(o,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),Wi.normalize(),Wi.tangents(n.t,i.t)}getContacts(t,e,n,i,s,o,a){this.contactPointPool=s,this.frictionEquationPool=a,this.result=i,this.frictionResult=o;const l=hx,c=fx,u=cx,h=ux;for(let f=0,d=t.length;f!==d;f++){const v=t[f],_=e[f];let m=null;v.material&&_.material&&(m=n.getContactMaterial(v.material,_.material)||null);const p=v.type&Nt.KINEMATIC&&_.type&Nt.STATIC||v.type&Nt.STATIC&&_.type&Nt.KINEMATIC||v.type&Nt.KINEMATIC&&_.type&Nt.KINEMATIC;for(let M=0;M<v.shapes.length;M++){v.quaternion.mult(v.shapeOrientations[M],l),v.quaternion.vmult(v.shapeOffsets[M],u),u.vadd(v.position,u);const R=v.shapes[M];for(let b=0;b<_.shapes.length;b++){_.quaternion.mult(_.shapeOrientations[b],c),_.quaternion.vmult(_.shapeOffsets[b],h),h.vadd(_.position,h);const L=_.shapes[b];if(!(R.collisionFilterMask&L.collisionFilterGroup&&L.collisionFilterMask&R.collisionFilterGroup)||u.distanceTo(h)>R.boundingSphereRadius+L.boundingSphereRadius)continue;let T=null;R.material&&L.material&&(T=n.getContactMaterial(R.material,L.material)||null),this.currentContactMaterial=T||m||n.defaultContactMaterial;const S=R.type|L.type,A=this[S];if(A){let E=!1;R.type<L.type?E=A.call(this,R,L,u,h,l,c,v,_,R,L,p):E=A.call(this,L,R,h,u,c,l,_,v,R,L,p),E&&p&&(n.shapeOverlapKeeper.set(R.id,L.id),n.bodyOverlapKeeper.set(v.id,_.id))}}}}}sphereSphere(t,e,n,i,s,o,a,l,c,u,h){if(h)return n.distanceSquared(i)<(t.radius+e.radius)**2;const f=this.createContactEquation(a,l,t,e,c,u);i.vsub(n,f.ni),f.ni.normalize(),f.ri.copy(f.ni),f.rj.copy(f.ni),f.ri.scale(t.radius,f.ri),f.rj.scale(-e.radius,f.rj),f.ri.vadd(n,f.ri),f.ri.vsub(a.position,f.ri),f.rj.vadd(i,f.rj),f.rj.vsub(l.position,f.rj),this.result.push(f),this.createFrictionEquationsFromContact(f,this.frictionResult)}spherePlane(t,e,n,i,s,o,a,l,c,u,h){const f=this.createContactEquation(a,l,t,e,c,u);if(f.ni.set(0,0,1),o.vmult(f.ni,f.ni),f.ni.negate(f.ni),f.ni.normalize(),f.ni.scale(t.radius,f.ri),n.vsub(i,fo),f.ni.scale(f.ni.dot(fo),Ju),fo.vsub(Ju,f.rj),-fo.dot(f.ni)<=t.radius){if(h)return!0;const d=f.ri,v=f.rj;d.vadd(n,d),d.vsub(a.position,d),v.vadd(i,v),v.vsub(l.position,v),this.result.push(f),this.createFrictionEquationsFromContact(f,this.frictionResult)}}boxBox(t,e,n,i,s,o,a,l,c,u,h){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,s,o,a,l,t,e,h)}sphereBox(t,e,n,i,s,o,a,l,c,u,h){const f=this.v3pool,d=Bx;n.vsub(i,po),e.getSideNormals(d,o);const v=t.radius;let _=!1;const m=kx,p=Vx,M=Hx;let R=null,b=0,L=0,T=0,S=null;for(let x=0,g=d.length;x!==g&&_===!1;x++){const y=Ux;y.copy(d[x]);const C=y.length();y.normalize();const B=po.dot(y);if(B<C+v&&B>0){const H=Fx,W=Ox;H.copy(d[(x+1)%3]),W.copy(d[(x+2)%3]);const ct=H.length(),ht=W.length();H.normalize(),W.normalize();const et=po.dot(H),X=po.dot(W);if(et<ct&&et>-ct&&X<ht&&X>-ht){const K=Math.abs(B-C-v);if((S===null||K<S)&&(S=K,L=et,T=X,R=C,m.copy(y),p.copy(H),M.copy(W),b++,h))return!0}}}if(b){_=!0;const x=this.createContactEquation(a,l,t,e,c,u);m.scale(-v,x.ri),x.ni.copy(m),x.ni.negate(x.ni),m.scale(R,m),p.scale(L,p),m.vadd(p,m),M.scale(T,M),m.vadd(M,x.rj),x.ri.vadd(n,x.ri),x.ri.vsub(a.position,x.ri),x.rj.vadd(i,x.rj),x.rj.vsub(l.position,x.rj),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}let A=f.get();const E=zx;for(let x=0;x!==2&&!_;x++)for(let g=0;g!==2&&!_;g++)for(let y=0;y!==2&&!_;y++)if(A.set(0,0,0),x?A.vadd(d[0],A):A.vsub(d[0],A),g?A.vadd(d[1],A):A.vsub(d[1],A),y?A.vadd(d[2],A):A.vsub(d[2],A),i.vadd(A,E),E.vsub(n,E),E.lengthSquared()<v*v){if(h)return!0;_=!0;const C=this.createContactEquation(a,l,t,e,c,u);C.ri.copy(E),C.ri.normalize(),C.ni.copy(C.ri),C.ri.scale(v,C.ri),C.rj.copy(A),C.ri.vadd(n,C.ri),C.ri.vsub(a.position,C.ri),C.rj.vadd(i,C.rj),C.rj.vsub(l.position,C.rj),this.result.push(C),this.createFrictionEquationsFromContact(C,this.frictionResult)}f.release(A),A=null;const w=f.get(),I=f.get(),U=f.get(),P=f.get(),O=f.get(),D=d.length;for(let x=0;x!==D&&!_;x++)for(let g=0;g!==D&&!_;g++)if(x%3!==g%3){d[g].cross(d[x],w),w.normalize(),d[x].vadd(d[g],I),U.copy(n),U.vsub(I,U),U.vsub(i,U);const y=U.dot(w);w.scale(y,P);let C=0;for(;C===x%3||C===g%3;)C++;O.copy(n),O.vsub(P,O),O.vsub(I,O),O.vsub(i,O);const B=Math.abs(y),H=O.length();if(B<d[C].length()&&H<v){if(h)return!0;_=!0;const W=this.createContactEquation(a,l,t,e,c,u);I.vadd(P,W.rj),W.rj.copy(W.rj),O.negate(W.ni),W.ni.normalize(),W.ri.copy(W.rj),W.ri.vadd(i,W.ri),W.ri.vsub(n,W.ri),W.ri.normalize(),W.ri.scale(v,W.ri),W.ri.vadd(n,W.ri),W.ri.vsub(a.position,W.ri),W.rj.vadd(i,W.rj),W.rj.vsub(l.position,W.rj),this.result.push(W),this.createFrictionEquationsFromContact(W,this.frictionResult)}}f.release(w,I,U,P,O)}planeBox(t,e,n,i,s,o,a,l,c,u,h){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,s,o,a,l,t,e,h)}convexConvex(t,e,n,i,s,o,a,l,c,u,h,f,d){const v=i2;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,s,i,o,v,f,d)){const _=[],m=s2;t.clipAgainstHull(n,s,e,i,o,v,-100,100,_);let p=0;for(let M=0;M!==_.length;M++){if(h)return!0;const R=this.createContactEquation(a,l,t,e,c,u),b=R.ri,L=R.rj;v.negate(R.ni),_[M].normal.negate(m),m.scale(_[M].depth,m),_[M].point.vadd(m,b),L.copy(_[M].point),b.vsub(n,b),L.vsub(i,L),b.vadd(n,b),b.vsub(a.position,b),L.vadd(i,L),L.vsub(l.position,L),this.result.push(R),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(R,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}}sphereConvex(t,e,n,i,s,o,a,l,c,u,h){const f=this.v3pool;n.vsub(i,Gx);const d=e.faceNormals,v=e.faces,_=e.vertices,m=t.radius;let p=!1;for(let M=0;M!==_.length;M++){const R=_[M],b=Yx;o.vmult(R,b),i.vadd(b,b);const L=qx;if(b.vsub(n,L),L.lengthSquared()<m*m){if(h)return!0;p=!0;const T=this.createContactEquation(a,l,t,e,c,u);T.ri.copy(L),T.ri.normalize(),T.ni.copy(T.ri),T.ri.scale(m,T.ri),b.vsub(i,T.rj),T.ri.vadd(n,T.ri),T.ri.vsub(a.position,T.ri),T.rj.vadd(i,T.rj),T.rj.vsub(l.position,T.rj),this.result.push(T),this.createFrictionEquationsFromContact(T,this.frictionResult);return}}for(let M=0,R=v.length;M!==R&&p===!1;M++){const b=d[M],L=v[M],T=jx;o.vmult(b,T);const S=Zx;o.vmult(_[L[0]],S),S.vadd(i,S);const A=Kx;T.scale(-m,A),n.vadd(A,A);const E=$x;A.vsub(S,E);const w=E.dot(T),I=Jx;if(n.vsub(S,I),w<0&&I.dot(T)>0){const U=[];for(let P=0,O=L.length;P!==O;P++){const D=f.get();o.vmult(_[L[P]],D),i.vadd(D,D),U.push(D)}if(Nx(U,T,n)){if(h)return!0;p=!0;const P=this.createContactEquation(a,l,t,e,c,u);T.scale(-m,P.ri),T.negate(P.ni);const O=f.get();T.scale(-w,O);const D=f.get();T.scale(-m,D),n.vsub(i,P.rj),P.rj.vadd(D,P.rj),P.rj.vadd(O,P.rj),P.rj.vadd(i,P.rj),P.rj.vsub(l.position,P.rj),P.ri.vadd(n,P.ri),P.ri.vsub(a.position,P.ri),f.release(O),f.release(D),this.result.push(P),this.createFrictionEquationsFromContact(P,this.frictionResult);for(let x=0,g=U.length;x!==g;x++)f.release(U[x]);return}else for(let P=0;P!==L.length;P++){const O=f.get(),D=f.get();o.vmult(_[L[(P+1)%L.length]],O),o.vmult(_[L[(P+2)%L.length]],D),i.vadd(O,O),i.vadd(D,D);const x=Wx;D.vsub(O,x);const g=Xx;x.unit(g);const y=f.get(),C=f.get();n.vsub(O,C);const B=C.dot(g);g.scale(B,y),y.vadd(O,y);const H=f.get();if(y.vsub(n,H),B>0&&B*B<x.lengthSquared()&&H.lengthSquared()<m*m){if(h)return!0;const W=this.createContactEquation(a,l,t,e,c,u);y.vsub(i,W.rj),y.vsub(n,W.ni),W.ni.normalize(),W.ni.scale(m,W.ri),W.rj.vadd(i,W.rj),W.rj.vsub(l.position,W.rj),W.ri.vadd(n,W.ri),W.ri.vsub(a.position,W.ri),this.result.push(W),this.createFrictionEquationsFromContact(W,this.frictionResult);for(let ct=0,ht=U.length;ct!==ht;ct++)f.release(U[ct]);f.release(O),f.release(D),f.release(y),f.release(H),f.release(C);return}f.release(O),f.release(D),f.release(y),f.release(H),f.release(C)}for(let P=0,O=U.length;P!==O;P++)f.release(U[P])}}}planeConvex(t,e,n,i,s,o,a,l,c,u,h){const f=Qx,d=t2;d.set(0,0,1),s.vmult(d,d);let v=0;const _=e2;for(let m=0;m!==e.vertices.length;m++)if(f.copy(e.vertices[m]),o.vmult(f,f),i.vadd(f,f),f.vsub(n,_),d.dot(_)<=0){if(h)return!0;const M=this.createContactEquation(a,l,t,e,c,u),R=n2;d.scale(d.dot(_),R),f.vsub(R,R),R.vsub(n,M.ri),M.ni.copy(d),f.vsub(i,M.rj),M.ri.vadd(n,M.ri),M.ri.vsub(a.position,M.ri),M.rj.vadd(i,M.rj),M.rj.vsub(l.position,M.rj),this.result.push(M),v++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(M,this.frictionResult)}this.enableFrictionReduction&&v&&this.createFrictionFromAverage(v)}boxConvex(t,e,n,i,s,o,a,l,c,u,h){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,s,o,a,l,t,e,h)}sphereHeightfield(t,e,n,i,s,o,a,l,c,u,h){const f=e.data,d=t.radius,v=e.elementSize,_=g2,m=m2;ue.pointToLocalFrame(i,o,n,m);let p=Math.floor((m.x-d)/v)-1,M=Math.ceil((m.x+d)/v)+1,R=Math.floor((m.y-d)/v)-1,b=Math.ceil((m.y+d)/v)+1;if(M<0||b<0||p>f.length||R>f[0].length)return;p<0&&(p=0),M<0&&(M=0),R<0&&(R=0),b<0&&(b=0),p>=f.length&&(p=f.length-1),M>=f.length&&(M=f.length-1),b>=f[0].length&&(b=f[0].length-1),R>=f[0].length&&(R=f[0].length-1);const L=[];e.getRectMinMax(p,R,M,b,L);const T=L[0],S=L[1];if(m.z-d>S||m.z+d<T)return;const A=this.result;for(let E=p;E<M;E++)for(let w=R;w<b;w++){const I=A.length;let U=!1;if(e.getConvexTrianglePillar(E,w,!1),ue.pointToWorldFrame(i,o,e.pillarOffset,_),n.distanceTo(_)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(U=this.sphereConvex(t,e.pillarConvex,n,_,s,o,a,l,t,e,h)),h&&U||(e.getConvexTrianglePillar(E,w,!0),ue.pointToWorldFrame(i,o,e.pillarOffset,_),n.distanceTo(_)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(U=this.sphereConvex(t,e.pillarConvex,n,_,s,o,a,l,t,e,h)),h&&U))return!0;if(A.length-I>2)return}}boxHeightfield(t,e,n,i,s,o,a,l,c,u,h){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,s,o,a,l,t,e,h)}convexHeightfield(t,e,n,i,s,o,a,l,c,u,h){const f=e.data,d=e.elementSize,v=t.boundingSphereRadius,_=d2,m=p2,p=f2;ue.pointToLocalFrame(i,o,n,p);let M=Math.floor((p.x-v)/d)-1,R=Math.ceil((p.x+v)/d)+1,b=Math.floor((p.y-v)/d)-1,L=Math.ceil((p.y+v)/d)+1;if(R<0||L<0||M>f.length||b>f[0].length)return;M<0&&(M=0),R<0&&(R=0),b<0&&(b=0),L<0&&(L=0),M>=f.length&&(M=f.length-1),R>=f.length&&(R=f.length-1),L>=f[0].length&&(L=f[0].length-1),b>=f[0].length&&(b=f[0].length-1);const T=[];e.getRectMinMax(M,b,R,L,T);const S=T[0],A=T[1];if(!(p.z-v>A||p.z+v<S))for(let E=M;E<R;E++)for(let w=b;w<L;w++){let I=!1;if(e.getConvexTrianglePillar(E,w,!1),ue.pointToWorldFrame(i,o,e.pillarOffset,_),n.distanceTo(_)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(I=this.convexConvex(t,e.pillarConvex,n,_,s,o,a,l,null,null,h,m,null)),h&&I||(e.getConvexTrianglePillar(E,w,!0),ue.pointToWorldFrame(i,o,e.pillarOffset,_),n.distanceTo(_)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(I=this.convexConvex(t,e.pillarConvex,n,_,s,o,a,l,null,null,h,m,null)),h&&I))return!0}}sphereParticle(t,e,n,i,s,o,a,l,c,u,h){const f=l2;if(f.set(0,0,1),i.vsub(n,f),f.lengthSquared()<=t.radius*t.radius){if(h)return!0;const v=this.createContactEquation(l,a,e,t,c,u);f.normalize(),v.rj.copy(f),v.rj.scale(t.radius,v.rj),v.ni.copy(f),v.ni.negate(v.ni),v.ri.set(0,0,0),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}planeParticle(t,e,n,i,s,o,a,l,c,u,h){const f=r2;f.set(0,0,1),a.quaternion.vmult(f,f);const d=o2;if(i.vsub(a.position,d),f.dot(d)<=0){if(h)return!0;const _=this.createContactEquation(l,a,e,t,c,u);_.ni.copy(f),_.ni.negate(_.ni),_.ri.set(0,0,0);const m=a2;f.scale(f.dot(i),m),i.vsub(m,m),_.rj.copy(m),this.result.push(_),this.createFrictionEquationsFromContact(_,this.frictionResult)}}boxParticle(t,e,n,i,s,o,a,l,c,u,h){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,s,o,a,l,t,e,h)}convexParticle(t,e,n,i,s,o,a,l,c,u,h){let f=-1;const d=u2,v=h2;let _=null;const m=c2;if(m.copy(i),m.vsub(n,m),s.conjugate(Qu),Qu.vmult(m,m),t.pointIsInside(m)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,s),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(s);for(let p=0,M=t.faces.length;p!==M;p++){const R=[t.worldVertices[t.faces[p][0]]],b=t.worldFaceNormals[p];i.vsub(R[0],th);const L=-b.dot(th);if(_===null||Math.abs(L)<Math.abs(_)){if(h)return!0;_=L,f=p,d.copy(b)}}if(f!==-1){const p=this.createContactEquation(l,a,e,t,c,u);d.scale(_,v),v.vadd(i,v),v.vsub(n,v),p.rj.copy(v),d.negate(p.ni),p.ri.set(0,0,0);const M=p.ri,R=p.rj;M.vadd(i,M),M.vsub(l.position,M),R.vadd(n,R),R.vsub(a.position,R),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,s,o,a,l,c,u,h){return this.convexHeightfield(e,t,i,n,o,s,l,a,c,u,h)}particleCylinder(t,e,n,i,s,o,a,l,c,u,h){return this.convexParticle(e,t,i,n,o,s,l,a,c,u,h)}sphereTrimesh(t,e,n,i,s,o,a,l,c,u,h){const f=yx,d=Mx,v=Sx,_=bx,m=Ex,p=wx,M=Cx,R=xx,b=vx,L=Px;ue.pointToLocalFrame(i,o,n,m);const T=t.radius;M.lowerBound.set(m.x-T,m.y-T,m.z-T),M.upperBound.set(m.x+T,m.y+T,m.z+T),e.getTrianglesInAABB(M,L);const S=_x,A=t.radius*t.radius;for(let P=0;P<L.length;P++)for(let O=0;O<3;O++)if(e.getVertex(e.indices[L[P]*3+O],S),S.vsub(m,b),b.lengthSquared()<=A){if(R.copy(S),ue.pointToWorldFrame(i,o,R,S),S.vsub(n,b),h)return!0;let D=this.createContactEquation(a,l,t,e,c,u);D.ni.copy(b),D.ni.normalize(),D.ri.copy(D.ni),D.ri.scale(t.radius,D.ri),D.ri.vadd(n,D.ri),D.ri.vsub(a.position,D.ri),D.rj.copy(S),D.rj.vsub(l.position,D.rj),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult)}for(let P=0;P<L.length;P++)for(let O=0;O<3;O++){e.getVertex(e.indices[L[P]*3+O],f),e.getVertex(e.indices[L[P]*3+(O+1)%3],d),d.vsub(f,v),m.vsub(d,p);const D=p.dot(v);m.vsub(f,p);let x=p.dot(v);if(x>0&&D<0&&(m.vsub(f,p),_.copy(v),_.normalize(),x=p.dot(_),_.scale(x,p),p.vadd(f,p),p.distanceTo(m)<t.radius)){if(h)return!0;const y=this.createContactEquation(a,l,t,e,c,u);p.vsub(m,y.ni),y.ni.normalize(),y.ni.scale(t.radius,y.ri),y.ri.vadd(n,y.ri),y.ri.vsub(a.position,y.ri),ue.pointToWorldFrame(i,o,p,p),p.vsub(l.position,y.rj),ue.vectorToWorldFrame(o,y.ni,y.ni),ue.vectorToWorldFrame(o,y.ri,y.ri),this.result.push(y),this.createFrictionEquationsFromContact(y,this.frictionResult)}}const E=Tx,w=Ax,I=Rx,U=gx;for(let P=0,O=L.length;P!==O;P++){e.getTriangleVertices(L[P],E,w,I),e.getNormal(L[P],U),m.vsub(E,p);let D=p.dot(U);if(U.scale(D,p),m.vsub(p,p),D=p.distanceTo(m),Ne.pointInTriangle(p,E,w,I)&&D<t.radius){if(h)return!0;let x=this.createContactEquation(a,l,t,e,c,u);p.vsub(m,x.ni),x.ni.normalize(),x.ni.scale(t.radius,x.ri),x.ri.vadd(n,x.ri),x.ri.vsub(a.position,x.ri),ue.pointToWorldFrame(i,o,p,p),p.vsub(l.position,x.rj),ue.vectorToWorldFrame(o,x.ni,x.ni),ue.vectorToWorldFrame(o,x.ri,x.ri),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}}L.length=0}planeTrimesh(t,e,n,i,s,o,a,l,c,u,h){const f=new F,d=dx;d.set(0,0,1),s.vmult(d,d);for(let v=0;v<e.vertices.length/3;v++){e.getVertex(v,f);const _=new F;_.copy(f),ue.pointToWorldFrame(i,o,_,f);const m=px;if(f.vsub(n,m),d.dot(m)<=0){if(h)return!0;const M=this.createContactEquation(a,l,t,e,c,u);M.ni.copy(d);const R=mx;d.scale(m.dot(d),R),f.vsub(R,R),M.ri.copy(R),M.ri.vsub(a.position,M.ri),M.rj.copy(f),M.rj.vsub(l.position,M.rj),this.result.push(M),this.createFrictionEquationsFromContact(M,this.frictionResult)}}}}const Wi=new F,Es=new F,ws=new F,cx=new F,ux=new F,hx=new Ue,fx=new Ue,dx=new F,px=new F,mx=new F,gx=new F,vx=new F;new F;const _x=new F,xx=new F,yx=new F,Mx=new F,Sx=new F,bx=new F,Ex=new F,wx=new F,Tx=new F,Ax=new F,Rx=new F,Cx=new vn,Px=[],fo=new F,Ju=new F,Lx=new F,Ix=new F,Dx=new F;function Nx(r,t,e){let n=null;const i=r.length;for(let s=0;s!==i;s++){const o=r[s],a=Lx;r[(s+1)%i].vsub(o,a);const l=Ix;a.cross(t,l);const c=Dx;e.vsub(o,c);const u=l.dot(c);if(n===null||u>0&&n===!0||u<=0&&n===!1){n===null&&(n=u>0);continue}else return!1}return!0}const po=new F,Ux=new F,Fx=new F,Ox=new F,Bx=[new F,new F,new F,new F,new F,new F],zx=new F,kx=new F,Vx=new F,Hx=new F,Gx=new F,Wx=new F,Xx=new F,qx=new F,Yx=new F,jx=new F,Zx=new F,Kx=new F,$x=new F,Jx=new F;new F;new F;const Qx=new F,t2=new F,e2=new F,n2=new F,i2=new F,s2=new F,r2=new F,o2=new F,a2=new F,l2=new F,Qu=new Ue,c2=new F;new F;const u2=new F,th=new F,h2=new F,f2=new F,d2=new F,p2=[0],m2=new F,g2=new F;class eh{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){const n=e;e=t,t=n}return t<<16|e}set(t,e){const n=this.getKey(t,e),i=this.current;let s=0;for(;n>i[s];)s++;if(n!==i[s]){for(let o=i.length-1;o>=s;o--)i[o+1]=i[o];i[s]=n}}tick(){const t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){const n=this.current,i=this.previous,s=n.length,o=i.length;let a=0;for(let l=0;l<s;l++){let c=!1;const u=n[l];for(;u>i[a];)a++;c=u===i[a],c||nh(t,u)}a=0;for(let l=0;l<o;l++){let c=!1;const u=i[l];for(;u>n[a];)a++;c=n[a]===u,c||nh(e,u)}}}function nh(r,t){r.push((t&4294901760)>>16,t&65535)}const Ua=(r,t)=>r<t?`${r}-${t}`:`${t}-${r}`;class v2{constructor(){this.data={keys:[]}}get(t,e){const n=Ua(t,e);return this.data[n]}set(t,e,n){const i=Ua(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){const n=Ua(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){const t=this.data,e=t.keys;for(;e.length>0;){const n=e.pop();delete t[n]}}}class _2 extends tf{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new F,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new F,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new E_,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new nx,this.constraints=[],this.narrowphase=new lx(this),this.collisionMatrix=new Vu,this.collisionMatrixPrevious=new Vu,this.bodyOverlapKeeper=new eh,this.shapeOverlapKeeper=new eh,this.contactmaterials=[],this.contactMaterialTable=new v2,this.defaultMaterial=new ko("default"),this.defaultContactMaterial=new zo(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){const t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){const e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof Co?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=Ne.ALL,n.from=t,n.to=e,n.callback=i,Fa.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=Ne.ANY,n.from=t,n.to=e,n.result=i,Fa.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=Ne.CLOSEST,n.from=t,n.to=e,n.result=i,Fa.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof Nt&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;const e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let s=0;s!==n.length;s++)n[s].index=s;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){const e=this.bodies;for(let n=0;n<e.length;n++){const i=e[n].shapes;for(let s=0;s<i.length;s++){const o=i[s];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){const e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);const n=Be.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{const i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;const i=Be.now();let s=0;for(;this.accumulator>=t&&s<n&&(this.internalStep(t),this.accumulator-=t,s++,!(Be.now()-i>t*1e3)););this.accumulator=this.accumulator%t;const o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){const l=this.bodies[a];l.previousPosition.lerp(l.position,o,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,o,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;const e=this.contacts,n=b2,i=E2,s=this.bodies.length,o=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,u=this.profile,h=Nt.DYNAMIC;let f=-1/0;const d=this.constraints,v=S2;l.length();const _=l.x,m=l.y,p=l.z;let M=0;for(c&&(f=Be.now()),M=0;M!==s;M++){const P=o[M];if(P.type===h){const O=P.force,D=P.mass;O.x+=D*_,O.y+=D*m,O.z+=D*p}}for(let P=0,O=this.subsystems.length;P!==O;P++)this.subsystems[P].update();c&&(f=Be.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),c&&(u.broadphase=Be.now()-f);let R=d.length;for(M=0;M!==R;M++){const P=d[M];if(!P.collideConnected)for(let O=n.length-1;O>=0;O-=1)(P.bodyA===n[O]&&P.bodyB===i[O]||P.bodyB===n[O]&&P.bodyA===i[O])&&(n.splice(O,1),i.splice(O,1))}this.collisionMatrixTick(),c&&(f=Be.now());const b=M2,L=e.length;for(M=0;M!==L;M++)b.push(e[M]);e.length=0;const T=this.frictionEquations.length;for(M=0;M!==T;M++)v.push(this.frictionEquations[M]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,b,this.frictionEquations,v),c&&(u.narrowphase=Be.now()-f),c&&(f=Be.now()),M=0;M<this.frictionEquations.length;M++)a.addEquation(this.frictionEquations[M]);const S=e.length;for(let P=0;P!==S;P++){const O=e[P],D=O.bi,x=O.bj,g=O.si,y=O.sj;let C;if(D.material&&x.material?C=this.getContactMaterial(D.material,x.material)||this.defaultContactMaterial:C=this.defaultContactMaterial,C.friction,D.material&&x.material&&(D.material.friction>=0&&x.material.friction>=0&&D.material.friction*x.material.friction,D.material.restitution>=0&&x.material.restitution>=0&&(O.restitution=D.material.restitution*x.material.restitution)),a.addEquation(O),D.allowSleep&&D.type===Nt.DYNAMIC&&D.sleepState===Nt.SLEEPING&&x.sleepState===Nt.AWAKE&&x.type!==Nt.STATIC){const B=x.velocity.lengthSquared()+x.angularVelocity.lengthSquared(),H=x.sleepSpeedLimit**2;B>=H*2&&(D.wakeUpAfterNarrowphase=!0)}if(x.allowSleep&&x.type===Nt.DYNAMIC&&x.sleepState===Nt.SLEEPING&&D.sleepState===Nt.AWAKE&&D.type!==Nt.STATIC){const B=D.velocity.lengthSquared()+D.angularVelocity.lengthSquared(),H=D.sleepSpeedLimit**2;B>=H*2&&(x.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(D,x,!0),this.collisionMatrixPrevious.get(D,x)||(sr.body=x,sr.contact=O,D.dispatchEvent(sr),sr.body=D,x.dispatchEvent(sr)),this.bodyOverlapKeeper.set(D.id,x.id),this.shapeOverlapKeeper.set(g.id,y.id)}for(this.emitContactEvents(),c&&(u.makeContactConstraints=Be.now()-f,f=Be.now()),M=0;M!==s;M++){const P=o[M];P.wakeUpAfterNarrowphase&&(P.wakeUp(),P.wakeUpAfterNarrowphase=!1)}for(R=d.length,M=0;M!==R;M++){const P=d[M];P.update();for(let O=0,D=P.equations.length;O!==D;O++){const x=P.equations[O];a.addEquation(x)}}a.solve(t,this),c&&(u.solve=Be.now()-f),a.removeAllEquations();const A=Math.pow;for(M=0;M!==s;M++){const P=o[M];if(P.type&h){const O=A(1-P.linearDamping,t),D=P.velocity;D.scale(O,D);const x=P.angularVelocity;if(x){const g=A(1-P.angularDamping,t);x.scale(g,x)}}}this.dispatchEvent(y2),c&&(f=Be.now());const w=this.stepnumber%(this.quatNormalizeSkip+1)===0,I=this.quatNormalizeFast;for(M=0;M!==s;M++)o[M].integrate(t,w,I);this.clearForces(),this.broadphase.dirty=!0,c&&(u.integrate=Be.now()-f),this.stepnumber+=1,this.dispatchEvent(x2);let U=!0;if(this.allowSleep)for(U=!1,M=0;M!==s;M++){const P=o[M];P.sleepTick(this.time),P.sleepState!==Nt.SLEEPING&&(U=!0)}this.hasActiveBodies=U}emitContactEvents(){const t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(oi,ai),t){for(let s=0,o=oi.length;s<o;s+=2)rr.bodyA=this.getBodyById(oi[s]),rr.bodyB=this.getBodyById(oi[s+1]),this.dispatchEvent(rr);rr.bodyA=rr.bodyB=null}if(e){for(let s=0,o=ai.length;s<o;s+=2)or.bodyA=this.getBodyById(ai[s]),or.bodyB=this.getBodyById(ai[s+1]),this.dispatchEvent(or);or.bodyA=or.bodyB=null}oi.length=ai.length=0;const n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(oi,ai),n){for(let s=0,o=oi.length;s<o;s+=2){const a=this.getShapeById(oi[s]),l=this.getShapeById(oi[s+1]);li.shapeA=a,li.shapeB=l,a&&(li.bodyA=a.body),l&&(li.bodyB=l.body),this.dispatchEvent(li)}li.bodyA=li.bodyB=li.shapeA=li.shapeB=null}if(i){for(let s=0,o=ai.length;s<o;s+=2){const a=this.getShapeById(ai[s]),l=this.getShapeById(ai[s+1]);ci.shapeA=a,ci.shapeB=l,a&&(ci.bodyA=a.body),l&&(ci.bodyB=l.body),this.dispatchEvent(ci)}ci.bodyA=ci.bodyB=ci.shapeA=ci.shapeB=null}}clearForces(){const t=this.bodies,e=t.length;for(let n=0;n!==e;n++){const i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}}new vn;const Fa=new Ne,Be=globalThis.performance||{};if(!Be.now){let r=Date.now();Be.timing&&Be.timing.navigationStart&&(r=Be.timing.navigationStart),Be.now=()=>Date.now()-r}new F;const x2={type:"postStep"},y2={type:"preStep"},sr={type:Nt.COLLIDE_EVENT_NAME,body:null,contact:null},M2=[],S2=[],b2=[],E2=[],oi=[],ai=[],rr={type:"beginContact",bodyA:null,bodyB:null},or={type:"endContact",bodyA:null,bodyB:null},li={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},ci={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};function w2(r){const t=Kh(r),{box:e,card:n,add:i,blob:s}=t,o=rs("tile");o.repeat.set(12,12),Ie(r,new gn(38,40,1,96),new sn({map:o}),0,-.49,0).receiveShadow=!0;const a=Ie(r,new Zn(900,900),"#38c3c6",0,-1,0,!1);a.rotation.x=-st/2;for(let T=0;T<70;T++){const S=T*.57,A=54+rt()*128,E=rt()*18+4;s(A*Ot(S),-4,A*Pt(S),13,E,13,"#f9d991"),s(A*Ot(S),-3,A*Pt(S),12.8,E,12.8,"#85c963")}for(let T=0;T<15;T++){const S=T*2.399,A=39+rt()*3,E=A*Ot(S),w=A*Pt(S);s(E,-.31,w,3,1.3,3,"#ffe3a7"),t.pole(new ut(E,.1,w),new ut(E+1,6,w),.235,"#a86737");for(let I=0;I<8;I++){const U=I*st/4;i(new En(1,12,7),I%2?"#6ac648":"#27965a",E+1+1.6*Ot(U),5.66,w+1.6*Pt(U),2.35,.27,.65,-U,0,-.26)}for(let I of[-1,1])s(E+1+I*.4,5.5,w,.4,.49,.41,"#9a512e")}for(let T=0;T<64;T++){let S=T*st/32;e(36*Ot(S),.16,36*Pt(S),3.37,.28,.81,T%2?"#ffad37":"#fff7e6",st/2-S)}for(let T of[-1,1])e(16*T,4,-21,.22,8,.22,"#506380"),n(16*T,6.31,-20.9,4,3,ke("BOOM!",512,256,"#fffde8","#ef7042"));for(let T of[6,15,23,31])i(new Gs(T-.17,T,96),"#f8ac3b",0,.029,0,1,1,1,0,-st/2);t.finish();const l=new _2({gravity:new F(0,-18,0),allowSleep:!0});l.broadphase=new Is(l),l.solver.iterations=6,l.defaultContactMaterial.friction=.57,l.defaultContactMaterial.restitution=.22;let c=new Nt({mass:0,shape:new tx});c.quaternion.setFromEuler(-st/2,0,0),l.addBody(c);const u=[],h=[],f=[],d=new Bo(1,1,1,2,.055),v=["#ffb337","#ff7d54","#4bbabc","#ffd987","#ffebe0"];function _(T,S,A,E,w,I,U,P){const O=Ie(r,d,U,T,S,A);O.scale.set(E,w,I);const D=new _i().setFromCenterAndSize(O.position,O.scale),x=new Nt({mass:0,shape:new Ar(new F(E*.5,w*.5,I*.5))});x.position.copy(O.position),l.addBody(x),u.push({o:O,aabb:D,house:P,c:U,body:x,start:O.position.clone(),broken:!1})}function m(T,S,A,E,w){const I=f.length;f.push({x:T,z:S,w:A,n:E});for(let U=0;U<E;U++)for(let P=0;P<A;P++)P>0&&P<A-1&&(U<2&&Math.abs(P-(A-1)/2)<1||U%3===2&&P%2)||_(T+(P-(A-1)/2)*1.48,.61+U*1.22,S,1.431,1.187,2.37,U%3===0?"#fff0cd":P%2?w:"#ffb146",I);for(let U=0;U<2;U++)_(T,1.22*E+.24+U*.49,S,1.48*A+.76-U,.459,3.17-U*.49,U?"#195b7d":"#30aeaf",I);for(let U of[-1,1])_(T+U*.72*(A-1),1.22*E+1.62,S,1.14,1.29,1.33,"#ff6c49",I)}m(0,0,7,6,"#ff8653"),m(-12,-6,5,8,"#ff7183"),m(12,-6,5,8,"#54c7db"),m(0,-15,7,9,"#83d18b");for(let T of[-1,1]){for(let S=0;S<3;S++)for(let A=0;A<3-S;A++)_(T*(7+A*1.37+S*.69),.66+S*1.32,8,1.31,1.3,1.3,pe(v),-1);for(let S=0;S<5;S++)_(T*18,.85+1.7*S,8,2.4,1.68,2.4,pe(v),-1)}function p(T,S,A){if(T.broken)return;T.broken=!0,T.o.visible=!1,l.removeBody(T.body);const E=A?2:1;for(let w=0;w<E;w++){const I=T.o.scale.clone();I.x/=E;let U=Ie(r,d,T.c,0,0,0);U.scale.copy(I),U.position.copy(T.start),U.position.x+=(w-(E-1)/2)*I.x;const P=new Nt({mass:Math.max(.8,I.x*I.y*I.z),shape:new Ar(new F(I.x/2,I.y/2,I.z/2)),sleepTimeLimit:.6,sleepSpeedLimit:.6});P.position.copy(U.position);let O=U.position.clone().sub(S),D=17/(1+O.length()*.38);O.normalize().multiplyScalar(D),P.velocity.set(O.x+rt()*5-2.5,Math.max(0,O.y)+D*.56,O.z+rt()*5-2.5),P.angularVelocity.set(rt()*6-3,rt()*6-3,rt()*6-3),l.addBody(P),h.push({body:P,o:U})}}function M(T){for(let S of u)!S.broken&&S.aabb.distanceToPoint(T)<3.75&&p(S,T,!0);for(let S=0;S<f.length;S++){let A=u.filter(w=>w.house===S),E=A.filter(w=>w.broken);if(E.length>=A.length*.23||E.filter(w=>w.start.y<2.45).length>=f[S].w-1)for(let w of A)p(w,T,!1);else if(E.length){let w=A.filter(I=>!I.broken&&I.start.y<1);for(let I of A.filter(U=>!U.broken&&U.start.y>1))w.some(U=>I.start.y>U.start.y&&I.aabb.min.y-U.aabb.max.y<.14&&U.aabb.max.x+.12>I.aabb.min.x&&U.aabb.min.x-.12<I.aabb.max.x)?w.push(I):p(I,T,!1)}}for(let S of u)!S.broken&&S.house===-1&&S.start.y>1&&u.some(A=>A.broken&&A.house===-1&&Math.abs(S.start.x-A.start.x)<1&&A.start.y<S.start.y)&&p(S,T,!1);for(let{o:S,body:A}of h)if(S.position.distanceTo(T)<6){let E=S.position.clone().sub(T).normalize().multiplyScalar(4);A.wakeUp(),A.velocity.x+=E.x,A.velocity.z+=E.z,A.velocity.y+=3}}function R(){for(let{body:T,o:S}of h)l.removeBody(T),r.remove(S);h.length=0}function b(){R();for(let T of u)T.broken&&l.addBody(T.body),T.broken=!1,T.o.visible=!0}function L(T){if(h.length){l.step(1/60,T,5);for(let{body:S,o:A}of h)A.position.copy(S.position),A.quaternion.copy(S.quaternion)}}return{explode:M,reset:b,update:L,blocks:u,obstacles:()=>u.filter(T=>!T.broken).map(T=>T.aabb)}}let dn;function T2(r,t){if(t)try{let i=function(s,o,a,l,c,u=0){const h=dn.createOscillator(),f=dn.createGain();let d=n+u;h.type=c,h.frequency.setValueAtTime(s,d),h.frequency.exponentialRampToValueAtTime(o,d+a),h.connect(f),f.connect(dn.destination),f.gain.setValueAtTime(l*.7,d),f.gain.exponentialRampToValueAtTime(1e-4,d+a),h.start(d),h.stop(d+a+.03)};var e=i;dn??=new AudioContext,dn.state==="suspended"&&dn.resume();const n=dn.currentTime;if(r==="jump"&&i(275,750,.24,.12,"sine"),r==="move"&&(i(527,525,.26,.09,"sine"),i(789,794,.38,.08,"sine",.1)),r==="fire"&&i(657,71,.36,.13,"triangle"),r==="burst"){i(117,25,.65,.32,"triangle");const s=dn.sampleRate*.73,o=dn.createBuffer(1,s,dn.sampleRate),a=o.getChannelData(0);for(let u=0;u<s;u++)a[u]=(Math.random()-.5)*.7*Math.pow(1-u/s,4);const l=dn.createBufferSource(),c=dn.createBiquadFilter();c.frequency.setValueAtTime(1700,n),c.frequency.exponentialRampToValueAtTime(96,n+.59),l.buffer=o,l.connect(c),c.connect(dn.destination),l.start()}}catch{}}function A2(r){const t=[],e=[],n=new En(1,10,7),i=new Ui,s=new gn(.15,.14,.79,14),o=new Yl(.173,.32,14),a=["#ff6235","#ffad34","#fff596","#fffbe5"],l=["#fff7ea","#ffe4c8","#ddd6d9"],c={},u=[];let h=new Xp(16749591,0,16);r.add(h);function f(p,M,R,b,L,T=0,S=!1){const A=S?i:n;c[R]||(c[R]=new $e({color:R}));let E=u.pop()||new en(A,c[R]);E.geometry=A,E.material=c[R],r.add(E),E.position.copy(p),E.scale.setScalar(b),e.push({o:E,v:M,w:b,life:L,left:L,fall:T,chip:S})}function d(p,M){let R=new ln;r.add(R),R.position.copy(p),Ie(R,s,"#ffab36",0,0,0),Ie(R,o,"#fa4131",0,.54,0),Ie(R,n,"#fff863",0,-.48,0).scale.set(.14,.4,.14);for(let b of[-1,1])Ie(R,i,"#dd4230",b*.16,-.26,0).scale.set(.15,.25,.07);t.push({o:R,v:M.clone().multiplyScalar(44),time:0})}function v(p){h.position.copy(p),h.position.y+=1,h.intensity=60;for(let M=0;M<84;M++){const R=new ut(rt()-.5,rt()-.24,rt()-.5).normalize().multiplyScalar(3+rt()*12);f(p,R,pe(M<51?a:["#61f9e6","#ffc83b","#ff7895","#fff3b0"]),.05+rt()*.22,.47+rt()*.65,17,M>50)}for(let M=0;M<25;M++)f(p,new ut(rt()-.5,rt()-.1,rt()-.5).multiplyScalar(6),pe(M<12?a:l),.67+rt()*.68,M<12?.39:1.27,-.57)}function _(p,M,R){h.intensity*=Math.exp(-12*p);for(let b=t.length-1;b>=0;b--){const L=t[b],T=L.o.position;L.v.y-=3*p,L.time+=p;const S=L.v.clone().normalize(),A=p*L.v.length();L.o.quaternion.setFromUnitVectors(new ut(0,1,0),S);const E=M(T,S,A+.28);if(E||L.time>2.7){let w=E||T;v(w),R(w),r.remove(L.o),t.splice(b,1)}else T.addScaledVector(S,A),f(T,new ut(0,.6,0),pe(l),.26+rt()*.17,.57),f(T,new ut(0,0,0),pe(a),.18,.24)}for(let b=e.length-1;b>=0;b--){let L=e[b];if(L.left-=p,L.left<=0){r.remove(L.o),u.push(L.o),e.splice(b,1);continue}L.v.y-=L.fall*p,L.o.position.addScaledVector(L.v,p),L.o.position.y<.12&&(L.o.position.y=.12,L.v.y*=-.39),L.o.rotation.x+=p*6,L.o.rotation.z+=p*5,L.o.scale.setScalar(L.w*Math.sin(Math.PI*Math.pow(L.left/L.life,1.7)))}}function m(){for(let p of[...t,...e])r.remove(p.o);t.length=e.length=0,h.intensity=0}return{launch:d,update:_,clear:m,puff:f}}function R2(r){const t=document.querySelector("#atlas"),e=t.querySelector("canvas"),n=document.querySelector("#radar canvas"),i=n.getContext("2d"),s=document.createElement("canvas");s.width=2400,s.height=2100;const o=s.getContext("2d");o.scale(2.5,2.5),o.translate(378,364);function a(h,f,d){o.beginPath(),h.forEach(([v,_],m)=>m?o.lineTo(v,_):o.moveTo(v,_)),d?(o.strokeStyle=f,o.lineWidth=d,o.stroke()):(o.closePath(),o.fillStyle=f,o.fill())}o.fillStyle="#cfe8b7",o.fillRect(-378,-364,960,840),a(lc,"#a5d98f");for(let h of Er)a(h,"#62cad6");for(let[h,f,d,v]of ic)be(o,h,f,d,v,"#8dce75");o.lineCap="round",o.lineJoin="round";for(let[h,...f]of[...sc,...rc])a(f,"#fffce4",h);o.fillStyle="#fffce4",o.fillRect(62,-19,28,38),o.fillRect(226,-12,27,24),o.fillRect(413,-22,46,44),o.fillRect(462,-265,12,531);for(let h of[116,155,195])for(let f of[-1,1])o.fillStyle="#77ba62",o.fillRect(h-16,5.39*f-3.5,32,7);for(let h of[304,370])o.fillStyle="#88cc6b",o.fillRect(h-27,-15,54,30);o.fillStyle="#ffaf75",o.fillRect(337,-4,4,8),a(Array.from({length:88},(h,f)=>[bn(f+87),f+87]),"#fff4da",13);for(const[h,f]of hc)be(o,h,f,5.5,5.5,"#f2dfb8");o.fillStyle="#f2dfb8",o.fillRect(-184,153.5,31,9),o.fillRect(-54,-21,37,42);for(let[h,f,d,v,,_]of[...oc,...Bv])o.fillStyle=_?"#91aba0":"#8bb0a0",o.fillRect(h-d/2,f-v/2+2,d,v),o.fillStyle=_?"#ffddad":"#fff1ce",o.fillRect(h-d/2,f-v/2,d,v);o.fillStyle="#ffc280",o.fillRect(0,-18,36,36),be(o,53,45,30,30,"#ffdfb4"),be(o,35,-254,16,16,"#fff6d8"),be(o,436,0,15,16,"#bfd1cc"),be(o,436,0,5,10,"#ff9693"),o.fillStyle="#48bdd2",o.fillRect(231,-8,16,16),o.fillStyle="#8d583c",o.fillRect(236,-3,6,6);for(let[h,f,d,v]of ac)be(o,h,f,d,v,"#ef9883"),be(o,h,f,d-7,v-7,"#61bc84");Ni.forEach(([h,f,d,,v],_)=>{function m(M,R){let b=document.createElement("button");return M.append(b),b.innerHTML=R,b.title=h+" · "+v,b.onclick=()=>r(_),b}let p=String(_+1).padStart(2,"0");if(_!==Ao){let M=m(t,p);const[R,b]={0:[13,0],2:[17,-7],6:[3,-14],16:[-7,-12],3:[4,-6],4:[0,-13],17:[12,-7],18:[-6,25],13:[-7,-24],14:[0,8]}[_]||[0,0];M.style.left=(f+R+378)/960*100+"%",M.style.top=(d+b+364)/840*100+"%"}m(document.querySelector("#spots"),"<i>"+p+"</i>"+h)});function l(h,f,d,v,_){h.save(),h.translate(f,d),h.rotate(-v),h.scale(_,_),h.lineWidth=2,h.lineJoin="round",h.beginPath(),h.moveTo(0,13),h.lineTo(-9,-10),h.lineTo(0,-6),h.lineTo(9,-10),h.closePath(),h.fillStyle="#f26a31",h.strokeStyle="#fff",h.stroke(),h.fill(),h.restore()}function c(h,f,d){const v=e.getContext("2d");v.drawImage(s,0,0,1200,1050),v.fillStyle="#206c66",v.font="bold 26px Arial",v.fillText("↑ N",38,51),d||l(v,(h.x+378)/960*1200,(h.z+364)/840*1050,f,2.36)}function u(h,f,d){if(i.fillStyle="#65cddf",i.fillRect(0,0,320,320),d){be(i,160-h.x*3,160-h.z*3,114,114,"#fff3ce");for(let[v,_]of[[0,0],[-12,-6],[12,-6],[0,-15]])i.fillStyle="#ef936b",i.fillRect(147+(v-h.x)*3,155+(_-h.z)*3,26,10)}else{i.drawImage(s,(h.x+378)*2.5-135,(h.z+364)*2.5-135,270,270,0,0,320,320);for(let[,v,_]of Ni.slice(0,-1)){let m=160+(v-h.x)*320/108,p=160+(_-h.z)*320/108;Math.hypot(m-160,p-160)>25&&(be(i,m,p,10,10,"#fff"),be(i,m,p,7,7,"#158880"))}}i.beginPath(),i.moveTo(160,160),i.arc(160,160,85,st*.5-f-.6,st*.5-f+.6),i.fillStyle="#067a9844",i.fill(),l(i,160,160,f,2)}return{large:c,small:u}}const qt=r=>document.querySelector(r),uf={switch:"M3 8l9-5 9 5v9l-9 5-9-5z M3 8l9 5 9-5M12 13v9M7.5 5.5l9 5",reset:"M3 11a9 9 0 1 1 2 7M3 4v7h7",photo:"M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0",cog:"M4 6h9m4 0h3M4 12h3m4 0h9M4 18h10m4 0h2 M17 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0M11 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0M18 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0",jump:"M4 12l8-8 8 8M12 4v15M5 21h14"},hf=r=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="'+uf[r]+'"/></svg>';for(const r in uf)qt("#"+r).innerHTML=hf(r);let Le={quality:innerWidth<800?0:1,sound:!0,dusk:0,shake:!0,sensitivity:100,touch:matchMedia("(pointer: coarse)").matches};try{Object.assign(Le,JSON.parse(localStorage.jnuSpring||"{}"))}catch{}const mc=()=>{try{localStorage.jnuSpring=JSON.stringify(Le)}catch{}};let Un=new np,le=new an(54,1,.264,820),Kn;try{Kn=new Lv({antialias:!0,powerPreference:"high-performance"})}catch(r){throw qt("#loading p").textContent="请使用支持 WebGL 2 的浏览器并开启硬件加速",r}const vi=Kn.domElement;qt("#game").append(vi);Kn.shadowMap.enabled=!0;Kn.shadowMap.type=ch;Un.background=new Qt("#9ad9ff");Un.fog=new Wl(11658233,.0046);const Pe=new Yp(16773327,2.25),Mo=new Gp(16775679,16769003,1.97);Un.add(Pe,Pe.target,Mo);Pe.castShadow=!0;Pe.shadow.normalBias=.038;Pe.shadow.bias=-25e-5;Object.assign(Pe.shadow.camera,{left:-68,right:68,top:68,bottom:-68,near:.5,far:290});Pe.shadow.camera.updateProjectionMatrix();const gc=new ln,vc=new ln;Un.add(gc,vc);const Cl=Uv(Un),Vo=$v(gc),Rr=w2(vc),je=Jv(Un),_c=A2(Un);!Kn.extensions.has("EXT_color_buffer_float")&&!Kn.extensions.has("EXT_color_buffer_half_float")&&(Vo.mirror.getRenderTarget().texture.type=Dn);const ff=R2(Xo),ie=je.root.position,hi=new ut,Vn=new Set,Pi=new bt,mo=new Sh,Ts=new ut,Pl=new ut(0,1,0);let _e=!1,Ur=Vo.blocks,Ae=0,es=-.06,$i=7,pr=0,di=!0,Us=0,Cr=0,Ai=0,ns=0,In="",Ji=!1,Ll=0,df=0,Po=0,ih=-1,Pr=null,Ye=null,sh,Cs=1,So=!1,Ho=!1;const Go=r=>T2(r,Le.sound);function xc(r){qt("#toast").textContent=r,qt("#toast").classList.add("show"),clearTimeout(sh),sh=setTimeout(()=>qt("#toast").classList.remove("show"),2e3)}const as=[["自由取景"],["东门题名石",[477,3.18,0],[436,3.65,0],33],["鼎前望塔",[261,2.05,0],[239,4.45,0],28],["小蠡湖西岸",[-164,4.9,154],[2,27,37],31],["中轴鸟瞰",[350,330,292],[233,1,0],38],["馆前花径",[136,2.73,0],[68,20.88,0],48]];as.push(["曲水桥侧影",[-103,4.25,163],[0,10,124],36],["桥上望塔",[bn(133),9.7,133],[19,29,4],49],["一教南庭",[146,3.55,-34],[162,11,-94],44],["二教正门",[179,3.1,341],[158,10.8,285],48],["教学区鸟瞰",[-200,292,152],[80,0,68],49]);const qn=as.length;as.push(["奶蛙合影"]);let Ce=0,rh=0;function pf(r){Wo(),Ce===qn&&(je.root.rotation.y=rh),r===qn&&(rh=je.root.rotation.y,je.root.rotation.y=Ae+st,hi.set(0,0,0)),Ce=r,je.root.visible=je.shadow.visible=r===0||r===qn,qt("#pose").hidden=!!r&&r!==qn,qt("#views").value=String(r),yc()}as.forEach(([r],t)=>qt("#views").add(new Option(r,t)));qt("#views").onchange=r=>pf(Number(r.target.value));function yc(){le.aspect=innerWidth/innerHeight,le.fov=le.aspect<.85?68:54,Ce===qn?le.fov=le.aspect<.75?Math.max(59,Math.atan(.26/le.aspect)*360/st):47:Ce&&(le.fov=Math.min(91,as[Ce][3]*Math.max(1,Math.sqrt(1.42/le.aspect)))),Ce===4&&le.aspect<1.42&&(le.fov=Math.min(88,Math.atan(.57/le.aspect)*360/st)),le.updateProjectionMatrix(),Kn.setPixelRatio(Math.min(devicePixelRatio,[.83,1.25,2][Le.quality],Math.sqrt([11e5,21e5,42e5][Le.quality]/(innerWidth*innerHeight)))),Kn.setSize(innerWidth,innerHeight,!1)}function mf(r){Le.quality=r,yc(),Pe.castShadow=r>0,Un.fog.density=[.00222,.00144,.00123][r],Pe.shadow.mapSize.setScalar(r===2?3072:1536),Pe.shadow.map&&(Pe.shadow.map.dispose(),Pe.shadow.map=null),qt(".choices").querySelectorAll("button").forEach((t,e)=>t.classList.toggle("selected",r===e)),qt("#detail").textContent=["降低分辨率，保留接触阴影与水面波纹","柔和动态阴影，开启湖面实时倒影","高分辨率渲染，精细阴影与实时倒影"][r],mc()}window.addEventListener("resize",yc);qt(".choices").querySelectorAll("button").forEach((r,t)=>r.onclick=()=>mf(t));mf(Le.quality);const Lo=new ut;function gf(r){Le.dusk=r,qt("#sunlight").value=String(r),Lo.set(...r?[-124,48,-46]:[63,96,50]),Pe.color.set(r?16757353:16773845),Pe.intensity=r?2.72:2.52,Mo.color.set(r?12372735:14807807),Mo.groundColor.set(r?16757649:16770509),Mo.intensity=r?1.49:1.82,Un.fog.color.set(r?15180955:11658233),mc()}qt("#sunlight").onchange=r=>gf(+r.target.value);gf(Le.dusk);for(let r of["sensitivity","shake","sound","touch"]){const t=qt("#"+r),e=r==="sensitivity";e?t.value=Le[r]:t.checked=Le[r],t.oninput=()=>{Le[r]=e?+t.value:t.checked,mc(),document.body.classList.toggle("touch",Le.touch)}}document.body.classList.toggle("touch",Le.touch);for(let[r,t]of[["移动 / 奔跑","WASD / Shift"],["跳跃 / 挥手","空格 / G"],["旋转 / 缩放","拖动 / 滚轮"],["瞄准发射","单击 / F"],["地图 / 海岛","M / B"],["拍照 / 重置","P / R"],["说明 / 返回","H / Esc"]])qt("#keys").insertAdjacentHTML("beforeend","<div>"+r+"<kbd>"+t+"</kbd></div>");function Wo(){Vn.clear(),Pi.set(0,0),qt("#joystick i").style.transform="",Pr=null,Ye=null,Ho=!1}function gi(r=""){r===In&&(r=""),In=r,Wo(),qt("#overlay").hidden=!r;for(let t of["options","map","guide"])qt("#"+t).hidden=t!==r;qt("h1").textContent={options:"游戏设置",map:"校园地图 · 点击传送",guide:"操作说明"}[r]||"",r==="map"&&ff.large(ie,Ae,_e)}function Il(){Ji=!Ji,qt("#views").hidden=_e,pf(0),qt("#toast").classList.remove("show"),qt("#hud").hidden=Ji,qt("#cameraBar").classList.toggle("active",Ji),Wo()}qt("#photo").onclick=qt("#back").onclick=Il;qt("#save").onclick=()=>{Kn.render(Un,le),vi.toBlob(r=>{if(!r)return;let t=document.createElement("a");t.href=URL.createObjectURL(r),t.download="江南大学-"+(Ce?as[Ce][0]:Ni[Po][0])+".png",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),2500)})};qt("#help").onclick=()=>gi("guide");qt("#cog").onclick=()=>gi("options");qt("#radar").onclick=()=>gi("map");qt("#close").onclick=()=>gi();qt("#overlay").onclick=r=>{r.target===qt("#overlay")&&gi()};function Xo(r,t=!1){gi(),_e||(df=Ll),Ll=r,Po=r,_e=r===Ao,je.reset(_e),gc.visible=!_e,vc.visible=_e;const[e,n,i,s]=Ni[r];Ae=s,es={0:-.009,1:-.219,2:-.065,3:-.132,4:-.105,5:-.21,6:-.173,16:-.109,17:-.25,18:-.122,7:-.056,9:.113,10:.026,12:-.07,13:-.21,14:-.07,15:-.27,[Ao]:-.056}[r]??-.09,$i=r===0?10.35:r===4?8.7:8.35,je.root.rotation.y=Ae+(r===0?st:0),ie.set(n,_e?.09:uc(n,i),i),hi.set(0,0,0),di=!0,pr=Us=Cr=ns=0,_c.clear(),Cs=1,So=!1,Ur=_e?Rr.obstacles():Vo.blocks,qt("#switch").innerHTML=hf("switch")+(_e?"返回校园":"积木海岛"),qt("#region").textContent=_e?"虚构 · 破坏沙盒":"无锡 · 蠡湖校区",qt("#weapon").textContent=_e?"积木火箭":"烟花火箭",qt("#near").textContent=e,t||(Go("move"),xc(_e?"积木海岛　·　发射拆塔，R 恢复":e))}function vf(){_e&&Rr.reset(),Xo(Ll),xc(_e?"积木与场景已恢复":"已返回传送点")}function _f(){Xo(_e?df:Ao)}qt("#switch").onclick=_f;qt("#reset").onclick=qt("#restore").onclick=vf;Xo(0,!0);function Mc(){In||!di||Ce&&Ce!==qn||(je.root.rotation.y=Ae+st,je.wave())}qt("#avatar").onclick=Mc;qt("#pose").onclick=Mc;function xf(){!In&&di&&(pr=8.45,di=!1,Go("jump"))}const Io=(r,t)=>_e?.09:uc(r,t);function Qi(r,t,e,n=!0){mo.set(r,t);let i=e,s=!1;for(let o of Ur)if(mo.intersectBox(o,Ts)){let a=Ts.distanceTo(r);a<i&&(i=a,s=!0)}if(n){for(let o=.05;o<=i;o+=.23)if(mo.at(o,Ts),Ts.y<=Io(Ts.x,Ts.z)){i=o,s=!0;break}}return s?mo.at(i,new ut):null}function qo(){if(Us>0||In||Ji)return;Us=.67,ns=.45,je.root.rotation.y=Ae,je.fire(),Go("fire");const r=le.getWorldDirection(new ut),t=le.position,e=Qi(t,r,105)||t.clone().addScaledVector(r,100);let n=ie.clone().add(new ut(-Ot(Ae)*.936+.8*Pt(Ae),1.04,Pt(Ae)*.936+.8*Ot(Ae)));const i=ie.clone().add(new ut(0,1.04,0)),s=n.clone().sub(i);Qi(i,s.clone().normalize(),s.length(),!1)&&(n=i);const o=e.clone().sub(n);o.y+=77e-5*o.lengthSq(),_c.launch(n,o.normalize()),Cr=.054}qt("#jump").onpointerdown=xf;qt("#fire").onpointerdown=r=>{r.currentTarget.setPointerCapture(r.pointerId),Ho=!0,qo()};qt("#fire").onlostpointercapture=()=>Ho=!1;window.addEventListener("keydown",r=>{if(r.code==="Space"&&r.preventDefault(),!In&&!Ce&&Vn.add(r.code),!r.repeat){if(r.code==="Escape"){Ji?Il():gi(In?"":"options");return}r.code==="KeyP"&&!In&&Il(),r.code==="KeyG"&&Mc(),!Ji&&(r.code==="KeyH"&&gi("guide"),r.code==="KeyM"&&gi("map"),!In&&(r.code==="KeyB"&&_f(),r.code==="KeyR"&&vf(),r.code==="Space"&&xf(),r.code==="KeyF"&&qo()))}});window.addEventListener("keyup",r=>Vn.delete(r.code));window.addEventListener("blur",Wo);vi.oncontextmenu=r=>r.preventDefault();vi.onpointerdown=r=>{In||Ye||Ce&&Ce!==qn||(vi.setPointerCapture(r.pointerId),Ye={id:r.pointerId,x:r.clientX,y:r.clientY,len:0})};vi.onpointermove=r=>{if(!Ye||r.pointerId!==Ye.id)return;let t=r.clientX-Ye.x,e=r.clientY-Ye.y;Ye.len+=Math.abs(t)+Math.abs(e),Ye.x=r.clientX,Ye.y=r.clientY,Ae-=t*45e-6*Le.sensitivity,Ce!==qn&&(es=Di(es+e*38e-6*Le.sensitivity,-.94,1.07))};vi.onpointerup=r=>{Ye&&r.pointerId===Ye.id&&(Ye.len<5&&r.button===0&&r.pointerType==="mouse"&&qo(),Ye=null)};vi.onpointercancel=()=>Ye=null;vi.onwheel=r=>!Ce&&($i=Di($i+r.deltaY*.005,4.4,13));const Lr=qt("#joystick");function yf(r){if(Pr!==r.pointerId)return;let t=Lr.getBoundingClientRect();Pi.set((r.clientX-t.left-t.width/2)/42,(r.clientY-t.top-t.height/2)/42).clampLength(0,1),qt("#joystick i").style.transform="translate("+Pi.x*35+"px,"+Pi.y*35+"px)"}Lr.onpointerdown=r=>{Pr=r.pointerId,Lr.setPointerCapture(Pr),yf(r)};Lr.onpointermove=yf;Lr.onlostpointercapture=()=>{Pi.set(0,0),Pr=null,qt("#joystick i").style.transform=""};function oh(r,t){if(Math.abs(t)<1e-5)return;let e=r==="x"?ie.x+t:ie.x,n=r==="z"?ie.z+t:ie.z;if(!(!_e&&Math.abs(n)<19.4&&ie.y<1.5&&uc(e,n)-ie.y>.24&&e>57&&e<78)&&!(_e?Math.hypot(e,n)>35:!cc(lc,e,n))){if(!_e&&zv(e,n)){Ai-ih>4&&(xc("沿岸行走，或从桥上过湖"),ih=Ai);return}for(let i of Ur){if(i.min.y>ie.y+2.45||i.max.y<ie.y-.01&&i.max.y<1.76)continue;const s=Di(e,i.min.x,i.max.x),o=Di(n,i.min.z,i.max.z);if((e-s)**2+(n-o)**2<.39**2&&(e-s)**2+(n-o)**2<(ie.x-s)**2+(ie.z-o)**2)return}ie[r]+=t}}function C2(r){let t=+Vn.has("KeyD")-Vn.has("KeyA")+Pi.x,e=+Vn.has("KeyW")-Vn.has("KeyS")-Pi.y,n=new ut(Pt(Ae)*e-Ot(Ae)*t,0,Ot(Ae)*e+Pt(Ae)*t).clampLength(0,1),i=(Vn.has("ShiftLeft")||Vn.has("ShiftRight")||Pi.length()>.93)&&n.lengthSq()>.1&&!So;Cs=Di(Cs+(i?-.039:.19)*r,0,1),Cs===0&&(So=!0),Cs>.29&&(So=!1),hi.lerp(n.multiplyScalar(i?12:5.3),1-Math.exp(-14*r));let o=(ns>0?Ae:hi.length()>.25?Math.atan2(hi.x,hi.z):je.root.rotation.y)-je.root.rotation.y;je.root.rotation.y+=Math.atan2(Pt(o),Ot(o))*(1-Math.exp(-17*r));let a=Math.ceil(r/.016);for(let l=0;l<a;l++){oh("x",hi.x*r/a),oh("z",hi.z*r/a);let c=Io(ie.x,ie.z);for(let u of Ur)u.max.y<1.76&&ie.y>=u.max.y-.02&&ie.x>=u.min.x-.26&&ie.x<=u.max.x+.26&&ie.z>=u.min.z-.26&&ie.z<=u.max.z+.26&&(c=Math.max(c,u.max.y));pr-=21*r/a,ie.y+=pr*r/a,di&&ie.y-c>.24&&(di=!1),(ie.y<=c||di)&&(ie.y=c,pr=0,di=!0)}je.update(Ai,r,Math.min(hi.length()/9,1),!di,Io(ie.x,ie.z),ns>0?es:0,_e),qt(".bar span").style.width=Cs*100+"%",qt("#status").textContent=i?"奔跑中":_e?"破坏沙盒":"自由探索"}function P2(r){let t=new ut(Pt(Ae)*Ot(es),-Pt(es),Ot(Ae)*Ot(es)),e=ie.clone().addScaledVector(Pl,Math.min(3.71,$i*.378)),n=t.clone().negate(),i=Qi(e,n,$i,!1);const s=i?Math.max(.4,i.distanceTo(e)-.26):$i;e.y-=Math.max(0,e.y-ie.y-1.32)*(1-s/$i),le.position.copy(e).addScaledVector(n,s),le.position.y=Math.max(le.position.y,Io(le.position.x,le.position.z)+.34),Le.shake&&le.position.add(new ut(rt()-.5,rt()-.5,rt()-.5).multiplyScalar(Cr)),le.lookAt(e),Cr*=Math.exp(-10*r),Pe.target.position.set(Math.round(ie.x),0,Math.round(ie.z)),Pe.position.copy(Pe.target.position).add(Lo),Cl(le,Ai,Le.dusk)}function L2(r){_e&&(Rr.explode(r),Ur=Rr.obstacles()),Go("burst"),Cr=.52}let ah=performance.now(),Oa=0;function Mf(r){let t=Di((r-ah)/1e3,1e-4,.08);if(ah=r,!In){if(Ai+=t,Us=Math.max(0,Us-t),ns=Math.max(0,ns-t),(!Ce||Ce===qn)&&C2(t),(Ho||Vn.has("KeyF"))&&qo(),_c.update(t,Qi,L2),_e&&Rr.update(t),Ce===qn){const e=ie.clone().addScaledVector(Pl,1.18),n=new ut(-Pt(Ae),.063,-Ot(Ae)).normalize(),i=new ut(Ot(Ae),0,-Pt(Ae)),s=Math.min(2.4,Math.max(0,le.aspect-.84)*2.98),o=Qi(e,i,s+.27,!1);let a=o?Math.max(0,o.distanceTo(e)-.27):s,l=4.86;if(e.addScaledVector(i,a),Qi(e,n,l+.21,!1)){a=0,e.copy(ie).addScaledVector(Pl,1.18);const c=Qi(e,n,l+.21,!1);c&&(l=Math.max(.55,c.distanceTo(e)-.21))}le.position.copy(e).addScaledVector(n,l),le.lookAt(e.addScaledVector(i,-a*.255)),Pe.target.position.copy(ie),Pe.position.copy(ie).add(Lo),Cl(le,Ai,Le.dusk)}else if(Ce){let[,e,n]=as[Ce];le.position.set(...e),le.lookAt(...n),Pe.target.position.set((e[0]+n[0])*.5,0,(e[2]+n[2])*.5),Pe.position.copy(Pe.target.position).add(Lo),Cl(le,Ai,Le.dusk)}else P2(t);if(_e||Vo.tick(Ai,Ce?le.position:ie,Le.quality,Le.dusk),!Ce&&Oa%4===0){if(!_e){let e=1/0;Ni.slice(0,-1).forEach(([,n,i],s)=>{let o=Math.hypot(ie.x-n,ie.z-i);o<e&&(e=o,Po=s)}),qt("#near").textContent=Ni[Po][0]}ff.small(ie,Ae,_e),qt("#hud").classList.toggle("aiming",_e||ns>0||!!Ye),qt("#fire").classList.toggle("cool",Us>0)}Kn.render(Un,le),Oa++,Oa===2&&qt("#loading").remove()}requestAnimationFrame(Mf)}requestAnimationFrame(Mf);
