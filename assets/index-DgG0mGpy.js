(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const Rl="188",Ad=0,cc=1,Rd=2,cr=1,Cd=2,or=3,ji=0,fn=1,tn=2,Ls=0,Is=1,Ui=2,hc=3,uc=4,Pd=5,Rs=100,Ld=101,Id=102,Nd=103,Dd=104,Fd=200,Ud=201,Od=202,zd=203,su=204,ru=205,Bd=206,Gd=207,Hd=208,Vd=209,kd=210,Wd=211,Xd=212,qd=213,Yd=214,Ua=0,Oa=1,za=2,mr=3,Ba=4,Ga=5,Ha=6,Va=7,ou=0,Zd=1,Kd=2,_i=0,au=1,lu=2,cu=3,Cl=4,hu=5,uu=6,du=7,fu=300,Oi=301,ts=302,Mo=303,yo=304,ka=1e3,vi=1001,Wa=1002,He=1003,Ko=1004,dc=1005,xn=1006,$d=1007,Ds=1008,En=1009,pu=1010,mu=1011,gr=1012,Pl=1013,ei=1014,Pn=1015,ni=1016,Ll=1017,Il=1018,Fs=1020,gu=35902,vu=35899,xu=1021,_u=1022,jn=1023,Si=1026,mi=1027,Mu=1028,Nl=1029,es=1030,Dl=1031,Fl=1033,So=33776,bo=33777,wo=33778,Eo=33779,Xa=35840,qa=35841,Ya=35842,Za=35843,Ka=36196,$a=37492,Ja=37496,Qa=37488,ja=37489,Ro=37490,tl=37491,el=37808,nl=37809,il=37810,sl=37811,rl=37812,ol=37813,al=37814,ll=37815,cl=37816,hl=37817,ul=37818,dl=37819,fl=37820,pl=37821,ml=36492,gl=36494,vl=36495,xl=36283,_l=36284,Co=36285,Ml=36286,Jd=3200,yl=0,Qd=1,Fi="",vn="srgb",Po="srgb-linear",Lo="linear",Ee="srgb",$o=7680,jd=519,tf=512,ef=513,nf=514,yu=515,sf=516,rf=517,Su=518,bu=519,wu=35044,Jo=35048,fc="300 es",Hn=2e3,vr=2001;function of(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Io(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function af(){const s=Io("canvas");return s.style.display="block",s}const pc={};function No(...s){const t="THREE."+s.shift();console.log(t,...s)}function Eu(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Kt(...s){s=Eu(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ve(...s){s=Eu(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Vn(...s){const t=s.join(" ");t in pc||(pc[t]=!0,Kt(...s))}function lf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const cf={[Ua]:Ua,[za]:Ha,[Ba]:Ba,[mr]:Ga,[Oa]:Oa,[Ha]:za,[Va]:Va,[Ga]:mr};class os{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let mc=1234567;const hr=Math.PI/180,xr=180/Math.PI;function wi(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[s&255]+rn[s>>8&255]+rn[s>>16&255]+rn[s>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function le(s,t,e){return Math.max(t,Math.min(e,s))}function Ul(s,t){return(s%t+t)%t}function hf(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function uf(s,t,e){return s!==t?(e-s)/(t-s):0}function ur(s,t,e){return(1-e)*s+e*t}function df(s,t,e,n){return ur(s,t,1-Math.exp(-e*n))}function ff(s,t=1){return t-Math.abs(Ul(s,t*2)-t)}function pf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function mf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function gf(s,t){return s+Math.floor(Math.random()*(t-s+1))}function vf(s,t){return s+Math.random()*(t-s)}function xf(s){return s*(.5-Math.random())}function _f(s){s!==void 0&&(mc=s);let t=mc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Mf(s){return s*hr}function yf(s){return s*xr}function Sf(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function bf(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Do(s){return Math.pow(2,Math.floor(Math.log2(s)))}function wf(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*d,l*u,a*c);break;case"YZY":s.set(l*u,a*h,l*d,a*c);break;case"ZXZ":s.set(l*d,l*u,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*f,a*h,a*c);break;default:Kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ho(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ol(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;const e=Ho(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function zl(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;const e=Ho(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}const Ef={DEG2RAD:hr,RAD2DEG:xr,generateUUID:wi,clamp:le,euclideanModulo:Ul,mapLinear:hf,inverseLerp:uf,lerp:ur,damp:df,pingpong:ff,smoothstep:pf,smootherstep:mf,randInt:gf,randFloat:vf,randFloatSpread:xf,seededRandom:_f,degToRad:Mf,radToDeg:yf,isPowerOfTwo:Sf,ceilPowerOfTwo:bf,floorPowerOfTwo:Do,setQuaternionFromProperEuler:wf,normalize:zl,denormalize:Ol},sc=class sc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};sc.prototype.isVector2=!0;let ft=sc,In=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(d!==_||l!==u||c!==f||h!==p){let g=l*u+c*f+h*p+d*_;g<0&&(u=-u,f=-f,p=-p,_=-_,g=-g);let m=1-a;if(g<.9995){const x=Math.acos(g),S=Math.sin(x);m=Math.sin(m*x)/S,a=Math.sin(a*x)/S,l=l*m+u*a,c=c*m+f*a,h=h*m+p*a,d=d*m+_*a}else{l=l*m+u*a,c=c*m+f*a,h=h*m+p*a,d=d*m+_*a;const x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-a*f,t[e+2]=c*p+h*f+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(r/2),u=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};const rc=class rc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=i+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qo.copy(this).projectOnVector(t),this.sub(Qo)}reflect(t){return this.sub(Qo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};rc.prototype.isVector3=!0;let B=rc;const Qo=new B,gc=new In,oc=class oc{constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],_=i[0],g=i[3],m=i[6],x=i[1],S=i[4],y=i[7],E=i[2],b=i[5],v=i[8];return r[0]=o*_+a*x+l*E,r[3]=o*g+a*S+l*b,r[6]=o*m+a*y+l*v,r[1]=c*_+h*x+d*E,r[4]=c*g+h*S+d*b,r[7]=c*m+h*y+d*v,r[2]=u*_+f*x+p*E,r[5]=u*g+f*S+p*b,r[8]=u*m+f*y+p*v,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=e*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return t[0]=d*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=u*_,t[4]=(h*e-i*l)*_,t[5]=(i*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Vn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jo.makeScale(t,e)),this}rotate(t){return Vn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jo.makeRotation(-t)),this}translate(t,e){return Vn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};oc.prototype.isMatrix3=!0;let ee=oc;const jo=new ee,vc=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xc=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tf(){const s={enabled:!0,workingColorSpace:Po,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ee&&(i.r=Mi(i.r),i.g=Mi(i.g),i.b=Mi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ee&&(i.r=Ns(i.r),i.g=Ns(i.g),i.b=Ns(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Fi?Lo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Po]:{primaries:t,whitePoint:n,transfer:Lo,toXYZ:vc,fromXYZ:xc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:vc,fromXYZ:xc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),s}const pe=Tf();function Mi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ns(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let cs;class Af{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{cs===void 0&&(cs=Io("canvas")),cs.width=t.width,cs.height=t.height;const i=cs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=cs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Io("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Mi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Mi(e[n]/255)*255):e[n]=Mi(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Rf=0;class Bl{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=wi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ta(i[o].image)):r.push(ta(i[o]))}else r=ta(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function ta(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Af.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}let Cf=0;const ea=new B;class ln extends os{constructor(t=ln.DEFAULT_IMAGE,e=ln.DEFAULT_MAPPING,n=vi,i=vi,r=xn,o=Ds,a=jn,l=En,c=ln.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=wi(),this.name="",this.source=new Bl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ea).x}get height(){return this.source.getSize(ea).y}get depth(){return this.source.getSize(ea).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ka:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case Wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ka:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case Wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=fu;ln.DEFAULT_ANISOTROPY=1;const ac=class ac{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=le(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,y=(f+1)/2,E=(m+1)/2,b=(h+u)/4,v=(d+_)/4,M=(p+g)/4;return S>y&&S>E?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=b/n,r=v/n):y>E?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=b/i,r=M/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=v/r,i=M/r),this.set(n,i,r,e),this}let x=Math.sqrt((g-p)*(g-p)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(d-_)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ac.prototype.isVector4=!0;let Ne=ac;class Pf extends os{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new ln({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){const a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}const i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Bl(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ti extends Pf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Tu extends ln{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Lf extends ln{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Go=class Go{constructor(t,e,n,i,r,o,a,l,c,h,d,u,f,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,d,u,f,p,_,g)}set(t,e,n,i,r,o,a,l,c,h,d,u,f,p,_,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Go().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,i=1/hs.setFromMatrixColumn(t,0).length(),r=1/hs.setFromMatrixColumn(t,1).length(),o=1/hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=o*h,f=o*d,p=a*h,_=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,p=c*h,_=c*d;e[0]=u+_*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,p=c*h,_=c*d;e[0]=u-_*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const u=o*h,f=o*d,p=a*h,_=a*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,f=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=_-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-_*d}else if(t.order==="XZY"){const u=o*l,f=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(If,t,Nf)}lookAt(t,e,n){const i=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ti.crossVectors(n,bn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ti.crossVectors(n,bn)),Ti.normalize(),Nr.crossVectors(bn,Ti),i[0]=Ti.x,i[4]=Nr.x,i[8]=bn.x,i[1]=Ti.y,i[5]=Nr.y,i[9]=bn.y,i[2]=Ti.z,i[6]=Nr.z,i[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],_=n[6],g=n[10],m=n[14],x=n[3],S=n[7],y=n[11],E=n[15],b=i[0],v=i[4],M=i[8],A=i[12],w=i[1],P=i[5],N=i[9],T=i[13],I=i[2],D=i[6],F=i[10],O=i[14],H=i[3],G=i[7],X=i[11],tt=i[15];return r[0]=o*b+a*w+l*I+c*H,r[4]=o*v+a*P+l*D+c*G,r[8]=o*M+a*N+l*F+c*X,r[12]=o*A+a*T+l*O+c*tt,r[1]=h*b+d*w+u*I+f*H,r[5]=h*v+d*P+u*D+f*G,r[9]=h*M+d*N+u*F+f*X,r[13]=h*A+d*T+u*O+f*tt,r[2]=p*b+_*w+g*I+m*H,r[6]=p*v+_*P+g*D+m*G,r[10]=p*M+_*N+g*F+m*X,r[14]=p*A+_*T+g*O+m*tt,r[3]=x*b+S*w+y*I+E*H,r[7]=x*v+S*P+y*D+E*G,r[11]=x*M+S*N+y*F+E*X,r[15]=x*A+S*T+y*O+E*tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],_=t[7],g=t[11],m=t[15],x=l*f-c*u,S=a*f-c*d,y=a*u-l*d,E=o*f-c*h,b=o*u-l*h,v=o*d-a*h;return e*(_*x-g*S+m*y)-n*(p*x-g*E+m*b)+i*(p*S-_*E+m*v)-r*(p*y-_*b+g*v)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],_=t[13],g=t[14],m=t[15],x=e*a-n*o,S=e*l-i*o,y=e*c-r*o,E=n*l-i*a,b=n*c-r*a,v=i*c-r*l,M=h*_-d*p,A=h*g-u*p,w=h*m-f*p,P=d*g-u*_,N=d*m-f*_,T=u*m-f*g,I=x*T-S*N+y*P+E*w-b*A+v*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/I;return t[0]=(a*T-l*N+c*P)*D,t[1]=(i*N-n*T-r*P)*D,t[2]=(_*v-g*b+m*E)*D,t[3]=(u*b-d*v-f*E)*D,t[4]=(l*w-o*T-c*A)*D,t[5]=(e*T-i*w+r*A)*D,t[6]=(g*y-p*v-m*S)*D,t[7]=(h*v-u*y+f*S)*D,t[8]=(o*N-a*w+c*M)*D,t[9]=(n*w-e*N-r*M)*D,t[10]=(p*b-_*y+m*x)*D,t[11]=(d*y-h*b-f*x)*D,t[12]=(a*A-o*P-l*M)*D,t[13]=(e*P-n*A+i*M)*D,t[14]=(_*S-p*E-g*x)*D,t[15]=(h*E-d*S+u*x)*D,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,_=o*h,g=o*d,m=a*d,x=l*c,S=l*h,y=l*d,E=n.x,b=n.y,v=n.z;return i[0]=(1-(_+m))*E,i[1]=(f+y)*E,i[2]=(p-S)*E,i[3]=0,i[4]=(f-y)*b,i[5]=(1-(u+m))*b,i[6]=(g+x)*b,i[7]=0,i[8]=(p+S)*v,i[9]=(g-x)*v,i[10]=(1-(u+_))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=hs.set(i[0],i[1],i[2]).length();const a=hs.set(i[4],i[5],i[6]).length(),l=hs.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Dn.copy(this);const c=1/o,h=1/a,d=1/l;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=d,Dn.elements[9]*=d,Dn.elements[10]*=d,e.setFromRotationMatrix(Dn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=Hn,l=!1){const c=this.elements,h=2*r/(e-t),d=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===Hn)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===vr)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Hn,l=!1){const c=this.elements,h=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),f=-(n+i)/(n-i);let p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===Hn)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===vr)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Go.prototype.isMatrix4=!0;let we=Go;const hs=new B,Dn=new we,If=new B(0,0,0),Nf=new B(1,1,1),Ti=new B,Nr=new B,bn=new B,_c=new we,Mc=new In;class bi{constructor(t=0,e=0,n=0,i=bi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _c.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_c,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mc.setFromEuler(this),this.setFromQuaternion(Mc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bi.DEFAULT_ORDER="XYZ";class Au{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Df=0;const yc=new B,us=new In,oi=new we,Dr=new B,Ws=new B,Ff=new B,Uf=new In,Sc=new B(1,0,0),bc=new B(0,1,0),wc=new B(0,0,1),Ec={type:"added"},Of={type:"removed"},ds={type:"childadded",child:null},na={type:"childremoved",child:null};let ia=!0,sa=!0;class pn extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pn.DEFAULT_UP.clone();const t=new B,e=new bi,n=new In,i=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new we},normalMatrix:{value:new ee}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=ia,this.matrixWorldAutoUpdate=sa,this.matrixWorldNeedsUpdate=!1,this.layers=new Au,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.multiply(us),this}rotateOnWorldAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.premultiply(us),this}rotateX(t){return this.rotateOnAxis(Sc,t)}rotateY(t){return this.rotateOnAxis(bc,t)}rotateZ(t){return this.rotateOnAxis(wc,t)}translateOnAxis(t,e){return yc.copy(t).applyQuaternion(this.quaternion),this.position.add(yc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sc,t)}translateY(t){return this.translateOnAxis(bc,t)}translateZ(t){return this.translateOnAxis(wc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Dr.copy(t):Dr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(Ws,Dr,this.up):oi.lookAt(Dr,Ws,this.up),this.quaternion.setFromRotationMatrix(oi),i&&(oi.extractRotation(i.matrixWorld),us.setFromRotationMatrix(oi),this.quaternion.premultiply(us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ec),ds.child=t,this.dispatchEvent(ds),ds.child=null):ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Of),na.child=t,this.dispatchEvent(na),na.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ec),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,t,Ff),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,Uf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ia}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ia=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sa}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sa=t}}pn.DEFAULT_UP=new B(0,1,0);class xi extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const zf={type:"move"};class ra{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zf)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new xi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Hi={h:0,s:0,l:0};function oa(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Jt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=pe.workingColorSpace){if(t=Ul(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=oa(o,r,t+1/3),this.g=oa(o,r,t),this.b=oa(o,r,t-1/3)}return pe.colorSpaceToWorking(this,i),this}setStyle(t,e=vn){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){const n=Ru[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return pe.workingToColorSpace(on.copy(this),t),Math.round(le(on.r*255,0,255))*65536+Math.round(le(on.g*255,0,255))*256+Math.round(le(on.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(on.copy(this),e);const n=on.r,i=on.g,r=on.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=vn){pe.workingToColorSpace(on.copy(this),t);const e=on.r,n=on.g,i=on.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Fn),this.setHSL(Fn.h+t,Fn.s+e,Fn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fn),t.getHSL(Hi),Fn.s===0&&(Fn.h=Hi.h),Hi.s===0&&(Hi.h=Fn.h);const n=ur(Fn.h,Hi.h,e),i=ur(Fn.s,Hi.s,e),r=ur(Fn.l,Hi.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new Jt;Jt.NAMES=Ru;class Gl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Jt(t),this.near=e,this.far=n}clone(){return new Gl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Cu extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Un=new B,ai=new B,aa=new B,li=new B,fs=new B,ps=new B,Tc=new B,la=new B,ca=new B,ha=new B,ua=new Ne,da=new Ne,fa=new Ne;class gi{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Un.subVectors(t,e),i.cross(Un);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Un.subVectors(i,e),ai.subVectors(n,e),aa.subVectors(t,e);const o=Un.dot(Un),a=Un.dot(ai),l=Un.dot(aa),c=ai.dot(ai),h=ai.dot(aa),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,li.x),l.addScaledVector(o,li.y),l.addScaledVector(a,li.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return ua.setScalar(0),da.setScalar(0),fa.setScalar(0),ua.fromBufferAttribute(t,e),da.fromBufferAttribute(t,n),fa.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ua,r.x),o.addScaledVector(da,r.y),o.addScaledVector(fa,r.z),o}static isFrontFacing(t,e,n,i){return Un.subVectors(n,e),ai.subVectors(t,e),Un.cross(ai).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Un.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Un.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return gi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return gi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return gi.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return gi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return gi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;fs.subVectors(i,n),ps.subVectors(r,n),la.subVectors(t,n);const l=fs.dot(la),c=ps.dot(la);if(l<=0&&c<=0)return e.copy(n);ca.subVectors(t,i);const h=fs.dot(ca),d=ps.dot(ca);if(h>=0&&d<=h)return e.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(fs,o);ha.subVectors(t,r);const f=fs.dot(ha),p=ps.dot(ha);if(p>=0&&f<=p)return e.copy(r);const _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(ps,a);const g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return Tc.subVectors(r,i),a=(d-h)/(d-h+(f-p)),e.copy(i).addScaledVector(Tc,a);const m=1/(g+_+u);return o=_*m,a=u*m,e.copy(n).addScaledVector(fs,o).addScaledVector(ps,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Ar{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,On):On.fromBufferAttribute(r,o),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fr.copy(n.boundingBox)),Fr.applyMatrix4(t.matrixWorld),this.union(Fr)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Xs),Ur.subVectors(this.max,Xs),ms.subVectors(t.a,Xs),gs.subVectors(t.b,Xs),vs.subVectors(t.c,Xs),!pa(Bf,ms,gs,vs,Ur)))return!1;Ai.subVectors(gs,ms),Ri.subVectors(vs,gs),Vi.subVectors(ms,vs);let e=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-Vi.z,Vi.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,Vi.z,0,-Vi.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-Vi.y,Vi.x,0];return pa(e,ms,gs,vs,Ur)?(Or.crossVectors(Ai,Ri),e=[Or.x,Or.y,Or.z],pa(e,ms,gs,vs,Ur)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ci=[new B,new B,new B,new B,new B,new B,new B,new B],On=new B,Fr=new Ar,ms=new B,gs=new B,vs=new B,Ai=new B,Ri=new B,Vi=new B,Xs=new B,Ur=new B,Or=new B,ki=new B,Bf=[1,0,0,0,1,0,0,0,1];function pa(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ki.fromArray(s,r);const a=i.x*Math.abs(ki.x)+i.y*Math.abs(ki.y)+i.z*Math.abs(ki.z),l=t.dot(ki),c=e.dot(ki),h=n.dot(ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const We=new B,zr=new ft;let Gf=0;class _n extends os{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wu,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=t!==void 0?Ho(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zr.fromBufferAttribute(this,e),zr.applyMatrix3(t),this.setXY(e,zr.x,zr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ol(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):zl(t,this.array)}}class Pu extends _n{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Lu extends _n{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class xe extends _n{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Hf=new Ar,qs=new B,ma=new B;class Rr{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Hf.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qs.subVectors(t,this.center);const e=qs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(qs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ma.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qs.copy(t.center).add(ma)),this.expandByPoint(qs.copy(t.center).sub(ma))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Vf=0;const An=new we,ga=new pn,xs=new B,wn=new Ar,Ys=new Ar,qn=new B,Br=new B,Gr=new B;class Ve extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(of(t)?Lu:Pu)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,n){return An.makeTranslation(t,e,n),this.applyMatrix4(An),this}scale(t,e,n){return An.makeScale(t,e,n),this.applyMatrix4(An),this}lookAt(t){return ga.lookAt(t),ga.updateMatrix(),this.applyMatrix4(ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xe(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ar);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Br.addVectors(this.boundingBox.min,wn.min),Gr.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Br),this.boundingBox.expandByPoint(Gr)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ys.setFromBufferAttribute(a),this.morphTargetsRelative?(Br.addVectors(wn.min,Ys.min),Gr.addVectors(wn.max,Ys.max),wn.expandByPoint(Br),wn.expandByPoint(Gr)):(wn.expandByPoint(Ys.min),wn.expandByPoint(Ys.max))}wn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)qn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(qn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)qn.fromBufferAttribute(a,c),l&&(xs.fromBufferAttribute(t,c),qn.add(xs)),i=Math.max(i,n.distanceToSquared(qn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new _n(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new B,l[A]=new B;const h=new B,d=new B,u=new B,f=new ft,p=new ft,_=new ft,g=new B,m=new B;function x(A,w,P){c[A]=c[w]=c[P]=1,h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,w),u.fromBufferAttribute(n,P),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,w),_.fromBufferAttribute(r,P),d.sub(h),u.sub(h),p.sub(f),_.sub(f);const N=1/(p.x*_.y-_.x*p.y);isFinite(N)&&(g.copy(d).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(N),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(N),a[A].add(g),a[w].add(g),a[P].add(g),l[A].add(m),l[w].add(m),l[P].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let A=0,w=S.length;A<w;++A){const P=S[A],N=P.start,T=P.count;for(let I=N,D=Math.min(t.count,N+T);I<D;I+=3)x(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const y=new B,E=new B,b=new B,v=new B;function M(A){b.fromBufferAttribute(i,A),v.copy(b);const w=a[A];y.copy(w),y.sub(b.multiplyScalar(b.dot(w))).normalize(),y.lengthSq()===0&&(Math.abs(v.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(v,y).normalize()),E.crossVectors(v,w);const N=E.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,N)}for(let A=0,w=n.count;A<w;++A)c[A]&&M(A);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new _n(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,d=new B;if(t)for(let u=0,f=t.count;u<f;u+=3){const p=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qn.fromBufferAttribute(t,e),qn.normalize(),t.setXYZ(e,qn.x,qn.y,qn.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h);let f=0,p=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new _n(u,h,d)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ve,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class kf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=wu,this.updateRanges=[],this.version=0,this.uuid=wi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Ac(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Ac(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Ac(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=wi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const hn=new B;class Fo{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?Ho(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){No("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new _n(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Fo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){No("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ol(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):zl(t,this.data.array)}}const va=new B,Wf=new B,Xf=new ee;class Ni{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=va.subVectors(n,e).cross(Wf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(va),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Xf.getNormalMatrix(t),i=this.coplanarPoint(va).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let qf=0,as=class extends os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=wi(),this.name="",this.type="Material",this.blending=Is,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=su,this.blendDst=ru,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$o,this.stencilZFail=$o,this.stencilZPass=$o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ni().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};class Hl extends as{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let _s;const Zs=new B,Ms=new B,ys=new B,Ss=new ft,Ks=new ft,Iu=new we,Hr=new B,$s=new B,Vr=new B,Rc=new ft,xa=new ft,Cc=new ft;class Nu extends pn{constructor(t=new Hl){if(super(),this.isSprite=!0,this.type="Sprite",_s===void 0){_s=new Ve;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new kf(e,5);_s.setIndex([0,1,2,0,2,3]),_s.setAttribute("position",new Fo(n,3,0,!1)),_s.setAttribute("uv",new Fo(n,2,3,!1))}this.geometry=_s,this.material=t,this.center=new ft(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ms.setFromMatrixScale(this.matrixWorld),Iu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ys.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ms.multiplyScalar(-ys.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;kr(Hr.set(-.5,-.5,0),ys,o,Ms,i,r),kr($s.set(.5,-.5,0),ys,o,Ms,i,r),kr(Vr.set(.5,.5,0),ys,o,Ms,i,r),Rc.set(0,0),xa.set(1,0),Cc.set(1,1);let a=t.ray.intersectTriangle(Hr,$s,Vr,!1,Zs);if(a===null&&(kr($s.set(-.5,.5,0),ys,o,Ms,i,r),xa.set(0,1),a=t.ray.intersectTriangle(Hr,Vr,$s,!1,Zs),a===null))return;const l=t.ray.origin.distanceTo(Zs);l<t.near||l>t.far||e.push({distance:l,point:Zs.clone(),uv:gi.getInterpolation(Zs,Hr,$s,Vr,Rc,xa,Cc,new ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function kr(s,t,e,n,i,r){Ss.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Ks.x=r*Ss.x-i*Ss.y,Ks.y=i*Ss.x+r*Ss.y):Ks.copy(Ss),s.copy(t),s.x+=Ks.x,s.y+=Ks.y,s.applyMatrix4(Iu)}const hi=new B,_a=new B,Wr=new B,Xr=new B;let Du=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hi.copy(this.origin).addScaledVector(this.direction,e),hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){_a.copy(t).add(e).multiplyScalar(.5),Wr.copy(e).sub(t).normalize(),Xr.copy(this.origin).sub(_a);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Wr),a=Xr.dot(this.direction),l=-Xr.dot(Wr),c=Xr.lengthSq(),h=Math.abs(1-o*o);let d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){const _=1/h;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(_a).addScaledVector(Wr,u),f}intersectSphere(t,e){if(t.radius<0)return null;hi.subVectors(t.center,this.origin);const n=hi.dot(this.direction),i=hi.dot(hi)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,hi)!==null}intersectTriangle(t,e,n,i,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,_=e.y-o.y,g=e.z-o.z,m=n.x-o.x,x=n.y-o.y,S=n.z-o.z,y=Math.abs(l),E=Math.abs(c),b=Math.abs(h);let v,M,A,w,P,N,T,I,D,F,O,H;if(y>=E&&y>=b?(A=l,N=d,D=p,H=m,l>=0?(v=c,M=h,w=u,P=f,T=_,I=g,F=x,O=S):(v=h,M=c,w=f,P=u,T=g,I=_,F=S,O=x)):E>=b?(A=c,N=u,D=_,H=x,c>=0?(v=h,M=l,w=f,P=d,T=g,I=p,F=S,O=m):(v=l,M=h,w=d,P=f,T=p,I=g,F=m,O=S)):(A=h,N=f,D=g,H=S,h>=0?(v=l,M=c,w=d,P=u,T=p,I=_,F=m,O=x):(v=c,M=l,w=u,P=d,T=_,I=p,F=x,O=m)),A===0)return null;const G=v/A,X=M/A,tt=1/A,J=w-G*N,Tt=P-X*N,q=T-G*D,at=I-X*D,gt=F-G*H,Ct=O-X*H,ut=gt*at-Ct*q,Gt=J*Ct-Tt*gt,ue=q*Tt-at*J;if(i){if(ut<0||Gt<0||ue<0)return null}else if((ut<0||Gt<0||ue<0)&&(ut>0||Gt>0||ue>0))return null;const Vt=ut+Gt+ue;if(Vt===0)return null;const $t=tt*(ut*N+Gt*D+ue*H);return(Vt>0?$t<0:$t>0)?null:this.at($t/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};class dn extends as{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Pc=new we,Wi=new Du,qr=new Rr,Lc=new B,Yr=new B,Zr=new B,Kr=new B,Ic=new B,Nc=new B,Dc=new B,$r=new ft,Jr=new ft,Qr=new ft,Ma=new Ne,jr=new Ne,Fc=new B,to=new B;class me extends pn{constructor(t=new Ve,e=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const i=this.geometry,r=i.attributes[t],o=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(o&&l){jr.setScalar(0);for(let c=0,h=o.length;c<h;c++){const d=l[c];d!==0&&(Ma.fromBufferAttribute(o[c],e),a?jr.addScaledVector(Ma,d):jr.addScaledVector(Ma.sub(n),d))}n.add(jr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(r),Wi.copy(t.ray).recast(t.near),!(qr.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(qr,Lc)===null||Wi.origin.distanceToSquared(Lc)>(t.far-t.near)**2))&&(Pc.copy(r).invert(),Wi.copy(t.ray).applyMatrix4(Pc),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=u.length;p<_;p++){const g=u[p],m=o[g.materialIndex],x=Math.max(g.start,f.start),S=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,E=S;y<E;y+=3){const b=a.getX(y),v=a.getX(y+1),M=a.getX(y+2);i=eo(this,m,t,n,c,h,d,b,v,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){const x=a.getX(g),S=a.getX(g+1),y=a.getX(g+2);i=eo(this,o,t,n,c,h,d,x,S,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=u.length;p<_;p++){const g=u[p],m=o[g.materialIndex],x=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,E=S;y<E;y+=3){const b=y,v=y+1,M=y+2;i=eo(this,m,t,n,c,h,d,b,v,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){const x=g,S=g+1,y=g+2;i=eo(this,o,t,n,c,h,d,x,S,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function Yf(s,t,e,n,i,r,o,a){let l;if(t.side===fn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===ji,a),l===null)return null;to.copy(a),to.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(to);return c<e.near||c>e.far?null:{distance:c,point:to.clone(),object:s}}function eo(s,t,e,n,i,r,o,a,l,c){s.getVertexAttribute("position",a,Yr),s.getVertexAttribute("position",l,Zr),s.getVertexAttribute("position",c,Kr);const h=Yf(s,t,e,n,Yr,Zr,Kr,Fc);if(h){const d=new B;gi.getBarycoord(Fc,Yr,Zr,Kr,d),i&&(s.getVertexAttribute("uv",a,$r),s.getVertexAttribute("uv",l,Jr),s.getVertexAttribute("uv",c,Qr),h.uv=new ft().addScaledVector($r,d.x).addScaledVector(Jr,d.y).addScaledVector(Qr,d.z)),r&&(s.getVertexAttribute("uv1",a,$r),s.getVertexAttribute("uv1",l,Jr),s.getVertexAttribute("uv1",c,Qr),h.uv1=new ft().addScaledVector($r,d.x).addScaledVector(Jr,d.y).addScaledVector(Qr,d.z)),o&&(s.getVertexAttribute("normal",a,Ic),s.getVertexAttribute("normal",l,Nc),s.getVertexAttribute("normal",c,Dc),h.normal=new B().addScaledVector(Ic,d.x).addScaledVector(Nc,d.y).addScaledVector(Dc,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new B,materialIndex:0};gi.getNormal(Yr,Zr,Kr,u.normal),h.face=u,h.barycoord=d}return h}class Zf extends ln{constructor(t=null,e=1,n=1,i,r,o,a,l,c=He,h=He,d,u){super(null,o,a,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Xi=new Rr,Kf=new ft(.5,.5),no=new B;class _r{constructor(t=new Ni,e=new Ni,n=new Ni,i=new Ni,r=new Ni,o=new Ni){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn,n=!1){const i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],_=r[9],g=r[10],m=r[11],x=r[12],S=r[13],y=r[14],E=r[15];if(i[0].setComponents(c-o,f-h,m-p,E-x).normalize(),i[1].setComponents(c+o,f+h,m+p,E+x).normalize(),i[2].setComponents(c+a,f+d,m+_,E+S).normalize(),i[3].setComponents(c-a,f-d,m-_,E-S).normalize(),n)i[4].setComponents(l,u,g,y).normalize(),i[5].setComponents(c-l,f-u,m-g,E-y).normalize();else if(i[4].setComponents(c-l,f-u,m-g,E-y).normalize(),e===Hn)i[5].setComponents(c+l,f+u,m+g,E+y).normalize();else if(e===vr)i[5].setComponents(l,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){Xi.center.set(0,0,0);const e=Kf.distanceTo(t.center);return Xi.radius=.7071067811865476+e,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(no.x=i.normal.x>0?t.max.x:t.min.x,no.y=i.normal.y>0?t.max.y:t.min.y,no.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(no)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Uc=new we;class Vl{constructor(){this.coordinateSystem=Hn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){const r=e[i];Uc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new _r),n[i].setFromProjectionMatrix(Uc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new _r),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new Vl().copy(this)}}class $f extends as{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Oc=new we,Sl=new Du,io=new Rr,so=new B;class Jf extends pn{constructor(t=new Ve,e=new $f){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(i),io.radius+=r,t.ray.intersectsSphere(io)===!1)return;Oc.copy(i).invert(),Sl.copy(t.ray).applyMatrix4(Oc);const a=r/i.getMaxScaleOnAxis(),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=u,_=f;p<_;p++){const g=c.getX(p);so.fromBufferAttribute(d,g),zc(so,g,l,i,t,e,this)}}else{const u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=u,_=f;p<_;p++)so.fromBufferAttribute(d,p),zc(so,p,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function zc(s,t,e,n,i,r,o){const a=Sl.distanceSqToPoint(s);if(a<e){const l=new B;Sl.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Fu extends ln{constructor(t=[],e=Oi,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Qf extends ln{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Us extends ln{constructor(t,e,n=ei,i,r,o,a=He,l=He,c,h=Si,d=1){if(h!==Si&&h!==mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Bl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Uu extends Us{constructor(t,e=ei,n=Oi,i,r,o=He,a=He,l,c=Si){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Ou extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ge extends Ve{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],d=[];let u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(d,2));function p(_,g,m,x,S,y,E,b,v,M,A){const w=y/v,P=E/M,N=y/2,T=E/2,I=b/2,D=v+1,F=M+1;let O=0,H=0;const G=new B;for(let X=0;X<F;X++){const tt=X*P-T;for(let J=0;J<D;J++){const Tt=J*w-N;G[_]=Tt*x,G[g]=tt*S,G[m]=I,c.push(G.x,G.y,G.z),G[_]=0,G[g]=0,G[m]=b>0?1:-1,h.push(G.x,G.y,G.z),d.push(J/v),d.push(1-X/M),O+=1}}for(let X=0;X<M;X++)for(let tt=0;tt<v;tt++){const J=u+tt+D*X,Tt=u+tt+D*(X+1),q=u+(tt+1)+D*(X+1),at=u+(tt+1)+D*X;l.push(J,Tt,at),l.push(Tt,q,at),H+=6}a.addGroup(f,H,A),f+=H,u+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ge(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Mr extends Ve{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new B,h=new ft;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=n+d/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new xe(o,3)),this.setAttribute("normal",new xe(a,3)),this.setAttribute("uv",new xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class be extends Ve{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],u=[],f=[];let p=0;const _=[],g=n/2;let m=0;x(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new xe(d,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(f,2));function x(){const y=new B,E=new B;let b=0;const v=(e-t)/n;for(let M=0;M<=r;M++){const A=[],w=M/r,P=w*(e-t)+t;for(let N=0;N<=i;N++){const T=N/i,I=T*l+a,D=Math.sin(I),F=Math.cos(I);E.x=P*D,E.y=-w*n+g,E.z=P*F,d.push(E.x,E.y,E.z),y.set(D,v,F).normalize(),u.push(y.x,y.y,y.z),f.push(T,1-w),A.push(p++)}_.push(A)}for(let M=0;M<i;M++)for(let A=0;A<r;A++){const w=_[A][M],P=_[A+1][M],N=_[A+1][M+1],T=_[A][M+1];(t>0||A!==0)&&(h.push(w,P,T),b+=3),(e>0||A!==r-1)&&(h.push(P,N,T),b+=3)}c.addGroup(m,b,0),m+=b}function S(y){const E=p,b=new ft,v=new B;let M=0;const A=y===!0?t:e,w=y===!0?1:-1;for(let N=1;N<=i;N++)d.push(0,g*w,0),u.push(0,w,0),f.push(.5,.5),p++;const P=p;for(let N=0;N<=i;N++){const I=N/i*l+a,D=Math.cos(I),F=Math.sin(I);v.x=A*F,v.y=g*w,v.z=A*D,d.push(v.x,v.y,v.z),u.push(0,w,0),b.x=D*.5+.5,b.y=F*.5*w+.5,f.push(b.x,b.y),p++}for(let N=0;N<i;N++){const T=E+N,I=P+N;y===!0?h.push(I,I+1,T):h.push(I+1,I,T),M+=3}c.addGroup(m,M,y===!0?1:2),m+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new be(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Os extends be{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Os(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vo extends Ve{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new xe(r,3)),this.setAttribute("normal",new xe(r.slice(),3)),this.setAttribute("uv",new xe(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const S=new B,y=new B,E=new B;for(let b=0;b<e.length;b+=3)f(e[b+0],S),f(e[b+1],y),f(e[b+2],E),l(S,y,E,x)}function l(x,S,y,E){const b=E+1,v=[];for(let M=0;M<=b;M++){v[M]=[];const A=x.clone().lerp(y,M/b),w=S.clone().lerp(y,M/b),P=b-M;for(let N=0;N<=P;N++)N===0&&M===b?v[M][N]=A:v[M][N]=A.clone().lerp(w,N/P)}for(let M=0;M<b;M++)for(let A=0;A<2*(b-M)-1;A++){const w=Math.floor(A/2);A%2===0?(u(v[M][w+1]),u(v[M+1][w]),u(v[M][w])):(u(v[M][w+1]),u(v[M+1][w+1]),u(v[M+1][w]))}}function c(x){const S=new B;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(x),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){const x=new B;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];const y=g(x)/2/Math.PI+.5,E=m(x)/Math.PI+.5;o.push(y,1-E)}p(),d()}function d(){for(let x=0;x<o.length;x+=6){const S=o[x+0],y=o[x+2],E=o[x+4],b=Math.max(S,y,E),v=Math.min(S,y,E);b>.9&&v<.1&&(S<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),E<.2&&(o[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function f(x,S){const y=x*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function p(){const x=new B,S=new B,y=new B,E=new B,b=new ft,v=new ft,M=new ft;for(let A=0,w=0;A<r.length;A+=9,w+=6){x.set(r[A+0],r[A+1],r[A+2]),S.set(r[A+3],r[A+4],r[A+5]),y.set(r[A+6],r[A+7],r[A+8]),b.set(o[w+0],o[w+1]),v.set(o[w+2],o[w+3]),M.set(o[w+4],o[w+5]),E.copy(x).add(S).add(y).divideScalar(3);const P=g(E);_(b,w+0,x,P),_(v,w+2,S,P),_(M,w+4,y,P)}}function _(x,S,y,E){E<0&&x.x===1&&(o[S]=x.x-1),y.x===0&&y.z===0&&(o[S]=E/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vo(t.vertices,t.indices,t.radius,t.detail)}}class si{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],u=n[i+1]-h,f=(o-h)/u;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new ft:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new B,i=[],r=[],o=[],a=new B,l=new we;for(let f=0;f<=t;f++){const p=f/t;i[f]=this.getTangentAt(p,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(le(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(le(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class kl extends si{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ft){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class jf extends kl{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Wl(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,i(o,a,u,f)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const Bc=new B,Gc=new B,ya=new Wl,Sa=new Wl,ba=new Wl;class tp extends si{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new B){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Gc.subVectors(i[0],i[1]).add(i[0]),c=Gc);const d=i[a%r],u=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Bc.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Bc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),ya.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,_,g),Sa.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,_,g),ba.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(ya.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Sa.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),ba.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(ya.calc(l),Sa.calc(l),ba.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new B().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Hc(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function ep(s,t){const e=1-s;return e*e*t}function np(s,t){return 2*(1-s)*s*t}function ip(s,t){return s*s*t}function dr(s,t,e,n){return ep(s,t)+np(s,e)+ip(s,n)}function sp(s,t){const e=1-s;return e*e*e*t}function rp(s,t){const e=1-s;return 3*e*e*s*t}function op(s,t){return 3*(1-s)*s*s*t}function ap(s,t){return s*s*s*t}function fr(s,t,e,n,i){return sp(s,t)+rp(s,e)+op(s,n)+ap(s,i)}class zu extends si{constructor(t=new ft,e=new ft,n=new ft,i=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ft){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fr(t,i.x,r.x,o.x,a.x),fr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class lp extends si{constructor(t=new B,e=new B,n=new B,i=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new B){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fr(t,i.x,r.x,o.x,a.x),fr(t,i.y,r.y,o.y,a.y),fr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Bu extends si{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cp extends si{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gu extends si{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(dr(t,i.x,r.x,o.x),dr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hp extends si{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(dr(t,i.x,r.x,o.x),dr(t,i.y,r.y,o.y),dr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hu extends si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Hc(a,l.x,c.x,h.x,d.x),Hc(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ft().fromArray(i))}return this}}var bl=Object.freeze({__proto__:null,ArcCurve:jf,CatmullRomCurve3:tp,CubicBezierCurve:zu,CubicBezierCurve3:lp,EllipseCurve:kl,LineCurve:Bu,LineCurve3:cp,QuadraticBezierCurve:Gu,QuadraticBezierCurve3:hp,SplineCurve:Hu});class up extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new bl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Vc extends up{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Bu(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Gu(this.currentPoint.clone(),new ft(t,e),new ft(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new zu(this.currentPoint.clone(),new ft(t,e),new ft(n,i),new ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Hu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){const c=new kl(t,e,n,i,r,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}let Vu=class extends Vc{constructor(t){super(t),this.uuid=wi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Vc().fromJSON(i))}return this}};function dp(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=ku(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=vp(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let h=a,d=l;for(let u=e;u<i;u+=e){const f=s[u],p=s[u+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return yr(r,o,e,a,l,c,0),o}function ku(s,t,e,n,i){let r;if(i===Rp(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=kc(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=kc(o/n|0,s[o],s[o+1],r);return r&&zs(r,r.next)&&(br(r),r=r.next),r}function ns(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(zs(e,e.next)||Oe(e.prev,e,e.next)===0)){if(br(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function yr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Sp(s,n,i,r);let a=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?pp(s,n,i,r):fp(s)){t.push(l.i,s.i,c.i),br(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=mp(ns(s),t),yr(s,t,e,n,i,r,2)):o===2&&gp(s,t,e,n,i,r):yr(ns(s),t,e,n,i,r,1);break}}}function fp(s){const t=s.prev,e=s,n=s.next;if(Oe(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),d=Math.min(a,l,c),u=Math.max(i,r,o),f=Math.max(a,l,c);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&ar(i,a,r,l,o,c,p.x,p.y)&&Oe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function pp(s,t,e,n){const i=s.prev,r=s,o=s.next;if(Oe(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,d=r.y,u=o.y,f=Math.min(a,l,c),p=Math.min(h,d,u),_=Math.max(a,l,c),g=Math.max(h,d,u),m=wl(f,p,t,e,n),x=wl(_,g,t,e,n);let S=s.prevZ,y=s.nextZ;for(;S&&S.z>=m&&y&&y.z<=x;){if(S.x>=f&&S.x<=_&&S.y>=p&&S.y<=g&&S!==i&&S!==o&&ar(a,h,l,d,c,u,S.x,S.y)&&Oe(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=f&&y.x<=_&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&ar(a,h,l,d,c,u,y.x,y.y)&&Oe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=m;){if(S.x>=f&&S.x<=_&&S.y>=p&&S.y<=g&&S!==i&&S!==o&&ar(a,h,l,d,c,u,S.x,S.y)&&Oe(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=x;){if(y.x>=f&&y.x<=_&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&ar(a,h,l,d,c,u,y.x,y.y)&&Oe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function mp(s,t){let e=s;do{const n=e.prev,i=e.next.next;!zs(n,i)&&Xu(n,e,e.next,i)&&Sr(n,i)&&Sr(i,n)&&(t.push(n.i,e.i,i.i),br(e),br(e.next),e=s=i),e=e.next}while(e!==s);return ns(e)}function gp(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ep(o,a)){let l=qu(o,a);o=ns(o,o.next),l=ns(l,l.next),yr(o,t,e,n,i,r,0),yr(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function vp(s,t,e,n){const i=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=ku(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(wp(c))}i.sort(xp);for(let r=0;r<i.length;r++)e=_p(i[r],e);return e}function xp(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function _p(s,t){const e=Mp(s,t);if(!e)return t;const n=qu(e,s);return ns(n,n.next),ns(e,e.next)}function Mp(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,o;if(zs(s,e))return e;do{if(zs(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Wu(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){const d=Math.abs(i-e.y)/(n-e.x);Sr(e,s)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&yp(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function yp(s,t){return Oe(s.prev,s,t.prev)<0&&Oe(t.next,s,s.next)<0}function Sp(s,t,e,n){let i=s;do i.z===0&&(i.z=wl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,bp(i)}function bp(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function wl(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function wp(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Wu(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function ar(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Wu(s,t,e,n,i,r,o,a)}function Ep(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Tp(s,t)&&(Sr(s,t)&&Sr(t,s)&&Ap(s,t)&&(Oe(s.prev,s,t.prev)||Oe(s,t.prev,t))||zs(s,t)&&Oe(s.prev,s,s.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function zs(s,t){return s.x===t.x&&s.y===t.y}function Xu(s,t,e,n){const i=oo(Oe(s,t,e)),r=oo(Oe(s,t,n)),o=oo(Oe(e,n,s)),a=oo(Oe(e,n,t));return!!(i!==r&&o!==a||i===0&&ro(s,e,t)||r===0&&ro(s,n,t)||o===0&&ro(e,s,n)||a===0&&ro(e,t,n))}function ro(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function oo(s){return s>0?1:s<0?-1:0}function Tp(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Xu(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Sr(s,t){return Oe(s.prev,s,s.next)<0?Oe(s,t,s.next)>=0&&Oe(s,s.prev,t)>=0:Oe(s,t,s.prev)<0||Oe(s,s.next,t)<0}function Ap(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function qu(s,t){const e=El(s.i,s.x,s.y),n=El(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function kc(s,t,e,n){const i=El(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function br(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function El(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Rp(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Cp{static triangulate(t,e,n=2){return dp(t,e,n)}}class Cs{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Cs.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Wc(t),Xc(n,t);let o=t.length;e.forEach(Wc);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Xc(n,e[l]);const a=Cp.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Wc(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Xc(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Xl extends Ve{constructor(t=new Vu([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new xe(i,3)),this.setAttribute("uv",new xe(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Pp;let S,y=!1,E,b,v,M;if(m){S=m.getSpacedPoints(h),y=!0,u=!1;const st=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(h,st),b=new B,v=new B,M=new B}u||(g=0,f=0,p=0,_=0);const A=a.extractPoints(c);let w=A.shape;const P=A.holes;!Cs.isClockWise(w)&&(w=w.reverse());for(let st=0,mt=P.length;st<mt;st++){const dt=P[st];Cs.isClockWise(dt)&&(P[st]=dt.reverse())}function T(st){const dt=10000000000000001e-36;let At=st[0];for(let Mt=1;Mt<=st.length;Mt++){const Yt=Mt%st.length,It=st[Yt],Qt=It.x-At.x,jt=It.y-At.y,ce=Qt*Qt+jt*jt,V=Math.max(Math.abs(It.x),Math.abs(It.y),Math.abs(At.x),Math.abs(At.y)),De=dt*V*V;if(ce<=De){st.splice(Yt,1),Mt--;continue}At=It}}T(w),P.forEach(T);const I=P.length,D=w;for(let st=0;st<I;st++){const mt=P[st];w=w.concat(mt)}function F(st,mt,dt){return mt||ve("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(mt,dt)}const O=w.length;function H(st,mt,dt){let At,Mt,Yt;const It=st.x-mt.x,Qt=st.y-mt.y,jt=dt.x-st.x,ce=dt.y-st.y,V=It*It+Qt*Qt,De=It*ce-Qt*jt;if(Math.abs(De)>Number.EPSILON){const re=Math.sqrt(V),Se=Math.sqrt(jt*jt+ce*ce),vt=mt.x-Qt/re,Ae=mt.y+It/re,kt=dt.x-ce/Se,qt=dt.y+jt/Se,U=((kt-vt)*ce-(qt-Ae)*jt)/(It*ce-Qt*jt);At=vt+It*U-st.x,Mt=Ae+Qt*U-st.y;const R=At*At+Mt*Mt;if(R<=2)return new ft(At,Mt);Yt=Math.sqrt(R/2)}else{let re=!1;It>Number.EPSILON?jt>Number.EPSILON&&(re=!0):It<-Number.EPSILON?jt<-Number.EPSILON&&(re=!0):Math.sign(Qt)===Math.sign(ce)&&(re=!0),re?(At=-Qt,Mt=It,Yt=Math.sqrt(V)):(At=It,Mt=Qt,Yt=Math.sqrt(V/2))}return new ft(At/Yt,Mt/Yt)}const G=[];for(let st=0,mt=D.length,dt=mt-1,At=st+1;st<mt;st++,dt++,At++)dt===mt&&(dt=0),At===mt&&(At=0),G[st]=H(D[st],D[dt],D[At]);const X=[];let tt,J=G.concat();for(let st=0,mt=I;st<mt;st++){const dt=P[st];tt=[];for(let At=0,Mt=dt.length,Yt=Mt-1,It=At+1;At<Mt;At++,Yt++,It++)Yt===Mt&&(Yt=0),It===Mt&&(It=0),tt[At]=H(dt[At],dt[Yt],dt[It]);X.push(tt),J=J.concat(tt)}let Tt;if(g===0)Tt=Cs.triangulateShape(D,P);else{const st=[],mt=[];for(let dt=0;dt<g;dt++){const At=dt/g,Mt=f*Math.cos(At*Math.PI/2),Yt=p*Math.sin(At*Math.PI/2)+_;for(let It=0,Qt=D.length;It<Qt;It++){const jt=F(D[It],G[It],Yt);Gt(jt.x,jt.y,-Mt),At===0&&st.push(jt)}for(let It=0,Qt=I;It<Qt;It++){const jt=P[It];tt=X[It];const ce=[];for(let V=0,De=jt.length;V<De;V++){const re=F(jt[V],tt[V],Yt);Gt(re.x,re.y,-Mt),At===0&&ce.push(re)}At===0&&mt.push(ce)}}Tt=Cs.triangulateShape(st,mt)}const q=Tt.length,at=p+_;for(let st=0;st<O;st++){const mt=u?F(w[st],J[st],at):w[st];y?(v.copy(E.normals[0]).multiplyScalar(mt.x),b.copy(E.binormals[0]).multiplyScalar(mt.y),M.copy(S[0]).add(v).add(b),Gt(M.x,M.y,M.z)):Gt(mt.x,mt.y,0)}for(let st=1;st<=h;st++)for(let mt=0;mt<O;mt++){const dt=u?F(w[mt],J[mt],at):w[mt];y?(v.copy(E.normals[st]).multiplyScalar(dt.x),b.copy(E.binormals[st]).multiplyScalar(dt.y),M.copy(S[st]).add(v).add(b),Gt(M.x,M.y,M.z)):Gt(dt.x,dt.y,d/h*st)}for(let st=g-1;st>=0;st--){const mt=st/g,dt=f*Math.cos(mt*Math.PI/2),At=p*Math.sin(mt*Math.PI/2)+_;for(let Mt=0,Yt=D.length;Mt<Yt;Mt++){const It=F(D[Mt],G[Mt],At);Gt(It.x,It.y,d+dt)}for(let Mt=0,Yt=P.length;Mt<Yt;Mt++){const It=P[Mt];tt=X[Mt];for(let Qt=0,jt=It.length;Qt<jt;Qt++){const ce=F(It[Qt],tt[Qt],At);y?Gt(ce.x,ce.y+S[h-1].y,S[h-1].x+dt):Gt(ce.x,ce.y,d+dt)}}}gt(),Ct();function gt(){const st=i.length/3;if(u){let mt=0,dt=O*mt;for(let At=0;At<q;At++){const Mt=Tt[At];ue(Mt[2]+dt,Mt[1]+dt,Mt[0]+dt)}mt=h+g*2,dt=O*mt;for(let At=0;At<q;At++){const Mt=Tt[At];ue(Mt[0]+dt,Mt[1]+dt,Mt[2]+dt)}}else{for(let mt=0;mt<q;mt++){const dt=Tt[mt];ue(dt[2],dt[1],dt[0])}for(let mt=0;mt<q;mt++){const dt=Tt[mt];ue(dt[0]+O*h,dt[1]+O*h,dt[2]+O*h)}}n.addGroup(st,i.length/3-st,0)}function Ct(){const st=i.length/3;let mt=0;ut(D,mt),mt+=D.length;for(let dt=0,At=P.length;dt<At;dt++){const Mt=P[dt];ut(Mt,mt),mt+=Mt.length}n.addGroup(st,i.length/3-st,1)}function ut(st,mt){let dt=st.length;for(;--dt>=0;){const At=dt;let Mt=dt-1;Mt<0&&(Mt=st.length-1);for(let Yt=0,It=h+g*2;Yt<It;Yt++){const Qt=O*Yt,jt=O*(Yt+1),ce=mt+At+Qt,V=mt+Mt+Qt,De=mt+Mt+jt,re=mt+At+jt;Vt(ce,V,De,re)}}}function Gt(st,mt,dt){l.push(st),l.push(mt),l.push(dt)}function ue(st,mt,dt){$t(st),$t(mt),$t(dt);const At=i.length/3,Mt=x.generateTopUV(n,i,At-3,At-2,At-1);se(Mt[0]),se(Mt[1]),se(Mt[2])}function Vt(st,mt,dt,At){$t(st),$t(mt),$t(At),$t(mt),$t(dt),$t(At);const Mt=i.length/3,Yt=x.generateSideWallUV(n,i,Mt-6,Mt-3,Mt-2,Mt-1);se(Yt[0]),se(Yt[1]),se(Yt[3]),se(Yt[1]),se(Yt[2]),se(Yt[3])}function $t(st){i.push(l[st*3+0]),i.push(l[st*3+1]),i.push(l[st*3+2])}function se(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Lp(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new bl[i.type]().fromJSON(i)),new Xl(n,t.options)}}const Pp={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new ft(r,o),new ft(a,l),new ft(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[i*3],f=t[i*3+1],p=t[i*3+2],_=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ft(o,1-l),new ft(c,1-d),new ft(u,1-p),new ft(_,1-m)]:[new ft(a,1-l),new ft(h,1-d),new ft(f,1-p),new ft(g,1-m)]}};function Lp(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ql extends Vo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ql(t.radius,t.detail)}}class Yl extends Vo{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Yl(t.radius,t.detail)}}class an extends Ve{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=t/a,u=e/l,f=[],p=[],_=[],g=[];for(let m=0;m<h;m++){const x=m*u-o;for(let S=0;S<c;S++){const y=S*d-r;p.push(y,-x,0),_.push(0,0,1),g.push(S/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){const S=x+c*m,y=x+c*(m+1),E=x+1+c*(m+1),b=x+1+c*m;f.push(S,y,b),f.push(y,E,b)}this.setIndex(f),this.setAttribute("position",new xe(p,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new an(t.width,t.height,t.widthSegments,t.heightSegments)}}class is extends Ve{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let d=t;const u=(e-t)/i,f=new B,p=new ft;for(let _=0;_<=i;_++){for(let g=0;g<=n;g++){const m=r+g/n*o;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let _=0;_<i;_++){const g=_*(n+1);for(let m=0;m<n;m++){const x=m+g,S=x,y=x+n+1,E=x+n+2,b=x+1;a.push(S,y,b),a.push(y,E,b)}}this.setIndex(a),this.setAttribute("position",new xe(l,3)),this.setAttribute("normal",new xe(c,3)),this.setAttribute("uv",new xe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new is(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ln extends Ve{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],d=new B,u=new B,f=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){const x=[],S=m/n,y=o+S*a,E=t*Math.cos(y),b=Math.sqrt(t*t-E*E);let v=0;m===0&&o===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let M=0;M<=e;M++){const A=M/e,w=i+A*r;d.x=-b*Math.cos(w),d.y=E,d.z=b*Math.sin(w),p.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),g.push(A+v,1-S),x.push(c++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){const S=h[m][x+1],y=h[m][x],E=h[m+1][x],b=h[m+1][x+1];(m!==0||o>0)&&f.push(S,y,b),(m!==n-1||l<Math.PI)&&f.push(y,E,b)}this.setIndex(f),this.setAttribute("position",new xe(p,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ln(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class yi extends Ve{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],h=[],d=[],u=new B,f=new B,p=new B;for(let _=0;_<=n;_++){const g=o+_/n*a;for(let m=0;m<=i;m++){const x=m/i*r;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(m/i),d.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=i;g++){const m=(i+1)*_+g-1,x=(i+1)*(_-1)+g-1,S=(i+1)*(_-1)+g,y=(i+1)*_+g;l.push(m,x,y),l.push(x,S,y)}this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function Bs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];if(qc(i))i.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(qc(i[0])){const r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function un(s){const t={};for(let e=0;e<s.length;e++){const n=Bs(s[e]);for(const i in n)t[i]=n[i]}return t}function qc(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Ip(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Yu(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}const Np={clone:Bs,merge:un};var Dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ii extends as{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dp,this.fragmentShader=Fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=Ip(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(i.value);break;case"v2":this.uniforms[n].value=new ft().fromArray(i.value);break;case"v3":this.uniforms[n].value=new B().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ne().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(i.value);break;case"m4":this.uniforms[n].value=new we().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Up extends ii{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Bn extends as{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yl,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Tl extends Bn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ft(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Jt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Jt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Jt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return le(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Vn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Vn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Op extends as{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class zp extends as{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Zu extends pn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Bp extends Zu{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const wa=new we,Yc=new B,Zc=new B;class Gp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _r,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Yc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yc),Zc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){wa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(wa,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===vr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(wa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ao=new B,lo=new In,Yn=new B;class Ku extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ao,lo,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ao,lo,Yn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ao,lo,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ao,lo,Yn.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}}const Ci=new B,Kc=new ft,$c=new ft;class Gn extends Ku{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=xr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(hr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xr*2*Math.atan(Math.tan(hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,Kc,$c),e.subVectors($c,Kc)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(hr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class $u extends Ku{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Hp extends Gp{constructor(){super(new $u(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Jc extends Zu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Hp}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const bs=-90,ws=1;class Zl extends pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Gn(bs,ws,t,e);i.layers=this.layers,this.add(i);const r=new Gn(bs,ws,t,e);r.layers=this.layers,this.add(r);const o=new Gn(bs,ws,t,e);o.layers=this.layers,this.add(o);const a=new Gn(bs,ws,t,e);a.layers=this.layers,this.add(a);const l=new Gn(bs,ws,t,e);l.layers=this.layers,this.add(l);const c=new Gn(bs,ws,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Vp extends Gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function Qc(s,t,e,n){const i=kp(n);switch(e){case xu:return s*t;case Mu:return s*t/i.components*i.byteLength;case Nl:return s*t/i.components*i.byteLength;case es:return s*t*2/i.components*i.byteLength;case Dl:return s*t*2/i.components*i.byteLength;case _u:return s*t*3/i.components*i.byteLength;case jn:return s*t*4/i.components*i.byteLength;case Fl:return s*t*4/i.components*i.byteLength;case So:case bo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case wo:case Eo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case qa:case Za:return Math.max(s,16)*Math.max(t,8)/4;case Xa:case Ya:return Math.max(s,8)*Math.max(t,8)/2;case Ka:case $a:case Qa:case ja:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ja:case Ro:case tl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case il:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case sl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case rl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ol:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case al:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ll:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case cl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case hl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ul:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case dl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case fl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case pl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ml:case gl:case vl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case xl:case _l:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Co:case Ml:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kp(s){switch(s){case En:case pu:return{byteLength:1,components:1};case gr:case mu:case ni:return{byteLength:2,components:1};case Ll:case Il:return{byteLength:2,components:4};case ei:case Pl:case Pn:return{byteLength:4,components:1};case gu:case vu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Rl}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Rl);function Ju(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Wp(s){const t=new WeakMap;function e(l,c){const h=l.array,d=l.usage,u=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){const d=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,d);else{u.sort(i);let f=0;for(let p=1;p<u.length;p++){const _=u[f],g=u[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,u[f]=g)}u.length=f+1;for(let p=0,_=u.length;p<_;p++){const g=u[p];s.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Xp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qp=`#ifdef USE_ALPHAHASH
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
#endif`,Yp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Qp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jp=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,t0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,e0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,n0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,i0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s0=`#ifdef USE_IRIDESCENCE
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
#endif`,r0=`#ifdef USE_BUMPMAP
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
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,u0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,d0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,f0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,p0=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,m0=`vec3 transformedNormal = objectNormal;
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
#endif`,g0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,v0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,x0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M0="gl_FragColor = linearToOutputTexel( gl_FragColor );",y0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,S0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,b0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,w0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,T0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,A0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,C0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,L0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,I0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,F0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,U0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,O0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,B0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,H0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,V0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,k0=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,W0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,X0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Q0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,j0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tm=`#if defined( USE_POINTS_UV )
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
#endif`,em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`#ifdef USE_MORPHTARGETS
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
#endif`,am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,cm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fm=`#ifdef USE_NORMALMAP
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
#endif`,pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_m=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Em=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Rm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Cm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Pm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lm=`#ifdef USE_SKINNING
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
#endif`,Im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nm=`#ifdef USE_SKINNING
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
#endif`,Dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Om=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zm=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Bm=`#ifdef USE_TRANSMISSION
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,km=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Wm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xm=`uniform sampler2D t2D;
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ym=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$m=`#include <common>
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
}`,Jm=`#if DEPTH_PACKING == 3200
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
}`,Qm=`#define DISTANCE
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
}`,jm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`uniform float scale;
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
}`,ig=`uniform vec3 diffuse;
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
}`,sg=`#include <common>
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
}`,rg=`uniform vec3 diffuse;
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
}`,og=`#define LAMBERT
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
}`,ag=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,lg=`#define MATCAP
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
}`,cg=`#define MATCAP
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
}`,hg=`#define NORMAL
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
}`,ug=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,dg=`#define PHONG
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
}`,fg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,pg=`#define STANDARD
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
}`,mg=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,gg=`#define TOON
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
}`,vg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,xg=`uniform float size;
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
}`,_g=`uniform vec3 diffuse;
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
}`,Mg=`#include <common>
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
}`,yg=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Sg=`uniform float rotation;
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
}`,bg=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:Xp,alphahash_pars_fragment:qp,alphamap_fragment:Yp,alphamap_pars_fragment:Zp,alphatest_fragment:Kp,alphatest_pars_fragment:$p,aomap_fragment:Jp,aomap_pars_fragment:Qp,batching_pars_vertex:jp,batching_vertex:t0,begin_vertex:e0,beginnormal_vertex:n0,bsdfs:i0,iridescence_fragment:s0,bumpmap_pars_fragment:r0,clipping_planes_fragment:o0,clipping_planes_pars_fragment:a0,clipping_planes_pars_vertex:l0,clipping_planes_vertex:c0,color_fragment:h0,color_pars_fragment:u0,color_pars_vertex:d0,color_vertex:f0,common:p0,defaultnormal_vertex:m0,displacementmap_pars_vertex:g0,displacementmap_vertex:v0,emissivemap_fragment:x0,emissivemap_pars_fragment:_0,colorspace_fragment:M0,colorspace_pars_fragment:y0,envmap_fragment:S0,envmap_common_pars_fragment:b0,envmap_pars_fragment:w0,envmap_pars_vertex:E0,envmap_physical_pars_fragment:U0,envmap_vertex:T0,fog_vertex:A0,fog_pars_vertex:R0,fog_fragment:C0,fog_pars_fragment:P0,gradientmap_pars_fragment:L0,lightmap_pars_fragment:I0,lights_lambert_fragment:N0,lights_lambert_pars_fragment:D0,lights_pars_begin:F0,lights_toon_fragment:O0,lights_toon_pars_fragment:z0,lights_phong_fragment:B0,lights_phong_pars_fragment:G0,lights_physical_fragment:H0,lights_physical_pars_fragment:V0,lights_fragment_begin:k0,lights_fragment_maps:W0,lights_fragment_end:X0,lightprobes_pars_fragment:q0,logdepthbuf_fragment:Y0,logdepthbuf_pars_fragment:Z0,logdepthbuf_pars_vertex:K0,logdepthbuf_vertex:$0,map_fragment:J0,map_pars_fragment:Q0,map_particle_fragment:j0,map_particle_pars_fragment:tm,metalnessmap_fragment:em,metalnessmap_pars_fragment:nm,morphinstance_vertex:im,morphcolor_vertex:sm,morphnormal_vertex:rm,morphtarget_pars_vertex:om,morphtarget_vertex:am,normal_fragment_begin:lm,normal_fragment_maps:cm,normal_pars_fragment:hm,normal_pars_vertex:um,normal_vertex:dm,normalmap_pars_fragment:fm,clearcoat_normal_fragment_begin:pm,clearcoat_normal_fragment_maps:mm,clearcoat_pars_fragment:gm,iridescence_pars_fragment:vm,opaque_fragment:xm,packing:_m,premultiplied_alpha_fragment:Mm,project_vertex:ym,dithering_fragment:Sm,dithering_pars_fragment:bm,roughnessmap_fragment:wm,roughnessmap_pars_fragment:Em,shadowmap_pars_fragment:Tm,shadowmap_pars_vertex:Am,shadowmap_vertex:Rm,shadowmask_pars_fragment:Cm,skinbase_vertex:Pm,skinning_pars_vertex:Lm,skinning_vertex:Im,skinnormal_vertex:Nm,specularmap_fragment:Dm,specularmap_pars_fragment:Fm,tonemapping_fragment:Um,tonemapping_pars_fragment:Om,transmission_fragment:zm,transmission_pars_fragment:Bm,uv_pars_fragment:Gm,uv_pars_vertex:Hm,uv_vertex:Vm,worldpos_vertex:km,background_vert:Wm,background_frag:Xm,backgroundCube_vert:qm,backgroundCube_frag:Ym,cube_vert:Zm,cube_frag:Km,depth_vert:$m,depth_frag:Jm,distance_vert:Qm,distance_frag:jm,equirect_vert:tg,equirect_frag:eg,linedashed_vert:ng,linedashed_frag:ig,meshbasic_vert:sg,meshbasic_frag:rg,meshlambert_vert:og,meshlambert_frag:ag,meshmatcap_vert:lg,meshmatcap_frag:cg,meshnormal_vert:hg,meshnormal_frag:ug,meshphong_vert:dg,meshphong_frag:fg,meshphysical_vert:pg,meshphysical_frag:mg,meshtoon_vert:gg,meshtoon_frag:vg,points_vert:xg,points_frag:_g,shadow_vert:Mg,shadow_frag:yg,sprite_vert:Sg,sprite_frag:bg};class Kl extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Fu(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ge(5,5,5),r=new ii({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:Ls});r.uniforms.tEquirect.value=e;const o=new me(i,r),a=e.minFilter;return e.minFilter===Ds&&(e.minFilter=xn),new Zl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class Qu{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Zl(1,10,null),this._boxMesh=new me(new Ge(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Oi||t.mapping===ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=th(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=th(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Uo(s,t,e){return new Kl(s,{minFilter:Ds,generateMipmaps:t,type:ni,colorSpace:Po,depthBuffer:e})}function Hs(s,t,e){return new ii({name:s,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:fn,blending:Ls,depthTest:!1,depthWrite:!1})}function jc(s){return Hs(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function th(s){return Hs(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const wg=256,eh=256,Eg=512;class Tg{constructor(t){this._cubeMapGenerator=new Qu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(Do(6/r),16),wg),a=Math.min(2*o,eh),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Uo(o,!1,!1),n.texture.minFilter=xn);const d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ag());const u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,i=t.mapping===Oi||t.mapping===ts?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Do(i),eh),Eg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Uo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function Ag(){return Hs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const Rt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Qn={basic:{uniforms:un([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:un([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:un([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:un([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:un([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:un([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:un([Rt.points,Rt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:un([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:un([Rt.common,Rt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:un([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:un([Rt.sprite,Rt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:un([Rt.common,Rt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:un([Rt.lights,Rt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Qn.physical={uniforms:un([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};const co={r:0,b:0,g:0},Rg=new we,ju=new ee;ju.set(-1,0,0,0,1,0,0,0,1);function Cg(s,t,e,n,i,r){const o=new Jt(0);let a=i===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function _(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){const v=b.mapping;(v===Oi||v===ts||v===Mo||v===yo)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(E):b=t.get(b)}return b}function g(E){const b=E.background;let v=f.get(E);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(E,v));const M=E.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==M){const A=b.image;if(!(A&&(b.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new Tg(s)),v.renderTarget=p.fromTexture(b,M,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=M}return v.renderTarget.texture}function m(E){let b=!1;const v=_(E);v===null?S(o,a):v&&v.isColor&&(S(v,1),b=!0);const M=s.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(E,b){const v=_(b);v&&v.isCubeTexture?(c===void 0&&(c=new me(new Ge(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:Bs(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ju),c.material.toneMapped=pe.getTransfer(v.colorSpace)!==Ee,(h!==v||d!==v.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=s.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new me(new an(2,2),new ii({name:"BackgroundMaterial",uniforms:Bs(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=pe.getTransfer(v.colorSpace)!==Ee,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=s.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function S(E,b){E.getRGB(co,Yu(s)),e.buffers.color.setClear(co.r,co.g,co.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(E,b=1){o.set(E),a=b,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,S(o,a)},render:m,addToRenderList:x,dispose:y}}function Pg(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,o=!1;function a(P,N,T,I,D){let F=!1;const O=d(P,I,T,N);r!==O&&(r=O,c(r.object)),F=f(P,I,T,D),F&&p(P,I,T,D),D!==null&&t.update(D,s.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,y(P,N,T,I),D!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return s.createVertexArray()}function c(P){return s.bindVertexArray(P)}function h(P){return s.deleteVertexArray(P)}function d(P,N,T,I){const D=I.wireframe===!0;let F=n[N.id];F===void 0&&(F={},n[N.id]=F);const O=P.isInstancedMesh===!0?P.id:0;let H=F[O];H===void 0&&(H={},F[O]=H);let G=H[T.id];G===void 0&&(G={},H[T.id]=G);let X=G[D];return X===void 0&&(X=u(l()),G[D]=X),X}function u(P){const N=[],T=[],I=[];for(let D=0;D<e;D++)N[D]=0,T[D]=0,I[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:T,attributeDivisors:I,object:P,attributes:{},index:null}}function f(P,N,T,I){const D=r.attributes,F=N.attributes;let O=0;const H=T.getAttributes();for(const G in H)if(H[G].location>=0){const tt=D[G];let J=F[G];if(J===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(J=P.instanceColor)),tt===void 0||tt.attribute!==J||J&&tt.data!==J.data)return!0;O++}return r.attributesNum!==O||r.index!==I}function p(P,N,T,I){const D={},F=N.attributes;let O=0;const H=T.getAttributes();for(const G in H)if(H[G].location>=0){let tt=F[G];tt===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(tt=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(tt=P.instanceColor));const J={};J.attribute=tt,tt&&tt.data&&(J.data=tt.data),D[G]=J,O++}r.attributes=D,r.attributesNum=O,r.index=I}function _(){const P=r.newAttributes;for(let N=0,T=P.length;N<T;N++)P[N]=0}function g(P){m(P,0)}function m(P,N){const T=r.newAttributes,I=r.enabledAttributes,D=r.attributeDivisors;T[P]=1,I[P]===0&&(s.enableVertexAttribArray(P),I[P]=1),D[P]!==N&&(s.vertexAttribDivisor(P,N),D[P]=N)}function x(){const P=r.newAttributes,N=r.enabledAttributes;for(let T=0,I=N.length;T<I;T++)N[T]!==P[T]&&(s.disableVertexAttribArray(T),N[T]=0)}function S(P,N,T,I,D,F,O){O===!0?s.vertexAttribIPointer(P,N,T,D,F):s.vertexAttribPointer(P,N,T,I,D,F)}function y(P,N,T,I){_();const D=I.attributes,F=T.getAttributes(),O=N.defaultAttributeValues;for(const H in F){const G=F[H];if(G.location>=0){let X=D[H];if(X===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(X=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(X=P.instanceColor)),X!==void 0){const tt=X.normalized,J=X.itemSize,Tt=t.get(X);if(Tt===void 0)continue;const q=Tt.buffer,at=Tt.type,gt=Tt.bytesPerElement,Ct=at===s.INT||at===s.UNSIGNED_INT||X.gpuType===Pl;if(X.isInterleavedBufferAttribute){const ut=X.data,Gt=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,ue=X.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let Vt=0;Vt<G.locationSize;Vt++)m(G.location+Vt,ut.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Vt=0;Vt<G.locationSize;Vt++)g(G.location+Vt);s.bindBuffer(s.ARRAY_BUFFER,q);for(let Vt=0;Vt<G.locationSize;Vt++)S(G.location+Vt,J/G.locationSize,at,tt,Gt*gt,(ue+J/G.locationSize*Vt)*gt,Ct)}else{if(X.isInstancedBufferAttribute){for(let ut=0;ut<G.locationSize;ut++)m(G.location+ut,X.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ut=0;ut<G.locationSize;ut++)g(G.location+ut);s.bindBuffer(s.ARRAY_BUFFER,q);for(let ut=0;ut<G.locationSize;ut++)S(G.location+ut,J/G.locationSize,at,tt,J*gt,J/G.locationSize*ut*gt,Ct)}}else if(O!==void 0){const tt=O[H];if(tt!==void 0)switch(tt.length){case 2:s.vertexAttrib2fv(G.location,tt);break;case 3:s.vertexAttrib3fv(G.location,tt);break;case 4:s.vertexAttrib4fv(G.location,tt);break;default:s.vertexAttrib1fv(G.location,tt)}}}}x()}function E(){A();for(const P in n){const N=n[P];for(const T in N){const I=N[T];for(const D in I){const F=I[D];for(const O in F)h(F[O].object),delete F[O];delete I[D]}}delete n[P]}}function b(P){if(n[P.id]===void 0)return;const N=n[P.id];for(const T in N){const I=N[T];for(const D in I){const F=I[D];for(const O in F)h(F[O].object),delete F[O];delete I[D]}}delete n[P.id]}function v(P){for(const N in n){const T=n[N];for(const I in T){const D=T[I];if(D[P.id]===void 0)continue;const F=D[P.id];for(const O in F)h(F[O].object),delete F[O];delete D[P.id]}}}function M(P){for(const N in n){const T=n[N],I=P.isInstancedMesh===!0?P.id:0,D=T[I];if(D!==void 0){for(const F in D){const O=D[F];for(const H in O)h(O[H].object),delete O[H];delete D[F]}delete T[I],Object.keys(T).length===0&&delete n[N]}}}function A(){w(),o=!0,r!==i&&(r=i,c(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function Lg(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ig(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const v=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(v){return!(v!==jn&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){const M=v===ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==En&&v!==Pn&&!M&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:y,maxSamples:E,samples:b}}function Ng(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new Ni,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const p=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,m=s.get(d);if(!i||p===null||p.length===0||r&&!g)r?h(null):c();else{const x=r?0:n,S=x*4;let y=m.clippingState||null;l.value=y,y=h(p,u,S,f);for(let E=0;E!==S;++E)y[E]=e[E];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){const _=d!==null?d.length:0;let g=null;if(_!==0){if(g=l.value,p!==!0||g===null){const m=f+_*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,y=f;S!==_;++S,y+=4)o.copy(d[S]).applyMatrix4(x,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}const nh=256,Dg=3,Fg=20,td=256,ed=16,Ug=3,Og=new B,zg=new Jt;class wr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Qu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=Og}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(zg));const g=new Zl(n,i,h);return g.position.copy(a),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(nh,Do(t))}_fromTexture(t,e){t.mapping===Oi||t.mapping===ts?this._setSize(t.image.length===0?nh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Uo(t,!1,!1),n=Math.log2(t)-Dg;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Uo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Bg(),this._integrationMaterial=Gg());const e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ed);for(let o=0;o<=n;o++){const a=wr.lodToRoughness(o,n);if(o>n-Ug)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{const l=a>0?Math.log2(e)+.5*Math.log2(6/(td*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Hg());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}}function Bg(){return Hs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${td}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Gg(){return Hs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ed}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Hg(){return Hs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Fg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Vg(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===Mo||f===yo)if(t.has(u)){const p=t.get(u).texture;return a(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const _=new Kl(p.height);return _.fromEquirectangularTexture(s,u),t.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,p=f===Mo||f===yo,_=f===Oi||f===ts;if(p||_){let g=e.get(u);const m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new wr(s)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{const x=u.image;return p&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new wr(s)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,f){return f===Mo?u.mapping=Oi:f===yo&&(u.mapping=ts),u}function l(u){let f=0;const p=6;for(let _=0;_<p;_++)u[_]!==void 0&&f++;return f===p}function c(u){const f=u.target;f.removeEventListener("dispose",c);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function kg(s){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Vn("WebGLRenderer: "+n+" extension not supported."),i}}}function Wg(s,t,e,n){const i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);const _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return i[_.id]!==void 0||(_.addEventListener("dispose",a),i[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(p){const _=p.attributes;for(const g in _)t.update(_[g],s.ARRAY_BUFFER)}function d(p){const _=p.index,g=p.attributes.position;let m=0;if(g===void 0)return;const x=_!==null?_.count:g.count-1,S=g.count>=65535?Lu:Pu,y=new S(Math.ceil(x/3)*6,1),E=y.array;if(_!==null){const v=_.array;m=_.version;for(let M=0,A=0;M<x;M+=3){const w=v[M+0],P=v[M+1],N=v[M+2];E[A++]=w,E[A++]=P,E[A++]=P,E[A++]=N,E[A++]=N,E[A++]=w}}else{m=g.version;for(let v=0,M=0;v<x;v+=3){const A=v+0,w=v+1,P=v+2;E[M++]=A,E[M++]=w,E[M++]=w,E[M++]=P,E[M++]=P,E[M++]=A}}y.version=m;const b=r.get(p);b&&t.remove(b),r.set(p,y)}function u(p){const _=r.get(p);if(_){const g=p.index;g!==null&&_.version<g.version&&d(p)}else d(p);return r.get(p)}function f(){for(const p in i){const _=i[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Xg(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){s.drawElements(n,u,r,d*o),e.update(u,n,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(n,u,r,d*o,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let _=0;for(let g=0;g<f;g++)_+=u[g];e.update(_,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function qg(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:ve("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Yg(s,t,e){const n=new WeakMap,i=new Ne;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let w=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",w)};var f=w;u!==void 0&&u.texture.dispose();const p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let y=0;p===!0&&(y=1),_===!0&&(y=2),g===!0&&(y=3);let E=a.attributes.position.count*y,b=1;E>t.maxTextureSize&&(b=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const v=new Float32Array(E*b*4*d),M=new Tu(v,E,b,d);M.type=Pn,M.needsUpdate=!0;const A=y*4;for(let P=0;P<d;P++){const N=m[P],T=x[P],I=S[P],D=E*b*4*P;for(let F=0;F<N.count;F++){const O=F*A;p===!0&&(i.fromBufferAttribute(N,F),v[D+O+0]=i.x,v[D+O+1]=i.y,v[D+O+2]=i.z,v[D+O+3]=0),_===!0&&(i.fromBufferAttribute(T,F),v[D+O+4]=i.x,v[D+O+5]=i.y,v[D+O+6]=i.z,v[D+O+7]=0),g===!0&&(i.fromBufferAttribute(I,F),v[D+O+8]=i.x,v[D+O+9]=i.y,v[D+O+10]=i.z,v[D+O+11]=I.itemSize===4?i.w:1)}}u={count:d,texture:M,size:new ft(E,b)},n.set(a,u),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const _=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Zg(s,t,e,n,i){let r=new WeakMap;function o(c){const h=i.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}const Kg={[au]:"LINEAR_TONE_MAPPING",[lu]:"REINHARD_TONE_MAPPING",[cu]:"CINEON_TONE_MAPPING",[Cl]:"ACES_FILMIC_TONE_MAPPING",[uu]:"AGX_TONE_MAPPING",[du]:"NEUTRAL_TONE_MAPPING",[hu]:"CUSTOM_TONE_MAPPING"};function $g(s,t,e,n,i,r){const o=new ti(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const h=new Ve;h.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xe([0,2,0,0,2,0],2));const d=new Up({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new me(h,d),f=new $u(-1,1,1,-1,0,1);let p=null,_=null,g=!1,m,x=null,S=[],y=!1,E=performance.now();this.setSize=function(b,v){o.setSize(b,v),a!==null&&a.setSize(b,v),l!==null&&l.setSize(b,v);for(let M=0;M<S.length;M++){const A=S[M];A.setSize&&A.setSize(b,v)}},this.setEffects=function(b){S=b,y=S.length>0&&S[0].isRenderPass===!0;const v=o.width,M=o.height;S.length>0&&a===null&&(a=new ti(v,M,{type:ni,depthBuffer:!1,stencilBuffer:!1}),l=new ti(v,M,{type:ni,depthBuffer:!1,stencilBuffer:!1}));const A=i===!0&&S.some(w=>w.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new Us(v,M),r===!0&&(c.format=mi,c.type=Fs)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let w=0;w<S.length;w++){const P=S[w];P.setSize&&P.setSize(v,M),A&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(b,v){if(g||b.toneMapping===_i&&S.length===0)return!1;if(x=v,v!==null){const M=v.width,A=v.height;(o.width!==M||o.height!==A)&&this.setSize(M,A)}return y===!1&&b.setRenderTarget(o),m=b.toneMapping,b.toneMapping=_i,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=m,g=!0;const v=performance.now(),M=(v-E)/1e3;E=v;let A=o,w=a;for(let P=0;P<S.length;P++){const N=S[P];N.enabled!==!1&&(N.render(b,w,A,M),N.needsSwap!==!1&&(A=w,w=w===a?l:a))}if(p!==b.outputColorSpace||_!==b.toneMapping){p=b.outputColorSpace,_=b.toneMapping,d.defines={},pe.getTransfer(p)===Ee&&(d.defines.SRGB_TRANSFER="");const P=Kg[_];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=A.texture,b.setRenderTarget(x),b.render(u,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}const nd=new ln,id=new Us(1,1),sd=new Uu(1),rd=new Tu,od=new Lf,ad=new Fu,ih=[],sh=[],rh=new Float32Array(16),oh=new Float32Array(9),ah=new Float32Array(4);function Vs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=ih[i];if(r===void 0&&(r=new Float32Array(i),ih[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ze(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ke(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ko(s,t){let e=sh[t];e===void 0&&(e=new Int32Array(t),sh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Jg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Qg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;s.uniform2fv(this.addr,t),Ke(e,t)}}function jg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;s.uniform3fv(this.addr,t),Ke(e,t)}}function tv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;s.uniform4fv(this.addr,t),Ke(e,t)}}function ev(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,n))return;ah.set(n),s.uniformMatrix2fv(this.addr,!1,ah),Ke(e,n)}}function nv(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,n))return;oh.set(n),s.uniformMatrix3fv(this.addr,!1,oh),Ke(e,n)}}function iv(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,n))return;rh.set(n),s.uniformMatrix4fv(this.addr,!1,rh),Ke(e,n)}}function sv(s,t){const e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function rv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;s.uniform2iv(this.addr,t),Ke(e,t)}}function ov(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;s.uniform3iv(this.addr,t),Ke(e,t)}}function av(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;s.uniform4iv(this.addr,t),Ke(e,t)}}function lv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function cv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;s.uniform2uiv(this.addr,t),Ke(e,t)}}function hv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;s.uniform3uiv(this.addr,t),Ke(e,t)}}function uv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;s.uniform4uiv(this.addr,t),Ke(e,t)}}function Wo(s){return s.version===0&&(s.compareFunction=bu,s.needsUpdate=!0),s}function dv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Wo(id):r=nd,e.setTexture2D(t||r,i)}function fv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||od,i)}function pv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Wo(sd):r=ad,e.setTextureCube(t||r,i)}function mv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||rd,i)}function gv(s){switch(s){case 5126:return Jg;case 35664:return Qg;case 35665:return jg;case 35666:return tv;case 35674:return ev;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return ov;case 35669:case 35673:return av;case 5125:return lv;case 36294:return cv;case 36295:return hv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}function vv(s,t){s.uniform1fv(this.addr,t)}function xv(s,t){const e=Vs(t,this.size,2);s.uniform2fv(this.addr,e)}function _v(s,t){const e=Vs(t,this.size,3);s.uniform3fv(this.addr,e)}function Mv(s,t){const e=Vs(t,this.size,4);s.uniform4fv(this.addr,e)}function yv(s,t){const e=Vs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Sv(s,t){const e=Vs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function bv(s,t){const e=Vs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function wv(s,t){s.uniform1iv(this.addr,t)}function Ev(s,t){s.uniform2iv(this.addr,t)}function Tv(s,t){s.uniform3iv(this.addr,t)}function Av(s,t){s.uniform4iv(this.addr,t)}function Rv(s,t){s.uniform1uiv(this.addr,t)}function Cv(s,t){s.uniform2uiv(this.addr,t)}function Pv(s,t){s.uniform3uiv(this.addr,t)}function Lv(s,t){s.uniform4uiv(this.addr,t)}function Iv(s,t,e){const n=this.cache,i=t.length,r=ko(e,i);Ze(n,r)||(s.uniform1iv(this.addr,r),Ke(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Wo(id):o=nd;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function Nv(s,t,e){const n=this.cache,i=t.length,r=ko(e,i);Ze(n,r)||(s.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||od,r[o])}function Dv(s,t,e){const n=this.cache,i=t.length,r=ko(e,i);Ze(n,r)||(s.uniform1iv(this.addr,r),Ke(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Wo(sd):o=ad;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function Fv(s,t,e){const n=this.cache,i=t.length,r=ko(e,i);Ze(n,r)||(s.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||rd,r[o])}function Uv(s){switch(s){case 5126:return vv;case 35664:return xv;case 35665:return _v;case 35666:return Mv;case 35674:return yv;case 35675:return Sv;case 35676:return bv;case 5124:case 35670:return wv;case 35667:case 35671:return Ev;case 35668:case 35672:return Tv;case 35669:case 35673:return Av;case 5125:return Rv;case 36294:return Cv;case 36295:return Pv;case 36296:return Lv;case 35678:case 36198:case 36298:case 36306:case 35682:return Iv;case 35679:case 36299:case 36307:return Nv;case 35680:case 36300:case 36308:case 36293:return Dv;case 36289:case 36303:case 36311:case 36292:return Fv}}class Ov{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gv(e.type)}}class zv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Uv(e.type)}}class Bv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const Ea=/(\w+)(\])?(\[|\.)?/g;function lh(s,t){s.seq.push(t),s.map[t.id]=t}function Gv(s,t,e){const n=s.name,i=n.length;for(Ea.lastIndex=0;;){const r=Ea.exec(n),o=Ea.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){lh(e,c===void 0?new Ov(a,s,t):new zv(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new Bv(a),lh(e,d)),e=d}}}class To{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Gv(a,l,this)}const i=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function ch(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Hv=37297;let Vv=0;function kv(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const hh=new ee;function Wv(s){pe._getMatrix(hh,pe.workingColorSpace,s);const t=`mat3( ${hh.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(s)){case Lo:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function uh(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+kv(s.getShaderSource(t),a)}else return r}function Xv(s,t){const e=Wv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const qv={[au]:"Linear",[lu]:"Reinhard",[cu]:"Cineon",[Cl]:"ACESFilmic",[uu]:"AgX",[du]:"Neutral",[hu]:"Custom"};function Yv(s,t){const e=qv[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ho=new B;function Zv(){pe.getLuminanceCoefficients(ho);const s=ho.x.toFixed(4),t=ho.y.toFixed(4),e=ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lr).join(`
`)}function $v(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Jv(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function lr(s){return s!==""}function dh(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function fh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Qv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Al(s){return s.replace(Qv,jv)}function jv(s,t){const e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Al(e)}const tx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ph(s){return s.replace(tx,ex)}function ex(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function mh(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}const nx={[cr]:"SHADOWMAP_TYPE_PCF",[or]:"SHADOWMAP_TYPE_VSM"};function ix(s){return nx[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const sx={[ts]:"ENVMAP_MODE_REFRACTION"};function rx(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":sx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ox={[ou]:"ENVMAP_BLENDING_MULTIPLY",[Zd]:"ENVMAP_BLENDING_MIX",[Kd]:"ENVMAP_BLENDING_ADD"};function ax(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":ox[s.combine]||"ENVMAP_BLENDING_NONE"}function lx(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=ix(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=rx(e),d=ax(e),u=Kv(e),f=$v(r),p=i.createProgram();let _,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(lr).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(lr).join(`
`),g.length>0&&(g+=`
`)):(_=[mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lr).join(`
`),g=[mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?ae.tonemapping_pars_fragment:"",e.toneMapping!==_i?Yv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,Xv("linearToOutputTexel",e.outputColorSpace),Zv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lr).join(`
`)),o=Al(o),o=dh(o,e),o=fh(o,e),a=Al(a),a=dh(a,e),a=fh(a,e),o=ph(o),a=ph(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const x=m+_+o,S=m+g+a,y=ch(i,i.VERTEX_SHADER,x),E=ch(i,i.FRAGMENT_SHADER,S);i.attachShader(p,y),i.attachShader(p,E),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function b(w){if(s.debug.checkShaderErrors){const P=i.getProgramInfoLog(p)||"",N=i.getShaderInfoLog(y)||"",T=i.getShaderInfoLog(E)||"",I=P.trim(),D=N.trim(),F=T.trim();let O=!0,H=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,y,E);else{const G=uh(i,y,"vertex"),X=uh(i,E,"fragment");ve("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+I+`
`+G+`
`+X)}else I!==""?Kt("WebGLProgram: Program Info Log:",I):(D===""||F==="")&&(H=!1);H&&(w.diagnostics={runnable:O,programLog:I,vertexShader:{log:D,prefix:_},fragmentShader:{log:F,prefix:g}})}i.deleteShader(y),i.deleteShader(E),v=new To(i,p),M=Jv(i,p)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(p,Hv)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=E,this}let cx=0;class hx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new ux(t),e.set(t,n)),n}}class ux{constructor(t){this.id=cx++,this.code=t,this.usedTimes=0}}function dx(s){return s===es||s===Ro||s===Co}function fx(s,t,e,n,i,r){const o=new Au,a=new hx,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,M,A,w,P,N){const T=w.fog,I=P.geometry,D=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?w.environment:null,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,O=t.get(v.envMap||D,F),H=u[v.type];let G=n.precision;v.precision!==null&&(G=n.getMaxPrecision(v.precision),G!==v.precision&&Kt("WebGLProgram.getParameters:",v.precision,"not supported, using",G,"instead."));const X=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,tt=X!==void 0?X.length:0;let J=0;I.morphAttributes.position!==void 0&&(J=1),I.morphAttributes.normal!==void 0&&(J=2),I.morphAttributes.color!==void 0&&(J=3);let Tt,q,at,gt;if(H){const bt=Qn[H];Tt=bt.vertexShader,q=bt.fragmentShader}else{Tt=v.vertexShader,q=v.fragmentShader;const bt=a.getVertexShaderStage(v),ie=a.getFragmentShaderStage(v);a.update(v,bt,ie),at=bt.id,gt=ie.id}const Ct=s.getRenderTarget(),ut=s.state.buffers.depth.getReversed(),Gt=P.isInstancedMesh===!0,ue=P.isBatchedMesh===!0,Vt=!!v.map,$t=!!v.matcap,se=!!O,st=se&&O.isPMREMTexture===!0,mt=!!v.aoMap,dt=!!v.lightMap,At=!!v.bumpMap&&v.wireframe===!1,Mt=!!v.normalMap,Yt=!!v.displacementMap,It=!!v.emissiveMap,Qt=!!v.metalnessMap,jt=!!v.roughnessMap,ce=v.anisotropy>0,V=v.clearcoat>0,De=v.diffuseRoughness>0,re=v.dispersion>0,Se=v.retroreflectivity>0,vt=v.iridescence>0,Ae=v.sheen>0,kt=v.transmission>0,qt=ce&&!!v.anisotropyMap,U=V&&!!v.clearcoatMap,R=V&&!!v.clearcoatNormalMap,W=V&&!!v.clearcoatRoughnessMap,ot=De&&!!v.diffuseRoughnessMap,it=vt&&!!v.iridescenceMap,lt=vt&&!!v.iridescenceThicknessMap,St=Ae&&!!v.sheenColorMap,nt=Ae&&!!v.sheenRoughnessMap,j=!!v.specularMap,ht=!!v.specularColorMap,Nt=!!v.specularIntensityMap,z=kt&&!!v.transmissionMap,et=kt&&!!v.thicknessMap,$=!!v.gradientMap,pt=!!v.alphaMap,xt=v.alphaTest>0,yt=!!v.alphaHash,Xt=!!v.extensions;let ct=_i;v.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(ct=s.toneMapping);const te=st?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Bt={shaderID:H,shaderType:v.type,shaderName:v.name,vertexShader:Tt,fragmentShader:q,defines:v.defines,customVertexShaderID:at,customFragmentShaderID:gt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:G,batching:ue,batchingColor:ue&&P._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&P.instanceColor!==null,instancingMorph:Gt&&P.morphTexture!==null,outputColorSpace:Ct===null?s.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Vt,matcap:$t,envMap:se,envMapMode:se&&O.mapping,envMapPMREM:st,envMapMaxLod:st?te.length-1:null,envMapSize:st?te[0].width:null,aoMap:mt,lightMap:dt,bumpMap:At,normalMap:Mt,displacementMap:Yt,emissiveMap:It,normalMapObjectSpace:Mt&&v.normalMapType===Qd,normalMapTangentSpace:Mt&&v.normalMapType===yl,packedNormalMap:Mt&&v.normalMapType===yl&&dx(v.normalMap.format),metalnessMap:Qt,roughnessMap:jt,anisotropy:ce,anisotropyMap:qt,clearcoat:V,clearcoatMap:U,clearcoatNormalMap:R,clearcoatRoughnessMap:W,diffuseRoughness:De,diffuseRoughnessMap:ot,dispersion:re,retroreflection:Se,iridescence:vt,iridescenceMap:it,iridescenceThicknessMap:lt,sheen:Ae,sheenColorMap:St,sheenRoughnessMap:nt,specularMap:j,specularColorMap:ht,specularIntensityMap:Nt,transmission:kt,transmissionMap:z,thicknessMap:et,gradientMap:$,opaque:v.transparent===!1&&v.blending===Is&&v.alphaToCoverage===!1,alphaMap:pt,alphaTest:xt,alphaHash:yt,combine:v.combine,mapUv:Vt&&f(v.map.channel),aoMapUv:mt&&f(v.aoMap.channel),lightMapUv:dt&&f(v.lightMap.channel),bumpMapUv:At&&f(v.bumpMap.channel),normalMapUv:Mt&&f(v.normalMap.channel),displacementMapUv:Yt&&f(v.displacementMap.channel),emissiveMapUv:It&&f(v.emissiveMap.channel),metalnessMapUv:Qt&&f(v.metalnessMap.channel),roughnessMapUv:jt&&f(v.roughnessMap.channel),anisotropyMapUv:qt&&f(v.anisotropyMap.channel),clearcoatMapUv:U&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:R&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:it&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:St&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:nt&&f(v.sheenRoughnessMap.channel),specularMapUv:j&&f(v.specularMap.channel),specularColorMapUv:ht&&f(v.specularColorMap.channel),specularIntensityMapUv:Nt&&f(v.specularIntensityMap.channel),transmissionMapUv:z&&f(v.transmissionMap.channel),thicknessMapUv:et&&f(v.thicknessMap.channel),alphaMapUv:pt&&f(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Mt||ce),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!I.attributes.uv&&(Vt||pt),fog:!!T,useFog:v.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&Mt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ut,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:J,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:ct,decodeVideoTexture:Vt&&v.map.isVideoTexture===!0&&pe.getTransfer(v.map.colorSpace)===Ee,decodeVideoTextureEmissive:It&&v.emissiveMap.isVideoTexture===!0&&pe.getTransfer(v.emissiveMap.colorSpace)===Ee,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===tn,flipSided:v.side===fn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Xt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&v.extensions.multiDraw===!0||ue)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function _(v){const M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(const A in v.defines)M.push(A),M.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(g(M,v),m(M,v)),M.push(v.customProgramCacheKey),M.join()}function g(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function m(v,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function x(v){const M=u[v.type];let A;if(M){const w=Qn[M];A=Np.clone(w.uniforms)}else A=v.uniforms;return A}function S(v,M){let A=h.get(M);return A!==void 0?++A.usedTimes:(A=new lx(s,M,v,i),c.push(A),h.set(M,A)),A}function y(v){if(--v.usedTimes===0){const M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function E(v){a.remove(v)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:x,acquireProgram:S,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:b}}function px(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function mx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function gh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function vh(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,_,g,m){let x=s[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:m},s[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=p,x.materialVariant=o(u),x.groupOrder=_,x.renderOrder=u.renderOrder,x.z=g,x.group=m),t++,x}function l(u,f,p,_,g,m,x){x.reversedDepth===!0&&(g=-g);const S=a(u,f,p,_,g,m);p.transmission>0?n.push(S):p.transparent===!0?i.push(S):e.push(S)}function c(u,f,p,_,g,m){const x=a(u,f,p,_,g,m);p.transmission>0?n.unshift(x):p.transparent===!0?i.unshift(x):e.unshift(x)}function h(u,f){e.length>1&&e.sort(u||mx),n.length>1&&n.sort(f||gh),i.length>1&&i.sort(f||gh)}function d(){for(let u=t,f=s.length;u<f;u++){const p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function gx(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new vh,s.set(n,[o])):i>=r.length?(o=new vh,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function vx(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Jt};break;case"SpotLight":e={position:new B,direction:new B,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new B,halfWidth:new B,halfHeight:new B};break}return s[t.id]=e,e}}}function xx(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let _x=0;function Mx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function yx(s){const t=new vx,e=xx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,r=new we,o=new we;function a(c){let h=0,d=0,u=0,f=0,p=0,_=0,g=0,m=0,x=0,S=0,y=0,E=0,b=0,v=0,M=0,A=0;c.sort(Mx);for(let P=0,N=c.length;P<N;P++){const T=c[P],I=T.color,D=T.intensity,F=T.distance;let O=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===es?O=T.shadow.map.texture:O=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)h+=I.r*D,d+=I.g*D,u+=I.b*D;else if(T.isSunLight){const H=t.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const G=T.shadow,X=e.get(T);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[p]=X,n.sunShadowMap[p]=O;const tt=G.getViewportCount();for(let J=0;J<tt;J++)n.sunShadowMatrix[_+J]=G.getMatrix(J),n.sunShadowCascade[_+J]=G._cascadeData[J];_+=tt,p++}n.sun[f]=H,f++}else if(T.isDirectionalLight){const H=t.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const G=T.shadow,X=e.get(T);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,n.directionalShadow[g]=X,n.directionalShadowMap[g]=O,n.directionalShadowMatrix[g]=T.shadow.matrix,E++}n.directional[g]=H,g++}else if(T.isSpotLight){const H=t.get(T);H.position.setFromMatrixPosition(T.matrixWorld),H.color.copy(I).multiplyScalar(D),H.distance=F,H.coneCos=Math.cos(T.angle),H.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),H.decay=T.decay,n.spot[x]=H;const G=T.shadow;if(T.map&&(n.spotLightMap[M]=T.map,M++,G.updateMatrices(T),T.castShadow&&A++),n.spotLightMatrix[x]=G.matrix,T.castShadow){const X=e.get(T);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=O,v++}x++}else if(T.isRectAreaLight){const H=t.get(T);H.color.copy(I).multiplyScalar(D),H.halfWidth.set(T.width*.5,0,0),H.halfHeight.set(0,T.height*.5,0),n.rectArea[S]=H,S++}else if(T.isPointLight){const H=t.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),H.distance=T.distance,H.decay=T.decay,T.castShadow){const G=T.shadow,X=e.get(T);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,X.shadowCameraNear=G.camera.near,X.shadowCameraFar=G.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=T.shadow.matrix,b++}n.point[m]=H,m++}else if(T.isHemisphereLight){const H=t.get(T);H.skyColor.copy(T.color).multiplyScalar(D),H.groundColor.copy(T.groundColor).multiplyScalar(D),n.hemi[y]=H,y++}}S>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const w=n.hash;(w.sunLength!==f||w.directionalLength!==g||w.pointLength!==m||w.spotLength!==x||w.rectAreaLength!==S||w.hemiLength!==y||w.numSunShadows!==p||w.numDirectionalShadows!==E||w.numPointShadows!==b||w.numSpotShadows!==v||w.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=g,n.spot.length=x,n.rectArea.length=S,n.point.length=m,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+M-A,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=A,w.sunLength=f,w.directionalLength=g,w.pointLength=m,w.spotLength=x,w.rectAreaLength=S,w.hemiLength=y,w.numSunShadows=p,w.numDirectionalShadows=E,w.numPointShadows=b,w.numSpotShadows=v,w.numSpotMaps=M,n.version=_x++)}function l(c,h){let d=0,u=0,f=0,p=0,_=0,g=0;const m=h.matrixWorldInverse;for(let x=0,S=c.length;x<S;x++){const y=c[x];if(y.isSunLight){const E=n.sun[d];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),d++}else if(y.isDirectionalLight){const E=n.directional[u];E.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(m),u++}else if(y.isSpotLight){const E=n.spot[p];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(m),p++}else if(y.isRectAreaLight){const E=n.rectArea[_];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){const E=n.point[f];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const E=n.hemi[g];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function xh(s){const t=new yx(s),e=[],n=[],i=[];function r(d){h.camera=d,e.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Sx(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new xh(s),t.set(i,[a])):r>=o.length?(a=new xh(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const bx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ex=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Tx=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],_h=new we,Js=new B,Ta=new B;function Ax(s,t,e){let n=new _r;const i=new ft,r=new ft,o=new Ne,a=new Op,l=new zp,c={},h=e.maxTextureSize,d={[ji]:fn,[fn]:ji,[tn]:tn},u=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:bx,fragmentShader:wx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const p=new Ve;p.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new me(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cr;let m=this.type;this.render=function(b,v,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===Cd&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cr);const A=s.getRenderTarget(),w=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Ls),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const T=m!==this.type;T&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(D=>D.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,D=b.length;I<D;I++){const F=b[I],O=F.shadow;if(O===void 0){Kt("WebGLShadowMap:",F,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);const H=O.getFrameExtents();i.multiply(H),r.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/H.x),i.x=r.x*H.x,O.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/H.y),i.y=r.y*H.y,O.mapSize.y=r.y));const G=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=G,O.map===null||T===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===or){if(F.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new ti(i.x,i.y,{format:es,type:ni,minFilter:xn,magFilter:xn,generateMipmaps:!1}),O.map.texture.name=F.name+".shadowMap",O.map.depthTexture=new Us(i.x,i.y,Pn),O.map.depthTexture.name=F.name+".shadowMapDepth",O.map.depthTexture.format=Si,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=He,O.map.depthTexture.magFilter=He}else F.isPointLight?(O.map=new Kl(i.x),O.map.depthTexture=new Uu(i.x,ei)):(O.map=new ti(i.x,i.y),O.map.depthTexture=new Us(i.x,i.y,ei)),O.map.depthTexture.name=F.name+".shadowMap",O.map.depthTexture.format=Si,this.type===cr?(O.map.depthTexture.compareFunction=G?Su:yu,O.map.depthTexture.minFilter=xn,O.map.depthTexture.magFilter=xn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=He,O.map.depthTexture.magFilter=He);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==i.x||O.map.height!==i.y)&&O.map.setSize(i.x,i.y);const X=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();F.isPointLight!==!0&&O.updateMatrices(F,M);const tt=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:M.layers;for(let J=0;J<X;J++){const Tt=O.getCamera(J);if(F.isPointLight){const q=O.camera,at=O.matrix,gt=F.distance||q.far;gt!==q.far&&(q.far=gt,q.updateProjectionMatrix()),Js.setFromMatrixPosition(F.matrixWorld),q.position.copy(Js),Ta.copy(q.position),Ta.add(Ex[J]),q.up.copy(Tx[J]),q.lookAt(Ta),q.updateMatrixWorld(),at.makeTranslation(-Js.x,-Js.y,-Js.z),_h.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),O._frustum.setFromProjectionMatrix(_h,q.coordinateSystem,q.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,J),s.clear();else{J===0&&(s.setRenderTarget(O.map),s.clear());const q=O.getViewport(J);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),N.viewport(o)}n=O.getFrustum(J),y(v,M,Tt,F,tt,this.type)}O.isPointLightShadow!==!0&&this.type===or&&x(O,M),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(A,w,P)};function x(b,v){const M=t.update(_);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new ti(i.x,i.y,{format:es,type:ni}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(v,null,M,u,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(v,null,M,f,_,null)}function S(b,v,M,A){let w=null;const P=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)w=P;else if(w=M.isPointLight===!0?l:a,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const N=w.uuid,T=v.uuid;let I=c[N];I===void 0&&(I={},c[N]=I);let D=I[T];D===void 0&&(D=w.clone(),I[T]=D,v.addEventListener("dispose",E)),w=D}if(w.visible=v.visible,w.wireframe=v.wireframe,A===or?w.side=v.shadowSide!==null?v.shadowSide:v.side:w.side=v.shadowSide!==null?v.shadowSide:d[v.side],w.alphaMap=v.alphaMap,w.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,w.map=v.map,w.clipShadows=v.clipShadows,w.clippingPlanes=v.clippingPlanes,w.clipIntersection=v.clipIntersection,w.displacementMap=v.displacementMap,w.displacementScale=v.displacementScale,w.displacementBias=v.displacementBias,w.wireframeLinewidth=v.wireframeLinewidth,w.linewidth=v.linewidth,M.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const N=s.properties.get(w);N.light=M}return w}function y(b,v,M,A,w,P){if(b.visible===!1)return;if(b.layers.test(w)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&P===or)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);const I=t.update(b),D=b.material;if(Array.isArray(D)){const F=I.groups;for(let O=0,H=F.length;O<H;O++){const G=F[O],X=D[G.materialIndex];if(X&&X.visible){const tt=S(b,X,A,P);b.onBeforeShadow(s,b,v,M,I,tt,G),s.renderBufferDirect(M,null,I,tt,b,G),b.onAfterShadow(s,b,v,M,I,tt,G)}}}else if(D.visible){const F=S(b,D,A,P);b.onBeforeShadow(s,b,v,M,I,F,null),s.renderBufferDirect(M,null,I,F,b,null),b.onAfterShadow(s,b,v,M,I,F,null)}}const T=b.children;for(let I=0,D=T.length;I<D;I++)y(T[I],v,M,A,w,P)}function E(b){b.target.removeEventListener("dispose",E);for(const M in c){const A=c[M],w=b.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}function Rx(s,t){function e(){let z=!1;const et=new Ne;let $=null;const pt=new Ne(0,0,0,0);return{setMask:function(xt){$!==xt&&!z&&(s.colorMask(xt,xt,xt,xt),$=xt)},setLocked:function(xt){z=xt},setClear:function(xt,yt,Xt,ct,te){te===!0&&(xt*=ct,yt*=ct,Xt*=ct),et.set(xt,yt,Xt,ct),pt.equals(et)===!1&&(s.clearColor(xt,yt,Xt,ct),pt.copy(et))},reset:function(){z=!1,$=null,pt.set(-1,0,0,0)}}}function n(){let z=!1,et=!1,$=null,pt=null,xt=null;return{setReversed:function(yt){if(et!==yt){const Xt=t.get("EXT_clip_control");yt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),et=yt;const ct=xt;xt=null,this.setClear(ct)}},getReversed:function(){return et},setTest:function(yt){yt?ut(s.DEPTH_TEST):Gt(s.DEPTH_TEST)},setMask:function(yt){$!==yt&&!z&&(s.depthMask(yt),$=yt)},setFunc:function(yt){if(et&&(yt=cf[yt]),pt!==yt){switch(yt){case Ua:s.depthFunc(s.NEVER);break;case Oa:s.depthFunc(s.ALWAYS);break;case za:s.depthFunc(s.LESS);break;case mr:s.depthFunc(s.LEQUAL);break;case Ba:s.depthFunc(s.EQUAL);break;case Ga:s.depthFunc(s.GEQUAL);break;case Ha:s.depthFunc(s.GREATER);break;case Va:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pt=yt}},setLocked:function(yt){z=yt},setClear:function(yt){xt!==yt&&(xt=yt,et&&(yt=1-yt),s.clearDepth(yt))},reset:function(){z=!1,$=null,pt=null,xt=null,et=!1}}}function i(){let z=!1,et=null,$=null,pt=null,xt=null,yt=null,Xt=null,ct=null,te=null;return{setTest:function(Bt){z||(Bt?ut(s.STENCIL_TEST):Gt(s.STENCIL_TEST))},setMask:function(Bt){et!==Bt&&!z&&(s.stencilMask(Bt),et=Bt)},setFunc:function(Bt,bt,ie){($!==Bt||pt!==bt||xt!==ie)&&(s.stencilFunc(Bt,bt,ie),$=Bt,pt=bt,xt=ie)},setOp:function(Bt,bt,ie){(yt!==Bt||Xt!==bt||ct!==ie)&&(s.stencilOp(Bt,bt,ie),yt=Bt,Xt=bt,ct=ie)},setLocked:function(Bt){z=Bt},setClear:function(Bt){te!==Bt&&(s.clearStencil(Bt),te=Bt)},reset:function(){z=!1,et=null,$=null,pt=null,xt=null,yt=null,Xt=null,ct=null,te=null}}}const r=new e,o=new n,a=new i;let l={};const c=new WeakMap;let h={},d={},u={},f=new WeakMap,p=[],_=null,g=!1,m=null,x=null,S=null,y=null,E=null,b=null,v=null,M=new Jt(0,0,0),A=0,w=!1,P=null,N=null,T=null,I=null,D=null;const F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,H=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=H>=1):G.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=H>=2);let X=null,tt={};const J=s.getParameter(s.SCISSOR_BOX),Tt=s.getParameter(s.VIEWPORT),q=new Ne().fromArray(J),at=new Ne().fromArray(Tt);function gt(z,et,$,pt){const xt=new Uint8Array(4),yt=s.createTexture();s.bindTexture(z,yt),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Xt=0;Xt<$;Xt++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(et,0,s.RGBA,1,1,pt,0,s.RGBA,s.UNSIGNED_BYTE,xt):s.texImage2D(et+Xt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,xt);return yt}const Ct={};Ct[s.TEXTURE_2D]=gt(s.TEXTURE_2D,s.TEXTURE_2D,1),Ct[s.TEXTURE_CUBE_MAP]=gt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[s.TEXTURE_2D_ARRAY]=gt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ct[s.TEXTURE_3D]=gt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(s.DEPTH_TEST),o.setFunc(mr),Mt(!1),Yt(cc),ut(s.CULL_FACE),dt(Ls);function ut(z){h[z]!==!0&&(s.enable(z),h[z]=!0)}function Gt(z){h[z]!==!1&&(s.disable(z),h[z]=!1)}function ue(z,et){return z===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===et&&u[s.READ_FRAMEBUFFER]===et?!1:(s.bindFramebuffer(s.FRAMEBUFFER,et),u[s.DRAW_FRAMEBUFFER]=et,u[s.READ_FRAMEBUFFER]=et,!0):u[z]===et?!1:(s.bindFramebuffer(z,et),u[z]=et,!0)}function Vt(z){return z===s.FRAMEBUFFER&&(z=s.DRAW_FRAMEBUFFER),u[z]||null}function $t(z,et){let $=p,pt=!1;if(z){$=f.get(et),$===void 0&&($=[],f.set(et,$));const xt=z.textures;if($.length!==xt.length||$[0]!==s.COLOR_ATTACHMENT0){for(let yt=0,Xt=xt.length;yt<Xt;yt++)$[yt]=s.COLOR_ATTACHMENT0+yt;$.length=xt.length,pt=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,pt=!0);pt&&s.drawBuffers($)}function se(z){return _!==z?(s.useProgram(z),_=z,!0):!1}const st={[Rs]:s.FUNC_ADD,[Ld]:s.FUNC_SUBTRACT,[Id]:s.FUNC_REVERSE_SUBTRACT};st[Nd]=s.MIN,st[Dd]=s.MAX;const mt={[Fd]:s.ZERO,[Ud]:s.ONE,[Od]:s.SRC_COLOR,[su]:s.SRC_ALPHA,[kd]:s.SRC_ALPHA_SATURATE,[Hd]:s.DST_COLOR,[Bd]:s.DST_ALPHA,[zd]:s.ONE_MINUS_SRC_COLOR,[ru]:s.ONE_MINUS_SRC_ALPHA,[Vd]:s.ONE_MINUS_DST_COLOR,[Gd]:s.ONE_MINUS_DST_ALPHA,[Wd]:s.CONSTANT_COLOR,[Xd]:s.ONE_MINUS_CONSTANT_COLOR,[qd]:s.CONSTANT_ALPHA,[Yd]:s.ONE_MINUS_CONSTANT_ALPHA};function dt(z,et,$,pt,xt,yt,Xt,ct,te,Bt){if(z===Ls){g===!0&&(Gt(s.BLEND),g=!1);return}if(g===!1&&(ut(s.BLEND),g=!0),z!==Pd){if(z!==m||Bt!==w){if((x!==Rs||E!==Rs)&&(s.blendEquation(s.FUNC_ADD),x=Rs,E=Rs),Bt)switch(z){case Is:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ui:s.blendFunc(s.ONE,s.ONE);break;case hc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case uc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ve("WebGLState: Invalid blending: ",z);break}else switch(z){case Is:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ui:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case hc:ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uc:ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ve("WebGLState: Invalid blending: ",z);break}S=null,y=null,b=null,v=null,M.set(0,0,0),A=0,m=z,w=Bt}return}xt=xt||et,yt=yt||$,Xt=Xt||pt,(et!==x||xt!==E)&&(s.blendEquationSeparate(st[et],st[xt]),x=et,E=xt),($!==S||pt!==y||yt!==b||Xt!==v)&&(s.blendFuncSeparate(mt[$],mt[pt],mt[yt],mt[Xt]),S=$,y=pt,b=yt,v=Xt),(ct.equals(M)===!1||te!==A)&&(s.blendColor(ct.r,ct.g,ct.b,te),M.copy(ct),A=te),m=z,w=!1}function At(z,et){z.side===tn?Gt(s.CULL_FACE):ut(s.CULL_FACE);let $=z.side===fn;et&&($=!$),Mt($),z.blending===Is&&z.transparent===!1?dt(Ls):dt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);const pt=z.stencilWrite;a.setTest(pt),pt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Qt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ut(s.SAMPLE_ALPHA_TO_COVERAGE):Gt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(z){P!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),P=z)}function Yt(z){z!==Ad?(ut(s.CULL_FACE),z!==N&&(z===cc?s.cullFace(s.BACK):z===Rd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Gt(s.CULL_FACE),N=z}function It(z){z!==T&&(O&&s.lineWidth(z),T=z)}function Qt(z,et,$){z?(ut(s.POLYGON_OFFSET_FILL),(I!==et||D!==$)&&(I=et,D=$,o.getReversed()&&(et=-et,$=-$),s.polygonOffset(et,$))):Gt(s.POLYGON_OFFSET_FILL)}function jt(z){z?ut(s.SCISSOR_TEST):Gt(s.SCISSOR_TEST)}function ce(z){z===void 0&&(z=s.TEXTURE0+F-1),X!==z&&(s.activeTexture(z),X=z)}function V(z,et,$){$===void 0&&(X===null?$=s.TEXTURE0+F-1:$=X);let pt=tt[$];pt===void 0&&(pt={type:void 0,texture:void 0},tt[$]=pt),(pt.type!==z||pt.texture!==et)&&(X!==$&&(s.activeTexture($),X=$),s.bindTexture(z,et||Ct[z]),pt.type=z,pt.texture=et)}function De(){const z=tt[X];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function re(){try{s.compressedTexImage2D(...arguments)}catch(z){ve("WebGLState:",z)}}function Se(){try{s.compressedTexImage3D(...arguments)}catch(z){ve("WebGLState:",z)}}function vt(){try{s.texSubImage2D(...arguments)}catch(z){ve("WebGLState:",z)}}function Ae(){try{s.texSubImage3D(...arguments)}catch(z){ve("WebGLState:",z)}}function kt(){try{s.compressedTexSubImage2D(...arguments)}catch(z){ve("WebGLState:",z)}}function qt(){try{s.compressedTexSubImage3D(...arguments)}catch(z){ve("WebGLState:",z)}}function U(){try{s.texStorage2D(...arguments)}catch(z){ve("WebGLState:",z)}}function R(){try{s.texStorage3D(...arguments)}catch(z){ve("WebGLState:",z)}}function W(){try{s.texImage2D(...arguments)}catch(z){ve("WebGLState:",z)}}function ot(){try{s.texImage3D(...arguments)}catch(z){ve("WebGLState:",z)}}function it(z){return d[z]!==void 0?d[z]:s.getParameter(z)}function lt(z,et){d[z]!==et&&(s.pixelStorei(z,et),d[z]=et)}function St(z){q.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),q.copy(z))}function nt(z){at.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),at.copy(z))}function j(z,et){let $=c.get(et);$===void 0&&($=new WeakMap,c.set(et,$));let pt=$.get(z);pt===void 0&&(pt=s.getUniformBlockIndex(et,z.name),s.uniformBlockBinding(et,pt,pt),$.set(z,pt))}function ht(z,et,$){const xt=c.get(et).get(z);l[xt]!==$&&(s.bindBufferBase(s.UNIFORM_BUFFER,xt,$),l[xt]=$)}function Nt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},X=null,tt={},u={},l={},f=new WeakMap,p=[],_=null,g=!1,m=null,x=null,S=null,y=null,E=null,b=null,v=null,M=new Jt(0,0,0),A=0,w=!1,P=null,N=null,T=null,I=null,D=null,q.set(0,0,s.canvas.width,s.canvas.height),at.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:Gt,bindFramebuffer:ue,getBoundFramebuffer:Vt,drawBuffers:$t,useProgram:se,setBlending:dt,setMaterial:At,setFlipSided:Mt,setCullFace:Yt,setLineWidth:It,setPolygonOffset:Qt,setScissorTest:jt,activeTexture:ce,bindTexture:V,unbindTexture:De,compressedTexImage2D:re,compressedTexImage3D:Se,texImage2D:W,texImage3D:ot,pixelStorei:lt,getParameter:it,updateUBOMapping:j,uniformBlockBinding:ht,texStorage2D:U,texStorage3D:R,texSubImage2D:vt,texSubImage3D:Ae,compressedTexSubImage2D:kt,compressedTexSubImage3D:qt,scissor:St,viewport:nt,reset:Nt}}function Cx(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ft,h=new WeakMap,d=new Set;let u;const f=new WeakMap,p=new Set,_=new FinalizationRegistry(U=>p.delete(U));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,R){return g?new OffscreenCanvas(U,R):Io("canvas")}function x(U,R,W){let ot=1;const it=qt(U);if((it.width>W||it.height>W)&&(ot=W/Math.max(it.width,it.height)),ot<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const lt=Math.floor(ot*it.width),St=Math.floor(ot*it.height);u===void 0&&(u=m(lt,St));const nt=R?m(lt,St):u;return nt.width=lt,nt.height=St,nt.getContext("2d").drawImage(U,0,0,lt,St),Kt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+lt+"x"+St+")."),nt}else return"data"in U&&Kt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),U;return U}function S(U){return U.type===Pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function y(U){s.generateMipmap(U)}function E(U){return U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?s.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(U,R,W,ot,it,lt=!1){if(U!==null){if(s[U]!==void 0)return s[U];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let St;ot&&(St=t.get("EXT_texture_norm16"),St||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=R;if(R===s.RED&&(W===s.FLOAT&&(nt=s.R32F),W===s.HALF_FLOAT&&(nt=s.R16F),W===s.UNSIGNED_BYTE&&(nt=s.R8),W===s.UNSIGNED_SHORT&&St&&(nt=St.R16_EXT),W===s.SHORT&&St&&(nt=St.R16_SNORM_EXT)),R===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(nt=s.R8UI),W===s.UNSIGNED_SHORT&&(nt=s.R16UI),W===s.UNSIGNED_INT&&(nt=s.R32UI),W===s.BYTE&&(nt=s.R8I),W===s.SHORT&&(nt=s.R16I),W===s.INT&&(nt=s.R32I)),R===s.RG&&(W===s.FLOAT&&(nt=s.RG32F),W===s.HALF_FLOAT&&(nt=s.RG16F),W===s.UNSIGNED_BYTE&&(nt=s.RG8),W===s.UNSIGNED_SHORT&&St&&(nt=St.RG16_EXT),W===s.SHORT&&St&&(nt=St.RG16_SNORM_EXT)),R===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(nt=s.RG8UI),W===s.UNSIGNED_SHORT&&(nt=s.RG16UI),W===s.UNSIGNED_INT&&(nt=s.RG32UI),W===s.BYTE&&(nt=s.RG8I),W===s.SHORT&&(nt=s.RG16I),W===s.INT&&(nt=s.RG32I)),R===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(nt=s.RGB8UI),W===s.UNSIGNED_SHORT&&(nt=s.RGB16UI),W===s.UNSIGNED_INT&&(nt=s.RGB32UI),W===s.BYTE&&(nt=s.RGB8I),W===s.SHORT&&(nt=s.RGB16I),W===s.INT&&(nt=s.RGB32I)),R===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(nt=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(nt=s.RGBA16UI),W===s.UNSIGNED_INT&&(nt=s.RGBA32UI),W===s.BYTE&&(nt=s.RGBA8I),W===s.SHORT&&(nt=s.RGBA16I),W===s.INT&&(nt=s.RGBA32I)),R===s.RGB&&(W===s.UNSIGNED_SHORT&&St&&(nt=St.RGB16_EXT),W===s.SHORT&&St&&(nt=St.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(nt=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(nt=s.R11F_G11F_B10F)),R===s.RGBA){const j=lt?Lo:pe.getTransfer(it);W===s.FLOAT&&(nt=s.RGBA32F),W===s.HALF_FLOAT&&(nt=s.RGBA16F),W===s.UNSIGNED_BYTE&&(nt=j===Ee?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&St&&(nt=St.RGBA16_EXT),W===s.SHORT&&St&&(nt=St.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(nt=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(nt=s.RGB5_A1)}return(nt===s.R16F||nt===s.R32F||nt===s.RG16F||nt===s.RG32F||nt===s.RGBA16F||nt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function v(U,R){let W;return U?R===null||R===ei||R===Fs?W=s.DEPTH24_STENCIL8:R===Pn?W=s.DEPTH32F_STENCIL8:R===gr&&(W=s.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ei||R===Fs?W=s.DEPTH_COMPONENT24:R===Pn?W=s.DEPTH_COMPONENT32F:R===gr&&(W=s.DEPTH_COMPONENT16),W}function M(U,R){return S(U)===!0||U.isFramebufferTexture&&U.minFilter!==He&&U.minFilter!==xn?Math.log2(Math.max(R.width,R.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?R.mipmaps.length:1}function A(U){const R=new WeakRef(U);n.get(U).__ref=R,p.add(R),_.register(U,R,R)}function w(U){const R=n.get(U).__ref;R!==void 0&&(p.delete(R),_.unregister(R))}function P(U){T(U.target)}function N(U){I(U.target)}function T(U){U.removeEventListener("dispose",P),w(U),F(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&d.delete(U)}function I(U){U.removeEventListener("dispose",N),w(U),H(U)}function D(){for(const U of p){const R=U.deref();R!==void 0&&(R.isRenderTarget===!0?I(R):T(R))}p.clear(),d.clear()}function F(U){const R=n.get(U);if(R.__webglInit===void 0)return;const W=U.source,ot=f.get(W);if(ot){const it=ot[R.__cacheKey];it.usedTimes--,it.usedTimes===0&&O(U),Object.keys(ot).length===0&&f.delete(W)}n.remove(U)}function O(U){const R=n.get(U);s.deleteTexture(R.__webglTexture);const W=U.source,ot=f.get(W);delete ot[R.__cacheKey],o.memory.textures--}function H(U){const R=n.get(U);R.__depthDisposeCallback&&R.__depthDisposeCallback();const W=U.depthTexture;if(W&&W.renderTarget===U&&T(W),U.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(R.__webglFramebuffer[it]))for(let lt=0;lt<R.__webglFramebuffer[it].length;lt++)s.deleteFramebuffer(R.__webglFramebuffer[it][lt]);else s.deleteFramebuffer(R.__webglFramebuffer[it]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[it])}else{if(Array.isArray(R.__webglFramebuffer))for(let it=0;it<R.__webglFramebuffer.length;it++)s.deleteFramebuffer(R.__webglFramebuffer[it]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let it=0;it<R.__webglColorRenderbuffer.length;it++)R.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[it]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const ot=U.textures;for(let it=0,lt=ot.length;it<lt;it++){const St=n.get(ot[it]);St.__webglTexture&&(s.deleteTexture(St.__webglTexture),o.memory.textures--),n.remove(ot[it])}n.remove(U)}let G=0;function X(){G=0}function tt(){return G}function J(U){G=U}function Tt(){const U=G;return U>=i.maxTextures&&Kt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+i.maxTextures),G+=1,U}function q(U){const R=[];return R.push(U.wrapS),R.push(U.wrapT),R.push(U.wrapR||0),R.push(U.magFilter),R.push(U.minFilter),R.push(U.anisotropy),R.push(U.internalFormat),R.push(U.format),R.push(U.type),R.push(U.generateMipmaps),R.push(U.mipmapsAutoUpdate),R.push(U.premultiplyAlpha),R.push(U.flipY),R.push(U.unpackAlignment),R.push(U.colorSpace),R.join()}function at(U,R){const W=n.get(U);if(U.isVideoTexture&&Ae(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&W.__version!==U.version){const ot=U.image;if(ot===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(W,U,R);return}}else U.isExternalTexture&&(W.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+R)}function gt(U,R){const W=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&W.__version!==U.version){dt(W,U,R);return}else U.isExternalTexture&&(W.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+R)}function Ct(U,R){const W=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&W.__version!==U.version){dt(W,U,R);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+R)}function ut(U,R){const W=n.get(U);if(U.version>0&&W.__version!==U.version){At(W,U,R);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+R)}const Gt={[ka]:s.REPEAT,[vi]:s.CLAMP_TO_EDGE,[Wa]:s.MIRRORED_REPEAT},ue={[He]:s.NEAREST,[Ko]:s.NEAREST_MIPMAP_NEAREST,[dc]:s.NEAREST_MIPMAP_LINEAR,[xn]:s.LINEAR,[$d]:s.LINEAR_MIPMAP_NEAREST,[Ds]:s.LINEAR_MIPMAP_LINEAR},Vt={[tf]:s.NEVER,[bu]:s.ALWAYS,[ef]:s.LESS,[yu]:s.LEQUAL,[nf]:s.EQUAL,[Su]:s.GEQUAL,[sf]:s.GREATER,[rf]:s.NOTEQUAL};function $t(U,R){let W=R.magFilter,ot=R.minFilter;if(R.type===Pn&&R.format!==Si&&R.format!==mi&&t.has("OES_texture_float_linear")===!1&&((W!==He||ot!==He&&ot!==Ko)&&Vn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=He,ot=ot!==He&&ot!==xn&&R.mipmaps.length>0?Ko:He),s.texParameteri(U,s.TEXTURE_WRAP_S,Gt[R.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,Gt[R.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,Gt[R.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,ue[W]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,ue[ot]),R.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,Vt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===He||R.minFilter!==dc&&R.minFilter!==Ds||R.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const it=t.get("EXT_texture_filter_anisotropic");s.texParameterf(U,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function se(U,R){let W=!1;U.__webglInit===void 0&&(U.__webglInit=!0,R.addEventListener("dispose",P),A(R));const ot=R.source;let it=f.get(ot);it===void 0&&(it={},f.set(ot,it));const lt=q(R);if(lt!==U.__cacheKey){it[lt]===void 0&&(it[lt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,W=!0),it[lt].usedTimes++;const St=it[U.__cacheKey];St!==void 0&&(it[U.__cacheKey].usedTimes--,St.usedTimes===0&&O(R)),U.__cacheKey=lt,U.__webglTexture=it[lt].texture}return W}function st(U,R,W){return Math.floor(Math.floor(U/W)/R)}function mt(U,R,W,ot){const lt=U.updateRanges;if(lt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,W,ot,R.data);else{lt.sort((Nt,z)=>Nt.start-z.start);let St=0;for(let Nt=1;Nt<lt.length;Nt++){const z=lt[St],et=lt[Nt],$=z.start+z.count,pt=st(et.start,R.width,4),xt=st(z.start,R.width,4);et.start<=$+1&&pt===xt&&st(et.start+et.count-1,R.width,4)===pt?z.count=Math.max(z.count,et.start+et.count-z.start):(++St,lt[St]=et)}lt.length=St+1;const nt=e.getParameter(s.UNPACK_ROW_LENGTH),j=e.getParameter(s.UNPACK_SKIP_PIXELS),ht=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let Nt=0,z=lt.length;Nt<z;Nt++){const et=lt[Nt],$=Math.floor(et.start/4),pt=Math.ceil(et.count/4),xt=$%R.width,yt=Math.floor($/R.width),Xt=pt,ct=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(s.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(s.TEXTURE_2D,0,xt,yt,Xt,ct,W,ot,R.data)}U.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,nt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,j),e.pixelStorei(s.UNPACK_SKIP_ROWS,ht)}}function dt(U,R,W){let ot=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ot=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ot=s.TEXTURE_3D);const it=se(U,R),lt=R.source;e.bindTexture(ot,U.__webglTexture,s.TEXTURE0+W);const St=n.get(lt);if(lt.version!==St.__version||it===!0){if(e.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){const ct=pe.getPrimaries(pe.workingColorSpace),te=R.colorSpace===Fi?null:pe.getPrimaries(R.colorSpace),Bt=R.colorSpace===Fi||ct===te?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment);let j=x(R.image,!1,i.maxTextureSize);j=kt(R,j);const ht=r.convert(R.format,R.colorSpace),Nt=r.convert(R.type);let z=b(R.internalFormat,ht,Nt,R.normalized,R.colorSpace,R.isVideoTexture);$t(ot,R);let et;const $=R.mipmaps,pt=R.isVideoTexture!==!0,xt=St.__version===void 0||it===!0,yt=lt.dataReady,Xt=M(R,j);if(R.isDepthTexture)z=v(R.format===mi,R.type),xt&&(pt?e.texStorage2D(s.TEXTURE_2D,1,z,j.width,j.height):e.texImage2D(s.TEXTURE_2D,0,z,j.width,j.height,0,ht,Nt,null));else if(R.isDataTexture)if($.length>0){pt&&xt&&e.texStorage2D(s.TEXTURE_2D,Xt,z,$[0].width,$[0].height);for(let ct=0,te=$.length;ct<te;ct++)et=$[ct],pt?yt&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,et.width,et.height,ht,Nt,et.data):e.texImage2D(s.TEXTURE_2D,ct,z,et.width,et.height,0,ht,Nt,et.data);R.generateMipmaps=!1}else pt?(xt&&e.texStorage2D(s.TEXTURE_2D,Xt,z,j.width,j.height),yt&&mt(R,j,ht,Nt)):e.texImage2D(s.TEXTURE_2D,0,z,j.width,j.height,0,ht,Nt,j.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){pt&&xt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Xt,z,$[0].width,$[0].height,j.depth);for(let ct=0,te=$.length;ct<te;ct++)if(et=$[ct],R.format!==jn)if(ht!==null)if(pt){if(yt)if(R.layerUpdates.size>0){const Bt=Qc(et.width,et.height,R.format,R.type);for(const bt of R.layerUpdates){const ie=et.data.subarray(bt*Bt/et.data.BYTES_PER_ELEMENT,(bt+1)*Bt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,bt,et.width,et.height,1,ht,ie)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,et.width,et.height,j.depth,ht,et.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ct,z,et.width,et.height,j.depth,0,et.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?yt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,et.width,et.height,j.depth,ht,Nt,et.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ct,z,et.width,et.height,j.depth,0,ht,Nt,et.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{pt&&xt&&e.texStorage2D(s.TEXTURE_2D,Xt,z,$[0].width,$[0].height);for(let ct=0,te=$.length;ct<te;ct++)et=$[ct],R.format!==jn?ht!==null?pt?yt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ct,0,0,et.width,et.height,ht,et.data):e.compressedTexImage2D(s.TEXTURE_2D,ct,z,et.width,et.height,0,et.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?yt&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,et.width,et.height,ht,Nt,et.data):e.texImage2D(s.TEXTURE_2D,ct,z,et.width,et.height,0,ht,Nt,et.data)}else if(R.isDataArrayTexture)if(pt){if(xt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Xt,z,j.width,j.height,j.depth),yt)if(R.layerUpdates.size>0){const ct=Qc(j.width,j.height,R.format,R.type);for(const te of R.layerUpdates){const Bt=j.data.subarray(te*ct/j.data.BYTES_PER_ELEMENT,(te+1)*ct/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,te,j.width,j.height,1,ht,Nt,Bt)}R.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ht,Nt,j.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,z,j.width,j.height,j.depth,0,ht,Nt,j.data);else if(R.isData3DTexture)pt?(xt&&e.texStorage3D(s.TEXTURE_3D,Xt,z,j.width,j.height,j.depth),yt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ht,Nt,j.data)):e.texImage3D(s.TEXTURE_3D,0,z,j.width,j.height,j.depth,0,ht,Nt,j.data);else if(R.isFramebufferTexture){if(xt)if(pt)e.texStorage2D(s.TEXTURE_2D,Xt,z,j.width,j.height);else{let ct=j.width,te=j.height;for(let Bt=0;Bt<Xt;Bt++)e.texImage2D(s.TEXTURE_2D,Bt,z,ct,te,0,ht,Nt,null),ct>>=1,te>>=1}}else if(R.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){const ct=s.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==ct){ct.appendChild(j),d.add(R),ct.onpaint=ie=>{const ze=ie.changedElements;for(const Mn of d)ze.includes(Mn.image)&&(Mn.needsUpdate=!0)},ct.requestPaint();return}let te;try{te=ct.getElementImageDefaultSize(j)}catch(ie){if(ie.name!=="InvalidStateError")throw ie;ct.requestPaint();return}const Bt=Math.ceil(te.width),bt=Math.ceil(te.height);if(Bt===0||bt===0)return;(xt||U.__width!==Bt||U.__height!==bt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Bt,bt,0,s.RGBA,s.UNSIGNED_BYTE,null),U.__width=Bt,U.__height=bt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,j,{width:Bt,height:bt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if($.length>0){if(pt&&xt){const ct=qt($[0]);e.texStorage2D(s.TEXTURE_2D,Xt,z,ct.width,ct.height)}for(let ct=0,te=$.length;ct<te;ct++)et=$[ct],pt?yt&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,ht,Nt,et):e.texImage2D(s.TEXTURE_2D,ct,z,ht,Nt,et);R.generateMipmaps=!1}else if(pt){if(xt){const ct=qt(j);e.texStorage2D(s.TEXTURE_2D,Xt,z,ct.width,ct.height)}yt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ht,Nt,j)}else e.texImage2D(s.TEXTURE_2D,0,z,ht,Nt,j);S(R)&&R.mipmapsAutoUpdate===!0&&y(ot),St.__version=lt.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function At(U,R,W){if(R.image.length!==6)return;const ot=se(U,R),it=R.source;e.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+W);const lt=n.get(it);if(it.version!==lt.__version||ot===!0){e.activeTexture(s.TEXTURE0+W);const St=pe.getPrimaries(pe.workingColorSpace),nt=R.colorSpace===Fi?null:pe.getPrimaries(R.colorSpace),j=R.colorSpace===Fi||St===nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const ht=R.isCompressedTexture||R.image[0].isCompressedTexture,Nt=R.image[0]&&R.image[0].isDataTexture,z=[];for(let bt=0;bt<6;bt++)!ht&&!Nt?z[bt]=x(R.image[bt],!0,i.maxCubemapSize):z[bt]=Nt?R.image[bt].image:R.image[bt],z[bt]=kt(R,z[bt]);const et=z[0],$=r.convert(R.format,R.colorSpace),pt=r.convert(R.type);let xt=b(R.internalFormat,$,pt,R.normalized,R.colorSpace);const yt=R.isVideoTexture!==!0,Xt=lt.__version===void 0||ot===!0,ct=it.dataReady;let te=M(R,et);$t(s.TEXTURE_CUBE_MAP,R);let Bt;if(R.isDepthTexture){if(xt=v(R.format===mi,R.type),Xt)if(yt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,xt,et.width,et.height);else for(let bt=0;bt<6;bt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,xt,et.width,et.height,0,$,pt,null)}else if(ht){yt&&Xt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,te,xt,et.width,et.height);for(let bt=0;bt<6;bt++){Bt=z[bt].mipmaps;for(let ie=0;ie<Bt.length;ie++){const ze=Bt[ie];R.format!==jn?$!==null?yt?ct&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ie,0,0,ze.width,ze.height,$,ze.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ie,xt,ze.width,ze.height,0,ze.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ie,0,0,ze.width,ze.height,$,pt,ze.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ie,xt,ze.width,ze.height,0,$,pt,ze.data)}}}else{if(Bt=R.mipmaps,yt&&Xt){Bt.length>0&&te++;const bt=qt(z[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,te,xt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Nt){yt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,z[bt].width,z[bt].height,$,pt,z[bt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,xt,z[bt].width,z[bt].height,0,$,pt,z[bt].data);for(let ie=0;ie<Bt.length;ie++){const Mn=Bt[ie].image[bt].image;yt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ie+1,0,0,Mn.width,Mn.height,$,pt,Mn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ie+1,xt,Mn.width,Mn.height,0,$,pt,Mn.data)}}else{yt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,$,pt,z[bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,xt,$,pt,z[bt]);for(let ie=0;ie<Bt.length;ie++){const ze=Bt[ie];yt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ie+1,0,0,$,pt,ze.image[bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ie+1,xt,$,pt,ze.image[bt])}}}S(R)&&R.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),lt.__version=it.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function Mt(U,R,W,ot,it,lt){const St=r.convert(W.format,W.colorSpace),nt=r.convert(W.type),j=b(W.internalFormat,St,nt,W.normalized,W.colorSpace),ht=n.get(R),Nt=n.get(W);if(Nt.__renderTarget=R,!ht.__hasExternalTextures){const z=Math.max(1,R.width>>lt),et=Math.max(1,R.height>>lt);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,lt,j,z,et,R.depth,0,St,nt,null):e.texImage2D(it,lt,j,z,et,0,St,nt,null)}e.bindFramebuffer(s.FRAMEBUFFER,U),vt(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,it,Nt.__webglTexture,0,Se(R)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ot,it,Nt.__webglTexture,lt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Yt(U,R,W){if(s.bindRenderbuffer(s.RENDERBUFFER,U),R.depthBuffer){const ot=R.depthTexture,it=ot&&ot.isDepthTexture?ot.type:null,lt=v(R.stencilBuffer,it),St=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;vt(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Se(R),lt,R.width,R.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Se(R),lt,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,lt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,St,s.RENDERBUFFER,U)}else{const ot=R.textures;for(let it=0;it<ot.length;it++){const lt=ot[it],St=r.convert(lt.format,lt.colorSpace),nt=r.convert(lt.type),j=b(lt.internalFormat,St,nt,lt.normalized,lt.colorSpace);vt(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Se(R),j,R.width,R.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Se(R),j,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,j,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function It(U,R,W){const ot=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,U),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const it=n.get(R.depthTexture);it.__renderTarget=R;const lt=ot?R.depthTexture.image[0]:R.depthTexture.image;(!it.__webglTexture||lt.width!==R.width||lt.height!==R.height)&&(lt.width=R.width,lt.height=R.height,R.depthTexture.needsUpdate=!0),ot?ut(R.depthTexture,0):at(R.depthTexture,0);const St=it.__webglTexture,nt=Se(R),j=ot?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,ht=R.depthTexture.format===mi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(R.depthTexture.format===Si)vt(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,j,St,0,nt):s.framebufferTexture2D(s.FRAMEBUFFER,ht,j,St,0);else if(R.depthTexture.format===mi)vt(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,j,St,0,nt):s.framebufferTexture2D(s.FRAMEBUFFER,ht,j,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(U){const R=n.get(U),W=U.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==U.depthTexture){const ot=U.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ot){const it=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ot.removeEventListener("dispose",it)};ot.addEventListener("dispose",it),R.__depthDisposeCallback=it}R.__boundDepthTexture=ot}if(U.depthTexture&&!R.__autoAllocateDepthBuffer)if(W)for(let ot=0;ot<6;ot++)It(R.__webglFramebuffer[ot],U,ot);else U.texture.mipmaps.length>0?It(R.__webglFramebuffer[0],U,0):It(R.__webglFramebuffer,U,0);else if(W){R.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[ot]),R.__webglDepthbuffer[ot]===void 0)R.__webglDepthbuffer[ot]=s.createRenderbuffer(),Yt(R.__webglDepthbuffer[ot],U,!1);else{const it=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=R.__webglDepthbuffer[ot];s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,lt)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),Yt(R.__webglDepthbuffer,U,!1);else{const it=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,lt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function jt(U,R,W){const ot=n.get(U);R!==void 0&&Mt(ot.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&Qt(U)}function ce(U){const R=U.texture,W=n.get(U),ot=n.get(R);U.addEventListener("dispose",N),A(U);const it=U.textures,lt=U.isWebGLCubeRenderTarget===!0,St=it.length>1;if(St||(ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture()),ot.__version=R.version,o.memory.textures++),lt){W.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(R.mipmaps.length>0){W.__webglFramebuffer[nt]=[];for(let j=0;j<R.mipmaps.length;j++)W.__webglFramebuffer[nt][j]=s.createFramebuffer()}else W.__webglFramebuffer[nt]=s.createFramebuffer()}else{if(R.mipmaps.length>0){W.__webglFramebuffer=[];for(let nt=0;nt<R.mipmaps.length;nt++)W.__webglFramebuffer[nt]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(St)for(let nt=0,j=it.length;nt<j;nt++){const ht=n.get(it[nt]);ht.__webglTexture===void 0&&(ht.__webglTexture=s.createTexture(),o.memory.textures++)}if(U.samples>0&&vt(U)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let nt=0;nt<it.length;nt++){const j=it[nt];W.__webglColorRenderbuffer[nt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[nt]);const ht=r.convert(j.format,j.colorSpace),Nt=r.convert(j.type),z=b(j.internalFormat,ht,Nt,j.normalized,j.colorSpace,U.isXRRenderTarget===!0),et=Se(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,et,z,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.RENDERBUFFER,W.__webglColorRenderbuffer[nt])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),Yt(W.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(lt){e.bindTexture(s.TEXTURE_CUBE_MAP,ot.__webglTexture),$t(s.TEXTURE_CUBE_MAP,R);for(let nt=0;nt<6;nt++)if(R.mipmaps.length>0)for(let j=0;j<R.mipmaps.length;j++)Mt(W.__webglFramebuffer[nt][j],U,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,j);else Mt(W.__webglFramebuffer[nt],U,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);S(R)?y(s.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(St){for(let nt=0,j=it.length;nt<j;nt++){const ht=it[nt],Nt=n.get(ht);let z=s.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(z=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(z,Nt.__webglTexture),$t(z,ht),Mt(W.__webglFramebuffer,U,ht,s.COLOR_ATTACHMENT0+nt,z,0),S(ht)&&y(z)}e.unbindTexture()}else{let nt=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(nt=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(nt,ot.__webglTexture),$t(nt,R),R.mipmaps.length>0)for(let j=0;j<R.mipmaps.length;j++)Mt(W.__webglFramebuffer[j],U,R,s.COLOR_ATTACHMENT0,nt,j);else Mt(W.__webglFramebuffer,U,R,s.COLOR_ATTACHMENT0,nt,0);S(R)?y(nt):R.mipmaps.length>0&&s.texParameteri(nt,s.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&Qt(U)}function V(U){const R=U.textures;for(let W=0,ot=R.length;W<ot;W++){const it=R[W];if(S(it)&&it.mipmapsAutoUpdate===!0){const lt=E(U),St=n.get(it).__webglTexture;e.bindTexture(lt,St),y(lt),e.unbindTexture()}}}const De=[];function re(U){if(U.samples>0){if(vt(U)===!1){const R=U.textures,W=U.width,ot=U.height;let it=s.COLOR_BUFFER_BIT;const lt=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=n.get(U),nt=R.length>1;if(nt)for(let ht=0;ht<R.length;ht++)e.bindFramebuffer(s.FRAMEBUFFER,St.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,St.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let ht=0;ht<R.length;ht++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),nt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,St.__webglColorRenderbuffer[ht]);const Nt=n.get(R[ht]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Nt,0)}s.blitFramebuffer(0,0,W,ot,0,0,W,ot,it,s.NEAREST),l===!0&&(De.length=0,De.push(s.COLOR_ATTACHMENT0+ht),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&De.push(lt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,De))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),nt)for(let ht=0;ht<R.length;ht++){e.bindFramebuffer(s.FRAMEBUFFER,St.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,St.__webglColorRenderbuffer[ht]);const Nt=n.get(R[ht]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,St.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,Nt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){const R=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function Se(U){return Math.min(i.maxSamples,U.samples)}function vt(U){const R=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ae(U){const R=o.render.frame;h.get(U)!==R&&(h.set(U,R),U.update())}function kt(U,R){const W=U.colorSpace,ot=U.format,it=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||W!==Po&&W!==Fi&&(pe.getTransfer(W)===Ee?(ot!==jn||it!==En)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ve("WebGLTextures: Unsupported texture color space:",W)),R}function qt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=Tt,this.resetTextureUnits=X,this.getTextureUnits=tt,this.setTextureUnits=J,this.setTexture2D=at,this.setTexture2DArray=gt,this.setTexture3D=Ct,this.setTextureCube=ut,this.rebindTextures=jt,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=vt,this.dispose=D}function Px(s,t){function e(n,i=Fi){let r;const o=pe.getTransfer(i);if(n===En)return s.UNSIGNED_BYTE;if(n===Ll)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Il)return s.UNSIGNED_SHORT_5_5_5_1;if(n===gu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===vu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===pu)return s.BYTE;if(n===mu)return s.SHORT;if(n===gr)return s.UNSIGNED_SHORT;if(n===Pl)return s.INT;if(n===ei)return s.UNSIGNED_INT;if(n===Pn)return s.FLOAT;if(n===ni)return s.HALF_FLOAT;if(n===xu)return s.ALPHA;if(n===_u)return s.RGB;if(n===jn)return s.RGBA;if(n===Si)return s.DEPTH_COMPONENT;if(n===mi)return s.DEPTH_STENCIL;if(n===Mu)return s.RED;if(n===Nl)return s.RED_INTEGER;if(n===es)return s.RG;if(n===Dl)return s.RG_INTEGER;if(n===Fl)return s.RGBA_INTEGER;if(n===So||n===bo||n===wo||n===Eo)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===So)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===So)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xa||n===qa||n===Ya||n===Za)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ka||n===$a||n===Ja||n===Qa||n===ja||n===Ro||n===tl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ka||n===$a)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ja)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Qa)return r.COMPRESSED_R11_EAC;if(n===ja)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ro)return r.COMPRESSED_RG11_EAC;if(n===tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===el)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===il)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ol)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===al)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ll)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ul)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ml||n===gl||n===vl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ml)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xl||n===_l||n===Co||n===Ml)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ix=`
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

}`;class Nx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Ou(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ii({vertexShader:Lx,fragmentShader:Ix,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Dx extends os{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null;const _=typeof XRWebGLBinding<"u",g=new Nx,m={},x=e.getContextAttributes();let S=null,y=null;const E=[],b=[],v=new ft;let M=null,A=null;const w=new Gn;w.viewport=new Ne;const P=new Gn;P.viewport=new Ne;const N=[w,P],T=new Vp;let I=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let at=E[q];return at===void 0&&(at=new ra,E[q]=at),at.getTargetRaySpace()},this.getControllerGrip=function(q){let at=E[q];return at===void 0&&(at=new ra,E[q]=at),at.getGripSpace()},this.getHand=function(q){let at=E[q];return at===void 0&&(at=new ra,E[q]=at),at.getHandSpace()};function F(q){const at=b.indexOf(q.inputSource);if(at===-1)return;const gt=E[at];gt!==void 0&&(gt.update(q.inputSource,q.frame,c||o),gt.dispatchEvent({type:q.type,data:q.inputSource}))}function O(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",H);for(let q=0;q<E.length;q++){const at=b[q];at!==null&&(b[q]=null,E[q].disconnect(at))}I=null,D=null,g.reset();for(const q in m)delete m[q];if(t.setRenderTarget(S),f=null,u=null,d=null,i=null,y=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(v.width,v.height,!1),A!==null){const q=A.camera;q.fov=A.fov,q.zoom=A.zoom,q.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(S=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",O),i.addEventListener("inputsourceschange",H),x.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,Ct=null,ut=null;x.depth&&(ut=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=x.stencil?mi:Si,Ct=x.stencil?Fs:ei);const Gt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Gt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new ti(u.textureWidth,u.textureHeight,{format:jn,type:En,depthTexture:new Us(u.textureWidth,u.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const gt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,gt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ti(f.framebufferWidth,f.framebufferHeight,{format:jn,type:En,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Tt.setContext(i),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(q){for(let at=0;at<q.removed.length;at++){const gt=q.removed[at],Ct=b.indexOf(gt);Ct>=0&&(b[Ct]=null,E[Ct].disconnect(gt))}for(let at=0;at<q.added.length;at++){const gt=q.added[at];let Ct=b.indexOf(gt);if(Ct===-1){for(let Gt=0;Gt<E.length;Gt++)if(Gt>=b.length){b.push(gt),Ct=Gt;break}else if(b[Gt]===null){b[Gt]=gt,Ct=Gt;break}if(Ct===-1)break}const ut=E[Ct];ut&&ut.connect(gt)}}function G(q,at){at===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(at.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let at=q.near,gt=q.far;g.texture!==null&&(g.depthNear>0&&(at=g.depthNear),g.depthFar>0&&(gt=g.depthFar)),T.near=P.near=w.near=at,T.far=P.far=w.far=gt,(I!==T.near||D!==T.far)&&(i.updateRenderState({depthNear:T.near,depthFar:T.far}),I=T.near,D=T.far),T.layers.mask=q.layers.mask|6,w.layers.mask=T.layers.mask&-5,P.layers.mask=T.layers.mask&-3;const Ct=q.parent,ut=T.cameras;G(T,Ct);for(let Gt=0;Gt<ut.length;Gt++)G(ut[Gt],Ct);T.projectionMatrix.copy(w.projectionMatrix),T.projectionMatrixInverse.copy(w.projectionMatrixInverse),A===null&&q.isPerspectiveCamera&&(A={camera:q,fov:q.fov,zoom:q.zoom}),X(q,T,Ct)};function X(q,at,gt){gt===null?q.matrix.copy(at.matrixWorld):(q.matrix.copy(gt.matrixWorld),q.matrix.invert(),q.matrix.multiply(at.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(at.projectionMatrix),q.projectionMatrixInverse.copy(at.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=xr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(T)},this.getCameraTexture=function(q){return m[q]};let tt=null;function J(q,at){if(h=at.getViewerPose(c||o),p=at,h!==null){const gt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Ct=!1;gt.length!==T.cameras.length&&(T.cameras.length=0,Ct=!0);for(let Vt=0;Vt<gt.length;Vt++){const $t=gt[Vt];let se=null;if(f!==null)se=f.getViewport($t);else{const mt=d.getViewSubImage(u,$t);se=mt.viewport,Vt===0&&(t.setRenderTargetTextures(y,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(y))}let st=N[Vt];st===void 0&&(st=new Gn,st.layers.enable(Vt),st.viewport=new Ne,N[Vt]=st),st.matrix.fromArray($t.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray($t.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(se.x,se.y,se.width,se.height),Vt===0&&(T.matrix.copy(st.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),Ct===!0&&T.cameras.push(st)}const ut=i.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();const Vt=d.getDepthInformation(gt[0]);Vt&&Vt.isValid&&Vt.texture&&g.init(Vt,i.renderState)}if(ut&&ut.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let Vt=0;Vt<gt.length;Vt++){const $t=gt[Vt].camera;if($t){let se=m[$t];se||(se=new Ou,m[$t]=se);const st=d.getCameraImage($t);se.sourceTexture=st}}}}for(let gt=0;gt<E.length;gt++){const Ct=b[gt],ut=E[gt];Ct!==null&&ut!==void 0&&ut.update(Ct,at,c||o)}tt&&tt(q,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),p=null}const Tt=new Ju;Tt.setAnimationLoop(J),this.setAnimationLoop=function(q){tt=q},this.dispose=function(){}}}const Fx=new we,ld=new ee;ld.set(-1,0,0,0,1,0,0,0,1);function Ux(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Yu(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,x,S,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,x,S):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===fn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===fn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const x=t.get(m),S=x.envMap,y=x.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ld),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=S*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===fn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){const x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ox(s,t,e,n){let i={},r={};function o(x,S){const y=S.program;n.uniformBlockBinding(x,y,i[x.id])}function a(x,S){let y=i[x.id];y===void 0&&(p(x),y=l(x),i[x.id]=y,x.addEventListener("dispose",g));const E=S.program;n.updateUBOMapping(x,E);const b=t.render.frame;r[x.id]!==b&&(c(x),r[x.id]=b)}function l(x){const S=s.createBuffer(),y=x.__size,E=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,y,E),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function c(x){const S=i[x.id],y=x.uniforms,E=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let b=0,v=y.length;b<v;b++){const M=y[b];if(Array.isArray(M))for(let A=0,w=M.length;A<w;A++)h(M[A],b,A,E);else h(M,b,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(x,S,y,E){if(u(x,S,y,E)===!0){const b=x.__offset,v=x.value;if(Array.isArray(v)){let M=0;for(let A=0;A<v.length;A++){const w=v[A],P=_(w,!0);d(w,x.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,x.__data)}}function d(x,S,y){typeof x=="number"||typeof x=="boolean"?S[y]=x:x.isMatrix3?(S[y]=x.elements[0],S[y+1]=x.elements[1],S[y+2]=x.elements[2],S[y+3]=0,S[y+4]=x.elements[3],S[y+5]=x.elements[4],S[y+6]=x.elements[5],S[y+7]=0,S[y+8]=x.elements[6],S[y+9]=x.elements[7],S[y+10]=x.elements[8],S[y+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-y),y):x.toArray(S,y)}function u(x,S,y,E){const b=x.value,v=S+"_"+y;if(Array.isArray(b)){E[v]===void 0&&(E[v]=[]);const M=E[v];let A=!1;for(let w=0;w<b.length;w++)f(b[w],M,w)===!0&&(A=!0);return A}return f(b,E,v)}function f(x,S,y){if(S[y]===void 0)return typeof x=="number"||typeof x=="boolean"?S[y]=x:ArrayBuffer.isView(x)?S[y]=x.slice():S[y]=x.clone(),!0;{const E=S[y];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return S[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function p(x){const S=x.uniforms;let y=0;const E=16;for(let v=0,M=S.length;v<M;v++){const A=Array.isArray(S[v])?S[v]:[S[v]];for(let w=0,P=A.length;w<P;w++){const N=A[w],T=Array.isArray(N.value)?N.value:[N.value],I=Array.isArray(S[v])||Array.isArray(N.value);let D=y;for(let O=0,H=T.length;O<H;O++){const G=T[O],X=_(G,I),tt=y%E,J=tt%X.boundary,Tt=tt+J;y+=J,Tt!==0&&E-Tt<X.storage&&(y+=E-Tt),O===0&&(D=y),y+=X.storage}const F=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new F((y-D)/Float32Array.BYTES_PER_ELEMENT),N.__offset=D}}const b=y%E;return b>0&&(y+=E-b),x.__size=y,x.__cache={},this}function _(x,S){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(x){const S=x.target;S.removeEventListener("dispose",g),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function m(){for(const x in i)s.deleteBuffer(i[x]);i={},r={}}return{bind:o,update:a,dispose:m}}const zx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Zn=null;function Bx(){return Zn===null&&(Zn=new Zf(zx,16,16,es,ni),Zn.name="DFG_LUT",Zn.minFilter=xn,Zn.magFilter=xn,Zn.wrapS=vi,Zn.wrapT=vi,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}class Gx{constructor(t={}){const{canvas:e=af(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=En}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const _=f,g=new Set([Fl,Dl,Nl]),m=new Set([En,ei,gr,Fs,Ll,Il]),x=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]};let E=null,b=null;const v=[],M=[];let A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let P=!1,N=null,T=null,I=null,D=null;this._outputColorSpace=vn;let F=0,O=0,H=null,G=-1,X=null;const tt=new Ne,J=new Ne;let Tt=null;const q=new Jt(0);let at=0,gt=e.width,Ct=e.height,ut=1,Gt=null,ue=null;const Vt=new Ne(0,0,gt,Ct),$t=new Ne(0,0,gt,Ct);let se=!1;const st=new _r,mt=new Vl;let dt=!1,At=!1;const Mt=new we,Yt=new B,It=new Ne,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let jt=!1;function ce(){return H===null?ut:1}let V=n;function De(L,k){return e.getContext(L,k)}let re,Se,vt,Ae,kt,qt,U,R,W,ot,it,lt,St,nt,j,ht,Nt,z,et,$,pt,xt,yt;try{const L={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Rl}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),V===null){const k="webgl2";if(V=De(k,L),V===null)throw De(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(L){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),ve("WebGLRenderer: "+L.message),L}function Xt(){re=new kg(V),re.init(),pt=new Px(V,re),Se=new Ig(V,re,t,pt),vt=new Rx(V,re),Se.reversedDepthBuffer&&u&&vt.buffers.depth.setReversed(!0),T=V.createFramebuffer(),I=V.createFramebuffer(),D=V.createFramebuffer(),Ae=new qg(V),kt=new px,qt=new Cx(V,re,vt,kt,Se,pt,Ae),U=new Vg(w),R=new Wp(V),xt=new Pg(V,R),W=new Wg(V,R,Ae,xt),ot=new Zg(V,W,R,xt,Ae),z=new Yg(V,Se,qt),j=new Ng(kt),it=new fx(w,U,re,Se,xt,j),lt=new Ux(w,kt),St=new gx,nt=new Sx(re),Nt=new Cg(w,U,vt,ot,p,l),ht=new Ax(w,ot,Se),yt=new Ox(V,Ae,Se,vt),et=new Lg(V,re,Ae),$=new Xg(V,re,Ae),Ae.programs=it.programs,w.capabilities=Se,w.extensions=re,w.properties=kt,w.renderLists=St,w.shadowMap=ht,w.state=vt,w.info=Ae}_!==En&&(A=new $g(_,e.width,e.height,a,i,r));const ct=new Dx(w,V);this.xr=ct,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const L=re.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=re.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(L){L===void 0||L===ut||(ut=L,this.setSize(gt,Ct,!1))},this.getSize=function(L){return L.set(gt,Ct)},this.setSize=function(L,k,Q=!0){if(ct.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}gt=L,Ct=k,e.width=Math.floor(L*ut),e.height=Math.floor(k*ut),Q===!0&&(e.style.width=L+"px",e.style.height=k+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,L,k)},this.getDrawingBufferSize=function(L){return L.set(gt*ut,Ct*ut).floor()},this.setDrawingBufferSize=function(L,k,Q){gt=L,Ct=k,ut=Q,e.width=Math.floor(L*Q),e.height=Math.floor(k*Q),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,L,k)},this.setEffects=function(L){if(_===En){ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let k=0;k<L.length;k++)if(L[k].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(tt)},this.getViewport=function(L){return L.copy(Vt)},this.setViewport=function(L,k,Q,Y){L.isVector4?Vt.set(L.x,L.y,L.z,L.w):Vt.set(L,k,Q,Y),vt.viewport(tt.copy(Vt).multiplyScalar(ce()).round())},this.getScissor=function(L){return L.copy($t)},this.setScissor=function(L,k,Q,Y){L.isVector4?$t.set(L.x,L.y,L.z,L.w):$t.set(L,k,Q,Y),vt.scissor(J.copy($t).multiplyScalar(ce()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(L){vt.setScissorTest(se=L)},this.setOpaqueSort=function(L){Gt=L},this.setTransparentSort=function(L){ue=L},this.getClearColor=function(L){return L.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(L=!0,k=!0,Q=!0){let Y=0;if(L){let K=!1;if(H!==null){const wt=H.texture.format;K=g.has(wt)}if(K){const wt=H.texture.type,Ut=m.has(wt),Et=Nt.getClearColor(),Pt=Nt.getClearAlpha(),Wt=Et.r,Zt=Et.g,de=Et.b;Ut?(x[0]=Wt,x[1]=Zt,x[2]=de,x[3]=Pt,V.clearBufferuiv(V.COLOR,0,x)):(S[0]=Wt,S[1]=Zt,S[2]=de,S[3]=Pt,V.clearBufferiv(V.COLOR,0,S))}else Y|=V.COLOR_BUFFER_BIT}k&&(Y|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Y|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&V.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),N=L},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),A!==null&&A.dispose(),Nt.dispose(),St.dispose(),nt.dispose(),qt.dispose(),kt.dispose(),U.dispose(),ot.dispose(),W.dispose(),xt.dispose(),yt.dispose(),it.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",ri),ct.removeEventListener("sessionend",zi),Wn.stop()};function te(L){L.preventDefault(),No("WebGLRenderer: Context Lost."),P=!0}function Bt(){No("WebGLRenderer: Context Restored."),P=!1;const L=Ae.autoReset,k=ht.enabled,Q=ht.autoUpdate,Y=ht.needsUpdate,K=ht.type;Xt(),Ae.autoReset=L,ht.enabled=k,ht.autoUpdate=Q,ht.needsUpdate=Y,ht.type=K}function bt(L){ve("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ie(L){const k=L.target;k.removeEventListener("dispose",ie),ze(k)}function ze(L){Mn(L),kt.remove(L)}function Mn(L){const k=kt.get(L).programs;k!==void 0&&(k.forEach(function(Q){it.releaseProgram(Q)}),(L.isShaderMaterial||L.isNodeMaterial)&&it.releaseShaderCache(L))}this.renderBufferDirect=function(L,k,Q,Y,K,wt){k===null&&(k=Qt);const Ut=K.isMesh&&K.matrixWorld.determinantAffine()<0,Et=ke(L,k,Q,Y,K);vt.setMaterial(Y,Ut);let Pt=Q.index,Wt=1;if(Y.wireframe===!0){if(Pt=W.getWireframeAttribute(Q),Pt===void 0)return;Wt=2}const Zt=Q.drawRange,de=Q.attributes.position;let Ht=Zt.start*Wt,he=(Zt.start+Zt.count)*Wt;wt!==null&&(Ht=Math.max(Ht,wt.start*Wt),he=Math.min(he,(wt.start+wt.count)*Wt)),Pt!==null?(Ht=Math.max(Ht,0),he=Math.min(he,Pt.count)):de!=null&&(Ht=Math.max(Ht,0),he=Math.min(he,de.count));const Be=he-Ht;if(Be<0||Be===1/0)return;xt.setup(K,Y,Et,Q,Pt);let Re,Te=et;if(Pt!==null&&(Re=R.get(Pt),Te=$,Te.setIndex(Re)),K.isMesh)Y.wireframe===!0?(vt.setLineWidth(Y.wireframeLinewidth*ce()),Te.setMode(V.LINES)):Te.setMode(V.TRIANGLES);else if(K.isLine){let nn=Y.linewidth;nn===void 0&&(nn=1),vt.setLineWidth(nn*ce()),K.isLineSegments?Te.setMode(V.LINES):K.isLineLoop?Te.setMode(V.LINE_LOOP):Te.setMode(V.LINE_STRIP)}else K.isPoints?Te.setMode(V.POINTS):K.isSprite&&Te.setMode(V.TRIANGLES);if(K.isBatchedMesh)if(re.get("WEBGL_multi_draw"))Te.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const nn=K._multiDrawStarts,Ot=K._multiDrawCounts,cn=K._multiDrawCount,ye=Pt?R.get(Pt).bytesPerElement:1,Bi=kt.get(Y).currentProgram.getUniforms();for(let sn=0;sn<cn;sn++)Bi.setValue(V,"_gl_DrawID",sn),Te.render(nn[sn]/ye,Ot[sn])}else if(K.isInstancedMesh)Te.renderInstances(Ht,Be,K.count);else if(Q.isInstancedBufferGeometry){const nn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ot=Math.min(Q.instanceCount,nn);Te.renderInstances(Ht,Be,Ot)}else Te.render(Ht,Be)};function Lr(L,k,Q,Y){N!==null&&L.isNodeMaterial&&N.setObject(Y,L),dt===!0&&j.setState(L,Q,!1),L.transparent===!0&&L.side===tn&&L.forceSinglePass===!1?(L.side=fn,L.needsUpdate=!0,Fe(L,k,Y),L.side=ji,L.needsUpdate=!0,Fe(L,k,Y),L.side=tn):Fe(L,k,Y)}this.compile=function(L,k,Q=null){Q===null&&(Q=L),N!==null&&N.renderStart(L,k,Q),b=nt.get(Q),b.init(k),M.push(b),Q.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),L!==Q&&L.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),b.setupLights(),N!==null&&N.updateLights(b.state.lightsArray),At=this.localClippingEnabled,dt=j.init(this.clippingPlanes,At),dt===!0&&j.setGlobalState(this.clippingPlanes,k),N!==null&&ht.render(b.state.shadowsArray,Q,k);const Y=new Set;return L.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const wt=K.material;if(wt)if(Array.isArray(wt))for(let Ut=0;Ut<wt.length;Ut++){const Et=wt[Ut];Lr(Et,Q,k,K),Y.add(Et)}else Lr(wt,Q,k,K),Y.add(wt)}),b=M.pop(),N!==null&&N.renderEnd(),Y},this.compileAsync=function(L,k,Q=null){const Y=this.compile(L,k,Q);return new Promise(K=>{function wt(){if(Y.forEach(function(Ut){const Pt=kt.get(Ut).currentProgram;(Pt===void 0||Pt.isReady())&&Y.delete(Ut)}),Y.size===0){K(L);return}setTimeout(wt,10)}re.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let ks=null;function ls(L){ks&&ks(L)}function ri(){Wn.stop()}function zi(){Wn.start()}const Wn=new Ju;Wn.setAnimationLoop(ls),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(L){ks=L,ct.setAnimationLoop(L),L===null?Wn.stop():Wn.start()},ct.addEventListener("sessionstart",ri),ct.addEventListener("sessionend",zi),this.render=function(L,k){if(k!==void 0&&k.isCamera!==!0){ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(L,k);const Q=ct.enabled===!0&&ct.isPresenting===!0,Y=A!==null&&(H===null||Q)&&A.begin(w,H);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(k),k=ct.getCamera()),L.isScene===!0&&L.onBeforeRender(w,L,k,H),b=nt.get(L,M.length),b.init(k),b.state.textureUnits=qt.getTextureUnits(),M.push(b),Mt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?mt.setFromArrayCamera(k):st.setFromProjectionMatrix(Mt,Hn,k.reversedDepth),At=this.localClippingEnabled,dt=j.init(this.clippingPlanes,At),E=St.get(L,v.length),E.init(),v.push(E),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){const Ut=w.xr.getDepthSensingMesh();Ut!==null&&rt(Ut,k,-1/0,w.sortObjects)}rt(L,k,0,w.sortObjects),E.finish(),N!==null&&N.updateLights(b.state.lightsArray),w.sortObjects===!0&&E.sort(Gt,ue),jt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,jt&&Nt.addToRenderList(E,L),this.info.autoReset===!0&&this.info.reset(),dt===!0&&j.beginShadows();const K=b.state.shadowsArray;if(ht.render(K,L,k),dt===!0&&j.endShadows(),(Y&&A.hasRenderPass())===!1){const Ut=E.opaque,Et=E.transmissive;if(b.setupLights(),k.isArrayCamera){const Pt=k.cameras;if(Et.length>0)for(let Wt=0,Zt=Pt.length;Wt<Zt;Wt++){const de=Pt[Wt];_t(Ut,Et,L,de)}jt&&Nt.render(L);for(let Wt=0,Zt=Pt.length;Wt<Zt;Wt++){const de=Pt[Wt];Z(E,L,de,de.viewport)}}else Et.length>0&&_t(Ut,Et,L,k),jt&&Nt.render(L),Z(E,L,k)}H!==null&&O===0&&(qt.updateMultisampleRenderTarget(H),qt.updateRenderTargetMipmap(H)),Y&&A.end(w),L.isScene===!0&&L.onAfterRender(w,L,k),xt.resetDefaultState(),G=-1,X=null,M.pop(),M.length>0?(b=M[M.length-1],qt.setTextureUnits(b.state.textureUnits),dt===!0&&j.setGlobalState(w.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,N!==null&&N.renderEnd()};function rt(L,k,Q,Y){if(L.visible===!1)return;if(L.layers.test(k.layers)){if(L.isGroup)Q=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(k);else if(L.isLight)b.pushLight(L),L.castShadow&&b.pushShadow(L);else if(L.isSprite){const Ut=k.isArrayCamera?mt:st;if(!L.frustumCulled||L.intersectsFrustum(Ut)){Y&&It.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Mt);const Et=ot.update(L),Pt=L.material;Pt.visible&&E.push(L,Et,Pt,Q,It.z,null,k)}}else if(L.isMesh||L.isLine||L.isPoints){const Ut=k.isArrayCamera?mt:st;if(!L.frustumCulled||L.intersectsFrustum(Ut)){const Et=ot.update(L),Pt=L.material;if(Y&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),It.copy(L.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),It.copy(Et.boundingSphere.center)),It.applyMatrix4(L.matrixWorld).applyMatrix4(Mt)),Array.isArray(Pt)){const Wt=Et.groups;for(let Zt=0,de=Wt.length;Zt<de;Zt++){const Ht=Wt[Zt],he=Pt[Ht.materialIndex];he&&he.visible&&E.push(L,Et,he,Q,It.z,Ht,k)}}else Pt.visible&&E.push(L,Et,Pt,Q,It.z,null,k)}}}const wt=L.children;for(let Ut=0,Et=wt.length;Ut<Et;Ut++)rt(wt[Ut],k,Q,Y)}function Z(L,k,Q,Y){const{opaque:K,transmissive:wt,transparent:Ut}=L;b.setupLightsView(Q),dt===!0&&j.setGlobalState(w.clippingPlanes,Q),Y&&vt.viewport(tt.copy(Y)),K.length>0&&Dt(K,k,Q),wt.length>0&&Dt(wt,k,Q),Ut.length>0&&Dt(Ut,k,Q),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function _t(L,k,Q,Y){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Y.id]===void 0){const Ht=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Y.id]=new ti(1,1,{generateMipmaps:!0,type:Ht?ni:En,minFilter:Ds,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}const wt=b.state.transmissionRenderTarget[Y.id],Ut=Y.viewport||tt;wt.setSize(Ut.z*w.transmissionResolutionScale,Ut.w*w.transmissionResolutionScale);const Et=w.getRenderTarget(),Pt=w.getActiveCubeFace(),Wt=w.getActiveMipmapLevel();w.setRenderTarget(wt),w.getClearColor(q),at=w.getClearAlpha(),at<1&&w.setClearColor(16777215,.5),w.clear(),jt&&Nt.render(Q);const Zt=w.toneMapping;w.toneMapping=_i;const de=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),b.setupLightsView(Y),dt===!0&&j.setGlobalState(w.clippingPlanes,Y),Dt(L,Q,Y),qt.updateMultisampleRenderTarget(wt),qt.updateRenderTargetMipmap(wt),re.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let he=0,Be=k.length;he<Be;he++){const Re=k[he],{object:Te,geometry:nn,material:Ot,group:cn}=Re;if(Ot.side===tn&&Te.layers.test(Y.layers)){const ye=Ot.side;Ot.side=fn,Ot.needsUpdate=!0,Me(Te,Q,Y,nn,Ot,cn),Ot.side=ye,Ot.needsUpdate=!0,Ht=!0}}Ht===!0&&(qt.updateMultisampleRenderTarget(wt),qt.updateRenderTargetMipmap(wt))}w.setRenderTarget(Et,Pt,Wt),w.setClearColor(q,at),de!==void 0&&(Y.viewport=de),w.toneMapping=Zt}function Dt(L,k,Q){const Y=k.isScene===!0?k.overrideMaterial:null;for(let K=0,wt=L.length;K<wt;K++){const Ut=L[K],{object:Et,geometry:Pt,group:Wt}=Ut;let Zt=Ut.material;Zt.allowOverride===!0&&Y!==null&&(Zt=Y),Et.layers.test(Q.layers)&&Me(Et,k,Q,Pt,Zt,Wt)}}function Me(L,k,Q,Y,K,wt){N!==null&&K.isNodeMaterial&&N.setObject(L,K),L.onBeforeRender(w,k,Q,Y,K,wt),L.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),K.onBeforeRender(w,k,Q,Y,L,wt),K.transparent===!0&&K.side===tn&&K.forceSinglePass===!1?(K.side=fn,K.needsUpdate=!0,w.renderBufferDirect(Q,k,Y,K,L,wt),K.side=ji,K.needsUpdate=!0,w.renderBufferDirect(Q,k,Y,K,L,wt),K.side=tn):w.renderBufferDirect(Q,k,Y,K,L,wt),L.onAfterRender(w,k,Q,Y,K,wt)}function oe(L){let k=0;for(const Q of L)Q.texture!==null&&k++;return k}function Fe(L,k,Q){k.isScene!==!0&&(k=Qt);const Y=kt.get(L),K=b.state.lights,wt=b.state.shadowsArray,Ut=K.state.version,Et=it.getParameters(L,K.state,wt,k,Q,b.state.lightProbeGridArray),Pt=it.getProgramCacheKey(Et);let Wt=Y.programs;Y.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?k.environment:null,Y.fog=k.fog;const Zt=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;Y.envMap=U.get(L.envMap||Y.environment,Zt),Y.envMapRotation=Y.environment!==null&&L.envMap===null?k.environmentRotation:L.envMapRotation,Wt===void 0&&(L.addEventListener("dispose",ie),Wt=new Map,Y.programs=Wt,Y.programVariants=new Map);let de=Wt.get(Pt);if(de!==void 0){if(Y.currentProgram===de&&Y.lightsStateVersion===Ut)return ne(L,Et),de}else Et.uniforms=it.getUniforms(L),N!==null&&L.isNodeMaterial&&N.build(L,Q,Et),L.onBeforeCompile(Et,w),de=it.acquireProgram(Et,Pt),Wt.set(Pt,de),Y.uniforms=Et.uniforms;const Ht=Y.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ht.clippingPlanes=j.uniform),ne(L,Et),Y.needsLights=en(L),Y.lightsStateVersion=Ut,Y.needsLights&&(Ht.ambientLightColor.value=K.state.ambient,Ht.sunLights.value=K.state.sun,Ht.sunLightShadows.value=K.state.sunShadow,Ht.directionalLights.value=K.state.directional,Ht.directionalLightShadows.value=K.state.directionalShadow,Ht.spotLights.value=K.state.spot,Ht.spotLightShadows.value=K.state.spotShadow,Ht.rectAreaLights.value=K.state.rectArea,Ht.ltc_1.value=K.state.rectAreaLTC1,Ht.ltc_2.value=K.state.rectAreaLTC2,Ht.pointLights.value=K.state.point,Ht.pointLightShadows.value=K.state.pointShadow,Ht.hemisphereLights.value=K.state.hemi,Ht.sunShadowMatrix.value=K.state.sunShadowMatrix,Ht.sunShadowCascade.value=K.state.sunShadowCascade,Ht.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ht.spotLightMatrix.value=K.state.spotLightMatrix,Ht.spotLightMap.value=K.state.spotLightMap,Ht.pointShadowMatrix.value=K.state.pointShadowMatrix),Y.numLightProbeGrids=oe(b.state.lightProbeGridArray),Y.currentProgram=de,Y.uniformsList=null,de}function mn(L,k,Q,Y,K){const wt=kt.get(L),Ut=wt.currentProgram.id+","+Y+","+K;let Et=wt.programVariants.get(Ut);return Et===void 0?(Et=Fe(L,k,Q),wt.programVariants.set(Ut,Et)):(wt.currentProgram=Et,wt.uniformsList=null,wt.outputColorSpace=Y,wt.toneMapping=K),Et}function $e(L){if(L.uniformsList===null){const k=L.currentProgram.getUniforms();L.uniformsList=To.seqWithValue(k.seq,L.uniforms)}return L.uniformsList}function ne(L,k){const Q=kt.get(L);Q.outputColorSpace=k.outputColorSpace,Q.batching=k.batching,Q.batchingColor=k.batchingColor,Q.instancing=k.instancing,Q.instancingColor=k.instancingColor,Q.instancingMorph=k.instancingMorph,Q.skinning=k.skinning,Q.morphTargets=k.morphTargets,Q.morphNormals=k.morphNormals,Q.morphColors=k.morphColors,Q.morphTargetsCount=k.morphTargetsCount,Q.numClippingPlanes=k.numClippingPlanes,Q.numIntersection=k.numClipIntersection,Q.vertexAlphas=k.vertexAlphas,Q.vertexTangents=k.vertexTangents,Q.toneMapping=k.toneMapping}function ke(L,k,Q,Y,K){k.isScene!==!0&&(k=Qt),qt.resetTextureUnits();const wt=k.fog,Ut=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?k.environment:null,Et=H===null?w.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:pe.workingColorSpace,Pt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Wt=U.get(Y.envMap||Ut,Pt),Zt=Y.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,de=!!Q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ht=!!Q.morphAttributes.position,he=!!Q.morphAttributes.normal,Be=!!Q.morphAttributes.color;let Re=_i;Y.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Re=w.toneMapping);const Te=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,nn=Te!==void 0?Te.length:0,Ot=kt.get(Y),cn=b.state.lights;if(dt===!0&&(At===!0||L!==X)){const Le=L===X&&Y.id===G;j.setState(Y,L,Le)}let ye=!1,Bi=!1;Y.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==cn.state.version||K.isBatchedMesh&&Ot.batching===!1||!K.isBatchedMesh&&Ot.batching===!0||K.isBatchedMesh&&Ot.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ot.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ot.instancing===!1||!K.isInstancedMesh&&Ot.instancing===!0||K.isSkinnedMesh&&Ot.skinning===!1||!K.isSkinnedMesh&&Ot.skinning===!0||K.isInstancedMesh&&Ot.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ot.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ot.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ot.instancingMorph===!1&&K.morphTexture!==null||Ot.envMap!==Wt||Y.fog===!0&&Ot.fog!==wt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==j.numPlanes||Ot.numIntersection!==j.numIntersection)||Ot.vertexAlphas!==Zt||Ot.vertexTangents!==de||Ot.morphTargets!==Ht||Ot.morphNormals!==he||Ot.morphColors!==Be||Ot.morphTargetsCount!==nn||Ot.numLightProbeGrids!==oe(b.state.lightProbeGridArray)?ye=!0:(Ot.outputColorSpace!==Et||Ot.toneMapping!==Re)&&(Bi=!0):(ye=!0,Ot.__version=Y.version);let sn=Ot.currentProgram;(ye===!0||Bi===!0)&&(sn=Bi===!0?mn(Y,k,K,Et,Re):Fe(Y,k,K),N&&Y.isNodeMaterial&&N.onUpdateProgram(Y,sn,Ot));let Ir=!1,Ei=!1,Gi=!1;const ge=sn.getUniforms(),Je=Ot.uniforms;if(vt.useProgram(sn.program)&&(Ir=!0,Ei=!0,Gi=!0),Y.id!==G&&(G=Y.id,Ei=!0),Ir||X!==L){vt.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),ge.setValue(V,"projectionMatrix",L.projectionMatrix),ge.setValue(V,"viewMatrix",L.matrixWorldInverse);const qe=ge.map.cameraPosition;qe!==void 0&&qe.setValue(V,Yt.setFromMatrixPosition(L.matrixWorld)),Se.logarithmicDepthBuffer&&ge.setValue(V,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ge.setValue(V,"isOrthographic",L.isOrthographicCamera===!0),X!==L&&(X=L,Ei=!0,Gi=!0)}if(Ot.needsLights&&(cn.state.sunShadowMap.length>0&&ge.setValue(V,"sunShadowMap",cn.state.sunShadowMap,qt),cn.state.directionalShadowMap.length>0&&ge.setValue(V,"directionalShadowMap",cn.state.directionalShadowMap,qt),cn.state.spotShadowMap.length>0&&ge.setValue(V,"spotShadowMap",cn.state.spotShadowMap,qt),cn.state.pointShadowMap.length>0&&ge.setValue(V,"pointShadowMap",cn.state.pointShadowMap,qt)),K.isSkinnedMesh){ge.setOptional(V,K,"bindMatrix"),ge.setOptional(V,K,"bindMatrixInverse");const Le=K.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),ge.setValue(V,"boneTexture",Le.boneTexture,qt))}K.isBatchedMesh&&(ge.setOptional(V,K,"batchingTexture"),ge.setValue(V,"batchingTexture",K._matricesTexture,qt),ge.setOptional(V,K,"batchingIdTexture"),ge.setValue(V,"batchingIdTexture",K._indirectTexture,qt),ge.setOptional(V,K,"batchingColorTexture"),K._colorsTexture!==null&&ge.setValue(V,"batchingColorTexture",K._colorsTexture,qt));const Nn=Q.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&z.update(K,Q,sn),(Ei||Ot.receiveShadow!==K.receiveShadow)&&(Ot.receiveShadow=K.receiveShadow,ge.setValue(V,"receiveShadow",K.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&k.environment!==null&&(Je.envMapIntensity.value=k.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=Bx()),Ei){if(ge.setValue(V,"toneMappingExposure",w.toneMappingExposure),Ot.needsLights&&yn(Je,Gi),wt&&Y.fog===!0&&lt.refreshFogUniforms(Je,wt),lt.refreshMaterialUniforms(Je,Y,ut,Ct,b.state.transmissionRenderTarget[L.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){const Le=y;let qe=0;for(const Xn of b.state.lightProbeGridArray)Xn.texture!==null&&(Le.textures[qe]=Xn.texture,Le.min[qe]=Xn.boundingBox.min,Le.max[qe]=Xn.boundingBox.max,Le.resolution[qe]=Xn.resolution,Le.intensity[qe]=Xn.intensity,qe++);for(const Xn in Le)Le[Xn].length=qe;Je.probesSH.value=Le.textures,Je.probesMin.value=Le.min,Je.probesMax.value=Le.max,Je.probesResolution.value=Le.resolution,Je.probesIntensity.value=Le.intensity}To.upload(V,$e(Ot),Je,qt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(To.upload(V,$e(Ot),Je,qt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ge.setValue(V,"center",K.center),ge.setValue(V,"modelViewMatrix",K.modelViewMatrix),ge.setValue(V,"normalMatrix",K.normalMatrix),ge.setValue(V,"modelMatrix",K.matrixWorld),Y.uniformsGroups!==void 0){const Le=Y.uniformsGroups;for(let qe=0,Xn=Le.length;qe<Xn;qe++){const lc=Le[qe];yt.update(lc,sn),yt.bind(lc,sn)}}return sn}function yn(L,k){L.ambientLightColor.needsUpdate=k,L.sunLights.needsUpdate=k,L.sunLightShadows.needsUpdate=k,L.directionalLights.needsUpdate=k,L.directionalLightShadows.needsUpdate=k,L.pointLights.needsUpdate=k,L.pointLightShadows.needsUpdate=k,L.spotLights.needsUpdate=k,L.spotLightShadows.needsUpdate=k,L.rectAreaLights.needsUpdate=k,L.hemisphereLights.needsUpdate=k}function en(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(L,k,Q){const Y=kt.get(L);Y.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),kt.get(L.texture).__webglTexture=k,kt.get(L.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:Q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,k){const Q=kt.get(L);Q.__webglFramebuffer=k,Q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(L,k=0,Q=0){H=L,F=k,O=Q;let Y=null,K=!1,wt=!1;if(L){const Et=kt.get(L);if(Et.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(V.FRAMEBUFFER,Et.__webglFramebuffer),tt.copy(L.viewport),J.copy(L.scissor),Tt=L.scissorTest,vt.viewport(tt),vt.scissor(J),vt.setScissorTest(Tt),G=-1;return}else if(Et.__webglFramebuffer===void 0)qt.setupRenderTarget(L);else if(Et.__hasExternalTextures)qt.rebindTextures(L,kt.get(L.texture).__webglTexture,kt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Zt=L.depthTexture;if(Et.__boundDepthTexture!==Zt){if(Zt!==null&&kt.has(Zt)&&(L.width!==Zt.image.width||L.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(L)}}const Pt=L.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(wt=!0);const Wt=kt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Wt[k])?Y=Wt[k][Q]:Y=Wt[k],K=!0):L.samples>0&&qt.useMultisampledRTT(L)===!1?Y=kt.get(L).__webglMultisampledFramebuffer:Array.isArray(Wt)?Y=Wt[Q]:Y=Wt,tt.copy(L.viewport),J.copy(L.scissor),Tt=L.scissorTest}else tt.copy(Vt).multiplyScalar(ut).round(),J.copy($t).multiplyScalar(ut).round(),Tt=se;if(Q!==0&&(Y=T),vt.bindFramebuffer(V.FRAMEBUFFER,Y)&&vt.drawBuffers(L,Y),vt.viewport(tt),vt.scissor(J),vt.setScissorTest(Tt),K){const Et=kt.get(L.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+k,Et.__webglTexture,Q)}else if(wt){const Et=k;for(let Pt=0;Pt<L.textures.length;Pt++){const Wt=kt.get(L.textures[Pt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Pt,Wt.__webglTexture,Q,Et)}}else if(L!==null&&Q!==0){const Et=kt.get(L.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Et.__webglTexture,Q)}G=-1};function Sn(L){const k=kt.get(L);return(k.__readFormat!==L.format||k.__readType!==L.type)&&(k.__readFormat=L.format,k.__readType=L.type,k.__formatReadable=Se.textureFormatReadable(L.format),k.__typeReadable=Se.textureTypeReadable(L.type)),k}this.readRenderTargetPixels=function(L,k,Q,Y,K,wt,Ut,Et=0){if(!(L&&L.isWebGLRenderTarget)){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=kt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ut!==void 0&&(Pt=Pt[Ut]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){const Wt=vt.getBoundFramebuffer(V.READ_FRAMEBUFFER);vt.bindFramebuffer(V.READ_FRAMEBUFFER,Pt);try{const Zt=L.textures[Et],de=Zt.format,Ht=Zt.type;L.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Et);const he=Sn(Zt);if(he.__formatReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(he.__typeReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=L.width-Y&&Q>=0&&Q<=L.height-K&&V.readPixels(k,Q,Y,K,pt.convert(de),pt.convert(Ht),wt)}finally{vt.bindFramebuffer(V.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(L,k,Q,Y,K,wt,Ut,Et=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=kt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ut!==void 0&&(Pt=Pt[Ut]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(k>=0&&k<=L.width-Y&&Q>=0&&Q<=L.height-K){const Wt=vt.getBoundFramebuffer(V.READ_FRAMEBUFFER);vt.bindFramebuffer(V.READ_FRAMEBUFFER,Pt);const Zt=L.textures[Et],de=Zt.format,Ht=Zt.type;L.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Et);const he=Sn(Zt);if(he.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(he.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Be=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Be),V.bufferData(V.PIXEL_PACK_BUFFER,wt.byteLength,V.STREAM_READ),V.readPixels(k,Q,Y,K,pt.convert(de),pt.convert(Ht),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(V.READ_FRAMEBUFFER,Wt);const Re=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await lf(V,Re,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Be),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,wt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Be),V.deleteSync(Re),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,k=null,Q=0){const Y=Math.pow(2,-Q),K=Math.floor(L.image.width*Y),wt=Math.floor(L.image.height*Y),Ut=k!==null?k.x:0,Et=k!==null?k.y:0;qt.setTexture2D(L,0),vt.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,Q,0,0,Ut,Et,K,wt),vt.unbindTexture()},this.copyTextureToTexture=function(L,k,Q=null,Y=null,K=0,wt=0){let Ut,Et,Pt,Wt,Zt,de,Ht,he,Be;const Re=L.isCompressedTexture?L.mipmaps[wt]:L.image;if(Q!==null)Ut=Q.max.x-Q.min.x,Et=Q.max.y-Q.min.y,Pt=Q.isBox3?Q.max.z-Q.min.z:1,Wt=Q.min.x,Zt=Q.min.y,de=Q.isBox3?Q.min.z:0;else{const ge=Math.pow(2,-K);Ut=Math.floor(L.width*ge),Et=Math.floor(L.height*ge),L.isDataArrayTexture?Pt=Re.depth:L.isData3DTexture?Pt=Math.floor(Re.depth*ge):Pt=1,Wt=0,Zt=0,de=0}Y!==null?(Ht=Y.x,he=Y.y,Be=Y.z):(Ht=0,he=0,Be=0);const Te=pt.convert(k.format),nn=pt.convert(k.type);let Ot;k.isData3DTexture?(qt.setTexture3D(k,0),Ot=V.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(qt.setTexture2DArray(k,0),Ot=V.TEXTURE_2D_ARRAY):(qt.setTexture2D(k,0),Ot=V.TEXTURE_2D),vt.activeTexture(V.TEXTURE0),vt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,k.flipY),vt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),vt.pixelStorei(V.UNPACK_ALIGNMENT,k.unpackAlignment);const cn=vt.getParameter(V.UNPACK_ROW_LENGTH),ye=vt.getParameter(V.UNPACK_IMAGE_HEIGHT),Bi=vt.getParameter(V.UNPACK_SKIP_PIXELS),sn=vt.getParameter(V.UNPACK_SKIP_ROWS),Ir=vt.getParameter(V.UNPACK_SKIP_IMAGES);vt.pixelStorei(V.UNPACK_ROW_LENGTH,Re.width),vt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Re.height),vt.pixelStorei(V.UNPACK_SKIP_PIXELS,Wt),vt.pixelStorei(V.UNPACK_SKIP_ROWS,Zt),vt.pixelStorei(V.UNPACK_SKIP_IMAGES,de);const Ei=L.isDataArrayTexture||L.isData3DTexture,Gi=k.isDataArrayTexture||k.isData3DTexture;if(L.isDepthTexture){const ge=kt.get(L),Je=kt.get(k),Nn=kt.get(ge.__renderTarget),Le=kt.get(Je.__renderTarget);vt.bindFramebuffer(V.READ_FRAMEBUFFER,Nn.__webglFramebuffer),vt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let qe=0;qe<Pt;qe++)Ei&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,kt.get(L).__webglTexture,K,de+qe),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,kt.get(k).__webglTexture,wt,Be+qe)),V.blitFramebuffer(Wt,Zt,Wt+Ut,Zt+Et,Ht,he,Ht+Ut,he+Et,V.DEPTH_BUFFER_BIT,V.NEAREST);vt.bindFramebuffer(V.READ_FRAMEBUFFER,null),vt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(K!==0||L.isRenderTargetTexture||kt.has(L)){const ge=kt.get(L),Je=kt.get(k);vt.bindFramebuffer(V.READ_FRAMEBUFFER,I),vt.bindFramebuffer(V.DRAW_FRAMEBUFFER,D);for(let Nn=0;Nn<Pt;Nn++)Ei?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ge.__webglTexture,K,de+Nn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ge.__webglTexture,K),Gi?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Je.__webglTexture,wt,Be+Nn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Je.__webglTexture,wt),K!==0?V.blitFramebuffer(Wt,Zt,Wt+Ut,Zt+Et,Ht,he,Ht+Ut,he+Et,V.COLOR_BUFFER_BIT,V.NEAREST):Gi?V.copyTexSubImage3D(Ot,wt,Ht,he,Be+Nn,Wt,Zt,Ut,Et):V.copyTexSubImage2D(Ot,wt,Ht,he,Wt,Zt,Ut,Et);vt.bindFramebuffer(V.READ_FRAMEBUFFER,null),vt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Gi?L.isDataTexture||L.isData3DTexture?V.texSubImage3D(Ot,wt,Ht,he,Be,Ut,Et,Pt,Te,nn,Re.data):k.isCompressedArrayTexture?V.compressedTexSubImage3D(Ot,wt,Ht,he,Be,Re.width,Re.height,Pt,Te,Re.data):V.texSubImage3D(Ot,wt,Ht,he,Be,Ut,Et,Pt,Te,nn,Re):L.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,wt,Ht,he,Ut,Et,Te,nn,Re.data):L.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,wt,Ht,he,Re.width,Re.height,Te,Re.data):V.texSubImage2D(V.TEXTURE_2D,wt,Ht,he,Ut,Et,Te,nn,Re);vt.pixelStorei(V.UNPACK_ROW_LENGTH,cn),vt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ye),vt.pixelStorei(V.UNPACK_SKIP_PIXELS,Bi),vt.pixelStorei(V.UNPACK_SKIP_ROWS,sn),vt.pixelStorei(V.UNPACK_SKIP_IMAGES,Ir),wt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&V.generateMipmap(Ot),vt.unbindTexture()},this.initRenderTarget=function(L){kt.get(L).__webglFramebuffer===void 0&&qt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?qt.setTextureCube(L,0):L.isData3DTexture?qt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?qt.setTexture2DArray(L,0):qt.setTexture2D(L,0),vt.unbindTexture()},this.resetState=function(){F=0,O=0,H=null,vt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}}const $l=[{name:"Rosso Corsa",hex:"#d5122b"},{name:"Crimson Kiss",hex:"#9e1235"},{name:"Raspberry Riot",hex:"#d81b60"},{name:"Hot Coral",hex:"#ff5d5d"},{name:"Tangerine Fury",hex:"#ff6a1a"},{name:"Papaya Crush",hex:"#ff9138"},{name:"Solar Flare",hex:"#ffc21a"},{name:"Saffron Gold",hex:"#e0a100"},{name:"Champagne Fizz",hex:"#e8d2a6"},{name:"Ivory Pearl",hex:"#f3ecd9"},{name:"Arctic White",hex:"#f4f8ff"},{name:"Platinum Mist",hex:"#d7dde3"},{name:"Silver Lining",hex:"#aeb8c4"},{name:"Titanium Grey",hex:"#7f8b9b"},{name:"Nardo Grey",hex:"#9aa1a8"},{name:"Gunmetal",hex:"#4b5565"},{name:"Graphite Night",hex:"#2a303b"},{name:"Obsidian",hex:"#0d1117"},{name:"Midnight Navy",hex:"#101d4a"},{name:"Cobalt Dream",hex:"#173fc9"},{name:"Azure Coast",hex:"#1976f2"},{name:"Neon Sky",hex:"#28b8ff"},{name:"Ice Cyan",hex:"#7fe3f2"},{name:"Aqua Glow",hex:"#0fc9c2"},{name:"Turquoise Wave",hex:"#10a6a0"},{name:"Sea Foam",hex:"#8ee0c4"},{name:"Mint Ice",hex:"#6fd6a8"},{name:"Emerald Rush",hex:"#18a558"},{name:"Racing Green",hex:"#0c5b3c"},{name:"Forest Moss",hex:"#385b33"},{name:"Olive Drab",hex:"#69753a"},{name:"Lime Surge",hex:"#95dc24"},{name:"Chartreuse",hex:"#c7e637"},{name:"Lemon Drop",hex:"#f1ee4f"},{name:"Sandstorm",hex:"#d8b27c"},{name:"Rose Gold",hex:"#e39b8c"},{name:"Desert Rose",hex:"#cc7f76"},{name:"Copper Bronze",hex:"#b26336"},{name:"Burnt Orange",hex:"#d44d1c"},{name:"Terracotta",hex:"#bd5a3c"},{name:"Chocolate",hex:"#5b3824"},{name:"Merlot",hex:"#681b30"},{name:"Plum Crazy",hex:"#7620a3"},{name:"Ultra Violet",hex:"#9b4dff"},{name:"Electric Indigo",hex:"#4a2df0"},{name:"Lavender Haze",hex:"#b295e6"},{name:"Periwinkle",hex:"#6e80d6"},{name:"Slate Blue",hex:"#4f6d91"},{name:"Steel Blue",hex:"#3b6da8"},{name:"Pacific Teal",hex:"#0d7f86"},{name:"Magenta Pop",hex:"#ff2aa3"},{name:"Bubblegum",hex:"#ff86bd"},{name:"Flamingo",hex:"#ff7096"},{name:"Deep Violet",hex:"#3e1d6e"},{name:"Mint Chrome",hex:"#b7f0de"},{name:"Sunset Bronze",hex:"#c98b4a"}],Mh={hex:"#ff5a2a"};if(new Set($l.map(s=>s.hex)).size!==56)throw new Error("NPC palette must contain 56 unique paints");const Cn={pier:{x:42,width:7,deckEndZ:100},start:{x:-63,z:26.2,yaw:Math.PI/2}},Aa={x:.78,y:.27,z:.43},Di={vertical:[{x:-84,width:12,z0:-102,z1:24,name:"West Avenue"},{x:-28,width:12,z0:-102,z1:24,name:"Palmetto Drive"},{x:28,width:12,z0:-102,z1:24,name:"Harbor Lane"},{x:84,width:12,z0:-102,z1:24,name:"East Avenue"},{x:-112,width:10,z0:-102,z1:24,name:"Outer West"},{x:112,width:10,z0:-102,z1:24,name:"Outer East"}],horizontal:[{z:24,width:16,x0:-118,x1:118,name:"Coastal Boulevard"},{z:-24,width:12,x0:-118,x1:118,name:"Chroma Street"},{z:-68,width:12,x0:-118,x1:118,name:"Palmetto Street"},{z:-102,width:12,x0:-118,x1:118,name:"Skyline Ridge"}]},Hx=[{x0:-78,x1:-34,z0:-18,z1:16,kind:"hotel"},{x0:-22,x1:22,z0:-18,z1:16,kind:"tower"},{x0:34,x1:78,z0:-18,z1:16,kind:"stunt"},{x0:-78,x1:-34,z0:-62,z1:-30,kind:"city"},{x0:-22,x1:22,z0:-62,z1:-30,kind:"park"},{x0:34,x1:78,z0:-62,z1:-30,kind:"city"},{x0:-78,x1:-34,z0:-96,z1:-74,kind:"skyline"},{x0:-22,x1:22,z0:-96,z1:-74,kind:"skyline"},{x0:34,x1:78,z0:-96,z1:-74,kind:"skyline"}],cd=[{id:"coast",name:"Coast Line",x:-22,y:2.35,z:26.2,rotY:Math.PI/2},{id:"stunt",name:"Stunt Lot Air",x:52,y:3.15,z:-8.5,rotY:0},{id:"plaza",name:"Chroma Plaza",x:13,y:2.35,z:10.5,rotY:0},{id:"beach",name:"Tide Pools",x:-48,y:2.35,z:45,rotY:.5},{id:"pier",name:"Sunset Pier",x:42,y:2.35,z:88,rotY:0},{id:"park",name:"Palmetto Park",x:8,y:2.35,z:-43.5,rotY:.65},{id:"west",name:"West Avenue",x:-84,y:2.35,z:-48,rotY:0},{id:"east",name:"East Avenue",x:84,y:2.35,z:-46,rotY:0},{id:"ridge",name:"Skyline Ridge",x:-56,y:2.35,z:-102,rotY:Math.PI/2},{id:"heights",name:"Heights Run",x:56,y:2.35,z:-102,rotY:Math.PI/2}];function hd(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Ve;l.morphTargetsRelative=a;let c=0;for(let h=0;h<s.length;++h){const d=s[h];let u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const d=[];for(let u=0;u<s.length;++u){const f=s[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=s[u].attributes.position.count}l.setIndex(d)}for(const h in r){const d=yh(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][u]);const p=yh(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function yh(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const d=h.isInterleavedBufferAttribute?Pn:h.gpuType;if(i===-1&&(i=d),i!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new _n(o,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){const _=h.getComponent(u,p);a.setComponent(u+d,p,_)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}const Vx=new Float64Array(1);new Int32Array(Vx.buffer);function ud(s){let t=s>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const je=(s,t,e)=>Math.min(e,Math.max(t,s)),Zi=(s,t,e)=>s+(t-s)*e,kx=(s,t,e,n)=>Zi(s,t,1-Math.exp(-4.2*n));function Xo(s){for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s}function dd(s){return s.attributes.normal||s.computeVertexNormals(),s.attributes.uv||s.setAttribute("uv",new _n(new Float32Array(s.attributes.position.count*2),2)),s}function Wx(s,t){const e=s.index?s.toNonIndexed():s.clone();dd(e);for(const o of Object.keys(e.attributes))["position","normal","uv"].includes(o)||e.deleteAttribute(o);const n=new Jt(t),i=e.attributes.position.count,r=new Float32Array(i*3);for(let o=0;o<i;o++)r[o*3]=n.r,r[o*3+1]=n.g,r[o*3+2]=n.b;return e.setAttribute("color",new _n(r,3)),e}function Ji(s){const t=s.filter(Boolean).map(({geo:n,color:i})=>Wx(n,i)),e=hd(t,!1);return t.forEach(n=>n.dispose()),e}function Xx(s){const t=s.filter(Boolean).map(n=>{const i=n.index?n.toNonIndexed():n.clone();return dd(i),i}),e=hd(t,!1);return t.forEach(n=>n.dispose()),e}function Ce(s,{pos:t=[0,0,0],rot:e=[0,0,0],scale:n=[1,1,1],quat:i=null,order:r="XYZ"}={}){const o=new we,a=i||new In().setFromEuler(new bi(e[0],e[1],e[2],r));return o.compose(new B(...t),a,new B(...n)),s.applyMatrix4(o),s}function Qs(s,t,e,n){const i=new B(...s),r=new B(...t),o=r.clone().sub(i),a=o.length(),l=new Ge(e,a,n),c=new In().setFromUnitVectors(new B(0,1,0),o.normalize()),h=new we().compose(i.clone().add(r).multiplyScalar(.5),c,new B(1,1,1));return l.applyMatrix4(h),l}function Ki(s,t,e,n,i=0,r=0){const o=new an(e,n);return o.rotateX(-Math.PI/2),o.rotateY(r),o.translate(s,i,t),o}function qo(s,t,e){const n=document.createElement("canvas");n.width=s,n.height=t;const i=n.getContext("2d");e(i,s,t);const r=new Qf(n);return r.colorSpace=vn,r.anisotropy=4,r}function Oo(s="rgba(255,255,255,1)",t="rgba(255,255,255,0)",e=128){return qo(e,e,(n,i,r)=>{const o=n.createRadialGradient(i/2,r/2,0,i/2,r/2,i/2);o.addColorStop(0,s),o.addColorStop(.35,s.replace(/[\d.]+\)$/,"0.55)")),o.addColorStop(1,t),n.fillStyle=o,n.fillRect(0,0,i,r)})}const js={color:"#ffbb92",near:105,far:430,oceanNear:50,oceanFar:360},zo=-.42,Pi=new B(Aa.x,Aa.y,Aa.z).normalize(),qx=`
  varying vec3 vDir;
  void main() {
    vDir = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Yx=`
  uniform vec3 uZenith;
  uniform vec3 uMid;
  uniform vec3 uHorizon;
  uniform vec3 uSunColor;
  uniform vec3 uSunDir;
  uniform vec3 uBelow;
  uniform float uTime;
  varying vec3 vDir;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
               mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * vnoise(p);
      p = p * 2.02 + vec2(11.7, 5.3);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;
    vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.18, h));
    col = mix(col, uZenith, smoothstep(0.12, 0.68, h));
    if (h < 0.0) col = mix(uHorizon, uBelow, smoothstep(0.0, -0.07, h));

    float sd = max(dot(d, normalize(uSunDir)), 0.0);
    float band = exp(-abs(h) * 9.0);
    col = mix(col, uSunColor, clamp(pow(sd, 4.0) * 0.55 + pow(sd, 18.0) * 0.4, 0.0, 0.9) * band);
    col += uSunColor * pow(sd, 90.0) * 0.45;

    // Long golden-hour cloud streaks, stretched around the horizon.
    float az = atan(d.z, d.x);
    vec2 cuv = vec2(az * 1.25, h * 7.5);
    float cl = fbm(cuv + vec2(uTime * 0.004, 0.0));
    float cl2 = fbm(cuv * 2.3 + vec2(3.1 - uTime * 0.003, 1.7));
    float clouds = smoothstep(0.5, 0.8, cl * 0.74 + cl2 * 0.32);
    clouds *= smoothstep(0.025, 0.12, h) * (1.0 - smoothstep(0.32, 0.62, h));
    vec3 cloudCol = mix(vec3(1.0, 0.66, 0.52), vec3(1.0, 0.9, 0.83), smoothstep(0.05, 0.42, h));
    cloudCol = mix(cloudCol, uSunColor * 1.2, pow(sd, 2.5) * 0.65);
    // bright warm rim on the sun side of each cloud
    clouds *= 0.72;
    col = mix(col, cloudCol, clouds);

    float disc = smoothstep(0.99935, 0.99972, sd);
    col = mix(col, vec3(1.0, 0.95, 0.84) * 1.9, disc);

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,Zx=`
  uniform float uTime;
  varying vec3 vWorld;
  varying vec3 vNormalW;
  varying float vCrest;

  float waveH(vec2 p, float t) {
    float h = 0.0;
    h += sin(p.x * 0.105 + t * 0.85) * 0.115;
    h += sin(p.y * 0.19 - t * 1.15 + p.x * 0.05) * 0.075;
    h += sin((p.x + p.y) * 0.31 + t * 1.6) * 0.05;
    h += sin((p.x * 0.62 - p.y) * 0.52 - t * 2.0) * 0.03;
    return h;
  }

  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    float h = waveH(wp.xz, uTime);
    wp.y += h;
    float e = 0.9;
    float hx = waveH(wp.xz + vec2(e, 0.0), uTime);
    float hz = waveH(wp.xz + vec2(0.0, e), uTime);
    vNormalW = normalize(vec3(h - hx, e, h - hz));
    vCrest = h;
    vWorld = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Kx=`
  uniform float uTime;
  uniform vec3 uDeep;
  uniform vec3 uShallow;
  uniform vec3 uSky;
  uniform vec3 uHorizon;
  uniform vec3 uSunColor;
  uniform vec3 uSunDir;
  uniform vec3 uFogColor;
  uniform vec2 uFog;
  varying vec3 vWorld;
  varying vec3 vNormalW;
  varying float vCrest;

  void main() {
    vec3 n = normalize(vNormalW);
    float d1 = sin(vWorld.x * 1.55 + uTime * 2.1 + sin(vWorld.z * 1.1 + uTime * 1.2) * 1.5);
    float d2 = sin(vWorld.z * 2.05 - uTime * 1.75 + sin(vWorld.x * 0.8) * 1.6);
    float d3 = sin((vWorld.x + vWorld.z) * 3.1 + uTime * 2.7);
    n.x += (d1 * 0.05 + d3 * 0.025);
    n.z += (d2 * 0.06 - d3 * 0.02);
    n = normalize(n);

    vec3 V = normalize(cameraPosition - vWorld);
    float ndv = max(dot(n, V), 0.0);
    float fres = pow(1.0 - ndv, 4.0);

    vec3 water = mix(uDeep, uShallow, smoothstep(-0.12, 0.22, vCrest + 0.06) * 0.8);
    water += uShallow * 0.12;
    vec3 R = reflect(-V, n);
    R.y = abs(R.y);
    vec3 skyRef = mix(uHorizon, uSky, smoothstep(0.0, 0.55, R.y));
    vec3 col = mix(water, skyRef, clamp(0.2 + fres * 0.72, 0.0, 1.0));

    vec3 L = normalize(uSunDir);
    vec3 H = normalize(V + L);
    float nh = max(dot(n, H), 0.0);
    float sparkle = pow(nh, 420.0) * 5.0 + pow(nh, 90.0) * 0.55;
    float path = pow(max(dot(R, L), 0.0), 22.0);
    col += uSunColor * (sparkle + path * 0.7);

    // Gentle foam bands rolling into the beach and over the highest crests.
    float band = sin(vWorld.z * 0.95 - uTime * 1.25 + sin(vWorld.x * 0.085 + 0.6) * 2.2);
    float band2 = sin(vWorld.z * 1.65 - uTime * 1.7 + sin(vWorld.x * 0.19) * 1.7);
    float shore = smoothstep(63.0, 54.6, vWorld.z);
    float lines = smoothstep(0.72, 0.97, band * 0.5 + 0.5) * 0.85 + smoothstep(0.8, 0.98, band2 * 0.5 + 0.5) * 0.5;
    float foam = lines * shore * smoothstep(53.6, 54.8, vWorld.z);
    foam += smoothstep(0.215, 0.27, vCrest) * 0.22;
    foam = clamp(foam, 0.0, 0.9);
    col = mix(col, vec3(1.0, 0.95, 0.88), foam);

    float dist = length(cameraPosition - vWorld);
    float fogF = smoothstep(uFog.x, uFog.y, dist);
    col = mix(col, uFogColor, fogF);

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Qe(s){return new Jt(s)}function $x(s,t,{quality:e="high"}={}){const n=Qe(js.color);s.fog=new Gl(n,js.near,js.far),s.background=Qe("#ffb98f");const i={uZenith:{value:Qe("#153f86")},uMid:{value:Qe("#4f8ed6")},uHorizon:{value:Qe("#ffc493")},uSunColor:{value:Qe("#ffd39c")},uSunDir:{value:Pi.clone()},uBelow:{value:Qe("#eab18c")},uTime:{value:0}},r=new Ln(1,48,32),o=new ii({uniforms:i,vertexShader:qx,fragmentShader:Yx,side:fn,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1}),a=new me(r,o);a.scale.setScalar(900),a.frustumCulled=!1,a.renderOrder=-100,s.add(a);const l=Oo("rgba(255,226,180,1)","rgba(255,160,90,0)",256),c=new Hl({map:l,color:16767405,transparent:!0,opacity:.78,blending:Ui,depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1}),h=new Nu(c);h.scale.setScalar(270),h.renderOrder=-95,h.frustumCulled=!1,s.add(h);const d=new wr(t);d.compileEquirectangularShader();const u=new Cu,f=new me(new Ln(40,40,24),o);f.material=o,u.add(f);const p=new me(new Mr(39,32).rotateX(-Math.PI/2),new dn({color:Qe("#c69a78")}));p.position.y=-1.2,u.add(p);const _=["#ffe4c4","#a9d8ff","#ffc69a","#d7ecff"];[[-16,10,28,22,8],[22,14,-22,14,20],[8,22,18,26,6],[-26,16,4,8,16]].forEach(([G,X,tt,J,Tt],q)=>{const at=new me(new an(J,Tt),new dn({color:new Jt(_[q]).multiplyScalar(2.2),side:tn}));at.position.set(G,X,tt),at.lookAt(0,0,0),u.add(at)});const m=d.fromScene(u,.035,.1,120);s.environment=m.texture,s.environmentIntensity=.95,d.dispose(),u.traverse(G=>{G.geometry&&G.geometry.dispose()}),p.material.dispose();const x=new Bp(Qe("#b8d4ff"),Qe("#d8a278"),.62);s.add(x);const S=new Jc(Qe("#ffd2a4"),3.35);S.castShadow=!0;const y=e==="low"?1024:2048;S.shadow.mapSize.set(y,y),S.shadow.camera.near=1,S.shadow.camera.far=260,S.shadow.camera.left=-62,S.shadow.camera.right=62,S.shadow.camera.top=62,S.shadow.camera.bottom=-62,S.shadow.bias=-35e-5,S.shadow.normalBias=.05,s.add(S),s.add(S.target);const E=new Jc(Qe("#8fc2ff"),.55);E.position.set(-Pi.x*60,32,-Pi.z*60),s.add(E);const b=["#e6c99b","#e9cf9f","#e2c393","#edd4a8","#dfbf8e"],v=[];v.push({geo:Ki(0,-128,620,326,-.03),color:"#7d766c"}),v.push({geo:Ki(0,42.6,620,20.2,.02),color:"#e8cb9c"});for(let G=0;G<26;G++){const X=-150+G*53.7%300,tt=34.5+G*19.3%16.5,J=12+G*7.1%14,Tt=2.2+G*3.7%4.5;v.push({geo:Ki(X,tt,J,Tt,.024+G%3*.002,G%5*.05-.1),color:b[G%b.length]})}v.push({geo:Ki(0,51.9,620,1.9,.029),color:"#c2a57b"});const M=Math.atan2(1.45,4.7),A=new an(620,Math.hypot(4.7,1.45),1,1);A.rotateX(-Math.PI/2+M),A.translate(0,-.66,55.05),v.push({geo:A,color:"#b89a70"}),v.push({geo:Ki(0,80,700,60,-2.2),color:"#5d8c8c"});const w=new me(Ji(v),new Bn({vertexColors:!0,roughness:.93,metalness:0,envMapIntensity:.35}));w.receiveShadow=!0,w.name="land-beach",s.add(w),v.forEach(G=>G.geo.dispose());const P={uTime:{value:0},uDeep:{value:Qe("#0a3f78")},uShallow:{value:Qe("#1fb4c4")},uSky:{value:Qe("#6aa6e6")},uHorizon:{value:Qe("#ffc79b")},uSunColor:{value:Qe("#fff0d2")},uSunDir:{value:Pi.clone()},uFogColor:{value:n.clone()},uFog:{value:new ft(js.oceanNear,js.oceanFar)}},N=new an(1400,760,e==="low"?80:130,e==="low"?44:70);N.rotateX(-Math.PI/2);const T=new ii({uniforms:P,vertexShader:Zx,fragmentShader:Kx,fog:!1}),I=new me(N,T);I.position.set(0,zo,250),I.frustumCulled=!1,I.name="ocean",s.add(I);const D=new dn({color:Qe("#5b8fbf"),fog:!0}),F=new an(2600,1300);F.rotateX(-Math.PI/2);const O=new me(F,D);O.position.set(0,zo-.22,870),s.add(O);function H(G,X,tt,J){i.uTime.value=X,P.uTime.value=X,a.position.copy(tt.position),h.position.copy(tt.position).addScaledVector(Pi,760),J&&(S.position.set(J.x+Pi.x*120,J.y+Pi.y*120,J.z+Pi.z*120),S.target.position.set(J.x,J.y,J.z),S.target.updateMatrixWorld())}return{update:H,sun:S,hemi:x,sky:a,halo:h,ocean:I,fogColor:n,skyUniforms:i,oceanUniforms:P,shadowSize:y}}const Jx=ud(20260704);function Sh(s,t,e,n,i,r){s.beginPath(),s.moveTo(t+r,e),s.arcTo(t+n,e,t+n,e+i,r),s.arcTo(t+n,e+i,t,e+i,r),s.arcTo(t,e+i,t,e,r),s.arcTo(t,e,t+n,e,r),s.closePath()}const Qx={color:"#fff4e2",accent:"#ff7a4d",bg:"rgba(11,17,29,0.9)",border:null,sub:null,subColor:"#ffd9a8",italic:!0,weight:800,glow:!0,letterSpacing:4};function jx(s,t={}){const e={...Qx,...t},n=e.w??8,i=e.h??2,r=1024,o=je(Math.round(r*i/n),96,1024),a=qo(r,o,h=>{h.clearRect(0,0,r,o),e.bg&&(Sh(h,8,8,r-16,o-16,Math.min(30,o*.14)),h.fillStyle=e.bg,h.fill(),h.lineWidth=Math.max(4,o*.028),h.strokeStyle=e.border||e.accent,h.stroke());let d=o*.16,u=o*.86;if(e.sub){const E=Math.max(18,o*.125);h.font=`600 ${E}px "Space Grotesk", "Helvetica Neue", Arial, sans-serif`,h.textAlign="center",h.textBaseline="middle",h.fillStyle=e.subColor,"letterSpacing"in h&&(h.letterSpacing=`${Math.max(2,o*.025)}px`),h.fillText(e.sub,r/2,o*.2),d=o*.34,u=o*.84}const f=u-d,p=r*.86,_='"Bebas Neue", "Arial Narrow", Impact, "Helvetica Neue", sans-serif';let g=f*.95;const m=`${e.italic?"italic ":""}${e.weight} ${g}px ${_}`;h.font=m,"letterSpacing"in h&&(h.letterSpacing=`${e.letterSpacing*(o/256)}px`);const x=h.measureText(s).width;x>p&&(g*=p/x,h.font=`${e.italic?"italic ":""}${e.weight} ${g}px ${_}`),h.textAlign="center",h.textBaseline="middle";const S=(d+u)/2;e.glow&&(h.shadowColor=e.accent,h.shadowBlur=o*.11,h.fillStyle=e.color,h.fillText(s,r/2,S),h.fillText(s,r/2,S)),h.shadowBlur=0,h.fillStyle=e.color,h.fillText(s,r/2,S);const y=r*.22;h.fillStyle=e.accent,Sh(h,r/2-y/2,o*.89,y,Math.max(4,o*.024),4),h.fill()}),l=new dn({map:a,transparent:!0,alphaTest:.01,depthWrite:!1,toneMapped:!1,side:tn}),c=new me(new an(n,i),l);return c.renderOrder=3,c}function bh(s,t,e,n,i,r=6){const o=new B(...s),a=new B(...t),l=a.clone().sub(o),c=l.length(),h=new be(n,e,c,r,1),d=new In().setFromUnitVectors(new B(0,1,0),l.normalize()),u=new we().compose(o.clone().add(a).multiplyScalar(.5),d,new B(1,1,1));return h.applyMatrix4(u),{geo:h,color:i}}function t_(s,t,e){const n=s/2,i=t/2,r=-t/2,o=[-n,0,i],a=[n,0,i],l=[n,0,r],c=[-n,0,r],h=[n,e,r],d=[-n,e,r],u=[o,a,h,o,h,d,c,d,h,c,h,l,o,c,l,o,l,a,o,d,c,a,l,h],f=new Ve;return f.setAttribute("position",new xe(u.flat(),3)),f.computeVertexNormals(),f}function e_(s,{quality:t="high"}={}){const e={matte:[],gloss:[],emissive:[],foliage:[]},n=[],i=[],r=[],o=Jx;function a(A,w,P){e[A].push({geo:w,color:P})}function l(A,w,P,N,T,I,D,F,O=0){const H=new Ge(T,I,D);O&&H.rotateY(O),H.translate(w,P,N),a(A,H,F)}function c(A,w,P,N,T,I,D,F=0,O=0){const H=new an(T,I);O&&H.rotateX(O),F&&H.rotateY(F),H.translate(w,P,N),a(A,H,D)}function h(A,w,P,N,T,I,D=0){a("matte",Ki(A,w,P,N,T,D),I)}function d(A,w,P,N,T,{rotY:I=0,baseY:D=0,type:F="box",l:O=0}={}){n.push({type:F,x:A,z:w,w:P,d:N,l:O,h:T,rotY:I,baseY:D})}function u({x:A,z:w,w:P,l:N,h:T,rotY:I=0,color:D="#ffb23e"}){const O=t_(P,N,T-.048);I&&O.rotateY(I),O.translate(A,.055,w),a("matte",O,D);const H=Math.hypot(N,T),G=new an(P-.36,H-.26),X=new B(0,T,-N).normalize(),tt=new B(0,N,T).normalize(),J=new B(1,0,0),Tt=new we().makeBasis(J,X,tt);G.applyMatrix4(Tt),G.translate(0,T/2+.045,0),I&&G.rotateY(I),G.translate(A,.055,w),a("gloss",G,"#3a3f48");const q=Math.atan2(T,N);for(const at of[-1,1])for(let gt=0;gt<3;gt++){const Ct=(gt+.5)/3,ut=new Ge(.075,.15,N/6);ut.rotateX(q),ut.translate(at*(P/2+.01),.075+Ct*T*.9,(.5-Ct)*N*.88),I&&ut.rotateY(I),ut.translate(A,0,w),a("matte",ut,"#fff0c9")}d(A,w,P,0,T,{rotY:I,type:"ramp",l:N})}function f(A,{x:w,y:P,z:N,w:T=8,h:I=2,rotY:D=0,tiltX:F=0,...O}){const H=jx(A,{...O,w:T,h:I});return H.position.set(w,P,N),H.rotation.set(F,D,0),s.add(H),r.push(H),H}function p(A,w,{height:P=6.4,leanX:N=.4,leanZ:T=-.3,scale:I=1,collide:D=!0,baseY:F=.06}={}){const H=[];for(let q=0;q<=5;q++){const at=q/5;H.push([A+N*Math.pow(at,1.7),F+P*at,w+T*Math.pow(at,1.7)])}const G=["#7c5c3c","#8a6845","#735438","#84623f"];for(let q=0;q<5;q++){const gt=(.3-.14*(q/5))*I,Ct=(.3-.14*((q+1)/5))*I,ut=bh(H[q],H[q+1],gt*1.06,Ct,G[q%G.length]);a("matte",ut.geo,ut.color)}const X=H[5],tt=["#2f6d3c","#3b8042","#4a9046","#5da049","#357440"],J=9;for(let q=0;q<J;q++){const at=q/J*Math.PI*2+o()*.35,gt=(3.1+o()*1)*I,Ct=(.9+o()*.5)*I,ut=.55+o()*.4,Gt=new B(Math.cos(at),0,Math.sin(at)),ue=new B(-Math.sin(at),0,Math.cos(at)),Vt=[],$t=6;let se=null,st=null;for(let dt=0;dt<=$t;dt++){const At=dt/$t,Mt=At*gt,Yt=X[1]+ut*Math.sin(At*Math.PI*.82)-Ct*At*At*gt*.28,It=X[0]+Gt.x*Mt*.94,Qt=X[2]+Gt.z*Mt*.94,jt=(.07+.42*Math.pow(Math.sin(Math.PI*Math.min(1,At*1.04)),.75))*I*(1-.18*At),ce=[It-ue.x*jt,Yt-jt*.2,Qt-ue.z*jt],V=[It+ue.x*jt,Yt-jt*.2,Qt+ue.z*jt];dt>0&&Vt.push(...se,...st,...ce,...st,...V,...ce),se=ce,st=V}const mt=new Ve;mt.setAttribute("position",new xe(Vt,3)),mt.computeVertexNormals(),a("foliage",mt,tt[Math.floor(o()*tt.length)])}const Tt=new Ln(.34*I,7,5);Tt.translate(X[0],X[1]-.05,X[2]),a("matte",Tt,"#6c5a36");for(let q=0;q<3;q++){const at=q*2.1+.4,gt=new Ln(.17*I,6,5);gt.translate(X[0]+Math.cos(at)*.35*I,X[1]-.28*I,X[2]+Math.sin(at)*.35*I),a("matte",gt,"#5a3f26")}D&&d(A,w,.56,.56,Math.min(P,5),{baseY:0})}function _(A,w,P="#ff6b57",N=.03,T=1){const I=new be(.045*T,.055*T,2.6*T,6);I.translate(A,N+1.3*T,w),a("matte",I,"#f3ead9");const D=new Os(1.85*T,.72*T,10,1,!1);D.translate(A,N+2.72*T,w),a("matte",D,P);const F=new Os(1.9*T,.2*T,10,1,!0);F.translate(A,N+2.43*T,w),a("matte",F,"#fff5e8");const O=new Ln(.09*T,6,5);O.translate(A,N+3.1*T,w),a("emissive",O,"#ffe3b3")}function g(A,w,P=0,N="#f5f0e6"){const T=new Ge(.72,.14,1.95);T.rotateX(-.08),T.rotateY(P),T.translate(A,.36,w),a("matte",T,N);const I=new Ge(.72,.5,.14);I.rotateX(-.55),I.rotateY(P);const D=new B(0,.62,-1).applyAxisAngle(new B(0,1,0),P);I.translate(A+D.x,D.y,w+D.z),a("matte",I,N);const F=new Ge(.68,.035,.95);F.rotateX(-.08),F.rotateY(P),F.translate(A,.45,w+.35),a("matte",F,"#ff7e6b")}function m(A,w,P){_(A,w,P,.035,1),[[1.25,.5,.2],[-1.25,-.4,-.15]].forEach(([T,I,D],F)=>{if(F===1)return;const O=o()*.7-.35,H=A+T*Math.cos(O)-I*Math.sin(O),G=w+T*Math.sin(O)+I*Math.cos(O);g(H,G,O+Math.PI/2,"#f6f1e7");const X=Ki(H-.1,G+1.9,.95,1.8,.034,O);a("matte",X,["#19b3ad","#ffd24b","#ff7d94","#8e7bff"][Math.floor(o()*4)])})}function x(A,w,P,N,T){const I=new Ln(.36,8,5);I.scale(.34,2.3,.08),I.rotateZ(N),I.rotateY(P),I.translate(A,1.15,w),a("gloss",I,T)}function S(A,w,P=1.1,N=.8,T=1.1,I="#4d8c49",D=.05){const F=new ql(1,1);F.scale(P,N,T),F.rotateY(o()*3),F.translate(A,D+N*.72,w),a("foliage",F,I)}function y(A,w,P=0,N="#c9774f"){l("matte",A,.5,w,1.9,.12,.55,N,P);const T=new Ge(1.9,.5,.1);T.translate(0,.86,-.26),T.rotateY(P);const I=new B(0,0,-.26).applyAxisAngle(new B(0,1,0),P);T.translate(A-I.x,0,w-I.z),a("matte",T,N);for(const D of[-.8,.8]){const F=new Ge(.1,.48,.5);F.rotateY(P);const O=new B(D,0,0).applyAxisAngle(new B(0,1,0),P);F.translate(A+O.x,.26,w+O.z),a("matte",F,"#2c3038")}}function E(A,w,P=0,N=6.6){const T=new be(.16,.22,.5,8);T.translate(A,.3,w),a("matte",T,"#2c313a");const I=new be(.075,.115,N,8);I.translate(A,.5+N/2,w),a("matte",I,"#343a45");const D=new B(Math.cos(P),0,-Math.sin(P)),F=new B(A,.5+N,w),O=F.clone().addScaledVector(D,2).add(new B(0,.28,0)),H=[F.x,F.y,F.z],G=[O.x,O.y,O.z],X=bh(H,G,.065,.05,"#343a45",6);a("matte",X.geo,X.color);const tt=new Ge(1.15,.16,.42);tt.rotateY(P),tt.translate(O.x+D.x*.35,O.y,O.z+D.z*.35),a("matte",tt,"#252a32");const J=new Ge(.86,.07,.3);J.rotateY(P),J.translate(O.x+D.x*.35,O.y-.1,O.z+D.z*.35),a("emissive",J,"#ffe1a6")}function b(A,w,{hull:P="#f6efe2",accent:N="#ff6b57",sail:T="#fff3dd",yaw:I=.6,len:D=7.5}={}){const F=new xi,O=[],H=(q,at,gt,Ct,ut,Gt,ue)=>{const Vt=new Ge(Ct,ut,Gt);Vt.translate(q,at,gt),O.push({geo:Vt,color:ue})};H(0,.55,0,D,.85,2.3,P),H(0,.28,0,D*.72,.5,1.8,P),H(D*.5,.65,0,1.3,.3,1.5,P),H(0,1,0,D*.94,.14,2.36,N),H(-D*.12,1.75,0,D*.3,.9,1.5,"#fbf6ee");const G=new me(Ji(O),new Bn({vertexColors:!0,roughness:.35,metalness:.15,envMapIntensity:1.1}));O.forEach(q=>q.geo.dispose()),G.castShadow=!1,F.add(G);const X=new me(new be(.07,.09,10,6),new Bn({color:"#d8c9ae",roughness:.4,metalness:.4}));X.position.set(.4,6,0),F.add(X);const tt=new Ve;tt.setAttribute("position",new xe([.4,10.2,0,.4,1.6,0,-3.9,1.8,.2],3)),tt.computeVertexNormals();const J=new me(tt,new Bn({color:T,roughness:.8,side:tn,emissive:"#5a2f18",emissiveIntensity:.22}));F.add(J);const Tt=new Ve;Tt.setAttribute("position",new xe([.4,8.8,0,.4,1.5,0,3.9,1.6,.1],3)),Tt.computeVertexNormals(),F.add(new me(Tt,new Bn({color:"#ffe7c9",roughness:.8,side:tn}))),F.position.set(A,zo,w),F.rotation.y=I,s.add(F),i.push({group:F,baseY:zo,phase:o()*6.28,yaw:I})}function v(A){for(const w of i)w.group.position.y=w.baseY+Math.sin(A*.8+w.phase)*.09-.1,w.group.rotation.z=Math.sin(A*.62+w.phase)*.035,w.group.rotation.x=Math.cos(A*.5+w.phase*1.3)*.025,w.group.rotation.y=w.yaw+Math.sin(A*.13+w.phase)*.05}function M(){const A=new Bn({vertexColors:!0,roughness:.86,metalness:.02,envMapIntensity:.55}),w=new Bn({vertexColors:!0,roughness:.16,metalness:.8,envMapIntensity:1.45}),P=new dn({vertexColors:!0,toneMapped:!1,fog:!0}),N=new Bn({vertexColors:!0,roughness:.74,metalness:0,side:tn,envMapIntensity:.45}),T={matte:A,gloss:w,emissive:P,foliage:N},I={};for(const D of Object.keys(e)){if(!e[D].length)continue;const F=Ji(e[D]);e[D].forEach(H=>H.geo.dispose());const O=new me(F,T[D]);O.name=`world-${D}`,O.castShadow=D==="matte"||D==="gloss"||D==="foliage",O.receiveShadow=D==="matte"||D==="gloss"||D==="foliage",O.frustumCulled=!1,s.add(O),I[D]=O}return{meshes:I,mats:T}}return{buckets:e,colliders:n,boats:i,signs:r,rng:o,add:a,box:l,plane:c,quad:h,collider:d,ramp:u,sign:f,palm:p,umbrella:_,lounger:g,beachSet:m,surfboard:x,bush:S,bench:y,lamp:E,boat:b,update:v,finalize:M}}const Jl=["#16324a","#1d3d55","#122a40","#224a63","#193549"],Ql=["#ffd28c","#ffc370","#ffe0b0","#ffb65c","#ffd9a0","#ffc98a"],n_="#ffcf8a";function Gs(s,t){return s[Math.floor(t()*s.length)%s.length]}function Yo(s,t,e,n,i,r,o=.04){switch(s){case"S":return{px:t+r,pz:e+i/2+o,rotY:0};case"N":return{px:t-r,pz:e-i/2-o,rotY:Math.PI};case"E":return{px:t+n/2+o,pz:e-r,rotY:Math.PI/2};default:return{px:t-n/2-o,pz:e+r,rotY:-Math.PI/2}}}function ss(s,t,e,n,i,r,o,a,l,c=10){const h=new be(r,o,a,c,1);h.translate(e,n,i),s.add(t,h,l)}function jl(s,{x:t,z:e,w:n,d:i,accent:r,sides:o=["S","N","E","W"],baseH:a=4.8,rng:l=s.rng}){for(const c of o){const h=c==="S"||c==="N"?n:i,d=Math.max(2,Math.floor(h/4.4)),u=.4,f=(h-1.6-u*(d-1))/d,p=2.45;for(let m=0;m<d;m++){const x=-((d-1)*(f+u))/2+m*(f+u),S=Yo(c,t,e,n,i,x,.035),y=l()<.55,E=y?"emissive":"gloss",b=Gs(y?Ql:Jl,l);s.plane(E,S.px,.85+p/2,S.pz,f,p,b,S.rotY),s.box("matte",S.px,.85+p/2,S.pz,.12,p+.1,.12,"#2a2e35",S.rotY)}const _=h-1,g=a-.95;c==="S"?s.box("matte",t,g,e+i/2+.52,_,.2,1.1,r):c==="N"?s.box("matte",t,g,e-i/2-.52,_,.2,1.1,r):c==="E"?s.box("matte",t+n/2+.52,g,e,1.1,.2,_,r):s.box("matte",t-n/2-.52,g,e,1.1,.2,_,r)}}function fd(s,t){const{x:e,z:n,w:i,d:r,yStart:o,yEnd:a,floorH:l=3.1,winW:c=1.5,winH:h=1.85,colGap:d=1.1,margin:u=1.3,litProb:f=.26,sides:p=["S","N","E","W"],skipCenterW:_=0,rng:g=s.rng,litCols:m=Ql,glassCols:x=Jl}=t,S=Math.floor((a-o)/l);if(S<=0)return S;for(const y of p){const b=Math.floor(((y==="S"||y==="N"?i:r)-u*2+d)/(c+d));if(b<=0)continue;const v=c+d;for(let M=0;M<b;M++){const A=-((b-1)*v)/2+M*v;if(!(_>0&&(y==="S"||y==="N")&&Math.abs(A)<_))for(let w=0;w<S;w++){const P=o+(w+.5)*l,N=Yo(y,e,n,i,r,A,.04);g()<f?s.plane("emissive",N.px,P,N.pz,c,h,Gs(m,g),N.rotY):s.plane("gloss",N.px,P,N.pz,c,h,Gs(x,g),N.rotY)}}}return S}function tc(s,t){const{x:e,z:n,w:i,d:r,h:o,wall:a,trim:l,accent:c,baseH:h=4.8,litProb:d=.26,rng:u=s.rng,band:f=!0,roofUnit:p=!0,antenna:_=o>26}=t,g=i+1.2,m=r+1.2;s.box("matte",e,h/2,n,g,h,m,l),jl(s,{x:e,z:n,w:g,d:m,accent:c,baseH:h,rng:u});const x=o-h;s.box("matte",e,h+x/2,n,i,x,r,a),f&&s.box("matte",e,h+x/2,n,i*.13,x+.1,r+.26,c);for(const S of[-1,1])for(const y of[-1,1])s.box("matte",e+S*(i/2-.2),h+x/2,n+y*(r/2-.2),.78,x+.2,.78,l);if(fd(s,{x:e,z:n,w:i,d:r,yStart:h+1.1,yEnd:o-1,margin:1.5,litProb:d,rng:u,skipCenterW:f?i*.065+.95:0}),s.box("matte",e,h+.32,n,i+.5,.36,r+.5,l),s.box("matte",e,o+.35,n,i+.9,.7,r+.9,l),s.box("matte",e,o+.05,n,i+.28,.3,r+.28,c),p&&(s.box("matte",e+i*.15,o+1.55,n-r*.12,i*.36,1.7,r*.34,"#95928c"),s.box("matte",e-i*.24,o+1.1,n+r*.2,i*.16,.8,r*.14,"#b0aba2"),ss(s,"matte",e-i*.22,o+1.85,n-r*.22,.16,.18,1,"#7f7c76",8)),_){const S=e+i*.15,y=n-r*.12;ss(s,"matte",S,o+4,y,.05,.09,4.4,"#c9c3b8",6);const E=new Ln(.18,8,6);E.translate(S,o+6.3,y),s.add("emissive",E,"#ff4b45")}return s.collider(e,n,g,m,o+.7),{top:o+.7}}function Ao(s,t){const{x:e,z:n,w:i,d:r,h:o,podium:a=5.8,tint:l="#1f6f93",trim:c="#efe5d6",fin:h="#f6eee2",accent:d="#ffc65a",litProb:u=.13,crown:f=6.5,spire:p=9,rng:_=s.rng}=t,g=i+4.4,m=r+4.4;s.box("matte",e,a/2,n,g,a,m,c),s.box("matte",e,a+.18,n,g+.5,.36,m+.5,c),jl(s,{x:e,z:n,w:g,d:m,accent:d,baseH:a,rng:_}),s.box("matte",e,a-1.15,n+m/2+1.45,Math.min(9,g*.4),.26,3,d);const x=o-a;s.box("gloss",e,a+x/2,n,i,x,r,l);const S=3.5,y=Math.floor(x/S);for(let N=1;N<=y;N++){const T=a+N*S;if(T>o-.6)break;s.box("matte",e,T,n,i+.5,.22,r+.5,c)}const E=x+.3,b=a+E/2,v=[],M=Math.max(2,Math.round(i/3.2));for(let N=0;N<=M;N++)v.push(-i/2+i*N/M);for(const N of v)s.box("matte",e+N,b,n+r/2+.16,.34,E,.44,h),s.box("matte",e+N,b,n-r/2-.16,.34,E,.44,h);const A=Math.max(2,Math.round(r/3.2));for(let N=1;N<A;N++){const T=-r/2+r*N/A;s.box("matte",e+i/2+.16,b,n+T,.44,E,.34,h),s.box("matte",e-i/2-.16,b,n+T,.44,E,.34,h)}for(const N of[-1,1])for(const T of[-1,1])s.box("matte",e+N*(i/2+.12),b,n+T*(r/2+.12),.62,E,.62,c);const w=Math.max(0,Math.floor((x-2.2)/S));for(const N of["S","N","E","W"]){const I=Math.floor(((N==="S"||N==="N"?i:r)-2)/2.7);for(let D=0;D<I;D++){const F=-((I-1)*2.7)/2+D*2.7;for(let O=0;O<w;O++){if(_()>u)continue;const H=a+1.3+(O+.5)*S,G=Yo(N,e,n,i,r,F,.075);s.plane("emissive",G.px,H,G.pz,1.75,1.55,Gs(Ql,_),G.rotY)}}}let P=o+.9;if(s.box("matte",e,o+.5,n,i+1.5,1,r+1.5,c),s.box("gloss",e,o+1.15,n,i+.9,.32,r+.9,d),f>0){const N=i*.64,T=r*.64;s.box("gloss",e,o+1.3+f/2,n,N,f,T,l);for(const I of[-N/2,0,N/2])s.box("matte",e+I,o+1.3+f/2,n+T/2+.12,.3,f,.34,h),s.box("matte",e+I,o+1.3+f/2,n-T/2-.12,.3,f,.34,h);s.box("matte",e,o+1.3+f+.35,n,N+.8,.7,T+.8,c),s.box("gloss",e,o+1.3+f+.9,n,N*.55,.4,T*.55,d),P=o+1.3+f+1.1}if(p>0){ss(s,"matte",e,P+p/2,n,.08,.26,p,c,8);const N=new Ln(.26,8,6);N.translate(e,P+p+.1,n),s.add("emissive",N,"#ff4b45"),P+=p+.3}return s.collider(e,n,g,m,o+1),{top:P}}function Er(s,t){const{x:e,z:n,w:i,d:r,h:o,wall:a,trim:l,accent:c,baseH:h=4.6,litProb:d=.3,balconies:u=null,neon:f="#ff6f91",neon2:p="#5fe6ff",crownH:_=6.5,rng:g=s.rng,finial:m=!0}=t,x=o-_;s.box("matte",e,x/2,n,i,x,r,a),s.box("matte",e,.45,n,i+.5,.9,r+.5,l),s.box("matte",e,h+.2,n,i+.4,.4,r+.4,l),jl(s,{x:e,z:n,w:i,d:r,accent:c,baseH:h,rng:g});const S=3.05,y=1.8,E=h+1.35,b=Math.floor((x-.8-E)/S);if(b>0){fd(s,{x:e,z:n,w:i,d:r,yStart:E,yEnd:x-.8,floorH:S,winW:1.4,winH:y,margin:1.35,colGap:1.05,litProb:d,rng:g});for(let F=0;F<b;F++){const O=E+F*S+2.32;s.box("matte",e,O,n+r/2+.12,i-1.9,.14,.52,l),s.box("matte",e,O,n-r/2-.12,i-1.9,.14,.52,l),s.box("matte",e+i/2+.12,O,n,.52,.14,r-1.9,l),s.box("matte",e-i/2-.12,O,n,.52,.14,r-1.9,l)}}if(u&&u.length)for(let F=0;F<b;F++){const O=h+.72+F*S;for(const H of u){const G=H==="S"||H==="N"?i:r,X=c;if(H==="S"||H==="N"){const tt=H==="S"?1:-1;s.box("matte",e,O,n+tt*(r/2+.58),G-.7,.16,1.16,l),s.box("matte",e,O+.5,n+tt*(r/2+1.1),G-.7,.58,.09,X);for(const J of[-1,1])s.box("matte",e+J*(G/2-.4),O+.5,n+tt*(r/2+.58),.09,.58,1.1,X)}else{const tt=H==="E"?1:-1;s.box("matte",e+tt*(i/2+.58),O,n,1.16,.16,G-.7,l),s.box("matte",e+tt*(i/2+1.1),O+.5,n,.09,.58,G-.7,X);for(const J of[-1,1])s.box("matte",e+tt*(i/2+.58),O+.5,n+J*(G/2-.4),1.1,.58,.09,X)}}}if(f){const F=h+.55,O=x-.3;for(const H of[-i*.34,i*.34])s.box("emissive",e+H,(F+O)/2,n+r/2+.07,.13,O-F,.14,f),s.box("emissive",e+H,(F+O)/2,n-r/2-.07,.13,O-F,.14,f);for(const H of[-r*.34,r*.34])s.box("emissive",e+i/2+.07,(F+O)/2,n+H,.14,O-F,.13,p),s.box("emissive",e-i/2-.07,(F+O)/2,n+H,.14,O-F,.13,p);s.box("emissive",e,x-.2,n+r/2+.24,i*.74,.12,.12,f),s.box("emissive",e+i/2+.24,x-.2,n,.12,.12,r*.74,p)}const v=i*.72,M=r*.72,A=_*.56;s.box("matte",e,x+A/2,n,v,A,M,a),s.box("matte",e,x+.16,n,v+1.2,.34,M+1.2,l);const w=Math.max(1,Math.floor((v-2.4)/2.2)),P=Math.max(1,Math.floor((A-1.4)/2.5));for(const F of["S","N","E","W"])for(let O=0;O<w;O++){const H=-((w-1)*2.2)/2+O*2.2;for(let G=0;G<P;G++){const X=x+1+(G+.5)*2.5,tt=Yo(F,e,n,v,M,H*(v/(w*2.2)),.04);g()<d?s.plane("emissive",tt.px,X,tt.pz,1.25,1.55,n_,tt.rotY):s.plane("gloss",tt.px,X,tt.pz,1.25,1.55,Gs(Jl,g),tt.rotY)}}const N=i*.44,T=r*.44,I=_*.44,D=x+A;if(s.box("matte",e,D+I/2,n,N,I,T,a),s.box("matte",e,D+.15,n,N+.9,.3,T+.9,l),s.box("matte",e,D+I/2,n,Math.min(1.4,N*.3),I,T+.3,c),s.box("matte",e,o+.28,n,N+.7,.56,T+.7,l),s.box("emissive",e,D+I-.32,n+T/2+.17,N*.8,.1,.1,f||c),m){ss(s,"matte",e,o+2,n,.06,.16,3.4,l,8);const F=new Ln(.2,8,6);F.translate(e,o+3.75,n),s.add("emissive",F,c)}return s.collider(e,n,i,r,o+.6),{top:o,lowerH:x,tier2Top:D,w2:v,d2:M}}function Zo(s,{x:t,z:e,rotY:n=0,width:i=12,height:r=5.8,post:o="#f8eee0",accent:a="#ff6b57",signText:l,signOpts:c={}}){const h=i/2,d=Math.cos(n),u=Math.sin(n),f=(m,x)=>({x:t+m*d+x*u,z:e-m*u+x*d});for(const m of[-1,1]){const x=f(m*h,0);s.box("matte",x.x,r/2,x.z,.62,r,.62,o,n);const S=f(m*h,0);s.box("matte",S.x,.45,S.z,.95,.9,.95,a,n),s.collider(x.x,x.z,.7,.7,r,{rotY:n})}const p=f(0,0);s.box("matte",p.x,r+.08,p.z,i+1.3,.5,.72,o,n);const _=f(0,.42),g=f(0,-.42);s.sign(l,{...c,x:_.x,y:r+.85,z:_.z,rotY:n}),c.back!==!1&&s.sign(l,{...c,x:g.x,y:r+.85,z:g.z,rotY:n+Math.PI})}function i_(s){const t=s.rng,e=["#e9b8a4","#b9cfe0","#f0d9bd","#c9b7df","#a9d3d0","#e8c6c9","#d7c3a8","#9fb6cf","#f3d9a5"],n=["#2b6b8f","#3b7fa3","#255a7a","#4a88a8","#1f5876"],i=[[-214,-140,22,20,52,"w"],[-178,-160,18,18,74,"g"],[-146,-146,22,20,44,"w"],[-112,-158,20,18,86,"g"],[-84,-144,24,20,56,"w"],[-48,-164,20,20,96,"g"],[-18,-148,26,22,62,"w"],[16,-160,22,20,78,"g"],[48,-150,24,22,58,"w"],[82,-162,22,20,88,"g"],[116,-146,22,20,54,"w"],[148,-156,22,20,72,"g"],[182,-142,24,20,50,"w"],[216,-152,20,20,66,"g"],[-238,-86,22,26,58,"w"],[-252,-28,24,24,44,"g"],[-246,16,26,22,34,"w"],[240,-90,22,24,60,"g"],[252,-34,24,24,46,"w"],[248,8,24,22,36,"g"]];for(const[o,a,l,c,h,d]of i)if(d==="g"){const u=n[Math.floor(t()*n.length)];s.box("gloss",o,h/2,a,l*.82,h,c*.82,u),s.box("matte",o,h/2,a,l,h*.22,c,e[Math.floor(t()*e.length)]),s.box("matte",o,h*.56,a,l*.9,.8,c*.9,"#efe4d4"),s.box("gloss",o,h+3.5,a,l*.4,7,c*.4,u),s.box("matte",o,h+7.3,a,l*.5,.8,c*.5,"#f1e8db")}else{const u=e[Math.floor(t()*e.length)];s.box("matte",o,h/2,a,l,h,c,u),s.box("matte",o,h+.6,a,l*.66,1.6,c*.66,"#f4ebdf"),s.box("matte",o,h+2.2,a,l*.4,2.4,c*.4,u);for(let f=1;f<4;f++){const p=h*f/4;s.box("gloss",o,p,a,l+.2,1.4,c+.2,n[Math.floor(t()*n.length)])}}const r=[[-250,-236,90,54,"#a98683"],[-160,-252,104,68,"#b28f88"],[-70,-240,120,58,"#9d7f80"],[22,-258,110,74,"#b6938c"],[118,-242,122,64,"#a78685"],[212,-254,104,70,"#b4938b"],[286,-226,96,52,"#a98b85"],[-316,-222,94,50,"#a98b85"],[-296,-80,86,46,"#ad8e86"],[-292,4,80,38,"#b6968c"],[296,-84,88,48,"#ad8e86"],[292,2,82,40,"#b6968c"]];for(const[o,a,l,c,h]of r){const d=new Os(l,c,7,1);d.rotateY(t()*3),d.scale(1,1,.72),d.translate(o,c/2-1.5,a),s.add("matte",d,h)}s.box("matte",0,4.5,-222,900,9,8,"#c9a79b"),s.box("matte",-262,4,-40,8,8,460,"#c7a79d"),s.box("matte",262,4,-40,8,8,460,"#c7a79d")}function s_(s){const{quad:t}=s,e=Di.vertical,n=Di.horizontal,i="#2b2e35",r="#2e3139";for(const a of e){t(a.x,(a.z0+a.z1)/2,a.width,a.z1-a.z0,.02,i);for(const l of[-1,1])t(a.x+l*a.width*.24,(a.z0+a.z1)/2,1,a.z1-a.z0-14,.022,"#282b31")}for(const a of n){t((a.x0+a.x1)/2,a.z,a.x1-a.x0,a.width,.026,r);for(const l of[-1,1])t((a.x0+a.x1)/2,a.z+l*a.width*.24,a.x1-a.x0-14,1,.028,"#2a2d34")}const o=(a,l,c,h,d="#efe5cf")=>t(a,l,c,h,.036,d);for(const a of e){for(let l=a.z0+2.5;l<a.z1-1;l+=5.4)n.some(h=>Math.abs(l-h.z)<h.width/2+3.2)||o(a.x,l,.18,2.4);for(const l of[-1,1]){const c=a.x+l*(a.width/2-.42);for(const[h,d]of wh(a.z0,a.z1,n.map(u=>[u.z-u.width/2-4,u.z+u.width/2+4])))t(c,(h+d)/2,.13,d-h,.034,"#d9d2c2")}}for(const a of n){for(let l=a.x0+2.5;l<a.x1-1;l+=5.4)e.some(h=>Math.abs(l-h.x)<h.width/2+3.2)||o(l,a.z,2.4,.18);for(const l of[-1,1]){const c=a.z+l*(a.width/2-.42);for(const[h,d]of wh(a.x0,a.x1,e.map(u=>[u.x-u.width/2-4,u.x+u.width/2+4])))t((h+d)/2,c,d-h,.13,.034,"#d9d2c2")}}for(const a of e)for(const l of n){const c=l.width/2,h=a.width/2;for(const d of[-1,1]){const u=l.z+d*(c+1.9),f=Math.floor((a.width-2)/1.05),p=-((f-1)*1.05)/2;for(let _=0;_<f;_++)t(a.x+p+_*1.05,u,.56,2.7,.045,"#f4eddd")}for(const d of[-1,1]){const u=a.x+d*(h+1.9),f=Math.floor((l.width-2)/1.05),p=-((f-1)*1.05)/2;for(let _=0;_<f;_++)t(u,l.z+p+_*1.05,2.7,.56,.045,"#f4eddd")}t(a.x+a.width*.25,l.z+c+3.5,a.width*.42,.32,.044,"#efe6d4"),t(a.x-a.width*.25,l.z-c-3.5,a.width*.42,.32,.044,"#efe6d4"),t(a.x-h-3.5,l.z-l.width*.25,.32,l.width*.42,.044,"#efe6d4"),t(a.x+h+3.5,l.z+l.width*.25,.32,l.width*.42,.044,"#efe6d4")}}function wh(s,t,e){const n=[];let i=s;const r=e.slice().sort((o,a)=>o[0]-a[0]);for(const[o,a]of r)a<=i||o>=t||(o>i&&n.push([i,Math.min(o,t)]),i=Math.max(i,a));return i<t&&n.push([i,t]),n}function r_(s){const{quad:t}=s,e={hotel:"#d9c7b1",tower:"#ddd2c4",stunt:"#3a3d44",city:"#c1b9aa",park:"#7ca95d",skyline:"#cbc3b5"};for(const n of Hx){const i=n.x1-n.x0,r=n.z1-n.z0,o=(n.x0+n.x1)/2,a=(n.z0+n.z1)/2;t(o,a,i,r,.05,"#c8c0b2"),t(o,n.z0+1.5,i,2.3,.056,"#b4ab9d"),t(o,n.z1-1.5,i,2.3,.056,"#b4ab9d"),t(n.x0+1.5,a,2.3,r,.056,"#b4ab9d"),t(n.x1-1.5,a,2.3,r,.056,"#b4ab9d"),t(o,a,i-4.6,r-4.6,.06,e[n.kind]||"#bdb7ab")}t(-120.5,-40,5.5,142,.05,"#bfb7a9"),t(120.5,-40,5.5,142,.05,"#bfb7a9"),t(0,-109.5,256,7,.05,"#bfb7a9")}function o_(s){const{palm:t,box:e,quad:n,collider:i,umbrella:r,lounger:o,beachSet:a}=s,c=Er(s,{x:-56,z:-9,w:28,d:14,h:27,wall:"#f8e3cd",trim:"#fff7ed",accent:"#ef7d62",baseH:4.9,balconies:["S"],neon:"#ff7b93",neon2:"#ffd36e",litProb:.34,crownH:7.5}).top+2.6,h=-9+6.2;e("matte",-56,c,h-.42,12.6,3,.3,"#1a1c22");for(const f of[-1,1])e("matte",-56+f*4.6,c-1.4,h-.5,.26,3.6,.26,"#3a3f48");s.sign("HOTEL SOLARIS",{x:-56,y:c,z:h-.22,w:11.8,h:2.5,sub:"BEACH CLUB · POOL · SUNSET BAR",accent:"#ff8f6d",color:"#fff2dc",bg:"rgba(20,13,20,0.9)",italic:!0}),n(-56,7.5,25,14.4,.066,"#ecdcc5"),i(-57,7.5,16,8,.62),e("matte",-57,.13,7.5,16.8,.1,8.8,"#f8f1e4");const d=new an(15.2,7.2);d.rotateX(-Math.PI/2),d.translate(-57,.12,7.5),s.add("gloss",d,"#22b7d6");for(const f of[-2,0,2])n(-57,7.5+f,14.4,.1,.13,"#bff2fa");const u=new yi(.62,.2,6,14);u.rotateX(Math.PI/2),u.translate(-52.2,.2,9.2),s.add("matte",u,"#ff7d6b");for(const[f,p,_]of[[-68.6,3.4,"#ffcf5a"],[-68.6,11.6,"#ff7d6b"],[-45.4,3.6,"#1fc3b8"],[-45.4,11.4,"#ffcf5a"]])r(f,p,_,.07,.92);for(const[f,p,_]of[[-66.2,8.2,0],[-66.2,6.4,0],[-47.8,9.8,Math.PI],[-47.8,8,Math.PI]])o(f,p,_,"#f6f1e7");e("matte",-73.8,2.75,5.6,5,5.5,10,"#f8e3cd"),e("matte",-73.8,5.68,5.6,6,.38,11,"#ef7d62"),e("matte",-71.2,3.7,5.6,.35,.25,8.8,"#fff7ed");for(const f of[-2.6,2.6])s.plane("emissive",-71.26,1.9,5.6+f,3,2.3,"#ffd28c",-Math.PI/2),e("matte",-71.2,1.96,5.6+f,.12,2.5,.16,"#2a2e35");e("matte",-71.1,2.9,5.6,.9,.16,8.8,"#1fc3b8"),i(-73.8,5.6,5.2,10.2,5.9),t(-75.2,.2,{height:6.9,leanX:.8,leanZ:.4}),t(-75.4,12.2,{height:7.6,leanX:.7,leanZ:-.5}),t(-37.2,12.4,{height:7.2,leanX:-.6,leanZ:-.3}),t(-36.6,-.8,{height:6.4,leanX:-.5,leanZ:.4}),t(-62.5,14.2,{height:6.2,leanX:.3,leanZ:-.5}),t(-49.5,14.4,{height:6.6,leanX:.2,leanZ:-.7}),s.bush(-71.6,12.4,1.2,.8,1.2,"#4d8c49"),s.bush(-70.4,12.8,.9,.65,.9,"#5b9a52"),s.bench(-43.6,13.2,Math.PI,"#c9774f"),s.bench(-38.4,8.6,-Math.PI/2,"#c9774f")}function a_(s){const{box:t,quad:e,palm:n,collider:i,umbrella:r,lounge:o}=s;Ao(s,{x:-8.5,z:-7.8,w:14.5,d:14,h:44,podium:6.2,tint:"#1b7fa1",trim:"#f2e9da",fin:"#fcf5ea",accent:"#ffc45a",crown:7.5,spire:10,litProb:.16});const a=new be(3.15,3.3,.56,28);a.translate(7.6,.35,-6.2),s.add("matte",a,"#f1e6d6");const l=new be(2.75,2.75,.08,28);l.translate(7.6,.65,-6.2),s.add("gloss",l,"#2cc3dc"),ss(s,"matte",7.6,1.15,-6.2,.28,.45,1.1,"#f8efe0",10);const c=new be(1.05,.35,.28,18);c.translate(7.6,1.78,-6.2),s.add("matte",c,"#fff8ec");const h=new be(.09,.16,1.3,8);h.translate(7.6,2.5,-6.2),s.add("gloss",h,"#9cecff"),i(7.6,-6.2,6.7,6.7,1.4),["#ff5d5d","#ff9f43","#ffd93d","#2ecc71","#2ea8ff","#a55eea"].forEach((p,_)=>{const g=8.4+_*1.85,m=[4.4,5.2,6,6.6,5.6,4.7][_];t("gloss",g,m/2+.05,-8.8,.95,m,.95,p),t("matte",g,.3,-8.8,1.35,.55,1.35,"#f5ecdd"),t("emissive",g,m+.14,-8.8,1,.12,1,"#fff3d4")}),i(13,-8.8,11.6,1.3,6.6),t("matte",13,.09,-8.8,12.2,.12,2,"#f1e6d6"),t("matte",-10.8,1.75,10,6.2,3.5,4.2,"#f7eddc"),t("matte",-10.8,3.62,10,7.2,.3,5.2,"#1fc3b8"),t("emissive",-10.8,3.86,10,6,.14,4,"#ffd899"),s.plane("emissive",-7.66,1.9,10,3.2,2.3,"#ffd28c",Math.PI/2),t("matte",-7.64,1.95,10,.12,2.5,.16,"#2a2e35"),t("matte",-7.35,3,10,.95,.15,4.4,"#ff8a5c"),i(-10.8,10,6.4,4.4,3.9);for(const[p,_,g]of[[-3.2,10.6,"#ff7d6b"],[-1.2,12.9,"#ffd24b"]])r(p,_,g,.06,.72);Zo(s,{x:13,z:14.4,rotY:0,width:10.6,height:5.2,post:"#f8efe2",accent:"#1fc3b8",signText:"CHROMA PLAZA",signOpts:{w:9.2,h:1.75,sub:"COLOR IN MOTION",accent:"#27d5cf",color:"#fff6e6",bg:"rgba(9,21,31,0.92)"}}),s.lamp(-1.2,5.2,Math.PI/2,5.4),s.lamp(18.4,-2.2,-Math.PI/2,5.4),s.bench(2.6,11,Math.PI,"#c9774f"),s.bench(17.3,4.6,-Math.PI/2,"#c9774f"),s.bench(3.4,-1.4,Math.PI/2,"#1fb7b0");const u=(p,_,g,m,x)=>{t("matte",p,.38,_,2,.72,2,"#f1e6d6"),t("foliage",p,.82,_,1.5,.25,1.5,"#4d8c49"),n(p,_,{height:g,leanX:m,leanZ:x,baseY:.8})};u(18.6,13,6.4,-.4,-.5),u(-18.9,13.2,6.8,.5,-.4),u(19,-12.6,6,-.4,.3),u(-19.2,-12.2,6.6,.5,.3),u(2.2,-13,5.8,.4,.4),s.bush(-16.2,8.2,1.2,.8,1.2,"#4d8c49"),s.bush(-15,8.6,.9,.7,.9,"#dd5c7c"),s.bush(16,-14,1.2,.7,1.2,"#4d8c49"),s.bush(-3.6,-13.6,1.3,.8,1.3,"#e8c04a"),["#ff6b6b","#ffb84d","#ffe066","#59d98c","#4db8ff","#b07bff"].forEach((p,_)=>e(13+(_-2.5)*1.25,11.9,.72,2.2,.07,p))}function l_(s){const{box:t,quad:e,palm:n,collider:i,ramp:r,lamp:o}=s;e(56,-.8,41.6,32.2,.064,"#343841"),e(56,-.8,39.8,30.4,.066,"#30343c");const a=new is(4,4.45,40);a.rotateX(-Math.PI/2),a.translate(52,.074,-8.5),s.add("emissive",a,"#ffc94d");const l=new is(2,2.2,32);l.rotateX(-Math.PI/2),l.translate(52,.074,-8.5),s.add("emissive",l,"#ff8a5c");for(let u=0;u<8;u++)for(let f=0;f<2;f++)e(49.6+u*.86,11.8+f*.86,.84,.84,.072,(u+f)%2===0?"#f5efe1":"#1d2026");for(const u of[9.6,7.9])e(51.45,u,1.35,.34,.072,"#ffd24a",.58),e(53.55,u,1.35,.34,.072,"#ffd24a",-.58);const c=[[52,6.2,4.6,.5,"#ffd24a"],[64,-4.4,4.2,.5,"#ff8a6b"],[70.5,-6.2,3.6,.44,"#3fd9cb"]];for(const[u,f,p,_,g]of c)e(u,f,p,_,.072,g);r({x:52,z:1.5,w:6.2,l:7,h:2,rotY:0,color:"#ffb23e"}),r({x:64,z:.2,w:5.6,l:6.4,h:1.7,rotY:Math.PI,color:"#ff6b5a"}),r({x:70.5,z:-10.5,w:4.6,l:5.2,h:1.15,rotY:0,color:"#26c6b8"});const h=(u,f,p,_,g,m,x,S)=>{t("matte",u,x+_/2,f,p,_,g,m);const y=p>g?p:g,E=Math.floor(y/1.1);for(let b=0;b<E;b++){const v=-y/2+.5+b*(y/E);p>g?t("matte",u+v,x+_/2,f,.18,_-.3,g+.12,S):t("matte",u,x+_/2,f+v,p+.12,_-.3,.18,S)}for(const b of[-1,1])for(const v of[-1,1])for(const M of[-1,1])t("matte",u+b*(p/2-.2),x+_/2+v*(_/2-.2),f+M*(g/2-.2),.42,.42,.42,"#2a2e35")};h(38.9,7,3,2.8,8.2,"#ff6b57",.06,"#ff8a78"),i(38.9,7,3,8.2,2.9),h(73.2,7,3,2.8,8.6,"#17b6b0",.06,"#3fd9cb"),i(73.2,7,3,8.6,2.9),h(41.8,-14.6,8,2.7,2.9,"#ffd24a",.06,"#ffe27a"),h(41.8,-14.6,8,2.7,2.9,"#7a5cf0",2.76,"#987ffb"),i(41.8,-14.6,8,2.9,5.5);const d=(u,f,p=3)=>{for(let _=0;_<p;_++){const g=new be(.52,.52,.32,12);g.translate(u,.26+_*.34,f),s.add("matte",g,_%2?"#1b1e23":"#24272d")}};for(const[u,f,p]of[[36.2,13.9,3],[37.6,14.2,2],[35.8,12.2,2],[76.4,14.2,3],[76.2,12.8,2],[47.4,13.9,2],[56.8,14.1,2],[36.1,-11.8,2],[76.3,-14.8,3],[76.1,-13.2,2],[46.4,-13,2]])d(u,f,p);o(37.4,-16.6,.5,8.6),o(75,-16.6,2.5,8.6),o(76,15,3.4,8.6),o(48.2,15.6,1.2,7.8),Zo(s,{x:64,z:15,rotY:0,width:12,height:5.6,post:"#fff3e2",accent:"#ff7a4d",signText:"STUNT LOT",signOpts:{w:9.6,h:1.85,sub:"CATCH SOME AIR",accent:"#ff8a4d",color:"#fff5e2",bg:"rgba(17,14,22,0.92)"}}),n(36,-17,{height:6.2,leanX:.4,leanZ:.5}),n(76.6,14.9,{height:6.6,leanX:-.3,leanZ:-.6}),n(76.5,-17.1,{height:6,leanX:-.4,leanZ:.5}),s.bush(35.8,15.2,1,.7,1,"#4d8c49")}function c_(s){const{box:t,quad:e,palm:n,collider:i,palm:r}=s;tc(s,{x:-65,z:-49,w:18,d:20,h:23,wall:"#f5e4cd",trim:"#fff7ec",accent:"#ef7d62",baseH:4.8,litProb:.3}),Er(s,{x:-45.5,z:-50.5,w:13,d:16,h:18,wall:"#bfe7de",trim:"#f8fcfa",accent:"#19b3ad",neon:"#27d6cf",neon2:"#ffd86b",crownH:5.5,baseH:4.4,litProb:.3});const o=23.7;t("matte",-65,o+2.6,-38.2,14.8,3.3,.32,"#161a22");for(const a of[-1,0,1])t("matte",-65+a*5.2,o+.8,-38.55,.3,1.8,.3,"#363c47");for(const a of[-1,1]){const l=new Ge(.3,2.6,.3);l.rotateX(-.32),l.translate(-65+a*5.2,o+1.25,-38.05),s.add("matte",l,"#363c47")}s.sign("CHROMA COAST",{x:-65,y:o+2.6,z:-38,w:14,h:2.9,sub:"56 COATS · ONE COAST",accent:"#ff8a5c",color:"#fff3df",bg:"rgba(14,18,28,0.96)",italic:!0}),e(-46.5,-35.2,15,6,.068,"#3b3e45");for(let a=0;a<5;a++)e(-52.8+a*3,-35.2,.12,5.2,.072,"#eee4d0");s.umbrella(-38.8,-35.2,"#ff7d6b",.07,.85),s.lounger(-37.2,-36.6,.2,"#f6f1e7"),s.bench(-52.2,-33.2,0,"#c9774f"),n(-76.1,-33.2,{height:7,leanX:.6,leanZ:-.5}),n(-36.2,-32.4,{height:6.6,leanX:-.4,leanZ:-.5}),n(-54.6,-59.9,{height:6.2,leanX:.3,leanZ:.5}),n(-76,-60.2,{height:6.8,leanX:.5,leanZ:.4}),s.bush(-57.4,-33.4,1.15,.75,1.15,"#4d8c49"),s.bush(-58.6,-33.8,.85,.6,.85,"#e86a84")}function h_(s){const{quad:t,box:e,palm:n,collider:i,bench:r,bush:o,lamp:a}=s,l="#e4d6b8",c="#cdbb98";t(8,-40.5,5.2,21,.07,l),t(8,-50.5,5.2,5.5,.07,l),t(-0,-44.9,44,5.6,.071,l);const h=3.6-8,d=-10,u=Math.hypot(h,d),f=Math.atan2(h,d);t(8+h/2,-52+d/2,5.2,u+.4,.07,l,f),t(3.6,-61.4,5.2,1.6,.071,l);for(const M of[-1,1])t(8+M*2.75,-41,.18,20,.073,c),t(0,-44.9+M*2.95,43.6,.18,.074,c);const p=new is(4.1,5.25,36);p.rotateX(-Math.PI/2),p.scale(1.14,1,.82),p.translate(-11,.074,-36.2),s.add("matte",p,"#d8c7a6");const _=new Mr(4.15,36);_.rotateX(-Math.PI/2),_.scale(1.14,1,.82),_.translate(-11,.08,-36.2),s.add("gloss",_,"#2bb7d2");for(const[M,A,w]of[[-13.2,-35.2,.45],[-9.3,-37.4,.36],[-11.6,-38.2,.3]]){const P=new Mr(w,8);P.rotateX(-Math.PI/2),P.translate(M,.095,A),s.add("foliage",P,"#4f9a4b")}i(-11,-36.2,11.2,8,.55);const g=-2.4,m=-52.2,x=new be(2.05,2.2,.55,24);x.translate(g,.34,m),s.add("matte",x,"#f0e5d3");const S=new be(1.78,1.78,.08,24);S.translate(g,.635,m),s.add("gloss",S,"#2ec5dd"),ss(s,"matte",g,1.05,m,.2,.32,.9,"#f8efe0",10);const y=new be(.78,.26,.22,16);y.translate(g,1.56,m),s.add("matte",y,"#fbf4e8");const E=new be(.06,.12,1,8);E.translate(g,2.15,m),s.add("gloss",E,"#a8edff"),i(g,m,4.5,4.5,1.3);const b=[[17.2,-33.4,7.4,-.5,-.5],[-17,-33.2,7,.5,-.4],[17.4,-54,7.8,-.6,.4],[-17.4,-55.2,7.2,.6,.4],[-16.4,-49.2,6.4,.5,-.2],[14.6,-58.4,6.6,-.4,.5],[-8.4,-58.6,7,.5,.3],[0,-34.4,6.4,.3,-.5],[-6,-59,6,.4,.4],[15.6,-38.6,6.2,-.4,.4],[-19.4,-41.2,6.8,.6,.4],[19.2,-47.2,6,-.5,.3]];for(const[M,A,w,P,N]of b)n(M,A,{height:w,leanX:P,leanZ:N,scale:1.04});Zo(s,{x:8,z:-30.4,rotY:Math.PI,width:12.6,height:5.4,post:"#f7efdf",accent:"#2f9e63",signText:"PALMETTO PARK",signOpts:{w:10.2,h:1.8,sub:"GARDENS · FOUNTAINS · SHADE",accent:"#39c27a",color:"#fff6e2",bg:"rgba(11,25,19,0.92)"}});const v=[[-2.2,-38.2,1.5,.55,1.3,"#e6607a"],[12.8,-52.4,1.4,.55,1.3,"#f2c84b"],[-15.8,-43,1.3,.5,1.2,"#b07bff"],[5.8,-32.8,1.3,.5,1.1,"#ff8a5c"],[19,-43.2,1.2,.5,1.3,"#e6607a"],[-18.8,-58.8,1.2,.5,1.1,"#f2c84b"],[11.2,-56.8,1.1,.45,1,"#b07bff"]];for(const[M,A,w,P,N,T]of v)o(M,A,w,P,N,T,.08);for(const[M,A,w,P,N,T]of[[-6.4,-32.8,1.2,.65,1.1,"#4d8c49"],[16.6,-49.2,1.1,.7,1.1,"#4f9350"],[-19.2,-46.8,1,.6,1,"#4d8c49"],[3.2,-39.2,.95,.55,.95,"#5b9a52"],[19.4,-50,1,.65,1,"#4d8c49"],[10.8,-34,.9,.6,.9,"#4d8c49"]])o(M,A,w,P,N,T,.08);r(3.6,-39.6,Math.PI/2,"#c9774f"),r(12.4,-40.8,-Math.PI/2,"#c9774f"),r(-6.2,-49.6,0,"#c9774f"),r(-15.4,-49.6,0,"#c9774f"),r(11.4,-48.4,-Math.PI/2,"#c9774f"),r(12,-42.8,Math.PI/2,"#c9774f"),a(4.6,-36.2,0,5.2),a(11.3,-38.8,Math.PI,5.2),a(4.6,-48,0,5.2),a(-6,-41.4,Math.PI/2,5.2),a(-15.8,-47.8,-Math.PI/2,5.2),a(14.2,-46.6,Math.PI,5.2),a(11.2,-55.6,Math.PI,5.2);for(const[M,A,w,P]of[[-16.6,-30.9,9,.7],[17.2,-59,7,.7]])e("foliage",M,.5,A,w,.85,P,"#3e7e44")}function u_(s){const{box:t,quad:e,palm:n,collider:i}=s;Er(s,{x:47.5,z:-50.2,w:18,d:17,h:25,wall:"#f9d9c7",trim:"#fff4e8",accent:"#1fb7b0",balconies:["S"],neon:"#ffce5c",neon2:"#3fe0d8",crownH:6.2,baseH:4.8,litProb:.32}),tc(s,{x:67.5,z:-48.5,w:14,d:20,h:32,wall:"#cfe3ee",trim:"#f8f5ee",accent:"#ff8a5c",baseH:5,litProb:.3,antenna:!0}),e(46.5,-36.2,19.4,8.2,.068,"#e7d8c1"),e(46.5,-36.2,17.6,6.4,.072,"#dccbb0"),t("matte",44.5,2.36,-33.5,15.2,4.72,.6,"#181c24"),t("matte",44.5,4.84,-33.5,15.7,.26,.86,"#f6efe2");for(const l of[-1,1])t("matte",44.5+l*6.9,2.3,-33.2,.5,4.6,.5,"#ff8a5c");const r=qo(1024,320,(l,c,h)=>{const d=["#ff5d73","#ff9f43","#ffd93d","#4bd486","#3fb8ff","#a77bf3","#ff6bcb"];l.fillStyle="#131b2b",l.fillRect(0,0,c,h);for(let u=0;u<22;u++)l.fillStyle=d[u%d.length],l.beginPath(),l.moveTo(-60+u*52,h),l.lineTo(-20+u*52,0),l.lineTo(14+u*52,0),l.lineTo(-26+u*52,h),l.closePath(),l.fill();l.fillStyle="rgba(10,15,26,0.78)",l.beginPath(),l.roundRect(110,86,804,152,26),l.fill(),l.strokeStyle="#ffd36b",l.lineWidth=5,l.stroke(),l.textAlign="center",l.textBaseline="middle",l.fillStyle="#fff4e0",l.font='italic 800 112px "Bebas Neue", "Arial Narrow", Impact, sans-serif',"letterSpacing"in l&&(l.letterSpacing="8px"),l.shadowColor="#ff7a4d",l.shadowBlur=24,l.fillText("CHROMA COAST",c/2,156),l.shadowBlur=0,l.fillStyle="#ffd36b",l.font='600 26px "Space Grotesk", Arial, sans-serif',"letterSpacing"in l&&(l.letterSpacing="10px"),l.fillText("56 COATS OF COLOR · ONE ENDLESS COAST",c/2,274)}),o=new dn({map:r,toneMapped:!1}),a=new me(new an(14.2,4.3),o);a.position.set(44.5,2.4,-33.18),a.rotation.y=Math.PI,a.renderOrder=2,s.scene.add(a),i(44.5,-33.5,15.4,.8,4.9),s.umbrella(54,-35.2,"#19c0b7",.07,.88),s.lounger(55.8,-36.8,.2,"#f6f1e7"),s.bench(38.4,-38,0,"#c9774f"),s.bush(37.2,-34.8,1.2,.8,1.2,"#4d8c49"),s.bush(36.1,-35.4,.9,.62,.9,"#e86a84"),s.bush(58.6,-33.8,1.15,.75,1.15,"#4d8c49"),n(36.2,-60,{height:6.8,leanX:.5,leanZ:.4}),n(58,-60.6,{height:6.6,leanX:-.3,leanZ:.5}),n(58.15,-35.2,{height:6.2,leanX:.2,leanZ:-.4}),n(58,-40.8,{height:6.8,leanX:.4,leanZ:.3}),n(76.4,-60.4,{height:6.4,leanX:-.4,leanZ:.4}),n(36.3,-32.4,{height:6,leanX:.4,leanZ:-.4})}function d_(s){const{palm:t,quad:e,collider:n}=s;Ao(s,{x:-64.5,z:-86.5,w:14.5,d:13.5,h:60,podium:7,tint:"#1b6f92",trim:"#f3e9db",fin:"#fcf5ea",accent:"#ffc65a",crown:8.5,spire:12,litProb:.15}),Er(s,{x:-43.5,z:-86.5,w:12,d:13.5,h:40,wall:"#f2d3d8",trim:"#fff6f1",accent:"#e9657b",neon:"#ff7d9b",neon2:"#ffe27a",crownH:8,baseH:5,litProb:.32}),Ao(s,{x:-8,z:-86.5,w:13.5,d:10.5,h:66,podium:7.5,tint:"#17618a",trim:"#f4ebdd",fin:"#f1d59b",accent:"#ffcb63",crown:9.5,spire:13,litProb:.15}),tc(s,{x:11.5,z:-86.5,w:10.5,d:11.5,h:48,wall:"#e9e0f1",trim:"#fbf8ff",accent:"#8a6cf0",baseH:5,litProb:.32,antenna:!0}),Er(s,{x:44.5,z:-86.5,w:13,d:12,h:44,wall:"#bfe1ef",trim:"#f8fbfd",accent:"#ff8a5c",balconies:["S"],neon:"#3fe0ff",neon2:"#ffce5c",crownH:8.5,baseH:5,litProb:.32}),Ao(s,{x:66.5,z:-86,w:13.5,d:11.5,h:58,podium:7,tint:"#1f7a8c",trim:"#f3eadb",fin:"#f7f0e4",accent:"#ffc65a",crown:8,spire:11.5,litProb:.15}),e(-56,-78.2,34,4.6,.066,"#d7cabb"),e(0,-77.8,38,3.8,.066,"#d7cabb"),e(56,-78.2,36,4.2,.066,"#d7cabb");const i=[[-76.2,-75.4,6.8,.5,-.4],[-36.2,-75.2,6.4,-.4,-.4],[-76.3,-94.6,6.2,.4,.5],[-36.3,-94.8,6.6,-.4,.3],[-52.2,-78.4,5.8,.3,-.4],[-20.2,-75.2,6.6,.5,-.4],[20,-75.4,6.4,-.4,-.4],[-20.2,-94.6,6,.4,.5],[20.1,-94.4,6.4,-.4,.4],[2.4,-79,6,.2,.4],[36.2,-75.4,6.6,.4,-.4],[76.4,-75.6,6.2,-.4,-.4],[36.2,-94.2,6.4,.4,.4],[53.4,-94.8,6,-.4,.4],[54.8,-75.4,5.8,-.3,-.4]];for(const[r,o,a,l,c]of i)t(r,o,{height:a,leanX:l,leanZ:c,scale:1.05})}function f_(s){const{palm:t,lamp:e,box:n,quad:i,collider:r,umbrella:o,surfboard:a,bench:l}=s;for(const x of[-118,-100,-82,-66,-50,-32,-14,2,18,30,64,80,98,116])t(x,34.3,{height:6.4+x*7%5*.28,leanX:x%3*.18-.15,leanZ:-.45,scale:1.03});for(const x of[-110,-86,-68,-38,-14,10,58,82,106])e(x,33.55,Math.PI/2,6.6);const c=[[-104,43.4,"#ff6b57"],[-88,39.6,"#1fc3b8"],[-74,46.6,"#ffd24b"],[-62,40,"#8e7bff"],[-35,42.4,"#ff7d94"],[-22,46.6,"#1fc3b8"],[-3,39.4,"#ffd24b"],[6,47.2,"#ff6b57"],[19,38.8,"#8e7bff"],[29,45.4,"#1fc3b8"],[58,41,"#ff6b57"],[70,46.6,"#ffd24b"],[84,40.2,"#ff7d94"],[98,46,"#1fc3b8"],[112,41.2,"#8e7bff"],[121,47.6,"#ffd24b"]];for(const[x,S,y]of c)s.beachSet(x,S,y);const h=-12,d=43.6;for(const x of[-1,1])for(const S of[-1,1]){const y=new be(.11,.14,1.7,6);y.translate(h+x*1.4,.85,d+S*1.35),s.add("matte",y,"#f4ecdd")}n("matte",h,1.78,d,3.7,.24,3.6,"#f8f1e4"),n("matte",h,2.76,d-.2,2.7,1.8,2.5,"#ff8a6b"),n("matte",h,2.95,d+1.08,1.6,.85,.1,"#143347"),n("matte",h,2.95,d+1.12,.1,.9,.08,"#f8f1e4");const u=new Os(2.6,1.15,4,1);u.rotateY(Math.PI/4),u.translate(h,4.2,d-.2),s.add("matte",u,"#fff3e2");const f=new Ge(1.5,.14,4.2);f.rotateX(.42),f.translate(h,.98,d-3),s.add("matte",f,"#e9dcc4"),n("emissive",h,3.05,d+1.15,.5,.22,.06,"#ffe6b0");const p=new be(.04,.05,3,6);p.translate(h-1.5,3.2,d-1.4),s.add("matte",p,"#f6efe2"),n("matte",h-1,4.35,d-1.4,.95,.55,.05,"#ffcf4a"),r(h,d,3.9,4.2,2.2),a(-9.25,42,.25,.18,"#1fc3b8"),a(-9.05,41.4,.2,.12,"#ff7d6b");const _=12.5,g=48.2;for(const x of[-1,1]){const S=new be(.07,.08,2.7,6);S.translate(_+x*4,1.3,g),s.add("matte",S,"#f6efe2")}n("matte",_,2.35,g,8,.08,.08,"#fff3e2");const m=new Ge(8,.82,.03);m.translate(_,1.92,g),s.add("matte",m,"#efe7d9"),i(_,g,8,.5,.032,"#dcc7a0"),a(24.2,46.8,-.3,.1,"#ffd24b"),n("matte",0,.1,32.75,260,.2,.5,"#b59a77")}function p_(s){const{box:t,quad:e,palm:n,collider:i,bench:r,lamp:o,sign:a}=s,l=Cn.pier,c=l.x,h=l.width,d=35.6,u=l.deckEndZ+.6,f=u-d,p=(d+u)/2,_="#b88a5d",g="#8b6543",m="#f6eee0";t("matte",c,-.125,p,h,.3,f,_);for(let T=d+.7;T<u;T+=1.35)e(c,T,h-.06,.085,.036,g);for(const T of[-1,1])e(c+T*1.9,p,.16,f-1.4,.038,"#d8b185");const x=97.6,S=104.6,y=13.2,E=(x+S)/2;t("matte",c,-.125,E,y,.3,S-x,_);for(let T=x+.6;T<S;T+=1.35)e(c,T,y-.06,.085,.036,g);e(c,x+.4,y-.2,.35,.039,"#e0bd92"),e(c,S-.5,y-.2,.35,.039,"#e0bd92");const b=(T,I,D,F,{collide:O=!0,posts:H=!0}={})=>{const G=D-T,X=F-I,tt=Math.hypot(G,X),J=(T+D)/2,Tt=(I+F)/2,q=Math.atan2(G,X);if(H){const at=Math.max(1,Math.round(tt/4));for(let gt=0;gt<=at;gt++){const Ct=gt/at;t("matte",T+G*Ct,.68,I+X*Ct,.14,1.3,.14,m);const ut=new Ln(.115,7,5);ut.translate(T+G*Ct,1.38,I+X*Ct),s.add("matte",ut,m)}}t("matte",J,1.28,Tt,.16,.11,tt,m,q),t("matte",J,.72,Tt,.07,.08,tt,m,q),O&&i(J,Tt,Math.abs(G)+.34,Math.abs(X)+.34,2.2,{rotY:q})},v=37.4,M=x+.3;b(c-h/2+.16,v,c-h/2+.16,M),b(c+h/2-.16,v,c+h/2-.16,M),b(c-y/2+.16,x,c-y/2+.16,S-.2),b(c+y/2-.16,x,c+y/2-.16,S-.2),b(c-y/2+.16,S-.2,c+y/2-.16,S-.2),b(c-y/2+.16,x,c-h/2-.15,x),b(c+y/2-.16,x,c+h/2+.15,x);for(let T=38.5;T<100;T+=6.2)for(const I of[-1,1]){const D=new be(.34,.38,6.4,8);D.translate(c+I*2.9,-2.9,T),s.add("matte",D,"#6d5744"),t("matte",c+I*2.9,.98,T,.52,.28,.52,g)}for(const[T,I]of[[-5.6,98.4],[5.6,98.4],[-5.6,103.6],[5.6,103.6],[0,103.8]]){const D=new be(.4,.46,6.8,8);D.translate(c+T,-3,I),s.add("matte",D,"#6d5744")}Zo(s,{x:c,z:37,rotY:0,width:9.8,height:5.7,post:"#fbf3e4",accent:"#ff8a5a",signText:"SUNSET PIER",signOpts:{w:8.4,h:1.8,sub:"EST. 1962 · LIVE MUSIC NIGHTLY",accent:"#ff9a62",color:"#fff4e0",bg:"rgba(12,22,34,0.93)"}});const A=39.4,w=48.6;t("matte",A,1.42,w,1.75,2.84,5.2,"#1fb7b0"),t("matte",A,2.94,w,2.3,.22,5.8,"#ff8a6b");for(let T=0;T<6;T++)t("matte",A+1.08,2.86,w-2.2+T*.88,.5,.1,.44,T%2?"#fff4e2":"#ff8a6b");s.plane("emissive",A+.89,1.85,w,3.6,1.15,"#ffe0a0",Math.PI/2),t("matte",A+.88,1.35,w,.36,.11,4.2,"#fff4e2");for(const T of[-1.6,0,1.6])t("matte",A+.9,1.85,w+T,.08,1.2,.1,"#1a2a33");a("BAIT & BOARDS",{x:A,y:3.34,z:w+2.3,w:2.6,h:.6,rotY:0,accent:"#ffd36b",color:"#fff3df",bg:"rgba(13,25,33,0.92)",italic:!1,glow:!1,letterSpacing:6}),i(A,w,1.9,5.4,3.1),s.surfboard(A+.98,w+2.35,.05,.12,"#ffd24b"),s.surfboard(A+1.02,w-2.3,-.05,-.1,"#ff7d6b");for(const[T,I,D]of[[39,43.5,0],[45,50,Math.PI],[39,59,0],[45,66,Math.PI],[39,74,0],[45,82,Math.PI],[39,91,0],[45,96.5,Math.PI]])o(T,I,D,5.6);r(38,102.3,Math.PI,"#c9774f"),r(46,102.3,Math.PI,"#c9774f"),i(38,102.3,2.1,.8,1.2),i(46,102.3,2.1,.8,1.2);for(const[T,I]of[[36.6,103.2],[47.4,103.2]])t("matte",T,.42,I,2.1,.8,2.1,"#f3ead9"),t("foliage",T,.86,I,1.6,.24,1.6,"#4d8c49"),n(T,I,{height:6.2,leanX:T<42?.5:-.5,leanZ:-.5,baseY:.84,collide:!0});const P=new be(.07,.11,1.4,8);P.rotateX(1.25),P.translate(42,1.62,103.9),s.add("gloss",P,"#d9dde3"),ss(s,"matte",42,.85,103.75,.07,.09,1.6,"#3a404a",8);const N=new is(1.3,1.55,8);N.rotateX(-Math.PI/2),N.translate(42,.075,99.7),s.add("emissive",N,"#ffd36b"),a("PIER END · 0.9 MI",{x:42,y:3.15,z:103.95,w:4.2,h:.72,rotY:Math.PI,accent:"#ffd36b",color:"#fff4e2",bg:"rgba(14,24,36,0.92)",italic:!0,glow:!1,letterSpacing:4}),t("matte",42,3.15,104.05,4.5,.95,.16,"#f6eee0"),s.boat(-96,76,{hull:"#f6efe2",accent:"#ff6b57",sail:"#fff3dd",yaw:.7,len:8}),s.boat(-48,94,{hull:"#f3e8d6",accent:"#1fc3b8",sail:"#ffe8c4",yaw:-.5,len:6.5}),s.boat(8,124,{hull:"#fbf4e8",accent:"#ffb84d",sail:"#fff3dd",yaw:.4,len:9}),s.boat(82,82,{hull:"#f6efe2",accent:"#3b82f6",sail:"#ffe4c4",yaw:2.4,len:7.5}),s.boat(112,122,{hull:"#f5ecdc",accent:"#a55eea",sail:"#fff3dd",yaw:-1.1,len:8.5}),s.boat(-150,116,{hull:"#f6efe2",accent:"#ff7d94",sail:"#fff3dd",yaw:.9,len:9}),s.boat(170,90,{hull:"#f6efe2",accent:"#19b3ad",sail:"#ffe8c4",yaw:-2,len:7})}function m_(s){const{lamp:t}=s;t(-77.4,-44,Math.PI,6.6),t(-77.4,-86,Math.PI,6.6),t(-90.6,-44,0,6.6),t(-90.6,-86,0,6.6),t(-34.6,-86,0,6.6),t(-34.6,-46,0,6.6),t(-21.4,-56,Math.PI,6.6),t(-21.4,-90,Math.PI,6.6),t(34.6,-45,Math.PI,6.6),t(34.6,-85,Math.PI,6.6),t(21.4,-56,0,6.6),t(21.4,-36,0,6.6),t(77.4,-42,0,6.6),t(77.4,-86,0,6.6),t(90.6,-44,Math.PI,6.6),t(90.6,-86,Math.PI,6.6),t(-106.4,-48,Math.PI,6.6),t(-106.4,-86,Math.PI,6.6),t(106.4,-48,0,6.6),t(106.4,-86,0,6.6);for(const[e,n]of[[-66,-Math.PI/2],[14,-Math.PI/2],[70,-Math.PI/2]])t(e,-17.4,n,6.6);for(const[e,n]of[[-64,Math.PI/2],[-6,Math.PI/2],[66,Math.PI/2],[74,Math.PI/2]])t(e,-29.4,n,6.6);for(const[e,n]of[[-64,-Math.PI/2],[-8,-Math.PI/2],[16,-Math.PI/2],[59,-Math.PI/2],[70,-Math.PI/2]])t(e,-61.4,n,6.6);for(const[e,n]of[[-64,Math.PI/2],[-6,Math.PI/2],[12,Math.PI/2],[52,Math.PI/2],[70,Math.PI/2]])t(e,-74.5,n,6.6);for(const e of[-64,-44,-8,12,46,68])t(e,-107.4,-Math.PI/2,6.6)}function g_(s){const t=s.collider;t(-1,-115.2,262,2,16),t(-126.2,-30,2,180,16),t(128.2,-30,2,180,16),t(0,-116.4,262,2,16),t(-44.9,52.9,166.7,1.4,14),t(87.4,52.9,83.7,1.4,14),t(42,105.9,16,1.4,14)}function v_(s,{quality:t="high"}={}){const e=e_(s,{quality:t});e.scene=s,s_(e),r_(e),o_(e),a_(e),l_(e),c_(e),h_(e),u_(e),d_(e),f_(e),p_(e),m_(e),i_(e),g_(e);const n=e.finalize();return{kit:e,visuals:n,colliders:e.colliders,gates:cd,update(i){e.update(i)}}}class kn{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){const t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){const t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){const e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new C);const e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new C);const n=this.elements,i=t.x,r=t.y,o=t.z;return e.x=n[0]*i+n[1]*r+n[2]*o,e.y=n[3]*i+n[4]*r+n[5]*o,e.z=n[6]*i+n[7]*r+n[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new kn);const n=this.elements,i=t.elements,r=e.elements,o=n[0],a=n[1],l=n[2],c=n[3],h=n[4],d=n[5],u=n[6],f=n[7],p=n[8],_=i[0],g=i[1],m=i[2],x=i[3],S=i[4],y=i[5],E=i[6],b=i[7],v=i[8];return r[0]=o*_+a*x+l*E,r[1]=o*g+a*S+l*b,r[2]=o*m+a*y+l*v,r[3]=c*_+h*x+d*E,r[4]=c*g+h*S+d*b,r[5]=c*m+h*y+d*v,r[6]=u*_+f*x+p*E,r[7]=u*g+f*S+p*b,r[8]=u*m+f*y+p*v,e}scale(t,e){e===void 0&&(e=new kn);const n=this.elements,i=e.elements;for(let r=0;r!==3;r++)i[3*r+0]=t.x*n[3*r+0],i[3*r+1]=t.y*n[3*r+1],i[3*r+2]=t.z*n[3*r+2];return e}solve(t,e){e===void 0&&(e=new C);const n=3,i=4,r=[];let o,a;for(o=0;o<n*i;o++)r.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)r[o+i*a]=this.elements[o+3*a];r[3]=t.x,r[7]=t.y,r[11]=t.z;let l=3;const c=l;let h;const d=4;let u;do{if(o=c-l,r[o+i*o]===0){for(a=o+1;a<c;a++)if(r[o+i*a]!==0){h=d;do u=d-h,r[u+i*o]+=r[u+i*a];while(--h);break}}if(r[o+i*o]!==0)for(a=o+1;a<c;a++){const f=r[o+i*a]/r[o+i*o];h=d;do u=d-h,r[u+i*a]=u<=o?0:r[u+i*a]-r[u+i*o]*f;while(--h)}}while(--l);if(e.z=r[2*i+3]/r[2*i+2],e.y=(r[1*i+3]-r[1*i+2]*e.z)/r[1*i+1],e.x=(r[0*i+3]-r[0*i+2]*e.z-r[0*i+1]*e.y)/r[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new kn);const e=3,n=6,i=x_;let r,o;for(r=0;r<3;r++)for(o=0;o<3;o++)i[r+n*o]=this.elements[r+3*o];i[3]=1,i[9]=0,i[15]=0,i[4]=0,i[10]=1,i[16]=0,i[5]=0,i[11]=0,i[17]=1;let a=3;const l=a;let c;const h=n;let d;do{if(r=l-a,i[r+n*r]===0){for(o=r+1;o<l;o++)if(i[r+n*o]!==0){c=h;do d=h-c,i[d+n*r]+=i[d+n*o];while(--c);break}}if(i[r+n*r]!==0)for(o=r+1;o<l;o++){const u=i[r+n*o]/i[r+n*r];c=h;do d=h-c,i[d+n*o]=d<=r?0:i[d+n*o]-i[d+n*r]*u;while(--c)}}while(--a);r=2;do{o=r-1;do{const u=i[r+n*o]/i[r+n*r];c=n;do d=n-c,i[d+n*o]=i[d+n*o]-i[d+n*r]*u;while(--c)}while(o--)}while(--r);r=2;do{const u=1/i[r+n*r];c=n;do d=n-c,i[d+n*r]=i[d+n*r]*u;while(--c)}while(r--);r=2;do{o=2;do{if(d=i[e+o+n*r],isNaN(d)||d===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(r,o,d)}while(o--)}while(r--);return t}setRotationFromQuaternion(t){const e=t.x,n=t.y,i=t.z,r=t.w,o=e+e,a=n+n,l=i+i,c=e*o,h=e*a,d=e*l,u=n*a,f=n*l,p=i*l,_=r*o,g=r*a,m=r*l,x=this.elements;return x[0]=1-(u+p),x[1]=h-m,x[2]=d+g,x[3]=h+m,x[4]=1-(c+p),x[5]=f-_,x[6]=d-g,x[7]=f+_,x[8]=1-(c+u),this}transpose(t){t===void 0&&(t=new kn);const e=this.elements,n=t.elements;let i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}}const x_=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];class C{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new C);const n=t.x,i=t.y,r=t.z,o=this.x,a=this.y,l=this.z;return e.x=a*r-l*i,e.y=l*n-o*r,e.z=o*i-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new C(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new C(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new kn([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){const t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){const r=1/i;this.x*=r,this.y*=r,this.z*=r}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new C);const e=this.x,n=this.y,i=this.z;let r=Math.sqrt(e*e+n*n+i*i);return r>0?(r=1/r,t.x=e*r,t.y=n*r,t.z=i*r):(t.x=1,t.y=0,t.z=0),t}length(){const t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z;return Math.sqrt((r-e)*(r-e)+(o-n)*(o-n)+(a-i)*(a-i))}distanceSquared(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z;return(r-e)*(r-e)+(o-n)*(o-n)+(a-i)*(a-i)}scale(t,e){e===void 0&&(e=new C);const n=this.x,i=this.y,r=this.z;return e.x=t*n,e.y=t*i,e.z=t*r,e}vmul(t,e){return e===void 0&&(e=new C),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new C),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new C),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){const n=this.length();if(n>0){const i=__,r=1/n;i.set(this.x*r,this.y*r,this.z*r);const o=M_;Math.abs(i.x)<.9?(o.set(1,0,0),i.cross(o,t)):(o.set(0,1,0),i.cross(o,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){const i=this.x,r=this.y,o=this.z;n.x=i+(t.x-i)*e,n.y=r+(t.y-r)*e,n.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(Eh),Eh.almostEquals(t,e)}clone(){return new C(this.x,this.y,this.z)}}C.ZERO=new C(0,0,0);C.UNIT_X=new C(1,0,0);C.UNIT_Y=new C(0,1,0);C.UNIT_Z=new C(0,0,1);const __=new C,M_=new C,Eh=new C;class Tn{constructor(t){t===void 0&&(t={}),this.lowerBound=new C,this.upperBound=new C,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){const r=this.lowerBound,o=this.upperBound,a=n;r.copy(t[0]),a&&a.vmult(r,r),o.copy(r);for(let l=1;l<t.length;l++){let c=t[l];a&&(a.vmult(c,Th),c=Th),c.x>o.x&&(o.x=c.x),c.x<r.x&&(r.x=c.x),c.y>o.y&&(o.y=c.y),c.y<r.y&&(r.y=c.y),c.z>o.z&&(o.z=c.z),c.z<r.z&&(r.z=c.z)}return e&&(e.vadd(r,r),e.vadd(o,o)),i&&(r.x-=i,r.y-=i,r.z-=i,o.x+=i,o.y+=i,o.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new Tn().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){const e=this.lowerBound,n=this.upperBound,i=t.lowerBound,r=t.upperBound,o=i.x<=n.x&&n.x<=r.x||e.x<=r.x&&r.x<=n.x,a=i.y<=n.y&&n.y<=r.y||e.y<=r.y&&r.y<=n.y,l=i.z<=n.z&&n.z<=r.z||e.z<=r.z&&r.z<=n.z;return o&&a&&l}volume(){const t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){const e=this.lowerBound,n=this.upperBound,i=t.lowerBound,r=t.upperBound;return e.x<=i.x&&n.x>=r.x&&e.y<=i.y&&n.y>=r.y&&e.z<=i.z&&n.z>=r.z}getCorners(t,e,n,i,r,o,a,l){const c=this.lowerBound,h=this.upperBound;t.copy(c),e.set(h.x,c.y,c.z),n.set(h.x,h.y,c.z),i.set(c.x,h.y,h.z),r.set(h.x,c.y,h.z),o.set(c.x,h.y,c.z),a.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(t,e){const n=Ah,i=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],d=n[7];this.getCorners(i,r,o,a,l,c,h,d);for(let u=0;u!==8;u++){const f=n[u];t.pointToLocal(f,f)}return e.setFromPoints(n)}toWorldFrame(t,e){const n=Ah,i=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],d=n[7];this.getCorners(i,r,o,a,l,c,h,d);for(let u=0;u!==8;u++){const f=n[u];t.pointToWorld(f,f)}return e.setFromPoints(n)}overlapsRay(t){const{direction:e,from:n}=t,i=1/e.x,r=1/e.y,o=1/e.z,a=(this.lowerBound.x-n.x)*i,l=(this.upperBound.x-n.x)*i,c=(this.lowerBound.y-n.y)*r,h=(this.upperBound.y-n.y)*r,d=(this.lowerBound.z-n.z)*o,u=(this.upperBound.z-n.z)*o,f=Math.max(Math.max(Math.min(a,l),Math.min(c,h)),Math.min(d,u)),p=Math.min(Math.min(Math.max(a,l),Math.max(c,h)),Math.max(d,u));return!(p<0||f>p)}}const Th=new C,Ah=[new C,new C,new C,new C,new C,new C,new C,new C];class Rh{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){const r=i;i=n,n=r}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:r}=e;if(r>i){const o=r;r=i,i=o}this.matrix[(i*(i+1)>>1)+r-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}}class pd{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;const n=this._listeners;if(n[t]===void 0)return this;const i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;const n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,r=n.length;i<r;i++)n[i].call(this,t)}return this}}class Ue{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){const n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new C),this.normalize();const e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){const n=y_,i=S_;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{const n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new Ue);const n=this.x,i=this.y,r=this.z,o=this.w,a=t.x,l=t.y,c=t.z,h=t.w;return e.x=n*h+o*a+i*c-r*l,e.y=i*h+o*l+r*a-n*c,e.z=r*h+o*c+n*l-i*a,e.w=o*h-n*a-i*l-r*c,e}inverse(t){t===void 0&&(t=new Ue);const e=this.x,n=this.y,i=this.z,r=this.w;this.conjugate(t);const o=1/(e*e+n*n+i*i+r*r);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new Ue),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){const t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new C);const n=t.x,i=t.y,r=t.z,o=this.x,a=this.y,l=this.z,c=this.w,h=c*n+a*r-l*i,d=c*i+l*n-o*r,u=c*r+o*i-a*n,f=-o*n-a*i-l*r;return e.x=h*c+f*-o+d*-l-u*-a,e.y=d*c+f*-a+u*-o-h*-l,e.z=u*c+f*-l+h*-a-d*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,r;const o=this.x,a=this.y,l=this.z,c=this.w;switch(e){case"YZX":const h=o*a+l*c;if(h>.499&&(n=2*Math.atan2(o,c),i=Math.PI/2,r=0),h<-.499&&(n=-2*Math.atan2(o,c),i=-Math.PI/2,r=0),n===void 0){const d=o*o,u=a*a,f=l*l;n=Math.atan2(2*a*c-2*o*l,1-2*u-2*f),i=Math.asin(2*h),r=Math.atan2(2*o*c-2*a*l,1-2*d-2*f)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=r}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");const r=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(n/2),l=Math.sin(t/2),c=Math.sin(e/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=l*o*a+r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a-l*c*h):i==="YXZ"?(this.x=l*o*a+r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a+l*c*h):i==="ZXY"?(this.x=l*o*a-r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a-l*c*h):i==="ZYX"?(this.x=l*o*a-r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a+l*c*h):i==="YZX"?(this.x=l*o*a+r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a-l*c*h):i==="XZY"&&(this.x=l*o*a-r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a+l*c*h),this}clone(){return new Ue(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new Ue);const i=this.x,r=this.y,o=this.z,a=this.w;let l=t.x,c=t.y,h=t.z,d=t.w,u,f,p,_,g;return f=i*l+r*c+o*h+a*d,f<0&&(f=-f,l=-l,c=-c,h=-h,d=-d),1-f>1e-6?(u=Math.acos(f),p=Math.sin(u),_=Math.sin((1-e)*u)/p,g=Math.sin(e*u)/p):(_=1-e,g=e),n.x=_*i+g*l,n.y=_*r+g*c,n.z=_*o+g*h,n.w=_*a+g*d,n}integrate(t,e,n,i){i===void 0&&(i=new Ue);const r=t.x*n.x,o=t.y*n.y,a=t.z*n.z,l=this.x,c=this.y,h=this.z,d=this.w,u=e*.5;return i.x+=u*(r*d+o*h-a*c),i.y+=u*(o*d+a*l-r*h),i.z+=u*(a*d+r*c-o*l),i.w+=u*(-r*l-o*c-a*h),i}}const y_=new C,S_=new C,b_={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256};class zt{constructor(t){t===void 0&&(t={}),this.id=zt.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}}zt.idCounter=0;zt.types=b_;class _e{constructor(t){t===void 0&&(t={}),this.position=new C,this.quaternion=new Ue,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return _e.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return _e.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new C),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new C),n.vsub(t,i),e.conjugate(Ch),Ch.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new C),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new C),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new C),e.w*=-1,e.vmult(n,i),e.w*=-1,i}}const Ch=new Ue;class pr extends zt{constructor(t){t===void 0&&(t={});const{vertices:e=[],faces:n=[],normals:i=[],axes:r,boundingSphereRadius:o}=t;super({type:zt.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=r?r.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){const t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;const i=new C;for(let r=0;r!==t.length;r++){const o=t[r],a=o.length;for(let l=0;l!==a;l++){const c=(l+1)%a;e[o[l]].vsub(e[o[c]],i),i.normalize();let h=!1;for(let d=0;d!==n.length;d++)if(n[d].almostEquals(i)||n[d].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);const e=this.faceNormals[t]||new C;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;const n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){const n=this.faces[t],i=this.vertices[n[0]],r=this.vertices[n[1]],o=this.vertices[n[2]];pr.computeNormal(i,r,o,e)}static computeNormal(t,e,n,i){const r=new C,o=new C;e.vsub(t,o),n.vsub(e,r),r.cross(o,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,r,o,a,l,c){const h=new C;let d=-1,u=-Number.MAX_VALUE;for(let p=0;p<n.faces.length;p++){h.copy(n.faceNormals[p]),r.vmult(h,h);const _=h.dot(o);_>u&&(u=_,d=p)}const f=[];for(let p=0;p<n.faces[d].length;p++){const _=n.vertices[n.faces[d][p]],g=new C;g.copy(_),r.vmult(g,g),i.vadd(g,g),f.push(g)}d>=0&&this.clipFaceAgainstHull(o,t,e,f,a,l,c)}findSeparatingAxis(t,e,n,i,r,o,a,l){const c=new C,h=new C,d=new C,u=new C,f=new C,p=new C;let _=Number.MAX_VALUE;const g=this;if(g.uniqueAxes)for(let m=0;m!==g.uniqueAxes.length;m++){n.vmult(g.uniqueAxes[m],c);const x=g.testSepAxis(c,t,e,n,i,r);if(x===!1)return!1;x<_&&(_=x,o.copy(c))}else{const m=a?a.length:g.faces.length;for(let x=0;x<m;x++){const S=a?a[x]:x;c.copy(g.faceNormals[S]),n.vmult(c,c);const y=g.testSepAxis(c,t,e,n,i,r);if(y===!1)return!1;y<_&&(_=y,o.copy(c))}}if(t.uniqueAxes)for(let m=0;m!==t.uniqueAxes.length;m++){r.vmult(t.uniqueAxes[m],h);const x=g.testSepAxis(h,t,e,n,i,r);if(x===!1)return!1;x<_&&(_=x,o.copy(h))}else{const m=l?l.length:t.faces.length;for(let x=0;x<m;x++){const S=l?l[x]:x;h.copy(t.faceNormals[S]),r.vmult(h,h);const y=g.testSepAxis(h,t,e,n,i,r);if(y===!1)return!1;y<_&&(_=y,o.copy(h))}}for(let m=0;m!==g.uniqueEdges.length;m++){n.vmult(g.uniqueEdges[m],u);for(let x=0;x!==t.uniqueEdges.length;x++)if(r.vmult(t.uniqueEdges[x],f),u.cross(f,p),!p.almostZero()){p.normalize();const S=g.testSepAxis(p,t,e,n,i,r);if(S===!1)return!1;S<_&&(_=S,o.copy(p))}}return i.vsub(e,d),d.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,n,i,r,o){const a=this;pr.project(a,t,n,i,Ra),pr.project(e,t,r,o,Ca);const l=Ra[0],c=Ra[1],h=Ca[0],d=Ca[1];if(l<d||h<c)return!1;const u=l-d,f=h-c;return u<f?u:f}calculateLocalInertia(t,e){const n=new C,i=new C;this.computeLocalAABB(i,n);const r=n.x-i.x,o=n.y-i.y,a=n.z-i.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*r*2*r+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*r*2*r)}getPlaneConstantOfFace(t){const e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,r,o,a){const l=new C,c=new C,h=new C,d=new C,u=new C,f=new C,p=new C,_=new C,g=this,m=[],x=i,S=m;let y=-1,E=Number.MAX_VALUE;for(let w=0;w<g.faces.length;w++){l.copy(g.faceNormals[w]),n.vmult(l,l);const P=l.dot(t);P<E&&(E=P,y=w)}if(y<0)return;const b=g.faces[y];b.connectedFaces=[];for(let w=0;w<g.faces.length;w++)for(let P=0;P<g.faces[w].length;P++)b.indexOf(g.faces[w][P])!==-1&&w!==y&&b.connectedFaces.indexOf(w)===-1&&b.connectedFaces.push(w);const v=b.length;for(let w=0;w<v;w++){const P=g.vertices[b[w]],N=g.vertices[b[(w+1)%v]];P.vsub(N,c),h.copy(c),n.vmult(h,h),e.vadd(h,h),d.copy(this.faceNormals[y]),n.vmult(d,d),e.vadd(d,d),h.cross(d,u),u.negate(u),f.copy(P),n.vmult(f,f),e.vadd(f,f);const T=b.connectedFaces[w];p.copy(this.faceNormals[T]);const I=this.getPlaneConstantOfFace(T);_.copy(p),n.vmult(_,_);const D=I-_.dot(e);for(this.clipFaceAgainstPlane(x,S,_,D);x.length;)x.shift();for(;S.length;)x.push(S.shift())}p.copy(this.faceNormals[y]);const M=this.getPlaneConstantOfFace(y);_.copy(p),n.vmult(_,_);const A=M-_.dot(e);for(let w=0;w<x.length;w++){let P=_.dot(x[w])+A;if(P<=r&&(console.log(`clamped: depth=${P} to minDist=${r}`),P=r),P<=o){const N=x[w];if(P<=1e-6){const T={point:N,normal:_,depth:P};a.push(T)}}}}clipFaceAgainstPlane(t,e,n,i){let r,o;const a=t.length;if(a<2)return e;let l=t[t.length-1],c=t[0];r=n.dot(l)+i;for(let h=0;h<a;h++){if(c=t[h],o=n.dot(c)+i,r<0)if(o<0){const d=new C;d.copy(c),e.push(d)}else{const d=new C;l.lerp(c,r/(r-o),d),e.push(d)}else if(o<0){const d=new C;l.lerp(c,r/(r-o),d),e.push(d),e.push(c)}l=c,r=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new C);const n=this.vertices,i=this.worldVertices;for(let r=0;r!==this.vertices.length;r++)e.vmult(n[r],i[r]),t.vadd(i[r],i[r]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){const n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){const r=n[i];r.x<t.x?t.x=r.x:r.x>e.x&&(e.x=r.x),r.y<t.y?t.y=r.y:r.y>e.y&&(e.y=r.y),r.z<t.z?t.z=r.z:r.z>e.z&&(e.z=r.z)}}computeWorldFaceNormals(t){const e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new C);const n=this.faceNormals,i=this.worldFaceNormals;for(let r=0;r!==e;r++)t.vmult(n[r],i[r]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0;const e=this.vertices;for(let n=0;n!==e.length;n++){const i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){const r=this.vertices;let o,a,l,c,h,d,u=new C;for(let f=0;f<r.length;f++){u.copy(r[f]),e.vmult(u,u),t.vadd(u,u);const p=u;(o===void 0||p.x<o)&&(o=p.x),(c===void 0||p.x>c)&&(c=p.x),(a===void 0||p.y<a)&&(a=p.y),(h===void 0||p.y>h)&&(h=p.y),(l===void 0||p.z<l)&&(l=p.z),(d===void 0||p.z>d)&&(d=p.z)}n.set(o,a,l),i.set(c,h,d)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new C);const e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){const n=this.vertices.length,i=this.vertices;if(e){for(let r=0;r<n;r++){const o=i[r];e.vmult(o,o)}for(let r=0;r<this.faceNormals.length;r++){const o=this.faceNormals[r];e.vmult(o,o)}}if(t)for(let r=0;r<n;r++){const o=i[r];o.vadd(t,o)}}pointIsInside(t){const e=this.vertices,n=this.faces,i=this.faceNormals,r=new C;this.getAveragePointLocal(r);for(let o=0;o<this.faces.length;o++){let a=i[o];const l=e[n[o][0]],c=new C;t.vsub(l,c);const h=a.dot(c),d=new C;r.vsub(l,d);const u=a.dot(d);if(h<0&&u>0||h>0&&u<0)return!1}return-1}static project(t,e,n,i,r){const o=t.vertices.length,a=w_;let l=0,c=0;const h=E_,d=t.vertices;h.setZero(),_e.vectorToLocalFrame(n,i,e,a),_e.pointToLocalFrame(n,i,h,h);const u=h.dot(a);c=l=d[0].dot(a);for(let f=1;f<o;f++){const p=d[f].dot(a);p>l&&(l=p),p<c&&(c=p)}if(c-=u,l-=u,c>l){const f=c;c=l,l=f}r[0]=l,r[1]=c}}const Ra=[],Ca=[];new C;const w_=new C,E_=new C;class Qi extends zt{constructor(t){super({type:zt.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){const t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=C,r=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],l=new pr({vertices:r,faces:o,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new C),Qi.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){const i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){const n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let r=0;r!==n.length;r++)e.vmult(n[r],n[r]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){const i=this.halfExtents,r=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let o=0;o<r.length;o++)Li.set(r[o][0],r[o][1],r[o][2]),e.vmult(Li,Li),t.vadd(Li,Li),n(Li.x,Li.y,Li.z)}calculateWorldAABB(t,e,n,i){const r=this.halfExtents;Kn[0].set(r.x,r.y,r.z),Kn[1].set(-r.x,r.y,r.z),Kn[2].set(-r.x,-r.y,r.z),Kn[3].set(-r.x,-r.y,-r.z),Kn[4].set(r.x,-r.y,-r.z),Kn[5].set(r.x,r.y,-r.z),Kn[6].set(-r.x,r.y,-r.z),Kn[7].set(r.x,-r.y,r.z);const o=Kn[0];e.vmult(o,o),t.vadd(o,o),i.copy(o),n.copy(o);for(let a=1;a<8;a++){const l=Kn[a];e.vmult(l,l),t.vadd(l,l);const c=l.x,h=l.y,d=l.z;c>i.x&&(i.x=c),h>i.y&&(i.y=h),d>i.z&&(i.z=d),c<n.x&&(n.x=c),h<n.y&&(n.y=h),d<n.z&&(n.z=d)}}}const Li=new C,Kn=[new C,new C,new C,new C,new C,new C,new C,new C],ec={DYNAMIC:1,STATIC:2,KINEMATIC:4},nc={AWAKE:0,SLEEPY:1,SLEEPING:2};class Ft extends pd{constructor(t){t===void 0&&(t={}),super(),this.id=Ft.idCounter++,this.index=-1,this.world=null,this.vlambda=new C,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new C,this.previousPosition=new C,this.interpolatedPosition=new C,this.initPosition=new C,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new C,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new C,this.force=new C;const e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?Ft.STATIC:Ft.DYNAMIC,typeof t.type==typeof Ft.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=Ft.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new C,this.quaternion=new Ue,this.initQuaternion=new Ue,this.previousQuaternion=new Ue,this.interpolatedQuaternion=new Ue,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new C,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new C,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new C,this.invInertia=new C,this.invInertiaWorld=new kn,this.invMassSolve=0,this.invInertiaSolve=new C,this.invInertiaWorldSolve=new kn,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new C(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new C(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new Tn,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new C,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){const t=this.sleepState;this.sleepState=Ft.AWAKE,this.wakeUpAfterNarrowphase=!1,t===Ft.SLEEPING&&this.dispatchEvent(Ft.wakeupEvent)}sleep(){this.sleepState=Ft.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){const e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===Ft.AWAKE&&n<i?(this.sleepState=Ft.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(Ft.sleepyEvent)):e===Ft.SLEEPY&&n>i?this.wakeUp():e===Ft.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(Ft.sleepEvent))}}updateSolveMassProperties(){this.sleepState===Ft.SLEEPING||this.type===Ft.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new C),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new C),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new C),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new C),this.quaternion.vmult(t,e),e}addShape(t,e,n){const i=new C,r=new Ue;return e&&i.copy(e),n&&r.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(r),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){const e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){const t=this.shapes,e=this.shapeOffsets,n=t.length;let i=0;for(let r=0;r!==n;r++){const o=t[r];o.updateBoundingSphereRadius();const a=e[r].length(),l=o.boundingSphereRadius;a+l>i&&(i=a+l)}this.boundingRadius=i}updateAABB(){const t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,r=T_,o=A_,a=this.quaternion,l=this.aabb,c=R_;for(let h=0;h!==i;h++){const d=t[h];a.vmult(e[h],r),r.vadd(this.position,r),a.mult(n[h],o),d.calculateWorldAABB(r,o,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){const e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){const n=C_,i=P_;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new C),this.type!==Ft.DYNAMIC)return;this.sleepState===Ft.SLEEPING&&this.wakeUp();const n=L_;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new C),this.type!==Ft.DYNAMIC)return;const n=I_,i=N_;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===Ft.DYNAMIC&&(this.sleepState===Ft.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new C),this.type!==Ft.DYNAMIC)return;this.sleepState===Ft.SLEEPING&&this.wakeUp();const n=e,i=D_;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);const r=F_;n.cross(t,r),this.invInertiaWorld.vmult(r,r),this.angularVelocity.vadd(r,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new C),this.type!==Ft.DYNAMIC)return;const n=U_,i=O_;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){const t=z_;this.invMass=this.mass>0?1/this.mass:0;const e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Qi.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){const n=new C;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===Ft.DYNAMIC||this.type===Ft.KINEMATIC)||this.sleepState===Ft.SLEEPING)return;const i=this.velocity,r=this.angularVelocity,o=this.position,a=this.force,l=this.torque,c=this.quaternion,h=this.invMass,d=this.invInertiaWorld,u=this.linearFactor,f=h*t;i.x+=a.x*f*u.x,i.y+=a.y*f*u.y,i.z+=a.z*f*u.z;const p=d.elements,_=this.angularFactor,g=l.x*_.x,m=l.y*_.y,x=l.z*_.z;r.x+=t*(p[0]*g+p[1]*m+p[2]*x),r.y+=t*(p[3]*g+p[4]*m+p[5]*x),r.z+=t*(p[6]*g+p[7]*m+p[8]*x),o.x+=i.x*t,o.y+=i.y*t,o.z+=i.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}}Ft.idCounter=0;Ft.COLLIDE_EVENT_NAME="collide";Ft.DYNAMIC=ec.DYNAMIC;Ft.STATIC=ec.STATIC;Ft.KINEMATIC=ec.KINEMATIC;Ft.AWAKE=nc.AWAKE;Ft.SLEEPY=nc.SLEEPY;Ft.SLEEPING=nc.SLEEPING;Ft.wakeupEvent={type:"wakeup"};Ft.sleepyEvent={type:"sleepy"};Ft.sleepEvent={type:"sleep"};const T_=new C,A_=new Ue,R_=new Tn,C_=new kn,P_=new kn;new kn;const L_=new C,I_=new C,N_=new C,D_=new C,F_=new C,U_=new C,O_=new C,z_=new C;class md{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&Ft.STATIC)!==0||t.sleepState===Ft.SLEEPING)&&((e.type&Ft.STATIC)!==0||e.sleepState===Ft.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){const r=B_;e.position.vsub(t.position,r);const o=(t.boundingRadius+e.boundingRadius)**2;r.lengthSquared()<o&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){const n=G_,i=H_,r=V_,o=t.length;for(let a=0;a!==o;a++)i[a]=t[a],r[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){const l=i[a].id,c=r[a].id,h=l<c?`${l},${c}`:`${c},${l}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){const l=n.keys.pop(),c=n[l];t.push(i[c]),e.push(r[c]),delete n[l]}}setWorld(t){}static boundingSphereCheck(t,e){const n=new C;t.position.vsub(e.position,n);const i=t.shapes[0],r=e.shapes[0];return Math.pow(i.boundingSphereRadius+r.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}}const B_=new C;new C;new Ue;new C;const G_={keys:[]},H_=[],V_=[];new C;new C;new C;class k_ extends md{constructor(){super()}collisionPairs(t,e,n){const i=t.bodies,r=i.length;let o,a;for(let l=0;l!==r;l++)for(let c=0;c!==l;c++)o=i[l],a=i[c],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){const r=t.bodies[i];r.aabbNeedsUpdate&&r.updateAABB(),r.aabb.overlaps(e)&&n.push(r)}return n}}class Tr{constructor(){this.rayFromWorld=new C,this.rayToWorld=new C,this.hitNormalWorld=new C,this.hitPointWorld=new C,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,r,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=r,this.body=o,this.distance=a}}let gd,vd,xd,_d,Md,yd,Sd;const ic={CLOSEST:1,ANY:2,ALL:4};gd=zt.types.SPHERE;vd=zt.types.PLANE;xd=zt.types.BOX;_d=zt.types.CYLINDER;Md=zt.types.CONVEXPOLYHEDRON;yd=zt.types.HEIGHTFIELD;Sd=zt.types.TRIMESH;class Xe{get[gd](){return this._intersectSphere}get[vd](){return this._intersectPlane}get[xd](){return this._intersectBox}get[_d](){return this._intersectConvex}get[Md](){return this._intersectConvex}get[yd](){return this._intersectHeightfield}get[Sd](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new C),e===void 0&&(e=new C),this.from=t.clone(),this.to=e.clone(),this.direction=new C,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=Xe.ANY,this.result=new Tr,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||Xe.ANY,this.result=e.result||new Tr,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(Ph),Pa.length=0,t.broadphase.aabbQuery(t,Ph,Pa),this.intersectBodies(Pa),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());const n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;const i=W_,r=X_;for(let o=0,a=t.shapes.length;o<a;o++){const l=t.shapes[o];if(!(n&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],r),t.quaternion.vmult(t.shapeOffsets[o],i),i.vadd(t.position,i),this.intersectShape(l,r,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){const r=this.from;if(rM(r,this.direction,n)>t.boundingSphereRadius)return;const a=this[t.type];a&&a.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,r){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,r)}_intersectPlane(t,e,n,i,r){const o=this.from,a=this.to,l=this.direction,c=new C(0,0,1);e.vmult(c,c);const h=new C;o.vsub(n,h);const d=h.dot(c);a.vsub(n,h);const u=h.dot(c);if(d*u>0||o.distanceTo(a)<d)return;const f=c.dot(l);if(Math.abs(f)<this.precision)return;const p=new C,_=new C,g=new C;o.vsub(n,p);const m=-c.dot(p)/f;l.scale(m,_),o.vadd(_,g),this.reportIntersection(c,g,r,i,-1)}getAABB(t){const{lowerBound:e,upperBound:n}=t,i=this.to,r=this.from;e.x=Math.min(i.x,r.x),e.y=Math.min(i.y,r.y),e.z=Math.min(i.z,r.z),n.x=Math.max(i.x,r.x),n.y=Math.max(i.y,r.y),n.z=Math.max(i.z,r.z)}_intersectHeightfield(t,e,n,i,r){t.data,t.elementSize;const o=q_;o.from.copy(this.from),o.to.copy(this.to),_e.pointToLocalFrame(n,e,o.from,o.from),_e.pointToLocalFrame(n,e,o.to,o.to),o.updateDirection();const a=Y_;let l,c,h,d;l=c=0,h=d=t.data.length-1;const u=new Tn;o.getAABB(u),t.getIndexOfPosition(u.lowerBound.x,u.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),t.getIndexOfPosition(u.upperBound.x,u.upperBound.y,a,!0),h=Math.min(h,a[0]+1),d=Math.min(d,a[1]+1);for(let f=l;f<h;f++)for(let p=c;p<d;p++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(f,p,u),!!u.overlapsRay(o)){if(t.getConvexTrianglePillar(f,p,!1),_e.pointToWorldFrame(n,e,t.pillarOffset,uo),this._intersectConvex(t.pillarConvex,e,uo,i,r,Lh),this.result.shouldStop)return;t.getConvexTrianglePillar(f,p,!0),_e.pointToWorldFrame(n,e,t.pillarOffset,uo),this._intersectConvex(t.pillarConvex,e,uo,i,r,Lh)}}}_intersectSphere(t,e,n,i,r){const o=this.from,a=this.to,l=t.radius,c=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),d=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-l**2,u=h**2-4*c*d,f=Z_,p=K_;if(!(u<0))if(u===0)o.lerp(a,u,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,r,i,-1);else{const _=(-h-Math.sqrt(u))/(2*c),g=(-h+Math.sqrt(u))/(2*c);if(_>=0&&_<=1&&(o.lerp(a,_,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,r,i,-1)),this.result.shouldStop)return;g>=0&&g<=1&&(o.lerp(a,g,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,r,i,-1))}}_intersectConvex(t,e,n,i,r,o){const a=$_,l=Ih,c=o&&o.faceList||null,h=t.faces,d=t.vertices,u=t.faceNormals,f=this.direction,p=this.from,_=this.to,g=p.distanceTo(_),m=c?c.length:h.length,x=this.result;for(let S=0;!x.shouldStop&&S<m;S++){const y=c?c[S]:S,E=h[y],b=u[y],v=e,M=n;l.copy(d[E[0]]),v.vmult(l,l),l.vadd(M,l),l.vsub(p,l),v.vmult(b,a);const A=f.dot(a);if(Math.abs(A)<this.precision)continue;const w=a.dot(l)/A;if(!(w<0)){f.scale(w,gn),gn.vadd(p,gn),zn.copy(d[E[0]]),v.vmult(zn,zn),M.vadd(zn,zn);for(let P=1;!x.shouldStop&&P<E.length-1;P++){$n.copy(d[E[P]]),Jn.copy(d[E[P+1]]),v.vmult($n,$n),v.vmult(Jn,Jn),M.vadd($n,$n),M.vadd(Jn,Jn);const N=gn.distanceTo(p);!(Xe.pointInTriangle(gn,zn,$n,Jn)||Xe.pointInTriangle(gn,$n,zn,Jn))||N>g||this.reportIntersection(a,gn,r,i,y)}}}}_intersectTrimesh(t,e,n,i,r,o){const a=J_,l=iM,c=sM,h=Ih,d=Q_,u=j_,f=tM,p=nM,_=eM,g=t.indices;t.vertices;const m=this.from,x=this.to,S=this.direction;c.position.copy(n),c.quaternion.copy(e),_e.vectorToLocalFrame(n,e,S,d),_e.pointToLocalFrame(n,e,m,u),_e.pointToLocalFrame(n,e,x,f),f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,u.x*=t.scale.x,u.y*=t.scale.y,u.z*=t.scale.z,f.vsub(u,d),d.normalize();const y=u.distanceSquared(f);t.tree.rayQuery(this,c,l);for(let E=0,b=l.length;!this.result.shouldStop&&E!==b;E++){const v=l[E];t.getNormal(v,a),t.getVertex(g[v*3],zn),zn.vsub(u,h);const M=d.dot(a),A=a.dot(h)/M;if(A<0)continue;d.scale(A,gn),gn.vadd(u,gn),t.getVertex(g[v*3+1],$n),t.getVertex(g[v*3+2],Jn);const w=gn.distanceSquared(u);!(Xe.pointInTriangle(gn,$n,zn,Jn)||Xe.pointInTriangle(gn,zn,$n,Jn))||w>y||(_e.vectorToWorldFrame(e,a,_),_e.pointToWorldFrame(n,e,gn,p),this.reportIntersection(_,p,r,i,v))}l.length=0}reportIntersection(t,e,n,i,r){const o=this.from,a=this.to,l=o.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof r<"u"?r:-1,this.mode){case Xe.ALL:this.hasHit=!0,c.set(o,a,t,e,n,i,l),c.hasHit=!0,this.callback(c);break;case Xe.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,i,l));break;case Xe.ANY:this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,i,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,$i),n.vsub(e,tr),t.vsub(e,La);const r=$i.dot($i),o=$i.dot(tr),a=$i.dot(La),l=tr.dot(tr),c=tr.dot(La);let h,d;return(h=l*a-o*c)>=0&&(d=r*c-o*a)>=0&&h+d<r*l-o*o}}Xe.CLOSEST=ic.CLOSEST;Xe.ANY=ic.ANY;Xe.ALL=ic.ALL;const Ph=new Tn,Pa=[],tr=new C,La=new C,W_=new C,X_=new Ue,gn=new C,zn=new C,$n=new C,Jn=new C;new C;new Tr;const Lh={faceList:[0]},uo=new C,q_=new Xe,Y_=[],Z_=new C,K_=new C,$_=new C;new C;new C;const Ih=new C,J_=new C,Q_=new C,j_=new C,tM=new C,eM=new C,nM=new C;new Tn;const iM=[],sM=new _e,$i=new C,fo=new C;function rM(s,t,e){e.vsub(s,$i);const n=$i.dot(t);return t.scale(n,fo),fo.vadd(s,fo),e.distanceTo(fo)}class Ps extends md{static checkBounds(t,e,n){let i,r;n===0?(i=t.position.x,r=e.position.x):n===1?(i=t.position.y,r=e.position.y):n===2&&(i=t.position.z,r=e.position.z);const o=t.boundingRadius,a=e.boundingRadius,l=i+o;return r-a<l}static insertionSortX(t){for(let e=1,n=t.length;e<n;e++){const i=t[e];let r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.x<=i.aabb.lowerBound.x);r--)t[r+1]=t[r];t[r+1]=i}return t}static insertionSortY(t){for(let e=1,n=t.length;e<n;e++){const i=t[e];let r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.y<=i.aabb.lowerBound.y);r--)t[r+1]=t[r];t[r+1]=i}return t}static insertionSortZ(t){for(let e=1,n=t.length;e<n;e++){const i=t[e];let r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.z<=i.aabb.lowerBound.z);r--)t[r+1]=t[r];t[r+1]=i}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;const e=this.axisList;this._addBodyHandler=n=>{e.push(n.body)},this._removeBodyHandler=n=>{const i=e.indexOf(n.body);i!==-1&&e.splice(i,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,n){const i=this.axisList,r=i.length,o=this.axisIndex;let a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==r;a++){const c=i[a];for(l=a+1;l<r;l++){const h=i[l];if(this.needBroadphaseCollision(c,h)){if(!Ps.checkBounds(c,h,o))break;this.intersectionTest(c,h,e,n)}}}}sortList(){const t=this.axisList,e=this.axisIndex,n=t.length;for(let i=0;i!==n;i++){const r=t[i];r.aabbNeedsUpdate&&r.updateAABB()}e===0?Ps.insertionSortX(t):e===1?Ps.insertionSortY(t):e===2&&Ps.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,n=0,i=0,r=0,o=0;const a=this.axisList,l=a.length,c=1/l;for(let f=0;f!==l;f++){const p=a[f],_=p.position.x;t+=_,e+=_*_;const g=p.position.y;n+=g,i+=g*g;const m=p.position.z;r+=m,o+=m*m}const h=e-t*t*c,d=i-n*n*c,u=o-r*r*c;h>d?h>u?this.axisIndex=0:this.axisIndex=2:d>u?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);const i=this.axisIndex;let r="x";i===1&&(r="y"),i===2&&(r="z");const o=this.axisList;e.lowerBound[r],e.upperBound[r];for(let a=0;a<o.length;a++){const l=o[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(e)&&n.push(l)}return n}}class bd{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}}class Nh{constructor(){this.spatial=new C,this.rotational=new C}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}}class Cr{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=Cr.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new Nh,this.jacobianElementB=new Nh,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){const i=e,r=t,o=n;this.a=4/(o*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(o*o*r*(1+4*i))}computeB(t,e,n){const i=this.computeGW(),r=this.computeGq(),o=this.computeGiMf();return-r*t-i*e-o*n}computeGq(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.position,o=i.position;return t.spatial.dot(r)+e.spatial.dot(o)}computeGW(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.velocity,o=i.velocity,a=n.angularVelocity,l=i.angularVelocity;return t.multiplyVectors(r,a)+e.multiplyVectors(o,l)}computeGWlambda(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.vlambda,o=i.vlambda,a=n.wlambda,l=i.wlambda;return t.multiplyVectors(r,a)+e.multiplyVectors(o,l)}computeGiMf(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.force,o=n.torque,a=i.force,l=i.torque,c=n.invMassSolve,h=i.invMassSolve;return r.scale(c,Dh),a.scale(h,Fh),n.invInertiaWorldSolve.vmult(o,Uh),i.invInertiaWorldSolve.vmult(l,Oh),t.multiplyVectors(Dh,Uh)+e.multiplyVectors(Fh,Oh)}computeGiMGt(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.invMassSolve,o=i.invMassSolve,a=n.invInertiaWorldSolve,l=i.invInertiaWorldSolve;let c=r+o;return a.vmult(t.rotational,po),c+=po.dot(t.rotational),l.vmult(e.rotational,po),c+=po.dot(e.rotational),c}addToWlambda(t){const e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,r=this.bj,o=oM;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),r.vlambda.addScaledVector(r.invMassSolve*t,n.spatial,r.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,o),i.wlambda.addScaledVector(t,o,i.wlambda),r.invInertiaWorldSolve.vmult(n.rotational,o),r.wlambda.addScaledVector(t,o,r.wlambda)}computeC(){return this.computeGiMGt()+this.eps}}Cr.idCounter=0;const Dh=new C,Fh=new C,Uh=new C,Oh=new C,po=new C,oM=new C;class aM extends Cr{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new C,this.rj=new C,this.ni=new C}computeB(t){const e=this.a,n=this.b,i=this.bi,r=this.bj,o=this.ri,a=this.rj,l=lM,c=cM,h=i.velocity,d=i.angularVelocity;i.force,i.torque;const u=r.velocity,f=r.angularVelocity;r.force,r.torque;const p=hM,_=this.jacobianElementA,g=this.jacobianElementB,m=this.ni;o.cross(m,l),a.cross(m,c),m.negate(_.spatial),l.negate(_.rotational),g.spatial.copy(m),g.rotational.copy(c),p.copy(r.position),p.vadd(a,p),p.vsub(i.position,p),p.vsub(o,p);const x=m.dot(p),S=this.restitution+1,y=S*u.dot(m)-S*h.dot(m)+f.dot(c)-d.dot(l),E=this.computeGiMf();return-x*e-y*n-t*E}getImpactVelocityAlongNormal(){const t=uM,e=dM,n=fM,i=pM,r=mM;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,r),this.ni.dot(r)}}const lM=new C,cM=new C,hM=new C,uM=new C,dM=new C,fM=new C,pM=new C,mM=new C;new C;new C;new C;new C;new C;new C;new C;new C;new C;new C;class zh extends Cr{constructor(t,e,n){super(t,e,-n,n),this.ri=new C,this.rj=new C,this.t=new C}computeB(t){this.a;const e=this.b;this.bi,this.bj;const n=this.ri,i=this.rj,r=gM,o=vM,a=this.t;n.cross(a,r),i.cross(a,o);const l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),r.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(o);const h=this.computeGW(),d=this.computeGiMf();return-h*e-t*d}}const gM=new C,vM=new C;class Pr{constructor(t,e,n){n=bd.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=Pr.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}}Pr.idCounter=0;class rs{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=rs.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}}rs.idCounter=0;new C;new C;new C;new C;new C;new C;new C;new C;new C;new C;new C;class xM{constructor(t){t===void 0&&(t={}),t=bd.defaults(t,{chassisConnectionPointLocal:new C,chassisConnectionPointWorld:new C,directionLocal:new C,directionWorld:new C,axleLocal:new C,axleWorld:new C,suspensionRestLength:1,suspensionMaxLength:2,radius:1,suspensionStiffness:100,dampingCompression:10,dampingRelaxation:10,frictionSlip:10.5,forwardAcceleration:1,sideAcceleration:1,steering:0,rotation:0,deltaRotation:0,rollInfluence:.01,maxSuspensionForce:Number.MAX_VALUE,isFrontWheel:!0,clippedInvContactDotSuspension:1,suspensionRelativeVelocity:0,suspensionForce:0,slipInfo:0,skidInfo:0,suspensionLength:0,maxSuspensionTravel:1,useCustomSlidingRotationalSpeed:!1,customSlidingRotationalSpeed:-.1}),this.maxSuspensionTravel=t.maxSuspensionTravel,this.customSlidingRotationalSpeed=t.customSlidingRotationalSpeed,this.useCustomSlidingRotationalSpeed=t.useCustomSlidingRotationalSpeed,this.sliding=!1,this.chassisConnectionPointLocal=t.chassisConnectionPointLocal.clone(),this.chassisConnectionPointWorld=t.chassisConnectionPointWorld.clone(),this.directionLocal=t.directionLocal.clone(),this.directionWorld=t.directionWorld.clone(),this.axleLocal=t.axleLocal.clone(),this.axleWorld=t.axleWorld.clone(),this.suspensionRestLength=t.suspensionRestLength,this.suspensionMaxLength=t.suspensionMaxLength,this.radius=t.radius,this.suspensionStiffness=t.suspensionStiffness,this.dampingCompression=t.dampingCompression,this.dampingRelaxation=t.dampingRelaxation,this.frictionSlip=t.frictionSlip,this.forwardAcceleration=t.forwardAcceleration,this.sideAcceleration=t.sideAcceleration,this.steering=0,this.rotation=0,this.deltaRotation=0,this.rollInfluence=t.rollInfluence,this.maxSuspensionForce=t.maxSuspensionForce,this.engineForce=0,this.brake=0,this.isFrontWheel=t.isFrontWheel,this.clippedInvContactDotSuspension=1,this.suspensionRelativeVelocity=0,this.suspensionForce=0,this.slipInfo=0,this.skidInfo=0,this.suspensionLength=0,this.sideImpulse=0,this.forwardImpulse=0,this.raycastResult=new Tr,this.worldTransform=new _e,this.isInContact=!1}updateWheel(t){const e=this.raycastResult;if(this.isInContact){const n=e.hitNormalWorld.dot(e.directionWorld);e.hitPointWorld.vsub(t.position,Gh),t.getVelocityAtWorldPoint(Gh,Bh);const i=e.hitNormalWorld.dot(Bh);if(n>=-.1)this.suspensionRelativeVelocity=0,this.clippedInvContactDotSuspension=1/.1;else{const r=-1/n;this.suspensionRelativeVelocity=i*r,this.clippedInvContactDotSuspension=r}}else e.suspensionLength=this.suspensionRestLength,this.suspensionRelativeVelocity=0,e.directionWorld.scale(-1,e.hitNormalWorld),this.clippedInvContactDotSuspension=1}}const Bh=new C,Gh=new C;class _M{constructor(t){this.chassisBody=t.chassisBody,this.wheelInfos=[],this.sliding=!1,this.world=null,this.indexRightAxis=typeof t.indexRightAxis<"u"?t.indexRightAxis:2,this.indexForwardAxis=typeof t.indexForwardAxis<"u"?t.indexForwardAxis:0,this.indexUpAxis=typeof t.indexUpAxis<"u"?t.indexUpAxis:1,this.constraints=[],this.preStepCallback=()=>{},this.currentVehicleSpeedKmHour=0,this.numWheelsOnGround=0}addWheel(t){t===void 0&&(t={});const e=new xM(t),n=this.wheelInfos.length;return this.wheelInfos.push(e),n}setSteeringValue(t,e){const n=this.wheelInfos[e];n.steering=t}applyEngineForce(t,e){this.wheelInfos[e].engineForce=t}setBrake(t,e){this.wheelInfos[e].brake=t}addToWorld(t){t.addBody(this.chassisBody);const e=this;this.preStepCallback=()=>{e.updateVehicle(t.dt)},t.addEventListener("preStep",this.preStepCallback),this.world=t}getVehicleAxisWorld(t,e){e.set(t===0?1:0,t===1?1:0,t===2?1:0),this.chassisBody.vectorToWorldFrame(e,e)}updateVehicle(t){const e=this.wheelInfos,n=e.length,i=this.chassisBody;for(let d=0;d<n;d++)this.updateWheelTransform(d);this.currentVehicleSpeedKmHour=3.6*i.velocity.length();const r=new C;this.getVehicleAxisWorld(this.indexForwardAxis,r),r.dot(i.velocity)<0&&(this.currentVehicleSpeedKmHour*=-1);for(let d=0;d<n;d++)this.castRay(e[d]);this.updateSuspension(t);const o=new C,a=new C;for(let d=0;d<n;d++){const u=e[d];let f=u.suspensionForce;f>u.maxSuspensionForce&&(f=u.maxSuspensionForce),u.raycastResult.hitNormalWorld.scale(f*t,o),u.raycastResult.hitPointWorld.vsub(i.position,a),i.applyImpulse(o,a)}this.updateFriction(t);const l=new C,c=new C,h=new C;for(let d=0;d<n;d++){const u=e[d];i.getVelocityAtWorldPoint(u.chassisConnectionPointWorld,h);let f=1;if(this.indexUpAxis===1&&(f=-1),u.isInContact){this.getVehicleAxisWorld(this.indexForwardAxis,c);const p=c.dot(u.raycastResult.hitNormalWorld);u.raycastResult.hitNormalWorld.scale(p,l),c.vsub(l,c);const _=c.dot(h);u.deltaRotation=f*_*t/u.radius}(u.sliding||!u.isInContact)&&u.engineForce!==0&&u.useCustomSlidingRotationalSpeed&&(u.deltaRotation=(u.engineForce>0?1:-1)*u.customSlidingRotationalSpeed*t),Math.abs(u.brake)>Math.abs(u.engineForce)&&(u.deltaRotation=0),u.rotation+=u.deltaRotation,u.deltaRotation*=.99}}updateSuspension(t){const n=this.chassisBody.mass,i=this.wheelInfos,r=i.length;for(let o=0;o<r;o++){const a=i[o];if(a.isInContact){let l;const c=a.suspensionRestLength,h=a.suspensionLength,d=c-h;l=a.suspensionStiffness*d*a.clippedInvContactDotSuspension;const u=a.suspensionRelativeVelocity;let f;u<0?f=a.dampingCompression:f=a.dampingRelaxation,l-=f*u,a.suspensionForce=l*n,a.suspensionForce<0&&(a.suspensionForce=0)}else a.suspensionForce=0}}removeFromWorld(t){this.constraints,t.removeBody(this.chassisBody),t.removeEventListener("preStep",this.preStepCallback),this.world=null}castRay(t){const e=bM,n=wM;this.updateWheelTransformWorld(t);const i=this.chassisBody;let r=-1;const o=t.suspensionRestLength+t.radius;t.directionWorld.scale(o,e);const a=t.chassisConnectionPointWorld;a.vadd(e,n);const l=t.raycastResult;l.reset();const c=i.collisionResponse;i.collisionResponse=!1,this.world.rayTest(a,n,l),i.collisionResponse=c;const h=l.body;if(t.raycastResult.groundObject=0,h){r=l.distance,t.raycastResult.hitNormalWorld=l.hitNormalWorld,t.isInContact=!0;const d=l.distance;t.suspensionLength=d-t.radius;const u=t.suspensionRestLength-t.maxSuspensionTravel,f=t.suspensionRestLength+t.maxSuspensionTravel;t.suspensionLength<u&&(t.suspensionLength=u),t.suspensionLength>f&&(t.suspensionLength=f,t.raycastResult.reset());const p=t.raycastResult.hitNormalWorld.dot(t.directionWorld),_=new C;i.getVelocityAtWorldPoint(t.raycastResult.hitPointWorld,_);const g=t.raycastResult.hitNormalWorld.dot(_);if(p>=-.1)t.suspensionRelativeVelocity=0,t.clippedInvContactDotSuspension=1/.1;else{const m=-1/p;t.suspensionRelativeVelocity=g*m,t.clippedInvContactDotSuspension=m}}else t.suspensionLength=t.suspensionRestLength+0*t.maxSuspensionTravel,t.suspensionRelativeVelocity=0,t.directionWorld.scale(-1,t.raycastResult.hitNormalWorld),t.clippedInvContactDotSuspension=1;return r}updateWheelTransformWorld(t){t.isInContact=!1;const e=this.chassisBody;e.pointToWorldFrame(t.chassisConnectionPointLocal,t.chassisConnectionPointWorld),e.vectorToWorldFrame(t.directionLocal,t.directionWorld),e.vectorToWorldFrame(t.axleLocal,t.axleWorld)}updateWheelTransform(t){const e=MM,n=yM,i=SM,r=this.wheelInfos[t];this.updateWheelTransformWorld(r),r.directionLocal.scale(-1,e),n.copy(r.axleLocal),e.cross(n,i),i.normalize(),n.normalize();const o=r.steering,a=new Ue;a.setFromAxisAngle(e,o);const l=new Ue;l.setFromAxisAngle(n,r.rotation);const c=r.worldTransform.quaternion;this.chassisBody.quaternion.mult(a,c),c.mult(l,c),c.normalize();const h=r.worldTransform.position;h.copy(r.directionWorld),h.scale(r.suspensionLength,h),h.vadd(r.chassisConnectionPointWorld,h)}getWheelTransformWorld(t){return this.wheelInfos[t].worldTransform}updateFriction(t){const e=TM,n=this.wheelInfos,i=n.length,r=this.chassisBody,o=RM,a=AM;this.numWheelsOnGround=0;for(let h=0;h<i;h++){const d=n[h];d.raycastResult.body&&this.numWheelsOnGround++,d.sideImpulse=0,d.forwardImpulse=0,o[h]||(o[h]=new C),a[h]||(a[h]=new C)}for(let h=0;h<i;h++){const d=n[h],u=d.raycastResult.body;if(u){const f=a[h];this.getWheelTransformWorld(h).vectorToWorldFrame(EM[this.indexRightAxis],f);const _=d.raycastResult.hitNormalWorld,g=f.dot(_);_.scale(g,e),f.vsub(e,f),f.normalize(),_.cross(f,o[h]),o[h].normalize(),d.sideImpulse=HM(r,d.raycastResult.hitPointWorld,u,d.raycastResult.hitPointWorld,f),d.sideImpulse*=CM}}const l=1,c=.5;this.sliding=!1;for(let h=0;h<i;h++){const d=n[h],u=d.raycastResult.body;let f=0;if(d.slipInfo=1,u){const _=d.brake?d.brake:0;f=NM(r,u,d.raycastResult.hitPointWorld,o[h],_),f+=d.engineForce*t;const g=_/f;d.slipInfo*=g}if(d.forwardImpulse=0,d.skidInfo=1,u){d.skidInfo=1;const p=d.suspensionForce*t*d.frictionSlip,g=p*p;d.forwardImpulse=f;const m=d.forwardImpulse*c/d.forwardAcceleration,x=d.sideImpulse*l/d.sideAcceleration,S=m*m+x*x;if(d.sliding=!1,S>g){this.sliding=!0,d.sliding=!0;const y=p/Math.sqrt(S);d.skidInfo*=y}}}if(this.sliding)for(let h=0;h<i;h++){const d=n[h];d.sideImpulse!==0&&d.skidInfo<1&&(d.forwardImpulse*=d.skidInfo,d.sideImpulse*=d.skidInfo)}for(let h=0;h<i;h++){const d=n[h],u=new C;if(d.raycastResult.hitPointWorld.vsub(r.position,u),d.forwardImpulse!==0){const f=new C;o[h].scale(d.forwardImpulse,f),r.applyImpulse(f,u)}if(d.sideImpulse!==0){const f=d.raycastResult.body,p=new C;d.raycastResult.hitPointWorld.vsub(f.position,p);const _=new C;a[h].scale(d.sideImpulse,_),r.vectorToLocalFrame(u,u),u["xyz"[this.indexUpAxis]]*=d.rollInfluence,r.vectorToWorldFrame(u,u),r.applyImpulse(_,u),_.scale(-1,_),f.applyImpulse(_,p)}}}}new C;new C;new C;const MM=new C,yM=new C,SM=new C;new Xe;new C;const bM=new C,wM=new C,EM=[new C(1,0,0),new C(0,1,0),new C(0,0,1)],TM=new C,AM=[],RM=[],CM=1,PM=new C,LM=new C,IM=new C;function NM(s,t,e,n,i){let r=0;const o=e,a=PM,l=LM,c=IM;s.getVelocityAtWorldPoint(o,a),t.getVelocityAtWorldPoint(o,l),a.vsub(l,c);const h=n.dot(c),d=Hh(s,e,n),u=Hh(t,e,n),p=1/(d+u);return r=-h*p,i<r&&(r=i),r<-i&&(r=-i),r}const DM=new C,FM=new C,UM=new C,OM=new C;function Hh(s,t,e){const n=DM,i=FM,r=UM,o=OM;return t.vsub(s.position,n),n.cross(e,i),s.invInertiaWorld.vmult(i,o),o.cross(n,r),s.invMass+e.dot(r)}const zM=new C,BM=new C,GM=new C;function HM(s,t,e,n,i){if(i.lengthSquared()>1.1)return 0;const o=zM,a=BM,l=GM;s.getVelocityAtWorldPoint(t,o),e.getVelocityAtWorldPoint(n,a),o.vsub(a,l);const c=i.dot(l),h=1/(s.invMass+e.invMass);return-.2*c*h}new C;new C;new C;new C;new C;new C;new C;new C;new C;new C;new C;new C;new C;new C;new C;new C;new C;new C;new C;new C;new Tn;new C;new Tn;new C;new C;new C;new C;new C;new C;new C;new Tn;new C;new _e;new Tn;class VM{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){const e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}}class kM extends VM{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0;const i=this.iterations,r=this.tolerance*this.tolerance,o=this.equations,a=o.length,l=e.bodies,c=l.length,h=t;let d,u,f,p,_,g;if(a!==0)for(let y=0;y!==c;y++)l[y].updateSolveMassProperties();const m=XM,x=qM,S=WM;m.length=a,x.length=a,S.length=a;for(let y=0;y!==a;y++){const E=o[y];S[y]=0,x[y]=E.computeB(h),m[y]=1/E.computeC()}if(a!==0){for(let b=0;b!==c;b++){const v=l[b],M=v.vlambda,A=v.wlambda;M.set(0,0,0),A.set(0,0,0)}for(n=0;n!==i;n++){p=0;for(let b=0;b!==a;b++){const v=o[b];d=x[b],u=m[b],g=S[b],_=v.computeGWlambda(),f=u*(d-_-v.eps*g),g+f<v.minForce?f=v.minForce-g:g+f>v.maxForce&&(f=v.maxForce-g),S[b]+=f,p+=f>0?f:-f,v.addToWlambda(f)}if(p*p<r)break}for(let b=0;b!==c;b++){const v=l[b],M=v.velocity,A=v.angularVelocity;v.vlambda.vmul(v.linearFactor,v.vlambda),M.vadd(v.vlambda,M),v.wlambda.vmul(v.angularFactor,v.wlambda),A.vadd(v.wlambda,A)}let y=o.length;const E=1/h;for(;y--;)o[y].multiplier=S[y]*E}return n}}const WM=[],XM=[],qM=[];class YM{constructor(){this.objects=[],this.type=Object}release(){const t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){const e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}}class ZM extends YM{constructor(){super(...arguments),this.type=C}constructObject(){return new C}}const Ie={sphereSphere:zt.types.SPHERE,spherePlane:zt.types.SPHERE|zt.types.PLANE,boxBox:zt.types.BOX|zt.types.BOX,sphereBox:zt.types.SPHERE|zt.types.BOX,planeBox:zt.types.PLANE|zt.types.BOX,convexConvex:zt.types.CONVEXPOLYHEDRON,sphereConvex:zt.types.SPHERE|zt.types.CONVEXPOLYHEDRON,planeConvex:zt.types.PLANE|zt.types.CONVEXPOLYHEDRON,boxConvex:zt.types.BOX|zt.types.CONVEXPOLYHEDRON,sphereHeightfield:zt.types.SPHERE|zt.types.HEIGHTFIELD,boxHeightfield:zt.types.BOX|zt.types.HEIGHTFIELD,convexHeightfield:zt.types.CONVEXPOLYHEDRON|zt.types.HEIGHTFIELD,sphereParticle:zt.types.PARTICLE|zt.types.SPHERE,planeParticle:zt.types.PLANE|zt.types.PARTICLE,boxParticle:zt.types.BOX|zt.types.PARTICLE,convexParticle:zt.types.PARTICLE|zt.types.CONVEXPOLYHEDRON,cylinderCylinder:zt.types.CYLINDER,sphereCylinder:zt.types.SPHERE|zt.types.CYLINDER,planeCylinder:zt.types.PLANE|zt.types.CYLINDER,boxCylinder:zt.types.BOX|zt.types.CYLINDER,convexCylinder:zt.types.CONVEXPOLYHEDRON|zt.types.CYLINDER,heightfieldCylinder:zt.types.HEIGHTFIELD|zt.types.CYLINDER,particleCylinder:zt.types.PARTICLE|zt.types.CYLINDER,sphereTrimesh:zt.types.SPHERE|zt.types.TRIMESH,planeTrimesh:zt.types.PLANE|zt.types.TRIMESH};class KM{get[Ie.sphereSphere](){return this.sphereSphere}get[Ie.spherePlane](){return this.spherePlane}get[Ie.boxBox](){return this.boxBox}get[Ie.sphereBox](){return this.sphereBox}get[Ie.planeBox](){return this.planeBox}get[Ie.convexConvex](){return this.convexConvex}get[Ie.sphereConvex](){return this.sphereConvex}get[Ie.planeConvex](){return this.planeConvex}get[Ie.boxConvex](){return this.boxConvex}get[Ie.sphereHeightfield](){return this.sphereHeightfield}get[Ie.boxHeightfield](){return this.boxHeightfield}get[Ie.convexHeightfield](){return this.convexHeightfield}get[Ie.sphereParticle](){return this.sphereParticle}get[Ie.planeParticle](){return this.planeParticle}get[Ie.boxParticle](){return this.boxParticle}get[Ie.convexParticle](){return this.convexParticle}get[Ie.cylinderCylinder](){return this.convexConvex}get[Ie.sphereCylinder](){return this.sphereConvex}get[Ie.planeCylinder](){return this.planeConvex}get[Ie.boxCylinder](){return this.boxConvex}get[Ie.convexCylinder](){return this.convexConvex}get[Ie.heightfieldCylinder](){return this.heightfieldCylinder}get[Ie.particleCylinder](){return this.particleCylinder}get[Ie.sphereTrimesh](){return this.sphereTrimesh}get[Ie.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new ZM,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,r,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new aM(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;const l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);const c=n.material||t.material,h=i.material||e.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(a.restitution=c.restitution*h.restitution),a.si=r||n,a.sj=o||i,a}createFrictionEquationsFromContact(t,e){const n=t.bi,i=t.bj,r=t.si,o=t.sj,a=this.world,l=this.currentContactMaterial;let c=l.friction;const h=r.material||n.material,d=o.material||i.material;if(h&&d&&h.friction>=0&&d.friction>=0&&(c=h.friction*d.friction),c>0){const u=c*(a.frictionGravity||a.gravity).length();let f=n.invMass+i.invMass;f>0&&(f=1/f);const p=this.frictionEquationPool,_=p.length?p.pop():new zh(n,i,u*f),g=p.length?p.pop():new zh(n,i,u*f);return _.bi=g.bi=n,_.bj=g.bj=i,_.minForce=g.minForce=-u*f,_.maxForce=g.maxForce=u*f,_.ri.copy(t.ri),_.rj.copy(t.rj),g.ri.copy(t.ri),g.rj.copy(t.rj),t.ni.tangents(_.t,g.t),_.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),g.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),_.enabled=g.enabled=t.enabled,e.push(_,g),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;const n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];qi.setZero(),Es.setZero(),Ts.setZero();const r=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==r?(qi.vadd(e.ni,qi),Es.vadd(e.ri,Es),Ts.vadd(e.rj,Ts)):(qi.vsub(e.ni,qi),Es.vadd(e.rj,Es),Ts.vadd(e.ri,Ts));const o=1/t;Es.scale(o,n.ri),Ts.scale(o,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),qi.normalize(),qi.tangents(n.t,i.t)}getContacts(t,e,n,i,r,o,a){this.contactPointPool=r,this.frictionEquationPool=a,this.result=i,this.frictionResult=o;const l=QM,c=jM,h=$M,d=JM;for(let u=0,f=t.length;u!==f;u++){const p=t[u],_=e[u];let g=null;p.material&&_.material&&(g=n.getContactMaterial(p.material,_.material)||null);const m=p.type&Ft.KINEMATIC&&_.type&Ft.STATIC||p.type&Ft.STATIC&&_.type&Ft.KINEMATIC||p.type&Ft.KINEMATIC&&_.type&Ft.KINEMATIC;for(let x=0;x<p.shapes.length;x++){p.quaternion.mult(p.shapeOrientations[x],l),p.quaternion.vmult(p.shapeOffsets[x],h),h.vadd(p.position,h);const S=p.shapes[x];for(let y=0;y<_.shapes.length;y++){_.quaternion.mult(_.shapeOrientations[y],c),_.quaternion.vmult(_.shapeOffsets[y],d),d.vadd(_.position,d);const E=_.shapes[y];if(!(S.collisionFilterMask&E.collisionFilterGroup&&E.collisionFilterMask&S.collisionFilterGroup)||h.distanceTo(d)>S.boundingSphereRadius+E.boundingSphereRadius)continue;let b=null;S.material&&E.material&&(b=n.getContactMaterial(S.material,E.material)||null),this.currentContactMaterial=b||g||n.defaultContactMaterial;const v=S.type|E.type,M=this[v];if(M){let A=!1;S.type<E.type?A=M.call(this,S,E,h,d,l,c,p,_,S,E,m):A=M.call(this,E,S,d,h,c,l,_,p,S,E,m),A&&m&&(n.shapeOverlapKeeper.set(S.id,E.id),n.bodyOverlapKeeper.set(p.id,_.id))}}}}}sphereSphere(t,e,n,i,r,o,a,l,c,h,d){if(d)return n.distanceSquared(i)<(t.radius+e.radius)**2;const u=this.createContactEquation(a,l,t,e,c,h);i.vsub(n,u.ni),u.ni.normalize(),u.ri.copy(u.ni),u.rj.copy(u.ni),u.ri.scale(t.radius,u.ri),u.rj.scale(-e.radius,u.rj),u.ri.vadd(n,u.ri),u.ri.vsub(a.position,u.ri),u.rj.vadd(i,u.rj),u.rj.vsub(l.position,u.rj),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}spherePlane(t,e,n,i,r,o,a,l,c,h,d){const u=this.createContactEquation(a,l,t,e,c,h);if(u.ni.set(0,0,1),o.vmult(u.ni,u.ni),u.ni.negate(u.ni),u.ni.normalize(),u.ni.scale(t.radius,u.ri),n.vsub(i,mo),u.ni.scale(u.ni.dot(mo),Vh),mo.vsub(Vh,u.rj),-mo.dot(u.ni)<=t.radius){if(d)return!0;const f=u.ri,p=u.rj;f.vadd(n,f),f.vsub(a.position,f),p.vadd(i,p),p.vsub(l.position,p),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}}boxBox(t,e,n,i,r,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,r,o,a,l,t,e,d)}sphereBox(t,e,n,i,r,o,a,l,c,h,d){const u=this.v3pool,f=E1;n.vsub(i,go),e.getSideNormals(f,o);const p=t.radius;let _=!1;const g=A1,m=R1,x=C1;let S=null,y=0,E=0,b=0,v=null;for(let F=0,O=f.length;F!==O&&_===!1;F++){const H=S1;H.copy(f[F]);const G=H.length();H.normalize();const X=go.dot(H);if(X<G+p&&X>0){const tt=b1,J=w1;tt.copy(f[(F+1)%3]),J.copy(f[(F+2)%3]);const Tt=tt.length(),q=J.length();tt.normalize(),J.normalize();const at=go.dot(tt),gt=go.dot(J);if(at<Tt&&at>-Tt&&gt<q&&gt>-q){const Ct=Math.abs(X-G-p);if((v===null||Ct<v)&&(v=Ct,E=at,b=gt,S=G,g.copy(H),m.copy(tt),x.copy(J),y++,d))return!0}}}if(y){_=!0;const F=this.createContactEquation(a,l,t,e,c,h);g.scale(-p,F.ri),F.ni.copy(g),F.ni.negate(F.ni),g.scale(S,g),m.scale(E,m),g.vadd(m,g),x.scale(b,x),g.vadd(x,F.rj),F.ri.vadd(n,F.ri),F.ri.vsub(a.position,F.ri),F.rj.vadd(i,F.rj),F.rj.vsub(l.position,F.rj),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult)}let M=u.get();const A=T1;for(let F=0;F!==2&&!_;F++)for(let O=0;O!==2&&!_;O++)for(let H=0;H!==2&&!_;H++)if(M.set(0,0,0),F?M.vadd(f[0],M):M.vsub(f[0],M),O?M.vadd(f[1],M):M.vsub(f[1],M),H?M.vadd(f[2],M):M.vsub(f[2],M),i.vadd(M,A),A.vsub(n,A),A.lengthSquared()<p*p){if(d)return!0;_=!0;const G=this.createContactEquation(a,l,t,e,c,h);G.ri.copy(A),G.ri.normalize(),G.ni.copy(G.ri),G.ri.scale(p,G.ri),G.rj.copy(M),G.ri.vadd(n,G.ri),G.ri.vsub(a.position,G.ri),G.rj.vadd(i,G.rj),G.rj.vsub(l.position,G.rj),this.result.push(G),this.createFrictionEquationsFromContact(G,this.frictionResult)}u.release(M),M=null;const w=u.get(),P=u.get(),N=u.get(),T=u.get(),I=u.get(),D=f.length;for(let F=0;F!==D&&!_;F++)for(let O=0;O!==D&&!_;O++)if(F%3!==O%3){f[O].cross(f[F],w),w.normalize(),f[F].vadd(f[O],P),N.copy(n),N.vsub(P,N),N.vsub(i,N);const H=N.dot(w);w.scale(H,T);let G=0;for(;G===F%3||G===O%3;)G++;I.copy(n),I.vsub(T,I),I.vsub(P,I),I.vsub(i,I);const X=Math.abs(H),tt=I.length();if(X<f[G].length()&&tt<p){if(d)return!0;_=!0;const J=this.createContactEquation(a,l,t,e,c,h);P.vadd(T,J.rj),J.rj.copy(J.rj),I.negate(J.ni),J.ni.normalize(),J.ri.copy(J.rj),J.ri.vadd(i,J.ri),J.ri.vsub(n,J.ri),J.ri.normalize(),J.ri.scale(p,J.ri),J.ri.vadd(n,J.ri),J.ri.vsub(a.position,J.ri),J.rj.vadd(i,J.rj),J.rj.vsub(l.position,J.rj),this.result.push(J),this.createFrictionEquationsFromContact(J,this.frictionResult)}}u.release(w,P,N,T,I)}planeBox(t,e,n,i,r,o,a,l,c,h,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,r,o,a,l,t,e,d)}convexConvex(t,e,n,i,r,o,a,l,c,h,d,u,f){const p=W1;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,r,i,o,p,u,f)){const _=[],g=X1;t.clipAgainstHull(n,r,e,i,o,p,-100,100,_);let m=0;for(let x=0;x!==_.length;x++){if(d)return!0;const S=this.createContactEquation(a,l,t,e,c,h),y=S.ri,E=S.rj;p.negate(S.ni),_[x].normal.negate(g),g.scale(_[x].depth,g),_[x].point.vadd(g,y),E.copy(_[x].point),y.vsub(n,y),E.vsub(i,E),y.vadd(n,y),y.vsub(a.position,y),E.vadd(i,E),E.vsub(l.position,E),this.result.push(S),m++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(S,this.frictionResult)}this.enableFrictionReduction&&m&&this.createFrictionFromAverage(m)}}sphereConvex(t,e,n,i,r,o,a,l,c,h,d){const u=this.v3pool;n.vsub(i,P1);const f=e.faceNormals,p=e.faces,_=e.vertices,g=t.radius;let m=!1;for(let x=0;x!==_.length;x++){const S=_[x],y=D1;o.vmult(S,y),i.vadd(y,y);const E=N1;if(y.vsub(n,E),E.lengthSquared()<g*g){if(d)return!0;m=!0;const b=this.createContactEquation(a,l,t,e,c,h);b.ri.copy(E),b.ri.normalize(),b.ni.copy(b.ri),b.ri.scale(g,b.ri),y.vsub(i,b.rj),b.ri.vadd(n,b.ri),b.ri.vsub(a.position,b.ri),b.rj.vadd(i,b.rj),b.rj.vsub(l.position,b.rj),this.result.push(b),this.createFrictionEquationsFromContact(b,this.frictionResult);return}}for(let x=0,S=p.length;x!==S&&m===!1;x++){const y=f[x],E=p[x],b=F1;o.vmult(y,b);const v=U1;o.vmult(_[E[0]],v),v.vadd(i,v);const M=O1;b.scale(-g,M),n.vadd(M,M);const A=z1;M.vsub(v,A);const w=A.dot(b),P=B1;if(n.vsub(v,P),w<0&&P.dot(b)>0){const N=[];for(let T=0,I=E.length;T!==I;T++){const D=u.get();o.vmult(_[E[T]],D),i.vadd(D,D),N.push(D)}if(y1(N,b,n)){if(d)return!0;m=!0;const T=this.createContactEquation(a,l,t,e,c,h);b.scale(-g,T.ri),b.negate(T.ni);const I=u.get();b.scale(-w,I);const D=u.get();b.scale(-g,D),n.vsub(i,T.rj),T.rj.vadd(D,T.rj),T.rj.vadd(I,T.rj),T.rj.vadd(i,T.rj),T.rj.vsub(l.position,T.rj),T.ri.vadd(n,T.ri),T.ri.vsub(a.position,T.ri),u.release(I),u.release(D),this.result.push(T),this.createFrictionEquationsFromContact(T,this.frictionResult);for(let F=0,O=N.length;F!==O;F++)u.release(N[F]);return}else for(let T=0;T!==E.length;T++){const I=u.get(),D=u.get();o.vmult(_[E[(T+1)%E.length]],I),o.vmult(_[E[(T+2)%E.length]],D),i.vadd(I,I),i.vadd(D,D);const F=L1;D.vsub(I,F);const O=I1;F.unit(O);const H=u.get(),G=u.get();n.vsub(I,G);const X=G.dot(O);O.scale(X,H),H.vadd(I,H);const tt=u.get();if(H.vsub(n,tt),X>0&&X*X<F.lengthSquared()&&tt.lengthSquared()<g*g){if(d)return!0;const J=this.createContactEquation(a,l,t,e,c,h);H.vsub(i,J.rj),H.vsub(n,J.ni),J.ni.normalize(),J.ni.scale(g,J.ri),J.rj.vadd(i,J.rj),J.rj.vsub(l.position,J.rj),J.ri.vadd(n,J.ri),J.ri.vsub(a.position,J.ri),this.result.push(J),this.createFrictionEquationsFromContact(J,this.frictionResult);for(let Tt=0,q=N.length;Tt!==q;Tt++)u.release(N[Tt]);u.release(I),u.release(D),u.release(H),u.release(tt),u.release(G);return}u.release(I),u.release(D),u.release(H),u.release(tt),u.release(G)}for(let T=0,I=N.length;T!==I;T++)u.release(N[T])}}}planeConvex(t,e,n,i,r,o,a,l,c,h,d){const u=G1,f=H1;f.set(0,0,1),r.vmult(f,f);let p=0;const _=V1;for(let g=0;g!==e.vertices.length;g++)if(u.copy(e.vertices[g]),o.vmult(u,u),i.vadd(u,u),u.vsub(n,_),f.dot(_)<=0){if(d)return!0;const x=this.createContactEquation(a,l,t,e,c,h),S=k1;f.scale(f.dot(_),S),u.vsub(S,S),S.vsub(n,x.ri),x.ni.copy(f),u.vsub(i,x.rj),x.ri.vadd(n,x.ri),x.ri.vsub(a.position,x.ri),x.rj.vadd(i,x.rj),x.rj.vsub(l.position,x.rj),this.result.push(x),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(x,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}boxConvex(t,e,n,i,r,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,r,o,a,l,t,e,d)}sphereHeightfield(t,e,n,i,r,o,a,l,c,h,d){const u=e.data,f=t.radius,p=e.elementSize,_=iy,g=ny;_e.pointToLocalFrame(i,o,n,g);let m=Math.floor((g.x-f)/p)-1,x=Math.ceil((g.x+f)/p)+1,S=Math.floor((g.y-f)/p)-1,y=Math.ceil((g.y+f)/p)+1;if(x<0||y<0||m>u.length||S>u[0].length)return;m<0&&(m=0),x<0&&(x=0),S<0&&(S=0),y<0&&(y=0),m>=u.length&&(m=u.length-1),x>=u.length&&(x=u.length-1),y>=u[0].length&&(y=u[0].length-1),S>=u[0].length&&(S=u[0].length-1);const E=[];e.getRectMinMax(m,S,x,y,E);const b=E[0],v=E[1];if(g.z-f>v||g.z+f<b)return;const M=this.result;for(let A=m;A<x;A++)for(let w=S;w<y;w++){const P=M.length;let N=!1;if(e.getConvexTrianglePillar(A,w,!1),_e.pointToWorldFrame(i,o,e.pillarOffset,_),n.distanceTo(_)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(N=this.sphereConvex(t,e.pillarConvex,n,_,r,o,a,l,t,e,d)),d&&N||(e.getConvexTrianglePillar(A,w,!0),_e.pointToWorldFrame(i,o,e.pillarOffset,_),n.distanceTo(_)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(N=this.sphereConvex(t,e.pillarConvex,n,_,r,o,a,l,t,e,d)),d&&N))return!0;if(M.length-P>2)return}}boxHeightfield(t,e,n,i,r,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,r,o,a,l,t,e,d)}convexHeightfield(t,e,n,i,r,o,a,l,c,h,d){const u=e.data,f=e.elementSize,p=t.boundingSphereRadius,_=ty,g=ey,m=j1;_e.pointToLocalFrame(i,o,n,m);let x=Math.floor((m.x-p)/f)-1,S=Math.ceil((m.x+p)/f)+1,y=Math.floor((m.y-p)/f)-1,E=Math.ceil((m.y+p)/f)+1;if(S<0||E<0||x>u.length||y>u[0].length)return;x<0&&(x=0),S<0&&(S=0),y<0&&(y=0),E<0&&(E=0),x>=u.length&&(x=u.length-1),S>=u.length&&(S=u.length-1),E>=u[0].length&&(E=u[0].length-1),y>=u[0].length&&(y=u[0].length-1);const b=[];e.getRectMinMax(x,y,S,E,b);const v=b[0],M=b[1];if(!(m.z-p>M||m.z+p<v))for(let A=x;A<S;A++)for(let w=y;w<E;w++){let P=!1;if(e.getConvexTrianglePillar(A,w,!1),_e.pointToWorldFrame(i,o,e.pillarOffset,_),n.distanceTo(_)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(P=this.convexConvex(t,e.pillarConvex,n,_,r,o,a,l,null,null,d,g,null)),d&&P||(e.getConvexTrianglePillar(A,w,!0),_e.pointToWorldFrame(i,o,e.pillarOffset,_),n.distanceTo(_)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(P=this.convexConvex(t,e.pillarConvex,n,_,r,o,a,l,null,null,d,g,null)),d&&P))return!0}}sphereParticle(t,e,n,i,r,o,a,l,c,h,d){const u=K1;if(u.set(0,0,1),i.vsub(n,u),u.lengthSquared()<=t.radius*t.radius){if(d)return!0;const p=this.createContactEquation(l,a,e,t,c,h);u.normalize(),p.rj.copy(u),p.rj.scale(t.radius,p.rj),p.ni.copy(u),p.ni.negate(p.ni),p.ri.set(0,0,0),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}}planeParticle(t,e,n,i,r,o,a,l,c,h,d){const u=q1;u.set(0,0,1),a.quaternion.vmult(u,u);const f=Y1;if(i.vsub(a.position,f),u.dot(f)<=0){if(d)return!0;const _=this.createContactEquation(l,a,e,t,c,h);_.ni.copy(u),_.ni.negate(_.ni),_.ri.set(0,0,0);const g=Z1;u.scale(u.dot(i),g),i.vsub(g,g),_.rj.copy(g),this.result.push(_),this.createFrictionEquationsFromContact(_,this.frictionResult)}}boxParticle(t,e,n,i,r,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,r,o,a,l,t,e,d)}convexParticle(t,e,n,i,r,o,a,l,c,h,d){let u=-1;const f=J1,p=Q1;let _=null;const g=$1;if(g.copy(i),g.vsub(n,g),r.conjugate(kh),kh.vmult(g,g),t.pointIsInside(g)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,r),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(r);for(let m=0,x=t.faces.length;m!==x;m++){const S=[t.worldVertices[t.faces[m][0]]],y=t.worldFaceNormals[m];i.vsub(S[0],Wh);const E=-y.dot(Wh);if(_===null||Math.abs(E)<Math.abs(_)){if(d)return!0;_=E,u=m,f.copy(y)}}if(u!==-1){const m=this.createContactEquation(l,a,e,t,c,h);f.scale(_,p),p.vadd(i,p),p.vsub(n,p),m.rj.copy(p),f.negate(m.ni),m.ri.set(0,0,0);const x=m.ri,S=m.rj;x.vadd(i,x),x.vsub(l.position,x),S.vadd(n,S),S.vsub(a.position,S),this.result.push(m),this.createFrictionEquationsFromContact(m,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,r,o,a,l,c,h,d){return this.convexHeightfield(e,t,i,n,o,r,l,a,c,h,d)}particleCylinder(t,e,n,i,r,o,a,l,c,h,d){return this.convexParticle(e,t,i,n,o,r,l,a,c,h,d)}sphereTrimesh(t,e,n,i,r,o,a,l,c,h,d){const u=a1,f=l1,p=c1,_=h1,g=u1,m=d1,x=g1,S=o1,y=s1,E=v1;_e.pointToLocalFrame(i,o,n,g);const b=t.radius;x.lowerBound.set(g.x-b,g.y-b,g.z-b),x.upperBound.set(g.x+b,g.y+b,g.z+b),e.getTrianglesInAABB(x,E);const v=r1,M=t.radius*t.radius;for(let T=0;T<E.length;T++)for(let I=0;I<3;I++)if(e.getVertex(e.indices[E[T]*3+I],v),v.vsub(g,y),y.lengthSquared()<=M){if(S.copy(v),_e.pointToWorldFrame(i,o,S,v),v.vsub(n,y),d)return!0;let D=this.createContactEquation(a,l,t,e,c,h);D.ni.copy(y),D.ni.normalize(),D.ri.copy(D.ni),D.ri.scale(t.radius,D.ri),D.ri.vadd(n,D.ri),D.ri.vsub(a.position,D.ri),D.rj.copy(v),D.rj.vsub(l.position,D.rj),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult)}for(let T=0;T<E.length;T++)for(let I=0;I<3;I++){e.getVertex(e.indices[E[T]*3+I],u),e.getVertex(e.indices[E[T]*3+(I+1)%3],f),f.vsub(u,p),g.vsub(f,m);const D=m.dot(p);g.vsub(u,m);let F=m.dot(p);if(F>0&&D<0&&(g.vsub(u,m),_.copy(p),_.normalize(),F=m.dot(_),_.scale(F,m),m.vadd(u,m),m.distanceTo(g)<t.radius)){if(d)return!0;const H=this.createContactEquation(a,l,t,e,c,h);m.vsub(g,H.ni),H.ni.normalize(),H.ni.scale(t.radius,H.ri),H.ri.vadd(n,H.ri),H.ri.vsub(a.position,H.ri),_e.pointToWorldFrame(i,o,m,m),m.vsub(l.position,H.rj),_e.vectorToWorldFrame(o,H.ni,H.ni),_e.vectorToWorldFrame(o,H.ri,H.ri),this.result.push(H),this.createFrictionEquationsFromContact(H,this.frictionResult)}}const A=f1,w=p1,P=m1,N=i1;for(let T=0,I=E.length;T!==I;T++){e.getTriangleVertices(E[T],A,w,P),e.getNormal(E[T],N),g.vsub(A,m);let D=m.dot(N);if(N.scale(D,m),g.vsub(m,m),D=m.distanceTo(g),Xe.pointInTriangle(m,A,w,P)&&D<t.radius){if(d)return!0;let F=this.createContactEquation(a,l,t,e,c,h);m.vsub(g,F.ni),F.ni.normalize(),F.ni.scale(t.radius,F.ri),F.ri.vadd(n,F.ri),F.ri.vsub(a.position,F.ri),_e.pointToWorldFrame(i,o,m,m),m.vsub(l.position,F.rj),_e.vectorToWorldFrame(o,F.ni,F.ni),_e.vectorToWorldFrame(o,F.ri,F.ri),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult)}}E.length=0}planeTrimesh(t,e,n,i,r,o,a,l,c,h,d){const u=new C,f=t1;f.set(0,0,1),r.vmult(f,f);for(let p=0;p<e.vertices.length/3;p++){e.getVertex(p,u);const _=new C;_.copy(u),_e.pointToWorldFrame(i,o,_,u);const g=e1;if(u.vsub(n,g),f.dot(g)<=0){if(d)return!0;const x=this.createContactEquation(a,l,t,e,c,h);x.ni.copy(f);const S=n1;f.scale(g.dot(f),S),u.vsub(S,S),x.ri.copy(S),x.ri.vsub(a.position,x.ri),x.rj.copy(u),x.rj.vsub(l.position,x.rj),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}}}}const qi=new C,Es=new C,Ts=new C,$M=new C,JM=new C,QM=new Ue,jM=new Ue,t1=new C,e1=new C,n1=new C,i1=new C,s1=new C;new C;const r1=new C,o1=new C,a1=new C,l1=new C,c1=new C,h1=new C,u1=new C,d1=new C,f1=new C,p1=new C,m1=new C,g1=new Tn,v1=[],mo=new C,Vh=new C,x1=new C,_1=new C,M1=new C;function y1(s,t,e){let n=null;const i=s.length;for(let r=0;r!==i;r++){const o=s[r],a=x1;s[(r+1)%i].vsub(o,a);const l=_1;a.cross(t,l);const c=M1;e.vsub(o,c);const h=l.dot(c);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}const go=new C,S1=new C,b1=new C,w1=new C,E1=[new C,new C,new C,new C,new C,new C],T1=new C,A1=new C,R1=new C,C1=new C,P1=new C,L1=new C,I1=new C,N1=new C,D1=new C,F1=new C,U1=new C,O1=new C,z1=new C,B1=new C;new C;new C;const G1=new C,H1=new C,V1=new C,k1=new C,W1=new C,X1=new C,q1=new C,Y1=new C,Z1=new C,K1=new C,kh=new Ue,$1=new C;new C;const J1=new C,Wh=new C,Q1=new C,j1=new C,ty=new C,ey=[0],ny=new C,iy=new C;class Xh{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){const n=e;e=t,t=n}return t<<16|e}set(t,e){const n=this.getKey(t,e),i=this.current;let r=0;for(;n>i[r];)r++;if(n!==i[r]){for(let o=i.length-1;o>=r;o--)i[o+1]=i[o];i[r]=n}}tick(){const t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){const n=this.current,i=this.previous,r=n.length,o=i.length;let a=0;for(let l=0;l<r;l++){let c=!1;const h=n[l];for(;h>i[a];)a++;c=h===i[a],c||qh(t,h)}a=0;for(let l=0;l<o;l++){let c=!1;const h=i[l];for(;h>n[a];)a++;c=n[a]===h,c||qh(e,h)}}}function qh(s,t){s.push((t&4294901760)>>16,t&65535)}const Ia=(s,t)=>s<t?`${s}-${t}`:`${t}-${s}`;class sy{constructor(){this.data={keys:[]}}get(t,e){const n=Ia(t,e);return this.data[n]}set(t,e,n){const i=Ia(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){const n=Ia(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){const t=this.data,e=t.keys;for(;e.length>0;){const n=e.pop();delete t[n]}}}class ry extends pd{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new C,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new C,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new k_,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new kM,this.constraints=[],this.narrowphase=new KM(this),this.collisionMatrix=new Rh,this.collisionMatrixPrevious=new Rh,this.bodyOverlapKeeper=new Xh,this.shapeOverlapKeeper=new Xh,this.contactmaterials=[],this.contactMaterialTable=new sy,this.defaultMaterial=new rs("default"),this.defaultContactMaterial=new Pr(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){const t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){const e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof Tr?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=Xe.ALL,n.from=t,n.to=e,n.callback=i,Na.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=Xe.ANY,n.from=t,n.to=e,n.result=i,Na.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=Xe.CLOSEST,n.from=t,n.to=e,n.result=i,Na.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof Ft&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;const e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let r=0;r!==n.length;r++)n[r].index=r;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){const e=this.bodies;for(let n=0;n<e.length;n++){const i=e[n].shapes;for(let r=0;r<i.length;r++){const o=i[r];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){const e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);const n=Ye.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{const i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;const i=Ye.now();let r=0;for(;this.accumulator>=t&&r<n&&(this.internalStep(t),this.accumulator-=t,r++,!(Ye.now()-i>t*1e3)););this.accumulator=this.accumulator%t;const o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){const l=this.bodies[a];l.previousPosition.lerp(l.position,o,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,o,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;const e=this.contacts,n=hy,i=uy,r=this.bodies.length,o=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,d=Ft.DYNAMIC;let u=-1/0;const f=this.constraints,p=cy;l.length();const _=l.x,g=l.y,m=l.z;let x=0;for(c&&(u=Ye.now()),x=0;x!==r;x++){const T=o[x];if(T.type===d){const I=T.force,D=T.mass;I.x+=D*_,I.y+=D*g,I.z+=D*m}}for(let T=0,I=this.subsystems.length;T!==I;T++)this.subsystems[T].update();c&&(u=Ye.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),c&&(h.broadphase=Ye.now()-u);let S=f.length;for(x=0;x!==S;x++){const T=f[x];if(!T.collideConnected)for(let I=n.length-1;I>=0;I-=1)(T.bodyA===n[I]&&T.bodyB===i[I]||T.bodyB===n[I]&&T.bodyA===i[I])&&(n.splice(I,1),i.splice(I,1))}this.collisionMatrixTick(),c&&(u=Ye.now());const y=ly,E=e.length;for(x=0;x!==E;x++)y.push(e[x]);e.length=0;const b=this.frictionEquations.length;for(x=0;x!==b;x++)p.push(this.frictionEquations[x]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,y,this.frictionEquations,p),c&&(h.narrowphase=Ye.now()-u),c&&(u=Ye.now()),x=0;x<this.frictionEquations.length;x++)a.addEquation(this.frictionEquations[x]);const v=e.length;for(let T=0;T!==v;T++){const I=e[T],D=I.bi,F=I.bj,O=I.si,H=I.sj;let G;if(D.material&&F.material?G=this.getContactMaterial(D.material,F.material)||this.defaultContactMaterial:G=this.defaultContactMaterial,G.friction,D.material&&F.material&&(D.material.friction>=0&&F.material.friction>=0&&D.material.friction*F.material.friction,D.material.restitution>=0&&F.material.restitution>=0&&(I.restitution=D.material.restitution*F.material.restitution)),a.addEquation(I),D.allowSleep&&D.type===Ft.DYNAMIC&&D.sleepState===Ft.SLEEPING&&F.sleepState===Ft.AWAKE&&F.type!==Ft.STATIC){const X=F.velocity.lengthSquared()+F.angularVelocity.lengthSquared(),tt=F.sleepSpeedLimit**2;X>=tt*2&&(D.wakeUpAfterNarrowphase=!0)}if(F.allowSleep&&F.type===Ft.DYNAMIC&&F.sleepState===Ft.SLEEPING&&D.sleepState===Ft.AWAKE&&D.type!==Ft.STATIC){const X=D.velocity.lengthSquared()+D.angularVelocity.lengthSquared(),tt=D.sleepSpeedLimit**2;X>=tt*2&&(F.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(D,F,!0),this.collisionMatrixPrevious.get(D,F)||(er.body=F,er.contact=I,D.dispatchEvent(er),er.body=D,F.dispatchEvent(er)),this.bodyOverlapKeeper.set(D.id,F.id),this.shapeOverlapKeeper.set(O.id,H.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=Ye.now()-u,u=Ye.now()),x=0;x!==r;x++){const T=o[x];T.wakeUpAfterNarrowphase&&(T.wakeUp(),T.wakeUpAfterNarrowphase=!1)}for(S=f.length,x=0;x!==S;x++){const T=f[x];T.update();for(let I=0,D=T.equations.length;I!==D;I++){const F=T.equations[I];a.addEquation(F)}}a.solve(t,this),c&&(h.solve=Ye.now()-u),a.removeAllEquations();const M=Math.pow;for(x=0;x!==r;x++){const T=o[x];if(T.type&d){const I=M(1-T.linearDamping,t),D=T.velocity;D.scale(I,D);const F=T.angularVelocity;if(F){const O=M(1-T.angularDamping,t);F.scale(O,F)}}}this.dispatchEvent(ay),c&&(u=Ye.now());const w=this.stepnumber%(this.quatNormalizeSkip+1)===0,P=this.quatNormalizeFast;for(x=0;x!==r;x++)o[x].integrate(t,w,P);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=Ye.now()-u),this.stepnumber+=1,this.dispatchEvent(oy);let N=!0;if(this.allowSleep)for(N=!1,x=0;x!==r;x++){const T=o[x];T.sleepTick(this.time),T.sleepState!==Ft.SLEEPING&&(N=!0)}this.hasActiveBodies=N}emitContactEvents(){const t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(ui,di),t){for(let r=0,o=ui.length;r<o;r+=2)nr.bodyA=this.getBodyById(ui[r]),nr.bodyB=this.getBodyById(ui[r+1]),this.dispatchEvent(nr);nr.bodyA=nr.bodyB=null}if(e){for(let r=0,o=di.length;r<o;r+=2)ir.bodyA=this.getBodyById(di[r]),ir.bodyB=this.getBodyById(di[r+1]),this.dispatchEvent(ir);ir.bodyA=ir.bodyB=null}ui.length=di.length=0;const n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(ui,di),n){for(let r=0,o=ui.length;r<o;r+=2){const a=this.getShapeById(ui[r]),l=this.getShapeById(ui[r+1]);fi.shapeA=a,fi.shapeB=l,a&&(fi.bodyA=a.body),l&&(fi.bodyB=l.body),this.dispatchEvent(fi)}fi.bodyA=fi.bodyB=fi.shapeA=fi.shapeB=null}if(i){for(let r=0,o=di.length;r<o;r+=2){const a=this.getShapeById(di[r]),l=this.getShapeById(di[r+1]);pi.shapeA=a,pi.shapeB=l,a&&(pi.bodyA=a.body),l&&(pi.bodyB=l.body),this.dispatchEvent(pi)}pi.bodyA=pi.bodyB=pi.shapeA=pi.shapeB=null}}clearForces(){const t=this.bodies,e=t.length;for(let n=0;n!==e;n++){const i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}}new Tn;const Na=new Xe,Ye=globalThis.performance||{};if(!Ye.now){let s=Date.now();Ye.timing&&Ye.timing.navigationStart&&(s=Ye.timing.navigationStart),Ye.now=()=>Date.now()-s}new C;const oy={type:"postStep"},ay={type:"preStep"},er={type:Ft.COLLIDE_EVENT_NAME,body:null,contact:null},ly=[],cy=[],hy=[],uy=[],ui=[],di=[],nr={type:"beginContact",bodyA:null,bodyB:null},ir={type:"endContact",bodyA:null,bodyB:null},fi={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},pi={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},Ii=1/60,Yh=.6,vo=.07,dy=620,Zh=47,Kh=14,$h=11.5,Jh=28;function fy(s){const t=new ry({gravity:new C(0,-11,0)});t.broadphase=new Ps(t),t.allowSleep=!1,t.solver.iterations=12,t.solver.tolerance=.001,t.defaultContactMaterial.friction=.12,t.defaultContactMaterial.restitution=.05;const e=new rs("static"),n=new rs("chassis");t.addContactMaterial(new Pr(e,n,{friction:.08,restitution:.06}));const i=new Ft({mass:0,material:e,shape:new Qi(new C(400,1,400))});i.position.set(0,-1,-25),t.addBody(i);for(const r of s)if(r.type==="box"){const o=new Ft({mass:0,material:e});o.addShape(new Qi(new C(r.w/2,r.h/2,r.d/2))),o.position.set(r.x,(r.baseY||0)+r.h/2,r.z),r.rotY&&o.quaternion.setFromEuler(0,r.rotY,0),t.addBody(o)}else if(r.type==="ramp"){const o=Math.atan2(r.h,r.l),a=.56,l=Math.cos(o),c=Math.sin(o),h=r.rotY||0,d=new Ft({mass:0,material:e});d.addShape(new Qi(new C(r.w/2,a/2,r.l/l/2)));const u=new Ue().setFromAxisAngle(new C(0,1,0),h),f=new Ue().setFromAxisAngle(new C(1,0,0),o),p=u.vmult(new C(0,r.h/2-l*a/2,-(c*a)/2));d.position.set(r.x+p.x,(r.baseY||0)+p.y,r.z+p.z),d.quaternion.copy(u.mult(f)),t.addBody(d)}return t}class py{constructor(t,{paintHex:e,style:n="hero"}={}){this.world=t,this.speedKmh=0,this.speed=0,this.forwardSpeed=0,this.lateralSpeed=0,this.steer=0,this.drifting=!1,this.airborne=!1,this.airTime=0,this.brakeHold=0,this.reverseMode=!1,this.spin=0,this.wheelSlip=0,this.gForce=0,this.flipTimer=0,this.collisionCooldown=0,this.onGroundWheels=4;const i=new rs("chassis"),r=new Ft({mass:190,material:i,linearDamping:.02,angularDamping:.36});r.addShape(new Qi(new C(.96,.3,2.1)),new C(0,.04,0)),r.position.set(0,Yh,0),r.updateMassProperties(),this.body=r;const o=new _M({chassisBody:r,indexRightAxis:0,indexUpAxis:1,indexForwardAxis:2}),a=.87,l=[[-a,vo,1.41],[a,vo,1.41],[-a,vo,-1.4],[a,vo,-1.4]];for(const c of l)o.addWheel({radius:.38,directionLocal:new C(0,-1,0),suspensionStiffness:38,suspensionRestLength:.3,frictionSlip:2.4,dampingRelaxation:2.35,dampingCompression:4.2,maxSuspensionForce:1e5,rollInfluence:.035,axleLocal:new C(1,0,0),chassisConnectionPointLocal:new C(...c),maxSuspensionTravel:.22,customSlidingRotationalSpeed:-30,useCustomSlidingRotationalSpeed:!0});o.addToWorld(t),this.vehicle=o,this.paintHex=e,this._fwd=new C,this._vel=new C,this._force=new C,this._zAxis=new C(0,0,1),this._upAxis=new C(0,1,0)}resetTo(t,e,n=0){const i=this.body;i.position.set(t,Yh,e),i.quaternion.setFromEuler(0,n,0),i.velocity.setZero(),i.angularVelocity.setZero(),i.force.setZero(),i.torque.setZero(),i.previousPosition.copy(i.position),i.interpolatedPosition.copy(i.position),i.wakeUp(),this.steer=0,this.brakeHold=0,this.reverseMode=!1,this.forwardSpeed=0,this.speed=0,this.lateralSpeed=0,this.speedKmh=0,this.airborne=!1,this.airTime=0,this.flipTimer=0;for(const r of this.vehicle.wheelInfos)r.suspensionLength=r.suspensionRestLength,r.frictionSlip=2.4}getForward(t={x:0,y:0,z:1}){const e=this.body.quaternion,n=e.x,i=e.y,r=e.z,o=e.w;return t.x=2*(n*r+o*i),t.y=2*(i*r-o*n),t.z=1-2*(n*n+i*i),t}getYaw(){const t=this.getForward();return Math.atan2(t.x,t.z)}getPosition(){return this.body.position}getUpY(){const t=this.body.quaternion,e=t.x;t.y;const n=t.z;return t.w,1-2*(e*e+n*n)}applyControls(t,e,n){const i=this.vehicle,r=this.body,o=this._fwd;this.getForward(o);const a=r.velocity,l=a.x*o.x+a.y*o.y+a.z*o.z;this.forwardSpeed=l,this.speed=Math.hypot(a.x,a.z),this.speedKmh=Math.abs(l)*3.6;const c=a.x-o.x*l,h=a.z-o.z*l;this.lateralSpeed=Math.hypot(c,h);const d=n?je(e.steer||0,-1,1):0,u=n?je(e.throttle||0,0,1):0,f=n?je(e.brake||0,0,1):0,p=n&&!!e.handbrake,_=.56-.36*je(Math.abs(l)/40,0,1),g=-d*_,m=d===0?8.5:7.2;this.steer=Zi(this.steer,g,1-Math.exp(-m*t)),f>.1&&l<.7&&u<.05?(this.brakeHold+=t,this.brakeHold>.16&&(this.reverseMode=!0)):u>.05||l>1.2?(this.brakeHold=0,this.reverseMode=!1):f<.05&&(this.brakeHold=0,l>-.3&&(this.reverseMode=!1));let x=0,S=0;if(this.reverseMode&&f>0&&u<.05){const E=Math.max(0,-l);E<Kh&&(x=dy*f*Math.max(.08,1-Math.pow(E/Kh,1.6)))}else if(u>0){const E=Math.max(0,l);if(E<Zh){const b=Math.max(.06,1-.9*Math.pow(E/Zh,1.7));x=-900*u*b}}f>0&&!this.reverseMode&&(S=$h*f),this.reverseMode&&u>.05&&(S=$h),i.applyEngineForce(0,0),i.applyEngineForce(0,1),i.applyEngineForce(x,2),i.applyEngineForce(x,3),i.setBrake(S*.85,0),i.setBrake(S*.85,1),i.setBrake(S,2),i.setBrake(S,3),p&&(i.setBrake(Jh,2),i.setBrake(Jh,3)),i.setSteeringValue(this.steer,0),i.setSteeringValue(this.steer,1);const y=p?1.02:2.3;for(let E=0;E<4;E++)i.wheelInfos[E].frictionSlip=E<2?2.55:y;this.speed>2&&(this._force.set(0,-Math.min(1800,this.speed*this.speed*.9),0),r.applyForce(this._force)),this.speed>.1&&(this._force.set(-a.x*.055,0,-a.z*.055),r.applyForce(this._force)),this.inputThrottle=u,this.inputBrake=f,this.inputHandbrake=p}postStep(t){const e=this.vehicle,n=this.body;this.getForward(this._fwd);const i=n.velocity,r=i.x*this._fwd.x+i.y*this._fwd.y+i.z*this._fwd.z;this.forwardSpeed=r,this.speed=Math.hypot(i.x,i.z),this.speedKmh=Math.abs(r)*3.6;const o=i.x-this._fwd.x*r,a=i.z-this._fwd.z*r;this.lateralSpeed=Math.hypot(o,a);let l=0;for(let c=0;c<4;c++)e.wheelInfos[c].isInContact&&l++;this.onGroundWheels=l,this.airborne=l===0,this.airTime=this.airborne?this.airTime+t:0,this.drifting=l>=2&&this.speed>7&&(this.lateralSpeed>2.6||this.inputHandbrake&&this.speed>6),this.wheelSlip=e.sliding?1:0,this.spin+=r/.38*t,this.flipTimer=this.getUpY()<.25?this.flipTimer+t:0,this.collisionCooldown=Math.max(0,this.collisionCooldown-t)}collideOBB(t,e,n,i,r){const o=this.body,a=o.position.x-t,l=o.position.z-e,c=this.getYaw(),h=[],d=[Math.sin(c),Math.cos(c)],u=[Math.cos(c),-Math.sin(c)],f=[Math.sin(n),Math.cos(n)],p=[Math.cos(n),-Math.sin(n)];h.push([d[0],d[1]],[u[0],u[1]],[f[0],f[1]],[p[0],p[1]]);const _=.98,g=2.15;let m=1/0,x=0,S=0;for(const[v,M]of h){const A=a*v+l*M,w=_*Math.abs(u[0]*v+u[1]*M)+g*Math.abs(d[0]*v+d[1]*M),P=i*Math.abs(p[0]*v+p[1]*M)+r*Math.abs(f[0]*v+f[1]*M),N=w+P-Math.abs(A);if(N<=0)return null;if(N<m){m=N;const T=A<0?-1:1;x=v*T,S=M*T}}if(m<=0)return null;o.position.x+=x*(m+.015),o.position.z+=S*(m+.015);const y=o.velocity,E=y.x*x+y.z*S;let b=0;if(E<0){b=-E;const v=.25;y.x-=(1+v)*E*x,y.z-=(1+v)*E*S;const M=-S,A=x,w=y.x*M+y.z*A;y.x-=w*.18*M,y.z-=w*.18*A}else b=Math.hypot(y.x,y.z);return y.x*=.96,y.z*=.96,o.angularVelocity.y+=(a*S-l*x)*.018,{overlap:m,nx:x,nz:S,speed:b}}}const sr=new B;function Rn(s,t,e,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;sr.copy(t),sr[n]=0,sr.normalize();const c=.5*o/(o+a),h=1-sr.angleTo(s)/l;return Math.sign(sr[e])===1?h*c:a/(o+a)+c+c*(1-h)}class Pe extends Ge{constructor(t=1,e=1,n=1,i=2,r=.1){const o=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new B,c=new B,h=new B(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,_=new B,g=.5/o;for(let m=0,x=0;m<d.length;m+=3,x+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[m+0]=h.x*Math.sign(l.x)+c.x*r,d[m+1]=h.y*Math.sign(l.y)+c.y*r,d[m+2]=h.z*Math.sign(l.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/p)){case 0:_.set(1,0,0),f[x+0]=Rn(_,c,"z","y",r,n),f[x+1]=1-Rn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),f[x+0]=1-Rn(_,c,"z","y",r,n),f[x+1]=1-Rn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),f[x+0]=1-Rn(_,c,"x","z",r,t),f[x+1]=Rn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[x+0]=1-Rn(_,c,"x","z",r,t),f[x+1]=1-Rn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[x+0]=1-Rn(_,c,"x","y",r,t),f[x+1]=1-Rn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),f[x+0]=Rn(_,c,"x","y",r,t),f[x+1]=1-Rn(_,c,"y","x",r,e);break}}static fromJSON(t){return new Pe(t.width,t.height,t.depth,t.segments,t.radius)}}const my=.53,Qh=[{id:"coupe",width:1.86,glassWidth:1.56,roofWidth:1.24,wheelR:.36,wheelW:.265,frontZ:1.33,rearZ:-1.33,body:[[-2.08,.34],[-2.17,.52],[-2.15,.82],[-1.96,.92],[-1.48,.94],[-.72,.91],[.42,.88],[1.28,.82],[1.95,.76],[2.18,.66],[2.21,.5],[2.08,.35],[1.78,.26],[-1.72,.26],[-2,.29]],glass:[[-1.68,.86],[-1.36,.99],[-.82,1.32],[-.2,1.39],[.2,1.38],[.58,1.12],[1,.86],[.25,.82],[-.95,.82]],roof:[[-.8,1.31],[-.66,1.39],[-.25,1.425],[.12,1.41],[.3,1.33],[.15,1.3],[-.55,1.3]],beltY:.87,roofY:1.37,windshieldBase:1,windshieldTop:[.2,1.37],rearBase:-1.68,rearTop:[-.82,1.31],frontY:.68,rearY:.82,rim:"#cbd3db",hub:"#aeb7c1",interior:"#1c1d25",wing:null},{id:"gt",width:1.94,glassWidth:1.6,roofWidth:1.27,wheelR:.372,wheelW:.28,frontZ:1.42,rearZ:-1.42,body:[[-2.18,.34],[-2.28,.55],[-2.22,.88],[-2.02,.96],[-1.55,.97],[-.65,.93],[.55,.9],[1.42,.85],[2.12,.8],[2.29,.66],[2.31,.5],[2.16,.35],[1.86,.26],[-1.84,.26],[-2.1,.29]],glass:[[-1.85,.88],[-1.48,1],[-.86,1.32],[-.22,1.38],[.18,1.37],[.6,1.12],[1.06,.88],[.3,.84],[-1,.84]],roof:[[-.84,1.3],[-.7,1.38],[-.26,1.415],[.08,1.4],[.26,1.32],[.1,1.29],[-.58,1.29]],beltY:.88,roofY:1.36,windshieldBase:1.06,windshieldTop:[.18,1.36],rearBase:-1.85,rearTop:[-.86,1.3],frontY:.7,rearY:.85,rim:"#d9c28d",hub:"#f1e4c2",interior:"#2a1c19",wing:{y:1.15,z:-2.02,width:1.6,chord:.38,strutZ:-2.03,deckY:.95}},{id:"sedan",width:1.88,glassWidth:1.59,roofWidth:1.28,wheelR:.37,wheelW:.275,frontZ:1.4,rearZ:-1.4,body:[[-2.22,.35],[-2.34,.55],[-2.28,.88],[-2.08,.96],[-1.62,.96],[-.7,.92],[.45,.89],[1.34,.84],[2.06,.78],[2.26,.66],[2.28,.5],[2.14,.35],[1.84,.26],[-1.9,.26],[-2.16,.29]],glass:[[-1.95,.88],[-1.72,1.05],[-1.25,1.42],[-.55,1.48],[.15,1.46],[.55,1.15],[1.04,.88],[.32,.84],[-1.2,.84]],roof:[[-1.33,1.4],[-1.22,1.475],[-.55,1.51],[.04,1.49],[.24,1.39],[.05,1.36],[-1.16,1.36]],beltY:.88,roofY:1.47,windshieldBase:1.04,windshieldTop:[.15,1.45],rearBase:-1.95,rearTop:[-1.25,1.4],frontY:.69,rearY:.84,rim:"#b9c3ce",hub:"#d7dee6",interior:"#22232b",wing:null},{id:"hero",width:1.98,glassWidth:1.63,roofWidth:1.2,wheelR:.385,wheelW:.3,frontZ:1.43,rearZ:-1.42,body:[[-2.18,.3],[-2.29,.48],[-2.26,.8],[-2.05,.9],[-1.5,.91],[-.6,.88],[.45,.84],[1.3,.79],[2.02,.72],[2.27,.6],[2.29,.46],[2.14,.31],[1.84,.23],[-1.86,.23],[-2.1,.26]],glass:[[-1.76,.82],[-1.36,.94],[-.62,1.24],[.02,1.3],[.36,1.24],[.72,1.02],[1.12,.82],[.35,.79],[-1,.79]],roof:[[-.7,1.22],[-.55,1.295],[-.08,1.325],[.22,1.27],[.3,1.2],[.12,1.18],[-.5,1.18]],beltY:.82,roofY:1.29,windshieldBase:1.12,windshieldTop:[.02,1.29],rearBase:-1.76,rearTop:[-.62,1.23],frontY:.62,rearY:.79,rim:"#e8edf2",hub:"#ffc95e",interior:"#1b171b",wing:{y:1.13,z:-2.05,width:1.82,chord:.44,strutZ:-2.03,deckY:.89}}],Da=new Map;function Fa(s,t,e=.06,n=e,i=3){const r=new Vu;s.forEach(([l,c],h)=>h===0?r.moveTo(l,c):r.lineTo(l,c)),r.closePath();const o=Math.max(.02,t-e*2),a=new Xl(r,{depth:o,bevelEnabled:e>0,bevelThickness:e,bevelSize:Math.min(n,o*.3),bevelSegments:i,curveSegments:4,steps:1});return a.rotateY(-Math.PI/2),a.translate(o/2,0,0),a}function gy(s){const t=s.wheelR,e=s.wheelW,n=s.id,i=(l,c)=>l.rotateZ(c),r=[],o=i(new be(t,t,e,26,1),Math.PI/2);r.push({geo:o,color:"#0d0f13"});for(const l of[-1,1]){const c=i(new yi(t*.93,e*.12,6,24),Math.PI/2);c.translate(l*e*.38,0,0),r.push({geo:c,color:"#14171c"})}r.push({geo:i(new be(t*.52,t*.52,e*.55,18,1),Math.PI/2),color:"#2c3037"}),r.push({geo:i(new be(t*.69,t*.69,e*.9,22,1),Math.PI/2),color:"#191c22"});for(const l of[-1,1]){const c=i(new yi(t*.69,t*.05,6,26),Math.PI/2);c.translate(l*(e*.45),0,0),r.push({geo:c,color:s.rim})}const a=n==="hero"?7:n==="gt"?6:5;for(let l=0;l<a;l++){const c=l/a*Math.PI*2,h=new Ge(e*.92,t*.1,t*.64);h.translate(0,0,t*.3),h.rotateX(c),r.push({geo:h,color:s.rim});const d=new Ge(e*.86,t*.045,t*.42);d.translate(0,0,t*.43),d.rotateX(c+.16),r.push({geo:d,color:s.rim})}return r.push({geo:i(new be(t*.2,t*.2,e*1.03,14,1),Math.PI/2),color:s.hub}),r.push({geo:i(new be(t*.09,t*.09,e*1.1,10,1),Math.PI/2),color:"#23262c"}),Ji(r)}function vy(s){if(Da.has(s.id))return Da.get(s.id);const t=s.width,e=t/2,n=Math.max(...s.body.map(M=>M[0])),i=Math.min(...s.body.map(M=>M[0])),r=s.id==="hero",o=[];o.push(Fa(s.body,t,.075,.055,3)),o.push(Fa(s.roof,s.roofWidth,.038,.028,2));for(const M of[-1,1]){const A=new Pe(.2,.11,.25,3,.04);Ce(A,{pos:[M*(e+.09),s.beltY+.08,s.windshieldBase-.22],rot:[0,M*-.12,0]}),o.push(A)}if(s.wing){const M=s.wing,A=new Pe(M.width,.055,M.chord,3,.022);Ce(A,{pos:[0,M.y,M.z],rot:[-.1,0,0]}),o.push(A);for(const w of[-1,1]){const P=new Pe(.045,.17,M.chord+.08,2,.016);Ce(P,{pos:[w*M.width*.485,M.y+.025,M.z+.015],rot:[-.08,0,0]}),o.push(P)}}const a=Xx(o);o.forEach(M=>M.dispose());const l=Fa(s.glass,s.glassWidth,.045,.026,2),c=[],h="#111318",d="#1b1d24",u="#c8d0d9";for(const M of[-1,1])c.push({geo:Ce(new Pe(.085,.09,2.5,2,.025),{pos:[M*(e-.005),.285,0]}),color:h});c.push({geo:Ce(new Pe(t*.96,.07,.42,2,.025),{pos:[0,.235,n-.22]}),color:h}),c.push({geo:Ce(new Pe(t*.86,.12,.26,2,.03),{pos:[0,.3,i+.15]}),color:h}),c.push({geo:Ce(new Pe(t*.48,.16,.06,2,.025),{pos:[0,.5,n+.03]}),color:h});for(const M of[-1,1])c.push({geo:Ce(new Pe(.34,.11,.07,2,.022),{pos:[M*t*.34,.43,n+.015]}),color:h}),c.push({geo:Ce(new Pe(.055,.22,.46,2,.02),{pos:[M*(e+.002),.6,s.windshieldBase-.75]}),color:h});const f=s.beltY;c.push({geo:Ce(new Pe(s.glassWidth*.84,.13,.38,2,.04),{pos:[0,f+.03,s.windshieldBase-.42]}),color:d});for(const M of[-1,1])c.push({geo:Ce(new Pe(.44,.46,.46,3,.09),{pos:[M*.37,f+.1,-.35],rot:[-.14,0,0]}),color:s.interior}),c.push({geo:Ce(new Pe(.25,.19,.13,3,.05),{pos:[M*.37,f+.39,-.56],rot:[-.1,0,0]}),color:s.interior});const p=new yi(.145,.03,6,16);Ce(p,{pos:[.37,f+.2,.22],rot:[-1,0,0]}),c.push({geo:p,color:"#0a0b0f"});for(const M of[-1,1]){const A=M*(s.glassWidth/2-.015);c.push({geo:Qs([A,f+.045,s.windshieldBase],[A,s.windshieldTop[1]-.04,s.windshieldTop[0]],.075,.075),color:h}),c.push({geo:Qs([M*(s.roofWidth/2-.03),s.roofY+.015,s.roof[2][0]+.08],[A,f+.04,s.rearBase+.02],.07,.085),color:h}),c.push({geo:Qs([M*(s.roofWidth/2-.035),s.roofY+.02,s.roof[1][0]-.02],[M*(s.roofWidth/2-.035),s.roofY+.02,s.roof[3][0]+.03],.065,.085),color:h}),s.id!=="sedan"?c.push({geo:Ce(new Pe(.025,.032,.24,2,.012),{pos:[M*(e+.03),f-.13,-.08]}),color:u}):(c.push({geo:Ce(new Pe(.025,.032,.22,2,.012),{pos:[M*(e+.03),f-.13,.2]}),color:u}),c.push({geo:Ce(new Pe(.025,.032,.22,2,.012),{pos:[M*(e+.03),f-.13,-.72]}),color:u}),c.push({geo:Qs([M*(s.glassWidth/2-.012),f+.04,-.58],[M*(s.roofWidth/2-.035),s.roofY+.01,-.58],.065,.075),color:h}))}for(const M of[-1,1]){const A=new be(.067,.072,.2,12,1);Ce(A,{pos:[M*t*.25,.34,i-.01],rot:[Math.PI/2,0,0]}),c.push({geo:A,color:u})}if(c.push({geo:Ce(new Pe(.46,.12,.03,2,.012),{pos:[0,.55,i-.015]}),color:"#efe6d2"}),s.wing){const M=s.wing;for(const A of[-1,1]){const w=A*M.width*.24;c.push({geo:Qs([w,M.deckY,M.strutZ],[w,M.y-.02,M.z],.055,.16),color:h})}}if(r)for(const M of[-1,1])c.push({geo:Ce(new Pe(.08,.16,.34,2,.025),{pos:[M*(e+.015),.48,n-.42],rot:[.15,0,M*.1]}),color:"#0b0c10"});const _=Ji(c),g=[],m=n-.01;for(const M of[-1,1]){const A=new Pe(s.width*.245,.068,.09,2,.028);Ce(A,{pos:[M*s.width*.315,s.frontY,m],rot:[0,M*.1,M*-.05]}),g.push({geo:A,color:"#e8f8ff"}),g.push({geo:Ce(new Pe(.3,.036,.06,2,.015),{pos:[M*s.width*.34,.42,n+.02]}),color:"#ffd9a6"})}const x=i-.022;g.push({geo:Ce(new Pe(s.width*.66,.058,.06,2,.02),{pos:[0,s.rearY,x]}),color:"#ff2638"});for(const M of[-1,1]){const A=new Pe(.075,.19,.065,2,.022);Ce(A,{pos:[M*s.width*.355,s.rearY-.06,x+.012],rot:[0,0,M*-.12]}),g.push({geo:A,color:"#ff1b2f"})}const S=Ji(g);let y=null;if(r){const M=[];for(const A of[-1,1])M.push({geo:Ce(new Pe(.022,.046,3.04,2,.008),{pos:[A*(e+.025),.57,-.02]}),color:"#ffd36b"}),M.push({geo:Ce(new Pe(.03,.14,.28,2,.01),{pos:[A*(e+.085),.5,n-.56]}),color:"#ffd36b"});M.push({geo:Ce(new Pe(.17,.025,1.26,2,.01),{pos:[0,s.roofY+.075,s.roof[2][0]-.2]}),color:"#ffd36b"}),y=Ji(M)}const E=gy(s),b=n-i,v={style:s,paint:a,glass:l,details:_,lights:S,accent:y,wheelGeo:E,dims:{width:s.width,length:b,frontZ:s.frontZ,rearZ:s.rearZ,wheelR:s.wheelR,wheelW:s.wheelW,halfW:e,halfL:b/2}};return Da.set(s.id,v),v}const rr={glass:new Tl({color:727589,metalness:.62,roughness:.035,clearcoat:1,clearcoatRoughness:.02,transparent:!0,opacity:.66,envMapIntensity:2.3,depthWrite:!1,side:tn}),details:new Bn({vertexColors:!0,metalness:.55,roughness:.34,envMapIntensity:1.25}),lights:new dn({vertexColors:!0,toneMapped:!1,fog:!1}),wheels:new Bn({vertexColors:!0,metalness:.62,roughness:.3,envMapIntensity:1.3}),accent:new Tl({color:16765803,metalness:.95,roughness:.18,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.8})};function xy(s,{hero:t=!1}={}){const e=new Tl({color:new Jt(s),metalness:t?.86:.82,roughness:t?.2:.23,clearcoat:1,clearcoatRoughness:.055,envMapIntensity:t?1.8:1.55,reflectivity:1});return t&&(e.iridescence=.9,e.iridescenceIOR=1.35,e.iridescenceThicknessMinimum=140,e.iridescenceThicknessMaximum=420,e.sheen=.25,e.sheenColor=new Jt("#ffd36b"),e.sheenRoughness=.4),e}function wd({styleIndex:s=0,paintHex:t,hero:e=!1,shadows:n=!0}){const i=e?Qh[3]:Qh[s%3],r=vy(i),o=new xi;o.name=e?"hero-car":`npc-car-${i.id}`;const a=new xi;o.add(a);const l=xy(t,{hero:e}),c=new me(r.paint,l);c.castShadow=n,c.receiveShadow=!1,a.add(c);const h=new me(r.glass,rr.glass);h.renderOrder=2,a.add(h);const d=new me(r.details,rr.details);a.add(d);const u=new me(r.lights,rr.lights);if(a.add(u),r.accent){const _=new me(r.accent,rr.accent);a.add(_)}const f=[],p=[[r.dims.halfW-.105,i.wheelR,i.frontZ],[-(r.dims.halfW-.105),i.wheelR,i.frontZ],[r.dims.halfW-.105,i.wheelR,i.rearZ],[-(r.dims.halfW-.105),i.wheelR,i.rearZ]];for(let _=0;_<4;_++){const g=new me(r.wheelGeo,rr.wheels);g.rotation.order="YXZ",g.position.set(...p[_]),g.castShadow=n&&e,o.add(g),f.push(g)}return{root:o,bodyGroup:a,wheels:f,paintMat:l,dims:r.dims,style:i,wheelPositions:p,isHero:e}}function Ed(s,{spin:t=0,steer:e=0,player:n=!1,suspension:i=null,centerY:r=my}={}){for(let o=0;o<4;o++){const a=s.wheels[o];if(n){const l=s.wheelPositions[o],h=.07-(i?i[o]:s.style.wheelR+.3);a.position.set(l[0],h,l[2]),a.rotation.set(t,o<2?e:0,0,"YXZ")}else a.rotation.set(t,o<2?e:0,0,"YXZ")}}class _y{constructor({x0:t,x1:e,z0:n,z1:i,offset:r=2.8,radius:o=5.5}){this.xa=t-r,this.xb=e+r,this.za=n-r,this.zb=i+r,this.r=o+r,this.points=[],this.lengths=[],this._build()}_addLine(t,e,n,i){const r=Math.hypot(n-t,i-e),o=Math.max(1,Math.ceil(r/.55));for(let a=0;a<o;a++){const l=a/o;this.points.push([Zi(t,n,l),Zi(e,i,l)])}}_addArc(t,e,n,i,r){const o=Math.abs(r-i)*n,a=Math.max(2,Math.ceil(o/.45));for(let l=0;l<a;l++){const c=Zi(i,r,l/a);this.points.push([t+Math.cos(c)*n,e+Math.sin(c)*n])}}_build(){const{xa:t,xb:e,za:n,zb:i,r}=this;this._addLine(t+r,i,e-r,i),this._addArc(e-r,i-r,r,Math.PI/2,0),this._addLine(e,i-r,e,n+r),this._addArc(e-r,n+r,r,0,-Math.PI/2),this._addLine(e-r,n,t+r,n),this._addArc(t+r,n+r,r,-Math.PI/2,-Math.PI),this._addLine(t,n+r,t,i-r),this._addArc(t+r,i-r,r,Math.PI,Math.PI/2);const o=this.points,a=o.length;this.headings=new Float32Array(a),this.lengths=new Float32Array(a+1),this.lengths[0]=0;for(let l=0;l<a;l++){const c=o[(l-1+a)%a],h=o[(l+1)%a];this.headings[l]=Math.atan2(h[0]-c[0],h[1]-c[1]);const d=o[l],u=o[(l+1)%a];this.lengths[l+1]=this.lengths[l]+Math.hypot(u[0]-d[0],u[1]-d[1])}this.total=this.lengths[a]}_indexFor(t){const e=(t%this.total+this.total)%this.total;let n=0,i=this.lengths.length-1;for(;n+1<i;){const r=n+i>>1;this.lengths[r]<=e?n=r:i=r}return{i:n,d:e}}sample(t,e={x:0,z:0,yaw:0}){const{i:n,d:i}=this._indexFor(t),r=this.points.length,o=this.points[n],a=this.points[(n+1)%r],l=this.lengths[n],c=this.lengths[n+1],h=c>l?(i-l)/(c-l):0;return e.x=Zi(o[0],a[0],h),e.z=Zi(o[1],a[1],h),e.yaw=yy(this.headings[n],this.headings[(n+1)%r],h),e}curvatureAt(t){const e=this.sample(t-2.2,Td),n=this.sample(t+2.2,My);return Math.abs(Xo(n.yaw-e.yaw))/4.4}}const Td={x:0,z:0,yaw:0},My={x:0,z:0,yaw:0};function yy(s,t,e){const n=Xo(t-s);return s+n*e}function Sy(s,t,e){let n=(t-s)%e;return n<0&&(n+=e),n}const by=[{id:"coast-perimeter",x0:-112,x1:112,z0:-102,z1:24,offset:2.2,radius:5.5,count:22,speed:13.4,start:20,jitter:1.1},{id:"chroma-center",x0:-28,x1:28,z0:-24,z1:24,offset:4.8,radius:5,count:12,speed:9.8,start:8,jitter:.7},{id:"west-loop",x0:-84,x1:-28,z0:-68,z1:-24,offset:2.9,radius:5,count:7,speed:10.2,start:34,jitter:1},{id:"east-loop",x0:28,x1:84,z0:-68,z1:-24,offset:2.9,radius:5,count:7,speed:10,start:82,jitter:1},{id:"ridge-center",x0:-28,x1:28,z0:-102,z1:-68,offset:4.8,radius:5,count:4,speed:10.6,start:56,jitter:1.3},{id:"ridge-west",x0:-84,x1:-28,z0:-102,z1:-68,offset:4.8,radius:5,count:4,speed:10.4,start:102,jitter:1.3}];function wy(s,{shadows:t=!0}={}){const e=[],n=[],i=ud(560056);let r=0;for(const l of by){const c=new _y(l),h={...l,path:c,npcs:[]};e.push(h);const d=c.total/l.count;for(let u=0;u<l.count;u++){const f=$l[r],p=(r+Math.floor(r/7))%3,_=wd({styleIndex:p,paintHex:f.hex,hero:!1,shadows:t});_.root.traverse(x=>x.frustumCulled=!0),s.add(_.root);const g=l.start+u*d+(i()-.5)*l.jitter*2,m={id:r,paintIndex:r,paint:f,visual:_,loop:h,s:g,speed:l.speed*.62,baseSpeed:l.speed*(.88+i()*.24),maxSpeed:l.speed*1.28,yaw:0,x:0,z:0,halfW:_.dims.halfW,halfL:_.dims.halfL,wheelSpin:i()*Math.PI*2,steer:0,stun:0,bumpX:0,bumpZ:0,bumpVX:0,bumpVZ:0,lane:l.id,sample:{x:0,z:0,yaw:0}};n.push(m),h.npcs.push(m),r++}}if(n.length!==56||new Set(n.map(l=>l.paint.hex)).size!==56)throw new Error("Traffic fleet must be 56 NPC cars in 56 distinct paints");for(const l of n)l.loop.path.sample(l.s,l.sample),l.x=l.sample.x,l.z=l.sample.z,l.yaw=l.sample.yaw,l.visual.root.position.set(l.x,.032,l.z),l.visual.root.rotation.y=l.yaw;function o(l,c,h=!0){const d=[],u=c.body.position,f=c.body.velocity;c.getYaw();for(const p of e){const _=p.path,g=p.npcs;for(const m of g){m.stun=Math.max(0,m.stun-l);let x=m.baseSpeed;const S=5+m.speed*.85;for(let M=0;M<4;M++){const A=_.curvatureAt(m.s+S*M/3);if(A>.004){const w=Math.sqrt(6.6/A);x=Math.min(x,Math.max(5.4,w))}}let y=1/0;for(const M of g){if(M===m)continue;const A=Sy(m.s,M.s,_.total);if(A>.01&&A<y&&(y=A,A<13)){const w=M.speed*je((A-5.2)/7.8,0,1);x=Math.min(x,w),A<6.6&&(x=Math.min(x,0))}}if(h){const M=u.x-m.x,A=u.z-m.z,w=Math.sin(m.yaw),P=Math.cos(m.yaw),N=M*w+A*P,T=Math.abs(M*P-A*w);if(N>.5&&N<12&&T<2.35){const I=f.x*w+f.z*P,D=I<0?0:Math.max(0,I-1);x=Math.min(x,D),N<6.5&&(x=0)}}m.stun>0&&(x=Math.min(x,1.2));const E=x>m.speed?2.9:x<m.speed-.2?8.5:2;m.speed=je(m.speed+je(x-m.speed,-E*l,E*l),0,m.maxSpeed),m.s+=m.speed*l,_.sample(m.s,m.sample);const b=6.5;m.bumpVX+=(-24*m.bumpX-b*m.bumpVX)*l,m.bumpVZ+=(-24*m.bumpZ-b*m.bumpVZ)*l,m.bumpX+=m.bumpVX*l,m.bumpZ+=m.bumpVZ*l,Math.abs(m.bumpX)<.001&&Math.abs(m.bumpVX)<.01&&(m.bumpX=0,m.bumpVX=0),Math.abs(m.bumpZ)<.001&&Math.abs(m.bumpVZ)<.01&&(m.bumpZ=0,m.bumpVZ=0),m.x=m.sample.x+m.bumpX,m.z=m.sample.z+m.bumpZ,m.yaw=m.sample.yaw,m.visual.root.position.set(m.x,.032,m.z),m.visual.root.rotation.y=m.yaw;const v=_.sample(m.s+2.4,Td);m.steer=je(Xo(v.yaw-m.yaw)*1.7,-.42,.42),m.wheelSpin+=m.speed/m.visual.style.wheelR*l,Ed(m.visual,{spin:m.wheelSpin,steer:m.steer,player:!1})}}if(!h)return d;for(const p of n){const _=u.x-p.x,g=u.z-p.z;if(_*_+g*g>42||u.y>4.2)continue;const m=c.collideOBB(p.x,p.z,p.yaw,p.halfW+.04,p.halfL+.04);if(m){const x=Math.min(.55,.16+m.speed*.025);p.bumpVX+=m.nx*x*4.2,p.bumpVZ+=m.nz*x*4.2,p.stun=Math.max(p.stun,.65),p.speed*=.72,m.speed>.6&&d.push({type:"collision",npc:p,...m})}}return d}function a(l,c){let h=null,d=1/0;for(const u of n){const f=(u.x-l)**2+(u.z-c)**2;f<d&&(d=f,h=u)}return h}return{loops:e,npcs:n,update:o,findNearest:a}}const jh=["#ffb347","#3fe6ff"];function Ey(s,t,e){return qo(640,176,(n,i,r)=>{n.clearRect(0,0,i,r);const o=r/2-6;n.beginPath(),n.moveTo(8+o,8),n.arcTo(i-8,8,i-8,r-8,o),n.arcTo(i-8,r-8,8,r-8,o),n.arcTo(8,r-8,8,8,o),n.arcTo(8,8,i-8,8,o),n.closePath(),n.fillStyle="rgba(11,17,28,0.86)",n.fill(),n.lineWidth=5,n.strokeStyle=e,n.stroke(),n.beginPath(),n.arc(82,r/2,48,0,Math.PI*2),n.fillStyle=e,n.fill(),n.fillStyle="#0b1420",n.font='800 58px "Bebas Neue", "Arial Narrow", Impact, sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(String(s).padStart(2,"0"),82,r/2+4),n.textAlign="left",n.fillStyle="#fff4e2",n.font='italic 800 76px "Bebas Neue", "Arial Narrow", Impact, sans-serif',"letterSpacing"in n&&(n.letterSpacing="4px");const a=n.measureText(t.toUpperCase()).width,l=i-170,c=a>l?76*(l/a):76;n.font=`italic 800 ${c}px "Bebas Neue", "Arial Narrow", Impact, sans-serif`,n.fillText(t.toUpperCase(),152,r/2-12),n.fillStyle=e,n.font='600 22px "Space Grotesk", Arial, sans-serif',"letterSpacing"in n&&(n.letterSpacing="5px"),n.fillText("DRIVE THROUGH TO CLEAR",154,r/2+38)})}function Ty(s){const t=Oo("rgba(255,255,255,1)","rgba(255,255,255,0)",128),e=cd.map((a,l)=>{const c=jh[l%jh.length],h=a.y>2.8,d=h?2.35:2.05,u=new xi;u.position.set(a.x,a.y,a.z),u.rotation.y=a.rotY;const f=new dn({map:t,color:c,transparent:!0,opacity:.36,blending:Ui,depthWrite:!1,side:tn,toneMapped:!1,fog:!1}),p=new me(new an(d*3.6,d*3.6),f);p.renderOrder=4,u.add(p);const _=new dn({color:"#fff3d6",toneMapped:!1,fog:!1}),g=new me(new yi(d,.105,10,64),_);g.renderOrder=6,u.add(g);const m=new dn({color:c,transparent:!0,opacity:.82,blending:Ui,depthWrite:!1,toneMapped:!1,fog:!1}),x=new me(new yi(d,.26,10,64),m);x.renderOrder=5,u.add(x);const S=new dn({color:c,transparent:!0,opacity:.9,toneMapped:!1,fog:!1}),y=new xi;for(let I=0;I<8;I++){const D=I/8*Math.PI*2,F=new me(new yi(d+.36,.04,6,10,.26),S);F.rotation.z=D,y.add(F)}u.add(y);const E=new dn({color:c,toneMapped:!1,fog:!1});for(let I=0;I<4;I++){const D=Math.PI/4+I/4*Math.PI*2,F=new me(new Yl(.19,0),E);F.position.set(Math.cos(D)*d,Math.sin(D)*d,0),u.add(F)}s.add(u);const b=new dn({color:c,transparent:!0,opacity:.85,blending:Ui,depthWrite:!1,toneMapped:!1,fog:!1,side:tn}),v=new is(d+.75,d+1.05,56);v.rotateX(-Math.PI/2);const M=new me(v,b);M.position.set(a.x,.1,a.z),M.renderOrder=3,s.add(M);const A=new dn({map:t,color:c,transparent:!0,opacity:.26,blending:Ui,depthWrite:!1,toneMapped:!1,fog:!1,side:tn}),w=new an(d*4.4,d*4.4);w.rotateX(-Math.PI/2);const P=new me(w,A);P.position.set(a.x,.085,a.z),P.renderOrder=2,s.add(P);const N=new Hl({map:Ey(l+1,a.name,c),transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}),T=new Nu(N);return T.center.set(.5,.5),T.scale.set(5.6,1.54,1),T.position.set(a.x,a.y+d+1.72,a.z),T.renderOrder=8,s.add(T),{def:a,index:l,color:c,radius:d,elevated:h,group:u,glow:p,glowMat:f,core:g,halo:x,haloMat:m,ornament:y,groundRing:M,groundMat:b,groundGlow:P,groundGlowMat:A,label:T,labelMat:N,state:"active",timer:0,pulse:l*1.3,collectScale:1}});let n=0;function i(a,l,c,h){const d=c.body.position;for(const u of e)if(u.state!=="collected"){if(u.pulse+=a,u.state==="active"){const f=.5+.5*Math.sin(u.pulse*2.2);u.group.rotation.z=Math.sin(l*.5+u.index)*.05,u.ornament.rotation.z=l*.75+u.index,u.haloMat.opacity=.6+f*.35,u.glowMat.opacity=.25+f*.18,u.groundMat.opacity=.6+f*.35,u.groundGlowMat.opacity=.18+f*.16;const p=1+.035*Math.sin(u.pulse*2.6);u.label.scale.set(5.6*p,1.54*p,1),u.label.position.y=u.def.y+u.radius+1.72+Math.sin(u.pulse*1.8)*.1;const _=d.x-u.def.x,g=d.z-u.def.z,m=Math.hypot(_,g),x=d.y+.6-u.def.y,S=u.elevated?1.55:3.2;m<u.radius+1&&Math.abs(x)<S&&(u.state="collecting",u.timer=0,n++,h&&h(u))}else if(u.state==="collecting"){u.timer+=a;const f=Math.min(1,u.timer/.85),p=1-Math.pow(1-f,3);u.collectScale=1+p*1.8,u.group.scale.setScalar(u.collectScale),u.group.rotation.z+=a*7,u.haloMat.opacity=(1-f)*.9,u.core.material.color.setRGB(1,1-f*.5,1-f*.8),u.glowMat.opacity=(1-f)*.55,u.groundMat.opacity=(1-f)*.9,u.groundGlowMat.opacity=(1-f)*.5,u.groundRing.scale.setScalar(1+p*.9),u.labelMat.opacity=Math.max(0,1-f*2.4),f>=1&&(u.state="collected",u.group.visible=!1,u.groundRing.visible=!1,u.groundGlow.visible=!1,u.label.visible=!1)}}}function r(){n=0;for(const a of e)a.state="active",a.timer=0,a.collectScale=1,a.group.visible=!0,a.group.scale.setScalar(1),a.group.rotation.z=0,a.haloMat.opacity=.82,a.glowMat.opacity=.36,a.groundRing.visible=!0,a.groundRing.scale.setScalar(1),a.groundMat.opacity=.85,a.groundGlow.visible=!0,a.groundGlowMat.opacity=.26,a.core.material.color.set("#fff3d6"),a.label.visible=!0,a.labelMat.opacity=1}function o(a,l){let c=null,h=1/0;for(const d of e){if(d.state!=="active")continue;const u=Math.hypot(d.def.x-a,d.def.z-l);u<h&&(h=u,c=d)}return c?{gate:c,distance:h}:null}return{gates:e,update:i,reset:r,nearestTo:o,get collectedCount(){return n},get total(){return e.length}}}class tu{constructor({scene:t,max:e,texture:n,additive:i=!1,gravity:r=0,drag:o=.9,renderOrder:a=5}){this.max=e,this.gravity=r,this.drag=o,this.cursor=0,this.pos=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.col=new Float32Array(e*4),this.size=new Float32Array(e),this.age=new Float32Array(e),this.life=new Float32Array(e),this.s0=new Float32Array(e),this.s1=new Float32Array(e),this.a0=new Float32Array(e),this.rgb0=new Float32Array(e*3),this.sizes=new Float32Array(e),this.colors=new Float32Array(e*4),this.alive=0;const l=new Ve;l.setAttribute("position",new _n(this.pos,3).setUsage(Jo)),l.setAttribute("aColor",new _n(this.colors,4).setUsage(Jo)),l.setAttribute("aSize",new _n(this.sizes,1).setUsage(Jo)),l.boundingSphere=new Rr(new B,1e6),this.uniforms={uMap:{value:n},uScale:{value:620}};const c=new ii({uniforms:this.uniforms,vertexShader:`
        attribute float aSize;
        attribute vec4 aColor;
        uniform float uScale;
        varying vec4 vColor;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * uScale / max(1.0, -mv.z);
          gl_Position = projectionMatrix * mv;
          vColor = aColor;
        }
      `,fragmentShader:`
        uniform sampler2D uMap;
        varying vec4 vColor;
        void main() {
          vec4 tex = texture2D(uMap, gl_PointCoord);
          gl_FragColor = vec4(vColor.rgb, vColor.a * tex.a);
          if (gl_FragColor.a < 0.003) discard;
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1,blending:i?Ui:Is,toneMapped:!0});this.points=new Jf(l,c),this.points.frustumCulled=!1,this.points.renderOrder=a,t.add(this.points),this.geometry=l}spawn({x:t,y:e,z:n,vx:i=0,vy:r=0,vz:o=0,size0:a=.5,size1:l=1.5,life:c=1,color:h=[1,1,1],alpha:d=.6}){const u=this.cursor;this.cursor=(this.cursor+1)%this.max,this.pos[u*3]=t,this.pos[u*3+1]=e,this.pos[u*3+2]=n,this.vel[u*3]=i,this.vel[u*3+1]=r,this.vel[u*3+2]=o,this.age[u]=0,this.life[u]=c,this.s0[u]=a,this.s1[u]=l,this.a0[u]=d,this.rgb0[u*3]=h[0],this.rgb0[u*3+1]=h[1],this.rgb0[u*3+2]=h[2]}update(t){const{max:e,pos:n,vel:i,age:r,life:o,s0:a,s1:l,a0:c,rgb0:h,sizes:d,colors:u}=this,f=Math.exp(-this.drag*t);let p=0;for(let _=0;_<e;_++){if(o[_]<=0){d[_]=0,u[_*4+3]=0;continue}r[_]+=t;const g=r[_]/o[_];if(g>=1){o[_]=0,d[_]=0,u[_*4+3]=0;continue}p++;const m=_*3;i[m]*=f,i[m+1]=i[m+1]*f+this.gravity*t,i[m+2]*=f,n[m]+=i[m]*t,n[m+1]+=i[m+1]*t,n[m+2]+=i[m+2]*t,this.gravity!==0&&n[m+1]<.06&&(n[m+1]=.06,i[m+1]*=-.35,i[m]*=.7,i[m+2]*=.7);const x=Math.min(1,g*8),S=Math.pow(1-g,1.4);d[_]=a[_]+(l[_]-a[_])*(1-Math.pow(1-g,2));const y=_*4;u[y]=h[y],u[y+1]=h[y+1],u[y+2]=h[y+2],u[y+3]=c[_]*x*S}this.alive=p,this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0}}function Ay(s){const t=Oo("rgba(255,255,255,0.95)","rgba(255,255,255,0)",64),e=Oo("rgba(255,255,255,1)","rgba(255,255,255,0)",64),n=new tu({scene:s,max:140,texture:t,additive:!1,gravity:.9,drag:1.35,renderOrder:5}),i=new tu({scene:s,max:240,texture:e,additive:!0,gravity:-7.5,drag:.55,renderOrder:7});let r=0;function o(u){const f=new Jt(u);return[f.r,f.g,f.b]}function a(u,f,p,_,g,m=1,x="#f3e6d8"){const S=o(x==="auto"?["#f3e6d8","#e8dcd2","#fff0e0"][Math.floor(r++)%3]:x);n.spawn({x:u+(Math.random()-.5)*.3,y:f+.12,z:p+(Math.random()-.5)*.3,vx:_*.25+(Math.random()-.5)*1.2,vy:.5+Math.random()*.8,vz:g*.25+(Math.random()-.5)*1.2,size0:.55*m,size1:2.6*m+Math.random()*.8,life:.75+Math.random()*.55,color:S,alpha:.3+Math.random()*.16})}function l(u,f,p,{colors:_=["#ffd36b","#ff8a4d","#fff3d6","#4fe8ff"],count:g=34,speed:m=9,size:x=.55,life:S=.85,up:y=1.5}={}){for(let E=0;E<g;E++){const b=Math.random()*Math.PI*2,v=m*(.35+Math.random()*.75),M=Math.random()*.9+.15;i.spawn({x:u,y:f,z:p,vx:Math.cos(b)*v*(1-M*.4),vy:v*M*.75+y*Math.random(),vz:Math.sin(b)*v*(1-M*.4),size0:x*(.7+Math.random()*.7),size1:.06,life:S*(.55+Math.random()*.7),color:o(_[Math.floor(Math.random()*_.length)]),alpha:1})}}function c(u,f,p,_,g,m=1){const x=Math.min(26,Math.round(8+m*4));for(let S=0;S<x;S++){const y=Math.random()*Math.PI*2,E=3+Math.random()*6*m;i.spawn({x:u,y:f+.3+Math.random()*.5,z:p,vx:_*E*.7+Math.cos(y)*E*.5,vy:1.4+Math.random()*3.2*m,vz:g*E*.7+Math.sin(y)*E*.5,size0:.34+Math.random()*.32,size1:.04,life:.4+Math.random()*.35,color:o(["#ffd36b","#ff9f4d","#fff0cf"][Math.floor(Math.random()*3)]),alpha:1})}}function h(u,f,p,_=8,g="#f1e2cc"){for(let m=0;m<_;m++){const x=Math.random()*Math.PI*2,S=.5+Math.random()*1.6;n.spawn({x:u,y:f+.08,z:p,vx:Math.cos(x)*S,vy:.4+Math.random()*.7,vz:Math.sin(x)*S,size0:.6,size1:2.4+Math.random(),life:.9+Math.random()*.5,color:o(g),alpha:.28})}}function d(u,f,p){if(p){const _=f/(2*Math.tan(Ef.degToRad(p.fov)/2));n.uniforms.uScale.value=_,i.uniforms.uScale.value=_}n.update(u),i.update(u)}return{tyreSmoke:a,sparkBurst:l,collisionSparks:c,dust:h,update:d}}function Ry(){let s=null,t=null,e=null,n=null,i=null,r=null,o=null,a=null,l=null,c=!1,h=!1;function d(){const E=s.sampleRate*2,b=s.createBuffer(1,E,s.sampleRate),v=b.getChannelData(0);let M=0;for(let A=0;A<E;A++){const w=Math.random()*2-1;M=(M+.02*w)/1.02,v[A]=w*.6+M*2.2}return b}function u(){if(h){s&&s.state==="suspended"&&s.resume().catch(()=>{});return}const E=window.AudioContext||window.webkitAudioContext;if(E)try{s=new E,h=!0,t=s.createGain(),t.gain.value=c?0:.5,t.connect(s.destination),n=s.createBiquadFilter(),n.type="lowpass",n.frequency.value=520,n.Q.value=1.1,e=s.createGain(),e.gain.value=0,n.connect(e),e.connect(t),i=s.createOscillator(),i.type="sawtooth",i.frequency.value=46,r=s.createOscillator(),r.type="square",r.frequency.value=92,o=s.createOscillator(),o.type="triangle",o.frequency.value=23;const b=s.createGain();b.gain.value=.35;const v=s.createGain();v.gain.value=.5,i.connect(n),r.connect(b),b.connect(n),o.connect(v),v.connect(n),i.start(),r.start(),o.start();const M=s.createBufferSource();M.buffer=d(),M.loop=!0;const A=s.createBiquadFilter();A.type="bandpass",A.frequency.value=1350,A.Q.value=1.4,a=s.createGain(),a.gain.value=0,M.connect(A),A.connect(a),a.connect(t);const w=s.createBiquadFilter();w.type="lowpass",w.frequency.value=420,l=s.createGain(),l.gain.value=0,M.connect(w),w.connect(l),l.connect(t),M.start()}catch{h=!1}}function f({speedKmh:E=0,throttle:b=0,drifting:v=!1,active:M=!0,gear:A=1}){if(!h||!s)return;const w=s.currentTime,P=Math.min(1,E/185),N=M?P:0,T=44+N*138+b*20+(A<0?8:0);i.frequency.setTargetAtTime(T,w,.06),r.frequency.setTargetAtTime(T*2.01,w,.06),o.frequency.setTargetAtTime(T*.5,w,.08),n.frequency.setTargetAtTime(380+N*1350+b*420,w,.08);const I=M?.055+b*.085+N*.045:.02;e.gain.setTargetAtTime(I,w,.09),a.gain.setTargetAtTime(M&&v?.16:0,w,v?.04:.14),l.gain.setTargetAtTime(M?P*P*.075:0,w,.15)}function p(E,b,v,M="sine",A=.2){if(!h||!s)return;const w=s.createOscillator(),P=s.createGain();w.type=M,w.frequency.setValueAtTime(E,b),P.gain.setValueAtTime(1e-4,b),P.gain.exponentialRampToValueAtTime(A,b+.02),P.gain.exponentialRampToValueAtTime(1e-4,b+v),w.connect(P),P.connect(t),w.start(b),w.stop(b+v+.05)}function _(E=0){if(!h||!s)return;s.state==="suspended"&&s.resume().catch(()=>{});const b=s.currentTime,v=660*Math.pow(2,E%5/12);p(v,b,.45,"sine",.22),p(v*1.5,b+.08,.5,"triangle",.16),p(v*2,b+.16,.65,"sine",.14)}function g(){if(!h||!s)return;const E=s.currentTime;[523.25,659.25,783.99,1046.5,1318.5].forEach((v,M)=>{p(v,E+M*.11,.5,"triangle",.2),p(v*.5,E+M*.11,.6,"sine",.12)})}function m(E=1){if(!h||!s)return;const b=s.currentTime,v=s.createOscillator(),M=s.createGain();v.type="sine",v.frequency.setValueAtTime(120,b),v.frequency.exponentialRampToValueAtTime(42,b+.18),M.gain.setValueAtTime(Math.min(.5,.16+E*.1),b),M.gain.exponentialRampToValueAtTime(1e-4,b+.24),v.connect(M),M.connect(t),v.start(b),v.stop(b+.28);const A=Math.floor(s.sampleRate*.12),w=s.createBuffer(1,A,s.sampleRate),P=w.getChannelData(0);for(let I=0;I<A;I++)P[I]=(Math.random()*2-1)*(1-I/A)**2;const N=s.createBufferSource();N.buffer=w;const T=s.createGain();T.gain.value=Math.min(.3,.08+E*.07),N.connect(T),T.connect(t),N.start(b)}function x(E=!1){if(!h||!s)return;const b=s.currentTime;p(E?880:520,b,.08,"triangle",.1)}function S(E){return c=!!E,t&&s&&t.gain.setTargetAtTime(c?0:.5,s.currentTime,.03),c}function y(){return S(!c)}return{init:u,update:f,chime:_,fanfare:g,thud:m,click:x,setMuted:S,toggleMute:y,get muted(){return c},get ready(){return h}}}function Cy({joyEl:s,knobEl:t,gasEl:e,brakeEl:n,onAction:i,onInput:r}){const o=new Set,a=new Map;let l=null,c=0,h=0,d=0,u=0,f=0;function p(v){r&&r(v)}function _(){if(!s||!t)return;const M=s.getBoundingClientRect().width*.31;t.style.transform=`translate(${c*M}px, ${h*M}px)`}function g(v){const M=s.getBoundingClientRect(),A=M.left+M.width/2,w=M.top+M.height/2,P=M.width*.31;let N=(v.clientX-A)/P,T=(v.clientY-w)/P;const I=Math.hypot(N,T);I>1&&(N/=I,T/=I),c=N,h=T,_()}if(s){s.addEventListener("pointerdown",M=>{l===null&&(M.preventDefault(),l=M.pointerId,s.setPointerCapture(M.pointerId),s.classList.add("is-active"),g(M),p("pointer"))}),s.addEventListener("pointermove",M=>{M.pointerId===l&&g(M)});const v=M=>{M.pointerId===l&&(l=null,c=0,h=0,s.classList.remove("is-active"),_())};s.addEventListener("pointerup",v),s.addEventListener("pointercancel",v),s.addEventListener("lostpointercapture",M=>{M.pointerId===l&&(l=null,c=0,h=0,s.classList.remove("is-active"),_())})}function m(v,M){if(!v)return;const A=P=>{P.preventDefault(),a.set(P.pointerId,M);try{v.setPointerCapture(P.pointerId)}catch{}v.classList.add("is-pressed"),M==="gas"?d++:u++,p(M)},w=P=>{a.get(P.pointerId)===M&&(a.delete(P.pointerId),M==="gas"?d=Math.max(0,d-1):u=Math.max(0,u-1),[...a.values()].includes(M)||v.classList.remove("is-pressed"))};v.addEventListener("pointerdown",A),v.addEventListener("pointerup",w),v.addEventListener("pointercancel",w),v.addEventListener("lostpointercapture",w),v.addEventListener("contextmenu",P=>P.preventDefault())}m(e,"gas"),m(n,"brake");const x={KeyR:"reset",KeyM:"mute",KeyC:"camera",KeyP:"pause"};function S(v){if(v.repeat){["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(v.code)&&v.preventDefault();return}const M=v.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(M)&&v.preventDefault(),o.add(M),f=performance.now(),x[M]&&i&&i(x[M]),["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(M)&&p("key")}function y(v){o.delete(v.code)}function E(){o.clear(),a.clear(),l=null,c=0,h=0,d=0,u=0,s&&s.classList.remove("is-active"),e&&e.classList.remove("is-pressed"),n&&n.classList.remove("is-pressed"),_()}window.addEventListener("keydown",S),window.addEventListener("keyup",y),window.addEventListener("blur",E);function b(){const v=o.has("KeyA")||o.has("ArrowLeft"),M=o.has("KeyD")||o.has("ArrowRight");let A=0;l!==null&&Math.abs(c)>.08?(A=je(c*1.08,-1,1),Math.abs(A)<.14&&(A=0)):v!==M&&(A=M?1:-1);const w=o.has("KeyW")||o.has("ArrowUp"),P=o.has("KeyS")||o.has("ArrowDown");return{steer:A,throttle:d>0||w?1:0,brake:u>0||P?1:0,handbrake:o.has("Space"),joyActive:l!==null,gasPressed:d>0||w,brakePressed:u>0||P,lastInputAt:f}}return{read:b,clearAll:E,get lastInputAt(){return f}}}const fe=s=>document.getElementById(s),Yi=Math.PI*2,xo=[{name:"CHASE",dist:7.9,height:3.05,lookAhead:2.4,lookHeight:1.15,fov:60,yawLag:4.4},{name:"WIDE",dist:12.6,height:5.6,lookAhead:1.8,lookHeight:1.05,fov:56,yawLag:3.6},{name:"LOW",dist:4.25,height:1.55,lookAhead:4.6,lookHeight:.92,fov:67,yawLag:5.2}],eu={steer:0,throttle:0,brake:0,handbrake:!1,joyActive:!1,gasPressed:!1,brakePressed:!1,lastInputAt:0},Lt={loaded:!1,started:!1,elapsed:0,topSpeed:0,completed:!1,helpOpen:!1,fleetOpen:!1,winOpen:!1,manualPause:!1,hidden:document.hidden,cameraMode:0,muted:!1,winTimer:0,introTimer:0},As={time:0,speed:0};try{Lt.muted=window.localStorage.getItem("chroma-coast-muted")==="1"}catch{Lt.muted=!1}const Bo=s=>String(s).padStart(2,"0");function nu(s){const t=Math.max(0,Math.floor(s));return`${Bo(Math.floor(t/60))}:${Bo(t%60)}`}function iu(s,t){const e=parseInt(s.slice(1),16),n=Math.round((e>>16&255)*t),i=Math.round((e>>8&255)*t),r=Math.round((e&255)*t);return`rgb(${n}, ${i}, ${r})`}function Py(){return window.matchMedia&&window.matchMedia("(pointer: coarse)").matches}function Ly(){if(!document.fonts||!document.fonts.load)return Promise.resolve();const s=[document.fonts.load('400 76px "Bebas Neue"'),document.fonts.load('600 22px "Space Grotesk"'),document.fonts.load('700 22px "Space Grotesk"')].map(t=>t.catch(()=>null));return Promise.race([Promise.all(s),new Promise(t=>setTimeout(t,1800))])}function _o(){return new Promise(s=>requestAnimationFrame(()=>s()))}function Iy(s){return["radial-gradient(circle at 32% 26%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.3) 17%, transparent 42%)",`linear-gradient(140deg, ${s} 0%, ${iu(s,.72)} 55%, ${iu(s,.38)} 100%)`].join(", ")}function Ny(){const s=fe("fleet-grid");if(!s)return;const t=document.createDocumentFragment();$l.forEach((e,n)=>{const i=document.createElement("div");i.className="fleet-item",i.title=`${e.name} · ${e.hex.toUpperCase()} metallic clearcoat`;const r=document.createElement("span");r.className="swatch",r.style.background=Iy(e.hex);const o=document.createElement("span");o.className="fleet-name",o.textContent=e.name;const a=document.createElement("small");a.textContent=e.hex.toUpperCase(),o.appendChild(a);const l=document.createElement("span");l.className="fleet-idx",l.textContent=Bo(n+1),i.append(r,o,l),t.appendChild(i)}),s.replaceChildren(t)}async function Dy(){const s={canvas:fe("scene"),loading:fe("loading"),loadingSub:fe("loading-sub"),toast:fe("toast"),gateCount:fe("gate-count"),timer:fe("timer"),topSpeed:fe("top-speed"),nearest:fe("nearest"),nearestName:fe("nearest-name"),nearestDist:fe("nearest-dist"),soundBtn:fe("sound-btn"),helpBtn:fe("help-btn"),fleetBtn:fe("fleet-btn"),resetBtn:fe("reset-btn"),minimap:fe("minimap"),speedValue:fe("speed-value"),speedFill:fe("speed-fill"),gear:fe("gear"),surface:fe("surface"),joyEl:fe("joystick"),knobEl:fe("joystick-knob"),gasEl:fe("gas"),brakeEl:fe("brake"),fleetPanel:fe("fleet-panel"),fleetClose:fe("fleet-close"),fleetGrid:fe("fleet-grid"),scrim:fe("drawer-scrim"),helpModal:fe("help-modal"),helpClose:fe("help-close"),winModal:fe("win-modal"),winTime:fe("win-time"),winSpeed:fe("win-speed"),winCruise:fe("win-cruise"),winAgain:fe("win-again")};Ny(),Lt.muted&&(s.soundBtn.classList.add("muted"),s.soundBtn.setAttribute("aria-label","Unmute sound"),s.soundBtn.title="Unmute (M)"),await _o(),await _o(),await Ly(),s.loadingSub&&(s.loadingSub.textContent="BUILDING THE COASTLINE…"),await _o();const t=new Gx({canvas:s.canvas,antialias:!0,alpha:!1,stencil:!1,powerPreference:"high-performance"});let e="";try{const rt=t.getContext(),Z=rt.getExtension("WEBGL_debug_renderer_info");Z&&(e=String(rt.getParameter(Z.UNMASKED_RENDERER_WEBGL)||""))}catch{e=""}const n=/swiftshader|llvmpipe|software|softpipe/i.test(e),i=n||Py()&&(navigator.deviceMemory??4)<=4,r=i?"low":"high",o=n?1:i?1.5:2,a=()=>Math.min(window.devicePixelRatio||1,o);t.setPixelRatio(a()),t.setSize(window.innerWidth,window.innerHeight,!1),t.outputColorSpace=vn,t.toneMapping=Cl,t.toneMappingExposure=1.04,t.shadowMap.enabled=!0,t.shadowMap.type=cr,s.loadingSub&&(s.loadingSub.textContent="PAINTING 56 METALLIC CLEARCOATS…"),await _o();const l=new Cu,c=new Gn(60,window.innerWidth/window.innerHeight,.1,1800),h=$x(l,t,{quality:r}),d=v_(l,{quality:r}),u=fy(d.colliders),f=new py(u,{paintHex:Mh.hex,style:"hero"});f.resetTo(Cn.start.x,Cn.start.z,Cn.start.yaw);const p=wd({paintHex:Mh.hex,hero:!0,shadows:!0});p.root.name="player-hero",l.add(p.root);const _=f.vehicle.wheelInfos[0],g=_.chassisConnectionPointLocal.y-_.suspensionRestLength-_.radius;p.bodyGroup.position.y=g;const m=wy(l,{shadows:r==="high"&&!n}),x=Ty(l),S=Ay(l),y=Ry(),E=new B,b=new B,v=new B,M=new B,A=new B;let w=Cn.start.yaw,P=0;const N=new B,T=new In,I=new In,D=new In,F=new B,O=[0,0,0,0];function H(rt){return A.set(0,0,1).applyQuaternion(rt),Math.abs(A.x)+Math.abs(A.z)>1e-4?Math.atan2(A.x,A.z):w}function G(){const rt=xo[Lt.cameraMode];w=H(p.root.quaternion);const Z=Math.sin(w),_t=Math.cos(w),Dt=p.root.position;E.set(Dt.x-Z*rt.dist,Math.max(.8,Dt.y+rt.height),Dt.z-_t*rt.dist),b.set(Dt.x+A.x*rt.lookAhead,Dt.y+rt.lookHeight,Dt.z+A.z*rt.lookAhead),c.position.copy(E),c.lookAt(b),c.fov=rt.fov,c.updateProjectionMatrix()}function X(rt,Z){const _t=xo[Lt.cameraMode],Dt=p.root.position,Me=p.root.quaternion,oe=H(Me),Fe=A;w+=Xo(oe-w)*(1-Math.exp(-_t.yawLag*Math.max(rt,1e-4)));const mn=Math.sin(w),$e=Math.cos(w);if(v.set(Dt.x-mn*_t.dist,Math.max(.78,Dt.y+_t.height),Dt.z-$e*_t.dist),M.set(Dt.x+Fe.x*_t.lookAhead,Dt.y+_t.lookHeight+je(Fe.y*_t.lookAhead,-1.1,1.7),Dt.z+Fe.z*_t.lookAhead),rt>0){E.lerp(v,1-Math.exp(-7.5*rt)),b.lerp(M,1-Math.exp(-10*rt)),P*=Math.exp(-6.2*rt);const ne=_t.fov+je(f.speedKmh/170,0,1)*10;c.fov=kx(c.fov,ne,4.2,rt),c.updateProjectionMatrix()}else E.copy(v),b.copy(M),P=0;P>.001?(F.set(Math.sin(Z*61.3+1.3)*P*.34,Math.sin(Z*74.7+.4)*P*.26,Math.sin(Z*53.1+2.1)*P*.34),c.position.copy(E).add(F)):c.position.copy(E),c.lookAt(b)}function tt(){Lt.cameraMode=(Lt.cameraMode+1)%xo.length,y.click(!0),Tt(`<b>${xo[Lt.cameraMode].name} CAM</b><small>PRESS C TO CYCLE VIEWS</small>`,{duration:1200})}let J=0;function Tt(rt,{gold:Z=!1,duration:_t=1800}={}){s.toast&&(s.toast.innerHTML=rt,s.toast.classList.toggle("gold",Z),s.toast.classList.add("show"),clearTimeout(J),J=window.setTimeout(()=>s.toast.classList.remove("show"),_t))}let q=!1;function at(){q||(q=!0,y.init(),y.setMuted(Lt.muted))}function gt(){s.soundBtn.classList.toggle("muted",Lt.muted),s.soundBtn.setAttribute("aria-label",Lt.muted?"Unmute sound":"Mute sound"),s.soundBtn.title=Lt.muted?"Unmute (M)":"Mute (M)"}function Ct(){at(),Lt.muted=!Lt.muted,y.setMuted(Lt.muted),gt();try{window.localStorage.setItem("chroma-coast-muted",Lt.muted?"1":"0")}catch{}Tt(Lt.muted?"<b>SOUND OFF</b>":"<b>SOUND ON</b>",{duration:1e3})}function ut(){return Lt.helpOpen||Lt.fleetOpen||Lt.winOpen}function Gt(){ut()||(Lt.helpOpen=!0,s.helpModal.classList.remove("hidden"),It.clearAll(),y.click(!0))}function ue(){Lt.helpOpen&&(Lt.helpOpen=!1,s.helpModal.classList.add("hidden"),It.clearAll(),y.click())}function Vt(){ut()||(Lt.fleetOpen=!0,s.fleetPanel.classList.add("open"),s.fleetPanel.setAttribute("aria-hidden","false"),s.scrim.classList.remove("hidden"),It.clearAll(),y.click(!0))}function $t(){Lt.fleetOpen&&(Lt.fleetOpen=!1,s.fleetPanel.classList.remove("open"),s.fleetPanel.setAttribute("aria-hidden","true"),s.scrim.classList.add("hidden"),It.clearAll(),y.click())}function se(){ut()||(Lt.manualPause=!Lt.manualPause,It.clearAll(),Tt(Lt.manualPause?"<b>PAUSED</b><small>PRESS P OR ESC TO RESUME</small>":"<b>CRUISING</b>",{duration:1300}))}function st(){Lt.completed&&(Lt.winOpen=!0,s.winTime.textContent=nu(As.time),s.winSpeed.textContent=String(Math.round(As.speed)),s.winModal.classList.remove("hidden"),It.clearAll())}function mt(){Lt.winOpen&&(Lt.winOpen=!1,s.winModal.classList.add("hidden"),It.clearAll(),y.click())}function dt({announce:rt=!0}={}){Lt.winTimer&&(clearTimeout(Lt.winTimer),Lt.winTimer=0),Lt.winOpen=!1,s.winModal.classList.add("hidden"),Lt.completed=!1,Lt.started=!1,Lt.elapsed=0,Lt.topSpeed=0,Lt.manualPause=!1,As.time=0,As.speed=0,xt=0,yt=0,P=0,f.resetTo(Cn.start.x,Cn.start.z,Cn.start.yaw),f.collisionCooldown=0,x.reset(),p.root.position.copy(f.body.position),p.root.quaternion.set(f.body.quaternion.x,f.body.quaternion.y,f.body.quaternion.z,f.body.quaternion.w),G(),U(0,!0),rt&&(y.click(!0),Tt("<b>BACK ON COASTAL BOULEVARD</b><small>HOLD GAS TO DRIVE · 10 GATES AHEAD</small>",{duration:2e3}))}function At(rt){const Z=x.collectedCount,_t=x.total;y.chime(Z-1),S.sparkBurst(rt.def.x,rt.def.y,rt.def.z,{colors:[rt.color,"#fff3d6","#ffd36b","#ffffff"],count:48,speed:11.5,size:.62,life:1,up:2.3}),P=Math.min(.45,P+.09),Se(),s.gateCount&&(s.gateCount.textContent=String(Z)),Z>=_t?Mt():Tt(`<b>GATE ${Bo(Z)} / ${_t}</b><small>${rt.def.name.toUpperCase()} CLEARED</small>`,{duration:1900})}function Mt(){if(Lt.completed)return;Lt.completed=!0,As.time=Lt.elapsed,As.speed=Lt.topSpeed,y.fanfare();const rt=f.body.position,Z=["#ffd36b","#ff8a4d","#fff3d6","#4fe8ff","#ff6b57"];for(let _t=0;_t<6;_t++){const Dt=_t/6*Yi;S.sparkBurst(rt.x+Math.cos(Dt)*3,Math.max(1,rt.y+1.1),rt.z+Math.sin(Dt)*3,{colors:[Z[_t%Z.length],"#ffffff"],count:32,speed:12,size:.58,life:1.15,up:2.6})}Tt(`<b>ALL ${x.total} GATES CLEARED</b><small>COAST MASTERED · KEEP CRUISING OR DRIVE AGAIN</small>`,{gold:!0,duration:1500}),Lt.winTimer=window.setTimeout(()=>{Lt.winTimer=0,Lt.completed&&st()},1150)}function Yt(rt){if(rt==="mute"){Ct();return}if(rt==="pause"){se();return}ut()||(rt==="reset"?dt():rt==="camera"&&tt())}const It=Cy({joyEl:s.joyEl,knobEl:s.knobEl,gasEl:s.gasEl,brakeEl:s.brakeEl,onAction:Yt,onInput:()=>at()});window.addEventListener("pointerdown",at,{capture:!0,passive:!0}),window.addEventListener("keydown",at,{capture:!0}),window.addEventListener("touchstart",at,{capture:!0,passive:!0}),s.canvas.addEventListener("contextmenu",rt=>rt.preventDefault()),s.soundBtn.addEventListener("click",Ct),s.helpBtn.addEventListener("click",Gt),s.helpClose.addEventListener("click",ue),s.helpModal.addEventListener("click",rt=>{rt.target===s.helpModal&&ue()}),s.fleetBtn.addEventListener("click",Vt),s.fleetClose.addEventListener("click",$t),s.scrim.addEventListener("click",$t),s.resetBtn.addEventListener("click",()=>dt()),s.winCruise.addEventListener("click",mt),s.winAgain.addEventListener("click",()=>{Lt.winOpen&&(Lt.winOpen=!1,s.winModal.classList.add("hidden")),dt()}),document.querySelectorAll("button").forEach(rt=>{rt.addEventListener("click",()=>rt.blur())}),window.addEventListener("keydown",rt=>{rt.code==="Escape"&&(Lt.fleetOpen?$t():Lt.helpOpen?ue():Lt.winOpen?mt():Lt.manualPause&&se())}),document.addEventListener("visibilitychange",()=>{Lt.hidden=document.hidden,document.hidden&&It.clearAll()}),window.addEventListener("resize",Qt),window.addEventListener("orientationchange",()=>setTimeout(Qt,80)),window.visualViewport&&window.visualViewport.addEventListener("resize",Qt);function Qt(){const rt=window.innerWidth,Z=window.innerHeight;t.setPixelRatio(a()),t.setSize(rt,Z,!1),c.aspect=Math.max(.1,rt/Math.max(1,Z)),c.updateProjectionMatrix()}const jt=Di.vertical,ce=Di.horizontal;let V="",De=0;function re(rt,Z){const _t=Cn.pier;if(Z>35.4&&Z<105.4){const Dt=Z>97.6?6.6:3.6;if(Math.abs(rt-_t.x)<Dt)return"PIER DECK"}if(Z>52.4&&Math.abs(rt-_t.x)>4)return"SURF";if(rt>=34&&rt<=78&&Z>=-18&&Z<=16)return"STUNT PAD";if(Z>32.6)return"BEACH SAND";for(const Dt of jt)if(Z>=Dt.z0&&Z<=Dt.z1&&Math.abs(rt-Dt.x)<=Dt.width/2+.2)return"ASPHALT";for(const Dt of ce)if(rt>=Dt.x0&&rt<=Dt.x1&&Math.abs(Z-Dt.z)<=Dt.width/2+.2)return"ASPHALT";return rt>-22&&rt<22&&Z>-62&&Z<-30?"PARK PATH":"PAVEMENT"}function Se(){const rt=x.nearestTo(f.body.position.x,f.body.position.z);if(!rt){V!=="done"&&(V="done",s.nearest.classList.add("is-done"),s.nearest.classList.remove("is-air"),s.nearestName.textContent="All Gates Cleared",s.nearestDist.textContent="★");return}const Z=rt.gate,_t=Math.round(rt.distance),Dt=`${Z.def.id}:${_t}`;s.nearest.classList.remove("is-done"),s.nearest.classList.toggle("is-air",Z.elevated),Dt!==V&&(V=Dt,s.nearestName.textContent=Z.def.name,s.nearestDist.textContent=`${_t} m`)}let vt="",Ae="",kt=-1,qt="";function U(rt,Z=!1){Z&&(vt="",Ae="",kt=-1,qt="");const _t=x.collectedCount;_t!==kt&&(kt=_t,s.gateCount.textContent=String(_t));const Dt=nu(Lt.elapsed);Dt!==qt&&(qt=Dt,s.timer.textContent=Dt),s.topSpeed.textContent=String(Math.round(Lt.topSpeed));const Me=Math.round(f.speedKmh);s.speedValue.textContent=String(Me),s.speedFill.style.width=`${je(f.speedKmh/175*100,0,100).toFixed(1)}%`;let oe="N",Fe=!1;f.reverseMode||f.forwardSpeed<-.45?(oe="R",Fe=!0):f.forwardSpeed>.45&&(oe=String(je(Math.ceil(f.speedKmh/30),1,6))),oe!==vt&&(vt=oe,s.gear.textContent=oe),s.gear.classList.toggle("reverse",Fe);const mn=f.body.position,$e=re(mn.x,mn.z);$e!==Ae&&(Ae=$e,s.surface.textContent=$e),De+=rt,(De>=.12||Z||rt===0)&&(De=0,Se())}const R={minX:-126,maxX:128,minZ:-112,maxZ:108},W=360,ot=360,it=14,lt=Math.min((W-it*2)/(R.maxX-R.minX),(ot-it*2)/(R.maxZ-R.minZ)),St=(W-(R.maxX-R.minX)*lt)/2,nt=(ot-(R.maxZ-R.minZ)*lt)/2,j=rt=>St+(rt-R.minX)*lt,ht=rt=>nt+(rt-R.minZ)*lt;function Nt(rt,Z,_t,Dt,Me,oe){rt.beginPath(),rt.moveTo(Z+oe,_t),rt.arcTo(Z+Dt,_t,Z+Dt,_t+Me,oe),rt.arcTo(Z+Dt,_t+Me,Z,_t+Me,oe),rt.arcTo(Z,_t+Me,Z,_t,oe),rt.arcTo(Z,_t,Z+Dt,_t,oe),rt.closePath()}function z(){const rt=document.createElement("canvas");rt.width=W,rt.height=ot;const Z=rt.getContext("2d");if(!Z)return rt;Z.save(),Nt(Z,0,0,W,ot,26),Z.clip(),Z.fillStyle="#162033",Z.fillRect(0,0,W,ot);const _t=Z.createLinearGradient(0,0,0,ot);_t.addColorStop(0,"#1c2c47"),_t.addColorStop(.55,"#1b2a43"),_t.addColorStop(1,"#243149"),Z.fillStyle=_t,Z.fillRect(0,0,W,ot);const Dt={hotel:"#4d3f57",tower:"#314d6b",stunt:"#3d4658",city:"#3b4a63",park:"#245447",skyline:"#3f4d6b"},Me=[[-78,-34,-18,16,"hotel"],[-22,22,-18,16,"tower"],[34,78,-18,16,"stunt"],[-78,-34,-62,-30,"city"],[-22,22,-62,-30,"park"],[34,78,-62,-30,"city"],[-78,-34,-96,-74,"skyline"],[-22,22,-96,-74,"skyline"],[34,78,-96,-74,"skyline"]];for(const[ne,ke,yn,en,Sn]of Me){const L=j(ne),k=ht(yn),Q=(ke-ne)*lt,Y=(en-yn)*lt;Z.fillStyle=Dt[Sn]||"#3b4a63",Nt(Z,L,k,Q,Y,5),Z.fill(),Z.strokeStyle="rgba(255,255,255,0.10)",Z.lineWidth=1,Z.stroke()}Z.fillStyle="rgba(80, 160, 111, 0.34)",Nt(Z,j(-16),ht(-56),32*lt,22*lt,5),Z.fill(),Z.fillStyle="rgba(32, 156, 190, 0.85)",Z.beginPath(),Z.ellipse(j(-11),ht(-36.2),4.5*lt,3.1*lt,0,0,Yi),Z.fill(),Z.fillStyle="#c7ab82",Z.fillRect(0,ht(32.6),W,(52.2-32.6)*lt),Z.fillStyle="rgba(255,255,255,0.13)",Z.fillRect(0,ht(33.2),W,2);const oe=ht(51.8),Fe=Z.createLinearGradient(0,oe,0,ot);Fe.addColorStop(0,"#1c7b96"),Fe.addColorStop(.32,"#105878"),Fe.addColorStop(1,"#082c4c"),Z.fillStyle=Fe,Z.fillRect(0,oe,W,ot-oe),Z.strokeStyle="rgba(255, 244, 224, 0.55)",Z.lineWidth=1.6,Z.beginPath();for(let ne=0;ne<=W;ne+=8){const ke=oe+Math.sin(ne*.09+1.3)*1.9;ne===0?Z.moveTo(ne,ke):Z.lineTo(ne,ke)}Z.stroke(),Z.strokeStyle="rgba(255,255,255,0.14)",Z.lineWidth=1;for(let ne=0;ne<7;ne++){const ke=oe+14+ne*8.2,yn=26+ne*53%250;Z.beginPath(),Z.moveTo(yn,ke),Z.quadraticCurveTo(yn+12,ke-2.4,yn+25,ke),Z.stroke()}Z.fillStyle="rgba(238, 219, 188, 0.86)";for(const ne of Di.vertical){const ke=ne.width*lt;Z.fillRect(j(ne.x)-ke/2,ht(ne.z0),ke,(ne.z1-ne.z0)*lt)}for(const ne of Di.horizontal){const ke=ne.width*lt;Z.fillRect(j(ne.x0),ht(ne.z)-ke/2,(ne.x1-ne.x0)*lt,ke)}const mn=16*lt;Z.fillRect(j(-118),ht(24)-mn/2,236*lt,mn),Z.strokeStyle="rgba(20, 31, 50, 0.38)",Z.lineWidth=1,Z.setLineDash([2.5,3.5]);for(const ne of Di.vertical)Z.beginPath(),Z.moveTo(j(ne.x),ht(ne.z0+3)),Z.lineTo(j(ne.x),ht(ne.z1-3)),Z.stroke();for(const ne of Di.horizontal)Z.beginPath(),Z.moveTo(j(ne.x0+3),ht(ne.z)),Z.lineTo(j(ne.x1-3),ht(ne.z)),Z.stroke();Z.setLineDash([]);const $e=7*lt;return Z.fillStyle="#c7955f",Z.fillRect(j(Cn.pier.x)-$e/2,ht(35.8),$e,(97.6-35.8)*lt),Z.fillRect(j(Cn.pier.x)-13.2*lt/2,ht(97.6),13.2*lt,(104.6-97.6)*lt),Z.strokeStyle="rgba(43, 25, 12, 0.38)",Z.lineWidth=1,Z.strokeRect(j(Cn.pier.x)-$e/2,ht(35.8),$e,(97.6-35.8)*lt),Nt(Z,.75,.75,W-1.5,ot-1.5,26),Z.strokeStyle="rgba(255,255,255,0.16)",Z.lineWidth=1.5,Z.stroke(),Z.restore(),rt}const et=z(),$=s.minimap?s.minimap.getContext("2d"):null;function pt(rt){if(!$)return;$.clearRect(0,0,W,ot),$.drawImage(et,0,0);for(const en of m.npcs){const Sn=j(en.x),L=ht(en.z);Sn<2||L<2||Sn>W-2||L>ot-2||($.beginPath(),$.arc(Sn,L,en.stun>0?2.3:1.55,0,Yi),$.fillStyle=en.paint.hex,$.fill(),en.stun>0&&($.strokeStyle="rgba(255,255,255,0.85)",$.lineWidth=1,$.stroke()))}for(const en of x.gates){const Sn=j(en.def.x),L=ht(en.def.z);if(en.state==="collected"){$.beginPath(),$.arc(Sn,L,3.1,0,Yi),$.fillStyle="rgba(16, 24, 40, 0.7)",$.fill(),$.strokeStyle="rgba(190, 205, 225, 0.45)",$.lineWidth=1,$.stroke();continue}const k=.5+.5*Math.sin(rt*3.2+en.index*.7);$.beginPath(),$.arc(Sn,L,4.4+k*1.5,0,Yi),$.strokeStyle=en.color,$.globalAlpha=.4+k*.5,$.lineWidth=1.7,$.stroke(),$.globalAlpha=1,$.beginPath(),$.arc(Sn,L,1.9,0,Yi),$.fillStyle=en.color,$.fill(),en.elevated&&($.beginPath(),$.arc(Sn,L,4.1,0,Yi),$.strokeStyle="rgba(255,255,255,0.85)",$.lineWidth=1,$.stroke())}const Z=f.body.position,_t=f.getYaw(),Dt=Math.sin(_t),Me=Math.cos(_t),oe=-Me,Fe=Dt,mn=j(Z.x),$e=ht(Z.z),ne=9.5,ke=5,yn=5.4;$.save(),$.shadowColor="rgba(255, 170, 80, 0.95)",$.shadowBlur=10,$.beginPath(),$.moveTo(mn+Dt*ne,$e+Me*ne),$.lineTo(mn-Dt*ke+oe*yn,$e-Me*ke+Fe*yn),$.lineTo(mn-Dt*2.4,$e-Me*2.4),$.lineTo(mn-Dt*ke-oe*yn,$e-Me*ke-Fe*yn),$.closePath(),$.fillStyle="#fff7e8",$.fill(),$.shadowBlur=0,$.lineWidth=1.6,$.strokeStyle="#172033",$.stroke(),$.restore()}let xt=0,yt=0,Xt=!1,ct=0,te=eu;function Bt(){return Lt.loaded&&!Lt.helpOpen&&!Lt.fleetOpen&&!Lt.winOpen&&!Lt.manualPause&&!document.hidden}function bt(rt,Z){const _t=f.body;if(Z)N.set(_t.position.x,_t.position.y,_t.position.z),T.set(_t.quaternion.x,_t.quaternion.y,_t.quaternion.z,_t.quaternion.w);else{const Me=_t.previousPosition,oe=_t.position;N.set(Me.x+(oe.x-Me.x)*rt,Me.y+(oe.y-Me.y)*rt,Me.z+(oe.z-Me.z)*rt),I.set(_t.previousQuaternion.x,_t.previousQuaternion.y,_t.previousQuaternion.z,_t.previousQuaternion.w),D.set(_t.quaternion.x,_t.quaternion.y,_t.quaternion.z,_t.quaternion.w),T.copy(I).slerp(D,rt)}p.root.position.copy(N),p.root.quaternion.copy(T);const Dt=f.vehicle.wheelInfos;O[0]=Dt[1].suspensionLength,O[1]=Dt[0].suspensionLength,O[2]=Dt[3].suspensionLength,O[3]=Dt[2].suspensionLength,Ed(p,{player:!0,spin:f.spin,steer:-f.steer,suspension:O})}function ie(rt){for(const Z of rt){if(Z.speed<=.6||f.collisionCooldown>.001)continue;const _t=f.body.position,Dt=_t.x-Z.nx*.95,Me=_t.z-Z.nz*.95,oe=je(Z.speed/10,.3,1.5);S.collisionSparks(Dt,.55,Me,Z.nx,Z.nz,oe),S.dust(Dt,.18,Me,4,"#eadbc6"),y.thud(je(Z.speed/12,.25,1)),P=Math.min(.6,P+.08+Z.speed*.022),f.collisionCooldown=.35}}function ze(){if(ct>.12){const rt=f.body.position;S.dust(rt.x,.14,rt.z,10+Math.round(ct*6),"#eadbc6"),y.thud(je(ct*.6,.2,.8)),P=Math.min(.5,P+.1+ct*.12)}}function Mn(rt,Z){if(Lt.started&&!Lt.completed&&(Lt.elapsed+=Ii),Xt=f.airborne,ct=f.airTime,f.applyControls(Ii,rt,Z),u.step(Ii),f.postStep(Ii),f.forwardSpeed>.25){const Dt=f.forwardSpeed*3.6;Dt>Lt.topSpeed&&(Lt.topSpeed=Dt)}Xt&&!f.airborne&&ze();const _t=m.update(Ii,f,Z);_t.length&&ie(_t)}function Lr(){const rt=f.body.velocity;for(const Z of[-.78,.78])F.set(Z,g+.18,-1.5).applyQuaternion(p.root.quaternion).add(p.root.position),S.tyreSmoke(F.x,F.y,F.z,rt.x,rt.z,1,"auto")}function ks(){const rt=f.body.position,Z=f.getYaw();f.resetTo(rt.x,rt.z,Number.isFinite(Z)?Z:0),f.collisionCooldown=0,bt(0,!0),G(),Tt("<b>BACK ON YOUR WHEELS</b><small>EASY ON THE THROTTLE</small>",{duration:1300})}bt(0,!0),G(),U(0,!0),pt(0),t.render(l,c);let ls=performance.now(),ri=0,zi=0;function Wn(rt){requestAnimationFrame(Wn);let Z=(rt-ls)/1e3;ls=rt,(!Number.isFinite(Z)||Z<0)&&(Z=0),Z=Math.min(Z,.05),ri+=Z;const _t=Bt();let Dt=0;if(_t){const oe=It.read();te=oe,!Lt.started&&(oe.throttle>.05||oe.brake>.05||Math.abs(oe.steer)>.12)&&(Lt.started=!0),xt+=Z;let Fe=0;for(;xt>=Ii&&Fe<5;)Mn(oe,!0),xt-=Ii,Fe++;Fe===5&&(xt=0),Dt=je(xt/Ii,0,1),zi=Math.max(0,zi-Z),f.flipTimer>1.35&&zi===0&&(ks(),zi=1.5)}else te=eu,xt=0,Dt=0;if(bt(Dt,!_t),_t&&f.drifting&&f.onGroundWheels>=2){yt+=Z;let oe=0;for(;yt>=.032&&oe<4;)yt-=.032,Lr(),oe++}else yt=Math.min(yt,.032);const Me=_t?f:{body:{position:{x:1e6,y:0,z:1e6}}};x.update(Z,ri,Me,At),_t?S.update(Z,s.canvas.height,c):S.update(0,s.canvas.height,c),d.update(ri),h.update(Z,ri,c,p.root.position),X(Z,ri),U(Z),pt(ri),y.update({speedKmh:f.speedKmh,throttle:_t?te.throttle:0,drifting:f.drifting,active:_t,gear:f.reverseMode?-1:f.speed>.5?1:0}),t.render(l,c)}window.__CHROMA__={state:Lt,player:f,gates:x,traffic:m,physics:u,renderer:t,scene:l,camera:c,hero:p,audio:y,effects:S,controls:It,world:d,environment:h,gpuName:e,softwareRenderer:n,quality:r,teleport(rt,Z,_t=0){f.resetTo(rt,Z,_t),xt=0,yt=0,bt(0,!0),G()}},requestAnimationFrame(rt=>{ls=rt,requestAnimationFrame(Wn)}),requestAnimationFrame(()=>{requestAnimationFrame(()=>{Lt.loaded=!0,ls=performance.now(),s.loading&&s.loading.classList.add("done"),Tt("<b>HOLD GAS TO DRIVE</b><small>DRAG THE JOYSTICK TO STEER · CLEAR ALL 10 GATES</small>",{duration:3600})})})}Dy().catch(s=>{console.error("Chroma Coast failed to start:",s);const t=document.getElementById("loading-sub");t&&(t.textContent="WEBGL 2 IS REQUIRED TO DRIVE — TRY A CURRENT BROWSER",t.style.color="#ffb0a0");const e=document.querySelector(".loading-ring");e&&(e.style.display="none")});
