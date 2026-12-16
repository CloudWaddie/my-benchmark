(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const g0="181",nl=0,q0=1,il=2,sc=1,ol=2,Pn=3,Zn=0,De=1,$t=2,In=0,Ui=1,Y0=2,$0=3,Z0=4,sl=5,li=100,rl=101,al=102,cl=103,ll=104,fl=200,ul=201,dl=202,hl=203,yr=204,Er=205,pl=206,xl=207,ml=208,gl=209,_l=210,vl=211,bl=212,Ml=213,Sl=214,Tr=0,wr=1,Ar=2,Oi=3,Rr=4,Cr=5,Pr=6,Dr=7,_0=0,yl=1,El=2,Yn=0,Tl=1,wl=2,Al=3,Rl=4,Cl=5,Pl=6,Dl=7,rc=300,ki=301,Bi=302,Lr=303,Ir=304,Rs=306,zi=1e3,Dn=1001,Ur=1002,Je=1003,Ll=1004,zo=1005,ke=1006,Bs=1007,dn=1008,Nn=1009,ac=1010,cc=1011,Eo=1012,v0=1013,hi=1014,Mn=1015,qi=1016,b0=1017,M0=1018,To=1020,lc=35902,fc=35899,uc=1021,dc=1022,hn=1023,wo=1026,Ao=1027,Cs=1028,S0=1029,y0=1030,E0=1031,T0=1033,xs=33776,ms=33777,gs=33778,_s=33779,Nr=35840,Fr=35841,Or=35842,kr=35843,Br=36196,zr=37492,Vr=37496,Gr=37808,Hr=37809,Wr=37810,Xr=37811,jr=37812,qr=37813,Yr=37814,$r=37815,Zr=37816,Kr=37817,Jr=37818,Qr=37819,t0=37820,e0=37821,n0=36492,i0=36494,o0=36495,s0=36283,r0=36284,a0=36285,c0=36286,Il=3200,Ul=3201,w0=0,Nl=1,jn="",$e="srgb",Vi="srgb-linear",bs="linear",le="srgb",_i=7680,K0=519,Fl=512,Ol=513,kl=514,hc=515,Bl=516,zl=517,Vl=518,Gl=519,J0=35044,Hl=35048,Q0="300 es",Sn=2e3,Ms=2001;function pc(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ss(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wl(){const n=Ss("canvas");return n.style.display="block",n}const ta={};function ea(...n){const t="THREE."+n.shift();console.log(t,...n)}function qt(...n){const t="THREE."+n.shift();console.warn(t,...n)}function _e(...n){const t="THREE."+n.shift();console.error(t,...n)}function Ro(...n){const t=n.join(" ");t in ta||(ta[t]=!0,qt(...n))}function Xl(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}class Yi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Ce=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let na=1234567;const bo=Math.PI/180,Co=180/Math.PI;function $i(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ce[n&255]+Ce[n>>8&255]+Ce[n>>16&255]+Ce[n>>24&255]+"-"+Ce[t&255]+Ce[t>>8&255]+"-"+Ce[t>>16&15|64]+Ce[t>>24&255]+"-"+Ce[e&63|128]+Ce[e>>8&255]+"-"+Ce[e>>16&255]+Ce[e>>24&255]+Ce[i&255]+Ce[i>>8&255]+Ce[i>>16&255]+Ce[i>>24&255]).toLowerCase()}function ee(n,t,e){return Math.max(t,Math.min(e,n))}function A0(n,t){return(n%t+t)%t}function jl(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function ql(n,t,e){return n!==t?(e-n)/(t-n):0}function Mo(n,t,e){return(1-e)*n+e*t}function Yl(n,t,e,i){return Mo(n,t,1-Math.exp(-e*i))}function $l(n,t=1){return t-Math.abs(A0(n,t*2)-t)}function Zl(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Kl(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Jl(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Ql(n,t){return n+Math.random()*(t-n)}function t1(n){return n*(.5-Math.random())}function e1(n){n!==void 0&&(na=n);let t=na+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function n1(n){return n*bo}function i1(n){return n*Co}function o1(n){return(n&n-1)===0&&n!==0}function s1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function r1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function a1(n,t,e,i,s){const o=Math.cos,r=Math.sin,h=o(e/2),m=r(e/2),M=o((t+i)/2),S=r((t+i)/2),w=o((t-i)/2),R=r((t-i)/2),E=o((i-t)/2),L=r((i-t)/2);switch(s){case"XYX":n.set(h*S,m*w,m*R,h*M);break;case"YZY":n.set(m*R,h*S,m*w,h*M);break;case"ZXZ":n.set(m*w,m*R,h*S,h*M);break;case"XZX":n.set(h*S,m*L,m*E,h*M);break;case"YXY":n.set(m*E,h*S,m*L,h*M);break;case"ZYZ":n.set(m*L,m*E,h*S,h*M);break;default:qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ii(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Fe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const pn={DEG2RAD:bo,RAD2DEG:Co,generateUUID:$i,clamp:ee,euclideanModulo:A0,mapLinear:jl,inverseLerp:ql,lerp:Mo,damp:Yl,pingpong:$l,smoothstep:Zl,smootherstep:Kl,randInt:Jl,randFloat:Ql,randFloatSpread:t1,seededRandom:e1,degToRad:n1,radToDeg:i1,isPowerOfTwo:o1,ceilPowerOfTwo:s1,floorPowerOfTwo:r1,setQuaternionFromProperEuler:a1,normalize:Fe,denormalize:Ii};class Jt{constructor(t=0,e=0){Jt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zi{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,h){let m=i[s+0],M=i[s+1],S=i[s+2],w=i[s+3],R=o[r+0],E=o[r+1],L=o[r+2],O=o[r+3];if(h<=0){t[e+0]=m,t[e+1]=M,t[e+2]=S,t[e+3]=w;return}if(h>=1){t[e+0]=R,t[e+1]=E,t[e+2]=L,t[e+3]=O;return}if(w!==O||m!==R||M!==E||S!==L){let P=m*R+M*E+S*L+w*O;P<0&&(R=-R,E=-E,L=-L,O=-O,P=-P);let I=1-h;if(P<.9995){const G=Math.acos(P),Y=Math.sin(G);I=Math.sin(I*G)/Y,h=Math.sin(h*G)/Y,m=m*I+R*h,M=M*I+E*h,S=S*I+L*h,w=w*I+O*h}else{m=m*I+R*h,M=M*I+E*h,S=S*I+L*h,w=w*I+O*h;const G=1/Math.sqrt(m*m+M*M+S*S+w*w);m*=G,M*=G,S*=G,w*=G}}t[e]=m,t[e+1]=M,t[e+2]=S,t[e+3]=w}static multiplyQuaternionsFlat(t,e,i,s,o,r){const h=i[s],m=i[s+1],M=i[s+2],S=i[s+3],w=o[r],R=o[r+1],E=o[r+2],L=o[r+3];return t[e]=h*L+S*w+m*E-M*R,t[e+1]=m*L+S*R+M*w-h*E,t[e+2]=M*L+S*E+h*R-m*w,t[e+3]=S*L-h*w-m*R-M*E,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,r=t._order,h=Math.cos,m=Math.sin,M=h(i/2),S=h(s/2),w=h(o/2),R=m(i/2),E=m(s/2),L=m(o/2);switch(r){case"XYZ":this._x=R*S*w+M*E*L,this._y=M*E*w-R*S*L,this._z=M*S*L+R*E*w,this._w=M*S*w-R*E*L;break;case"YXZ":this._x=R*S*w+M*E*L,this._y=M*E*w-R*S*L,this._z=M*S*L-R*E*w,this._w=M*S*w+R*E*L;break;case"ZXY":this._x=R*S*w-M*E*L,this._y=M*E*w+R*S*L,this._z=M*S*L+R*E*w,this._w=M*S*w-R*E*L;break;case"ZYX":this._x=R*S*w-M*E*L,this._y=M*E*w+R*S*L,this._z=M*S*L-R*E*w,this._w=M*S*w+R*E*L;break;case"YZX":this._x=R*S*w+M*E*L,this._y=M*E*w+R*S*L,this._z=M*S*L-R*E*w,this._w=M*S*w-R*E*L;break;case"XZY":this._x=R*S*w-M*E*L,this._y=M*E*w-R*S*L,this._z=M*S*L+R*E*w,this._w=M*S*w+R*E*L;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],h=e[5],m=e[9],M=e[2],S=e[6],w=e[10],R=i+h+w;if(R>0){const E=.5/Math.sqrt(R+1);this._w=.25/E,this._x=(S-m)*E,this._y=(o-M)*E,this._z=(r-s)*E}else if(i>h&&i>w){const E=2*Math.sqrt(1+i-h-w);this._w=(S-m)/E,this._x=.25*E,this._y=(s+r)/E,this._z=(o+M)/E}else if(h>w){const E=2*Math.sqrt(1+h-i-w);this._w=(o-M)/E,this._x=(s+r)/E,this._y=.25*E,this._z=(m+S)/E}else{const E=2*Math.sqrt(1+w-i-h);this._w=(r-s)/E,this._x=(o+M)/E,this._y=(m+S)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,r=t._w,h=e._x,m=e._y,M=e._z,S=e._w;return this._x=i*S+r*h+s*M-o*m,this._y=s*S+r*m+o*h-i*M,this._z=o*S+r*M+i*m-s*h,this._w=r*S-i*h-s*m-o*M,this._onChangeCallback(),this}slerp(t,e){if(e<=0)return this;if(e>=1)return this.copy(t);let i=t._x,s=t._y,o=t._z,r=t._w,h=this.dot(t);h<0&&(i=-i,s=-s,o=-o,r=-r,h=-h);let m=1-e;if(h<.9995){const M=Math.acos(h),S=Math.sin(M);m=Math.sin(m*M)/S,e=Math.sin(e*M)/S,this._x=this._x*m+i*e,this._y=this._y*m+s*e,this._z=this._z*m+o*e,this._w=this._w*m+r*e,this._onChangeCallback()}else this._x=this._x*m+i*e,this._y=this._y*m+s*e,this._z=this._z*m+o*e,this._w=this._w*m+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ht{constructor(t=0,e=0,i=0){ht.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ia.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ia.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,h=t.z,m=t.w,M=2*(r*s-h*i),S=2*(h*e-o*s),w=2*(o*i-r*e);return this.x=e+m*M+r*w-h*S,this.y=i+m*S+h*M-o*w,this.z=s+m*w+o*S-r*M,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,r=e.x,h=e.y,m=e.z;return this.x=s*m-o*h,this.y=o*r-i*m,this.z=i*h-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return zs.copy(this).projectOnVector(t),this.sub(zs)}reflect(t){return this.sub(zs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const zs=new ht,ia=new Zi;class Zt{constructor(t,e,i,s,o,r,h,m,M){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,h,m,M)}set(t,e,i,s,o,r,h,m,M){const S=this.elements;return S[0]=t,S[1]=s,S[2]=h,S[3]=e,S[4]=o,S[5]=m,S[6]=i,S[7]=r,S[8]=M,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],h=i[3],m=i[6],M=i[1],S=i[4],w=i[7],R=i[2],E=i[5],L=i[8],O=s[0],P=s[3],I=s[6],G=s[1],Y=s[4],$=s[7],ot=s[2],K=s[5],X=s[8];return o[0]=r*O+h*G+m*ot,o[3]=r*P+h*Y+m*K,o[6]=r*I+h*$+m*X,o[1]=M*O+S*G+w*ot,o[4]=M*P+S*Y+w*K,o[7]=M*I+S*$+w*X,o[2]=R*O+E*G+L*ot,o[5]=R*P+E*Y+L*K,o[8]=R*I+E*$+L*X,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],h=t[5],m=t[6],M=t[7],S=t[8];return e*r*S-e*h*M-i*o*S+i*h*m+s*o*M-s*r*m}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],h=t[5],m=t[6],M=t[7],S=t[8],w=S*r-h*M,R=h*m-S*o,E=M*o-r*m,L=e*w+i*R+s*E;if(L===0)return this.set(0,0,0,0,0,0,0,0,0);const O=1/L;return t[0]=w*O,t[1]=(s*M-S*i)*O,t[2]=(h*i-s*r)*O,t[3]=R*O,t[4]=(S*e-s*m)*O,t[5]=(s*o-h*e)*O,t[6]=E*O,t[7]=(i*m-M*e)*O,t[8]=(r*e-i*o)*O,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,h){const m=Math.cos(o),M=Math.sin(o);return this.set(i*m,i*M,-i*(m*r+M*h)+r+t,-s*M,s*m,-s*(-M*r+m*h)+h+e,0,0,1),this}scale(t,e){return this.premultiply(Vs.makeScale(t,e)),this}rotate(t){return this.premultiply(Vs.makeRotation(-t)),this}translate(t,e){return this.premultiply(Vs.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Vs=new Zt,oa=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sa=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function c1(){const n={enabled:!0,workingColorSpace:Vi,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===le&&(s.r=Un(s.r),s.g=Un(s.g),s.b=Un(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===le&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jn?bs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return Ro("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return Ro("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Vi]:{primaries:t,whitePoint:i,transfer:bs,toXYZ:oa,fromXYZ:sa,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:i,transfer:le,toXYZ:oa,fromXYZ:sa,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),n}const ie=c1();function Un(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ni(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let vi;class l1{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{vi===void 0&&(vi=Ss("canvas")),vi.width=t.width,vi.height=t.height;const s=vi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=vi}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ss("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Un(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Un(e[i]/255)*255):e[i]=Un(e[i]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let f1=0;class R0{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:f1++}),this.uuid=$i(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,h=s.length;r<h;r++)s[r].isDataTexture?o.push(Gs(s[r].image)):o.push(Gs(s[r]))}else o=Gs(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function Gs(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?l1.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}let u1=0;const Hs=new ht;class Be extends Yi{constructor(t=Be.DEFAULT_IMAGE,e=Be.DEFAULT_MAPPING,i=Dn,s=Dn,o=ke,r=dn,h=hn,m=Nn,M=Be.DEFAULT_ANISOTROPY,S=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:u1++}),this.uuid=$i(),this.name="",this.source=new R0(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=M,this.format=h,this.internalFormat=null,this.type=m,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=S,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Hs).x}get height(){return this.source.getSize(Hs).y}get depth(){return this.source.getSize(Hs).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zi:t.x=t.x-Math.floor(t.x);break;case Dn:t.x=t.x<0?0:1;break;case Ur:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zi:t.y=t.y-Math.floor(t.y);break;case Dn:t.y=t.y<0?0:1;break;case Ur:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=rc;Be.DEFAULT_ANISOTROPY=1;class ve{constructor(t=0,e=0,i=0,s=1){ve.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const m=t.elements,M=m[0],S=m[4],w=m[8],R=m[1],E=m[5],L=m[9],O=m[2],P=m[6],I=m[10];if(Math.abs(S-R)<.01&&Math.abs(w-O)<.01&&Math.abs(L-P)<.01){if(Math.abs(S+R)<.1&&Math.abs(w+O)<.1&&Math.abs(L+P)<.1&&Math.abs(M+E+I-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const Y=(M+1)/2,$=(E+1)/2,ot=(I+1)/2,K=(S+R)/4,X=(w+O)/4,Q=(L+P)/4;return Y>$&&Y>ot?Y<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(Y),s=K/i,o=X/i):$>ot?$<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt($),i=K/s,o=Q/s):ot<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(ot),i=X/o,s=Q/o),this.set(i,s,o,e),this}let G=Math.sqrt((P-L)*(P-L)+(w-O)*(w-O)+(R-S)*(R-S));return Math.abs(G)<.001&&(G=1),this.x=(P-L)/G,this.y=(w-O)/G,this.z=(R-S)/G,this.w=Math.acos((M+E+I-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class d1 extends Yi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);const s={width:t,height:e,depth:i.depth},o=new Be(s);this.textures=[];const r=i.count;for(let h=0;h<r;h++)this.textures[h]=o.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new R0(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fn extends d1{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class xc extends Be{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class h1 extends Be{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kn{constructor(t=new ht(1/0,1/0,1/0),e=new ht(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,h=o.count;r<h;r++)t.isMesh===!0?t.getVertexPosition(r,cn):cn.fromBufferAttribute(o,r),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vo.copy(i.boundingBox)),Vo.applyMatrix4(t.matrixWorld),this.union(Vo)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(io),Go.subVectors(this.max,io),bi.subVectors(t.a,io),Mi.subVectors(t.b,io),Si.subVectors(t.c,io),On.subVectors(Mi,bi),kn.subVectors(Si,Mi),ei.subVectors(bi,Si);let e=[0,-On.z,On.y,0,-kn.z,kn.y,0,-ei.z,ei.y,On.z,0,-On.x,kn.z,0,-kn.x,ei.z,0,-ei.x,-On.y,On.x,0,-kn.y,kn.x,0,-ei.y,ei.x,0];return!Ws(e,bi,Mi,Si,Go)||(e=[1,0,0,0,1,0,0,0,1],!Ws(e,bi,Mi,Si,Go))?!1:(Ho.crossVectors(On,kn),e=[Ho.x,Ho.y,Ho.z],Ws(e,bi,Mi,Si,Go))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const En=[new ht,new ht,new ht,new ht,new ht,new ht,new ht,new ht],cn=new ht,Vo=new Kn,bi=new ht,Mi=new ht,Si=new ht,On=new ht,kn=new ht,ei=new ht,io=new ht,Go=new ht,Ho=new ht,ni=new ht;function Ws(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){ni.fromArray(n,o);const h=s.x*Math.abs(ni.x)+s.y*Math.abs(ni.y)+s.z*Math.abs(ni.z),m=t.dot(ni),M=e.dot(ni),S=i.dot(ni);if(Math.max(-Math.max(m,M,S),Math.min(m,M,S))>h)return!1}return!0}const p1=new Kn,oo=new ht,Xs=new ht;class Ki{constructor(t=new ht,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):p1.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;oo.subVectors(t,this.center);const e=oo.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(oo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xs.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(oo.copy(t.center).add(Xs)),this.expandByPoint(oo.copy(t.center).sub(Xs))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Tn=new ht,js=new ht,Wo=new ht,Bn=new ht,qs=new ht,Xo=new ht,Ys=new ht;class mc{constructor(t=new ht,e=new ht(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Tn.copy(this.origin).addScaledVector(this.direction,e),Tn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){js.copy(t).add(e).multiplyScalar(.5),Wo.copy(e).sub(t).normalize(),Bn.copy(this.origin).sub(js);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Wo),h=Bn.dot(this.direction),m=-Bn.dot(Wo),M=Bn.lengthSq(),S=Math.abs(1-r*r);let w,R,E,L;if(S>0)if(w=r*m-h,R=r*h-m,L=o*S,w>=0)if(R>=-L)if(R<=L){const O=1/S;w*=O,R*=O,E=w*(w+r*R+2*h)+R*(r*w+R+2*m)+M}else R=o,w=Math.max(0,-(r*R+h)),E=-w*w+R*(R+2*m)+M;else R=-o,w=Math.max(0,-(r*R+h)),E=-w*w+R*(R+2*m)+M;else R<=-L?(w=Math.max(0,-(-r*o+h)),R=w>0?-o:Math.min(Math.max(-o,-m),o),E=-w*w+R*(R+2*m)+M):R<=L?(w=0,R=Math.min(Math.max(-o,-m),o),E=R*(R+2*m)+M):(w=Math.max(0,-(r*o+h)),R=w>0?o:Math.min(Math.max(-o,-m),o),E=-w*w+R*(R+2*m)+M);else R=r>0?-o:o,w=Math.max(0,-(r*R+h)),E=-w*w+R*(R+2*m)+M;return i&&i.copy(this.origin).addScaledVector(this.direction,w),s&&s.copy(js).addScaledVector(Wo,R),E}intersectSphere(t,e){Tn.subVectors(t.center,this.origin);const i=Tn.dot(this.direction),s=Tn.dot(Tn)-i*i,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),h=i-r,m=i+r;return m<0?null:h<0?this.at(m,e):this.at(h,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,h,m;const M=1/this.direction.x,S=1/this.direction.y,w=1/this.direction.z,R=this.origin;return M>=0?(i=(t.min.x-R.x)*M,s=(t.max.x-R.x)*M):(i=(t.max.x-R.x)*M,s=(t.min.x-R.x)*M),S>=0?(o=(t.min.y-R.y)*S,r=(t.max.y-R.y)*S):(o=(t.max.y-R.y)*S,r=(t.min.y-R.y)*S),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),w>=0?(h=(t.min.z-R.z)*w,m=(t.max.z-R.z)*w):(h=(t.max.z-R.z)*w,m=(t.min.z-R.z)*w),i>m||h>s)||((h>i||i!==i)&&(i=h),(m<s||s!==s)&&(s=m),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Tn)!==null}intersectTriangle(t,e,i,s,o){qs.subVectors(e,t),Xo.subVectors(i,t),Ys.crossVectors(qs,Xo);let r=this.direction.dot(Ys),h;if(r>0){if(s)return null;h=1}else if(r<0)h=-1,r=-r;else return null;Bn.subVectors(this.origin,t);const m=h*this.direction.dot(Xo.crossVectors(Bn,Xo));if(m<0)return null;const M=h*this.direction.dot(qs.cross(Bn));if(M<0||m+M>r)return null;const S=-h*Bn.dot(Ys);return S<0?null:this.at(S/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class oe{constructor(t,e,i,s,o,r,h,m,M,S,w,R,E,L,O,P){oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,h,m,M,S,w,R,E,L,O,P)}set(t,e,i,s,o,r,h,m,M,S,w,R,E,L,O,P){const I=this.elements;return I[0]=t,I[4]=e,I[8]=i,I[12]=s,I[1]=o,I[5]=r,I[9]=h,I[13]=m,I[2]=M,I[6]=S,I[10]=w,I[14]=R,I[3]=E,I[7]=L,I[11]=O,I[15]=P,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/yi.setFromMatrixColumn(t,0).length(),o=1/yi.setFromMatrixColumn(t,1).length(),r=1/yi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),h=Math.sin(i),m=Math.cos(s),M=Math.sin(s),S=Math.cos(o),w=Math.sin(o);if(t.order==="XYZ"){const R=r*S,E=r*w,L=h*S,O=h*w;e[0]=m*S,e[4]=-m*w,e[8]=M,e[1]=E+L*M,e[5]=R-O*M,e[9]=-h*m,e[2]=O-R*M,e[6]=L+E*M,e[10]=r*m}else if(t.order==="YXZ"){const R=m*S,E=m*w,L=M*S,O=M*w;e[0]=R+O*h,e[4]=L*h-E,e[8]=r*M,e[1]=r*w,e[5]=r*S,e[9]=-h,e[2]=E*h-L,e[6]=O+R*h,e[10]=r*m}else if(t.order==="ZXY"){const R=m*S,E=m*w,L=M*S,O=M*w;e[0]=R-O*h,e[4]=-r*w,e[8]=L+E*h,e[1]=E+L*h,e[5]=r*S,e[9]=O-R*h,e[2]=-r*M,e[6]=h,e[10]=r*m}else if(t.order==="ZYX"){const R=r*S,E=r*w,L=h*S,O=h*w;e[0]=m*S,e[4]=L*M-E,e[8]=R*M+O,e[1]=m*w,e[5]=O*M+R,e[9]=E*M-L,e[2]=-M,e[6]=h*m,e[10]=r*m}else if(t.order==="YZX"){const R=r*m,E=r*M,L=h*m,O=h*M;e[0]=m*S,e[4]=O-R*w,e[8]=L*w+E,e[1]=w,e[5]=r*S,e[9]=-h*S,e[2]=-M*S,e[6]=E*w+L,e[10]=R-O*w}else if(t.order==="XZY"){const R=r*m,E=r*M,L=h*m,O=h*M;e[0]=m*S,e[4]=-w,e[8]=M*S,e[1]=R*w+O,e[5]=r*S,e[9]=E*w-L,e[2]=L*w-E,e[6]=h*S,e[10]=O*w+R}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(x1,t,m1)}lookAt(t,e,i){const s=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),zn.crossVectors(i,qe),zn.lengthSq()===0&&(Math.abs(i.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),zn.crossVectors(i,qe)),zn.normalize(),jo.crossVectors(qe,zn),s[0]=zn.x,s[4]=jo.x,s[8]=qe.x,s[1]=zn.y,s[5]=jo.y,s[9]=qe.y,s[2]=zn.z,s[6]=jo.z,s[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],h=i[4],m=i[8],M=i[12],S=i[1],w=i[5],R=i[9],E=i[13],L=i[2],O=i[6],P=i[10],I=i[14],G=i[3],Y=i[7],$=i[11],ot=i[15],K=s[0],X=s[4],Q=s[8],V=s[12],U=s[1],j=s[5],it=s[9],tt=s[13],J=s[2],B=s[6],F=s[10],N=s[14],W=s[3],z=s[7],T=s[11],A=s[15];return o[0]=r*K+h*U+m*J+M*W,o[4]=r*X+h*j+m*B+M*z,o[8]=r*Q+h*it+m*F+M*T,o[12]=r*V+h*tt+m*N+M*A,o[1]=S*K+w*U+R*J+E*W,o[5]=S*X+w*j+R*B+E*z,o[9]=S*Q+w*it+R*F+E*T,o[13]=S*V+w*tt+R*N+E*A,o[2]=L*K+O*U+P*J+I*W,o[6]=L*X+O*j+P*B+I*z,o[10]=L*Q+O*it+P*F+I*T,o[14]=L*V+O*tt+P*N+I*A,o[3]=G*K+Y*U+$*J+ot*W,o[7]=G*X+Y*j+$*B+ot*z,o[11]=G*Q+Y*it+$*F+ot*T,o[15]=G*V+Y*tt+$*N+ot*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],h=t[5],m=t[9],M=t[13],S=t[2],w=t[6],R=t[10],E=t[14],L=t[3],O=t[7],P=t[11],I=t[15];return L*(+o*m*w-s*M*w-o*h*R+i*M*R+s*h*E-i*m*E)+O*(+e*m*E-e*M*R+o*r*R-s*r*E+s*M*S-o*m*S)+P*(+e*M*w-e*h*E-o*r*w+i*r*E+o*h*S-i*M*S)+I*(-s*h*S-e*m*w+e*h*R+s*r*w-i*r*R+i*m*S)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],h=t[5],m=t[6],M=t[7],S=t[8],w=t[9],R=t[10],E=t[11],L=t[12],O=t[13],P=t[14],I=t[15],G=w*P*M-O*R*M+O*m*E-h*P*E-w*m*I+h*R*I,Y=L*R*M-S*P*M-L*m*E+r*P*E+S*m*I-r*R*I,$=S*O*M-L*w*M+L*h*E-r*O*E-S*h*I+r*w*I,ot=L*w*m-S*O*m-L*h*R+r*O*R+S*h*P-r*w*P,K=e*G+i*Y+s*$+o*ot;if(K===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const X=1/K;return t[0]=G*X,t[1]=(O*R*o-w*P*o-O*s*E+i*P*E+w*s*I-i*R*I)*X,t[2]=(h*P*o-O*m*o+O*s*M-i*P*M-h*s*I+i*m*I)*X,t[3]=(w*m*o-h*R*o-w*s*M+i*R*M+h*s*E-i*m*E)*X,t[4]=Y*X,t[5]=(S*P*o-L*R*o+L*s*E-e*P*E-S*s*I+e*R*I)*X,t[6]=(L*m*o-r*P*o-L*s*M+e*P*M+r*s*I-e*m*I)*X,t[7]=(r*R*o-S*m*o+S*s*M-e*R*M-r*s*E+e*m*E)*X,t[8]=$*X,t[9]=(L*w*o-S*O*o-L*i*E+e*O*E+S*i*I-e*w*I)*X,t[10]=(r*O*o-L*h*o+L*i*M-e*O*M-r*i*I+e*h*I)*X,t[11]=(S*h*o-r*w*o-S*i*M+e*w*M+r*i*E-e*h*E)*X,t[12]=ot*X,t[13]=(S*O*s-L*w*s+L*i*R-e*O*R-S*i*P+e*w*P)*X,t[14]=(L*h*s-r*O*s-L*i*m+e*O*m+r*i*P-e*h*P)*X,t[15]=(r*w*s-S*h*s+S*i*m-e*w*m-r*i*R+e*h*R)*X,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,h=t.y,m=t.z,M=o*r,S=o*h;return this.set(M*r+i,M*h-s*m,M*m+s*h,0,M*h+s*m,S*h+i,S*m-s*r,0,M*m-s*h,S*m+s*r,o*m*m+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,r=e._y,h=e._z,m=e._w,M=o+o,S=r+r,w=h+h,R=o*M,E=o*S,L=o*w,O=r*S,P=r*w,I=h*w,G=m*M,Y=m*S,$=m*w,ot=i.x,K=i.y,X=i.z;return s[0]=(1-(O+I))*ot,s[1]=(E+$)*ot,s[2]=(L-Y)*ot,s[3]=0,s[4]=(E-$)*K,s[5]=(1-(R+I))*K,s[6]=(P+G)*K,s[7]=0,s[8]=(L+Y)*X,s[9]=(P-G)*X,s[10]=(1-(R+O))*X,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let o=yi.set(s[0],s[1],s[2]).length();const r=yi.set(s[4],s[5],s[6]).length(),h=yi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],ln.copy(this);const M=1/o,S=1/r,w=1/h;return ln.elements[0]*=M,ln.elements[1]*=M,ln.elements[2]*=M,ln.elements[4]*=S,ln.elements[5]*=S,ln.elements[6]*=S,ln.elements[8]*=w,ln.elements[9]*=w,ln.elements[10]*=w,e.setFromRotationMatrix(ln),i.x=o,i.y=r,i.z=h,this}makePerspective(t,e,i,s,o,r,h=Sn,m=!1){const M=this.elements,S=2*o/(e-t),w=2*o/(i-s),R=(e+t)/(e-t),E=(i+s)/(i-s);let L,O;if(m)L=o/(r-o),O=r*o/(r-o);else if(h===Sn)L=-(r+o)/(r-o),O=-2*r*o/(r-o);else if(h===Ms)L=-r/(r-o),O=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return M[0]=S,M[4]=0,M[8]=R,M[12]=0,M[1]=0,M[5]=w,M[9]=E,M[13]=0,M[2]=0,M[6]=0,M[10]=L,M[14]=O,M[3]=0,M[7]=0,M[11]=-1,M[15]=0,this}makeOrthographic(t,e,i,s,o,r,h=Sn,m=!1){const M=this.elements,S=2/(e-t),w=2/(i-s),R=-(e+t)/(e-t),E=-(i+s)/(i-s);let L,O;if(m)L=1/(r-o),O=r/(r-o);else if(h===Sn)L=-2/(r-o),O=-(r+o)/(r-o);else if(h===Ms)L=-1/(r-o),O=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return M[0]=S,M[4]=0,M[8]=0,M[12]=R,M[1]=0,M[5]=w,M[9]=0,M[13]=E,M[2]=0,M[6]=0,M[10]=L,M[14]=O,M[3]=0,M[7]=0,M[11]=0,M[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const yi=new ht,ln=new oe,x1=new ht(0,0,0),m1=new ht(1,1,1),zn=new ht,jo=new ht,qe=new ht,ra=new oe,aa=new Zi;class We{constructor(t=0,e=0,i=0,s=We.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],r=s[4],h=s[8],m=s[1],M=s[5],S=s[9],w=s[2],R=s[6],E=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-S,E),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(R,M),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(h,E),this._z=Math.atan2(m,M)):(this._y=Math.atan2(-w,o),this._z=0);break;case"ZXY":this._x=Math.asin(ee(R,-1,1)),Math.abs(R)<.9999999?(this._y=Math.atan2(-w,E),this._z=Math.atan2(-r,M)):(this._y=0,this._z=Math.atan2(m,o));break;case"ZYX":this._y=Math.asin(-ee(w,-1,1)),Math.abs(w)<.9999999?(this._x=Math.atan2(R,E),this._z=Math.atan2(m,o)):(this._x=0,this._z=Math.atan2(-r,M));break;case"YZX":this._z=Math.asin(ee(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-S,M),this._y=Math.atan2(-w,o)):(this._x=0,this._y=Math.atan2(h,E));break;case"XZY":this._z=Math.asin(-ee(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(R,M),this._y=Math.atan2(h,o)):(this._x=Math.atan2(-S,E),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ra.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ra,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return aa.setFromEuler(this),this.setFromQuaternion(aa,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}We.DEFAULT_ORDER="XYZ";class gc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let g1=0;const ca=new ht,Ei=new Zi,wn=new oe,qo=new ht,so=new ht,_1=new ht,v1=new Zi,la=new ht(1,0,0),fa=new ht(0,1,0),ua=new ht(0,0,1),da={type:"added"},b1={type:"removed"},Ti={type:"childadded",child:null},$s={type:"childremoved",child:null};class Le extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:g1++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Le.DEFAULT_UP.clone();const t=new ht,e=new We,i=new Zi,s=new ht(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Zt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=Le.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.premultiply(Ei),this}rotateX(t){return this.rotateOnAxis(la,t)}rotateY(t){return this.rotateOnAxis(fa,t)}rotateZ(t){return this.rotateOnAxis(ua,t)}translateOnAxis(t,e){return ca.copy(t).applyQuaternion(this.quaternion),this.position.add(ca.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(la,t)}translateY(t){return this.translateOnAxis(fa,t)}translateZ(t){return this.translateOnAxis(ua,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?qo.copy(t):qo.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),so.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(so,qo,this.up):wn.lookAt(qo,so,this.up),this.quaternion.setFromRotationMatrix(wn),s&&(wn.extractRotation(s.matrixWorld),Ei.setFromRotationMatrix(wn),this.quaternion.premultiply(Ei.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(_e("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(da),Ti.child=t,this.dispatchEvent(Ti),Ti.child=null):_e("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(b1),$s.child=t,this.dispatchEvent($s),$s.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(da),Ti.child=t,this.dispatchEvent(Ti),Ti.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,t,_1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,v1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(h=>({...h})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(t)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const m=h.shapes;if(Array.isArray(m))for(let M=0,S=m.length;M<S;M++){const w=m[M];o(t.shapes,w)}else o(t.shapes,m)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let m=0,M=this.material.length;m<M;m++)h.push(o(t.materials,this.material[m]));s.material=h}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let h=0;h<this.children.length;h++)s.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let h=0;h<this.animations.length;h++){const m=this.animations[h];s.animations.push(o(t.animations,m))}}if(e){const h=r(t.geometries),m=r(t.materials),M=r(t.textures),S=r(t.images),w=r(t.shapes),R=r(t.skeletons),E=r(t.animations),L=r(t.nodes);h.length>0&&(i.geometries=h),m.length>0&&(i.materials=m),M.length>0&&(i.textures=M),S.length>0&&(i.images=S),w.length>0&&(i.shapes=w),R.length>0&&(i.skeletons=R),E.length>0&&(i.animations=E),L.length>0&&(i.nodes=L)}return i.object=s,i;function r(h){const m=[];for(const M in h){const S=h[M];delete S.metadata,m.push(S)}return m}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Le.DEFAULT_UP=new ht(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fn=new ht,An=new ht,Zs=new ht,Rn=new ht,wi=new ht,Ai=new ht,ha=new ht,Ks=new ht,Js=new ht,Qs=new ht,tr=new ve,er=new ve,nr=new ve;class un{constructor(t=new ht,e=new ht,i=new ht){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),fn.subVectors(t,e),s.cross(fn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){fn.subVectors(s,e),An.subVectors(i,e),Zs.subVectors(t,e);const r=fn.dot(fn),h=fn.dot(An),m=fn.dot(Zs),M=An.dot(An),S=An.dot(Zs),w=r*M-h*h;if(w===0)return o.set(0,0,0),null;const R=1/w,E=(M*m-h*S)*R,L=(r*S-h*m)*R;return o.set(1-E-L,L,E)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(t,e,i,s,o,r,h,m){return this.getBarycoord(t,e,i,s,Rn)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(o,Rn.x),m.addScaledVector(r,Rn.y),m.addScaledVector(h,Rn.z),m)}static getInterpolatedAttribute(t,e,i,s,o,r){return tr.setScalar(0),er.setScalar(0),nr.setScalar(0),tr.fromBufferAttribute(t,e),er.fromBufferAttribute(t,i),nr.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(tr,o.x),r.addScaledVector(er,o.y),r.addScaledVector(nr,o.z),r}static isFrontFacing(t,e,i,s){return fn.subVectors(i,e),An.subVectors(t,e),fn.cross(An).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fn.subVectors(this.c,this.b),An.subVectors(this.a,this.b),fn.cross(An).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return un.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let r,h;wi.subVectors(s,i),Ai.subVectors(o,i),Ks.subVectors(t,i);const m=wi.dot(Ks),M=Ai.dot(Ks);if(m<=0&&M<=0)return e.copy(i);Js.subVectors(t,s);const S=wi.dot(Js),w=Ai.dot(Js);if(S>=0&&w<=S)return e.copy(s);const R=m*w-S*M;if(R<=0&&m>=0&&S<=0)return r=m/(m-S),e.copy(i).addScaledVector(wi,r);Qs.subVectors(t,o);const E=wi.dot(Qs),L=Ai.dot(Qs);if(L>=0&&E<=L)return e.copy(o);const O=E*M-m*L;if(O<=0&&M>=0&&L<=0)return h=M/(M-L),e.copy(i).addScaledVector(Ai,h);const P=S*L-E*w;if(P<=0&&w-S>=0&&E-L>=0)return ha.subVectors(o,s),h=(w-S)/(w-S+(E-L)),e.copy(s).addScaledVector(ha,h);const I=1/(P+O+R);return r=O*I,h=R*I,e.copy(i).addScaledVector(wi,r).addScaledVector(Ai,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const _c={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function ir(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Tt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ie.workingColorSpace){if(t=A0(t,1),e=ee(e,0,1),i=ee(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=ir(r,o,t+1/3),this.g=ir(r,o,t),this.b=ir(r,o,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=$e){function i(o){o!==void 0&&parseFloat(o)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],h=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){const i=_c[t.toLowerCase()];return i!==void 0?this.setHex(i,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Un(t.r),this.g=Un(t.g),this.b=Un(t.b),this}copyLinearToSRGB(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return ie.workingToColorSpace(Pe.copy(this),t),Math.round(ee(Pe.r*255,0,255))*65536+Math.round(ee(Pe.g*255,0,255))*256+Math.round(ee(Pe.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(Pe.copy(this),e);const i=Pe.r,s=Pe.g,o=Pe.b,r=Math.max(i,s,o),h=Math.min(i,s,o);let m,M;const S=(h+r)/2;if(h===r)m=0,M=0;else{const w=r-h;switch(M=S<=.5?w/(r+h):w/(2-r-h),r){case i:m=(s-o)/w+(s<o?6:0);break;case s:m=(o-i)/w+2;break;case o:m=(i-s)/w+4;break}m/=6}return t.h=m,t.s=M,t.l=S,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(Pe.copy(this),e),t.r=Pe.r,t.g=Pe.g,t.b=Pe.b,t}getStyle(t=$e){ie.workingToColorSpace(Pe.copy(this),t);const e=Pe.r,i=Pe.g,s=Pe.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Vn),this.setHSL(Vn.h+t,Vn.s+e,Vn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Vn),t.getHSL(Yo);const i=Mo(Vn.h,Yo.h,e),s=Mo(Vn.s,Yo.s,e),o=Mo(Vn.l,Yo.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pe=new Tt;Tt.NAMES=_c;let M1=0;class mi extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:M1++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=Ui,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yr,this.blendDst=Er,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=Oi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=K0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_i,this.stencilZFail=_i,this.stencilZPass=_i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ui&&(i.blending=this.blending),this.side!==Zn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==yr&&(i.blendSrc=this.blendSrc),this.blendDst!==Er&&(i.blendDst=this.blendDst),this.blendEquation!==li&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Oi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==K0&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_i&&(i.stencilFail=this.stencilFail),this.stencilZFail!==_i&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==_i&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const h in o){const m=o[h];delete m.metadata,r.push(m)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ps extends mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new We,this.combine=_0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const be=new ht,$o=new Jt;let S1=0;class He{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:S1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=J0,this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)$o.fromBufferAttribute(this,e),$o.applyMatrix3(t),this.setXY(e,$o.x,$o.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ii(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Fe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ii(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ii(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ii(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ii(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),i=Fe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),i=Fe(i,this.array),s=Fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),i=Fe(i,this.array),s=Fe(s,this.array),o=Fe(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==J0&&(t.usage=this.usage),t}}class vc extends He{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class bc extends He{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class At extends He{constructor(t,e,i){super(new Float32Array(t),e,i)}}let y1=0;const tn=new oe,or=new Le,Ri=new ht,Ye=new Kn,ro=new Kn,we=new ht;class Xt extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pc(t)?bc:vc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new Zt().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,i){return tn.makeTranslation(t,e,i),this.applyMatrix4(tn),this}scale(t,e,i){return tn.makeScale(t,e,i),this.applyMatrix4(tn),this}lookAt(t){return or.lookAt(t),or.updateMatrix(),this.applyMatrix4(or.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ri).negate(),this.translate(Ri.x,Ri.y,Ri.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new At(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ht(-1/0,-1/0,-1/0),new ht(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];Ye.setFromBufferAttribute(o),this.morphTargetsRelative?(we.addVectors(this.boundingBox.min,Ye.min),this.boundingBox.expandByPoint(we),we.addVectors(this.boundingBox.max,Ye.max),this.boundingBox.expandByPoint(we)):(this.boundingBox.expandByPoint(Ye.min),this.boundingBox.expandByPoint(Ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ht,1/0);return}if(t){const i=this.boundingSphere.center;if(Ye.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const h=e[o];ro.setFromBufferAttribute(h),this.morphTargetsRelative?(we.addVectors(Ye.min,ro.min),Ye.expandByPoint(we),we.addVectors(Ye.max,ro.max),Ye.expandByPoint(we)):(Ye.expandByPoint(ro.min),Ye.expandByPoint(ro.max))}Ye.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)we.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(we));if(e)for(let o=0,r=e.length;o<r;o++){const h=e[o],m=this.morphTargetsRelative;for(let M=0,S=h.count;M<S;M++)we.fromBufferAttribute(h,M),m&&(Ri.fromBufferAttribute(t,M),we.add(Ri)),s=Math.max(s,i.distanceToSquared(we))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&_e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){_e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),h=[],m=[];for(let Q=0;Q<i.count;Q++)h[Q]=new ht,m[Q]=new ht;const M=new ht,S=new ht,w=new ht,R=new Jt,E=new Jt,L=new Jt,O=new ht,P=new ht;function I(Q,V,U){M.fromBufferAttribute(i,Q),S.fromBufferAttribute(i,V),w.fromBufferAttribute(i,U),R.fromBufferAttribute(o,Q),E.fromBufferAttribute(o,V),L.fromBufferAttribute(o,U),S.sub(M),w.sub(M),E.sub(R),L.sub(R);const j=1/(E.x*L.y-L.x*E.y);isFinite(j)&&(O.copy(S).multiplyScalar(L.y).addScaledVector(w,-E.y).multiplyScalar(j),P.copy(w).multiplyScalar(E.x).addScaledVector(S,-L.x).multiplyScalar(j),h[Q].add(O),h[V].add(O),h[U].add(O),m[Q].add(P),m[V].add(P),m[U].add(P))}let G=this.groups;G.length===0&&(G=[{start:0,count:t.count}]);for(let Q=0,V=G.length;Q<V;++Q){const U=G[Q],j=U.start,it=U.count;for(let tt=j,J=j+it;tt<J;tt+=3)I(t.getX(tt+0),t.getX(tt+1),t.getX(tt+2))}const Y=new ht,$=new ht,ot=new ht,K=new ht;function X(Q){ot.fromBufferAttribute(s,Q),K.copy(ot);const V=h[Q];Y.copy(V),Y.sub(ot.multiplyScalar(ot.dot(V))).normalize(),$.crossVectors(K,V);const j=$.dot(m[Q])<0?-1:1;r.setXYZW(Q,Y.x,Y.y,Y.z,j)}for(let Q=0,V=G.length;Q<V;++Q){const U=G[Q],j=U.start,it=U.count;for(let tt=j,J=j+it;tt<J;tt+=3)X(t.getX(tt+0)),X(t.getX(tt+1)),X(t.getX(tt+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let R=0,E=i.count;R<E;R++)i.setXYZ(R,0,0,0);const s=new ht,o=new ht,r=new ht,h=new ht,m=new ht,M=new ht,S=new ht,w=new ht;if(t)for(let R=0,E=t.count;R<E;R+=3){const L=t.getX(R+0),O=t.getX(R+1),P=t.getX(R+2);s.fromBufferAttribute(e,L),o.fromBufferAttribute(e,O),r.fromBufferAttribute(e,P),S.subVectors(r,o),w.subVectors(s,o),S.cross(w),h.fromBufferAttribute(i,L),m.fromBufferAttribute(i,O),M.fromBufferAttribute(i,P),h.add(S),m.add(S),M.add(S),i.setXYZ(L,h.x,h.y,h.z),i.setXYZ(O,m.x,m.y,m.z),i.setXYZ(P,M.x,M.y,M.z)}else for(let R=0,E=e.count;R<E;R+=3)s.fromBufferAttribute(e,R+0),o.fromBufferAttribute(e,R+1),r.fromBufferAttribute(e,R+2),S.subVectors(r,o),w.subVectors(s,o),S.cross(w),i.setXYZ(R+0,S.x,S.y,S.z),i.setXYZ(R+1,S.x,S.y,S.z),i.setXYZ(R+2,S.x,S.y,S.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)we.fromBufferAttribute(t,e),we.normalize(),t.setXYZ(e,we.x,we.y,we.z)}toNonIndexed(){function t(h,m){const M=h.array,S=h.itemSize,w=h.normalized,R=new M.constructor(m.length*S);let E=0,L=0;for(let O=0,P=m.length;O<P;O++){h.isInterleavedBufferAttribute?E=m[O]*h.data.stride+h.offset:E=m[O]*S;for(let I=0;I<S;I++)R[L++]=M[E++]}return new He(R,S,w)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Xt,i=this.index.array,s=this.attributes;for(const h in s){const m=s[h],M=t(m,i);e.setAttribute(h,M)}const o=this.morphAttributes;for(const h in o){const m=[],M=o[h];for(let S=0,w=M.length;S<w;S++){const R=M[S],E=t(R,i);m.push(E)}e.morphAttributes[h]=m}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let h=0,m=r.length;h<m;h++){const M=r[h];e.addGroup(M.start,M.count,M.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const M in m)m[M]!==void 0&&(t[M]=m[M]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const m in i){const M=i[m];t.data.attributes[m]=M.toJSON(t.data)}const s={};let o=!1;for(const m in this.morphAttributes){const M=this.morphAttributes[m],S=[];for(let w=0,R=M.length;w<R;w++){const E=M[w];S.push(E.toJSON(t.data))}S.length>0&&(s[m]=S,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const h=this.boundingSphere;return h!==null&&(t.data.boundingSphere=h.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const M in s){const S=s[M];this.setAttribute(M,S.clone(e))}const o=t.morphAttributes;for(const M in o){const S=[],w=o[M];for(let R=0,E=w.length;R<E;R++)S.push(w[R].clone(e));this.morphAttributes[M]=S}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let M=0,S=r.length;M<S;M++){const w=r[M];this.addGroup(w.start,w.count,w.materialIndex)}const h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());const m=t.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const pa=new oe,ii=new mc,Zo=new Ki,xa=new ht,Ko=new ht,Jo=new ht,Qo=new ht,sr=new ht,ts=new ht,ma=new ht,es=new ht;class Gt extends Le{constructor(t=new Xt,e=new Ps){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const h=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=o}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const h=this.morphTargetInfluences;if(o&&h){ts.set(0,0,0);for(let m=0,M=o.length;m<M;m++){const S=h[m],w=o[m];S!==0&&(sr.fromBufferAttribute(w,t),r?ts.addScaledVector(sr,S):ts.addScaledVector(sr.sub(e),S))}e.add(ts)}return e}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Zo.copy(i.boundingSphere),Zo.applyMatrix4(o),ii.copy(t.ray).recast(t.near),!(Zo.containsPoint(ii.origin)===!1&&(ii.intersectSphere(Zo,xa)===null||ii.origin.distanceToSquared(xa)>(t.far-t.near)**2))&&(pa.copy(o).invert(),ii.copy(t.ray).applyMatrix4(pa),!(i.boundingBox!==null&&ii.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ii)))}_computeIntersections(t,e,i){let s;const o=this.geometry,r=this.material,h=o.index,m=o.attributes.position,M=o.attributes.uv,S=o.attributes.uv1,w=o.attributes.normal,R=o.groups,E=o.drawRange;if(h!==null)if(Array.isArray(r))for(let L=0,O=R.length;L<O;L++){const P=R[L],I=r[P.materialIndex],G=Math.max(P.start,E.start),Y=Math.min(h.count,Math.min(P.start+P.count,E.start+E.count));for(let $=G,ot=Y;$<ot;$+=3){const K=h.getX($),X=h.getX($+1),Q=h.getX($+2);s=ns(this,I,t,i,M,S,w,K,X,Q),s&&(s.faceIndex=Math.floor($/3),s.face.materialIndex=P.materialIndex,e.push(s))}}else{const L=Math.max(0,E.start),O=Math.min(h.count,E.start+E.count);for(let P=L,I=O;P<I;P+=3){const G=h.getX(P),Y=h.getX(P+1),$=h.getX(P+2);s=ns(this,r,t,i,M,S,w,G,Y,$),s&&(s.faceIndex=Math.floor(P/3),e.push(s))}}else if(m!==void 0)if(Array.isArray(r))for(let L=0,O=R.length;L<O;L++){const P=R[L],I=r[P.materialIndex],G=Math.max(P.start,E.start),Y=Math.min(m.count,Math.min(P.start+P.count,E.start+E.count));for(let $=G,ot=Y;$<ot;$+=3){const K=$,X=$+1,Q=$+2;s=ns(this,I,t,i,M,S,w,K,X,Q),s&&(s.faceIndex=Math.floor($/3),s.face.materialIndex=P.materialIndex,e.push(s))}}else{const L=Math.max(0,E.start),O=Math.min(m.count,E.start+E.count);for(let P=L,I=O;P<I;P+=3){const G=P,Y=P+1,$=P+2;s=ns(this,r,t,i,M,S,w,G,Y,$),s&&(s.faceIndex=Math.floor(P/3),e.push(s))}}}}function E1(n,t,e,i,s,o,r,h){let m;if(t.side===De?m=i.intersectTriangle(r,o,s,!0,h):m=i.intersectTriangle(s,o,r,t.side===Zn,h),m===null)return null;es.copy(h),es.applyMatrix4(n.matrixWorld);const M=e.ray.origin.distanceTo(es);return M<e.near||M>e.far?null:{distance:M,point:es.clone(),object:n}}function ns(n,t,e,i,s,o,r,h,m,M){n.getVertexPosition(h,Ko),n.getVertexPosition(m,Jo),n.getVertexPosition(M,Qo);const S=E1(n,t,e,i,Ko,Jo,Qo,ma);if(S){const w=new ht;un.getBarycoord(ma,Ko,Jo,Qo,w),s&&(S.uv=un.getInterpolatedAttribute(s,h,m,M,w,new Jt)),o&&(S.uv1=un.getInterpolatedAttribute(o,h,m,M,w,new Jt)),r&&(S.normal=un.getInterpolatedAttribute(r,h,m,M,w,new ht),S.normal.dot(i.direction)>0&&S.normal.multiplyScalar(-1));const R={a:h,b:m,c:M,normal:new ht,materialIndex:0};un.getNormal(Ko,Jo,Qo,R.normal),S.face=R,S.barycoord=w}return S}class Ji extends Xt{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const h=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const m=[],M=[],S=[],w=[];let R=0,E=0;L("z","y","x",-1,-1,i,e,t,r,o,0),L("z","y","x",1,-1,i,e,-t,r,o,1),L("x","z","y",1,1,t,i,e,s,r,2),L("x","z","y",1,-1,t,i,-e,s,r,3),L("x","y","z",1,-1,t,e,i,s,o,4),L("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(m),this.setAttribute("position",new At(M,3)),this.setAttribute("normal",new At(S,3)),this.setAttribute("uv",new At(w,2));function L(O,P,I,G,Y,$,ot,K,X,Q,V){const U=$/X,j=ot/Q,it=$/2,tt=ot/2,J=K/2,B=X+1,F=Q+1;let N=0,W=0;const z=new ht;for(let T=0;T<F;T++){const A=T*j-tt;for(let C=0;C<B;C++){const v=C*U-it;z[O]=v*G,z[P]=A*Y,z[I]=J,M.push(z.x,z.y,z.z),z[O]=0,z[P]=0,z[I]=K>0?1:-1,S.push(z.x,z.y,z.z),w.push(C/X),w.push(1-T/Q),N+=1}}for(let T=0;T<Q;T++)for(let A=0;A<X;A++){const C=R+A+B*T,v=R+A+B*(T+1),x=R+(A+1)+B*(T+1),p=R+(A+1)+B*T;m.push(C,v,p),m.push(v,x,p),W+=6}h.addGroup(E,W,V),E+=W,R+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ji(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Gi(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Oe(n){const t={};for(let e=0;e<n.length;e++){const i=Gi(n[e]);for(const s in i)t[s]=i[s]}return t}function T1(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Mc(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}const Sc={clone:Gi,merge:Oe};var w1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,A1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ye extends mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w1,this.fragmentShader=A1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gi(t.uniforms),this.uniformsGroups=T1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class yc extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gn=new ht,ga=new Jt,_a=new Jt;class on extends yc{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Co*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(bo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Co*2*Math.atan(Math.tan(bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z)}getViewSize(t,e){return this.getViewBounds(t,ga,_a),e.subVectors(_a,ga)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(bo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const m=r.fullWidth,M=r.fullHeight;o+=r.offsetX*s/m,e-=r.offsetY*i/M,s*=r.width/m,i*=r.height/M}const h=this.filmOffset;h!==0&&(o+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ci=-90,Pi=1;class R1 extends Le{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new on(Ci,Pi,t,e);s.layers=this.layers,this.add(s);const o=new on(Ci,Pi,t,e);o.layers=this.layers,this.add(o);const r=new on(Ci,Pi,t,e);r.layers=this.layers,this.add(r);const h=new on(Ci,Pi,t,e);h.layers=this.layers,this.add(h);const m=new on(Ci,Pi,t,e);m.layers=this.layers,this.add(m);const M=new on(Ci,Pi,t,e);M.layers=this.layers,this.add(M)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,h,m]=e;for(const M of e)this.remove(M);if(t===Sn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(t===Ms)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const M of e)this.add(M),M.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,h,m,M,S]=this.children,w=t.getRenderTarget(),R=t.getActiveCubeFace(),E=t.getActiveMipmapLevel(),L=t.xr.enabled;t.xr.enabled=!1;const O=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,o),t.setRenderTarget(i,1,s),t.render(e,r),t.setRenderTarget(i,2,s),t.render(e,h),t.setRenderTarget(i,3,s),t.render(e,m),t.setRenderTarget(i,4,s),t.render(e,M),i.texture.generateMipmaps=O,t.setRenderTarget(i,5,s),t.render(e,S),t.setRenderTarget(w,R,E),t.xr.enabled=L,i.texture.needsPMREMUpdate=!0}}class Ec extends Be{constructor(t=[],e=ki,i,s,o,r,h,m,M,S){super(t,e,i,s,o,r,h,m,M,S),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class C1 extends Fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ec(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ji(5,5,5),o=new ye({name:"CubemapFromEquirect",uniforms:Gi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:De,blending:In});o.uniforms.tEquirect.value=e;const r=new Gt(s,o),h=e.minFilter;return e.minFilter===dn&&(e.minFilter=ke),new R1(1,10,this).update(t,r),e.minFilter=h,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}}class Qt extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}}const P1={type:"move"};class rr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ht,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ht),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ht,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ht),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null;const h=this._targetRay,m=this._grip,M=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(M&&t.hand){r=!0;for(const O of t.hand.values()){const P=e.getJointPose(O,i),I=this._getHandJoint(M,O);P!==null&&(I.matrix.fromArray(P.transform.matrix),I.matrix.decompose(I.position,I.rotation,I.scale),I.matrixWorldNeedsUpdate=!0,I.jointRadius=P.radius),I.visible=P!==null}const S=M.joints["index-finger-tip"],w=M.joints["thumb-tip"],R=S.position.distanceTo(w.position),E=.02,L=.005;M.inputState.pinching&&R>E+L?(M.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!M.inputState.pinching&&R<=E-L&&(M.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else m!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(m.matrix.fromArray(o.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,o.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(o.linearVelocity)):m.hasLinearVelocity=!1,o.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(o.angularVelocity)):m.hasAngularVelocity=!1));h!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(P1)))}return h!==null&&(h.visible=s!==null),m!==null&&(m.visible=o!==null),M!==null&&(M.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Qt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class C0{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Tt(t),this.density=e}clone(){return new C0(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Tc extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new We,this.environmentIntensity=1,this.environmentRotation=new We,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Fo extends Be{constructor(t=null,e=1,i=1,s,o,r,h,m,M=Je,S=Je,w,R){super(null,r,h,m,M,S,s,o,w,R),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class l0 extends He{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Di=new oe,va=new oe,is=[],ba=new Kn,D1=new oe,ao=new Gt,co=new Ki;class L1 extends Gt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new l0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,D1)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Di),ba.copy(t.boundingBox).applyMatrix4(Di),this.boundingBox.union(ba)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Di),co.copy(t.boundingSphere).applyMatrix4(Di),this.boundingSphere.union(co)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,r=t*o+1;for(let h=0;h<i.length;h++)i[h]=s[r+h]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(ao.geometry=this.geometry,ao.material=this.material,ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),co.copy(this.boundingSphere),co.applyMatrix4(i),t.ray.intersectsSphere(co)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Di),va.multiplyMatrices(i,Di),ao.matrixWorld=va,ao.raycast(t,is);for(let r=0,h=is.length;r<h;r++){const m=is[r];m.instanceId=o,m.object=this,e.push(m)}is.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new l0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Fo(new Float32Array(s*this.count),s,this.count,Cs,Mn));const o=this.morphTexture.source.data.data;let r=0;for(let M=0;M<i.length;M++)r+=i[M];const h=this.geometry.morphTargetsRelative?1:1-r,m=s*t;o[m]=h,o.set(i,m+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ar=new ht,I1=new ht,U1=new Zt;class ai{constructor(t=new ht(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=ar.subVectors(i,e).cross(I1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(ar),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||U1.getNormalMatrix(t),s=this.coplanarPoint(ar).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const oi=new Ki,N1=new Jt(.5,.5),os=new ht;class wc{constructor(t=new ai,e=new ai,i=new ai,s=new ai,o=new ai,r=new ai){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){const h=this.planes;return h[0].copy(t),h[1].copy(e),h[2].copy(i),h[3].copy(s),h[4].copy(o),h[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Sn,i=!1){const s=this.planes,o=t.elements,r=o[0],h=o[1],m=o[2],M=o[3],S=o[4],w=o[5],R=o[6],E=o[7],L=o[8],O=o[9],P=o[10],I=o[11],G=o[12],Y=o[13],$=o[14],ot=o[15];if(s[0].setComponents(M-r,E-S,I-L,ot-G).normalize(),s[1].setComponents(M+r,E+S,I+L,ot+G).normalize(),s[2].setComponents(M+h,E+w,I+O,ot+Y).normalize(),s[3].setComponents(M-h,E-w,I-O,ot-Y).normalize(),i)s[4].setComponents(m,R,P,$).normalize(),s[5].setComponents(M-m,E-R,I-P,ot-$).normalize();else if(s[4].setComponents(M-m,E-R,I-P,ot-$).normalize(),e===Sn)s[5].setComponents(M+m,E+R,I+P,ot+$).normalize();else if(e===Ms)s[5].setComponents(m,R,P,$).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(oi)}intersectsSprite(t){oi.center.set(0,0,0);const e=N1.distanceTo(t.center);return oi.radius=.7071067811865476+e,oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(oi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(os.x=s.normal.x>0?t.max.x:t.min.x,os.y=s.normal.y>0?t.max.y:t.min.y,os.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(os)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class F1 extends mi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ys=new ht,Es=new ht,Ma=new oe,lo=new mc,ss=new Ki,cr=new ht,Sa=new ht;class O1 extends Le{constructor(t=new Xt,e=new F1){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,o=e.count;s<o;s++)ys.fromBufferAttribute(e,s-1),Es.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ys.distanceTo(Es);t.setAttribute("lineDistance",new At(i,1))}else qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ss.copy(i.boundingSphere),ss.applyMatrix4(s),ss.radius+=o,t.ray.intersectsSphere(ss)===!1)return;Ma.copy(s).invert(),lo.copy(t.ray).applyMatrix4(Ma);const h=o/((this.scale.x+this.scale.y+this.scale.z)/3),m=h*h,M=this.isLineSegments?2:1,S=i.index,R=i.attributes.position;if(S!==null){const E=Math.max(0,r.start),L=Math.min(S.count,r.start+r.count);for(let O=E,P=L-1;O<P;O+=M){const I=S.getX(O),G=S.getX(O+1),Y=rs(this,t,lo,m,I,G,O);Y&&e.push(Y)}if(this.isLineLoop){const O=S.getX(L-1),P=S.getX(E),I=rs(this,t,lo,m,O,P,L-1);I&&e.push(I)}}else{const E=Math.max(0,r.start),L=Math.min(R.count,r.start+r.count);for(let O=E,P=L-1;O<P;O+=M){const I=rs(this,t,lo,m,O,O+1,O);I&&e.push(I)}if(this.isLineLoop){const O=rs(this,t,lo,m,L-1,E,L-1);O&&e.push(O)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const h=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=o}}}}}function rs(n,t,e,i,s,o,r){const h=n.geometry.attributes.position;if(ys.fromBufferAttribute(h,s),Es.fromBufferAttribute(h,o),e.distanceSqToSegment(ys,Es,cr,Sa)>i)return;cr.applyMatrix4(n.matrixWorld);const M=t.ray.origin.distanceTo(cr);if(!(M<t.near||M>t.far))return{distance:M,point:Sa.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const ya=new ht,Ea=new ht;class k1 extends O1{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,o=e.count;s<o;s+=2)ya.fromBufferAttribute(e,s),Ea.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ya.distanceTo(Ea);t.setAttribute("lineDistance",new At(i,1))}else qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class P0 extends Be{constructor(t,e,i=hi,s,o,r,h=Je,m=Je,M,S=wo,w=1){if(S!==wo&&S!==Ao)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const R={width:t,height:e,depth:w};super(R,s,o,r,h,m,S,i,M),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new R0(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ac extends Be{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class D0 extends Xt{constructor(t=1,e=1,i=1,s=32,o=1,r=!1,h=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:h,thetaLength:m};const M=this;s=Math.floor(s),o=Math.floor(o);const S=[],w=[],R=[],E=[];let L=0;const O=[],P=i/2;let I=0;G(),r===!1&&(t>0&&Y(!0),e>0&&Y(!1)),this.setIndex(S),this.setAttribute("position",new At(w,3)),this.setAttribute("normal",new At(R,3)),this.setAttribute("uv",new At(E,2));function G(){const $=new ht,ot=new ht;let K=0;const X=(e-t)/i;for(let Q=0;Q<=o;Q++){const V=[],U=Q/o,j=U*(e-t)+t;for(let it=0;it<=s;it++){const tt=it/s,J=tt*m+h,B=Math.sin(J),F=Math.cos(J);ot.x=j*B,ot.y=-U*i+P,ot.z=j*F,w.push(ot.x,ot.y,ot.z),$.set(B,X,F).normalize(),R.push($.x,$.y,$.z),E.push(tt,1-U),V.push(L++)}O.push(V)}for(let Q=0;Q<s;Q++)for(let V=0;V<o;V++){const U=O[V][Q],j=O[V+1][Q],it=O[V+1][Q+1],tt=O[V][Q+1];(t>0||V!==0)&&(S.push(U,j,tt),K+=3),(e>0||V!==o-1)&&(S.push(j,it,tt),K+=3)}M.addGroup(I,K,0),I+=K}function Y($){const ot=L,K=new Jt,X=new ht;let Q=0;const V=$===!0?t:e,U=$===!0?1:-1;for(let it=1;it<=s;it++)w.push(0,P*U,0),R.push(0,U,0),E.push(.5,.5),L++;const j=L;for(let it=0;it<=s;it++){const J=it/s*m+h,B=Math.cos(J),F=Math.sin(J);X.x=V*F,X.y=P*U,X.z=V*B,w.push(X.x,X.y,X.z),R.push(0,U,0),K.x=B*.5+.5,K.y=F*.5*U+.5,E.push(K.x,K.y),L++}for(let it=0;it<s;it++){const tt=ot+it,J=j+it;$===!0?S.push(J,J+1,tt):S.push(J+1,J,tt),Q+=3}M.addGroup(I,Q,$===!0?1:2),I+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new D0(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class L0 extends Xt{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const o=[],r=[];h(s),M(i),S(),this.setAttribute("position",new At(o,3)),this.setAttribute("normal",new At(o.slice(),3)),this.setAttribute("uv",new At(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function h(G){const Y=new ht,$=new ht,ot=new ht;for(let K=0;K<e.length;K+=3)E(e[K+0],Y),E(e[K+1],$),E(e[K+2],ot),m(Y,$,ot,G)}function m(G,Y,$,ot){const K=ot+1,X=[];for(let Q=0;Q<=K;Q++){X[Q]=[];const V=G.clone().lerp($,Q/K),U=Y.clone().lerp($,Q/K),j=K-Q;for(let it=0;it<=j;it++)it===0&&Q===K?X[Q][it]=V:X[Q][it]=V.clone().lerp(U,it/j)}for(let Q=0;Q<K;Q++)for(let V=0;V<2*(K-Q)-1;V++){const U=Math.floor(V/2);V%2===0?(R(X[Q][U+1]),R(X[Q+1][U]),R(X[Q][U])):(R(X[Q][U+1]),R(X[Q+1][U+1]),R(X[Q+1][U]))}}function M(G){const Y=new ht;for(let $=0;$<o.length;$+=3)Y.x=o[$+0],Y.y=o[$+1],Y.z=o[$+2],Y.normalize().multiplyScalar(G),o[$+0]=Y.x,o[$+1]=Y.y,o[$+2]=Y.z}function S(){const G=new ht;for(let Y=0;Y<o.length;Y+=3){G.x=o[Y+0],G.y=o[Y+1],G.z=o[Y+2];const $=P(G)/2/Math.PI+.5,ot=I(G)/Math.PI+.5;r.push($,1-ot)}L(),w()}function w(){for(let G=0;G<r.length;G+=6){const Y=r[G+0],$=r[G+2],ot=r[G+4],K=Math.max(Y,$,ot),X=Math.min(Y,$,ot);K>.9&&X<.1&&(Y<.2&&(r[G+0]+=1),$<.2&&(r[G+2]+=1),ot<.2&&(r[G+4]+=1))}}function R(G){o.push(G.x,G.y,G.z)}function E(G,Y){const $=G*3;Y.x=t[$+0],Y.y=t[$+1],Y.z=t[$+2]}function L(){const G=new ht,Y=new ht,$=new ht,ot=new ht,K=new Jt,X=new Jt,Q=new Jt;for(let V=0,U=0;V<o.length;V+=9,U+=6){G.set(o[V+0],o[V+1],o[V+2]),Y.set(o[V+3],o[V+4],o[V+5]),$.set(o[V+6],o[V+7],o[V+8]),K.set(r[U+0],r[U+1]),X.set(r[U+2],r[U+3]),Q.set(r[U+4],r[U+5]),ot.copy(G).add(Y).add($).divideScalar(3);const j=P(ot);O(K,U+0,G,j),O(X,U+2,Y,j),O(Q,U+4,$,j)}}function O(G,Y,$,ot){ot<0&&G.x===1&&(r[Y]=G.x-1),$.x===0&&$.z===0&&(r[Y]=ot/2/Math.PI+.5)}function P(G){return Math.atan2(G.z,-G.x)}function I(G){return Math.atan2(-G.y,Math.sqrt(G.x*G.x+G.z*G.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new L0(t.vertices,t.indices,t.radius,t.details)}}function B1(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let o=Rc(n,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let h,m,M;if(i&&(o=W1(n,t,o,e)),n.length>80*e){h=n[0],m=n[1];let S=h,w=m;for(let R=e;R<s;R+=e){const E=n[R],L=n[R+1];E<h&&(h=E),L<m&&(m=L),E>S&&(S=E),L>w&&(w=L)}M=Math.max(S-h,w-m),M=M!==0?32767/M:0}return Po(o,r,e,h,m,M,0),r}function Rc(n,t,e,i,s){let o;if(s===ef(n,t,e,i)>0)for(let r=t;r<e;r+=i)o=Ta(r/i|0,n[r],n[r+1],o);else for(let r=e-i;r>=t;r-=i)o=Ta(r/i|0,n[r],n[r+1],o);return o&&Hi(o,o.next)&&(Lo(o),o=o.next),o}function pi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Hi(e,e.next)||pe(e.prev,e,e.next)===0)){if(Lo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Po(n,t,e,i,s,o,r){if(!n)return;!r&&o&&$1(n,i,s,o);let h=n;for(;n.prev!==n.next;){const m=n.prev,M=n.next;if(o?V1(n,i,s,o):z1(n)){t.push(m.i,n.i,M.i),Lo(n),n=M.next,h=M.next;continue}if(n=M,n===h){r?r===1?(n=G1(pi(n),t),Po(n,t,e,i,s,o,2)):r===2&&H1(n,t,e,i,s,o):Po(pi(n),t,e,i,s,o,1);break}}}function z1(n){const t=n.prev,e=n,i=n.next;if(pe(t,e,i)>=0)return!1;const s=t.x,o=e.x,r=i.x,h=t.y,m=e.y,M=i.y,S=Math.min(s,o,r),w=Math.min(h,m,M),R=Math.max(s,o,r),E=Math.max(h,m,M);let L=i.next;for(;L!==t;){if(L.x>=S&&L.x<=R&&L.y>=w&&L.y<=E&&go(s,h,o,m,r,M,L.x,L.y)&&pe(L.prev,L,L.next)>=0)return!1;L=L.next}return!0}function V1(n,t,e,i){const s=n.prev,o=n,r=n.next;if(pe(s,o,r)>=0)return!1;const h=s.x,m=o.x,M=r.x,S=s.y,w=o.y,R=r.y,E=Math.min(h,m,M),L=Math.min(S,w,R),O=Math.max(h,m,M),P=Math.max(S,w,R),I=f0(E,L,t,e,i),G=f0(O,P,t,e,i);let Y=n.prevZ,$=n.nextZ;for(;Y&&Y.z>=I&&$&&$.z<=G;){if(Y.x>=E&&Y.x<=O&&Y.y>=L&&Y.y<=P&&Y!==s&&Y!==r&&go(h,S,m,w,M,R,Y.x,Y.y)&&pe(Y.prev,Y,Y.next)>=0||(Y=Y.prevZ,$.x>=E&&$.x<=O&&$.y>=L&&$.y<=P&&$!==s&&$!==r&&go(h,S,m,w,M,R,$.x,$.y)&&pe($.prev,$,$.next)>=0))return!1;$=$.nextZ}for(;Y&&Y.z>=I;){if(Y.x>=E&&Y.x<=O&&Y.y>=L&&Y.y<=P&&Y!==s&&Y!==r&&go(h,S,m,w,M,R,Y.x,Y.y)&&pe(Y.prev,Y,Y.next)>=0)return!1;Y=Y.prevZ}for(;$&&$.z<=G;){if($.x>=E&&$.x<=O&&$.y>=L&&$.y<=P&&$!==s&&$!==r&&go(h,S,m,w,M,R,$.x,$.y)&&pe($.prev,$,$.next)>=0)return!1;$=$.nextZ}return!0}function G1(n,t){let e=n;do{const i=e.prev,s=e.next.next;!Hi(i,s)&&Pc(i,e,e.next,s)&&Do(i,s)&&Do(s,i)&&(t.push(i.i,e.i,s.i),Lo(e),Lo(e.next),e=n=s),e=e.next}while(e!==n);return pi(e)}function H1(n,t,e,i,s,o){let r=n;do{let h=r.next.next;for(;h!==r.prev;){if(r.i!==h.i&&J1(r,h)){let m=Dc(r,h);r=pi(r,r.next),m=pi(m,m.next),Po(r,t,e,i,s,o,0),Po(m,t,e,i,s,o,0);return}h=h.next}r=r.next}while(r!==n)}function W1(n,t,e,i){const s=[];for(let o=0,r=t.length;o<r;o++){const h=t[o]*i,m=o<r-1?t[o+1]*i:n.length,M=Rc(n,h,m,i,!1);M===M.next&&(M.steiner=!0),s.push(K1(M))}s.sort(X1);for(let o=0;o<s.length;o++)e=j1(s[o],e);return e}function X1(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function j1(n,t){const e=q1(n,t);if(!e)return t;const i=Dc(e,n);return pi(i,i.next),pi(e,e.next)}function q1(n,t){let e=t;const i=n.x,s=n.y;let o=-1/0,r;if(Hi(n,e))return e;do{if(Hi(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const w=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(w<=i&&w>o&&(o=w,r=e.x<e.next.x?e:e.next,w===i))return r}e=e.next}while(e!==t);if(!r)return null;const h=r,m=r.x,M=r.y;let S=1/0;e=r;do{if(i>=e.x&&e.x>=m&&i!==e.x&&Cc(s<M?i:o,s,m,M,s<M?o:i,s,e.x,e.y)){const w=Math.abs(s-e.y)/(i-e.x);Do(e,n)&&(w<S||w===S&&(e.x>r.x||e.x===r.x&&Y1(r,e)))&&(r=e,S=w)}e=e.next}while(e!==h);return r}function Y1(n,t){return pe(n.prev,n,t.prev)<0&&pe(t.next,n,n.next)<0}function $1(n,t,e,i){let s=n;do s.z===0&&(s.z=f0(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Z1(s)}function Z1(n){let t,e=1;do{let i=n,s;n=null;let o=null;for(t=0;i;){t++;let r=i,h=0;for(let M=0;M<e&&(h++,r=r.nextZ,!!r);M++);let m=e;for(;h>0||m>0&&r;)h!==0&&(m===0||!r||i.z<=r.z)?(s=i,i=i.nextZ,h--):(s=r,r=r.nextZ,m--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;i=r}o.nextZ=null,e*=2}while(t>1);return n}function f0(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function K1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Cc(n,t,e,i,s,o,r,h){return(s-r)*(t-h)>=(n-r)*(o-h)&&(n-r)*(i-h)>=(e-r)*(t-h)&&(e-r)*(o-h)>=(s-r)*(i-h)}function go(n,t,e,i,s,o,r,h){return!(n===r&&t===h)&&Cc(n,t,e,i,s,o,r,h)}function J1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Q1(n,t)&&(Do(n,t)&&Do(t,n)&&tf(n,t)&&(pe(n.prev,n,t.prev)||pe(n,t.prev,t))||Hi(n,t)&&pe(n.prev,n,n.next)>0&&pe(t.prev,t,t.next)>0)}function pe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Hi(n,t){return n.x===t.x&&n.y===t.y}function Pc(n,t,e,i){const s=cs(pe(n,t,e)),o=cs(pe(n,t,i)),r=cs(pe(e,i,n)),h=cs(pe(e,i,t));return!!(s!==o&&r!==h||s===0&&as(n,e,t)||o===0&&as(n,i,t)||r===0&&as(e,n,i)||h===0&&as(e,t,i))}function as(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function cs(n){return n>0?1:n<0?-1:0}function Q1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Pc(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Do(n,t){return pe(n.prev,n,n.next)<0?pe(n,t,n.next)>=0&&pe(n,n.prev,t)>=0:pe(n,t,n.prev)<0||pe(n,n.next,t)<0}function tf(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Dc(n,t){const e=u0(n.i,n.x,n.y),i=u0(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function Ta(n,t,e,i){const s=u0(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Lo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function u0(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ef(n,t,e,i){let s=0;for(let o=t,r=e-i;o<e;o+=i)s+=(n[r]-n[o])*(n[o+1]+n[r+1]),r=o;return s}class nf{static triangulate(t,e,i=2){return B1(t,e,i)}}class Qi{static area(t){const e=t.length;let i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return Qi.area(t)<0}static triangulateShape(t,e){const i=[],s=[],o=[];wa(t),Aa(i,t);let r=t.length;e.forEach(wa);for(let m=0;m<e.length;m++)s.push(r),r+=e[m].length,Aa(i,e[m]);const h=nf.triangulate(i,s);for(let m=0;m<h.length;m+=3)o.push(h.slice(m,m+3));return o}}function wa(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Aa(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Ds extends L0{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ds(t.radius,t.detail)}}class Jn extends Xt{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,r=e/2,h=Math.floor(i),m=Math.floor(s),M=h+1,S=m+1,w=t/h,R=e/m,E=[],L=[],O=[],P=[];for(let I=0;I<S;I++){const G=I*R-r;for(let Y=0;Y<M;Y++){const $=Y*w-o;L.push($,-G,0),O.push(0,0,1),P.push(Y/h),P.push(1-I/m)}}for(let I=0;I<m;I++)for(let G=0;G<h;G++){const Y=G+M*I,$=G+M*(I+1),ot=G+1+M*(I+1),K=G+1+M*I;E.push(Y,$,K),E.push($,ot,K)}this.setIndex(E),this.setAttribute("position",new At(L,3)),this.setAttribute("normal",new At(O,3)),this.setAttribute("uv",new At(P,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ls extends Xt{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,r=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:h},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const m=Math.min(r+h,Math.PI);let M=0;const S=[],w=new ht,R=new ht,E=[],L=[],O=[],P=[];for(let I=0;I<=i;I++){const G=[],Y=I/i;let $=0;I===0&&r===0?$=.5/e:I===i&&m===Math.PI&&($=-.5/e);for(let ot=0;ot<=e;ot++){const K=ot/e;w.x=-t*Math.cos(s+K*o)*Math.sin(r+Y*h),w.y=t*Math.cos(r+Y*h),w.z=t*Math.sin(s+K*o)*Math.sin(r+Y*h),L.push(w.x,w.y,w.z),R.copy(w).normalize(),O.push(R.x,R.y,R.z),P.push(K+$,1-Y),G.push(M++)}S.push(G)}for(let I=0;I<i;I++)for(let G=0;G<e;G++){const Y=S[I][G+1],$=S[I][G],ot=S[I+1][G],K=S[I+1][G+1];(I!==0||r>0)&&E.push(Y,$,K),(I!==i-1||m<Math.PI)&&E.push($,ot,K)}this.setIndex(E),this.setAttribute("position",new At(L,3)),this.setAttribute("normal",new At(O,3)),this.setAttribute("uv",new At(P,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ls(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class of extends mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=w0,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new We,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class se extends mi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=w0,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new We,this.combine=_0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class sf extends mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Il,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class rf extends mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class I0 extends yc{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,r=i+t,h=s+e,m=s-e;if(this.view!==null&&this.view.enabled){const M=(this.right-this.left)/this.view.fullWidth/this.zoom,S=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=M*this.view.offsetX,r=o+M*this.view.width,h-=S*this.view.offsetY,m=h-S*this.view.height}this.projectionMatrix.makeOrthographic(o,r,h,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class af extends Xt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class cf extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Ra(n,t,e,i){const s=lf(i);switch(e){case uc:return n*t;case Cs:return n*t/s.components*s.byteLength;case S0:return n*t/s.components*s.byteLength;case y0:return n*t*2/s.components*s.byteLength;case E0:return n*t*2/s.components*s.byteLength;case dc:return n*t*3/s.components*s.byteLength;case hn:return n*t*4/s.components*s.byteLength;case T0:return n*t*4/s.components*s.byteLength;case xs:case ms:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case gs:case _s:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fr:case kr:return Math.max(n,16)*Math.max(t,8)/4;case Nr:case Or:return Math.max(n,8)*Math.max(t,8)/2;case Br:case zr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Vr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Gr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hr:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Wr:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Xr:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case jr:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case qr:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Yr:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case $r:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Zr:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Kr:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Jr:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Qr:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case t0:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case e0:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case n0:case i0:case o0:return Math.ceil(n/4)*Math.ceil(t/4)*16;case s0:case r0:return Math.ceil(n/4)*Math.ceil(t/4)*8;case a0:case c0:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function lf(n){switch(n){case Nn:case ac:return{byteLength:1,components:1};case Eo:case cc:case qi:return{byteLength:2,components:1};case b0:case M0:return{byteLength:2,components:4};case hi:case v0:case Mn:return{byteLength:4,components:1};case lc:case fc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:g0}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=g0);function Lc(){let n=null,t=!1,e=null,i=null;function s(o,r){e(o,r),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function ff(n){const t=new WeakMap;function e(h,m){const M=h.array,S=h.usage,w=M.byteLength,R=n.createBuffer();n.bindBuffer(m,R),n.bufferData(m,M,S),h.onUploadCallback();let E;if(M instanceof Float32Array)E=n.FLOAT;else if(typeof Float16Array<"u"&&M instanceof Float16Array)E=n.HALF_FLOAT;else if(M instanceof Uint16Array)h.isFloat16BufferAttribute?E=n.HALF_FLOAT:E=n.UNSIGNED_SHORT;else if(M instanceof Int16Array)E=n.SHORT;else if(M instanceof Uint32Array)E=n.UNSIGNED_INT;else if(M instanceof Int32Array)E=n.INT;else if(M instanceof Int8Array)E=n.BYTE;else if(M instanceof Uint8Array)E=n.UNSIGNED_BYTE;else if(M instanceof Uint8ClampedArray)E=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+M);return{buffer:R,type:E,bytesPerElement:M.BYTES_PER_ELEMENT,version:h.version,size:w}}function i(h,m,M){const S=m.array,w=m.updateRanges;if(n.bindBuffer(M,h),w.length===0)n.bufferSubData(M,0,S);else{w.sort((E,L)=>E.start-L.start);let R=0;for(let E=1;E<w.length;E++){const L=w[R],O=w[E];O.start<=L.start+L.count+1?L.count=Math.max(L.count,O.start+O.count-L.start):(++R,w[R]=O)}w.length=R+1;for(let E=0,L=w.length;E<L;E++){const O=w[E];n.bufferSubData(M,O.start*S.BYTES_PER_ELEMENT,S,O.start,O.count)}m.clearUpdateRanges()}m.onUploadCallback()}function s(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);const m=t.get(h);m&&(n.deleteBuffer(m.buffer),t.delete(h))}function r(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const S=t.get(h);(!S||S.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const M=t.get(h);if(M===void 0)t.set(h,e(h,m));else if(M.version<h.version){if(M.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(M.buffer,h,m),M.version=h.version}}return{get:s,remove:o,update:r}}var uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,df=`#ifdef USE_ALPHAHASH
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
#endif`,hf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gf=`#ifdef USE_AOMAP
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
#endif`,_f=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vf=`#ifdef USE_BATCHING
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
#endif`,bf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ef=`#ifdef USE_IRIDESCENCE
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
#endif`,Tf=`#ifdef USE_BUMPMAP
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
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Uf=`#define PI 3.141592653589793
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
} // validated`,Nf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ff=`vec3 transformedNormal = objectNormal;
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
#endif`,Of=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Xf=`#ifdef USE_ENVMAP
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
#endif`,jf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$f=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jf=`#ifdef USE_GRADIENTMAP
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
}`,Qf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nu=`uniform bool receiveShadow;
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
#endif`,iu=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,ou=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,su=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ru=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,au=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cu=`PhysicalMaterial material;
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
#endif`,lu=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,fu=`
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
#endif`,uu=`#if defined( RE_IndirectDiffuse )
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
#endif`,du=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_u=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bu=`#if defined( USE_POINTS_UV )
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
#endif`,Mu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Su=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Eu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wu=`#ifdef USE_MORPHTARGETS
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
#endif`,Au=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ru=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Du=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Iu=`#ifdef USE_NORMALMAP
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
#endif`,Uu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ou=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ku=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ju=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$u=`float getShadowMask() {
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
}`,Zu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ku=`#ifdef USE_SKINNING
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
#endif`,Ju=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qu=`#ifdef USE_SKINNING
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
#endif`,td=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ed=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,id=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,od=`#ifdef USE_TRANSMISSION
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
#endif`,sd=`#ifdef USE_TRANSMISSION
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
#endif`,rd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ad=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ld=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const fd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ud=`uniform sampler2D t2D;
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
}`,dd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,md=`#include <common>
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
}`,gd=`#if DEPTH_PACKING == 3200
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
}`,_d=`#define DISTANCE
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
}`,vd=`#define DISTANCE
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
}`,bd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Md=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sd=`uniform float scale;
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
}`,yd=`uniform vec3 diffuse;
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
}`,Ed=`#include <common>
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
}`,Td=`uniform vec3 diffuse;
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
}`,wd=`#define LAMBERT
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
}`,Ad=`#define LAMBERT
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
}`,Rd=`#define MATCAP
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
}`,Cd=`#define MATCAP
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
}`,Pd=`#define NORMAL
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
}`,Dd=`#define NORMAL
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
}`,Ld=`#define PHONG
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
}`,Id=`#define PHONG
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
}`,Ud=`#define STANDARD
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
}`,Nd=`#define STANDARD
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
}`,Fd=`#define TOON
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
}`,Od=`#define TOON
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
}`,kd=`uniform float size;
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
}`,Bd=`uniform vec3 diffuse;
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
}`,zd=`#include <common>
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
}`,Vd=`uniform vec3 color;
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
}`,Gd=`uniform float rotation;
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
}`,Hd=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:uf,alphahash_pars_fragment:df,alphamap_fragment:hf,alphamap_pars_fragment:pf,alphatest_fragment:xf,alphatest_pars_fragment:mf,aomap_fragment:gf,aomap_pars_fragment:_f,batching_pars_vertex:vf,batching_vertex:bf,begin_vertex:Mf,beginnormal_vertex:Sf,bsdfs:yf,iridescence_fragment:Ef,bumpmap_pars_fragment:Tf,clipping_planes_fragment:wf,clipping_planes_pars_fragment:Af,clipping_planes_pars_vertex:Rf,clipping_planes_vertex:Cf,color_fragment:Pf,color_pars_fragment:Df,color_pars_vertex:Lf,color_vertex:If,common:Uf,cube_uv_reflection_fragment:Nf,defaultnormal_vertex:Ff,displacementmap_pars_vertex:Of,displacementmap_vertex:kf,emissivemap_fragment:Bf,emissivemap_pars_fragment:zf,colorspace_fragment:Vf,colorspace_pars_fragment:Gf,envmap_fragment:Hf,envmap_common_pars_fragment:Wf,envmap_pars_fragment:Xf,envmap_pars_vertex:jf,envmap_physical_pars_fragment:iu,envmap_vertex:qf,fog_vertex:Yf,fog_pars_vertex:$f,fog_fragment:Zf,fog_pars_fragment:Kf,gradientmap_pars_fragment:Jf,lightmap_pars_fragment:Qf,lights_lambert_fragment:tu,lights_lambert_pars_fragment:eu,lights_pars_begin:nu,lights_toon_fragment:ou,lights_toon_pars_fragment:su,lights_phong_fragment:ru,lights_phong_pars_fragment:au,lights_physical_fragment:cu,lights_physical_pars_fragment:lu,lights_fragment_begin:fu,lights_fragment_maps:uu,lights_fragment_end:du,logdepthbuf_fragment:hu,logdepthbuf_pars_fragment:pu,logdepthbuf_pars_vertex:xu,logdepthbuf_vertex:mu,map_fragment:gu,map_pars_fragment:_u,map_particle_fragment:vu,map_particle_pars_fragment:bu,metalnessmap_fragment:Mu,metalnessmap_pars_fragment:Su,morphinstance_vertex:yu,morphcolor_vertex:Eu,morphnormal_vertex:Tu,morphtarget_pars_vertex:wu,morphtarget_vertex:Au,normal_fragment_begin:Ru,normal_fragment_maps:Cu,normal_pars_fragment:Pu,normal_pars_vertex:Du,normal_vertex:Lu,normalmap_pars_fragment:Iu,clearcoat_normal_fragment_begin:Uu,clearcoat_normal_fragment_maps:Nu,clearcoat_pars_fragment:Fu,iridescence_pars_fragment:Ou,opaque_fragment:ku,packing:Bu,premultiplied_alpha_fragment:zu,project_vertex:Vu,dithering_fragment:Gu,dithering_pars_fragment:Hu,roughnessmap_fragment:Wu,roughnessmap_pars_fragment:Xu,shadowmap_pars_fragment:ju,shadowmap_pars_vertex:qu,shadowmap_vertex:Yu,shadowmask_pars_fragment:$u,skinbase_vertex:Zu,skinning_pars_vertex:Ku,skinning_vertex:Ju,skinnormal_vertex:Qu,specularmap_fragment:td,specularmap_pars_fragment:ed,tonemapping_fragment:nd,tonemapping_pars_fragment:id,transmission_fragment:od,transmission_pars_fragment:sd,uv_pars_fragment:rd,uv_pars_vertex:ad,uv_vertex:cd,worldpos_vertex:ld,background_vert:fd,background_frag:ud,backgroundCube_vert:dd,backgroundCube_frag:hd,cube_vert:pd,cube_frag:xd,depth_vert:md,depth_frag:gd,distanceRGBA_vert:_d,distanceRGBA_frag:vd,equirect_vert:bd,equirect_frag:Md,linedashed_vert:Sd,linedashed_frag:yd,meshbasic_vert:Ed,meshbasic_frag:Td,meshlambert_vert:wd,meshlambert_frag:Ad,meshmatcap_vert:Rd,meshmatcap_frag:Cd,meshnormal_vert:Pd,meshnormal_frag:Dd,meshphong_vert:Ld,meshphong_frag:Id,meshphysical_vert:Ud,meshphysical_frag:Nd,meshtoon_vert:Fd,meshtoon_frag:Od,points_vert:kd,points_frag:Bd,shadow_vert:zd,shadow_frag:Vd,sprite_vert:Gd,sprite_frag:Hd},Dt={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},vn={basic:{uniforms:Oe([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:Oe([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Tt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:Oe([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:Oe([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:Oe([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Tt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:Oe([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:Oe([Dt.points,Dt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:Oe([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:Oe([Dt.common,Dt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:Oe([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:Oe([Dt.sprite,Dt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:Oe([Dt.common,Dt.displacementmap,{referencePosition:{value:new ht},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:Oe([Dt.lights,Dt.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};vn.physical={uniforms:Oe([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const ls={r:0,b:0,g:0},si=new We,Wd=new oe;function Xd(n,t,e,i,s,o,r){const h=new Tt(0);let m=o===!0?0:1,M,S,w=null,R=0,E=null;function L(Y){let $=Y.isScene===!0?Y.background:null;return $&&$.isTexture&&($=(Y.backgroundBlurriness>0?e:t).get($)),$}function O(Y){let $=!1;const ot=L(Y);ot===null?I(h,m):ot&&ot.isColor&&(I(ot,1),$=!0);const K=n.xr.getEnvironmentBlendMode();K==="additive"?i.buffers.color.setClear(0,0,0,1,r):K==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||$)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function P(Y,$){const ot=L($);ot&&(ot.isCubeTexture||ot.mapping===Rs)?(S===void 0&&(S=new Gt(new Ji(1,1,1),new ye({name:"BackgroundCubeMaterial",uniforms:Gi(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),S.geometry.deleteAttribute("normal"),S.geometry.deleteAttribute("uv"),S.onBeforeRender=function(K,X,Q){this.matrixWorld.copyPosition(Q.matrixWorld)},Object.defineProperty(S.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(S)),si.copy($.backgroundRotation),si.x*=-1,si.y*=-1,si.z*=-1,ot.isCubeTexture&&ot.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),S.material.uniforms.envMap.value=ot,S.material.uniforms.flipEnvMap.value=ot.isCubeTexture&&ot.isRenderTargetTexture===!1?-1:1,S.material.uniforms.backgroundBlurriness.value=$.backgroundBlurriness,S.material.uniforms.backgroundIntensity.value=$.backgroundIntensity,S.material.uniforms.backgroundRotation.value.setFromMatrix4(Wd.makeRotationFromEuler(si)),S.material.toneMapped=ie.getTransfer(ot.colorSpace)!==le,(w!==ot||R!==ot.version||E!==n.toneMapping)&&(S.material.needsUpdate=!0,w=ot,R=ot.version,E=n.toneMapping),S.layers.enableAll(),Y.unshift(S,S.geometry,S.material,0,0,null)):ot&&ot.isTexture&&(M===void 0&&(M=new Gt(new Jn(2,2),new ye({name:"BackgroundMaterial",uniforms:Gi(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),M.geometry.deleteAttribute("normal"),Object.defineProperty(M.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(M)),M.material.uniforms.t2D.value=ot,M.material.uniforms.backgroundIntensity.value=$.backgroundIntensity,M.material.toneMapped=ie.getTransfer(ot.colorSpace)!==le,ot.matrixAutoUpdate===!0&&ot.updateMatrix(),M.material.uniforms.uvTransform.value.copy(ot.matrix),(w!==ot||R!==ot.version||E!==n.toneMapping)&&(M.material.needsUpdate=!0,w=ot,R=ot.version,E=n.toneMapping),M.layers.enableAll(),Y.unshift(M,M.geometry,M.material,0,0,null))}function I(Y,$){Y.getRGB(ls,Mc(n)),i.buffers.color.setClear(ls.r,ls.g,ls.b,$,r)}function G(){S!==void 0&&(S.geometry.dispose(),S.material.dispose(),S=void 0),M!==void 0&&(M.geometry.dispose(),M.material.dispose(),M=void 0)}return{getClearColor:function(){return h},setClearColor:function(Y,$=1){h.set(Y),m=$,I(h,m)},getClearAlpha:function(){return m},setClearAlpha:function(Y){m=Y,I(h,m)},render:O,addToRenderList:P,dispose:G}}function jd(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=R(null);let o=s,r=!1;function h(U,j,it,tt,J){let B=!1;const F=w(tt,it,j);o!==F&&(o=F,M(o.object)),B=E(U,tt,it,J),B&&L(U,tt,it,J),J!==null&&t.update(J,n.ELEMENT_ARRAY_BUFFER),(B||r)&&(r=!1,$(U,j,it,tt),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function m(){return n.createVertexArray()}function M(U){return n.bindVertexArray(U)}function S(U){return n.deleteVertexArray(U)}function w(U,j,it){const tt=it.wireframe===!0;let J=i[U.id];J===void 0&&(J={},i[U.id]=J);let B=J[j.id];B===void 0&&(B={},J[j.id]=B);let F=B[tt];return F===void 0&&(F=R(m()),B[tt]=F),F}function R(U){const j=[],it=[],tt=[];for(let J=0;J<e;J++)j[J]=0,it[J]=0,tt[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:it,attributeDivisors:tt,object:U,attributes:{},index:null}}function E(U,j,it,tt){const J=o.attributes,B=j.attributes;let F=0;const N=it.getAttributes();for(const W in N)if(N[W].location>=0){const T=J[W];let A=B[W];if(A===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(A=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(A=U.instanceColor)),T===void 0||T.attribute!==A||A&&T.data!==A.data)return!0;F++}return o.attributesNum!==F||o.index!==tt}function L(U,j,it,tt){const J={},B=j.attributes;let F=0;const N=it.getAttributes();for(const W in N)if(N[W].location>=0){let T=B[W];T===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(T=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(T=U.instanceColor));const A={};A.attribute=T,T&&T.data&&(A.data=T.data),J[W]=A,F++}o.attributes=J,o.attributesNum=F,o.index=tt}function O(){const U=o.newAttributes;for(let j=0,it=U.length;j<it;j++)U[j]=0}function P(U){I(U,0)}function I(U,j){const it=o.newAttributes,tt=o.enabledAttributes,J=o.attributeDivisors;it[U]=1,tt[U]===0&&(n.enableVertexAttribArray(U),tt[U]=1),J[U]!==j&&(n.vertexAttribDivisor(U,j),J[U]=j)}function G(){const U=o.newAttributes,j=o.enabledAttributes;for(let it=0,tt=j.length;it<tt;it++)j[it]!==U[it]&&(n.disableVertexAttribArray(it),j[it]=0)}function Y(U,j,it,tt,J,B,F){F===!0?n.vertexAttribIPointer(U,j,it,J,B):n.vertexAttribPointer(U,j,it,tt,J,B)}function $(U,j,it,tt){O();const J=tt.attributes,B=it.getAttributes(),F=j.defaultAttributeValues;for(const N in B){const W=B[N];if(W.location>=0){let z=J[N];if(z===void 0&&(N==="instanceMatrix"&&U.instanceMatrix&&(z=U.instanceMatrix),N==="instanceColor"&&U.instanceColor&&(z=U.instanceColor)),z!==void 0){const T=z.normalized,A=z.itemSize,C=t.get(z);if(C===void 0)continue;const v=C.buffer,x=C.type,p=C.bytesPerElement,a=x===n.INT||x===n.UNSIGNED_INT||z.gpuType===v0;if(z.isInterleavedBufferAttribute){const l=z.data,c=l.stride,d=z.offset;if(l.isInstancedInterleavedBuffer){for(let f=0;f<W.locationSize;f++)I(W.location+f,l.meshPerAttribute);U.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=l.meshPerAttribute*l.count)}else for(let f=0;f<W.locationSize;f++)P(W.location+f);n.bindBuffer(n.ARRAY_BUFFER,v);for(let f=0;f<W.locationSize;f++)Y(W.location+f,A/W.locationSize,x,T,c*p,(d+A/W.locationSize*f)*p,a)}else{if(z.isInstancedBufferAttribute){for(let l=0;l<W.locationSize;l++)I(W.location+l,z.meshPerAttribute);U.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let l=0;l<W.locationSize;l++)P(W.location+l);n.bindBuffer(n.ARRAY_BUFFER,v);for(let l=0;l<W.locationSize;l++)Y(W.location+l,A/W.locationSize,x,T,A*p,A/W.locationSize*l*p,a)}}else if(F!==void 0){const T=F[N];if(T!==void 0)switch(T.length){case 2:n.vertexAttrib2fv(W.location,T);break;case 3:n.vertexAttrib3fv(W.location,T);break;case 4:n.vertexAttrib4fv(W.location,T);break;default:n.vertexAttrib1fv(W.location,T)}}}}G()}function ot(){Q();for(const U in i){const j=i[U];for(const it in j){const tt=j[it];for(const J in tt)S(tt[J].object),delete tt[J];delete j[it]}delete i[U]}}function K(U){if(i[U.id]===void 0)return;const j=i[U.id];for(const it in j){const tt=j[it];for(const J in tt)S(tt[J].object),delete tt[J];delete j[it]}delete i[U.id]}function X(U){for(const j in i){const it=i[j];if(it[U.id]===void 0)continue;const tt=it[U.id];for(const J in tt)S(tt[J].object),delete tt[J];delete it[U.id]}}function Q(){V(),r=!0,o!==s&&(o=s,M(o.object))}function V(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:h,reset:Q,resetDefaultState:V,dispose:ot,releaseStatesOfGeometry:K,releaseStatesOfProgram:X,initAttributes:O,enableAttribute:P,disableUnusedAttributes:G}}function qd(n,t,e){let i;function s(M){i=M}function o(M,S){n.drawArrays(i,M,S),e.update(S,i,1)}function r(M,S,w){w!==0&&(n.drawArraysInstanced(i,M,S,w),e.update(S,i,w))}function h(M,S,w){if(w===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,M,0,S,0,w);let E=0;for(let L=0;L<w;L++)E+=S[L];e.update(E,i,1)}function m(M,S,w,R){if(w===0)return;const E=t.get("WEBGL_multi_draw");if(E===null)for(let L=0;L<M.length;L++)r(M[L],S[L],R[L]);else{E.multiDrawArraysInstancedWEBGL(i,M,0,S,0,R,0,w);let L=0;for(let O=0;O<w;O++)L+=S[O]*R[O];e.update(L,i,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=h,this.renderMultiDrawInstances=m}function Yd(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const X=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(X.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(X){return!(X!==hn&&i.convert(X)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(X){const Q=X===qi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(X!==Nn&&i.convert(X)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&X!==Mn&&!Q)}function m(X){if(X==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";X="mediump"}return X==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let M=e.precision!==void 0?e.precision:"highp";const S=m(M);S!==M&&(qt("WebGLRenderer:",M,"not supported, using",S,"instead."),M=S);const w=e.logarithmicDepthBuffer===!0,R=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),E=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),L=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),O=n.getParameter(n.MAX_TEXTURE_SIZE),P=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),I=n.getParameter(n.MAX_VERTEX_ATTRIBS),G=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),Y=n.getParameter(n.MAX_VARYING_VECTORS),$=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),ot=L>0,K=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:m,textureFormatReadable:r,textureTypeReadable:h,precision:M,logarithmicDepthBuffer:w,reversedDepthBuffer:R,maxTextures:E,maxVertexTextures:L,maxTextureSize:O,maxCubemapSize:P,maxAttributes:I,maxVertexUniforms:G,maxVaryings:Y,maxFragmentUniforms:$,vertexTextures:ot,maxSamples:K}}function $d(n){const t=this;let e=null,i=0,s=!1,o=!1;const r=new ai,h=new Zt,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(w,R){const E=w.length!==0||R||i!==0||s;return s=R,i=w.length,E},this.beginShadows=function(){o=!0,S(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(w,R){e=S(w,R,0)},this.setState=function(w,R,E){const L=w.clippingPlanes,O=w.clipIntersection,P=w.clipShadows,I=n.get(w);if(!s||L===null||L.length===0||o&&!P)o?S(null):M();else{const G=o?0:i,Y=G*4;let $=I.clippingState||null;m.value=$,$=S(L,R,Y,E);for(let ot=0;ot!==Y;++ot)$[ot]=e[ot];I.clippingState=$,this.numIntersection=O?this.numPlanes:0,this.numPlanes+=G}};function M(){m.value!==e&&(m.value=e,m.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function S(w,R,E,L){const O=w!==null?w.length:0;let P=null;if(O!==0){if(P=m.value,L!==!0||P===null){const I=E+O*4,G=R.matrixWorldInverse;h.getNormalMatrix(G),(P===null||P.length<I)&&(P=new Float32Array(I));for(let Y=0,$=E;Y!==O;++Y,$+=4)r.copy(w[Y]).applyMatrix4(G,h),r.normal.toArray(P,$),P[$+3]=r.constant}m.value=P,m.needsUpdate=!0}return t.numPlanes=O,t.numIntersection=0,P}}function Zd(n){let t=new WeakMap;function e(r,h){return h===Lr?r.mapping=ki:h===Ir&&(r.mapping=Bi),r}function i(r){if(r&&r.isTexture){const h=r.mapping;if(h===Lr||h===Ir)if(t.has(r)){const m=t.get(r).texture;return e(m,r.mapping)}else{const m=r.image;if(m&&m.height>0){const M=new C1(m.height);return M.fromEquirectangularTexture(n,r),t.set(r,M),r.addEventListener("dispose",s),e(M.texture,r.mapping)}else return null}}return r}function s(r){const h=r.target;h.removeEventListener("dispose",s);const m=t.get(h);m!==void 0&&(t.delete(h),m.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}const qn=4,Ca=[.125,.215,.35,.446,.526,.582],fi=20,Kd=256,fo=new I0,Pa=new Tt;let lr=null,fr=0,ur=0,dr=!1;const Jd=new ht;class Da{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,o={}){const{size:r=256,position:h=Jd}=o;lr=this._renderer.getRenderTarget(),fr=this._renderer.getActiveCubeFace(),ur=this._renderer.getActiveMipmapLevel(),dr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(t,i,s,m,h),e>0&&this._blur(m,0,0,e),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ua(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ia(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(lr,fr,ur),this._renderer.xr.enabled=dr,t.scissorTest=!1,Li(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ki||t.mapping===Bi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),lr=this._renderer.getRenderTarget(),fr=this._renderer.getActiveCubeFace(),ur=this._renderer.getActiveMipmapLevel(),dr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ke,minFilter:ke,generateMipmaps:!1,type:qi,format:hn,colorSpace:Vi,depthBuffer:!1},s=La(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=La(t,e,i);const{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Qd(o)),this._blurMaterial=e2(o,t,e),this._ggxMaterial=t2(o,t,e)}return s}_compileMaterial(t){const e=new Gt(new Xt,t);this._renderer.compile(e,fo)}_sceneToCubeUV(t,e,i,s,o){const m=new on(90,1,e,i),M=[1,-1,1,1,1,1],S=[1,1,1,-1,-1,-1],w=this._renderer,R=w.autoClear,E=w.toneMapping;w.getClearColor(Pa),w.toneMapping=Yn,w.autoClear=!1,w.state.buffers.depth.getReversed()&&(w.setRenderTarget(s),w.clearDepth(),w.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Gt(new Ji,new Ps({name:"PMREM.Background",side:De,depthWrite:!1,depthTest:!1})));const O=this._backgroundBox,P=O.material;let I=!1;const G=t.background;G?G.isColor&&(P.color.copy(G),t.background=null,I=!0):(P.color.copy(Pa),I=!0);for(let Y=0;Y<6;Y++){const $=Y%3;$===0?(m.up.set(0,M[Y],0),m.position.set(o.x,o.y,o.z),m.lookAt(o.x+S[Y],o.y,o.z)):$===1?(m.up.set(0,0,M[Y]),m.position.set(o.x,o.y,o.z),m.lookAt(o.x,o.y+S[Y],o.z)):(m.up.set(0,M[Y],0),m.position.set(o.x,o.y,o.z),m.lookAt(o.x,o.y,o.z+S[Y]));const ot=this._cubeSize;Li(s,$*ot,Y>2?ot:0,ot,ot),w.setRenderTarget(s),I&&w.render(O,m),w.render(t,m)}w.toneMapping=E,w.autoClear=R,t.background=G}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===ki||t.mapping===Bi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ua()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ia());const o=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=o;const h=o.uniforms;h.envMap.value=t;const m=this._cubeSize;Li(e,0,0,3*m,2*m),i.setRenderTarget(e),i.render(r,fo)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodMeshes.length;for(let o=1;o<s;o++)this._applyGGXFilter(t,o-1,o);e.autoClear=i}_applyGGXFilter(t,e,i){const s=this._renderer,o=this._pingPongRenderTarget,r=this._ggxMaterial,h=this._lodMeshes[i];h.material=r;const m=r.uniforms,M=i/(this._lodMeshes.length-1),S=e/(this._lodMeshes.length-1),w=Math.sqrt(M*M-S*S),R=.05+M*.95,E=w*R,{_lodMax:L}=this,O=this._sizeLods[i],P=3*O*(i>L-qn?i-L+qn:0),I=4*(this._cubeSize-O);m.envMap.value=t.texture,m.roughness.value=E,m.mipInt.value=L-e,Li(o,P,I,3*O,2*O),s.setRenderTarget(o),s.render(h,fo),m.envMap.value=o.texture,m.roughness.value=0,m.mipInt.value=L-i,Li(t,P,I,3*O,2*O),s.setRenderTarget(t),s.render(h,fo)}_blur(t,e,i,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,s,"latitudinal",o),this._halfBlur(r,t,i,i,s,"longitudinal",o)}_halfBlur(t,e,i,s,o,r,h){const m=this._renderer,M=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&_e("blur direction must be either latitudinal or longitudinal!");const S=3,w=this._lodMeshes[s];w.material=M;const R=M.uniforms,E=this._sizeLods[i]-1,L=isFinite(o)?Math.PI/(2*E):2*Math.PI/(2*fi-1),O=o/L,P=isFinite(o)?1+Math.floor(S*O):fi;P>fi&&qt(`sigmaRadians, ${o}, is too large and will clip, as it requested ${P} samples when the maximum is set to ${fi}`);const I=[];let G=0;for(let X=0;X<fi;++X){const Q=X/O,V=Math.exp(-Q*Q/2);I.push(V),X===0?G+=V:X<P&&(G+=2*V)}for(let X=0;X<I.length;X++)I[X]=I[X]/G;R.envMap.value=t.texture,R.samples.value=P,R.weights.value=I,R.latitudinal.value=r==="latitudinal",h&&(R.poleAxis.value=h);const{_lodMax:Y}=this;R.dTheta.value=L,R.mipInt.value=Y-i;const $=this._sizeLods[s],ot=3*$*(s>Y-qn?s-Y+qn:0),K=4*(this._cubeSize-$);Li(e,ot,K,3*$,2*$),m.setRenderTarget(e),m.render(w,fo)}}function Qd(n){const t=[],e=[],i=[];let s=n;const o=n-qn+1+Ca.length;for(let r=0;r<o;r++){const h=Math.pow(2,s);t.push(h);let m=1/h;r>n-qn?m=Ca[r-n+qn-1]:r===0&&(m=0),e.push(m);const M=1/(h-2),S=-M,w=1+M,R=[S,S,w,S,w,w,S,S,w,w,S,w],E=6,L=6,O=3,P=2,I=1,G=new Float32Array(O*L*E),Y=new Float32Array(P*L*E),$=new Float32Array(I*L*E);for(let K=0;K<E;K++){const X=K%3*2/3-1,Q=K>2?0:-1,V=[X,Q,0,X+2/3,Q,0,X+2/3,Q+1,0,X,Q,0,X+2/3,Q+1,0,X,Q+1,0];G.set(V,O*L*K),Y.set(R,P*L*K);const U=[K,K,K,K,K,K];$.set(U,I*L*K)}const ot=new Xt;ot.setAttribute("position",new He(G,O)),ot.setAttribute("uv",new He(Y,P)),ot.setAttribute("faceIndex",new He($,I)),i.push(new Gt(ot,null)),s>qn&&s--}return{lodMeshes:i,sizeLods:t,sigmas:e}}function La(n,t,e){const i=new Fn(n,t,e);return i.texture.mapping=Rs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Li(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function t2(n,t,e){return new ye({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Kd,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Is(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function e2(n,t,e){const i=new Float32Array(fi),s=new ht(0,1,0);return new ye({name:"SphericalGaussianBlur",defines:{n:fi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Is(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function Ia(){return new ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Is(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function Ua(){return new ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Is(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function Is(){return`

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
	`}function n2(n){let t=new WeakMap,e=null;function i(h){if(h&&h.isTexture){const m=h.mapping,M=m===Lr||m===Ir,S=m===ki||m===Bi;if(M||S){let w=t.get(h);const R=w!==void 0?w.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==R)return e===null&&(e=new Da(n)),w=M?e.fromEquirectangular(h,w):e.fromCubemap(h,w),w.texture.pmremVersion=h.pmremVersion,t.set(h,w),w.texture;if(w!==void 0)return w.texture;{const E=h.image;return M&&E&&E.height>0||S&&E&&s(E)?(e===null&&(e=new Da(n)),w=M?e.fromEquirectangular(h):e.fromCubemap(h),w.texture.pmremVersion=h.pmremVersion,t.set(h,w),h.addEventListener("dispose",o),w.texture):null}}}return h}function s(h){let m=0;const M=6;for(let S=0;S<M;S++)h[S]!==void 0&&m++;return m===M}function o(h){const m=h.target;m.removeEventListener("dispose",o);const M=t.get(m);M!==void 0&&(t.delete(m),M.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function i2(n){const t={};function e(i){if(t[i]!==void 0)return t[i];const s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Ro("WebGLRenderer: "+i+" extension not supported."),s}}}function o2(n,t,e,i){const s={},o=new WeakMap;function r(w){const R=w.target;R.index!==null&&t.remove(R.index);for(const L in R.attributes)t.remove(R.attributes[L]);R.removeEventListener("dispose",r),delete s[R.id];const E=o.get(R);E&&(t.remove(E),o.delete(R)),i.releaseStatesOfGeometry(R),R.isInstancedBufferGeometry===!0&&delete R._maxInstanceCount,e.memory.geometries--}function h(w,R){return s[R.id]===!0||(R.addEventListener("dispose",r),s[R.id]=!0,e.memory.geometries++),R}function m(w){const R=w.attributes;for(const E in R)t.update(R[E],n.ARRAY_BUFFER)}function M(w){const R=[],E=w.index,L=w.attributes.position;let O=0;if(E!==null){const G=E.array;O=E.version;for(let Y=0,$=G.length;Y<$;Y+=3){const ot=G[Y+0],K=G[Y+1],X=G[Y+2];R.push(ot,K,K,X,X,ot)}}else if(L!==void 0){const G=L.array;O=L.version;for(let Y=0,$=G.length/3-1;Y<$;Y+=3){const ot=Y+0,K=Y+1,X=Y+2;R.push(ot,K,K,X,X,ot)}}else return;const P=new(pc(R)?bc:vc)(R,1);P.version=O;const I=o.get(w);I&&t.remove(I),o.set(w,P)}function S(w){const R=o.get(w);if(R){const E=w.index;E!==null&&R.version<E.version&&M(w)}else M(w);return o.get(w)}return{get:h,update:m,getWireframeAttribute:S}}function s2(n,t,e){let i;function s(R){i=R}let o,r;function h(R){o=R.type,r=R.bytesPerElement}function m(R,E){n.drawElements(i,E,o,R*r),e.update(E,i,1)}function M(R,E,L){L!==0&&(n.drawElementsInstanced(i,E,o,R*r,L),e.update(E,i,L))}function S(R,E,L){if(L===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,E,0,o,R,0,L);let P=0;for(let I=0;I<L;I++)P+=E[I];e.update(P,i,1)}function w(R,E,L,O){if(L===0)return;const P=t.get("WEBGL_multi_draw");if(P===null)for(let I=0;I<R.length;I++)M(R[I]/r,E[I],O[I]);else{P.multiDrawElementsInstancedWEBGL(i,E,0,o,R,0,O,0,L);let I=0;for(let G=0;G<L;G++)I+=E[G]*O[G];e.update(I,i,1)}}this.setMode=s,this.setIndex=h,this.render=m,this.renderInstances=M,this.renderMultiDraw=S,this.renderMultiDrawInstances=w}function r2(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,h){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=h*(o/3);break;case n.LINES:e.lines+=h*(o/2);break;case n.LINE_STRIP:e.lines+=h*(o-1);break;case n.LINE_LOOP:e.lines+=h*o;break;case n.POINTS:e.points+=h*o;break;default:_e("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function a2(n,t,e){const i=new WeakMap,s=new ve;function o(r,h,m){const M=r.morphTargetInfluences,S=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,w=S!==void 0?S.length:0;let R=i.get(h);if(R===void 0||R.count!==w){let U=function(){Q.dispose(),i.delete(h),h.removeEventListener("dispose",U)};var E=U;R!==void 0&&R.texture.dispose();const L=h.morphAttributes.position!==void 0,O=h.morphAttributes.normal!==void 0,P=h.morphAttributes.color!==void 0,I=h.morphAttributes.position||[],G=h.morphAttributes.normal||[],Y=h.morphAttributes.color||[];let $=0;L===!0&&($=1),O===!0&&($=2),P===!0&&($=3);let ot=h.attributes.position.count*$,K=1;ot>t.maxTextureSize&&(K=Math.ceil(ot/t.maxTextureSize),ot=t.maxTextureSize);const X=new Float32Array(ot*K*4*w),Q=new xc(X,ot,K,w);Q.type=Mn,Q.needsUpdate=!0;const V=$*4;for(let j=0;j<w;j++){const it=I[j],tt=G[j],J=Y[j],B=ot*K*4*j;for(let F=0;F<it.count;F++){const N=F*V;L===!0&&(s.fromBufferAttribute(it,F),X[B+N+0]=s.x,X[B+N+1]=s.y,X[B+N+2]=s.z,X[B+N+3]=0),O===!0&&(s.fromBufferAttribute(tt,F),X[B+N+4]=s.x,X[B+N+5]=s.y,X[B+N+6]=s.z,X[B+N+7]=0),P===!0&&(s.fromBufferAttribute(J,F),X[B+N+8]=s.x,X[B+N+9]=s.y,X[B+N+10]=s.z,X[B+N+11]=J.itemSize===4?s.w:1)}}R={count:w,texture:Q,size:new Jt(ot,K)},i.set(h,R),h.addEventListener("dispose",U)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)m.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let L=0;for(let P=0;P<M.length;P++)L+=M[P];const O=h.morphTargetsRelative?1:1-L;m.getUniforms().setValue(n,"morphTargetBaseInfluence",O),m.getUniforms().setValue(n,"morphTargetInfluences",M)}m.getUniforms().setValue(n,"morphTargetsTexture",R.texture,e),m.getUniforms().setValue(n,"morphTargetsTextureSize",R.size)}return{update:o}}function c2(n,t,e,i){let s=new WeakMap;function o(m){const M=i.render.frame,S=m.geometry,w=t.get(m,S);if(s.get(w)!==M&&(t.update(w),s.set(w,M)),m.isInstancedMesh&&(m.hasEventListener("dispose",h)===!1&&m.addEventListener("dispose",h),s.get(m)!==M&&(e.update(m.instanceMatrix,n.ARRAY_BUFFER),m.instanceColor!==null&&e.update(m.instanceColor,n.ARRAY_BUFFER),s.set(m,M))),m.isSkinnedMesh){const R=m.skeleton;s.get(R)!==M&&(R.update(),s.set(R,M))}return w}function r(){s=new WeakMap}function h(m){const M=m.target;M.removeEventListener("dispose",h),e.remove(M.instanceMatrix),M.instanceColor!==null&&e.remove(M.instanceColor)}return{update:o,dispose:r}}const Ic=new Be,Na=new P0(1,1),Uc=new xc,Nc=new h1,Fc=new Ec,Fa=[],Oa=[],ka=new Float32Array(16),Ba=new Float32Array(9),za=new Float32Array(4);function to(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=Fa[s];if(o===void 0&&(o=new Float32Array(s),Fa[s]=o),t!==0){i.toArray(o,0);for(let r=1,h=0;r!==t;++r)h+=e,n[r].toArray(o,h)}return o}function Ee(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Te(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Us(n,t){let e=Oa[t];e===void 0&&(e=new Int32Array(t),Oa[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function l2(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function f2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;n.uniform2fv(this.addr,t),Te(e,t)}}function u2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;n.uniform3fv(this.addr,t),Te(e,t)}}function d2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;n.uniform4fv(this.addr,t),Te(e,t)}}function h2(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ee(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,i))return;za.set(i),n.uniformMatrix2fv(this.addr,!1,za),Te(e,i)}}function p2(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ee(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,i))return;Ba.set(i),n.uniformMatrix3fv(this.addr,!1,Ba),Te(e,i)}}function x2(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ee(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,i))return;ka.set(i),n.uniformMatrix4fv(this.addr,!1,ka),Te(e,i)}}function m2(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function g2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;n.uniform2iv(this.addr,t),Te(e,t)}}function _2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;n.uniform3iv(this.addr,t),Te(e,t)}}function v2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;n.uniform4iv(this.addr,t),Te(e,t)}}function b2(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function M2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;n.uniform2uiv(this.addr,t),Te(e,t)}}function S2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;n.uniform3uiv(this.addr,t),Te(e,t)}}function y2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;n.uniform4uiv(this.addr,t),Te(e,t)}}function E2(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(Na.compareFunction=hc,o=Na):o=Ic,e.setTexture2D(t||o,s)}function T2(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Nc,s)}function w2(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Fc,s)}function A2(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Uc,s)}function R2(n){switch(n){case 5126:return l2;case 35664:return f2;case 35665:return u2;case 35666:return d2;case 35674:return h2;case 35675:return p2;case 35676:return x2;case 5124:case 35670:return m2;case 35667:case 35671:return g2;case 35668:case 35672:return _2;case 35669:case 35673:return v2;case 5125:return b2;case 36294:return M2;case 36295:return S2;case 36296:return y2;case 35678:case 36198:case 36298:case 36306:case 35682:return E2;case 35679:case 36299:case 36307:return T2;case 35680:case 36300:case 36308:case 36293:return w2;case 36289:case 36303:case 36311:case 36292:return A2}}function C2(n,t){n.uniform1fv(this.addr,t)}function P2(n,t){const e=to(t,this.size,2);n.uniform2fv(this.addr,e)}function D2(n,t){const e=to(t,this.size,3);n.uniform3fv(this.addr,e)}function L2(n,t){const e=to(t,this.size,4);n.uniform4fv(this.addr,e)}function I2(n,t){const e=to(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function U2(n,t){const e=to(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function N2(n,t){const e=to(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function F2(n,t){n.uniform1iv(this.addr,t)}function O2(n,t){n.uniform2iv(this.addr,t)}function k2(n,t){n.uniform3iv(this.addr,t)}function B2(n,t){n.uniform4iv(this.addr,t)}function z2(n,t){n.uniform1uiv(this.addr,t)}function V2(n,t){n.uniform2uiv(this.addr,t)}function G2(n,t){n.uniform3uiv(this.addr,t)}function H2(n,t){n.uniform4uiv(this.addr,t)}function W2(n,t,e){const i=this.cache,s=t.length,o=Us(e,s);Ee(i,o)||(n.uniform1iv(this.addr,o),Te(i,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Ic,o[r])}function X2(n,t,e){const i=this.cache,s=t.length,o=Us(e,s);Ee(i,o)||(n.uniform1iv(this.addr,o),Te(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Nc,o[r])}function j2(n,t,e){const i=this.cache,s=t.length,o=Us(e,s);Ee(i,o)||(n.uniform1iv(this.addr,o),Te(i,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Fc,o[r])}function q2(n,t,e){const i=this.cache,s=t.length,o=Us(e,s);Ee(i,o)||(n.uniform1iv(this.addr,o),Te(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Uc,o[r])}function Y2(n){switch(n){case 5126:return C2;case 35664:return P2;case 35665:return D2;case 35666:return L2;case 35674:return I2;case 35675:return U2;case 35676:return N2;case 5124:case 35670:return F2;case 35667:case 35671:return O2;case 35668:case 35672:return k2;case 35669:case 35673:return B2;case 5125:return z2;case 36294:return V2;case 36295:return G2;case 36296:return H2;case 35678:case 36198:case 36298:case 36306:case 35682:return W2;case 35679:case 36299:case 36307:return X2;case 35680:case 36300:case 36308:case 36293:return j2;case 36289:case 36303:case 36311:case 36292:return q2}}class $2{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=R2(e.type)}}class Z2{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y2(e.type)}}class K2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const h=s[o];h.setValue(t,e[h.id],i)}}}const hr=/(\w+)(\])?(\[|\.)?/g;function Va(n,t){n.seq.push(t),n.map[t.id]=t}function J2(n,t,e){const i=n.name,s=i.length;for(hr.lastIndex=0;;){const o=hr.exec(i),r=hr.lastIndex;let h=o[1];const m=o[2]==="]",M=o[3];if(m&&(h=h|0),M===void 0||M==="["&&r+2===s){Va(e,M===void 0?new $2(h,n,t):new Z2(h,n,t));break}else{let w=e.map[h];w===void 0&&(w=new K2(h),Va(e,w)),e=w}}}class vs{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);J2(o,r,this)}}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){const h=e[o],m=i[h.id];m.needsUpdate!==!1&&h.setValue(t,m.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function Ga(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Q2=37297;let th=0;function eh(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const h=r+1;i.push(`${h===t?">":" "} ${h}: ${e[r]}`)}return i.join(`
`)}const Ha=new Zt;function nh(n){ie._getMatrix(Ha,ie.workingColorSpace,n);const t=`mat3( ${Ha.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(n)){case bs:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Wa(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const h=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+eh(n.getShaderSource(t),h)}else return o}function ih(n,t){const e=nh(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function oh(n,t){let e;switch(t){case Tl:e="Linear";break;case wl:e="Reinhard";break;case Al:e="Cineon";break;case Rl:e="ACESFilmic";break;case Pl:e="AgX";break;case Dl:e="Neutral";break;case Cl:e="Custom";break;default:qt("WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const fs=new ht;function sh(){ie.getLuminanceCoefficients(fs);const n=fs.x.toFixed(4),t=fs.y.toFixed(4),e=fs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rh(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_o).join(`
`)}function ah(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ch(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),r=o.name;let h=1;o.type===n.FLOAT_MAT2&&(h=2),o.type===n.FLOAT_MAT3&&(h=3),o.type===n.FLOAT_MAT4&&(h=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:h}}return e}function _o(n){return n!==""}function Xa(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ja(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const lh=/^[ \t]*#include +<([\w\d./]+)>/gm;function d0(n){return n.replace(lh,uh)}const fh=new Map;function uh(n,t){let e=Kt[t];if(e===void 0){const i=fh.get(t);if(i!==void 0)e=Kt[i],qt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return d0(e)}const dh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qa(n){return n.replace(dh,hh)}function hh(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Ya(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ph(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===sc?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===ol?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Pn&&(t="SHADOWMAP_TYPE_VSM"),t}function xh(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ki:case Bi:t="ENVMAP_TYPE_CUBE";break;case Rs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mh(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Bi&&(t="ENVMAP_MODE_REFRACTION"),t}function gh(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case _0:t="ENVMAP_BLENDING_MULTIPLY";break;case yl:t="ENVMAP_BLENDING_MIX";break;case El:t="ENVMAP_BLENDING_ADD";break}return t}function _h(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function vh(n,t,e,i){const s=n.getContext(),o=e.defines;let r=e.vertexShader,h=e.fragmentShader;const m=ph(e),M=xh(e),S=mh(e),w=gh(e),R=_h(e),E=rh(e),L=ah(o),O=s.createProgram();let P,I,G=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(P=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,L].filter(_o).join(`
`),P.length>0&&(P+=`
`),I=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,L].filter(_o).join(`
`),I.length>0&&(I+=`
`)):(P=[Ya(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,L,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+S:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+m:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_o).join(`
`),I=[Ya(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,L,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+M:"",e.envMap?"#define "+S:"",e.envMap?"#define "+w:"",R?"#define CUBEUV_TEXEL_WIDTH "+R.texelWidth:"",R?"#define CUBEUV_TEXEL_HEIGHT "+R.texelHeight:"",R?"#define CUBEUV_MAX_MIP "+R.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+m:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Yn?oh("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,ih("linearToOutputTexel",e.outputColorSpace),sh(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_o).join(`
`)),r=d0(r),r=Xa(r,e),r=ja(r,e),h=d0(h),h=Xa(h,e),h=ja(h,e),r=qa(r),h=qa(h),e.isRawShaderMaterial!==!0&&(G=`#version 300 es
`,P=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+P,I=["#define varying in",e.glslVersion===Q0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Q0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+I);const Y=G+P+r,$=G+I+h,ot=Ga(s,s.VERTEX_SHADER,Y),K=Ga(s,s.FRAGMENT_SHADER,$);s.attachShader(O,ot),s.attachShader(O,K),e.index0AttributeName!==void 0?s.bindAttribLocation(O,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(O,0,"position"),s.linkProgram(O);function X(j){if(n.debug.checkShaderErrors){const it=s.getProgramInfoLog(O)||"",tt=s.getShaderInfoLog(ot)||"",J=s.getShaderInfoLog(K)||"",B=it.trim(),F=tt.trim(),N=J.trim();let W=!0,z=!0;if(s.getProgramParameter(O,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,O,ot,K);else{const T=Wa(s,ot,"vertex"),A=Wa(s,K,"fragment");_e("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(O,s.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+B+`
`+T+`
`+A)}else B!==""?qt("WebGLProgram: Program Info Log:",B):(F===""||N==="")&&(z=!1);z&&(j.diagnostics={runnable:W,programLog:B,vertexShader:{log:F,prefix:P},fragmentShader:{log:N,prefix:I}})}s.deleteShader(ot),s.deleteShader(K),Q=new vs(s,O),V=ch(s,O)}let Q;this.getUniforms=function(){return Q===void 0&&X(this),Q};let V;this.getAttributes=function(){return V===void 0&&X(this),V};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(O,Q2)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(O),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=th++,this.cacheKey=t,this.usedTimes=1,this.program=O,this.vertexShader=ot,this.fragmentShader=K,this}let bh=0;class Mh{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Sh(t),e.set(t,i)),i}}class Sh{constructor(t){this.id=bh++,this.code=t,this.usedTimes=0}}function yh(n,t,e,i,s,o,r){const h=new gc,m=new Mh,M=new Set,S=[],w=s.logarithmicDepthBuffer,R=s.vertexTextures;let E=s.precision;const L={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function O(V){return M.add(V),V===0?"uv":`uv${V}`}function P(V,U,j,it,tt){const J=it.fog,B=tt.geometry,F=V.isMeshStandardMaterial?it.environment:null,N=(V.isMeshStandardMaterial?e:t).get(V.envMap||F),W=N&&N.mapping===Rs?N.image.height:null,z=L[V.type];V.precision!==null&&(E=s.getMaxPrecision(V.precision),E!==V.precision&&qt("WebGLProgram.getParameters:",V.precision,"not supported, using",E,"instead."));const T=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,A=T!==void 0?T.length:0;let C=0;B.morphAttributes.position!==void 0&&(C=1),B.morphAttributes.normal!==void 0&&(C=2),B.morphAttributes.color!==void 0&&(C=3);let v,x,p,a;if(z){const ae=vn[z];v=ae.vertexShader,x=ae.fragmentShader}else v=V.vertexShader,x=V.fragmentShader,m.update(V),p=m.getVertexShaderID(V),a=m.getFragmentShaderID(V);const l=n.getRenderTarget(),c=n.state.buffers.depth.getReversed(),d=tt.isInstancedMesh===!0,f=tt.isBatchedMesh===!0,u=!!V.map,g=!!V.matcap,_=!!N,y=!!V.aoMap,b=!!V.lightMap,D=!!V.bumpMap,H=!!V.normalMap,k=!!V.displacementMap,q=!!V.emissiveMap,et=!!V.metalnessMap,st=!!V.roughnessMap,rt=V.anisotropy>0,nt=V.clearcoat>0,Z=V.dispersion>0,at=V.iridescence>0,lt=V.sheen>0,ft=V.transmission>0,ut=rt&&!!V.anisotropyMap,bt=nt&&!!V.clearcoatMap,vt=nt&&!!V.clearcoatNormalMap,wt=nt&&!!V.clearcoatRoughnessMap,St=at&&!!V.iridescenceMap,_t=at&&!!V.iridescenceThicknessMap,yt=lt&&!!V.sheenColorMap,It=lt&&!!V.sheenRoughnessMap,Bt=!!V.specularMap,Nt=!!V.specularColorMap,jt=!!V.specularIntensityMap,dt=ft&&!!V.transmissionMap,Lt=ft&&!!V.thicknessMap,Ct=!!V.gradientMap,Pt=!!V.alphaMap,Et=V.alphaTest>0,Mt=!!V.alphaHash,Ot=!!V.extensions;let Yt=Yn;V.toneMapped&&(l===null||l.isXRRenderTarget===!0)&&(Yt=n.toneMapping);const ue={shaderID:z,shaderType:V.type,shaderName:V.name,vertexShader:v,fragmentShader:x,defines:V.defines,customVertexShaderID:p,customFragmentShaderID:a,isRawShaderMaterial:V.isRawShaderMaterial===!0,glslVersion:V.glslVersion,precision:E,batching:f,batchingColor:f&&tt._colorsTexture!==null,instancing:d,instancingColor:d&&tt.instanceColor!==null,instancingMorph:d&&tt.morphTexture!==null,supportsVertexTextures:R,outputColorSpace:l===null?n.outputColorSpace:l.isXRRenderTarget===!0?l.texture.colorSpace:Vi,alphaToCoverage:!!V.alphaToCoverage,map:u,matcap:g,envMap:_,envMapMode:_&&N.mapping,envMapCubeUVHeight:W,aoMap:y,lightMap:b,bumpMap:D,normalMap:H,displacementMap:R&&k,emissiveMap:q,normalMapObjectSpace:H&&V.normalMapType===Nl,normalMapTangentSpace:H&&V.normalMapType===w0,metalnessMap:et,roughnessMap:st,anisotropy:rt,anisotropyMap:ut,clearcoat:nt,clearcoatMap:bt,clearcoatNormalMap:vt,clearcoatRoughnessMap:wt,dispersion:Z,iridescence:at,iridescenceMap:St,iridescenceThicknessMap:_t,sheen:lt,sheenColorMap:yt,sheenRoughnessMap:It,specularMap:Bt,specularColorMap:Nt,specularIntensityMap:jt,transmission:ft,transmissionMap:dt,thicknessMap:Lt,gradientMap:Ct,opaque:V.transparent===!1&&V.blending===Ui&&V.alphaToCoverage===!1,alphaMap:Pt,alphaTest:Et,alphaHash:Mt,combine:V.combine,mapUv:u&&O(V.map.channel),aoMapUv:y&&O(V.aoMap.channel),lightMapUv:b&&O(V.lightMap.channel),bumpMapUv:D&&O(V.bumpMap.channel),normalMapUv:H&&O(V.normalMap.channel),displacementMapUv:k&&O(V.displacementMap.channel),emissiveMapUv:q&&O(V.emissiveMap.channel),metalnessMapUv:et&&O(V.metalnessMap.channel),roughnessMapUv:st&&O(V.roughnessMap.channel),anisotropyMapUv:ut&&O(V.anisotropyMap.channel),clearcoatMapUv:bt&&O(V.clearcoatMap.channel),clearcoatNormalMapUv:vt&&O(V.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&O(V.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&O(V.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&O(V.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&O(V.sheenColorMap.channel),sheenRoughnessMapUv:It&&O(V.sheenRoughnessMap.channel),specularMapUv:Bt&&O(V.specularMap.channel),specularColorMapUv:Nt&&O(V.specularColorMap.channel),specularIntensityMapUv:jt&&O(V.specularIntensityMap.channel),transmissionMapUv:dt&&O(V.transmissionMap.channel),thicknessMapUv:Lt&&O(V.thicknessMap.channel),alphaMapUv:Pt&&O(V.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(H||rt),vertexColors:V.vertexColors,vertexAlphas:V.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:tt.isPoints===!0&&!!B.attributes.uv&&(u||Pt),fog:!!J,useFog:V.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:V.flatShading===!0&&V.wireframe===!1,sizeAttenuation:V.sizeAttenuation===!0,logarithmicDepthBuffer:w,reversedDepthBuffer:c,skinning:tt.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:A,morphTextureStride:C,numDirLights:U.directional.length,numPointLights:U.point.length,numSpotLights:U.spot.length,numSpotLightMaps:U.spotLightMap.length,numRectAreaLights:U.rectArea.length,numHemiLights:U.hemi.length,numDirLightShadows:U.directionalShadowMap.length,numPointLightShadows:U.pointShadowMap.length,numSpotLightShadows:U.spotShadowMap.length,numSpotLightShadowsWithMaps:U.numSpotLightShadowsWithMaps,numLightProbes:U.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:V.dithering,shadowMapEnabled:n.shadowMap.enabled&&j.length>0,shadowMapType:n.shadowMap.type,toneMapping:Yt,decodeVideoTexture:u&&V.map.isVideoTexture===!0&&ie.getTransfer(V.map.colorSpace)===le,decodeVideoTextureEmissive:q&&V.emissiveMap.isVideoTexture===!0&&ie.getTransfer(V.emissiveMap.colorSpace)===le,premultipliedAlpha:V.premultipliedAlpha,doubleSided:V.side===$t,flipSided:V.side===De,useDepthPacking:V.depthPacking>=0,depthPacking:V.depthPacking||0,index0AttributeName:V.index0AttributeName,extensionClipCullDistance:Ot&&V.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&V.extensions.multiDraw===!0||f)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:V.customProgramCacheKey()};return ue.vertexUv1s=M.has(1),ue.vertexUv2s=M.has(2),ue.vertexUv3s=M.has(3),M.clear(),ue}function I(V){const U=[];if(V.shaderID?U.push(V.shaderID):(U.push(V.customVertexShaderID),U.push(V.customFragmentShaderID)),V.defines!==void 0)for(const j in V.defines)U.push(j),U.push(V.defines[j]);return V.isRawShaderMaterial===!1&&(G(U,V),Y(U,V),U.push(n.outputColorSpace)),U.push(V.customProgramCacheKey),U.join()}function G(V,U){V.push(U.precision),V.push(U.outputColorSpace),V.push(U.envMapMode),V.push(U.envMapCubeUVHeight),V.push(U.mapUv),V.push(U.alphaMapUv),V.push(U.lightMapUv),V.push(U.aoMapUv),V.push(U.bumpMapUv),V.push(U.normalMapUv),V.push(U.displacementMapUv),V.push(U.emissiveMapUv),V.push(U.metalnessMapUv),V.push(U.roughnessMapUv),V.push(U.anisotropyMapUv),V.push(U.clearcoatMapUv),V.push(U.clearcoatNormalMapUv),V.push(U.clearcoatRoughnessMapUv),V.push(U.iridescenceMapUv),V.push(U.iridescenceThicknessMapUv),V.push(U.sheenColorMapUv),V.push(U.sheenRoughnessMapUv),V.push(U.specularMapUv),V.push(U.specularColorMapUv),V.push(U.specularIntensityMapUv),V.push(U.transmissionMapUv),V.push(U.thicknessMapUv),V.push(U.combine),V.push(U.fogExp2),V.push(U.sizeAttenuation),V.push(U.morphTargetsCount),V.push(U.morphAttributeCount),V.push(U.numDirLights),V.push(U.numPointLights),V.push(U.numSpotLights),V.push(U.numSpotLightMaps),V.push(U.numHemiLights),V.push(U.numRectAreaLights),V.push(U.numDirLightShadows),V.push(U.numPointLightShadows),V.push(U.numSpotLightShadows),V.push(U.numSpotLightShadowsWithMaps),V.push(U.numLightProbes),V.push(U.shadowMapType),V.push(U.toneMapping),V.push(U.numClippingPlanes),V.push(U.numClipIntersection),V.push(U.depthPacking)}function Y(V,U){h.disableAll(),U.supportsVertexTextures&&h.enable(0),U.instancing&&h.enable(1),U.instancingColor&&h.enable(2),U.instancingMorph&&h.enable(3),U.matcap&&h.enable(4),U.envMap&&h.enable(5),U.normalMapObjectSpace&&h.enable(6),U.normalMapTangentSpace&&h.enable(7),U.clearcoat&&h.enable(8),U.iridescence&&h.enable(9),U.alphaTest&&h.enable(10),U.vertexColors&&h.enable(11),U.vertexAlphas&&h.enable(12),U.vertexUv1s&&h.enable(13),U.vertexUv2s&&h.enable(14),U.vertexUv3s&&h.enable(15),U.vertexTangents&&h.enable(16),U.anisotropy&&h.enable(17),U.alphaHash&&h.enable(18),U.batching&&h.enable(19),U.dispersion&&h.enable(20),U.batchingColor&&h.enable(21),U.gradientMap&&h.enable(22),V.push(h.mask),h.disableAll(),U.fog&&h.enable(0),U.useFog&&h.enable(1),U.flatShading&&h.enable(2),U.logarithmicDepthBuffer&&h.enable(3),U.reversedDepthBuffer&&h.enable(4),U.skinning&&h.enable(5),U.morphTargets&&h.enable(6),U.morphNormals&&h.enable(7),U.morphColors&&h.enable(8),U.premultipliedAlpha&&h.enable(9),U.shadowMapEnabled&&h.enable(10),U.doubleSided&&h.enable(11),U.flipSided&&h.enable(12),U.useDepthPacking&&h.enable(13),U.dithering&&h.enable(14),U.transmission&&h.enable(15),U.sheen&&h.enable(16),U.opaque&&h.enable(17),U.pointsUvs&&h.enable(18),U.decodeVideoTexture&&h.enable(19),U.decodeVideoTextureEmissive&&h.enable(20),U.alphaToCoverage&&h.enable(21),V.push(h.mask)}function $(V){const U=L[V.type];let j;if(U){const it=vn[U];j=Sc.clone(it.uniforms)}else j=V.uniforms;return j}function ot(V,U){let j;for(let it=0,tt=S.length;it<tt;it++){const J=S[it];if(J.cacheKey===U){j=J,++j.usedTimes;break}}return j===void 0&&(j=new vh(n,U,V,o),S.push(j)),j}function K(V){if(--V.usedTimes===0){const U=S.indexOf(V);S[U]=S[S.length-1],S.pop(),V.destroy()}}function X(V){m.remove(V)}function Q(){m.dispose()}return{getParameters:P,getProgramCacheKey:I,getUniforms:$,acquireProgram:ot,releaseProgram:K,releaseShaderCache:X,programs:S,dispose:Q}}function Eh(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let h=n.get(r);return h===void 0&&(h={},n.set(r,h)),h}function i(r){n.delete(r)}function s(r,h,m){n.get(r)[h]=m}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function Th(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function $a(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Za(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(w,R,E,L,O,P){let I=n[t];return I===void 0?(I={id:w.id,object:w,geometry:R,material:E,groupOrder:L,renderOrder:w.renderOrder,z:O,group:P},n[t]=I):(I.id=w.id,I.object=w,I.geometry=R,I.material=E,I.groupOrder=L,I.renderOrder=w.renderOrder,I.z=O,I.group=P),t++,I}function h(w,R,E,L,O,P){const I=r(w,R,E,L,O,P);E.transmission>0?i.push(I):E.transparent===!0?s.push(I):e.push(I)}function m(w,R,E,L,O,P){const I=r(w,R,E,L,O,P);E.transmission>0?i.unshift(I):E.transparent===!0?s.unshift(I):e.unshift(I)}function M(w,R){e.length>1&&e.sort(w||Th),i.length>1&&i.sort(R||$a),s.length>1&&s.sort(R||$a)}function S(){for(let w=t,R=n.length;w<R;w++){const E=n[w];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:h,unshift:m,finish:S,sort:M}}function wh(){let n=new WeakMap;function t(i,s){const o=n.get(i);let r;return o===void 0?(r=new Za,n.set(i,[r])):s>=o.length?(r=new Za,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ah(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new ht,color:new Tt};break;case"SpotLight":e={position:new ht,direction:new ht,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new ht,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new ht,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new ht,halfWidth:new ht,halfHeight:new ht};break}return n[t.id]=e,e}}}function Rh(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Ch=0;function Ph(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Dh(n){const t=new Ah,e=Rh(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let M=0;M<9;M++)i.probe.push(new ht);const s=new ht,o=new oe,r=new oe;function h(M){let S=0,w=0,R=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let E=0,L=0,O=0,P=0,I=0,G=0,Y=0,$=0,ot=0,K=0,X=0;M.sort(Ph);for(let V=0,U=M.length;V<U;V++){const j=M[V],it=j.color,tt=j.intensity,J=j.distance,B=j.shadow&&j.shadow.map?j.shadow.map.texture:null;if(j.isAmbientLight)S+=it.r*tt,w+=it.g*tt,R+=it.b*tt;else if(j.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(j.sh.coefficients[F],tt);X++}else if(j.isDirectionalLight){const F=t.get(j);if(F.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){const N=j.shadow,W=e.get(j);W.shadowIntensity=N.intensity,W.shadowBias=N.bias,W.shadowNormalBias=N.normalBias,W.shadowRadius=N.radius,W.shadowMapSize=N.mapSize,i.directionalShadow[E]=W,i.directionalShadowMap[E]=B,i.directionalShadowMatrix[E]=j.shadow.matrix,G++}i.directional[E]=F,E++}else if(j.isSpotLight){const F=t.get(j);F.position.setFromMatrixPosition(j.matrixWorld),F.color.copy(it).multiplyScalar(tt),F.distance=J,F.coneCos=Math.cos(j.angle),F.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),F.decay=j.decay,i.spot[O]=F;const N=j.shadow;if(j.map&&(i.spotLightMap[ot]=j.map,ot++,N.updateMatrices(j),j.castShadow&&K++),i.spotLightMatrix[O]=N.matrix,j.castShadow){const W=e.get(j);W.shadowIntensity=N.intensity,W.shadowBias=N.bias,W.shadowNormalBias=N.normalBias,W.shadowRadius=N.radius,W.shadowMapSize=N.mapSize,i.spotShadow[O]=W,i.spotShadowMap[O]=B,$++}O++}else if(j.isRectAreaLight){const F=t.get(j);F.color.copy(it).multiplyScalar(tt),F.halfWidth.set(j.width*.5,0,0),F.halfHeight.set(0,j.height*.5,0),i.rectArea[P]=F,P++}else if(j.isPointLight){const F=t.get(j);if(F.color.copy(j.color).multiplyScalar(j.intensity),F.distance=j.distance,F.decay=j.decay,j.castShadow){const N=j.shadow,W=e.get(j);W.shadowIntensity=N.intensity,W.shadowBias=N.bias,W.shadowNormalBias=N.normalBias,W.shadowRadius=N.radius,W.shadowMapSize=N.mapSize,W.shadowCameraNear=N.camera.near,W.shadowCameraFar=N.camera.far,i.pointShadow[L]=W,i.pointShadowMap[L]=B,i.pointShadowMatrix[L]=j.shadow.matrix,Y++}i.point[L]=F,L++}else if(j.isHemisphereLight){const F=t.get(j);F.skyColor.copy(j.color).multiplyScalar(tt),F.groundColor.copy(j.groundColor).multiplyScalar(tt),i.hemi[I]=F,I++}}P>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Dt.LTC_FLOAT_1,i.rectAreaLTC2=Dt.LTC_FLOAT_2):(i.rectAreaLTC1=Dt.LTC_HALF_1,i.rectAreaLTC2=Dt.LTC_HALF_2)),i.ambient[0]=S,i.ambient[1]=w,i.ambient[2]=R;const Q=i.hash;(Q.directionalLength!==E||Q.pointLength!==L||Q.spotLength!==O||Q.rectAreaLength!==P||Q.hemiLength!==I||Q.numDirectionalShadows!==G||Q.numPointShadows!==Y||Q.numSpotShadows!==$||Q.numSpotMaps!==ot||Q.numLightProbes!==X)&&(i.directional.length=E,i.spot.length=O,i.rectArea.length=P,i.point.length=L,i.hemi.length=I,i.directionalShadow.length=G,i.directionalShadowMap.length=G,i.pointShadow.length=Y,i.pointShadowMap.length=Y,i.spotShadow.length=$,i.spotShadowMap.length=$,i.directionalShadowMatrix.length=G,i.pointShadowMatrix.length=Y,i.spotLightMatrix.length=$+ot-K,i.spotLightMap.length=ot,i.numSpotLightShadowsWithMaps=K,i.numLightProbes=X,Q.directionalLength=E,Q.pointLength=L,Q.spotLength=O,Q.rectAreaLength=P,Q.hemiLength=I,Q.numDirectionalShadows=G,Q.numPointShadows=Y,Q.numSpotShadows=$,Q.numSpotMaps=ot,Q.numLightProbes=X,i.version=Ch++)}function m(M,S){let w=0,R=0,E=0,L=0,O=0;const P=S.matrixWorldInverse;for(let I=0,G=M.length;I<G;I++){const Y=M[I];if(Y.isDirectionalLight){const $=i.directional[w];$.direction.setFromMatrixPosition(Y.matrixWorld),s.setFromMatrixPosition(Y.target.matrixWorld),$.direction.sub(s),$.direction.transformDirection(P),w++}else if(Y.isSpotLight){const $=i.spot[E];$.position.setFromMatrixPosition(Y.matrixWorld),$.position.applyMatrix4(P),$.direction.setFromMatrixPosition(Y.matrixWorld),s.setFromMatrixPosition(Y.target.matrixWorld),$.direction.sub(s),$.direction.transformDirection(P),E++}else if(Y.isRectAreaLight){const $=i.rectArea[L];$.position.setFromMatrixPosition(Y.matrixWorld),$.position.applyMatrix4(P),r.identity(),o.copy(Y.matrixWorld),o.premultiply(P),r.extractRotation(o),$.halfWidth.set(Y.width*.5,0,0),$.halfHeight.set(0,Y.height*.5,0),$.halfWidth.applyMatrix4(r),$.halfHeight.applyMatrix4(r),L++}else if(Y.isPointLight){const $=i.point[R];$.position.setFromMatrixPosition(Y.matrixWorld),$.position.applyMatrix4(P),R++}else if(Y.isHemisphereLight){const $=i.hemi[O];$.direction.setFromMatrixPosition(Y.matrixWorld),$.direction.transformDirection(P),O++}}}return{setup:h,setupView:m,state:i}}function Ka(n){const t=new Dh(n),e=[],i=[];function s(S){M.camera=S,e.length=0,i.length=0}function o(S){e.push(S)}function r(S){i.push(S)}function h(){t.setup(e)}function m(S){t.setupView(e,S)}const M={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:M,setupLights:h,setupLightsView:m,pushLight:o,pushShadow:r}}function Lh(n){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let h;return r===void 0?(h=new Ka(n),t.set(s,[h])):o>=r.length?(h=new Ka(n),r.push(h)):h=r[o],h}function i(){t=new WeakMap}return{get:e,dispose:i}}const Ih=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Uh=`uniform sampler2D shadow_pass;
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
}`;function Nh(n,t,e){let i=new wc;const s=new Jt,o=new Jt,r=new ve,h=new sf({depthPacking:Ul}),m=new rf,M={},S=e.maxTextureSize,w={[Zn]:De,[De]:Zn,[$t]:$t},R=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:Ih,fragmentShader:Uh}),E=R.clone();E.defines.HORIZONTAL_PASS=1;const L=new Xt;L.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const O=new Gt(L,R),P=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sc;let I=this.type;this.render=function(K,X,Q){if(P.enabled===!1||P.autoUpdate===!1&&P.needsUpdate===!1||K.length===0)return;const V=n.getRenderTarget(),U=n.getActiveCubeFace(),j=n.getActiveMipmapLevel(),it=n.state;it.setBlending(In),it.buffers.depth.getReversed()===!0?it.buffers.color.setClear(0,0,0,0):it.buffers.color.setClear(1,1,1,1),it.buffers.depth.setTest(!0),it.setScissorTest(!1);const tt=I!==Pn&&this.type===Pn,J=I===Pn&&this.type!==Pn;for(let B=0,F=K.length;B<F;B++){const N=K[B],W=N.shadow;if(W===void 0){qt("WebGLShadowMap:",N,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const z=W.getFrameExtents();if(s.multiply(z),o.copy(W.mapSize),(s.x>S||s.y>S)&&(s.x>S&&(o.x=Math.floor(S/z.x),s.x=o.x*z.x,W.mapSize.x=o.x),s.y>S&&(o.y=Math.floor(S/z.y),s.y=o.y*z.y,W.mapSize.y=o.y)),W.map===null||tt===!0||J===!0){const A=this.type!==Pn?{minFilter:Je,magFilter:Je}:{};W.map!==null&&W.map.dispose(),W.map=new Fn(s.x,s.y,A),W.map.texture.name=N.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const T=W.getViewportCount();for(let A=0;A<T;A++){const C=W.getViewport(A);r.set(o.x*C.x,o.y*C.y,o.x*C.z,o.y*C.w),it.viewport(r),W.updateMatrices(N,A),i=W.getFrustum(),$(X,Q,W.camera,N,this.type)}W.isPointLightShadow!==!0&&this.type===Pn&&G(W,Q),W.needsUpdate=!1}I=this.type,P.needsUpdate=!1,n.setRenderTarget(V,U,j)};function G(K,X){const Q=t.update(O);R.defines.VSM_SAMPLES!==K.blurSamples&&(R.defines.VSM_SAMPLES=K.blurSamples,E.defines.VSM_SAMPLES=K.blurSamples,R.needsUpdate=!0,E.needsUpdate=!0),K.mapPass===null&&(K.mapPass=new Fn(s.x,s.y)),R.uniforms.shadow_pass.value=K.map.texture,R.uniforms.resolution.value=K.mapSize,R.uniforms.radius.value=K.radius,n.setRenderTarget(K.mapPass),n.clear(),n.renderBufferDirect(X,null,Q,R,O,null),E.uniforms.shadow_pass.value=K.mapPass.texture,E.uniforms.resolution.value=K.mapSize,E.uniforms.radius.value=K.radius,n.setRenderTarget(K.map),n.clear(),n.renderBufferDirect(X,null,Q,E,O,null)}function Y(K,X,Q,V){let U=null;const j=Q.isPointLight===!0?K.customDistanceMaterial:K.customDepthMaterial;if(j!==void 0)U=j;else if(U=Q.isPointLight===!0?m:h,n.localClippingEnabled&&X.clipShadows===!0&&Array.isArray(X.clippingPlanes)&&X.clippingPlanes.length!==0||X.displacementMap&&X.displacementScale!==0||X.alphaMap&&X.alphaTest>0||X.map&&X.alphaTest>0||X.alphaToCoverage===!0){const it=U.uuid,tt=X.uuid;let J=M[it];J===void 0&&(J={},M[it]=J);let B=J[tt];B===void 0&&(B=U.clone(),J[tt]=B,X.addEventListener("dispose",ot)),U=B}if(U.visible=X.visible,U.wireframe=X.wireframe,V===Pn?U.side=X.shadowSide!==null?X.shadowSide:X.side:U.side=X.shadowSide!==null?X.shadowSide:w[X.side],U.alphaMap=X.alphaMap,U.alphaTest=X.alphaToCoverage===!0?.5:X.alphaTest,U.map=X.map,U.clipShadows=X.clipShadows,U.clippingPlanes=X.clippingPlanes,U.clipIntersection=X.clipIntersection,U.displacementMap=X.displacementMap,U.displacementScale=X.displacementScale,U.displacementBias=X.displacementBias,U.wireframeLinewidth=X.wireframeLinewidth,U.linewidth=X.linewidth,Q.isPointLight===!0&&U.isMeshDistanceMaterial===!0){const it=n.properties.get(U);it.light=Q}return U}function $(K,X,Q,V,U){if(K.visible===!1)return;if(K.layers.test(X.layers)&&(K.isMesh||K.isLine||K.isPoints)&&(K.castShadow||K.receiveShadow&&U===Pn)&&(!K.frustumCulled||i.intersectsObject(K))){K.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,K.matrixWorld);const tt=t.update(K),J=K.material;if(Array.isArray(J)){const B=tt.groups;for(let F=0,N=B.length;F<N;F++){const W=B[F],z=J[W.materialIndex];if(z&&z.visible){const T=Y(K,z,V,U);K.onBeforeShadow(n,K,X,Q,tt,T,W),n.renderBufferDirect(Q,null,tt,T,K,W),K.onAfterShadow(n,K,X,Q,tt,T,W)}}}else if(J.visible){const B=Y(K,J,V,U);K.onBeforeShadow(n,K,X,Q,tt,B,null),n.renderBufferDirect(Q,null,tt,B,K,null),K.onAfterShadow(n,K,X,Q,tt,B,null)}}const it=K.children;for(let tt=0,J=it.length;tt<J;tt++)$(it[tt],X,Q,V,U)}function ot(K){K.target.removeEventListener("dispose",ot);for(const Q in M){const V=M[Q],U=K.target.uuid;U in V&&(V[U].dispose(),delete V[U])}}}const Fh={[Tr]:wr,[Ar]:Pr,[Rr]:Dr,[Oi]:Cr,[wr]:Tr,[Pr]:Ar,[Dr]:Rr,[Cr]:Oi};function Oh(n,t){function e(){let dt=!1;const Lt=new ve;let Ct=null;const Pt=new ve(0,0,0,0);return{setMask:function(Et){Ct!==Et&&!dt&&(n.colorMask(Et,Et,Et,Et),Ct=Et)},setLocked:function(Et){dt=Et},setClear:function(Et,Mt,Ot,Yt,ue){ue===!0&&(Et*=Yt,Mt*=Yt,Ot*=Yt),Lt.set(Et,Mt,Ot,Yt),Pt.equals(Lt)===!1&&(n.clearColor(Et,Mt,Ot,Yt),Pt.copy(Lt))},reset:function(){dt=!1,Ct=null,Pt.set(-1,0,0,0)}}}function i(){let dt=!1,Lt=!1,Ct=null,Pt=null,Et=null;return{setReversed:function(Mt){if(Lt!==Mt){const Ot=t.get("EXT_clip_control");Mt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),Lt=Mt;const Yt=Et;Et=null,this.setClear(Yt)}},getReversed:function(){return Lt},setTest:function(Mt){Mt?l(n.DEPTH_TEST):c(n.DEPTH_TEST)},setMask:function(Mt){Ct!==Mt&&!dt&&(n.depthMask(Mt),Ct=Mt)},setFunc:function(Mt){if(Lt&&(Mt=Fh[Mt]),Pt!==Mt){switch(Mt){case Tr:n.depthFunc(n.NEVER);break;case wr:n.depthFunc(n.ALWAYS);break;case Ar:n.depthFunc(n.LESS);break;case Oi:n.depthFunc(n.LEQUAL);break;case Rr:n.depthFunc(n.EQUAL);break;case Cr:n.depthFunc(n.GEQUAL);break;case Pr:n.depthFunc(n.GREATER);break;case Dr:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Pt=Mt}},setLocked:function(Mt){dt=Mt},setClear:function(Mt){Et!==Mt&&(Lt&&(Mt=1-Mt),n.clearDepth(Mt),Et=Mt)},reset:function(){dt=!1,Ct=null,Pt=null,Et=null,Lt=!1}}}function s(){let dt=!1,Lt=null,Ct=null,Pt=null,Et=null,Mt=null,Ot=null,Yt=null,ue=null;return{setTest:function(ae){dt||(ae?l(n.STENCIL_TEST):c(n.STENCIL_TEST))},setMask:function(ae){Lt!==ae&&!dt&&(n.stencilMask(ae),Lt=ae)},setFunc:function(ae,gn,an){(Ct!==ae||Pt!==gn||Et!==an)&&(n.stencilFunc(ae,gn,an),Ct=ae,Pt=gn,Et=an)},setOp:function(ae,gn,an){(Mt!==ae||Ot!==gn||Yt!==an)&&(n.stencilOp(ae,gn,an),Mt=ae,Ot=gn,Yt=an)},setLocked:function(ae){dt=ae},setClear:function(ae){ue!==ae&&(n.clearStencil(ae),ue=ae)},reset:function(){dt=!1,Lt=null,Ct=null,Pt=null,Et=null,Mt=null,Ot=null,Yt=null,ue=null}}}const o=new e,r=new i,h=new s,m=new WeakMap,M=new WeakMap;let S={},w={},R=new WeakMap,E=[],L=null,O=!1,P=null,I=null,G=null,Y=null,$=null,ot=null,K=null,X=new Tt(0,0,0),Q=0,V=!1,U=null,j=null,it=null,tt=null,J=null;const B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,N=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(W)[1]),F=N>=1):W.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),F=N>=2);let z=null,T={};const A=n.getParameter(n.SCISSOR_BOX),C=n.getParameter(n.VIEWPORT),v=new ve().fromArray(A),x=new ve().fromArray(C);function p(dt,Lt,Ct,Pt){const Et=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(dt,Mt),n.texParameteri(dt,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(dt,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ot=0;Ot<Ct;Ot++)dt===n.TEXTURE_3D||dt===n.TEXTURE_2D_ARRAY?n.texImage3D(Lt,0,n.RGBA,1,1,Pt,0,n.RGBA,n.UNSIGNED_BYTE,Et):n.texImage2D(Lt+Ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Et);return Mt}const a={};a[n.TEXTURE_2D]=p(n.TEXTURE_2D,n.TEXTURE_2D,1),a[n.TEXTURE_CUBE_MAP]=p(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),a[n.TEXTURE_2D_ARRAY]=p(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),a[n.TEXTURE_3D]=p(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),h.setClear(0),l(n.DEPTH_TEST),r.setFunc(Oi),D(!1),H(q0),l(n.CULL_FACE),y(In);function l(dt){S[dt]!==!0&&(n.enable(dt),S[dt]=!0)}function c(dt){S[dt]!==!1&&(n.disable(dt),S[dt]=!1)}function d(dt,Lt){return w[dt]!==Lt?(n.bindFramebuffer(dt,Lt),w[dt]=Lt,dt===n.DRAW_FRAMEBUFFER&&(w[n.FRAMEBUFFER]=Lt),dt===n.FRAMEBUFFER&&(w[n.DRAW_FRAMEBUFFER]=Lt),!0):!1}function f(dt,Lt){let Ct=E,Pt=!1;if(dt){Ct=R.get(Lt),Ct===void 0&&(Ct=[],R.set(Lt,Ct));const Et=dt.textures;if(Ct.length!==Et.length||Ct[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,Ot=Et.length;Mt<Ot;Mt++)Ct[Mt]=n.COLOR_ATTACHMENT0+Mt;Ct.length=Et.length,Pt=!0}}else Ct[0]!==n.BACK&&(Ct[0]=n.BACK,Pt=!0);Pt&&n.drawBuffers(Ct)}function u(dt){return L!==dt?(n.useProgram(dt),L=dt,!0):!1}const g={[li]:n.FUNC_ADD,[rl]:n.FUNC_SUBTRACT,[al]:n.FUNC_REVERSE_SUBTRACT};g[cl]=n.MIN,g[ll]=n.MAX;const _={[fl]:n.ZERO,[ul]:n.ONE,[dl]:n.SRC_COLOR,[yr]:n.SRC_ALPHA,[_l]:n.SRC_ALPHA_SATURATE,[ml]:n.DST_COLOR,[pl]:n.DST_ALPHA,[hl]:n.ONE_MINUS_SRC_COLOR,[Er]:n.ONE_MINUS_SRC_ALPHA,[gl]:n.ONE_MINUS_DST_COLOR,[xl]:n.ONE_MINUS_DST_ALPHA,[vl]:n.CONSTANT_COLOR,[bl]:n.ONE_MINUS_CONSTANT_COLOR,[Ml]:n.CONSTANT_ALPHA,[Sl]:n.ONE_MINUS_CONSTANT_ALPHA};function y(dt,Lt,Ct,Pt,Et,Mt,Ot,Yt,ue,ae){if(dt===In){O===!0&&(c(n.BLEND),O=!1);return}if(O===!1&&(l(n.BLEND),O=!0),dt!==sl){if(dt!==P||ae!==V){if((I!==li||$!==li)&&(n.blendEquation(n.FUNC_ADD),I=li,$=li),ae)switch(dt){case Ui:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Y0:n.blendFunc(n.ONE,n.ONE);break;case $0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Z0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:_e("WebGLState: Invalid blending: ",dt);break}else switch(dt){case Ui:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Y0:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case $0:_e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Z0:_e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_e("WebGLState: Invalid blending: ",dt);break}G=null,Y=null,ot=null,K=null,X.set(0,0,0),Q=0,P=dt,V=ae}return}Et=Et||Lt,Mt=Mt||Ct,Ot=Ot||Pt,(Lt!==I||Et!==$)&&(n.blendEquationSeparate(g[Lt],g[Et]),I=Lt,$=Et),(Ct!==G||Pt!==Y||Mt!==ot||Ot!==K)&&(n.blendFuncSeparate(_[Ct],_[Pt],_[Mt],_[Ot]),G=Ct,Y=Pt,ot=Mt,K=Ot),(Yt.equals(X)===!1||ue!==Q)&&(n.blendColor(Yt.r,Yt.g,Yt.b,ue),X.copy(Yt),Q=ue),P=dt,V=!1}function b(dt,Lt){dt.side===$t?c(n.CULL_FACE):l(n.CULL_FACE);let Ct=dt.side===De;Lt&&(Ct=!Ct),D(Ct),dt.blending===Ui&&dt.transparent===!1?y(In):y(dt.blending,dt.blendEquation,dt.blendSrc,dt.blendDst,dt.blendEquationAlpha,dt.blendSrcAlpha,dt.blendDstAlpha,dt.blendColor,dt.blendAlpha,dt.premultipliedAlpha),r.setFunc(dt.depthFunc),r.setTest(dt.depthTest),r.setMask(dt.depthWrite),o.setMask(dt.colorWrite);const Pt=dt.stencilWrite;h.setTest(Pt),Pt&&(h.setMask(dt.stencilWriteMask),h.setFunc(dt.stencilFunc,dt.stencilRef,dt.stencilFuncMask),h.setOp(dt.stencilFail,dt.stencilZFail,dt.stencilZPass)),q(dt.polygonOffset,dt.polygonOffsetFactor,dt.polygonOffsetUnits),dt.alphaToCoverage===!0?l(n.SAMPLE_ALPHA_TO_COVERAGE):c(n.SAMPLE_ALPHA_TO_COVERAGE)}function D(dt){U!==dt&&(dt?n.frontFace(n.CW):n.frontFace(n.CCW),U=dt)}function H(dt){dt!==nl?(l(n.CULL_FACE),dt!==j&&(dt===q0?n.cullFace(n.BACK):dt===il?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):c(n.CULL_FACE),j=dt}function k(dt){dt!==it&&(F&&n.lineWidth(dt),it=dt)}function q(dt,Lt,Ct){dt?(l(n.POLYGON_OFFSET_FILL),(tt!==Lt||J!==Ct)&&(n.polygonOffset(Lt,Ct),tt=Lt,J=Ct)):c(n.POLYGON_OFFSET_FILL)}function et(dt){dt?l(n.SCISSOR_TEST):c(n.SCISSOR_TEST)}function st(dt){dt===void 0&&(dt=n.TEXTURE0+B-1),z!==dt&&(n.activeTexture(dt),z=dt)}function rt(dt,Lt,Ct){Ct===void 0&&(z===null?Ct=n.TEXTURE0+B-1:Ct=z);let Pt=T[Ct];Pt===void 0&&(Pt={type:void 0,texture:void 0},T[Ct]=Pt),(Pt.type!==dt||Pt.texture!==Lt)&&(z!==Ct&&(n.activeTexture(Ct),z=Ct),n.bindTexture(dt,Lt||a[dt]),Pt.type=dt,Pt.texture=Lt)}function nt(){const dt=T[z];dt!==void 0&&dt.type!==void 0&&(n.bindTexture(dt.type,null),dt.type=void 0,dt.texture=void 0)}function Z(){try{n.compressedTexImage2D(...arguments)}catch(dt){dt("WebGLState:",dt)}}function at(){try{n.compressedTexImage3D(...arguments)}catch(dt){dt("WebGLState:",dt)}}function lt(){try{n.texSubImage2D(...arguments)}catch(dt){dt("WebGLState:",dt)}}function ft(){try{n.texSubImage3D(...arguments)}catch(dt){dt("WebGLState:",dt)}}function ut(){try{n.compressedTexSubImage2D(...arguments)}catch(dt){dt("WebGLState:",dt)}}function bt(){try{n.compressedTexSubImage3D(...arguments)}catch(dt){dt("WebGLState:",dt)}}function vt(){try{n.texStorage2D(...arguments)}catch(dt){dt("WebGLState:",dt)}}function wt(){try{n.texStorage3D(...arguments)}catch(dt){dt("WebGLState:",dt)}}function St(){try{n.texImage2D(...arguments)}catch(dt){dt("WebGLState:",dt)}}function _t(){try{n.texImage3D(...arguments)}catch(dt){dt("WebGLState:",dt)}}function yt(dt){v.equals(dt)===!1&&(n.scissor(dt.x,dt.y,dt.z,dt.w),v.copy(dt))}function It(dt){x.equals(dt)===!1&&(n.viewport(dt.x,dt.y,dt.z,dt.w),x.copy(dt))}function Bt(dt,Lt){let Ct=M.get(Lt);Ct===void 0&&(Ct=new WeakMap,M.set(Lt,Ct));let Pt=Ct.get(dt);Pt===void 0&&(Pt=n.getUniformBlockIndex(Lt,dt.name),Ct.set(dt,Pt))}function Nt(dt,Lt){const Pt=M.get(Lt).get(dt);m.get(Lt)!==Pt&&(n.uniformBlockBinding(Lt,Pt,dt.__bindingPointIndex),m.set(Lt,Pt))}function jt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),S={},z=null,T={},w={},R=new WeakMap,E=[],L=null,O=!1,P=null,I=null,G=null,Y=null,$=null,ot=null,K=null,X=new Tt(0,0,0),Q=0,V=!1,U=null,j=null,it=null,tt=null,J=null,v.set(0,0,n.canvas.width,n.canvas.height),x.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),h.reset()}return{buffers:{color:o,depth:r,stencil:h},enable:l,disable:c,bindFramebuffer:d,drawBuffers:f,useProgram:u,setBlending:y,setMaterial:b,setFlipSided:D,setCullFace:H,setLineWidth:k,setPolygonOffset:q,setScissorTest:et,activeTexture:st,bindTexture:rt,unbindTexture:nt,compressedTexImage2D:Z,compressedTexImage3D:at,texImage2D:St,texImage3D:_t,updateUBOMapping:Bt,uniformBlockBinding:Nt,texStorage2D:vt,texStorage3D:wt,texSubImage2D:lt,texSubImage3D:ft,compressedTexSubImage2D:ut,compressedTexSubImage3D:bt,scissor:yt,viewport:It,reset:jt}}function kh(n,t,e,i,s,o,r){const h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),M=new Jt,S=new WeakMap;let w;const R=new WeakMap;let E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function L(nt,Z){return E?new OffscreenCanvas(nt,Z):Ss("canvas")}function O(nt,Z,at){let lt=1;const ft=rt(nt);if((ft.width>at||ft.height>at)&&(lt=at/Math.max(ft.width,ft.height)),lt<1)if(typeof HTMLImageElement<"u"&&nt instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&nt instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&nt instanceof ImageBitmap||typeof VideoFrame<"u"&&nt instanceof VideoFrame){const ut=Math.floor(lt*ft.width),bt=Math.floor(lt*ft.height);w===void 0&&(w=L(ut,bt));const vt=Z?L(ut,bt):w;return vt.width=ut,vt.height=bt,vt.getContext("2d").drawImage(nt,0,0,ut,bt),qt("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+ut+"x"+bt+")."),vt}else return"data"in nt&&qt("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),nt;return nt}function P(nt){return nt.generateMipmaps}function I(nt){n.generateMipmap(nt)}function G(nt){return nt.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:nt.isWebGL3DRenderTarget?n.TEXTURE_3D:nt.isWebGLArrayRenderTarget||nt.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function Y(nt,Z,at,lt,ft=!1){if(nt!==null){if(n[nt]!==void 0)return n[nt];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+nt+"'")}let ut=Z;if(Z===n.RED&&(at===n.FLOAT&&(ut=n.R32F),at===n.HALF_FLOAT&&(ut=n.R16F),at===n.UNSIGNED_BYTE&&(ut=n.R8)),Z===n.RED_INTEGER&&(at===n.UNSIGNED_BYTE&&(ut=n.R8UI),at===n.UNSIGNED_SHORT&&(ut=n.R16UI),at===n.UNSIGNED_INT&&(ut=n.R32UI),at===n.BYTE&&(ut=n.R8I),at===n.SHORT&&(ut=n.R16I),at===n.INT&&(ut=n.R32I)),Z===n.RG&&(at===n.FLOAT&&(ut=n.RG32F),at===n.HALF_FLOAT&&(ut=n.RG16F),at===n.UNSIGNED_BYTE&&(ut=n.RG8)),Z===n.RG_INTEGER&&(at===n.UNSIGNED_BYTE&&(ut=n.RG8UI),at===n.UNSIGNED_SHORT&&(ut=n.RG16UI),at===n.UNSIGNED_INT&&(ut=n.RG32UI),at===n.BYTE&&(ut=n.RG8I),at===n.SHORT&&(ut=n.RG16I),at===n.INT&&(ut=n.RG32I)),Z===n.RGB_INTEGER&&(at===n.UNSIGNED_BYTE&&(ut=n.RGB8UI),at===n.UNSIGNED_SHORT&&(ut=n.RGB16UI),at===n.UNSIGNED_INT&&(ut=n.RGB32UI),at===n.BYTE&&(ut=n.RGB8I),at===n.SHORT&&(ut=n.RGB16I),at===n.INT&&(ut=n.RGB32I)),Z===n.RGBA_INTEGER&&(at===n.UNSIGNED_BYTE&&(ut=n.RGBA8UI),at===n.UNSIGNED_SHORT&&(ut=n.RGBA16UI),at===n.UNSIGNED_INT&&(ut=n.RGBA32UI),at===n.BYTE&&(ut=n.RGBA8I),at===n.SHORT&&(ut=n.RGBA16I),at===n.INT&&(ut=n.RGBA32I)),Z===n.RGB&&(at===n.UNSIGNED_INT_5_9_9_9_REV&&(ut=n.RGB9_E5),at===n.UNSIGNED_INT_10F_11F_11F_REV&&(ut=n.R11F_G11F_B10F)),Z===n.RGBA){const bt=ft?bs:ie.getTransfer(lt);at===n.FLOAT&&(ut=n.RGBA32F),at===n.HALF_FLOAT&&(ut=n.RGBA16F),at===n.UNSIGNED_BYTE&&(ut=bt===le?n.SRGB8_ALPHA8:n.RGBA8),at===n.UNSIGNED_SHORT_4_4_4_4&&(ut=n.RGBA4),at===n.UNSIGNED_SHORT_5_5_5_1&&(ut=n.RGB5_A1)}return(ut===n.R16F||ut===n.R32F||ut===n.RG16F||ut===n.RG32F||ut===n.RGBA16F||ut===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function $(nt,Z){let at;return nt?Z===null||Z===hi||Z===To?at=n.DEPTH24_STENCIL8:Z===Mn?at=n.DEPTH32F_STENCIL8:Z===Eo&&(at=n.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):Z===null||Z===hi||Z===To?at=n.DEPTH_COMPONENT24:Z===Mn?at=n.DEPTH_COMPONENT32F:Z===Eo&&(at=n.DEPTH_COMPONENT16),at}function ot(nt,Z){return P(nt)===!0||nt.isFramebufferTexture&&nt.minFilter!==Je&&nt.minFilter!==ke?Math.log2(Math.max(Z.width,Z.height))+1:nt.mipmaps!==void 0&&nt.mipmaps.length>0?nt.mipmaps.length:nt.isCompressedTexture&&Array.isArray(nt.image)?Z.mipmaps.length:1}function K(nt){const Z=nt.target;Z.removeEventListener("dispose",K),Q(Z),Z.isVideoTexture&&S.delete(Z)}function X(nt){const Z=nt.target;Z.removeEventListener("dispose",X),U(Z)}function Q(nt){const Z=i.get(nt);if(Z.__webglInit===void 0)return;const at=nt.source,lt=R.get(at);if(lt){const ft=lt[Z.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&V(nt),Object.keys(lt).length===0&&R.delete(at)}i.remove(nt)}function V(nt){const Z=i.get(nt);n.deleteTexture(Z.__webglTexture);const at=nt.source,lt=R.get(at);delete lt[Z.__cacheKey],r.memory.textures--}function U(nt){const Z=i.get(nt);if(nt.depthTexture&&(nt.depthTexture.dispose(),i.remove(nt.depthTexture)),nt.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(Z.__webglFramebuffer[lt]))for(let ft=0;ft<Z.__webglFramebuffer[lt].length;ft++)n.deleteFramebuffer(Z.__webglFramebuffer[lt][ft]);else n.deleteFramebuffer(Z.__webglFramebuffer[lt]);Z.__webglDepthbuffer&&n.deleteRenderbuffer(Z.__webglDepthbuffer[lt])}else{if(Array.isArray(Z.__webglFramebuffer))for(let lt=0;lt<Z.__webglFramebuffer.length;lt++)n.deleteFramebuffer(Z.__webglFramebuffer[lt]);else n.deleteFramebuffer(Z.__webglFramebuffer);if(Z.__webglDepthbuffer&&n.deleteRenderbuffer(Z.__webglDepthbuffer),Z.__webglMultisampledFramebuffer&&n.deleteFramebuffer(Z.__webglMultisampledFramebuffer),Z.__webglColorRenderbuffer)for(let lt=0;lt<Z.__webglColorRenderbuffer.length;lt++)Z.__webglColorRenderbuffer[lt]&&n.deleteRenderbuffer(Z.__webglColorRenderbuffer[lt]);Z.__webglDepthRenderbuffer&&n.deleteRenderbuffer(Z.__webglDepthRenderbuffer)}const at=nt.textures;for(let lt=0,ft=at.length;lt<ft;lt++){const ut=i.get(at[lt]);ut.__webglTexture&&(n.deleteTexture(ut.__webglTexture),r.memory.textures--),i.remove(at[lt])}i.remove(nt)}let j=0;function it(){j=0}function tt(){const nt=j;return nt>=s.maxTextures&&qt("WebGLTextures: Trying to use "+nt+" texture units while this GPU supports only "+s.maxTextures),j+=1,nt}function J(nt){const Z=[];return Z.push(nt.wrapS),Z.push(nt.wrapT),Z.push(nt.wrapR||0),Z.push(nt.magFilter),Z.push(nt.minFilter),Z.push(nt.anisotropy),Z.push(nt.internalFormat),Z.push(nt.format),Z.push(nt.type),Z.push(nt.generateMipmaps),Z.push(nt.premultiplyAlpha),Z.push(nt.flipY),Z.push(nt.unpackAlignment),Z.push(nt.colorSpace),Z.join()}function B(nt,Z){const at=i.get(nt);if(nt.isVideoTexture&&et(nt),nt.isRenderTargetTexture===!1&&nt.isExternalTexture!==!0&&nt.version>0&&at.__version!==nt.version){const lt=nt.image;if(lt===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{a(at,nt,Z);return}}else nt.isExternalTexture&&(at.__webglTexture=nt.sourceTexture?nt.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,at.__webglTexture,n.TEXTURE0+Z)}function F(nt,Z){const at=i.get(nt);if(nt.isRenderTargetTexture===!1&&nt.version>0&&at.__version!==nt.version){a(at,nt,Z);return}else nt.isExternalTexture&&(at.__webglTexture=nt.sourceTexture?nt.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,at.__webglTexture,n.TEXTURE0+Z)}function N(nt,Z){const at=i.get(nt);if(nt.isRenderTargetTexture===!1&&nt.version>0&&at.__version!==nt.version){a(at,nt,Z);return}e.bindTexture(n.TEXTURE_3D,at.__webglTexture,n.TEXTURE0+Z)}function W(nt,Z){const at=i.get(nt);if(nt.version>0&&at.__version!==nt.version){l(at,nt,Z);return}e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture,n.TEXTURE0+Z)}const z={[zi]:n.REPEAT,[Dn]:n.CLAMP_TO_EDGE,[Ur]:n.MIRRORED_REPEAT},T={[Je]:n.NEAREST,[Ll]:n.NEAREST_MIPMAP_NEAREST,[zo]:n.NEAREST_MIPMAP_LINEAR,[ke]:n.LINEAR,[Bs]:n.LINEAR_MIPMAP_NEAREST,[dn]:n.LINEAR_MIPMAP_LINEAR},A={[Fl]:n.NEVER,[Gl]:n.ALWAYS,[Ol]:n.LESS,[hc]:n.LEQUAL,[kl]:n.EQUAL,[Vl]:n.GEQUAL,[Bl]:n.GREATER,[zl]:n.NOTEQUAL};function C(nt,Z){if(Z.type===Mn&&t.has("OES_texture_float_linear")===!1&&(Z.magFilter===ke||Z.magFilter===Bs||Z.magFilter===zo||Z.magFilter===dn||Z.minFilter===ke||Z.minFilter===Bs||Z.minFilter===zo||Z.minFilter===dn)&&qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(nt,n.TEXTURE_WRAP_S,z[Z.wrapS]),n.texParameteri(nt,n.TEXTURE_WRAP_T,z[Z.wrapT]),(nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY)&&n.texParameteri(nt,n.TEXTURE_WRAP_R,z[Z.wrapR]),n.texParameteri(nt,n.TEXTURE_MAG_FILTER,T[Z.magFilter]),n.texParameteri(nt,n.TEXTURE_MIN_FILTER,T[Z.minFilter]),Z.compareFunction&&(n.texParameteri(nt,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(nt,n.TEXTURE_COMPARE_FUNC,A[Z.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(Z.magFilter===Je||Z.minFilter!==zo&&Z.minFilter!==dn||Z.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(Z.anisotropy>1||i.get(Z).__currentAnisotropy){const at=t.get("EXT_texture_filter_anisotropic");n.texParameterf(nt,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(Z.anisotropy,s.getMaxAnisotropy())),i.get(Z).__currentAnisotropy=Z.anisotropy}}}function v(nt,Z){let at=!1;nt.__webglInit===void 0&&(nt.__webglInit=!0,Z.addEventListener("dispose",K));const lt=Z.source;let ft=R.get(lt);ft===void 0&&(ft={},R.set(lt,ft));const ut=J(Z);if(ut!==nt.__cacheKey){ft[ut]===void 0&&(ft[ut]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,at=!0),ft[ut].usedTimes++;const bt=ft[nt.__cacheKey];bt!==void 0&&(ft[nt.__cacheKey].usedTimes--,bt.usedTimes===0&&V(Z)),nt.__cacheKey=ut,nt.__webglTexture=ft[ut].texture}return at}function x(nt,Z,at){return Math.floor(Math.floor(nt/at)/Z)}function p(nt,Z,at,lt){const ut=nt.updateRanges;if(ut.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,Z.width,Z.height,at,lt,Z.data);else{ut.sort((_t,yt)=>_t.start-yt.start);let bt=0;for(let _t=1;_t<ut.length;_t++){const yt=ut[bt],It=ut[_t],Bt=yt.start+yt.count,Nt=x(It.start,Z.width,4),jt=x(yt.start,Z.width,4);It.start<=Bt+1&&Nt===jt&&x(It.start+It.count-1,Z.width,4)===Nt?yt.count=Math.max(yt.count,It.start+It.count-yt.start):(++bt,ut[bt]=It)}ut.length=bt+1;const vt=n.getParameter(n.UNPACK_ROW_LENGTH),wt=n.getParameter(n.UNPACK_SKIP_PIXELS),St=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,Z.width);for(let _t=0,yt=ut.length;_t<yt;_t++){const It=ut[_t],Bt=Math.floor(It.start/4),Nt=Math.ceil(It.count/4),jt=Bt%Z.width,dt=Math.floor(Bt/Z.width),Lt=Nt,Ct=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,jt),n.pixelStorei(n.UNPACK_SKIP_ROWS,dt),e.texSubImage2D(n.TEXTURE_2D,0,jt,dt,Lt,Ct,at,lt,Z.data)}nt.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,vt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,wt),n.pixelStorei(n.UNPACK_SKIP_ROWS,St)}}function a(nt,Z,at){let lt=n.TEXTURE_2D;(Z.isDataArrayTexture||Z.isCompressedArrayTexture)&&(lt=n.TEXTURE_2D_ARRAY),Z.isData3DTexture&&(lt=n.TEXTURE_3D);const ft=v(nt,Z),ut=Z.source;e.bindTexture(lt,nt.__webglTexture,n.TEXTURE0+at);const bt=i.get(ut);if(ut.version!==bt.__version||ft===!0){e.activeTexture(n.TEXTURE0+at);const vt=ie.getPrimaries(ie.workingColorSpace),wt=Z.colorSpace===jn?null:ie.getPrimaries(Z.colorSpace),St=Z.colorSpace===jn||vt===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,Z.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,Z.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let _t=O(Z.image,!1,s.maxTextureSize);_t=st(Z,_t);const yt=o.convert(Z.format,Z.colorSpace),It=o.convert(Z.type);let Bt=Y(Z.internalFormat,yt,It,Z.colorSpace,Z.isVideoTexture);C(lt,Z);let Nt;const jt=Z.mipmaps,dt=Z.isVideoTexture!==!0,Lt=bt.__version===void 0||ft===!0,Ct=ut.dataReady,Pt=ot(Z,_t);if(Z.isDepthTexture)Bt=$(Z.format===Ao,Z.type),Lt&&(dt?e.texStorage2D(n.TEXTURE_2D,1,Bt,_t.width,_t.height):e.texImage2D(n.TEXTURE_2D,0,Bt,_t.width,_t.height,0,yt,It,null));else if(Z.isDataTexture)if(jt.length>0){dt&&Lt&&e.texStorage2D(n.TEXTURE_2D,Pt,Bt,jt[0].width,jt[0].height);for(let Et=0,Mt=jt.length;Et<Mt;Et++)Nt=jt[Et],dt?Ct&&e.texSubImage2D(n.TEXTURE_2D,Et,0,0,Nt.width,Nt.height,yt,It,Nt.data):e.texImage2D(n.TEXTURE_2D,Et,Bt,Nt.width,Nt.height,0,yt,It,Nt.data);Z.generateMipmaps=!1}else dt?(Lt&&e.texStorage2D(n.TEXTURE_2D,Pt,Bt,_t.width,_t.height),Ct&&p(Z,_t,yt,It)):e.texImage2D(n.TEXTURE_2D,0,Bt,_t.width,_t.height,0,yt,It,_t.data);else if(Z.isCompressedTexture)if(Z.isCompressedArrayTexture){dt&&Lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,Bt,jt[0].width,jt[0].height,_t.depth);for(let Et=0,Mt=jt.length;Et<Mt;Et++)if(Nt=jt[Et],Z.format!==hn)if(yt!==null)if(dt){if(Ct)if(Z.layerUpdates.size>0){const Ot=Ra(Nt.width,Nt.height,Z.format,Z.type);for(const Yt of Z.layerUpdates){const ue=Nt.data.subarray(Yt*Ot/Nt.data.BYTES_PER_ELEMENT,(Yt+1)*Ot/Nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Et,0,0,Yt,Nt.width,Nt.height,1,yt,ue)}Z.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Et,0,0,0,Nt.width,Nt.height,_t.depth,yt,Nt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Et,Bt,Nt.width,Nt.height,_t.depth,0,Nt.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Ct&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Et,0,0,0,Nt.width,Nt.height,_t.depth,yt,It,Nt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Et,Bt,Nt.width,Nt.height,_t.depth,0,yt,It,Nt.data)}else{dt&&Lt&&e.texStorage2D(n.TEXTURE_2D,Pt,Bt,jt[0].width,jt[0].height);for(let Et=0,Mt=jt.length;Et<Mt;Et++)Nt=jt[Et],Z.format!==hn?yt!==null?dt?Ct&&e.compressedTexSubImage2D(n.TEXTURE_2D,Et,0,0,Nt.width,Nt.height,yt,Nt.data):e.compressedTexImage2D(n.TEXTURE_2D,Et,Bt,Nt.width,Nt.height,0,Nt.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Ct&&e.texSubImage2D(n.TEXTURE_2D,Et,0,0,Nt.width,Nt.height,yt,It,Nt.data):e.texImage2D(n.TEXTURE_2D,Et,Bt,Nt.width,Nt.height,0,yt,It,Nt.data)}else if(Z.isDataArrayTexture)if(dt){if(Lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,Bt,_t.width,_t.height,_t.depth),Ct)if(Z.layerUpdates.size>0){const Et=Ra(_t.width,_t.height,Z.format,Z.type);for(const Mt of Z.layerUpdates){const Ot=_t.data.subarray(Mt*Et/_t.data.BYTES_PER_ELEMENT,(Mt+1)*Et/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Mt,_t.width,_t.height,1,yt,It,Ot)}Z.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,yt,It,_t.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Bt,_t.width,_t.height,_t.depth,0,yt,It,_t.data);else if(Z.isData3DTexture)dt?(Lt&&e.texStorage3D(n.TEXTURE_3D,Pt,Bt,_t.width,_t.height,_t.depth),Ct&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,yt,It,_t.data)):e.texImage3D(n.TEXTURE_3D,0,Bt,_t.width,_t.height,_t.depth,0,yt,It,_t.data);else if(Z.isFramebufferTexture){if(Lt)if(dt)e.texStorage2D(n.TEXTURE_2D,Pt,Bt,_t.width,_t.height);else{let Et=_t.width,Mt=_t.height;for(let Ot=0;Ot<Pt;Ot++)e.texImage2D(n.TEXTURE_2D,Ot,Bt,Et,Mt,0,yt,It,null),Et>>=1,Mt>>=1}}else if(jt.length>0){if(dt&&Lt){const Et=rt(jt[0]);e.texStorage2D(n.TEXTURE_2D,Pt,Bt,Et.width,Et.height)}for(let Et=0,Mt=jt.length;Et<Mt;Et++)Nt=jt[Et],dt?Ct&&e.texSubImage2D(n.TEXTURE_2D,Et,0,0,yt,It,Nt):e.texImage2D(n.TEXTURE_2D,Et,Bt,yt,It,Nt);Z.generateMipmaps=!1}else if(dt){if(Lt){const Et=rt(_t);e.texStorage2D(n.TEXTURE_2D,Pt,Bt,Et.width,Et.height)}Ct&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,yt,It,_t)}else e.texImage2D(n.TEXTURE_2D,0,Bt,yt,It,_t);P(Z)&&I(lt),bt.__version=ut.version,Z.onUpdate&&Z.onUpdate(Z)}nt.__version=Z.version}function l(nt,Z,at){if(Z.image.length!==6)return;const lt=v(nt,Z),ft=Z.source;e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture,n.TEXTURE0+at);const ut=i.get(ft);if(ft.version!==ut.__version||lt===!0){e.activeTexture(n.TEXTURE0+at);const bt=ie.getPrimaries(ie.workingColorSpace),vt=Z.colorSpace===jn?null:ie.getPrimaries(Z.colorSpace),wt=Z.colorSpace===jn||bt===vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,Z.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,Z.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const St=Z.isCompressedTexture||Z.image[0].isCompressedTexture,_t=Z.image[0]&&Z.image[0].isDataTexture,yt=[];for(let Mt=0;Mt<6;Mt++)!St&&!_t?yt[Mt]=O(Z.image[Mt],!0,s.maxCubemapSize):yt[Mt]=_t?Z.image[Mt].image:Z.image[Mt],yt[Mt]=st(Z,yt[Mt]);const It=yt[0],Bt=o.convert(Z.format,Z.colorSpace),Nt=o.convert(Z.type),jt=Y(Z.internalFormat,Bt,Nt,Z.colorSpace),dt=Z.isVideoTexture!==!0,Lt=ut.__version===void 0||lt===!0,Ct=ft.dataReady;let Pt=ot(Z,It);C(n.TEXTURE_CUBE_MAP,Z);let Et;if(St){dt&&Lt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,jt,It.width,It.height);for(let Mt=0;Mt<6;Mt++){Et=yt[Mt].mipmaps;for(let Ot=0;Ot<Et.length;Ot++){const Yt=Et[Ot];Z.format!==hn?Bt!==null?dt?Ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ot,0,0,Yt.width,Yt.height,Bt,Yt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ot,jt,Yt.width,Yt.height,0,Yt.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ot,0,0,Yt.width,Yt.height,Bt,Nt,Yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ot,jt,Yt.width,Yt.height,0,Bt,Nt,Yt.data)}}}else{if(Et=Z.mipmaps,dt&&Lt){Et.length>0&&Pt++;const Mt=rt(yt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,jt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(_t){dt?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,yt[Mt].width,yt[Mt].height,Bt,Nt,yt[Mt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,jt,yt[Mt].width,yt[Mt].height,0,Bt,Nt,yt[Mt].data);for(let Ot=0;Ot<Et.length;Ot++){const ue=Et[Ot].image[Mt].image;dt?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ot+1,0,0,ue.width,ue.height,Bt,Nt,ue.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ot+1,jt,ue.width,ue.height,0,Bt,Nt,ue.data)}}else{dt?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Bt,Nt,yt[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,jt,Bt,Nt,yt[Mt]);for(let Ot=0;Ot<Et.length;Ot++){const Yt=Et[Ot];dt?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ot+1,0,0,Bt,Nt,Yt.image[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ot+1,jt,Bt,Nt,Yt.image[Mt])}}}P(Z)&&I(n.TEXTURE_CUBE_MAP),ut.__version=ft.version,Z.onUpdate&&Z.onUpdate(Z)}nt.__version=Z.version}function c(nt,Z,at,lt,ft,ut){const bt=o.convert(at.format,at.colorSpace),vt=o.convert(at.type),wt=Y(at.internalFormat,bt,vt,at.colorSpace),St=i.get(Z),_t=i.get(at);if(_t.__renderTarget=Z,!St.__hasExternalTextures){const yt=Math.max(1,Z.width>>ut),It=Math.max(1,Z.height>>ut);ft===n.TEXTURE_3D||ft===n.TEXTURE_2D_ARRAY?e.texImage3D(ft,ut,wt,yt,It,Z.depth,0,bt,vt,null):e.texImage2D(ft,ut,wt,yt,It,0,bt,vt,null)}e.bindFramebuffer(n.FRAMEBUFFER,nt),q(Z)?h.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,ft,_t.__webglTexture,0,k(Z)):(ft===n.TEXTURE_2D||ft>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,lt,ft,_t.__webglTexture,ut),e.bindFramebuffer(n.FRAMEBUFFER,null)}function d(nt,Z,at){if(n.bindRenderbuffer(n.RENDERBUFFER,nt),Z.depthBuffer){const lt=Z.depthTexture,ft=lt&&lt.isDepthTexture?lt.type:null,ut=$(Z.stencilBuffer,ft),bt=Z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=k(Z);q(Z)?h.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt,ut,Z.width,Z.height):at?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt,ut,Z.width,Z.height):n.renderbufferStorage(n.RENDERBUFFER,ut,Z.width,Z.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,nt)}else{const lt=Z.textures;for(let ft=0;ft<lt.length;ft++){const ut=lt[ft],bt=o.convert(ut.format,ut.colorSpace),vt=o.convert(ut.type),wt=Y(ut.internalFormat,bt,vt,ut.colorSpace),St=k(Z);at&&q(Z)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,St,wt,Z.width,Z.height):q(Z)?h.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St,wt,Z.width,Z.height):n.renderbufferStorage(n.RENDERBUFFER,wt,Z.width,Z.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function f(nt,Z){if(Z&&Z.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,nt),!(Z.depthTexture&&Z.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const lt=i.get(Z.depthTexture);lt.__renderTarget=Z,(!lt.__webglTexture||Z.depthTexture.image.width!==Z.width||Z.depthTexture.image.height!==Z.height)&&(Z.depthTexture.image.width=Z.width,Z.depthTexture.image.height=Z.height,Z.depthTexture.needsUpdate=!0),B(Z.depthTexture,0);const ft=lt.__webglTexture,ut=k(Z);if(Z.depthTexture.format===wo)q(Z)?h.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ft,0,ut):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ft,0);else if(Z.depthTexture.format===Ao)q(Z)?h.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ft,0,ut):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function u(nt){const Z=i.get(nt),at=nt.isWebGLCubeRenderTarget===!0;if(Z.__boundDepthTexture!==nt.depthTexture){const lt=nt.depthTexture;if(Z.__depthDisposeCallback&&Z.__depthDisposeCallback(),lt){const ft=()=>{delete Z.__boundDepthTexture,delete Z.__depthDisposeCallback,lt.removeEventListener("dispose",ft)};lt.addEventListener("dispose",ft),Z.__depthDisposeCallback=ft}Z.__boundDepthTexture=lt}if(nt.depthTexture&&!Z.__autoAllocateDepthBuffer){if(at)throw new Error("target.depthTexture not supported in Cube render targets");const lt=nt.texture.mipmaps;lt&&lt.length>0?f(Z.__webglFramebuffer[0],nt):f(Z.__webglFramebuffer,nt)}else if(at){Z.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglFramebuffer[lt]),Z.__webglDepthbuffer[lt]===void 0)Z.__webglDepthbuffer[lt]=n.createRenderbuffer(),d(Z.__webglDepthbuffer[lt],nt,!1);else{const ft=nt.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=Z.__webglDepthbuffer[lt];n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,ut)}}else{const lt=nt.texture.mipmaps;if(lt&&lt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglFramebuffer),Z.__webglDepthbuffer===void 0)Z.__webglDepthbuffer=n.createRenderbuffer(),d(Z.__webglDepthbuffer,nt,!1);else{const ft=nt.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=Z.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,ut)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function g(nt,Z,at){const lt=i.get(nt);Z!==void 0&&c(lt.__webglFramebuffer,nt,nt.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),at!==void 0&&u(nt)}function _(nt){const Z=nt.texture,at=i.get(nt),lt=i.get(Z);nt.addEventListener("dispose",X);const ft=nt.textures,ut=nt.isWebGLCubeRenderTarget===!0,bt=ft.length>1;if(bt||(lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture()),lt.__version=Z.version,r.memory.textures++),ut){at.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(Z.mipmaps&&Z.mipmaps.length>0){at.__webglFramebuffer[vt]=[];for(let wt=0;wt<Z.mipmaps.length;wt++)at.__webglFramebuffer[vt][wt]=n.createFramebuffer()}else at.__webglFramebuffer[vt]=n.createFramebuffer()}else{if(Z.mipmaps&&Z.mipmaps.length>0){at.__webglFramebuffer=[];for(let vt=0;vt<Z.mipmaps.length;vt++)at.__webglFramebuffer[vt]=n.createFramebuffer()}else at.__webglFramebuffer=n.createFramebuffer();if(bt)for(let vt=0,wt=ft.length;vt<wt;vt++){const St=i.get(ft[vt]);St.__webglTexture===void 0&&(St.__webglTexture=n.createTexture(),r.memory.textures++)}if(nt.samples>0&&q(nt)===!1){at.__webglMultisampledFramebuffer=n.createFramebuffer(),at.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let vt=0;vt<ft.length;vt++){const wt=ft[vt];at.__webglColorRenderbuffer[vt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,at.__webglColorRenderbuffer[vt]);const St=o.convert(wt.format,wt.colorSpace),_t=o.convert(wt.type),yt=Y(wt.internalFormat,St,_t,wt.colorSpace,nt.isXRRenderTarget===!0),It=k(nt);n.renderbufferStorageMultisample(n.RENDERBUFFER,It,yt,nt.width,nt.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,at.__webglColorRenderbuffer[vt])}n.bindRenderbuffer(n.RENDERBUFFER,null),nt.depthBuffer&&(at.__webglDepthRenderbuffer=n.createRenderbuffer(),d(at.__webglDepthRenderbuffer,nt,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ut){e.bindTexture(n.TEXTURE_CUBE_MAP,lt.__webglTexture),C(n.TEXTURE_CUBE_MAP,Z);for(let vt=0;vt<6;vt++)if(Z.mipmaps&&Z.mipmaps.length>0)for(let wt=0;wt<Z.mipmaps.length;wt++)c(at.__webglFramebuffer[vt][wt],nt,Z,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,wt);else c(at.__webglFramebuffer[vt],nt,Z,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);P(Z)&&I(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let vt=0,wt=ft.length;vt<wt;vt++){const St=ft[vt],_t=i.get(St);let yt=n.TEXTURE_2D;(nt.isWebGL3DRenderTarget||nt.isWebGLArrayRenderTarget)&&(yt=nt.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(yt,_t.__webglTexture),C(yt,St),c(at.__webglFramebuffer,nt,St,n.COLOR_ATTACHMENT0+vt,yt,0),P(St)&&I(yt)}e.unbindTexture()}else{let vt=n.TEXTURE_2D;if((nt.isWebGL3DRenderTarget||nt.isWebGLArrayRenderTarget)&&(vt=nt.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(vt,lt.__webglTexture),C(vt,Z),Z.mipmaps&&Z.mipmaps.length>0)for(let wt=0;wt<Z.mipmaps.length;wt++)c(at.__webglFramebuffer[wt],nt,Z,n.COLOR_ATTACHMENT0,vt,wt);else c(at.__webglFramebuffer,nt,Z,n.COLOR_ATTACHMENT0,vt,0);P(Z)&&I(vt),e.unbindTexture()}nt.depthBuffer&&u(nt)}function y(nt){const Z=nt.textures;for(let at=0,lt=Z.length;at<lt;at++){const ft=Z[at];if(P(ft)){const ut=G(nt),bt=i.get(ft).__webglTexture;e.bindTexture(ut,bt),I(ut),e.unbindTexture()}}}const b=[],D=[];function H(nt){if(nt.samples>0){if(q(nt)===!1){const Z=nt.textures,at=nt.width,lt=nt.height;let ft=n.COLOR_BUFFER_BIT;const ut=nt.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=i.get(nt),vt=Z.length>1;if(vt)for(let St=0;St<Z.length;St++)e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer);const wt=nt.texture.mipmaps;wt&&wt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let St=0;St<Z.length;St++){if(nt.resolveDepthBuffer&&(nt.depthBuffer&&(ft|=n.DEPTH_BUFFER_BIT),nt.stencilBuffer&&nt.resolveStencilBuffer&&(ft|=n.STENCIL_BUFFER_BIT)),vt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,bt.__webglColorRenderbuffer[St]);const _t=i.get(Z[St]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,_t,0)}n.blitFramebuffer(0,0,at,lt,0,0,at,lt,ft,n.NEAREST),m===!0&&(b.length=0,D.length=0,b.push(n.COLOR_ATTACHMENT0+St),nt.depthBuffer&&nt.resolveDepthBuffer===!1&&(b.push(ut),D.push(ut),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,b))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),vt)for(let St=0;St<Z.length;St++){e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,bt.__webglColorRenderbuffer[St]);const _t=i.get(Z[St]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,_t,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(nt.depthBuffer&&nt.resolveDepthBuffer===!1&&m){const Z=nt.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Z])}}}function k(nt){return Math.min(s.maxSamples,nt.samples)}function q(nt){const Z=i.get(nt);return nt.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&Z.__useRenderToTexture!==!1}function et(nt){const Z=r.render.frame;S.get(nt)!==Z&&(S.set(nt,Z),nt.update())}function st(nt,Z){const at=nt.colorSpace,lt=nt.format,ft=nt.type;return nt.isCompressedTexture===!0||nt.isVideoTexture===!0||at!==Vi&&at!==jn&&(ie.getTransfer(at)===le?(lt!==hn||ft!==Nn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_e("WebGLTextures: Unsupported texture color space:",at)),Z}function rt(nt){return typeof HTMLImageElement<"u"&&nt instanceof HTMLImageElement?(M.width=nt.naturalWidth||nt.width,M.height=nt.naturalHeight||nt.height):typeof VideoFrame<"u"&&nt instanceof VideoFrame?(M.width=nt.displayWidth,M.height=nt.displayHeight):(M.width=nt.width,M.height=nt.height),M}this.allocateTextureUnit=tt,this.resetTextureUnits=it,this.setTexture2D=B,this.setTexture2DArray=F,this.setTexture3D=N,this.setTextureCube=W,this.rebindTextures=g,this.setupRenderTarget=_,this.updateRenderTargetMipmap=y,this.updateMultisampleRenderTarget=H,this.setupDepthRenderbuffer=u,this.setupFrameBufferTexture=c,this.useMultisampledRTT=q}function Bh(n,t){function e(i,s=jn){let o;const r=ie.getTransfer(s);if(i===Nn)return n.UNSIGNED_BYTE;if(i===b0)return n.UNSIGNED_SHORT_4_4_4_4;if(i===M0)return n.UNSIGNED_SHORT_5_5_5_1;if(i===lc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===fc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ac)return n.BYTE;if(i===cc)return n.SHORT;if(i===Eo)return n.UNSIGNED_SHORT;if(i===v0)return n.INT;if(i===hi)return n.UNSIGNED_INT;if(i===Mn)return n.FLOAT;if(i===qi)return n.HALF_FLOAT;if(i===uc)return n.ALPHA;if(i===dc)return n.RGB;if(i===hn)return n.RGBA;if(i===wo)return n.DEPTH_COMPONENT;if(i===Ao)return n.DEPTH_STENCIL;if(i===Cs)return n.RED;if(i===S0)return n.RED_INTEGER;if(i===y0)return n.RG;if(i===E0)return n.RG_INTEGER;if(i===T0)return n.RGBA_INTEGER;if(i===xs||i===ms||i===gs||i===_s)if(r===le)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===xs)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ms)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===gs)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_s)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===xs)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ms)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===gs)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_s)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nr||i===Fr||i===Or||i===kr)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Nr)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fr)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Or)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kr)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Br||i===zr||i===Vr)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Br||i===zr)return r===le?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Vr)return r===le?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Gr||i===Hr||i===Wr||i===Xr||i===jr||i===qr||i===Yr||i===$r||i===Zr||i===Kr||i===Jr||i===Qr||i===t0||i===e0)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Gr)return r===le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hr)return r===le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wr)return r===le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xr)return r===le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jr)return r===le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qr)return r===le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yr)return r===le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$r)return r===le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zr)return r===le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Kr)return r===le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jr)return r===le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qr)return r===le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===t0)return r===le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===e0)return r===le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===n0||i===i0||i===o0)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===n0)return r===le?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===i0)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===o0)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===s0||i===r0||i===a0||i===c0)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===s0)return o.COMPRESSED_RED_RGTC1_EXT;if(i===r0)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===a0)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===c0)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===To?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const zh=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vh=`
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

}`;class Gh{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Ac(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ye({vertexShader:zh,fragmentShader:Vh,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Gt(new Jn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hh extends Yi{constructor(t,e){super();const i=this;let s=null,o=1,r=null,h="local-floor",m=1,M=null,S=null,w=null,R=null,E=null,L=null;const O=typeof XRWebGLBinding<"u",P=new Gh,I={},G=e.getContextAttributes();let Y=null,$=null;const ot=[],K=[],X=new Jt;let Q=null;const V=new on;V.viewport=new ve;const U=new on;U.viewport=new ve;const j=[V,U],it=new cf;let tt=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(a){let l=ot[a];return l===void 0&&(l=new rr,ot[a]=l),l.getTargetRaySpace()},this.getControllerGrip=function(a){let l=ot[a];return l===void 0&&(l=new rr,ot[a]=l),l.getGripSpace()},this.getHand=function(a){let l=ot[a];return l===void 0&&(l=new rr,ot[a]=l),l.getHandSpace()};function B(a){const l=K.indexOf(a.inputSource);if(l===-1)return;const c=ot[l];c!==void 0&&(c.update(a.inputSource,a.frame,M||r),c.dispatchEvent({type:a.type,data:a.inputSource}))}function F(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",N);for(let a=0;a<ot.length;a++){const l=K[a];l!==null&&(K[a]=null,ot[a].disconnect(l))}tt=null,J=null,P.reset();for(const a in I)delete I[a];t.setRenderTarget(Y),E=null,R=null,w=null,s=null,$=null,p.stop(),i.isPresenting=!1,t.setPixelRatio(Q),t.setSize(X.width,X.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(a){o=a,i.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(a){h=a,i.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return M||r},this.setReferenceSpace=function(a){M=a},this.getBaseLayer=function(){return R!==null?R:E},this.getBinding=function(){return w===null&&O&&(w=new XRWebGLBinding(s,e)),w},this.getFrame=function(){return L},this.getSession=function(){return s},this.setSession=async function(a){if(s=a,s!==null){if(Y=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",F),s.addEventListener("inputsourceschange",N),G.xrCompatible!==!0&&await e.makeXRCompatible(),Q=t.getPixelRatio(),t.getSize(X),O&&"createProjectionLayer"in XRWebGLBinding.prototype){let c=null,d=null,f=null;G.depth&&(f=G.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,c=G.stencil?Ao:wo,d=G.stencil?To:hi);const u={colorFormat:e.RGBA8,depthFormat:f,scaleFactor:o};w=this.getBinding(),R=w.createProjectionLayer(u),s.updateRenderState({layers:[R]}),t.setPixelRatio(1),t.setSize(R.textureWidth,R.textureHeight,!1),$=new Fn(R.textureWidth,R.textureHeight,{format:hn,type:Nn,depthTexture:new P0(R.textureWidth,R.textureHeight,d,void 0,void 0,void 0,void 0,void 0,void 0,c),stencilBuffer:G.stencil,colorSpace:t.outputColorSpace,samples:G.antialias?4:0,resolveDepthBuffer:R.ignoreDepthValues===!1,resolveStencilBuffer:R.ignoreDepthValues===!1})}else{const c={antialias:G.antialias,alpha:!0,depth:G.depth,stencil:G.stencil,framebufferScaleFactor:o};E=new XRWebGLLayer(s,e,c),s.updateRenderState({baseLayer:E}),t.setPixelRatio(1),t.setSize(E.framebufferWidth,E.framebufferHeight,!1),$=new Fn(E.framebufferWidth,E.framebufferHeight,{format:hn,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:G.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1})}$.isXRRenderTarget=!0,this.setFoveation(m),M=null,r=await s.requestReferenceSpace(h),p.setContext(s),p.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return P.getDepthTexture()};function N(a){for(let l=0;l<a.removed.length;l++){const c=a.removed[l],d=K.indexOf(c);d>=0&&(K[d]=null,ot[d].disconnect(c))}for(let l=0;l<a.added.length;l++){const c=a.added[l];let d=K.indexOf(c);if(d===-1){for(let u=0;u<ot.length;u++)if(u>=K.length){K.push(c),d=u;break}else if(K[u]===null){K[u]=c,d=u;break}if(d===-1)break}const f=ot[d];f&&f.connect(c)}}const W=new ht,z=new ht;function T(a,l,c){W.setFromMatrixPosition(l.matrixWorld),z.setFromMatrixPosition(c.matrixWorld);const d=W.distanceTo(z),f=l.projectionMatrix.elements,u=c.projectionMatrix.elements,g=f[14]/(f[10]-1),_=f[14]/(f[10]+1),y=(f[9]+1)/f[5],b=(f[9]-1)/f[5],D=(f[8]-1)/f[0],H=(u[8]+1)/u[0],k=g*D,q=g*H,et=d/(-D+H),st=et*-D;if(l.matrixWorld.decompose(a.position,a.quaternion,a.scale),a.translateX(st),a.translateZ(et),a.matrixWorld.compose(a.position,a.quaternion,a.scale),a.matrixWorldInverse.copy(a.matrixWorld).invert(),f[10]===-1)a.projectionMatrix.copy(l.projectionMatrix),a.projectionMatrixInverse.copy(l.projectionMatrixInverse);else{const rt=g+et,nt=_+et,Z=k-st,at=q+(d-st),lt=y*_/nt*rt,ft=b*_/nt*rt;a.projectionMatrix.makePerspective(Z,at,lt,ft,rt,nt),a.projectionMatrixInverse.copy(a.projectionMatrix).invert()}}function A(a,l){l===null?a.matrixWorld.copy(a.matrix):a.matrixWorld.multiplyMatrices(l.matrixWorld,a.matrix),a.matrixWorldInverse.copy(a.matrixWorld).invert()}this.updateCamera=function(a){if(s===null)return;let l=a.near,c=a.far;P.texture!==null&&(P.depthNear>0&&(l=P.depthNear),P.depthFar>0&&(c=P.depthFar)),it.near=U.near=V.near=l,it.far=U.far=V.far=c,(tt!==it.near||J!==it.far)&&(s.updateRenderState({depthNear:it.near,depthFar:it.far}),tt=it.near,J=it.far),it.layers.mask=a.layers.mask|6,V.layers.mask=it.layers.mask&3,U.layers.mask=it.layers.mask&5;const d=a.parent,f=it.cameras;A(it,d);for(let u=0;u<f.length;u++)A(f[u],d);f.length===2?T(it,V,U):it.projectionMatrix.copy(V.projectionMatrix),C(a,it,d)};function C(a,l,c){c===null?a.matrix.copy(l.matrixWorld):(a.matrix.copy(c.matrixWorld),a.matrix.invert(),a.matrix.multiply(l.matrixWorld)),a.matrix.decompose(a.position,a.quaternion,a.scale),a.updateMatrixWorld(!0),a.projectionMatrix.copy(l.projectionMatrix),a.projectionMatrixInverse.copy(l.projectionMatrixInverse),a.isPerspectiveCamera&&(a.fov=Co*2*Math.atan(1/a.projectionMatrix.elements[5]),a.zoom=1)}this.getCamera=function(){return it},this.getFoveation=function(){if(!(R===null&&E===null))return m},this.setFoveation=function(a){m=a,R!==null&&(R.fixedFoveation=a),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=a)},this.hasDepthSensing=function(){return P.texture!==null},this.getDepthSensingMesh=function(){return P.getMesh(it)},this.getCameraTexture=function(a){return I[a]};let v=null;function x(a,l){if(S=l.getViewerPose(M||r),L=l,S!==null){const c=S.views;E!==null&&(t.setRenderTargetFramebuffer($,E.framebuffer),t.setRenderTarget($));let d=!1;c.length!==it.cameras.length&&(it.cameras.length=0,d=!0);for(let _=0;_<c.length;_++){const y=c[_];let b=null;if(E!==null)b=E.getViewport(y);else{const H=w.getViewSubImage(R,y);b=H.viewport,_===0&&(t.setRenderTargetTextures($,H.colorTexture,H.depthStencilTexture),t.setRenderTarget($))}let D=j[_];D===void 0&&(D=new on,D.layers.enable(_),D.viewport=new ve,j[_]=D),D.matrix.fromArray(y.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(y.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(b.x,b.y,b.width,b.height),_===0&&(it.matrix.copy(D.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale)),d===!0&&it.cameras.push(D)}const f=s.enabledFeatures;if(f&&f.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&O){w=i.getBinding();const _=w.getDepthInformation(c[0]);_&&_.isValid&&_.texture&&P.init(_,s.renderState)}if(f&&f.includes("camera-access")&&O){t.state.unbindTexture(),w=i.getBinding();for(let _=0;_<c.length;_++){const y=c[_].camera;if(y){let b=I[y];b||(b=new Ac,I[y]=b);const D=w.getCameraImage(y);b.sourceTexture=D}}}}for(let c=0;c<ot.length;c++){const d=K[c],f=ot[c];d!==null&&f!==void 0&&f.update(d,l,M||r)}v&&v(a,l),l.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:l}),L=null}const p=new Lc;p.setAnimationLoop(x),this.setAnimationLoop=function(a){v=a},this.dispose=function(){}}}const ri=new We,Wh=new oe;function Xh(n,t){function e(P,I){P.matrixAutoUpdate===!0&&P.updateMatrix(),I.value.copy(P.matrix)}function i(P,I){I.color.getRGB(P.fogColor.value,Mc(n)),I.isFog?(P.fogNear.value=I.near,P.fogFar.value=I.far):I.isFogExp2&&(P.fogDensity.value=I.density)}function s(P,I,G,Y,$){I.isMeshBasicMaterial||I.isMeshLambertMaterial?o(P,I):I.isMeshToonMaterial?(o(P,I),w(P,I)):I.isMeshPhongMaterial?(o(P,I),S(P,I)):I.isMeshStandardMaterial?(o(P,I),R(P,I),I.isMeshPhysicalMaterial&&E(P,I,$)):I.isMeshMatcapMaterial?(o(P,I),L(P,I)):I.isMeshDepthMaterial?o(P,I):I.isMeshDistanceMaterial?(o(P,I),O(P,I)):I.isMeshNormalMaterial?o(P,I):I.isLineBasicMaterial?(r(P,I),I.isLineDashedMaterial&&h(P,I)):I.isPointsMaterial?m(P,I,G,Y):I.isSpriteMaterial?M(P,I):I.isShadowMaterial?(P.color.value.copy(I.color),P.opacity.value=I.opacity):I.isShaderMaterial&&(I.uniformsNeedUpdate=!1)}function o(P,I){P.opacity.value=I.opacity,I.color&&P.diffuse.value.copy(I.color),I.emissive&&P.emissive.value.copy(I.emissive).multiplyScalar(I.emissiveIntensity),I.map&&(P.map.value=I.map,e(I.map,P.mapTransform)),I.alphaMap&&(P.alphaMap.value=I.alphaMap,e(I.alphaMap,P.alphaMapTransform)),I.bumpMap&&(P.bumpMap.value=I.bumpMap,e(I.bumpMap,P.bumpMapTransform),P.bumpScale.value=I.bumpScale,I.side===De&&(P.bumpScale.value*=-1)),I.normalMap&&(P.normalMap.value=I.normalMap,e(I.normalMap,P.normalMapTransform),P.normalScale.value.copy(I.normalScale),I.side===De&&P.normalScale.value.negate()),I.displacementMap&&(P.displacementMap.value=I.displacementMap,e(I.displacementMap,P.displacementMapTransform),P.displacementScale.value=I.displacementScale,P.displacementBias.value=I.displacementBias),I.emissiveMap&&(P.emissiveMap.value=I.emissiveMap,e(I.emissiveMap,P.emissiveMapTransform)),I.specularMap&&(P.specularMap.value=I.specularMap,e(I.specularMap,P.specularMapTransform)),I.alphaTest>0&&(P.alphaTest.value=I.alphaTest);const G=t.get(I),Y=G.envMap,$=G.envMapRotation;Y&&(P.envMap.value=Y,ri.copy($),ri.x*=-1,ri.y*=-1,ri.z*=-1,Y.isCubeTexture&&Y.isRenderTargetTexture===!1&&(ri.y*=-1,ri.z*=-1),P.envMapRotation.value.setFromMatrix4(Wh.makeRotationFromEuler(ri)),P.flipEnvMap.value=Y.isCubeTexture&&Y.isRenderTargetTexture===!1?-1:1,P.reflectivity.value=I.reflectivity,P.ior.value=I.ior,P.refractionRatio.value=I.refractionRatio),I.lightMap&&(P.lightMap.value=I.lightMap,P.lightMapIntensity.value=I.lightMapIntensity,e(I.lightMap,P.lightMapTransform)),I.aoMap&&(P.aoMap.value=I.aoMap,P.aoMapIntensity.value=I.aoMapIntensity,e(I.aoMap,P.aoMapTransform))}function r(P,I){P.diffuse.value.copy(I.color),P.opacity.value=I.opacity,I.map&&(P.map.value=I.map,e(I.map,P.mapTransform))}function h(P,I){P.dashSize.value=I.dashSize,P.totalSize.value=I.dashSize+I.gapSize,P.scale.value=I.scale}function m(P,I,G,Y){P.diffuse.value.copy(I.color),P.opacity.value=I.opacity,P.size.value=I.size*G,P.scale.value=Y*.5,I.map&&(P.map.value=I.map,e(I.map,P.uvTransform)),I.alphaMap&&(P.alphaMap.value=I.alphaMap,e(I.alphaMap,P.alphaMapTransform)),I.alphaTest>0&&(P.alphaTest.value=I.alphaTest)}function M(P,I){P.diffuse.value.copy(I.color),P.opacity.value=I.opacity,P.rotation.value=I.rotation,I.map&&(P.map.value=I.map,e(I.map,P.mapTransform)),I.alphaMap&&(P.alphaMap.value=I.alphaMap,e(I.alphaMap,P.alphaMapTransform)),I.alphaTest>0&&(P.alphaTest.value=I.alphaTest)}function S(P,I){P.specular.value.copy(I.specular),P.shininess.value=Math.max(I.shininess,1e-4)}function w(P,I){I.gradientMap&&(P.gradientMap.value=I.gradientMap)}function R(P,I){P.metalness.value=I.metalness,I.metalnessMap&&(P.metalnessMap.value=I.metalnessMap,e(I.metalnessMap,P.metalnessMapTransform)),P.roughness.value=I.roughness,I.roughnessMap&&(P.roughnessMap.value=I.roughnessMap,e(I.roughnessMap,P.roughnessMapTransform)),I.envMap&&(P.envMapIntensity.value=I.envMapIntensity)}function E(P,I,G){P.ior.value=I.ior,I.sheen>0&&(P.sheenColor.value.copy(I.sheenColor).multiplyScalar(I.sheen),P.sheenRoughness.value=I.sheenRoughness,I.sheenColorMap&&(P.sheenColorMap.value=I.sheenColorMap,e(I.sheenColorMap,P.sheenColorMapTransform)),I.sheenRoughnessMap&&(P.sheenRoughnessMap.value=I.sheenRoughnessMap,e(I.sheenRoughnessMap,P.sheenRoughnessMapTransform))),I.clearcoat>0&&(P.clearcoat.value=I.clearcoat,P.clearcoatRoughness.value=I.clearcoatRoughness,I.clearcoatMap&&(P.clearcoatMap.value=I.clearcoatMap,e(I.clearcoatMap,P.clearcoatMapTransform)),I.clearcoatRoughnessMap&&(P.clearcoatRoughnessMap.value=I.clearcoatRoughnessMap,e(I.clearcoatRoughnessMap,P.clearcoatRoughnessMapTransform)),I.clearcoatNormalMap&&(P.clearcoatNormalMap.value=I.clearcoatNormalMap,e(I.clearcoatNormalMap,P.clearcoatNormalMapTransform),P.clearcoatNormalScale.value.copy(I.clearcoatNormalScale),I.side===De&&P.clearcoatNormalScale.value.negate())),I.dispersion>0&&(P.dispersion.value=I.dispersion),I.iridescence>0&&(P.iridescence.value=I.iridescence,P.iridescenceIOR.value=I.iridescenceIOR,P.iridescenceThicknessMinimum.value=I.iridescenceThicknessRange[0],P.iridescenceThicknessMaximum.value=I.iridescenceThicknessRange[1],I.iridescenceMap&&(P.iridescenceMap.value=I.iridescenceMap,e(I.iridescenceMap,P.iridescenceMapTransform)),I.iridescenceThicknessMap&&(P.iridescenceThicknessMap.value=I.iridescenceThicknessMap,e(I.iridescenceThicknessMap,P.iridescenceThicknessMapTransform))),I.transmission>0&&(P.transmission.value=I.transmission,P.transmissionSamplerMap.value=G.texture,P.transmissionSamplerSize.value.set(G.width,G.height),I.transmissionMap&&(P.transmissionMap.value=I.transmissionMap,e(I.transmissionMap,P.transmissionMapTransform)),P.thickness.value=I.thickness,I.thicknessMap&&(P.thicknessMap.value=I.thicknessMap,e(I.thicknessMap,P.thicknessMapTransform)),P.attenuationDistance.value=I.attenuationDistance,P.attenuationColor.value.copy(I.attenuationColor)),I.anisotropy>0&&(P.anisotropyVector.value.set(I.anisotropy*Math.cos(I.anisotropyRotation),I.anisotropy*Math.sin(I.anisotropyRotation)),I.anisotropyMap&&(P.anisotropyMap.value=I.anisotropyMap,e(I.anisotropyMap,P.anisotropyMapTransform))),P.specularIntensity.value=I.specularIntensity,P.specularColor.value.copy(I.specularColor),I.specularColorMap&&(P.specularColorMap.value=I.specularColorMap,e(I.specularColorMap,P.specularColorMapTransform)),I.specularIntensityMap&&(P.specularIntensityMap.value=I.specularIntensityMap,e(I.specularIntensityMap,P.specularIntensityMapTransform))}function L(P,I){I.matcap&&(P.matcap.value=I.matcap)}function O(P,I){const G=t.get(I).light;P.referencePosition.value.setFromMatrixPosition(G.matrixWorld),P.nearDistance.value=G.shadow.camera.near,P.farDistance.value=G.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function jh(n,t,e,i){let s={},o={},r=[];const h=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function m(G,Y){const $=Y.program;i.uniformBlockBinding(G,$)}function M(G,Y){let $=s[G.id];$===void 0&&(L(G),$=S(G),s[G.id]=$,G.addEventListener("dispose",P));const ot=Y.program;i.updateUBOMapping(G,ot);const K=t.render.frame;o[G.id]!==K&&(R(G),o[G.id]=K)}function S(G){const Y=w();G.__bindingPointIndex=Y;const $=n.createBuffer(),ot=G.__size,K=G.usage;return n.bindBuffer(n.UNIFORM_BUFFER,$),n.bufferData(n.UNIFORM_BUFFER,ot,K),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,Y,$),$}function w(){for(let G=0;G<h;G++)if(r.indexOf(G)===-1)return r.push(G),G;return _e("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function R(G){const Y=s[G.id],$=G.uniforms,ot=G.__cache;n.bindBuffer(n.UNIFORM_BUFFER,Y);for(let K=0,X=$.length;K<X;K++){const Q=Array.isArray($[K])?$[K]:[$[K]];for(let V=0,U=Q.length;V<U;V++){const j=Q[V];if(E(j,K,V,ot)===!0){const it=j.__offset,tt=Array.isArray(j.value)?j.value:[j.value];let J=0;for(let B=0;B<tt.length;B++){const F=tt[B],N=O(F);typeof F=="number"||typeof F=="boolean"?(j.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,it+J,j.__data)):F.isMatrix3?(j.__data[0]=F.elements[0],j.__data[1]=F.elements[1],j.__data[2]=F.elements[2],j.__data[3]=0,j.__data[4]=F.elements[3],j.__data[5]=F.elements[4],j.__data[6]=F.elements[5],j.__data[7]=0,j.__data[8]=F.elements[6],j.__data[9]=F.elements[7],j.__data[10]=F.elements[8],j.__data[11]=0):(F.toArray(j.__data,J),J+=N.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,it,j.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function E(G,Y,$,ot){const K=G.value,X=Y+"_"+$;if(ot[X]===void 0)return typeof K=="number"||typeof K=="boolean"?ot[X]=K:ot[X]=K.clone(),!0;{const Q=ot[X];if(typeof K=="number"||typeof K=="boolean"){if(Q!==K)return ot[X]=K,!0}else if(Q.equals(K)===!1)return Q.copy(K),!0}return!1}function L(G){const Y=G.uniforms;let $=0;const ot=16;for(let X=0,Q=Y.length;X<Q;X++){const V=Array.isArray(Y[X])?Y[X]:[Y[X]];for(let U=0,j=V.length;U<j;U++){const it=V[U],tt=Array.isArray(it.value)?it.value:[it.value];for(let J=0,B=tt.length;J<B;J++){const F=tt[J],N=O(F),W=$%ot,z=W%N.boundary,T=W+z;$+=z,T!==0&&ot-T<N.storage&&($+=ot-T),it.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),it.__offset=$,$+=N.storage}}}const K=$%ot;return K>0&&($+=ot-K),G.__size=$,G.__cache={},this}function O(G){const Y={boundary:0,storage:0};return typeof G=="number"||typeof G=="boolean"?(Y.boundary=4,Y.storage=4):G.isVector2?(Y.boundary=8,Y.storage=8):G.isVector3||G.isColor?(Y.boundary=16,Y.storage=12):G.isVector4?(Y.boundary=16,Y.storage=16):G.isMatrix3?(Y.boundary=48,Y.storage=48):G.isMatrix4?(Y.boundary=64,Y.storage=64):G.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):qt("WebGLRenderer: Unsupported uniform value type.",G),Y}function P(G){const Y=G.target;Y.removeEventListener("dispose",P);const $=r.indexOf(Y.__bindingPointIndex);r.splice($,1),n.deleteBuffer(s[Y.id]),delete s[Y.id],delete o[Y.id]}function I(){for(const G in s)n.deleteBuffer(s[G]);r=[],s={},o={}}return{bind:m,update:M,dispose:I}}const qh=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let Cn=null;function Yh(){return Cn===null&&(Cn=new Fo(qh,32,32,y0,qi),Cn.minFilter=ke,Cn.magFilter=ke,Cn.wrapS=Dn,Cn.wrapT=Dn,Cn.generateMipmaps=!1,Cn.needsUpdate=!0),Cn}class $h{constructor(t={}){const{canvas:e=Wl(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:M=!1,powerPreference:S="default",failIfMajorPerformanceCaveat:w=!1,reversedDepthBuffer:R=!1}=t;this.isWebGLRenderer=!0;let E;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=i.getContextAttributes().alpha}else E=r;const L=new Set([T0,E0,S0]),O=new Set([Nn,hi,Eo,To,b0,M0]),P=new Uint32Array(4),I=new Int32Array(4);let G=null,Y=null;const $=[],ot=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const K=this;let X=!1;this._outputColorSpace=$e;let Q=0,V=0,U=null,j=-1,it=null;const tt=new ve,J=new ve;let B=null;const F=new Tt(0);let N=0,W=e.width,z=e.height,T=1,A=null,C=null;const v=new ve(0,0,W,z),x=new ve(0,0,W,z);let p=!1;const a=new wc;let l=!1,c=!1;const d=new oe,f=new ht,u=new ve,g={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let _=!1;function y(){return U===null?T:1}let b=i;function D(ct,pt){return e.getContext(ct,pt)}try{const ct={alpha:!0,depth:s,stencil:o,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:M,powerPreference:S,failIfMajorPerformanceCaveat:w};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${g0}`),e.addEventListener("webglcontextlost",Et,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),b===null){const pt="webgl2";if(b=D(pt,ct),b===null)throw D(pt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(ct){throw ct("WebGLRenderer: "+ct.message),ct}let H,k,q,et,st,rt,nt,Z,at,lt,ft,ut,bt,vt,wt,St,_t,yt,It,Bt,Nt,jt,dt,Lt;function Ct(){H=new i2(b),H.init(),jt=new Bh(b,H),k=new Yd(b,H,t,jt),q=new Oh(b,H),k.reversedDepthBuffer&&R&&q.buffers.depth.setReversed(!0),et=new r2(b),st=new Eh,rt=new kh(b,H,q,st,k,jt,et),nt=new Zd(K),Z=new n2(K),at=new ff(b),dt=new jd(b,at),lt=new o2(b,at,et,dt),ft=new c2(b,lt,at,et),It=new a2(b,k,rt),St=new $d(st),ut=new yh(K,nt,Z,H,k,dt,St),bt=new Xh(K,st),vt=new wh,wt=new Lh(H),yt=new Xd(K,nt,Z,q,ft,E,m),_t=new Nh(K,ft,k),Lt=new jh(b,et,k,q),Bt=new qd(b,H,et),Nt=new s2(b,H,et),et.programs=ut.programs,K.capabilities=k,K.extensions=H,K.properties=st,K.renderLists=vt,K.shadowMap=_t,K.state=q,K.info=et}Ct();const Pt=new Hh(K,b);this.xr=Pt,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){const ct=H.get("WEBGL_lose_context");ct&&ct.loseContext()},this.forceContextRestore=function(){const ct=H.get("WEBGL_lose_context");ct&&ct.restoreContext()},this.getPixelRatio=function(){return T},this.setPixelRatio=function(ct){ct!==void 0&&(T=ct,this.setSize(W,z,!1))},this.getSize=function(ct){return ct.set(W,z)},this.setSize=function(ct,pt,mt=!0){if(Pt.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}W=ct,z=pt,e.width=Math.floor(ct*T),e.height=Math.floor(pt*T),mt===!0&&(e.style.width=ct+"px",e.style.height=pt+"px"),this.setViewport(0,0,ct,pt)},this.getDrawingBufferSize=function(ct){return ct.set(W*T,z*T).floor()},this.setDrawingBufferSize=function(ct,pt,mt){W=ct,z=pt,T=mt,e.width=Math.floor(ct*mt),e.height=Math.floor(pt*mt),this.setViewport(0,0,ct,pt)},this.getCurrentViewport=function(ct){return ct.copy(tt)},this.getViewport=function(ct){return ct.copy(v)},this.setViewport=function(ct,pt,mt,gt){ct.isVector4?v.set(ct.x,ct.y,ct.z,ct.w):v.set(ct,pt,mt,gt),q.viewport(tt.copy(v).multiplyScalar(T).round())},this.getScissor=function(ct){return ct.copy(x)},this.setScissor=function(ct,pt,mt,gt){ct.isVector4?x.set(ct.x,ct.y,ct.z,ct.w):x.set(ct,pt,mt,gt),q.scissor(J.copy(x).multiplyScalar(T).round())},this.getScissorTest=function(){return p},this.setScissorTest=function(ct){q.setScissorTest(p=ct)},this.setOpaqueSort=function(ct){A=ct},this.setTransparentSort=function(ct){C=ct},this.getClearColor=function(ct){return ct.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(ct=!0,pt=!0,mt=!0){let gt=0;if(ct){let xt=!1;if(U!==null){const Rt=U.texture.format;xt=L.has(Rt)}if(xt){const Rt=U.texture.type,Ut=O.has(Rt),kt=yt.getClearColor(),Ft=yt.getClearAlpha(),Ht=kt.r,Wt=kt.g,zt=kt.b;Ut?(P[0]=Ht,P[1]=Wt,P[2]=zt,P[3]=Ft,b.clearBufferuiv(b.COLOR,0,P)):(I[0]=Ht,I[1]=Wt,I[2]=zt,I[3]=Ft,b.clearBufferiv(b.COLOR,0,I))}else gt|=b.COLOR_BUFFER_BIT}pt&&(gt|=b.DEPTH_BUFFER_BIT),mt&&(gt|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b.clear(gt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),yt.dispose(),vt.dispose(),wt.dispose(),st.dispose(),nt.dispose(),Z.dispose(),ft.dispose(),dt.dispose(),Lt.dispose(),ut.dispose(),Pt.dispose(),Pt.removeEventListener("sessionstart",z0),Pt.removeEventListener("sessionend",V0),Qn.stop()};function Et(ct){ct.preventDefault(),ea("WebGLRenderer: Context Lost."),X=!0}function Mt(){ea("WebGLRenderer: Context Restored."),X=!1;const ct=et.autoReset,pt=_t.enabled,mt=_t.autoUpdate,gt=_t.needsUpdate,xt=_t.type;Ct(),et.autoReset=ct,_t.enabled=pt,_t.autoUpdate=mt,_t.needsUpdate=gt,_t.type=xt}function Ot(ct){_e("WebGLRenderer: A WebGL context could not be created. Reason: ",ct.statusMessage)}function Yt(ct){const pt=ct.target;pt.removeEventListener("dispose",Yt),ue(pt)}function ue(ct){ae(ct),st.remove(ct)}function ae(ct){const pt=st.get(ct).programs;pt!==void 0&&(pt.forEach(function(mt){ut.releaseProgram(mt)}),ct.isShaderMaterial&&ut.releaseShaderCache(ct))}this.renderBufferDirect=function(ct,pt,mt,gt,xt,Rt){pt===null&&(pt=g);const Ut=xt.isMesh&&xt.matrixWorld.determinant()<0,kt=Zc(ct,pt,mt,gt,xt);q.setMaterial(gt,Ut);let Ft=mt.index,Ht=1;if(gt.wireframe===!0){if(Ft=lt.getWireframeAttribute(mt),Ft===void 0)return;Ht=2}const Wt=mt.drawRange,zt=mt.attributes.position;let te=Wt.start*Ht,ce=(Wt.start+Wt.count)*Ht;Rt!==null&&(te=Math.max(te,Rt.start*Ht),ce=Math.min(ce,(Rt.start+Rt.count)*Ht)),Ft!==null?(te=Math.max(te,0),ce=Math.min(ce,Ft.count)):zt!=null&&(te=Math.max(te,0),ce=Math.min(ce,zt.count));const xe=ce-te;if(xe<0||xe===1/0)return;dt.setup(xt,gt,kt,mt,Ft);let me,fe=Bt;if(Ft!==null&&(me=at.get(Ft),fe=Nt,fe.setIndex(me)),xt.isMesh)gt.wireframe===!0?(q.setLineWidth(gt.wireframeLinewidth*y()),fe.setMode(b.LINES)):fe.setMode(b.TRIANGLES);else if(xt.isLine){let Vt=gt.linewidth;Vt===void 0&&(Vt=1),q.setLineWidth(Vt*y()),xt.isLineSegments?fe.setMode(b.LINES):xt.isLineLoop?fe.setMode(b.LINE_LOOP):fe.setMode(b.LINE_STRIP)}else xt.isPoints?fe.setMode(b.POINTS):xt.isSprite&&fe.setMode(b.TRIANGLES);if(xt.isBatchedMesh)if(xt._multiDrawInstances!==null)Ro("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),fe.renderMultiDrawInstances(xt._multiDrawStarts,xt._multiDrawCounts,xt._multiDrawCount,xt._multiDrawInstances);else if(H.get("WEBGL_multi_draw"))fe.renderMultiDraw(xt._multiDrawStarts,xt._multiDrawCounts,xt._multiDrawCount);else{const Vt=xt._multiDrawStarts,de=xt._multiDrawCounts,ne=xt._multiDrawCount,Xe=Ft?at.get(Ft).bytesPerElement:1,gi=st.get(gt).currentProgram.getUniforms();for(let je=0;je<ne;je++)gi.setValue(b,"_gl_DrawID",je),fe.render(Vt[je]/Xe,de[je])}else if(xt.isInstancedMesh)fe.renderInstances(te,xe,xt.count);else if(mt.isInstancedBufferGeometry){const Vt=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,de=Math.min(mt.instanceCount,Vt);fe.renderInstances(te,xe,de)}else fe.render(te,xe)};function gn(ct,pt,mt){ct.transparent===!0&&ct.side===$t&&ct.forceSinglePass===!1?(ct.side=De,ct.needsUpdate=!0,Bo(ct,pt,mt),ct.side=Zn,ct.needsUpdate=!0,Bo(ct,pt,mt),ct.side=$t):Bo(ct,pt,mt)}this.compile=function(ct,pt,mt=null){mt===null&&(mt=ct),Y=wt.get(mt),Y.init(pt),ot.push(Y),mt.traverseVisible(function(xt){xt.isLight&&xt.layers.test(pt.layers)&&(Y.pushLight(xt),xt.castShadow&&Y.pushShadow(xt))}),ct!==mt&&ct.traverseVisible(function(xt){xt.isLight&&xt.layers.test(pt.layers)&&(Y.pushLight(xt),xt.castShadow&&Y.pushShadow(xt))}),Y.setupLights();const gt=new Set;return ct.traverse(function(xt){if(!(xt.isMesh||xt.isPoints||xt.isLine||xt.isSprite))return;const Rt=xt.material;if(Rt)if(Array.isArray(Rt))for(let Ut=0;Ut<Rt.length;Ut++){const kt=Rt[Ut];gn(kt,mt,xt),gt.add(kt)}else gn(Rt,mt,xt),gt.add(Rt)}),Y=ot.pop(),gt},this.compileAsync=function(ct,pt,mt=null){const gt=this.compile(ct,pt,mt);return new Promise(xt=>{function Rt(){if(gt.forEach(function(Ut){st.get(Ut).currentProgram.isReady()&&gt.delete(Ut)}),gt.size===0){xt(ct);return}setTimeout(Rt,10)}H.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let an=null;function $c(ct){an&&an(ct)}function z0(){Qn.stop()}function V0(){Qn.start()}const Qn=new Lc;Qn.setAnimationLoop($c),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(ct){an=ct,Pt.setAnimationLoop(ct),ct===null?Qn.stop():Qn.start()},Pt.addEventListener("sessionstart",z0),Pt.addEventListener("sessionend",V0),this.render=function(ct,pt){if(pt!==void 0&&pt.isCamera!==!0){_e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;if(ct.matrixWorldAutoUpdate===!0&&ct.updateMatrixWorld(),pt.parent===null&&pt.matrixWorldAutoUpdate===!0&&pt.updateMatrixWorld(),Pt.enabled===!0&&Pt.isPresenting===!0&&(Pt.cameraAutoUpdate===!0&&Pt.updateCamera(pt),pt=Pt.getCamera()),ct.isScene===!0&&ct.onBeforeRender(K,ct,pt,U),Y=wt.get(ct,ot.length),Y.init(pt),ot.push(Y),d.multiplyMatrices(pt.projectionMatrix,pt.matrixWorldInverse),a.setFromProjectionMatrix(d,Sn,pt.reversedDepth),c=this.localClippingEnabled,l=St.init(this.clippingPlanes,c),G=vt.get(ct,$.length),G.init(),$.push(G),Pt.enabled===!0&&Pt.isPresenting===!0){const Rt=K.xr.getDepthSensingMesh();Rt!==null&&Os(Rt,pt,-1/0,K.sortObjects)}Os(ct,pt,0,K.sortObjects),G.finish(),K.sortObjects===!0&&G.sort(A,C),_=Pt.enabled===!1||Pt.isPresenting===!1||Pt.hasDepthSensing()===!1,_&&yt.addToRenderList(G,ct),this.info.render.frame++,l===!0&&St.beginShadows();const mt=Y.state.shadowsArray;_t.render(mt,ct,pt),l===!0&&St.endShadows(),this.info.autoReset===!0&&this.info.reset();const gt=G.opaque,xt=G.transmissive;if(Y.setupLights(),pt.isArrayCamera){const Rt=pt.cameras;if(xt.length>0)for(let Ut=0,kt=Rt.length;Ut<kt;Ut++){const Ft=Rt[Ut];H0(gt,xt,ct,Ft)}_&&yt.render(ct);for(let Ut=0,kt=Rt.length;Ut<kt;Ut++){const Ft=Rt[Ut];G0(G,ct,Ft,Ft.viewport)}}else xt.length>0&&H0(gt,xt,ct,pt),_&&yt.render(ct),G0(G,ct,pt);U!==null&&V===0&&(rt.updateMultisampleRenderTarget(U),rt.updateRenderTargetMipmap(U)),ct.isScene===!0&&ct.onAfterRender(K,ct,pt),dt.resetDefaultState(),j=-1,it=null,ot.pop(),ot.length>0?(Y=ot[ot.length-1],l===!0&&St.setGlobalState(K.clippingPlanes,Y.state.camera)):Y=null,$.pop(),$.length>0?G=$[$.length-1]:G=null};function Os(ct,pt,mt,gt){if(ct.visible===!1)return;if(ct.layers.test(pt.layers)){if(ct.isGroup)mt=ct.renderOrder;else if(ct.isLOD)ct.autoUpdate===!0&&ct.update(pt);else if(ct.isLight)Y.pushLight(ct),ct.castShadow&&Y.pushShadow(ct);else if(ct.isSprite){if(!ct.frustumCulled||a.intersectsSprite(ct)){gt&&u.setFromMatrixPosition(ct.matrixWorld).applyMatrix4(d);const Ut=ft.update(ct),kt=ct.material;kt.visible&&G.push(ct,Ut,kt,mt,u.z,null)}}else if((ct.isMesh||ct.isLine||ct.isPoints)&&(!ct.frustumCulled||a.intersectsObject(ct))){const Ut=ft.update(ct),kt=ct.material;if(gt&&(ct.boundingSphere!==void 0?(ct.boundingSphere===null&&ct.computeBoundingSphere(),u.copy(ct.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),u.copy(Ut.boundingSphere.center)),u.applyMatrix4(ct.matrixWorld).applyMatrix4(d)),Array.isArray(kt)){const Ft=Ut.groups;for(let Ht=0,Wt=Ft.length;Ht<Wt;Ht++){const zt=Ft[Ht],te=kt[zt.materialIndex];te&&te.visible&&G.push(ct,Ut,te,mt,u.z,zt)}}else kt.visible&&G.push(ct,Ut,kt,mt,u.z,null)}}const Rt=ct.children;for(let Ut=0,kt=Rt.length;Ut<kt;Ut++)Os(Rt[Ut],pt,mt,gt)}function G0(ct,pt,mt,gt){const{opaque:xt,transmissive:Rt,transparent:Ut}=ct;Y.setupLightsView(mt),l===!0&&St.setGlobalState(K.clippingPlanes,mt),gt&&q.viewport(tt.copy(gt)),xt.length>0&&ko(xt,pt,mt),Rt.length>0&&ko(Rt,pt,mt),Ut.length>0&&ko(Ut,pt,mt),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function H0(ct,pt,mt,gt){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;Y.state.transmissionRenderTarget[gt.id]===void 0&&(Y.state.transmissionRenderTarget[gt.id]=new Fn(1,1,{generateMipmaps:!0,type:H.has("EXT_color_buffer_half_float")||H.has("EXT_color_buffer_float")?qi:Nn,minFilter:dn,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));const Rt=Y.state.transmissionRenderTarget[gt.id],Ut=gt.viewport||tt;Rt.setSize(Ut.z*K.transmissionResolutionScale,Ut.w*K.transmissionResolutionScale);const kt=K.getRenderTarget(),Ft=K.getActiveCubeFace(),Ht=K.getActiveMipmapLevel();K.setRenderTarget(Rt),K.getClearColor(F),N=K.getClearAlpha(),N<1&&K.setClearColor(16777215,.5),K.clear(),_&&yt.render(mt);const Wt=K.toneMapping;K.toneMapping=Yn;const zt=gt.viewport;if(gt.viewport!==void 0&&(gt.viewport=void 0),Y.setupLightsView(gt),l===!0&&St.setGlobalState(K.clippingPlanes,gt),ko(ct,mt,gt),rt.updateMultisampleRenderTarget(Rt),rt.updateRenderTargetMipmap(Rt),H.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let ce=0,xe=pt.length;ce<xe;ce++){const me=pt[ce],{object:fe,geometry:Vt,material:de,group:ne}=me;if(de.side===$t&&fe.layers.test(gt.layers)){const Xe=de.side;de.side=De,de.needsUpdate=!0,W0(fe,mt,gt,Vt,de,ne),de.side=Xe,de.needsUpdate=!0,te=!0}}te===!0&&(rt.updateMultisampleRenderTarget(Rt),rt.updateRenderTargetMipmap(Rt))}K.setRenderTarget(kt,Ft,Ht),K.setClearColor(F,N),zt!==void 0&&(gt.viewport=zt),K.toneMapping=Wt}function ko(ct,pt,mt){const gt=pt.isScene===!0?pt.overrideMaterial:null;for(let xt=0,Rt=ct.length;xt<Rt;xt++){const Ut=ct[xt],{object:kt,geometry:Ft,group:Ht}=Ut;let Wt=Ut.material;Wt.allowOverride===!0&&gt!==null&&(Wt=gt),kt.layers.test(mt.layers)&&W0(kt,pt,mt,Ft,Wt,Ht)}}function W0(ct,pt,mt,gt,xt,Rt){ct.onBeforeRender(K,pt,mt,gt,xt,Rt),ct.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,ct.matrixWorld),ct.normalMatrix.getNormalMatrix(ct.modelViewMatrix),xt.onBeforeRender(K,pt,mt,gt,ct,Rt),xt.transparent===!0&&xt.side===$t&&xt.forceSinglePass===!1?(xt.side=De,xt.needsUpdate=!0,K.renderBufferDirect(mt,pt,gt,xt,ct,Rt),xt.side=Zn,xt.needsUpdate=!0,K.renderBufferDirect(mt,pt,gt,xt,ct,Rt),xt.side=$t):K.renderBufferDirect(mt,pt,gt,xt,ct,Rt),ct.onAfterRender(K,pt,mt,gt,xt,Rt)}function Bo(ct,pt,mt){pt.isScene!==!0&&(pt=g);const gt=st.get(ct),xt=Y.state.lights,Rt=Y.state.shadowsArray,Ut=xt.state.version,kt=ut.getParameters(ct,xt.state,Rt,pt,mt),Ft=ut.getProgramCacheKey(kt);let Ht=gt.programs;gt.environment=ct.isMeshStandardMaterial?pt.environment:null,gt.fog=pt.fog,gt.envMap=(ct.isMeshStandardMaterial?Z:nt).get(ct.envMap||gt.environment),gt.envMapRotation=gt.environment!==null&&ct.envMap===null?pt.environmentRotation:ct.envMapRotation,Ht===void 0&&(ct.addEventListener("dispose",Yt),Ht=new Map,gt.programs=Ht);let Wt=Ht.get(Ft);if(Wt!==void 0){if(gt.currentProgram===Wt&&gt.lightsStateVersion===Ut)return j0(ct,kt),Wt}else kt.uniforms=ut.getUniforms(ct),ct.onBeforeCompile(kt,K),Wt=ut.acquireProgram(kt,Ft),Ht.set(Ft,Wt),gt.uniforms=kt.uniforms;const zt=gt.uniforms;return(!ct.isShaderMaterial&&!ct.isRawShaderMaterial||ct.clipping===!0)&&(zt.clippingPlanes=St.uniform),j0(ct,kt),gt.needsLights=Jc(ct),gt.lightsStateVersion=Ut,gt.needsLights&&(zt.ambientLightColor.value=xt.state.ambient,zt.lightProbe.value=xt.state.probe,zt.directionalLights.value=xt.state.directional,zt.directionalLightShadows.value=xt.state.directionalShadow,zt.spotLights.value=xt.state.spot,zt.spotLightShadows.value=xt.state.spotShadow,zt.rectAreaLights.value=xt.state.rectArea,zt.ltc_1.value=xt.state.rectAreaLTC1,zt.ltc_2.value=xt.state.rectAreaLTC2,zt.pointLights.value=xt.state.point,zt.pointLightShadows.value=xt.state.pointShadow,zt.hemisphereLights.value=xt.state.hemi,zt.directionalShadowMap.value=xt.state.directionalShadowMap,zt.directionalShadowMatrix.value=xt.state.directionalShadowMatrix,zt.spotShadowMap.value=xt.state.spotShadowMap,zt.spotLightMatrix.value=xt.state.spotLightMatrix,zt.spotLightMap.value=xt.state.spotLightMap,zt.pointShadowMap.value=xt.state.pointShadowMap,zt.pointShadowMatrix.value=xt.state.pointShadowMatrix),gt.currentProgram=Wt,gt.uniformsList=null,Wt}function X0(ct){if(ct.uniformsList===null){const pt=ct.currentProgram.getUniforms();ct.uniformsList=vs.seqWithValue(pt.seq,ct.uniforms)}return ct.uniformsList}function j0(ct,pt){const mt=st.get(ct);mt.outputColorSpace=pt.outputColorSpace,mt.batching=pt.batching,mt.batchingColor=pt.batchingColor,mt.instancing=pt.instancing,mt.instancingColor=pt.instancingColor,mt.instancingMorph=pt.instancingMorph,mt.skinning=pt.skinning,mt.morphTargets=pt.morphTargets,mt.morphNormals=pt.morphNormals,mt.morphColors=pt.morphColors,mt.morphTargetsCount=pt.morphTargetsCount,mt.numClippingPlanes=pt.numClippingPlanes,mt.numIntersection=pt.numClipIntersection,mt.vertexAlphas=pt.vertexAlphas,mt.vertexTangents=pt.vertexTangents,mt.toneMapping=pt.toneMapping}function Zc(ct,pt,mt,gt,xt){pt.isScene!==!0&&(pt=g),rt.resetTextureUnits();const Rt=pt.fog,Ut=gt.isMeshStandardMaterial?pt.environment:null,kt=U===null?K.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Vi,Ft=(gt.isMeshStandardMaterial?Z:nt).get(gt.envMap||Ut),Ht=gt.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,Wt=!!mt.attributes.tangent&&(!!gt.normalMap||gt.anisotropy>0),zt=!!mt.morphAttributes.position,te=!!mt.morphAttributes.normal,ce=!!mt.morphAttributes.color;let xe=Yn;gt.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(xe=K.toneMapping);const me=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,fe=me!==void 0?me.length:0,Vt=st.get(gt),de=Y.state.lights;if(l===!0&&(c===!0||ct!==it)){const Ie=ct===it&&gt.id===j;St.setState(gt,ct,Ie)}let ne=!1;gt.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==de.state.version||Vt.outputColorSpace!==kt||xt.isBatchedMesh&&Vt.batching===!1||!xt.isBatchedMesh&&Vt.batching===!0||xt.isBatchedMesh&&Vt.batchingColor===!0&&xt.colorTexture===null||xt.isBatchedMesh&&Vt.batchingColor===!1&&xt.colorTexture!==null||xt.isInstancedMesh&&Vt.instancing===!1||!xt.isInstancedMesh&&Vt.instancing===!0||xt.isSkinnedMesh&&Vt.skinning===!1||!xt.isSkinnedMesh&&Vt.skinning===!0||xt.isInstancedMesh&&Vt.instancingColor===!0&&xt.instanceColor===null||xt.isInstancedMesh&&Vt.instancingColor===!1&&xt.instanceColor!==null||xt.isInstancedMesh&&Vt.instancingMorph===!0&&xt.morphTexture===null||xt.isInstancedMesh&&Vt.instancingMorph===!1&&xt.morphTexture!==null||Vt.envMap!==Ft||gt.fog===!0&&Vt.fog!==Rt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==St.numPlanes||Vt.numIntersection!==St.numIntersection)||Vt.vertexAlphas!==Ht||Vt.vertexTangents!==Wt||Vt.morphTargets!==zt||Vt.morphNormals!==te||Vt.morphColors!==ce||Vt.toneMapping!==xe||Vt.morphTargetsCount!==fe)&&(ne=!0):(ne=!0,Vt.__version=gt.version);let Xe=Vt.currentProgram;ne===!0&&(Xe=Bo(gt,pt,xt));let gi=!1,je=!1,no=!1;const he=Xe.getUniforms(),ze=Vt.uniforms;if(q.useProgram(Xe.program)&&(gi=!0,je=!0,no=!0),gt.id!==j&&(j=gt.id,je=!0),gi||it!==ct){q.buffers.depth.getReversed()&&ct.reversedDepth!==!0&&(ct._reversedDepth=!0,ct.updateProjectionMatrix()),he.setValue(b,"projectionMatrix",ct.projectionMatrix),he.setValue(b,"viewMatrix",ct.matrixWorldInverse);const Ve=he.map.cameraPosition;Ve!==void 0&&Ve.setValue(b,f.setFromMatrixPosition(ct.matrixWorld)),k.logarithmicDepthBuffer&&he.setValue(b,"logDepthBufFC",2/(Math.log(ct.far+1)/Math.LN2)),(gt.isMeshPhongMaterial||gt.isMeshToonMaterial||gt.isMeshLambertMaterial||gt.isMeshBasicMaterial||gt.isMeshStandardMaterial||gt.isShaderMaterial)&&he.setValue(b,"isOrthographic",ct.isOrthographicCamera===!0),it!==ct&&(it=ct,je=!0,no=!0)}if(xt.isSkinnedMesh){he.setOptional(b,xt,"bindMatrix"),he.setOptional(b,xt,"bindMatrixInverse");const Ie=xt.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),he.setValue(b,"boneTexture",Ie.boneTexture,rt))}xt.isBatchedMesh&&(he.setOptional(b,xt,"batchingTexture"),he.setValue(b,"batchingTexture",xt._matricesTexture,rt),he.setOptional(b,xt,"batchingIdTexture"),he.setValue(b,"batchingIdTexture",xt._indirectTexture,rt),he.setOptional(b,xt,"batchingColorTexture"),xt._colorsTexture!==null&&he.setValue(b,"batchingColorTexture",xt._colorsTexture,rt));const Qe=mt.morphAttributes;if((Qe.position!==void 0||Qe.normal!==void 0||Qe.color!==void 0)&&It.update(xt,mt,Xe),(je||Vt.receiveShadow!==xt.receiveShadow)&&(Vt.receiveShadow=xt.receiveShadow,he.setValue(b,"receiveShadow",xt.receiveShadow)),gt.isMeshGouraudMaterial&&gt.envMap!==null&&(ze.envMap.value=Ft,ze.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),gt.isMeshStandardMaterial&&gt.envMap===null&&pt.environment!==null&&(ze.envMapIntensity.value=pt.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=Yh()),je&&(he.setValue(b,"toneMappingExposure",K.toneMappingExposure),Vt.needsLights&&Kc(ze,no),Rt&&gt.fog===!0&&bt.refreshFogUniforms(ze,Rt),bt.refreshMaterialUniforms(ze,gt,T,z,Y.state.transmissionRenderTarget[ct.id]),vs.upload(b,X0(Vt),ze,rt)),gt.isShaderMaterial&&gt.uniformsNeedUpdate===!0&&(vs.upload(b,X0(Vt),ze,rt),gt.uniformsNeedUpdate=!1),gt.isSpriteMaterial&&he.setValue(b,"center",xt.center),he.setValue(b,"modelViewMatrix",xt.modelViewMatrix),he.setValue(b,"normalMatrix",xt.normalMatrix),he.setValue(b,"modelMatrix",xt.matrixWorld),gt.isShaderMaterial||gt.isRawShaderMaterial){const Ie=gt.uniformsGroups;for(let Ve=0,ks=Ie.length;Ve<ks;Ve++){const ti=Ie[Ve];Lt.update(ti,Xe),Lt.bind(ti,Xe)}}return Xe}function Kc(ct,pt){ct.ambientLightColor.needsUpdate=pt,ct.lightProbe.needsUpdate=pt,ct.directionalLights.needsUpdate=pt,ct.directionalLightShadows.needsUpdate=pt,ct.pointLights.needsUpdate=pt,ct.pointLightShadows.needsUpdate=pt,ct.spotLights.needsUpdate=pt,ct.spotLightShadows.needsUpdate=pt,ct.rectAreaLights.needsUpdate=pt,ct.hemisphereLights.needsUpdate=pt}function Jc(ct){return ct.isMeshLambertMaterial||ct.isMeshToonMaterial||ct.isMeshPhongMaterial||ct.isMeshStandardMaterial||ct.isShadowMaterial||ct.isShaderMaterial&&ct.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(ct,pt,mt){const gt=st.get(ct);gt.__autoAllocateDepthBuffer=ct.resolveDepthBuffer===!1,gt.__autoAllocateDepthBuffer===!1&&(gt.__useRenderToTexture=!1),st.get(ct.texture).__webglTexture=pt,st.get(ct.depthTexture).__webglTexture=gt.__autoAllocateDepthBuffer?void 0:mt,gt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(ct,pt){const mt=st.get(ct);mt.__webglFramebuffer=pt,mt.__useDefaultFramebuffer=pt===void 0};const Qc=b.createFramebuffer();this.setRenderTarget=function(ct,pt=0,mt=0){U=ct,Q=pt,V=mt;let gt=!0,xt=null,Rt=!1,Ut=!1;if(ct){const Ft=st.get(ct);if(Ft.__useDefaultFramebuffer!==void 0)q.bindFramebuffer(b.FRAMEBUFFER,null),gt=!1;else if(Ft.__webglFramebuffer===void 0)rt.setupRenderTarget(ct);else if(Ft.__hasExternalTextures)rt.rebindTextures(ct,st.get(ct.texture).__webglTexture,st.get(ct.depthTexture).__webglTexture);else if(ct.depthBuffer){const zt=ct.depthTexture;if(Ft.__boundDepthTexture!==zt){if(zt!==null&&st.has(zt)&&(ct.width!==zt.image.width||ct.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(ct)}}const Ht=ct.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Ut=!0);const Wt=st.get(ct).__webglFramebuffer;ct.isWebGLCubeRenderTarget?(Array.isArray(Wt[pt])?xt=Wt[pt][mt]:xt=Wt[pt],Rt=!0):ct.samples>0&&rt.useMultisampledRTT(ct)===!1?xt=st.get(ct).__webglMultisampledFramebuffer:Array.isArray(Wt)?xt=Wt[mt]:xt=Wt,tt.copy(ct.viewport),J.copy(ct.scissor),B=ct.scissorTest}else tt.copy(v).multiplyScalar(T).floor(),J.copy(x).multiplyScalar(T).floor(),B=p;if(mt!==0&&(xt=Qc),q.bindFramebuffer(b.FRAMEBUFFER,xt)&&gt&&q.drawBuffers(ct,xt),q.viewport(tt),q.scissor(J),q.setScissorTest(B),Rt){const Ft=st.get(ct.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ft.__webglTexture,mt)}else if(Ut){const Ft=pt;for(let Ht=0;Ht<ct.textures.length;Ht++){const Wt=st.get(ct.textures[Ht]);b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0+Ht,Wt.__webglTexture,mt,Ft)}}else if(ct!==null&&mt!==0){const Ft=st.get(ct.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Ft.__webglTexture,mt)}j=-1},this.readRenderTargetPixels=function(ct,pt,mt,gt,xt,Rt,Ut,kt=0){if(!(ct&&ct.isWebGLRenderTarget)){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=st.get(ct).__webglFramebuffer;if(ct.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ft=Ft[Ut]),Ft){q.bindFramebuffer(b.FRAMEBUFFER,Ft);try{const Ht=ct.textures[kt],Wt=Ht.format,zt=Ht.type;if(!k.textureFormatReadable(Wt)){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!k.textureTypeReadable(zt)){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}pt>=0&&pt<=ct.width-gt&&mt>=0&&mt<=ct.height-xt&&(ct.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+kt),b.readPixels(pt,mt,gt,xt,jt.convert(Wt),jt.convert(zt),Rt))}finally{const Ht=U!==null?st.get(U).__webglFramebuffer:null;q.bindFramebuffer(b.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(ct,pt,mt,gt,xt,Rt,Ut,kt=0){if(!(ct&&ct.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=st.get(ct).__webglFramebuffer;if(ct.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ft=Ft[Ut]),Ft)if(pt>=0&&pt<=ct.width-gt&&mt>=0&&mt<=ct.height-xt){q.bindFramebuffer(b.FRAMEBUFFER,Ft);const Ht=ct.textures[kt],Wt=Ht.format,zt=Ht.type;if(!k.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!k.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const te=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,te),b.bufferData(b.PIXEL_PACK_BUFFER,Rt.byteLength,b.STREAM_READ),ct.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+kt),b.readPixels(pt,mt,gt,xt,jt.convert(Wt),jt.convert(zt),0);const ce=U!==null?st.get(U).__webglFramebuffer:null;q.bindFramebuffer(b.FRAMEBUFFER,ce);const xe=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await Xl(b,xe,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,te),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,Rt),b.deleteBuffer(te),b.deleteSync(xe),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(ct,pt=null,mt=0){const gt=Math.pow(2,-mt),xt=Math.floor(ct.image.width*gt),Rt=Math.floor(ct.image.height*gt),Ut=pt!==null?pt.x:0,kt=pt!==null?pt.y:0;rt.setTexture2D(ct,0),b.copyTexSubImage2D(b.TEXTURE_2D,mt,0,0,Ut,kt,xt,Rt),q.unbindTexture()};const tl=b.createFramebuffer(),el=b.createFramebuffer();this.copyTextureToTexture=function(ct,pt,mt=null,gt=null,xt=0,Rt=null){Rt===null&&(xt!==0?(Ro("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Rt=xt,xt=0):Rt=0);let Ut,kt,Ft,Ht,Wt,zt,te,ce,xe;const me=ct.isCompressedTexture?ct.mipmaps[Rt]:ct.image;if(mt!==null)Ut=mt.max.x-mt.min.x,kt=mt.max.y-mt.min.y,Ft=mt.isBox3?mt.max.z-mt.min.z:1,Ht=mt.min.x,Wt=mt.min.y,zt=mt.isBox3?mt.min.z:0;else{const Qe=Math.pow(2,-xt);Ut=Math.floor(me.width*Qe),kt=Math.floor(me.height*Qe),ct.isDataArrayTexture?Ft=me.depth:ct.isData3DTexture?Ft=Math.floor(me.depth*Qe):Ft=1,Ht=0,Wt=0,zt=0}gt!==null?(te=gt.x,ce=gt.y,xe=gt.z):(te=0,ce=0,xe=0);const fe=jt.convert(pt.format),Vt=jt.convert(pt.type);let de;pt.isData3DTexture?(rt.setTexture3D(pt,0),de=b.TEXTURE_3D):pt.isDataArrayTexture||pt.isCompressedArrayTexture?(rt.setTexture2DArray(pt,0),de=b.TEXTURE_2D_ARRAY):(rt.setTexture2D(pt,0),de=b.TEXTURE_2D),b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,pt.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pt.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,pt.unpackAlignment);const ne=b.getParameter(b.UNPACK_ROW_LENGTH),Xe=b.getParameter(b.UNPACK_IMAGE_HEIGHT),gi=b.getParameter(b.UNPACK_SKIP_PIXELS),je=b.getParameter(b.UNPACK_SKIP_ROWS),no=b.getParameter(b.UNPACK_SKIP_IMAGES);b.pixelStorei(b.UNPACK_ROW_LENGTH,me.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,me.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Ht),b.pixelStorei(b.UNPACK_SKIP_ROWS,Wt),b.pixelStorei(b.UNPACK_SKIP_IMAGES,zt);const he=ct.isDataArrayTexture||ct.isData3DTexture,ze=pt.isDataArrayTexture||pt.isData3DTexture;if(ct.isDepthTexture){const Qe=st.get(ct),Ie=st.get(pt),Ve=st.get(Qe.__renderTarget),ks=st.get(Ie.__renderTarget);q.bindFramebuffer(b.READ_FRAMEBUFFER,Ve.__webglFramebuffer),q.bindFramebuffer(b.DRAW_FRAMEBUFFER,ks.__webglFramebuffer);for(let ti=0;ti<Ft;ti++)he&&(b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,st.get(ct).__webglTexture,xt,zt+ti),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,st.get(pt).__webglTexture,Rt,xe+ti)),b.blitFramebuffer(Ht,Wt,Ut,kt,te,ce,Ut,kt,b.DEPTH_BUFFER_BIT,b.NEAREST);q.bindFramebuffer(b.READ_FRAMEBUFFER,null),q.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(xt!==0||ct.isRenderTargetTexture||st.has(ct)){const Qe=st.get(ct),Ie=st.get(pt);q.bindFramebuffer(b.READ_FRAMEBUFFER,tl),q.bindFramebuffer(b.DRAW_FRAMEBUFFER,el);for(let Ve=0;Ve<Ft;Ve++)he?b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Qe.__webglTexture,xt,zt+Ve):b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Qe.__webglTexture,xt),ze?b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Ie.__webglTexture,Rt,xe+Ve):b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Ie.__webglTexture,Rt),xt!==0?b.blitFramebuffer(Ht,Wt,Ut,kt,te,ce,Ut,kt,b.COLOR_BUFFER_BIT,b.NEAREST):ze?b.copyTexSubImage3D(de,Rt,te,ce,xe+Ve,Ht,Wt,Ut,kt):b.copyTexSubImage2D(de,Rt,te,ce,Ht,Wt,Ut,kt);q.bindFramebuffer(b.READ_FRAMEBUFFER,null),q.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else ze?ct.isDataTexture||ct.isData3DTexture?b.texSubImage3D(de,Rt,te,ce,xe,Ut,kt,Ft,fe,Vt,me.data):pt.isCompressedArrayTexture?b.compressedTexSubImage3D(de,Rt,te,ce,xe,Ut,kt,Ft,fe,me.data):b.texSubImage3D(de,Rt,te,ce,xe,Ut,kt,Ft,fe,Vt,me):ct.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,Rt,te,ce,Ut,kt,fe,Vt,me.data):ct.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,Rt,te,ce,me.width,me.height,fe,me.data):b.texSubImage2D(b.TEXTURE_2D,Rt,te,ce,Ut,kt,fe,Vt,me);b.pixelStorei(b.UNPACK_ROW_LENGTH,ne),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,Xe),b.pixelStorei(b.UNPACK_SKIP_PIXELS,gi),b.pixelStorei(b.UNPACK_SKIP_ROWS,je),b.pixelStorei(b.UNPACK_SKIP_IMAGES,no),Rt===0&&pt.generateMipmaps&&b.generateMipmap(de),q.unbindTexture()},this.initRenderTarget=function(ct){st.get(ct).__webglFramebuffer===void 0&&rt.setupRenderTarget(ct)},this.initTexture=function(ct){ct.isCubeTexture?rt.setTextureCube(ct,0):ct.isData3DTexture?rt.setTexture3D(ct,0):ct.isDataArrayTexture||ct.isCompressedArrayTexture?rt.setTexture2DArray(ct,0):rt.setTexture2D(ct,0),q.unbindTexture()},this.resetState=function(){Q=0,V=0,U=null,q.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}}function Zh(){const t=new Uint8Array(1048576),e=new Float32Array(256*256*2);let i=1999;for(let r=0;r<e.length;r+=2){i=Math.imul(i,1664525)+1013904223>>>0;const h=i*Math.PI/2147483648;e[r]=Math.cos(h),e[r+1]=Math.sin(h)}function s(r,h,m,M,S){const w=((h&S)*256+(r&S))*2;return e[w]*m+e[w+1]*M}for(let r=0;r<512;++r)for(let h=0;h<512;++h){let m=0,M=0,S=0,w=1;for(let E=4;E<=256;E*=2){const L=h*E/512+E*.173,O=r*E/512+E*.371,P=Math.floor(L),I=Math.floor(O),G=E-1,Y=L-P,$=O-I,ot=Y*Y*(3-2*Y),K=$*$*(3-2*$),X=(1-K)*((1-ot)*s(P,I,Y,$,G)+ot*s(P+1,I,Y-1,$,G))+K*((1-ot)*s(P,I+1,Y,$-1,G)+ot*s(P+1,I+1,Y-1,$-1,G));m+=X*w,M+=(Math.abs(X)-.17)*w,E===8&&(S=m),w*=.64}const R=4*(r*512+h);t[R]=pn.clamp(128+144*m,0,255),t[R+1]=pn.clamp(128+192*M,0,255),t[R+2]=pn.clamp(128+144*S,0,255),t[R+3]=pn.clamp(128+300*(m-S),0,255)}const o=new Fo(t,512,512);return o.wrapS=o.wrapT=zi,o.generateMipmaps=!0,o.magFilter=ke,o.minFilter=dn,o.needsUpdate=!0,o}const Kh=`
  varying vec3 direction;
  void main() {
    direction = position;
    gl_Position = (projectionMatrix * modelViewMatrix * vec4(position, 1.0)).xyww;
  }
`,Jh=`
  uniform sampler2D weather;
  uniform float time, memory, ending;
  varying vec3 direction;

  const vec3 sun = vec3(-0.29, 0.26, -0.921032);
  const mat2 turn = mat2(0.8, -0.6, 0.6, 0.8);

  vec4 noiseAt(vec2 p) {
    return texture2D(weather, p) - 0.5;
  }

  void main() {
    vec3 ray = normalize(direction);
    float h = max(ray.y, 0.0);
    float d = length(ray - sun);
    float glow = exp(-3.7 * d);
    float m = memory;
    float e = ending;
    vec3 light = mix(vec3(1.0, 0.78, 0.55), vec3(1.0, 0.70, 0.34), m);
    vec3 horizon = mix(vec3(0.385, 0.44, 0.46), vec3(0.74, 0.63, 0.44), m);
    horizon += light * exp(-1.7 * d) * 0.47;
    vec3 fade = mix(vec3(1.0), vec3(0.18, 0.25, 0.32), e);
    if (ray.y < -0.005) {
      gl_FragColor = vec4(horizon * fade, 1.0);
      #include <colorspace_fragment>
      return;
    }
    vec3 zenith = mix(vec3(0.006, 0.025, 0.051), vec3(0.06, 0.18, 0.29), m);
    vec3 sky = mix(zenith, horizon, exp(-5.7 * h));
    sky += light * (0.52 * glow + 0.45 * exp(-14.0 * d));

    vec2 plane = ray.xz / (h + 0.09);
    vec2 wind = vec2(0.00068, -0.00019) * time;
    vec2 cirrus = turn * plane * vec2(0.074, 0.22) + wind * 0.58;
    vec4 veil = noiseAt(cirrus);
    float wisps = smoothstep(-0.17, 0.35, veil.r + 0.38 * noiseAt(cirrus * 3.8 + veil.b * 0.18).g);
    sky += (vec3(0.07, 0.09, 0.10) + light * glow * 0.16) * wisps;

    vec2 p = plane * 0.21 + wind;
    vec4 warp = noiseAt(turn * p * 1.45 + wind * 0.28);
    p += warp.rb * 0.052 + warp.ag * 0.018;
    vec4 bank = noiseAt(p);
    vec4 detail = noiseAt(turn * p * 4.23 - wind * 0.41);
    float grain = detail.g * 0.26 + detail.r * 0.15 + noiseAt(p * 12.7).g * 0.15;
    float cover = 0.11 - 0.22 * m + 0.08 * e - 0.16 * glow;
    float density = bank.r + grain + cover;
    float opacity = smoothstep(-0.14, 0.20, density);
    vec2 towardSun = (sun.xz / (sun.y + 0.09) - plane) * 0.21;
    float nearShade = noiseAt(p + towardSun * 0.038).r;
    float farShade = noiseAt(p + towardSun * 0.14).r;
    float depth = 0.52 * density + 0.30 * nearShade + 0.18 * farShade + 0.48 * cover;
    float shade = smoothstep(-0.07, 0.31, depth + grain * 0.23);
    vec3 belly = mix(vec3(0.013, 0.029, 0.047), vec3(0.26, 0.26, 0.23), m);
    vec3 rim = mix(vec3(0.17, 0.224, 0.276), vec3(0.76, 0.68, 0.51), m);
    vec3 clouds = mix(rim, belly, shade);
    float edge = smoothstep(0.02, 0.22, density - cover - nearShade);
    clouds += light * glow * mix(0.74, 0.032, shade);
    clouds += edge * (rim * 0.21 + light * glow * 0.52);
    sky = mix(sky, clouds, opacity * (0.96 - 0.15 * m));

    vec2 low = turn * plane * vec2(0.26, 0.46) + wind * 2.2;
    vec4 scud = noiseAt(low);
    float lower = smoothstep(0.070, 0.32, scud.r + 0.1 * scud.a + noiseAt(low * 4.8).g * 0.28 - 0.16 * m);
    sky = mix(sky, belly * 0.8 + light * glow * 0.25, lower * 0.73);
    float transmission = 1.0 - opacity * 0.79 - lower * 0.18;
    float disk = 1.0 - smoothstep(0.012, 0.016, d);
    sky += light * exp(-24.0 * d) * 0.42 * (0.16 + transmission);

    vec3 right = normalize(cross(sun, vec3(0.0, 1.0, 0.0)));
    vec2 radial = vec2(dot(ray, right), dot(ray, cross(right, sun)));
    vec2 fan = radial / max(0.002, length(radial));
    vec4 shafts = noiseAt(fan * 1.32 + wind * 3.0);
    float beams = smoothstep(-0.03, 0.32, shafts.r + noiseAt(fan * 4.7 + wind * 5.0).r * 0.28);
    sky += light * beams * exp(-3.7 * d) * (0.085 + 0.36 * max(-fan.y, 0.0)) * (1.0 - 0.62 * e);
    sky *= (1.0 - (0.46 - 0.42 * m) * smoothstep(0.16, 0.76, h));
    sky /= 1.0 + (0.49 - 0.27 * m) * max(0.0, sky.r - 0.25);
    sky += light * (0.36 * exp(-40.0 * d) + disk * (0.72 + 0.60 * transmission)) * (1.0 - 0.66 * e);
    sky = mix(horizon, sky, 1.0 - exp(-12.0 * h));
    gl_FragColor = vec4(sky * fade, 1.0);
    #include <colorspace_fragment>
  }
`;function Qh(){const n={weather:{value:Zh()},time:{value:0},memory:{value:0},ending:{value:0}},t=new ye({uniforms:n,vertexShader:Kh,fragmentShader:Jh,side:De,depthWrite:!1}),e=new Gt(new Ls(340,32,16),t);e.renderOrder=100,e.frustumCulled=!1;function i(s,o,r,h){n.time.value=s,n.memory.value=o,n.ending.value=r,h.getWorldPosition(e.position)}return{mesh:e,update:i}}function t3(){let n=1999;const t=()=>((n=Math.imul(n,1664525)+1013904223)>>>0)/4294967296,e=512,i=new Uint8ClampedArray(e*e*4),s=(M,S)=>(M&511)+(S&511)*e,o=new Float32Array(e*e);for(let M=4;M<=e;M*=2){const S=Float32Array.from({length:M*M},()=>t()-.5),w=.54*Math.pow(4/M,.31);for(let R=0;R<e;R++){const E=R*M/e,L=Math.floor(E)*M,O=(L+M)%S.length,P=E%1,I=P*P*(3-2*P);for(let G=0;G<e;G++){const Y=G*M/e,$=Math.floor(Y),ot=($+1)%M,K=Y%1,X=K*K*(3-2*K),Q=S[L+$]*(1-X)+S[L+ot]*X,V=S[O+$]*(1-X)+S[O+ot]*X;o[R*e+G]+=w*(Q*(1-I)+V*I)}}}const r=24,h=Float32Array.from({length:r*r*2},()=>.05+t()*.9);for(let M=0;M<e;M++)for(let S=0;S<e;S++){const w=s(S,M),R=(S+o[w]*9)*r/e,E=(M+o[s(M,S+73)]*9)*r/e,L=Math.floor(R),O=Math.floor(E);let P=10,I=10;for(let $=O-1;$<=O+1;$++)for(let ot=L-1;ot<=L+1;ot++){const K=2*((ot+r)%r+($+r)%r*r),X=ot+h[K]-R,Q=$+h[K+1]-E,V=X*X+Q*Q;I=Math.min(I,Math.max(P,V)),P=Math.min(P,V)}const G=(Math.sqrt(I)-Math.sqrt(P))*12,Y=o[w]-o[s(S+1,M+1)];i[w*4]=128+o[w]*198,i[w*4+1]=153+Y*390+Math.max(0,1-G*.34)*42-Math.max(0,1-G*1.22)*236,i[w*4+2]=128,i[w*4+3]=128}for(let M=0;M<2350;M++){const S=Math.floor(t()*e),w=Math.floor(t()*e),R=1.1+5.8*t()**6,E=1+t()*.74,L=t()-.5,O=t()*103,P=Math.ceil(R*1.45);for(let I=-P;I<=P;I++)for(let G=-P;G<=P;G++){const Y=(G+I*L)/R,$=I*E/R,ot=Y*Y+$*$+t()*.17,K=s(S+G,w+I)*4+2;ot<1?i[K]=131+O-45*ot-81*($+Y*.43):ot<1.94&&(i[K]=Math.min(i[K],60+(ot-1)*68))}}for(let M=0;M<530;M++){const S=t()*e,w=t()*e,R=t()*6.28;for(let E=0;E<15;E++){const L=R+t()*2.9,O=4+t()*17,P=142+t()*114,I=Math.cos(L),G=Math.sin(L);for(let Y=0;Y<O;Y+=.66){const $=Math.floor(S+I*Y+.013*Y*Y),ot=Math.floor(w+G*Y);i[s($,ot+1)*4+3]=66,i[s($,ot)*4+3]=P}}}const m=new Fo(new Uint8Array(i.buffer),e,e);return m.wrapS=m.wrapT=zi,m.generateMipmaps=!0,m.magFilter=ke,m.minFilter=dn,m.anisotropy=4,m.needsUpdate=!0,m}const e3=`
  #include <fog_pars_vertex>
  varying vec3 world;
  void main() {
    world = (modelMatrix * vec4(position, 1.)).xyz;
    vec4 mvPosition = viewMatrix * vec4(world, 1.);
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`,n3=`
  #include <fog_pars_fragment>
  varying vec3 world;
  uniform sampler2D earth;
  uniform float time, memory, ending;

  float lane(float x) {
    x = abs(x);
    return min(x, abs(x - 34.));
  }

  float paving(vec2 p, float wear) {
    vec2 q = p * vec2(3.77, 5.92);
    vec2 pixel = fwidth(q);
    q.x += fract(floor(q.y) * .4653);
    vec2 id = floor(q);
    vec2 f = fract(q) - .5;
    float tone = fract(52.982 * fract(dot(id, vec2(.06711, .00583))));
    vec2 box = abs(f) - vec2(.397, .366) + wear * .035;
    float gap = length(max(box, 0.)) + min(0., max(box.x, box.y)) - .069;
    float aa = .018 + min(.25, (pixel.x + pixel.y) * .28);
    float joint = smoothstep(-aa, aa, gap);
    float rim = smoothstep(-.12, -.02, gap) * (f.y + f.x * .6);
    float light = .84 + tone * .38 - .32 * rim;
    return mix(mix(light, .47, joint), .92, smoothstep(.3, 1., pixel.x + pixel.y));
  }

  void main() {
    vec2 p = world.xz;
    vec3 view = normalize(cameraPosition - world);
    mat2 rot = mat2(.8, .6, -.6, .8);
    vec4 basin = texture2D(earth, p / 89.);
    vec4 bank = texture2D(earth, rot * p / 27. + .37);
    vec4 silt = texture2D(earth, p / 5.83);
    vec4 grit = texture2D(earth, rot * p / 1.28);
    vec4 sand = texture2D(earth, p / .39);
    vec2 warp = vec2(silt.r, grit.r) - .5;
    vec4 broken = texture2D(earth, rot * p / 16. + warp * .011);
    float field = .53 * basin.r + .31 * bank.r + .16 * silt.r;
    float rough = silt.r - .5 + .45 * (grit.r - .5);
    float bare = 1. - memory;
    float radius = max(abs(p.x), abs(p.y));
    float plaza = 1. - smoothstep(8.9, 9.04, radius + .19 * rough);
    float x = lane(p.x), z = lane(p.y);
    float d = min(x, z);
    float shoulder = d + (.44 * rough + .46 * (bank.r - .5)) * (.3 + bare);
    float road = 1. - smoothstep(2.73, 2.98, shoulder);
    float run = abs(abs(d - 1.29 + rough * .09) - .74);
    float track = (1. - smoothstep(.04, .31, run)) * smoothstep(2.75, 4., max(x, z));
    float gutter = 1. - smoothstep(.07, .57, abs(shoulder - 2.77));
    float deposit = smoothstep(.49, .78, .43 * bank.r + .44 * silt.r + .13 * grit.r
      + .23 * gutter - .07 * track) * bare;
    float cover = 1. - max(road, plaza) * (1. - deposit);
    float stones = (silt.b - .5) * (.5 + bank.r) + .68 * (grit.b - .5);
    float clumps = smoothstep(.415, .685, .6 * bank.r + .4 * silt.r + .12 * memory + .09 * gutter);
    float grass = clumps * cover;
    float damp = smoothstep(.45, .74, field + gutter * .05 - rough * .03);
    float cracks = smoothstep(.28, .65, bank.r + .45 * rough);

    vec3 clay = mix(vec3(.292, .267, .238), vec3(.447, .387, .302), basin.r);
    vec3 lawn = mix(vec3(.235, .28, .164), vec3(.529, .543, .295), bank.r);
    vec3 soil = mix(clay, lawn, memory);
    vec3 tar = mix(vec3(.241, .239, .232), vec3(.365, .354, .321), memory);
    tar *= 1. + .26 * (bank.r - .5) - .17 * track - .18 * gutter;
    tar += vec3(.053, .045, .032) * smoothstep(1.97, 2.72, shoulder) * bare;
    float block = paving(p + warp * .031, rough);
    vec3 stone = mix(vec3(.327, .306, .275), vec3(.515, .467, .393), memory) * block;
    vec3 col = mix(mix(tar, stone, plaza), soil, cover);

    float chips = (grit.g - .6) * .63 + (sand.g - .6) * .68;
    float crust = (silt.g - .60) * (cover * (.31 + .83 * cracks) + .12);
    float faults = (broken.g - .60) * smoothstep(.49, .73, silt.r + bank.r * .24);
    float textureLight = 1. + (.23 + .17 * cover) * rough + .31 * (grit.r - .5) + .35 * (sand.r - .5)
      + chips + bare * (crust + faults * (1. - .78 * plaza - .34 * cover));
    col *= max(.12, textureLight) * (1. - bare * damp * .28);
    col += vec3(.38, .348, .312) * stones * (.17 + .95 * max(cover, gutter));
    col += vec3(.245, .24, .23) * (sand.b - .5) * (1. - cover);
    col += mix(vec3(.564, .433, .239), vec3(.337, .387, .142), memory) *
      grass * (.13 + (silt.a - .5) * 1.54 + (grit.a - .5));
    col *= 1. + .41 * (basin.r - .5);

    float depth = field + gutter * .054 - .033 * road + .06 * deposit + .17 * ending
      + .09 * (grit.r - .5) + .033 * (silt.g - .6);
    float water = smoothstep(.658, .686, depth) * bare;
    float shore = smoothstep(.60, .665, depth) * bare;
    vec2 drift = p * vec2(.18, 1.3) + vec2(time * .018, time * .021);
    float wave = texture2D(earth, drift).r - .5;
    float sky = pow(max(0., 1. - abs(view.y) + .115 * wave), 2.5);
    vec3 reflection = mix(vec3(.24, .261, .267), vec3(.683, .718, .709), sky);
    col *= 1. - .26 * shore;
    col += vec3(.125, .14, .155) * sky * bare * (.28 + damp * .84 + chips + .44 * track * road);
    col = mix(col, reflection, water * .86);
    col *= 1. - ending * .21;
    gl_FragColor = vec4(pow(max(col, vec3(.012)), vec3(2.2)), 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    float dist = length(cameraPosition - world);
    float mist = 1. - exp(-fogDensity * fogDensity * dist * dist);
    mist += (1. - mist) * min(.27, dist * .005) * (1. - memory);
    vec3 haze = fogColor + vec3(.295,.18,.087) * pow(max(0., dot(-view, normalize(vec3(-.29,.33,-.921)))), 6.);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, haze, mist);
  }
`;function i3(){const n={...Sc.clone(Dt.fog),earth:{value:t3()},time:{value:0},memory:{value:0},ending:{value:0}},t=new Jn(270,204).rotateX(-Math.PI/2),e=new ye({uniforms:n,vertexShader:e3,fragmentShader:n3,fog:!0}),i=new Gt(t,e);i.position.set(0,-.015,38);function s(o,r,h){n.time.value=o,n.memory.value=r,n.ending.value=h}return{mesh:i,update:s}}function o3(n=!1){const t=new Qt,e=[],i=[];let s=396;function o(){return s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296}const r=n,h=Math.PI,{cos:m,sin:M}=Math,S=r?14994593:10525062,w=r?15850409:11774357,R=r?11444618:7763306,E=r?6634539:4406326,L=r?4336932:3157805,O=r?9920838:6444105,P=r?4481882:4806483,I=r?3552055:4799024,G=r?7753778:8802359,Y=r?16169558:10841922,$=r?3689296:2240824,ot=1448991,K=r?9908535:6830137,X=r?15784366:10324854,Q=(l,c)=>new Tt(l).multiplyScalar(c);let V=0,U=0,j=1,it=0;function tt(l=0,c=0,d=0){V=l,U=c,j=m(d),it=M(d)}function J(l,...c){const{r:d,g:f,b:u}=typeof l=="number"?new Tt(l):l;for(let[g,_,y]of c)e.push(V+g*j+y*it,_,U+y*j-g*it),i.push(d,f,u)}function B(l,c,d,f,u){J(l,c,d,f),J(l,c,f,u)}function F(l,c,d,f,u,g){B(l,[c-u/2,d-g/2,f],[c+u/2,d-g/2,f],[c+u/2,d+g/2,f],[c-u/2,d+g/2,f])}function N(l,c,d,f,u,g,_,y=!1){let b=c-u/2,D=c+u/2,H=d-g/2,k=d+g/2,q=f-_/2,et=f+_/2;F(l,c,d,et,u,g),B(Q(l,.88),[b,H,q],[b,H,et],[b,k,et],[b,k,q]),B(l,[D,H,et],[D,H,q],[D,k,q],[D,k,et]),B(Q(l,1.08),[b,k,et],[D,k,et],[D,k,q],[b,k,q]),B(Q(l,.65),[b,H,q],[D,H,q],[D,H,et],[b,H,et]),y&&B(l,[b,H,q],[b,k,q],[D,k,q],[D,H,q])}function W(l,c,d,f,u=4){const g=new ht(...f).sub(new ht(...d)).normalize(),_=new ht(0,1,0);Math.abs(g.y)>.96&&_.set(1,0,0),_.cross(g).normalize().multiplyScalar(c);const y=new ht().crossVectors(g,_),b=(D,H)=>D.map((k,q)=>k+_.getComponent(q)*m(H*2*h/u)+y.getComponent(q)*M(H*2*h/u));for(let D=0;D<u;D++)B(l,b(d,D),b(d,D+1),b(f,D+1),b(f,D))}function z(l,c,d,f=4){for(let u=1;u<d.length;u++)W(l,c,d[u-1],d[u],f)}function T(l,c,d,f,u,g,_,y=8){const b=D=>[c+u*m(D*2*h/y),d+g*M(D*2*h/y),f];for(let D=0;D<y;D++)J(l,b(D),b(D+1),[c,d,f+_]),_&&J(Q(l,.82),b(D+1),b(D),[c,d,f-_])}function A(l,c,d,f,u,g){const _=[c,d,f],y=[c-u*.36,d+g*.09,f],b=[c+u*.65,d+g*.03,f];J(l,y,[c-u*.21,d-g*.79,f],_),J(l,y,_,b),J(l,b,_,[c+u*.19,d-g,f])}N(S,0,3.15,.33,8.88,6.3,8.34,!0);for(let l of[-1,1]){const c=l===1?4.5:-3.84;J(S,[-l*4.44,6.3,c],[l*4.44,6.3,c],[0,9.62,c]);const d=r?11753276:7555904,f=(u,g,_=0)=>[l*u,9.68-.747*u+_,g];B(L,f(0,-4.44),f(4.98,-4.44),f(4.98,5.06),f(0,5.06));for(let u=0;u<16;u++){const g=u*.31,_=g+.309;for(let y=0;y<9;y++){const b=-4.44+y*1.055;!r&&((y-5)**2+(u-9)**2*.38<3.5||o()<.055)||B(Q(d,.71+o()*.5),f(g,b,.06),f(_,b,.102),f(_,b+1.052,.102),f(g,b+1.052,.06))}B(Q(d,.56),f(_,-4.44,.102),f(_,-4.44,.04),f(_,5.055,.04),f(_,5.055,.102))}for(let u=0;u<14;u++){const g=-4.29+u*.7;W(E,.122,f(4.32,g,-.15),f(4.88,g,-.15)),!r&&u>5&&u<11&&W(O,.053,f(1.3,g,.027),f(4.3,g,.027))}N(E,l*4.91,5.893,.3,.16,.24,9.5,!0),W(I,.085,[l*4.91,6.02,-4.45],[l*4.91,6.02,5.07],7)}W(r?10898998:6768441,.16,[0,9.72,-4.43],[0,9.72,5.08],8),N(R,2.36,8.88,-1.92,.84,2.78,.88,!0),N(L,2.36,10.23,-1.92,1.02,.15,1.06,!0),N(E,2.36,10.36,-1.92,.72,.13,.76,!0);for(let l=0;l<12;l++){const c=2.03+o()*.66,d=8.5+o()*1.6;F(G,c,d,-1.477,.13,.072)}function C(l,c,d,f,u,g){if(F($,l,c,u,d,f),B(r?5793637:3097159,[l-d/2,c+f*.12,u+.004],[l+d/2,c-f*.17,u+.004],[l+d/2,c+f*.5,u+.004],[l-d/2,c+f*.5,u+.004]),g){const _=.5+o()*.5,y=o()>.5?1:-1,b=o()>.5?1:-1,D=(o()-.5)*(1-_),H=(o()-.5)*(1-_),k=(st,rt)=>[l+(D+y*st*_)*d,c+(H+b*rt*_)*f,u+.009],q=k(-.06,.07),et=[k(-.48,.12+o()*.29),k(-.15-o()*.21,.04),k(-.32,-.1-o()*.25),k(.15,-.21-o()*.23),k(.1+o()*.15,-.01+o()*.08),k(.42,.17),k(.06,.15+o()*.12),k(-.14,.45)];for(let st=0;st<et.length;st++)J(ot,q,et[st],et[(st+1)%et.length]);for(let st of[0,3,5,7]){const rt=et[st],nt=et[(st+1)%8];J(6386029,rt,nt,[nt[0]+.019,nt[1]-.009,nt[2]]);const Z=[l+d*y*(st===0||st===7?-.5:.5),c+f*b*(st===3?-.5:.5),rt[2]],at=[rt[0]*.46+Z[0]*.54+(o()-.5)*.11,rt[1]*.53+Z[1]*.47,rt[2]];J(7833988,rt,[rt[0]+.013,rt[1],rt[2]],at),J(7833988,at,[at[0]+.009,at[1],at[2]],Z)}}}function v(l,c,d){if(N(w,l,c,.026,1.44,1.73,.07),F(L,l,c,.065,1.27,1.59),C(l,c,1.1,1.45,.07,!r&&o()<.54),N(E,l,c,.112,.068,1.53,.085),N(E,l,c+.14,.114,1.15,.062,.079),N(R,l,c-.87,.112,1.55,.13,.31),d)for(const f of[-1,1]){if(!r&&o()<.13)continue;const u=l+f*.982;N(P,u,c,.123,.61,1.58,.105);for(let g=0;g<7;g++)F(Q(P,.52+o()*.45),u,c-.59+g*.19,.18,.513,.132);for(let g of[-1,1])F(I,u-f*.13,c+g*.57,.186,.33,.048);if(!r)for(let g=0;g<5;g++){const _=u-.234+o()*.46,y=c-.79+o()*.42;J(Q(O,.63+o()*.47),[_,y,.185],[_+.063,y-.026,.185],[_+.017,y+o()*.58,.185])}}if(r)for(let f of[-1,1])J(X,[l+f*.53,c-.69,.08],[l+f*.53,c+.71,.08],[l+f*.2,c+.71,.08])}for(let l=0;l<4;l++){const c=l%2===0,d=l===1?1:-1;c?tt(0,l===0?4.5:-3.84,l*h/2):tt(d*4.44,.33,d*h/2);const f=c?8.88:8.34;N(R,0,.39,.035,f+.03,.78,.083),N(E,0,3.37,.092,f+.21,.2,.19),N(L,0,3.22,.065,f+.13,.077,.14),N(E,0,6.13,.08,f+.09,.23,.19);for(let u=0;u<3;u++)for(let g=0;g<12;g++){const _=(g-5.5)*f/12;if(F(Q(R,.76+o()*.58),_,.131+u*.26,.084,f/12-.019,.246),!r&&u===0){const y=_-f/24,b=_+f/24;B(Q(R,.6),[y,0,.087],[b,0,.087],[b,.045+o()*.095,.087],[y,.02+o()*.125,.087]),J(Q(R,.69),[y,.011,.089],[b,.03,.089],[_+.17,.075+o()*.21,.089])}}for(let u of[-1,1]){for(let g=0;g<10;g++)N(Q(R,1+o()*.39),u*(f/2-.126),.16+g*.318,.053,g%2?.47:.33,.3,.112);if(N(E,u*(f/2-.053),4.75,.077,.195,2.82,.175),c){W(E,.148,[0,9.53,.1],[u*4.41,6.23,.1]),W(O,.151,[0,9.66,.49],[u*4.9,6.01,.49]),W(E,.105,[u*1.61,6.21,.075],[u*1.61,8.36,.075]),W(E,.088,[u*1.6,6.2,.074],[u*2.77,7.48,.074]),W(E,.092,[u*1.49,6.18,.08],[u*1.49,3.38,.08]);for(let g of[1.66,3])N(L,u*g,9.52-.747*g,.316,.17,.21,.53)}else{W(E,.102,[u*4,3.45,.084],[u*2.5,6.12,.084]),z(I,.07,[[.42,6,.476],[.42,5.62,.15],[.42,.48,.15],[.45,.25,.33]],6);for(let g=1;g<6;g+=2)N(G,.42,g,.103,.2,.059,.284)}}if(c){N(E,0,7.86,.066,.16,3.34,.156),N(E,0,7.98,.078,4.24,.132,.184),N(E,0,7.12,.107,1.46,1.56,.18),F(ot,0,7.12,.201,1.23,1.36);for(let u=-2;u<=2;u++)(r||u!==1)&&F(Q(O,.8+o()*.5),u*.244,7.12,.207,.23,1.32);N(L,0,6.44,.17,1.63,.115,.33);for(let u of[6.69,7.55])F(E,0,u,.216,1.225,.093)}for(let u of c?[-2.9,0,2.9]:[-1.65,1.8])v(u,4.73,!0);if(l!==0){for(let u of[-2.32,2.32])v(u,1.91,!1);if(l===2){N(E,0,1.31,.055,1.7,2.62,.136);for(let u=-3;u<=3;u++)F(Q(O,.73+o()*.45),u*.21,1.27,.129,.2,2.52);for(let u of[.35,2.15])N(L,0,u,.146,1.57,.1,.067);W(E,.075,[-.69,.38,.152],[.69,2.12,.152])}}if(!r)for(let u=0;u<36;u++){const g=(o()-.5)*(f-.5),_=o()*5.1+.88;A(Q(S,.52+o()*.42),g,_,.006+u*24e-5,.12+o()*.63,Math.min(o()*.95+.1,_-.34))}}tt(0,4.5);for(let l of[-1,1]){const c=l*2.9;N(r?G:E,c,3.977,.269,1.18,.19,.244),N(r?O:L,c,4.07,.269,1.24,.049,.279);for(let _=0;_<13;_++){const y=c+o()*1.1-.55,b=y+(o()-.5)*.21,D=4.15+o()*.219,H=.226+o()*.13;J(r?6058556:8745813,[y,4.071,H],[y+.028,4.071,H],[b,D,H]),J(r?4674350:6444092,[y,4.071,H],[y-.023,4.071,H],[y+(o()-.5)*.28,4.15+o()*.13,H+.06]),r&&T(_%3?11617075:14508872,b,D,H,.071,.055,.041,5)}let d=l*2.36;N(L,d,1.68,.093,2.94,2.94,.184),N(E,d,1.65,.175,2.85,2.77,.075),F(ot,d,1.605,.217,2.67,1.982);for(let _=-1;_<=1;_++){const y=d+_*.875;if(C(y,1.585,.821,1.797,.221,!r&&(_!==l||o()<.4)),F(Q(O,.78),y,.411,.217,.778,.237),F(L,y,.411,.221,.679,.16),r)for(let b=0;b<2;b++)for(let D=-1;D<=1;D++){if(o()<.13)continue;const H=y+D*.257+(o()-.5)*.019,k=.805+b*.4;T(Q(12875056,.67+o()*.53),H,k,.265,.106+o()*.019,.073+o()*.032,.057);for(let q of[-1,0,1])J(16764021,[H+q*.053-.016,k+.012,.324],[H+q*.053+.012,k+.057,.324],[H+q*.053+.003,k+.009,.324])}else{for(let b=0;b<6;b++)A(5265492,y-.373+.147*b,2.463,.242,.04+o()*.12,.03+o()*.37);for(let b=0;b<6;b++){const D=y-.4+o()*.76;J(6714997,[D,.706,.25],[D+.108,.709,.25],[D+.064,.71+o()*.13,.26])}}}for(let _ of[-1,1])N(E,d+_*.438,1.565,.231,.053,1.92,.124);for(let _ of[.692,1.101])N(r?O:4670009,d,_,.252,2.68,.057,.176);N(R,d,.608,.215,3.05,.116,.419),N(O,d,2.531,.214,2.88,.136,.191);for(let _ of[.872,3.804]){N(E,l*_,1.53,.175,.168,2.86,.229);for(let y of[.309,2.51])N(O,l*_,y,.2,.244,.174,.272);if(!r)for(let y=0;y<22;y++){const b=l*_+o()*.129-.067,D=.46+o()*1.83;J(Q(O,.51+o()*.7),[b,D,.294],[b+.015,D+.04,.294],[b+.013,D+o()*.301,.294])}}const f=l*.378;if(N(E,f,1.307,.042,.754,2.335,.138),F(L,f,1.59,.115,.625,1.485),C(f,1.593,.526,1.382,.12,!1),N(O,f,1.989,.125,.58,.045,.065),N(O,f,.51,.124,.594,.531,.042),F(E,f,.51,.15,.501,.419),!r)for(let _=0;_<70;_++){let y=f+(o()-.5)*.49,b=.918+o()*1.326;const D=Q(6713959,.32+o()*.48);if(J(D,[y,b,.132],[y+.007+o()*.008,b,.132],[y+.001,Math.max(.907,b-o()*.235),.132]),_<24){const H=.26+o()*.38;J(Q(O,.45+o()*.71),[y,H,.151],[y+.019,H,.151],[y+.013,H+.073,.151])}}const u=l*.118,g=r?16370299:11379339;F(I,u,1.165,.13,.109,.495),z(g,.027,[[u,.938,.136],[u,.965,.227],[u+l*.025,1.097,.252],[u,1.242,.241],[u,1.302,.159]],7),T(g,u,1.337,.181,.057,.092,.038,10),T(r?12288317:7694679,u,1.345,.211,.041,.064,.009,10),T(g,u,.952,.213,.035,.049,.024)}N(L,0,1.33,.029,1.615,2.66,.013),N(R,0,.078,.313,1.968,.156,.67),N(E,0,2.514,.171,1.8,.132,.244),N(L,0,2.991,.188,7.84,.478,.186);for(let l of[2.78,3.185])N(O,0,l,.26,7.88,.048,.127);const x=[[[0,0],[0,1],[.6,1],[.9,.8],[.7,.54],[0,.54],[.7,.54],[1,.25],[.73,0],[0,0]],[[0,0],[.5,1],[1,0],[.83,.35],[.17,.35]],[[1,.82],[.78,1],[.22,1],[0,.75],[0,.23],[.23,0],[.77,0],[1,.18]],[[0,0],[0,1],[0,.38],[1,1],[.31,.57],[1,0]],[[1,1],[0,1],[0,.51],[.77,.51],[0,.51],[0,0],[1,0]],[[0,0],[0,1],[.75,1],[1,.8],[.78,.5],[0,.5],[.56,.5],[1,0]],null,[[.15,1],[.85,1],[.5,1],[.5,0],[.15,0],[.85,0]]];for(let l=0;l<8;l++){const c=(l-3.5)*.393-.097;let d;for(let[f,u]of x[l]||x[4]){const g=[c+f*.194,2.846+u*.269,.291];if(d){const _=Math.hypot(g[0]-d[0],g[1]-d[1]),y=.014*(d[1]-g[1])/_,b=.014*(g[0]-d[0])/_,D=([H,k,q],et)=>[H+y*et,k+b*et,q];B(r?Y:X,D(d,-1),D(g,-1),D(g,1),D(d,1))}d=g}if(l===1)for(let f of[.042,.148])F(X,c+f,3.14,.292,.032,.031)}for(let l of[-1,1]){const c=l*3.83,d=(u,g)=>[l*(1.84+u),2.962+g,.285],f=r?Y:9732970;B(f,d(0,-.018),d(.92,.054),d(.92,.063),d(0,.002));for(let u=0;u<7;u++){const g=.255+u*.091,_=g*.081-.008;for(let y of[-1,1])B(f,d(g,_),d(g+.056,_+y*.012),d(g+.139,_+y*.086),d(g+.044,_+y*.052))}z(I,.033,[[c,1.9,.24],[c,2.236,1.657],[c,2.65,.235]]),W(I,.034,[c,2.234,1.664],[l*.712,2.234,1.664]);for(let u=0;u<11;u++){const g=.673+u*.293,_=u%2?X:K,y=!r&&(l===1?[0,1,4,8]:[4,5,6,9]).includes(u),b=k=>r?0:.069*M((u+k)*1.28)*M((u+k)*.286),D=(k,q,et=0)=>[l*(g+.293*k),2.692-.454*q-.079*M(q*h)+et+b(k)*q,.239+1.434*q],H=y?.13+o()*.52:1;B(Q(_,.94),D(0,0),D(1,0),D(1,H*.5),D(0,H*.5)),y?(J(_,D(0,H*.5),D(1,H*.5),D(.17,H,-.28)),J(_,D(.62,H*.5),D(1,H*.5),D(.87,H+.09,-.16))):(B(_,D(0,.5),D(1,.5),D(1,1),D(0,1)),B(Q(_,.86),D(0,1),D(1,1),D(1,1,-.121),D(0,1,-.121)),B(_,D(0,1,-.121),D(1,1,-.121),D(.753,1,-.175),D(.224,1,-.175)))}}N(I,-4.119,3.591,.132,.151,1.013,.165),z(I,.055,[[-4.12,3.94,.142],[-4.12,3.94,1.67],[-4.12,4.013,1.73]]),z(I,.039,[[-4.12,3.389,.18],[-4.12,3.46,.463],[-4.12,3.65,.772],[-4.12,3.94,.952]]),tt(-4.12,5.597,.974);for(let l of[-1,1])W(I,.023,[l*.307,3.947,-l*.207],[l*.307,3.547,0]);z(r?15115590:G,.069,[[-.27,-.292],[-.097,-.074],[.19,.204],[.319,.252],[.434,.207],[.489,.101],[.472,-.034],[.357,-.174],[.177,-.265],[0,-.294],[-.177,-.265],[-.357,-.174],[-.472,-.034],[-.489,.101],[-.434,.207],[-.319,.252],[-.19,.204],[.097,-.074],[.27,-.292]].map(([l,c],d)=>[l,3.298+c,d<3?.063:d>15?-.057:0]),7);const a=new Xt;return a.setAttribute("position",new At(e,3)),a.setAttribute("color",new At(i,3)),a.computeVertexNormals(),t.add(new Gt(a,new se({vertexColors:!0,side:$t,flatShading:!0}))),t}const s3=Object.freeze(Object.defineProperty({__proto__:null,build:o3},Symbol.toStringTag,{value:"Module"}));function r3(n=!1){const t=new Qt,e=[],i=[],s=(p,a,l=0)=>new ht(p,a,l),o=(p,a)=>new Tt(n?p:a),r=o(12593696,8405813),h=o(16772542,11970695),m=o(12766158,7563356),M=o(5593174,4667697),S=o(2631466,3355442),w=o(4340022,5325884),R=o(7551275,5128248),E=o(2461149,6589854),L=o(16750878,9658679),O=o(15345681,8730154),P=new Tt(8865578),I=new Tt(9799282),G=Math.PI*2;let Y=1999;const $=()=>(Y=Math.imul(Y,1664525)+1013904223>>>0)/4294967296;function ot(p,a,l,c){const d=p.clone().add(a).add(l).multiplyScalar(.3333333333333333),f=c.clone(),u=a.clone().sub(p).cross(l.clone().sub(p)).normalize();if(!n){const g=Math.sin(d.x*108+d.y*37)+Math.cos(d.y*83-d.z*106)+$()*1.6;(c===r||c===m||c===h||c===M)&&(g>1.92&&f.lerp(P,.82),g<-.97&&f.lerp(M,.73)),f.lerp(I,Math.max(0,.66-d.y*4)+.09*$())}f.multiplyScalar((1+u.y*.12)*(n?.93+.1*$():.74+.39*$()));for(const g of[p,a,l])e.push(g.x,g.y,g.z),i.push(f.r,f.g,f.b)}function K(p,a,l,c,d){ot(p,a,l,d),ot(l,c,p,d)}function X(p,a,l,c=!0){for(let d=0;d<p.length-(c?0:1);d++){const f=(d+1)%p.length;K(p[d],p[f],a[f],a[d],Array.isArray(l)?l[d]:l)}}function Q(p,a,l=!1){for(let c=2;c<p.length;c++)ot(p[0],p[l?c:c-1],p[l?c-1:c],a)}function V(p,a,l,c=6,d=!1){const f=p.map(_=>s(..._));let u,g;f.forEach((_,y)=>{const b=(f[y+1]||_).clone().sub(f[y-1]||_).normalize();g||(g=Math.abs(b.z)<.9?s(0,0,1):s(1,0));const D=b.clone().cross(g).normalize();g=D.clone().cross(b);const H=Array.isArray(a)?a[y]:a,k=Array.from({length:c},(q,et)=>{const st=et*G/c;return _.clone().addScaledVector(g,Math.cos(st)*H).addScaledVector(D,Math.sin(st)*H)});if(u){const q=Array.isArray(l)?l[y-1]:l;if(X(u,k,q),!n&&(q===r||q===h||q===m)&&H>.008){const et=f[y-1].distanceTo(_);for(let st=0;st<et*105;st++){const rt=Math.floor($()*k.length),nt=(rt+1)%k.length,Z=.12+.76*$(),at=.2+.6*$(),lt=(wt,St)=>u[rt].clone().lerp(k[rt],wt).lerp(u[nt].clone().lerp(k[nt],wt),St),ut=lt(Z,at).clone().sub(f[y-1].clone().lerp(_,Z)).normalize().multiplyScalar(7e-4),bt=Math.min(.115,(.001+.005*$())/et),vt=.05+$()*.15;K(lt(Z-bt,at).add(ut),lt(Z,at-vt).add(ut),lt(Z+bt*1.32,at).add(ut),lt(Z,at+vt).add(ut),$()<.28?I:M)}}}d&&(!y||y===f.length-1)&&Q(k,Array.isArray(l)?l[y?y-1:0]:l,!y),u=k})}const U=(p,a,l,c,d=5,f=!1)=>V([p,a],l,c,d,f);function j(p,a,l,c,d,f,u){const g=[l-f/2,l+f/2].map(_=>[s(p-c/2,a-d/2,_),s(p+c/2,a-d/2,_),s(p+c/2,a+d/2,_),s(p-c/2,a+d/2,_)]);X(...g,u),Q(g[0],u,!0),Q(g[1],u)}const it=n?.256:.246;for(const p of[-1,1]){const a=p*.484,l=(_,y,b)=>[a+Math.cos(_)*y,it+Math.sin(_)*y,b],c=[[.201,-.011],[.213,-.013],[.218,-.018],[.232,-.022],[.248,-.018],[.256,-.009],[.256,.009],[.248,.018],[.232,.022],[.218,.018],[.213,.013],[.201,.011]];let d;for(let _=0;_<=36;_++){const y=_*G/36,b=c.map(([D,H])=>{const k=s(...l(y,D,H));return n||(k.z+=.003*Math.sin(y*5+p),k.y<.02&&(k.z*=1.27,k.y=Math.max(.001,k.y))),k});d&&X(b,d,[m,M,h,w,S,S,S,w,h,M,m,M]),d=b}U([a,it,-.041],[a,it,.041],.019,m,9,!0);for(let _=0;_<24;_++){const y=_*G/24,b=_%2?1:-1,D=l(y+(_%4<2?.86:-.86),.016,b*.029);if(!n&&(p<0?_===4:_===7)?U(D,[a+.065,.133,-.023],.0013,M,3):U(D,l(y,.204,b*.005),.00145,m,3),_===4+(p+1)*6){const[H,k]=l(y,.15,0);U(l(y,.119,0),l(y,.18,0),.012,L,5,!0),U([H,k,-.013],[H,k,.013],.004,h,5,!0)}}let f;const u=p>0?.86:.4,g=p>0?3.41:2.73;for(let _=0;_<=16;_++){const y=u+(g-u)*_/16,b=n?0:Math.max(_-13,0)*(p<0?.001:.005),D=[[-.031,.258],[-.024,.271],[0,.275],[.024,.271],[.031,.258]].map(([H,k])=>s(...l(y,k+b,H+b)));f&&X(D,f,[r,h,h,r],!1),f=D}for(const _ of[-1,1]){const y=[a,it,_*.042];U(y,l(g-.19,.266,_*.029),.0032,m,4),U(y,[a,it,_*.061],.012,M,6,!0),p>0?V([y,[.445,.288,_*.042],[.406,.402,_*.039],[.363,.54,_*.029],[.36,.55,0]],[.009,.011,.013,.015,.016],[m,r,r,h]):(U(y,[-.214,.58,_*.013],.009,r),U(y,[-.105,.238,_*.028],.012,r))}}V([[-.105,.238],[-.152,.389],[-.159,.41],[-.175,.463],[-.214,.583],[-.222,.61]],.018,[r,m,h,r,h],8,!0),V([[-.105,.238],[.012,.27],[.103,.304],[.157,.334],[.199,.367],[.286,.456],[.299,.47],[.309,.48],[.362,.546]],[.024,.024,.024,.024,.023,.022,.022,.022,.022],[r,r,r,r,r,h,r,h],8),V([[-.166,.434],[-.043,.408],[.057,.404],[.132,.42],[.19,.453],[.338,.624]],.012,r),V([[.368,.514],[.361,.538],[.35,.58],[.331,.65],[.32,.694],[.317,.705]],.025,[m,r,h,r,m],9,!0),U([.348,.615,0],[.369,.62,0],.014,L,6,!0),U([-.105,.238,-.049],[-.105,.238,.049],.03,M,9,!0),U([-.485,it-.03,.047],[-.105,.166,.047],.005,M,4),V([[-.484,it,.048],[-.484,it,.062]],.038,M,10,!0),V([[-.105,.238,.037],[-.105,.238,.058],[-.105,.238,.062],[-.105,.238,.063]],[.078,.078,.061,.048],[M,r,h],16,!0);const tt=[[-.52,.241],[-.493,.274],[-.123,.323],[-.074,.319],[-.035,.292],[-.016,.236],[-.041,.225],[-.082,.27],[-.48,.237]],J=[.032,.067].map(p=>tt.map(([a,l])=>s(a,l,p)).reverse());X(...J,r);for(const p of Qi.triangulateShape(J[1],[]))ot(...p.map(a=>J[1][a]),r);U([-.478,.257,.067],[-.115,.302,.067],.005,h,4);for(const p of[-1,1]){const a=-.105+p*.105,l=.238-p*.064;U([-.105,.238,0],[-.105,.238,p*.086],.016,m,6,!0),U([-.105,.238,p*.078],[a,l,p*.078],.011,m,6,!0),U([a,l,p*.071],[a,l,p*.17],.009,M);for(const c of[-.025,.025])j(a+c,l,p*.128,.018,.02,.083,S),j(a+c*1.36,l,p*.128,.003,.011,.053,L);j(a,l,p*.163,.06,.013,.009,m)}V([[-.168,.25,.03],[-.157,.215,.053],[-.272,.034,.206]],.009,M,6),U([-.272,.034,.205],[-.284,.037,.237],.011,S,6,!0);const B=n?.573:.559;for(const p of[-1,1]){const a=p*.064;V([[-.484,it,a*.85],[-.664,B,a],[-.324,.571,a],[-.484,it,a*.85]],.005,m,4),V([[-.703,B,a],[-.321,.572,a],[-.292,.58,a*.74],[-.27,.61,0],[-.218,.608,0]],.0065,m,5),V([[-.62,B,a*.52],[-.608,B+.013,a*.52],[-.352,.584,a*.52],[-.322,.572,a*.52]],.0045,M,4)}for(const p of[-.702,-.62,-.452,-.322]){const a=B+(.572-B)*(p+.702)/.38;U([p,a,-.064],[p,a,.064],.006,m,5)}j(-.696,B-.02,0,.023,.043,.08,M),j(-.711,B-.02,0,.012,.031,.067,O),U([-.222,.603],[-.249,.686],.012,m,8);for(const p of[-1,1])V([[-.313,.679,p*.049],[-.298,.65,p*.034],[-.25,.655,0],[-.164,.685,p*.019]],.006,M,4);const F=[[-.101,.689,.025],[-.123,.683,.038],[-.196,.68,.041],[-.261,.682,.078],[-.31,.689,.085],[-.342,.698,.062],[-.351,.701,0]],N=[...F,...F.slice(0,-1).reverse().map(([p,a,l])=>[p,a,-l])].reverse();let W;for(const[p,a,l]of[[.94,-.014,M],[1,.002,M],[1,.007,h],[.94,.023,R],[.65,.032,R]]){const c=N.map(([d,f,u])=>s(-.233+(d+.233)*p,f+a,u*p));W?X(W,c,l):Q(c,M,!0),W=c}Q(W,R),n||V([[-.325,.722,.024],[-.3,.728,.017],[-.288,.717,.036],[-.265,.714,.033],[-.247,.713,.036]],.004,S,3),V([[.317,.7],[.292,.787],[.358,.81]],.013,m,7),U([.358,.81,-.024],[.358,.81,.024],.02,M,7,!0);for(const p of[-1,1])V([[.358,.81,0],[.361,.81,p*.066],[.346,.829,p*.105],[.311,.888,p*.152],[.276,.904,p*.18],[.181,.904,p*.233]],.011,m,7),V([[.284,.904,p*.176],[.273,.904,p*.183],[.185,.904,p*.231],[.172,.904,p*.238]],[.021,.017,.018,.021],[h,R,h],8,!0),V([[.293,.895,p*.17],[.293,.866,p*.185],[.228,.855,p*.233]],.006,m,5,!0),V([[.293,.883,p*.17],[.397,.848,p*.136],[.415,.773,p*.105],[.387,.677,p*.069],[.35,.53,p*.03]],.003,S,4);V([[.302,.9,.158],[.302,.924,.158],[.302,.94,.158],[.302,.949,.158]],[.011,.033,.029,.014],[M,m,m],9,!0),U([.318,.93,.149],[.339,.93,.149],.008,M,6,!0);const z=[[.172,.904,.239],[.15,.9,.259],[.125,.851,.251],[.112,.8,.238],[.101,.749,.259],[.081,.68,.269],[.087,.643,.259],[.067,.608,.253]];let T;if(z.forEach(([p,a,l],c)=>{const d=c===0?.006:.016,f=Math.sin(c*.92)*d,u=Math.cos(c*.92)*d;n&&(p-=c*.013,a+=c*.005);const g=[s(p-f,a,l-u),s(p+.003,a+.006,l+.003),s(p+f,a,l+u)];T&&X(T,g,[E,E],!1),T=g}),!n)for(const p of T)ot(p,p.clone().add(s(.004,0,.005)),p.clone().add(s(-.009,-.032*$(),.002)),E);for(const p of[-1,1])V([[.484,it,p*.054],[.508,.592,p*.068],[.609,.592,p*.068]],.0055,m,5),U([.35,.644,p*.017],[.456,.671,p*.075],.006,M,5);U([.581,.599],[.607,.563],.007,m),V([[.58,.563],[.61,.563],[.639,.563],[.649,.563]],[.017,.037,.038,.031],[M,m,h],10,!0);const A=(p,a,l)=>[.531+p*(.099+l*.029),.599+l*.193-(n?0:Math.max(0,p+a-.6)*l*.032),a*(.105+l*.055)],C=[[-1,-.8],[-.8,-1],[.8,-1],[1,-.8],[1,.8],[.8,1],[-.8,1],[-1,.8],[-1,-.8]];for(const p of[0,.13,.34,.55,.76,.95,1]){const a=p===0||p===1;V(C.map(([l,c])=>A(l,c,p)),a?.0055:.0025,a?h:m,a?5:3)}for(const p of[-1,1]){for(let a=0;a<8;a++){const l=.8*(2*a/7-1);U(A(l,p,0),A(l,p,1),.0026,m,3),U(A(p,l,0),A(p,l,1),.0026,m,3),p===1&&U(A(-1,l,0),A(1,l,0),.003,M,3)}U(A(0,p,.95),A(0,p,1),.009,h,5,!0)}function v(p,a,l,c){const d=s(...p),f=s(...a).normalize(),u=s(...l),g=f.clone().cross(u),_=(y,b)=>d.clone().addScaledVector(u,c*Math.cos(y)*b).addScaledVector(g,c*Math.sin(y)*b);for(let y=0;y<6;y++){if(!n&&y===4)continue;const b=y*G/6,D=_(b,1.07),H=_(b-.34,.86),k=_(b+.34,.86);K(d,H,D,k,h)}U(d.toArray(),d.clone().addScaledVector(f,.002).toArray(),c*.33,L,7,!0)}if(v([-.087,.296,.068],[0,0,1],[1,0,0],.018),v([-.055,.281,.068],[0,0,1],[1,0,0],.011),U([.643,.6922,0],[.651,.691,0],.038,r,12,!0),v([.652,.691,0],[1,-.15,0],[0,0,-1],.028),!n){const p=new Tt(8549200),a=new Tt(5722684);for(let l=0;l<17;l++){const c=.45+.156*$(),d=.06+.046*$(),f=.61+$()*.048;V([[c-.027,f+.018,d-.039],[c,f,d],[c+.026,.601,d+.009],[c+.037,.578-$()*.038,d+.02]],.002,l%3?a:p,3)}for(let l=0;l<12;l++){const c=-.49+$()*.04,d=.21+$()*.048;V([[c-.02,d+.029,.032],[c,d,.05],[c-.019,d-.021,.056],[c-.049,d-.039-$()*.066,.043]],.0018,l%3?a:p,3)}}const x=new Xt;return x.setAttribute("position",new At(e,3)),x.setAttribute("color",new At(i,3)),x.rotateX(.113),x.computeBoundingBox(),x.translate(0,-x.boundingBox.min.y,0),x.computeVertexNormals(),t.add(new Gt(x,new se({vertexColors:!0,side:$t}))),t}const a3=Object.freeze(Object.defineProperty({__proto__:null,build:r3},Symbol.toStringTag,{value:"Module"}));function c3(n=!1,t=0){const e=new Qt,i=[],s=[];let o=1789+t;const r=()=>(o=Math.imul(1664525,o)+1013904223>>>0)/4294967296,h=n?2174257:2436139,m=n?3756119:4278596,M=n?6386808:6842724,S=7816755,w=n?13080919:8614487,R=1448990,E=Math.PI,L=new Tt;function O(U,j,it,tt,J){L.setHex(U).multiplyScalar(.9+r()*.17),i.push(...j,...it,...tt),J&&i.push(...j,...tt,...J);for(let B=0;B<(J?6:3);++B)s.push(L.r,L.g,L.b)}function P(U,j,it,tt){for(let J=0;J<U.length;J++){if(tt?.(J))continue;const B=(J+1)%U.length;O(it,U[J],j[J],j[B],U[B])}}function I(U,j,it,tt=0){return Array.from({length:it},(J,B)=>{const F=(B*2+1)*E/it;return[Math.sin(F)*j,U,tt+Math.cos(F)*j]})}function G(U,j,it=0){let tt;for(const[J,B,F,N]of j){const W=I(J,B,U,it);tt&&P(W,tt,F,N),tt=W}}function Y(U,j,it,tt,J=4){let B;it.forEach(([F,N,W],z)=>{const T=it[z-1]||it[z],A=it[z+1]||it[z],C=Math.atan2(A[1]-T[1],A[0]-T[0]),v=Array.from({length:J},(x,p)=>{const a=(2*p+1)*E/J,l=Math.sin(a)*(W||j)/Math.cos(E/J);return[U+j*Math.cos(a)/Math.cos(E/J),F-Math.sin(C)*l,N+Math.cos(C)*l]});B&&P(B,v,tt),B=v})}function $(U,j,it,tt,J,B,F,N=0){const W=Math.sin(N),z=Math.cos(N);function T(v){return[[-1,-1],[-1,1],[1,1],[1,-1]].map(([x,p])=>[U+x*tt/2,j+p*J*z/2+v*B*W/2,it-p*J*W/2+v*B*z/2])}const A=T(-1),C=T(1);P(A,C,F),O(F,...A),O(F,...C.reverse())}function ot(){const U=n?5597042:5331286,j=n?3295566:3625037;G(8,[[-.04,.196],[.064,.196,m],[.084,.179,M],[.123,.176,U],[.19,.128,m],[.59,.109,U],[.67,.074,U],[.69,.095,h],[.723,.09,M],[.76,.062,m],[3.91,.042,U],[3.927,.065,h],[3.968,.064,w],[3.99,.043,m],[4.52,.039,U]]),Y(0,.031,[[4.46,0],[4.67,.024],[4.82,.103],[4.92,.237],[4.97,.43],[4.961,.68],[4.917,.915],[4.841,1.164],[4.765,1.268],[4.687,1.287],[4.58,1.287]],U,6),Y(0,.016,[[3.95,.025],[4.22,.081],[4.45,.197],[4.62,.376],[4.75,.597],[4.813,.808],[4.795,1.022],[4.739,1.103],[4.66,1.065],[4.699,1.002]],m),Y(0,.018,[[4.364,.027],[4.577,.125],[4.82,.43],[4.965,.537]],m),Y(0,.014,[[4.8,.858],[4.916,.917]],m),G(8,[[4.23,.04],[4.26,.098,h],[4.41,.148,n?16770212:8753548,tt=>!n&&(tt===1||tt===2)],[4.437,.295,n?14797472:9800053],[4.46,.293,M],[4.51,.161,j],[4.568,.109,j],[4.636,.093,m],[4.658,.036,w]],1.287);const it=I(4.23,.04,8,1.287);for(let tt=1;tt<7;tt++)O(h,it[0],it[tt],it[tt+1]);for(const tt of[-1,1])Y(.09*tt,.009,[[4.25,1.287],[4.421,1.287]],h),Y(.072*tt,.012,[[.172,.102],[.596,.08]],m)}function K(){for(const j of[-.755,.755]){Y(j,.024,[[-.01,-.26,.045],[.063,-.238],[.235,-.165],[.382,-.202],[.463,-.263],[.768,-.34],[.914,-.388,.036],[.925,-.401,.012]],m),Y(j,.024,[[-.01,.262,.044],[.061,.243],[.256,.153],[.36,.174],[.395,.235],[.411,.165],[.382,-.187]],m),Y(j,.013,[[.212,.173],[.293,.052],[.309,-.055],[.219,-.164]],h),Y(j,.022,[[.655,-.298],[.677,-.164],[.664,.151],[.631,.217],[.579,.209],[.539,.139],[.434,.111]],m);for(const it of[-.255,.255])$(j,.018,it,.093,.032,.121,n?h:S)}$(0,.29,0,1.56,.029,.035,h);function U(j,it,tt,J,B,F){const N=Math.sin(tt),W=Math.cos(tt),z=(A,C,v)=>[A,j+C*W+v*N,it-C*N+v*W];function T(A,C,v){const x=[[A,-J],[A,J],[C,J]];v&&x.push([C+v*.15,J*.59],[C-v*.046,J*.27],[C+v*.051,-J*.56]),x.push([C,-J]);const p=x.map(([c,d])=>z(c,d,.021)),a=x.map(([c,d])=>z(c,d,-.021));P(a,p,B);const l=v?[[0,1,4],[1,2,4],[2,3,4],[0,4,6],[4,5,6]]:[[0,1,2],[0,2,3]];for(const[c,d,f]of l)O(B,p[c],p[f],p[d]),O(B,a[c],a[d],a[f]);for(let c=0;c<(n?3:8);c++){const d=A+(C-A)*r()*.72,f=J*(c===0?-.93:r()*1.75-.9),u=(C-A)*(.043+r()*.21);O(c%3?n?7881259:5719864:n?13341281:9930866,z(d,f,.022),z(d+u,f+.002,.022),z(d+u*.23,f+.002+r()*.006,.022))}}F?(T(-1,-.344,1),T(1,.054,-1)):T(-1,1,0);for(const A of[-.755,.755])O(n?M:S,z(A-.009,0,.023),z(A,-.009,.023),z(A+.009,0,.023),z(A,.009,.023))}for(let j=0;j<4;j++)U(.429+Math.abs(j-1.2)*.008,-.179+j*.119,E/2+(j-1.2)*.053,.054,(n?[10049585,11827015,10708025,9917744]:[6379076,8482396,7365970,7364690])[j],!1);for(let j=0;j<3;j++)U(.562+j*.139,-.236-j*.038,.263,.059,(n?[11035705,9786671,11563840]:[6707526,6049858,9008740])[j],!n&&j===1)}function X(){const U=n?2971735:4214859,j=n?6387059:8548700;G(14,[[-.02,.218],[.06,.218,h],[.13,.189,m],[.148,.247,M],[.19,.247,U],[.19,.217,h],[.697,.236,R],[.697,.266,m],[.746,.266,U],[.752,.257,j],[.898,.257,U,it=>it<2||it>10||it>4&&it<9],[.918,.269,h],[.946,.263,j],[.988,.183,U],[1,.095,U],[1,.07,M],[.98,.068,h]]);for(const[it,tt,J]of[[.714,.246,R],[.977,.069,n?m:S]]){const B=I(it,tt,14);for(let F=1;F<13;F++)O(J,B[0],B[F+1],B[F])}for(let it=0;it<14;it++){const tt=it*2*E/14,J=Math.sin(tt),B=Math.cos(tt),F=(W,z,T=0)=>{const A=.23+z*.037+T;return[A*J+W*B,z,A*B-W*J]};if(!n&&it===2)continue;const N=!n&&r()<.23?5786173:U;O(N,F(-.045,.186),F(.045,.186),F(.049,.704),F(-.049,.704));for(const W of[-1,1])O(m,F(W*.045,.186),F(W*.049,.704),F(W*.043,.7,-.026),F(W*.04,.186,-.026));if(!n)for(let W=0;W<3;W++){const z=r()*.068-.038;O(W===0?S:6641731,F(z,.695,.001),F(z+.013,.695,.001),F(z+.006,.684-r()*.32,.001))}}}function Q(){const U=n?11351078:8536373,j=n?8398114:6238245,it=n?12795689:9586996;$(0,.59,-.115,.064,1.23,.065,m),$(0,.065,-.115,.1,.15,.093,M);for(const B of[.898,1.149])$(0,B,-.092,.29,.04,.085,h);$(0,1.058,.039,.416,.446,.204,U),$(0,.843,.039,.427,.025,.222,j),$(0,1.022,.143,.376,.311,.009,h),$(0,1.022,.152,.361,.3,.018,it);const tt=[[-.241,1.257],[-.195,1.296],[-.088,1.335],[0,1.346],[.088,1.335],[.195,1.296],[.241,1.257]];for(const B of[-.093,.178])for(let F=1;F<6;F++)O(j,[...tt[0],B],[...tt[F],B],[...tt[F+1],B]);for(let B=0;B<6;B++){const F=tt[B],N=tt[B+1];O(U,[...F,-.093],[...F,.18],[...N,.18],[...N,-.093]),O(it,[...F,.18],[F[0],F[1]-.012,.18],[N[0],N[1]-.012,.18],[...N,.18])}$(0,1.226,.144,.332,.046,.015,R),$(0,1.241,.162,.349,.034,.012,j,.91),n&&($(-.03,1.188,.177,.208,.112,.003,15325877,.427),O(13483416,[-.134,1.215,.167],[.074,1.215,.167],[-.03,1.16,.192])),$(-.017,.934,.166,.15,.049,.008,w),$(-.017,.934,.172,.137,.036,.005,n?16773064:10590332),$(.135,.948,.166,.027,.041,.012,w),$(.135,.948,.174,.006,.017,.004,h);for(const B of[.908,1.125])$(-.186,B,.16,.014,.047,.017,m);const J=(B,F)=>[.016+F*Math.cos(B),1.048+F*Math.sin(B),.164];for(let B=0;B<14;B++){const F=B*E/7,N=(B+1)*E/7;O(w,J(F,.056),J(N,.056),J(N,.04),J(F,.04))}if(O(w,[-.105,1.104,.166],[-.082,1.035,.166],[-.006,1.099,.166],[.095,1.101,.166]),$(.095,1.105,.166,.009,.023,.006,w),!n)for(let B=0;B<65;B++){const F=r()*.335-.168,N=B%2?1.17:.875,W=r()*.014+.002,z=(.012+r()**3)*(B%2?-.149:.063);O(B%3?6303778:11171153,[F,N,.162],[F+W,N,.162],[F+W*.4,N+z,.162])}}[ot,K,X,Q][t]();const V=new Xt;return V.setAttribute("position",new At(i,3)),V.setAttribute("color",new At(s,3)),V.computeVertexNormals(),n||V.rotateZ([.012,0,-.059,.037][t]),e.add(new Gt(V,new se({vertexColors:!0,side:$t}))),e}const l3=Object.freeze(Object.defineProperty({__proto__:null,build:c3},Symbol.toStringTag,{value:"Module"}));function f3(n=!1){const t=new Qt,e=[],i=[],s=new Tt;let o=1999;const r=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,h=u=>u[Math.floor(r()*u.length)],m=n?1532003:4020053,M=n?3441026:6584693,S=n?1653826:2635832,w=n?16180408:12235930,R=n?15839291:11438168,E=[7554355,5716784,10311734,8474426,4799538],L=n?10792089:8808537,O=n?[11429686,12023360,9916726]:[6837321,6508611,7955538,5392962],P=Math.PI,I=(u,g)=>u.map((_,y)=>_+g[y]),G=(u,g)=>u.map((_,y)=>_-g[y]),Y=(u,g)=>u.map(_=>_*g),$=u=>Y(u,1/Math.hypot(...u)),ot=([u,g,_],[y,b,D])=>[g*D-_*b,_*y-u*D,u*b-g*y];let K=u=>u;function X(u,g,_,y,b=1){e.push(...K(g),...K(_),...K(y)),s.setHex(u).multiplyScalar(b);for(let D=0;D<3;D++)i.push(s.r,s.g,s.b)}function Q(u,g,_,y,b,D=1){X(u,g,_,y,D),X(u,y,b,g,D)}function V(u,g,_,y=!0){for(let b=0;b<g.length;b++){const D=(b+1)%g.length;Q(u,g[b],g[D],_[D],_[b],b===0?.75:b===3?.89:1)}if(y)for(let b=2;b<g.length;b++)X(u,g[0],g[b],g[b-1],.82),X(u,_[0],_[b-1],_[b])}function U(u,g,_,y,b,D,H){const k=q=>[[g-b/2,_-D/2,q],[g+b/2,_-D/2,q],[g+b/2,_+D/2,q],[g-b/2,_+D/2,q]];V(u,k(y-H/2),k(y+H/2))}function j(u,g,_,y,b=6,D=!1){const H=$(G(_,g)),k=$(ot(H,Math.abs(H[2])<.95?[0,0,1]:[1,0,0])),q=ot(H,k),et=Array.from({length:b},(st,rt)=>{const nt=(rt+.5)*2*P/b;return I(Y(k,y*Math.cos(nt)),Y(q,y*Math.sin(nt)))});V(u,et.map(st=>I(st,g)),et.map(st=>I(st,_)),D)}function it(u,g,_,y=5){for(let b=1;b<g.length;b++)j(u,g[b-1],g[b],_,y)}function tt(u,g,_,y,b,D){Q(u,[g-b/2,_-D/2,y],[g+b/2,_-D/2,y],[g+b/2,_+D/2,y],[g-b/2,_+D/2,y])}function J(u,g,_,y,b,D){const H=[g-b*.5,_+D*(r()-.5),y],k=[g+b*.43,_+D*(r()-.5),y];X(u,H,k,[g+b*(r()-.5),_-D*.51,y]),X(u,k,H,[g+b*(r()-.5),_+D*.45,y]),X(u,[g-.22*b,_,y],[g+.16*b,_+.1*D,y],[g+b*(r()-.5),_-D*(.37+r()*.42),y-4e-4])}const B=-.56,F=1.74,N=[-1,1],W=[B-F,B-F/3,B+F/3,B+F],z=u=>2.7-.46*u*u,T=(u,g,_)=>[u,z(_)+g,_];for(let u=0;u<14;u++){const g=(u-7)*.15,_=g+.15;for(let y=0;y<6;y++){const b=B-1.96+y*.6533333333333333,D=b+3.92/6,H=u===0||u===13?m:w,k=n?.98+r()*.03:.78+r()*.25,q=T(b,0,g),et=T(D,0,_);if(!n&&(y===1&&u===10||y===4&&u===4)){const st=T(b+.35,0,g),rt=T(D-.09,0,_);X(H,q,st,T(b,0,_)),X(H,st,rt,T(b,0,_)),X(H,et,T(D,0,g),T(D-.16,-.09,g)),X(h(E),st,T(b+.42,-.05,g),rt)}else Q(H,q,T(b,0,_),et,T(D,0,g),k);if(!n&&r()<.55){const st=b+.056+r()**2*.43,rt=(lt,ft)=>[st+lt,z(g)+.003+(z(_)-z(g))*ft,g+.15*ft],nt=rt(-r()*.045,r()),Z=rt(r()*.156,r()),at=rt(.008,r());X(h(E),nt,Z,at),X(h(E),Z,rt(.047,r()),at);for(let lt=0;lt<4;lt++){const ft=r()*.118,ut=r()*.75;X(h(E),rt(ft,ut),rt(ft+r()*.039,ut+.045),rt(ft,ut+.195))}}}for(let y=0;y<=6;y++){const b=B-1.96+y*3.92/6,D=y===0||y===6,H=D?.127:.045,k=D?.021:.008;Q(D?m:S,T(b,-H,g),T(b,-H,_),T(b,.012,_),T(b,.012,g)),Q(D?M:m,T(b-k,.012,g),T(b-k,.012,_),T(b+k,.012,_),T(b+k,.012,g)),D&&Q(w,T(b+Math.sign(b-B)*.003,-.041,g),T(b+Math.sign(b-B)*.003,-.041,_),T(b+Math.sign(b-B)*.003,-.056,_),T(b+Math.sign(b-B)*.003,-.056,g))}}U(m,B,2.28,.801,3.54,.118,.068);for(const u of N){const g=1.035*u;U(m,B,2.122,g,3.94,.154,.056),U(M,B,2.196,g,3.964,.026,.082),tt(w,B,2.125,g+u*.03,3.93,.077),U(S,B,2.051,g,3.95,.022,.074),U(S,B,2.341,u*.801,3.82,.063,.076);for(let _=-6;_<=6;_++)tt(L,B+_*.308,2.122,g+u*.033,.015,.016);if(!n){for(let _=0;_<47;_++){const y=B+(r()-.5)*3.77;J(h(E),y,2.121+(r()-.5)*.07,g+u*(.034+_*1e-4),.011+r()**2*.151,.012+r()*.068)}for(const _ of[-1.42,.24,1.01]){const y=B+_;X(S,[y,2.166,g+u*.04],[y-.041,2.117,g+u*.04],[y-.017,2.127,g+u*.04]),X(S,[y-.041,2.117,g+u*.04],[y-.015,2.12,g+u*.04],[y-.067,2.078,g+u*.04])}}for(const _ of N){const y=B+F*u,b=.8*_;U(m,y,1.178,b,.092,2.356,.092),U(M,y+.037,1.182,b+.043,.018,2.31,.018),U(S,y,.04,b,.205,.08,.205),U(n?m:h(E),y,.159,b,.116,.195,.116);for(const D of[.27,1.044,2.035,2.29])U(M,y,D,b,.13,.038,.13);if(j(m,[y,2.26,b],[y,2.177,_*1.037],.038),_===1){const D=(H,k)=>[y-H*u,2.248-k,.802];it(m,[D(0,.46),D(.055,.271),D(.15,.147),D(.28,.053),D(.46,0)],.029),j(M,D(.036,.178),D(.176,.037),.019)}if(!n)for(let D=0;D<12;D++)J(h(E),y,r()*1.9+.31,b+_*(.047+D*12e-5),r()*.081,r()*.265)}}for(let u=1;u<3;u++)U(m,W[u],1.212,-.8,.055,2.268,.071);function A(u,g){U(m,0,.543,0,u,.831,.034);for(const H of[.116,.939,1.045,2.102,2.29])U(S,0,H,0,u,.05,.058);for(const H of N){tt(w,0,.879,H*.019,u-.075,.062),tt(R,0,.819,H*.019,u-.075,.012);for(let k=-3;k<=3;k++)U(M,k*u/8,.473,H*.02,.022,.565,.013);if(!n)for(let k=0;k<26;k++){const q=(r()-.5)*(u-.17);J(h(E),q,.183+Math.pow(r(),2)*.69,H*(.024+k*9e-5),.013+r()*.106,r()*.172)}}const _=n?4219250:2900298,y=n?6849418:5861492,b=u/2-.028;tt(_,0,2.197,0,u,.172);for(let H=-1;H<=1;H++)U(m,u*H/4,2.193,0,.021,.18,.039);const D=(H,k)=>[H*b,1.06+k*1.04,0];if(n||!g){Q(_,D(-1,0),D(1,0),D(1,1),D(-1,1));for(const H of N){const k=(q,et)=>[q*b,1.06+et*1.04,H*.002];if(X(y,k(-1,.7),k(-.32,1),k(-.47,1),.67),X(y,k(1,.14),k(1,1),k(.68,1),.54),!n)for(let q=0;q<8;q++){const et=q*.79+.17*Math.sin(q*4),st=.48+Math.sin(q*9.3)*.33,rt=lt=>-.19+Math.cos(et)*st*lt,nt=lt=>.417+Math.sin(et)*st*lt*.44,Z=k(rt(.33)+.057*Math.sin(6.67*q),nt(.33)),at=k(rt(.64),nt(.64)+.048*Math.cos(2.3*q));X(y,k(-.19,.417),Z,k(-.2,.427)),X(y,Z,at,I(Z,[.003,.003,0])),X(y,at,k(rt(1),nt(1)),I(at,[.004,-.004,0])),X(y,Z,k(rt(.46)+.033,nt(.36)),I(Z,[.003,.002,0]))}}}else{const H=[[-1,.27+r()*.55],[-.92,.08],[-.66,r()*.24],[-.53,.04],[-.24,r()*.1],[.12,.018],[.63,r()*.15],[.72,.072],[1,r()*.52+.11]],k=(st,rt)=>D(g*st,rt);for(let st=1;st<H.length;st++){const[rt,nt]=H[st-1],[Z,at]=H[st];Q(_,k(rt,0),k(Z,0),k(Z,at),k(rt,nt)),Q(y,k(rt,nt),k(Z,at),k(Z,at+.007),k(rt,nt+.007))}const q=.69+r()*.25,et=.02+r()*.64;X(_,k(1,1),k(et,1),k(.79,q)),X(_,k(.79,q),k(1,.51),k(1,1)),X(y,k(et,1),k(.79,q),k(.783,q-.012)),X(_,k(-1,1),k(-r()*.83,1),k(-.78,.78+r()*.19))}}for(let u=0;u<3;u++)K=([g,_,y])=>[g+(W[u]+W[u+1])/2,_,y-.8],A(F*2/3,[1,0,-1][u]);for(const u of N){K=([g,_,y])=>[B+u*(F+y),_,g],A(1.6,u);for(let g=-3;g<=3;g++){const _=g*.19;j(m,[_,2.292,0],[_,z(_)-.035,0],.016),g!==3&&j(m,[_,z(_)-.035,0],[_+.19,z(_+.19)-.035,0],.025)}for(const g of N)j(m,[g*.57,z(.57)-.035,0],[g*.78,2.34,0],.025)}K=u=>u;for(const u of[-1.15,0,1.15]){const g=B+u;U(S,g,.412,-.319,.061,.071,.529),j(S,[g,.39,-.506],[g,.959,-.65],.039);for(const _ of N)j(m,[g,.423,-.307+_*.123],[g,.043,-.307+_*.225],.047),U(S,g,.027,-.307+_*.221,.142,.054,.115);u&&it(m,[[g,.398,-.108],[g,.619,-.128],[g,.665,-.192],[g,.682,-.586]],.025)}for(let u=0;u<8;u++){const g=u<4,_=g?.466:.58+(u-4)*.115,y=g?-.48+u*.121:-.493-(u-4)*.031,b=2.94-(n?0:r()*.085);U(h(O),B,_,y,b,g?.046:.099,g?.107:.046);for(const D of[-1.15,0,1.15])g?j(L,[B+D,_+.022,y],[B+D,_+.026,y],.011,5,!0):tt(L,B+D,_,y+.024,.015,.015);if(!n)for(let D=0;D<13;D++){const H=B+r()*2.42-1.21,k=r()*.217,q=(r()-.5)*.082,et=(st,rt)=>g?[H+st,_+.025+D*1e-4,y+q+rt]:[H+st,_+q+rt,y+.025+D*1e-4];X(h([9729114,3814961,4536625]),et(-k,0),et(k,.004),et(-k*.48,.011))}}K=([u,g,_])=>[2.053+u+(n?0:g*.045),g,_+.505],U(S,0,.067,0,.254,.134,.254),j(m,[0,.12,0],[0,2.612,0],.045,10,!0);for(let u=0;u<8;u++)j(u%2===0?w:n?m:h(E),[0,.15+u*.104,0],[0,.25+u*.104,0],.048,10);const C=n?16764225:13151597,v=n?1730118:4347973,x=(u,g,_,y)=>j(u,[0,2.317,_],[0,2.317,_+y],g,32,!0);x(S,.309,.045,.035),x(m,.288,.036,.008),x(C,.298,.081,.005),x(v,.274,.087,.004),x(C,.245,.092,.004);for(const u of N)tt(v,u*.089,2.317,.098,.063,.319),U(L,0,2.317+u*.157,.036,.168,.027,.026);if(tt(v,0,2.317,.098,.115,.061),!n)for(let u=0;u<38;u++){const g=r()*P*2,_=.291-r()**2*.26;J(h(E),_*Math.sin(g),2.317+_*Math.cos(g),.099+u*1e-4,r()*.046,r()*.043)}for(const u of[1.14,1.62])U(S,0,u,.041,.251,.045,.045);if(U(S,0,1.38,.094,.466,.644,.068),U(M,0,1.38,.123,.449,.627,.026),tt(w,0,1.38,.138,.39,.566),n)U(m,0,1.704,.119,.489,.028,.153);else{const u=[[-.244,1.704,.197],[.078,1.704,.197],[.174,1.668,.165],[.247,1.687,.172]];for(let g=1;g<u.length;g++){const _=u[g-1],y=u[g];Q(m,_,y,[y[0],1.71,.047],[_[0],1.71,.047]),Q(M,_,y,I(y,[0,-.022,0]),I(_,[0,-.022,0]))}}tt(m,0,1.612,.14,.358,.07);for(let u=0;u<3;u++){tt(R,0,1.552-u*.15,.141,.359,.024);for(let g=0;g<6;g++)for(let _=0;_<5;_++)r()<.17||tt(S,-.15+_*.074,1.527-u*.15-g*.018,.143,.02+r()*.036,.006)}if(!n){X(6906196,[-.19,1.1,.146],[.087,1.1,.146],[-.19,1.313,.146]),X(9865328,[-.19,1.313,.146],[.087,1.1,.146],[-.104,1.276,.199]),X(h(E),[.11,1.69,.147],[.224,1.689,.147],[.222,1.49,.147]),X(S,[.11,1.69,.148],[.155,1.692,.148],[.222,1.49,.148]);for(let u=0;u<22;u++)J(h(E),r()*.4-.2,1.109+r()*.539,.147+u*1e-4,.045,r()*.094)}K=([u,g,_])=>[B+.56+u*.974+_*.225-(n?0:g*.27),g,_*.974-u*.225-.064];const p=n?11024419:8404525,a=n?6566176:4402725,l=n?14855253:11236419,c=[[-.194,.02],[.189,.02],[.209,.042],[.197,.253],[.175,.285],[-.166,.299],[-.201,.26],[-.206,.06]];V(p,c.map(([u,g])=>[u,g,-.096]),c.map(([u,g])=>[u,g,.081]));const d=[[-.195,.265,.091],[-.189,.164,.115],[-.157,.133,.121],[.149,.127,.121],[.187,.16,.115],[.19,.261,.091]];for(let u=2;u<d.length;u++)X(n?12667945:9916728,d[0],d[u-1],d[u]);it(a,d,.006),it(a,[[-.074,.289,0],[-.07,.33,0],[-.049,.344,0],[.042,.344,0],[.071,.322,0],[.071,.286,0]],.012);for(const u of N){const g=u*.123;U(a,g,.157,.116,.034,.212,.017),U(l,g,.123,.127,.045,.041,.011),tt(a,g,.127,.134,.027,.019),it(a,[[g,.256,-.086],[u*.211,.046,-.141],[u*.249,.017,-.025],[u*.211,.015,.103],[g,.04,.084]],.015)}U(a,0,.203,.118,.105,.058,.012),tt(w,0,.203,.126,.086,.038);for(let u=0;u<6;u++)tt(S,-.028+u*.01,.202,.127,.005,r()*.014+.003);if(!n)for(let u=0;u<33;u++){J(h(E),r()*.328-.164,.03+r()*.077,.085+u*1e-4,.04,.023);const g=.151+r()*.105;J(h(E),r()*.334-.167,g,.124-(g-.133)*.21+u*3e-5,.052,.022)}if(n){K=([_,y,b])=>[B-.77+_,y+.496,b-.271];const u=[.177,.015,.066],g=[.049,.024,.02];for(const _ of N)X(13481870,g,[-.135,.018,_*.034-.029],[-.119,.103,_*.073-.039]);for(let _=0;_<9;_++){const y=[-.12-r()*.128,.036+r()*.077,r()*.178-.136];j(5600574,u,y,.004,4);const b=h([16767854,16773844,14442820]);for(let D=0;D<5;D++){const H=k=>I(y,[Math.sin(k)*.028,.013,Math.cos(k)*.028]);X(b,y,H(D*P*.4),H(D*P*.4+1.03))}j(R,y,I(y,[0,.014,0]),.01,5,!0)}U(p,.046,.026,.021,.016,.032,.042)}const f=new Xt;return f.setAttribute("position",new At(e,3)),f.setAttribute("color",new At(i,3)),f.computeVertexNormals(),t.add(new Gt(f,new se({vertexColors:!0,side:$t}))),t}const u3=Object.freeze(Object.defineProperty({__proto__:null,build:f3},Symbol.toStringTag,{value:"Module"}));function d3(n=!1){const t=new Qt,e=[],i=[];let s=40632,o=0;const r=()=>(s=s*16807%2147483647)/2147483647,h=(k,q)=>new Tt(n?q:k),m=(k,q)=>k.clone().multiplyScalar(q),M=(k,q=.18)=>m(k,1+(r()*2-1)*q),S=h(7829354,14072971),w=h(11315342,15851184),R=h(3559755,2318424),E=h(5400160,4227700),L=h(1779241,2570036),O=h(3419945,5848874),P=h(5201248,6452600),I=h(8802359,8875075),G=h(6711136,9537913),Y=h(11043924,13607504),$=h(10965308,13714468),ot=h(2569528,16764791),K=h(2109494,4613219),X=m(P,.49),Q=(k,q)=>k.map((et,st)=>et+q[st]),V=(k,q)=>k.map(et=>et*q),U=(k,q,et)=>Q(V(k,1-et),V(q,et)),j=([k,q,et],[st,rt,nt])=>[q*nt-et*rt,et*st-k*nt,k*rt-q*st];function it([k,q,et],st){o===1&&([k,et]=[et,-k]),o===2&&([k,et]=[-k,-et]),o===3&&([k,et]=[-et,k]),e.push(k,q,et-.42),i.push(st.r,st.g,st.b)}function tt(k,q,et,st){it(k,st),it(q,st),it(et,st)}function J(k,q,et,st,rt){tt(k,q,et,rt),tt(et,st,k,rt)}function B(k,q,et,st,rt,nt=!0){const Z=[Q(et,st),Q(st,V(et,-1)),V(Q(et,st),-1),Q(et,V(st,-1))],at=Z.map(ft=>Q(k,ft)),lt=Z.map(ft=>Q(q,ft));for(let ft=0;ft<4;ft++){const ut=(ft+1)%4;J(at[ft],at[ut],lt[ut],lt[ft],ft===2?m(rt,.74):rt)}nt&&(J(at[3],at[2],at[1],at[0],rt),J(...lt,rt))}function F(k,q,et,st,rt,nt,Z,at=!0){B([k,q,et-nt/2],[k,q,et+nt/2],[st/2,0,0],[0,rt/2,0],Z,at)}function N(k,q,et,st,rt=et,nt=!0){const Z=Q(q,V(k,-1)),at=V(Z,1/Math.hypot(...Z)),lt=j(Math.abs(at[2])>.99?[1,0,0]:[0,0,1],at),ft=V(lt,1/Math.hypot(...lt));B(k,q,V(ft,et/2),V(j(at,ft),rt/2),st,nt)}function W(k,q,et,st,rt,nt){J([k-st/2,q-rt/2,et],[k+st/2,q-rt/2,et],[k+st/2,q+rt/2,et],[k-st/2,q+rt/2,et],nt)}const z=Math.PI*2,T=(k,q,et,st,rt)=>[k+st*Math.cos(rt),q+st*Math.sin(rt),et];function A(k,q,et,st,rt,nt,Z=24){for(let at=0;at<Z;at++){const lt=T(k,q,et,st,at*z/Z),ft=T(k,q,et,st,(at+1)*z/Z);tt([k,q,et],lt,ft,nt),J(ft,lt,Q(lt,[0,0,-rt]),Q(ft,[0,0,-rt]),m(nt,.72))}}function C(k,q,et,st,rt,nt,Z,at){for(const lt of[-1,1])F(k+lt*(st+nt)/2,q,et,nt,rt,Z,at),F(k,q+lt*(rt+nt)/2,et,st+nt*2,nt,Z,at)}for(F(0,.145,0,5.22,.35,3.18,m(G,.47)),F(0,1.58,0,5.16,2.52,3.12,O),o=0;o<4;o++){const k=o%2?3.18:5.22,q=o%2?2.61:1.59,et=Math.round(k/.184),st=k/et;for(let nt=0;nt<et;nt++){const Z=-k/2+nt*st,at=q+r()*.013,lt=.335+r()*.025,ft=M(S,n?.085:.24),ut=Z+.005,bt=Z+st-.005;if(J([ut,lt,at],[bt,lt,at],[bt,2.8,at],[ut,2.8,at],ft),J([ut,lt,at],[ut,2.8,at],[ut,2.8,q-.032],[ut,lt,q-.032],m(ft,.56)),J([bt,lt,at],[bt,lt,q-.032],[bt,2.8,q-.032],[bt,2.8,at],m(ft,.64)),!n){const vt=M(G,.3),wt=.48+r()*.16;J([ut,lt,at+.003],[bt,lt,at+.003],[bt,wt,at+.003],[ut,wt+.08*r(),at+.003],vt);for(let St=0;St<5;St++){const _t=ut+r()*(st-.055),yt=St<2?wt-.025:.68+r()*1.96,It=at+.005+.001*St;tt([_t,yt,It],[_t+.005+r()*.036,yt,It],[_t+.006,yt+(St<2?.47:-.43)*r(),It],St<2?vt:m(ft,r()>.45?.59:1.49))}}}const rt=Math.round(k/.46);for(let nt=0;nt<rt;nt++){const Z=(nt+.5)*k/rt-k/2,at=.115+r()*.047;if(F(Z,.12+r()*.02,q-.01,k/rt-.014,.318+r()*.04,at,M(G,.35)),!n){const lt=.086+r()*.12,ft=q+at*.5-.005,ut=Z-.16+.28*r();tt([ut,.325,ft],[ut+.042,.325,ft],[ut+.017,lt,ft],m(G,.45)),tt([ut+.017,lt,ft],[ut+.042,lt+.042,ft],[ut-.063,.022,ft],m(G,.45));for(let bt=0;bt<5;bt++){const vt=Z-.21+r()*.343,wt=ft+.002+bt*.0012;tt([vt,.03,wt],[vt+.072,.058,wt],[vt+r()*.092,r()*.164,wt],M(S,.32))}}}F(0,.35,q,k,.127,.134,m(R,.78)),F(0,2.681,q,k,.205,.14,R),F(0,2.58,q+.044,k,.037,.103,E);for(const nt of[-1,1])if(F(nt*(k/2-.052),1.54,q+.024,.16,2.5,.114,R),F(nt*(k/2-.159),1.54,q+.028,.035,2.5,.055,E),!n)for(let Z=0;Z<21;Z++){const at=nt*(k/2-.124+r()*.112),lt=.32+r()*2.22;tt([at,lt,q+.084],[at+nt*.022,lt-.022,q+.084],[at+.003,lt+r()*.216,q+.084],Z%3?m(E,.91):m(S,.78))}for(let nt=0;nt<=4;nt++){const Z=(nt-2)*(k-.28)/4;F(Z,2.721,q+.178,.085,.13,.418,m(S,.61))}}o=0;const v=-.39;F(v,1.691,1.64,1.68,1.17,.078,L),C(v,1.691,1.67,1.68,1.17,.106,.127,R),F(v,2.385,1.712,1.992,.053,.147,w);for(const k of[-1,1]){const q=v+k*(n?1.339:.417),et=n?1.689:1.71;F(q,1.694,et,.8,1.117,.046,m(R,.37)),C(q,1.694,et+.036,.676,1.006,.07,.091,E);for(let st=0;st<12;st++){const rt=1.218+st*.086;if(!n&&k===1&&(st===2||st===3)){tt([q-.346,rt,et+.075],[q+.092,rt-.004,et+.1],[q-.346,rt+.067,et+.045],R);continue}J([q-.34,rt,et+.099],[q+.34,rt,et+.099],[q+.34,rt+.072,et+.039],[q-.34,rt+.072,et+.039],M(R)),J([q-.34,rt,et+.099],[q-.34,rt-.015,et+.099],[q+.34,rt-.015,et+.099],[q+.34,rt,et+.099],E)}for(const st of[1.264,2.09])F(q+k*(n?-.31:.31),st,et+.116,.185,.048,.027,X);N([v+k*.757,.751,1.654],[v+k*.757,1.048,1.964],.074,R)}if(n){W(v,1.69,1.693,1.68,1.165,ot);for(const k of[-1,1]){W(v+k*.668,1.521,1.697,.334,.852,h(0,11762501));for(let q=0;q<4;q++)W(v+k*.673,1.43+q*.136,1.701,.264,.107,h(0,8410681)),W(v+k*.673,1.43+q*.136,1.705,.113,.028,w)}tt([v-.47,1.422,1.701],[v+.416,1.924,1.701],[v-.47,1.691,1.701],h(0,16769179)),F(v,1.345,1.721,.95,.031,.049,Y),F(v,1.249,1.708,.931,.162,.017,h(0,8934709));for(let k=0;k<4;k++)W(v-.63+k*.42,2.116,1.704,.387,.274,h(0,16769954));F(v,1.947,1.706,1.68,.046,.055,O);for(const k of[-1,1])F(v+k*.49,1.696,1.71,.034,1.156,.058,O);F(v+.596,1.237,1.79,.32,.22,.186,R),F(v+.596,1.367,1.78,.306,.065,.12,E);for(let k=0;k<3;k++)F(v-.47,1.14+k*.022,1.868,.23,.02,.135,k===1?Y:w)}else F(v,1.607,1.843,.329,.064,.041,X),F(v+.074,1.577,1.879,.053,.084,.045,I),F(v+.076,1.522,1.903,.087,.09,.045,Y);F(v,1.061,1.822,2.11,.115,.46,m(R,.79)),F(v,1.123,1.838,2.15,.044,.485,S),F(v+.2,1.149,1.961,.156,.006,.07,w),F(v+.248,1.153,1.961,.024,.004,.071,$);function x(k,q){F(k,1.69,q,.657,.936,.065,R),W(k,1.69,q+.036,.583,.857,w),W(k,1.99,q+.04,.508,.085,m(R,1.33));for(let et=0;et<9;et++){const st=1.881-et*.066;W(k-.091,st,q+.043,.251-r()*.085,.014,G),W(k+.152,st,q+.043,.101,.014,et===7?$:G)}n||(tt([k-.299,1.224,q+.05],[k-.191,1.781,q+.05],[k+.112,1.224,q+.05],m(R,1.33)),tt([k-.191,1.781,q+.051],[k-.167,1.397,q+.117],[k-.069,1.519,q+.051],S))}x(-2.015,1.654);const p=1.899,a=1.59;F(p,1.994,1.683,.15,.146,.186,O);for(let k=0;k<32;k++){const q=k*z/32,et=(k+1)*z/32,st=(k+1)%8<2?w:M($,.12),rt=nt=>T(p,a,1.755,.45+.046*Math.sin(nt*2)**2,nt-.1);N(rt(q),rt(et),.018,S,.018,!1);for(let nt=0;nt<6;nt++){const Z=(at,lt)=>T(p,a,1.764+.082*Math.sin(lt*z/6),.325+.092*Math.cos(lt*z/6),at-.1);J(Z(q,nt),Z(et,nt),Z(et,nt+1),Z(q,nt+1),st)}}for(let k=0;k<4;k++)N(T(p,a,1.767,.39,k*z/4-.1),T(p,a,1.767,.464,k*z/4-.1),.038,w);for(const k of[-1,1]){const q=v+k*1.11;N([q,2.607,1.657],[q,2.304,2.701],.067,X),N([q,1.967,1.686],[q,2.35,2.466],.043,X)}const l=2.818,c=v-l/2;for(let k=0;k<15;k++){const q=c+l*k/15,et=q+l/15,st=M(k%2?R:w,n?.052:.217),rt=!n&&k===12,nt=rt?2.58:2.767,Z=rt?2.392:2.342+r()*.008;if(J([q,Z,nt],[et,Z,nt],[et,2.663,1.644],[q,2.663,1.644],st),!n)for(let at=0;at<5;at++){const lt=q+.126*r(),ft=.035+r()*.225,ut=(bt,vt)=>[bt,Z+(2.663-Z)*vt+.003,nt+(1.644-nt)*vt];tt(ut(lt,ft),ut(lt+.048,ft+.026),ut(lt+.031,ft+r()*.64),m(st,.61))}if(!rt){const at=!n&&[2,3,11].includes(k)?.034:.115;J([q,Z,nt],[q,Z-at,nt+.015],[et,Z-at,nt+.015],[et,Z,nt],m(st,.87)),tt([q,Z-at,nt+.015],[(q+et)/2,Z-at-.035,nt+.019],[et,Z-at,nt+.015],m(st,.87))}}F(v,2.318,2.731,l,.046,.044,X);const d=k=>[v-1.353+k*.246,2.293-.178*Math.sin(Math.PI*k/11),2.709];for(let k=0;k<11;k++){if(!n&&k>1&&k<10)continue;const q=d(k),et=d(k+1);!n&&k===1&&(et[1]-=.229),N(q,et,.008,O,.008,!1),(n||k===10)&&tt(q,Q(U(q,et,.5),[.041,n?-.24:-.128,.045]),et,[$,Y,E,w][k%4])}function f(k,q,et,st,rt,nt){F(k,q,et,st,rt,.075,L),C(k,q,et+.03,st,rt,.09,.108,R);const Z=st/nt;for(let at=0;at<nt;at++){const lt=k-st/2+Z*(at+.5);at&&F(lt-Z/2,q,et+.072,.042,rt,.05,S);for(const ft of[-1,1]){const ut=q+ft*rt/4,bt=M(K,.36);!n&&at===1&&ft===-1?(tt([lt-Z/2,q,et+.048],[lt+Z/2,q,et+.048],[lt+.114,q-.217,et+.048],bt),tt([lt-Z/2,q,et+.048],[lt-.058,q-rt/2,et+.048],[lt-Z/2,q-rt/2,et+.048],K)):(W(lt,ut,et+.048,Z,rt/2,bt),tt([lt-Z*.42,ut-rt*.19,et+.051],[lt+Z*.454,ut+rt*.11,et+.051],[lt+Z*.455,ut+rt*.197,et+.051],m(bt,1.43)))}}F(k,q,et+.069,st,.045,.053,S),F(k,q-rt/2-.084,et+.072,st+.273,.069,.221,E),F(k,q+rt/2+.107,et+.068,st+.262,.066,.172,E)}o=1,f(0,1.697,2.653,1.456,1.05,4);for(const k of[-1,1]){const q=k*1.072;F(q,1.69,2.653,.447,1.183,.078,R);for(let et=0;et<9;et++){const st=1.201+et*.115;J([q-.179,st,2.742],[q+.179,st,2.742],[q+.179,st+.102,2.694],[q-.179,st+.102,2.694],M(E))}}o=2,f(-.836,1.838,1.633,1.803,.694,4),F(1.327,1.95,1.648,.808,.635,.105,R);for(let k=0;k<7;k++)F(1.327,1.705+k*.079,1.714,.703,.044,.08,E);N([2.17,.235,1.772],[2.17,2.659,1.772],.093,n?P:I),N([2.17,.251,1.772],[2.17,.148,1.958],.093,X);for(const k of[.58,1.347,2.285])F(2.17,k,1.724,.143,.058,.248,P);o=3;const u=-.394;F(u,1.362,2.661,1.082,2.127,.117,m(R,.76)),C(u,1.362,2.72,1.08,2.126,.102,.111,E),f(u,1.874,2.74,.757,.72,2),C(u,.86,2.732,.752,.708,.061,.038,R),F(u+.406,1.237,2.763,.072,.217,.062,I),F(u+.326,1.27,2.824,.176,.034,.056,Y),F(u,.055,2.891,1.497,.181,.669,G),F(u,.203,2.893,1.365,.157,.406,M(G)),x(.783,2.676),o=0;const g=2.832,_=4.076;for(o=0;o<4;o++){const k=o%2===1,q=k?1.984:3.111,et=k?3.111:1.984,st=k?1.346:0,rt=(lt,ft,ut=0)=>[lt,_+(g-_)*ft+ut,st+(et-st)*ft],nt=rt(-q,1);F(0,2.773,et-.055,q*2,.126,.106,m(R,.7)),F(0,2.837,et-.014,q*2+.016,.054,.057,E),J([q,2.76,et],[-q,2.76,et],[-q+.464,2.76,et-.464],[q-.464,2.76,et-.464],O);const Z=k?10:16,at=lt=>k?Math.abs(lt)/q:Math.max(0,(Math.abs(lt)-1.346)/(q-1.346));for(let lt=0;lt<Z;lt++){const ft=(2*lt/Z-1)*q,ut=ft+2*q/Z,bt=M(P,.203),vt=(St,_t,yt,It,Bt)=>J(rt(St,It),rt(_t,It),rt(_t,yt),rt(St,yt),Bt);if(!n&&o===2&&[6,7].includes(lt)){vt(ft,ut,0,.294,bt),vt(ft,ut,.808,1,I),J(rt(ft,.82,-.086),rt(ut,.82,-.086),rt(ut,.272,-.086),rt(ft,.272,-.086),L);for(let St=0;St<4;St++){const _t=.364+St*.119;N(rt(ft,_t,-.039),rt(ut,_t,-.039),.052,M(O))}tt(rt(ft,.294),rt(ut,.294),rt(ft+.04,.523,.126),X)}else{const St=rt(ft,at(ft)),_t=rt(ut,at(ut));if(lt!==Z-1&&tt(rt(ft,1),rt(ut,1),_t,bt),lt!==0&&tt(rt(ft,1),_t,St,bt),!k&&Math.abs(ft)<1.346!=Math.abs(ut)<1.346&&tt(St,_t,rt(Math.sign(ft)*1.346,0),bt),!n)for(let yt=0;yt<4;yt++){const It=ft+.045+r()*.25,Bt=1-r()*.084;at(It)+.105<Bt&&tt(rt(It,Bt,.006),rt(It+.015+r()*.052,Bt,.006),rt(It-.007,Math.max(at(It),Bt-r()*.391),.006),r()<.35?I:M(X))}}lt>0&&N(rt(ft,at(ft),.012),rt(ft,1,.012),.027,m(bt,.74),.032,!1)}N(rt(k?0:-1.346,0,.021),nt,.073,E)}o=0,N([-1.39,_+.017,0],[1.39,_+.017,0],.095,X);const y=v,b=(k,q)=>[y+k,4.008-Math.abs(k)*1.144,q];tt(b(-1.009,1.966),b(1.009,1.966),b(0,1.966),S);for(let k=-6;k<=6;k++){const q=k*.14;N([y+q,2.879,1.974],b(q,1.974),.019,m(S,.66),.014,!1)}F(y,2.886,1.998,2.066,.101,.156,w);for(const k of[-1,1])J(b(0,.079),b(0,2.124),b(k*1.033,2.124),b(k*1.033,1.944),X),N(b(0,2.116),b(k*1.075,2.116),.097,R,.126),N(b(0,2.182),b(k*1.078,2.182),.029,w,.028);const D=3.292;A(y,D,2.106,.339,.143,R,32),A(y,D,2.126,.306,.027,Y,32),A(y,D,2.138,.277,.018,w,32);for(let k=0;k<12;k++){const q=et=>T(y,D,2.143,et,k*z/12);N(q(k%3?.223:.194),q(.251),k%3?.012:.022,L,.008,!1)}N([y,D,2.153],T(y,D,2.153,.158,-.64),.026,L,.013),N([y,D,2.166],T(y,D,2.166,.232,-2.2),.018,L,.013),A(y,D,2.184,.027,.033,I,8),F(1.373,3.982,-.866,.172,1.107,.172,X),F(1.373,4.469,-.866,.205,.059,.205,n?P:I),F(1.373,4.565,-.866,.316,.042,.316,P);const H=new Xt;return H.setAttribute("position",new At(e,3)),H.setAttribute("color",new At(i,3)),H.computeVertexNormals(),t.add(new Gt(H,new se({vertexColors:!0,side:$t}))),t}const h3=Object.freeze(Object.defineProperty({__proto__:null,build:d3},Symbol.toStringTag,{value:"Module"}));function p3(n=!1){const t=new Qt,e=[],i=[];let s=9831;const o=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296,r=(z,T,A)=>z.map((C,v)=>C+(T[v]-C)*A),h=new Tt;function m(z,T,A){if(!(z.every((C,v)=>C===T[v])||T.every((C,v)=>C===A[v])||A.every((C,v)=>C===z[v])))for(const C of[z,T,A])e.push(...C),i.push(h.r,h.g,h.b)}function M(z,T,A,C,v){h.set(z),m(T,A,C),v&&m(T,C,v)}function S(z,T,A,C,v,x,p,a=0){const l=[];for(let c=0;c<8;c++){const d=(c&1?1:-1)*v/2,f=(c&2?1:-1)*x/2;l.push([T+d*Math.cos(a)-f*Math.sin(a),A+f*Math.cos(a)+d*Math.sin(a),C+(c&4?1:-1)*p/2])}for(const c of[[0,2,3,1],[4,5,7,6],[0,1,5,4],[2,6,7,3],[0,4,6,2],[1,3,7,5]])M(z,...c.map(d=>l[d]))}function w(z,T,A,C,v=5,x=!0){const p=new ht(...A).sub(new ht(...T)).normalize(),a=new ht(...Math.abs(p.y)>.9?[1,0,0]:[0,1,0]).cross(p).normalize(),l=p.clone().cross(a);function c(d,f){const u=f*Math.PI*2/v;return new ht(...d).addScaledVector(a,C*Math.cos(u)).addScaledVector(l,C*Math.sin(u)).toArray()}for(let d=0;d<v;d++){const f=c(T,d),u=c(T,d+1),g=c(A,d+1),_=c(A,d);M(z,f,u,g,_),x&&(M(z,T,u,f),M(z,A,_,g))}}const R=[-1,1],E=n?8632006:6520708,L=n?11195097:8492180,O=n?6393245:4544603,P=n?2239022:2633261,I=n?4212551:3750967,G=n?11712435:8552045,Y=1514782,$=8669230,ot=5519666,K=10709056,X=n?2702923:2372151,Q=n?4546152:4479067,V=n?7694416:4670010,U=-2.14,j=2.145;S(Y,0,.38,0,4.2,.28,1.15),S(P,-.48,.667,0,3.32,.154,1.52),S(I,-1.57,.76,0,.91,.046,1.48);function it(z,T,A,C,v){if(n)return;const x=[];for(let p=0;p<9;p++){const a=p*Math.PI*2/9,l=.4+.7*o();x.push([C*l*Math.cos(a),v*l*Math.sin(a)])}for(let p=0;p<9;p++){const a=(l,c)=>z(T+x[l%9][0]*c,A+x[l%9][1]*c);M(o()<.65?$:K,a(p,1),a(p+1,1),a(p+1,.71),a(p,.71)),M(o()<.85?ot:6765868,z(T,A),a(p,.71),a(p+1,.71))}}function tt(z,T,A,C,v){const x=[z,T,A,C];if(n||!v){M(X,z,T,r(T,A,.6),r(z,C,.43)),M(Q,r(z,C,.43),r(T,A,.6),A,C);return}const p=r(r(z,T,.45),r(C,A,.47),.53);for(let a=0;a<4;a++){const l=x[a],c=x[(a+1)%4];let d=r(l,p,.31);const f=a%2?6:11;for(let u=1;u<=f;u++){const g=r(l,c,(u-1)/f),_=r(l,c,u/f),y=r(_,p,u===f?.31:o()**2*(a===2?.29:.54)+.01);M(a<2?X:Q,g,_,y,d),M(9610656,d,y,r(y,_,.09)),d=y}}}for(const z of R){const T=(a,l,c=.808)=>[a,l,z*c],A=(a,l,c,d,f,u,g)=>w(g,T(a,l,f),T(c,d,f),u,4,!1),C=(a,l,c,d)=>{for(const[f,u,g,_,y]of[[.889,.781,.84,.806,L],[.84,.806,.683,.815,E],[.683,.815,.62,.808,E],[.62,.808,.363,.793,O],[.363,.793,.263,.751,O]]){if(c>=f&&d>=f)continue;const b=(D,H)=>T(D,H,u+(_-u)*(f-H)/(f-g));M(y,b(a,f),b(a,Math.max(g,c)),b(l,Math.max(g,d)),b(l,f))}};let v=U;for(const a of[-1.36,1.325]){C(v,a-.383,.263,.263);const l=[[.383,.263],[.383,.363],[.366,.43],[.306,.544],[.23,.62],[.129,.662],[0,.678]],c=[...l.map(([u,g])=>[-u,g]),...l.slice(0,-1).reverse()];for(let u=1;u<c.length;u++){const[g,_]=c[u-1],[y,b]=c[u];C(a+g,a+y,_,b);const D=T(a+g,_,.822),H=T(a+y,b,.822);M(Y,D,H,T(a+y,b,.55),T(a+g,_,.55)),M(I,D,H,T(a+y*1.04,b+.013,.824),T(a+g*1.04,_+.013,.824)),M(Y,T(a,.32,.572),T(a+g,_,.572),T(a+y,b,.572))}v=a+.383;const d=[[.31,.59],[.31,.747,P],[.29,.775,I],[.21,.784,P],[.186,.778,Y],[.147,.796,n?G:7431512],[.103,.791,n?7632241:ot],[.093,.811,n?G:9337182],[.045,.815,n?G:9337182]],f=([u,g],_)=>T(a+u*Math.cos(_*Math.PI/9),.312+u*Math.sin(_*Math.PI/9),g);for(let u=0;u<18;u++){for(let g=1;g<d.length;g++){const _=d[g-1],y=d[g];M(y[2],f(_,u),f(_,u+1),f(y,u+1),f(y,u))}M(I,T(a,.312,.818),f(d[8],u),f(d[8],u+1))}for(let u=0;u<10;u++){const g=u*Math.PI/5,_=(y,b)=>T(a+y*Math.cos(g+b),.312+y*Math.sin(g+b),.798);M(Y,_(.112,-.14),_(.141,-.14),_(.141,.14),_(.112,.14))}S(P,a-.366,.235,z*.7,.035,.185,.185,-.15)}C(v,j,.263,.263),S(I,0,.712,z*.82,4.26,.046,.02),S(G,0,.724,z*.832,4.24,.008,.006),S(P,-.015,.286,z*.761,1.89,.047,.037);for(const[a,l]of[[-.926,.54],[-.084,.29],[.914,.29]])A(a,.872,a,.708,.814,.005,I),A(a,.7,a,.62,.815,.005,I),A(a,.62,a,l,.807,.005,I),a<-.9&&A(a,l,-1.064,.585,.806,.005,I),a<.9&&(S(P,a+.166,.804,z*.817,.18,.046,.019),S(G,a+.166,.818,z*.833,.16,.017,.024));S(I,-.506,.89,z*.785,3.18,.034,.026),S(G,-.505,.906,z*.798,3.18,.009,.013),S(n?14058542:9457960,1.86,.793,z*.814,.111,.049,.013);const x=(a,l,c=0)=>T(a,l,.781-(l-.889)*.236+c),p=[[-2.14,-1.935,E],[-2.001,-1.849,null],[-1.071,-1.01,E],[-.95,-.912,null],[-.113,-.113,I],[-.018,-.018,null],[.995,.462,E],[1.111,.542]];for(let a=0;a<p.length-1;a++){const[l,c,d]=p[a],[f,u]=p[a+1],g=x(l,.889),_=x(f,.889),y=x(c,1.398),b=x(u,1.398);if(d)M(d,g,_,b,y);else{tt(g,_,b,y,a===1?z===1:a===3?z===-1:!0);for(const[D,H]of[[g,y],[y,b],[b,_],[g,_]])w(P,D,H,.019,5,!1);a===3&&w(I,x(-.752,.89),x(-.725,1.398),.013,5,!1)}}n||z<0?(w(P,x(.861,.946),T(.821,.963,.874),.028),S(I,.807,.99,z*.856,.102,.105,.132,-.09),S(G,.754,.994,z*.856,.008,.076,.109,-.09)):S(I,.854,.933,.778,.089,.055,.025);for(let a=0;a<13&&!n;a++){const l=U+.135+o()*3.97;it((c,d)=>T(c,d,.818+a*2e-4),l,.767+o()*.045,.014+.095*o(),.008+.021*o()),M(ot,T(l,.784,.817),T(l+.015,.784,.817),T(l+.008,.47+o()*.22,.812))}if(!n)for(const[a,l]of[[-2.14,.39],[-.965,1.89],[1.715,.42]])for(let c=0;c<30;c++){const d=a+c*l/30,f=d+l/30;M(o()>.6?6510147:5721406,T(d,.272,.759),T(f,.272,.759),T(f,.36+.09*o(),.802),T(d,.36+.06*o(),.802))}S(V,.02,.804,z*.364,.505,.128,.533),S(V,-.166,.934,z*.364,.145,.521,.526,.196),S(I,-.224,1.21,z*.364,.049,.105,.21),S(V,-.234,1.267,z*.364,.111,.137,.288,.137),S(O,-.708,1.005,z*.702,.022,.222,.03),S(P,-.804,.846,z*.695,.032,.32,.065),S(O,-.704,1.403,z*.677,2.534,.027,.024),w(G,T(-1.97,1.416,.678),T(.562,1.416,.678),.009,6)}S(V,-.994,.911,0,.144,.442,1.335,.177),S(P,.804,.84,0,.431,.141,1.48),S(I,.674,.934,-.346,.207,.104,.44),w(Y,[.434,.945,-.363],[.72,.814,-.363],.034);const J=z=>[.441+.099*Math.cos(z),.941+.131*Math.cos(z),-.363+.163*Math.sin(z)];for(let z=0;z<14;z++)w(P,J(z*Math.PI/7),J((z+1)*Math.PI/7),.014,4,!1);S(P,.441,.941,-.363,.046,.043,.314),S(P,-.704,1.401,0,2.407,.025,1.32);for(const z of R){const T=z===1?1.111:U,A=z===1?.542:-1.935,C=(v,x)=>[T+(A-T)*v,.889+.509*v,x*(.781-.12*v)];tt(C(0,-1),C(0,1),C(1,1),C(1,-1),z<0),w(O,C(0,-1),C(0,1),.021,5,!1),w(I,C(1,-1),C(1,1),.02,5,!1);for(const v of R)if(w(I,C(0,v),C(1,v),.022,6),v===1||z>0){const x=v===1?.06:-.83,p=(a,l)=>[C(a,l)[0]+z*.019,C(a,l)[1]+.01,C(a,l)[2]];w(Y,p(.004,x),p(.14,x+.415),.01,5),w(P,p(.11,x+.11),p(.17,x+.69),.012,5)}}const B=[[-1.962,1.398,.67],[-1.864,1.466,.614],[.434,1.466,.614],[.562,1.398,.67]];for(let z=1;z<B.length;z++){const[T,A,C]=B[z-1],[v,x,p]=B[z];M(L,[T,A,C],[v,x,p],[v,x,-p],[T,A,-C]);for(const a of R)M(E,[T,A,a*C],[v,x,a*p],[v,1.398,.678*a],[T,1.398,.678*a])}const F=(z,T,A=0)=>[z,.891-(z-1.111)*.062+A,T];M(E,F(1.111,.65),F(j,.65),F(j,-.65),F(1.111,-.65));for(const z of R){M(L,F(1.111,.65*z),F(j,.65*z),[j,.889,.781*z],[1.111,.889,.781*z]),w(O,F(1.111,.635*z),F(j,.635*z),.007,4);for(let T=0;T<11;T++){const A=z*(.1+T*.034);w(I,F(1.149,A),F(1.219,A),.008,4,!1)}}for(let z=0;!n&&z<23;z++){const T=1.371+o()*.625,A=(o()-.5)*.996;it((C,v)=>F(C,v,.002+2e-4*z),T,A,.035+o()*.099,.021+o()*.104),z<10&&it((C,v)=>[C,1.468+z*2e-4,v],T-2.785,A,.113,.082)}for(const z of R){const T=z>0?j:U,A=(v,x,p,a,l,c,d)=>S(v,T+z*d,x,p,a,l,c);A(O,.365,0,.064,.202,1.504,-.037),A(E,.651,0,.028,z>0?.354:.476,1.56,-.013);for(const v of R)M(E,[T,.889,.781*v],[T,.827,.65*v],[T,.804,.65*v],[T,.804,.801*v]),M(O,[T,.262,.751*v],[T,.364,.793*v],[T,.805,.812*v],[T,.805,.743*v]);A(P,.408,0,.145,.165,1.661,.051),A(I,.463,0,.155,.034,1.67,.05),A(G,.462,0,.01,.012,1.589,.131);for(const v of R)S(P,T-z*.112,.41,.799*v,.316,.153,.061);const C=z>0?.403:.636;A(Y,C,0,.03,.12,.498,z>0?.121:.018),A(n?15261626:9734518,C,0,.01,.101,.471,z>0?.14:.036);for(let v=0;v<8;v++){const x=-.191+.051*v;A(I,C,x,.005,.051,.019,z>0?.148:.044)}}S(Y,2.16,.668,0,.048,.284,1.552);for(let z=0;z<6;z++)S(I,2.19,.554+z*.041,0,.026,.015,.782);S(G,2.204,.661,0,.016,.089,.071),S(I,2.215,.661,0,.009,.057,.041),S(O,-2.164,.826,0,.036,.045,1.518),S(I,-2.17,.741,0,.044,.046,.193);for(const z of R){S(G,2.188,.672,z*.553,.031,.223,.301),S(n?14932409:9472368,2.208,.672,z*.553,.02,.195,.269),S(n?15311431:8668712,2.184,.671,z*.748,.047,.197,.077);for(let T=0;T<7;T++)S(n?13223084:8289648,2.22,.672,z*(.437+.038*T),.006,.172,.008);S(I,-2.168,.656,z*.621,.052,.262,.318);for(let T=0;T<3;T++){const A=T===2?n?15833652:10704426:n?11480610:6498338;S(A,-2.197,.575+T*.084,z*.632,.028,.075,.281),S(T===1?G:A,-2.216,.575+T*.084,z*.562,.013,.056,.109)}S(I,-.708,1.57,z*.566,2.154,.041,.048),S(G,-.708,1.584,z*.566,2.166,.021,.047);for(const T of[-1.621,-.705,.21])S(I,T,1.502,z*.565,.098,.105,.056),S(G,T,1.534,z*.274,.047,.031,.552)}if(n){for(const[T,A,C,v,x]of[[-1.356,.592,.422,.68,11503191],[-.688,.716,.513,.692,12226911],[.004,.592,.361,.631,10253641]]){const p=1.554+C*.5;S(x,T,p,-.156,A,C,v),S(14136701,T,p,-.156,.071,C+.008,v+.008),S(7427122,T,p+C*.5+.002,-.156,A,.004,.009);for(const a of R)S(4667690,T+.126,p+.071,-.156+a*v*.5,.111,.033,.013),S(14206628,T-.14,p-.052,-.156+a*v*.5,.124,.092,.011)}const z=(T,A,C,v)=>w(v,[T,1.723,.369],[A,1.723,.369],C,16);z(-1.721,.317,.161,10044468);for(const T of[-1.682,.152])z(T,T+.03,.164,14193751),z(T+.044,T+.088,.164,4402995),z(T+.106,T+.114,.164,15124123);for(const T of R){const A=T>0?.319:-1.723,C=v=>[A,1.723+.006*v*Math.sin(v),.369+.006*v*Math.cos(v)];for(let v=0;v<51;v++)w(14923152,C(v*.5),C((v+1)*.5),.005,3,!1)}for(const[T,A]of[[-1.48,1.986],[.115,1.925]]){const C=[[1.55,-.593],[A,-.503],[A,.186],[1.89,.431],[1.802,.54],[1.55,.592]];for(let v=1;v<C.length;v++){const x=C[v-1],p=C[v];M(3422259,[T,...x],[T+.043,...x],[T+.043,...p],[T,...p])}S(G,T+.022,1.64,.573,.064,.072,.031)}}const N=new Xt;N.setAttribute("position",new At(e,3)),N.setAttribute("color",new At(i,3)),N.computeVertexNormals();const W=new Gt(N,new of({vertexColors:!0,side:$t,flatShading:!0}));return n?W.position.y=-.007:(W.position.y=-.168,W.position.x=-.015,W.rotation.z=-.022),t.add(W),t}const x3=Object.freeze(Object.defineProperty({__proto__:null,build:p3},Symbol.toStringTag,{value:"Module"}));function m3(n=!1){const t=new Qt,e=[],i=[];let s=199909;const o=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,{sin:r,cos:h,PI:m,abs:M,sqrt:S}=Math,w=(b,D)=>new Tt(b).multiplyScalar(D),R=n?14141869:8883076,E=n?13154201:7764596,L=n?14931900:10855578,O=n?9602934:4738893,P=n?5658464:3555141,I=n?4683890:3758421,G=2304041,Y=1186336,$=n?15317352:12032613,ot=n?8997161:5456698;let K,X,Q,V;function U(b=0,D=0,H=0,k=1){K=b,X=D,Q=H,V=k}function j(b,D,H,k){const q=b.isColor?b:new Tt(b);for(const[et,st,rt]of[D,H,k])e.push(K+et*V+rt*Q,st,X+rt*V-et*Q),i.push(q.r,q.g,q.b)}function it(b,D,H,k,q){j(b,D,H,k),j(b,k,q,D)}function tt(b,D,H,k,q,et){it(b,[D-q/2,H,k],[D+q/2,H,k],[D+q/2,H+et,k],[D-q/2,H+et,k])}function J(b,D,H,k,q,et,st){const rt=et/2/Math.hypot(k-D,q-H),nt=(H-q)*rt,Z=(k-D)*rt;it(b,[D+nt,H+Z,st],[D-nt,H-Z,st],[k-nt,q-Z,st],[k+nt,q+Z,st])}function B(b,D,H,k=0){for(let q=1;q<D.length;q++)it(k?w(b,1+k*(o()-.5)):b,D[q-1],D[q],H[q],H[q-1])}function F(b,D,H,k,q,et,st,rt=0,nt=!1){function Z(ft,ut){const bt=q/2-ft,vt=st/2-ft;return[[D-bt,ut,k+vt],[D+bt,ut,k+vt],[D+bt,ut,k-vt],[D-bt,ut,k-vt],[D-bt,ut,k+vt]]}const at=Z(rt,H+et),lt=Z(0,H);if(nt)B(b,lt,at),it(w(b,.64),...lt.reverse());else for(const ft of[0,1,3])it(b,lt[ft],lt[ft+1],at[ft+1],at[ft]);it(b,...at)}function N(b,D,H,k,q=k,et=0,st=12){const rt=[];for(let nt=0;nt<=st;nt++){const Z=m*nt/st,at=h(Z);rt.push([b+k*at,D+q*r(Z)*(1-et*M(at)),H])}return rt}function W(b,D,H,k,q,et,st,rt=0,nt=0,Z=12){const at=N(D,H,k,q,et,rt,Z),lt=N(D,H,k,q+st,et+st,rt,Z);B(b,at,lt,nt?.34:0),nt&&(B(w(b,.56),at,N(D,H,k-nt,q,et,rt,Z)),B(w(b,.84),lt,N(D,H,k-nt,q+st,et+st,rt,Z)))}function z(b,D,H,k,q,et,st=0,rt=12){const nt=N(D,H,k,q,et,st,rt);for(let Z=1;Z<nt.length;Z++)j(b,[D,H,k],nt[Z-1],nt[Z])}function T(b,D,H,k,q,et=0,st=16){const rt=Z=>Array.from({length:st+1},(at,lt)=>{const ft=2*m*lt/st;return[D+Z*r(ft),H+Z*h(ft),k]}),nt=rt(q);if(et)B(b,nt,rt(q-et));else for(let Z=1;Z<=st;Z++)j(b,[D,H,k],nt[Z],nt[Z-1])}function A(b,D,H,k,q=.012){if(!n)for(let et=0;et<k;et++){const st=(o()-.5)*(b-.5),rt=D+H*o(),nt=.045+o()*.22,Z=w(R,.54+o()*.39),at=q+et*35e-5;it(Z,[st-nt,rt,at],[st-nt*o(),rt-nt*o(),at],[st+nt,rt+nt*(o()-.5),at],[st+nt*(o()-.5),rt+nt*o(),at]),j(Z,[st-nt*.3,rt,at],[st+nt*.33,rt,at],[st,rt-nt*(1+o()*6),at])}}function C(b,D=!1){tt(O,0,-.08,.027,b,1.06);for(let H=0;H<12;H++){const k=b*(H/12-.5),q=k+b/12;n||it(w(E,.72+o()*.25),[k,.94,.023],[q,.94,.023],[q,1+o()*.83,.023],[k,1+o()*.57,.023]);for(let et=0;et<3;et++){const st=.05+et*.31;o()<.48&&tt(w(O,.8+o()*.52),k+b/24,st,.032,b/12-.018,.29)}}D||F(E,0,.87,.05,b,.15,.16,.035),A(b,1.2,5.05,17)}function v(b){tt(Y,b,1.82,.04,2*.77,4.34-1.82),z(Y,b,4.34,.04,.77,1.46,.42),W(E,b,4.34,.19,.77,1.46,.18,.42,.16,10),W(L,b,4.34,.215,.77+.17,1.63,.06,.42,0,10);for(const q of[-1,1]){F(E,b+q*.86,1.82,.102,.18,4.34-1.82,.17);const et=b+q*.354,st=n?5466235:2505799;tt(st,et,1.82,.06,.635,4.34-1.82),z(st,et,4.34,.06,.317,.67,.4,8),W(L,et,4.34,.129,.317,.67,.066,.4,0,8);for(let rt=0;rt<5;rt++){const nt=1.82+rt*.5;if(!n&&o()<.38)it(Y,[et-.31,nt,.078],[et+.31,nt,.078],[et+.31,nt+o()*.5,.078],[et-.31*o(),nt+o()*.5,.078]);else{const Z=n?[11762505,9323585,7901594][rt%3]:4346976;it(Z,[et-.14,nt+.25,.075],[et,nt+.03,.075],[et+.14,nt+.25,.075],[et,nt+.47,.075])}tt(G,et,nt,.083,.66,.03)}}F(E,b,1.82,.102,.081,4.34-1.82,.1),T(L,b,4.34+.82,.124,.24,.066,12),T(n?11624517:3493462,b,4.34+.82,.08,.181,0,12),F(L,b,1.68,.104,2,.18,.36,.04),tt(O,b,1.57,.04,1.91,.105)}function x(b){if(F(O,b,-.1,.37,.88,1.01,.85),F(E,b,.91,.37,.88,.28,.85,.101),F(E,b,1.19,.37,.668,2.02,.642),!n&&b===1.5){F(E,b,3.21,.22,.56,.21,.51,.077),F(O,b-.14,3.42,.13,.23,.25,.32,.052);return}F(L,b,3.21,.37,.73,.3,.7,.117),F(E,b,3.51,.27,.5,1.98,.56),F(L,b,5.49,.27,.56,.43,.64,.17);for(let D=0;D<5;D++)tt(w(E,.67+o()*.49),b,1.21+D*.4,.695,.64,.38)}U(),F(R,0,-.14,-.7,7.56,6.69,9.4,0,!0),F(O,0,6.27,-.7,7.83,.28,9.63,0,!0),F(E,0,6.41,-.7,8.05,.14,9.87,0,!0);for(const b of[-1,1]){U(b*3.78,-.7,b,0),C(9.4);for(const D of[-3,0,3])v(D);for(const D of[-4.4,-1.5,1.5,4.4])x(D);for(let D=-6;D<=6;D++)F(O,D*.709,6.06,.135,.163,.26,.24);if(U(0,b>0?4:-5.4,0,b),j(R,[-3.78,6.55,0],[3.78,6.55,0],[0,9.85,0]),C(7.56),b>0)for(const D of[-1,1])v(D*2.76);else{T(O,0,7.76,.18,1.16),T(L,0,7.76,.19,1.14,.15),T(Y,0,7.76,.199,.94);for(let D=0;D<8;D++){const H=D*m/4;T(L,.61*r(H),7.76+.61*h(H),.22,.245,.058,10)}T(L,0,7.76,.23,.355,.062,12)}}function p(b){U();const D=(q,et,st=0)=>[b*q,9.95-q*.858+st,et],H=-5.75,k=4.35;it(G,D(0,H,-.13),D(4.19,H,-.13),D(4.19,k,-.13),D(0,k,-.13));for(const q of[H,k])it(P,D(0,q),D(4.19,q),D(4.19,q,-.16),D(0,q,-.16));it(G,D(4.19,H),D(4.19,k),D(4.19,k,-.16),D(4.19,H,-.16));for(let q=0;q<12;q++){const et=q*.35;for(let st=0;st<8;st++){const rt=H+st*(k-H)/8,nt=H+(st+1)*(k-H)/8,Z=Math.hypot((q-6)*.53,st-(b>0?2:5));if(!n&&(Z<1.4+o()*1.2||o()<.044))continue;const at=w(P,.77+o()*.43);it(at,D(et,rt),D(et,nt),D(et+.36,nt,.049),D(et+.36,rt,.049))}}if(!n)for(let q=0;q<12;q++){const et=H+q*(k-H)/12;it(5785659,D(0,et,-.055),D(4.17,et,-.055),D(4.17,et+.13,-.055),D(0,et+.13,-.055))}}p(1),p(-1),F(P,0,9.86,-.7,.25,.16,10.2,.055,!0);const a=(b,D)=>Array.from({length:6},(H,k)=>[b*h(k*m/5),D,-5.35-b*r(k*m/5)]);B(E,a(2.51,-.1),a(2.51,4.52),.22),B(O,a(2.62,-.1),a(2.62,1)),B(L,a(2.62,1),a(2.51,1.18)),B(O,a(2.51,4.36),a(2.72,4.52)),B(P,a(2.72,4.52),a(.05,5.94),.4);for(let b=0;b<5;b++){const D=(b+.5)*m/5;U(2.39*h(D),-5.35-2.39*r(D),h(D),-r(D)),tt(Y,0,2,0,.54,1.56),z(Y,0,3.56,0,.27,.27,0,8),W(L,0,3.56,.08,.27,.27,.11,0,0,8);for(const H of[-1,1])tt(L,H*.325,2,.03,.11,1.56);F(L,0,1.94,.02,.93,.11,.23)}U();const l=5.08;function c(b,D,H,k,q=0){F(b,0,D,l,H,k,H,q,!0)}c(R,-.18,3.68,11.94),c(O,8.12,3.82,.095),c(L,8.21,3.97,.19,.065),c(E,11.53,4,.24,.082),c(O,11.42,3.8,.11);for(const b of[-1,1])for(const D of[-1,1])F(E,b*1.37,11.74,l+D*1.37,.94,2.88,.94,0,!0),F(L,b*1.37,13.33,l+D*1.37,1.06,.15,1.06,0,!0);function d(){T(O,0,9.92,.038,1.32,0,32),T(L,0,9.92,.051,1.28,.103,32),T(n?3229270:2371895,0,9.92,.06,1.17,0,32),T($,0,9.92,.071,.825,.023,24);for(let D=0;D<12;D++){const H=m*D/6,k=r(H),q=h(H);J($,k*.898,9.92+q*.898,k*1.085,9.92+q*1.085,D%3?.05:.107,.081)}for(const[D,H]of[[-.936,.69],[1.885,.97]]){const k=r(D),q=h(D);it(L,[-k*.17,9.92-q*.17,.097],[q*.073+k*.4,9.92-k*.073+q*.4,.097],[k*H,9.92+q*H,.097],[-q*.073+k*.4,9.92+k*.073+q*.4,.097])}T($,0,9.92,.11,.103,0,10)}for(const[b,D]of[[0,1],[1,0],[-1,0],[0,-1]]){U(1.84*b,l+1.84*D,b,D),D>=0&&C(3.68,D===1);for(const q of[-1,1]){for(let et=0;et<11;et++){const st=et%2?.26:.45;tt(w(E,.8+o()*.35),q*(1.84-st/2),.1+et*.731,.037,st,.71)}F(E,q*1.68,-.08,.02,.32,8.2,.13)}A(3.68,6,5.35,12),D>=0&&d();const H=N(0,13.45,0,.9,.9),k=N(0,13.45,-.94,.9,.9);for(let q=0;q<12;q++){const et=H[q],st=H[q+1];it(R,et,[et[0],14.65,0],[st[0],14.65,0],st)}B(O,H,k),W(L,0,13.45,.132,.9,.9,.206,0,.144);for(const q of[-1,1])F(L,q*1.03,11.77,.06,.166,1.56,.135),F(L,q*1.03,11.77,.07,.32,.214,.212)}U(),c(E,14.58,3.96,.17),c(G,14.75,4.18,.13);const f=(b,D,H=12)=>Array.from({length:H+1},(k,q)=>[b*r(2*m*q/H),D,l+b*h(2*m*q/H)]);function u(b,D,H){let k;for(const[q,et]of D){const st=f(q,et,H);k&&B(b,k,st,.19),k=st}}U(0,.95),F(ot,0,13.82,l,2.91,.24,.35,0,!0),u(n?11832143:9007949,[[.68,12.52],[.7,12.61],[.53,12.83],[.405,13.46],[.36,13.54],[.105,13.64],[.105,13.89]],12),u(G,[[.05,12.65],[.14,12.4],[.05,12.27]],8),U();const g=(b,D,H)=>Array.from({length:9},(k,q)=>{const et=m*q/4,st=q%2?b*H:b;return[st*r(et),D,l+st*h(et)]}),_=[[2.18,14.87,1.414],[1.71,15.34,1.35],[1.55,15.75,1.055],[1.44,16.05,1],[.12,20.47,1]];for(let b=1;b<_.length;b++){const D=g(..._[b-1]),H=g(..._[b]);B(I,D,H,.39);for(let k=0;k<8;k++){const q=([et,st,rt])=>[et*1.014+.035*h(k*m/4),st,(rt-l)*1.014+l-.035*r(k*m/4)];it(5731948,D[k],q(D[k]),q(H[k]),H[k])}}u($,[[.09,20.4],[.185,20.55],[.148,20.72],[.042,20.8]],8),F(G,0,20.7,l,.077,1.3,.077,0,!0),F(G,0,21.51,l,.86,.066,.072,0,!0);for(const b of[-1,1])F(G,b*.391,21.45,l,.036,.19,.08);T(G,0,21.545,l,.222,.031),U(0,6.92);for(let b=0;b<3;b++)F(w(E,.81+b*.087),0,.155*b-.02,.485-.137*b,3.35-b*.21,.178,.99-.27*b,.023);tt(Y,0,.46,.051,2.05,2.1),z(Y,0,2.56,.051,1.025,1.025);for(let b=0;b<14;b++){const D=(b-6.5)*.138;tt(w(ot,.7+o()*.54),D,.478,.063,.129,2.03+S(.94-D*D))}for(const b of[-1,1]){for(let D=0;D<5;D++)F(w(E,.82+o()*.36),b*1.225,.45+D*.419,.157,.41,.406,.322,.012);F(L,b*1.22,.45,.19,.594,.315,.41,.037),F(L,b*1.22,2.415,.163,.562,.164,.387),F(L,b*1.066,.78,.325,.082,1.63,.08);for(const D of[1,2.23]){tt(G,b*.655,D,.081,.66,.078);for(const H of[-1,1])J(G,b*.55,D+.038,b*.32,D+.038+H*.116,.034,.084);for(let H=0;H<3;H++)T(9597273,b*(.46+H*.196),D+.04,.091,.021,0,6)}T(G,b*.15,1.54,.09,.096),T($,b*.15,1.474,.115,.082,.021,12)}W(E,0,2.56,.3,1.02,1.02,.408,0,.253,18),W(L,0,2.56,.365,1.023,1.023,.081,0,.085,18),W(L,0,2.56,.345,1.38,1.38,.084,0,.335,18),F(L,0,3.587,.3,.225,.487,.238,-.043),tt(G,0,.46,.072,.033,3.05),T(O,0,5.96,.073,.963,0,24),T(L,0,5.96,.086,.915,.124,24),T(Y,0,5.96,.097,.751,0,24);for(let b=0;b<6;b++){const D=.482*r(b*m/3),H=5.96+.482*h(b*m/3);T(n?11956811:3426900,D,H,.106,.19,0,10),T(E,D,H,.119,.24,.054,10)}if(T(L,0,5.96,.139,.261,.065,12),!n)for(const b of[-1,1]){U(0,6.92);for(let D=0;D<10;D++){const H=b*(.1+o()*.83),k=.5+o()*.35;j(3748656,[H,.474,.066],[H+.035*b,.474,.066],[H,k,.066])}U(1.84*b,l,b,0);for(let D=0;D<7;D++){const H=1.46+D*.24,k=b*.39+r(D*1.5)*.2,q=.14+.48*r(D*.51);it(w(O,.93+o()*.32),[k-q,H,.034],[k+q,H,.034],[k+q*.8,H+.24,.034],[k-q*1.1,H+.24,.034]);for(let et=-1;et<=1;et++)tt(w(E,.52+o()*.31),k+et*.602*q,H+.012,.041,.56*q,.216)}U(3.78*b,-.7,b,0);for(let D=0;D<12;D++){const H=1.5+(o()-.5)*2.68,k=.45+o()*.5,q=.07+o()*.18,et=[[H-q,-.03,k],[H,-.03,k-q],[H+q,-.03,k],[H+q*.7,-.03,k+q],[H-q,-.03,k]],st=[H+.33*q,q*1.37,k];for(let rt=0;rt<4;rt++)j(w(E,.52+o()*.56),et[rt],et[rt+1],st)}}const y=new Xt;return y.setAttribute("position",new At(e,3)),y.setAttribute("color",new At(i,3)),y.computeVertexNormals(),t.add(new Gt(y,new se({vertexColors:!0,side:$t}))),t}const g3=Object.freeze(Object.defineProperty({__proto__:null,build:m3},Symbol.toStringTag,{value:"Module"}));function _3(n=!1){const t=new Qt,e=[],i=[];let s=99431,o=0;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,h=(c,d)=>new Tt(n?c:d),m=(c,d)=>c.clone().multiplyScalar(d),M=h(14466706,9343108),S=h(16769709,11381145),w=h(6792088,5601395),R=h(2384223,3362637),E=h(2107438,1647653),L=h(3429475,2571074),O=h(14722643,9924689),P=h(16766587,11834726),I=h(10102822,7421495),G=h(6297370,4533804),Y=h(16775098,11903861),$=h(7884849,7948079),ot=h(5400170,4543060),K=h(9467750,5725014),X=h(11636854,6646104);function Q([c,d,f],u){o===1?e.push(f,d,-c):o===-1?e.push(-f,d,c):o===2?e.push(-c,d,-f):e.push(c,d,f),i.push(u.r,u.g,u.b)}function V(c,...d){for(let f=1;f<d.length-1;f++)Q(d[0],c),Q(d[f],c),Q(d[f+1],c)}function U(c,d,f,u,g,_){V(c,[d-g/2,f-_/2,u],[d+g/2,f-_/2,u],[d+g/2,f+_/2,u],[d-g/2,f+_/2,u])}function j(c,d,f,u,g,_,y){const b=d-g/2,D=d+g/2,H=f-_/2,k=f+_/2,q=u-y/2,et=u+y/2;U(c,d,f,et,g,_),V(c,[b,H,q],[b,k,q],[D,k,q],[D,H,q]),V(m(c,.87),[b,H,q],[b,H,et],[b,k,et],[b,k,q]),V(m(c,.93),[D,H,et],[D,H,q],[D,k,q],[D,k,et]),V(c,[b,k,et],[D,k,et],[D,k,q],[b,k,q]),V(m(c,.55),[b,H,q],[D,H,q],[D,H,et],[b,H,et])}function it(c,d,f,u,g,_,y){const b=y*.5/Math.hypot(g-f,_-u),D=(_-u)*b,H=(f-g)*b;V(c,[f+D,u+H,d],[g+D,_+H,d],[g-D,_-H,d],[f-D,u-H,d])}function tt(c,d,f,u){const g=new ht(...d),_=new ht(...f),y=_.clone().sub(g).normalize(),D=new ht(Math.abs(y.y)>.9?1:0,Math.abs(y.y)>.9?0:1,0).cross(y).normalize().multiplyScalar(u/2),H=y.clone().cross(D),k=[g,_].map(st=>[-1,1].flatMap(rt=>[-1,1].map(nt=>st.clone().addScaledVector(D,rt).addScaledVector(H,nt).toArray()))),[q,et]=k;for(const[st,rt]of[[0,1],[1,3],[3,2],[2,0]])V(c,q[st],q[rt],et[rt],et[st]);V(c,q[0],q[2],q[3],q[1]),V(c,et[0],et[1],et[3],et[2])}function J(c,d,f,u,g,_=0,y=20){const b=(D,H)=>[d+H*Math.cos(D*2*Math.PI/y),f+H*Math.sin(D*2*Math.PI/y),u];for(let D=0;D<y;D++)_?V(c,b(D,g),b(D+1,g),b(D+1,_),b(D,_)):V(c,[d,f,u],b(D,g),b(D+1,g))}function B(c,d,f,u,g){const _=y=>{const b=y*Math.PI/5,D=y%2?g*.432:g;return[d-Math.sin(b)*D,f+Math.cos(b)*D,u]};for(let y=0;y<10;y++)V(y%2?c:m(c,.68),[d,f,u+.055],_(y),_(y+1))}function F(c,d,f,u,g,_,y){if(!n)for(let b=0;b<_;b++){const D=c+u*(r()-.5),H=(.025+r()**2*.21)*u/4,k=d-g*(.05+r()**2*.95),q=D+H*r(),et=f+.003*r();V(m(y,.84+r()*.37),[D,d,et],[q,k,et],[D+H*.92,k+(d-k)*.21,et],[D+H,d,et])}}function N(c,d,f,u){if(n)return;let g=c,_=d;for(let y=0;y<8;y++){const b=g+(r()-.45)*u*.32,D=_-u*r()*.23;it(K,f,g,_,b,D,.023-y*.002),y===3&&it(K,f,b,D,b+.23,D-.11,.012),g=b,_=D}}const W=[-1,1];j(M,0,3.29,-.07,13.32,6.72,11.14),j(K,0,.33,-.07,13.5,.88,11.3),j(R,0,6.46,-.15,13.64,.23,11.5),j(w,0,6.61,-.15,13.78,.14,11.56);const z=c=>6.68+1.25*(1-(c/6.8)**2);for(let c=0;c<14;c++){const d=6.8*(c/7-1),f=6.8*((c+1)/7-1),u=z(d),g=z(f);V(K,[d,u,-5.81],[f,g,-5.81],[f,6.66,-5.81],[d,6.66,-5.81]);for(let _=0;_<5;_++){const y=-5.91+_*2.2,b=!n&&(c===4&&_===3||c===9&&_===1||c===10&&_===1);V(b?E:m(ot,.83+r()*.26),[d,u,y+2.2],[f,g,y+2.2],[f,g,y],[d,u,y]),b&&V(ot,[d,u,y+2.2],[f,g-.22,y+1.6],[f,g+.23,y+1.3],[d,u,y])}tt(w,[d,u+.04,-5.94],[f,g+.04,-5.94],.1),c%2===0&&j(R,d,u+.016,-.45,.045,.048,10.96)}function T(c,d){j(K,c,1.28,d+.05,1.98,2.62,.14),U(E,c,1.22,d+.13,1.8,2.44);for(const f of W)U(m(R,1.23),c+f*.427,1.2,d+.14,.825,2.32),U(R,c+f*.427,1.22,d+.15,.66,2.1),j($,c+f*.12,1.13,d+.18,.065,.49,.065),F(c+f*.42,2.22,d+.16,.68,1,8,$);j(w,c,2.65,d+.17,2.22,.12,.34),F(c,2.59,d+.02,2.1,1.1,16,X)}for(const c of[-1,1,2]){o=c;const d=c===2?5.64:6.66,f=c===2?12.8:10.4;for(let g=0;g<5;g++){const _=(g-2)*f/4;if(j(m(M,.94),_,3.51,d+.07,.36,5.89,.17),j(w,_,6.14,d+.115,.52,.19,.21),j(K,_,.65,d+.115,.5,1.36,.23),g===4)continue;const y=_+f/8;if(U(m(M,.9),y,5.84,d+.01,f/4-.34,1.01),F(y,5.38,d+.018,f/4,2.7,23,X),F(y,2.04,d+.012,f/4,-.65,16,m(M,.85)),N(y-.3,4.42,d+.023,1.98),c===2||g===1||g===2){j(R,y,5.57,d+.047,1.48,1.05,.1),U(E,y,5.57,d+.102,1.33,.94);for(let b=0;b<6;b++)U(m(w,.71),y,5.21+b*.144,d+.11,1.28,.066);j(S,y,5.01,d+.092,1.68,.09,.18)}}T(-f*.375,d),c===2&&T(4.8,d);const u=f*.25+.34;j($,u,3.27,d+.105,.12,6.3,.135);for(let g=0;g<4;g++)j(R,u,.45+g*1.85,d+.113,.18,.09,.19)}o=0,j(M,0,4.33,5.05,13.62,6.56,.96),j(R,0,1.59,5.44,13.68,3.25,.31),j(K,0,.08,5.88,13.8,.19,1.23),j(m(K,1.23),0,.22,5.72,13.56,.135,1.07);for(const c of W){j(w,c*4.62,7.57,5.05,4.66,.25,1.26),j(S,c*4.58,7.76,5.05,4.84,.14,1.36),F(c*4.5,7.43,5.543,4.21,1.03,42,X),N(c*5.7,7.37,5.551,1.39);for(const y of[6.47,3.74])j(M,c*y,y>5?3.86:2.46,5.65,.54,y>5?7.16:4.36,.56),j(w,c*y,1.48,5.92,.32,2.41,.13),j(K,c*y,.61,5.74,.68,.68,.52),F(c*y,y>5?7.39:4.64,5.939,.49,2.36,13,X);const d=c*4.44;j(R,d,5.67,5.645,3.5,1.88,.25),U(E,d,5.67,5.781,3.28,1.67);for(let y=0;y<6;y++){const b=d+(y-2.5)*.536,D=n?h(15711348,0):m(L,.65+r()*.78);n||r()>.38?U(D,b,5.67,5.79,.48,1.56):(V(L,[b-.24,6.45,5.79],[b-.24,5.78,5.79],[b+.24,6.45,5.79]),V(L,[b-.24,4.89,5.79],[b+.24,4.89,5.79],[b+.24,5.28,5.79])),j(w,b-.264,5.67,5.8,.049,1.64,.07)}j(w,d,6.07,5.823,3.3,.055,.07),j(w,d,4.76,5.76,3.68,.13,.38);for(let y=0;y<3;y++)j(y===0?R:w,d+c*y*.1,6.63+.16*y,5.71,3.79+.2*y,.087,.5-y*.1);F(d,4.69,5.552,3.6,.54,31,X),j(E,2.32*c,1.76,5.65,2.27,2.99,.18);for(const y of W){const b=c*2.32+y*.535;j(I,b,1.58,5.753,1.03,2.55,.115),U(G,b,.81,5.82,.79,.74),U(m(I,.86),b,.81,5.83,.69,.65),U(O,b,2.025,5.824,.795,1.345),U(E,b,2.025,5.83,.73,1.28),n||b<2.5?U(L,b,2.025,5.84,.675,1.22):V(L,[b-.34,2.64,5.84],[b-.34,1.46,5.84],[b+.34,2.64,5.84]);for(let D=-1;D<=1;D++)U(O,b+D*.165,2.025,5.855,.022,1.28);j(P,b-y*.39,1.43,5.918,.046,.59,.065);for(const D of W)j(O,b-y*.39,1.43+D*.28,5.873,.071,.064,.14);F(b,1.24,5.858,.89,.78,25,G),U(O,b,.384,5.842,.94,.1)}U(w,2.32*c,3,5.754,2.15,.21);for(let y=0;y<5;y++)U(n?Y:L,2.32*c+(y-2)*.41,3,5.76,.36,.14);const f=c*5.09;j(E,f,1.8,5.68,1.77,2.42,.29),U(O,f,1.8,5.834,1.64,2.29),U(K,f,1.8,5.843,1.55,2.19);const u=n?S:m(M,.83),g=2.84,_=n?.76:c>0?1.91:1.26;if(V(u,[f-.725,_,5.85],[f+.73,_-.08,5.85],[f+.73,g,5.85],[f-.725,g,5.85]),J(c>0?w:I,f+c*.17,2.21,5.861,.392),n||c<0){V(R,[f-.72,_,5.873],[f+.6,_,5.873],[f-.3,2.33,5.873]),V(E,[f-.48,_,5.88],[f+.73,_,5.88],[f+.38,1.98,5.88]);for(let y=0;y<4;y++)U(y===0?I:S,f,_+.43-y*.085,5.893,.43+r()*.6,y?.024:.1)}if(!n){for(let y=0;y<11;y++){const b=f-.72+y*.13;V(K,[b,_-.1,5.9],[b+.19,_-.1,5.9],[b+.16,_+r()*.47,5.9])}N(f,2.87,5.913,1.69)}j(w,f,2.98,5.8,1.89,.105,.34),j(R,c*1.81,6.34,5.38,1.27,4.98,.91),j(w,c*1.7,6.65,5.47,1.02,5.24,.95),j(S,c*1.45,6.82,5.55,.89,5.77,.92);for(let y=0;y<4;y++){const b=5.43-y*.43;j(y%2===0?R:O,c*(1.19+y*.283),4.09+b/2,6.026-y*.062,.126,b,.15)}}j(w,0,7.08,5.58,2.49,6,.96),j(S,0,10.07,5.58,2.59,.17,1.04),j(w,0,1.75,5.88,1.75,2.93,.85),U(E,0,2.03,6.32,1.55,1.61),U(L,0,2.07,6.33,1.41,1.39);for(let c=-2;c<=2;c++)j(O,c*.245,2.07,6.35,.032,1.4,.042);for(let c=0;c<(n?2:15);c++)U(m(R,.89+r()*.35),0,2.77-c*.089,6.383,1.51,.078);j(K,0,1.25,6.15,1.98,.13,.79),j(O,0,1.377,6.396,.45,.132,.05),U(E,0,1.36,6.431,.36,.047),J(O,0,2.086,6.396,.17),J(R,0,2.086,6.407,.141);for(let c=-2;c<=2;c++)U(E,0,2.086+c*.042,6.412,.235-c*c*.019,.02);if(n)j(I,-.33,1.329,6.449,.22,.025,.148),j(S,-.33,1.345,6.449,.22,.008,.148);else{F(0,2.775,6.39,1.43,1.25,44,m(R,.65));for(const c of W)F(2.24*c,.31,5.864,2.16,-.23,47,K)}for(let c=-5;c<=5;c++)j(R,c*.144,.756,6.32,.058,.84,.06);J(O,0,.806,6.37,.306,.269),B(P,0,.806,6.382,.234);const A=n?4.92:1.34,C=-4.92,v=A-C,x=(C+A)/2;j(E,x,3.39,6.914,v,.21,2.88),j(ot,x,4.047,6.917,v,.126,2.87),j(R,x,3.765,8.291,v,.77,.238),U(n?S:M,x,3.782,8.419,v-.2,.525);for(let c=-1;c<=1;c++)U(K,x,3.782+c*.169,8.43,v-.16,.015);for(const c of W)if(j(O,x,3.765+c*.377,8.36,v+.09,.086,.262),j(w,x,3.765+c*.477,8.226,v+.14,.124,.479),!(!n&&c>0)){j(w,c*4.88,3.765,6.94,.15,.915,2.88);for(let d=-1;d<=1;d++)j(d===0?S:O,c*4.95,3.765+d*.271,6.94,.08,d===0?.43:.053,2.89)}F(x,4.09,8.444,v-.24,.51,50,m(X,1.13));const p={S:[8,6,3,5,2,0],O:[0,6,8,2,0],M:[0,6,4,8,2],E:[8,6,0,2,0,3,5],R:[0,6,8,5,3,4,2],1:[3,7,1],9:[0,2,8,6,3,5]};[..."SOMMER 1999"].forEach((c,d)=>{if(!p[c]||!n&&![0,2,5,7].includes(d))return;const f=(d-5)*.413,u=p[c].map(g=>[f+(g%3-1)*.105,3.78+(Math.floor(g/3)-1)*.172]);for(let g=1;g<u.length;g++)it(n?G:K,8.453,...u[g-1],...u[g],.047)});for(let c=C+.22;c<A;c+=.432){for(const d of[3.28,4.233])J(n||r()>.44?Y:E,c,d,8.478,.045,0,7);if(n||r()>.26){const d=[c-.067,3.273,7.91],f=[c,3.273,7.842],u=[c+.067,3.273,7.91],g=[c,3.273,7.98],_=[c,3.18,7.91];V(Y,f,d,_),V(Y,u,f,_),V(Y,g,u,_),V(Y,d,g,_)}}for(let c=0;c<6;c++)j(R,x,3.28,6.02+c*.35,v,.056,.059);for(const c of W)for(const d of[2.45,4.55])tt($,[c*d,4.73,5.74],[c*d,n||c<0?4.09:3.71,n||c<0?8.19:7.24],.056);if(!n){for(let c=0;c<5;c++){const d=1.39+c*.86,f=3.41-r()*.67,u=7.32+r();tt($,[d,3.42,5.55],[d,f,u],.088),c<3&&V(m(ot,.83+r()*.25),[d,3.56,5.56],[d,f+.03,u],[d+.85,f-.13,u-.43],[d+.85,3.56,5.56])}tt(R,[1.34,4.18,8.28],[3.19,3.2,8.07],.137),tt($,[1.34,3.35,8.27],[2.7,2.69,8.19],.066),V(X,[1.335,4.08,8.36],[1.335,3.44,8.36],[2.18,3.09,8.23],[2.67,3.46,8.17]),tt($,[1.41,3.31,7.89],[1.76,2.28,7.67],.024),tt($,[1.76,2.28,7.67],[2.12,2.11,7.64],.024),tt($,[2.12,2.11,7.64],[2.37,2.85,7.72],.024)}for(const c of[5.14,7.88,9.69])j($,0,c,6.39,1.36,.116,.98);j(G,0,7.474,7.011,1.846,5.962,.509),j(I,0,7.474,7.258,1.746,5.87,.129);for(const c of W){j(O,c*.854,7.46,7.34,.066,5.89,.084),j(P,c*.735,7.34,7.347,.021,5.53,.057),j(O,0,7.474+c*2.943,7.078,1.9,.063,.648);for(let d=0;d<17;d++)J(n||r()>.46?Y:E,c*.793,4.73+d*.329,7.39,.031,0,6)}F(0,10.374,7.33,1.59,1.8,36,G),F(0,7.087,7.331,1.53,2.46,25,G);const a=[[[-1,1,-1,-1],[-1,-.21,1,1],[-.3,.19,1,-1]],[[0,1,0,-1],[-.5,1,.5,1],[-.5,-1,.5,-1]],[[-1,-1,-1,1],[-1,1,1,-1],[1,-1,1,1]],[[-1,-.6,-1,.6],[-1,.6,-.58,1],[-.58,1,.58,1],[.58,1,1,.6],[1,.6,1,-.6],[1,-.6,.58,-1],[.58,-1,-.58,-1],[-.58,-1,-1,-.6]]];for(let c=0;c<4;c++){const d=8.114-c*.945;for(const[f,u,g,_]of a[c])it(G,7.352,f*.322+.037,d+u*.359-.052,g*.322+.037,d+_*.359-.052,.131),it(n?Y:S,7.36,f*.322,d+u*.359,g*.322,d+_*.359,.098)}J(R,0,9.894,7.413,1.023,0,32),J(O,0,9.894,7.428,1.047,.938,32),J(P,0,9.894,7.434,.845,.815,32),B(n?Y:P,0,9.894,7.454,.764);const l=new Xt;return l.setAttribute("position",new At(e,3)),l.setAttribute("color",new At(i,3)),l.computeVertexNormals(),t.add(new Gt(l,new se({vertexColors:!0,side:$t}))),t}const v3=Object.freeze(Object.defineProperty({__proto__:null,build:_3},Symbol.toStringTag,{value:"Module"}));function b3(n=!1){const t=new Qt,e=[],i=[],s=(v,x,p)=>new ht(v,x,p),{sin:o,cos:r,PI:h,pow:m,abs:M,exp:S}=Math;let w=2799;const R=()=>(w=Math.imul(1664525,w)+1013904223>>>0)/4294967296,E=(v,x)=>n?v:x,L=(v,x)=>new Tt(v).multiplyScalar(x);function O(v,x,p,a){const{r:l,g:c,b:d}=a.isColor?a:new Tt(a);for(const f of[v,x,p])e.push(f.x,f.y,f.z),i.push(l,c,d)}function P(v,x,p,a,l){O(v,x,p,l),O(p,a,v,l)}function I(v,x,p,a=5,l=!1){let c,d;v.forEach((f,u)=>{const g=(v[u+1]||f).clone().sub(v[u-1]||f).normalize(),_=d||(M(g.y)>.9?s(1,0,0):s(0,1,0)),y=g.clone().cross(_).normalize();d=y.clone().cross(g);const b=Array.from({length:a},(D,H)=>{const k=H*h*2/a;return f.clone().addScaledVector(d,x*r(k)).addScaledVector(y,x*o(k))});for(let D=0;D<a;D++){const H=(D+1)%a;c&&P(c[D],c[H],b[H],b[D],p),l&&(!u||u===v.length-1)&&O(f,b[D],b[H],p)}c=b})}function G(v,x,p,a,l,c,d,f){const u=Array.from({length:8},(g,_)=>v(x+(_&1?l:-l)/2,p+(_&2?c:-c)/2,a+(_&4?d:-d)/2));for(const[g,_,y,b,D]of[[0,1,3,2,.86],[4,5,7,6,1],[0,4,6,2,.75],[1,5,7,3,.85],[0,1,5,4,.52],[2,3,7,6,1.09]])P(u[g],u[_],u[y],u[b],L(f,D))}const Y=(v,x)=>Array.from({length:v+1},(p,a)=>x(2*h*a/v,a)),$=E(9793873,6774610),ot=E(5262919,7554355),K=E(11774601,5459264);function X(v,x){return s(v*3.4+x*E(.01,v<0?.053:-.077),x,x*E(.004,.028)*v)}const Q=X(-1,E(2.34,2.28)),V=X(1,E(2.29,2.14));function U(v){const x=Q.clone().lerp(V,v);return x.y-=4*v*(1-v)*E(.38,.58),x.z+=.079,x}I(Array.from({length:35},(v,x)=>U(x/34)),E(.009,.008),K);for(const v of[-1,1]){const x=(v<0?Q:V).y,p=Y(10,()=>.73+.42*R());let a;for(const[c,d,f]of[[-.06,.099,.46],[.24,.087,.57],[.46,.085,.82],[1.4,.083,.93],[x+.075,.072,1],[x+.18,.064,1.05]]){const u=c>x+.1,g=Y(10,_=>X(v,c).add(s(d*r(_),u?E(.015*r(_),R()*.125-.06):0,d*o(_))));if(g[10]=g[0],a)for(let _=0;_<10;_++)P(a[_],a[_+1],g[_+1],g[_],L($,p[_]*f)),u&&O(X(v,c),g[_],g[_+1],L($,1.32));a=g}for(let c=0;c<19;c++){const d=R()*6.28,f=.25+R()*1.81,u=(g,_)=>X(v,g).add(s(r(d+_),0,o(d+_)).multiplyScalar(.091-.0078*g));O(u(f,0),u(f,.04+R()*.14),u(f+.09+R()*.32,.08),L($,R()<.65?.49:1.4))}for(const[c,d,f]of[[-.035,.017,ot],[.005,.013,K],[.034,.012,K]])I(Y(10,u=>X(v,x+c+.008*r(u)).add(s(.079*r(u),0,.079*o(u)))),d,f,4);const l=U(v===-1?0:1);I([l,l.clone().add(s(-.075*v,.026,.015)),l.clone().add(s(-.11*v,-.017,.023)),l.clone().add(s(-.104*v,-.19,.049)),l.clone().add(s(-.135*v,-.26,.045))],.012,K,4)}function j(v){const x=U(v),p=.55*(R()-.5),a=(l,c,d)=>x.clone().add(s(l+c*p,c,d));for(const l of[1,-1])G((c,d,f)=>a(c,d,f+l*d*.145),0,.026,.021*l,.021,.116,.017,E(14002290,8942170)),P(a(-.012,.014,.034*l),a(.012,.014,.034*l),a(.012,.027,.035*l),a(-.012,.027,.035*l),ot)}function it(v,x,p,a,l=!1){const c=l?12:30,d=l?[.05,.95]:[.025,.49,.975],f=n?[0,.017,.07,.14,.22,.3,.39,.48,.57,.65,.73,.81,.88,.923,.934,.95,.962,.986,1]:[0,.035,.082,.14,.2,.28,.4,.53,.66,.75,.82,.89,.94,1],u=[];for(let g=0;g<=c;g++){const _=g/c,y=v+(x-v)*_,b=U(y),D=Math.min(...d.map(rt=>M(rt-_))),H=a+_*h*(l?4:10),k=a===1?.23:.77,q=.051+.067*R()+.12*m(.5+.5*r(H*.67),2)+.58*S(-m((_-k)/.218,4))*(.64+.41*R())+.38*S(-m((_-k-.095)/.054,2)),et=p*E(1,q*(l?.49:a===1?1:.79)),st=[];for(const rt of f){const nt=o(h*rt*.8),Z=o(h*(.07+.84*_)),at=o(H+nt*2.1-rt*3.4)+.23*o(H*2.1+rt*4),lt=o(62*D-6.4*rt)*S(-6*rt),ft=E(.12,-.014)*rt*rt+.039*o(H*.46+rt*3)*nt,ut=-et*rt-(.053*M(o(h*D*2.2))+.022*lt)*(1-rt)+E(.046,.012)*rt*rt*at,bt=-.021-E(.39,.047)*nt*Z+(.068*nt+.052*rt)*at*E(1,.42)+.018*lt;st.push(b.clone().add(s(ft,ut,bt)))}u.push(st)}for(let g=0;g<c;g++){const _=u[g],y=u[g+1],b=.91+.08*o(g*h*.34+a);for(let st=1;st<f.length;st++){if(!n&&st>2&&R()<(st>9?.14:.041))continue;const rt=g===0||g===c-1,Z=E(st===14||st===16||l&&(st===3||st===5)?l?7634568:12958116:l?14142395:16182747,st>10?8615513:st<4?9211519:11383200),at=b*(rt?.88:1)*(st===1?.75:1)*E(.96+.04*R(),.64+.39*R());P(_[st-1],_[st],y[st],y[st-1],L(Z,at))}const D=U(v+(x-v)*g/c),H=U(v+(x-v)*(g+1)/c),k=st=>st.clone().add(s(0,.017,.015)),q=st=>st.clone().add(s(.004,-E(.123,.05+.11*R()),.041));P(_[0],y[0],k(H),k(D),E(16379868,10197637));const et=(st,rt)=>q(st).add(s(0,.014*o(rt*.86),.022*o(rt*.86)));if(P(k(D),k(H),et(H,g+1),et(D,g),E(l?11971997:14537920,8946804)),!n)for(let st=0;st<2;st++){const rt=_.at(-1).clone().lerp(y.at(-1),R()*.74),nt=rt.clone().add(s(.006+R()*.029,-.054-.22*R(),.021));O(rt,rt.clone().lerp(y.at(-1),.067+.19*R()),nt,L(9865836,.67+.41*R()))}}d.forEach(g=>j(v+(x-v)*g))}it(.064,.396,1.61,1),it(.54,.823,1.5,3.7),it(.853,.958,.96,2.9,!0);for(const v of[.432,.496,.839,.049])j(v);const tt=E(11815228,7355698);if(n){const v=U(.464),x=(c,d,f=0)=>v.clone().add(s(c-d*.059,d-.06*c,.024*o(32*c-4*d)+f-.12*d*d)),p=[.003,-.037,-.082,-.145,-.265,-.4,-.444],a=[.23,.249,.262,.222,.232,.24,.224];for(const c of[-1,1]){let d;p.forEach((g,_)=>{const y=[];for(let b=0;b<=8;b++){const D=b*a[_]/8,H=[.101,.08,.044,0,0,0,0][_]*m(Math.max(0,1-D/.119),.6);y.push(x(D*c,g-H+.008*o(b)*_/6)),_&&b&&P(d[b-1],d[b],y[b],y[b-1],L(tt,(_===6?.64:.96)+R()*.075))}_||I(y.slice(0,5),.011,8859435,5),d=y});const f=[[.192,-.064,.078],[.274,-.113,.075],[.319,-.21,.068],[.358,-.318,.064],[.366,-.361,.051]];let u;f.forEach(([g,_,y],b)=>{const D=Y(8,H=>x((g+y*r(H))*c,_+y*.48*r(H),.038*o(H)-.022));if(u)for(let H=0;H<8;H++)P(u[H],u[H+1],D[H+1],D[H],L(tt,b===4?.62:.91));if(b===0||b===4)for(let H=0;H<8;H++)O(x(g*c,_,-.022),D[H],D[H+1],b?5317148:tt);u=D})}G(x,0,-.267,.02,.036,.33,.01,9121833);for(let c=0;c<5;c++){const d=-.134-c*.063;I([x(0,d,.025),x(0,d,.033)],.0105,14731675,7,!0)}const l=(c,d,f)=>x(.132+c,d-.311,f+.012);for(let c=0;c<4;c++){const d=(c-2)*.025;P(l(d,.047,0),l(d+.025,.047,0),l(d+.025,-.046,0),l(d,-.046,0),10631732)}G(l,0,.04,.002,.102,.013,.004,8596262);for(let c=0;c<6;c++){const d=c*h/3;I([l(.008*r(d),.008*o(d),.006),l(.018*r(d),.018*o(d),.006)],.005,15259564,4,!0)}I([l(0,0,.006),l(0,0,.011)],.007,15113033,6,!0)}else{const v=U(.432);I([v,v.clone().add(s(.017,-.072,.012)),v.clone().add(s(-.027,-.131,.031)),v.clone().add(s(.01,-.215,.026))],.012,tt,4)}const J=(v,x,p)=>s(-2.77+v*.961-p*.277,x,.28+p*.961+v*.277),B=E(12093525,7299664);function F(v,x,p=1){return J((.33+.106*x)*r(v)*p,.012+x*E(.337,.283)+E(0,.04*o(3*v)*x),(.192+.08*x)*o(v)*p)}const N=24;for(let v=0;v<N;v++){const x=v*2*h/N,p=(v+1)*2*h/N;O(F(x,0),F(p,0),J(0,.013,0),L(B,.29)),I([F(x,0),F(x,1)],.011,B,4);for(let a=0;a<11;a++){if(!n&&a>=8&&v>2&&v<6)continue;const l=(a+v)%2?.038:-.038,c=(d,f,u)=>F(d,(a+f)/11,1+u);P(c(x,0,l),c(x,.94,l),c(p,.94,-l),c(p,0,-l),L(B,.52+.023*a+R()*.35))}}for(const v of[.044,.977])I(Y(N,x=>F(x,v)),.019,B,5);for(const v of[0,h]){const x=Array.from({length:9},(p,a)=>F(v+.45*r(a*h/8),1).add(s(0,.109*o(a*h/8),0)));I(x,.015,B)}const W=(v,x)=>{const p=E(.24,.09)+.049*r(v*2+x)*o(v*4-x)+.034*o(x*4-v);return J(v*.272,Math.max(.023,p-.079*v*v),x*.11+.019)};for(let v=-5;v<5;v++)for(let x=-4;x<4;x++){const p=v/5,a=x/4;P(W(p,a),W(p,a+.25),W(p+.2,a+.25),W(p+.2,a),L(E(14801863,7629136),.71+.19*R()))}const z=(v,x)=>P(v,x,x.clone().setY(.018),v.clone().setY(.018),E(9668215,4799282));for(const v of[-1,1]){for(let x=-5;x<5;x++)z(W(x/5,v),W((x+1)/5,v));for(let x=-4;x<4;x++)z(W(v,x/4),W(v,(x+1)/4))}const T=(v,x,p)=>J(v-.025-.21*x,.067+x+.37*p,p+.098-.37*x);for(const v of[-1,1])G(T,.161*v,.355,0,.043,.71,.041,$);for(const[v,x]of[[.055,.105],[.529,.043],[.628,.143]])G(T,0,v,0,.289,x,.035,$);G(T,0,.648,.019,.146,.041,.003,L($,.3));const A=E(10331035,7369833);for(let v=0;v<36;v++){const x=.107+.0112*v,p=v%2*.012;P(T(-.144,x,p),T(.144,x,p),T(.144,x+.0112,.012-p),T(-.144,x+.0112,.012-p),L(A,v%2?.76:1))}for(const v of[-1,1]){const x=s(3.4*v,0,0);for(let p=0;p<17;p++){const a=x.clone().add(s(.51*(R()-.5),0,.65*(R()-.5))),l=E(8882516,9208156);for(let c=0;c<4;c++){const d=R()*h*2,f=a.clone().add(s(.09*r(d),.063+R()*.22,.13*o(d))),u=s(-o(d),0,r(d)).multiplyScalar(.014);O(a,a.clone().add(u),f,L(l,.54+.6*R()))}}for(let p=0;p<9;p++){const a=p*h*2/9,l=x.clone().add(s(.15*r(a),-.008,.21*o(a))),c=.049+.067*R(),d=Y(5,u=>l.clone().add(s(c*r(u),.009+c*.41*R(),c*o(u)))),f=l.clone().add(s(.017,c*1.12,0));for(let u=0;u<5;u++)O(d[u],d[u+1],f,L(8552050,.5+.44*R()))}}const C=new Xt;return C.setAttribute("position",new At(e,3)),C.setAttribute("color",new At(i,3)),C.computeVertexNormals(),t.add(new Gt(C,new se({vertexColors:!0,side:$t}))),t}const M3=Object.freeze(Object.defineProperty({__proto__:null,build:b3},Symbol.toStringTag,{value:"Module"}));function S3(n=!1){const t=new Qt,e=[],i=[];let s=9399;const o=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,r=(T,A)=>T+(A-T)*o(),{sin:h,cos:m,PI:M}=Math,S=(T,A)=>new Tt(T).multiplyScalar(A),w=T=>T[Math.floor(o()*T.length)],R=(T,A,C)=>[T,A,C];let E=R;function L(T,A,C,v){e.push(...E(...T),...E(...A),...E(...C));const{r:x,g:p,b:a}=new Tt(v);i.push(x,p,a,x,p,a,x,p,a)}function O(T,A,C,v,x){L(T,A,v,x),L(A,C,v,x)}function P(T,A,C){const v=T.length;for(let x=0;x<v;x++){const p=(x+1)%v;O(T[x],A[x],A[p],T[p],S(C,x%2?.89:1))}for(let x=2;x<v;x++)L(T[0],T[x-1],T[x],S(C,.53)),L(A[0],A[x],A[x-1],S(C,1.15))}function I(T,A,C,v,x,p,a,l=1,c=0){const d=v/2,f=p/2,u=[[-d,-f],[d,-f],[d,f-c],[-d,f]];c&&u.splice(3,0,[d-c*r(.55,1.4),f]);const g=(_,y)=>u.map(([b,D])=>[T+y*b,_+r(-.16,.16)*c,C+y*D]);P(g(A-x/2,1),g(A+x/2,l),a)}function G(T,A,C,v,x=4,p=C){const a=new ht().fromArray(A).sub(new ht(...T)).normalize(),l=a.clone().cross(Math.abs(a.y)>.94?new ht(1,0,0):new ht(0,1,0)).normalize(),c=l.clone().cross(a),d=(f,u)=>Array.from({length:x},(g,_)=>{const y=2*M*(_+.5)/x;return new ht(...f).addScaledVector(l,m(y)*u).addScaledVector(c,h(y)*u).toArray()});P(d(T,C),d(A,p),v)}const Y=n?[9851969,11365711,9260094,11297863]:[7428431,6837838,7891040,8742229,6576469],$=n?[11905430,12826270,11050635]:[8749690,7960689,7237739,9999498],ot=n?12563613:9013115,K=n?9469804:5658195,X=n?2505529:3487802,Q=()=>S(n?X:w([X,4799027,3946805,5717555,3027505]),r(.76,1.19)),V=n?15383404:12884826;for(const T of[-1,1]){const A=1.35*T;I(A,.95,0,.265,1.9,.342,K);for(let C=0;C<15;C++){const v=.063+C*.126;for(const x of[-1,1]){const p=C%2,a=!n&&o()<.1,l=(p?.3:.145)-r(0,.006),c=(p?.185:.38)-r(0,n?.006:.016),d=w(a?$:Y);if(I(A+(p?0:.077*x),v,p?.097*x:0,l,.116,c,S(d,r(.83,1.16)*Math.min(1,.52+v*.63)),1,n?.006:r(.006,a?.084:.028)),!n&&(!p||x===1)){const f=A+(p?0:.077*x),u=(p?.097:0)+c*.5+.001;for(let g=0;g<3;g++){const _=f+r(-.46,.27)*l,y=_+r(.012,.19*l),b=v+r(.04,.056),D=w([7431513,9208176,5458496,9602167]);O([_,b,u],[y,b,u],[y-.003,b-r(.009,.03),u+.001],[_+.006,b-r(.01,.091),u+.001],D)}}}}for(const[C,v,x,p,a]of[[.089,.36,.178,.7,.96],[.2,.35,.055,.9,.87],[1.787,.34,.045,.72,1],[1.86,.32,.105,.83,1.26],[1.935,.424,.055,1,1],[2.012,.401,.102,.94,.44],[2.082,.162,.04,.78,1]])I(A,C,0,v,x,v+.06,S(ot,p),a,.014);G([A,2.1,0],[A,2.178,0],.068,S(ot,.88),8,.106),G([A,2.178,0],[A,2.316,0],.106,ot,8,.014),I(2.49*T,.268,0,1.98,.537,.257,K);for(let C=0;C<4;C++){let v=1.49;for(;v<3.499;){let x=v+r(.35,.62);3.5-x<.24&&(x=3.5);const p=!n&&o()<.27;I(T*(v+x)/2,.073+C*.143,r(-.007,.007),x-v-.008,p?.114:.136,r(.294,.326),S(w($),.67+C*.095),.99,n?.012:r(.016,p?.112:.05)),v=x}}for(let C=0;C<5;C++){const v=!n&&C===3&&T<0;I(T*(1.7+C*.4),v?.58:.623,0,.39,v?.056:.111,.364,S(ot,r(.8,1.08)),.955,v?.117:.023)}if(!n)for(let C=0;C<28;C++){const v=T*r(1.56,3.445),x=w([.674,.665,.55,.424,.281,.137]),p=(x>.56?.178:.16)*w([-1,1]);for(let a=0;a<3;a++){const l=w([6973774,6315858,9472361,4672319]),c=r(.004,.021),d=v+r(-.033,.033),f=r(.011,.066);O([d-c,x,p],[d+c,x+.003,p],[d+c*.4,x-f,p*1.023],[d-c,x-f*.56,p*1.029],l)}}}function U(T,A,C,v,x,p,a,l,c){let d;for(let f=0;f<=l;f++){const u=f/l,g=p+a*2*M*u,_=1-.83*u,y=.011-u*.005,b=(H,k)=>[T+(v*_+H*y)*m(g),A+(x*_+H*y)*h(g),C+k],D=[b(-1,.009),b(1,.009),b(1,-.009)];d&&(O(d[0],d[1],D[1],D[0],c),O(d[1],d[2],D[2],D[1],S(c,.78))),d=D}}function j(T,A,C,v){const x=Q(),p=v?.045:.033;I(T,A,C,.05,.032,.05,x,1.17);const a=v?.156:.116,l=[[T-p,A+.054,C],[T,A+.054,C-.026],[T+p,A+.054,C],[T,A+.054,C+.026]];for(let c=0;c<4;c++){const d=l[c],f=l[(c+1)%4];L(d,[T,A+a,C],f,S(x,c%2?1.37:.88)),L(f,[T,A,C],d,x)}}for(const T of[-1,1]){for(const A of[.798,1.344,1.544])I(T*2.491,A,0,2.015,.039,.048,Q());for(let A=0;A<9;A++){const C=T*(1.61+A*.223),v=!n&&(T===1&&A===6||T===-1&&A===2),x=v?1.07:1.638+(A%2?.016:0),p=n?0:r(-.019,.019);if(G([C,.567,0],[C+p,x,0],.021,Q()),v||j(C+p,x,0,A%2),A<8){const a=C+T*.1115;(n||!v)&&U(a,1.445,0,.107,.101,-M/2,1.25,14,Q())}}}E=(T,A,C)=>[-1.248+C-.029*T,A-(n?0:.039*T),-.241-T];const it=2.325,tt=T=>1.486+.317*h(M*T/it)**2;for(const T of[0,it]){I(T,.878,0,.063,1.518,.065,X),j(T,1.635,0,!0);for(const A of[.167,.425,1.306,1.475])I(T,A,0,.08,.058,.08,Q())}for(const T of[.174,.42,1.306])I(it/2,T,0,it,.044,.056,Q());for(const T of[.425,1.306])I(-.021,T,-.055,.108,.085,.144,Q()),G([0,T-.106,0],[0,T+.106,0],.048,Q(),6);I(2.267,1.018,0,.138,.21,.075,X);for(const T of[-1,1])G([2.265,1.064,0],[2.265,1.064,T*.082],.023,V),G([2.265,1.064,T*.08],[2.13,1.046,T*.08],.023,Q());for(let T=0;T<12;T++){const A=T*it/12,C=(T+1)*it/12;if(G([A,tt(A),0],[C,tt(C),0],.035,Q()),U((A+C)/2,.294,0,.093,.108,M/2,T%2?1.24:-1.24,12,Q()),T===0)continue;const v=tt(A)+.117,x=!n&&T===3;T!==5&&T!==7?(G([A,.171,0],[A,x?1.31:v,0],.022,Q()),x&&G([A,1.31,0],[A+.047,v,.112],.02,Q()),j(A+(x?.047:0),v,x?.112:0,T%2===0)):(G([A,1.292,0],[A,v,0],.022,Q()),j(A,v,0,!1)),T!==5&&T!==7&&I(A,.862,0,.046,.093,.047,Q(),1.14)}for(const T of[-1,1]){const A=it/2;for(const C of[-1,1]){const v=[A,.863+C*.443,.004],x=[A+T*.38,.863,.004];G(v,x,.02,Q()),U(A+T*.18,.863+C*.163,.004,.172,.189,T>0?M:0,1.28*T*C,19,Q())}for(let C=0;C<3;C++){const v=it/2+T*(C+.5)*it/6,x=(tt(v)-1.31)/2;U(v,1.31+x,0,.191,x,-M/2,1.24*T,20,Q())}}E=R;const J=n?-.018:.128;E=(T,A,C)=>[1.35+T*m(J)-A*h(J),1.434+T*h(J)+A*m(J),.201+C];for(const T of[-1,1])G([0,.293,.009],[T*.081,.118,.018],.006,Q());G([0,.293,-.023],[0,.293,.029],.014,V,6);function B(T,A,C,v,x){const p=a=>Array.from({length:20},(l,c)=>[T*m(-M*c/10),A*h(-M*c/10),a]);P(p(C),p(C+v),x)}if(B(.135,.179,-.005,.027,Q()),B(.131,.175,.0225,.014,V),B(.118,.161,.037,.003,n?10102304:7416610),B(.099,.14,.041,.002,2566438),!n)for(let T=0;T<25;T++){const A=r(-M,M),C=r(.75,1.15);L([.106*m(A),.143*h(A),.044],[.117*m(A+.09),.157*h(A+.09),.044],[.106*m(A+.21),.15*h(A+.21),.044],S(T%2?12532002:5784375,C))}const F=[[.046,.034],[.035,.074],[.011,.09],[-.02,.088],[-.046,.066],[-.051,.027],[-.032,-.002],[-.004,-.01],[.027,.003],[.046,.034],[.04,-.016],[.026,-.058],[.001,-.084],[-.027,-.091],[-.045,-.077]];for(let T=1;T<F.length;T++){const[A,C]=F[T],[v,x]=F[T-1],p=Math.atan2(C-x,A-v),a=(g,_,y,b)=>[g+y*.011*h(p)+.004*b*m(p),_-y*.011*m(p)+.004*b*h(p),.053+T*8e-5],l=a(v,x,-1,-1),c=a(v,x,1,-1),d=a(A,C,1,1),f=a(A,C,-1,1),u=([g,_])=>[g,_,.042];O(l,c,d,f,S(V,1+m(p)*.115)),O(l,f,u(f),u(l),S(V,.61)),O(c,d,u(d),u(c),S(V,.47))}for(const T of[-.123,.123])G([0,T,.042],[0,T,.056],.009,V,6);E=R;function N(T,A,C,v){const x=n?[14172730,11740202,15099224,9969966]:[6766640,8872007,6698545,7622720],p=n?11:5;for(let a=0;a<p;a++){const l=a*2.4,c=v*(1-a/p*.66),d=(b,D,H)=>[T+c*D*m(b),A+H*v+(n?.45:.12)*c*h(b),C+c*D*h(b)],f=w(x),u=[T,A,C],g=d(l-.74,1,n?.73:-.74),_=d(l+.74,1,n?.84:-.78),y=d(l,1.09,n?1.14:-1.17);L(u,g,y,f),L(u,y,_,S(f,.79)),L(g,y,_,S(f,1.2))}}function W(T,A=!0){for(let C=1;C<T.length;C++){const v=T[C-1],x=T[C],p=.014-.006*C/T.length;G(v,x,p,n?5001777:4995629,3,p*.83);const l=n?3:2;for(let c=0;c<l;c++){const d=r(.06,.99),[f,u,g]=v.map((et,st)=>et+(x[st]-et)*d),_=r(-.09,.09),y=n?r(-.052,.09):r(-.11,-.038),b=r(-.082,.082),D=n?.034:.013,H=[f+_,u+y,g+b],k=[f+.6*_,u+.6*y+.012,g+.6*b],q=w(n?[4282421,5859639,6517574,3361067]:[7889996,9073750,5459002]);for(const et of[-1,1]){const st=[k[0]-et*D*Math.sign(b),k[1]-.01,k[2]+et*D*Math.sign(_)];L([f,u,g],k,st,q),L(k,H,st,S(q,.85))}}}A&&N(...T.at(-1),r(.045,.076))}for(const T of[-1,1]){const A=(C,v)=>W(C.map(([x,p,a])=>[T*x,p,a]),v);A([[1.65,0,.24],[1.57,.32,.23],[1.66,.58,.24],[1.56,.84,.12],[1.68,1.18,-.08],[1.76,1.46,.07],[1.68,1.69,.13],[1.57,1.755,.204]]),A([[1.66,.58,.24],[1.94,.77,.205],[2.103,.998,.076],[2.44,1.145,.028],[2.68,1.295,-.086],[2.78,1.52,.054],[3.01,1.58,.091],[3.18,1.43,.129]],T>0),A([[1.56,.84,.12],[1.47,1.06,.236],[1.354,1.16,.252],[1.26,1.105,.266]]),A([[1.76,1.46,.07],[1.924,1.58,.077],[2.134,1.506,.148],[2.076,1.39,.209]]),!(T<0)&&(A([[1.76,1.46,.07],[1.851,1.695,.005],[1.91,1.83,-.088],[2.135,1.91,.053],[2.29,1.79,.107]]),A([[2.103,.998,.076],[2.242,1.175,.162],[2.453,1.395,.208],[2.428,1.54,.237]]),A([[2.68,1.295,-.086],[2.87,1.06,-.12],[3.16,.855,.039],[3.27,.957,.163]]),A([[1.57,.32,.23],[1.379,.575,.264],[1.336,.866,.319],[1.421,.932,.352]]))}const z=new Xt;return z.setAttribute("position",new At(e,3)),z.setAttribute("color",new At(i,3)),z.computeVertexNormals(),t.add(new Gt(z,new se({vertexColors:!0,side:$t}))),t}const y3=Object.freeze(Object.defineProperty({__proto__:null,build:S3},Symbol.toStringTag,{value:"Module"}));function E3(n=!1){const t=new Qt;let e=19771;const i=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,s=(c,d)=>c+(d-c)*i(),o=(c,d)=>new Tt(n?d:c),r=(c,d)=>c.clone().multiplyScalar(d),h=o(6379853,8738615),m=o(8615269,11895638),M=o(4014138,5256484),S=o(2369827,3221281),w=o(4544082,2644052),R=o(7965056,5604729),E=o(4667700,4540489),L=o(8866354,6640453),O=o(11307096,14791268),P=o(7569771,9859133),I=o(7697770,10525577),G=o(7828292,7368774),Y=o(4474436,7165769),$=o(5070174,6321528),ot=o(2702662,3229522),K=o(7966094,10399659),X=o(9978674,12924705),Q=o(12958108,16774351),V=o(6513241,4803659),U=[],j=[];function it(c,d,f,u){U.push(...d,...f,...u);for(let g=0;g<3;g++)j.push(c.r,c.g,c.b)}function tt(c,d,f,u,g){it(c,d,f,u),it(c,d,u,g)}function J(c,d){for(let f=1;f<d.length-1;f++)it(c,d[0],d[f],d[f+1])}function B(c,d,f){J(c,d),J(c,[...f].reverse());for(let u=0;u<d.length;u++){const g=(u+1)%d.length;tt(r(c,.85),d[u],f[u],f[g],d[g])}}function F(c,d,f,u,g,_,y,b=0){const D=Math.cos(b),H=Math.sin(b),k=q=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([et,st])=>[d+(et*g*D-st*_*H)*.5,f+(et*g*H+st*_*D)*.5,u+q*y*.5]);B(c,k(1),k(-1))}function N(c,d,f,u,g,_=6){J(c,Array.from({length:_},(y,b)=>[d+g*Math.cos(b*2*Math.PI/_),f+g*Math.sin(b*2*Math.PI/_),u]))}function W(c,d,f,u=.013,g=1){N(S,c,d-.002,f,u*1.25),N(E,c,d,f+g*.002,u),N(P,c-u*.2,d+u*.4,f+g*.003,u*.46,5)}function z(c,d,f,u){const g=f[0]-d[0],_=f[1]-d[1],y=u*.5/Math.hypot(g,_),b=(D,H)=>[D[0]-_*y*H,D[1]+g*y*H,D[2]];tt(c,b(d,-1),b(f,-1),b(f,1),b(d,1))}function T(c,d,f,u,g,_,y){for(let b=0;b<y;b++){const D=c+s(-.46,.46)*u,H=d+s(-.46,.46)*g,k=_?.002:s(.04,.23)*u,q=_?s(.04,.23)*g:.002,et=r(i()<.62?M:m,s(.67,1.06));it(et,[D,H,f],[Math.min(c+u*.5,D+k),Math.min(d+g*.5,H+q),f],[D+(_?.005:.008),H+(_?.025:-.004),f])}}F(S,0,1.448,-.028,2.08,1.19,.045);for(let c=0;c<18;c++){const d=(c-8.5)*.113;F(r(M,s(.82,1.43)),d,1.45,-.034,.111,1.19,.074),T(d,1.45,-.072,.111,1.17,!0,7),T(d,1.45,.004,.111,1.17,!0,5)}for(const c of[.904,1.988]){F(h,0,c,-.094,2.21,.102,.055),T(0,c,-.123,2.21,.102,!1,12);for(const d of[-1.05,-.89,0,.89,1.05])W(d,c,-.125,.013,-1);F(w,0,c,.049,2.06,.103,.092),F(R,0,c+.038,.095,2.04,.011,.008),F(r(w,.58),0,c-.039,.095,2.04,.015,.009)}for(const c of[-1,1]){const d=c*1.075;F(I,d,.108,0,.232,.216,.248),F(r(I,.73),d,.225,0,.201,.033,.224);for(const f of[-1,1])for(let u=0;u<22;u++){const g=d+s(-.102,.102),_=s(.015,.194),y=f*.1245;it(r(I,s(.5,1.55)),[g,_,y],[g+.01,_+.008,y],[g-.007,_+.012,y])}F(h,d,1.16,0,.15,1.928,.155);for(const f of[-1,1]){T(d,1.19,.079*f,.145,1.83,!0,28),F(r(m,.79),d+f*.069,1.22,0,.01,1.8,.16);for(const u of[.312,.882,1.995])W(d,u,f*.091,.017,f),n||it(L,[d-.011,u,f*.088],[d+.011,u,f*.088],[d-.003,u-.084,f*.088])}for(const f of[.305,1.995])F(E,d,f,0,.16,.053,.171);F(h,d-c*.164,.704,-.008,.094,.46,.106,c*.807),F(M,d-c*.257,.795,-.012,.146,.064,.113),W(d-c*.224,.8,.048),F(r(w,.62),c*.973,1.45,.042,.052,1.05,.08),F(R,c*.952,1.45,.08,.012,1.04,.015);for(const f of[-.16,.16]){const u=Math.sign(f),g=[[.066,1.874],[.109,1.881],[.129,1.948],[.184,2.001],[.26,2.02],[.27,2.084],[.066,2.084]];B(h,...[-1,1].map(_=>g.map(([y,b])=>[d+_*.05,b,y*u]))),F(M,d,2.087,f,.128,.087,.35)}if(!n)for(let f=0;f<32;f++){const u=d+s(-.071,.065),g=s(.241,.52),_=.0805;it(r(M,s(.6,1.4)),[u,.242,_],[u+.01,.242,_],[u+.006,g,_])}}F(M,0,2.086,0,2.312,.101,.213);for(const c of[-1,1]){F(r(h,.76),0,2.072,c*.306,2.526,.073,.051),F(m,0,2.046,c*.326,2.541,.012,.019),T(0,2.073,c*.333,2.48,.056,!1,22);const d=(u,g,_)=>[u,2.345-.752*g+_,c*g],f=(u,g,_,y,b,D,H)=>{const k=q=>[d(u,_,q),d(g,_,q),d(g,y,q),d(u,y,q)];B(H,k(b),k(b-D))};f(-1.26,1.26,.001,.334,0,.036,M);for(const u of[-1,1])f(u*1.258,u*1.293,.002,.36,.019,.078,h);for(let u=0;u<4;u++){const g=18+u%2,_=2.62/g;for(let y=0;y<g;y++){const b=!n&&i()<.09,D=-1.31+y*_,H=.379-u*.089+s(-.008,.008)-(b?s(.04,.09):0),k=.029+u*.018+s(-.003,.003),q=r(Y,s(.64,1.41));f(D,D+_-.003,Math.max(0,H-.158),H,k,.021,q);const et=D+s(.012,_-.014);if(it(r(q,.59),d(et,H,k+.001),d(et+.007,H,k+.001),d(et+.002,H-.06,k+.001)),!n&&i()<.18){const st=D+s(.015,_-.035);it(G,d(st,H,k+.0015),d(st+.023,H,k+.0015),d(st+.01,H+.007,k-s(.03,.105)))}}}f(-1.322,1.322,-.002,.061,.105,.013,$);for(let u=-3;u<=3;u++)f(.38*u-.012,.38*u+.012,-.004,.064,.11,.011,r($,.76))}F(r(w,.73),0,.848,.052,2.379,.046,.249),F(h,0,.816,.056,2.317,.029,.213),T(0,.846,.178,2.35,.038,!1,15),F(w,.258,1.449,.047,.049,.993,.088),F(R,.243,1.448,.091,.008,.974,.008);for(const c of[1.138,1.757])F(E,-.977,c,.088,.12,.048,.028),F($,-.953,c,.104,.022,.071,.019),W(-.994,c,.105,.008);F(E,.255,1.413,.102,.038,.112,.022),F(O,.255,1.439,.12,.018,.021,.029),F(P,.255,1.405,.139,.019,.082,.017),N(S,.255,1.379,.149,.005);const A=[o(10459006,15457198),o(7437172,11388083),o(9536884,13082237),o(12366746,16182734)];function C(c,d,f,u,g,_,y,b="news",D=.22){const H=Math.cos(_),k=Math.sin(_),q=(lt,ft,ut=0)=>[c+lt*f*H-ft*u*k,d+lt*f*k+ft*u*H,g+ut*32e-5],et=(lt,ft,ut,bt,vt,wt,St=2)=>z(lt,q(ft,ut,St),q(bt,vt,St),wt),st=n?-.485:-.48+D,rt=n?.018:.138,nt=A[y],Z=[q(.5,.49),q(-.493,.5),q(-.5,.22),q(-.478,.15),q(-.495,.1)];for(let lt=0;lt<=20;lt++){const ft=(lt===0||lt===20?lt:lt+s(-.45,.45))/20-.5,ut=n?.5:.56+.37*Math.sin(ft*10+_*39);Z.push(q(ft,st-rt*(ut+s(-.17,.17)),lt%2?0:1))}Z.push(q(.5,.19),q(.464,.22),q(.5,.23));for(let lt=0;lt<Z.length;lt++)it(r(nt,s(.94,1.04)),q(0,(st+.5)*.5),Z[lt],Z[(lt+1)%Z.length]);const at=q(s(-.15,.15),.44,8);if(N(S,...at,.009),N(b==="drawing"?X:P,at[0],at[1]+.002,at[2]+4e-4,.007),b==="drawing"){const lt=o(11444341,15838245),ft=o(7700864,5672627),ut=o(9004374,12930099),bt=o(8619113,8034897),vt=(wt,St,_t,yt=3)=>{for(let It=1;It<St.length;It++)et(wt,...St[It-1],...St[It],_t*s(.8,1.25),yt+It*.11)};N(lt,...q(.306,.259,3),.036,10);for(let wt=0;wt<10;wt++){const St=wt*.628;et(lt,.306+.09*Math.cos(St),.259+.115*Math.sin(St),.306+.13*Math.cos(St),.259+.17*Math.sin(St),.006)}vt(ft,[[-.45,.1],[-.298,.36],[-.174,.19],[-.1,.305],[.067,.102],[.14,.19],[.29,.082]],.01),vt(ut,[[-.331,.019],[-.154,.207],[.002,.017],[-.322,.041]],.016,6);for(let wt=0;wt<5;wt++)et(ut,-.307+.025*wt,.05+wt*.029,-.012-.027*wt,.037+wt*.03,.014,5);if(n){vt(V,[[-.3,.019],[-.29,-.22],[-.032,-.2],[-.03,.012]],.009),vt(ut,[[-.167,-.204],[-.168,-.051],[-.098,-.054],[-.092,-.201]],.011),vt(ft,[[-.245,-.06],[-.21,-.059],[-.214,-.106],[-.245,-.114],[-.245,-.067]],.009),vt(bt,[[-.45,-.24],[-.23,-.22],[-.11,-.26],[.09,-.24],[.33,-.27],[.46,-.25]],.018);for(let wt=0;wt<2;wt++){const St=.126+wt*.164,_t=wt?-.012:.031,yt=wt?ut:ft;N(lt,...q(St,_t,3),.026,8);for(const It of[-1,1])N(V,...q(St+.016*It,_t+.006,5),.003,4),et(V,St,-.141,St+.049*It,-.231,.008,3),et(yt,St,-.069,St+.09*It,-.09+wt*.026,.012,5);et(yt,St,_t-.05,St,-.155,.027,4)}vt(lt,[[-.401,-.327],[-.304,-.324],[-.245,-.353],[-.05,-.318],[.201,-.349],[.426,-.334]],.013)}}else{const lt=b==="alert"?X:V;et(lt,-.407,.32,b==="alert"?.415:.225,.32,u*.056),et(lt,-.415,.247,.401,.247,u*.012);for(let ft=0;ft<10;ft++){const ut=.167-ft*.059;if(ut<st+.02)break;et(V,-.397,ut,s(-.18,.014),ut,u*.012),et(V,.055,ut,s(.21,.407),ut,u*.011)}if(b==="alert"&&st<-.23){const ft=q(.245,-.163,4);N(X,...ft,.023,9),N(nt,ft[0],ft[1],ft[2]+2e-4,.016,9)}}if(!n)for(let lt=0;lt<28;lt++){const ft=s(-.45,.41),ut=lt<14?st:s(st+.04,.429);it(r(nt,s(.57,.88)),q(ft,ut,9),q(ft+s(.01,.055),ut-.008,9),q(ft+.016,ut+s(.009,lt<14?.153:.05),9))}}C(-.73,1.534,.355,.558,.008,.025,1,"news",.41),C(-.112,1.661,.454,.479,.009,-.036,2,"news",.53),C(-.498,1.345,.397,.471,.013,-.117,0,"news",.33),C(-.729,1.205,.321,.365,.017,.07,2,"news",.24),C(-.074,1.195,.451,.314,.02,-.061,1,"news",.37),C(-.733,1.647,.313,.445,.024,-.026,3,"alert",.11),C(-.273,1.554,.552,.433,.029,.083,3,"drawing",.48),C(.098,1.708,.181,.323,.034,-.052,0,"news",.33),C(-.427,1.155,.227,.295,.035,.036,0,"news",.48),C(.599,1.799,.444,.22,.013,-.015,3,"alert",.23);for(let c=0;c<2;c++){const d=1.566-c*.303;F(r(h,.74),.612,d,.019,.616,.087,.036),F(m,.612,d+.036,.038,.615,.009,.008);for(const f of[.323,.9])W(f,d,.039,.008);for(let f=0;f<6;f++){const u=.366+f*.097;if(N(L,u,d,.04,.017),F(P,u,d,.061,.009,.01,.052),F(O,u,d+.006,.084,.009,.02,.009),(c?[0,3]:[4]).includes(f))continue;const g=s(-.25,.25),_=s(.096,.136),y=(H,k,q)=>[u+H*Math.cos(g)+k*Math.sin(g),d+H*Math.sin(g)-k*Math.cos(g),q],b=(H,k,q,et,st)=>{for(let rt=0;rt<10;rt++){const nt=(Z,at)=>y(Math.sin(.62832*Z)*at,H+Math.cos(.62832*Z)*at,et);tt(r(st,.85+.35*Math.sin(rt*.62832)),nt(rt,k),nt(rt+1,k),nt(rt+1,k-q),nt(rt,k-q))}};if(b(.021,.026,.004,.075,P),(f+c)%3!==1){const H=s(.14,.39),k=(q,et)=>y(q-et*H,.039+et+q*H,.067);J(r(f===3?X:A[0],.86),[k(-.019,.014),k(0,0),k(.02,.014),k(.02,.078),k(-.019,.078)]),z(V,k(-.011,.04),k(.011,.04),.004)}const D=f%2?O:P;b(.056,.021,.007,.079,D),z(D,y(0,.072,.079),y(0,_+.037,.079),.012),z(r(D,1.6),y(-.004,.073,.08),y(-.004,_+.037,.08),.003);for(let H=0;H<3;H++)z(D,y(.004,_+H*.014,.079),y(s(.013,.026),_+H*.014,.079),.008)}}const v=c=>{const d=c.map(([f,u])=>[f,u,.067]);J(ot,d),z(K,d[0],d[1],.003)};if(!n)v([[-.804,1.941],[-.95,1.696],[-.95,1.941]]),v([[-.95,1.246],[-.869,.951],[-.95,.951]]),v([[-.832,1.068],[-.651,.95],[-.912,.95]]),v([[.23,1.171],[.074,.952],[.23,.952]]),v([[.23,1.818],[.182,1.94],[.23,1.94]]);else{v([[-.767,1.938],[-.948,1.742],[-.948,1.938]]),v([[.231,1.117],[.059,.956],[.231,.956]]);for(const c of[-.918,-.894,.047])z(K,[c,c<0?1.647:.988,.069],[c+.145,c<0?1.806:1.147,.069],.003)}const x=n?0:-.091,p=(c,d,f=0)=>[-.481+c*Math.cos(x)-d*Math.sin(x),.827+d*Math.cos(x)+c*Math.sin(x),.204+f*.001],a=(c,d,f)=>[[-c+.016,-d],[c-.016,-d],[c,-d+.016],[c,d-.016],[c-.016,d],[-c+.016,d],[-c,d-.016],[-c,-d+.016]].map(([u,g])=>p(u,g,f));B(E,a(.472,.129,0),a(.472,.129,-.023)),J(X,a(.467,.124,1)),J(Q,a(.452,.11,2)),J(X,a(.446,.104,3)),tt(Q,p(-.361,-.028,4),p(.201,-.028,4),p(.201,.028,4),p(-.361,.028,4)),it(Q,p(.2,-.085,4),p(.365,0,4),p(.2,.085,4));for(const c of[-.412,.412]){const[d,f]=p(c,0);F(E,d,f,.158,.037,.157,.05),W(...p(c,0,6),.014)}if(!n)for(let c=0;c<76;c++){const d=s(-.44,.436),f=i()<.5?s(-.12,.119):s(-.121,-.092);it(c%3?L:E,p(d,f,5),p(d+s(.002,.024),f,5),p(d+.004,f+s(.003,.019),5))}const l=new Xt;return l.setAttribute("position",new At(U,3)),l.setAttribute("color",new At(j,3)),l.computeVertexNormals(),t.add(new Gt(l,new se({vertexColors:!0,side:$t}))),t}const T3=Object.freeze(Object.defineProperty({__proto__:null,build:E3},Symbol.toStringTag,{value:"Module"}));function w3(n=!1){const t=new Qt,e=[],i=[];let s=1799;const o=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,r=J=>(o()-.5)*J,h=J=>J[Math.floor(o()*J.length)],m=(J,B,F)=>new ht(J,B,F),M=(J,B,F)=>J.clone().lerp(B,F),S=(J,B=1)=>new Tt(J).multiplyScalar(B);function w(J,B,F,N){const{r:W,g:z,b:T}=S(N);for(const A of[J,B,F])e.push(A.x,A.y,A.z),i.push(W,z,T)}function R(J,B,F,N,W){w(J,B,F,W),w(J,F,N,W)}function E(J,B,F,N,W=F,z=!1){const T=B.clone().sub(J).normalize(),A=T.clone().cross(Math.abs(T.z)>.98?m(0,1,0):m(0,0,1)).normalize(),C=T.clone().cross(A).multiplyScalar(W/2);A.multiplyScalar(F/2);const v=[A.clone().add(C),C.clone().sub(A),A.clone().add(C).negate(),A.clone().sub(C)],x=v.map(a=>J.clone().add(a)),p=v.map(a=>B.clone().add(a));for(let a=0;a<4;a++){const l=(a+1)%4;R(x[a],x[l],p[l],p[a],S(N,[1,.82,.68,.93][a]))}z&&(R(...p,N),R(...x.reverse(),N))}function L(J,B,F,N,W,z,T){E(m(J,B-W/2,F),m(J,B+W/2,F),N,T,z,!0)}function O(J,B,F,N){const W=B.clone().sub(J).normalize(),z=W.clone().cross(Math.abs(W.z)>.98?m(1,0,0):m(0,0,1)).normalize().multiplyScalar(F/2),T=W.cross(z);for(const A of[z.clone().add(T),z.sub(T)])R(J.clone().sub(A),B.clone().sub(A),B.clone().add(A),J.clone().add(A),N)}const P=[-1,1],I=Math.PI,G=n?2315599:4799027,Y=()=>h(n?[3302750,3499616,4682088]:[7819841,5848372,9003595,5324342,4603192]),$=n?10914388:8804930,ot=n?12826007:8945522,K=n?[6719370,8232349,7115673,5666426]:[3163986,4613493,3427675,5599610];function X(J,B,F,N,W){const z=h(K),T=o();if(T<W)if(o()<.5){const A=M(F,N,.12),C=M(B,F,.3);w(J,B,C,z),w(J,C,A,z),w(J,A,N,z),w(A,C,F,S(z,1.22))}else R(J,B,F,N,z);else if(!n&&T<W+.43){const A=M(J,N,.12+o()*.68),C=M(J,B,.25+o()*.75),v=M(M(A,C,.5),J,.45);w(J,A,v,z),w(J,v,C,S(z,.87)),o()<.65&&w(F,M(F,B,.11+o()*.35),M(F,N,.5),S(z,1.14)),w(A,v,v.clone().addScaledVector(F.clone().sub(J).cross(B.clone().sub(J)).normalize(),.012),10138546)}}const Q=3.5,V=4.4;L(0,.012,0,7.05,.14,8.8,n?9733228:5328454);for(const J of P)for(const B of[!0,!1]){const F=B?Q:V,N=(z,T,A,C,v,x)=>{B?L(z,T,J*V,A,C,v,x):L(J*Q,T,z,v,C,A,x)},W=B&&J===1?.96:0;for(const z of P){const T=F-W;N(z*(W+T/2),.28,T,.63,.214,5657417),N(z*(W+T/2),.615,T,.102,.315,ot);const A=Math.ceil(T/.84);for(let C=0;C<A;C++){const v=T/A;N(z*(W+v*(C+.5)),.31,v-.012,.465,.26+r(.025),S(ot,.57+o()*.3))}}}L(0,.048,4.63,2.32,.15,.62,ot),L(0,.13,4.43,2.08,.09,.34,S(ot,.78));const U=[[Q,.65],[Q,1.59],[Q,2.48],[3.23,3.17],[2.63,3.77],[1.75,4.18],[.92,4.44],[.92,4.88],[0,5.2]];for(const J of P){const B=(F,N)=>m(J*U[F][0],U[F][1],N);for(let F=1;F<U.length;F++){(F!==8||J===1)&&E(B(F,-4.48),B(F,4.48),F===2?.112:.061,G,.069,!0);for(let N=0;N<=8;N++){const W=-V+N*1.1;N<8&&X(B(F-1,W),B(F-1,W+1.1),B(F,W+1.1),B(F,W),n?F<3?.13:1:F<3?.105:.21);const z=N%2===0;if(!(!n&&!z&&F>=3&&o()<.3)&&(E(B(F-1,W),B(F,W),z?.099:.046,Y(),z?.085:.042),z&&F===2&&(L(J*Q,.74,W,.169,.17,.152,G),L(J*Q,2.43,W,.16,.14,.16,$)),z&&F===5)){const T=B(1,W),A=B(5,W),C=B(3,W),v=m(J*2.91,2.85,W);E(T,v,.05,G),E(v,A,.05,G),O(v,C,.046,Y())}}}for(let F=0;F<8;F++){if(!n&&F===5)continue;const N=-V+F*1.1;O(B(6,N),B(7,N+1.1),.038,Y())}for(const F of P){const N=F*V;for(const W of[1.59,2.48])E(m(J*.92,W,N),m(J*Q,W,N),.069,G);for(const W of[4,5,6]){const z=B(W,N).x,T=W===4?J*Q:B(W-1,N).x;E(m(z,.64,N),B(W,N),W===6?.123:.059,Y(),W===6?.13:.061);for(const[A,C]of[[.65,1.59],[1.59,2.48],[2.48,3.17]])C>2.48&&W===4||X(m(z,A,N),m(T,A,N),m(T,C,N),m(z,C,N),n?.21:.066);W!==4&&X(m(z,3.17,N),m(T,3.17,N),B(W-1,N),B(W,N),n?.87:.19)}if(E(m(J*.92,3.17,N),B(3,N),.059,G),O(m(J*.92,2.48,N),B(4,N),.057,Y()),O(m(J*.92,3.17,N),B(5,N),.041,G),O(m(J*.92,4.44,N),B(8,N),.057,G),E(m(0,2.48,N),m(J*.92,2.48,N),.145,G,.17),E(m(0,4.44,N),B(6,N),.085,Y()),F===1){const W=.439*J;L(W,.482,N,.873,.641,.094,G),L(W,.485,N+.054,.693,.46,.044,Y()),L(W,.49,N+.081,.594,.364,.028,G),L(J*.042,1.62,N,.082,1.672,.11,Y()),L(W,1.59,N,.865,.064,.086,Y()),L(W,.82,N,.882,.076,.11,$),L(J*.132,1.095,N+.081,.054,.233,.07,$),O(m(W,.82,N),m(W,2.43,N),.043,G);for(let z=0;z<2;z++)for(const[T,A]of[[.82,1.59],[1.59,2.42]]){const C=z*W,v=(z+1)*W;X(m(C,T,N),m(v,T,N),m(v,A,N),m(C,A,N),n?.07:.11)}}else E(m(0,.64,N),m(0,2.48,N),.064,G),O(m(0,.66,N),m(J*.92,2.48,N),.052,Y())}}for(const J of P){const B=(F,N)=>m(N*Math.cos(F*I/8),3.46+N*Math.sin(F*I/8),J*4.412);for(let F=0;F<16;F++){const N=B(F,.87),W=B(F+1,.87);E(N,W,.073,Y());const z=B(F,.218);O(z,B(F+1,.218),.053,$),(F%2===0||n||o()>.43)&&O(N,z,.048,G),(n||o()<.23)&&R(z,N,W,B(F+1,.218),h(K)),F%4===2&&O(N,B(F,1.295),.06,G)}for(let F=0;F<4;F++){const N=F*.46-.92;X(m(N,4.44,J*V),m(N+.46,4.44,J*V),m(N+.46,4.88,J*V),m(N,4.88,J*V),n?.96:.36)}}for(let J=-4;J<=4;J++){if(!n&&[-2,1,2].includes(J))continue;const B=J*1.1,F=Math.abs(J)===4?.65:.26;E(m(0,5.18,B),m(0,5.2+F*.72,B),.049,G);for(const N of P){const W=m(.082*N,5.2+F*.64,B);w(W,m(0,5.2+F,B),m(0,5.2+F*.32,B),$),w(m(0,5.2+F*.64,B+.08*N),m(0,5.2+F,B),m(0,5.2+F*.32,B),$)}}const j=n?9790537:5720124;function it(J,B,F,N,W){L(J,W-.14,B,F,.255,N,j),L(J,W-.293,B,F+.042,.075,N+.042,S(j,.58)),L(J,W-.004,B,F-.09,.042,N-.09,3682089);for(const z of P){L(J+z*F*.493,W,B,.077,.086,N+.05,S(j,1.33));for(const T of P)L(J+z*(F*.5-.106),W*.41,B+T*(N*.5-.154),.092,W*.73,.095,G)}}for(const J of[-2.65,0,2.65]){const B=J===0?.54:.76,F=J===0?5.9:7.75;it(J,0,1.19,F,B);for(let N=0;N<18;N++){const W=m(J+r(.82),B,(N-8.5)*F/19),z=W.clone().add(m(r(.4),.29+o()*.54,r(.39))),T=M(W,z,.63).add(m(r(.34),0,r(.39)));if(O(W,T,.027,n?4542776:7496523),O(T,z,.019,n?5529404:7757640),n){for(let A=0;A<8;A++){const C=A*I/4,v=m(Math.cos(C),0,Math.sin(C)),x=T.clone().addScaledVector(v,.29+o()*.24).add(m(0,r(.47),0)),p=T.clone().addScaledVector(v,.23).add(m(-v.z*.155,.14,v.x*.155));w(W,p,x,h([3689264,4217141,4938291])),w(x,p,T,h([5599805,6849872,4745784,7702596]))}for(let A=0;A<3;A++){const C=z.clone().add(m(r(.45),r(.21),r(.41))),v=N%7<4,x=.12+o()*.087,p=l=>C.clone().add(m(x*Math.cos(l*2*I/5),x*(l%2?.74:.33),x*Math.sin(l*2*I/5))),a=C.clone().add(m(0,x*1.18,0));for(let l=0;l<5;l++)w(p(l),p(l+1),a,h(v?[13188914,14895676,10234148]:[15654856,16777192,12828318]))}}else{const A=T.clone().add(m(r(.53),.11+r(.29),r(.55)));O(T,A,.019,6704953),w(A,A.clone().add(m(.054,-.06,.02)),A.clone().add(m(.018,-.17,-.032)),7759440)}}}if(!n)for(const J of P)for(let B=0;B<11;B++){const F=B<5,N=F?4.5:r(8),W=F?J*(1+o()*2.16):J*3.57,z=m(W,.28,N),T=1.35+o()*1.6;let A=z;for(let C=1;C<=10;C++){const v=z.clone().add(m(r(F?.43:.14),T*C/10,r(F?.14:.43)));if(C>7&&(v.x-=J*(C-7)*.08),O(A,v,.055-C*.003,5325107),o()<.65){const x=A.clone().add(m(r(.58),r(.54),r(.56)));O(A,x,.021,6638904),w(x,x.clone().add(m(.036,-.036,.033)),x.clone().add(m(.02,-.17,-.044)),8942932)}A=v}}for(const J of P)for(const B of P){const F=B*3.95,N=J*1.89,W=J===1?1.69:1.92,z=(A,C,v)=>m(N+C*Math.cos(A*I/4),W+v,F+C*Math.sin(A*I/4)),T=m(N,3.16,F);E(T,m(N,3.16,B*4.4),.044,G),O(T,m(N,3.61,B*4.4),.034,G);for(let A=0;A<8;A++){const C=z(A,.35,0);R(z(A,.22,-.23),z(A+1,.22,-.23),z(A+1,.35,0),C,S(j,1.24)),O(C,z(A+1,.35,0),.042,G),A%2===0&&O(C,T,.014,G);const v=z(A,.36,-.09-o()*.34);if(O(C,v,.014,n?5664834:5325107),n){const x=z(A,.46,.14+r(.29));w(x,z(A-1,.37,.07),z(A,.04,0),4809521),w(v,z(A-1,.41,-.05),x,6390076);for(let p=0;p<2;p++){const a=z(A+p*.4,p?.17:.35,.17+o()*.18),l=c=>a.clone().add(m(.119*Math.cos(c*I/2),-.112,.119*Math.sin(c*I/2)));for(let c=0;c<4;c++)w(a,l(c),l(c+1),S(A%3?13644580:16773071,.76+.17*c))}}else{const x=z(A,.37,-.57-o()*.31);O(v,x,.012,6378308),w(v,x,z(A+.27,.41,-.46),7759187)}}}const tt=new Xt;return tt.setAttribute("position",new At(e,3)),tt.setAttribute("color",new At(i,3)),tt.computeVertexNormals(),t.add(new Gt(tt,new se({vertexColors:!0,side:$t}))),t}const A3=Object.freeze(Object.defineProperty({__proto__:null,build:w3},Symbol.toStringTag,{value:"Module"})),pr=[[0,3],[9,5],[14,12],[22,19],[27,37],[30,35],[33,51],[37,54],[41,72],[44,64],[47,67],[56,40],[62,47],[69,45],[75,58],[80,61],[87,88],[89,86],[93,64],[99,53],[104,69],[108,71],[115,54],[127,38],[136,57],[140,60],[145,78],[149,69],[152,69],[156,56],[163,45],[169,48],[175,41],[184,58],[189,57],[194,65],[199,82],[201,76],[204,90],[209,72],[213,67],[216,71],[220,54],[231,43],[238,58],[246,68],[248,65],[252,72],[257,54],[263,49],[268,40],[276,52],[281,51],[289,70],[293,72],[296,87],[301,74],[306,71],[312,48],[316,53],[324,43],[330,26],[337,24],[346,10],[353,5],[360,3]],R3=2*Math.PI,{sin:uo,cos:Ja,floor:ho}=Math,{lerp:h0,smoothstep:po}=pn;function C3(n){const t=n*360;let e=1;for(;t>pr[e][0];)e++;const[i,s]=pr[e-1],[o,r]=pr[e];return h0(s,r,(t-i)/(o-i))}function P3(n=!1){let t=13277;function e(){return t=Math.imul(t,1664525)+1013904223|0,(t>>>0)/4294967296}function i(L){const O=Array.from({length:L},()=>e()*2-1);return P=>{const I=(P-ho(P))*L,G=ho(I);return h0(O[G],O[(G+1)%L],po(I-G,0,1))}}const s=[],o=[];function r(L,O,P){s.push(L.x,L.y,L.z),o.push(O.r*P,O.g*P,O.b*P)}const h=new ht,m=new ht;function M(L,O,P,I){h.subVectors(O.p,L.p).cross(m.subVectors(P.p,L.p)).normalize();const Y=.79+Math.max(0,-.79*h.z-.5*h.x+.36*h.y)*(n?.44:.29)+.1*h.y+(e()-.5)*(.06+I*.038);r(L.p,L.tint,Y),r(O.p,O.tint,Y),r(P.p,P.tint,Y)}function S(L,O,P,I){const G=O*(.096+.064*e()),Y=Math.atan2(L.x,-L.z)+.38*(e()-.5),$=Ja(Y),ot=uo(Y),K=(e()-.5)*G*.68,X=(U,j,it)=>{const tt=G*U+K*j;return new ht(L.x+tt*$-ot*it,L.y+O*j,L.z+tt*ot+$*it)},Q=new Tt(P?n?4412486:3753803:n?3031090:2635578).multiplyScalar(I);function V(U,j,it,tt){r(X(-U,it+.13*e(),tt),Q,.98),r(X(U,it+.13*e(),tt),Q,.8),r(X(0,j,tt),Q,1.24)}P?V(1,1,-.12,0):(V(1.18,.78,-.19,0),V(.91,.9,.18,.07),V(.56,1,.46,.14))}function w(L,O,P,I,G,Y){const $=i(9),ot=i(27),K=i(69),X=i(135),Q=i(251),V=i(17),U=i(42),[j,it,tt,J]=G.map(N=>new Tt(N)),B=P.map((N,W)=>{const z=I[W];return Array.from({length:O},(T,A)=>{const C=(A+1+.32*(e()-.5))/O%1,v=C*R3,x=po(Math.min(C,1-C)*360,L===1?3:7,C<.5?32:39),p=C+(1-z)*(.009*ot(C)+.012*uo(v*5)),a=K(p)+.53*X(p)+.33*Q(p),l=.68*$(C)+.48*ot(C)+.23*a,c=L===2?C3(C)+x*(7*a+6*(e()-.5)):L===1?2+x*(33+l*16):.6+x*(15.5+l*9),d=N+V(C)*(L*3+4)-z*(L*3+3)*a+e()*1.5,f=h0(-5,c,z)+x*z*(1-z)*(17*a+9*ot(p)),u=(1-z)*(.033*L+.014)*uo(7*v+L),g=new ht(uo(v+u)*d,f,-Ja(v+u)*d),_=j.clone().lerp(it,po(f+2*U(C),0,8)).lerp(tt,po(f+7*a,19,50)).lerp(J,po(f+12*X(p)+9*K(p),59,84)).multiplyScalar(1+(.1+L*.035)*a+.1*U(p));return{p:g,tint:_}})});for(let N=1;N<B.length;N++)for(let W=0;W<O;W++){const z=(W+1)%O,T=B[N-1][W],A=B[N-1][z],C=B[N][W],v=B[N][z];(T.p.y-v.p.y)**2<(A.p.y-C.p.y)**2?(M(T,A,v,L),M(T,v,C,L)):(M(T,A,C,L),M(A,v,C,L))}const F=B.length-1;for(let N=0;N<Y;N++){const W=(N+e())/Y,z=F-ho(e()**2.3*(L?2:3)),T=U(W);if(T<-.65)continue;const A=3+ho(2*(T+1));for(let C=0;C<A;C++){const v=(1+W+C*(48e-5+e()*8e-4))%1*O,x=ho(v),p=(x+1)%O,a=B[z][x].p.clone().lerp(B[z][p].p,v-x);if(z!==F&&a.lerp(B[z-1][x].p,.37*(1-(v-x))*Math.abs(uo(13*C+N))),a.y<3)continue;const l=(L?3.1:5.4)*(.49+e()*.74+.18*T);S(a,l,L,.79+e()*.46)}}}w(0,288,[125,136,149,160,171,180],[0,.18,.4,.59,.78,1],n?[7564112,4610108,7106901,9866354]:[5789262,3425094,5660510,7633527],520),w(1,336,[191,201,212,222,233],[0,.31,.56,.81,1],n?[4411465,5465169,6975843,9734519]:[4345686,4411735,5463653,7633274],214),w(2,576,[244,255,266,274,281,286],[0,.29,.52,.73,.9,1],n?[5857888,6187622,7501429,11904396]:[5397607,5069668,6383989,10329755],0);const R=new Xt;R.setAttribute("position",new At(s,3)),R.setAttribute("color",new At(o,3)),R.computeVertexNormals();const E=new Qt;return E.add(new Gt(R,new se({vertexColors:!0,side:$t}))),E}const D3=Object.freeze(Object.defineProperty({__proto__:null,build:P3},Symbol.toStringTag,{value:"Module"}));function L3(n=!1){const t=new Qt,e=[],i=[];let s=1799,o=0;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,h=(v,x)=>n?x:v,m=h(5326401,8737850),M=h(3616557,5585454),S=h(8680547,12815449),w=h(9538687,14337697),R=h(11183249,15652781),E=h(10065026,15982526),L=h(4613475,3765357),O=h(2636346,2378049),P=h(7702402,7182982),I=h(4994864,3814448),G=1645596,Y=[-1,1],$=new Map;function ot([v,x,p,a=1],l,c){o===0&&e.push(v,x,p),o===1&&e.push(p,x,-v),o===2&&e.push(-v,x,-p),o===3&&e.push(-p,x,v),$.has(l)||$.set(l,new Tt(l));const d=$.get(l);i.push(d.r*a*c,d.g*a*c,d.b*a*c)}function K(v,x,p,a,l=1){ot(x,v,l),ot(p,v,l),ot(a,v,l)}function X(v,x,p,a,l,c=1){K(v,x,p,a,c),K(v,x,a,l,c)}function Q(v,x,p,a,l,c,d=1,f=d){X(v,[x-l/2,p-c/2,a,d],[x+l/2,p-c/2,a,d],[x+l/2,p+c/2,a,f],[x-l/2,p+c/2,a,f])}function V(v,x,p,a,l,c=1,d=!0){const f=p[0]-x[0],u=p[1]-x[1],g=a/2/Math.hypot(f,u),_=(rt,nt,Z)=>[rt[0]-u*g*nt,rt[1]+f*g*nt,rt[2]+l/2*Z],y=_(x,-1,1),b=_(p,-1,1),D=_(p,1,1),H=_(x,1,1),k=_(x,-1,-1),q=_(p,-1,-1),et=_(p,1,-1),st=_(x,1,-1);X(v,y,b,D,H,c),X(v,st,et,q,k,c*.85),d&&(X(v,b,q,et,D,c*.75),X(v,k,y,H,st,c*.75)),X(v,H,D,et,st,c*1.1),X(v,k,q,b,y,c*.65)}const U=(v,x,p,a,l,c,d,f)=>{c>1&&l<.35?V(v,[x,p-c/2,a],[x,p+c/2,a],l,d,f,!1):V(v,[x-l/2,p,a],[x+l/2,p,a],c,d,f,l<8&&!(v===L&&l>1&&c<.1))};function j(v,x,p,a,l,c,d,f=1){const u=d/2/Math.hypot(c-p,l-x),g=(c-p)*u,_=(x-l)*u;X(v,[x-g,p-_,a],[x+g,p+_,a],[l+g,c+_,a],[l-g,c-_,a],f)}function it(v,x,p,a,l,c,d){const f=Array.from({length:8},(u,g)=>{const _=Math.PI*2*g/8,y=.33+.67*r();return[v+a*y*Math.cos(_),x+l*y*Math.sin(_),p,.7+.3*r()]});f.forEach((u,g)=>K(c,[v,x,p],u,f[(g+1)%8],d))}const tt=h(7562843,11236687);for(const[v,x]of[[.012,tt],[3.62,m]]){const p=v<1?35:27,a=9/p,l=v<1?v-.004:v+.004;X(G,[-4.5,l,-4.5],[-4.5,l,4.5],[4.5,l,4.5],[4.5,l,-4.5]);for(let c=0;c<p;c++){const d=-4.5+c*a,f=d+a-.004,g=[-4.5,-3.6,-2.9+r()*5.8,3.6,4.5];let _=(.73+.44*r())*(c===0||c===p-1?.52:1);if(v>1)X(x,[d,v,-4.5],[d,v,4.5],[f,v,4.5],[f,v,-4.5],_*.72);else for(let y=0;y<4;y++){y===2&&(_*=.82+.34*r());const b=g[y],D=g[y+1]-(y===1?.006:0),H=y===0?.32:1,k=y===3?.32:1;X(x,[d,v,b,H],[d,v,D,k],[f,v,D,k*.92],[f,v,b,H*.92],_)}if(v<1)for(let y=0;y<(n?2:3);y++){const b=d+.025+r()*.18,D=-4.35+r()*7;K(tt,[b,.013,D],[b+.006+r()*.014,.013,D+.07],[b+.01,.013,D+.14+r()*1.2],r()<.7?.45:1.65)}}}for(let v=-4;v<=4;v++)U(m,0,3.538,v*1.03,9,.176,.185,.81+r()*.23),U(M,0,3.512,v*1.03,9,.045,.196);function J(v){U(w,v,.958,4.656,1.915,.118,.598),U(m,v,2.799,4.617,1.92,.145,.408),U(S,v,2.875,4.766,2,.055,.18);for(const a of Y)if(U(m,v+.83*a,1.86,4.608,.094,1.74,.38),U(L,v+.785*a,1.855,4.744,.092,1.7,.135),U(S,v+.837*a,1.855,4.424,.092,1.735,.076),Q(P,v+.782*a,1.855,4.815,.027,1.696),U(M,v+.721*a,.824,4.799,.152,.154,.146),!n)for(let l=0;l<6;l++){const c=v+.76*a+r()*.28-.14;K(7103312,[c,.91,4.753],[c+.02+r()*.09,.91,4.753],[c,.9-r()*.6,4.753],.68)}U(L,v,2.244,4.741,1.535,.066,.106),U(L,v,2.678,4.741,1.52,.094,.116);const x=!n&&r()<.52,p=x?1.77+r()*.38:1.01;U(L,v,(p+2.64)/2,4.74,.066,2.64-p,.111),x&&K(S,[v-.032,p,4.795],[v+.032,p,4.795],[v-.022,p-.14,4.792]);for(const a of Y){const l=v+.034*a,c=v+.738*a;n||r()<.28?X(3492948,[l,2.277,4.728,.53],[c,2.277,4.728,.61],[c,2.634,4.728],[l,2.634,4.728,1.47]):(K(3557453,[c,2.63,4.731],[c-a*.48,2.63,4.731],[c,2.34,4.731]),K(6650233,[c,2.34,4.731],[c-.27*a,2.516,4.731],[c,2.36,4.731]))}(n||!x)&&U(L,v,1.589,4.737,1.51,.033,.055)}function B(v){U(w,0,-.047,4.692,2.42,.118,.591),U(m,0,2.726,4.612,2.65,.224,.432),U(S,0,2.864,4.708,2.77,.1,.415),U(M,0,2.643,4.829,2.51,.054,.045);for(const x of Y){if(U(m,x*1.231,1.313,4.608,.152,2.624,.413),U(S,x*1.243,1.313,4.416,.181,2.624,.069),U(S,x*1.194,1.314,4.827,.087,2.624,.043),U(S,x*1.162,1.309,4.626,.024,2.618,.286),!v||x===1&&!n)continue;const p=x*1.757;U(O,p,1.311,4.897,1.072,2.519,.085);for(let a=0;a<6;a++)Q(L,p-.4375+a*.175,1.311,4.941,.171,2.48,.55+r()*.27,1.05);for(const a of Y)U(L,p+a*.477,1.311,4.959,.118,2.522,.036);for(const[a,l]of[[.154,.196],[1.003,.125],[2.507,.132]])U(L,p,a,4.959,.84,l,.036);for(const[a,l]of[[.6,.636],[1.753,1.338]])for(const c of Y)Q(P,p+.389*c,a,4.951,.023,l),Q(P,p,a+c*l/2,4.951,.803,.028);for(const a of[.395,2.226])Q(I,p-.339*x,a,4.98,.361,.06),K(I,[p-.16*x,a-.055,4.98],[p-.16*x,a+.055,4.98],[p-.055*x,a,4.98]);if(Q(I,p+.48*x,1.034,4.979,.078,.249),U(11637594,p+.423*x,1.07,4.987,.158,.037,.024),!n)for(let a=0;a<53;a++){const l=p-.5+r(),c=.074+r()**2*2.39;K(a%2?S:O,[l,c,4.982],[l+.004+r()*.037,c+.011,4.982],[l,c+r()*.18,4.982])}}if(v){for(let x=0;x<31;x++){const p=.07+r()*2.23,a=4.49+r()*.269;K(S,[1.148,p,a],[1.148,p+.027,a+.004],[1.148,p+r()*.27,a+.001],.51+.84*r())}for(const[x,p]of[.738,.846,.923,1.01,1.067,1.139,1.184,1.267,1.344,1.387].entries()){const a=x%3===0?7287857:4208432,l=4.498+r()*.055,c=l+.07+r()*.09;X(a,[1.144,p,l],[1.144,p+.008,l],[1.144,p+.012,c],[1.144,p+.006,c]);for(let d=0;d<2+x%3;d++){const f=c+.021+d*.015;X(a,[1.144,p,f],[1.144,p+.022,f+.008],[1.144,p+.022,f+.013],[1.144,p,f+.005])}j(a,1.155,p,4.85,1.195+r()*.032,p+.009,.009)}}}function F(v,x,p,a){const l=(v+x)/2,c=x-v;for(const d of[!1,!0]){const f=d?4.45:4.75,u=d?.76:1,g=d?E:R,_=[p,...[.48,2.91].filter(b=>b>p&&b<a),a],y=b=>b===0?.3:b===.48?n?.94:.7:b>3?.42:1;if(_.slice(1).forEach((b,D)=>Q(g,l,(_[D]+b)/2,f,c,b-_[D],u*y(_[D]),u*y(b))),!n&&a-p>.65&&r()>.29){const b=v+c*(.27+.46*r()),D=p+(a-p)*(.23+.51*r()),H=d?-1:1;if(it(b,D,f+H*.002,Math.min(.39,c*.25)*(.42+r()*.58),Math.min(.87,(a-p)*.22),9669751,u*.84),r()<.56){let k=l;for(let q=0;q<6;q++){const et=k+(r()-.5)*.17;j(M,k,a-.13*q,f+H*.005,et,a-.13*(q+1),.009+r()*.017),q===2&&j(m,et,a-.39,f+H*.006,et+.14,a-.49,.011),k=et}}}}if(p===0){Q(M,l,.103,4.4,c,.19),Q(S,l,.202,4.399,c,.025),X(S,[v,.215,4.399],[v,.215,4.45],[x,.215,4.45],[x,.215,4.399]),Q(6578007,l,.17,4.781,c,.36),X(w,[v,.35,4.747],[v,.35,4.781],[x,.35,4.781],[x,.35,4.747]);const d=Math.ceil(c/.52);for(let f=0;f<d;f++)Q(w,v+c*(f+.5)/d,.168,4.783,c/d-.015,.317,.29+r()*.22,.57+r()*.31)}}function N(){for(let x=-16;x<=16;x++){const p=x*.28,a=p-.14,l=p+.14,c=!n&&(x>6&&x<13||x<-5&&x>-10),d=3.57+(c?r()*.6:0),f=y=>6.67-Math.abs(y)*.595-(c?r()*.63:0);let u=f(a),g=f(l);if(c&&(x===7||x===8||x===-7)||Math.abs(x)<=3&&(Q(m,p,3.975,4.775,.28,.81,.55,.93),!n&&Math.abs(x)===3))continue;const _=Math.abs(x)<=3?5.625:d;X(m,[a,_,4.775],[l,_+.019,4.775],[l,g,4.775,.43],[a,u,4.775,.43],.69+r()*.55),Q(M,a,(_+u)/2,4.779,.021,u-_),x%3===0&&Math.abs(x)>3&&U(m,p,(_+u)/2,4.81,.053,u-_,.082)}U(M,0,3.654,4.805,9.52,.31,.21),U(S,0,3.49,4.828,9.51,.065,.224);for(const x of Y)U(m,x*.985,5.12,4.821,.146,2.021,.161),V(S,[x*1.08,4.348,4.833],[x*2.798,4.836,4.833],.104,.12,.72),U(L,x*.921,4.982,4.825,.089,1.226,.111),(n||x<0)&&(Q(2437431,x*.444,4.974,4.727,.915,1.261,.54,1.36),U(L,x*.444,5.029,4.823,.889,.05,.082),U(L,x*.444,4.98,4.806,.046,1.212,.072));U(L,0,4.98,4.826,.09,1.21,.099),U(S,0,4.337,4.832,2.36,.115,.299),U(m,0,5.642,4.832,2.18,.143,.212),U(m,0,6.07,4.838,.154,.864,.171);for(const x of Y)V(m,[0,6.595,4.888],[x*4.9,3.674,4.888],.207,.172),V(S,[0,6.571,4.98],[x*4.9,3.65,4.98],.038,.03)}for(o=0;o<4;o++){const v=o%2===0,x=4.75;let p=-x;for(const a of v?[-3.21,0,3.21]:[-2.917,0,2.917]){const l=v&&!a,c=l?1.15:.856;F(p,a-c,0,3.61),F(a-c,a+c,l?2.614:2.735,3.61),l?B(!o):(F(a-c,a+c,0,.98),J(a)),p=a+c}F(p,x,0,3.61),U(M,0,3.473,4.423,8.914,.292,.19);for(const a of Y){const l=a*(v?1.68:1.464);U(m,l,1.708,4.407,.163,3.416,.203),V(m,[l,2.792,4.329],[l+a*.647,3.369,4.329],.104,.111),U(m,a*4.395,1.708,4.404,.141,3.416,.152),U(m,a*4.648,1.755,4.772,.158,3.535,.105)}if(v)N();else{U(M,0,3.683,4.746,9.749,.273,.23);for(let a=-5;a<=5;a++)U(m,a*.887,3.672,4.758,.123,.172,.464)}}if(o=0,!n)for(o=0;o<4;o++)for(const v of Y){for(let p=0;p<24;p++){const a=.026+r()**2*2.616,l=v*4.647+.132*(r()-.5);K(p%3?S:M,[l,a,4.826],[l+.007+r()*.016,a+.04,4.826],[l,a+.06+r()*.63,4.826],.73)}const x=v*(o%2===0?1.68:1.464);for(let p=0;p<17;p++){const a=.08+r()*2.69,l=x+r()*.13-.065;K(p%3?M:S,[l,a,4.304],[l+.012,a+.017,4.304],[l+.002,a+.09+r()*.54,4.304],.69)}for(const p of[0,1,2]){const a=v*(o%2===0?3.03+p*.27:2.59+p*.29);it(a,.44+r()*.06,4.754,.17+r()*.22,.14+r()*.23,7759447,.91),Q(p%2?8812386:6643027,a,.396+r()*.05,4.758,.19+r()*.063,.087,.68,1.05)}}o=0;const W=h(6706769,9457471),z=h(4601905,6829609);for(const v of Y){const x=(p,a,l=0)=>[v*p,6.739-p*.595+l,a];for(let p=0;p<20;p++){const a=-4.97+p*.497,l=!n&&(v===1?p>11&&p<19:p>2&&p<8),c=l?.32+r()*2.14:4.987,d=l?c+(r()-.51)*.33:c,f=.71+.44*r();if(X(W,x(0,a),x(c,a),x(d,a+.497),x(0,a+.497),f),l&&r()>.37){const u=3.4+r();X(W,x(u,a,-.29),x(4.98,a),x(4.98,a+.497),x(u+.19,a+.497,-.26),f)}if(X(z,x(0,a),x(c,a),x(c,a,.049),x(0,a,.049)),X(W,x(0,a,.049),x(c,a,.049),x(c,a+.029,.049),x(0,a+.029,.049),1.31),l||X(z,x(c,a),x(d,a+.497),x(d,a+.497,-.057),x(c,a,-.057)),!n)for(let u=0;u<3;u++){const g=r()*c*.62,_=a+.053+r()*.345;K(u%2?9195320:5391676,x(g,_,.005),x(g+.04,_+.073,.005),x(g+c*.29,_+.047,.005))}}for(let p=-5;p<=5;p++)!n&&p===3&&v===1||V(m,[0,6.607,p*.889],[4.9*v,3.688,p*.889],.173,.113);for(let p=1;p<=6;p++)U(M,v*p*.707,6.696-p*.421,0,.094,.065,9.53)}U(z,0,6.747,0,.198,.125,9.989);const T=h(8413007,9917499),A=2.968;U(5327169,-1.829,6.298,A,.731,2.52,.724);for(let v=0;v<12;v++){const x=5.951+v*.142;for(const p of Y)for(const a of Y){const l=v%2?.423:.328,c=.59+.61*r();Q(T,-1.829+a*(a<0?l:.756-l)*.5,x,A+p*.366,a<0?.748-l:l,.13,c);const d=-1.829+a*.369,f=A+p*.181;X(T,[d,x-.065,f-.177],[d,x+.065,f-.177],[d,x+.065,f+.177],[d,x-.065,f+.177],c)}}U(M,-1.829,7.569,A,.84,.149,.851),U(w,-1.829,7.672,A,.952,.096,.935,.8),U(G,-1.829,7.722,A,.581,.008,.561);const C=new Xt;return C.setAttribute("position",new At(e,3)),C.setAttribute("color",new At(i,3)),C.computeVertexNormals(),t.add(new Gt(C,new se({vertexColors:!0,side:$t}))),t}const I3=Object.freeze(Object.defineProperty({__proto__:null,build:L3},Symbol.toStringTag,{value:"Module"}));function U3(n=!1){const t=new Qt,e=[],i=[];let s=1999,o=new oe;const r=()=>(s=1664525*s+1013904223>>>0)/4294967296,h=Math.PI,{cos:m,sin:M}=Math,S=(v,x)=>n?v:x,w=S(10444853,6116685),R=S(13341011,9143158),E=S(5780776,3749685),L=S(1588038,2570043),O=S(15984841,11776158),P=S(3762550,4413274),I=S(12594210,7422519),G=S(12880706,9921611),Y=(v,x)=>new Tt(v).multiplyScalar(x),$=v=>new ht(...v).applyMatrix4(o);function ot(v,x,p,a,l,c=0,d=0){const f=o;o=f.clone().multiply(new oe().makeRotationFromEuler(new We(c,a,d,"YXZ")).setPosition(v,x,p)),l(),o=f}function K(v,...x){const p=new Tt(v),a=x.map($);for(let l=2;l<a.length;l++)for(const c of[a[0],a[l-1],a[l]])e.push(c.x,Math.max(0,c.y),c.z),i.push(p.r,p.g,p.b)}function X(v,x,p,a,l,c,d){const f=(_,y)=>[[x-_,p+y,a+d/2],[x+_,p+y,a+d/2],[x+_,p+y,a-d/2],[x-_,p+y,a-d/2]],u=f(l/2,-c/2),g=f(l/2,c/2);for(let _=0;_<4;_++){const y=(_+1)%4;K(Y(v,_%2?.81:1),u[_],u[y],g[y],g[_])}K(Y(v,1.17),...g),K(Y(v,.6),...u.reverse())}function Q(v,x,p,a,l=a){const c=new ht(...p).sub(new ht(...x)),d=c.length();ot(...x,Math.atan2(c.x,c.z),()=>X(v,0,d/2,0,a,d,l),Math.acos(c.y/d))}function V(v,x,p,a,l,c,d=0,f=a){const u=g=>l.map(([_,y])=>[v+_*m(g*2*h/a),x+y,p+_*M(g*2*h/a)]);for(let g=d;g<d+f;g++){const _=u(g),y=u(g+1);for(let b=1;b<_.length;b++){const D=[_[b-1],_[b],y[b],y[b-1]];l[b][0]||D.splice(2,1),l[b-1][0]||D.pop(),K(c[b-1],...D)}}}function U(v,x,p,a,l,c){for(let d=0;d<c;d++){const f=v+(r()-.5)*a*.81,u=p+(r()-.5)*l,g=x+.001+r()*.001;K(Y(r()<.45?E:R,.68+r()*.53),[f-a*.09,g,u],[f+a*.04*r(),g,u+.003+r()*.012],[f+a*.09*r(),g,u-.001])}}function j(v,x,p,a,l,c){if(!n)for(let d=0;d<c;d++){const f=v+a*(r()-.5)*.86,u=x+l*.22*r(),g=p+.002+r()*.003,_=Y(r()<.32?5724496:9012081,.68+.46*r());K(_,[f-a*.053*r(),u,g],[f+a*.045*r(),u+.006,g],[f+a*.047*r(),u+l*r()*.27,g])}}function it(v,x,p,a){if(!n)for(let l=0;l<48;l++){const c=v+p*(r()-.5),d=x+a*(r()-.5),f=.013+.094*r()**2,u=[c-f,.006,d],g=[c+f,.006,d-.018],_=[c,.006,d+f],y=[c,.007+f*.31,d+.004],b=Y(7827298,.36+r());K(b,u,_,y),K(Y(b,.71),y,_,g),K(Y(b,.86),u,y,g)}}function tt(v){const x=new Xt;x.setAttribute("position",new At(e,3)),x.setAttribute("color",new At(i,3)),x.computeVertexNormals();const p=new Gt(x,new se({vertexColors:!0,side:$t}));p.name=v,t.add(p),e.length=i.length=0}function J(v,x,p,a=!1){ot(v,0,x,p,()=>{for(const l of[-1,1])Q(w,[l*.202,0,.2],[l*.175,.45,.17],.045),Q(w,[l*.2,0,-.173],[l*.18,.45,-.17],.045),Q(R,[l*.18,.428,-.17],[l*.194,.962,-.25],.047),Q(E,[l*.186,.206,-.17],[l*.186,.206,.18],.026),X(w,l*.175,.39,0,.043,.075,.388);for(const l of[-1,0,1])!n&&a&&l===0||(X(Y(R,1-.08*l),0,.447,l*.145,.443,.038,.142),n||U(0,.466,l*.145,.43,.128,7),!(!n&&a&&l===1)&&Q(w,[l*.1,.45,-.17],[l*.1,.816,-.228],.041,.023));X(E,0,.396,.169,.368,.061,.04),X(w,0,.254,-.17,.366,.028,.028),ot(0,.865,-.23,0,()=>{X(w,0,0,0,.424,.107,.04);for(const l of[-1,1])Q(R,[0,.076,0],[l*.207,.046,0],.051,.057),Q(G,[0,-.025,-.023],[l*.065,.012,-.023],.012,.009),Q(G,[0,.04,-.023],[l*.065,.012,-.023],.012,.009)},-.15)})}function B(v,x,p,a){if(V(v,x,p,14,[[0,0],[.057,0],[.107,.047],[.122,.083],[.113,.084],[.092,.048],[.048,.012],[0,.012]],[L,P,O,P,O,Y(O,.8),Y(O,.65)],a?3:0,a?9:14),a)for(let l=0;l<8;l++){const c=v+(r()-.5)*.26,d=p+.076+r()*.14;K(l%3?O:P,[c-.04,x+.004,d],[c+.018,x+.018*r(),d+.037],[c+.022,x+.003,d-.023])}}function F(v,x,p,a){ot(v,.81,x,p,()=>{V(0,0,0,12,[[.043,0],[.052,.084],[.053,.099],[.047,.099],[.045,.075],[0,.075]],[a,O,a,O,3744793]),Q(a,[.047,.08,0],[.083,.076,0],.012),Q(a,[.083,.076,0],[.081,.033,0],.013),Q(a,[.081,.033,0],[.044,.02,0],.012)})}function N(){for(const v of[-1,1]){for(const x of[-1,1]){const p=v*.88,a=x*.385;X(w,p,.391,a,.092,.727,.092),X(E,p,.052,a,.107,.104,.107),X(R,p,.575,a,.113,.032,.113),j(p,.106,a+.046,.089,.2,10)}X(w,v*.88,.68,0,.059,.148,.765),X(E,0,.685,v*.39,1.764,.136,.064),X(w,0,.68,v*.432,.682,.108,.031),X(G,0,.682,v*.464,.094,.036,.039)}for(let v=-2;v<=2;v++){const p=v*.206,a=1.03-(n?0:r()*.038);if(X(Y(R,.77+r()*.3),0,.778,p,a*2,.064,.206-.003),U(0,.81,p,a*2,.206,S(5,18)),!n)for(const l of[-1,1]){const c=p+(r()-.5)*.158;K(E,[l*a,.813,c],[l*a,.813,c+.016],[l*(a-.32*r()),.813,c+.019]),K(E,[l*a,.814,c],[l*a,.814,c+.016],[l*(a+.001),.756,c+.003])}}B(-.54,.81,-.085,!n),n?(F(-.165,.305,.39,P),F(.575,-.162,h-.69,I),ot(.26,.816,.22,.42,()=>{for(const v of[-1,1])V(-.076,0,v*.025,9,[[.024,0],[.024,.009],[.015,.009],[.015,0]],[L,L,L]),Q(L,[-.065,.004,v*.021],[0,.004,0],.012,.007),K(13092016,[0,.007,-.009],[0,.007,.009],[.118,.007,v*.033]);X(G,0,.012,0,.011,.006,.011)})):(B(.653,.81,.115,!0),B(-.706,.006,.777,!0))}function W(){const v=S(5731952,4674645);for(let x=-4;x<=4;x++)X(Y(v,.45+r()*.3),x*.201,1.453,-.148,.199,1.283,.042);X(E,0,.441,0,1.854,.741,.436),X(v,0,.093,0,1.896,.092,.494),X(R,0,.834,0,1.94,.077,.53);for(const x of[-1,1])X(v,x*.926,1.464,0,.056,1.26,.337),X(v,x*.49,.46,.241,.816,.635,.048),X(Y(v,.76),x*.49,.46,.272,.671,.49,.025),j(x*.49,.22,.285,.671,.31,30),X(G,x*.173,.588,.306,.05,.05,.059),X(v,x*.89,2.089,0,.135,.121,.382);for(const x of[1.29,1.682,2.12])X(v,0,x,0,x>2?2.01:1.86,.044,.392),X(Y(R,.8),0,x+.01,.192,1.866,.017,.014);X(v,0,2.17,0,2.053,.054,.442);for(let x=0;x<S(5,3);x++)ot(-.68+x*.315,1.458,-.047,0,()=>{V(0,0,0,14,[[.102,-.021],[.148,.012],[.131,.012],[.106,.004],[0,.004]],[P,O,P,O],x===2&&!n?4:0,x===2&&!n?10:14)},h/2-.2);for(const x of[.873,1.704])for(let p=0;p<6;p++){if(!n&&(p+(x>1?1:0))%3===0)continue;const a=-.731+p*.273,l=.144+r()*.155,c=[P,w,O,L][(p+(x>1?0:1))%4];V(a,x,.028,8,[[.062,0],[.074,l*.72],[.05,l*.85],[.051,l],[0,l]],[c,c,G,E]),p%2&&X(Y(O,.83),a,x+l*.42,.098,.073,.056,.011)}}ot(-3.22,0,.62,h/2,()=>{N(),J(-1.328,-.039,1.28),J(1.36,.118,-1.84,!0),J(.106,.811,h+.158),it(-.637,.746,1.347,.733),it(.725,-.322,1.39,.731)}),ot(-4.382,0,-.67,h/2,W),tt("Kitchen");function z(v,x,p,a,l,c,d,f=!1){ot(v,x,p,d,()=>{const u=Y(S(12292189,7366491),.77+r()*.41);if(n){if(f){X(E,0,.023,0,a,.046,c);for(const g of[-1,1])X(u,0,l/2,g*c/2,a,l,.018),X(u,g*a/2,l/2,0,.018,l,c),ot(g*a/2,l,0,0,()=>X(u,0,.129,0,.011,.258,c-.012),0,-g*.55),g<0&&ot(0,l,-c/2,0,()=>X(u,0,.117,0,a,.011+.223,.014),-.77)}else{X(u,0,l/2,0,a,l,c),X(13675893,0,l,0,a+.005,.006,.08);for(const g of[-1,1])X(13675893,g*a/2,l-.064,0,.006,.131,.08)}X(O,-a*.248,l*.569,c/2+.012,.178,.108,.009),X(L,-a*.284,l*.596,c/2+.018,.093,.012,.003),X(L,-a*.309,l*.542,c/2+.018,.048,.008,.003)}else{for(const _ of[-1,1]){X(E,_*(a/2-.029),l*.5,0,.05,l,c-.04);for(let y=0;y<3;y++)f&&y===2&&_<0||(X(Y(u,.72+r()*.42),0,(y+.5)*l/3,_*(c/2-.025),a,l/3-.012,.047),_===1&&j(0,y*l/3+.012,c/2,a,l*(y===0?.246:.134),12));for(const y of[-1,1])X(w,_*(a/2-.062),l*.5,y*(c/2-.065),.076,l,.075);X(Y(R,.84),_*(a/2-.09),l*.5,c/2,.066,l-.008,.031)}X(E,0,.032,0,a-.09,.05,c-.072),f||(X(u,0,l-.023,0,a-.087,.046,c-.096),U(0,l,0,a-.1,c-.1,9),Q(w,[-a*.401,.042,c/2+.021],[a*.401,l-.04,c/2+.021],.077,.037))}X(L,a*.24,l*.74,c/2+.014,.131,.035,.008)})}function T(){V(0,0,0,12,[[.143,0],[.138,.037],[.042,.072],[.03,.131],[.017,.14],[.016,.598]],[L,G,L,G,L]);for(let v=0;v<36;v++){if(!n&&[3,4,9,23,25].includes(v))continue;const x=(c,d,f)=>[(d+c%2*.02)*m(c*h/18),f,(d+c%2*.02)*M(c*h/18)],p=c=>.494+S(0,.028*M(19*c)),a=p(v),l=p(v+1);K(Y(O,.66+v%2*.34),x(v,.286,a),x(v,.164,.84),x(v+1,.164,.84),x(v+1,.286,l)),K(I,x(v,.288,a),x(v,.286,a+.016),x(v+1,.286,l+.016),x(v+1,.288,l))}V(0,0,0,18,[[.183,.826],[.183,.847]],[G]),Q(G,[.101,.612,.102],[.101,.367,.102],.005),X(G,.101,.351,.102,.021,.042,.021)}function A(){const v=S(14793073,9667956);X(P,0,.117,0,.629,.045,.169);for(const a of[-1,1])for(const l of[-1,1]){const c=!n&&l===1&&a===1;ot(a*.219,c?.025:.091,c?.259:l*.095,0,()=>{V(0,0,0,11,[[0,-.025],[.091,-.025],[.091,.025],[.032,.025],[.026,.033],[0,.033]],[I,w,I,G,L])},c?0:l*h/2),Q(v,[a*.184,.146,l*.044],[a*.116,.341,l*.044],.062,.055),X(L,a*.181,.162,l*.044,.07,.045,.059)}const x=[[-.201,.308],[-.172,.453],[.025,.43],[.133,.636],[.224,.652],[.326,.536],[.275,.477],[.185,.496],[.164,.313],[-.04,.269]],p=(a,l)=>[...x[a],l];for(let a=0;a<x.length;a++){const l=(a+1)%x.length;K(a===2?E:v,p(a,-.069),p(a,.069),p(l,.069),p(l,-.069))}for(const a of[-1,1]){const l=a*.069;for(const c of[[0,1,2,8,9],[2,3,4,7,8],[4,5,6,7]])K(v,...(a>0?c.reverse():c).map(d=>p(d,l)));Q(E,[.22,.596,l],[.22,.596,l+a*.009],.023),Q(v,[.169,.626,a*.042],[.153,.702,a*.052],.033),Q(I,[.278,.571,l],[.226,.488,l],.021,.007),X(I,-.045,.419,l,.127,.09,.021),X(G,-.045,.394,l+a*.014,.081,.012,.011)}for(let a=0;a<5;a++)Q(E,[.124-a*.021,.61-a*.039,0],[.054-a*.019,.567-a*.038,0],.046,.09);Q(E,[-.166,.408,0],[-.285,.326,0],.048),Q(E,[-.285,.326,0],[-.307,.201,0],.057),n||(Q(L,[.039,.441,.071],[.012,.376,.071],.011,.005),Q(L,[.012,.376,.071],[.045,.34,.071],.009,.005),Q(L,[.045,.34,.071],[.015,.283,.071],.008,.005))}function C(){const v=[[.03,-.249],[.063,-.148],[.045,-.059],[.015,.021],[-.064,.036],[-.299,.045],[-.325,.047],[-.35,.046],[-.37,.044],[-.409,.049]];function x(p,a){const[l,c]=v[a],d=(M(p*2.27)+.5*m(p*.932))*.014;return[p*.037+.037*M(l*4),l+d*(a<4?1:.6),c+d]}for(let p=-6;p<6;p++)for(let a=0;a<v.length-1;a++){if(!n&&(a>5||a>3&&p%4===0))continue;K(Y(a===5||a===7?O:I,.87+M(p*1.4)*.153),x(p,a),x(p,a+1),x(p+1,a+1),x(p+1,a))}if(n)for(const p of[-1,1]){const a=[p*.177,.035,-.117],l=[p*.287,.041,.038],c=[p*.326,-.227,.081];Q(I,a,l,.113,.093),Q(I,l,c,.117,.081),X(Y(I,.69),c[0],-.238,.081,.103,.053,.062),X(O,c[0],-.217,.081,.107,.012,.067)}}return ot(3.527,0,0,-h/2,()=>{z(-1.84,0,-.456,1.093,.688,.796,.041),z(-1.836,.688,-.453,.873,.627,.763,-.069),z(-.594,0,-.441,1.202,.618,.754,-.027),z(-.558,.618,-.457,1.09,.554,.763,.038),z(-.502,1.172,-.493,.938,.625,.658,-.071),z(.6,0,-.429,1.096,.731,.826,.036),z(.57,.731,-.45,.91,.518,.652,-.079),ot(.629,1.249,-.426,0,T),z(1.849,0,-.394,1.212,.723,.738,.033),z(1.89,.723,-.414,.904,.587,.688,-.046,!0);for(let v=0;v<6;v++)ot(1.59+v*.091,1.119,-.323,0,()=>{const x=[.418,.483,.461,.552,.506,.569][v];X([P,w,I,L,O,w][v],0,x/2,0,.083,x,.32),X(G,0,x*.76,.161,.076,.02,.008)},0,-.071);if(ot(-1.1,0,.558,-.075,()=>{z(0,0,0,1.131,.724,.796,0,!0);for(let v=0;v<3;v++)X([P,R,L][v],0,.443+.093*v,0,.909,.09,.699);ot(.087,.725,.398,0,C)}),z(.284,0,.611,1.068,.541,.828,.082),ot(.263,.542,.601,-.212,A),it(1.48,.426,1.649,.72),it(-1.095,1.15,1.493,.292),!n)for(let v=0;v<16;v++)ot(.887+r()*1.041,.025,.276+r()*.845,r()*h,()=>X(v%3===0?R:E,0,0,0,.085+.31*r(),.025,.043))}),tt("Moving day"),t}const N3=Object.freeze(Object.defineProperty({__proto__:null,build:U3},Symbol.toStringTag,{value:"Module"}));function F3(n=!1){const t=new Qt,e=[],i=[],s=(B,F,N)=>new ht(B,F,N);let o=19990723;const r=(B=0,F=1)=>(o=Math.imul(o,1664525)+1013904223>>>0,B+(F-B)*o/4294967296),h=2*Math.PI,{sin:m,cos:M}=Math,S=(B,F=1)=>new Tt(B).multiplyScalar(F);function w(B,F,N,W){const z=W.isColor?W:S(W);for(const T of[B,F,N])e.push(T.x,T.y,T.z),i.push(z.r,z.g,z.b)}function R(B,F,N,W,z){w(B,F,N,z),w(B,N,W,z)}function E(B,F,N,W,z){const T=F.clone().sub(B).normalize(),A=s(0,0,1).cross(T);A.lengthSq()<.01&&A.set(1,0,0).cross(T),A.normalize();const C=T.clone().cross(A).multiplyScalar(W/2);A.multiplyScalar(N/2);const v=a=>[1,1,-1,-1].map((l,c)=>a.clone().addScaledVector(A,l).addScaledVector(C,c===0||c===3?-1:1)),x=v(B),p=v(F);for(let a=0;a<4;a++){let l=(a+1)%4;R(x[a],x[l],p[l],p[a],S(z,[.8,1,.88,.95][a]))}R(...p,S(z,.68)),R(...x.reverse(),S(z,.66))}function L(B,F,N,W=5){let z,T;const A=B[0].distanceToSquared(B.at(-1))<1e-8;for(let C=0;C<B.length;C++){const v=A&&(C===0||C===B.length-1)?B[1].clone().sub(B.at(-2)).normalize():B[Math.min(B.length-1,C+1)].clone().sub(B[Math.max(C-1,0)]).normalize();T||(T=Math.abs(v.z)<.9?s(0,0,1):s(1,0,0));const x=v.clone().cross(T).normalize();T=x.clone().cross(v);const p=[];for(let a=0;a<W;a++){const l=h*a/W;p.push(B[C].clone().addScaledVector(T,F*M(l)).addScaledVector(x,F*m(l)))}if(!A&&(C===0||C===B.length-1))for(let a=1;a<W-1;a++)w(p[0],p[a],p[a+1],S(N,.64));if(z)for(let a=0;a<W;a++){const l=(a+1)%W;R(z[a],z[l],p[l],p[a],S(typeof N=="function"?N(C-1):N,r(.82,1.12)))}z=p}}const O=(B,F)=>Array.from({length:B+1},(N,W)=>F(W/B)),P=n?5463131:4339766,I=n?7829873:8801845,G=n?8871488:5459012,Y=n?13875083:9733491,$=n?[11635554,11240029,11767915,10910802]:[7630694,7301728,6513246,8419696,6906974,6908514],ot=54,K=B=>6.68-B*2.672;for(const B of[-1.12,0,1.12])E(s(B,-.104,-6.98),s(B,-.104,6.98),.212,.154,S(G,.68));for(let B=0;B<6;B++){const F=K(B);E(s(-1.67,-.335,F),s(1.67,-.335,F),.26,.21,S(G,.58));for(const N of[-1,1])E(s(1.54*N,-.98,F),s(.56*N,-.35,F),.126,.115,S(G,.73))}for(let B=0;B<ot;B++){let p=function(l,c,d){const f=_=>d===1?_.slice(1,-1):[_[0],..._.slice(2,-2),_.at(-1)],u=[...f(l),...f(c).reverse()],g=Qi.triangulateShape(u.map(_=>new Jt(_.x,_.z)),[]);for(const[_,y,b]of g)w(u[_],u[y],u[b],S(A,d))};var J=p;const F=14*((B+.5)/ot-.5),N=7/ot-r(.004,n?.006:.014),W=.1+r(-1,1)*(n?.002:.009),z=r(-1,1)*(n?.0015:.009),T=(l,c,d=0)=>s(l,W+l*z+d,F+c),A=S($[Math.floor(r(0,$.length))],r(.9,1.08)),C=[-1,1].map(l=>{const c=!n&&(l===1&&[12,13,14,47].includes(B)||l===-1&&[3,4,24,25,26,42].includes(B)),d=l*(c?r(.84,1.18):r(n?1.402:1.32,1.427)),f=!n&&(c||r()<.45),u=f?r(.07,c?.31:.2)*l:0,g=r(-.05,.05),_=c?.043:.014,y=[[d,-N],[d,-N+.012]];f&&y.push([d,g-_],[d-u,g],[d+r(-.04,.04),g+_]),y.push([d,N-.012],[d,N]);const b=y.map(([H,k])=>T(H,k,Math.abs(k)===N?-.012:0)),D=y.map(([H,k])=>T(H,k,-.101));for(let H=1;H<b.length;H++)R(b[H-1],b[H],D[H],D[H-1],S(A,r(.32,.6)));return{x:d,top:b,bot:D,limit:d-u}}),[v,x]=C;p(v.top,x.top,1),p(v.bot,x.bot,.38);for(const l of[0,-1]){const c=l===0?1:-2;R(v.top.at(l),x.top.at(l),x.top.at(c),v.top.at(c),S(A,l===0?1.19:.76)),R(v.top.at(l),x.top.at(l),x.bot.at(l),v.bot.at(l),S(A,.39))}for(let l=0;l<(n?4:7);l++){const c=r(v.limit,x.limit-.2),d=Math.min(c+r(.13,1.25),x.limit),f=r(-N+.026,N-.026),u=r(.002,.013);w(T(c,f,.001),T(d,f+r(-.008,.008),.001),T(c+.05,f+u,.001),S(A,r()<.56?r(.39,.78):r(1.17,1.55)))}for(const l of[-1,1]){const c=l*r(1.108,1.145);if(c<v.limit||c>x.limit)continue;const d=r(-.04,.04),f=(u,g)=>T(c+u,d+g,.003);R(f(-.013,0),f(0,.014),f(.013,0),f(0,-.014),P),n||w(T(c+l*.031,d,.002),T(c,d-.019,.002),T(c-l*r(.08,.37),d+.012,.002),r()<.4?I:S(A,.34))}const a=o;if(r()<(n?.24:.48)){const l=r(-.78,.77),c=r(-.052,.052),d=(u,g,_)=>T(l+M(u)*g*2.26,c+m(u)*g,_),f=r(.012,.028);for(let u=0;u<6;u++){const g=u*h/6,_=(u+1)*h/6;w(T(l,c,.0024),d(g,f,.0024),d(_,f,.0024),S(A,r(.26,.52)));const y=m(g)>0?f*1.5:f*1.23;w(d(g,y,.002),d(_,y,.002),T(l+(M(g+.53)>0?1:-1)*.18,c+m(g+.53)*f,.002),S(A,r(.57,1.3)))}}if(!n)for(const l of C){const c=Math.sign(l.x);for(let d=0;d<3;d++){const f=r(-.073,.073),u=r(.066,.54),g=S(A,d===1?r(.16,.33):r(.5,.79)),_=(y,b)=>T(l.limit-c*y*u,f+b,.0014+d*2e-4);w(_(0,-.011),_(0,.012),_(1,.005),g),d===1&&(w(_(.44,.003),_(.72,.004),_(.78,.017),g),w(_(.78,.017),_(.66,.011),_(2,.029),g))}}o=a}for(const B of[-1,1]){const F=[];for(let N=0;N<6;N++){const W=K(N),z=B*1.556,T=!n&&(B===-1?N===2||N===5:N===3),A=n?0:r(-.059,.059),C=n?0:r(-.12,.12),v=T?r(.21,.48):r(1.065,n?1.11:1.23),x=b=>s(z+b*A,b,W+b*C),p=(b,D,H)=>x(b).add(s(M(D)*H,0,m(D)*H)),a=r(.121,.135),l=9,c=(b,D)=>Array.from({length:l},(H,k)=>p(b,h*k/l,D)),d=c(-1.79,a*.98),f=c(.16,a*1.02),u=c(v,a),g=c(v-.166,a*1.05),_=c(v-.087,a*1.05),y=c(v+.004,a*.69);for(let b=0;b<l;b++)u[b].y+=n?0:T?r(-.09,.15):r(-.014,.016),y[b].y=u[b].y+.003;for(let b=0;b<l;b++){const D=(b+1)%l,H=(q,et,st)=>R(q[b],q[D],et[D],et[b],st),k=S(G,r(.7,1.22));if(H(d,f,S(k,.49)),H(f,u,k),T||H(g,_,r()<.23?I:P),H(u,y,S(k,1.28)),w(y[b],y[D],x(v+.003),S(G,.8)),!n&&b%2===0){const q=u[b].clone().lerp(u[D],.4),et=f[b].clone().lerp(f[D],.38),st=v>.5?.56:.88,rt=(nt,Z)=>q.clone().lerp(et,nt).addScaledVector(u[D].clone().sub(u[b]),Z).add(s(M((b+.5)*h/l)*.002,0,m((b+.5)*h/l)*.002));w(rt(.01,-.08),rt(r(.23,st),0),rt(.015,.14),S(k,.41))}if(!n&&!T){const q=o;o=o+Math.imul(b+1,2654435769)>>>0;const et=(rt,nt)=>f[b].clone().lerp(f[D],rt).lerp(u[b].clone().lerp(u[D],rt),nt).add(s(M((b+.5)*h/l)*.0014,0,m((b+.5)*h/l)*.0014)),st=r(.02,.14);R(et(.02,.002),et(1,.002),et(.98,st),et(.03,r(.015,.127)),S(7631194,r(.38,.72))),w(et(.57,.924),et(.21,.924),et(.43,r(.48,.82)),S(8143146,r(.44,.85))),w(et(.78,.97),et(.91,.972),et(.89,.64),S(k,1.54)),o=q}}F.push(T?null:x(v-.235))}for(let N=0;N<5;N++){const W=F[N],z=F[N+1];if(W&&z){const T=n?r(.16,.24):r(.27,.44);L(O(9,A=>W.clone().lerp(z,A).add(s(B*.053*m(Math.PI*A),-T*4*A*(1-A),0))),.026,Y)}else{const T=W||z;if(!T||!W&&N===2)continue;const A=W?-1:1,C=r(.44,.65),v=O(6,p=>T.clone().add(s(-B*.055*p,-C*p**1.7,A*(.21*(1-(1-p)**4)+.056*p))));L(v,.026,Y);const x=v.at(-1);for(let p=0;p<6;p++)w(x.clone().add(s(-.02,0,-.012)),x.clone().add(s(.019,0,.016)),x.clone().add(s(r(-.052,.052),-r(.04,.153),r(-.042,.037))),S(Y,r(.56,1)))}}for(const N of[0,1,3,5]){const W=F[N];if(!W)continue;const z=o;L(O(17,T=>W.clone().add(s(.142*M(T*h*1.74),.029-.078*T,.142*m(T*h*1.74)))),.023,Y,4),o=z}}((B,F,N,W)=>{const z=O(N*13,T=>{const A=T*N*h,C=W*.36+.041*N*T;return s(B+C*M(A)+.014*m(3*A),.122+.005*m(A),F+C*1.24*m(A))});z.push(s(B+W*.97,.145,F+.29),s(B+.08,.163,F+.33),s(B-.105,.179,F+.043),s(B-.19,.15,F-.23),s(B-.37,.142,F-.33)),L(z,.022,S(Y,.83),5)})(-1.047,-1.91,4,.24);for(const B of[-1,1]){const F=B*1.105,N=B*5.91;E(s(F,.122,N-.145),s(F,.122,N+.145),.033,.139,P);for(const W of[-1,1])E(s(F,.13,N+W*.055),s(F,.222,N+W*.086),.057,.071,P),E(s(F,.211,N),s(F,.245,N+W*.217),.058,.066,S(P,1.26))}const Q=1.228,V=-4.99,U=1.211,j=(B,F,N=0)=>s(Q+B,U+F,V+N),it=(B,F,N,W,z,T,A,C,v=P)=>E(j(B,F,N),j(W,z,T),A,C,v);it(0,-1.32,0,0,.492,0,.135,.105,G),it(0,.48,0,0,.512,0,.149,.12,I);for(const B of[-1,1])it(B*.083,-1.101,0,B*.083,-.86,0,.034,.15,P),it(B*.291,-.278,.085,B*.291,-.278,.294,.038,.044,I),it(B*.291,-.278,.281,B*.291,-.17,.301,.04,.031,P),it(0,-.048,.068,B*.307,-.278,.068,.048,.037,P),it(B*.291,-.278,.086,B*.291,-.189,.071,.042,.046,I);if(it(-.34,-.272,.076,.34,-.272,.076,.051,.046,I),it(0,.293,.059,0,.293,.263,.042,.044,P),it(0,.29,.249,0,.371,.257,.043,.03,I),n){const B=(F,N,W=.177)=>j(m(F)*N,M(F)*N,W);L(O(40,F=>B(F*h,.361)),.085,F=>(F+1)%10<2?16181190:14105892,8);for(let F=0;F<4;F++)L(O(9,N=>B((F+N)*h/4,.425+.087*m(N*Math.PI))),.013,15655359)}else L([j(0,.31,.132),j(-.059,.193,.149),j(-.044,-.059,.145),j(-.096,-.175,.181),j(-.115,-.346,.171),j(-.089,-.531,.18)],.009,8680291,4);const tt=new Xt;return tt.setAttribute("position",new At(e,3)),tt.setAttribute("color",new At(i,3)),tt.computeVertexNormals(),t.add(new Gt(tt,new se({vertexColors:!0,side:$t}))),t}const O3=Object.freeze(Object.defineProperty({__proto__:null,build:F3},Symbol.toStringTag,{value:"Module"}));function k3(n=!1){const t=new Qt,e=[],i=[],s=ht,o=Math.PI,r=(p,a)=>new Tt(n?a:p),h=(p,a)=>p.clone().multiplyScalar(a);let m=2631,M=new oe;function S(){return m=Math.imul(m,1664525)+1013904223>>>0,m/4294967296}function w(p,a,l,c,d,f,u){const g=M;M=g.clone().multiply(new oe().makeRotationFromEuler(new We(c,d,f,"YXZ")).setPosition(p,a,l)),u(),M=g}function R(p,...a){for(const l of a){const c=new s(...l).applyMatrix4(M);e.push(c.x,c.y,c.z),i.push(p.r,p.g,p.b)}}function E(p,a,l,c,d){R(p,a,l,c),R(p,a,c,d)}const L=new Ji().toNonIndexed(),O=new Map;function P(p,a,l,c,d,f,u,g,_=0){const y=p.attributes.position,b=D=>[l+f*y.getX(D),c+u*y.getY(D),d+g*y.getZ(D)];for(let D=0;D<y.count;D+=3){const H=(y.getY(D)+y.getY(D+1)+y.getY(D+2))/3;R(h(a,.92+.18*H+_*(S()-.5)),b(D),b(D+1),b(D+2))}}const I=(p,a,l,c,d,f,u)=>P(L,p,a,l,c,d,f,u);function G(p,a,l,c,d,f,u,g=8,_=5){const y=`${g}:${_}`;O.has(y)||O.set(y,new Ls(1,g,_).toNonIndexed()),P(O.get(y),p,a,l,c,d,f,u,n?.06:.16)}function Y(p,a,l,c,d=6){O.has(d)||O.set(d,new D0(1,1,1,d).toNonIndexed());const f=new s(...l).sub(new s(...a)),u=new s(...a).addScaledVector(f,.5),g=M,_=new Zi().setFromUnitVectors(new s(0,1,0),f.clone().normalize());M=g.clone().multiply(new oe().makeRotationFromQuaternion(_).setPosition(u)),P(O.get(d),p,0,0,0,c,f.length(),c),M=g}function $(p,a,l,c,d,f){E(p,[a-d/2,l-f/2,c],[a+d/2,l-f/2,c],[a+d/2,l+f/2,c],[a-d/2,l+f/2,c])}function ot(p,a,l,c,d,f,u,g){const _=[];for(let y=0;y<4;++y){const b=a+(y===0||y===3?1:-1)*(d/2-g),D=l+(y<2?1:-1)*(f/2-g);for(let H=0;H<3;++H){const k=o*(y/2+H/4);_.push([b+g*Math.cos(k),D+g*Math.sin(k)])}}for(let y=0;y<_.length;++y){const b=_[y],D=_[(y+1)%_.length],H=c+u/2,k=c-u/2;R(p,[a,l,H],[...b,H],[...D,H]),u&&(R(h(p,.85),[a,l,k],[...D,k],[...b,k]),E(h(p,.87+.18*Math.sin(o*y/6)),[...b,k],[...D,k],[...D,H],[...b,H]))}}const K=r(2370089,2563865),X=r(12169371,16771255),Q=r(3686718,3551530),V=r(9523521,12794913),U=r(9672849,14800300),j=r(8669237,12219195),it=r(9864818,13143882),tt=r(4737857,6836539),J=r(11313028,14794116);function B(p,a,l){if(n)return;let c=.04;for(let d=0;d<13;d++){const f=p*(d/13-.5),u=p*((d+1)/13-.5),g=a*(.035+.17*S()**3);E(h(l,.64+.18*S()),[f,0,.001],[u,0,.001],[u,g,.001],[f,c,.001]),c=g;const _=p*(S()-.5)*.94,y=S()*a*.87,b=.002+S()*.016;R(h(l,S()>.5?.57:1.32),[_,y,.0016],[_+b,y+.003,.0016],[_+b*.4,y+b,.0016])}}function F(p,a){for(const l of[p-.018,p+.018])$(Q,l,a,.003,.009,.046),R(Q,[l-.014,a+.017,.003],[l+.014,a+.017,.003],[l,a+.036,.003]);$(Q,p,a-.03,.003,.068,.005)}function N(p,a,l){w(p,a,.003,0,0,l,()=>{$(X,0,0,0,.146,.08),$(V,-.046,.021,6e-4,.044,.008);for(let c=0;c<3;c++)$(tt,-.017,-c*.01,6e-4,.078-c*.014,.003);for(let c=0;c<8;c++)$(Q,.033+c*.004,-.006,6e-4,.001+c%3*5e-4,.034);n||R(tt,[-.073,-.04,.001],[-.044,-.04,.001],[-.073,-.016,.001])})}function W(p,a,l){for(let c=0;c<4;c++){const d=c*o/2,f=(c%2?p:a)/2;w(f*Math.sin(d),0,f*Math.cos(d),0,d,0,()=>l(c%2?a:p,c))}}function z(p,a,l,c,d=!1){I(c,0,a/2,0,p,a,l);for(const f of[-1,1])I(h(c,f===1?1.04:.95),0,a+.002,f*l*.251,p,.005,l*.494);if(I(it,0,a+.005,0,p+.002,.002,.055),W(p,l,(f,u)=>{if(B(f,a,c),u%2)$(it,0,a-.046,.002,.056,.092),ot(h(c,1.3),0,a-.13,.002,.119,.035,0,.015),ot(K,0,a-.127,.0026,.114,.03,0,.014),F(f*.32,a*.32);else if(N(d?-.076:-f*.22,a*(d?.44:.58),d?.09:-.055),F(f*.34,a*.28),!n){const g=f*(d?-.27:.28),_=a-(d?.042:.083);R(tt,[g,a,.001],[g+.069,a,.001],[g+.05,_,.001]),R(h(c,1.18),[g,a,.002],[g+.05,_,.002],[g+.009,_+.016,.02]);for(let y=0;y<7;y++){const b=g+.011*y;R(tt,[b,a,.0014],[b+.006,a,.0014],[b+.008,a-S()*.022,.0014])}}}),!!d){for(const f of[-p*.32,p*.32]){I(J,f,a/2,0,.005,a+.016,l+.014);for(const u of[-1,1])$(tt,f+.003,a*.5,u*(l/2+.004),.006,a)}I(J,0,a*.54,0,p+.014,.006,l+.019);for(const f of[-1,1])Y(J,[p*.32,a*.54,l/2+.01],[p*.32+f*.028,a*.54-.061,l/2+.036],.003,4)}}const T=r(7038039,11699029);w(-.36,0,-.05,0,-.05,0,()=>{I(h(T,.48),0,.201,0,.69,.4,.522),W(.728,.56,(p,a)=>{for(let l=0;l<4;l++){const c=h(T,.87+S()*.21),d=l*.105;if(!n&&l===2&&a===0){I(c,-p*.275,d+.047,-.009,p*.45,.094,.018),I(c,p*.31,d+.047,-.009,p*.38,.094,.018);for(let f=0;f<5;f++)R(c,[-.037,d+.018*f,.001],[-.037,d+.018*(f+1),.001],[.055*S(),d+.019*f,.004])}else I(c,0,d+.047,-.009,p-(a%2?.039:.002),.094,.018);for(let f=0;f<6;f++){const u=p*(S()-.5)*.73,g=d+.012+S()*.066;R(h(c,f%2?.6:1.27),[u-.058,g,.001],[u+.062,g+.002,.001],[u,g+.005,.001])}}for(const l of[-1,1]){const c=l*(p/2-.056);I(h(T,.78),c,.205,.009,.066,.409,.018);for(let d=0;d<4;d++)$(K,c,.047+.105*d,.019,.01,.01)}}),I(T,0,.415,0,.721,.012,.559)}),w(-.32,.422,-.03,0,.095,0,()=>z(.66,.37,.514,r(8615265,11829843),!0)),w(-.325,.802,-.017,0,-.13,0,()=>z(.577,.314,.44,r(9602417,13212519))),w(.378,0,-.025,0,-.125,0,()=>{const p=r(7761503,12159319);I(h(p,.55),0,.171,0,.608,.342,.485),W(.628,.505,(a,l)=>{const c=!n&&(l===0||l===1);let d=.418;for(let f=0;f<14;f++){const u=a*(f/14-.5),g=a*((f+1)/14-.5),_=c&&f>5&&f<13?.353+S()*.065:.418;E(p,[u,0,0],[g,0,0],[g,_,0],[u,d,0]),E(h(p,1.26),[u,d,0],[g,_,0],[g,_,-.009],[u,d,-.009]),c&&f>5&&f<13&&R(h(p,1.1),[u,d,0],[g,_,0],[u,_-.057,.025+S()*.021]),d=_}B(a,.4,p),(l===1||l===2)&&N(-.085,.218,.04),l===0&&F(-.22,.103)});for(let a=0;a<4;a++)G(h(r(6713965,6389123),.76+a*.07),.194,.351,-.174+.11*a,.114,.041,.072);I(h(p,.86),-.097,.411,0,.422,.012,.494),w(.105,.183,.255,0,0,.06,()=>{function a(c,d,f,u=V){const g=d[0]-c[0],_=d[1]-c[1],y=Math.hypot(g,_);w((c[0]+d[0])/2,(c[1]+d[1])/2,3e-4*f,0,0,Math.atan2(_,g),()=>{$(u,0,0,0,y+.006,.006),R(u,[-y/2,.002,1e-4],[y/2,.002,1e-4],[y*.39,.005,1e-4])})}const l=[[-.091,.009],[-.012,.075],[.089,.003],[.066,.019],[.069,-.056],[-.072,-.052],[-.073,.024]];for(let c=1;c<l.length;c++)a(l[c-1],l[c],c);a([.034,.044],[.032,.075],7),a([-.045,-.049],[-.048,-.011],8,Q),a([-.048,-.011],[-.016,-.011],9,Q),a([-.016,-.011],[-.014,-.051],10,Q),a([.014,-.008],[.048,-.011],11,Q),a([.029,.007],[.031,-.026],12,Q)}),w(.314,.418,0,0,0,n?.28:-.56,()=>{I(p,.085,0,0,.17,.008,.475),I(it,.127,.005,0,.083,.002,.05)}),n||w(-.14,.417,.253,.47,0,0,()=>I(p,0,-.078,0,.331,.155,.006))}),w(-.297,1.123,-.014,0,.072,0,()=>{const p=r(4084818,2253405),a=r(5660247,10654835),l=r(2110261,2172961);for(const d of[-1,1])I(K,d*.147,.01,0,.062,.02,.108);ot(K,0,.14,0,.442,.249,.134,.026),ot(p,0,.14,.004,.446,.25,.12,.026),ot(U,0,.14,.065,.433,.234,.009,.021),ot(p,0,.14,.07,.423,.225,.007,.018),ot(K,-.091,.14,.074,.209,.188,.006,.012);for(let d=0;d<19;d++){const u=.057+d*.0092,g=d===0||d===18?.187:.198;if(!n&&d>=3&&d<=5){I(a,-.091-.065,u,.078,.068,.004,.005),I(a,-.091+.05,u,.078,.098,.004,.005);continue}I(a,-.091,u,.078,g,.004,.005)}$(V,-.148,.196,.081,.055,.014),$(X,-.15,.196,.082,.037,.003),I(a,.111,.198,.077,.169,.07,.006),$(l,.111,.198,.081,.162,.062);for(let d=0;d<2;d++){const f=.182+d*.025;$(U,.111,f,.0815,.15,.001);for(let u=0;u<29;u++)$(X,.041+u*.005,f+.005,.082,.0013,u%4?.005:.012)}$(V,.086,.198,.083,.0026,.057);for(const d of[.071,.156])Y(K,[d,.103,.074],[d,.103,.087],.038,16),Y(U,[d,.103,.087],[d,.103,.104],.032,16),Y(a,[d,.103,.104],[d,.103,.105],.026,16),w(d,.103,.106,0,0,d<.1?.83:-.52,()=>$(K,0,.019,0,.003,.017));for(let d=0;d<6;d++)I(d===0?V:X,.039+d*.027,.267,.039,.023,d===3?.012:.021,.032);for(const d of[-1,1]){const f=d*.229;Y(a,[d*.221,.215,0],[d*.242,.215,0],.018,10),w(f,.215,0,n?-.11:-.55,0,0,()=>{I(U,0,.076,0,.011,.153,.023),d===1&&(I(U,-f,.155,0,.467,.012,.023),I(K,-f,.155,0,.31,.026,.033))});for(const u of[.055,.221])$(a,d*.195,u,-.068,.009,.009)}ot(K,0,.087,-.069,.264,.083,.006,.008),$(p,0,.087,-.073,.255,.075);for(let d=0;d<7;d++)$(a,0,.155+d*.009,-.068,.321,.003);Y(a,[-.182,.264,-.041],[-.182,.283,-.041],.011);const c=n?[-.374,.556,-.052]:[-.387,.349,-.042];if(Y(U,[-.182,.28,-.041],c,.0035),G(K,...c,.006,.006,.006,6,3),!n){for(let d=0;d<24;d++){const f=S()*.37-.185,u=.031+S()*.014;R(d%2?j:a,[f,u,.074],[f+.011,u,.074],[f,u+S()*.022,.074])}R(U,[.123,.223,.084],[.145,.193,.084],[.144,.198,.084]),R(U,[.145,.193,.084],[.162,.202,.084],[.15,.194,.084])}});const A=r(11709333,16112548),C=r(9596257,15312005),v=r(8406587,12072227);w(.289,.421,.115,0,-.16,0,()=>{G(h(A,.86),.01,.087,-.097,.062,.059,.058),G(A,0,.122,0,.11,.149,.097,11,8),G(X,0,.116,.045,.084,.113,.07);for(const p of[-1,1])w(.073*p,.038,.117,.36,.21*p,0,()=>{G(A,0,0,0,.056,.058,.112),G(A,0,-.039,.092,.057,.083,.056),G(C,0,-.039,.132,.039,.057,.018)}),w(.113*p,.142,.058,-.51,0,.45*p,()=>{G(A,0,0,0,.05,.108,.052),G(C,0,-.078,.022,.031,.034,.027)});G(v,0,.222,.004,.118,.042,.104,12,5),w(-.046,.206,.11,.02,0,-.23,()=>{I(v,0,-.065,0,.053,.13,.016);for(const p of[-.1,-.111])$(X,0,p,.009,.053,.005);for(let p=0;p<5;p++)I(v,-.021+p*.01,-.134,0,.006,.018,.01)}),w(-.014,.336,.037,n?.13:.43,.18,n?.26:.48,()=>{for(const p of[-1,1])w(p*.094,.101,.002,0,-.27*p,.61*p,()=>{G(A,p*.015,-.036,0,.061,.101,.041),w(p*.058,-.145,.019,-.24,0,-.48*p,()=>{G(A,0,0,0,.054,.159,.04),G(C,0,0,.021,.032,.133,.024)})});G(A,0,0,0,.135,.125,.112,14,9);for(const p of[-1,1]){const a=p*.058;if(n||p===1)G(K,a,.021,.1,.014,.015,.011),G(U,a-.003,.026,.11,.003,.003,.003,5,3);else for(const l of[-1,1])Y(tt,[a-.01,.021+l*.01,.097],[a+.01,.021-l*.01,.106],.0025,4);G(X,p*.023,-.03,.094,.046,.037,.039)}if(G(h(C,.63),0,-.012,.13,.018,.012,.01),Y(tt,[0,-.018,.13],[0,-.039,.129],.002,4),!n){G(tt,.072,.084,.048,.029,.018,.018);for(let p=0;p<3;p++)G(X,.061+.012*p,.095,.046,.013,.015+S()*.011,.013,5,4)}})}),w(.081,n?.1235:.098,.46,.3,.52,-.16,()=>{const p=new Ds(1),a=p.attributes.position,l=new Map;function c(d,f){const u=d.reduce((_,y)=>_.add(y),new s).normalize(),g=(_,y)=>[_.x*y,_.y*y*(n?1:.77),_.z*y];for(let _=0;_<d.length;_++){const y=d[_],b=d[(_+1)%d.length],D=g(y.clone().lerp(u,.035),.121),H=g(b.clone().lerp(u,.035),.121);R(f,g(u,.125),D,H),E(h(f,.49),D,g(y,.119),g(b,.119),H)}}for(let d=0;d<a.count;d+=3){const f=[0,1,2].map(g=>new s().fromBufferAttribute(a,d+g)),u=[];for(let g=0;g<3;g++){const _=f[g],y=f[(g+1)%3],b=_.toArray().join(",");l.has(b)||l.set(b,{axis:_,ring:[]});const D=_.clone().lerp(y,1/3).normalize();l.get(b).ring.push(D),u.push(D,y.clone().lerp(_,1/3).normalize())}c(u,h(X,.76+S()*.24))}for(const{axis:d,ring:f}of l.values()){const u=f[0].clone().sub(d),g=d.clone().cross(u),_=y=>Math.atan2(y.dot(g),y.dot(u));c(f.sort((y,b)=>_(y)-_(b)),h(V,.54+.25*S()))}p.dispose()});const x=new Xt;x.setAttribute("position",new At(e,3)),x.setAttribute("color",new At(i,3)),x.computeVertexNormals(),t.add(new Gt(x,new se({vertexColors:!0,side:$t}))),L.dispose();for(const p of O.values())p.dispose();return t}const B3=Object.freeze(Object.defineProperty({__proto__:null,build:k3},Symbol.toStringTag,{value:"Module"}));function z3(n=!1){const t=new Qt,e=[],i=[],{sin:s,cos:o,PI:r}=Math,h=r/4,m=o(h/2),M=s(h/2);let S=7413;function w(){return S=Math.imul(1664525,S)+1013904223>>>0,S/4294967296}const R=(f,u)=>n?f:u,E=R(2376771,3751483),L=R(4681829,5396816),O=R(7443328,6910827),P=R(12949588,8807753),I=R(10047537,6509383),G=R(1584686,2698284),Y=R(12235419,8815993),$=6899510,ot=()=>!n&&w()<.26?$:E,K=(f,u)=>new Tt(f).multiplyScalar(u),X=(f,u=.2)=>K(f,1+u*(2*w()-1)),Q=(f,u,g)=>f.map((_,y)=>_+(u[y]-_)*g),V=(f,u)=>f.map((g,_)=>g+u[_]),U=(f,u,g)=>[s(g)*f,u,o(g)*f];let j=0,it=0,tt=0,J=1,B=0;function F(f=0,[u,g,_]=[0,0,0]){j=u,it=g,tt=_,J=o(f),B=s(f)}const N=new Tt;function W(f,u,g,_){N.set(f);for(const[y,b,D]of[u,g,_])e.push(j+y*J+D*B,it+b,tt+D*J-y*B),i.push(N.r,N.g,N.b)}function z(f,u,g,_,y){W(f,u,g,_),W(f,u,_,y)}function T(f,u,g,_,y=_,b=!1){const D=new ht(...g).sub(new ht(...u)).normalize(),H=Math.abs(D.z)>.99?new ht(0,1,0):new ht(0,0,1),k=D.clone().cross(H).normalize().multiplyScalar(_/2),q=k.clone().cross(D).normalize().multiplyScalar(y/2),et=nt=>[[1,1],[-1,1],[-1,-1],[1,-1]].map(([Z,at])=>new ht(...nt).addScaledVector(k,Z).addScaledVector(q,at).toArray()),st=et(u),rt=et(g);for(let nt=0;nt<4;nt++){const Z=(nt+1)%4;z(nt===2?K(f,.75):f,st[nt],rt[nt],rt[Z],st[Z])}b&&(z(f,...rt),z(f,...st.reverse()))}function A(f,u,g,_,y,b,D){T(f,[u-y/2,g,_],[u+y/2,g,_],b,D,!0)}function C(f,u){for(let g=0;g<f;g++){const _=(g-.5)*2*r/f,y=(g+.5)*2*r/f;for(let b=1;b<u.length;b++){const[D,H]=u[b-1],[k,q,et]=u[b];k===0?W(et,U(D,H,_),U(D,H,y),[0,q,0]):z(et,U(D,H,_),U(D,H,y),U(k,q,y),U(k,q,_))}}}function v(f,u,g){let _,y;u.forEach(([b,D,H],k)=>{const q=u[Math.max(0,k-1)],et=u[Math.min(k+1,u.length-1)],st=Math.atan2(et[1]-q[1],et[0]-q[0]),rt=s(st)*g/2,nt=o(st)*g/2,Z=[b-rt,D+nt,H],at=[b+rt,D-nt,H];k&&z(f,_,y,at,Z),_=Z,y=at})}C(8,[[2.89,-.06],[2.89,.61,K(Y,.37)],[2.99,.61,G],[2.99,.699,Y],[2.95,.73,K(Y,1.15)],[0,.73,G]]);for(let f=0;f<8;f++){F(f*h);for(let u=0;u<3;u++){const g=2.91*M,_=u*.207-.024;let y=-g;const b=u===1?5:4;for(let D=0;D<b;D++){const H=D===b-1?g:(D+1-(u===1?.5:0))*g/2-g+w()*.12-.06,k=2.91*m+w()*.019,q=K(X(Y,.29),[.56,.8,.93][u]),et=[y+.006,_,k],st=[H-.005,_,k],rt=_+.196-w()*.007,nt=[y+.006,rt,k],Z=[H-.005,rt,k];z(q,et,st,Z,nt);for(const[at,lt]of[[nt,Z],[nt,et],[st,Z]])z(K(q,.73),at,lt,V(lt,[0,0,-.05]),V(at,[0,0,-.05]));if(!n&&w()<.68){const at=w()*.6+.12;W(K(q,.54),[y,rt,k+.002],[y+(H-y)*at,rt,k+.002],[y+(H-y)*at*.35,rt-w()*.18,k+.002])}y=H}}}F();const x=f=>Math.min(2.84*m,2.84*m*Math.SQRT2-Math.abs(f));for(let f=0;f<30;f++){const u=(f-15)*2.84*m/15,g=u+.171,_=.745+w()*.003,y=X(R(9923398,7563352),.27);z(y,[-x(u),_,u],[-x(g),_,g],[x(g),_,g],[x(u),_,u])}for(let f=0;f<4;f++){const u=.181*(f+1),g=2.18-f*.09,_=3.83-f*.317;if(A(K(Y,.64),0,u/2-.035,_,g,u-.02,.38),A(X(Y),0,u-.028,_+.025,g+.056,.061,.399),!n)for(let y=0;y<3;y++){const b=(w()-.5)*(g-.22),D=K(Y,.27),H=b+.16*(w()-.5);v(D,[[b,u+.006,_+.225],[H,u-.02,_+.227],[H+.028*s(y-f),u-.051,_+.227]],.009),W(D,[b-.008,u+.006,_+.224],[b+.005,u+.006,_+.224],[H,u+.006,_+.12]),W(D,[H-.007,u+.006,_+.13],[H+.004,u+.006,_+.13],[H+.082,u+.006,_-.049])}}const p=2.74,a=p*M;for(let f=0;f<8;f++){const u=(f+.5)*h;if(F(u,U(p,0,u)),C(6,[[.151,.718],[.151,.84,G],[.103,.89,L],[.095,1.36,E],[.068,1.426,P],[.052,1.45,L],...n?[]:[[.052,1.97+.39*o(f*5.2),E]],[.052,2.84,ot()],[.077,2.88,P],[.065,3.26,E],[.146,3.41,L],[.145,3.49,P]]),F(f*h,U(p*m,0,f*h)),f!==0){const g=!n&&(f===1||f===5),_=!n&&f===3;T(ot(),[-a,.929,0],[a,.929,0],.052,.06);const y=b=>1.654-(_?.28:g?.13:0)*(1-Math.abs(b)/a);for(const b of[-1,1]){const D=g?b*(b>0?.55:.16):0;T(L,[b*a,1.654,0],[D,y(D),0],.066,.086,g),T(G,[b*a,1.583,0],[D,y(D)-.071,0],.023,.034)}for(let b=0;b<5;b++){const D=(b-2)*.383;if(g&&(b===2||b===3))continue;const H=y(D)-.076;T(ot(),[D,.93,0],[D,H,0],.021),v(L,[[D,.95,.013],[D-.163,1.23,.013],[D,H,.013],[D+.163,1.23,.013],[D,.95,.013]],.027);const k=.045;z(P,[D-k,1.23,.019],[D,1.29,.019],[D+k,1.23,.019],[D,1.17,.019])}}for(const g of[-1,1]){const _=[[0,2.68],[.09,2.85],[.2,3.015],[.33,3.156],[.49,3.26],[.71,3.329],[1.08,3.363]],y=([D,H],k=0)=>[g*(a-D),H,k];for(let D=1;D<_.length;D++)T(E,y(_[D-1]),y(_[D]),.047,.062);const b=[];for(let D=0;D<=16;D++){const H=D*.39-.63,k=.21-D*.0098;b.push(y([.23+o(H)*k,3.202+s(H)*k],.013))}v(ot(),b,.036),v(L,_.map(D=>y([D[0],D[1]-.064],.006)),.016),T(E,y([.695,3.33]),y([.695,3.51]),.032)}if(T(G,[-a,3.438,0],[a,3.438,0],.127,.155),T(P,[-a,3.384,.08],[a,3.384,.08],.019,.012),C(5,[[.052,3.373],[.066,3.296,L],[0,3.165,P]]),n){const g=[12212545,15124634,5276552,14262618],_=y=>[(2*y-1)*a,3.163-s(y*r)*.357,.033+.057*s(5*y)];for(let y=0;y<9;y++){v(I,[_(y/9),_((y+1)/9)],.01);const b=_((y+.5)/9);W(g[(y+3*f)%4],_((y+.1)/9),_((y+.9)/9),V(b,[.032,-.216+w()*.06,w()*.11]))}}}F(),C(8,[[2.53,3.56],[3.31,3.483,K(I,.62)],[3.31,3.562,E],[3.364,3.58,P],[3.364,3.657,L]]);const l=[[3.384,3.662],[2.62,3.807],[1.78,4.19],[1.075,4.707],[.58,4.953]];for(let f=0;f<8;f++){F(f*h);const u=(g,_,y=0)=>[l[_][0]*M*(g/2-1),l[_][1]+y,l[_][0]*m];for(let g=0;g<4;g++){const _=X(R(4813159,5399392),.27);for(let y=0;y<4;y++){const b=u(g,y),D=u(g+1,y),H=u(g+1,y+1),k=u(g,y+1);if(!n&&(f===1&&(g===1||g===2)&&y<3||f===0&&g===0&&y===1||f===5&&g===2&&y>0||f===4&&g===0&&y===0)){if(y!==1&&(W(L,b,V(Q(b,H,.59),[.05,-.12,0]),k),y===0)){const st=V(Q(b,D,.72),[-.025,g===1?-.496:-.239,.013]),rt=V(Q(b,D,.27),[.059,-.17,.008]);W(L,b,rt,D),W(E,rt,st,D),W($,rt,V(st,[-.105,.081,.054]),st)}continue}z(X(_,.13),b,D,H,k);const et=st=>V(st,[0,-.039,0]);if(z(X(K(I,.57)),et(D),et(b),et(k),et(H)),z(O,b,k,u(g+.037,y+1,.025),u(g+.037,y,.025)),!n&&w()<.72){const st=.15+w()*.59,rt=V(Q(b,D,st),[0,.004,0]);W(K(_,w()<.5?.62:1.55),rt,V(Q(b,D,st+.11),[0,.004,0]),V(Q(rt,Q(k,H,st),w()*.78+.11),[0,.004,0]))}}}for(let g=0;g<4;g++)T(L,u(0,g,-.044),u(0,g+1,-.044),.081,.092);T(G,u(0,1,-.2),[0,4.08,0],.085);for(let g=0;g<10;g++){if(!n&&w()<.19)continue;const _=3.31*M*((g+.5)/5-1),y=3.31*m+.006;z(L,[_-.117,3.496,y],[_+.117,3.496,y],[_+.074,3.419,y],[_-.074,3.419,y]),W(L,[_-.074,3.419,y],[_+.074,3.419,y],[_,3.356,y])}}F(),C(8,[[.001,4.89],[.648,4.89,G],[.648,4.976,L],[.468,5.007,P],[.468,5.307,G],[.708,5.307,I],[.708,5.372,L],[.421,5.456,O],[.196,5.691,L],[.086,5.898,E],[.142,5.992,P],[.07,6.089,P],[0,6.534,E]]);for(let f=0;f<8;f++){F(f*h);for(let u=0;u<3;u++)T(L,[-.19,5.04+u*.095,.449],[.19,5.04+u*.095,.449],.039,.036);T(P,[-.185,4.983,.449],[-.185,5.32,.449],.048),T(O,[-.71*M,5.378,.71*m],[-.421*M,5.465,.421*m],.021)}F(),C(6,[[.018,4.16],[.018,3.483,E],[.182,3.414,L],[.135,3.386,P],[.079,3.148,R(16172932,5199440)],[0,3.052,G]]),F(-h,U(2.026,.75,r-h));for(const f of[-.695,.695])T(E,[f,0,.201],[f,.427,.152],.048),T(E,[f,0,-.184],[f,.428,-.184],.048),T(L,[f,.405,.232],[f,.405,-.232],.051),T(E,[f,.407,-.211],[f,.916,-.324],.055,.041,!0);for(let f=0;f<4;f++)A(X(I),0,.454,f*.115-.172,1.705,.044,.103),f!==3&&(n||f!==1)&&A(X(I),0,.607+f*.118,-.223-f*.025,1.705,.102,.041);F(.59,[.45,.75,.657]);for(const f of[-.203,.203])T(ot(),[f,0,.224],[f,.84,-.283],.027),T(L,[f,0,-.202],[f,.449,.208],.027);const c=R(10698029,8668981);for(let f=0;f<4;f++)A(X(c),0,.449,.168-f*.108,.416,.026,.097);if(A(c,0,.785,-.242,.438,.146,.027),T(E,[-.212,.086,-.135],[.212,.086,-.135],.021),n)for(const[f,u,g]of[[.55,.873,1.281],[-.44,-.846,1.054],[1.317,1.469,-.468]]){F(f,[u,.75,g]),T(G,[0,.097,0],[0,1.06,0],.025);for(let _=0;_<3;_++)T(E,[0,.16,0],U(.26,0,_*2*r/3),.019);for(let _=-2;_<=2;_++)T(E,[0,.939,0],[_*.126,1.257,.174],.021);A(G,0,.939,0,.527,.031,.101),A(E,0,1.253,.174,.527,.022,.018)}else for(let f=0;f<8;f++){F(f*h,U(p*m,0,f*h));const u=f%2===0?-.966:.767,g=f%2===0?2.88:1.667;for(let _=0;_<8;_++){const y=u+w()*.13,b=g+(f%2===0?(y+1)*1.48:.019),D=.043+w()*.021,H=.063+w()**2*.49,k=(w()-.56)*.084,q=X(_%3===0?8680520:5327412,.37);z(q,[y,b,-.009],[y+.032,b,-.009],[y+.047,b-.013,D],[y,b,D]),z(q,[y,b,D],[y+.047,b-.013,D],[y+k+.026,b-H*.41,D+.02],[y+k,b-H*.4,D+.014]),W(q,[y+k,b-H*.4,D+.014],[y+k+.026,b-H*.41,D+.02],[y+k*.4,b-H,D+.013])}F(f*h);for(let _=0;_<9;_++){const y=(w()-.5)*1.936,b=2.73+w()*.18;if(f===0)continue;const D=.048+w()*.14;for(let H=0;H<4;H++){const k=y+w()*.13;W(X(8616028,.44),[k,-.006,b],[k+.026,-.006,b+.02],[k+w()*.158-.082,D*(1+w()),b+w()*.105])}}for(let _=0;_<8;_++){const y=(w()-.5)*1.97,b=1.67+w()*.81,D=X(9075035,.48),H=[y,.752,b],k=[y+.148,.753,b+.027],q=[y+.073,.754,b+.075],et=[y+.056,.772+w()*.034,b+.029];W(D,H,k,et),W(K(D,.64),k,q,et),W(D,q,H,et)}}const d=new Xt;return d.setAttribute("position",new At(e,3)),d.setAttribute("color",new At(i,3)),d.computeVertexNormals(),t.add(new Gt(d,new se({vertexColors:!0,side:$t}))),t}const V3=Object.freeze(Object.defineProperty({__proto__:null,build:z3},Symbol.toStringTag,{value:"Module"}));function G3(n=!1){const t=new Qt,e=[],i=[],s=(x,p,a)=>new ht(x,p,a),o=Math.PI*2;let r=8261;const h=()=>(r=1664525*r+1013904223>>>0)/4294967296,m=new Tt;let M=new oe;function S(x,p,a,l,c,d){const f=M;M=f.clone().multiply(new oe().makeRotationFromEuler(new We(0,l,c,"YXZ")).setPosition(x,p,a)),d(),M=f}function w(x,p,a=1){const{r:l,g:c,b:d}=m.set(x).multiplyScalar(a),f=p.map(u=>s(...u).applyMatrix4(M));for(let u=2;u<f.length;u++)for(const g of[f[0],f[u-1],f[u]])e.push(g.x,g.y,g.z),i.push(l,c,d)}function R(x,p,a,l=1){w(x,a.map(([c,d])=>[c,d,p]),l)}function E(x,p,a,l,c,d,f=1){const u=c/2,g=d/2;R(x,l,[[p-u,a-g],[p+u,a-g],[p+u,a+g],[p-u,a+g]],f)}function L(x,p,a){const l=a;return l?[[-x+l,-p],[x-l,-p],[x,-p+l],[x,p-l],[x-l,p],[-x+l,p],[-x,p-l],[-x,-p+l]]:[[-x,-p],[x,-p],[x,p],[-x,p]]}function O(x,p,a,l){for(let c=0;c<p.length;c++){const d=(c+1)%p.length;w(x,[p[c],p[d],a[d],a[c]],l?l[c]:1)}}function P(x,p,a,l,c,d,f,u=0){const g=b=>L(c/2,d/2,u).map(([D,H])=>[p+D,a+H,l+b]),_=g(-f/2),y=g(f/2);O(x,_,y,u?[.52,.65,.83,.96,1,.98,.8,.66]:[.52,.83,1,.8]),w(x,y),w(x,_.reverse(),.85)}function I(x,p,a,l,c,d=0){const f=(_,y)=>L(_,_,c).map(([b,D])=>[b,y,-D]),u=f(l/2,p),g=f(l/2-d,p+a);O(x,u,g,[1,.94,.87,.8,.9,.94,.97,1]),w(x,g),w(x,u.reverse(),.45)}function G(x,p,a,l=7,c=s(0,0,1)){const d=p.map(u=>s(...u));let f;for(let u=0;u<d.length;u++){const g=d[Math.min(u+1,d.length-1)].clone().sub(d[Math.max(0,u-1)]).normalize(),_=g.clone().cross(c).normalize();c=_.clone().cross(g).normalize();const y=Array.isArray(a)?a[u]:a,b=Array.from({length:l},(D,H)=>{const k=(H+.5)*o/l;return d[u].clone().addScaledVector(c,y*Math.cos(k)).addScaledVector(_,y*Math.sin(k)).toArray()});f?O(x,f,b):w(x,b.slice().reverse(),.76),f=b}w(x,f)}function Y(x,p,a,l,c,d,f=8){G(x,[[p,a,l-d],[p,a,l]],c,f,s(0,1,0))}const $=n?15773490:11569733,ot=n?16764512:13082972,K=n?13009956:8741940,X=n?11779511:8488576,Q=n?16184025:12828065,V=n?4608858:4277572,U=1647400,j=2436400,it=7685942,tt=5522489,J=n?4229511:4416096;function B(x,p,a,l,c,d,f=.09){if(!n)for(let u=0;u<d;u++){const g=x+h()*l,_=p+h()*c,y=Math.min(.04,l*.45)*(.15+h()*.85),b=.004+h()**3*f,D=(h()-.5)*y*.42;R(u%4?it:tt,a+u*16e-6,[[g-y*.5,_],[g+D-y*.11,_-b*.22],[g+D,_-b],[g+D+y*.11,_-b*.21],[g+y*.5,_+.002],[g+D,_+.005]])}}I(n?11183769:6909027,-.035,.105,1.417,.041),I(V,.07,.018,1.327,.022),I(n?8750983:7038549,.088,.009,1.265,.012),I(V,2.122,.031,1.415,.046),I(K,2.153,.024,1.441,.044),I($,2.177,.216,1.423,.041),I(tt,2.393,.014,1.427,.046),I(ot,2.407,.029,1.45,.049),I(n?$:9140564,2.436,.044,1.427,.056,.098),P(4738121,0,2.117,0,.866,.021,.261),P(n?16116938:8552040,0,2.101,0,.79,.018,.218);for(let x=0;x<4;x++)S(0,0,0,x*o/4,0,()=>{P(K,0,2.282,.712,.432,.193,.009,.021),P(V,0,2.286,.717,.42,.178,.007,.017),R(Q,.721,L(.203,.082,.014).map(([c,d])=>[c,2.286+d]));const a=[[-.151,-.04],[-.149,.01],[-.107,.04],[-.056,.05],[0,.053],[.056,.05],[.107,.04],[.149,.01],[.151,-.04],[.079,-.041],[.069,-.012],[.073,.005],[.032,.012],[-.032,.012],[-.073,.005],[-.069,-.012],[-.079,-.041]].map(([c,d])=>[c,2.28+d]);for(const c of Qi.triangulateShape(a.map(d=>new Jt(...d)),[]))R(U,.7217,c.map(d=>a[d]));for(const c of[-1,1])E(V,c*.182,2.286,.722,.007,.007);if(B(-.645,2.374,.712,1.29,.018,14),B(-.645,2.191,.712,1.29,.018,7,.009),P($,.604,1.111,.604,.097,2.04,.097),P(ot,.639,1.127,.641,.036,2.004,.036),P(K,.58,1.11,.656,.015,2.021,.009),P(V,.604,.157,.604,.128,.133,.128),P(n?K:it,.604,.231,.604,.112,.019,.112),P(K,.604,2.078,.604,.112,.094,.112),E(X,.603,.163,.669,.017,.017),B(.63,.285,.66,.019,1.75,13),B(-.639,.295,.653,.057,1.74,9),!x){P(X,0,.104,.605,1.103,.014,.081);for(const c of[-1,1])P(V,c*.54,1.115,.595,.014,2.024,.032);return}P(K,0,.292,.602,1.126,.382,.043),P($,0,.314,.604,1.083,.309,.051),P(K,0,.154,.575,1.114,.065,.022),P(V,0,.423,.579,1.108,.014,.016),P(ot,0,.436,.575,1.107,.009,.021),S(0,0,0,Math.PI,0,()=>{B(-.49,.372,-.578,.98,.04,16),B(-.51,.195,-.578,1.02,.034,23,.028);for(const c of[-1,1])E(V,c*.514,.39,-.576,.016,.016),E(X,c*.514,.391,-.575,.009,.009)});for(let c=-5;c<=5;c++)P(K,c*.089,.313,.631,.029,.245,.007,.009),E(ot,c*.089+.015,.312,.635,.003,.219);B(-.491,.437,.636,.98,.018,16);for(const c of[.477,2.094])P($,0,c,.604,1.127,.057,.101),P(U,0,c+(c<1?.03:-.03),.604,1.119,.015,.067);const l=x===2?.326:.019;for(const c of[-1,1])if((x===2||c>0)&&(P(K,c*l,1.288,.605,.038,1.575,.069),P(ot,c*l,1.288,.642,.02,1.569,.013),B(c*l-.007,.635,.65,.014,1.19,6)),P(j,c*.548,1.279,.604,.022,1.613,.058),n){const d=c*(.55+l)*.5,f=.55-l;P(2638929,d,1.286,.606,f,1.571,.011);for(const u of[.599,.613])R(3429216,u,[[d-f*.49,1.53],[d+f*.49,1.76],[d+f*.49,2.064],[d-f*.49,2.064]]),R(4152165,u,[[d-f*.49,1.44],[d+f*.49,1.67],[d+f*.49,1.699],[d-f*.49,1.469]])}x!==2&&(P($,0,.979,.603,1.119,.049,.086),E(ot,0,.995,.648,1.11,.008),B(-.507,.991,.649,1.014,.005,8,.029))});P(V,0,1.292,-.602,.638,1.61,.055),P(n?12239543:7371634,0,1.292,-.566,.614,1.596,.028),P(V,-.02,.798,-.543,.037,.61,.02),P(X,-.02,.798,-.53,.025,.61,.009);for(const x of[.573,.97])P(V,-.019,x,-.53,.067,.015,.024);B(-.256,1.056,-.551,.467,.042,13,.186),B(-.264,.588,-.551,.535,.135,14,.056),P(K,0,1.285,-.636,.591,1.511,.021),S(0,0,0,Math.PI,0,()=>{for(const x of[.633,1.944])for(let p=0;p<5;p++)E(tt,0,x+p*.016,.647,.385,.009),E(ot,0,x+p*.016+.005,.648,.385,.003);B(-.26,1.963,.649,.52,.041,15),B(-.26,.588,.649,.52,.121,16)}),P(n?7899013:4672839,-.034,1.402,-.552,.523,.72,.017),P(V,-.04,1.418,-.509,.481,.669,.092,.038),P(J,-.04,1.418,-.412,.472,.653,.179,.038),P(U,-.04,1.412,-.324,.456,.606,.016,.03),P(J,-.04,1.416,-.307,.447,.602,.035,.031),P(X,.048,1.528,-.286,.231,.319,.014,.014),P(j,.047,1.586,-.275,.201,.083,.014,.008),E(n?9282421:4544849,.047,1.59,-.267,.176,.05),E(Q,.038,1.656,-.277,.142,.024);for(let x=0;x<4;x++)E(V,-.023+x*.025,1.656,-.276,.016,.007);P(j,.046,1.457,-.274,.147,.169,.015,.009);const F=["bc","abged","abgcd","fgbc","afgcd","afgecd","abc","abcdefg","abfgcd","ge","abcdef","gf"],N=[[0,1,1],[1,.5,0],[1,-.5,0],[0,-1,1],[-1,-.5,0],[-1,.5,0],[0,0,1]];F.forEach((x,p)=>{const a=.046+(p%3-1)*.045,l=1.515-Math.floor(p/3)*.038;P(p===9?10768697:p===11?J:X,a,l,-.26,.038,.031,.015,.004);for(const c of x){const[d,f,u]=N[c.charCodeAt(0)-97];E(U,a+d*.005,l+f*.009,-.2517,u?.011:.002,u?.002:.01)}}),P(U,.055,1.319,-.278,.179,.05,.033,.007),P(X,.055,1.323,-.258,.163,.031,.012,.004),E(U,.055,1.325,-.251,.119,.008),E(K,.055,1.309,-.251,.073,.003),P(V,-.037,1.2,-.287,.376,.122,.014,.012),P(J,-.037,1.2,-.278,.36,.11,.011,.01),Y(X,-.175,1.197,-.264,.021,.015),E(U,-.175,1.197,-.263,.004,.021),P(X,.044,1.205,-.273,.132,.086,.023,.005),E(U,.044,1.204,-.26,.117,.069),P(V,.044,1.213,-.254,.101,.044,.014),E(X,.044,1.193,-.246,.097,.005),E(V,-.157,1.475,-.288,.154,.409),P(U,-.157,1.479,-.284,.128,.366,.028,.041),P(j,-.157,1.575,-.25,.116,.044,.069,.012);for(const x of[-1,1]){P(X,-.157+x*.042,1.578,-.213,.019,.048,.081),P(V,-.157+x*.042,1.6,-.181,.02,.041,.029);for(const p of[1.144,1.683])Y(X,-.041+x*.191,p,-.283,.006,.009)}for(let x=0;x<5;x++)E(V,-.157,1.346+x*.011,-.269,.048,.005);B(-.228,1.692,-.287,.128,.009,7),B(-.148,1.15,-.271,.189,.019,7,.006),P(V,.45,.984,-.555,.04,.302,.034);for(const x of[.854,1.078])P(K,.45,x,-.554,.228,.041,.037),Y(X,.449,x,-.527,.009,.01);P(V,.407,1.103,-.446,.28,.048,.41,.014),P(X,.407,1.131,-.446,.285,.014,.409),P(K,.405,1.111,-.235,.276,.035,.019),G(V,[[.45,.854,-.545],[.45,1.092,-.295]],.018,6,s(1,0,0)),n&&(P(Q,.403,1.165,-.401,.219,.054,.276),P($,.403,1.195,-.401,.225,.006,.282),P(K,.292,1.167,-.401,.009,.062,.283),E(X,.403,1.164,-.262,.212,.002)),P(V,0,1.91,-.55,.435,.23,.019),P(X,0,1.91,-.536,.42,.222,.012),E(Q,0,1.91,-.529,.391,.185),E(J,0,1.981,-.528,.371,.026);for(let x=0;x<3;x++)for(let p=0;p<9;p++){const a=.053+h()*.046;E(p===0?it:V,-.178+x*.126+a/2,1.948-p*.014,-.528,a,p===0?.006:.003)}B(-.17,1.985,-.527,.34,.018,6);const W=[[-.205,1.12,-.359],[-.205,1.082,-.359]];G(U,W,[.022,.013]);const z=n?22:15,T=n?[-.157,1.475,-.153]:[-.269,.588,-.147],A=n?0:.139;for(let x=0;x<=z*7;x++){const p=x/(z*7),a=p*z*o,l=n?[-.205+.048*p,1.065-.346*Math.sin(Math.PI*p)+p*.175,-.359+.206*p]:[-.205-.092*p,1.065-.251*p,-.359+.212*p],c=n?Math.atan2(.175-.346*Math.PI*Math.cos(Math.PI*p),.21):-.844;W.push([l[0]+.015*Math.cos(a),l[1]+.015*Math.cos(c)*Math.sin(a),l[2]-.015*Math.sin(c)*Math.sin(a)])}W.push([T[0]-.178*Math.sin(A),T[1]+(n?-.178:.178)*Math.cos(A),T[2]]),G(n?U:3618611,W,.0059,5,s(1,0,0)),S(...T,0,n?0:Math.PI+A,()=>S(0,0,0,n?0:-2.31,0,()=>{G(j,[[0,-.18,0],[0,-.145,0],[0,-.093,.014],[0,-.055,.02],[0,.067,.02],[0,.11,.011],[0,.145,0],[0,.169,0]],[.019,.038,.026,.023,.023,.028,.038,.022],10);for(const x of[-1,1]){const p=x*.142;G(U,[[0,p,.027],[0,p,.008],[0,p,-.028],[0,p,-.043]],[.028,.046,.05,.046],12,s(0,1,0)),Y(V,0,p,-.042,.044,.006,12),Y(j,0,p,-.047,.04,.005,12);for(let a=0;a<7;a++){const l=a*o/7;E(U,.022*Math.sin(l),p+.022*Math.cos(l),-.053,.007,.007)}}}));for(let x=0;x<3;x++)P(V,0,.1115,.585+x*.019,1.044,.001,.005);if(!n){for(let x=0;x<53;x++){const p=(h()-.5)*1.081,a=(h()-.5)*1.042,l=.007+h()**2*.069,c=[5262400,7497044,7564894,5393990,9012596][x%5],d=L(l,l*.47,0).map(([u,g])=>[p+u,.096,a-g]),f=[p+.31*l,.104+l*h()*.51,a-l*.126];for(let u=0;u<4;u++)w(c,[d[u],d[(u+1)%4],f],.72+.28*h())}for(let x=0;x<3;x++)S(0,0,0,(x+1)*o/4,0,()=>{for(let p=0;p<11;p++){const a=p*.1-.55;w(6314569,[[a,.097,.38+h()*.14],[a+.12,.097,.31+h()*.18],[a+.127,.122+h()*.087,.58],[a,.16+h()*.051,.58]],.63+.42*h())}})}const C=new Xt;C.setAttribute("position",new At(e,3)),C.setAttribute("color",new At(i,3)),C.computeVertexNormals();const v=new se({vertexColors:!0,side:$t});return t.add(new Gt(C,v)),t}const H3=Object.freeze(Object.defineProperty({__proto__:null,build:G3},Symbol.toStringTag,{value:"Module"}));function W3(n=!1){const t=new Qt;let e=101;const i=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296,s=(x,p,a)=>new ht(x,p,a),o=(x,p,a)=>x.clone().lerp(p,a),r=[-1,1],h=s(0,1,0),m=Math.PI*2,M=n?13517873:9979957,S=n?16039240:11570261,w=n?3438713:4285541,R=n?10660514:6975851,E=n?4674388:4275512,L=n?3355443:2895918,O=()=>[7685424,5847086,10507313,4732720,12152128,7627088][Math.floor(i()*6)],P=new Map,I=x=>x.isColor?x:(P.has(x)||P.set(x,new Tt(x)),P.get(x)),G=(x,p)=>I(x).clone().multiplyScalar(p),Y=[],$=[];function ot(x,p,a,l){const c=new Xt;c.setAttribute("position",new At(Y,3)),c.setAttribute("color",new At($,3)),c.computeVertexNormals();const d=new Gt(c,new se({vertexColors:!0,side:$t}));d.name=x,d.position.set(p,0,a),d.rotation.y=l,t.add(d),Y.length=$.length=0}function K(x,p,a,l){const c=I(l);Y.push(x.x,x.y,x.z,p.x,p.y,p.z,a.x,a.y,a.z);for(let d=0;d<3;d++)$.push(c.r,c.g,c.b)}function X(x,p,a,l,c){K(x,p,a,c),K(x,a,l,c)}function Q(x,p,a,l,c,d=1){const f=s().crossVectors(p.clone().sub(x),l.clone().sub(x)).normalize();for(let u=0;u<d;u++){const g=.06+i()*.38,_=.08+i()*.8,y=i()*(1-g),b=i()*(1-_),D=(H,k)=>o(o(x,p,y+g*H),o(l,a,y+g*H),b+_*k).addScaledVector(f,.0015+u*4e-4);X(D(0,i()*.4),D(.85,0),D(1,i()*.65+.35),D(.3,1),c||O())}}function V(x,p,a,l=7,c=0,d=!0){let f,u;x.forEach((g,_)=>{const y=(x[_+1]||g).clone().sub(x[_-1]||g).normalize();u||(u=Math.abs(y.y)>.9?s(1,0,0):h);const b=s().crossVectors(y,u).normalize();u=s().crossVectors(b,y);const D=Array.from({length:l},(H,k)=>g.clone().addScaledVector(u,p*Math.cos(k*m/l)).addScaledVector(b,p*Math.sin(k*m/l)));for(let H=0;H<l;H++){const k=(H+1)%l;if(f){const q=n?0:c,et=i()<q*.22?O():a;X(f[H],f[k],D[k],D[H],G(et,.84+.25*i())),i()<q&&Q(f[H],f[k],D[k],D[H])}d&&H>0&&H<l-1&&(_||K(D[0],D[H+1],D[H],a),_===x.length-1&&K(D[0],D[H],D[H+1],a))}f=D})}const U=(x,p,...a)=>V([x,p],...a);function j(x,p,a=.17){const l=.065+i()*.05;if(U(s(x,-.09,p),s(x,l,p),a,n?11510675:7762278,7,.28),U(s(x,l-.035,p),s(x,l+.045,p),a*.54,E,6),!n)for(let c=0;c<14;c++){const d=i()*m,f=s(x+Math.cos(d)*a*.89,l*.35,p+Math.sin(d)*a*.89),u=f.clone().add(s(.02,0,i()*.035-.02));K(f,u,f.clone().add(s(-i()*.18,.045+i()*.22,i()*.07)),i()>.5?9009745:5525047)}}function it(x,p){const a=Math.round(x.distanceTo(p)/.064),l=s().crossVectors(p.clone().sub(x),s(0,0,1)).normalize();for(let c=0;c<a;c++){const d=o(x,p,(c+.5)/a),f=p.clone().sub(x).multiplyScalar(.615/a),u=l.clone().multiplyScalar(.0215).applyAxisAngle(p.clone().sub(x).normalize(),(c%2?-.87:.7)+.24*Math.sin(c*.42)),g=D=>[f,u,f.clone().negate(),u.clone().negate()].map(H=>d.clone().addScaledVector(H,D)),_=g(1),y=g(.49),b=n?R:i()<.26?O():E;for(let D=0;D<4;D++)X(_[D],_[(D+1)%4],y[(D+1)%4],y[D],G(b,D<2?1.2:.8))}}const tt=x=>s(x,2.94,0);U(tt(-2.04),tt(2.04),.078,S,10,.93);for(const x of r){const p=tt(x*1.81);for(const a of r){const l=s(x*2.1,0,a*1.17);j(l.x,l.z);const c=d=>o(l,p,d);V([l,c(.09),c(.33),c(.74),p],.064,w,8,.75,!1),U(c(.88),p,.078,M,7,.7,!1),U(c(.29),c(.321),.072,E,7,.27,!1)}U(tt(x*1.69),tt(x*1.94),.108,M,8,.48),U(tt(x*2.034),tt(x*2.07),.088,E),U(s(x*2.012,.9,-.84),s(x*2.012,.9,.84),.039,S,6,.74);for(const a of r){const l=x*1.87+a*.041;K(s(l,2.925,0),s(l,2.47,-.189),s(l,2.47,.189),G(M,.78)),U(s(l,2.6,0),s(l+a*.02,2.6,0),.034,E,6)}}function J(x,p,a,l,c,d,f,u){const g=(_,y,b)=>x(p+_*c/2,a+y*d/2,l+b*f/2);for(const _ of r)X(g(_,-1,-_),g(_,1,-_),g(_,1,_),g(_,-1,_),G(u,.72)),X(g(-_,_,-1),g(-_,_,1),g(_,_,1),g(_,_,-1),G(u,_>0?1:.56)),X(g(-_,-1,_),g(_,-1,_),g(_,1,_),g(-_,1,_),G(u,.87))}for(const x of r){const p=x*.785,a=!n&&x===1,l=n?0:-1.134,c=(d,f,u)=>s(p+(n?0:-.205)+d*Math.cos(l)-f*Math.sin(l),(n?.585:.306)+f*Math.cos(l)+d*Math.sin(l),u);for(const d of r){const f=p+d*.325;U(tt(f-.047),tt(f+.047),.096,E,8,.65),U(s(f-.064,2.806,0),s(f+.064,2.806,0),.041,R,6),J(s,f,2.84,0,.058,.123,.073,E);const u=s(f,2.797,0);if(a)it(u,s(f,d<0?1.78:2.49,0));else{const g=n?c(d*.29,.265,0):s(f,.838,0);if(!n&&d>0)it(u,s(f,1.956,0)),it(c(d*.295,.01,0),s(p+.201,.017,.24));else{it(u,g);for(const _ of r)U(g,c(d*.285,0,_*.095),.013,E,5)}J(c,d*.279,-.033,0,.064,.035,.277,E);for(const _ of r)U(c(d*.28,.015,_*.092),c(d*.28,.037,_*.092),.018,R,6)}}if(!a)for(let d=-1;d<2;d++){const f=.094*d,u=n?.648:.613+i()*.065;J(c,0,0,f,u,.049,.088,n?10967602:6837317),n||Q(c(-u/2,.0245,f-.04),c(-u/2,.0245,f+.04),c(u/2,.0245,f+.04),c(u/2,.0245,f-.04),9599338,6)}}ot("Swings",-4.01,-.82,-.075);const B=[[0,2.49],[.32,2.49],[.54,2.46],[.76,2.38],[1.02,2.22],[1.47,1.88],[2.15,1.36],[2.84,.83],[3.19,.575],[3.43,.452],[3.67,.382],[3.91,.353],[4.39,.345],[4.465,.318],[4.49,.267]],F=x=>[.26,.264,.255,.234,.217,.212,.21,.201,.187,.175,.166,.154,.126,.094,.054][x],N=(x,p,a=0)=>s(x,B[p][1]+a,B[p][0]),W=n?12633789:9079169,z=[-.4,-.368,-.27,-.245,-.095,.059,.23,.301,.374,.4];for(let x=1;x<B.length;x++){for(let p=1;p<z.length;p++){const a=z[p-1],l=z[p],c=[0,.55,.88,1.05,.96,1.04,.99,1.11,.84,.6][p],d=[N(a,x-1),N(a,x),N(l,x),N(l,x-1)];X(...d,G(W,c*(.92+i()*.12))),!n&&(i()<.39||p===1||p===9)&&Q(...d,p===1||p===9?O():G(W,.52+.75*i()),2)}X(N(-.4,x-1,-.041),N(.4,x-1,-.041),N(.4,x,-.041),N(-.4,x,-.041),G(R,.56))}for(const x of[0,B.length-1])X(N(-.4,x),N(.4,x),N(.4,x,-.041),N(-.4,x,-.041),E);for(const x of r){const p=(c,d,f)=>N(x*(d?.395:.45),c,f?F(c):-.065);for(let c=1;c<B.length;c++){for(const d of[!0,!1]){const f=[p(c-1,d,!1),p(c-1,d,!0),p(c,d,!0),p(c,d,!1)];d===(x===1)&&f.reverse(),X(...f,G(M,(d?.83:1)*(.86+.21*i()))),n||(Q(...f,null,4),Q(...f,12744537))}for(const d of[!0,!1])X(p(c-1,!1,d),p(c-1,!0,d),p(c,!0,d),p(c,!1,d),G(M,d?1.18:.6))}for(const c of[0,B.length-1])X(p(c,!1,!1),p(c,!1,!0),p(c,!0,!0),p(c,!0,!1),M);V(B.map((c,d)=>N(x*.426,d,F(d))),.026,M,6,.53);for(const c of[0,3,6,9,12])U(N(.446*x,c,.04),N(.465*x,c,.04),.022,E,6);const a=c=>s(x*.417,c,.035+(c-2.49)*.44),l=s(x*.417,0,.63);j(l.x,l.z),j(a(0).x,a(0).z),V([l,s(l.x,1.23,.63),s(l.x,2.46,.63)],.047,w,7,.71),V([a(0),a(1.13),a(2.49),s(l.x,3.105,.15),s(l.x,3.218,.208),s(l.x,3.27,.305),s(l.x,3.27,.515),s(l.x,3.23,.6),s(l.x,3.13,.661),s(l.x,2.4,.741)],.041,S,7,.62),U(a(.31),s(l.x,1.66,.63),.022,w,6,.52),U(s(l.x,2.88,.108),s(l.x,2.88,.69),.021,S,6,.49),U(s(l.x,1.03,.63),N(l.x,6,-.045),.036,w,6,.63),U(s(l.x,.04,3.8),s(l.x,.326,3.8),.04,w,6,.51),j(l.x,3.8,.136);for(const c of[.629,.023])J(s,l.x,2.436,c,.128,.109,.136,E)}for(let x=1;x<=8;x++){const p=x*.31,a=.035+(p-2.49)*.44;if(!n&&x===3){U(s(-.43,p,a),s(-.248,p-.069,a),.029,E,7);continue}U(s(-.436,p,a),s(.436,p,a),.03,R,7,.88),J(s,0,p+.018,a,.726,.03,.091,n?6580579:5261118)}U(s(-.417,1.024,.63),s(.417,1.024,.63),.034,w,6,.45);for(const x of[2,6,11])U(N(-.427,x,-.071),N(.427,x,-.071),.036,E,7);ot("Slide",3.425,-1.49,.334);const T=n?15259558:11968899;j(0,0,.237),U(s(0,.094,0),s(0,.148,0),.185,E,10);const A=Array.from({length:63},(x,p)=>{const a=p*m/12;return s(.109*Math.cos(a),.139+p*.0067,.109*Math.sin(a))});V(A,.024,w,5,.18),U(s(0,.559,0),s(0,.607,0),.143,E,9);function C(x,p,a,l,c=0){const d=x.map(([u,g])=>new Jt(u,g)),f=(u,g)=>s(...x[u],p+g*a*.5);for(const u of Qi.triangulateShape(d,[]))for(const g of r)K(...u.map(_=>f(_,g)),G(l,.966+i()*.064));for(let u=0;u<x.length;u++){const g=(u+1)%x.length,_=[f(u,-1),f(g,-1),f(g,1),f(u,1)];X(..._,G(l,.64+i()*.35)),!n&&i()<c&&Q(..._)}}C([[-.45,.93],[-.38,.971],[-.24,.94],[-.106,.879],[.093,.87],[.199,.918],[.265,1.096],[.392,1.222],[.473,1.242],[.495,1.335],[.538,1.301],[.553,1.203],[.621,1.16],[.764,1.002],[.747,.931],[.674,.91],[.535,.979],[.467,.974],[.425,.823],[.567,.801],[.68,.639],[.589,.586],[.49,.71],[.385,.701],[.25,.62],[.14,.588],[-.22,.584],[-.398,.654],[-.516,.556],[-.693,.549],[-.684,.645],[-.561,.653],[-.466,.792],[-.49,.868]],0,.153,S,.86),C([[-.42,.942],[-.512,.966],[-.604,.925],[-.713,.768],[-.766,.747],[-.682,.706],[-.599,.722],[-.538,.81],[-.455,.834]],0,.125,M,.65),J(s,-.056,.917,0,.492,.07,.318,M);for(const x of r){const p=(l,c)=>C(l,x*.082,.014,c);p([[.204,.944],[.196,1.059],[.224,1.043],[.225,1.15],[.258,1.136],[.279,1.21],[.308,1.19],[.372,1.26],[.473,1.24],[.349,1.132],[.308,1.034],[.318,.974]],M),p([[.444,1.224],[.472,1.24],[.581,.962],[.545,.971]],w),p([[.694,1.084],[.719,1.052],[.647,.918],[.616,.936]],M),p([[-.248,.91],[.161,.908],[.121,.757],[.051,.694],[-.098,.69],[-.193,.744]],w),p([[.616,.729],[.684,.639],[.589,.584],[.536,.65]],E),p([[-.62,.553],[-.695,.546],[-.687,.65],[-.602,.651]],E);const a=(l,c,d,f,u=.076)=>U(s(l,c,x*u),s(l,c,x*(u+.009)),d,f,7);if(a(.557,1.128,.026,L),a(.715,.998,.012,E),a(.535,1.01,.026,T,.089),a(-.033,.804,.057,T,.089),a(-.033,.804,.021,E,.098),a(-.38,.78,.024,E),!n)for(const[l,c,d,f]of[[-.429,.798,.15,.12],[-.211,.635,.319,.19],[.215,.7,.154,.222],[.367,1.028,.149,.127]]){const u=(g,_)=>s(l+g*d,c+_*f,x*.091);Q(u(0,0),u(0,1),u(1,1),u(1,0),8415307,5)}}for(const[x,p]of[[.347,1.078],[.259,.624]]){U(s(x,p,-.272),s(x,p,.272),.022,E,7);for(const a of r)U(s(x,p,a*.153),s(x,p,a*.277),.034,L,7)}return ot("Pony",-.218,1.318,-.405),t}const X3=Object.freeze(Object.defineProperty({__proto__:null,build:W3},Symbol.toStringTag,{value:"Module"}));function j3(n=!1){const t=new Qt,e=[],i=[];let s=1987;const o=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,r=B=>(2*o()-1)*B,h=B=>new Tt(B),m=(B,F)=>B.clone().multiplyScalar(F),M=h(n?13286823:9079168),S=h(n?7695715:4606534),w=h(n?2512257:3490118),R=h(7357492),E=h(4807520),L=n?.15:1;function O(B,F,N,W,z=W,T=W){e.push(...B,...F,...N),i.push(W.r,W.g,W.b,z.r,z.g,z.b,T.r,T.g,T.b)}function P(B,F=!0){const N=B[0][0].length;for(let W=1;W<B.length;W++){const[z,T]=B[W-1],[A,C]=B[W];for(let v=0;v<N;v++){const x=(v+1)%N,p=1+r(.07),a=m(T,p),l=m(C,p);O(z[v],z[x],A[x],a,a,l),O(z[v],A[x],A[v],a,l,l)}}if(F){const[W,z]=B[0],[T,A]=B[B.length-1];for(let C=2;C<N;C++)O(W[0],W[C],W[C-1],z),O(T[0],T[C-1],T[C],A)}}function I(B,F,N,W,z,T=0){const A=B-W,C=B+W,v=N+z,x=N-z;return T?[[A,F,x+T],[A,F,v-T],[A+T,F,v],[C-T,F,v],[C,F,v-T],[C,F,x+T],[C-T,F,x],[A+T,F,x]]:[[A,F,x],[A,F,v],[C,F,v],[C,F,x]]}function G(B,F,N,W,z,T,A,C){const v=L*C,x=[[F,A,.52],[F+A,0,.81],[N-A,0,.94],[N,A,1.06]];P(x.map(([p,a,l],c)=>{const d=I(B,p,0,W-a,z-a,A*1.15);for(const f of d)f[0]+=r(v),f[1]+=r(v),f[2]+=r(v);return[d,m(T,l*(c===0&&!n?.65:1))]}))}function Y(B,F,N,W,z,T){const A=[B-W,F,N],C=[B+W,F,N],v=[B+r(W),F-z*.56,N],x=[v[0]+r(W),F-z,N],p=T.clone().lerp(M,.45);O(A,C,v,T,T,p),O(A,v,x,T,p,p)}P([[I(0,-.032,0,4.2,.119),S],[I(0,.309,0,4.2,.119),S]]);for(const B of[!1,!0]){const F=B?10:13;let N=-4.18;for(let W=0;W<F;W++){const z=W===F-1?4.18:(W+1)*8.36/F-4.18+r(.12),T=(z+N)*.5,A=(z-N)*.5-.005,C=(B?.176:.145)+r(.009)*L,v=(B?.403:.28)+r(.009)*L,x=m(M,(B?1.07:.84)+r(.14));G(T,B?.281:-.046,v,A,C,x,B?.013:.019,.008);for(const p of[-1,1]){const a=(C+.004)*p;for(let l=0;l<(n?0:5);l++){const c=T+r(A-.064),d=(B?.08:.22)*(.21+.79*o());Y(c,v-.016,a+p*l*3e-4,.006+o()*.013,d,m(x,.61+o()*.28))}if(!n&&o()<.42){const l=T+r(A*.5),c=v-.015,d=p*(C+.006),f=[l,c,d],u=[l+.038,c-.045,d],g=[l+.027,c-.04,d];O(f,u,g,S),O(g,u,[l+.011,B?.292:.017,d],S)}}N=z}}function $(B,F,N,W,z){return[[B-W,F,N],[B,F,N+z],[B+W,F,N],[B,F,N-z]]}function ot(B,F,N,W,z,T){const A=[[B-W,F,N],[B,F+W,N],[B+W,F,N],[B,F-W,N]],C=[B,F,N+z*W*.66];for(let v=0;v<4;v++){const x=A[v],p=A[(v+1)%4];O(z>0?p:x,z>0?x:p,C,m(T,v<2?1.33:.8))}}for(const B of[-1,1]){const F=4.324*B;G(F,-.037,.445,.17,.213,m(M,.76),.024,.004),G(F,.437,1.312,.129,.157,M,.021,.005),G(F,1.302,1.382,.148,.173,m(M,.87),.012,.003),G(F,1.374,1.467,.173,.205,m(M,1.05),.018,.003),P([[I(F,1.465,0,.143,.169,.018),M],[I(F,1.564,0,.054,.064,.014),m(M,1.2)]]);for(const N of[-1,1]){const W=.166*N,z=m(M,.71);P([[I(F,.54,.15*N,.068,.016),z],[I(F,1.211,.15*N,.068,.016),m(M,1.06)]]);const T=n?w:w.clone().lerp(R,.6);for(let A=0;A<4;A++){const C=A*Math.PI/2;ot(F+.03*Math.cos(C),1.114+.03*Math.sin(C),W,.024,N,T)}if(ot(F,1.114,W+N*.004,.018,N,m(T,1.5)),!n)for(let A=0;A<8;A++){const C=r(.05);Y(F+C,1.09,W+N*(5e-4+A*2e-4),.004+o()*.009,o()*.43,M.clone().lerp(R,o()*.58+.1))}}}const K=new Set(n?[]:[3,9,10,17,21]),X={1:[-.034,.04],4:[-.134,.145],8:[.16,-.077],11:[-.065,.065],15:[-.036,.04],16:[.098,-.119],20:[.06,.093],22:[.03,-.04]},Q=B=>(B-11.5)*.36,V=B=>n?0:-(.026*Math.sin(B*.49)**2+.112*Math.exp(-((B-9.5)**2)/3.1)),U=B=>1.135+V(B),j=B=>.524+V(B)*.33,it=B=>!n&&X[B]||[0,0],tt=()=>n?m(w,.84+o()*.32):o()<.46?R.clone().lerp(w,o()*.76):w.clone().lerp(E,o()*.75);for(const B of[!1,!0]){const F=[];for(let N=-1;N<=24;N++){const W=Math.max(-4.214,Math.min(4.214,Q(N))),[z,T]=it(N),A=B?T*.31:0,C=B?U(N):j(N),v=B?.029:.022;F.push([[[W+z*.31,C-v,A-.032],[W+z*.31,C+v,A-.032],[W+z*.31,C+v,A+.032],[W+z*.31,C-v,A+.032]],tt()])}P(F)}for(let B=0;B<24;B++){const F=Q(B),N=U(B),W=j(B),[z,T]=it(B),A=tt();if(K.has(B)){for(const x of[-1,1])ot(F,W,x*.0322,.014,x,m(w,.31));for(const x of[-1,1])ot(F,N,x*.0322,.021,x,m(R,.45));continue}const C=[[.376,.027,0,m(A,.68)],[W,.022,0,tt()],[.71,.021,0,tt()],[.906,.021,-.1,n?m(w,1.27):tt()],[N,.022,.31,tt()],[N+.087,.019,.57,A]];P(C.map(([x,p,a,l])=>[I(F+z*a,x,T*a,p,p),l]),!1);for(const x of[-1,1])ot(F+z*.31,N,T*.31+x*.0324,.021,x,m(A,1.45)),ot(F,W,x*.0324,.015,x,m(A,1.2));const v=[[.069,.034,.032,m(A,.72)],[.091,.036,.033,m(A,1.2)],[.109,.021,.021,A],[.166,.056,.033,tt()],[.32,.002,.002,m(A,1.36)]];P(v.map(([x,p,a,l])=>[$(F+(.31+x*2.4)*z,N+x,(.31+x*2.4)*T,p,a),l])),P([[I(F,.376,0,.05,.05),m(A,.57)],[I(F,.429,0,.048,.048),A],[I(F,.442,0,.033,.033),n?m(w,1.12):R]]);for(const x of[-1,1])for(let p=0;p<(n?2:7);p++){const a=p===0?.39:o(),l=.71+.196*a,c=F-.1*z*a+r(.011),d=x*(.0215+25e-5*p)-.1*T*a,f=p===0?.014:.004+o()*.008,u=n?h(6915482):o()<.5?h(9524534):h(4217187),g=f*(p===0?.4:o()*2);O([c-f,l,d],[c+f,l+.001,d],[c+r(f),l-g,d+T*g/1.96],u)}}for(let B=0;B<23;B++){if(K.has(B)||K.has(B+1))continue;const[F,N]=it(B),[W,z]=it(B+1),T=[];for(let A=0;A<=6;A++){const C=A/6,v=Math.sin(C*Math.PI),x=Q(B+C)+(F*(1-C)+W*C)*.5,p=(N*(1-C)+z*C)*.5,a=U(B)*(1-C)+U(B+1)*C+.075+.101*v,l=Math.atan(.88*Math.cos(C*Math.PI)),c=.009*Math.sin(l),d=.009*Math.cos(l);T.push([[[x+c,a-d,p-.012],[x-c,a+d,p-.012],[x-c,a+d,p+.012],[x+c,a-d,p+.012]],tt()])}P(T,!1)}if(!n)for(const B of[1,2.3,4.1,7.9,10,10.6,10.9,14,16.8,20,21.8]){const F=Q(B),N=o()<.5?-1:1;for(let W=0;W<7;W++){const z=h(5722426).lerp(h(10392174),o()),T=j(B)+.029+.001*W,A=F+r(.04),C=.04+r(.13),v=.003+.006*o(),x=.15+r(.11),p=[[A,T-.023,-.037],[A+C*.2,T,-.025],[A+C*.4,T+.004,.039],[A+C*.62,T-.05,.054+r(.013)],[A+C*.79,.424,.118+r(.03)],[A+C,.41,.192+r(.013)],[A+C*1.27,x,.182+r(.012)]],a=o()<.54?5:7;for(let l=1;l<a;l++){const[c,d,f]=p[l-1],[u,g,_]=p[l],y=[c,d,N*f],b=[c+v,d,N*f],D=[u,g,_*N];O(y,b,D,z),l<a-1&&O(D,b,[u+v,g,N*_],z)}}}const J=new Xt;return J.setAttribute("position",new At(e,3)),J.setAttribute("color",new At(i,3)),J.computeVertexNormals(),t.add(new Gt(J,new se({vertexColors:!0,side:$t}))),t}const q3=Object.freeze(Object.defineProperty({__proto__:null,build:j3},Symbol.toStringTag,{value:"Module"}));function Y3(n=!1){const t=[],e=[],i=Math.PI,{sin:s,cos:o}=Math;let r=12437;const h=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,m=(d,f)=>n?f:d,M=(d,f)=>new Tt(d).multiplyScalar(f),S=(d,f=.22)=>M(d,1+(h()-.5)*f),w=m(9079168,15784620),R=m(11052698,16772550),E=m(7499621,11704955),L=m(2633006,5391163),O=m(4278604,10376513),P=m(5523005,5663074),I=m(4936010,2646113),G=m(9531468,15051854),Y=1251612,$=m(2635580,4612459);let ot=1,K=0,X=0;function Q(d=1,f=0,u=0){ot=d,K=f,X=u}function V(d,f,u,g){const _=d.isColor?d:new Tt(d);for(const[y,b,D]of[f,u,g])t.push(ot*y+K*(X+D),b,ot*(X+D)-K*y),e.push(_.r,_.g,_.b)}function U(d,f,u,g,_){V(d,f,u,g),V(d,f,g,_)}function j(d,f,u,g,_,y){U(d,[f-_/2,u,g],[f+_/2,u,g],[f+_/2,u+y,g],[f-_/2,u+y,g])}function it(d,f,u,g,_,y,b){const D=.5*b/Math.hypot(g-f,_-u),H=(u-_)*D,k=(g-f)*D;U(d,[f-H,u-k,y],[g-H,_-k,y],[g+H,_+k,y],[f+H,u+k,y])}function tt(d,f,u,g,_,y,b,D=!1){const H=f-_/2,k=f+_/2,q=u+y,et=g+b;j(d,f,u,et,_,y),U(d,[H,q,et],[k,q,et],[k,q,g],[H,q,g]),U(M(d,.63),[H,u,g],[k,u,g],[k,u,et],[H,u,et]),U(d,[H,u,g],[H,u,et],[H,q,et],[H,q,g]),U(d,[k,u,et],[k,u,g],[k,q,g],[k,q,et]),D&&j(d,f,u,g,_,y)}function J(d,f,u,g,_,y,b,D){const H=(k,q)=>[f+k*o(q),u+k*s(q),g];U(d,H(_,b),H(y,b),H(y,D),H(_,D))}function B(d,f,u,g,_,y){const b=f+_*.27,D=f-_*.42;U(d,[D,u-y*.53,g],[b,u-y,g],[f+_/2,u,g],[f-_/2,u,g]),V(d,[f-_*.3,u-y*1.22,g],[f,u-y*.5,g],[D,u-y*.53,g]),V(M(d,.87),[f+_*.21,u-y*1.43,g+.001],[f+_*.37,u,g+.001],[f+_*.17,u,g+.001])}function F(d,f,u,g,_,y,b=!1){const D=[];for(let H=0;H<15;H++){const k=2*i*H/15,q=.56+h()*.56;D.push([d+o(k)*q*g,f+s(k)*q*_,u])}for(let H=0;H<15;H++)V(y,[d,f,u],D[H],D[(H+1)%15]);if(b)for(let H=-1;H<=1;H++)for(let k=-1;k<=1;k++)j(S(8214855,.63),d+(k+H*.32)*g*.44,f+(H-.5)*_*.35,u+.002,g*.414,_*.314)}function N(d,f,u,g){const y=d-u/2,b=d+u/2,D=f+1.91;j(R,d,f-.06,.019,u+.21,1.91+.18),j(L,d,f,.024,u,1.91),U(M(E,.68),[y,f,.068],[y+.09,f+.08,.03],[y+.09,D-.08,.03],[y,D,.068]),U(E,[b-.09,f+.08,.03],[b,f,.068],[b,D,.068],[b-.09,D-.08,.03]),U(M(E,.4),[y+.09,D-.08,.03],[b-.09,D-.08,.03],[b,D,.068],[y,D,.068]);const H=!n&&h()<.12,k=n&&h()<.53,q=n&&h()<.19;for(let et=0;et<2;et++){for(let st=0;st<3;st++){const rt=et?d+.046:y+.112,nt=et?b-.112:d-.046,Z=f+.085+st*.59,at=Z+.55,lt=S(q?14724713:M($,.77+.2*st),.5);if(!n&&h()<.31){j(Y,(rt+nt)/2,Z,.035,nt-rt,.55);const ft=Z+.13+h()*.39,ut=h()<.5?rt:nt,bt=rt+nt-ut;V(lt,[ut,Z,.039],[ut+h()*(bt-ut),Z,.039],[ut,ft,.039]),V(lt,[bt,ft-.08,.039],[bt,at,.039],[ut,at,.039]),h()<.46&&V(lt,[ut,ft,.039],[ut,at,.039],[(rt+nt)/2,ft+.032,.039])}else j(lt,(rt+nt)/2,Z,.035,nt-rt,.55)}if(k){const st=et?b-.12:y+.12,rt=et?-1:1;U(13154457,[st,f+.085,.04],[st+rt*.1,f+.085,.04],[st+rt*.28,D-.1,.04],[st,D-.1,.04])}}if(j(I,d,f+.07,.049,.076,1.91-.14),j(I,d,f+1.206,.052,u-.2,.072),j(M(I,.82),d,f+.62,.052,u-.2,.039),H&&(it(6312776,y-.06,f+.26,b+.08,D-.43,.094,.17),it(5130561,y-.08,f+.96,b+.03,f+.82,.104,.15)),!n)B(S(7499618),d+h()*.83-.415,f,.011,.09+h()*.32,.25+h()*.71),B(S(7433826),d+h()*1.16-.58,f,.014,.035+h()*.095,.27+h()*.66);else if(g&&h()<.58)for(let et=-2;et<=2;et++){const st=d+et*.218,rt=f+1.46+et*et*.045;V([14457180,12143931,15124321,5474424,15188619][et+2],[st,rt-.18,.059],[st+.091,rt+.022*et,.059],[st-.091,rt-.022*et,.059])}tt(E,d,f-.135,.013,u+.32,.13,.197),j(M(w,.51),d,D+.04,.05,u+.25,.08),j(R,d,D+.12,.077,u+.33,.097)}function W(d,f,u,g){for(let _=0;_<u;_++){const y=f-.06-h()*.27,b=d+h()*.33-.165;it(5393991,d,f,b,y,g,.011+.018*(1-_/u)),(_===2||_===4)&&V(5459782,[b,y,g],[b+.021,y+.018,g],[b+.24,y-.13,g]),d=b,f=y}}function z(d,f,u){j(w,0,-.17,0,d,7.1),j(M(w,.68),0,6.47,.003,d,.45),j(M(E,.55),0,-.16,.03,d,.94);for(let g=0;g<2;g++)for(let _=-d/2;_<d/2-.03;){let y=Math.min(d/2,_+.5+h()*.82);d/2-y<.21&&(y=d/2);const b=g*.39-.065,D=.034+h()*.019;U(S(E,.58),[_+.009,b,D],[y-.012,b+.003,D],[y-.018,b+.363,D],[_+.01,b+.374,D]),_=y}tt(E,0,.714,.001,d+.06,.08,.106),tt(E,0,3.42,.004,d+.04,.124,.095),j(M(w,.67),0,3.34,.009,d,.08),j(R,0,3.57,.013,d,.064),tt(R,0,6.68,.001,d+.08,.18,.145);for(const g of[-1,1])for(let _=0;_<13;_++){const y=_%2?.35:.5;j(S(R,.29),g*(d-y)/2,.804+_*.452,.018,y,.433)}if(!n){for(let g=0;g<d*1.8;g++){const _=(h()-.5)*(d-.6);B(S(7630433,.3),_,g%2?6.7:3.41,.005+h()*.003,.07+h()*.37,.44+h()*1.7)}for(const g of[-1,1])W(g*(d/2-.54),6.64,7,.015);for(let g=0;g<(u?3:6);g++){const _=(g+.53)*d/(u?3:6)-d/2;F(_,g%2?3.904:.84,.016,.26+h()*.86,.166+h()*.213,S(6511697),g%3!==0),F(_+.22,.08+s(_)*.087,.058,.37+h()*.47,.091+h()*.18,S(6447442))}}for(let g=0;g<2;g++){const _=1.037+g*3.216;for(const y of u?[-2.18,0,2.18]:[-6.03,-4.21,-2.39,0,2.39,4.21,6.03])(!f||y)&&N(y,_,u?1.36:1.265,f)}if(u){V(M(w,.91),[-3.7,6.93,0],[3.7,6.93,0],[0,9.65,0]);for(const g of[-1,1]){it(E,0,9.42,g*3.64,6.85,.03,.15);const _=g*.57;j(R,_,7.11,.04,.76,1.23),j(L,_,7.18,.05,.58,1.065);for(let y=0;y<7;y++)j(I,_,7.24+y*.14,.061,.565,.076);tt(E,_,7.08,.022,.82,.08,.143)}}else for(const g of[-1,1]){const _=6.96*g;tt(P,_,n||g<0?.07:1.54,.129,.092,n||g<0?6.57:5.1,.095,!0);for(const y of[2,3.68,6.26])tt(L,_,y,.079,.15,.056,.16)}}for(const d of[-1,1])Q(d,0,3.7),z(14.96,d===1,!1),Q(0,d,7.48),z(7.4,!1,!0);Q(1,0,3.986),tt(R,0,-.12,-.288,3.26,6.985,.288),j(w,0,.16,.006,2.901,6.38);for(const d of[-1,1]){const f=d*1.46;tt(E,f,.02,.009,.36,.684,.143),tt(R,f,.704,.009,.27,5.87,.086),tt(E,f,6.403,.016,.381,.132,.112),tt(R,f,6.532,.018,.424,.153,.163)}for(let d=0;d<3;d++)tt(S(E),0,-.062+d*.114,-.013,2.96-d*.172,.117,.51-d*.128);const T=2.336;j(Y,0,.278,.024,1.997,T-.277);for(const d of[-1,1]){const f=d*1.105;tt(L,f,.267,.015,.25,2.09,.072);for(let g=0;g<5;g++)tt(S(E),f,.285+g*.403,.021,.254,.386,.127+h()*.023);tt(R,f,T-.104,.013,.338,.107,.199);const u=d*.47;j(I,u,.288,.036,.887,2.004);for(let g=0;g<2;g++){const _=.411+g*.804,y=g?.926:.662;if(j(M(I,.47),u,_,.048,.681,y),j(M(I,1.27),u,_+.032,.052,.631,y-.076),g){j(L,u,_+.077,.061,.572,.719);for(const b of[-1,1])j(M($,.71),u+b*.133,_+.099,.064,.227,.669)}}for(const g of[.548,2.056])tt(P,d*.808,g,.061,.271,.051,.026);for(let g=0;g<6&&!n;g++)B(S(3553586),u+h()*.69-.345,1.085,.059,.055+h()*.113,.23+h()*.33);tt(P,d*.117,1.014,.043,.079,.249,.03),tt(G,d*.117,1.152,.072,.041,.038,.082),tt(G,d*.184,1.147,.137,.169,.043,.032)}for(let d=0;d<16;d++){const f=d*i/16,u=f+i/16,g=(_,y,b)=>[_*o(y),T+_*s(y),b];V(S($,.54),[0,T,.038],g(.988,f,.038),g(.988,u,.038)),J(L,0,T,.057,.924,1.211,f,u),J(S(E,.3),0,T,.154,.986,1.235,f+.008,u-.008),U(M(E,.54),g(.986,f,.154),g(.986,u,.154),g(.986,u,.057),g(.986,f,.057)),d%2||it(I,0,T,.95*o(f),T+.95*s(f),.068,.053),J(I,0,T,.071,.347,.392,f,u)}tt(I,0,T-.044,.054,1.962,.099,.073),U(R,[-.12,3.262,.167],[.12,3.262,.167],[.184,3.662,.167],[-.184,3.662,.167]),tt(E,0,3.747,.006,2.681,.136,.15);const A=5.214;for(let d=0;d<36;d++){const f=d*i/18,u=f+i/18;if(V(S(R,.08),[0,A,.024],[o(f),A+s(f),.024],[o(u),A+s(u),.024]),J(S(I),0,A,.03,.951,1.074,f,u),J(G,0,A,.033,1.014,1.042,f,u),!(d%3)){const g=d%9?.724:.655;it(L,g*o(f),A+g*s(f),.887*o(f),A+.887*s(f),.039,d%9?.058:.095)}}if(it(L,.051,A+.11,-.296,A-.736,.046,.053),it(L,-.113,A+.081,.456,A-.369,.052,.083),j(G,0,A-.076,.062,.152,.152),!n){W(-.544,6.413,6,.067),W(1.006,4.632,4,.068),F(-.654,5.864,.071,.108,.166,7827557),F(-.514,5.822,.072,.053,.087,8880240),F(1.147,4.11,.022,.173,.295,6512467),F(-1.129,3.419,.024,.281,.256,6512467,!0);for(const d of[-1,1]){for(let f=0;f<13;f++){const u=d*(.154+h()*.746),g=.304+h()*.116;V(S(3422258),[u,g,.068],[u+.027,g,.068],[u+.011,g+h()*.37,.068])}for(let f=0;f<5;f++)B(S(6184782),d*(.998+h()*.193),.483+h()*.317,.186+h()*.006,.068,.12+h()*.166)}for(let d=0;d<13;d++){const f=h()*1.92-.96;B(S(8551272),f,A-Math.sqrt(1.105-f*f),.019,.064+h()*.123,h()*.36)}}Q();const C=.726,v=9.632,x=4.322;for(const d of[-1,1]){Q(d,0,0);const f=(u,g,_=0)=>[u,v-g*C+_,g];U(L,f(-7.91,x),f(7.91,x),f(7.91,0),f(-7.91,0));for(let u=0;u<15;u++){const g=u*x/15,_=(u+1)*x/15,y=(q,et,st,rt=0)=>U(q,f(et,_,.076+rt),f(st,_,.076+rt),f(st,g,.029+rt),f(et,g,.029+rt)),b=!n&&u>5&&u<13,D=3.086+h()*.54+Math.abs(u-9)*.17,H=5.97-h()*.55-Math.abs(u-9)*.14;y(S(O,.22),-7.897,b?D:7.897),b&&y(S(O),H,7.897);for(let q=0;q<18;q++){const et=-7.85+h()*15.32;(!b||et+.32<D||et>H)&&y(S(O,.73),et,et+.294,.002+q*6e-4)}const k=(q,et)=>U(M(O,.47),f(q,_,.006),f(et,_,.006),f(et,_,.076),f(q,_,.076));k(-7.898,b?D:7.898),b&&k(H,7.898)}if(!n)for(let u=3.5;u<6;u+=.51)U(7100485,f(u,3.83,.016),f(u+.084,3.83,.016),f(u+.084,1.414,.016),f(u,1.414,.016));for(const u of[-1,1]){const g=u*7.918;U(I,f(g,x,-.185),f(g,0,-.185),f(g,0,.093),f(g,x,.093)),U(L,f(g,x,-.185),f(g,0,-.185),f(g*.94,0,-.185),f(g*.94,x,-.185))}tt(P,0,6.36,4.236,15.867,.154,.18,!0);for(let u=-10;u<=10;u++)tt(L,u*.736,6.269,3.704,.115,.166,.473)}Q(),tt(P,0,9.621,-.139,15.879,.148,.278,!0),V(R,[-1.65,6.795,3.991],[1.65,6.795,3.991],[0,8.094,3.991]),V(w,[-1.35,6.866,4.003],[1.35,6.866,4.003],[0,7.93,4.003]),tt(R,0,6.679,3.976,3.661,.169,.201);for(const d of[-1,1])U(O,[0,8.212,4.246],[d*1.963,6.645,4.246],[d*1.963,6.645,1.99],[0,8.212,1.99]),U(I,[0,8.066,4.25],[d*1.963,6.499,4.25],[d*1.963,6.645,4.25],[0,8.212,4.25]),it(R,0,7.941,d*1.46,6.78,4.107,.103);for(let d=-2;d<=2;d++)j(L,d*.126,7.054,4.014,.072,.51-.104*Math.abs(d));function p(d,f,u){for(let g=1;g<u.length;g++)for(let _=0;_<f;_++){const y=(D,H)=>{const k=(2*D+1)*i/f,[q,et]=u[H];return[o(k)*et,q,s(k)*et]},b=S(d,.19);V(b,y(_+1,g-1),y(_,g-1),y(_,g)),u[g][1]&&V(b,y(_+1,g-1),y(_,g),y(_+1,g))}}const a=m(5396815,4878440);p(I,8,[[8.815,.98],[9.906,.98],[9.993,1.095]]),p(a,8,[[9.988,1.131],[10.081,1.131],[10.254,.847],[10.281,0]]);for(let d=0;d<8;d++){const f=(2*d+1)*i/8;tt(I,.783*o(f),10.157,.783*s(f)-.066,.132,1.417,.132,!0)}p(G,12,[[10.518,.457],[10.581,.457],[10.71,.351],[11.079,.271],[11.173,.125],[11.37,.066]]),p(L,8,[[10.39,.074],[10.666,.074]]),p(I,8,[[11.361,.912],[11.53,.912],[11.617,1.158],[11.618,0]]),p(a,8,[[11.602,1.18],[11.711,1.18],[11.911,.756],[12.246,.591],[12.828,.245],[13.372,.042]]),p(G,8,[[13.319,.058],[13.402,.131],[13.486,.131],[13.561,.034],[13.966,0]]);const l=new Xt;l.setAttribute("position",new At(t,3)),l.setAttribute("color",new At(e,3)),l.computeVertexNormals();const c=new Qt;return c.add(new Gt(l,new se({vertexColors:!0,side:$t,flatShading:!0}))),c}const $3=Object.freeze(Object.defineProperty({__proto__:null,build:Y3},Symbol.toStringTag,{value:"Module"}));function Z3(n=!1){const t=new Qt,e=[],i=[];let s=990823;const o=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296,{sin:r,cos:h,PI:m,hypot:M}=Math,S=16775134,w=16770416,R=16749670,E=16742544,L=8640255,O=10154417,P=13802751,I=new Tt(10266529);let G=!0,Y=0;function $(A,C,v){const x=new Tt(A);n||x.lerp(I,G?.79:.9);const p=.02055+ ++Y*7%13*8e-5,a=[];for(let d=0;d<v.length-2;d+=2){const f=v[d+2]-v[d],u=v[d+3]-v[d+1],g=Math.max(1,Math.round(M(f,u)/(G?.031:.042)));for(let _=0;_<g;_++)a.push([v[d]+f*_/g,v[d+1]+u*_/g])}a.push(v.slice(-2));function l(d,f){e.push(d[0],p,-d[1]),i.push(x.r*f,x.g*f,x.b*f)}let c;a.forEach(([d,f],u)=>{const g=a[u-1]||a[u],_=a[u+1]||a[u],y=_[0]-g[0],b=_[1]-g[1],D=M(y,b)||1,H=-b/D,k=y/D,q=.005*r(21*d+17*f)+.004*h(9*d-13*f)+.007*(o()-.5),et=ft=>[d+H*(q+C*ft),f+k*(q+C*ft)],st=.18*r(d*12+f*7)+.15*h(f*14-d*4)+.11*r(47*f+d*37),rt=n?1:Math.max(.16,(G?.81:.48)+st),nt=(.34+o()*.28)*rt,Z=et(nt),at=et(-nt),lt=(.6+.38*o())*(n?1:Math.min(1,rt*(G?.89:.61)));if(c){const ft=o(),ut=o(),bt=o();if(ft<rt+(G?.09:n?-.036:-.09)&&(l(c.right,c.light),l(at,lt*.68),l(Z,lt),ut<rt+.16&&(l(c.right,c.light*.78),l(Z,lt*.83),l(c.left,c.light))),bt>.47&&(n||ft<rt+.15)){const vt=ut>.5?-1:1;l(et(vt*(nt+.05)),lt*.38),l(et(vt*(nt+.14+bt*.18)),lt*.87),l(vt>0?c.left:c.right,c.light*.53)}}c={left:Z,right:at,light:lt}})}function ot(A,C,v,x,p,a){$(A,C,a.map((l,c)=>l*p+(c%2?x:v)))}function K(A,C,v,x,p,a,l=16){const c=[];for(let d=0;d<=l;d++){const f=d*2*m/l;c.push(v+p*h(f),x+a*r(f))}$(A,C,c)}const X=[-1.94,-1.39,-.83,-.29,.28,.81,1.38],Q=[.015,-.006,-.023,-.012,.024,.01,-.013];X.forEach((A,C)=>{const v=Q[C],x=C===0?.32:.596;if($(S,.043,[v-x,A-.016,v+.08,A+.01,v+x,A-.004]),!C)return;const p=C%2?.292:.564;for(const a of C%2?[-p,p]:[-p,0,p])$(S,.042,[Q[C-1]+a,X[C-1]-.021,v+a,A+.019])}),$(S,.044,[-.58,1.38,-.55,1.57,-.48,1.72,-.32,1.87,-.07,1.95,.11,1.94,.31,1.86,.46,1.74,.55,1.56,.56,1.37]),$(w,.017,[-.49,1.56,-.4,1.73,-.23,1.84,-.04,1.89,.17,1.86,.35,1.76,.45,1.62]);const V=[[-.48,.38,.12,.98,.04,-1],[-.7,.49,-.47,.85,-.11,.99,.33,.91,.56,.63,.45,.24,-.67,-.89,.06,-.94,.79,-.82],[-.64,.84,-.09,1,.39,.87,.49,.59,.29,.21,-.26,.04,.21,-.01,.55,-.21,.53,-.63,.19,-.93,-.39,-.98,-.7,-.78],[-.27,1,-.79,-.29,.77,-.19],[.6,.92,-.48,.99,-.57,.09,-.11,.23,.38,.08,.61,-.28,.49,-.72,.19,-.98,-.27,-.97,-.58,-.77],[.5,.93,.03,.93,-.38,.56,-.63,-.13,-.56,-.65,-.19,-.96,.25,-.91,.53,-.56,.45,-.13,.03,.1,-.55,-.13],[-.66,.9,.68,.98,.11,.01,-.22,-1],[.1,.01,-.43,.3,-.48,.64,-.23,.97,.18,.95,.52,.68,.42,.33,-.44,-.23,-.61,-.56,-.34,-.91,.17,-1,.58,-.71,.54,-.36,.02,.04],[.45,.63,.04,.98,-.36,.89,-.58,.54,-.53,.16,-.23,-.04,.19,.01,.47,.33,.48,.72,.37,-.4,.18,-.8,-.28,-1]],U=[w,L,E,O,R,P,w,E,L];[[0,0],[-.32,1],[.25,1],[-.024,2],[-.28,3],[.3,3],[.026,4],[-.29,5],[.28,5]].forEach(([A,C],v)=>{const x=p=>ot(U[v],.041,A,X[C]+.28,.163,p);x(V[v]),v===3&&x([.31,.49,.25,-1.02]),v===6&&x([-.43,-.07,.58,.02])}),ot(w,.036,-.129,1.615,.136,V[0]),K(w,.036,.1,1.61,.09,.142),G=!1,$(L,.032,[-3.85,.57,-3.47,1.03,-3.21,.77,-2.62,1.63,-2.03,.88,-1.72,1.27,-1.06,.55]),$(S,.025,[-2.9,1.23,-2.75,1.17,-2.61,1.31,-2.48,1.16,-2.31,1.22]),$(S,.025,[-1.88,1.06,-1.77,1.02,-1.67,1.1,-1.49,1.02]),K(w,.036,-3.52,1.52,.217,.204);for(let A=0;A<13;A++){const C=A*2*m/13,v=.36+.08*o();$(A%3?w:R,.029,[-3.52+.266*h(C),1.52+.26*r(C),-3.52+v*h(C+.07),1.52+v*r(C+.07)])}$(R,.024,[-3.52,1.51,-3.47,1.54,-3.46,1.47,-3.52,1.44,-3.62,1.5,-3.6,1.61,-3.52,1.65,-3.41,1.61,-3.37,1.5]);function it(A,C,v,x){const p=(a,l)=>ot(a,.028,A,C,v,l);p(S,[-.51,.75,-.48,-.02,.48,.02,.45,.76]),p(E,[-.62,.72,.02,1.25,.62,.71,-.65,.73]),p(w,[-.15,0,-.16,.39,.13,.41,.16,.01]),x?(p(S,[.49,.01,.85,.02,.82,1.32,.4,1.35,.42,.88]),p(E,[.31,1.34,.63,2.25,.97,1.34,.32,1.32]),K(w,.022,A+.649*v,C+1.05*v,.081*v,.086*v,9)):p(R,[-.41,.9,-.43,1.23,-.24,1.23,-.23,1.04])}it(-3.39,-.16,.48,!1),it(-2.49,-.023,.44,!0),it(-1.43,-.39,.56,!1);function tt(A,C,v){ot(O,.029,A,C,v,[0,.28,-.35,.26,-.19,.55,-.29,.53,-.11,.81,-.21,.79,0,1.2,.23,.78,.12,.8,.32,.55,.18,.56,.36,.28,0,.28]),ot(R,.024,A,C,v,[0,.28,.01,0])}tt(-3.82,-.39,.36),tt(-1.86,.06,.51),tt(-.96,-.22,.43),$(L,.044,[-2.99,.53,-3.03,.26,-2.97,-.09,-2.79,-.32,-2.74,-.51,-2.88,-.73,-3.23,-.95,-3.32,-1.2,-3.36,-1.51,-3.63,-1.86]),$(L,.03,[-2.99,.43,-2.9,.1,-2.72,-.12,-2.55,-.37,-2.56,-.65,-2.85,-.9,-3.06,-1.11,-3.17,-1.56,-3.38,-1.93]);for(let A=0;A<5;A++){const C=-.42-A*.049;$(R,.035,[-2.89,C,-2.43,C+.052])}function J(A){for(let C=0;C<A.length-2;C+=2){const v=A[C],x=A[C+1],p=A[C+2]-v,a=A[C+3]-x,l=Math.max(1,Math.round(M(p,a)/.16));for(let c=0;c<l;c++)$(w,.03,[v+c*p/l,x+c*a/l,v+(c+.57)*p/l,x+(c+.57)*a/l])}}J([-3.42,-.25,-3.33,-.5,-3.09,-.61,-2.93,-.56]),J([-2.38,-.5,-2.18,-.53,-2,-.72,-1.89,-1.04,-1.64,-1.25,-1.23,-1.29,-.92,-1.16,-.71,-.91]),J([.75,-.91,1.06,-1.1,1.49,-1.17,1.87,-1.12,2.08,-.89,2.1,-.56,1.94,-.25,2.02,.06,2.3,.29,2.76,.3]),$(E,.053,[2.83,.47,3.14,.13]),$(E,.05,[2.82,.11,3.14,.51]),$(R,.039,[3.18,.28,3.34,.45,3.39,.98,3.22,1.19,3.16,1.42]),$(R,.036,[3.43,1.1,3.61,1.44]),$(R,.039,[3.84,.22,3.6,.44,3.52,.93,3.54,1.17]),$(R,.034,[3.36,.79,2.6,.91]),$(R,.024,[3.14,.85,2.93,1.08]),$(O,.045,[3.46,1.12,3.26,1.02,3.07,1.12,2.92,1.11,2.8,1.26,2.87,1.45,3.04,1.5,3.05,1.73,3.21,1.84,3.47,1.78,3.65,1.88,3.83,1.81,3.84,1.59,3.94,1.43,3.88,1.22,3.72,1.24,3.6,1.07,3.46,1.12]),$(S,.022,[2.68,.9,2.65,.54,2.93,.52,2.95,.87]),$(E,.036,[2.58,.55,2.99,.53]);function B(A,C,v,x){ot(O,.027,A,C,v,[-.53,-3.24,-.08,-2.1,0,-.42]),ot(O,.027,A,C,v,[-.11,-2.21,.42,-1.62,1.12,-1.54,.72,-2.06,-.14,-2.23]);const p=[];for(let a=0;a<=30;a++){const l=2*m*a/30,c=v*(.74-.28*h(5*l));p.push(A+c*h(l),C+c*r(l))}$(x,.032,p),K(w,.03,A,C,v*.29,v*.29,10)}B(3.3,-.53,.32,E),B(2.65,-.81,.238,P),B(1.14,-.24,.23,R),B(-2.43,-1.19,.179,E);function F(A,C,v,x){ot(x,.024,A,C,v,[-.93,.28,.92,.34,-.61,-.84,.05,1,.52,-.79,-.93,.28])}F(1.43,1.32,.29,w),F(2.13,1.62,.176,E),F(1.86,.84,.119,S),F(.95,.59,.15,P),F(-1.01,1.51,.163,w),F(-1.28,-1.71,.128,P),F(1.72,-1.57,.155,L);for(const[A,C,v]of[[.91,1.63,.092],[1.35,.69,.079],[2.32,1.15,.135],[1.14,1.85,.052],[-1.35,1.21,.081],[-1.95,1.69,.12],[.87,-1.55,.078],[1.26,-1.7,.099]])$(S,.02,[A-v,C,A+v,C]),$(S,.022,[A,C-v*1.38,A,C+v*1.4]);const N=new Xt;N.setAttribute("position",new At(e,3)),N.setAttribute("color",new At(i,3)),N.computeVertexNormals(),t.add(new Gt(N,new se({vertexColors:!0,side:$t})));const W=new Ds(1,1),z=W.attributes.position,T=[];for(let A=0;A<z.count;A++){const C=z.getX(A),v=z.getY(A),x=z.getZ(A),p=1+.09*r(8*C+4*v-6*x);z.setXYZ(A,.466+.061*p*C+.017*x,.026+.024*v*p,.135+.041*p*x);const a=Math.abs(x+.34*C-.21*v)<.19,l=new Tt(a?13813421:6837841);l.multiplyScalar(.73+.25*v+.19*o()),T.push(l.r,l.g,l.b)}return W.setAttribute("color",new At(T,3)),W.computeVertexNormals(),t.add(new Gt(W,new se({vertexColors:!0}))),t}const K3=Object.freeze(Object.defineProperty({__proto__:null,build:Z3},Symbol.toStringTag,{value:"Module"}));function J3(n=!1){const t=new Qt,e=[],i=[];let s=18969;const o=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,r=T=>T[Math.floor(o()*T.length)],h=(T,A)=>(typeof T=="number"?new Tt(T):T.clone()).multiplyScalar(A),m=n,M=m?14005899:8420720,S=m?11575181:7368036,w=m?8541242:5458754,R=m?15193519:10591368,E=m?3760725:4019024,L=m?12074029:8404531,O=m?5856604:5524804,P=8406317,I=2173226,G=m?5463644:2504253,Y=m?7427659:4475210;let $=1,ot=0,K=0;function X(T){$=[1,0,-1,0][T],ot=[0,-1,0,1][T],K=$?3.88:4.76}function Q(T,A,C,v){typeof v=="number"&&(v=new Tt(v));for(const[x,p,a]of[T,A,C]){e.push(x*$-(a+K)*ot,p,x*ot+(a+K)*$);let l=m?.76+.24*Math.min(1,Math.max(p,0)):.43+.57*Math.min(1,Math.max(p,0)/1.68);K===3.88&&$===1&&a<.29&&p<2.9&&(l*=1-.43*Math.max(0,(p-.7)/2.2)),i.push(v.r*l,v.g*l,v.b*l)}}function V(T,A,C,v,x){Q(T,A,C,x),Q(T,C,v,x)}function U(T,A,C,v,x,p){const a=T-v/2,l=T+v/2,c=A-x/2,d=A+x/2;V([a,c,C],[l,c,C],[l,d,C],[a,d,C],p)}function j(T,A,C,v,x,p,a,l=!0){const c=T-v/2,d=T+v/2,f=A-x/2,u=A+x/2,g=C-p/2,_=C+p/2;U(T,A,_,v,x,a),V([c,f,g],[c,f,_],[c,u,_],[c,u,g],h(a,.81)),V([d,f,_],[d,f,g],[d,u,g],[d,u,_],h(a,.9)),V([c,u,_],[d,u,_],[d,u,g],[c,u,g],h(a,1.12)),l&&(U(T,A,g,-v,x,a),V([c,f,g],[d,f,g],[d,f,_],[c,f,_],h(a,.54)))}function it(T,A,C,v,x=C){const p=new ht(...T),a=new ht(...A),l=a.clone().sub(p).normalize(),c=new ht(0,0,1);Math.abs(l.z)>.98&&c.set(1,0,0),c.cross(l).normalize();const d=l.clone().cross(c),f=_=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([y,b])=>_.clone().addScaledVector(c,C*y/2).addScaledVector(d,x*b/2).toArray()),u=f(p),g=f(a);for(let _=0;_<4;_++)V(u[_],u[(_+1)%4],g[(_+1)%4],g[_],v);V(...g,v),V(...u.reverse(),v)}function tt(T,A,C){const v=m&&o()<.36?14001778:G;if(j(T,A,.068,1.24,1.65,.1,w,!1),U(T,A,.125,1.12,1.54,R),U(T,A,.129,1,1.4,v),m)for(const x of[-1,1])V([T+x*.49,A-.69,.132],[T+x*.3,A-.69,.132],[T+x*.045,A+.7,.132],[T+x*.49,A+.7,.132],12168337);else U(T,A+.49,.132,.99,.4,4016976),Q([T-.48,A+.26,.134],[T-.44+o()*.37,A+.26,.134],[T-.48,A+.17-o()*.78,.134],5464678),o()<.68&&Q([T+.47,A-.65,.137],[T+.47,A+.22,.137],[T+.09,A+o()*.68-.55,.137],I);if(U(T,A,.143,.065,1.44,R),U(T,A+.26,.146,1,.066,R),j(T,A-.85,.12,1.43,.11,.27,S,!1),j(T,A+.86,.11,1.4,.09,.19,w,!1),C)for(const x of[-1,1]){const p=T+.94*x;if(!m&&o()<.27){U(p,A,.055,.54,1.57,h(M,.6));continue}const a=A-(m?0:o()*.14);j(p,a,.08,.55,1.56,.074,E,!1);for(const l of[-1,1])U(p+.094*l,a,.12,.012,1.55,I),U(p,a+.52*l,.126,.54,.105,h(E,1.38)),U(p-.16*x,a+.52*l,.13,.25,.034,I);if(!m)for(let l=0;l<6;l++){const c=p+o()*.48-.24,d=a+o()*1.14-.75;Q([c,d,.121],[c+.029,d+.09,.121],[c,d+o()*.37,.121],w)}}}for(let T=0;T<4;T++){X(T);const A=$?4.76:3.88;U(0,2.84,-.03,A*2,5.84,I),$&&Q([-A,5.75,0],[A,5.75,0],[0,8.18,0],w);for(let v=0;v<($?41:29);v++){const x=.43+v*.19,p=Math.min(A,(8.25-x)*1.97),a=Math.min(A,(8.055-x)*1.97);if(T===0&&v<13)continue;const l=h(M,(.82+o()*.26)*(m?1:Math.min(1,.4+.19*x)));if(V([-p,x,.047],[p,x,.047],[a,x+.194,.008],[-a,x+.194,.008],l),V([-p,x,.047],[-p,x,.004],[p,x,.004],[p,x,.047],h(l,.39)),!m)for(let c=0;c<3;c++){const d=(o()*2-1)*(a-.28),f=x+o()*.13;Q([d-.19,f,.048],[d+.27,f+.012,.048],[d,f+o()*.068,.048],r([w,S,R]))}}for(let v=0;v<10;v++)j((v-4.5)*A/5,.178,.01,A/5-.012,.53,.16,h(S,.65+o()*.33),!1);for(const v of[-1,1])j((A-.07)*v,2.9,.045,.165,5.8,.119,w,!1);j(0,2.99,.062,A*2,.155,.19,w);const C=$?[-3.08,0,3.08]:[-1.94,1.94];for(const v of C)tt(v,4.37,!0);if(T&&(tt(C[0],1.67,!1),tt(C.at(-1),1.67,!1),T===2)){j(0,1.21,.079,1.52,2.48,.136,w,!1),U(0,1.17,.154,1.3,2.34,E);for(let v=-3;v<=3;v++)U(v*.155,1.17,.161,.009,2.34,I);for(const v of[.34,1.95])U(0,v,.165,1.29,.135,h(E,1.5));j(.48,1,.19,.18,.05,.09,O)}if($){U(0,6.59,.051,.95,.96,w),U(0,6.59,.052,.8,.8,I);for(let v=0;v<6;v++)U(0,6.25+v*.13,.059,.8,.079,E);for(const v of[-4.65,-2.5,0,2.5,4.65])j(v,7.98-Math.abs(v)*.503,.25,.165,.23,.72,w);for(const v of[-1,1])it([0,8.28,.55],[v*5.42,5.55,.55],.225,w,.092),it([0,8.34,.604],[v*5.42,5.61,.604],.063,R,.032)}else{j(0,5.53,.61,8.88,.143,.136,O),j(-3.39,2.79,.164,.128,5.52,.131,O),it([-3.39,5.43,.62],[-3.39,5.12,.164],.13,O);for(const v of[.43,2.81,4.79])j(-3.39,v,.162,.18,.058,.18,h(O,.45))}}K=0,$=1,ot=0;for(const T of[-1,1]){const A=(C,v,x=0)=>[C*T,8.32-C*.503+x,v];V(A(0,-4.46),A(0,4.46),A(5.421,4.46),A(5.421,-4.46),I);for(let C=0;C<15;C++){const v=C*.36;for(let x=0;x<8;x++){const p=-4.46+x*1.115,a=p+1.115;if(!m&&(T===1&&Math.hypot(C-8,x*2-8)<2.6+o()||o()<.045))continue;const l=.107+o()*(m?.01:.037),c=h(Y,.68+o()*.45);V(A(v,p,.065),A(v,a,.065),A(v+.36,a,l),A(v+.36,p,l),c),V(A(v+.36,p,.056),A(v+.36,p,l),A(v+.36,a,l),A(v+.36,a,.056),h(c,.54))}}for(let C=0;C<11;C++){const v=C*.84-4.2;it(A(4.52,v,-.072),A(5.34,v,-.072),.13,w,.106)}if(!m&&T===1)for(let C=0;C<4;C++){const v=C*.6-.958;it(A(1.6,v,.027),A(4.27,v,.027),.077,w)}}j(0,8.39,0,.25,.194,8.99,O),j(-2.29,7.85,-1.68,.74,2.12,.77,S),j(-2.29,8.88,-1.68,.91,.146,.92,w);for(const T of[-2.48,-2.1])j(T,9.14,-1.68,.234,.448,.234,O);for(let T=0;T<23;T++){const A=-2.5+o()*.42,C=7.58+o()*1.18;U(A,C,-1.292,.205,.079,h(P,.7+o()*.7))}X(0),j(0,1.655,.035,9.27,2.513,.081,E,!1),j(0,2.732,.137,9.37,.328,.22,h(E,.72)),j(0,2.878,.207,9.43,.07,.216,R),j(-2.52,.5,.137,4.34,.152,.27,w),j(2.92,.5,.137,3.54,.152,.27,w);for(const T of[-4.54,-.35,1.16,3.22,4.52])j(T,1.457,.16,.194,2.86,.206,E),j(T,2.506,.172,.288,.155,.259,R),j(T,.34,.164,.271,.685,.244,S);for(const T of[-3.47,-1.43,2.19]){U(T,1.556,.09,1.907,2.007,R),U(T,1.558,.106,1.907-.093,1.905,m?12093782:2042414),U(T,2.345,.112,1.806,.328,m?15977613:4215383),U(T,2.156,.14,1.907,.055,E);for(let C=0;C<3;C++){const v=.662+C*.45;if(U(T,v,.117,1.81,.065,m?w:I),m)for(let x=0;x<10;x++){const p=T-.769+x*.171,a=.156+o()*.172;U(p,v+a/2+.03,.122,.127,a,r([7685427,12616270,10110770,E,R])),U(p,v+a*.48,.127,.127,.05,15126437)}}if(!m){const C=(v,x,p)=>[T+v,x,p];for(const v of[-1,1]){const x=.895*v,p=.86+o()*.93,a=C(x,.611,.132),l=C(x,p,.132),c=C(v*.42,p*.72+.21,.132);Q(a,l,c,3425866),Q(a,C(v*(o()*.31+.096),.611,.132),c,3951953),Q(C(v*.42,p*.72+.21,.134),C(x*.82,p*.7,.134),C(x,.773,.134),4214868);const d=1.794+o()*.304;V(C(x,2.127,.133),C(v*o()*.58,2.127,.133),C(v*.63,d,.133),C(x,d-.053,.133),3754318)}for(let v=0;v<19;v++){const x=T-.85+o()*1.7;Q([x,.61,.135],[x+.063,.61,.135],[x-.025+o()*.089,.622+o()**3*.179,.135],r([O,S,5531242]))}}j(T,.57,.2,1.907+.04,.093,.31,E)}j(-2.45,1.56,.148,.131,2.04,.186,E),j(.406,1.32,.149,1.288,2.501,.116,w),U(.406,1.32,.212,1.17,2.356,E),U(.406,1.665,.216,.993,1.431,R),U(.406,1.665,.219,.918,1.356,m?14461288:G),U(.406,.552,.216,.96,.556,h(E,.67)),j(.855,1.17,.274,.05,.328,.131,O),j(.41,.051,.444,1.669,.174,.884,S);for(const T of[-1,1])it([.412,2.29,.235],[.408+T*.239,1.879+T*(m?0:.078),.235],.011,O);it([.122,1.724-(m?0:.094),.238],[.694,1.724+(m?0:.094),.238],.274,m?L:w,.038);const J=(T,A)=>{const C=-4.505+T*.331,v=m?0:Math.max(0,1-Math.abs(T-6)/5);return[C,2.927-A*(.653+v*.273)+Math.sin(T*2.32)*A*(m?.006:.039),.294+A*(1.527-.253*v)]};for(const T of[0,12,23])it([J(T,0)[0],2.045,.225],J(T,1),.043,O);for(let T=0;T<23;T++){const A=T%2?m?15721149:9932150:m?L:7749429,C=J(T,0),v=J(T+1,0),x=J(T,1),p=J(T+1,1);if(!m&&(T===5||T===6||T===17)){Q(C,v,[x[0]+.152,x[1]-.17,x[2]-.81],A);continue}V(C,x,p,v,A);const a=[x[0],x[1]-.129,x[2]],l=[p[0],p[1]-.129,p[2]];V(x,a,l,p,h(A,.87)),Q(a,[(a[0]+l[0])/2,(a[1]+l[1])/2-(m?.08:o()*.154),a[2]+.014],l,h(A,.87))}for(const[T,A]of[[0,6],[6,11],[11,23]])it(J(T,1),J(A,1),.031,O);if(!m)for(let T=0;T<23;T++){if(T===5||T===6||T===17)continue;const A=(C,v)=>{v=Math.max(.01,v);const x=J(T,v),p=J(T+1,v);return[x[0]+.331*C,x[1]+(p[1]-x[1])*C+.013,x[2]+(p[2]-x[2])*C]};for(let C=0;C<18;C++){const v=o()*.85,x=1-o()**2*.775;Q(A(v,x),A(v+.025+o()*.11,x-.013),A(v+.023,x-o()**2*.29),h(T%2?9668461:7883842,.6+o()*.59))}}j(3.867,1.006,.62,1.085,2.016,.841,L),j(3.867,.122,.626,1.088,.24,.847,I),U(3.867,1.485,1.044,.974,.925,R),U(3.867,1.521,1.048,.902,.778,I);for(let T=0;T<3;T++){const A=1.194+.243*T;U(3.867,A,1.051,.902,.031,O);for(let C=0;C<5;C++){if(!m&&o()<.79)continue;const v=3.53+C*.165;U(v,A+.111,1.055,.092,.168,r([L,E,R])),U(v,A+.132,1.059,.093,.033,R)}}if(j(4.17,.792,1.062,.234,.409,.053,O),U(4.17,.906,1.092,.122,.027,I),U(4.17,.738,1.092,.073,.055,R),U(3.862,.421,1.048,.708,.221,I),j(3.862,.528,1.079,.76,.06,.105,O),!m)for(let T=0;T<69;T++){const A=3.353+o(),C=r([.254,1.024,1.955])-.07+o()*.079;Q([A,C,1.064],[A+.034,C,1.064],[A+.008,C+o()*.204-.133,1.064],r([P,S,w]))}j(3.895,2.725,.375,.12,1.412,.122,O),j(3.895,3.385,.728,.109,.096,.872,O);const B=(T,A,C)=>{for(let v=0;v<28;v++){const x=p=>[3.895+T*Math.cos(p*Math.PI/14),2.803+T*Math.sin(p*Math.PI/14),A];Q([3.895,2.803,A],x(v),x(v+1),C)}};B(.568,1.109,O),B(.533,1.118,R),B(.497,1.124,L);for(let T=0;T<28;T++){const A=(C,v)=>[3.895+.568*Math.cos(C*Math.PI/14),2.803+.568*Math.sin(C*Math.PI/14),v];V(A(T,1.109),A(T,1.04),A(T+1,1.04),A(T+1,1.109),O)}B(.568,1.04,O);const F=(T,A)=>[3.895+T*.9+A*.32,2.803+A*.9-T*.32,1.137],N=[[-.405,.121],[-.302,.112],[-.201,.129],[.003,.142],[.171,.067],[.382,.048],[.39,.062],[.427,.062]];for(let T=1;T<N.length;T++){const[A,C]=N[T-1],[v,x]=N[T];V(F(-C,A),F(C,A),F(x,v),F(-x,v),R)}if(!m)for(let T=0;T<49;T++){const A=o()*6.28,C=.553-o()**2*.46,v=3.895+Math.cos(A)*C,x=2.803+Math.sin(A)*C;Q([v,x,1.145],[v+.032,x+.028,1.145],[v+.025,x-o()*.127,1.145],r([P,O,w]))}function W(T,A,C){j(T,A+.046,C,.724,.09,.493,h(L,.52));for(const v of[-1,1]){j(T+v*.336,A+.178,C,.055,.356,.49,L);for(let x=0;x<3;x++)j(T,A+.087+x*.114,C+v*.226,.673,.077,.032,h(L,.79+o()*.26))}if(m)for(let v=0;v<15;v++){const x=T-.224+v%5*.112,p=C-.126+Math.floor(v/5)*.126,a=A+.325+o()*.05;for(let l=0;l<5;l++){const c=f=>[x+.065*Math.cos(f*1.257),a,p+.063*Math.sin(f*1.257)],d=f=>[x+.047*Math.cos(f*1.257),a+.04,p+.047*Math.sin(f*1.257)];V(c(l),c(l+1),d(l+1),d(l),h(15173677,.72+o()*.42)),Q(d(l),d(l+1),[x,a+.057,p],15373878),Q(c(l+1),c(l),[x,a-.095,p],11557924)}}}W(-3.98,0,.649),W(-3.98,.36,.649),W(-3.227,0,.697),W(m?-2.47:-2.23,0,m?.697:1.352);for(const T of[-3.08,0,3.08]){j(T,3.474,.324,1.34,.218,.235,w),j(T,3.572,.324,1.397,.064,.269,h(w,1.22));for(const A of[-1,1])j(T+.502*A,3.452,.314,.055,.286,.308,O);for(let A=0;A<26;A++){const C=T+o()*1.26-.63,v=3.618+o()*.215,x=C+.22*o()-.11,p=[C,3.577,.33],a=[x,v,.408+o()*.13],l=r(m?[4805423,6387007,3559218]:[w,7959121,6708546]);if(Q(p,[C+.023,3.58,.349],a,l),Q(a,[x+.035,v-.045,.518],[x-.049,v-.102,.567],l),m){const c=r([12859174,9510438,14837569]);V([x-.058,v,.53],[x,v-.054,.563],[x+.06,v,.535],[x+.021,v+.055,.54],c)}else if(A%2){const c=3.1+o()*.41;Q(a,[x+.022,v-.048,.536],[x-.048,c,.534],l),Q([x-.02,c+.182,.544],[x-.033,c+.127,.531],[x-.105,c+.047,.553],l)}}}if(!m)for(const T of[-4.54,-.35,1.16,3.22,4.52])for(let A=0;A<34;A++){const C=T+o()*.142-.084,v=.691+o()*1.659,x=r([w,S,6910044,3226937]);Q([C,v,.265],[C+.023,v+.024,.265],[C+.013,v+o()*.42-.14,.265],x)}if(!m)for(let T=0;T<70;T++){const A=o()*9-4.5,C=.287+o()*1.6,v=.025+o()*.091,x=[A-v,0,C],p=[A+v,0,C-.038],a=[A,0,C+v],l=[A,.48*v,C],c=r([w,S,O,P]);Q(x,p,l,c),Q(p,a,l,c),Q(a,x,l,c)}const z=new Xt;return z.setAttribute("position",new At(e,3)),z.setAttribute("color",new At(i,3)),z.computeVertexNormals(),t.add(new Gt(z,new se({vertexColors:!0,side:$t}))),t}const Q3=Object.freeze(Object.defineProperty({__proto__:null,build:J3},Symbol.toStringTag,{value:"Module"}));function tp(n=!1){const t=new Qt,e=[],i=[],{sin:s,cos:o,PI:r}=Math,h=(C,v,x)=>new ht(C,v,x),m=(C,v)=>Array.from({length:C},(x,p)=>v(p*2*r/C,p)),M=(C,v,x,p=0)=>h(s(C)*v+o(C)*p,x,o(C)*v-s(C)*p),S=(C,v,x)=>C.clone().lerp(v,x);let w=27051999;const R=()=>(w=Math.imul(1664525,w)+1013904223>>>0)/4294967296,E=(C=.1)=>1+(R()*2-1)*C,L=n?13616036:9606281,O=n?14931639:11711396,P=n?9667952:6186847,I=6905681,G=3419946,Y=n?6970174:4416604,$=n?9994835:6456439,ot=n?4800046:2835779,K=6200470,X=13100495,Q=new Tt;function V(C,v,x,p,a,l){Q.set(C).multiplyScalar(v);for(const c of l?[x,p,a,x,a,l]:[x,p,a])e.push(c.x,c.y,c.z),i.push(Q.r,Q.g,Q.b)}function U(C,v,x,p=1){C.forEach((a,l)=>V(x,p*E(.07),a,C[(l+1)%C.length],v))}function j(C,v,x,p=1){C.forEach((a,l)=>{const c=(l+1)%C.length;V(x,p*E(n?.04:.1),a,C[c],v[c],v[l])})}function it(C,v,x=0){let p;for(const[a,l,c,d]of v){const f=m(C,u=>M(u+x,a,l));p&&j(p,f,c,d),p=f}}function tt(C,v,x=6,p=h(0,0,1)){let a;C.forEach(([l,c,d=c,f=1],u)=>{const g=C[Math.min(u+1,C.length-1)][0].clone().sub(C[Math.max(u-1,0)][0]).normalize(),_=g.clone().cross(p).normalize(),y=_.clone().cross(g);if(!c){U(a,l,v,f);return}const b=m(x,D=>l.clone().addScaledVector(_,o(D)*c).addScaledVector(y,s(D)*d));a?j(a,b,v,f):U(b,l,v,.84),a=b})}function J(C,v,x,p,a,l,c=1){U([C,x,v,p],a,l,c)}const B=r/8,F=o(B),N=[[2.51,-.03],[2.51,.079,P,.72],[2.478,.115,L,.77],[2.39,.125,L,.9],[2.39,.159,P,.8],[2.337,.19,L],[2.337,.202,P,.55],[2.31,.215,P],[2.31,.565,L,.84],[2.34,.588,P,.65],[2.34,.618,L,.75],[2.407,.632,P,.8],[2.436,.666,L],[2.436,.747,L],[2.4,.779,O],[2.099,.779,O,.92],[2.069,.746,L],[2.069,.674,P],[2.11,.636,P,.64],[2.11,.117,P,.78]];if(m(8,(C,v)=>{const x=(c,d,f=0)=>M(C,2.31*F+f,d,c),p=N.map(([c,d],f)=>{const u=(f<11?.185:-.475)+.012*s(8*v),g=c*s(B),_=!n&&f>=12?.005*s(v*13):0;return[-g,u-.007,u+.007,g].map(y=>M(C,c*F,d+_,y))});for(let c=1;c<p.length;c++){const[,,d,f=1]=N[c];for(let u=0;u<3;u++)V(u===1?P:d,u===1?.47:f*E(n?.03:.1),p[c-1][u],p[c-1][u+1],p[c][u+1],p[c][u])}const a=x(0,.39,.025),l=(c,d)=>m(16,f=>x(c*s(f),.39+c*o(f),d));j(l(.169,.002),l(.151,.025),O),U(l(.151,.025),a,P,.68),m(8,(c,d)=>{const f=!n&&(d+v)%5===1?.63:1,u=(g,_,y)=>x(g*s(c)+_*o(c),.39+g*o(c)-_*s(c),y);J(u(.018,0,.027),u(.144*f,0,.029),u(.099*f,-.037,.027),u(.099*f,.037,.027),u(.091*f,0,.052*f),L)}),U(m(8,c=>x(.037*s(c),.39+.037*o(c),.047)),x(0,.39,.065),O);for(const c of[-1,1]){const d=(f,u)=>[[.2+f,0],[.31+f,-.124+f],[.766-f,-.124+f],[.826-f,0],[.766-f,.124-f],[.31+f,.124-f]].map(([g,_])=>x(g*c,_+.39,u));j(d(0,.002),d(.019,.021),L),j(d(.019,.021),d(.034,.003),P);for(const f of[-1,1]){const u=(g,_,y)=>x(c*g,.39+f*_,y);J(u(.29,0,.005),u(.728,.065,.005),u(.555,.012,.005),u(.443,.061,.005),u(.526,.041,.038),L,.93)}}if(!n){for(let c=0;c<13;c++){const d=(R()-.5)*1.68,f=.012+R()**3*.128;V(R()<.4?6514770:7633258,E(),x(d-f,.564,.002),x(d+f,.564,.002),x(d+f*.45,.559-R()**2*.325,.002),x(d-f*.4,.543,.002))}for(let c=0;c<10;c++){const d=(R()-.5)*1.535,f=.011+R()**3*.112,u=(b,D)=>M(C,2.11*F-.003,D,b),g=(b,D)=>M(C,2.4*F-D,.78+.005*s(v*13),b),_=R()<.35?7698516:8553330;V(_,E(),g(d-f,0),g(d+f,0),g(d+f*.75,.018+R()**3*.104),g(d-f*.6,.024)),V(_,.42,u(d-f,.634),u(d+f,.634),u(d+f*.31,.566-R()*.33),u(d-f*.57,.61-R()*.15));const y=(b,D)=>M(C,2.51*F+.003,D,b);V(_,.41,y(d-f*1.5,.002),y(d+f*1.5,.002),y(d+f*.53,.021+R()*.057),y(d-f,.032))}}}),!n){const C=[[2.11,.367,.29],[2.11,.636,.378],[2.069,.674,.36],[2.069,.746,.345],[2.099,.779,.354],[2.237,.779,.402],[2.271,.779,.381],[2.339,.779,.42],[2.4,.779,.403],[2.436,.747,.426],[2.436,.666,.48],[2.407,.632,.464],[2.34,.618,.462],[2.34,.588,.464],[2.31,.565,.461],[2.31,.451,.38],[2.31,.397,.397],[2.31,.348,.346],[2.31,.29,.351],[2.31,.215,.261],[2.337,.202,.257],[2.337,.19,.265],[2.39,.159,.24],[2.39,.125,.25]];let v;C.forEach(([x,p,a],l)=>{const c=.003+.017*s(r*l/C.length)*E(.62),d=x*F+(l<4?-.004:l<8?0:l>=15&&l<=18?.043:.005),f=[-1,1,1.59].map(u=>h(a+c*u,p+(l>=3&&l<=9?.004:0),d));if(v)for(let u=0;u<2;u++)V(u?O:G,1,v[u],v[u+1],f[u+1],f[u]);v=f})}it(16,[[.68,.12],[.68,.289,P],[.625,.341,L],[.538,.357,O],[.538,.419,P],[.481,.48,L],[.408,.493,O],[.408,.528,P],[.354,.552,L],[.38,.628,L],[.359,.662,O],[.33,.686,P],[.347,.76,P],[.403,.858,L,.84],[.401,.909,L],[.342,.994,L],[.261,1.091,L],[.235,1.181,L],[.232,1.254,P],[.28,1.275,P],[.292,1.306,L],[.28,1.34,O],[.27,1.36,P],[.27,1.408,L],[.398,1.471,P],[.431,1.513,L],[.424,1.55,P]]),m(16,C=>{J(M(C,.347,.739),M(C,.238,1.16),M(C-.17,.41,.898),M(C+.17,.41,.898),M(C,.441,.92),O,.87)}),it(24,[[.39,1.514],[.657,1.586,P],[.845,1.684,L,.8],[.931,1.764,L],[.931,1.8,P],[.96,1.828,L],[.976,1.893,L],[.994,1.901,P],[1.021,1.932,L],[1.021,1.964,L],[.998,1.981,O],[.886,1.981,O],[.866,1.951,L],[.852,1.823,P],[.722,1.772,P],[.24,1.772,P]],r/24),m(24,C=>{const v=(p,a,l)=>[M(C-l,p,a),M(C,p+.013,a-.026),M(C+l,p,a)],x=[v(.42,1.519,.025),v(.65,1.58,.108),v(.839,1.676,.122),v(.926,1.776,.046)];for(let p=1;p<x.length;p++)for(let a=0;a<2;a++)V(L,a?.89:1.03,x[p-1][a],x[p-1][a+1],x[p][a+1],x[p][a])}),m(4,C=>{const v=(p,a,l)=>M(C,l,a,p),x=(p,a)=>m(12,l=>v(s(l)*p,1.862+o(l)*p*.882,a));j(x(.134,.943),x(.114,1.003),ot),U(x(.114,1.003),v(0,1.862,1.049),Y),j(x(.069,1.013),x(.046,1.126),Y),j(x(.046,1.126),x(.054,1.153),$),U(x(.054,1.153),v(0,1.862,1.14),ot,.39)}),it(12,[[.282,1.739],[.282,1.945,P],[.253,1.982,O],[.205,1.982,L],[.205,2.03,ot],[.162,2.106,Y],[.098,2.18,Y],[.074,2.36,ot],[.027,2.466,Y]]);const W=(C,v,x=0)=>M(1.156,C,v,x),z=W(0,0,1);function T(C,v,x=8){tt(C.map(([p,a,l,c,d,f])=>[W(p,a,d),l,c,f]),v,x,z)}m(9,(C,v)=>{const x=2.34+.11*s(14*v),p=(a,l,c=0)=>M(C+.9*(l-2),a,l,c);J(p(.152,2.06),p(.184+.074*s(v*5),x),p(.137,2.241,-.063),p(.137,2.241,.063),p(.181,2.247),$,.9)});for(const C of[-1,1])T([[-.021,2.165,.056,.038,C*.063],[-.068,2.306,.046,.039,C*.072],[-.163,2.423,.038,.039,C*.087],[.007,2.581,.074,.048,C*.079]],Y,6);T([[-.535,2.371,.032,.098],[-.334,2.479,.083,.119],[-.143,2.566,.144,.153],[.032,2.629,.173,.164],[.166,2.689,.166,.138],[.237,2.758,.104,.1],[.221,2.824,.078,.081],[.142,2.917,.062,.067],[.132,2.992,.059,.061],[.159,3.064,.059,.064],[.24,3.125,.063,.066],[.295,3.15,.089,.078],[.365,3.16,.102,.085],[.45,3.164,.061,.062],[.486,3.167,0]],Y,10),T([[.409,3.164,.052,.053],[.502,3.18,.034,.033],[.772,3.27,0]],$,6);for(const C of[-1,1]){T([[.33,3.19,.041,.04,C*.032],[.226,3.211,.024,.026,C*.054],[.056,3.151,0,0,C*.092]],ot,5);const v=W(.393,3.188,C*.079);U(m(8,l=>W(.393+s(l)*.022,3.188+o(l)*.017,C*.075)),v,2170391);const x=[[.05,.14,-.31,2.66],[.214,.143,-.36,2.786],[.364,.094,-.356,2.99],[.509,-.008,-.344,3.176],[.676,-.101,-.37,3.29],[.872,-.267,-.372,3.361]],p=(l,c,d=0)=>{const f=Math.max(0,Math.min(4,Math.floor(l))),[u,g,_,y]=x[f].map((b,D)=>b+(x[f+1][D]-b)*(l-f));return W(g+(_-g)*c+.046*C*u,y-.13*c+d+C*u*.112,C*(u-d*.7))},a=x.map((l,c)=>[p(c,0),p(c,.36,.062),p(c,1),p(c,.36,-.052)]);for(let l=1;l<a.length;l++)j(a[l-1],a[l],Y);U(a[5],p(5,.4),Y);for(let l=0;l<13;l++){const c=.25+l*.36,d=Math.max(0,(l-6)/6),f=p(c,.32),u=p(c,1).add(W(-.12-.216*d,-.071+.215*d,C*(.065+.185*d))),g=S(p(c-.361,.87),u,.41),_=S(p(c+.361,.87),u,.41);for(const y of[-1,1]){const b=S(p(c,.8,y*.052),u,.21),D=g.clone().sub(_).multiplyScalar(.092),H=S(u,g,.19).add(D),k=S(u,_,.19).sub(D);U([f,g,H,u,k,_],b,l%3===1?Y:ot,1.14),J(p(c,.12),S(p(c,1,y*.029),u,.29),p(c-.225,.633,y*.026),p(c+.226,.633,y*.026),p(c,.579,y*.074),l%3===1?$:Y,.96)}}}if(n){for(const[C,v,x]of[[8,2.082,.659],[24,.881,1.925]]){U(m(C,p=>M(p+r/C,v,x)),h(0,x,0),K);for(let p=0;p<C*3;p++){const a=R()*2*r,l=v*(.38+.49*R()),c=(d,f)=>M(a,l+f,x+.003,d);V(p%2?9749932:4688261,E(),c(-R()*.17,0),c(.041,-.016),c(R()*.2,0),c(.023,.012))}}m(4,C=>{const v=[];for(let p=0;p<=12;p++){const a=p/12;v.push([M(C,1.142+.475*a,1.861+.087*a-1.302*a*a),.035-.018*a])}tt(v,10213582,6,M(C+r/2,1,0));const x=(p,a)=>m(20,l=>M(C,1.612+p*s(l),a,p*o(l)));for(let p=0;p<3;p++){const a=.07+p*.085;j(x(a,.665),x(a+.027-p*.007,.663),p?9487542:X)}m(11,p=>{const a=s(p),l=o(p),c=.055+.055*R();V(X,E(),M(C,1.611+.021*a,.664,.021*l),M(C,1.611+a*c,.664,l*c),M(C,1.611+a*c,.69+.078*R(),l*c))})})}else{U(m(8,v=>M(v+B,2.116,.207)),h(0,.207,0),G);const C=[];for(let v=0;v<114;v++){const x=R()*r*2,p=2.105*F/o((x+B)%(2*B)-B);C.push(M(x,Math.sqrt(.3+R()*(p*p-.3)),.214))}for(const v of C){let x=m(8,a=>M(a+B,2.12,.214));for(const a of C){if(v===a)continue;const l=a.clone().sub(v),c=S(a,v,.5).dot(l),d=[];x.forEach((f,u)=>{const g=x[(u+1)%x.length],_=f.dot(l)-c,y=g.dot(l)-c;_<0&&d.push(f),_<0!=y<0&&d.push(S(f,g,_/(_-y)))}),x=d}if(!x.length)continue;const p=.011+R()*.068;U(x.map(a=>S(a,v,p)),h(v.x,.218+R()*.014,v.z),I,E(.23))}for(let v=0;v<51;v++){const x=R()*r*2,p=1.02+.78*R(),a=.022+.087*R()**2;U(m(5,l=>M(x,p+a*.6*o(l),.208,a*s(l))),M(x,p,.218+a*.66),v%3?P:L,E(.39))}for(let v=0;v<10;v++){const x=R()*r*2;tt([[-.27,.216],[-.078,.246],[.115,.237],[.318,.216]].map(([p,a],l)=>[M(x,1.53+.126*R(),a,p),.017-.004*l]),5128500,4,M(x,1,0))}}const A=new Xt;return A.setAttribute("position",new At(e,3)),A.setAttribute("color",new At(i,3)),A.computeVertexNormals(),t.add(new Gt(A,new se({vertexColors:!0,side:$t}))),t}const ep=Object.freeze(Object.defineProperty({__proto__:null,build:tp},Symbol.toStringTag,{value:"Module"}));function np(n=!1){const t=new Qt,e=[],i=[],s=new Tt;let o=6249;const r=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,h=n,m=h?5398585:4936774,M=h?6714436:6055510,S=h?3753257:3423799,w=h?15127200:11249811,R=h?12881996:9926230,E=h?9607310:7041387,L=h?14737613:10724760,O=h?4541256:5393475,P=1646112,I=h?2566186:3355955,G=h?2703434:2043959,Y=8800559,$=[-1,1],ot=Math.PI;function K(N,W,z=1){s.setHex(N).multiplyScalar(z);for(let T=2;T<W.length;T++)for(const A of[W[0],W[T-1],W[T]])e.push(...A),i.push(s.r,s.g,s.b)}function X(N,W,z,T,A,C,v){const x=W-A/2,p=W+A/2,a=z-C/2,l=z+C/2,c=T-v/2,d=T+v/2;for(const f of $){const u=f<0?x:p,g=f<0?c:d;K(N,[[x,a,g],[p,a,g],[p,l,g],[x,l,g]]),K(N,[[u,a,c],[u,l,c],[u,l,d],[u,a,d]],.93)}K(N,[[x,l,c],[x,l,d],[p,l,d],[p,l,c]],1.1),K(N,[[x,a,c],[p,a,c],[p,a,d],[x,a,d]],.57)}function Q(N,W,z,T){K(N,z.map(([A,C])=>[A,C,W]),T)}function V(N,W,z,T){for(const A of[W,z])Q(N,A,T);T.forEach(([A,C],v)=>{const[x,p]=T[(v+1)%T.length];K(N,[[A,C,W],[x,p,W],[x,p,z],[A,C,z]])})}function U(N,W,z,T,A=2){const C=(A+1)%3,v=(C+1)%3,x=z[C]-W[C],p=z[v]-W[v],a=T/2/Math.hypot(x,p),l=(c,d)=>{const f=c.slice();return f[C]+=p*a*d,f[v]-=x*a*d,f};K(N,[l(W,1),l(W,-1),l(z,-1),l(z,1)])}function j(N,W,z,T,A,C=10){Q(N,T,Array.from({length:C},(v,x)=>[W+A*Math.cos(x*2*ot/C),z+A*Math.sin(x*2*ot/C)]))}function it(N,W,z,T,A,C=2){const v=Array.from({length:13},(x,p)=>{const a=ot*2*(p+r()*.48)/13;return[Math.cos(a)*(.63+r()*.57),Math.sin(a)*(a<ot?.09+r()*.18:.16+r()*.78)]});for(const[x,p]of[[8480595,1],[Y,.86],[5324082,.66]]){const a=v.map(([l,c])=>{const d=l*T*p,f=c*A*p*(.84+r()*.32),u=(1-p)*.008;return C===2?[N+d,W+f,z+Math.sign(z)*u]:[N-u,W+f,z+d]});for(let l=0;l<a.length;l++)K(x,[[N-(C===0?(1-p)*.008:0),W,z+(C===2?Math.sign(z)*(1-p)*.008:0)],a[l],a[(l+1)%a.length]],.72+r()*.38)}if(C===2)for(let x=0;x<7;x++){const p=N+(r()-.5)*T*2.6,a=W-r()*A*.53,l=.002+r()*.014;Q(x%3?6373169:8675396,z,[[p-l,a],[p,a+l*.5],[p+l,a],[p,a-r()*A]])}}X(P,0,.715,0,5.91,.27,1.35);for(const N of $){X(O,.65,.739,N*.72,4.47,.19,.13),X(P,-.43,.503,N*.774,.75,.39,.41);for(const W of[-.7,-.18])X(O,W,.5,N*.985,.062,.38,.02);X(O,2.74,.514,N*.674,.52,.34,.49),X(P,2.39,.408,N*.881,.04,.53,.377),X(P,-1.679,.371,N*.841,.034,.403,.32)}for(const N of[-2.22,1.89]){X(P,N,.42,0,.17,.17,1.62);for(const W of $){const z=N>0,T=!h&&!z&&W>0,A=T?.315:.414,C=z?.999:.965,v=(p,a,l)=>{const c=Math.sin(l)*p,d=T&&c<-.22?(-c-.22)*.21:0;return[N+(p+d)*Math.cos(l),Math.max(.007,A+c),W*(C+a+Math.sign(a+.12)*d)]},x=[[.208,-.255,P],[.375,-.25,P],[.411,-.215,I],[.411,-.022,I],[.38,.009,I],[.29,.019,I],[.238,.01,P],[.222,.02,L],[.201,.007,E],[.18,-.017,O],[.12,-.017,E],[.095,.009,E],[.065,.017,O],[.06,.046,E]];for(let p=1;p<x.length;p++){const[a,l]=x[p-1],[c,d,f]=x[p];for(let u=0;u<20;u++){const g=u*ot/10,_=g+ot/10;K(f,[v(a,l,g),v(a,l,_),v(c,d,_),v(c,d,g)],.87+.15*Math.sin(g))}}j(O,N,A,W*(C+.046),.06);for(let p=0;p<8;p++){const a=p*ot/4;j(P,N+Math.cos(a)*.151,A+Math.sin(a)*.151,W*(C-.015),.027,7),j(L,N+Math.cos(a)*.081,A+Math.sin(a)*.081,W*(C+.014),.012,5)}if(z)for(let p=0;p<10;p++){const a=p*ot/10,l=a+ot/10;K(O,[v(.489,-.32,a),v(.489,-.32,l),v(.489,.047,l),v(.489,.047,a)]),K(I,[v(.489,.048,a),v(.489,.048,l),v(.449,.048,l),v(.449,.048,a)])}}}V(m,-.951,.951,[[-3.146,.954],[-3.146,1.353],[-3.067,1.465],[-2.755,1.561],[-1.026,1.561],[-1.026,.954]]),V(m,-.95,.95,[[-3.143,.488],[-3.143,.954],[-2.55,.954],[-2.724,.488]]),V(m,-.95,.95,[[-1.721,.49],[-1.885,.954],[-1.026,.954],[-1.026,.49]]),V(m,-.941,.941,[[-2.772,1.557],[-2.465,2.364],[-2.342,2.425],[-1.112,2.425],[-1.025,2.357],[-1.025,1.557]]),X(S,-1.764,2.419,0,1.506,.036,1.962),V(M,-.929,.929,[[-2.48,2.436],[-2.303,2.509],[-1.19,2.509],[-1.04,2.436]]);for(const N of $){const W=(A,C)=>[-2.22-A*Math.cos(C*ot/10),.479+A*Math.sin(C*ot/10),N*.978];for(let A=0;A<10;A++){const C=W(.475,A),v=W(.475,A+1);K(P,[C,v,[v[0],v[1],N*.62],[C[0],C[1],N*.62]]),K(P,[[C[0],C[1],N*.618],[v[0],v[1],N*.618],[-2.22,.479,N*.618]]),K(S,[C,v,W(.539,A+1),W(.539,A)]);const x=A<5?-2.733:-1.704;Q(m,N*.956,[[C[0],C[1]],[v[0],v[1]],[x,.955]])}Q(m,N*.956,[[-2.733,.479],[-2.745,.479],[-2.733,.955]]),Q(m,N*.956,[[-1.745,.479],[-1.704,.479],[-1.704,.955]]),X(O,-1.41,.477,N*.956,.627,.086,.207),X(E,-1.41,.523,N*.987,.604,.022,.159);const z=[[-2.675,1.582],[-2.404,2.315],[-1.353,2.315],[-1.297,2.264],[-1.297,1.582]];Q(P,N*.947,z),Q(G,N*.95,[[-2.616,1.617],[-2.379,2.274],[-1.371,2.274],[-1.34,2.241],[-1.34,1.617]]),Q(4215642,N*.952,[[-2.604,1.637],[-2.379,2.274],[-1.372,2.274],[-1.34,2.24],[-1.34,2.121]],.9),X(P,-2.229,1.939,N*.96,.044,.7,.018),X(E,-2.239,1.946,N*.974,.011,.66,.008),X(S,-1.974,1.57,N*.958,1.41,.045,.024);const T=[[-2.72,.514],[-2.72,1.54],[-2.425,2.35],[-1.25,2.35],[-1.21,2.28],[-1.21,.588],[-1.659,.588]];T.slice(1).forEach(([A,C],v)=>U(S,[...T[v],N*.954],[A,C,N*.954],.014)),X(S,-1.474,1.401,N*.96,.287,.096,.018),X(E,-1.474,1.419,N*.981,.229,.029,.042),X(P,-1.944,1.081,N*.96,2.183,.105,.041),X(O,-1.943,1.114,N*.983,2.176,.018,.011),X(w,-1.899,1.221,N*.953,2.027,.057,.003),X(R,-1.902,1.171,N*.953,2.02,.019,.003);for(let A=0;A<5;A++)X(S,-2.995+A*.045,1.345,N*.953,.018,.103,.01);for(const A of[1.533,2.119])X(O,-2.525,A,N*1.062,.035,.033,.264);X(P,-2.526,1.832,N*1.19,.04,.612,.039),X(I,-2.545,1.902,N*1.168,.117,.361,.211),X(E,-2.482,1.902,N*1.168,.016,.308,.169),h||(it(-1.428,.683,N*.956,.181,.079),it(-2.884,1.026,N*.956,.166,.203),it(-1.315,1.353,N*.957,.073,.129),it(-2.03,1.55,N*.958,.199,.115),it(-1.15,2.397,N*.948,.051,.133)),U(S,[-3.068,1.468,N*.78],[-2.768,1.56,N*.78],.013,1);for(let A=0;A<12;A++){const C=N*(.118+A*.046);U(S,[-2.951,1.505,C],[-2.849,1.536,C],.022,1)}}const tt=(N,W,z=.01)=>[-2.772+(W-1.557)*.38-z,W,N],J=(N,W,z,T,A)=>K(N,[tt(-W+.052,z,A),tt(-W,z+.053,A),tt(-W,T-.053,A),tt(-W+.052,T,A),tt(W-.052,T,A),tt(W,T-.053,A),tt(W,z+.053,A),tt(W-.052,z,A)]);if(J(P,.892,1.59,2.32,.012),J(G,.849,1.634,2.278,.017),K(3491921,[tt(-.848,1.75,.018),tt(-.848,2.206,.018),tt(.835,2.206,.018),tt(.835,2.084,.018)]),!h)for(let N=0;N<7;N++){const W=N*ot*2/7,z=.084+r()*.122;U(E,tt(.482,1.966,.022),tt(.482+z*Math.cos(W),1.966+z*Math.sin(W),.022),.004,0)}for(const N of $){const W=N*.372;U(O,tt(W-.206,1.589,.038),tt(W+.047,1.729,.038),.021,0),U(P,tt(W-.222,1.678,.044),tt(W+.319,1.784,.044),.03,0),X(P,-3.161,.934,N*.737,.05,.343,.407),X(L,-3.192,.967,N*.696,.033,.232,.286),X(h?14735804:8752518,-3.211,.967,N*.697,.016,.191,.254);for(let z=0;z<7;z++)X(L,-3.222,.965,N*(.585+z*.036),.006,.169,.006);X(h?15372586:11757364,-3.157,.968,N*.892,.137,.228,.087),X(O,-3.194,.804,N*.735,.014,.043,.344)}X(E,-3.154,.956,0,.037,.58,1.052),X(P,-3.188,.956,0,.036,.532,.998);for(let N=0;N<8;N++)X(N===7?L:E,-3.213,.728+N*.065,0,.031,.023,.985);X(O,-3.224,1.036,0,.028,.132,.219);for(let N=0;N<3;N++)X(L,-3.243,1.005+.032*N,0,.013,.013,.133-N*.022);X(P,-3.185,.541,0,.241,.207,2.034),X(E,-3.278,.581,0,.062,.092,2.026),X(w,-3.314,.543,0,.016,.122,.489);for(const N of $)X(I,-3.285,.542,N*.614,.077,.225,.132);h||(it(-3.15,1.345,-.42,.326,.089,0),it(-3.313,.623,.813,.154,.068,0)),X(S,1.063,.922,0,4.04,.147,2.147),X(S,-.901,2.036,0,.112,2.067,2.115),X(m,1.051,3.098,0,4.048,.123,2.189);for(let N=0;N<12;N++)X(h?8479561:4538165,1.09,1.009,(N-5.5)*.167,3.856,.033,.163);for(let N=0;N<5;N++)X(O,-.838,2.026,(N-2)*.394,.023,1.928,.054);for(let N=0;N<6;N++)X(O,-.702+N*.681,3.025,0,.049,.074,2.076);for(const N of $){X(M,1.038,2.027,N*1.044,3.938,2.103,.084),X(S,1.056,2.021,N*.999,3.89,2.012,.009);for(let W=0;W<7;W++){const z=-.765+W*.607;if(X(O,z,2.013,N*.975,.063,2.019,.053),W>0&&W<6){X(m,z,2.02,N*1.088,.018,1.99,.009);for(const T of[1.187,1.752,2.258,2.921])j(E,z,T,N*1.095,.015,6)}}for(const W of[1.23,1.798,2.433])X(h?11502940:5853506,1.032,W,N*.939,3.734,.096,.025);for(const W of[-.913,3.019]){X(E,W,2.039,N*1.049,.113,2.178,.142),X(O,W+.017,2.024,N*1.121,.022,2.079,.006);for(const z of[1.125,1.995,2.895])j(L,W-.022,z,N*1.126,.017,6)}for(const W of[.987,3.08])X(E,1.047,W,N*1.096,4.07,.113,.071),X(L,1.046,W+.031,N*1.134,4.045,.014,.009),X(S,1.048,W-.043,N*1.134,4.06,.018,.009);X(m,1.044,1.277,N*1.095,3.827,.46,.008),X(w,1.044,1.529,N*1.099,3.826,.07,.008),X(R,1.044,1.599,N*1.099,3.826,.033,.008);for(const W of[-.742,1.082,2.849])X(R,W,.973,N*1.143,.104,.049,.024);if(j(R,.951,2.329,N*1.096,.318,22),Q(w,N*1.1,[[.134,2.328],[.397,2.318],[.722,2.217],[.618,2.047]]),Q(w,N*1.1,[[.618,2.047],[.722,2.217],[.921,2.346],[1.22,2.346],[1.041,2.235]]),Q(w,N*1.1,[[.921,2.346],[1.558,2.545],[1.22,2.346]]),Q(w,N*1.1,[[1.22,2.346],[1.878,2.287],[1.041,2.235]]),!h){for(let W=0;W<8;W++){const z=-.681+r()*3.344;it(z,W<4?3.008:1.183+r()*.338,N*1.104,.048+r()*.274,.046+r()*.151)}for(let W=0;W<36;W++){const z=-.796+r()*3.58,T=1.14+r()*1.809;Q(W%3?m:O,N*1.107,[[z,T],[z+.022,T+.02],[z+.017,T-.018-r()*.25]])}}}X(O,3.036,3.089,0,.109,.14,2.243);for(let N=0;N<(h?2:5);N++){const W=h?0:N*.018;K(N%2?m:S,[[3.043,3.033-N*.107,-1],[3.043,3.033-N*.107-W,1],[3.043,2.926-N*.107-W-(h?0:.018),1],[3.043,2.926-N*.107,-1]]),U(E,[3.054,2.927-N*.107,-1],[3.054,2.927-N*.107-W-.018,1],.02,0)}X(O,3.096,.917,0,.128,.172,2.214),X(E,3.186,.683,0,.222,.094,2.191),X(P,3.078,.821,0,.12,.177,2.171),X(w,3.147,.801,0,.027,.115,.508);for(const N of $)X(O,3.075,1.994,N*.979,.045,1.954,.043),X(L,3.087,2.046,N*1.011,.032,2.054,.018),X(O,3.022,.655,N*.69,.186,.476,.098),X(8730415,3.159,.81,N*.814,.044,.113,.276),X(R,3.159,.81,N*.971,.044,.113,.086),X(9257780,3.099,3.087,N*.994,.04,.062,.128),h||U(O,[3.103,2.424,N*.651],[3.12,2.098,N*.62],.04,0);if(h){let N=function(W,z,T,A,C,v,x){X(x,W,z+C/2,T,A,C,v),X(12884841,W,z+C+.003,T,.068,.008,v+.004),X(10583377,W+A/2+.002,z+C-.051,T,.006,.1,.071),X(14997174,W+A/2+.004,z+C*.409,T+v*.18,.009,.091,.139),X(5456694,W+A/2+.006,z+C*.697,T,.012,.037,.114)};var F=N;for(let W=0;W<3;W++)for(let z=0;z<3;z++)N(1.753,1.027+z*.458,(W-1)*.59,.728,.454,.578,W===z?12095328:10056007);for(const W of $)for(let z=0;z<(W>0?2:3);z++)N(2.522,1.027+z*.432,W*.545,.693,.427,.611,z%2?12358758:10778445);N(2.635,1.027,0,.604,.38,.426,12292956),X(7683890,2.49,1.969,.544,.63,.141,.56);for(const W of[.356,.393,.662,.699])X(w,2.49,1.973,W,.636,.148,.017)}const B=new Xt;return B.setAttribute("position",new At(e,3)),B.setAttribute("color",new At(i,3)),B.computeVertexNormals(),t.add(new Gt(B,new se({vertexColors:!0,side:$t}))),t}const ip=Object.freeze(Object.defineProperty({__proto__:null,build:np},Symbol.toStringTag,{value:"Module"}));function op(n=!1,t=0){const e=new Qt,i=[],s=[];let o=17311+t*2011;const r=()=>((o=Math.imul(o,1664525)+1013904223|0)>>>0)/4294967296,h=(a,l)=>new Tt(a).multiplyScalar(l),m=(a,l)=>n?l:a,M=t===0,S=t===1,w=t===2,R=[4.28,3.43,4.46][t],E=[3.35,3.53,3.66][t],L=[5.54,8.67,5.02][t],O=[.62,.65,.81][t],P=L+O*(w?E:R),I=m([9210751,8551795,10263437][t],[14931896,14133381,14999495][t]),G=m(6054237,9537403),Y=m(11315611,15852744),$=m(4736577,7751729),ot=m(2566955,4730401),K=m(7499880,11630669),X=m(1055262,2502965),Q=m(5191729,2635834),V=m(w?4150610:4736578,w?3238238:9453356),U=m([4673106,3687495,6573125][t],[6120292,4674389,11360057][t]);let j;function it(a,l,c,d=1,f=0,u=1,g=0){j=(_,y,b=0)=>{const D=b*u-y*g;return[a+_*d-D*f,l+y*u+b*g,c+_*f+D*d]}}function tt(a,l,c,d,f){const{r:u,g,b:_}=new Tt(a);for(const y of f?[l,c,d,l,d,f]:[l,c,d])i.push(...j(...y)),s.push(u,g,_)}function J(a,l,c,d,f,u){tt(a,[l-d/2,c,u],[l+d/2,c,u],[l+d/2,c+f,u],[l-d/2,c+f,u])}function B(a,l,c,d,f,u,g,_=!1){const y=l-d/2,b=l+d/2,D=c+f,H=u+g;J(a,l,c,d,f,H),_&&J(a,l,c,-d,f,u);for(const[k,q]of[[y,u],[b,H]]){const et=q===u?H:u;tt(h(a,.8),[k,c,q],[k,c,et],[k,D,et],[k,D,q])}tt(h(a,.55),[y,c,u],[b,c,u],[b,c,H],[y,c,H]),tt(h(a,1.14),[y,D,H],[b,D,H],[b,D,u],[y,D,u])}function F(a,l,c,d,f,u,g){const _=.5*u/Math.hypot(d-l,f-c),y=(f-c)*_,b=(l-d)*_;tt(a,[l+y,c+b,g],[d+y,f+b,g],[d-y,f-b,g],[l-y,c-b,g])}function N(a,l,c,d=!1,f=!1){const u=S?1.06:.99,g=d?2.02:S?1.62:1.32,_=M&&l>3?K:Y,y=m(2700858,r()<.35?15382646:5268331),b=!n&&r()<.7;if(B(_,a,l-.09,u+.24,g+.2,-.01,.068),J(ot,a,l,u,g,.062),J(b?X:y,a,l+.052,u-.115,g-.115,.066),b)for(let D of[-1,1]){if(r()<.31)continue;const H=a+D*(u/2-.06);tt(h(y,1.4),[H,l+g-.063,.069],[H,l+g*(.19+r()*.72),.069],[a+D*r()*.31,l+g-.063,.069])}else J(h(y,.53),a,l+.06,u-.13,g*.55,.07);if((!b||r()>.36)&&J(K,a,l+g*.655,u,.049,.078),(!b||r()>.27)&&J(K,a,l,.052,g,.081),c?B(G,a,l-.115,u+.38,.112,.006,.19):S&&J(G,a,l-.115,u+.38,.112,.095),S&&c&&(B(Y,a,l+g+.1,u+.42,.105,0,.15),J(G,a,l+g+.071,u+.29,.03,.082)),f)for(let D of[-1,1]){if(!n&&r()<.21)continue;const H=a+D*(u*.75+.096),k=l+m(-r()*.16,0);B(V,H,k,u*.47,g,.008,.086),J(h(V,.7),H,k+.1,u*.33,g-.2,.098);for(let q of[.14,.8])J(Q,H,k+g*q,u*.46,.053,.103)}if(!n&&(!M||l<2.9)){const D=a+(r()-.5)*u;for(let H=0;H<3;H++){const k=D+H*.078,q=l-.23-r()*.5;tt(h(I,.42+H*.1),[k-.072,l-.09,.011],[k-.022,q,.011],[k+.014,q+.045,.011],[k+.02,l-.09,.011])}if(b&&l<2.5&&c){const H=M?.28:S?.83:.51;F($,a-.632,l+H,a+.628,l+.63,.145,.115),F(ot,a-.632,l+H-.072,a+.628,l+.558,.024,.117),w&&F(K,a-.65,l+.106,a+.61,l+.87,.124,.121)}}}function W(a){B(G,a,.12,1.56,2.34,0,.135),J(X,a,.14,1.27,2.21,.14),J(V,a,.15,1.12,2.07,.15);for(const l of[-.25,.25])J(ot,a+l,.35,.397,.6,.155),J(h(V,.86),a+l,.39,.326,.52,.16),J(X,a+l,1.09,.395,.99,.156),J(K,a+l,1.72,.4,.052,.168);B(K,a+.42,.95,.13,.047,.157,.084),B(Y,a,2.46,1.74,.134,0,.22),B(G,a,-.04,1.86,.15,0,.64),B(h(G,.81),a,.11,1.6,.1,0,.39),B(m(6767673,10694941),a+1.018,1.14,.37,.36,0,.144),J(X,a+1.018,1.397,.275,.036,.15),J(Y,a+1.018,1.26,.138,.052,.15)}function z(a,l,c){const d=S?Q:$;B(ot,0,a-.19,l,.19,0,c),B(S?G:K,0,a-.135,l+.05,.13,c-.034,.06),B(d,0,a+.87,l,.075,c-.066,.075,!0),B(d,0,a+.09,l,.07,c-.069,.066,!0);for(const u of[-1,1]){B(d,u*(l/2-.047),a,.09,.89,c-.088,.09,!0),B(d,u*(l/2-.047),a+.87,.073,.075,0,c-.066);for(const g of[.24,.49,.74])B(d,u*(l/2-.047),a,.043,.87,c*g,.042,!0);for(const g of[.18,.42]){const _=u*l*g;tt(d,[_,a-.19,.013],[_,a-.73,.013],[_,a-.19,c*.86])}}const f=Math.floor(l/(S?.265:.194));for(let u=1;u<f;u++){const g=(u/f-.5)*l;if(!(!n&&(u===3||r()<.14)))if(S){J(d,g,a+.13,.035,.76,c-.04);for(let _ of[-1,1])F(d,g,a+.48,g+_*l/f*.5,a+.74,.027,c-.03)}else{const _=h($,.65+r()*.65);J(_,g,a+.02,.145,.59,c-.021),J(_,g,a+.61,.074,.28,c-.021),J(_,g,a+.75,.144,.13,c-.018)}}if(n){B(V,-1.15,a+.62,1.24,.21,c-.16,.235,!0);for(let u=0;u<12;u++){const g=-1.67+u*.095;J(4279854,g,a+.83,.118,.08+r()*.13,c+.044),J(12927792,g,a+.86+r()*.08,.069,.067,c+.05+u*5e-4)}}}function T(a,l,c,d){B(ot,a,l,c+.25,d+.13,0,.118);for(let f=0;f<12;f++){const u=a-c/2+(f+.5)*c/12,g=m(r()*.135,0);!n&&f===9||J(h($,.7+r()*.48),u,l+g,c/12-.014,d-g,.127)}for(let f of[-1,1]){F(K,a+f*.07,l+.17,a+f*c*.46,l+d-.19,.109,.135);for(let u of[l+.12,l+d-.22])J($,a+f*c*.25,u,c*.49,.137,.14)}B(K,a,l+d+.13,c+.44,.133,0,.24)}for(let a=0;a<4;a++){const l=a%2,c=!a,d=l?E:R,f=w?l:!l&&M;if(it([0,R,0,-R][a],0,[E,0,-E,0][a],[1,0,-1,0][a],[0,-1,0,1][a]),J(I,0,-.09,2*d,L+.09,0),f&&tt(M?ot:I,[-d,L,0],[d,L,0],[0,P,0]),M){J(ot,0,2.88,2*d,L-2.88,.004);const u=Math.ceil(d*6.5);for(let g=0;g<u;g++){const _=d*(2*g/u-1),y=_+2*d/u-.015,b=H=>f?P-Math.abs(H)*O:L,D=2.92+m(r()*.12,0);tt(h($,.75+r()*.42),[_,D,.014],[y,D,.014],[y,b(y),.014],[_,b(_),.014])}B($,0,2.82,2*d+.04,.17,0,.12)}if(B(G,0,-.08,d*2,.63,0,.04),B(h(G,1.32),0,.55,d*2,.072,0,.064),!n){for(let u=0;u<18;u++){const g=d*(u/9-1),_=g+d/9,y=h(G,.72+r()*.49),b=r()*.28+.64,D=.08+r()*.42;tt(y,[g,.62,.003],[_,.62,.003],[_,b,.003],[g,b+D*.25,.003]),tt(y,[g,b+D*.25,.003],[_,b,.003],[g+d*.035,b+D,.003]);const H=.044+r()*.002;tt(h(G,.61+r()*.71),[g,.26,H],[_-.012,.26,H],[_-.021,.534,H],[g,.51,H]);const k=M?2.82:L;tt(h(I,.58+r()*.25),[g,k,.005],[_,k,.005],[_,k-.125,.005],[g,k-.05-D,.005])}for(let u=0;u<4;u++){const g=(r()-.5)*(2*d-.54),_=.69+r()*1.44;F(G,g,_,g+.115,_+.273,.022,.008),F(G,g+.115,_+.273,g-.039,_+.46,.017,.008)}}if(S){for(const u of[2.93,5.8,8.55])B(Y,0,u,2*d+.126,.135,0,.078);for(const u of[-1,1]){J(h(Y,.93),u*(d-.19),.63,.37,L-.63,.016);for(let g=0;g<7;g++)J(G,u*(d-.186),.79+g*1.16,.366,.04,.019)}}if(c)if(W(w?-1.26:0),w){T(2.09,.04,3.47,3.53),N(-3.25,.97,!0,!1,!0);for(const u of[-3.18,-.77])N(u,3.02,!0,!1,!0)}else{const u=S?2.08:2.68;for(const g of[-u,u])N(g,.94,!0,!1,M);for(const g of S?[3.12,6.01]:[3.07]){for(const _ of[-u,0,u])N(_,g+(_?.55:0),!0,!_);z(g-.017,S?3.09:7.26,S?.87:1.03)}}else for(let u=0;u<(S?3:2);u++){const g=d*.51;for(const _ of[-g,g])N(_,.95+u*(S?2.82:w?2.12:2.62),!1,!1,w&&u===0)}if(f)if(w&&a===1)T(0,L+.13,1.66,1.62);else for(const u of[-1,1])J(X,u*.46,L+.26,.48,.88,.028),J(K,u*.46,L+.24,.59,.064,.032);if(a===0||a===2){const u=m(.72+r()*1.22,.15);B(Q,d-.192,u,.096,L-u-.27,.095,.106,!0);for(const g of[2.17,L-1.14])B(G,d-.192,g,.132,.055,.01,.21)}}function A(a,l,c,d){const f=Math.hypot(1,O),u=c*f,g=P-c*O,_=[1,0,-1,0][a],y=[0,-1,0,1][a],b=[E,R,E,R][a]+(S?.35:w?.52:.63);it(-y*b,g,_*b,_,y,O/f,1/f);const D=et=>l-(d?et/f:0),H=(et,st,rt,nt)=>tt(et,[-D(st),st,nt],[D(st),st,nt],[D(rt),rt,nt],D(rt)>.001?[-D(rt),rt,nt]:null);H(ot,0,u,0);const k=Math.floor(u/.415),q=!n&&!d&&(a===1||a===0);for(let et=0;et<k;et++){const st=et*u/k,rt=(et+1)*u/k,nt=h(U,.84+r()*.26);if(q&&et>=3&&et<=7){const Z=-.92-r()*.67,at=.02+r()*.64;tt(nt,[-l,st,.08],[Z,st,.08],[Z,rt,.08],[-l,rt,.08]),tt(nt,[at,st,.08],[l,st,.08],[l,rt,.08],[at,rt,.08])}else H(nt,st,rt,.08);for(let Z=0;Z<3;Z++){const at=(r()-.5)*(2*D(rt)-.46);q&&at>-1.84&&at<.91&&et>=3&&et<=7||D(rt)<.25||J(h(U,.58+r()*.82),at,st,.213,rt-st,.086+Z*.002)}}if(q)for(let et of[-1.14,-.6,-.06,.48])B($,et,1,.081,2.58,.008,.049);if(B($,0,-.047,2*l,.15,-.119,.204,!0),d)for(const et of[-1,1])F(U,et*l,0,et*D(u),u,.156,.094);else{for(let et of[-1,1])B(K,et*l,0,.119,u,-.165,.26,!0);for(let et=-4;et<5;et++)B(ot,et*l/4.57,.108,.121,.84,-.176,.194,!0)}}if(S)for(let a=0;a<4;a++)A(a,a%2?E+.35:R+.35,R+.35,!0);else if(w)for(let a of[0,2])A(a,R+.395,E+.52,!1);else for(let a of[1,3])A(a,E+.94,R+.63,!1);if(it(0,0,0),S?B(U,0,P-.056,.186,.179,-.18,.36,!0):B(U,0,P-.014,w?9.78:.246,.134,w?-.119:-4.31,w?.238:8.62,!0),w){const c=P-O*2.71,d=c+1.22;it(2.25,c,2.71),J($,0,0,1.72,1.22,.01),tt($,[-.86,1.22,.01],[.86,1.22,.01],[0,1.89,.01]);for(const f of[-1,1])tt(ot,[f*.86,0,0],[f*.86,1.22,0],[f*.86,1.22,-1.58]),J(X,f*.28,.217,.505,.846,.019),J(m(2634808,6648179),f*.28,.79,.49,.26,.024),J(K,f*.28,.742,.536,.04,.027);B(K,0,.143,1.27,.071,0,.154);for(const f of[-1,1])it(2.25+f,d-.109,2.71-.99,0,-f,.615,.788),B(U,0,0,2.55,1.27,-.05,.13,!0),B(K,-f*1.26,-.023,.087,1.31,-.096,.18,!0);it(0,0,0)}const C=M?-2.58:S?1.41:2.52,v=w?-1.44:-.93,x=P+(S?.42:w?.47:.798);B(G,C,L-.24,.69,x-L+.24,v,.61,!0),B(h(G,.68),C,x-.21,.784,.086,v-.05,.71,!0),B(Y,C,x,.846,.13,v-.097,.804,!0);for(const a of[-1,1])B(Q,C+a*.172,x+.13,.23,.36,v+.145,.26,!0);const p=new Xt;return p.setAttribute("position",new At(i,3)),p.setAttribute("color",new At(s,3)),p.computeVertexNormals(),e.add(new Gt(p,new se({vertexColors:!0,side:$t}))),e}const sp=Object.freeze(Object.defineProperty({__proto__:null,build:op},Symbol.toStringTag,{value:"Module"}));function rp(n=!1,t=0){let e=32771+t;const i=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,s=(Q,V,U)=>new ht(Q,V,U),o=(Q,V,U,j=0,it=0)=>s(Q.x+Math.cos(V)*U-Math.sin(V)*it,Q.y+j,Q.z+Math.sin(V)*U+Math.cos(V)*it),r=[],h=[],m=new Tt,M=2*Math.PI,S=n?5588024:5394249,w=n?11896663:9930356,R=n?4732202:4736324;function E(Q,V,U,j,it=1,tt=it,J=it){m.setHex(j),r.push(Q.x,Q.y,Q.z,V.x,V.y,V.z,U.x,U.y,U.z);const{r:B,g:F,b:N}=m;h.push(B*it,F*it,N*it,B*tt,F*tt,N*tt,B*J,F*J,N*J)}function L(Q,V,U,j,it){for(let tt=0;tt<Q.length;tt++){const J=(tt+1)%Q.length,B=.7+.52*i();E(Q[tt],V[tt],Q[J],U,B*j,B*it,B*j),E(Q[J],V[tt],V[J],U,B*j,B*it,B*it)}}function O(Q,V=3,U=S,j=!1){const it=Q.map(F=>s(...F));let tt,J,B;for(let F=0;F<it.length;F++){const N=it[F],W=Q[F][3];if(!W){tt.forEach((C,v)=>E(C,N,tt[(v+1)%V],U,.76+.35*i()));break}const z=it[Math.min(F+1,it.length-1)].clone().sub(it[Math.max(F-1,0)]).normalize();B||(B=Math.abs(z.x)<.85?s(1,0,0):s(0,0,1));const T=B.clone().cross(z).normalize();B=z.clone().cross(T);const A=Array.from({length:V},(C,v)=>{const x=M*v/V,p=W*(.91+i()*.18),a=N.clone().addScaledVector(B,p*Math.cos(x)).addScaledVector(T,p*Math.sin(x));return j&&F===it.length-1&&(a.y+=W*2*i()),a});tt&&L(tt,A,U,J,.96),tt=A,J=.85}return j&&tt.forEach((F,N)=>E(F,it.at(-1),tt[(N+1)%V],w)),it}const P=(Q,V)=>[Q.x,Q.y,Q.z,V];function I(Q,V){const U=s(0,0,0);for(let j=0;j<V;j++){const it=(j+.4*i())*M/V,tt=Q*(1.75+1.8*i()),J=Q*(i()-.5),B=o(U,it,Q*.65,Q*(1+i()*.75)),F=o(U,it,tt*.65,Q*.36,J),N=o(U,it,Q*.56,-.05,Q*.57),W=o(U,it,Q*.56,-.05,-Q*.57),z=o(U,it,tt*.67,-.05,J+.25*Q),T=o(U,it,tt*.67,-.05,J-.25*Q),A=o(U,it,tt,-.018,J*1.8);E(N,B,z,S,.39,1,.52),E(z,B,F,S,.6,1,.87),E(z,F,A,S,.6),E(W,T,B,S,.38,.48,.84),E(T,F,B,S,.5,.7,.83),E(T,A,F,S,.53)}}function G(){I(.26,6);const Q=O([[0,-.09,0,.32],[0,.32,0,.222],[-.11,1.14,.12,.176],[.05,1.82,.07,.198],[.28,2.21,0,.167],[.15,3,-.19,.134],[.28,3.42,-.17,.11],[.18,4.07,-.12,.089]],6,S,!0),V=[];for(const[U,j,it,tt,J]of[[3,2.88,2.08,2.27,.31],[4,.32,1.81,1.81,-.36],[4,-1.13,1.65,2.67,.5],[5,1.77,1.4,2.03,-.4],[6,3.85,1.66,2.04,.26],[7,.65,.84,1.38,.26]]){const B=Q[U],F=U<5?.103:.068,N=o(B,j,it*.37,tt*.24,J),W=o(B,j,it*.61,tt*.63,J*.7),z=o(B,j,it*.91,tt*.77),T=o(B,j,it,tt,J*.4);O([P(B,F*1.22),P(N,F),P(W,F*.68),P(z,.031),P(T)],U>4?3:4),V.push([T,z,j]);for(const[A,C]of[N,W].entries()){const v=j+(A?1:-1)*(.77+i()*.85),x=o(C,v,.34+i()*.27,.24+i()*.32),p=o(x,v,.16+i()*.33,.41+i()*.38,.17);O([P(C,.048),P(x,.027),P(p)]),V.push([p,x,v])}}for(const[U,j,it]of V){if(!n){const T=it+(i()>.5?1:-1)*(.73+i()*1.02),A=o(j,T,.22+i()*.21,i()*.54-.06,-.06),C=o(A,T-.53,.09+i()*.24,.1+i()*.34);O([P(j,.021),P(A,.016),P(C)],3,R);for(const[v,x]of[[A,it+2],[j.clone().lerp(U,.4+i()*.36),it-.86]]){const p=o(v,x,.22,.14+i()*.32);E(o(v,x,0,0,.015),o(v,x,0,0,-.015),p,R),E(o(v,x,0,.014),o(v,x,0,-.014),p,R)}continue}const tt=o(U,it,.17,.21+i()*.12,.17),J=o(j,it,.1,-.15),B=U.clone().lerp(j,.35),F=Array.from({length:6},(T,A)=>o(B,it+A*M/6,.6+i()*.57,i()*.56-.26)),N=i()>.47?7375172:6322499;F.forEach((T,A)=>{const C=F[(A+1)%6];if(E(T,tt,C,N,.68+i()*.51,1.48,.95),E(T,C,J,N,.7,.85,.26),A<5){const v=it+(A+.5)*M/6,x=o(B,v,.95+i()*.34,.12-i()*.46);E(i()>.5?tt:J,C,x,N,.58,.87,1.12)}});const W=o(J,it,0,-.066),z=o(W,0,0,-.076);for(let T=0;T<3;T++){const A=o(W,T*M/3,.085),C=o(W,(T+1)*M/3,.085);E(J,C,A,13517093,1.3,1,1),E(z,A,C,11284512,.47,1,1)}}if(!n){const U=s(-.085,4.78,-.09);O([P(Q[7],.094),[.091,4.46,-.04,.097],P(U,.082)],6,S,!0);for(let j=0;j<6;j++){const it=M*j/6,tt=o(U,it,.074,-.024),J=o(tt,it,.03,.15+.23*i()),B=o(tt,it,0,0,.042),F=o(tt,it,0,0,-.042);E(B,F,J,w,.79,.87,1.2),E(B,J,U,w,.74,1.25,.59)}for(const[j,it]of[[3,-1.68],[5,.13],[6,2.14],[7,4.95]]){const tt=Q[j],J=o(tt,it,.28+i()*.31,.29*i()),B=o(J,it,.21,.22,-.059);O([P(tt,.067),P(J,.043),P(B,.028)],4,S,!0),O([P(J,.025),P(o(J,it-.16,.18,.31),.014),P(o(J,it-.68,.32,.46))])}}}function Y(){I(.25,5);const Q=V=>s(-.037*V+.14*Math.sin(V*.82),V,.022*V);O([-.05,.3,1.8,3.2,4.8,6.4,7.4,8.3,9.12].map((V,U)=>P(Q(V),[.31,.212,.176,.153,.119,.086,.055,.031,0][U])),6);for(let V=0;V<55;V++){e=(V+731)*141321;const U=1.53+V*.133+.16*i(),j=V*2.398+i()*.52,it=(.59+.41*i())*(.18+(9-U)*.225),tt=Q(U),J=(i()-.5)*.46*it,B=it*(.28+.27*i())-.13,F=o(tt,j,it*.61,-B*.86,J),N=o(tt,j,it,-B+.038+i()*.13,J*.74),W=n||[3,16,23,31,32,37,42,44,45,48,51,53,54].includes(V);if(!n&&!W){O([P(tt,.013+it*.023),P(F,.017),P(N)],3,R);for(const v of[-1,1]){const x=v<0?F:tt.clone().lerp(F,.63);E(o(x,j,0,.024),o(x,j,0,-.024),o(x,j,it*.24,-.12,v*it*.19),R)}continue}const z=n?V%2?2442292:3494974:V%3?3490624:5523259,T=it*.41+.07,A=o(tt,j,it*.37,.22-B*.37,J*.75),C=o(tt,j,0,.43);for(const v of[-1,1]){const x=o(tt,j,.06,-.12,v*T*.53),p=o(F,j,-it*.22,-T*.48,v*T),a=o(F,j,it*.18,-T*.64,v*T*.76),l=o(F,j,0,-.06,v*T*.43);E(C,A,x,z,1,1.15,.32),E(x,A,p,z,.39,.86,.67),E(A,p,l,z,1,.82,.66),E(A,l,F,z,1.13,.83,1.26),E(l,F,a,z,.63,1.14,.73),E(F,l,N,z,1.42,.78,1.27)}}}function $(){I(.39,10);const Q=17,V=s(0,0,0),U=s(-.12,.88,.066),j=Array.from({length:Q},(F,N)=>[M*N/Q,.92+i()*.16,i()*.14+(N%2?.19*i():0)]),it=(F,N,W=0,z=0)=>j.map(([T,A,C])=>o(F,T,A*N,W+C*z)),tt=[it(V,.5,-.08),it(V,.34,.21),it(s(-.075,.52,.02),.282),it(U,.29,0,1),it(U,.235,0,.95),it(U,.18,-.06,.68),it(U,.16,-.1,.55),it(U,.11,-.12,.42),it(U,.08,-.31)];[S,S,S,w,w,n?9790260:7759962,w,4404521].forEach((F,N)=>L(tt[N],tt[N+1],F,N===0?.28:.85,N===7?.23:1));const B=o(U,0,0,-.57);tt[8].forEach((F,N)=>E(F,B,tt[8][(N+1)%Q],2105117));for(const[F,N,W]of j){const z=o(U,F,.266*N,W*.86),T=o(z,F,0,0,.033),A=o(z,F,0,0,-.029),C=o(z,F,.045,.035+.17*i());E(T,A,C,w),E(C,A,o(z,F,.042,-.11),S),E(T,C,o(z,F,.042,-.11),S)}O([[-.07,.46,.05,.12],[.26,.59,.22,.094],[.38,.72,.23,.081]],7,S,!0);for(let F=0;F<8;F++){const N=M*F/8+.4*i(),W=.47+.23*i(),z=o(V,N,.17,.36),T=o(V,N,W,.064,.145),A=o(V,N,W+.18,.077,.23),C=o(V,N,W+.48,-.04,.11);O([P(z,.127),P(T,.065),P(A,.046),P(C)],5),O([P(A,.042),P(o(A,N,.064,.001,.15),.03),P(o(A,N,.32,-.09,.33))],3)}for(let F=0;F<5;F++){const N=.41+F*.066,W=1.58+.37*Math.sin(F*4.41),z=o(s(-.08,N,.03),W,.225),T=.092+i()*.073,A=Array.from({length:7},(v,x)=>o(z,W-1.05+.35*x,T,T*(.16*Math.cos(x)-.23))),C=n?12225620:8746853;for(let v=0;v<6;v++)E(z,A[v],A[v+1],C,.37,1.26,1.29),E(o(z,0,0,-.054),A[v+1],A[v],w,.48,1,1)}}function ot(){const Q=s(0,0,0);for(let V=0;V<5;V++){const U=o(Q,V*2.4,V===0?0:.21,-.018);for(let tt=0;tt<6;tt++){const J=tt*2.4+i(),B=.08+i()*.15,F=.18+i()*.3,N=o(U,J,.064,F*.82),W=o(U,J,B,F*(.46+.8*i()),.063),z=o(N,J,0,0,.012),T=o(N,J,0,0,-.012),A=n?tt%2?8490305:5729082:tt%2?10455388:11707776;E(o(U,J,0,0,.021),z,T,A,.27,1,1),E(o(U,J,0,0,.021),T,o(U,J,0,0,-.021),A,.27,1,.27),E(z,W,T,A,.97,1.36,.79)}const j=V*2.4+.3,it=o(U,j,.08,.45+.29*i());for(const tt of[j,j+1.57]){const J=n?6713914:9928795;if(E(o(U,tt,.008),o(it,tt,.004),o(U,tt,-.008),J),E(o(it,tt,.004),o(it,tt,-.004),o(U,tt,-.008),J),V<3){const B=o(it,j,.062,.19),F=o(it,j,.026,.067),N=o(F,tt,-.023),W=o(F,tt,.023);E(N,W,it,9401935),E(N,B,W,n?11833442:13549207)}}if(V>=3)for(let tt=0;tt<6;tt++){const J=tt*M/6,B=n?16768922:14537394;E(it,o(it,J,.042,.01,.024),o(it,J,.046,.021,-.018),B,.43,1.2,1)}}}[G,Y,$,ot][t]();const K=new Xt;K.setAttribute("position",new At(r,3)),K.setAttribute("color",new At(h,3)),K.computeVertexNormals();const X=new Qt;return X.add(new Gt(K,new se({vertexColors:!0,side:$t}))),X}const ap=Object.freeze(Object.defineProperty({__proto__:null,build:rp},Symbol.toStringTag,{value:"Module"}));function cp(n=!1){let t=4191999;const e=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,i=z=>(e()*2-1)*z,{sin:s,cos:o,PI:r}=Math,h=(z,T,A)=>new ht(z,T,A),m=(z,T,A=0)=>h(s(z)*T,A,o(z)*T),M=(z,T,A,C)=>z.clone().add(h(T,A,C)),S=(z,T,A)=>z.clone().lerp(T,A),w=z=>new Tt(z),R=(z,T)=>z.clone().multiplyScalar(T),E=w(n?6968382:5787463),L=w(n?13142094:11966582),O=w(2170139),P=[],I=[];function G(z,T,A,C,v=C,x=C){P.push(z.x,z.y,z.z,T.x,T.y,T.z,A.x,A.y,A.z),I.push(C.r,C.g,C.b,v.r,v.g,v.b,x.r,x.g,x.b)}function Y(z,T,A,C,v,x=v){G(z,T,A,v,v,x),G(z,A,C,v,x,x)}function $(z,T,A,C=E,v=.29){let x=h(0,0,1),p;const a=Array.from({length:A},()=>1+i(v));if(z.forEach((l,c)=>{const d=z[Math.min(z.length-1,c+1)].clone().sub(z[Math.max(0,c-1)]).normalize();Math.abs(x.dot(d))>.98&&(x=h(1,0,0));const f=d.clone().cross(x).normalize();x=f.clone().cross(d).normalize();const u=a.map((g,_)=>{const y=2*r*_/A+c*.09,b=T[c]*(1+i(.09));return l.clone().addScaledVector(x,o(y)*b).addScaledVector(f,s(y)*b)});if(c)for(let g=0;g<A;g++){const _=(g+1)%A,y=R(C,a[g]*(1+i(.09)));Y(p[g],p[_],u[_],u[g],R(y,c===1?.63:.94),y)}p=u}),T.at(-1)>.05)for(let l=2;l<A;l++)G(p[0],p[l-1],p[l],L)}const ot=[[0,-.28,0,1.18,.63,-.26],[-.02,.18,0,1.03,.69,-.26],[-.04,.58,.02,.95,.72,-.32],[-.08,1.04,.01,.9,.69,-.35],[-.1,1.63,0,.88,.44,-.3],[-.03,1.94,-.02,.84,.24,-.18],[.04,2.22,-.04,.86,0,-.15],[.1,2.49,-.09,.91,0,-.12],[.15,2.95,-.16,.72,0,-.06],[.17,3.29,-.16,.27,0,-.06]],K=24,X=Array.from({length:K},(z,T)=>(T%2?-.055:.065)+i(.065)),Q=ot.map(([z,T,A,C,v,x],p)=>Array.from({length:K+1},(a,l)=>{const c=x+v+(2*r-2*v)*l/K,d=X[l%K]*(p<3?1.55:1);return m(c,C+d+i(.018),T).add(h(z,0,A))}));for(let z=6;z<Q.length;z++)Q[z][K]=Q[z][0];for(let z=0;z<K;z++){const T=R(E,1+i(.31)),A=S(T,w(n?5460527:3683891),.55);for(let C=1;C<Q.length;C++){const v=Q[C-1],x=Q[C],p=[.27,.54,.78,.95,1.07,1,.91,.81,.65,.48],a=C<3?A:T;Y(v[z],v[z+1],x[z+1],x[z],R(a,p[C-1]),R(a,p[C]));const l=(c,d)=>{const f=d<c?S(v[z],S(v[z+1],x[z+1],d/c),c):S(v[z],S(x[z],x[z+1],c/d),d),u=h(ot[C][0],f.y,ot[C][2]);return f.addScaledVector(f.clone().sub(u),.009)};if(C>1&&C<8){const c=.13+e()*.62;G(l(c,.02),l(c+.04,.51),l(c+.15,.89),R(T,.3+i(.14))),G(l(.83,.32),l(.92,.21),l(.95,.98),R(a,1.45))}if(z===1&&C===4)for(const c of[.18,.57]){const d=(y,b)=>M(l(y,b),.003,0,.012),f=d(c-.06,.17),u=d(c+.12,.79),g=d(c-.074,.42),_=d(c+.12,.48);G(f,g,u,O),G(f,_,u,R(L,1.45)),G(g,u,d(c-.016,.63),L)}}}const V=Q.slice(0,7).map(z=>z[0]).concat(Q.slice(0,6).reverse().map(z=>z[K])),U=[V,...[.84,.63,.41].map((z,T)=>V.map(A=>h(A.x*z-.04*T,A.y*(1-.11*T),A.z*z-[.02,.37,.62][T]+i(.045))))];U.slice(1).forEach((z,T)=>{const A=U[T];for(let C=1;C<z.length;C++){const v=R(T===0?E:O,1+i(.33));Y(A[C-1],A[C],z[C],z[C-1],v,R(O,T===0?1.1:.29)),T===2&&G(z[C-1],z[C],h(-.16,.59,-.47),R(O,.23))}}),G(U[3][0],U[3].at(-1),h(-.16,.59,-.47),R(O,.23));for(let z=1;z<12;z++){const T=(.2+(z-1)*.134)*r+i(.1),A=i(.22),C=1.76+e()*.95,v=[m(T,.71,.93+i(.16)),m(T,.95,.53),m(T+A,1.24,.21),m(T+A*.72,C*.81,.065),m(T+A*1.32,C,-.11)];$(v,[.118,.3,.21,.112,.035],5,R(E,.73)),$([v[2],m(T-.29,1.66,.065),m(T-.45,2+i(.24),-.065)],[.11,.07,.013],3,R(E,.65))}const j=[[[.1,2.2,0],[-.62,3.05,.2],[-1.14,3.53,.45],[-1.55,4.62,.38],[-2.36,5.14,.6],[-2.82,6.18,.28],[-3.23,6.66,.36]],[[.12,2.42,-.05],[.53,3.27,-.28],[.52,4.46,-.44],[1.06,5.52,-.71],[.85,6.31,-.79],[1.2,7.15,-.65],[1.15,8.12,-.71]],[[.19,2.14,0],[.88,2.91,.4],[1.12,3.57,1.1],[1.94,4.11,1.27],[2.91,4.27,1.94],[3.3,5.05,2.13],[3.87,5.45,2.02]],[[-.12,2.36,-.12],[-.36,3.11,-.76],[-.92,3.85,-1.37],[-.77,4.83,-2.1],[-1.12,5.26,-2.83],[-1.12,6.03,-3.41],[-.96,6.35,-3.98]]].map(z=>z.map(T=>h(...T))),it=[[[3,-3.96,5.58,3.26],[4,-5.14,6.17,.94],[5,-4.47,7.37,-1.89],[6,-2.81,8.42,1.91]],[[2,4.7,6.68,-1.29],[4,2.86,8.03,-3.43],[5,3.77,8.78,1.17],[6,1.85,10.08,-.36],[5,-1.73,9.6,-1.13]],[[2,-.71,5.42,5.02],[3,1.78,6.67,4.21],[5,3.47,6.09,3.88],[6,5.13,6.09,1.45]],[[3,-3.89,6.72,-3.52],[5,-1.61,7.24,-4.96],[6,1.52,7.62,-4.64]]],tt=[];for(const[z,T]of j.entries()){$(T,[.54,.485,.391,.32,.245,.181,.11],8);for(const[A,C,v,x]of it[z]){const p=T[A],a=h(C,v,x),l=a.clone().sub(p);l.y=0,l.normalize();const c=h(l.z,0,-l.x),d=[p];for(let u=1;u<5;u++){const g=u/5;d.push(S(p,a,g).addScaledVector(c,i(.27)).addScaledVector(l,i(.16)).add(h(0,g*g*.48+i(.19),0)))}d.push(a);const f=A<5?.19:.134;$(d,[f,f*.84,f*.57,f*.39,f*.22,.018],5),tt.push([a,l,c]);for(let u=0;u<2;u++){const g=d[2+u],_=u?1:-1,y=c.clone().multiplyScalar(_).addScaledVector(l,i(.5)).normalize(),b=g.clone().addScaledVector(y,1.37+i(.33));b.y=Math.min(10.34,g.y+.83+i(.69));const D=[g,M(S(g,b,.36),i(.14),i(.32),i(.17)),M(S(g,b,.74),i(.13),.31,i(.11)),b];$(D,[.074,.053,.034,.011],4),tt.push([b,y,l])}}}const J=w(n?14958366:11547678);if(n){const z=w(16737084),T=w(10363157);$([h(.12,.38,.52),h(.13,.47,.51),h(.07,.78,.48),h(.045,.92,.45),h(.015,1.02,.38)],[.105,.166,.136,.11,.043],10,J),$([h(.04,.94,.52),h(.08,.82,.66),h(.135,.61,.72),h(.17,.68,.77),h(.24,.83,.78)],[.09,.068,.069,.071,.046],10,z),$([h(.24,.808,.78),h(.25,.854,.78)],[.049,.049],10,T);for(let A=0;A<4;A++){const C=.216+.016*A;$([h(C,.84,.782),h(C+.028,.866,.806),h(C+.091,.868-.012*A,.803)],[.014,.012,.006],6,w(14390380))}for(let A=0;A<6;A++)$([h(.058+A*.014,.91,.602),h(.084+A*.013,.764,.71)],[.003,.004],4,T)}const B=S(j[2][4],j[2][5],.68),F=j[2][5].clone().sub(j[2][4]).normalize();$([B.clone().addScaledVector(F,-.078),B.clone().addScaledVector(F,.078)],[.247,.24],9,J);for(const z of[-1,1]){let T,A;for(let C=0;C<=8;C++){const v=C/8,x=M(B,-v*.44+v*z*.27+s(v*7)*.095,-v*(z<0?1.29:.73),.216+s(v*8)*.06+v*.15),p=m(C*.53,.057-v*.017,.015),a=x.clone().sub(p),l=x.clone().add(p);C&&Y(T,A,l,a,R(J,1+i(.33))),T=a,A=l}G(T,A,M(A,-.1,-.16,.01),J)}for(const[z,T,A]of tt){const C=Math.min(z.y-.93,2.5+e()*3.31),v=S(w(4544049),w(10528074),e());for(let x=0;x<4;x++){const p=z.clone().addScaledVector(T,e()*.69).addScaledVector(A,(x-1.5)*.48),a=C*(.55+.45*e()),l=n?R(v,1+i(.26)):R(E,1+i(.24)),c=[z,M(p,0,.16+i(.33),0)];for(const g of[.14,.39,.72,1]){const _=p.clone().addScaledVector(T,.26+i(.15));c.push(M(_,-g*.42+i(.09),-a*g,i(.09)))}const d=e()*r;let f,u;for(let g=0;g<c.length;g++){const _=c[g],y=(n?[.054,.148,.111,.069,.029,.002]:[.025,.023,.015,.012,.009,.002])[g],b=m(d+i(.52),y,.15*y),D=_.clone().sub(b),H=_.clone().add(b);if(g){const k=n?[.44,1.29,.98,.71,.94,1.44]:[1,1,1,1,1,1];Y(f,u,H,D,R(l,k[g-1]),R(l,k[g]));const q=n?g===1?2:3:1;for(let et=0;et<q;et++){const st=S(c[g-1],_,(et+.25+e()*.48)/q),rt=(et+g)%2===0?1:-1,nt=m(d+i(.59),rt*(y+e()*.27),-.21-e()*.42),Z=m(d,rt*(n?.115:.019),.01),at=R(l,1.3+i(.51));(x!==0||g!==1||!n)&&G(st,st.clone().add(Z),st.clone().add(nt),at)}}f=D,u=H}}}for(let z=0;z<P.length;z+=3){const T=Math.hypot(P[z],P[z+2]);if(T>3.5){const A=(3.5+2.48*Math.tanh((T-3.5)/2.48))/T;P[z]*=A,P[z+2]*=A}}const N=new Xt;N.setAttribute("position",new At(P,3)),N.setAttribute("color",new At(I,3)),N.computeVertexNormals();const W=new Qt;return W.add(new Gt(N,new se({vertexColors:!0,side:$t}))),W}const lp=Object.freeze(Object.defineProperty({__proto__:null,build:cp},Symbol.toStringTag,{value:"Module"}));function fp(n=!1){const t=new Qt,e=[],i=[];let s=9713;const o=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,r=a=>a[Math.floor(o()*a.length)],h=(a,l,c)=>new ht(a,l,c),m=(a,l,c,d)=>h(a.x+l,a.y+c,a.z+d),M=(a,l,c)=>a.clone().lerp(l,c),S=a=>a.reduce((l,c)=>l.add(c),h(0,0,0)).divideScalar(a.length),w=h(1,0,0),R=h(0,1,0);h(0,0,1);const E=(a,l)=>new Tt(a).multiplyScalar(l);function L(a,l,c){const[d,f,u]=a,g=c&&f.clone().sub(d).cross(u.clone().sub(d)).dot(d.clone().sub(c))<0,_=new Tt(l);for(let y=2;y<a.length;y++){const b=g?y:y-1;for(const D of[d,a[b],a[2*y-1-b]])e.push(D.x,D.y,D.z),i.push(_.r,_.g,_.b)}}function O(a,l,c=!0,d=[]){for(let f=1;f<a.length;f++){const u=a[f-1],g=a[f],_=S([...u,...g]);for(let y=0;y<u.length;y++){const b=(y+1)%u.length;L([u[y],u[b],g[b],g[y]],E(l,d[y]??1),_)}}c&&(L(a[0],E(l,.73),S(a[1])),L(a.at(-1),E(l,.85),S(a.at(-2))))}function P(a,l,c,d=6,f=R){let u=f;const g=a.map((_,y)=>{const b=a[Math.min(y+1,a.length-1)].clone().sub(a[Math.max(0,y-1)]).normalize(),D=b.clone().cross(Math.abs(b.dot(u))>.98?w:u).normalize(),H=u=D.clone().cross(b),k=Array.isArray(l)?l[y]:l;return Array.from({length:d},(q,et)=>{const st=et*Math.PI*2/d;return _.clone().addScaledVector(D,k*Math.cos(st)).addScaledVector(H,k*Math.sin(st))})});O(g,c)}const I=(a,l,c,d,f)=>[h(a,l-d/2,c-f/2),h(a,l-d/2,c+f/2),h(a,l+d/2,c+f/2),h(a,l+d/2,c-f/2)];function G(a,l,c,d,f,u,g){O([I(a-d/2,l,c,f,u),I(a+d/2,l,c,f,u)],g,!0,[.57,.87,1,.88])}const Y=n?[10049333,11168063,11565641,9524792]:[6707018,8022873,7365978,6313547],$=n?14994848:10656382,ot=n?8013096:4735035,K=n?3418409:2894888,X=n?11876387:8668471,Q=n?11511953:8934196,V=n?14006138:9798753,U=n?[3157546,4271911,7088925,9906968,11744030,12401443,11547165]:[3224626,4539714,5456699,6767928,7881270,8865335,8405043],j=[[-1.91,.432],[-1.72,.498],[-1.43,.573],[-1.12,.631],[-.79,.676],[-.45,.699],[-.1,.703],[.25,.688],[.58,.644],[.91,.571],[1.21,.465],[1.48,.328],[1.7,.185],[1.92,.016]],it=[.022,.353,.596,.762,.869,.932,.975,1],tt=[0,.042,.124,.25,.411,.599,.798,1];function J(a,l,c,d=0,f=0){const[u,g]=j[a],_=u/1.92,y=.071+(_<0?.135:.205)*_**4,b=.681+(_<0?.101:.204)*_*_;return h(u-_**5*(_<0?.148:.347)*(1-tt[l]),y+(b-y)*tt[l]+f,c*(it[l]*g+d))}const B=[1,2,3,5,7,9,10,11];for(const a of[-1,1]){for(let c=0;c<7;c++){const d=u=>{const g=J(u,c,a,.011,-.006),_=J(u,c+1,a),y=-.024*a*Math.min(1,(c+1)/3,u===13?.5:1),b=.022*Math.max(.18,1-c/5);return[g,_,m(_,0,b,y),m(g,0,b,y)]},f=u=>!n&&(a===1&&(c===5&&u===4||c===4&&(u===4||u===5))||a===-1&&u===9&&c===6);for(let u=0;u<j.length-1;u++){if(f(u))continue;const g=d(u),_=d(u+1),y=(k,q)=>{const et=o()*.45-.26,st=o()*.48-.29;for(let nt=0;nt<4;nt++)k[nt].lerp(q[nt],nt===0||nt===3?et:st);L(k,r(Y),S(q));const rt=M(k[0],k[1],.5);L([k[0],M(rt,S(q),-.28),rt],$)};f(u-1)&&y(g,_),f(u+1)&&y(_,g);const b=S([...g,..._]),D=!n&&o()<.075?r(Y):U[c];L([g[0],_[0],_[1],g[1]],E(D,.83+o()*.3),b),L([g[1],_[1],_[2],g[2]],ot,b),L([g[2],_[2],_[3],g[3]],E(r(Y),.44+c*.066),b),L([g[3],_[3],_[0],g[0]],K,b);const H=(k,q)=>m(M(M(g[0],_[0],k),M(g[1],_[1],k),q),0,-.0014,a*.0021);if(c===6&&L([H(0,.53),H(1,.53),H(1,.713),H(0,.713)],E($,.83+o()*.17),b),c>0){const k=n?1:6;for(let q=0;q<k;q++){const et=o()*.62,st=o()*.83+.05,rt=o()*(n?.034:.105),nt=.08+o()*.29,Z=(at,lt)=>m(H(at,lt),0,0,.001*a);L([Z(et,st),Z(et+nt,st+rt*.3),Z(et+nt*.46,st+rt)],n?E(D,1.23):r([K,...Y,$]),b)}if(!n&&c>=2){const q=r([7102804,6641997,9271134,10259059]),et=(Z,at)=>m(H(Z,at),0,-5e-4,.0017*a);let st=0,rt=.03;for(let Z=1;Z<=5;Z++){const at=Z*.2,lt=Z===5?.03:.038+o()**3*.32;L([et(st,.01),et(at,.01),et(at,lt),et(st,rt)],q,b),st=at,rt=lt}const nt=(Z,at)=>m(M(M(g[3],_[3],Z),M(g[2],_[2],Z),at),0,.001,-a*.002);for(let Z=0;Z<3;Z++){const at=.08+o()*.44,lt=.1+o()*.75;L([nt(at,lt),nt(at+.36,lt+.012),nt(at+.16,lt+o()*.049)],r([ot,K,...Y]),b)}}if(B.includes(u)){const q=H(.012,.34);L([m(q,-.008,-.005,0),m(q,.009,-.005,0),m(q,0,.011,0)],K,b)}}}}for(const c of B){const d=[];for(let f=1;f<=7;f++){const u=J(c,f,a,-.023,.016-f*.002),g=m(u,0,.035*Math.max(0,1-f/6),-a*.038*Math.min(1,f/3));d.push([m(u,-.023,0,0),m(u,.023,0,0),m(g,.023,0,0),m(g,-.023,0,0)])}O(d,E(r(Y),.78),!0,[.5,.78,1,.78])}const l=j.map((c,d)=>{const f=J(d,7,a,-.01,.018);return I(f.x,f.y,f.z,.052,.071)});!n&&a<0?(O(l.slice(0,10),ot),O(l.slice(10),ot)):O(l,ot,!0,[.65,.83,1.23,.86]);for(let c=0;c<13;c++){if(!n&&a<0&&c===9)continue;const d=l[c],f=l[c+1],u=(g,_)=>m(M(M(d[2],d[3],_),M(f[2],f[3],_),g),0,.001,0);L([u(.03,.4),u(.83,.27),u(.53,.48)],r(Y))}}for(let a=0;a<7;a++){const l=c=>{const d=J(0,c,-1),f=J(0,c,1);return[d,f,m(f,.039,0,0),m(d,.039,0,0)]};O([l(a),l(a+1)],E(a===6?X:r(Y),.82),!0,[1,.9,.82,.8])}G(-1.895,.796,0,.079,.06,.905,ot);const F=j.map((a,l)=>{const c=J(l,0,1);return I(c.x,c.y-.027,0,.086,.073)});O(F,K);const N=tt.map((a,l)=>{const c=J(13,l,1);return[h(c.x-.048,c.y,-.044),h(c.x+.044,c.y,-.032),h(c.x+.044,c.y,.032),h(c.x-.048,c.y,.044)]});N.push(N.at(-1).map(a=>m(a,.023,.082,0))),O(N,ot,!0,[1,.65,1,.75]);function W(a,l,c,d,f,u){for(let g=0;g<u;g++){const _=a+d*(o()*.59-.47),y=c+f*(o()-.5)*.89,b=n?ot:r([$,K,ot]);L([h(_,l,y),h(_+d*(.07+.24*o()),l,y),h(_+d*.05,l,y+.001+.008*o())],b)}}for(let a=-3;a<=3;a++){const l=1.535-.048*a*a,c=a*.103,d=.222+.003*o();G(-.07,d,c,2*l,.029,.098,E(r(Y),.58)),W(-.07,d+.016,c,2*l,.095,6)}for(const[a,l,c]of[[-1.28,1.073,.571],[-.2,1.285,.543],[.86,1.044,.577]]){for(const d of[-1,1]){G(a,c-.043,d*(l/2-.048),.334,.061,.088,ot);const f=h(a,c,d*(l/2-.061));P([m(f,0,.017,0),m(f,0,.024,0)],.012,Q,5)}G(a,c,0,.276,.041,l,r(Y));for(let d=0;d<10;d++){const f=a+(o()-.5)*.246,u=(o()-.62)*l*.7;L([h(f,c+.021,u),h(f+.006,c+.021,u+.04),h(f,c+.021,u+l*.23)],n?ot:r([ot,$]))}}for(let a=0;a<5;a++){const l=c=>{const d=.359*(1-c)+.012*c;return I(1.35+c*.53,.811+c*.092,0,.033,d*2)};O([l(a*.2),l(a*.2+.193)],r(Y))}G(1.61,.89,0,.05,.072,.052,Q),G(1.61,.934,0,.195,.027,.041,Q);for(const a of[-1,1]){const l=a*.662;G(.41,.737,l,.125,.027,.071,Q),P([h(.41,.739,l),h(.41,.802,l)],.014,Q),P([h(.355,.853,l),h(.359,.807,l),h(.41,.787,l),h(.46,.807,l),h(.465,.853,l)],.011,Q,5)}function z(a,l,c){const d=l.clone().sub(a).normalize(),f=d.clone().cross(R).normalize(),u=(_,y=0,b=0)=>M(a,l,_).addScaledVector(f,y).addScaledVector(R,b);if(P([a,u(.065),u(.087),u(.63),u(c?.753:.93)],[.019,.019,.028,.026,.014],r(Y),8),P([u(.316),u(.391)],.03,K,7),P([u(.312),u(.324)],.034,Q,7),c){L([u(.749,-.015),u(.749,.016),u(.808,.009)],$);return}const g=(_,y,b)=>[u(_,-y),u(_,-y*.91,b*.49),u(_,0,b),u(_,y*.91,b*.49),u(_,y),u(_,0,-b*.6)];O([g(.692,.033,.024),g(.81,.082,.019),g(.953,.091,.013)],r(Y)),O([g(.953,.091,.013),g(.986,.088,.013),g(1,.065,.012)],X,!1),L(g(1,.065,.012),ot),L([u(.819,.022,.021),u(.945,.055,.014),u(.84,.033,.022)],$)}z(h(-1.58,.614,-.281),h(1.232,.604,-.345),!1),z(h(1.312,.621,.272),h(-1.65,.597,.351),!n);const T=[h(1.68,.921,0),h(1.62,.922,.048),h(1.55,.906,0),h(1.61,.914,-.043),h(1.66,.923,0),h(1.58,.917,.089),h(1.445,.894,.282),h(1.432,.84,.386),h(1.415,.59,.456),h(1.387,.405,.469)];if(n&&T.push(h(1.336,.183,.439),h(1.21,.037,.433),h(.91,.02,.514),h(.65,.02,.599)),P(T,.017,V,6),!n)for(let a=0;a<6;a++){const l=T.at(-1);P([m(l,o()*.02-.01,.022,0),m(l,o()*.07-.047,-o()*.13,.04*o())],.004,V,3)}const A=[];for(let a=0;a<=50;a++){const l=a*.53;A.push(h(-1.61+(.109+.012*Math.sin(l*1.2))*Math.cos(l),.313+.0018*a+.01*Math.sin(l*1.17),.19*Math.sin(l)))}P(A,.016,V,5),G(-1.605,.273,0,.321,.047,.677,ot);const C=n?4086353:3885377;G(-.737,.314,.132,.384,.153,.211,C),G(-.737,.399,.132,.4,.042,.227,E(C,1.35)),G(-.737,.387,.251,.057,.064,.01,Q),P([h(-.82,.419,.132),h(-.81,.46,.132),h(-.66,.46,.132),h(-.65,.419,.132)],.012,ot,5);const v=[h(-.876,.423,.128),h(-.932,.419,.201),h(-.971,.313,.247),h(-.95,.245,.33),h(-.815,.245,.317),h(-.608,.244,.35),h(-.47,.246,.239),h(-.423,.243,.11)];P(v,.004,V,3);for(let a=3;a<7;a++){const l=c=>M(v[a],v[a+1],c);P([l(.21),l(.33),l(.52),l(.65)],[.011,.023,.023,.011],a%2?X:$,5)}if(n){const a=(d,f)=>Array.from({length:14},(u,g)=>h(.359+f*Math.cos(g*Math.PI/7),d,-.077+f*Math.sin(g*Math.PI/7)));O([a(.239,.101),a(.477,.135)],7902358,!1),O([a(.477,.135),a(.477,.127),a(.25,.095)],4215382,!1),L(a(.25,.095),2635578),O([a(.466,.139),a(.482,.139)],$,!1),P(Array.from({length:11},(d,f)=>h(.359+.138*Math.cos(f*Math.PI/10),.448+.11*Math.sin(f*Math.PI/10),-.077+.101*Math.sin(f*Math.PI/10))),.005,Q,4);const l=16759337,c=(d,f,u)=>h(-.2+d,f+.569,u+.032);for(const d of[-1,1]){const f=(u,g,_,y=.097)=>{const b=d*y;return[[-g,0],[-g,.037],[-g*.74,.059],[0,.071],[g*.79,.059],[g,.037],[g,0]].map(([D,H])=>c(b+D,_+H,u))};O([f(-.248,.052,.027,.128),f(-.169,.079,.016,.11),f(-.084,.085,.008),f(.177,.088,.003),f(.237,.075,-.004)],l,!0,[.8,1,1.1,1.03,.91,.78,.6]),G(-.2+.097*d,.643,-.021,.06,.009,.068,16772539)}P([c(-.146,.062,-.18),c(-.097,.072,-.261),c(0,.077,-.285),c(.097,.072,-.261),c(.146,.062,-.18)],.047,15902239,7);for(const d of[.035,.156]){const f=u=>[c(u,.077,d),c(u,.077,d+.032),c(u,.068,d+.032),c(u,.068,d)];O([f(-.183),f(.183)],K),G(-.194,.651,d+.048,.048,.014,.044,4800049)}}const x=new Xt;x.setAttribute("position",new At(e,3)),x.setAttribute("color",new At(i,3)),x.rotateX(n?.024:.246),x.rotateZ(n?0:-.033),x.rotateY(n?0:.057),x.computeBoundingBox();const p=x.boundingBox.getCenter(new ht);return x.translate(-p.x,-x.boundingBox.min.y-.008,-p.z),x.computeVertexNormals(),t.add(new Gt(x,new se({vertexColors:!0,side:$t}))),t}const up=Object.freeze(Object.defineProperty({__proto__:null,build:fp},Symbol.toStringTag,{value:"Module"})),Oc=`
uniform sampler2D shadeMap;
uniform mat4 sunSpace;
uniform float tap;
float sunlit(vec3 pos){
  vec3 p=(sunSpace*vec4(pos,1.)).xyz*.5+.5;
  if(any(greaterThan(abs(p.xy-.5),vec2(.499))))return 1.;
  float z=p.z-.00078;
  vec2 o=vec2(tap,0.);
  float light=step(z,texture2D(shadeMap,p.xy+o.xy).x);
  light+=step(z,texture2D(shadeMap,p.xy-o.xy).x);
  light+=step(z,texture2D(shadeMap,p.xy+o.yx).x);
  light+=step(z,texture2D(shadeMap,p.xy-o.yx).x);
  return light*.25;
}`,dp=`
  varying vec3 world,paint;
  void main(){
    paint=color;
    world=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }`,hp=`
  varying vec3 world,paint;
  uniform float past,end,thickness;
  uniform vec3 haze;
  uniform sampler2D dirt;
  ${Oc}
  void main(){
    vec3 sun=normalize(vec3(-.29,.33,-.921));
    vec3 norm=normalize(cross(dFdx(world),dFdy(world)));
    vec3 view=world-cameraPosition;
    float dist=length(view);
    vec3 ray=view/dist;
    float light=sunlit(world+norm*.048);
    float angle=clamp(dot(norm,sun),0.,1.);
    vec2 uv=world.xz+world.yy*vec2(.32,.87);
    vec3 n=texture2D(dirt,uv*.068).rgb;
    vec3 fine=texture2D(dirt,uv*.48).rgb;
    float wet=1.-past;
    float rise=world.y+.15*(n.x-.5)+.04*(fine.x-.5);
    vec3 base=paint*paint;
    float y=dot(base,vec3(.27,.65,.08));
    base=mix(base,vec3(y),wet*.14);
    base*=.74+n.x*.31+fine.x*.24;
    float crust=smoothstep(2.57,2.82,rise)*(1.-smoothstep(2.83,2.89,rise));
    base=mix(base,vec3(.52,.49,.39),wet*crust*(.27+.68*fine.y));
    float silt=1.-smoothstep(-.3,1.+2.*n.r,rise);
    base=mix(base,vec3(.165,.137,.092)*(.58+fine.r),wet*silt*.56);
    float up=norm.y*.5+.5;
    vec3 cool=mix(vec3(.29,.26,.25),vec3(.69,.86,1.04),up);
    vec3 warm=mix(vec3(.54,.405,.31),vec3(.84,.94,1.13),up);
    vec3 sky=mix(cool,warm,past);
    vec3 color=base*(sky*(.68+.32*light)+vec3(1.7,1.18,.76)*angle*light*(.68+.68*past));
    color*=.55+.45*smoothstep(-.18,.98,world.y);
    float rim=pow(1.-max(.0,dot(-ray,norm)),4.);
    color+=vec3(.17,.2,.225)*rim*(.2+.8*light)*(.23+.77*up);
    float highland=smoothstep(95.,116.,length(world.xz));
    float mist=mix(1.-exp(-thickness*thickness*dist*dist),.48+.41*smoothstep(120.,340.,dist),highland);
    float shaft=pow(max(0.,dot(ray,sun)),6.);
    vec3 air=haze+vec3(.295,.18,.087)*shaft;
    float low=exp(-max(world.y,0.)*.53);
    mist+=low*(1.-mist)*min(.27,dist*.005)*(1.-past);
    color=mix(color,air,mist);
    color*=mix(vec3(1.),vec3(.18,.25,.32),end);
    gl_FragColor=vec4(color,1.);
    #include <colorspace_fragment>
  }`;function pp(n,t,e){const i=new I0(-96,96,54,-54,.1,360);i.position.set(-.29,.33,-.921).multiplyScalar(165),i.lookAt(0,0,0),i.updateMatrixWorld();const s=new Ps({side:$t,colorWrite:!1}),o=Math.min(n.capabilities.maxTextureSize,matchMedia("(any-pointer:coarse)").matches?1024:2048),r={tap:{value:1/o},shadeMap:{value:null},sunSpace:{value:new oe().multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse)}},h=t.mesh.material;Object.assign(h.uniforms,r),h.fragmentShader=Oc+h.fragmentShader.replace("#include <tonemapping_fragment>",`
    gl_FragColor.rgb*=mix(vec3(.47,.57,.66),vec3(1.11,1.055,1.01),sunlit(world));
    #include <tonemapping_fragment>
  `);const m={...r,dirt:h.uniforms.earth,past:{value:0},end:{value:0},thickness:{value:0},haze:{value:e.fog.color}},M=new ye({vertexColors:!0,uniforms:m,vertexShader:dp,fragmentShader:hp,side:$t}),S=[];function w(L,O){const P=new Fn(o,o,{format:Cs,depthTexture:new P0(o,o)}),I=new Tc;I.add(L),I.overrideMaterial=s,n.setRenderTarget(P),n.render(I,i),n.setRenderTarget(null),S[O]=P,e.add(L)}const R=[new Tt(10266794),new Tt(15980194)];function E(L,O){e.fog.color.copy(R[L]),e.fog.density=L?.012:.0172,r.shadeMap.value=S[L].depthTexture,m.thickness.value=e.fog.density,m.past.value=L,m.end.value=O}return{material:M,bake:w,set:E}}function xp(n,t){const e=new Map;for(const o of t){o.updateMatrixWorld(!0);const r=o.name==="hills"?"hills":Math.floor(o.position.x/18)+":"+Math.floor(o.position.z/18);e.has(r)||e.set(r,[]),o.traverse(h=>{h.isMesh&&e.get(r).push(h)})}const i=new Qt,s=new ht;for(const o of e.values()){const r=o.reduce((w,R)=>w+(R.geometry.index||R.geometry.attributes.position).count,0),h=new Float32Array(r*3),m=new Uint8Array(r*3);let M=0;for(const w of o){const{attributes:{position:R,color:E},index:L}=w.geometry,O=w.material.color,P=(L||R).count;for(let I=0;I<P;I++){const G=L?L.getX(I):I;s.fromBufferAttribute(R,G).applyMatrix4(w.matrixWorld).toArray(h,M),m[M++]=Math.min(255,255*Math.sqrt(O.r*(E?E.getX(G):1))),m[M++]=Math.min(255,255*Math.sqrt(O.g*(E?E.getY(G):1))),m[M++]=Math.min(255,255*Math.sqrt(O.b*(E?E.getZ(G):1)))}}const S=new Xt;S.setAttribute("position",new He(h,3)),S.setAttribute("color",new He(m,3,!0)),S.computeBoundingSphere(),i.add(new Gt(S,n))}return i}const mp=Object.assign({"./town/baker.js":s3,"./town/bike.js":a3,"./town/bins.js":l3,"./town/bus.js":u3,"./town/cabin.js":h3,"./town/car.js":x3,"./town/chapel.js":g3,"./town/cinema.js":v3,"./town/garden.js":M3,"./town/gate.js":y3,"./town/gazette.js":T3,"./town/greenhouse.js":A3,"./town/hills.js":D3,"./town/home.js":I3,"./town/interior.js":N3,"./town/jetty.js":O3,"./town/lost.js":B3,"./town/pavilion.js":V3,"./town/phone.js":H3,"./town/play.js":X3,"./town/rail.js":q3,"./town/school.js":$3,"./town/schoolyard.js":K3,"./town/shop.js":Q3,"./town/square.js":ep,"./town/van.js":ip,"./town/villas.js":sp,"./town/wild.js":ap,"./town/willow.js":lp,"./town/wreck.js":up}),xr=Math.PI/2,yn=[["bus",5.1,46,-1],["gazette",-5.5,40,1],["lost",-4.6,42.4,1],["school",-16,24],["rail",-9.5,30.5],["schoolyard",-7,26],["bike",-5.7,31.2,-.15],["shop",10.4,24,-1],["baker",10.3,11,-1],["cinema",-12.9,10,1],["square",0,0],["phone",5.1,5.5,-.45],["chapel",13,-12],["play",-23,-5.6],["gate",-12,-12.7],["home",-12,-21],["interior",-12,-21],["garden",-18,-27],["van",-21,-12.8,.04],["car",22,-4.5,.03],["car",-30,16,1.08],["greenhouse",11.7,-24.8],["pavilion",21,18],["willow",-6.6,-54],["cabin",9.7,-55],["wreck",6,-61,.28],["wreck",-21,-59,.72],["jetty",0,-70],["hills",0,0]],kc=[[-24,-21,0,0],[-12,-44,0,1],[-24,-44,0,2],[11,-43,0,2],[24,-43,0,0],[-24,10,0,2],[23,24,0,1],[24,-24,-1,0],[-10,46,2,0],[12,45,2,2],[-24,45,2,1],[24,45,2,0],[-44,44,2,0],[-45,23,1,2],[-45,10,1,1],[-45,-10,1,0],[-45,-23,1,2],[-45,-44,1,0],[45,-43,-1,1],[45,-24,-1,0],[45,-11,-1,1],[45,10,-1,2],[45,24,-1,0],[45,46,-1,1],[-60,-12,2,1],[-59,22,0,0],[60,11,0,1],[59,-21,0,0],[12,64,2,1],[-4,64,2,0],[-21,64,2,2]];for(const n of kc)yn.push(["villas",...n]);for(const[n,t,e]of[[-4,49,1],[4.1,36,-1],[-4,19,1],[5,4,-1],[-4,-12,1],[4,-29,-1],[-4,-42,1],[4,-56,-1],[-24,4,2],[24,4,2],[-29,38,2],[31,-29,1],[-30,-29,1],[30,27,-1],[-30,25,1]])yn.push(["bins",n,t,e,0]);for(const[n,t,e]of[[-5.7,-4,.65],[5.7,-4,-.65],[12,4,2],[-16,3,2],[-3.8,-50,-.53],[20,-58,2],[-29,-4,.7]])yn.push(["bins",n,t,e,1]);for(const[n,t,e]of[[-5.8,7,1],[4.5,26,-1],[28,-4,-1]])yn.push(["bins",n,t,e,2]);for(const n of[-24,-14,9,20])yn.push(["bins",n,-29,2,3]);let Qa=71391;const Ze=()=>(Qa=Math.imul(Qa,48271)>>>0)/4294967296;for(const[n,t]of[[-4.7,36.8],[4.2,14],[-4.9,4.7],[6.7,-7.3],[-7,-7],[-26.4,29],[4.9,-38],[-5.8,-30],[-16.5,-14.3],[16,29],[18,-21],[22,-12],[-19,18],[4.6,-18.8],[-18.6,-49],[-18,37],[26,-52]])yn.push(["wild",n,t,Ze()*4,0,.9+Ze()*.25]);for(let n=0;n<110;n++){const t=n<40?Ze()*148-74:(n%2?1:-1)*(51+Ze()*45),e=n<40?69+Ze()*21:Ze()*122-59;kc.some(([i,s])=>Math.abs(i-t)<6&&Math.abs(s-e)<6)||yn.push(["wild",t,e,Ze()*4,n%8===0?0:1,.71+Ze()*1.01])}for(let n=0;n<62;n++){const t=(3+Ze()*61)*(n%2?1:-1);yn.push(["wild",t,-63+Ze()*3.1,Ze()*4,n%5?3:2,.6+Ze()*.7])}for(const[n,t]of[[-12.7,32.5],[3.9,22.4],[2,38],[-28,3.5],[-22,-30],[4,-13],[7,-18],[-4,-26],[5,-45],[-10,-58],[18,-7],[-22,18]])yn.push(["wild",n,t,Ze()*4,3,.8]);const Ns=[];function gp(n,t){const e=new Map,i=[];for(const[s,o,r,h=0,m=0,M=1]of yn){const S=mp[`./town/${s}.js`];if(!S)throw Error(`Missing scenery: ${s}`);const w=s+m;e.has(w)||e.set(w,S.build(!!t,m));const R=e.get(w).clone();if(R.position.x+=o,R.position.z+=r,R.name=s,R.rotation.y+=h*xr,R.scale.multiplyScalar(M),i.push(R),t||s==="hills"||s==="schoolyard"||s==="jetty")continue;const E=(O,P,I,G)=>{const Y=Math.sin(h*xr),$=Math.cos(h*xr),ot=new Kn;for(const K of[O,P])for(const X of[I,G])ot.expandByPoint(new ht(o+M*(K*$+X*Y),0,r+M*(-K*Y+X*$)));Ns.push([ot.min.x,ot.max.x,ot.min.z,ot.max.z,s])},L=(O,P)=>E(-O,O,-P,P);switch(s){case"school":L(7.55,3.8),E(-1.65,1.65,3.8,4.2);break;case"baker":E(-4.56,4.56,-4.05,4.85);break;case"cinema":E(-6.9,6.9,-6,6.5);break;case"chapel":E(-4.57,4.57,-5.5,4.1),E(-1.95,1.95,4,7.9),E(-2.62,2.62,-7.94,-5.4);break;case"greenhouse":L(3.66,4.56);break;case"shop":E(-4.85,4.85,-4,4.15),E(3.3,4.45,4,4.95),E(-4.35,-1.85,4,5.48);break;case"home":for(const O of[-1,1])E(4.3*O,4.95*O,-5,5),E(1.15,4.4,4.3*O,5*O),E(-4.4,-1.15,4.3*O,5*O);break;case"interior":E(-4.65,-2.1,-1.7,2.27),E(3.48,4.48,-2.41,2.5),E(2.38,3.48,-1.72,.88);break;case"gate":E(-3.5,-1.2,-.2,.2),E(1.2,3.5,-.2,.2),E(-1.4,-1.2,-2.61,-.2);break;case"rail":L(4.5,.22);break;case"bike":E(-.74,.74,-.15,.37);break;case"square":L(2.32,1.25),L(1.25,2.32),L(1.82,1.82);break;case"villas":L([4.28,3.43,4.46][m],[3.35,3.53,3.66][m]);break;case"play":E(-6.35,-1.66,-2.31,.67),E(-.95,.52,.95,1.73),E(2.5,5.33,-2.8,2.92);break;case"willow":L(1.08,1.1);break;case"wild":m!==3&&L([.3,.25,.45][m],[.3,.25,.45][m]);break;case"bins":L([.2,1,.31,.27][m],[.2,.4,.31,.19][m]);break;case"garden":E(-3.6,-3,-.24,.24),E(3,3.6,-.24,.24),E(-3.21,-2.33,-.01,.57);break;case"pavilion":L(2.99,1.58),L(1.58,2.99),L(2.36,2.36),E(-1.12,1.12,2.65,4.06);break;case"car":L(2.28,.84);break;case"van":L(3.3,1.12);break;case"cabin":E(-2.7,2.7,-2.12,1.32),E(-1.47,.69,1.32,1.67),E(-3.23,-2.7,-1.57,-.06);break;case"bus":E(-2.36,1.24,-.87,.08),E(-2.37,-2.23,-.86,.86),E(1.11,1.25,-.86,.86),E(1.8,2.38,.38,.7);break;case"phone":L(.69,.7);break;case"gazette":E(-1.2,1.2,-.15,.22);break;case"wreck":L(1.9,.65);break;case"lost":E(-.75,.72,-.36,.32);break;default:L(.69,.47)}}return xp(n,i)}function tc(n,t){if(Math.abs(n)>69||t>68||t<-75.78||t<-63.55&&Math.abs(n)>1.1||t<-74.4&&n>.43)return!1;for(const[e,i,s,o]of Ns)if(n>e-.27&&n<i+.27&&t>s-.27&&t<o+.27)return!1;return!0}const _p=`
  uniform sampler2D now,then;
  uniform float time,memory,ending,motion,fade,softLevel;
  uniform vec2 ratio,sun;
  varying vec2 v;
  float hash(vec2 p){
    vec3 a=fract(p.xyx*.1031);
    a+=dot(a,a.yzx+33.33);
    return fract((a.x+a.y)*a.z);
  }
  float ripple(vec2 p){
    vec2 a=p;
    for(int i=1;i<=3;i++){
      float k=float(i);
      a+=sin(a.yx*k+vec2(.46,-.67)*k*time)*(.88/k);
    }
    return 1.-abs(sin(a.x+a.y));
  }
  float motes(vec2 p,float speed){
    p+=vec2(.21*sin(.6*time*speed+p.y),-.19*time*speed);
    vec2 cell=floor(p);
    float seed=hash(cell);
    vec2 center=.5+.27*sin(vec2(38.,91.)*seed+time*vec2(.48,.65));
    float d=length(fract(p)-center);
    float radius=.017+.168*pow(seed,4.);
    float disk=1.-smoothstep(.6*radius,1.12*radius,d);
    return (disk*(1.-.78*seed)+.23*exp(-d*11.))*(.5+.5*sin(41.*seed+time*1.2));
  }
  vec3 summer(vec2 x,vec2 q,float r){
    float swaying=sin(time*.76+q.x*3.+q.y*.8);
    vec2 drift=vec2(sin(q.y*21.+time*.93),cos(q.x*18.-time*.72));
    vec2 old=x+motion*(.0014+.009*r*r)*drift;
    vec2 bleed=q/ratio*(.001+.011*r*r);
    vec3 focus=texture2D(then,old).rgb;
    focus.r=texture2D(then,old+bleed).r;
    focus.b=texture2D(then,old-bleed).b;
    vec3 soft=textureLod(then,old,softLevel-1.45).rgb;
    vec3 halo=textureLod(then,old,softLevel+.5).rgb;
    vec3 air=textureLod(then,old,softLevel+2.1).rgb;
    float rim=smoothstep(.12,.66,r);
    vec3 light=mix(focus,soft,.13+.51*rim);
    float bloom=dot(halo,vec3(.36,.53,.11));
    float sunbeam=pow(.5+.5*sin(q.x*19.-q.y*8.+swaying*2.),4.);
    light*=vec3(1.24,1.064,.89);
    light+=(.48+.17*swaying)*halo*vec3(1.,.87,.67);
    light+=vec3(1.,.62,.29)*(.066+.082*sunbeam+.24*bloom)*(.34+air.r);
    light+=air*vec3(.28,.19,.115);
    light+=vec3(.041,.018,.023)*(.64+rim);
    light+=vec3(1.,.73,.32)*(.61*motes(q*8.,.57)*rim+1.36*motes(q*24.,1.32));
    return light/(1.+.34*light);
  }
  void main(){
    vec2 p=v-.5;
    vec2 q=p*ratio;
    float r=length(q);
    float grain=hash(gl_FragCoord.xy+mod(floor(time*18.),71.)*9.)-.5;
    float rise=memory*(1.-memory)*4.;
    float wave=rise>0.?ripple(q*4.2):0.;
    float front=memory*1.75-r-.11+rise*.15*(wave-.5);
    float mask=smoothstep(-.12,.2,front);
    if(memory<.002||memory>.998)mask=memory;
    float edge=rise*exp(-abs(front)*13.);
    vec2 x=v+motion*rise*(.003+.019*edge)*vec2(sin(q.y*53.+wave),cos(q.x*25.-time));
    vec3 b=memory<1.?texture2D(now,x).rgb:vec3(0.);
    vec3 a=memory>0.?summer(x,q,r):vec3(0.);
    float luminance=dot(b,vec3(.23,.71,.06));
    b=mix(vec3(luminance),b,.84)*vec3(.88,.986,1.065);
    vec3 col=mix(b,a,mask);
    vec2 rays=(sun-v)*.09;
    float mist=0.;
    if(sun.y>-.3&&sun.y<1.4){
      for(int i=1;i<6;i++){
        vec2 pt=x+rays*(float(i)+grain*.37);
        float g=mask>.5?texture2D(then,pt).g:texture2D(now,pt).g;
        mist+=smoothstep(.59,.93,g);
      }
    }
    float disc=exp(-3.8*length((v-sun)*ratio));
    col+=mist*vec3(.047,.035,.019)*disc*(1.-ending)*(1.+mask*1.5);
    col+=vec3(.48,.32,.15)*(edge+rise*.51*pow(wave,9.));
    col=sqrt(max(vec3(.0001),col));
    col=(col-.415)*1.135+.422;
    col+=vec3(.012,.022,.033);
    float corners=smoothstep(.08,.82,r);
    col*=1.-(.27+.14*ending-.22*mask)*corners;
    col+=grain*(.051+mask*.01);
    col*=1.-fade;
    gl_FragColor=vec4(col,1.);
  }`;function vp(n){const t=[0,1].map(()=>new Fn(1,1,{colorSpace:$e}));t[1].texture.generateMipmaps=!0,t[1].texture.minFilter=dn;const e=new ht,i={now:{value:null},then:{value:null},time:{value:0},ending:{value:0},memory:{value:0},fade:{value:0},ratio:{value:new Jt},sun:{value:new Jt},motion:{value:1},softLevel:{value:4}},s=new Gt(new Jn(2,2),new ye({uniforms:i,fragmentShader:_p,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}"})),o=new I0(-1,1,1,-1,0,1);function r(m,M){n.setSize(m,M,!1);for(const S of t)S.setSize(m,M);i.ratio.value.set(m/Math.max(m,M),M/Math.max(m,M)),i.softLevel.value=Math.max(2.5,Math.log2(Math.max(m,M)*.018))}function h(m,M,S,w,R,E,L,O){const P=R<=.001,I=R>=.999;for(let G=I?1:0;G<=(P?0:1);G++)S(G),n.setRenderTarget(t[G]),n.render(m,M);i.now.value=t[I?1:0].texture,i.then.value=t[P?0:1].texture,i.time.value=O?0:w,i.motion.value=+!O,i.ending.value=E,i.memory.value=R,i.fade.value=L,e.set(-.29,.26,-.921).add(M.position).project(M),i.sun.value.set(.5+.5*e.x,e.z>1?-10:.5+.5*e.y),n.setRenderTarget(null),n.render(s,o)}return{resize:r,draw:h}}const xo=Math.PI*2,{sin:Me,cos:Ue,min:ec,max:mr}=Math,{smoothstep:bn,degToRad:us}=pn,bp=`
  attribute float joint;
  attribute float flutter;
  attribute vec3 dye;
  uniform mat4 pose[24];
  uniform float clock;
  varying vec3 tint;
  varying vec3 p;
  varying float edge;
  void main() {
    mat4 bone = pose[int(joint)];
    p = (bone * vec4(position,1.)).xyz;
    float wave = sin(33.*p.x + clock*19.) + .55*sin(52.*p.z - clock*25.);
    p += flutter * vec3(.011*wave,.009*wave,.014*sin(clock*22.)+.019);
    vec4 eye = modelViewMatrix * vec4(p,1.);
    vec3 n = normalize(normalMatrix * mat3(bone) * normal);
    edge = 1. - abs(dot(n,normalize(eye.xyz)));
    tint = dye * (.79 + .26*n.y - .13*n.x);
    gl_Position = projectionMatrix * eye;
    #ifdef ECHO
      vec2 offset = n.xy*(.006 + .0028*sin(89.*p.y+floor(clock*15.)));
      gl_Position.xy += vec2(projectionMatrix[0][0],projectionMatrix[1][1])*offset;
    #endif
    #ifdef TRACE
      tint = dye;
      gl_Position.z -= .00012 * gl_Position.w;
    #endif
  }
`,Mp=`
  uniform float exposure;
  uniform float clock;
  varying vec3 p;
  varying vec3 tint;
  varying float edge;
  float grain(vec2 uv) {
    vec3 v = fract(uv.xyx * vec3(.1031,.11369,.13787));
    v += dot(v, v.yzx+19.19);
    return fract((v.x+v.y)*v.z);
  }
  void main() {
    float s = floor(clock * 15.);
    float dust = grain(gl_FragCoord.xy + s);
    float tooth = grain(floor(vec2(p.y*211.+p.x*17., p.x*80.+p.z*41.) + s*.2));
    float alpha = exposure * (.63 + .4*dust + .24*tooth);
    #if defined(ECHO)
      float light = smoothstep(.41,.93,edge + tooth*.2);
      gl_FragColor = vec4(2.,1.63,1.17, alpha*light*(.26+.36*dust));
    #elif defined(TRACE)
      gl_FragColor = vec4(tint, alpha*(.17+.42*tooth));
    #else
      float rim = pow(max(edge,0.), 2.7);
      float dark = 1.-smoothstep(.048,.18,tint.r);
      vec3 chalk = vec3(1.75,1.39,.92);
      vec3 c = tint * (.95 + .45*tooth) + chalk*(.02 + .84*rim);
      gl_FragColor = vec4(c, alpha*(.39+.39*rim+.34*dark));
    #endif
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function nc(n){const t=new Qt;t.scale.setScalar(1.05);const e=[],i=Array.from({length:24},()=>new oe);function s(A,C=0,v=0,x=0){const p=new Le;return p.position.set(C,v,x),p.index=e.length,e.push(p),A&&A.add(p),p}const o=[],r=[],h=[],m=[],M=[],S=[],w=16762778,R=16051146,E=12066851,L=8933421,O=3480856,P=2497824,I=16771244,G=n?E:14988662,Y=n?4535609:L;function $(A,C,v,x,p,a=0){const l=h.length;return o.push(v,x,p),h.push(A.index),m.push(C.r,C.g,C.b),M.push(a),l}function ot(A,C,v=16768420){const x=new Tt(v);let p;for(const a of C){const l=$(A,x,...a);p!==void 0&&S.push(p,l),p=l}}function K(A,C,v,x,p=16,a=!1){const l=new Tt(C),c=h.length;if(v.forEach(([d,f,u=f,g=0,_=0],y)=>{for(let b=0;b<p;b++){const D=b*xo/p,H=[f*Me(D),d,g+u*Ue(D),_];x&&x(H,D,y);const k=$(A,l,...H);if(y){const q=b===p-1?k-p+1:k+1;r.push(k-p,q-p,k,k,q-p,q)}}}),a){const d=c+(v.length-1)*p;for(let f=1;f<p-1;f++)r.push(c,c+f+1,c+f,d,d+f,d+f+1)}return(d,f,u,g=1)=>{for(let _=f;_<u;_+=g){const y=c+d*p;S.push(y+_%p,y+(_+1)%p)}}}const X=s(null),Q=s(X),V=s(Q,0,.407,-.022),U=s(X);K(Q,G,[[-.043,.085,.065],[-.032,.112,.08],[.006,.12,.084],[.04,.121,.08],[.072,.113,.076],[.16,.109,.073],[.237,.12,.083],[.296,.132,.076],[.333,.13,.064],[.36,.085,.055],[.373,.034,.035]])(2,0,16),K(Q,w,[[.34,.045],[.433,.042]]),K(Q,I,[[.342,.082,.061],[.36,.085,.06],[.381,.052,.047]])(1,0,16);function j(){K(U,Y,[[-.211,.179,.144,.034,1],[-.196,.179,.144,.034,1],[-.105,.144,.107,.011,.48],[.017,.115,.081],[.048,.103,.071]],(A,C,v)=>{const x=(4-v)*.003*Me(10*C);A[0]+=Me(C)*x,A[2]+=Ue(C)*x,A[1]+=(4-v)*.007*Ue(C)},40)(1,0,40);for(let A=0;A<10;A++){const C=A*xo/10;ot(U,[[.12*Me(C),-.031,.086*Ue(C)],[.18*Me(C),-.199+.028*Ue(C),.035+.145*Ue(C),1]],10847104)}ot(Q,[[0,.35,-.064],[0,.22,-.086],[0,.07,-.081],[0,.002,-.088]])}if(!n){K(X,L,[[-.077,.087,.06],[-.045,.121,.088],[.027,.115,.085],[.076,.113,.078]]),K(Q,L,[[.049,.115,.085],[.118,.111,.08],[.219,.116,.089],[.251,.118,.09]],(A,C,v)=>{A[1]-=v*.032*Me(C)**2})(3,0,16);for(const A of[-1,1]){const C=[[.198,.02,.008,.079],[.248,.02,.008,.09],[.326,.02,.009,.062],[.355,.02,.011,.039],[.363,.02,.014,0],[.355,.02,.011,-.04],[.326,.02,.009,-.065],[.247,.02,.008,-.08],[.208,.02,.008,-.078]];K(Q,L,C,(x,p,a)=>{x[0]+=A*(a===0?-.034:a===1?.023:.071),a===4?(x[1]+=x[2],x[2]=0):a>4&&(x[2]=2*C[a][3]-x[2])},8);const v=A*.058;ot(Q,[[v,.211,-.078],[v,.326,-.059],[v,.361,.001],[v,.326,.056],[v*.33,.247,.09],[v*-.47,.202,.085]],14000752)}ot(Q,[[-.052,.177,.075],[-.04,.117,.08],[.035,.117,.08],[.049,.177,.076],[-.052,.177,.075]])}K(V,w,[[-.024,.03,.039,-.045],[-.01,.056,.061,-.026],[.028,.076,.084,-.012],[.069,.082,.092,-.006],[.124,.077,.084],[.158,.026,.039]]),K(V,w,[[.021,.013,.009,-.092],[.032,.014,.018,-.093],[.067,.008,.007,-.092]]),K(V,P,[[n?-.048:.031,n?.095:.082,n?.096:.089,n?.024:.014,n?.68:.02],[n?-.026:.046,.101,.106,.017,n?.57:.06],[.072,.093,.109,.003],[.114,.09,.095],[.147,.071,.078],[.167,.041,.045],[.174,.001,.001]],(A,C,v)=>{if(v<3){const x=bn(-Ue(C),.36,.76);A[1]+=mr(0,.072-A[1])*x+.006*Me(9*C),A[3]*=1-x}A[0]-=.012*v/6},28)(0,0,28);for(const A of[-1,1])ot(V,[[A*.021,.167,.047],[A*.063,.132,.075],[A*.084,.081,.063],[A*.086,n?-.032:.021,.062,n?.68:0]],14525813);const it=[-1,1].map(A=>{const C=s(X,A*.061),v=s(C,0,-.286),x=s(v,0,-.27),p=s(Q,A*.123,.305),a=s(p,0,-.196),l=s(a,0,-.172),c=[[-.313,.024],[-.29,.041],[-.244,.042],[-.176,.049],[-.092,.055],[-.032,.061],[.013,.049]];return K(C,n?w:L,n?c.slice(0,5):c),n||(K(C,L,[[-.225,.058],[-.208,.059],[-.202,.055],[-.077,.064],[0,.058]])(1,0,16),ot(C,[[A*.059,-.031,.004],[A*.067,-.095,.005],[A*.057,-.218,.005]])),K(v,w,[[-.269,.024],[-.128,.036,.042,.008],[-.077,.038,.042,.009],[-.028,.036],[.011,.039],[.028,.022]]),K(v,R,[[-.273,.029],[-.224,.028],[-.179,.032,.037,.006],[-.142,.038,.045,.009],[-.128,.039,.045,.009]])(3,0,16),K(x,O,[[-.059,.037,.086,-.045],[-.047,.042,.091,-.046],[-.026,.04,.09,-.043],[-.01,.037,.061,-.017],[.018,.032,.042],[.023,.023,.03]],null,16,!0)(1,0,16),ot(x,[[-.035,-.024,-.084],[0,-.012,-.08],[.035,-.024,-.084]]),K(p,G,[[-.219,.023],[-.194,.038],[-.158,.038],[-.114,.042],[-.035,.047],[.009,.043],[.033,.023],[.039,.002]])(3,0,16),K(a,n?G:w,[[-.183,.021],[-.17,.027],[-.149,.029],[-.132,.034],[-.07,.037],[-.021,.034],[.009,.036],[.029,.013]])(2,0,16),ot(a,[[A*.028,-.151,.004],[A*.037,-.082,.007],[A*.037,-.005,.006]],n?15170408:16762261),K(l,w,[[-.084,.011,.016,-.009],[-.071,.021,.032],[-.048,.024,.035],[-.023,.021,.029],[.006,.019]],null,16,!0),ot(l,[[0,-.018,-.027],[-A*.02,-.042,-.037],[-A*.022,-.058,-.026]]),{side:A,thigh:C,shin:v,foot:x,arm:p,sleeve:a,hand:l}});n&&j();const tt=new Xt;tt.setAttribute("position",new At(o,3)),tt.setAttribute("joint",new At(h,1)),tt.setAttribute("dye",new At(m,3)),tt.setAttribute("flutter",new At(M,1)),tt.setIndex(r),tt.computeVertexNormals();const J=new Xt;for(const[A,C]of Object.entries(tt.attributes))J.setAttribute(A,C);J.setIndex(S);const B={pose:{value:i},exposure:{value:0},clock:{value:0}},F={vertexShader:bp,fragmentShader:Mp,transparent:!0,depthWrite:!1,uniforms:B},N=new Gt(tt,new ye(F)),W=new Gt(tt,new ye({...F,defines:{ECHO:1},side:De})),z=new k1(J,new ye({...F,defines:{TRACE:1}}));N.frustumCulled=z.frustumCulled=W.frustumCulled=!1,t.add(N,W,z);function T(A,C){const v=A*3.03,x=1.6,p=mr(0,v-10.4),a=ec(p/x,xo/4),l=Me(a*2),c=(n?-.18:.2)*Me(1.8*A)+.05*Me(A*3.1);t.position.set(x*(1-Ue(a))+mr(0,p-x*xo/4)+c*Ue(a),0,-ec(10.4,v)-x*Me(a)+c*Me(a)),t.rotation.y=-a-.072*Ue(1.8*A);const d=(A*(n?1.661:1.716)+(n?.29:.08))%1,f=d*xo,u=Ue(f-.41),g=n?bn(A,.65,1.25)*(1-bn(A,1.48,2.12)):0,_=n?0:bn(A,.64,.85)*(1-bn(A,.99,1.35));X.position.set(.017*Me(f),.611-.034*Ue(2*f-1.21),0),X.rotation.set(0,.129*u,.044*Me(f)-.14*l),Q.rotation.set(-.21+.025*Me(2*f),-.32*u-.57*g,-.05*Me(f-.35)-.088*l,"YXZ"),V.rotation.set(.162+.024*Ue(2*f)-.08*g,.12*u-1.17*g,.09*g),U.rotation.set(-.064+.082*Ue(2*f),-.165*Me(f),-.166*Ue(f));for(const{side:y,thigh:b,shin:D,foot:H,arm:k,sleeve:q,hand:et}of it){const st=(d+(y<0?.5:0))%1,rt=ds(Sp,st),nt=ds(yp,st);b.rotation.set(us(rt),-.067*y,.06*y,"ZXY"),D.rotation.x=us(nt-rt),H.rotation.x=us(ds(Ep,st)-nt);const Z=y===1?_:0;k.rotation.set(us(ds(Tp,st))*(1-Z)+1.32*Z,0,y*(.17+.07*Me(f)+.31*g),"ZXY"),q.rotation.set(1.31+.235*y*u-.85*Z,y*.23,0,"YXZ"),et.rotation.set(-.14+.119*Me(f),y*.55,-.11*y)}X.updateMatrixWorld();for(const y of e)i[y.index].copy(y.matrixWorld);B.clock.value=A,B.exposure.value=C*(.96+.04*Me(21*A))}return{root:t,run:T}}const Sp=[34,23,3,-16,-25,-14,9,38,55,48],yp=[7,-19,-32,-50,-88,-116,-109,-71,-26,6],Ep=[3,0,-13,-48,-77,-79,-62,-29,-3,6],Tp=[-42,-53,-40,-15,11,32,42,32,9,-19];function ds(n,t){const e=t*n.length,i=Math.floor(e),s=e-i,o=n[(i+9)%10],r=n[i],h=n[(i+1)%10],m=n[(i+2)%10];return r+.5*s*(h-o+s*(2*o-5*r+4*h-m+s*(3*(r-h)+m-o)))}function wp(){const n=new Qt,t=[nc(!0),nc(!1)];n.add(...t.map(s=>s.root)),n.visible=!1;let e=null;function i(s,o,r=0,h=null){const m=bn(o,.065,.85)*(1-bn(r,0,.64));if(m<=0){n.visible=!1,e=null;return}e===null&&(e=s);const M=h===null?(s-e)%18:(h-.62)*.89;n.visible=!1,t.forEach(({root:S,run:w},R)=>{const E=M-.58*R,L=h===null?bn(E,5.01,6.04):bn(E,3.1,3.95),O=m*bn(E,0,.38)*(1-L);S.visible=O>.001,S.visible&&(n.visible=!0,w(E,O))})}return{group:n,update:i}}function Ap(){const t=new Uint8Array(65536),e=new Uint8Array(t.length*4);let i=1999;for(let h=0;h<t.length;h++)i=Math.imul(i,1664525)+1013904223>>>0,t[h]=i>>>24;const s=[1,4,6,4,1],o=[-1,-2,0,2,1];for(let h=0;h<256;h++)for(let m=0;m<256;m++){let M=0,S=0,w=0;for(let E=0;E<5;E++){const L=(h+E-2&255)*256;for(let O=0;O<5;O++){const P=t[L+(m+O-2&255)]-127.5;M+=P*o[O]*s[E],S+=P*s[O]*o[E],w+=P*s[O]*s[E]}}const R=h*256+m;e[4*R]=pn.clamp(128+M/48,0,255),e[4*R+1]=pn.clamp(128+S/48,0,255),e[4*R+2]=pn.clamp(128+w/130,0,255),e[4*R+3]=t[R]}const r=new Fo(e,256,256);return r.wrapS=r.wrapT=zi,r.magFilter=ke,r.minFilter=dn,r.generateMipmaps=!0,r.needsUpdate=!0,r}const Rp=`
  varying vec3 world;
  void main() {
    world = (modelMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
  }
`,Cp=`
  varying vec3 world;
  uniform sampler2D field;
  uniform vec3 horizon;
  uniform float clock, memory, ending;

  vec4 sampleWind(vec2 p) {
    return texture2D(field, p / 256.0) - 0.5;
  }

  float ridge(vec2 bearing) {
    return 0.163
      + sampleWind(bearing * 5.0).b * 0.42
      + sampleWind(bearing * 22.0).b * 0.16
      + sampleWind(bearing * 94.0).b * 0.06
      + sampleWind(bearing * 316.0).b * 0.025;
  }

  void main() {
    vec3 ray = world - cameraPosition;
    float dist = length(ray);
    ray /= dist;
    vec2 p = world.xz;
    float shore = -64.0 - p.y;
    float t = clock;
    vec4 air = sampleWind(p * vec2(0.32, 0.85) - t * vec2(0.12, 0.19));
    vec4 swell = sampleWind(p * vec2(1.3, 3.1) - t * vec2(0.13, 1.08));
    vec2 q = p + swell.rg * 0.11;
    vec4 wave = sampleWind(q * vec2(3.2, 9.2) - t * vec2(-0.34, 2.1));
    vec4 crossWave = sampleWind(mat2(6.5, -4.2, 1.6, 17.0) * q - t * vec2(0.62, 3.0));
    vec4 ripples = sampleWind((q + wave.rg * 0.037) * vec2(13.0, 38.0) - t * vec2(-1.5, 4.2));
    vec4 capillary = sampleWind(p * vec2(40.0, 97.0) - t * vec2(1.7, 5.4));
    float gust = smoothstep(-0.23, 0.24, air.b + swell.b * 0.4);
    vec2 tilt = 0.145 * swell.rg + 0.23 * wave.rg
      + (0.43 + 0.98 * gust) * (0.19 * crossWave.rg + 0.15 * ripples.rg + 0.1 * capillary.rg);
    vec3 normal = normalize(vec3(tilt.x * 0.52, 1.0, tilt.y));
    vec3 r = reflect(ray, normal);
    vec3 sun = normalize(vec3(-0.29, 0.26, -1.0));
    vec2 bearing = r.xz / max(0.001, length(r.xz));
    float height = ridge(bearing);
    float elevation = max(0.0, r.y);
    float gap = length(r - sun);
    vec3 light = mix(vec3(1.0, 0.71, 0.47), vec3(1.0, 0.61, 0.26), memory);
    vec3 sky = mix(vec3(0.54, 0.63, 0.65), vec3(0.13, 0.20, 0.24),
      smoothstep(0.05, 0.84, elevation));
    sky += light * (0.14 * exp(-gap * 3.0) + 0.47 * exp(-gap * 12.0));
    float skyline = smoothstep(-0.036, 0.036, elevation - height);
    vec3 hills = mix(vec3(0.041, 0.072, 0.083), vec3(0.17, 0.228, 0.248),
      smoothstep(-0.12, 0.04, elevation - height));
    float stratus = sampleWind(r.xy * vec2(4.0, 17.0) + vec2(t * 0.024, 0.0)).b;
    vec3 reflection = mix(hills, sky * (1.0 + 0.57 * stratus), skyline);
    float fresnel = pow(clamp(1.0 + dot(ray, normal), 0.0, 1.0), 4.0);
    vec3 deep = vec3(0.012, 0.037, 0.042) * (0.93 + 0.48 * air.b + 0.23 * swell.b);
    vec3 color = mix(deep, reflection, 0.058 + 0.76 * fresnel);

    vec3 halfRay = normalize(sun - ray);
    vec2 glint = (halfRay.xz - normal.xz) * vec2(1.0, 0.79);
    float g = dot(glint, glint);
    color += light * (0.125 * exp(-g * 88.0) + 0.46 * exp(-g * 760.0)
        + 2.3 * exp(-g * 4900.0)) * (0.65 + 0.5 * gust);

    if (shore < 1.8) {
      vec4 sand = sampleWind(p * 31.0 + tilt * 2.0);
      vec4 bubbles = sampleWind(p * 125.0 + wave.rg * 2.4);
      float edge = shore + 0.36 * swell.b + 0.29 * wave.b + 0.15 * sand.b + 0.04 * bubbles.a;
      float wash = 0.21 + 0.08 * sin(1.15 * t + p.x * 0.7) + 0.49 * air.b;
      float foam = 1.0 - smoothstep(0.009, 0.11, abs(edge - wash));
      foam += 0.43 * (1.0 - smoothstep(0.0, 0.41, edge));
      foam *= smoothstep(-0.18, 0.41, bubbles.b + sand.b + bubbles.a * 0.47 + 0.51 * wave.b);
      float flecks = smoothstep(0.32, 0.56, sand.b + bubbles.b + 0.35 * bubbles.a);
      foam += flecks * (1.0 - smoothstep(0.0, 0.65, edge - wash));
      vec3 shallows = vec3(0.063, 0.063, 0.045) * (0.8 + 1.2 * sand.b + bubbles.a * 0.51);
      color = mix(shallows, color, smoothstep(-0.12, 1.47, edge));
      color = mix(color, vec3(0.37, 0.45, 0.445), min(0.96, foam * 0.77));
    }

    color = mix(color, color * vec3(1.42, 1.07, 0.78) + vec3(0.026, 0.008, 0.002), memory);
    color *= mix(vec3(1.0), vec3(0.18, 0.21, 0.25), ending);
    float fog = smoothstep(10.0, 125.0, dist);
    color = mix(color, horizon, sqrt(fog));
    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`;function Pp(){const n=new Tt(10135981),t={field:{value:Ap()},horizon:{value:n},clock:{value:0},memory:{value:0},ending:{value:0}},e=new ye({uniforms:t,vertexShader:Rp,fragmentShader:Cp}),i=new Gt(new Jn(380,126),e);i.rotation.x=-Math.PI/2,i.position.set(0,-.07,-127),i.onBeforeRender=(o,r)=>{t.horizon.value=r.fog?.color??n},e.addEventListener("dispose",()=>t.field.value.dispose());function s(o,r=0,h=0){t.clock.value=o,t.memory.value=r,t.ending.value=h}return{mesh:i,update:s}}const gr=2*Math.PI,{sin:ge,cos:Ne}=Math;function ic(n){const t=[],e=[],i=[],s=new Tt;function o(M,S,w,R){return e.push(...s.setHex(R).toArray()),t.push([M,S,w])-1}const r=n?.135:0,h=[[-.28,.012,.064,.008],[-.15,.008,.033,.024],[-.035,0,.056,.052],[.09,.005,.048,.048],[.132,.018,.023,.024],[.17+r,.035,.036,.035],[.21+r,.03,.018,.015],[.261+r,.019,.001,.001]];for(const[M,S,w,R]of h){const E=o(0,S+R,M,2567477);if(o(w,S,M,1514788),o(0,S-R,M,1054236),o(-w,S,M,1514788),E)for(let L=0;L<4;L++){const O=E+L,P=E+(L+1)%4;i.push(O-4,P-4,O,O,P-4,P)}}i.push(0,1,2,0,2,3);const m=t.length;for(const M of[-1,1]){let S;for(const[E,L,O]of[[.025,.081,-.099],[.15,.047,-.147],[.265,.104,-.131],[.385,.069,-.144]]){const P=o(E*M,.01,L,2764854);o(E*M,-.014,O,1185823),S!==void 0&&i.push(S,P,P+1,S,P+1,S+1),S=P}const w=o(.39*M,.001,-.039,1909802);let R=S;for(const[E,L]of[[.546,.02],[.487,.008],[.561,-.029],[.492,-.03],[.553,-.079],[.479,-.066],[.525,-.119],[.455,-.106],[.483,-.15]]){const O=o(E*M,-.012,L,1185823);i.push(w,R,O),R=O}i.push(w,R,S+1,w,S+1,S)}return{points:t,colors:e,indices:i,wingStart:m}}function Dp(n){const t=ic(!1),e=ic(!0),i=[],s=[],o=[];function r(w,R,E,L,O){const P=i.length/3;i.push(...w.colors),s.push(...w.indices.map(G=>P+G));const I=w===e;o.push({shape:w,start:P,x:R,y:E,z:L,speed:O,migrant:I,phase:n()*gr,size:(I?1.52:1)*(.93+n()*.16),beat:gr*((I?2.54:3.36)+n()*.58)})}for(let w=0;w<7;w++)r(t,7+n()*6,14+n()*4,w*gr/7,.54+n()*.18);for(const w of[0,1,-1,2,-2,-3,-4,3,5,6,7,9])r(e,-2.7*Math.abs(w)+n(),20.5+n(),2.1*w+n(),8.6);const h=new Xt,m=new He(new Float32Array(i.length),3);h.setAttribute("position",m.setUsage(Hl)),h.setAttribute("color",new At(i,3)),h.setIndex(s);const M=new Gt(h,new Ps({side:$t,vertexColors:!0}));M.frustumCulled=!1,M.name="The rookery";function S(w,R,E){M.material.color.setRGB(1+R*.7,1+R*.15,1-R*.2).multiplyScalar(1-E*.65);for(const L of o){const O=L.phase,P=w*L.speed,I=P+L.z;let G,Y,$,ot,K,X=L.size;if(L.migrant){const p=Math.floor((P+213)/480),a=.17+.13*ge(2.4*p);G=(P+213)%480-240+L.x+.52*ge(w+O),Y=L.y+.44*ge(w*.69+O),$=-32+14*ge(4*p)+G*a+L.z+.36*ge(w*.59+O),ot=Math.atan2(1,a)-.025*Ne(w*.59+O),K=.09*Ne(w*.8+O),X*=1-pn.smoothstep(Math.abs(G),140,210)}else G=13+L.x*ge(I)+1.7*ge(w*.44+O),Y=L.y+1.3*ge(I+O)+.55*ge(w*.97+O),$=-12+L.x*.88*Ne(I)+1.3*Ne(w*.52+O),ot=Math.atan2(L.x*L.speed*Ne(I)+.748*Ne(w*.44+O),-L.x*L.speed*.88*ge(I)-.676*ge(w*.52+O)),K=-.38+.21*ge(I*2+O)+.12*ge(3*I);const Q=Ne(w*(L.migrant?.61:1.37)+O),V=pn.smoothstep(Q,L.migrant?-.99:.05,L.migrant?-.65:.73),U=w*L.beat+O,j=.13+.05*ge(w*2+O)+V*(.1+.59*ge(U)),it=-.08+V*(.91*ge(U-.76)-.17),tt=V*(.5+.5*Ne(U));Y-=.032*V*ge(U-.3);const J=(L.migrant?.04:.17*Ne(I+O))+.03*V*Ne(U),B=ge(ot),F=Ne(ot),N=ge(K),W=Ne(K),z=ge(J),T=Ne(J),A=Ne(j),C=ge(j),v=Ne(it),x=ge(it);for(let p=0;p<L.shape.points.length;p++){let[a,l,c]=L.shape.points[p];if(p>=L.shape.wingStart){const g=Math.min(.24,Math.abs(a)-.025),_=Math.abs(a)-.025-g;a=Math.sign(a)*(.025+g*A+_*v*(1-.24*tt)),l+=g*C+_*x,c-=_*tt*.41}const d=a*W-l*N,f=a*N+l*W,u=c*T-f*z;m.setXYZ(L.start+p,G+X*(F*d+B*u),Y+X*(f*T+c*z),$+X*(F*u-B*d))}}m.needsUpdate=!0}return{mesh:M,update:S}}function Lp(n){const t=new af;t.setIndex([0,1,2,0,2,3]),t.setAttribute("position",new At([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));const e=Float32Array.from({length:256*4},n);t.setAttribute("seed",new l0(e,4));const i={time:{value:0},memory:{value:0},ending:{value:0}},s=new ye({uniforms:i,transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 seed;
      uniform float time, memory, ending;
      varying vec2 local;
      varying vec4 tint;
      varying float leaf;
      void main() {
        float p = seed.x * 74.0;
        leaf = step(0.855, seed.w);
        float gust = sin(time * 0.83 + seed.y * 4.);
        float drift = time * (0.53 + seed.z * 0.69 + leaf * 0.51);
        vec2 xz = seed.xy * 36. + vec2(drift, -drift * 0.32);
        xz += vec2(gust * 0.86, sin(time * 0.71 + p) * 0.49);
        xz = mod(xz - modelMatrix[3].xz + 18., 36.) - 18.;
        float lift = sin(time * 1.17 + p) * 0.18 + gust * 0.24;
        float height = 0.55 + 5.4 * seed.z * seed.z + lift;
        height = mix(height, 0.13 + seed.z * 0.72 + lift * 0.6 + 0.14 * gust * gust, leaf);
        vec4 mv = modelViewMatrix * vec4(xz.x, height, xz.y, 1.);
        float dist = length(mv.xyz);
        float fade = (1. - smoothstep(9., 17.8, dist)) * smoothstep(0.45, 1.5, dist);
        float roll = p + time * (0.64 + 3.1 * leaf) + gust;
        vec2 size = vec2(0.026, 0.021) * (0.9 + seed.w * 0.54);
        size += leaf * vec2(0.027, -0.005);
        size.y *= 0.38 + 0.62 * abs(sin(p + time * (1.77 + leaf * 4.)));
        size *= smoothstep(0., 0.15, fade);
        mv.xy += mat2(cos(roll), sin(roll), -sin(roll), cos(roll)) * (position.xy * size);
        local = position.xy;
        vec3 white = mix(vec3(1.22, 1.28, 1.27), vec3(1.85, 0.74, 0.15), memory);
        vec3 ochre = mix(vec3(0.19, 0.13, 0.074), vec3(0.5, 0.21, 0.04), memory);
        tint.rgb = mix(white, ochre, leaf) * (1. - 0.72 * ending);
        tint.a = fade * (0.68 + 0.16 * sin(roll * 2.) + 0.16 * memory);
        tint.a *= mix(memory, 1.0, step(0.26, seed.w)) * (1. - ending * 0.44);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec2 local;
      varying vec4 tint;
      varying float leaf;
      void main() {
        vec2 uv = local;
        vec2 wool = vec2((uv.x + 0.21) * 1.14, uv.y);
        float tuft = 1. - smoothstep(0.13, 0.92, length(wool));
        float stem = (1. - smoothstep(0., 0.12, abs(uv.y + uv.x * uv.x * 0.25)))
          * smoothstep(-0.2, 0.2, uv.x) * (1. - smoothstep(0.72, 1., uv.x));
        float edge = abs(uv.y - uv.x * uv.x * 0.28) + pow(abs(uv.x), 1.5);
        float blade = 1. - smoothstep(0.76, 1., edge);
        float alpha = mix(max(tuft, stem), blade, leaf);
        gl_FragColor = vec4(tint.rgb * (1. + leaf * uv.y * 0.55), tint.a * alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),o=new Gt(t,s);o.frustumCulled=!1,o.name="Seed down";function r(h,m,M,S){S.getWorldPosition(o.position),o.position.y=0,i.time.value=h,i.memory.value=m,i.ending.value=M}return{mesh:o,update:r}}function Ip(){let n=1999;const t=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,e=new Qt,i=Dp(t),s=Lp(t);e.add(i.mesh,s.mesh);function o(r,h,m,M){i.update(r,h,m),s.update(r,h,m,M)}return{group:e,update:o}}function Up(){const n=new ye({transparent:!0,depthWrite:!1,side:$t,uniforms:{clock:{value:0},strength:{value:0},motion:{value:1}},vertexShader:`
      varying vec2 sole;
      varying float distanceAlong;
      void main(){
        sole=uv-.5;
        vec4 pos=instanceMatrix*vec4(position,1.);
        distanceAlong=distance(cameraPosition.xz,pos.xz);
        gl_Position=projectionMatrix*viewMatrix*pos;
      }`,fragmentShader:`
      uniform float clock,strength,motion;
      varying vec2 sole;
      varying float distanceAlong;
      void main(){
        vec2 p=sole*vec2(4.9,3.36);
        float toe=length((p-vec2(.026,.105))*vec2(3.9,2.6));
        float heel=length((p-vec2(-.045,-.32))*vec2(4.6,5.5));
        float edge=min(toe,heel);
        float aa=min(.53,.065+fwidth(edge)*.64);
        float shape=1.-smoothstep(.84-aa,.84+aa,edge);
        float grooves=smoothstep(.23,.36,abs(fract(p.y*8.+abs(p.x)*2.)-.5));
        float glow=exp(-4.*dot(p,p));
        float wave=mod(clock*3.6-distanceAlong+18.,18.);
        float stepLight=mix(.58,exp(-.53*wave),motion);
        float ink=shape*(.58+.36*grooves)+glow*(.26+stepLight*.67);
        float fade=smoothstep(.94,2.45,distanceAlong)*(1.-smoothstep(8.,14.,distanceAlong));
        gl_FragColor=vec4(1.,.65+.21*stepLight,.31+.2*stepLight,ink*fade*strength*(.52+.48*stepLight));
        #include <colorspace_fragment>
      }`}),t=new L1(new Jn(.74,.97),n,32);t.frustumCulled=!1,t.visible=!1;const e=new Le;e.rotation.order="YXZ",e.rotation.x=-Math.PI/2;function i(s,o,r,h,m){if(t.visible=!!o&&h>.001,!t.visible)return;n.uniforms.clock.value=r,n.uniforms.strength.value=h,n.uniforms.motion.value=+!m;let M=s.x,S=s.z,w=0,R=0;for(const[E,L]of o)R+=Math.hypot(E-M,L-S),M=E,S=L;M=s.x,S=s.z;for(const[E,L]of o){const O=Math.hypot(E-M,L-S);if(O<.001)continue;const P=(E-M)/O,I=(L-S)/O;for(let G=Math.floor(R/.63);G>0;G--){const Y=R-G*.63;if(Y>=O||w>=32)break;const $=G%2?1:-1,ot=.097*$+.044*Math.sin(1.8*G),K=M+Y*P-I*ot,X=S+Y*I+P*ot;e.position.set(K,X<-63?.172:.052,X),e.rotation.y=Math.atan2(-P,-I)-$*.14,e.scale.x=$,e.updateMatrix(),t.setMatrixAt(w++,e.matrix)}if(R-=O,M=E,S=L,w>=32)break}t.count=w,t.instanceMatrix.needsUpdate=!0}return{mesh:t,update:i}}function Np(n){const t=new $h({canvas:n,alpha:!1,antialias:!1,powerPreference:"high-performance"}),e=new Tc,i=new on(67,1,.066,450);i.rotation.order="YXZ",e.fog=new C0(10266794,.017);const s=i3(),o=Qh(),r=[s,o,Pp(),Ip()],h=wp(),m=Up();e.add(m.mesh),e.add(h.group);let M=-10,S;function w($,ot){M=ot,S=[[3.48,46.2,.49],[-13.6,32,-Math.PI/2],[3.8,25.5,.22]][$]}for(const $ of r)e.add($.group||$.mesh);const R=pp(t,s,e),E=vp(t),L=[];for(const $ of[0,1]){const ot=gp(R.material,$);R.bake(ot,$),L.push(ot)}const O=matchMedia("(pointer: coarse)").matches;let P=1;function I(){const $=innerWidth/innerHeight,ot=Math.min(devicePixelRatio,Math.sqrt((O?87e4:165e4)/(innerWidth*innerHeight)))*P;E.resize(Math.round(innerWidth*ot),Math.round(innerHeight*ot)),i.aspect=$,i.fov=$<.87?79:67,i.updateProjectionMatrix()}I(),addEventListener("resize",I);function G(){P>.6&&(P*=.8,I())}function Y($,ot,K,X=0,Q=0,V=!1,U=null){i.position.set(ot.x,ot.y,ot.z),i.rotation.set(ot.pitch,ot.yaw,ot.roll||0,"YXZ");const j=$-M,it=j<7,[tt,J,B]=it?S:[-1,27,0];h.group.position.set(tt,0,J),h.group.rotation.y=B,h.update($,K,X,it?j:null),m.update(ot,U,$,1-.64*K,V);const F=h.group.visible;E.draw(e,i,N=>{h.group.visible=F&&!!N,L[0].visible=!N,L[1].visible=!!N,R.set(N,X);for(const W of r)W.update($,N,X,i)},$,K,X,Q,V)}return{draw:Y,camera:i,quality:G,chase:w}}const p0=matchMedia("(any-pointer:coarse)").matches||navigator.maxTouchPoints>0;function Fp(n,t,e,i){const s=new Set,o=()=>document.body.dataset.mode==="walk",r=t("stick"),h=r.firstElementChild,m=t("remember"),M=t("valley"),S=()=>document.pointerLockElement===M,w=t("capture"),R=t("lock"),E=t("lockStatus");let L=!1,O=!p0||matchMedia("(any-pointer:fine)").matches,P,I,G=-1/0,Y;function $(){clearTimeout(Y),!(!O||!o()||S())&&(w.hidden=!1,R.hidden=!M.requestPointerLock,E.textContent=M.requestPointerLock?window.top!==window?"Open the game in a new tab to capture the mouse.":"Allow mouse capture in site settings, then retry. Arrow keys also work.":"Mouse capture unavailable. Use a desktop browser or the arrow keys.")}function ot(f){if(f?.pointerType&&(O=f.pointerType==="mouse"),f?.type==="keydown"&&(O=!0),!(!O||!o()||S())){if(!M.requestPointerLock)return $();clearTimeout(Y),Y=setTimeout($,1800);try{M.requestPointerLock()?.catch($)}catch{$()}}}document.addEventListener("pointerlockerror",$),document.addEventListener("pointerlockchange",()=>{clearTimeout(Y);const f=L;L=S(),P=I=void 0,w.hidden=!0,document.body.classList.toggle("captured",L),L&&!o()&&document.exitPointerLock(),f&&!L&&o()&&e()}),R.onclick=f=>{ot(f),R.blur()},M.addEventListener("click",ot),p0&&(r.style.display="flex");let K=0,X=0,Q=null,V=null,U=null,j,it,tt=!1,J=!1,B=0,F=0,N=0,W=!1,z=!1,T=!1;function A(){T=!0,t("toggle").checked?J=!J:tt=!0}function C(){clearTimeout(Y),P=I=void 0,w.hidden=!0,S()&&document.exitPointerLock(),K=X=B=F=0,V=Q=U=null,h.style.transform="",T=tt=J=!1,s.clear(),m.setAttribute("aria-pressed","false")}function v(){C(),N=0,W=z=!1}function x(f){const u=r.getBoundingClientRect(),g=f.clientX-u.x-u.width/2,_=f.clientY-u.y-u.height/2,y=u.width*.36,b=Math.max(y,Math.hypot(g,_));K=g/b,X=_/b,h.style.transform=`translate(${K*y}px,${X*y}px)`}document.addEventListener("pointerdown",f=>{if(!(!o()||f.button!==0||S())){if(f.pointerType==="mouse"&&(O=!0),r.contains(f.target)){if(Q!==null)return;Q=f.pointerId,x(f)}else{if(m.contains(f.target))U=f.pointerId,A();else if(f.target.closest("button,dialog"))return;V===null&&(V=f.pointerId,j=f.clientX,it=f.clientY)}f.target.setPointerCapture(f.pointerId)}});function p(f,u){n.yaw-=f,n.pitch=Math.max(-1.38,Math.min(1.36,n.pitch-u)),Math.abs(f)+Math.abs(u)>.001&&(W=!0)}function a(f){if(!o()||f.sourceCapabilities?.firesTouchEvents)return;const u=f.movementX||0,g=f.movementY||0;if(f.type==="pointermove"){if(O=!0,S()&&!u&&!g)return;G=f.timeStamp}else if(f.timeStamp===G)return;S()?p(u*.0026,g*.0026):O&&!f.buttons&&(P!==void 0?p((f.clientX-P)*.0042,(f.clientY-I)*.0042):p(u*.0042,g*.0042)),P=f.clientX,I=f.clientY}addEventListener("mousemove",a,!0),document.addEventListener("pointermove",f=>{if(f.pointerType==="mouse"&&a(f),!o()||S())return;if(f.pointerId===Q)return x(f);if(f.pointerId!==V)return;const u=f.pointerType==="mouse"?.0042:Math.min(.008,3.7/innerWidth);p((f.clientX-j)*u,(f.clientY-it)*u),j=f.clientX,it=f.clientY});function l(f){f.pointerId===V&&(V=null),f.pointerId===Q&&(K=X=0,Q=null,h.style.transform=""),f.pointerId===U&&(tt=!1,U=null)}for(const f of["pointerup","pointercancel","lostpointercapture"])document.addEventListener(f,l);function c(){T=!0,J=!J}m.addEventListener("click",f=>{f.detail===0&&c()}),addEventListener("blur",()=>{S()?e():(s.clear(),tt=!1,B=F=K=X=0)}),addEventListener("keydown",f=>{if(!(!o()||f.defaultPrevented||f.metaKey||f.ctrlKey||f.altKey)&&!(["Space","Enter"].includes(f.code)&&f.target.closest("button,input"))){if(["KeyM","Escape","KeyP"].includes(f.code)){f.preventDefault(),f.repeat||e();return}if(f.code==="KeyL"&&!f.repeat&&ot(),f.code==="KeyV"&&!f.repeat&&t("sound").click(),f.code==="Enter"&&!t("finish").hidden){f.preventDefault(),f.repeat||i();return}f.code==="Space"&&(f.preventDefault(),f.repeat||A()),f.code==="KeyE"&&!f.repeat&&c(),f.code.startsWith("Arrow")&&f.preventDefault(),s.add(f.code)}}),addEventListener("keyup",f=>{s.delete(f.code),f.code==="Space"&&(tt=!1)});function d(f,u){const g=ft=>+s.has(ft);p((g("ArrowRight")-g("ArrowLeft"))*f*1.92,(g("ArrowDown")-g("ArrowUp"))*f*1.18);const _=K+g("KeyD")-g("KeyA"),y=-X+g("KeyW")-g("KeyS"),b=Math.hypot(_,y),D=g("ShiftLeft")||g("ShiftRight")||Math.hypot(K,X)>.92,H=b<.09?0:(D?4.6:2.95)/Math.max(1,b),k=Math.cos(n.yaw),q=Math.sin(n.yaw),et=1-Math.exp(-f*15);B+=((k*_-q*y)*H-B)*et,F+=((-q*_-k*y)*H-F)*et;const st=n.x,rt=n.z,nt=Math.max(1,Math.ceil(f*Math.hypot(B,F)/.09));for(let ft=0;ft<nt;ft++){const ut=n.x+B*f/nt,bt=n.z+F*f/nt;tc(ut,n.z)&&(n.x=ut),tc(n.x,bt)&&(n.z=bt)}const Z=Math.hypot(st-n.x,rt-n.z),at=Z/Math.max(f,1e-4);N+=Z,N>2&&(z=!0);const lt=tt||J||T;return T=!1,n.y=1.59+Math.min(1,Math.max(0,-n.z-63))*.1,u||(n.y+=.024*Math.min(at/3,1)*Math.sin(N*4.8)),{walked:z,turned:W,speed:at,showMemory:lt}}return{move:d,release:C,reset:v,capture:ot,locked:S}}function Op(n,t){const e=n,i=e.sampleRate,s=e.currentTime,o=(_,y)=>_+(y-_)*Math.random(),r=Math.sin,h=(_,y)=>{const b=e.createGain();return b.gain.value=_,b.connect(y),b},m=h(0,t);m.gain.setTargetAtTime(1,s,.65);const M=h(1,m),S=h(0,m),w=h(0,m),R=h(1.31,t),E=e.createConvolver(),L=e.createBuffer(2,Math.floor(i*1.65),i);for(let _=0;_<2;_++){const y=L.getChannelData(_);let b=0;for(let D=0;D<y.length;D++){const H=D/i-.032;H<0||(b+=(o(-1,1)-b)*.39,y[D]=b*Math.min(1,H*55)*Math.exp(-4.6*H)*Math.sqrt(55/i))}for(const D of[.028,.047,.087,.113])y[Math.floor((D+o(0,.009))*i)]+=o(.18,.3)}E.normalize=!1,E.buffer=L,E.connect(t),R.connect(h(.19,E)),w.connect(h(.53,E));const O=e.createBuffer(1,Math.ceil(i*9.73),i),P=O.getChannelData(0);for(let _=0;_<P.length;_++)P[_]=o(-1,1);function I(_,y,b,D,H,k){const q=e.createStereoPanner();q.pan.value=y,q.connect(_);const et=h(0,q),st=et.gain;return k&&(st.setValueAtTime(0,D),st.linearRampToValueAtTime(b,D+H),st.exponentialRampToValueAtTime(b*.001,D+H+k),st.linearRampToValueAtTime(0,D+H+k+.005)),et}function G(_,y,b,D,H,k=s,q=0,et=0,st=b){const rt=e.createBufferSource(),nt=e.createBiquadFilter();rt.buffer=O,rt.loop=!0,rt.playbackRate.value=o(.94,1),nt.type="bandpass",nt.Q.value=D,nt.frequency.setValueAtTime(b,k),b!==st&&nt.frequency.exponentialRampToValueAtTime(st,k+q+et*.32);const Z=r(2*Math.PI*b/i)/(2*D),at=Math.sqrt(3*(1+Z)/Z),lt=I(_,y,H*at,k,q,et);return rt.connect(nt).connect(lt),rt.start(k,o(0,O.duration)),et&&rt.stop(k+q+et+.01),(ft,ut,bt)=>{lt.gain.setTargetAtTime(ft*at,bt,.17),nt.frequency.setTargetAtTime(ut,bt,.19)}}function Y(_,y,b,D,H,k,q,et=b){const st=e.createOscillator();return st.frequency.setValueAtTime(b,H),et!==b&&st.frequency.exponentialRampToValueAtTime(et,H+k+q*.24),st.connect(I(_,y,D,H,k,q)),st.start(H),st.stop(H+k+q+.01),st.frequency}const $=G(M,0,89,1.05,0),ot=G(M,-.81,260,.84,0),K=G(M,.84,380,.78,0),X=G(M,-.34,1120,.79,0),Q=G(M,.42,490,13,0),V=G(S,-.59,730,.68,0),U=G(S,.71,1450,.65,0),j=G(w,.65,4840,6,0);function it(_,y){const b=o(.63,1.05);G(S,y,330,.84,.021*b,_,.39*b,1.92,670),G(S,y,1630,.69,.012,_+.24,.36,2.71*b,710);for(let D=0;D<18;D++){const H=o(410,1810);Y(S,y,H,o(.003,.021),_+o(.32,1.28)*b,.002,o(.021,.078),H*o(1.04,1.23))}}function tt(_){const y=o(50,69),b=o(-.56,.56);G(M,b,y*2,8,.012,_,2.14,8,y*1.68),Y(M,b,y,.014,_,2.75,9.6,y*.89),Y(M,b,y*3.03,.004,_+.76,1.1,6,y*2.76)}function J(_){const y=o(3480,5120),b=o(-.97,.97),D=o(.039,.056);for(let H=0;H<9;H++){const k=.006*r((H+1)*Math.PI/10);G(w,b,y,29,k,_+H*D,.009,.047,y*1.04)}}function B(_){const y=o(-.88,.88),b=o(1600,2350),D=Math.floor(o(2,5));for(let H=0;H<D;H++){const k=b*o(.86,1.16),q=o(.054,.11),et=Y(w,y,k*.76,o(.007,.014),_,q*.44,q*2);et.exponentialRampToValueAtTime(k*1.18,_+q*.61),et.exponentialRampToValueAtTime(k*.92,_+q*1.42),Y(w,y,k*1.9,.0024,_+q*.4,.006,q,k*2.28),_+=q+o(.028,.16)}}function F(_,y,b,D,H){G(_,b,2730,1.1,H*.41,y,.001,.046),Y(_,b,D,H,y,.005,3.65),Y(_,b,D*1.004,H*.44,y,.003,2.7),Y(_,b,D*2.731,H*.35,y,.002,1.04),Y(_,b,D*5.18,H*.12,y,.001,.31)}function N(_,y,b){const D=o(115,142);G(R,y,320,.82,.076*b,_,.004,.26,158),Y(R,y,D*1.21,.08*b,_,.004,.37,D),Y(R,y,D*3.16,.029*b,_,.002,.19),G(R,y,1480,1.2,.041*b,_,.002,.104);for(let H=0;H<3;H++){const k=_+.04+H*o(.023,.039);G(R,y,780,2.8,b*.035/(H+1),k,.001,.09)}}function W(_,y,b){G(R,y,155,.83,.077*b,_,.014,.37,86),G(R,y,516,.9,.038*b,_+.012,.03,.28,285),G(R,y,1330,.69,.024*b,_+.043,.053,.41,930);for(let D=0;D<6;D++){const H=_+o(.034,.173),k=o(520,2080);G(R,y,k,o(1.6,4.7),o(.013,.039)*b,H,.002,o(.027,.081),k*.68)}Math.random()<.57&&G(R,y,360,4.6,.021*b,_+.143,.019,.123,680)}function z(_,y,b){const D=o(611,660);G(R,y,1850,.81,.064*b,_,.001,.097),Y(R,y,D*1.17,.048*b,_,.002,1.08,D),Y(R,y,D*2.87,.034*b,_,.001,.61,D*2.74),Y(R,y,D*4.87,.013*b,_,.001,.22)}function T(_,y,b){G(R,y,370,3.8,.025*b,_,.26,1.15,790);const D=o(307,388);for(let H=0;H<16;H++){const k=H/16,q=D*(1+.7*k+o(-.033,.033)),et=_+.53*k+.27*k*k,st=(1-k)*o(.014,.043)*b;Y(R,y,q,st,et,.009,.143,q*1.075),G(R,y,q*2.14,17,st*.52,et,.005,.131)}}let A=0,C=0,v=0;const x=new Map;function p(_){const y=e.currentTime+.005;if(!(y-x.get(_)<.37))switch(x.set(_,y),_){case"enter":G(R,-.31,440,.79,.029,y,.23,1.39,1370),A=y+o(.27,.81),C=y+o(1.2,4);break;case"leave":G(R,.14,1030,.97,.033,y,.095,1.32,290),z(y+.16,-.4,.33);break;case"find":G(R,.08,910,.83,.046,y,.096,.52,1810),z(y+.13,.08,.94),z(y+.202,.12,.41);break;case"gate":z(y,-.3,.86),T(y+.09,-.37,1),N(y+.94,-.59,.92),z(y+.99,-.58,.72);break;case"hide":G(R,.32,680,1.1,.046,y,.17,.83,319),N(y+.36,.26,.79),N(y+.52,.18,.37);break;case"home":N(y,.22,.53),T(y+.12,.36,.62),F(R,y+.39,.4,788,.046),F(R,y+.52,.41,1181,.027);break;case"finish":G(R,-.14,380,.78,.042,y,1.18,5.4,780),z(y+1.89,-.61,.41),F(R,y+2.2,-.64,788,.014);break}}let a=0,l=0,c=s+3,d=0,f=1,u=-1;function g(_,y,b,D,H,k){const q=e.currentTime,et=q+.005,st=Math.exp(-Math.max(0,D+64)/17);if(q>=a){a=q+.053;const rt=q-s+b*.037+D*.012,nt=.5+.22*r(rt*.59)+.17*r(rt*1.07)+.11*r(rt*2.29),Z=.5+.5*r(rt*1.31),at=.5+.5*r(rt*1.61);M.gain.setTargetAtTime((1-.59*k)*(1-.51*H),q,.24),S.gain.setTargetAtTime(st*(1-.79*k)*(1-.78*H),q,.24),w.gain.setTargetAtTime(H*(1-.38*k),q,.14),$(.018+.009*nt,76+19*at,q),ot(.011+.012*nt,190+131*Z,q),K(.01+.012*nt,240+169*at,q),X(.002+.01*nt**2,770+670*nt,q),Q(.009*nt**3,395+146*nt,q),V(.008+.006*Z,670+130*at,q),U(.005+.005*at,1140+390*Z,q),j(.002+.002*Z,4720+110*at,q)}if(st>.046&&et>=l&&(it(et,o(-.88,.88)),l=et+o(1.17,2.56)),et>=c&&(tt(et),c=et+o(12,29)),H>.08&&(et>=A&&(B(et),A=et+o(3.8,9.3)),et>=v&&(J(et),v=et+o(.54,1.65)),et>=C)){const rt=o(-.79,.79);F(w,et,rt,788,.025),F(w,et+o(.11,.44),rt,1181,.016),C=et+o(7,14)}if(y<.13){et-u>.42&&(d=0);return}if(d-=Math.min(_,.12)*y/(.53+.26*y),d<=0&&et-u>.22){const rt=o(.87,1.08)*(.69+y*.074)*(1-.26*H),nt=f*o(.1,.23);k<.94&&W(et,nt,rt*Math.sqrt(1-k)),k>.06&&N(et,nt,rt*Math.sqrt(k)),d=Math.max(-.15,d)+o(.97,1.04),u=et,f*=-1}}return{update:g,event:p}}const _r=[62,69,74,76,77,76,74,69,62,65,69,72,74,72,69,67,65,64,62,69,74,77,76,74];function kp(n){const t=160*n.sampleRate,e=Math.round(.4*n.sampleRate);if(!(n.length<t+e))for(let i=0;i<n.numberOfChannels;i++){const s=n.getChannelData(i);for(let o=0;o<e;o++)s[o]+=.5*(1+Math.cos(Math.PI*o/(e-1)))*(s[t+o]-s[o])}}function Bp(){const n=new AudioContext({sampleRate:32e3,latencyHint:"interactive"}),t=n.createGain();t.connect(n.destination),t.gain.value=.84;const e=n.createGain();e.connect(t);const i=Op(n,e),s=new AbortController,o=n.createGain(),r=n.createGain();o.gain.value=0,o.connect(r),r.connect(t);let h=!1,m,M=!1,S=!1,w=!1,R=-1,E=-1;const L=["valley","remember","return","end"].map(V=>{const U=n.createGain(),j=n.createBufferSource();return j.connect(U),U.connect(V==="end"?t:o),U.gain.value=["end","valley"].includes(V)?1:0,{name:V,source:j,volume:U.gain}});async function O(V){const U=document.getElementById(`audio-${V.name}`),j=await fetch(U?.textContent||`./audio/${V.name}.mp3`,{signal:s.signal});if(!j.ok)throw Error(`${V.name}: ${j.status}`);const it=await n.decodeAudioData(await j.arrayBuffer());S||(V.name!=="end"&&(kp(it),V.source.loop=!0,V.source.loopEnd=160),V.source.buffer=it)}async function P(){for(const V of[0,1,2]){if(S)return;try{await O(L[V])}catch(U){S||console.warn(U)}V===2&&!h&&!S&&I()}}function I(){if(S||h)return;const V=n.currentTime+.09;for(const U of L.slice(0,3))U.source.buffer&&U.source.start(V);o.gain.setTargetAtTime(1,V,.19),M=!0}P(),O(L[3]).then(()=>{!S&&h&&X()}).catch(V=>{S||console.warn(V)});function G(V,U,j,it,tt=!1){const J=n.currentTime+U,B=n.createOscillator(),F=n.createGain(),N=440*2**((V-69)/12);B.frequency.setValueAtTime(tt?N:N*.965,J),B.frequency.exponentialRampToValueAtTime(N,J+.046),B.frequency.linearRampToValueAtTime(N*(tt?1:.992),J+j),F.gain.setValueAtTime(0,J),F.gain.linearRampToValueAtTime(it,J+(tt?.003:.067)),F.gain.exponentialRampToValueAtTime(1e-4,J+j+.2),B.connect(F),F.connect(e),B.start(J),B.stop(J+j+.3)}function Y(V,U=1){G(89,V,.23,.033*U),G(88,V+.32,.33,.034*U),G(86,V+.8,.92,.039*U)}function $(V=!0,U=.2){const j=n.currentTime;r.gain.cancelScheduledValues(j),r.gain.setTargetAtTime(.65,j+Math.max(0,U-.25),.09),r.gain.setTargetAtTime(1,j+U+(V?3.6:1.15),.43),G(81,U,.24,.047),G(88,U+.36,.71,.037),V&&Y(U+1.78)}function ot(V){const U=[[74,81,null,83,81],[74,81,86,null,83,81,78],[74,78,81,83,null,86,83,81],[],[81,78,74,null,76,78,81,83,81,null,78,76,74]][V];if(U)for(const[j,it]of U.entries()){if(!it)continue;const tt=.74+j*.335+j%2*.054;G(it,tt,1.16,.029,!0),G(it+12,tt,.36,.008,!0),G(it+7,tt+.325,1.4,.006,!0)}}function K(V,U,j,it,tt,J,B){if(i?.update(V,U,j,it,tt,B),h)return;if(tt>.52!==w||E!==J){const N=E!==J;tt>.52!==w&&i.event(tt>.52?"enter":"leave"),w=tt>.52,E=J;const W=[.39,.47,.52,.63,.74,.85,.95,1,.54][J],z=[.14,.21,.31,.41,.57,.77,.9,1,.34][J],T=[0,0,0,0,.08,.3,.58,.97,.32][J];L[0].volume.setTargetAtTime(W,n.currentTime,.88),L[1].volume.setTargetAtTime(z*(w?1:J>=5?.34:0),n.currentTime,N?1.33:.52),L[2].volume.setTargetAtTime(T,n.currentTime,J===8?.75:2.15)}const F=Math.abs(it-30.5)<1.58?Math.round((j+13.64)/.36):-1;F!==R&&_r[F]&&(w||![3,9,10,17,21].includes(F))&&(G(_r[F]+12,0,.47,.067,!0),G(_r[F]+31,.004,.21,.016,!0)),R=F}function X(){const V=n.currentTime-m;V<55&&L[3].source.start(Math.max(m,n.currentTime),Math.max(0,V))}function Q(){if(h=!0,$(!1,.08),i?.event("finish"),o.gain.setTargetAtTime(0,n.currentTime,.51),e.gain.setTargetAtTime(0,n.currentTime+3.2,1.5),m=n.currentTime+.26,L[3].source.buffer&&X(),M)for(const V of L.slice(0,3))V.source.buffer&&V.source.stop(m+3)}return{update:K,finish:Q,whistle:$,answer:Y,playground:ot,event:V=>i?.event(V),mute:V=>t.gain.setTargetAtTime(V?0:.84,n.currentTime,.06),pause:()=>n.suspend(),resume:()=>n.resume(),elapsed:()=>m===void 0?0:Math.max(0,n.currentTime-m),dispose(){S=!0,s.abort(),n.close()}}}const zp=["The summer I turned nine, they flooded our valley for drinking water.","Twenty-seven years later we had a summer without rain.","Yesterday, from the road above the lake, I saw our bus stop."],xn=[["Bus stop",4.54,46,4.6,"find",["I used to save the seat beside me for Leni.","She lived next door. We got on at the same stop.","I’d run ahead of her so I could do it.","Every morning she’d look up and down the empty bus.","“Sorry,” she’d say. “Is anybody sitting here?”"]],["School railings",-9.5,30.5,5.5,"gate",["We played these railings with a spoon on the way home.","Leni played the low end. I did the high end.","She always finished with a little bow to the cows.","Then we’d go and spend our concert money."]],["Corner shop",5.9,24,4,"find",["One ice lolly. We broke it on this step.","Whoever broke it had to let the other one choose.","Leni used to lick the big half before she offered it to me.","I always took it anyway."]],["Fountain",0,0,5.45,"call",["From her window Mum could whistle me home for tea.","Two notes from her. Three from me, to say I’d heard.","One day Leni learnt to do my three.","For the rest of that summer Mum had two of me."]],["Swings",-26,-5.6,4.4,"gate",["We could make the frame walk if we swung together.","We were going to get it all the way to my house.","When we came back in the morning it was always in the same place.","Years later Dad told me he used to come down after dark and put it back."]],["Our kitchen",-12,-20.5,3.88,"kitchen",["At Leni’s I could get a glass of water in the dark. Left of the sink.","We were in and out of each other’s houses all day.","On moving day, Mum left the kettle out till the very last box.","Leni came in through the back and asked if we could play hide-and-seek.","I said there wasn’t time. She said, “That’s why.”"]],["Next door",-24,-16,4.7,"hide",["She told me to count on her front step.","“They can’t go without me,” she said.","“You have to really look. Make it take ages.”","I put my hands over my eyes. There was a gap between my fingers."]],["Willow",-6.6,-52.7,4.9,"alone",["I could see the red of her cardigan through the leaves.","At ninety-nine, I went back to one.","Mum whistled. For the first time in my life I didn’t whistle back.","For six whole minutes, everybody stayed."]],["End of the pier",0,-74.3,2.9,"last",[]]],Bc=[["Removal van",-19,-12.8,4,"gate",["The men took the front door off to get the piano out.","Dad put it back. He went round and checked all the windows, too."]],["Bakehouse",5.2,11,4.3,"gate",["The baker knew Mum’s whistle, too.","If she did it twice he’d have a loaf ready for me on the counter."]],["Cinema",-6,10,4,"find",["We’d buy one ticket. Halfway through we’d swap.","For years I thought every film started with somebody in trouble."]],["Telephone",5.1,5.5,3,"find",["Our new phone numbers were written on the backs of our hands.","When I rang, she said, “Come over.”","Then neither of us could think of anything else to say."]],["Chapel steps",13,-4.1,4.5,"gate",["They moved the graves up the hill in June.","My grandad got a better view. Gran said he’d have liked to see it."]],["Washing line",-18,-27,4,"home",["There used to be a path through the sheets to Leni’s kitchen.","I knew where they kept everything. Even the good scissors."]],["Glasshouse",11.7,-20,4,"find",["For a while everyone had a cutting of the same geranium.","Mum’s still flowers in the downstairs loo."]],["Notice board",-5.5,40,3.9,"find",["They gave us maps of the two new estates.","I cut our houses out and put them side by side."]],["Ferry hut",9.7,-52.2,4,"gate",["The man who took the fares on the river taught me to whistle.","It was our only lesson. He gave me his handkerchief afterwards."]],["Bandstand",21,18,5.8,"find",["The brass band played on Sundays. Leni’s dad was the one on the end.","He’d put his hand up for her, even in the middle of a note."]]],Vp=[[1.2,6,"Her father found her. He carried her up the hill."],[7,11.8,"She waved at me through the back window of their car."],[12.7,16.9,"In June I went to see Leni in Graz. It had been twenty-seven years."],[17.4,21.4,"She pointed at the empty chair beside me."],[21.95,25.1,"“Sorry. Is anybody sitting here?”"],[25.6,29.05,"We talked in her kitchen all night."],[29.37,35.2,"At about four I got up to get us both a glass of water."],[36.4,41.3,"I reached to the left of the sink. There was a window."],[43.6,50.5,"I had to ask her which cupboard."]],Ge=320,Oo=Ge*Ge,ui=new Uint8Array(Oo).fill(1),nn=new Int32Array(Oo),vr=new Int32Array(Oo),U0=(n,t)=>Math.round(n*2)+160+(Math.round(t*2)+160)*Ge,Wi=n=>(n%Ge-160)*.5,Xi=n=>(Math.floor(n/Ge)-160)*.5,Gp=[1,-1,Ge,-Ge,Ge+1,Ge-1,-Ge+1,-Ge-1];let Ts,oc,mo=[];function Hp(){for(let n=0;n<Oo;n++){const t=Math.abs(Wi(n)),e=Xi(n);ui[n]=+(e>67.5||t>68.5||e<-75.5||e<-63&&t>.6)}for(const[n,t,e,i]of Ns)for(let s=Math.ceil((e-.53)*2);s<=(i+.53)*2;s++)for(let o=Math.ceil((n-.53)*2);o<=(t+.53)*2;o++)Math.abs(o)<156&&Math.abs(s)<156&&(ui[U0(o/2,s/2)]=1)}function Wp(n){Ts||Hp(),Ts=n;const[,t,e,i]=n;nn.fill(-1);let s=0;for(let o=0;o<Oo;o++)!ui[o]&&Math.hypot(Wi(o)-t,Xi(o)-e)<i-.58&&(nn[o]=o,vr[s++]=o);for(let o=0;o<s;o++){const r=vr[o];for(const h of Gp){const m=r+h;if(!(ui[m]||nn[m]!==-1)){if(Math.abs(h)>1&&Math.abs(h)!==Ge){const M=Math.sign(h)*Ge;if(ui[r+M]||ui[m-M])continue}nn[m]=r,vr[s++]=m}}}}function Xp(n,t){const e=Wi(n),i=Xi(n),s=Wi(t)-e,o=Xi(t)-i,r=Math.ceil(Math.hypot(s,o)*6);for(let h=1;h<r;h++)if(ui[U0(e+h*s/r,i+h*o/r)])return!1;return!0}function zc(n,t){const e=U0(n.x,n.z);if(t===Ts&&e===oc)return mo;t!==Ts&&Wp(t),oc=e;let i=e;if(nn[i]<0){let s=1/0;for(let o=-3;o<=3;o++)for(let r=-3;r<=3;r++){const h=e+o+r*Ge;if(nn[h]<0)continue;const m=Math.hypot(Wi(h)-n.x,Xi(h)-n.z);m<s&&(s=m,i=h)}}for(mo=[];nn[i]>=0&&nn[i]!==i;){let s=nn[i];for(;nn[s]!==s&&Xp(i,nn[s]);)s=nn[s];mo.push([Wi(s),Xi(s)]),i=s}return mo.push([t[1],t[2]]),mo}function jp(n,t,e,i){const s=n.getContext("2d");s.save(),s.fillStyle="#17252b",s.fillRect(0,0,840,780),s.translate(420,408),s.scale(5,5),s.fillStyle="#2b4650",s.fillRect(-84,-82,168,18),s.strokeStyle="#688087",s.lineWidth=.24;for(let S=-79;S<-65;S+=3.5){s.beginPath();for(let w=-84;w<85;w++)s.lineTo(w,S+.33*Math.sin(w*.54+S));s.stroke()}s.fillStyle="#354348";for(const S of[-34,0,34])s.fillRect(S-2.87,-64,5.74,140),s.fillRect(-85,S-2.87,170,5.74);s.fillRect(-9,-9,18,18),s.fillStyle="#8a8777",s.fillRect(-1.76,-77,3.52,14);for(const[S,w,R,E,L]of Ns)s.fillStyle=L==="wild"?"#606452":"#6c7370",s.fillRect(S,R,w-S,E-R);s.textBaseline="middle",s.textAlign="center",s.fillStyle="#cfcbbb",s.font="4px Chart",s.fillText("N",-74,-74);for(const S of[...Bc,...xn]){const[,w,R]=S;s.fillStyle=i.has(S)?"#aba48b66":"#e0cda3",s.beginPath(),s.arc(w,R,1.1,0,Math.PI*2),s.fill()}const[o,r,h]=xn[e];s.fillStyle=s.strokeStyle="#ffad71",s.lineWidth=.54,s.setLineDash([1.4,1.4]),s.beginPath(),s.moveTo(t.x,t.z);for(const[S,w]of zc(t,xn[e]))s.lineTo(S,w);s.stroke(),s.setLineDash([]),s.beginPath(),s.arc(r,h,3.6,0,Math.PI*2),s.stroke();const m=h<-64?h+10:h-8;s.font="5px Chart";const M=s.measureText(o).width+4;s.fillStyle="#0a1115",s.fillRect(r-M/2,m-3.9,M,7.8),s.fillStyle="#ffbc82",s.fillText(o,r,m),s.translate(t.x,t.z),s.rotate(-t.yaw),s.fillStyle="#fff9ed",s.strokeStyle="#0b171d",s.beginPath(),s.moveTo(0,-4.3),s.lineTo(-2.6,2.7),s.lineTo(0,1.34),s.lineTo(2.6,2.7),s.closePath(),s.fill(),s.stroke(),s.restore()}const re=n=>document.getElementById(n),rn=()=>document.body.dataset.mode,eo=n=>document.body.dataset.mode=n,qp=re("valley"),Io=re("pause"),br=re("words"),Vc=re("hint"),Wn=re("marker"),Fs=new Set,Ae={x:0,y:1.6,z:0,pitch:0,yaw:0},Hn=new ht,Ke=Fp(Ae,re,k0,qc),ws=re("start"),Mr=re("sound"),di=re("steady"),So=p0||matchMedia("(max-width:740px)").matches,Gc=/Android/i.test(navigator.userAgent)&&!!navigator.vibrate;re("buzzOption").hidden=!Gc;di.checked=matchMedia("(prefers-reduced-motion:reduce)").matches;let xi,Se,vo=!1,Re=0,Xn=0,mn=0,x0=0,yo=0,As=0,$n=[],Hc=0,hs=0,sn=null,N0=0,ci,ps=0,Wc=!1,_n,Uo=!1,m0=!1;const No=n=>Math.max(0,Math.min(1,n)),en=n=>(n=No(n),n*n*(3-2*n)),Sr=(n,t,e)=>n+(t-n)*en(e),Fi=n=>Math.hypot(n[1]-Ae.x,n[2]-Ae.z),Ln=n=>Fi(n)<=n[3]&&(n[4]!=="kitchen"||Math.abs(Ae.x+12)<4.2&&Ae.z<-16.15),F0=()=>So&&!Ke.locked()?"Left thumb to walk · Drag to look":"WASD to walk · Mouse to look · Esc to pause";function O0(n){Gc&&re("buzz").checked&&!document.hidden&&navigator.vibrate(n)}function ji(n="",t=1){br.textContent!==n&&(br.textContent=n),br.style.opacity=No(t)}function Xc(n,t=null){sn=t,Hc=mn,hs=0,$n=n.map(e=>{const i=hs;return hs+=Math.max(3.72,1.52+e.length*.054),[i,hs,e]})}function Yp(){const n=mn-Hc,t=$n.find(([e,i])=>e<=n&&i>n);return t?(ji(t[2],Math.min((n-t[0])/.39,(t[1]-n)/.43)),!0):($n.length&&(sn&&(Fs.add(sn),sn===xn[Re]&&Re++),$n=[],sn=null,Uo=!1,N0=mn+.64,ji()),!1)}function $p(){const n=xn[Re];return Ln(n)?n:Bc.filter(e=>!Fs.has(e)&&Ln(e)).sort((e,i)=>Fi(e)-Fi(i))[0]||n}function Zp(n){Xc(n[5],n),Uo=!0;const t=n[4];n===xn[Re]&&(Se?.playground(Re),Re<3&&xi.chase(Re,mn)),t==="call"?(Se?.whistle(!0,$n[1][0]+.15),Se?.answer($n[2][0]+1.15,.82)):t==="alone"?Se?.whistle(!1,$n[2][0]+.14):Se?.event(t==="kitchen"?"home":t),O0([10,56,12])}function Kp(n,t,e,i){const[s,o,r,,h]=n,m=Ln(n),M=xn[Re],[S,w]=i[0],R=Math.atan2(S-Ae.x,Ae.z-w)+Ae.yaw,E=h==="last"&&m&&!e;re("finish").hidden=!E,E&&(re("finish").textContent=Ke.locked()?"Enter · Call out":"Call out"),re("arrow").style.transform=`rotate(${R}rad)`,re("toward").textContent=M[0]+(Ln(M)?"":` · ${Math.ceil(Fi(M))} m`),re("compass").classList.toggle("quiet",!!sn);const L=Wn.firstElementChild;L.hidden=m&&Fi(n)<1.4;const O=!m&&i.length>2;Hn.set(O?S:o,O?.68:h==="last"?.6:1.4,O?w:r).project(xi.camera),Wn.hidden=!!sn||E||Hn.z>1||Hn.z<-1||Math.abs(Hn.x)>.84||Math.abs(Hn.y)>.79||L.hidden,Wn.style.left=`${50+Hn.x*50}%`,Wn.style.top=`${50-Hn.y*50}%`,Wn.classList.toggle("near",m);const P=Wn.lastElementChild;if(P.textContent=!O&&Fi(n)<11?s:"",!Wn.hidden&&P.textContent){const G=P.offsetWidth*.5+5,Y=innerWidth*(.5+Hn.x*.5);P.style.transform=`translateX(${Math.max(G-Y,Math.min(0,innerWidth-G-Y))}px)`}let I="";!t.walked&&yo<18?I=F0():!t.turned&&yo<15&&(I=So&&!Ke.locked()?"Drag to look around":"Move the mouse to look around"),m&&!sn&&!E&&!_n?(I=So&&!Ke.locked()?"Tap Remember":"Press Space to remember",n!==M&&(I=s+" · "+I)):!I&&!e&&!E&&yo<42&&(I=So&&!Ke.locked()?"Follow the footprints · Tap the map for help":"Follow the footprints · M for map"),m&&e&&sn&&(I=""),Vc.textContent=I}function k0(){rn()==="walk"&&(Ke.release(),Se?.pause(),eo("map"),jp(re("plan"),Ae,Re,Fs),re("destination").textContent=xn[Re][0],re("guide").textContent=["Start by the bus stop. Tap Remember at a marked place to stay in the memory as the story unfolds. Hold it anywhere else to look back.","Follow the little footprints to the school. Walk close along the railings to hear the bars sing.","Cross the road to the red striped awning. We used to spend our pocket money there.","Follow the main street north to the bird on the fountain.","Turn west at the square. You’ll find the swings beyond the cinema.","Walk through the open gate, then in the front door of the house. The kitchen is inside.","Leni lived one house west. Go to her front step.","The willow stands by the lake, just west of the pier.","Walk out along the pier to finish, or stay as long as you like."][Re],Io.querySelector(".keys").textContent=F0()+(So&&!Ke.locked()?" · Hold the circle to remember.":" · Shift to run · Hold Space or toggle E to remember · V for sound.")+" Small dots mark other memories.",Io.showModal())}function B0(n){rn()==="map"&&(Io.close(),re("map").blur(),eo("walk"),Ke.capture(n),Se?.resume(),As=performance.now())}Io.oncancel=n=>{n.preventDefault(),B0()};re("map").onclick=k0;re("resume").onclick=B0;re("exit").onclick=jc;re("credits").onclick=()=>re("about").showModal();re("finish").onclick=qc;Mr.onclick=()=>{vo=!vo,Se?.mute(vo),Mr.setAttribute("aria-pressed",String(!vo)),Mr.blur()};document.addEventListener("visibilitychange",()=>{document.hidden?rn()==="walk"?k0():rn()==="end"&&Se?.pause():rn()==="end"&&Se?.resume()});document.addEventListener("keydown",n=>{n.code==="KeyM"&&rn()==="map"&&!n.repeat&&(n.preventDefault(),n.stopImmediatePropagation(),B0()),n.code==="Enter"&&rn()==="title"&&!document.querySelector("dialog[open]")&&n.target===document.body&&ws.click()},!0);function jc(){Ke.reset(),Se?.dispose(),Se=null,Io.close(),ji(),ws.firstElementChild.textContent=Wc?"Walk again":"Return to the valley",eo("title")}ws.onclick=n=>{if(rn()==="title"){ws.blur(),Ke.reset(),Fs.clear(),_n=null,Uo=m0=!1,Re=Xn=yo=x0=N0=0,Vc.textContent=F0(),re("finish").hidden=!0,Wn.hidden=!0,Object.assign(Ae,{x:0,y:1.59,z:52,pitch:.025,yaw:-.39}),eo("walk"),Ke.capture(n);try{Se=Bp(),Se.mute(vo),Se.resume()}catch(t){console.warn("Audio unavailable",t)}O0(13),Xc(zp),As=performance.now()}};function qc(){rn()!=="walk"||Re!==xn.length-1||!Ln(xn[Re])||$n.length||(eo("end"),Ke.release(),Wc=!0,ji(),ci={...Ae,time:mn,position:0},Se?.finish(),O0([13,110,7]))}function Jp(){const n=mn-ci.time,t=Math.max(ci.position,Se?.elapsed()||0,n-(Se?1:0));ci.position=t;const e=Vp.find(([m,M])=>t>=m&&t<M);e?ji(e[2],Math.min((t-e[0])/.6,(e[1]-t)/.55)):ji();const i=Math.atan2(Math.sin(ci.yaw),Math.cos(ci.yaw)),s={...ci},o=di.checked;o||(s.pitch=Sr(s.pitch,.065,t/5),s.yaw=Sr(i,.23,t/7.5));let r=en((t-8.75)/3),h=Xn*(1-en(t/3));t>=11.75&&(Object.assign(s,{x:0,y:o?1.5:1.23+Math.sin(t*.69)*.014,z:o?27:31-(t-12)*.82,pitch:.036,yaw:0}),h=1,r=1-en((t-11.75)/1.75)+en((t-21.4)/1.55)),t>=23&&(Object.assign(s,{x:-11.9,y:o?1.59:Sr(1.2,1.59,(t-29.37)/12),z:-20.4,pitch:-.18,yaw:o?1.7:1.34+.39*en((t-23)/12)}),r=1-en((t-23)/1.6)+en((t-39)/4.58),h=1-en((t-29.37)/7)),xi.draw(mn,s,h,en((t-31)/11),No(r),o),t>=54.8&&jc()}function Qp(n){const t=Ke.move(n,di.checked),e=Math.abs(Ae.x+12)<4.4&&Math.abs(Ae.z+21)<4.55;yo+=n;const i=$p(),s=Yp();_n&&(!Ln(_n)||_n!==i)&&(_n=null),sn&&t.showMemory&&!m0&&(Uo=!1),!sn&&Ln(i)&&t.showMemory&&i[4]!=="last"&&(_n=i),m0=t.showMemory,_n&&!s&&mn>N0&&(Zp(_n),_n=null);const o=t.showMemory||Uo;re("remember").setAttribute("aria-pressed",String(o)),Xn=No(Xn+(o?1:-1)*n*(di.checked?5:o?1.22:.86)),x0=No((Re-4)/3),Se?.update(n,t.speed,Ae.x,Ae.z,Xn,Re,+e);const r={...Ae,y:Ae.y-(di.checked?0:.34*en(Xn))},h=xn[Re],m=Ln(h)?[[h[1],h[2]]]:zc(Ae,h);xi.draw(mn,r,en(Xn),.23*x0*(1-Xn),0,di.checked,sn||Ln(h)?null:m),Kp(i,t,s,m)}function Yc(n){const t=n-As;As=n;const e=Math.max(0,Math.min(.16,t*.001));if(!document.hidden&&rn()!=="map")if(t<1200&&(ps=Math.max(0,ps+(t>50?1:-.5)),ps>=14&&(xi.quality(),ps=0)),mn+=e,rn()==="walk")Qp(e);else if(rn()==="end")Jp();else{const i=di.checked?0:mn;xi.draw(i,{x:.2,y:1.65,z:29+.48*Math.cos(i*.15),pitch:.082,yaw:-.135+.023*Math.sin(i*.12)},0)}requestAnimationFrame(Yc)}function t4(){try{xi=Np(qp),eo("title"),requestAnimationFrame(Yc)}catch(n){console.error(n),re("loading").lastElementChild.textContent="The valley couldn’t load. Try a browser with WebGL 2 enabled."}}requestAnimationFrame(t4);
