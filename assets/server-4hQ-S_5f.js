const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/db-HIwpQHsl.js","assets/index-D03l3QsU.js","assets/index-CkRSEhgc.css","assets/permissions-ChTWX43w.js","assets/notifications-CmV_otJQ.js","assets/calendar-DReJXGfQ.js","assets/auth-JLKg8tc0.js","assets/security-CmEQocFw.js","assets/auth-DI7scJYk.js","assets/express-BJQCm9gq.js","assets/util-CnwMTlOo.js","assets/audit-DIAhox1w.js","assets/admin-BxpIh3zM.js","assets/cases-Dp-88a4o.js","assets/access-OO8w6Dgt.js","assets/pipeline-BAMF5OWT.js","assets/deadlines-CIPPMNn2.js","assets/documents-UG36n1E6.js","assets/pipeline-C43hdwyJ.js","assets/work-CA5yU52D.js"])))=>i.map(i=>d[i]);
import{g as br,a as Vi,_ as pe}from"./index-D03l3QsU.js";const ji=(E,a,_)=>{const c=E[a];return c?typeof c=="function"?c():Promise.resolve(c):new Promise((l,p)=>{(typeof queueMicrotask=="function"?queueMicrotask:setTimeout)(p.bind(null,new Error("Unknown variable dynamic import: "+a+(a.split("/").length!==_?". Note that variables only represent file names one level deep.":""))))})};var W={},lt={};lt.byteLength=Zi;lt.toByteArray=Ji;lt.fromByteArray=to;var Ce=[],Se=[],Wi=typeof Uint8Array<"u"?Uint8Array:Array,vt="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(var fn=0,$i=vt.length;fn<$i;++fn)Ce[fn]=vt[fn],Se[vt.charCodeAt(fn)]=fn;Se[45]=62;Se[95]=63;function Ur(E){var a=E.length;if(a%4>0)throw new Error("Invalid string. Length must be a multiple of 4");var _=E.indexOf("=");_===-1&&(_=a);var c=_===a?0:4-_%4;return[_,c]}function Zi(E){var a=Ur(E),_=a[0],c=a[1];return(_+c)*3/4-c}function zi(E,a,_){return(a+_)*3/4-_}function Ji(E){var a,_=Ur(E),c=_[0],l=_[1],p=new Wi(zi(E,c,l)),h=0,u=l>0?c-4:c,R;for(R=0;R<u;R+=4)a=Se[E.charCodeAt(R)]<<18|Se[E.charCodeAt(R+1)]<<12|Se[E.charCodeAt(R+2)]<<6|Se[E.charCodeAt(R+3)],p[h++]=a>>16&255,p[h++]=a>>8&255,p[h++]=a&255;return l===2&&(a=Se[E.charCodeAt(R)]<<2|Se[E.charCodeAt(R+1)]>>4,p[h++]=a&255),l===1&&(a=Se[E.charCodeAt(R)]<<10|Se[E.charCodeAt(R+1)]<<4|Se[E.charCodeAt(R+2)]>>2,p[h++]=a>>8&255,p[h++]=a&255),p}function eo(E){return Ce[E>>18&63]+Ce[E>>12&63]+Ce[E>>6&63]+Ce[E&63]}function no(E,a,_){for(var c,l=[],p=a;p<_;p+=3)c=(E[p]<<16&16711680)+(E[p+1]<<8&65280)+(E[p+2]&255),l.push(eo(c));return l.join("")}function to(E){for(var a,_=E.length,c=_%3,l=[],p=16383,h=0,u=_-c;h<u;h+=p)l.push(no(E,h,h+p>u?u:h+p));return c===1?(a=E[_-1],l.push(Ce[a>>2]+Ce[a<<4&63]+"==")):c===2&&(a=(E[_-2]<<8)+E[_-1],l.push(Ce[a>>10]+Ce[a>>4&63]+Ce[a<<2&63]+"=")),l.join("")}var Ht={};/*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> */Ht.read=function(E,a,_,c,l){var p,h,u=l*8-c-1,R=(1<<u)-1,f=R>>1,O=-7,w=_?l-1:0,B=_?-1:1,g=E[a+w];for(w+=B,p=g&(1<<-O)-1,g>>=-O,O+=u;O>0;p=p*256+E[a+w],w+=B,O-=8);for(h=p&(1<<-O)-1,p>>=-O,O+=c;O>0;h=h*256+E[a+w],w+=B,O-=8);if(p===0)p=1-f;else{if(p===R)return h?NaN:(g?-1:1)*(1/0);h=h+Math.pow(2,c),p=p-f}return(g?-1:1)*h*Math.pow(2,p-c)};Ht.write=function(E,a,_,c,l,p){var h,u,R,f=p*8-l-1,O=(1<<f)-1,w=O>>1,B=l===23?Math.pow(2,-24)-Math.pow(2,-77):0,g=c?0:p-1,v=c?1:-1,M=a<0||a===0&&1/a<0?1:0;for(a=Math.abs(a),isNaN(a)||a===1/0?(u=isNaN(a)?1:0,h=O):(h=Math.floor(Math.log(a)/Math.LN2),a*(R=Math.pow(2,-h))<1&&(h--,R*=2),h+w>=1?a+=B/R:a+=B*Math.pow(2,1-w),a*R>=2&&(h++,R/=2),h+w>=O?(u=0,h=O):h+w>=1?(u=(a*R-1)*Math.pow(2,l),h=h+w):(u=a*Math.pow(2,w-1)*Math.pow(2,l),h=0));l>=8;E[_+g]=u&255,g+=v,u/=256,l-=8);for(h=h<<l|u,f+=l;f>0;E[_+g]=h&255,g+=v,h/=256,f-=8);E[_+g-v]|=M*128};/*!
 * The buffer module from node.js, for the browser.
 *
 * @author   Feross Aboukhadijeh <https://feross.org>
 * @license  MIT
 */(function(E){const a=lt,_=Ht,c=typeof Symbol=="function"&&typeof Symbol.for=="function"?Symbol.for("nodejs.util.inspect.custom"):null;E.Buffer=u,E.SlowBuffer=H,E.INSPECT_MAX_BYTES=50;const l=2147483647;E.kMaxLength=l,u.TYPED_ARRAY_SUPPORT=p(),!u.TYPED_ARRAY_SUPPORT&&typeof console<"u"&&typeof console.error=="function"&&console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");function p(){try{const s=new Uint8Array(1),n={foo:function(){return 42}};return Object.setPrototypeOf(n,Uint8Array.prototype),Object.setPrototypeOf(s,n),s.foo()===42}catch{return!1}}Object.defineProperty(u.prototype,"parent",{enumerable:!0,get:function(){if(u.isBuffer(this))return this.buffer}}),Object.defineProperty(u.prototype,"offset",{enumerable:!0,get:function(){if(u.isBuffer(this))return this.byteOffset}});function h(s){if(s>l)throw new RangeError('The value "'+s+'" is invalid for option "size"');const n=new Uint8Array(s);return Object.setPrototypeOf(n,u.prototype),n}function u(s,n,r){if(typeof s=="number"){if(typeof n=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return w(s)}return R(s,n,r)}u.poolSize=8192;function R(s,n,r){if(typeof s=="string")return B(s,n);if(ArrayBuffer.isView(s))return v(s);if(s==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof s);if(fe(s,ArrayBuffer)||s&&fe(s.buffer,ArrayBuffer)||typeof SharedArrayBuffer<"u"&&(fe(s,SharedArrayBuffer)||s&&fe(s.buffer,SharedArrayBuffer)))return M(s,n,r);if(typeof s=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');const T=s.valueOf&&s.valueOf();if(T!=null&&T!==s)return u.from(T,n,r);const d=ne(s);if(d)return d;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof s[Symbol.toPrimitive]=="function")return u.from(s[Symbol.toPrimitive]("string"),n,r);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof s)}u.from=function(s,n,r){return R(s,n,r)},Object.setPrototypeOf(u.prototype,Uint8Array.prototype),Object.setPrototypeOf(u,Uint8Array);function f(s){if(typeof s!="number")throw new TypeError('"size" argument must be of type number');if(s<0)throw new RangeError('The value "'+s+'" is invalid for option "size"')}function O(s,n,r){return f(s),s<=0?h(s):n!==void 0?typeof r=="string"?h(s).fill(n,r):h(s).fill(n):h(s)}u.alloc=function(s,n,r){return O(s,n,r)};function w(s){return f(s),h(s<0?0:te(s)|0)}u.allocUnsafe=function(s){return w(s)},u.allocUnsafeSlow=function(s){return w(s)};function B(s,n){if((typeof n!="string"||n==="")&&(n="utf8"),!u.isEncoding(n))throw new TypeError("Unknown encoding: "+n);const r=le(s,n)|0;let T=h(r);const d=T.write(s,n);return d!==r&&(T=T.slice(0,d)),T}function g(s){const n=s.length<0?0:te(s.length)|0,r=h(n);for(let T=0;T<n;T+=1)r[T]=s[T]&255;return r}function v(s){if(fe(s,Uint8Array)){const n=new Uint8Array(s);return M(n.buffer,n.byteOffset,n.byteLength)}return g(s)}function M(s,n,r){if(n<0||s.byteLength<n)throw new RangeError('"offset" is outside of buffer bounds');if(s.byteLength<n+(r||0))throw new RangeError('"length" is outside of buffer bounds');let T;return n===void 0&&r===void 0?T=new Uint8Array(s):r===void 0?T=new Uint8Array(s,n):T=new Uint8Array(s,n,r),Object.setPrototypeOf(T,u.prototype),T}function ne(s){if(u.isBuffer(s)){const n=te(s.length)|0,r=h(n);return r.length===0||s.copy(r,0,0,n),r}if(s.length!==void 0)return typeof s.length!="number"||An(s.length)?h(0):g(s);if(s.type==="Buffer"&&Array.isArray(s.data))return g(s.data)}function te(s){if(s>=l)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+l.toString(16)+" bytes");return s|0}function H(s){return+s!=s&&(s=0),u.alloc(+s)}u.isBuffer=function(n){return n!=null&&n._isBuffer===!0&&n!==u.prototype},u.compare=function(n,r){if(fe(n,Uint8Array)&&(n=u.from(n,n.offset,n.byteLength)),fe(r,Uint8Array)&&(r=u.from(r,r.offset,r.byteLength)),!u.isBuffer(n)||!u.isBuffer(r))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(n===r)return 0;let T=n.length,d=r.length;for(let N=0,m=Math.min(T,d);N<m;++N)if(n[N]!==r[N]){T=n[N],d=r[N];break}return T<d?-1:d<T?1:0},u.isEncoding=function(n){switch(String(n).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}},u.concat=function(n,r){if(!Array.isArray(n))throw new TypeError('"list" argument must be an Array of Buffers');if(n.length===0)return u.alloc(0);let T;if(r===void 0)for(r=0,T=0;T<n.length;++T)r+=n[T].length;const d=u.allocUnsafe(r);let N=0;for(T=0;T<n.length;++T){let m=n[T];if(fe(m,Uint8Array))N+m.length>d.length?(u.isBuffer(m)||(m=u.from(m)),m.copy(d,N)):Uint8Array.prototype.set.call(d,m,N);else if(u.isBuffer(m))m.copy(d,N);else throw new TypeError('"list" argument must be an Array of Buffers');N+=m.length}return d};function le(s,n){if(u.isBuffer(s))return s.length;if(ArrayBuffer.isView(s)||fe(s,ArrayBuffer))return s.byteLength;if(typeof s!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof s);const r=s.length,T=arguments.length>2&&arguments[2]===!0;if(!T&&r===0)return 0;let d=!1;for(;;)switch(n){case"ascii":case"latin1":case"binary":return r;case"utf8":case"utf-8":return un(s).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return r*2;case"hex":return r>>>1;case"base64":return Ze(s).length;default:if(d)return T?-1:un(s).length;n=(""+n).toLowerCase(),d=!0}}u.byteLength=le;function ie(s,n,r){let T=!1;if((n===void 0||n<0)&&(n=0),n>this.length||((r===void 0||r>this.length)&&(r=this.length),r<=0)||(r>>>=0,n>>>=0,r<=n))return"";for(s||(s="utf8");;)switch(s){case"hex":return ht(this,n,r);case"utf8":case"utf-8":return Gn(this,n,r);case"ascii":return Lt(this,n,r);case"latin1":case"binary":return pt(this,n,r);case"base64":return It(this,n,r);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Sn(this,n,r);default:if(T)throw new TypeError("Unknown encoding: "+s);s=(s+"").toLowerCase(),T=!0}}u.prototype._isBuffer=!0;function oe(s,n,r){const T=s[n];s[n]=s[r],s[r]=T}u.prototype.swap16=function(){const n=this.length;if(n%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let r=0;r<n;r+=2)oe(this,r,r+1);return this},u.prototype.swap32=function(){const n=this.length;if(n%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let r=0;r<n;r+=4)oe(this,r,r+3),oe(this,r+1,r+2);return this},u.prototype.swap64=function(){const n=this.length;if(n%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let r=0;r<n;r+=8)oe(this,r,r+7),oe(this,r+1,r+6),oe(this,r+2,r+5),oe(this,r+3,r+4);return this},u.prototype.toString=function(){const n=this.length;return n===0?"":arguments.length===0?Gn(this,0,n):ie.apply(this,arguments)},u.prototype.toLocaleString=u.prototype.toString,u.prototype.equals=function(n){if(!u.isBuffer(n))throw new TypeError("Argument must be a Buffer");return this===n?!0:u.compare(this,n)===0},u.prototype.inspect=function(){let n="";const r=E.INSPECT_MAX_BYTES;return n=this.toString("hex",0,r).replace(/(.{2})/g,"$1 ").trim(),this.length>r&&(n+=" ... "),"<Buffer "+n+">"},c&&(u.prototype[c]=u.prototype.inspect),u.prototype.compare=function(n,r,T,d,N){if(fe(n,Uint8Array)&&(n=u.from(n,n.offset,n.byteLength)),!u.isBuffer(n))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof n);if(r===void 0&&(r=0),T===void 0&&(T=n?n.length:0),d===void 0&&(d=0),N===void 0&&(N=this.length),r<0||T>n.length||d<0||N>this.length)throw new RangeError("out of range index");if(d>=N&&r>=T)return 0;if(d>=N)return-1;if(r>=T)return 1;if(r>>>=0,T>>>=0,d>>>=0,N>>>=0,this===n)return 0;let m=N-d,P=T-r;const $=Math.min(m,P),A=this.slice(d,N),z=n.slice(r,T);for(let Y=0;Y<$;++Y)if(A[Y]!==z[Y]){m=A[Y],P=z[Y];break}return m<P?-1:P<m?1:0};function me(s,n,r,T,d){if(s.length===0)return-1;if(typeof r=="string"?(T=r,r=0):r>2147483647?r=2147483647:r<-2147483648&&(r=-2147483648),r=+r,An(r)&&(r=d?0:s.length-1),r<0&&(r=s.length+r),r>=s.length){if(d)return-1;r=s.length-1}else if(r<0)if(d)r=0;else return-1;if(typeof n=="string"&&(n=u.from(n,T)),u.isBuffer(n))return n.length===0?-1:de(s,n,r,T,d);if(typeof n=="number")return n=n&255,typeof Uint8Array.prototype.indexOf=="function"?d?Uint8Array.prototype.indexOf.call(s,n,r):Uint8Array.prototype.lastIndexOf.call(s,n,r):de(s,[n],r,T,d);throw new TypeError("val must be string, number or Buffer")}function de(s,n,r,T,d){let N=1,m=s.length,P=n.length;if(T!==void 0&&(T=String(T).toLowerCase(),T==="ucs2"||T==="ucs-2"||T==="utf16le"||T==="utf-16le")){if(s.length<2||n.length<2)return-1;N=2,m/=2,P/=2,r/=2}function $(z,Y){return N===1?z[Y]:z.readUInt16BE(Y*N)}let A;if(d){let z=-1;for(A=r;A<m;A++)if($(s,A)===$(n,z===-1?0:A-z)){if(z===-1&&(z=A),A-z+1===P)return z*N}else z!==-1&&(A-=A-z),z=-1}else for(r+P>m&&(r=m-P),A=r;A>=0;A--){let z=!0;for(let Y=0;Y<P;Y++)if($(s,A+Y)!==$(n,Y)){z=!1;break}if(z)return A}return-1}u.prototype.includes=function(n,r,T){return this.indexOf(n,r,T)!==-1},u.prototype.indexOf=function(n,r,T){return me(this,n,r,T,!0)},u.prototype.lastIndexOf=function(n,r,T){return me(this,n,r,T,!1)};function Qe(s,n,r,T){r=Number(r)||0;const d=s.length-r;T?(T=Number(T),T>d&&(T=d)):T=d;const N=n.length;T>N/2&&(T=N/2);let m;for(m=0;m<T;++m){const P=parseInt(n.substr(m*2,2),16);if(An(P))return m;s[r+m]=P}return m}function Pe(s,n,r,T){return ze(un(n,s.length-r),s,r,T)}function pn(s,n,r,T){return ze(x(n),s,r,T)}function an(s,n,r,T){return ze(Ze(n),s,r,T)}function Mn(s,n,r,T){return ze(mn(n,s.length-r),s,r,T)}u.prototype.write=function(n,r,T,d){if(r===void 0)d="utf8",T=this.length,r=0;else if(T===void 0&&typeof r=="string")d=r,T=this.length,r=0;else if(isFinite(r))r=r>>>0,isFinite(T)?(T=T>>>0,d===void 0&&(d="utf8")):(d=T,T=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");const N=this.length-r;if((T===void 0||T>N)&&(T=N),n.length>0&&(T<0||r<0)||r>this.length)throw new RangeError("Attempt to write outside buffer bounds");d||(d="utf8");let m=!1;for(;;)switch(d){case"hex":return Qe(this,n,r,T);case"utf8":case"utf-8":return Pe(this,n,r,T);case"ascii":case"latin1":case"binary":return pn(this,n,r,T);case"base64":return an(this,n,r,T);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Mn(this,n,r,T);default:if(m)throw new TypeError("Unknown encoding: "+d);d=(""+d).toLowerCase(),m=!0}},u.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function It(s,n,r){return n===0&&r===s.length?a.fromByteArray(s):a.fromByteArray(s.slice(n,r))}function Gn(s,n,r){r=Math.min(s.length,r);const T=[];let d=n;for(;d<r;){const N=s[d];let m=null,P=N>239?4:N>223?3:N>191?2:1;if(d+P<=r){let $,A,z,Y;switch(P){case 1:N<128&&(m=N);break;case 2:$=s[d+1],($&192)===128&&(Y=(N&31)<<6|$&63,Y>127&&(m=Y));break;case 3:$=s[d+1],A=s[d+2],($&192)===128&&(A&192)===128&&(Y=(N&15)<<12|($&63)<<6|A&63,Y>2047&&(Y<55296||Y>57343)&&(m=Y));break;case 4:$=s[d+1],A=s[d+2],z=s[d+3],($&192)===128&&(A&192)===128&&(z&192)===128&&(Y=(N&15)<<18|($&63)<<12|(A&63)<<6|z&63,Y>65535&&Y<1114112&&(m=Y))}}m===null?(m=65533,P=1):m>65535&&(m-=65536,T.push(m>>>10&1023|55296),m=56320|m&1023),T.push(m),d+=P}return hn(T)}const Xe=4096;function hn(s){const n=s.length;if(n<=Xe)return String.fromCharCode.apply(String,s);let r="",T=0;for(;T<n;)r+=String.fromCharCode.apply(String,s.slice(T,T+=Xe));return r}function Lt(s,n,r){let T="";r=Math.min(s.length,r);for(let d=n;d<r;++d)T+=String.fromCharCode(s[d]&127);return T}function pt(s,n,r){let T="";r=Math.min(s.length,r);for(let d=n;d<r;++d)T+=String.fromCharCode(s[d]);return T}function ht(s,n,r){const T=s.length;(!n||n<0)&&(n=0),(!r||r<0||r>T)&&(r=T);let d="";for(let N=n;N<r;++N)d+=St[s[N]];return d}function Sn(s,n,r){const T=s.slice(n,r);let d="";for(let N=0;N<T.length-1;N+=2)d+=String.fromCharCode(T[N]+T[N+1]*256);return d}u.prototype.slice=function(n,r){const T=this.length;n=~~n,r=r===void 0?T:~~r,n<0?(n+=T,n<0&&(n=0)):n>T&&(n=T),r<0?(r+=T,r<0&&(r=0)):r>T&&(r=T),r<n&&(r=n);const d=this.subarray(n,r);return Object.setPrototypeOf(d,u.prototype),d};function X(s,n,r){if(s%1!==0||s<0)throw new RangeError("offset is not uint");if(s+n>r)throw new RangeError("Trying to access beyond buffer length")}u.prototype.readUintLE=u.prototype.readUIntLE=function(n,r,T){n=n>>>0,r=r>>>0,T||X(n,r,this.length);let d=this[n],N=1,m=0;for(;++m<r&&(N*=256);)d+=this[n+m]*N;return d},u.prototype.readUintBE=u.prototype.readUIntBE=function(n,r,T){n=n>>>0,r=r>>>0,T||X(n,r,this.length);let d=this[n+--r],N=1;for(;r>0&&(N*=256);)d+=this[n+--r]*N;return d},u.prototype.readUint8=u.prototype.readUInt8=function(n,r){return n=n>>>0,r||X(n,1,this.length),this[n]},u.prototype.readUint16LE=u.prototype.readUInt16LE=function(n,r){return n=n>>>0,r||X(n,2,this.length),this[n]|this[n+1]<<8},u.prototype.readUint16BE=u.prototype.readUInt16BE=function(n,r){return n=n>>>0,r||X(n,2,this.length),this[n]<<8|this[n+1]},u.prototype.readUint32LE=u.prototype.readUInt32LE=function(n,r){return n=n>>>0,r||X(n,4,this.length),(this[n]|this[n+1]<<8|this[n+2]<<16)+this[n+3]*16777216},u.prototype.readUint32BE=u.prototype.readUInt32BE=function(n,r){return n=n>>>0,r||X(n,4,this.length),this[n]*16777216+(this[n+1]<<16|this[n+2]<<8|this[n+3])},u.prototype.readBigUInt64LE=Ae(function(n){n=n>>>0,Me(n,"offset");const r=this[n],T=this[n+7];(r===void 0||T===void 0)&&Te(n,this.length-8);const d=r+this[++n]*2**8+this[++n]*2**16+this[++n]*2**24,N=this[++n]+this[++n]*2**8+this[++n]*2**16+T*2**24;return BigInt(d)+(BigInt(N)<<BigInt(32))}),u.prototype.readBigUInt64BE=Ae(function(n){n=n>>>0,Me(n,"offset");const r=this[n],T=this[n+7];(r===void 0||T===void 0)&&Te(n,this.length-8);const d=r*2**24+this[++n]*2**16+this[++n]*2**8+this[++n],N=this[++n]*2**24+this[++n]*2**16+this[++n]*2**8+T;return(BigInt(d)<<BigInt(32))+BigInt(N)}),u.prototype.readIntLE=function(n,r,T){n=n>>>0,r=r>>>0,T||X(n,r,this.length);let d=this[n],N=1,m=0;for(;++m<r&&(N*=256);)d+=this[n+m]*N;return N*=128,d>=N&&(d-=Math.pow(2,8*r)),d},u.prototype.readIntBE=function(n,r,T){n=n>>>0,r=r>>>0,T||X(n,r,this.length);let d=r,N=1,m=this[n+--d];for(;d>0&&(N*=256);)m+=this[n+--d]*N;return N*=128,m>=N&&(m-=Math.pow(2,8*r)),m},u.prototype.readInt8=function(n,r){return n=n>>>0,r||X(n,1,this.length),this[n]&128?(255-this[n]+1)*-1:this[n]},u.prototype.readInt16LE=function(n,r){n=n>>>0,r||X(n,2,this.length);const T=this[n]|this[n+1]<<8;return T&32768?T|4294901760:T},u.prototype.readInt16BE=function(n,r){n=n>>>0,r||X(n,2,this.length);const T=this[n+1]|this[n]<<8;return T&32768?T|4294901760:T},u.prototype.readInt32LE=function(n,r){return n=n>>>0,r||X(n,4,this.length),this[n]|this[n+1]<<8|this[n+2]<<16|this[n+3]<<24},u.prototype.readInt32BE=function(n,r){return n=n>>>0,r||X(n,4,this.length),this[n]<<24|this[n+1]<<16|this[n+2]<<8|this[n+3]},u.prototype.readBigInt64LE=Ae(function(n){n=n>>>0,Me(n,"offset");const r=this[n],T=this[n+7];(r===void 0||T===void 0)&&Te(n,this.length-8);const d=this[n+4]+this[n+5]*2**8+this[n+6]*2**16+(T<<24);return(BigInt(d)<<BigInt(32))+BigInt(r+this[++n]*2**8+this[++n]*2**16+this[++n]*2**24)}),u.prototype.readBigInt64BE=Ae(function(n){n=n>>>0,Me(n,"offset");const r=this[n],T=this[n+7];(r===void 0||T===void 0)&&Te(n,this.length-8);const d=(r<<24)+this[++n]*2**16+this[++n]*2**8+this[++n];return(BigInt(d)<<BigInt(32))+BigInt(this[++n]*2**24+this[++n]*2**16+this[++n]*2**8+T)}),u.prototype.readFloatLE=function(n,r){return n=n>>>0,r||X(n,4,this.length),_.read(this,n,!0,23,4)},u.prototype.readFloatBE=function(n,r){return n=n>>>0,r||X(n,4,this.length),_.read(this,n,!1,23,4)},u.prototype.readDoubleLE=function(n,r){return n=n>>>0,r||X(n,8,this.length),_.read(this,n,!0,52,8)},u.prototype.readDoubleBE=function(n,r){return n=n>>>0,r||X(n,8,this.length),_.read(this,n,!1,52,8)};function se(s,n,r,T,d,N){if(!u.isBuffer(s))throw new TypeError('"buffer" argument must be a Buffer instance');if(n>d||n<N)throw new RangeError('"value" argument is out of bounds');if(r+T>s.length)throw new RangeError("Index out of range")}u.prototype.writeUintLE=u.prototype.writeUIntLE=function(n,r,T,d){if(n=+n,r=r>>>0,T=T>>>0,!d){const P=Math.pow(2,8*T)-1;se(this,n,r,T,P,0)}let N=1,m=0;for(this[r]=n&255;++m<T&&(N*=256);)this[r+m]=n/N&255;return r+T},u.prototype.writeUintBE=u.prototype.writeUIntBE=function(n,r,T,d){if(n=+n,r=r>>>0,T=T>>>0,!d){const P=Math.pow(2,8*T)-1;se(this,n,r,T,P,0)}let N=T-1,m=1;for(this[r+N]=n&255;--N>=0&&(m*=256);)this[r+N]=n/m&255;return r+T},u.prototype.writeUint8=u.prototype.writeUInt8=function(n,r,T){return n=+n,r=r>>>0,T||se(this,n,r,1,255,0),this[r]=n&255,r+1},u.prototype.writeUint16LE=u.prototype.writeUInt16LE=function(n,r,T){return n=+n,r=r>>>0,T||se(this,n,r,2,65535,0),this[r]=n&255,this[r+1]=n>>>8,r+2},u.prototype.writeUint16BE=u.prototype.writeUInt16BE=function(n,r,T){return n=+n,r=r>>>0,T||se(this,n,r,2,65535,0),this[r]=n>>>8,this[r+1]=n&255,r+2},u.prototype.writeUint32LE=u.prototype.writeUInt32LE=function(n,r,T){return n=+n,r=r>>>0,T||se(this,n,r,4,4294967295,0),this[r+3]=n>>>24,this[r+2]=n>>>16,this[r+1]=n>>>8,this[r]=n&255,r+4},u.prototype.writeUint32BE=u.prototype.writeUInt32BE=function(n,r,T){return n=+n,r=r>>>0,T||se(this,n,r,4,4294967295,0),this[r]=n>>>24,this[r+1]=n>>>16,this[r+2]=n>>>8,this[r+3]=n&255,r+4};function Nn(s,n,r,T,d){$e(n,T,d,s,r,7);let N=Number(n&BigInt(4294967295));s[r++]=N,N=N>>8,s[r++]=N,N=N>>8,s[r++]=N,N=N>>8,s[r++]=N;let m=Number(n>>BigInt(32)&BigInt(4294967295));return s[r++]=m,m=m>>8,s[r++]=m,m=m>>8,s[r++]=m,m=m>>8,s[r++]=m,r}function We(s,n,r,T,d){$e(n,T,d,s,r,7);let N=Number(n&BigInt(4294967295));s[r+7]=N,N=N>>8,s[r+6]=N,N=N>>8,s[r+5]=N,N=N>>8,s[r+4]=N;let m=Number(n>>BigInt(32)&BigInt(4294967295));return s[r+3]=m,m=m>>8,s[r+2]=m,m=m>>8,s[r+1]=m,m=m>>8,s[r]=m,r+8}u.prototype.writeBigUInt64LE=Ae(function(n,r=0){return Nn(this,n,r,BigInt(0),BigInt("0xffffffffffffffff"))}),u.prototype.writeBigUInt64BE=Ae(function(n,r=0){return We(this,n,r,BigInt(0),BigInt("0xffffffffffffffff"))}),u.prototype.writeIntLE=function(n,r,T,d){if(n=+n,r=r>>>0,!d){const $=Math.pow(2,8*T-1);se(this,n,r,T,$-1,-$)}let N=0,m=1,P=0;for(this[r]=n&255;++N<T&&(m*=256);)n<0&&P===0&&this[r+N-1]!==0&&(P=1),this[r+N]=(n/m>>0)-P&255;return r+T},u.prototype.writeIntBE=function(n,r,T,d){if(n=+n,r=r>>>0,!d){const $=Math.pow(2,8*T-1);se(this,n,r,T,$-1,-$)}let N=T-1,m=1,P=0;for(this[r+N]=n&255;--N>=0&&(m*=256);)n<0&&P===0&&this[r+N+1]!==0&&(P=1),this[r+N]=(n/m>>0)-P&255;return r+T},u.prototype.writeInt8=function(n,r,T){return n=+n,r=r>>>0,T||se(this,n,r,1,127,-128),n<0&&(n=255+n+1),this[r]=n&255,r+1},u.prototype.writeInt16LE=function(n,r,T){return n=+n,r=r>>>0,T||se(this,n,r,2,32767,-32768),this[r]=n&255,this[r+1]=n>>>8,r+2},u.prototype.writeInt16BE=function(n,r,T){return n=+n,r=r>>>0,T||se(this,n,r,2,32767,-32768),this[r]=n>>>8,this[r+1]=n&255,r+2},u.prototype.writeInt32LE=function(n,r,T){return n=+n,r=r>>>0,T||se(this,n,r,4,2147483647,-2147483648),this[r]=n&255,this[r+1]=n>>>8,this[r+2]=n>>>16,this[r+3]=n>>>24,r+4},u.prototype.writeInt32BE=function(n,r,T){return n=+n,r=r>>>0,T||se(this,n,r,4,2147483647,-2147483648),n<0&&(n=4294967295+n+1),this[r]=n>>>24,this[r+1]=n>>>16,this[r+2]=n>>>8,this[r+3]=n&255,r+4},u.prototype.writeBigInt64LE=Ae(function(n,r=0){return Nn(this,n,r,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))}),u.prototype.writeBigInt64BE=Ae(function(n,r=0){return We(this,n,r,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))});function re(s,n,r,T,d,N){if(r+T>s.length)throw new RangeError("Index out of range");if(r<0)throw new RangeError("Index out of range")}function Rn(s,n,r,T,d){return n=+n,r=r>>>0,d||re(s,n,r,4),_.write(s,n,r,T,23,4),r+4}u.prototype.writeFloatLE=function(n,r,T){return Rn(this,n,r,!0,T)},u.prototype.writeFloatBE=function(n,r,T){return Rn(this,n,r,!1,T)};function yn(s,n,r,T,d){return n=+n,r=r>>>0,d||re(s,n,r,8),_.write(s,n,r,T,52,8),r+8}u.prototype.writeDoubleLE=function(n,r,T){return yn(this,n,r,!0,T)},u.prototype.writeDoubleBE=function(n,r,T){return yn(this,n,r,!1,T)},u.prototype.copy=function(n,r,T,d){if(!u.isBuffer(n))throw new TypeError("argument should be a Buffer");if(T||(T=0),!d&&d!==0&&(d=this.length),r>=n.length&&(r=n.length),r||(r=0),d>0&&d<T&&(d=T),d===T||n.length===0||this.length===0)return 0;if(r<0)throw new RangeError("targetStart out of bounds");if(T<0||T>=this.length)throw new RangeError("Index out of range");if(d<0)throw new RangeError("sourceEnd out of bounds");d>this.length&&(d=this.length),n.length-r<d-T&&(d=n.length-r+T);const N=d-T;return this===n&&typeof Uint8Array.prototype.copyWithin=="function"?this.copyWithin(r,T,d):Uint8Array.prototype.set.call(n,this.subarray(T,d),r),N},u.prototype.fill=function(n,r,T,d){if(typeof n=="string"){if(typeof r=="string"?(d=r,r=0,T=this.length):typeof T=="string"&&(d=T,T=this.length),d!==void 0&&typeof d!="string")throw new TypeError("encoding must be a string");if(typeof d=="string"&&!u.isEncoding(d))throw new TypeError("Unknown encoding: "+d);if(n.length===1){const m=n.charCodeAt(0);(d==="utf8"&&m<128||d==="latin1")&&(n=m)}}else typeof n=="number"?n=n&255:typeof n=="boolean"&&(n=Number(n));if(r<0||this.length<r||this.length<T)throw new RangeError("Out of range index");if(T<=r)return this;r=r>>>0,T=T===void 0?this.length:T>>>0,n||(n=0);let N;if(typeof n=="number")for(N=r;N<T;++N)this[N]=n;else{const m=u.isBuffer(n)?n:u.from(n,d),P=m.length;if(P===0)throw new TypeError('The value "'+n+'" is invalid for argument "value"');for(N=0;N<T-r;++N)this[N+r]=m[N%P]}return this};const G={};function En(s,n,r){G[s]=class extends r{constructor(){super(),Object.defineProperty(this,"message",{value:n.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${s}]`,this.stack,delete this.name}get code(){return s}set code(d){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:d,writable:!0})}toString(){return`${this.name} [${s}]: ${this.message}`}}}En("ERR_BUFFER_OUT_OF_BOUNDS",function(s){return s?`${s} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError),En("ERR_INVALID_ARG_TYPE",function(s,n){return`The "${s}" argument must be of type number. Received type ${typeof n}`},TypeError),En("ERR_OUT_OF_RANGE",function(s,n,r){let T=`The value of "${s}" is out of range.`,d=r;return Number.isInteger(r)&&Math.abs(r)>2**32?d=Tn(String(r)):typeof r=="bigint"&&(d=String(r),(r>BigInt(2)**BigInt(32)||r<-(BigInt(2)**BigInt(32)))&&(d=Tn(d)),d+="n"),T+=` It must be ${n}. Received ${d}`,T},RangeError);function Tn(s){let n="",r=s.length;const T=s[0]==="-"?1:0;for(;r>=T+4;r-=3)n=`_${s.slice(r-3,r)}${n}`;return`${s.slice(0,r)}${n}`}function Yn(s,n,r){Me(n,"offset"),(s[n]===void 0||s[n+r]===void 0)&&Te(n,s.length-(r+1))}function $e(s,n,r,T,d,N){if(s>r||s<n){const m=typeof n=="bigint"?"n":"";let P;throw n===0||n===BigInt(0)?P=`>= 0${m} and < 2${m} ** ${(N+1)*8}${m}`:P=`>= -(2${m} ** ${(N+1)*8-1}${m}) and < 2 ** ${(N+1)*8-1}${m}`,new G.ERR_OUT_OF_RANGE("value",P,s)}Yn(T,d,N)}function Me(s,n){if(typeof s!="number")throw new G.ERR_INVALID_ARG_TYPE(n,"number",s)}function Te(s,n,r){throw Math.floor(s)!==s?(Me(s,r),new G.ERR_OUT_OF_RANGE("offset","an integer",s)):n<0?new G.ERR_BUFFER_OUT_OF_BOUNDS:new G.ERR_OUT_OF_RANGE("offset",`>= 0 and <= ${n}`,s)}const he=/[^+/0-9A-Za-z-_]/g;function qn(s){if(s=s.split("=")[0],s=s.trim().replace(he,""),s.length<2)return"";for(;s.length%4!==0;)s=s+"=";return s}function un(s,n){n=n||1/0;let r;const T=s.length;let d=null;const N=[];for(let m=0;m<T;++m){if(r=s.charCodeAt(m),r>55295&&r<57344){if(!d){if(r>56319){(n-=3)>-1&&N.push(239,191,189);continue}else if(m+1===T){(n-=3)>-1&&N.push(239,191,189);continue}d=r;continue}if(r<56320){(n-=3)>-1&&N.push(239,191,189),d=r;continue}r=(d-55296<<10|r-56320)+65536}else d&&(n-=3)>-1&&N.push(239,191,189);if(d=null,r<128){if((n-=1)<0)break;N.push(r)}else if(r<2048){if((n-=2)<0)break;N.push(r>>6|192,r&63|128)}else if(r<65536){if((n-=3)<0)break;N.push(r>>12|224,r>>6&63|128,r&63|128)}else if(r<1114112){if((n-=4)<0)break;N.push(r>>18|240,r>>12&63|128,r>>6&63|128,r&63|128)}else throw new Error("Invalid code point")}return N}function x(s){const n=[];for(let r=0;r<s.length;++r)n.push(s.charCodeAt(r)&255);return n}function mn(s,n){let r,T,d;const N=[];for(let m=0;m<s.length&&!((n-=2)<0);++m)r=s.charCodeAt(m),T=r>>8,d=r%256,N.push(d),N.push(T);return N}function Ze(s){return a.toByteArray(qn(s))}function ze(s,n,r,T){let d;for(d=0;d<T&&!(d+r>=n.length||d>=s.length);++d)n[d+r]=s[d];return d}function fe(s,n){return s instanceof n||s!=null&&s.constructor!=null&&s.constructor.name!=null&&s.constructor.name===n.name}function An(s){return s!==s}const St=function(){const s="0123456789abcdef",n=new Array(256);for(let r=0;r<16;++r){const T=r*16;for(let d=0;d<16;++d)n[T+d]=s[r]+s[d]}return n}();function Ae(s){return typeof BigInt>"u"?Nt:s}function Nt(){throw new Error("BigInt not supported")}})(W);var Qr={exports:{}};const Re=new Map,it=E=>String(E).replace(/\/+/g,"/"),Dr={readFileSync(E,a){const _=Re.get(it(E));if(_===void 0){const l=new Error(`ENOENT: ${E}`);throw l.code="ENOENT",l}const c=typeof _=="string"?W.Buffer.from(_,"utf8"):W.Buffer.from(_);return a?c.toString(a==="utf8"||a==="utf-8"?"utf8":a):c},writeFileSync(E,a){Re.set(it(E),typeof a=="string"?a:new Uint8Array(a)),globalThis.__DEMO_FILES_DIRTY=!0},existsSync(E){const a=it(E);if(Re.has(a))return!0;for(const _ of Re.keys())if(_.startsWith(a+"/"))return!0;return!1},mkdirSync(){},rmSync(E){Re.delete(it(E))},cpSync(){}},{readFileSync:ro,writeFileSync:io,existsSync:oo,mkdirSync:so,rmSync:ao,cpSync:Eo}=Dr,To=Object.freeze(Object.defineProperty({__proto__:null,cpSync:Eo,default:Dr,existsSync:oo,files:Re,mkdirSync:so,readFileSync:ro,rmSync:ao,writeFileSync:io},Symbol.toStringTag,{value:"Module"})),uo=br(To);/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */function _o(E){return E instanceof Uint8Array||ArrayBuffer.isView(E)&&E.constructor.name==="Uint8Array"}function yr(E){if(!Number.isSafeInteger(E)||E<0)throw new Error("positive integer expected, got "+E)}function dt(E,...a){if(!_o(E))throw new Error("Uint8Array expected");if(a.length>0&&!a.includes(E.length))throw new Error("Uint8Array expected of length "+a+", got length="+E.length)}function co(E){if(typeof E!="function"||typeof E.create!="function")throw new Error("Hash should be wrapped by utils.createHasher");yr(E.outputLen),yr(E.blockLen)}function Tt(E,a=!0){if(E.destroyed)throw new Error("Hash instance has been destroyed");if(a&&E.finished)throw new Error("Hash#digest() has already been called")}function lo(E,a){dt(E);const _=a.outputLen;if(E.length<_)throw new Error("digestInto() expects output buffer of length at least "+_)}function Ln(...E){for(let a=0;a<E.length;a++)E[a].fill(0)}function Pt(E){return new DataView(E.buffer,E.byteOffset,E.byteLength)}function ge(E,a){return E<<32-a|E>>>a}function Xt(E,a){return E<<a|E>>>32-a>>>0}function fo(E){if(typeof E!="string")throw new Error("string expected");return new Uint8Array(new TextEncoder().encode(E))}function Vt(E){return typeof E=="string"&&(E=fo(E)),dt(E),E}class Fr{}function kr(E){const a=c=>E().update(Vt(c)).digest(),_=E();return a.outputLen=_.outputLen,a.blockLen=_.blockLen,a.create=()=>E(),a}function Io(E,a,_,c){if(typeof E.setBigUint64=="function")return E.setBigUint64(a,_,c);const l=BigInt(32),p=BigInt(4294967295),h=Number(_>>l&p),u=Number(_&p),R=c?4:0,f=c?0:4;E.setUint32(a+R,h,c),E.setUint32(a+f,u,c)}function xr(E,a,_){return E&a^~E&_}function Br(E,a,_){return E&a^E&_^a&_}class vr extends Fr{constructor(a,_,c,l){super(),this.finished=!1,this.length=0,this.pos=0,this.destroyed=!1,this.blockLen=a,this.outputLen=_,this.padOffset=c,this.isLE=l,this.buffer=new Uint8Array(a),this.view=Pt(this.buffer)}update(a){Tt(this),a=Vt(a),dt(a);const{view:_,buffer:c,blockLen:l}=this,p=a.length;for(let h=0;h<p;){const u=Math.min(l-this.pos,p-h);if(u===l){const R=Pt(a);for(;l<=p-h;h+=l)this.process(R,h);continue}c.set(a.subarray(h,h+u),this.pos),this.pos+=u,h+=u,this.pos===l&&(this.process(_,0),this.pos=0)}return this.length+=a.length,this.roundClean(),this}digestInto(a){Tt(this),lo(a,this),this.finished=!0;const{buffer:_,view:c,blockLen:l,isLE:p}=this;let{pos:h}=this;_[h++]=128,Ln(this.buffer.subarray(h)),this.padOffset>l-h&&(this.process(c,0),h=0);for(let w=h;w<l;w++)_[w]=0;Io(c,l-8,BigInt(this.length*8),p),this.process(c,0);const u=Pt(a),R=this.outputLen;if(R%4)throw new Error("_sha2: outputLen should be aligned to 32bit");const f=R/4,O=this.get();if(f>O.length)throw new Error("_sha2: outputLen bigger than state");for(let w=0;w<f;w++)u.setUint32(4*w,O[w],p)}digest(){const{buffer:a,outputLen:_}=this;this.digestInto(a);const c=a.slice(0,_);return this.destroy(),c}_cloneInto(a){a||(a=new this.constructor),a.set(...this.get());const{blockLen:_,buffer:c,length:l,finished:p,destroyed:h,pos:u}=this;return a.destroyed=h,a.finished=p,a.length=l,a.pos=u,l%_&&a.buffer.set(c),a}clone(){return this._cloneInto()}}const He=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),Lo=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),Ve=new Uint32Array(64);class po extends vr{constructor(a=32){super(64,a,8,!1),this.A=He[0]|0,this.B=He[1]|0,this.C=He[2]|0,this.D=He[3]|0,this.E=He[4]|0,this.F=He[5]|0,this.G=He[6]|0,this.H=He[7]|0}get(){const{A:a,B:_,C:c,D:l,E:p,F:h,G:u,H:R}=this;return[a,_,c,l,p,h,u,R]}set(a,_,c,l,p,h,u,R){this.A=a|0,this.B=_|0,this.C=c|0,this.D=l|0,this.E=p|0,this.F=h|0,this.G=u|0,this.H=R|0}process(a,_){for(let w=0;w<16;w++,_+=4)Ve[w]=a.getUint32(_,!1);for(let w=16;w<64;w++){const B=Ve[w-15],g=Ve[w-2],v=ge(B,7)^ge(B,18)^B>>>3,M=ge(g,17)^ge(g,19)^g>>>10;Ve[w]=M+Ve[w-7]+v+Ve[w-16]|0}let{A:c,B:l,C:p,D:h,E:u,F:R,G:f,H:O}=this;for(let w=0;w<64;w++){const B=ge(u,6)^ge(u,11)^ge(u,25),g=O+B+xr(u,R,f)+Lo[w]+Ve[w]|0,M=(ge(c,2)^ge(c,13)^ge(c,22))+Br(c,l,p)|0;O=f,f=R,R=u,u=h+g|0,h=p,p=l,l=c,c=g+M|0}c=c+this.A|0,l=l+this.B|0,p=p+this.C|0,h=h+this.D|0,u=u+this.E|0,R=R+this.F|0,f=f+this.G|0,O=O+this.H|0,this.set(c,l,p,h,u,R,f,O)}roundClean(){Ln(Ve)}destroy(){this.set(0,0,0,0,0,0,0,0),Ln(this.buffer)}}const ho=kr(()=>new po),Pr=ho,kn=Uint32Array.from([1732584193,4023233417,2562383102,271733878,3285377520]),je=new Uint32Array(80);class So extends vr{constructor(){super(64,20,8,!1),this.A=kn[0]|0,this.B=kn[1]|0,this.C=kn[2]|0,this.D=kn[3]|0,this.E=kn[4]|0}get(){const{A:a,B:_,C:c,D:l,E:p}=this;return[a,_,c,l,p]}set(a,_,c,l,p){this.A=a|0,this.B=_|0,this.C=c|0,this.D=l|0,this.E=p|0}process(a,_){for(let R=0;R<16;R++,_+=4)je[R]=a.getUint32(_,!1);for(let R=16;R<80;R++)je[R]=Xt(je[R-3]^je[R-8]^je[R-14]^je[R-16],1);let{A:c,B:l,C:p,D:h,E:u}=this;for(let R=0;R<80;R++){let f,O;R<20?(f=xr(l,p,h),O=1518500249):R<40?(f=l^p^h,O=1859775393):R<60?(f=Br(l,p,h),O=2400959708):(f=l^p^h,O=3395469782);const w=Xt(c,5)+f+u+O+je[R]|0;u=h,h=p,p=Xt(l,30),l=c,c=w}c=c+this.A|0,l=l+this.B|0,p=p+this.C|0,h=h+this.D|0,u=u+this.E|0,this.set(c,l,p,h,u)}roundClean(){Ln(je)}destroy(){this.set(0,0,0,0,0),Ln(this.buffer)}}const No=kr(()=>new So),Ro=No;class Xr extends Fr{constructor(a,_){super(),this.finished=!1,this.destroyed=!1,co(a);const c=Vt(_);if(this.iHash=a.create(),typeof this.iHash.update!="function")throw new Error("Expected instance of class which extends utils.Hash");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;const l=this.blockLen,p=new Uint8Array(l);p.set(c.length>l?a.create().update(c).digest():c);for(let h=0;h<p.length;h++)p[h]^=54;this.iHash.update(p),this.oHash=a.create();for(let h=0;h<p.length;h++)p[h]^=106;this.oHash.update(p),Ln(p)}update(a){return Tt(this),this.iHash.update(a),this}digestInto(a){Tt(this),dt(a,this.outputLen),this.finished=!0,this.iHash.digestInto(a),this.oHash.update(a),this.oHash.digestInto(a),this.destroy()}digest(){const a=new Uint8Array(this.oHash.outputLen);return this.digestInto(a),a}_cloneInto(a){a||(a=Object.create(Object.getPrototypeOf(this),{}));const{oHash:_,iHash:c,finished:l,destroyed:p,blockLen:h,outputLen:u}=this;return a=a,a.finished=l,a.destroyed=p,a.blockLen=h,a.outputLen=u,a.oHash=_._cloneInto(a.oHash),a.iHash=c._cloneInto(a.iHash),a}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}}const Mr=(E,a,_)=>new Xr(E,a).update(_).digest();Mr.create=(E,a)=>new Xr(E,a);/*! noble-ciphers - MIT License (c) 2023 Paul Miller (paulmillr.com) */function Gr(E){return E instanceof Uint8Array||ArrayBuffer.isView(E)&&E.constructor.name==="Uint8Array"}function ce(E,...a){if(!Gr(E))throw new Error("Uint8Array expected");if(a.length>0&&!a.includes(E.length))throw new Error("Uint8Array expected of length "+a+", got length="+E.length)}function ut(E,a=!0){if(E.destroyed)throw new Error("Hash instance has been destroyed");if(a&&E.finished)throw new Error("Hash#digest() has already been called")}function Yr(E,a){ce(E);const _=a.outputLen;if(E.length<_)throw new Error("digestInto() expects output buffer of length at least "+_)}function yo(E){return new Uint8Array(E.buffer,E.byteOffset,E.byteLength)}function Be(E){return new Uint32Array(E.buffer,E.byteOffset,Math.floor(E.byteLength/4))}function ve(...E){for(let a=0;a<E.length;a++)E[a].fill(0)}function ft(E){return new DataView(E.buffer,E.byteOffset,E.byteLength)}const mo=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function Ao(E){if(typeof E!="string")throw new Error("string expected");return new Uint8Array(new TextEncoder().encode(E))}function vn(E){if(typeof E=="string")E=Ao(E);else if(Gr(E))E=Pn(E);else throw new Error("Uint8Array expected, got "+typeof E);return E}function wo(E,a){if(E.length!==a.length)return!1;let _=0;for(let c=0;c<E.length;c++)_|=E[c]^a[c];return _===0}const Oo=(E,a)=>{function _(c,...l){if(ce(c),!mo)throw new Error("Non little-endian hardware is not yet supported");if(E.nonceLength!==void 0){const O=l[0];if(!O)throw new Error("nonce / iv required");E.varSizeNonce?ce(O):ce(O,E.nonceLength)}const p=E.tagLength;p&&l[1]!==void 0&&ce(l[1]);const h=a(c,...l),u=(O,w)=>{if(w!==void 0){if(O!==2)throw new Error("cipher output not supported");ce(w)}};let R=!1;return{encrypt(O,w){if(R)throw new Error("cannot encrypt() twice with same key + nonce");return R=!0,ce(O),u(h.encrypt.length,w),h.encrypt(O,w)},decrypt(O,w){if(ce(O),p&&O.length<p)throw new Error("invalid ciphertext length: smaller than tagLength="+p);return u(h.decrypt.length,w),h.decrypt(O,w)}}}return Object.assign(_,E),_};function go(E,a,_=!0){if(a===void 0)return new Uint8Array(E);if(a.length!==E)throw new Error("invalid output length, expected "+E+", got: "+a.length);if(_&&!_t(a))throw new Error("invalid output, must be aligned");return a}function Gt(E,a,_,c){if(typeof E.setBigUint64=="function")return E.setBigUint64(a,_,c);const l=BigInt(32),p=BigInt(4294967295),h=Number(_>>l&p),u=Number(_&p),R=0,f=4;E.setUint32(a+R,h,c),E.setUint32(a+f,u,c)}function Co(E,a,_){const c=new Uint8Array(16),l=ft(c);return Gt(l,0,BigInt(a),_),Gt(l,8,BigInt(E),_),c}function _t(E){return E.byteOffset%4===0}function Pn(E){return Uint8Array.from(E)}const xe=16,jt=new Uint8Array(16),be=Be(jt),bo=225,Uo=(E,a,_,c)=>{const l=c&1;return{s3:_<<31|c>>>1,s2:a<<31|_>>>1,s1:E<<31|a>>>1,s0:E>>>1^bo<<24&-(l&1)}},Ne=E=>(E>>>0&255)<<24|(E>>>8&255)<<16|(E>>>16&255)<<8|E>>>24&255|0;function Qo(E){E.reverse();const a=E[15]&1;let _=0;for(let c=0;c<E.length;c++){const l=E[c];E[c]=l>>>1|_,_=(l&1)<<7}return E[0]^=-a&225,E}const Do=E=>E>64*1024?8:E>1024?4:2;class qr{constructor(a,_){this.blockLen=xe,this.outputLen=xe,this.s0=0,this.s1=0,this.s2=0,this.s3=0,this.finished=!1,a=vn(a),ce(a,16);const c=ft(a);let l=c.getUint32(0,!1),p=c.getUint32(4,!1),h=c.getUint32(8,!1),u=c.getUint32(12,!1);const R=[];for(let v=0;v<128;v++)R.push({s0:Ne(l),s1:Ne(p),s2:Ne(h),s3:Ne(u)}),{s0:l,s1:p,s2:h,s3:u}=Uo(l,p,h,u);const f=Do(_||1024);if(![1,2,4,8].includes(f))throw new Error("ghash: invalid window size, expected 2, 4 or 8");this.W=f;const w=128/f,B=this.windowSize=2**f,g=[];for(let v=0;v<w;v++)for(let M=0;M<B;M++){let ne=0,te=0,H=0,le=0;for(let ie=0;ie<f;ie++){if(!(M>>>f-ie-1&1))continue;const{s0:me,s1:de,s2:Qe,s3:Pe}=R[f*v+ie];ne^=me,te^=de,H^=Qe,le^=Pe}g.push({s0:ne,s1:te,s2:H,s3:le})}this.t=g}_updateBlock(a,_,c,l){a^=this.s0,_^=this.s1,c^=this.s2,l^=this.s3;const{W:p,t:h,windowSize:u}=this;let R=0,f=0,O=0,w=0;const B=(1<<p)-1;let g=0;for(const v of[a,_,c,l])for(let M=0;M<4;M++){const ne=v>>>8*M&255;for(let te=8/p-1;te>=0;te--){const H=ne>>>p*te&B,{s0:le,s1:ie,s2:oe,s3:me}=h[g*u+H];R^=le,f^=ie,O^=oe,w^=me,g+=1}}this.s0=R,this.s1=f,this.s2=O,this.s3=w}update(a){ut(this),a=vn(a),ce(a);const _=Be(a),c=Math.floor(a.length/xe),l=a.length%xe;for(let p=0;p<c;p++)this._updateBlock(_[p*4+0],_[p*4+1],_[p*4+2],_[p*4+3]);return l&&(jt.set(a.subarray(c*xe)),this._updateBlock(be[0],be[1],be[2],be[3]),ve(be)),this}destroy(){const{t:a}=this;for(const _ of a)_.s0=0,_.s1=0,_.s2=0,_.s3=0}digestInto(a){ut(this),Yr(a,this),this.finished=!0;const{s0:_,s1:c,s2:l,s3:p}=this,h=Be(a);return h[0]=_,h[1]=c,h[2]=l,h[3]=p,a}digest(){const a=new Uint8Array(xe);return this.digestInto(a),this.destroy(),a}}class Fo extends qr{constructor(a,_){a=vn(a),ce(a);const c=Qo(Pn(a));super(c,_),ve(c)}update(a){a=vn(a),ut(this);const _=Be(a),c=a.length%xe,l=Math.floor(a.length/xe);for(let p=0;p<l;p++)this._updateBlock(Ne(_[p*4+3]),Ne(_[p*4+2]),Ne(_[p*4+1]),Ne(_[p*4+0]));return c&&(jt.set(a.subarray(l*xe)),this._updateBlock(Ne(be[3]),Ne(be[2]),Ne(be[1]),Ne(be[0])),ve(be)),this}digestInto(a){ut(this),Yr(a,this),this.finished=!0;const{s0:_,s1:c,s2:l,s3:p}=this,h=Be(a);return h[0]=_,h[1]=c,h[2]=l,h[3]=p,a.reverse()}}function Kr(E){const a=(c,l)=>E(l,c.length).update(vn(c)).digest(),_=E(new Uint8Array(16),0);return a.outputLen=_.outputLen,a.blockLen=_.blockLen,a.create=(c,l)=>E(c,l),a}const mr=Kr((E,a)=>new qr(E,a));Kr((E,a)=>new Fo(E,a));const Yt=16,ko=4,ot=new Uint8Array(Yt),xo=283;function Wt(E){return E<<1^xo&-(E>>7)}function Ar(E,a){let _=0;for(;a>0;a>>=1)_^=E&-(a&1),E=Wt(E);return _}const Bo=(()=>{const E=new Uint8Array(256);for(let _=0,c=1;_<256;_++,c^=Wt(c))E[_]=c;const a=new Uint8Array(256);a[0]=99;for(let _=0;_<255;_++){let c=E[255-_];c|=c<<8,a[E[_]]=(c^c>>4^c>>5^c>>6^c>>7^99)&255}return ve(E),a})(),vo=E=>E<<24|E>>>8,Mt=E=>E<<8|E>>>24;function Po(E,a){if(E.length!==256)throw new Error("Wrong sbox length");const _=new Uint32Array(256).map((f,O)=>a(E[O])),c=_.map(Mt),l=c.map(Mt),p=l.map(Mt),h=new Uint32Array(256*256),u=new Uint32Array(256*256),R=new Uint16Array(256*256);for(let f=0;f<256;f++)for(let O=0;O<256;O++){const w=f*256+O;h[w]=_[f]^c[O],u[w]=l[f]^p[O],R[w]=E[f]<<8|E[O]}return{sbox:E,sbox2:R,T0:_,T1:c,T2:l,T3:p,T01:h,T23:u}}const Hr=Po(Bo,E=>Ar(E,3)<<24|E<<16|E<<8|Ar(E,2)),Xo=(()=>{const E=new Uint8Array(16);for(let a=0,_=1;a<16;a++,_=Wt(_))E[a]=_;return E})();function Mo(E){ce(E);const a=E.length;if(![16,24,32].includes(a))throw new Error("aes: invalid key size, should be 16, 24 or 32, got "+a);const{sbox2:_}=Hr,c=[];_t(E)||c.push(E=Pn(E));const l=Be(E),p=l.length,h=R=>xn(_,R,R,R,R),u=new Uint32Array(a+28);u.set(l);for(let R=p;R<u.length;R++){let f=u[R-1];R%p===0?f=h(vo(f))^Xo[R/p-1]:p>6&&R%p===4&&(f=h(f)),u[R]=u[R-p]^f}return ve(...c),u}function st(E,a,_,c,l,p){return E[_<<8&65280|c>>>8&255]^a[l>>>8&65280|p>>>24&255]}function xn(E,a,_,c,l){return E[a&255|_&65280]|E[c>>>16&255|l>>>16&65280]<<16}function wr(E,a,_,c,l){const{sbox2:p,T01:h,T23:u}=Hr;let R=0;a^=E[R++],_^=E[R++],c^=E[R++],l^=E[R++];const f=E.length/4-2;for(let v=0;v<f;v++){const M=E[R++]^st(h,u,a,_,c,l),ne=E[R++]^st(h,u,_,c,l,a),te=E[R++]^st(h,u,c,l,a,_),H=E[R++]^st(h,u,l,a,_,c);a=M,_=ne,c=te,l=H}const O=E[R++]^xn(p,a,_,c,l),w=E[R++]^xn(p,_,c,l,a),B=E[R++]^xn(p,c,l,a,_),g=E[R++]^xn(p,l,a,_,c);return{s0:O,s1:w,s2:B,s3:g}}function at(E,a,_,c,l){ce(_,Yt),ce(c),l=go(c.length,l);const p=_,h=Be(p),u=ft(p),R=Be(c),f=Be(l),O=a?0:12,w=c.length;let B=u.getUint32(O,a),{s0:g,s1:v,s2:M,s3:ne}=wr(E,h[0],h[1],h[2],h[3]);for(let H=0;H+4<=R.length;H+=4)f[H+0]=R[H+0]^g,f[H+1]=R[H+1]^v,f[H+2]=R[H+2]^M,f[H+3]=R[H+3]^ne,B=B+1>>>0,u.setUint32(O,B,a),{s0:g,s1:v,s2:M,s3:ne}=wr(E,h[0],h[1],h[2],h[3]);const te=Yt*Math.floor(R.length/ko);if(te<w){const H=new Uint32Array([g,v,M,ne]),le=yo(H);for(let ie=te,oe=0;ie<w;ie++,oe++)l[ie]=c[ie]^le[oe];ve(H)}return l}function Go(E,a,_,c,l){const p=l?l.length:0,h=E.create(_,c.length+p);l&&h.update(l);const u=Co(8*c.length,8*p,a);h.update(c),h.update(u);const R=h.digest();return ve(u),R}const Vr=Oo({blockSize:16,nonceLength:12,tagLength:16,varSizeNonce:!0},function(a,_,c){if(_.length<8)throw new Error("aes/gcm: invalid nonce length");const l=16;function p(u,R,f){const O=Go(mr,!1,u,f,c);for(let w=0;w<R.length;w++)O[w]^=R[w];return O}function h(){const u=Mo(a),R=ot.slice(),f=ot.slice();if(at(u,!1,f,f,R),_.length===12)f.set(_);else{const w=ot.slice(),B=ft(w);Gt(B,8,BigInt(_.length*8),!1);const g=mr.create(R).update(_).update(w);g.digestInto(f),g.destroy()}const O=at(u,!1,f,ot);return{xk:u,authKey:R,counter:f,tagMask:O}}return{encrypt(u){const{xk:R,authKey:f,counter:O,tagMask:w}=h(),B=new Uint8Array(u.length+l),g=[R,f,O,w];_t(u)||g.push(u=Pn(u)),at(R,!1,O,u,B.subarray(0,u.length));const v=p(f,w,B.subarray(0,B.length-l));return g.push(v),B.set(v,u.length),ve(...g),B},decrypt(u){const{xk:R,authKey:f,counter:O,tagMask:w}=h(),B=[R,f,w,O];_t(u)||B.push(u=Pn(u));const g=u.subarray(0,-l),v=u.subarray(-l),M=p(f,w,g);if(B.push(M),!wo(M,v))throw new Error("aes/gcm: invalid ghash tag");const ne=at(R,!1,O,g);return ve(...B),ne}}}),Ue=E=>typeof E=="string"?new TextEncoder().encode(E):new Uint8Array(E),jr=(E,a)=>a?W.Buffer.from(E).toString(a):W.Buffer.from(E);function Wr(E){const a=new Uint8Array(E);return crypto.getRandomValues(a),W.Buffer.from(a)}function $r(E){if(E!=="sha256")throw new Error(`hash ${E} not supported in demo`);const a=[];return{update(_){return a.push(Ue(_)),this},digest(_){return jr(Pr(W.Buffer.concat(a.map(c=>W.Buffer.from(c)))),_)}}}function Zr(E,a){const _=E==="sha1"?Ro:Pr,c=[];return{update(l){return c.push(Ue(l)),this},digest(l){return jr(Mr(_,Ue(a),W.Buffer.concat(c.map(p=>W.Buffer.from(p)))),l)}}}function zr(E,a,_){if(E!=="aes-256-gcm")throw new Error("cipher not supported in demo");const c=[];let l;return{update(p){return c.push(Ue(p)),W.Buffer.alloc(0)},final(){const p=Vr(Ue(a),Ue(_)).encrypt(W.Buffer.concat(c.map(h=>W.Buffer.from(h))));return l=p.slice(p.length-16),W.Buffer.from(p.slice(0,p.length-16))},getAuthTag(){return W.Buffer.from(l)}}}function Jr(E,a,_){if(E!=="aes-256-gcm")throw new Error("cipher not supported in demo");const c=[];let l;return{setAuthTag(p){l=Ue(p)},update(p){return c.push(Ue(p)),W.Buffer.alloc(0)},final(){const p=W.Buffer.concat(c.map(h=>W.Buffer.from(h)));return W.Buffer.from(Vr(Ue(a),Ue(_)).decrypt(W.Buffer.concat([p,W.Buffer.from(l)])))}}}function ei(E,a){if(E.length!==a.length)return!1;let _=0;for(let c=0;c<E.length;c++)_|=E[c]^a[c];return _===0}const Yo={randomBytes:Wr,createHash:$r,createHmac:Zr,createCipheriv:zr,createDecipheriv:Jr,timingSafeEqual:ei},qo=Object.freeze(Object.defineProperty({__proto__:null,createCipheriv:zr,createDecipheriv:Jr,createHash:$r,createHmac:Zr,default:Yo,randomBytes:Wr,timingSafeEqual:ei},Symbol.toStringTag,{value:"Module"})),Ko=br(qo);(function(E,a){var _=void 0,c=function(l){return _||(_=new Promise(function(p,h){var u=typeof l<"u"?l:{},R=u.onAbort;u.onAbort=function(e){h(new Error(e)),R&&R(e)},u.postRun=u.postRun||[],u.postRun.push(function(){p(u)}),E=void 0;var f;f||=typeof u<"u"?u:{};var O=!!globalThis.window,w=!!globalThis.WorkerGlobalScope,B=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer",g={SQLITE_ABORT:4,SQLITE_ABORT_ROLLBACK:516,SQLITE_ACCESS_EXISTS:0,SQLITE_ACCESS_READ:2,SQLITE_ACCESS_READWRITE:1,SQLITE_ALTER_TABLE:26,SQLITE_ANALYZE:28,SQLITE_ANY:5,SQLITE_ATTACH:24,SQLITE_AUTH:23,SQLITE_AUTH_USER:279,SQLITE_BLOB:4,SQLITE_BUSY:5,SQLITE_BUSY_RECOVERY:261,SQLITE_BUSY_SNAPSHOT:517,SQLITE_BUSY_TIMEOUT:773,SQLITE_CANTOPEN:14,SQLITE_CANTOPEN_CONVPATH:1038,SQLITE_CANTOPEN_DIRTYWAL:1294,SQLITE_CANTOPEN_FULLPATH:782,SQLITE_CANTOPEN_ISDIR:526,SQLITE_CANTOPEN_NOTEMPDIR:270,SQLITE_CANTOPEN_SYMLINK:1550,SQLITE_CARRAY_BLOB:4,SQLITE_CARRAY_DOUBLE:2,SQLITE_CARRAY_INT32:0,SQLITE_CARRAY_INT64:1,SQLITE_CARRAY_TEXT:3,SQLITE_CHECKPOINT_FULL:1,SQLITE_CHECKPOINT_NOOP:-1,SQLITE_CHECKPOINT_PASSIVE:0,SQLITE_CHECKPOINT_RESTART:2,SQLITE_CHECKPOINT_TRUNCATE:3,SQLITE_CONFIG_COVERING_INDEX_SCAN:20,SQLITE_CONFIG_GETMALLOC:5,SQLITE_CONFIG_GETMUTEX:11,SQLITE_CONFIG_GETPCACHE:15,SQLITE_CONFIG_GETPCACHE2:19,SQLITE_CONFIG_HEAP:8,SQLITE_CONFIG_LOG:16,SQLITE_CONFIG_LOOKASIDE:13,SQLITE_CONFIG_MALLOC:4,SQLITE_CONFIG_MEMDB_MAXSIZE:29,SQLITE_CONFIG_MEMSTATUS:9,SQLITE_CONFIG_MMAP_SIZE:22,SQLITE_CONFIG_MULTITHREAD:2,SQLITE_CONFIG_MUTEX:10,SQLITE_CONFIG_PAGECACHE:7,SQLITE_CONFIG_PCACHE:14,SQLITE_CONFIG_PCACHE2:18,SQLITE_CONFIG_PCACHE_HDRSZ:24,SQLITE_CONFIG_PMASZ:25,SQLITE_CONFIG_ROWID_IN_VIEW:30,SQLITE_CONFIG_SCRATCH:6,SQLITE_CONFIG_SERIALIZED:3,SQLITE_CONFIG_SINGLETHREAD:1,SQLITE_CONFIG_SMALL_MALLOC:27,SQLITE_CONFIG_SORTERREF_SIZE:28,SQLITE_CONFIG_SQLLOG:21,SQLITE_CONFIG_STMTJRNL_SPILL:26,SQLITE_CONFIG_URI:17,SQLITE_CONFIG_WIN32_HEAPSIZE:23,SQLITE_CONSTRAINT:19,SQLITE_CONSTRAINT_CHECK:275,SQLITE_CONSTRAINT_COMMITHOOK:531,SQLITE_CONSTRAINT_DATATYPE:3091,SQLITE_CONSTRAINT_FOREIGNKEY:787,SQLITE_CONSTRAINT_FUNCTION:1043,SQLITE_CONSTRAINT_NOTNULL:1299,SQLITE_CONSTRAINT_PINNED:2835,SQLITE_CONSTRAINT_PRIMARYKEY:1555,SQLITE_CONSTRAINT_ROWID:2579,SQLITE_CONSTRAINT_TRIGGER:1811,SQLITE_CONSTRAINT_UNIQUE:2067,SQLITE_CONSTRAINT_VTAB:2323,SQLITE_COPY:0,SQLITE_CORRUPT:11,SQLITE_CORRUPT_INDEX:779,SQLITE_CORRUPT_SEQUENCE:523,SQLITE_CORRUPT_VTAB:267,SQLITE_CREATE_INDEX:1,SQLITE_CREATE_TABLE:2,SQLITE_CREATE_TEMP_INDEX:3,SQLITE_CREATE_TEMP_TABLE:4,SQLITE_CREATE_TEMP_TRIGGER:5,SQLITE_CREATE_TEMP_VIEW:6,SQLITE_CREATE_TRIGGER:7,SQLITE_CREATE_VIEW:8,SQLITE_CREATE_VTABLE:29,SQLITE_DBCONFIG_DEFENSIVE:1010,SQLITE_DBCONFIG_DQS_DDL:1014,SQLITE_DBCONFIG_DQS_DML:1013,SQLITE_DBCONFIG_ENABLE_ATTACH_CREATE:1020,SQLITE_DBCONFIG_ENABLE_ATTACH_WRITE:1021,SQLITE_DBCONFIG_ENABLE_COMMENTS:1022,SQLITE_DBCONFIG_ENABLE_FKEY:1002,SQLITE_DBCONFIG_ENABLE_FTS3_TOKENIZER:1004,SQLITE_DBCONFIG_ENABLE_LOAD_EXTENSION:1005,SQLITE_DBCONFIG_ENABLE_QPSG:1007,SQLITE_DBCONFIG_ENABLE_TRIGGER:1003,SQLITE_DBCONFIG_ENABLE_VIEW:1015,SQLITE_DBCONFIG_FP_DIGITS:1023,SQLITE_DBCONFIG_LEGACY_ALTER_TABLE:1012,SQLITE_DBCONFIG_LEGACY_FILE_FORMAT:1016,SQLITE_DBCONFIG_LOOKASIDE:1001,SQLITE_DBCONFIG_MAINDBNAME:1e3,SQLITE_DBCONFIG_MAX:1023,SQLITE_DBCONFIG_NO_CKPT_ON_CLOSE:1006,SQLITE_DBCONFIG_RESET_DATABASE:1009,SQLITE_DBCONFIG_REVERSE_SCANORDER:1019,SQLITE_DBCONFIG_STMT_SCANSTATUS:1018,SQLITE_DBCONFIG_TRIGGER_EQP:1008,SQLITE_DBCONFIG_TRUSTED_SCHEMA:1017,SQLITE_DBCONFIG_WRITABLE_SCHEMA:1011,SQLITE_DBSTATUS_CACHE_HIT:7,SQLITE_DBSTATUS_CACHE_MISS:8,SQLITE_DBSTATUS_CACHE_SPILL:12,SQLITE_DBSTATUS_CACHE_USED:1,SQLITE_DBSTATUS_CACHE_USED_SHARED:11,SQLITE_DBSTATUS_CACHE_WRITE:9,SQLITE_DBSTATUS_DEFERRED_FKS:10,SQLITE_DBSTATUS_LOOKASIDE_HIT:4,SQLITE_DBSTATUS_LOOKASIDE_MISS_FULL:6,SQLITE_DBSTATUS_LOOKASIDE_MISS_SIZE:5,SQLITE_DBSTATUS_LOOKASIDE_USED:0,SQLITE_DBSTATUS_MAX:13,SQLITE_DBSTATUS_SCHEMA_USED:2,SQLITE_DBSTATUS_STMT_USED:3,SQLITE_DBSTATUS_TEMPBUF_SPILL:13,SQLITE_DELETE:9,SQLITE_DENY:1,SQLITE_DESERIALIZE_FREEONCLOSE:1,SQLITE_DESERIALIZE_READONLY:4,SQLITE_DESERIALIZE_RESIZEABLE:2,SQLITE_DETACH:25,SQLITE_DETERMINISTIC:2048,SQLITE_DIRECTONLY:524288,SQLITE_DONE:101,SQLITE_DROP_INDEX:10,SQLITE_DROP_TABLE:11,SQLITE_DROP_TEMP_INDEX:12,SQLITE_DROP_TEMP_TABLE:13,SQLITE_DROP_TEMP_TRIGGER:14,SQLITE_DROP_TEMP_VIEW:15,SQLITE_DROP_TRIGGER:16,SQLITE_DROP_VIEW:17,SQLITE_DROP_VTABLE:30,SQLITE_EMPTY:16,SQLITE_ERROR:1,SQLITE_ERROR_KEY:1281,SQLITE_ERROR_MISSING_COLLSEQ:257,SQLITE_ERROR_RESERVESIZE:1025,SQLITE_ERROR_RETRY:513,SQLITE_ERROR_SNAPSHOT:769,SQLITE_ERROR_UNABLE:1537,SQLITE_FAIL:3,SQLITE_FCNTL_BEGIN_ATOMIC_WRITE:31,SQLITE_FCNTL_BLOCK_ON_CONNECT:44,SQLITE_FCNTL_BUSYHANDLER:15,SQLITE_FCNTL_CHUNK_SIZE:6,SQLITE_FCNTL_CKPT_DONE:37,SQLITE_FCNTL_CKPT_START:39,SQLITE_FCNTL_CKSM_FILE:41,SQLITE_FCNTL_COMMIT_ATOMIC_WRITE:32,SQLITE_FCNTL_COMMIT_PHASETWO:22,SQLITE_FCNTL_DATA_VERSION:35,SQLITE_FCNTL_EXTERNAL_READER:40,SQLITE_FCNTL_FILESTAT:45,SQLITE_FCNTL_FILE_POINTER:7,SQLITE_FCNTL_GET_LOCKPROXYFILE:2,SQLITE_FCNTL_HAS_MOVED:20,SQLITE_FCNTL_JOURNAL_POINTER:28,SQLITE_FCNTL_LAST_ERRNO:4,SQLITE_FCNTL_LOCKSTATE:1,SQLITE_FCNTL_LOCK_TIMEOUT:34,SQLITE_FCNTL_MMAP_SIZE:18,SQLITE_FCNTL_NULL_IO:43,SQLITE_FCNTL_OVERWRITE:11,SQLITE_FCNTL_PDB:30,SQLITE_FCNTL_PERSIST_WAL:10,SQLITE_FCNTL_POWERSAFE_OVERWRITE:13,SQLITE_FCNTL_PRAGMA:14,SQLITE_FCNTL_RBU:26,SQLITE_FCNTL_RESERVE_BYTES:38,SQLITE_FCNTL_RESET_CACHE:42,SQLITE_FCNTL_ROLLBACK_ATOMIC_WRITE:33,SQLITE_FCNTL_SET_LOCKPROXYFILE:3,SQLITE_FCNTL_SIZE_HINT:5,SQLITE_FCNTL_SIZE_LIMIT:36,SQLITE_FCNTL_SYNC:21,SQLITE_FCNTL_SYNC_OMITTED:8,SQLITE_FCNTL_TEMPFILENAME:16,SQLITE_FCNTL_TRACE:19,SQLITE_FCNTL_VFSNAME:12,SQLITE_FCNTL_VFS_POINTER:27,SQLITE_FCNTL_WAL_BLOCK:24,SQLITE_FCNTL_WIN32_AV_RETRY:9,SQLITE_FCNTL_WIN32_GET_HANDLE:29,SQLITE_FCNTL_WIN32_SET_HANDLE:23,SQLITE_FCNTL_ZIPVFS:25,SQLITE_FINISH:2,SQLITE_FLOAT:2,SQLITE_FORMAT:24,SQLITE_FULL:13,SQLITE_FUNCTION:31,SQLITE_GET_LOCKPROXYFILE:2,SQLITE_IGNORE:2,SQLITE_INDEX_CONSTRAINT_EQ:2,SQLITE_INDEX_CONSTRAINT_FUNCTION:150,SQLITE_INDEX_CONSTRAINT_GE:32,SQLITE_INDEX_CONSTRAINT_GLOB:66,SQLITE_INDEX_CONSTRAINT_GT:4,SQLITE_INDEX_CONSTRAINT_IS:72,SQLITE_INDEX_CONSTRAINT_ISNOT:69,SQLITE_INDEX_CONSTRAINT_ISNOTNULL:70,SQLITE_INDEX_CONSTRAINT_ISNULL:71,SQLITE_INDEX_CONSTRAINT_LE:8,SQLITE_INDEX_CONSTRAINT_LIKE:65,SQLITE_INDEX_CONSTRAINT_LIMIT:73,SQLITE_INDEX_CONSTRAINT_LT:16,SQLITE_INDEX_CONSTRAINT_MATCH:64,SQLITE_INDEX_CONSTRAINT_NE:68,SQLITE_INDEX_CONSTRAINT_OFFSET:74,SQLITE_INDEX_CONSTRAINT_REGEXP:67,SQLITE_INDEX_SCAN_HEX:2,SQLITE_INDEX_SCAN_UNIQUE:1,SQLITE_INNOCUOUS:2097152,SQLITE_INSERT:18,SQLITE_INTEGER:1,SQLITE_INTERNAL:2,SQLITE_INTERRUPT:9,SQLITE_IOCAP_ATOMIC:1,SQLITE_IOCAP_ATOMIC16K:64,SQLITE_IOCAP_ATOMIC1K:4,SQLITE_IOCAP_ATOMIC2K:8,SQLITE_IOCAP_ATOMIC32K:128,SQLITE_IOCAP_ATOMIC4K:16,SQLITE_IOCAP_ATOMIC512:2,SQLITE_IOCAP_ATOMIC64K:256,SQLITE_IOCAP_ATOMIC8K:32,SQLITE_IOCAP_BATCH_ATOMIC:16384,SQLITE_IOCAP_IMMUTABLE:8192,SQLITE_IOCAP_POWERSAFE_OVERWRITE:4096,SQLITE_IOCAP_SAFE_APPEND:512,SQLITE_IOCAP_SEQUENTIAL:1024,SQLITE_IOCAP_SUBPAGE_READ:32768,SQLITE_IOCAP_UNDELETABLE_WHEN_OPEN:2048,SQLITE_IOERR:10,SQLITE_IOERR_ACCESS:3338,SQLITE_IOERR_AUTH:7178,SQLITE_IOERR_BADKEY:8970,SQLITE_IOERR_BEGIN_ATOMIC:7434,SQLITE_IOERR_BLOCKED:2826,SQLITE_IOERR_CHECKRESERVEDLOCK:3594,SQLITE_IOERR_CLOSE:4106,SQLITE_IOERR_CODEC:9226,SQLITE_IOERR_COMMIT_ATOMIC:7690,SQLITE_IOERR_CONVPATH:6666,SQLITE_IOERR_CORRUPTFS:8458,SQLITE_IOERR_DATA:8202,SQLITE_IOERR_DELETE:2570,SQLITE_IOERR_DELETE_NOENT:5898,SQLITE_IOERR_DIR_CLOSE:4362,SQLITE_IOERR_DIR_FSYNC:1290,SQLITE_IOERR_FSTAT:1802,SQLITE_IOERR_FSYNC:1034,SQLITE_IOERR_GETTEMPPATH:6410,SQLITE_IOERR_IN_PAGE:8714,SQLITE_IOERR_LOCK:3850,SQLITE_IOERR_MMAP:6154,SQLITE_IOERR_NOMEM:3082,SQLITE_IOERR_RDLOCK:2314,SQLITE_IOERR_READ:266,SQLITE_IOERR_ROLLBACK_ATOMIC:7946,SQLITE_IOERR_SEEK:5642,SQLITE_IOERR_SHMLOCK:5130,SQLITE_IOERR_SHMMAP:5386,SQLITE_IOERR_SHMOPEN:4618,SQLITE_IOERR_SHMSIZE:4874,SQLITE_IOERR_SHORT_READ:522,SQLITE_IOERR_TRUNCATE:1546,SQLITE_IOERR_UNLOCK:2058,SQLITE_IOERR_VNODE:6922,SQLITE_IOERR_WRITE:778,SQLITE_LAST_ERRNO:4,SQLITE_LIMIT_ATTACHED:7,SQLITE_LIMIT_COLUMN:2,SQLITE_LIMIT_COMPOUND_SELECT:4,SQLITE_LIMIT_EXPR_DEPTH:3,SQLITE_LIMIT_FUNCTION_ARG:6,SQLITE_LIMIT_LENGTH:0,SQLITE_LIMIT_LIKE_PATTERN_LENGTH:8,SQLITE_LIMIT_PARSER_DEPTH:12,SQLITE_LIMIT_SCHEMA:13,SQLITE_LIMIT_SQL_LENGTH:1,SQLITE_LIMIT_TRIGGER_DEPTH:10,SQLITE_LIMIT_TRIGGER_STEPS:14,SQLITE_LIMIT_VARIABLE_NUMBER:9,SQLITE_LIMIT_VDBE_OP:5,SQLITE_LIMIT_WORKER_THREADS:11,SQLITE_LOCKED:6,SQLITE_LOCKED_SHAREDCACHE:262,SQLITE_LOCKED_VTAB:518,SQLITE_LOCK_EXCLUSIVE:4,SQLITE_LOCK_NONE:0,SQLITE_LOCK_PENDING:3,SQLITE_LOCK_RESERVED:2,SQLITE_LOCK_SHARED:1,SQLITE_MISMATCH:20,SQLITE_MISUSE:21,SQLITE_MUTEX_FAST:0,SQLITE_MUTEX_RECURSIVE:1,SQLITE_MUTEX_STATIC_APP1:8,SQLITE_MUTEX_STATIC_APP2:9,SQLITE_MUTEX_STATIC_APP3:10,SQLITE_MUTEX_STATIC_LRU:6,SQLITE_MUTEX_STATIC_LRU2:7,SQLITE_MUTEX_STATIC_MAIN:2,SQLITE_MUTEX_STATIC_MASTER:2,SQLITE_MUTEX_STATIC_MEM:3,SQLITE_MUTEX_STATIC_MEM2:4,SQLITE_MUTEX_STATIC_OPEN:4,SQLITE_MUTEX_STATIC_PMEM:7,SQLITE_MUTEX_STATIC_PRNG:5,SQLITE_MUTEX_STATIC_VFS1:11,SQLITE_MUTEX_STATIC_VFS2:12,SQLITE_MUTEX_STATIC_VFS3:13,SQLITE_NOLFS:22,SQLITE_NOMEM:7,SQLITE_NOTADB:26,SQLITE_NOTFOUND:12,SQLITE_NOTICE:27,SQLITE_NOTICE_RBU:795,SQLITE_NOTICE_RECOVER_ROLLBACK:539,SQLITE_NOTICE_RECOVER_WAL:283,SQLITE_NULL:5,SQLITE_OK:0,SQLITE_OK_LOAD_PERMANENTLY:256,SQLITE_OK_SYMLINK:512,SQLITE_OPEN_AUTOPROXY:32,SQLITE_OPEN_CREATE:4,SQLITE_OPEN_DELETEONCLOSE:8,SQLITE_OPEN_EXCLUSIVE:16,SQLITE_OPEN_EXRESCODE:33554432,SQLITE_OPEN_FULLMUTEX:65536,SQLITE_OPEN_MAIN_DB:256,SQLITE_OPEN_MAIN_JOURNAL:2048,SQLITE_OPEN_MASTER_JOURNAL:16384,SQLITE_OPEN_MEMORY:128,SQLITE_OPEN_NOFOLLOW:16777216,SQLITE_OPEN_NOMUTEX:32768,SQLITE_OPEN_PRIVATECACHE:262144,SQLITE_OPEN_READONLY:1,SQLITE_OPEN_READWRITE:2,SQLITE_OPEN_SHAREDCACHE:131072,SQLITE_OPEN_SUBJOURNAL:8192,SQLITE_OPEN_SUPER_JOURNAL:16384,SQLITE_OPEN_TEMP_DB:512,SQLITE_OPEN_TEMP_JOURNAL:4096,SQLITE_OPEN_TRANSIENT_DB:1024,SQLITE_OPEN_URI:64,SQLITE_OPEN_WAL:524288,SQLITE_PERM:3,SQLITE_PRAGMA:19,SQLITE_PREPARE_DONT_LOG:16,SQLITE_PREPARE_FROM_DDL:32,SQLITE_PREPARE_NORMALIZE:2,SQLITE_PREPARE_NO_VTAB:4,SQLITE_PREPARE_PERSISTENT:1,SQLITE_PROTOCOL:15,SQLITE_RANGE:25,SQLITE_READ:20,SQLITE_READONLY:8,SQLITE_READONLY_CANTINIT:1288,SQLITE_READONLY_CANTLOCK:520,SQLITE_READONLY_DBMOVED:1032,SQLITE_READONLY_DIRECTORY:1544,SQLITE_READONLY_RECOVERY:264,SQLITE_READONLY_ROLLBACK:776,SQLITE_RECURSIVE:33,SQLITE_REINDEX:27,SQLITE_REPLACE:5,SQLITE_RESULT_SUBTYPE:16777216,SQLITE_ROLLBACK:1,SQLITE_ROW:100,SQLITE_SAVEPOINT:32,SQLITE_SCANSTAT_COMPLEX:1,SQLITE_SCANSTAT_EST:2,SQLITE_SCANSTAT_EXPLAIN:4,SQLITE_SCANSTAT_NAME:3,SQLITE_SCANSTAT_NCYCLE:7,SQLITE_SCANSTAT_NLOOP:0,SQLITE_SCANSTAT_NVISIT:1,SQLITE_SCANSTAT_PARENTID:6,SQLITE_SCANSTAT_SELECTID:5,SQLITE_SCHEMA:17,SQLITE_SELECT:21,SQLITE_SELFORDER1:33554432,SQLITE_SERIALIZE_NOCOPY:1,SQLITE_SETLK_BLOCK_ON_CONNECT:1,SQLITE_SET_LOCKPROXYFILE:3,SQLITE_SHM_EXCLUSIVE:8,SQLITE_SHM_LOCK:2,SQLITE_SHM_NLOCK:8,SQLITE_SHM_SHARED:4,SQLITE_SHM_UNLOCK:1,SQLITE_STATUS_MALLOC_COUNT:9,SQLITE_STATUS_MALLOC_SIZE:5,SQLITE_STATUS_MEMORY_USED:0,SQLITE_STATUS_PAGECACHE_OVERFLOW:2,SQLITE_STATUS_PAGECACHE_SIZE:7,SQLITE_STATUS_PAGECACHE_USED:1,SQLITE_STATUS_PARSER_STACK:6,SQLITE_STATUS_SCRATCH_OVERFLOW:4,SQLITE_STATUS_SCRATCH_SIZE:8,SQLITE_STATUS_SCRATCH_USED:3,SQLITE_STMTSTATUS_AUTOINDEX:3,SQLITE_STMTSTATUS_FILTER_HIT:8,SQLITE_STMTSTATUS_FILTER_MISS:7,SQLITE_STMTSTATUS_FULLSCAN_STEP:1,SQLITE_STMTSTATUS_MEMUSED:99,SQLITE_STMTSTATUS_REPREPARE:5,SQLITE_STMTSTATUS_RUN:6,SQLITE_STMTSTATUS_SORT:2,SQLITE_STMTSTATUS_VM_STEP:4,SQLITE_SUBTYPE:1048576,SQLITE_SYNC_DATAONLY:16,SQLITE_SYNC_FULL:3,SQLITE_SYNC_NORMAL:2,SQLITE_TESTCTRL_ALWAYS:13,SQLITE_TESTCTRL_ASSERT:12,SQLITE_TESTCTRL_ATOF:34,SQLITE_TESTCTRL_BENIGN_MALLOC_HOOKS:10,SQLITE_TESTCTRL_BITVEC_TEST:8,SQLITE_TESTCTRL_BYTEORDER:22,SQLITE_TESTCTRL_EXPLAIN_STMT:19,SQLITE_TESTCTRL_EXTRA_SCHEMA_CHECKS:29,SQLITE_TESTCTRL_FAULT_INSTALL:9,SQLITE_TESTCTRL_FIRST:5,SQLITE_TESTCTRL_FK_NO_ACTION:7,SQLITE_TESTCTRL_GETOPT:16,SQLITE_TESTCTRL_IMPOSTER:25,SQLITE_TESTCTRL_INTERNAL_FUNCTIONS:17,SQLITE_TESTCTRL_ISINIT:23,SQLITE_TESTCTRL_ISKEYWORD:16,SQLITE_TESTCTRL_JSON_SELFCHECK:14,SQLITE_TESTCTRL_LAST:34,SQLITE_TESTCTRL_LOCALTIME_FAULT:18,SQLITE_TESTCTRL_LOGEST:33,SQLITE_TESTCTRL_NEVER_CORRUPT:20,SQLITE_TESTCTRL_ONCE_RESET_THRESHOLD:19,SQLITE_TESTCTRL_OPTIMIZATIONS:15,SQLITE_TESTCTRL_PARSER_COVERAGE:26,SQLITE_TESTCTRL_PENDING_BYTE:11,SQLITE_TESTCTRL_PRNG_RESET:7,SQLITE_TESTCTRL_PRNG_RESTORE:6,SQLITE_TESTCTRL_PRNG_SAVE:5,SQLITE_TESTCTRL_PRNG_SEED:28,SQLITE_TESTCTRL_RESERVE:14,SQLITE_TESTCTRL_RESULT_INTREAL:27,SQLITE_TESTCTRL_SCRATCHMALLOC:17,SQLITE_TESTCTRL_SEEK_COUNT:30,SQLITE_TESTCTRL_SORTER_MMAP:24,SQLITE_TESTCTRL_TRACEFLAGS:31,SQLITE_TESTCTRL_TUNE:32,SQLITE_TESTCTRL_USELONGDOUBLE:34,SQLITE_TESTCTRL_VDBE_COVERAGE:21,SQLITE_TEXT:3,SQLITE_TOOBIG:18,SQLITE_TRACE_CLOSE:8,SQLITE_TRACE_PROFILE:2,SQLITE_TRACE_ROW:4,SQLITE_TRACE_STMT:1,SQLITE_TRANSACTION:22,SQLITE_TXN_NONE:0,SQLITE_TXN_READ:1,SQLITE_TXN_WRITE:2,SQLITE_UPDATE:23,SQLITE_UTF16:4,SQLITE_UTF16BE:3,SQLITE_UTF16LE:2,SQLITE_UTF16_ALIGNED:8,SQLITE_UTF8:1,SQLITE_UTF8_ZT:16,SQLITE_VERSION_NUMBER:3054001,SQLITE_VTAB_CONSTRAINT_SUPPORT:1,SQLITE_VTAB_DIRECTONLY:3,SQLITE_VTAB_INNOCUOUS:2,SQLITE_VTAB_USES_ALL_SCHEMAS:4,SQLITE_WARNING:28,SQLITE_WARNING_AUTOINDEX:284,SQLITE_WIN32_DATA_DIRECTORY_TYPE:1,SQLITE_WIN32_TEMP_DIRECTORY_TYPE:2,SQLITE_XFER:1},v="SQLITE_ABORT SQLITE_ABORT_ROLLBACK SQLITE_AUTH SQLITE_AUTH_USER SQLITE_BUSY SQLITE_BUSY_RECOVERY SQLITE_BUSY_SNAPSHOT SQLITE_BUSY_TIMEOUT SQLITE_CANTOPEN SQLITE_CANTOPEN_CONVPATH SQLITE_CANTOPEN_DIRTYWAL SQLITE_CANTOPEN_FULLPATH SQLITE_CANTOPEN_ISDIR SQLITE_CANTOPEN_NOTEMPDIR SQLITE_CANTOPEN_SYMLINK SQLITE_CONSTRAINT SQLITE_CONSTRAINT_CHECK SQLITE_CONSTRAINT_COMMITHOOK SQLITE_CONSTRAINT_DATATYPE SQLITE_CONSTRAINT_FOREIGNKEY SQLITE_CONSTRAINT_FUNCTION SQLITE_CONSTRAINT_NOTNULL SQLITE_CONSTRAINT_PINNED SQLITE_CONSTRAINT_PRIMARYKEY SQLITE_CONSTRAINT_ROWID SQLITE_CONSTRAINT_TRIGGER SQLITE_CONSTRAINT_UNIQUE SQLITE_CONSTRAINT_VTAB SQLITE_CORRUPT SQLITE_CORRUPT_INDEX SQLITE_CORRUPT_SEQUENCE SQLITE_CORRUPT_VTAB SQLITE_DONE SQLITE_EMPTY SQLITE_ERROR SQLITE_ERROR_KEY SQLITE_ERROR_MISSING_COLLSEQ SQLITE_ERROR_RESERVESIZE SQLITE_ERROR_RETRY SQLITE_ERROR_SNAPSHOT SQLITE_ERROR_UNABLE SQLITE_FORMAT SQLITE_FULL SQLITE_INTERNAL SQLITE_INTERRUPT SQLITE_IOERR SQLITE_IOERR_ACCESS SQLITE_IOERR_AUTH SQLITE_IOERR_BADKEY SQLITE_IOERR_BEGIN_ATOMIC SQLITE_IOERR_BLOCKED SQLITE_IOERR_CHECKRESERVEDLOCK SQLITE_IOERR_CLOSE SQLITE_IOERR_CODEC SQLITE_IOERR_COMMIT_ATOMIC SQLITE_IOERR_CONVPATH SQLITE_IOERR_CORRUPTFS SQLITE_IOERR_DATA SQLITE_IOERR_DELETE SQLITE_IOERR_DELETE_NOENT SQLITE_IOERR_DIR_CLOSE SQLITE_IOERR_DIR_FSYNC SQLITE_IOERR_FSTAT SQLITE_IOERR_FSYNC SQLITE_IOERR_GETTEMPPATH SQLITE_IOERR_IN_PAGE SQLITE_IOERR_LOCK SQLITE_IOERR_MMAP SQLITE_IOERR_NOMEM SQLITE_IOERR_RDLOCK SQLITE_IOERR_READ SQLITE_IOERR_ROLLBACK_ATOMIC SQLITE_IOERR_SEEK SQLITE_IOERR_SHMLOCK SQLITE_IOERR_SHMMAP SQLITE_IOERR_SHMOPEN SQLITE_IOERR_SHMSIZE SQLITE_IOERR_SHORT_READ SQLITE_IOERR_TRUNCATE SQLITE_IOERR_UNLOCK SQLITE_IOERR_VNODE SQLITE_IOERR_WRITE SQLITE_LOCKED SQLITE_LOCKED_SHAREDCACHE SQLITE_LOCKED_VTAB SQLITE_MISMATCH SQLITE_MISUSE SQLITE_NOLFS SQLITE_NOMEM SQLITE_NOTADB SQLITE_NOTFOUND SQLITE_NOTICE SQLITE_NOTICE_RBU SQLITE_NOTICE_RECOVER_ROLLBACK SQLITE_NOTICE_RECOVER_WAL SQLITE_PERM SQLITE_PROTOCOL SQLITE_RANGE SQLITE_READONLY SQLITE_READONLY_CANTINIT SQLITE_READONLY_CANTLOCK SQLITE_READONLY_DBMOVED SQLITE_READONLY_DIRECTORY SQLITE_READONLY_RECOVERY SQLITE_READONLY_ROLLBACK SQLITE_ROW SQLITE_SCHEMA SQLITE_TOOBIG SQLITE_WARNING SQLITE_WARNING_AUTOINDEX".split(" ");f.onRuntimeInitialized=function(){function e(L,y){Sr(L,y instanceof Error?y.message:String(y),-1)}function t(L,y){switch(typeof y){case"boolean":qi(L,y?1:0);break;case"number":Mi(L,y);break;case"string":Gi(L,y,Te(y),-1);break;case"object":if(y===null)hr(L);else if(y.length!=null){var U=et(y.length);X.set(y,U),Yi(L,U,y.length,-1),tn(U)}else Sr(L,"Wrong API use : tried to return a value of an unknown type ("+y+").",-1);break;default:hr(L)}}function o(L,y){for(var U=[],F=0;F<L;F+=1){var k=De(y+4*F,"i32"),q=Bi(k);if(q===1||q===2)k=Xi(k);else if(q===3)q=pr(k),k=vi(k),k=G(k,q,!0);else if(q===4){q=k,k=pr(q),q=Pi(q);for(var K=new Uint8Array(k),Ee=0;Ee<k;Ee+=1)K[Ee]=X[q+Ee];k=K}else k=null;U.push(k)}return U}function i(L,y){this.Xa=L,this.db=y,this.Va=1,this.ub=[]}function I(L,y){if(this.db=y,this.nb=cn(L),this.nb===null)throw Error("Unable to allocate memory for the SQL string");this.sb=this.nb,this.fb=this.Ab=null}function S(L){this.filename="dbfile_"+(4294967295*Math.random()>>>0),L!=null&&ar(this.filename,L),this.handleError(qe(this.filename,Q)),this.db=De(Q,"i32"),j&&Ki(this.db),this.tb={},this.ab=new Map}function C(L,y){return L.replace(/[A-Z]/g,function(U){return U.toLowerCase()})+":"+y}function D(L){L.forEach(Jn)}var j=f.useOldExtensionFunctions!==!1,Q=rn(4),b=f.cwrap,ae={};v.forEach(function(L){ae[g[L]]=L});var qe=b("sqlite3_open","number",["string","number"]),Dn=b("sqlite3_close_v2","number",["number"]),tt=b("sqlite3_backup_init","number",["number","string","number","string"]),Fn=b("sqlite3_backup_step","number",["number","number"]),on=b("sqlite3_backup_finish","number",["number"]),rt=b("sqlite3_exec","number",["number","number","number","number","number"]),Oe=b("sqlite3_changes","number",["number"]),pi=b("sqlite3_sql","string",["number"]),hi=b("sqlite3_normalized_sql","string",["number"]),xt=b("sqlite3_prepare_v2","number",["number","number","number","number","number"]),Si=b("sqlite3_bind_text","number",["number","number","number","number","number"]),dr=b("sqlite3_bind_blob","number",["number","number","number","number","number"]),Ni=b("sqlite3_bind_double","number",["number","number","number"]),Ri=b("sqlite3_bind_int","number",["number","number","number"]),fr=b("sqlite3_bind_int64","number",["number","number","number"]),yi=typeof b("sqlite3_memory_used","number",[])()=="bigint",mi=b("sqlite3_bind_parameter_index","number",["number","string"]),Ai=b("sqlite3_step","number",["number"]),dn=b("sqlite3_errmsg","string",["number"]),wi=b("sqlite3_extended_errcode","number",["number"]),Oi=b("sqlite3_column_count","number",["number"]),gi=b("sqlite3_data_count","number",["number"]),Ci=b("sqlite3_column_double","number",["number","number"]),bi=b("sqlite3_column_text","number",["number","number"]),Ui=b("sqlite3_column_blob","number",["number","number"]),Ir=b("sqlite3_column_bytes","number",["number","number"]),Qi=b("sqlite3_column_type","number",["number","number"]),Di=b("sqlite3_column_name","string",["number","number"]),Fi=b("sqlite3_reset","number",["number"]),ki=b("sqlite3_clear_bindings","number",["number"]),xi=b("sqlite3_finalize","number",["number"]),Lr=b("sqlite3_create_function_v2","number","number string number number number number number number number".split(" ")),Bi=b("sqlite3_value_type","number",["number"]),pr=b("sqlite3_value_bytes","number",["number"]),vi=b("sqlite3_value_text","number",["number"]),Pi=b("sqlite3_value_blob","number",["number"]),Xi=b("sqlite3_value_double","number",["number"]),Mi=b("sqlite3_result_double","",["number","number"]),hr=b("sqlite3_result_null","",["number"]),Gi=b("sqlite3_result_text","",["number","string","number","number"]),Yi=b("sqlite3_result_blob","",["number","number","number","number"]),qi=b("sqlite3_result_int","",["number","number"]),Sr=b("sqlite3_result_error","",["number","string","number"]),Nr=b("sqlite3_aggregate_context","number",["number","number"]),Ki=b("RegisterExtensionFunctions","number",["number"]),Rr=b("sqlite3_update_hook","number",["number","number","number"]);i.prototype.bind=function(L){if(!this.Xa)throw"Statement closed";return this.reset(),Array.isArray(L)?this.Rb(L):L!=null&&typeof L=="object"?this.Sb(L):!0},i.prototype.step=function(){if(!this.Xa)throw"Statement closed";this.Va=1;var L=Ai(this.Xa);switch(L){case 100:return!0;case 101:return!1;default:throw this.db.handleError(L)}},i.prototype.Jb=function(L){return L==null&&(L=this.Va,this.Va+=1),Ci(this.Xa,L)},i.prototype.ac=function(L){if(L==null&&(L=this.Va,this.Va+=1),typeof BigInt!="function")throw Error("BigInt is not supported");return BigInt(this.Kb(L))},i.prototype.Kb=function(L){L==null&&(L=this.Va,this.Va+=1);var y=bi(this.Xa,L);return L=Ir(this.Xa,L),G(y,L,!0)},i.prototype.getBlob=function(L){L==null&&(L=this.Va,this.Va+=1);var y=Ir(this.Xa,L);L=Ui(this.Xa,L);for(var U=new Uint8Array(y),F=0;F<y;F+=1)U[F]=X[L+F];return U},i.prototype.get=function(L,y){y=y||{},L!=null&&this.bind(L)&&this.step(),L=[];for(var U=gi(this.Xa),F=0;F<U;F+=1)switch(Qi(this.Xa,F)){case 1:var k=y.useBigInt?this.ac(F):this.Jb(F);L.push(k);break;case 2:L.push(this.Jb(F));break;case 3:L.push(this.Kb(F));break;case 4:L.push(this.getBlob(F));break;default:L.push(null)}return L},i.prototype.yb=function(){for(var L=[],y=Oi(this.Xa),U=0;U<y;U+=1)L.push(Di(this.Xa,U));return L},i.prototype.Ib=function(L,y){var U=this.get(L,y);return L=this.yb(),Object.fromEntries(L.map(function(F,k){return[F,U[k]]}))},i.prototype.ec=function(){return pi(this.Xa)},i.prototype.bc=function(){return hi(this.Xa)},i.prototype.run=function(L){return L!=null&&this.bind(L),this.step(),this.reset()},i.prototype.Ub=function(L,y){y==null&&(y=this.Va,this.Va+=1);var U=cn(L);this.ub.push(U),this.db.handleError(Si(this.Xa,y,U,Te(L),0))},i.prototype.Qb=function(L,y){y==null&&(y=this.Va,this.Va+=1);var U=et(L.length);X.set(L,U),this.ub.push(U),this.db.handleError(dr(this.Xa,y,U,L.length,0))},i.prototype.Eb=function(L,y){y==null&&(y=this.Va,this.Va+=1),this.db.handleError((L===(L|0)?Ri:Ni)(this.Xa,y,L))},i.prototype.Pb=function(L,y){if(y==null&&(y=this.Va,this.Va+=1),BigInt.asIntN(64,L)!==L)throw new RangeError("BigInt value is out of range for a 64-bit integer: "+L);L=yi?fr(this.Xa,y,L):fr(this.Xa,y,Number(BigInt.asIntN(32,L)),Number(L>>BigInt(32))),this.db.handleError(L)},i.prototype.Tb=function(L){L==null&&(L=this.Va,this.Va+=1),dr(this.Xa,L,0,0,0)},i.prototype.Fb=function(L,y){switch(y==null&&(y=this.Va,this.Va+=1),typeof L){case"string":this.Ub(L,y);return;case"number":this.Eb(L,y);return;case"bigint":this.Pb(L,y);return;case"boolean":this.Eb(L+0,y);return;case"object":if(L===null){this.Tb(y);return}if(L.length!=null){this.Qb(L,y);return}}throw"Wrong API use : tried to bind a value of an unknown type ("+L+")."},i.prototype.Sb=function(L){var y=this;return Object.keys(L).forEach(function(U){var F=mi(y.Xa,U);F!==0&&y.Fb(L[U],F)}),!0},i.prototype.Rb=function(L){for(var y=0;y<L.length;y+=1)this.Fb(L[y],y+1);return!0},i.prototype.reset=function(){return this.freemem(),ki(this.Xa)===0&&Fi(this.Xa)===0},i.prototype.freemem=function(){for(var L;(L=this.ub.pop())!==void 0;)tn(L)},i.prototype.hb=function(){this.freemem();var L=xi(this.Xa)===0;return delete this.db.tb[this.Xa],this.Xa=0,L},I.prototype.next=function(){if(this.nb===null)return{done:!0};if(this.fb!==null&&(this.fb.hb(),this.fb=null),!this.db.db)throw this.ob(),Error("Database closed");var L=Qn(),y=rn(4);Cn(Q),Cn(y);try{this.db.handleError(xt(this.db.db,this.sb,-1,Q,y)),this.sb=De(y,"i32");var U=De(Q,"i32");return U===0?(this.ob(),{done:!0}):(this.fb=new i(U,this.db),this.db.tb[U]=this.fb,{value:this.fb,done:!1})}catch(F){throw this.Ab=G(this.sb),this.ob(),F}finally{Un(L)}},I.prototype.ob=function(){tn(this.nb),this.nb=null},I.prototype.return=function(){return this.fb!==null&&(this.fb.hb(),this.fb=null),this.ob(),{done:!0}},I.prototype.cc=function(){return this.Ab!==null?this.Ab:G(this.sb)},typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"&&(I.prototype[Symbol.iterator]=function(){return this}),S.prototype.run=function(L,y){if(!this.db)throw"Database closed";if(y){L=this.Bb(L,y);try{L.step()}finally{L.hb()}}else{L=cn(L);try{this.handleError(rt(this.db,L,0,0,Q))}finally{tn(L)}}return this},S.prototype.exec=function(L,y,U){if(!this.db)throw"Database closed";var F=Qn(),k=null,q=null,K=null;try{K=q=cn(L);var Ee=rn(4);for(L=[];De(K,"i8")!==0;){Cn(Q),Cn(Ee),this.handleError(xt(this.db,K,-1,Q,Ee));var Fe=De(Q,"i32");if(K=De(Ee,"i32"),Fe!==0){var ee=null;for(k=new i(Fe,this),y!=null&&k.bind(y);k.step();)ee===null&&(ee={columns:k.yb(),values:[]},L.push(ee)),ee.values.push(k.get(null,U));k.hb()}}return L}catch(Le){throw k&&k.hb(),Le}finally{q&&tn(q),Un(F)}},S.prototype.Yb=function(L,y,U,F,k){typeof y=="function"&&(F=U,U=y,y=void 0),L=this.Bb(L,y);try{for(;L.step();)U(L.Ib(null,k))}finally{L.hb()}if(typeof F=="function")return F()},S.prototype.Bb=function(L,y){L=cn(L);try{Cn(Q),this.handleError(xt(this.db,L,-1,Q,0))}finally{tn(L)}if(L=De(Q,"i32"),L===0)throw"Nothing to prepare";var U=new i(L,this);return y!=null&&U.bind(y),this.tb[L]=U},S.prototype.fc=function(L){return new I(L,this)},S.prototype.$b=function(){if(!this.db)throw Error("Database closed");var L=this.filename+"_export";ar(L,[]);var y=0,U=0;try{var F=Ie(L).node,k=null,q=F.Ta.write;F.Ta=Object.create(F.Ta),F.Ta.write=function(Fe,ee,Le,Ke,ke){return k===null?q(Fe,ee,Le,Ke,ke):(F.Ya.set(ee.subarray(Le,Le+Ke),ke),F.Za=Math.max(F.Za,ke+Ke),Ke)};var K=qe(L,Q);if(y=De(Q,"i32"),K!==0||(U=tt(y,"main",this.db,"main"),U===0))throw Error(dn(y));if(K=Fn(U,0),K===0){var Ee=this.exec("PRAGMA main.page_count; PRAGMA main.page_size");k=new Uint8Array(Ee[0].values[0][0]*Ee[1].values[0][0]),F.Ya=k,K=Fn(U,-1)}if(K===5||K===6)throw Error("Unable to export: SQLite is busy or locked. Finish active write transactions before exporting.");if(K!==101||(K=on(U),U=0,K!==0)||(K=Dn(y),K!==0))throw Error(dn(y));return y=0,k=new Uint8Array(F.Ya.buffer,F.Ya.byteOffset,F.Za),k.length>0&&(k[18]=1,k[19]=1),k}finally{U!==0&&on(U),y!==0&&Dn(y),Ot("/"+L)}},S.prototype.close=function(){this.db!==null&&(Object.values(this.tb).forEach(function(L){L.hb()}),this.ab.forEach(D),this.ab.clear(),this.ib&&(Jn(this.ib),this.ib=void 0),this.handleError(Dn(this.db)),Ot("/"+this.filename),this.db=null)},S.prototype.handleError=function(L){if(L===0)return null;var y=dn(this.db),U=wi(this.db);throw(U&255)!==(L&255)&&(U=L),L=Error(y),L.code=ae[U],L.errcode=U,L},S.prototype.dc=function(){return Oe(this.db)},S.prototype.Xb=function(L,y){var U=C(L,y.length);this.ab.has(U)&&(D(this.ab.get(U)),this.ab.delete(U));var F=bn(function(k,q,K){q=o(q,K);try{var Ee=y.apply(null,q)}catch(Fe){e(k,Fe);return}t(k,Ee)},"viii");return this.ab.set(U,[F]),this.handleError(Lr(this.db,L,y.length,1,0,F,0,0,0)),this},S.prototype.Wb=function(L,y){function U(ee){return K.has(ee)||K.set(ee,F()),K.get(ee)}var F=y.init||function(){return null},k=y.finalize||function(ee){return ee},q=y.step;if(!q)throw"An aggregate function must have a step function in "+L;var K=new Map;y=C(L,q.length-1),this.ab.has(y)&&(D(this.ab.get(y)),this.ab.delete(y));var Ee=bn(function(ee,Le,Ke){var ke=Nr(ee,1),Bt=U(ke);Le=o(Le,Ke),Bt=[Bt].concat(Le);try{K.set(ke,q.apply(null,Bt))}catch(Hi){K.delete(ke),e(ee,Hi)}},"viii"),Fe=bn(function(ee){var Le=Nr(ee,1);try{var Ke=k(U(Le))}catch(ke){K.delete(Le),e(ee,ke);return}t(ee,Ke),K.delete(Le)},"vi");return this.ab.set(y,[Ee,Fe]),this.handleError(Lr(this.db,L,q.length-1,1,0,0,Ee,Fe,0)),this},S.prototype.nc=function(L){return this.ib&&(Rr(this.db,0,0),Jn(this.ib),this.ib=void 0),L?(this.ib=bn(function(y,U,F,k,q){switch(U){case 18:y="insert";break;case 23:y="update";break;case 9:y="delete";break;default:throw"unknown operationCode in updateHook callback: "+U}if(F=G(F),k=G(k),q>Number.MAX_SAFE_INTEGER)throw"rowId too big to fit inside a Number";L(y,F,k,Number(q))},"viiiij"),Rr(this.db,this.ib,0),this):this},i.prototype.bind=i.prototype.bind,i.prototype.step=i.prototype.step,i.prototype.get=i.prototype.get,i.prototype.getColumnNames=i.prototype.yb,i.prototype.getAsObject=i.prototype.Ib,i.prototype.getSQL=i.prototype.ec,i.prototype.getNormalizedSQL=i.prototype.bc,i.prototype.run=i.prototype.run,i.prototype.reset=i.prototype.reset,i.prototype.freemem=i.prototype.freemem,i.prototype.free=i.prototype.hb,I.prototype.next=I.prototype.next,I.prototype.getRemainingSQL=I.prototype.cc,S.prototype.run=S.prototype.run,S.prototype.exec=S.prototype.exec,S.prototype.each=S.prototype.Yb,S.prototype.prepare=S.prototype.Bb,S.prototype.iterateStatements=S.prototype.fc,S.prototype.export=S.prototype.$b,S.prototype.close=S.prototype.close,S.prototype.handleError=S.prototype.handleError,S.prototype.getRowsModified=S.prototype.dc,S.prototype.create_function=S.prototype.Xb,S.prototype.create_aggregate=S.prototype.Wb,S.prototype.updateHook=S.prototype.nc,f.Database=S,f.constants=Object.freeze(g)};var M="./this.program",ne=(e,t)=>{throw t},te=globalThis.document?.currentScript?.src;typeof __filename<"u"?te=__filename:w&&(te=self.location.href);var H="",le,ie;if(B){var oe=uo;H=__dirname+"/",ie=e=>(e=an(e)?new URL(e):e,oe.readFileSync(e)),le=async e=>(e=an(e)?new URL(e):e,oe.readFileSync(e,void 0)),process.argv.length>1&&(M=process.argv[1].replace(/\\/g,"/")),process.argv.slice(2),E.exports=f,ne=(e,t)=>{throw process.exitCode=e,t}}else if(O||w){try{H=new URL(".",te).href}catch{}w&&(ie=e=>{var t=new XMLHttpRequest;return t.open("GET",e,!1),t.responseType="arraybuffer",t.send(null),new Uint8Array(t.response)}),le=async e=>{if(an(e))return new Promise((o,i)=>{var I=new XMLHttpRequest;I.open("GET",e,!0),I.responseType="arraybuffer",I.onload=()=>{I.status==200||I.status==0&&I.response?o(I.response):i(I.status)},I.onerror=i,I.send(null)});var t=await fetch(e,{credentials:"same-origin"});if(t.ok)return t.arrayBuffer();throw Error(t.status+" : "+t.url)}}var me=console.log.bind(console),de=console.error.bind(console),Qe,Pe=!1,pn,an=e=>e.startsWith("file://");function Mn(){if(!X?.buffer?.resizable){var e=nt.buffer;X=new Int8Array(e),On=new Int16Array(e),re=new Uint8Array(e),J=new Int32Array(e),V=new Uint32Array(e),Qt=new Float32Array(e),Dt=new Float64Array(e),ye=new BigInt64Array(e)}}function It(){var e=f.preRun;for(e&&(typeof e=="function"&&(e=[e]),Nn.push(...e)),e=Nn;e.length>0;)e.shift()(f)}function Gn(){var e=f.postRun;for(e&&(typeof e=="function"&&(e=[e]),se.push(...e)),e=se;e.length>0;)e.shift()(f)}function Xe(e){throw f.onAbort?.(e),e=`Aborted(${e})`,de(e),Pe=!0,new WebAssembly.RuntimeError(e+". Build with -sASSERTIONS for more info.")}var hn;async function Lt(e){if(!Qe)try{return await le(e)}catch{}if(e==hn&&Qe)e=new Uint8Array(Qe);else if(ie)e=ie(e);else throw"both async and sync fetching of the wasm failed";return e}async function pt(e,t){try{var o=await Lt(e);return await WebAssembly.instantiate(o,t)}catch(i){de(`failed to asynchronously prepare wasm: ${i}`),Xe(i)}}async function ht(e){var t=hn;if(!Qe&&!an(t)&&!B)try{var o=fetch(t,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(o,e)}catch(i){de(`wasm streaming compile failed: ${i}`),de("falling back to ArrayBuffer instantiation")}return pt(t,e)}class Sn{name="ExitStatus";constructor(t){this.message=`Program terminated with exit(${t})`,this.status=t}}var X,se=[],Nn=[],We=!0,re,Rn=new TextDecoder,yn=(e,t,o,i)=>{if(o=t+o,i)return o;for(;e[t]&&!(t>=o);)++t;return t},G=(e,t,o)=>e?Rn.decode(re.subarray(e,yn(re,e,t,o))):"",En=(e,t)=>{for(var o=0,i=e.length-1;i>=0;i--){var I=e[i];I==="."?e.splice(i,1):I===".."?(e.splice(i,1),o++):o&&(e.splice(i,1),o--)}if(t)for(;o;o--)e.unshift("..");return e},Tn=e=>{var t=e.charAt(0)==="/",o=e.slice(-1)==="/";return(e=En(e.split("/").filter(i=>!!i),!t).join("/"))||t||(e="."),e&&o&&(e+="/"),(t?"/":"")+e},Yn=e=>{var t=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/.exec(e).slice(1);return e=t[0],t=t[1],!e&&!t?".":(t&&=t.slice(0,-1),e+t)},$e=e=>e&&e.match(/([^\/]+|\/)\/*$/)[1],Me=(...e)=>{for(var t="",o=!1,i=e.length-1;i>=-1&&!o;i--){if(o=i>=0?e[i]:"/",typeof o!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!o)return"";t=o+"/"+t,o=o.charAt(0)==="/"}return t=En(t.split("/").filter(I=>!!I),!o).join("/"),(o?"/":"")+t||"."},Te=e=>{for(var t=0,o=0;o<e.length;++o){var i=e.codePointAt(o);i<=127?t++:i<=2047?t+=2:i<=65535?t+=3:(t+=4,o++)}return t},he=(e,t,o,i)=>{if(!(i>0))return 0;var I=o;i=o+i-1;for(var S=0;S<e.length;++S){var C=e.codePointAt(S);if(C<=127){if(o>=i)break;t[o++]=C}else if(C<=2047){if(o+1>=i)break;t[o++]=192|C>>6,t[o++]=128|C&63}else if(C<=65535){if(o+2>=i)break;t[o++]=224|C>>12,t[o++]=128|C>>6&63,t[o++]=128|C&63}else{if(o+3>=i)break;t[o++]=240|C>>18,t[o++]=128|C>>12&63,t[o++]=128|C>>6&63,t[o++]=128|C&63,S++}}return t[o]=0,o-I},qn=e=>{var t=Array(Te(e)+1);return e=he(e,t,0,t.length),t.length=e,t},un=(e,t)=>{var o=0;return e&&(o|=365),t&&(o|=146),o},x={cb:null,gb(){return x.createNode(null,"/",16895,0)},createNode(e,t,o,i){if((o&61440)===24576||(o&61440)===4096)throw new A(63);return x.cb||(x.cb={dir:{node:{$a:x.Ua.$a,eb:x.Ua.eb,lookup:x.Ua.lookup,pb:x.Ua.pb,rename:x.Ua.rename,unlink:x.Ua.unlink,rmdir:x.Ua.rmdir,readdir:x.Ua.readdir,symlink:x.Ua.symlink},stream:{bb:x.Ta.bb}},file:{node:{$a:x.Ua.$a,eb:x.Ua.eb},stream:{bb:x.Ta.bb,read:x.Ta.read,write:x.Ta.write,qb:x.Ta.qb,rb:x.Ta.rb}},link:{node:{$a:x.Ua.$a,eb:x.Ua.eb,readlink:x.Ua.readlink},stream:{}},Gb:{node:{$a:x.Ua.$a,eb:x.Ua.eb},stream:Ei}}),o=Zt(e,t,o,i),_e(o.mode)?(o.Ua=x.cb.dir.node,o.Ta=x.cb.dir.stream,o.Ya={}):(o.mode&61440)===32768?(o.Ua=x.cb.file.node,o.Ta=x.cb.file.stream,o.Za=0,o.Ya=x.Zb??(x.Zb=new Uint8Array(0))):(o.mode&61440)===40960?(o.Ua=x.cb.link.node,o.Ta=x.cb.link.stream):(o.mode&61440)===8192&&(o.Ua=x.cb.Gb.node,o.Ta=x.cb.Gb.stream),o.atime=o.mtime=o.ctime=Date.now(),e&&(e.Ya[t]=o,e.atime=e.mtime=e.ctime=o.atime),o},Ua:{$a(e){var t={};return t.dev=(e.mode&61440)===8192?e.id:1,t.ino=e.id,t.mode=e.mode,t.nlink=1,t.uid=0,t.gid=0,t.rdev=e.rdev,_e(e.mode)?t.size=4096:(e.mode&61440)===32768?t.size=e.Za:(e.mode&61440)===40960?t.size=e.link.length:t.size=0,t.atime=new Date(e.atime),t.mtime=new Date(e.mtime),t.ctime=new Date(e.ctime),t.blksize=4096,t.blocks=Math.ceil(t.size/t.blksize),t},eb(e,t){for(var o of["mode","atime","mtime","ctime"])t[o]!=null&&(e[o]=t[o]);t.size!==void 0&&(t=t.size,e.Za!=t&&(o=e.Ya,e.Ya=new Uint8Array(t),e.Ya.set(o.subarray(0,Math.min(t,e.Za))),e.Za=t))},lookup(){throw x.wb||(x.wb=new A(44),x.wb.stack="<generic error, no stack>"),x.wb},pb(e,t,o,i){return x.createNode(e,t,o,i)},rename(e,t,o){try{var i=Je(t,o)}catch{}if(i&&_e(e.mode))for(var I in i.Ya)throw new A(55);delete e.parent.Ya[e.name],t.Ya[o]=e,e.name=o,t.ctime=t.mtime=e.parent.ctime=e.parent.mtime=Date.now()},unlink(e,t){delete e.Ya[t],e.ctime=e.mtime=Date.now()},rmdir(e,t){var o=Je(e,t),i;for(i in o.Ya)throw new A(55);delete e.Ya[t],e.ctime=e.mtime=Date.now()},readdir(e){return[".","..",...Object.keys(e.Ya)]},symlink(e,t,o){return e=x.createNode(e,t,41471,0),e.link=o,e},readlink(e){if((e.mode&61440)!==40960)throw new A(28);return e.link}},Ta:{read(e,t,o,i,I){return I>=e.node.Za?0:(i=Math.min(e.node.Za-I,i),t.set(e.node.Ya.subarray(I,I+i),o),i)},write(e,t,o,i,I,S){if(t.buffer===X.buffer&&(S=!1),!i)return 0;if(e=e.node,e.mtime=e.ctime=Date.now(),S)e.Ya=t.subarray(o,o+i),e.Za=i;else if(e.Za||I){S=I+i;var C=e.Ya.length;C>=S||(S=Math.max(S,C*(C<1048576?2:1.125)>>>0),C&&(S=Math.max(S,256)),C=e.Ya.subarray(0,e.Za),e.Ya=new Uint8Array(S),e.Ya.set(C)),e.Ya.set(t.subarray(o,o+i),I),e.Za=Math.max(e.Za,I+i)}else e.Ya=t.slice(o,o+i),e.Za=i;return i},bb(e,t,o){if(o===1?t+=e.position:o===2&&(e.node.mode&61440)===32768&&(t+=e.node.Za),t<0)throw new A(28);return t},qb(e,t,o,i,I){if((e.node.mode&61440)!==32768)throw new A(43);if(e=e.node.Ya,I&2||e.buffer!==X.buffer){I=!0,i=Math.ceil(t/65536)*65536;var S=cr(65536,i);if(S&&re.fill(0,S,S+i),i=S,!i)throw new A(48);e&&((o>0||o+t<e.length)&&(e=e.subarray?e.subarray(o,o+t):e.slice(o,o+t)),X.set(e,i))}else I=!1,i=e.byteOffset;return{lc:i,Ob:I}},rb(e,t,o,i){return x.Ta.write(e,t,0,i,o,!1),0}}},mn=[],Ze=e=>{var t=yn(e,0);return Rn.decode(e.buffer?e.subarray(0,t):new Uint8Array(e.slice(0,t)))},ze=[];function fe(e,t){ze[e]={input:[],output:[],mb:t},At(e,An)}var An={open(e){var t=ze[e.node.rdev];if(!t)throw new A(43);e.tty=t,e.seekable=!1},close(e){e.tty.mb.fsync(e.tty)},fsync(e){e.tty.mb.fsync(e.tty)},read(e,t,o,i){if(!e.tty||!e.tty.mb.Lb)throw new A(60);for(var I=0,S=0;S<i;S++){try{var C=e.tty.mb.Lb(e.tty)}catch{throw new A(29)}if(C===void 0&&!I)throw new A(6);if(C==null||(I++,t[o+S]=C,C===10))break}return I&&(e.node.atime=Date.now()),I},write(e,t,o,i){if(!e.tty||!e.tty.mb.Cb)throw new A(60);try{for(var I=0;I<i;I++)e.tty.mb.Cb(e.tty,t[o+I])}catch{throw new A(29)}return i&&(e.node.mtime=e.node.ctime=Date.now()),I}},St={Lb(){e:{if(!mn.length){var e=null;if(B){var t=Buffer.alloc(256),o=0;try{o=oe.readSync(process.stdin.fd,t,0,256)}catch(i){if(i.toString().includes("EOF"))o=0;else throw i}o>0&&(e=t.toString("utf-8",0,o))}else globalThis.window?.prompt&&(e=window.prompt("Input: "),e!==null&&(e+=`
`));if(!e){e=null;break e}mn=qn(e)}e=mn.shift()}return e},Cb(e,t){t===null||t===10?(me(Ze(e.output)),e.output=[]):t!=0&&e.output.push(t)},fsync(e){e.output?.length>0&&(me(Ze(e.output)),e.output=[])},vc(){return{rc:25856,tc:5,qc:191,sc:35387,oc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},wc(){return 0},xc(){return[24,80]}},Ae={Cb(e,t){t===null||t===10?(de(Ze(e.output)),e.output=[]):t!=0&&e.output.push(t)},fsync(e){e.output?.length>0&&(de(Ze(e.output)),e.output=[])}},Nt=()=>{if(B){var e=Ko;return t=>(e.randomFillSync(t),0)}return t=>(crypto.getRandomValues(t),0)},s=e=>(s=Nt())(e),n=null,r={},T=[],d=1,N=[],m=!1,P=!0,$={},A=class{name="ErrnoError";constructor(e){this.Wa=e}},z=class{shared={};node=null;get flags(){return this.shared.flags}set flags(e){this.shared.flags=e}get position(){return this.shared.position}set position(e){this.shared.position=e}},Y=class{Ua={};Ta={};kb=null;listeners=null;Db=0;constructor(e,t,o,i){e||=this,this.parent=e,this.gb=e.gb,this.id=d++,this.name=t,this.mode=o,this.rdev=i,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&365)===365}set read(e){e?this.mode|=365:this.mode&=-366}get write(){return(this.mode&146)===146}set write(e){e?this.mode|=146:this.mode&=-147}kc(){if(this.listeners){var e;for(t of this.listeners)t.exclusive?(e||=[]).push(t):t.Vb(32);if(e){var t=(this.Db||0)%e.length;this.Db=t+1,e[t].Vb(32)}}}};function Ie(e,t={}){if(!e)throw new A(44);t.xb??(t.xb=!0),e.charAt(0)==="/"||(e="//"+e);var o=0;e:for(;o<40;o++){e=e.split("/").filter(D=>!!D);for(var i=n,I="/",S=0;S<e.length;S++){var C=S===e.length-1;if(C&&t.parent)break;if(e[S]!==".")if(e[S]==="..")if(I=Yn(I),i===i.parent){e=I+"/"+e.slice(S+1).join("/"),o--;continue e}else i=i.parent;else{I=Tn(I+"/"+e[S]);try{i=Je(i,e[S])}catch(D){if(D?.Wa===44&&C&&t.jc)return{path:I};throw D}if(!i.kb||C&&!t.xb||(i=i.kb.root),(i.mode&61440)===40960&&(!C||t.jb)){if(!i.Ua.readlink)throw new A(52);i=i.Ua.readlink(i),i.charAt(0)==="/"||(i=Yn(I)+"/"+i),e=i+"/"+e.slice(S+1).join("/");continue e}}}return{path:I,node:i}}throw new A(32)}function Rt(e){for(var t;;){if(e===e.parent)return e=e.gb.Nb,t?e[e.length-1]!=="/"?`${e}/${t}`:e+t:e;t=t?`${e.name}/${t}`:e.name,e=e.parent}}function yt(e,t){for(var o=0,i=0;i<t.length;i++)o=(o<<5)-o+t.charCodeAt(i)|0;return(e+o>>>0)%N.length}function $t(e){var t=yt(e.parent.id,e.name);if(N[t]===e)N[t]=e.lb;else for(t=N[t];t;){if(t.lb===e){t.lb=e.lb;break}t=t.lb}}function Je(e,t){var o=_e(e.mode)?(o=_n(e,"x"))?o:e.Ua.lookup?0:2:54;if(o)throw new A(o);for(o=N[yt(e.id,t)];o;o=o.lb){var i=o.name;if(o.parent.id===e.id&&i===t)return o}return e.Ua.lookup(e,t)}function Zt(e,t,o,i){return e=new Y(e,t,o,i),t=yt(e.parent.id,e.name),e.lb=N[t],N[t]=e}function _e(e){return(e&61440)===16384}function _n(e,t){return P?0:t.includes("r")&&!(e.mode&292)||t.includes("w")&&!(e.mode&146)||t.includes("x")&&!(e.mode&73)?2:0}function zt(e,t){if(!_e(e.mode))return 54;try{return Je(e,t),20}catch{}return _n(e,"wx")}function Jt(e,t,o){try{var i=Je(e,t)}catch(I){return I.Wa}if(e=_n(e,"wx"))return e;if(o){if(!_e(i.mode))return 54;if(i===i.parent||Rt(i)==="/")return 10}else if(_e(i.mode))return 31;return 0}function mt(e){if(!e)throw new A(63);return e}function ue(e){if(e=T[e],!e)throw new A(8);return e}function er(e,t=-1){if(e=Object.assign(new z,e),t==-1)e:{for(t=0;t<=4096;t++)if(!T[t])break e;throw new A(33)}return e.fd=t,T[t]=e}function ai(e,t=-1){return e=er(e,t),e.Ta?.uc?.(e),e}function Kn(e,t,o){var i=e?.Ta.eb;e=i?e:t,i??=t.Ua.eb,mt(i);try{i(e,o)}catch(I){throw I instanceof RangeError?new A(22):I}}var Ei={open(e){e.Ta=r[e.node.rdev].Ta,e.Ta.open?.(e)},bb(){throw new A(70)}};function At(e,t){r[e]={Ta:t}}function nr(e,t){var o=t==="/";if(o&&n)throw new A(10);if(!o&&t){var i=Ie(t,{xb:!1});if(t=i.path,i=i.node,i.kb)throw new A(10);if(!_e(i.mode))throw new A(54)}t={type:e,yc:{},Nb:t,hc:[]},e=e.gb(t),e.gb=t,t.root=e,o?n=e:i&&(i.kb=t,i.gb&&i.gb.hc.push(t))}function Hn(e,t,o){var i=Ie(e,{parent:!0}).node;if(e=$e(e),!e)throw new A(28);if(e==="."||e==="..")throw new A(20);var I=zt(i,e);if(I)throw new A(I);if(!i.Ua.pb)throw new A(63);return i.Ua.pb(i,e,t,o)}function Ti(e,t=438){return Hn(e,t&4095|32768,0)}function we(e,t=511){return Hn(e,t&1023|16384,0)}function Vn(e,t,o){typeof o>"u"&&(o=t,t=438),Hn(e,t|8192,o)}function wt(e,t){if(!Me(e))throw new A(44);var o=Ie(t,{parent:!0}).node;if(!o)throw new A(44);t=$e(t);var i=zt(o,t);if(i)throw new A(i);if(!o.Ua.symlink)throw new A(63);o.Ua.symlink(o,t,e)}function tr(e){var t=Ie(e,{parent:!0}).node;e=$e(e);var o=Je(t,e),i=Jt(t,e,!0);if(i)throw new A(i);if(!t.Ua.rmdir)throw new A(63);if(o.kb)throw new A(10);t.Ua.rmdir(t,e),$t(o)}function Ot(e){var t=Ie(e,{parent:!0}).node;if(!t)throw new A(44);e=$e(e);var o=Je(t,e),i=Jt(t,e,!1);if(i)throw new A(i);if(!t.Ua.unlink)throw new A(63);if(o.kb)throw new A(10);t.Ua.unlink(t,e),$t(o)}function jn(e,t=!1){return e=Ie(e,{jb:!t}).node,mt(e.Ua.$a)(e)}function rr(e,t,o){Kn(e,t,{mode:o&4095|t.mode&-4096,ctime:Date.now(),Hb:!1})}function Wn(e,t){e=typeof e=="string"?Ie(e,{jb:!0}).node:e,rr(null,e,t)}function ir(e,t,o){if(_e(t.mode))throw new A(31);if((t.mode&61440)!==32768)throw new A(28);var i=_n(t,"w");if(i)throw new A(i);Kn(e,t,{size:o,timestamp:Date.now()})}function ui(e,t,o,i=!1){e=Ie(e,{jb:!i}),Kn(null,e.node,{atime:t,mtime:o,Hb:i})}function wn(e,t,o=438){if(e==="")throw new A(44);if(typeof t=="string"){var i={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090}[t];if(typeof i>"u")throw Error(`Unknown file open mode: ${t}`);t=i}if(o=t&64?o&4095|32768:0,typeof e=="object")i=e;else{var I=e.endsWith("/");e=Ie(e,{jb:!(t&131072),jc:!0}),i=e.node,e=e.path}var S=!1;if(t&64)if(i){if(t&128)throw new A(20)}else{if(I)throw new A(31);i=Hn(e,o|511,0),S=!0}if(!i)throw new A(44);if((i.mode&61440)===8192&&(t&=-513),t&65536&&!_e(i.mode))throw new A(54);if(!S&&(i?(i.mode&61440)===40960?I=32:(I=["r","w","rw"][t&3],t&512&&(I+="w"),I=_e(i.mode)&&(I!=="r"||t&576)?31:_n(i,I)):I=44,I))throw new A(I);return t&512&&!S&&(I=i,I=typeof I=="string"?Ie(I,{jb:!0}).node:I,ir(null,I,0)),t&=-131713,I=er({node:i,path:Rt(i),flags:t,seekable:!0,position:0,Ta:i.Ta,mc:[],error:!1}),I.Ta.open&&I.Ta.open(I),S&&Wn(i,o&511),!f.logReadFiles||t&1||e in $||($[e]=1,de(`read file: ${e}`)),I}function or(e){if(e.fd===null)throw new A(8);e.zb&&(e.zb=null),e.node?.kc();try{e.Ta.close&&e.Ta.close(e)}catch(t){throw t}finally{T[e.fd]=null}e.fd=null}function sr(e,t,o){if(e.fd===null)throw new A(8);if(!e.seekable||!e.Ta.bb)throw new A(70);if(o!=0&&o!=1&&o!=2)throw new A(28);e.position=e.Ta.bb(e,t,o),e.mc=[]}function gt(e,t,o,i,I){if(i<0||I<0)throw new A(28);if(e.fd===null)throw new A(8);if(!(e.flags&2097155))throw new A(8);if(_e(e.node.mode))throw new A(31);if(!e.Ta.write)throw new A(28);e.seekable&&e.flags&1024&&sr(e,0,2);var S=typeof I<"u";if(!S)I=e.position;else if(!e.seekable)throw new A(70);return t=e.Ta.write(e,t,o,i,I,void 0),S||(e.position+=t),t}function _i(){var e,t,o;m=!0,e??=f.stdin,t??=f.stdout,o??=f.stderr,e?Ge("stdin",e):wt("/dev/tty","/dev/stdin"),t?Ge("stdout",null,t):wt("/dev/tty","/dev/stdout"),o?Ge("stderr",null,o):wt("/dev/tty1","/dev/stderr"),wn("/dev/stdin",0),wn("/dev/stdout",1),wn("/dev/stderr",1)}function ar(e,t){var o="/",i=e;o&&(o=typeof o=="string"?o:Rt(o),i=e?Tn(o+"/"+e):o),e=un(!0,!0),i=Ti(i,e),t&&(typeof t=="string"&&(t=qn(t)),t.subarray||(t=new Uint8Array(t)),Wn(i,e|146),o=wn(i,577),gt(o,t,0,t.length,0),or(o),Wn(i,e))}function Ge(e,t,o){e=Tn("/dev/"+e);var i=un(!!t,!!o);Ge.Mb??(Ge.Mb=64);var I=Ge.Mb++<<8|0;At(I,{open(S){S.seekable=!1},close(){o?.buffer?.length&&o(10)},read(S,C,D,j){for(var Q=0,b=0;b<j;b++){try{var ae=t()}catch{throw new A(29)}if(ae===void 0&&!Q)throw new A(6);if(ae==null)break;Q++,C[D+b]=ae}return Q&&(S.node.atime=Date.now()),Q},write(S,C,D,j){for(var Q=0;Q<j;Q++)try{o(C[D+Q])}catch{throw new A(29)}return j&&(S.node.mtime=S.node.ctime=Date.now()),Q}}),Vn(e,i,I)}var Z={},J,ye,V;function en(e,t,o=!1){if(t.charAt(0)==="/")return t;if(e=e===-100?"/":ue(e).path,t.length==0){if(!o)throw new A(44);return e}return e+"/"+t}function $n(e,t){V[e>>2]=t.dev,V[e+4>>2]=t.mode,V[e+8>>2]=t.nlink,V[e+12>>2]=t.uid,V[e+16>>2]=t.gid,V[e+20>>2]=t.rdev,ye[e+24>>3]=BigInt(t.size),J[e+32>>2]=4096,J[e+36>>2]=t.blocks;var o=t.atime.getTime(),i=t.mtime.getTime(),I=t.ctime.getTime();return ye[e+40>>3]=BigInt(Math.floor(o/1e3)),V[e+48>>2]=o%1e3*1e3*1e3,ye[e+56>>3]=BigInt(Math.floor(i/1e3)),V[e+64>>2]=i%1e3*1e3*1e3,ye[e+72>>3]=BigInt(Math.floor(I/1e3)),V[e+80>>2]=I%1e3*1e3*1e3,ye[e+88>>3]=BigInt(t.ino),0}var Zn=void 0,On,zn=()=>{var e=J[+Zn>>2];return Zn+=4,e},Ct=0,ci=[0,31,60,91,121,152,182,213,244,274,305,335],li=[0,31,59,90,120,151,181,212,243,273,304,334],Er=e=>{pn=e,We||Ct>0||(f.onExit?.(e),Pe=!0),ne(e,new Sn(e))},gn={},bt={},Tr=()=>{if(!Ut){var e={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(globalThis.navigator?.language??"C").replace("-","_")+".UTF-8",_:M},t;for(t in bt)bt[t]===void 0?delete e[t]:e[t]=bt[t];var o=[];for(t in e)o.push(`${t}=${e[t]}`);Ut=o}return Ut},Ut,Qt,Dt;function Cn(e){var t="i32";switch(t.endsWith("*")&&(t="*"),t){case"i1":X[e]=0;break;case"i8":X[e]=0;break;case"i16":On[e>>1]=0;break;case"i32":J[e>>2]=0;break;case"i64":ye[e>>3]=BigInt(0);break;case"float":Qt[e>>2]=0;break;case"double":Dt[e>>3]=0;break;case"*":V[e>>2]=0;break;default:Xe(`invalid type for setValue: ${t}`)}}function De(e,t="i8"){switch(t.endsWith("*")&&(t="*"),t){case"i1":return X[e];case"i8":return X[e];case"i16":return On[e>>1];case"i32":return J[e>>2];case"i64":return ye[e>>3];case"float":return Qt[e>>2];case"double":return Dt[e>>3];case"*":return V[e>>2];default:Xe(`invalid type for getValue: ${t}`)}}var di=(e,t,o,i)=>{var I={string:Q=>{var b=0;if(Q!=null&&Q!==0){b=Te(Q)+1;var ae=rn(b);he(Q,re,ae,b),b=ae}return b},array:Q=>{var b=rn(Q.length);return X.set(Q,b),b}};e=f["_"+e];var S=[],C=0;if(i)for(var D=0;D<i.length;D++){var j=I[o[D]];j?(C||=Qn(),S[D]=j(i[D])):S[D]=i[D]}return o=e(...S),o=function(Q){return C&&Un(C),t==="string"?G(Q):t==="boolean"?!!Q:Q}(o)},cn=e=>{var t=Te(e)+1,o=et(t);return o&&he(e,re,o,t),o},Ft=[],nn,Jn=e=>{nn.delete(Ye.get(e)),Ye.set(e,null),Ft.push(e)},ur=e=>{var t=e.length;return[t%128|128,t>>7,...e]},fi={i:127,p:127,j:126,f:125,d:124,e:111},_r=e=>ur(Array.from(e,t=>fi[t])),bn=(e,t)=>{if(!nn){nn=new WeakMap;var o=Ye.length;if(nn)for(var i=0;i<0+o;i++){var I=Ye.get(i);I&&nn.set(I,i)}}if(o=nn.get(e)||0)return o;o=Ft.length?Ft.pop():Ye.grow(1);try{Ye.set(o,e)}catch(S){if(!(S instanceof TypeError))throw S;t=Uint8Array.of(0,97,115,109,1,0,0,0,1,...ur([1,96,..._r(t.slice(1)),..._r(t[0]==="v"?"":t[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),t=new WebAssembly.Module(t),t=new WebAssembly.Instance(t,{e:{f:e}}).exports.f,Ye.set(o,t)}return nn.set(e,o),o};N.length=4096,nr(x,"/"),we("/tmp"),we("/home"),we("/home/web_user"),function(){we("/dev"),At(259,{read:()=>0,write:(i,I,S,C)=>C,bb:()=>0}),Vn("/dev/null",259),fe(1280,St),fe(1536,Ae),Vn("/dev/tty",1280),Vn("/dev/tty1",1536);var e=new Uint8Array(1024),t=0,o=()=>(t||(s(e),t=e.byteLength),e[--t]);Ge("random",o),Ge("urandom",o),we("/dev/shm"),we("/dev/shm/tmp")}(),function(){we("/proc");var e=we("/proc/self");we("/proc/self/fd"),nr({gb(){var t=Zt(e,"fd",16895,73);return t.Ta={bb:x.Ta.bb},t.Ua={lookup(o,i){o=+i;var I=ue(o);return o={parent:null,gb:{Nb:"fake"},Ua:{readlink:()=>I.path},id:o+1},o.parent=o},readdir(){return Array.from(T.entries()).filter(([,o])=>o).map(([o])=>o.toString())}},t}},"/proc/self/fd")}(),f.noExitRuntime&&(We=f.noExitRuntime),f.print&&(me=f.print),f.printErr&&(de=f.printErr),f.wasmBinary&&(Qe=f.wasmBinary),f.thisProgram&&(M=f.thisProgram);var ln=f.preInit;if(ln)for(typeof ln=="function"&&(f.preInit=ln=[ln]);ln.length>0;)ln.shift()();f.stackSave=()=>Qn(),f.stackRestore=e=>Un(e),f.stackAlloc=e=>rn(e),f.cwrap=(e,t,o,i)=>{var I=!o||o.every(S=>S==="number"||S==="boolean");return t!=="string"&&I&&!i?f["_"+e]:(...S)=>di(e,t,o,S)},f.addFunction=bn,f.removeFunction=Jn,f.UTF8ToString=G,f.lengthBytesUTF8=Te,f.stringToNewUTF8=cn,f.writeArrayToMemory=(e,t)=>{X.set(e,t)};var et,tn,cr,lr,Un,rn,Qn,nt,Ye,Ii={a:(e,t,o,i)=>Xe(`Assertion failed: ${G(e)}, at: `+[t?G(t):"unknown filename",o,i?G(i):"unknown function"]),i:function(e,t){try{return e=G(e),Wn(e,t),0}catch(o){if(typeof Z>"u"||o.name!=="ErrnoError")throw o;return-o.Wa}},D:function(e,t,o){try{if(t=G(t),t=en(e,t),o&-8)return-28;var i=Ie(t,{jb:!0}).node;return i?(e="",o&4&&(e+="r"),o&2&&(e+="w"),o&1&&(e+="x"),e&&_n(i,e)?-2:0):-44}catch(I){if(typeof Z>"u"||I.name!=="ErrnoError")throw I;return-I.Wa}},j:function(e,t){try{var o=ue(e);return rr(o,o.node,t),0}catch(i){if(typeof Z>"u"||i.name!=="ErrnoError")throw i;return-i.Wa}},h:function(e){try{var t=ue(e);return Kn(t,t.node,{timestamp:Date.now(),Hb:!1}),0}catch(o){if(typeof Z>"u"||o.name!=="ErrnoError")throw o;return-o.Wa}},b:function(e,t,o){Zn=o;try{var i=ue(e);switch(t){case 0:var I=zn();if(I<0)break;for(;T[I];)I++;return ai(i,I).fd;case 1:case 2:return 0;case 3:return i.flags;case 4:return I=zn(),i.flags=i.flags&-289793|I&289792,0;case 12:return I=zn(),On[I+0>>1]=2,0;case 13:case 14:return 0}return-28}catch(S){if(typeof Z>"u"||S.name!=="ErrnoError")throw S;return-S.Wa}},g:function(e,t){try{var o=ue(e),i=o.node,I=o.Ta.$a;e=I?o:i,I??=i.Ua.$a,mt(I);var S=I(e);return $n(t,S)}catch(C){if(typeof Z>"u"||C.name!=="ErrnoError")throw C;return-C.Wa}},J:function(e,t){t=t<-9007199254740992||t>9007199254740992?NaN:Number(t);try{if(isNaN(t))return-22;var o=ue(e);if(t<0||!(o.flags&2097155))throw new A(28);return ir(o,o.node,t),0}catch(i){if(typeof Z>"u"||i.name!=="ErrnoError")throw i;return-i.Wa}},I:function(e,t){try{if(!t)return-28;var o=Te("/")+1;return t<o?-68:(he("/",re,e,t),o)}catch(i){if(typeof Z>"u"||i.name!=="ErrnoError")throw i;return-i.Wa}},F:()=>0,M:function(e,t){try{return e=G(e),$n(t,jn(e,!0))}catch(o){if(typeof Z>"u"||o.name!=="ErrnoError")throw o;return-o.Wa}},C:function(e,t,o){try{return t=G(t),t=en(e,t),we(t,o&-19),0}catch(i){if(typeof Z>"u"||i.name!=="ErrnoError")throw i;return-i.Wa}},L:function(e,t,o,i){try{t=G(t);var I=i&256;return t=en(e,t,i&4096),$n(o,I?jn(t,!0):jn(t))}catch(S){if(typeof Z>"u"||S.name!=="ErrnoError")throw S;return-S.Wa}},x:function(e,t,o,i){Zn=i;try{t=G(t),t=en(e,t);var I=i?zn():0;return o&64&&(I&=-19),wn(t,o,I).fd}catch(S){if(typeof Z>"u"||S.name!=="ErrnoError")throw S;return-S.Wa}},s:function(e,t,o,i){try{if(t=G(t),t=en(e,t),i<=0)return-28;var I=Ie(t).node;if(!I)throw new A(44);if(!I.Ua.readlink)throw new A(28);var S=I.Ua.readlink(I),C=Math.min(i,Te(S)),D=X[o+C];return he(S,re,o,i+1),X[o+C]=D,C}catch(j){if(typeof Z>"u"||j.name!=="ErrnoError")throw j;return-j.Wa}},r:function(e){try{return e=G(e),tr(e),0}catch(t){if(typeof Z>"u"||t.name!=="ErrnoError")throw t;return-t.Wa}},N:function(e,t){try{return e=G(e),$n(t,jn(e))}catch(o){if(typeof Z>"u"||o.name!=="ErrnoError")throw o;return-o.Wa}},o:function(e,t,o){try{if(t=G(t),t=en(e,t),o)if(o===512)tr(t);else return-28;else Ot(t);return 0}catch(i){if(typeof Z>"u"||i.name!=="ErrnoError")throw i;return-i.Wa}},n:function(e,t,o,i){try{i&=256,t=G(t),t=en(e,t,!0);var I=Date.now();if(o){let D=function(j){var Q=J[j+8>>2];return Q==1073741823?I:Q==1073741822?null:(V[j>>2]+J[j+4>>2]*4294967296)*1e3+Math.floor(Q/1e6)};var S=D(o),C=D(o+16)}else C=S=I;return(C??S)!==null&&ui(t,S,C,i),0}catch(D){if(typeof Z>"u"||D.name!=="ErrnoError")throw D;return-D.Wa}},w:()=>Xe(""),v:()=>{We=!1,Ct=0},A:function(e,t){if(e=e<-9007199254740992||e>9007199254740992?NaN:Number(e),e=new Date(e*1e3),isNaN(e.getTime()))return 1;J[t>>2]=e.getSeconds(),J[t+4>>2]=e.getMinutes(),J[t+8>>2]=e.getHours(),J[t+12>>2]=e.getDate(),J[t+16>>2]=e.getMonth(),J[t+20>>2]=e.getFullYear()-1900,J[t+24>>2]=e.getDay();var o=e.getFullYear();J[t+28>>2]=(o%4!==0||o%100===0&&o%400!==0?li:ci)[e.getMonth()]+e.getDate()-1|0,J[t+36>>2]=-(e.getTimezoneOffset()*60),o=new Date(e.getFullYear(),6,1).getTimezoneOffset();var i=new Date(e.getFullYear(),0,1).getTimezoneOffset();return J[t+32>>2]=(o!=i&&e.getTimezoneOffset()==Math.min(i,o))|0,0},y:function(e,t,o,i,I,S,C){I=I<-9007199254740992||I>9007199254740992?NaN:Number(I);try{var D=ue(i);if(t&2&&!(o&2)&&(D.flags&2097155)!==2)throw new A(2);if((D.flags&2097155)===1)throw new A(2);if(!D.Ta.qb)throw new A(43);if(!e)throw new A(28);var j=D.Ta.qb(D,e,I,t,o),Q=j.lc;return J[S>>2]=j.Ob,V[C>>2]=Q,0}catch(b){if(typeof Z>"u"||b.name!=="ErrnoError")throw b;return-b.Wa}},z:function(e,t,o,i,I,S){S=S<-9007199254740992||S>9007199254740992?NaN:Number(S);try{var C=ue(I);if(o&2){if((C.node.mode&61440)!==32768)throw new A(43);i&2||C.Ta.rb&&C.Ta.rb(C,re.subarray(e,e+t),S,t,i)}}catch(D){if(typeof Z>"u"||D.name!=="ErrnoError")throw D;return-D.Wa}},k:(e,t)=>{if(gn[e]&&(clearTimeout(gn[e].id),delete gn[e]),!t)return 0;var o=setTimeout(()=>{delete gn[e];var i=[e,performance.now()],I=lr;if(!Pe)try{I(...i)}catch(S){S instanceof Sn||S=="unwind"||ne(1,S)}finally{if(!(We||Ct>0))try{pn=i=pn,Er(i)}catch(S){S instanceof Sn||S=="unwind"||ne(1,S)}}},t);return gn[e]={id:o,zc:t},0},B:(e,t,o,i)=>{var I=new Date().getFullYear(),S=new Date(I,0,1).getTimezoneOffset();I=new Date(I,6,1).getTimezoneOffset(),V[e>>2]=Math.max(S,I)*60,J[t>>2]=+(S!=I),t=C=>{var D=Math.abs(C);return`UTC${C>=0?"-":"+"}${String(Math.floor(D/60)).padStart(2,"0")}${String(D%60).padStart(2,"0")}`},e=t(S),t=t(I),I<S?(he(e,re,o,17),he(t,re,i,17)):(he(e,re,i,17),he(t,re,o,17))},d:()=>Date.now(),p:()=>2147483648,c:()=>performance.now(),l:e=>{var t=re.length;if(e>>>=0,e>2147483648)return!1;for(var o=1;o<=4;o*=2){var i=t*(1+.2/o);i=Math.min(i,e+100663296);e:{i=(Math.min(2147483648,Math.ceil(Math.max(e,i)/65536)*65536)-nt.buffer.byteLength+65535)/65536|0;try{nt.grow(i),Mn();var I=1;break e}catch{}I=void 0}if(I)return!0}return!1},G:(e,t)=>{var o=0,i=0,I;for(I of Tr()){var S=t+o;V[e+i>>2]=S,o+=he(I,re,S,1/0)+1,i+=4}return 0},H:(e,t)=>{var o=Tr();V[e>>2]=o.length,e=0;for(var i of o)e+=Te(i)+1;return V[t>>2]=e,0},e:function(e){try{var t=ue(e);return or(t),0}catch(o){if(typeof Z>"u"||o.name!=="ErrnoError")throw o;return o.Wa}},m:function(e,t){try{var o=ue(e);return X[t]=o.tty?2:_e(o.mode)?3:(o.mode&61440)===40960?7:4,On[t+2>>1]=0,ye[t+8>>3]=BigInt(0),ye[t+16>>3]=BigInt(0),0}catch(i){if(typeof Z>"u"||i.name!=="ErrnoError")throw i;return i.Wa}},t:function(e,t,o,i){try{e:{var I=ue(e);e=t;for(var S,C=t=0;C<o;C++){var D=V[e>>2],j=V[e+4>>2];e+=8;try{var Q=I,b=D,ae=j,qe=S,Dn=X;if(ae<0||qe<0)throw new A(28);if(Q.fd===null)throw new A(8);if((Q.flags&2097155)===1)throw new A(8);if(_e(Q.node.mode))throw new A(31);if(!Q.Ta.read)throw new A(28);var tt=typeof qe<"u";if(!tt)qe=Q.position;else if(!Q.seekable)throw new A(70);var Fn=Q.Ta.read(Q,Dn,b,ae,qe);tt||(Q.position+=Fn);var on=Fn}catch(Oe){if(t>0&&Oe instanceof A&&(Oe.Wa==6||Oe.Wa==6))break;throw Oe}if(on<0){var rt=-1;break e}if(t+=on,on<j)break;typeof S<"u"&&(S+=on)}rt=t}return V[i>>2]=rt,0}catch(Oe){if(typeof Z>"u"||Oe.name!=="ErrnoError")throw Oe;return Oe.Wa}},E:function(e,t,o,i){t=t<-9007199254740992||t>9007199254740992?NaN:Number(t);try{if(isNaN(t))return 22;var I=ue(e);return sr(I,t,o),ye[i>>3]=BigInt(I.position),I.zb&&!t&&o===0&&(I.zb=null),0}catch(S){if(typeof Z>"u"||S.name!=="ErrnoError")throw S;return S.Wa}},K:function(e){try{var t=ue(e);return t.Ta?.fsync?.(t)}catch(o){if(typeof Z>"u"||o.name!=="ErrnoError")throw o;return o.Wa}},q:function(e,t,o,i){try{var I=ue(e);if(e=t,o==1)var S=gt(I,X,V[e>>2],V[e+4>>2]);else{for(var C=t=0,D=e;C<o;C++,D+=8)t+=V[D+4>>2];var j=new Uint8Array(t);for(C=D=0;C<o;C++,e+=8){var Q=V[e>>2],b=V[e+4>>2];j.set(re.subarray(Q,Q+b),D),D+=b}S=gt(I,j,0,t)}return V[i>>2]=S,0}catch(ae){if(typeof Z>"u"||ae.name!=="ErrnoError")throw ae;return ae.Wa}},u:Er,f:function(e){console.warn("sql.js: legacy function "+G(e)+"() is deprecated and will be disabled by default in the next major version. Initialize with useOldExtensionFunctions: false to use native SQLite functions. See https://github.com/sql-js/sql.js/pull/647")}};async function Li(){It();var e=f.setStatus;e&&(e("Running..."),await new Promise(t=>setTimeout(t,1)),setTimeout(e,1,"")),Pe||(f.noFSInit||m||_i(),kt.P(),P=!1,f.onRuntimeInitialized?.(),Gn())}var kt;return async function(){function e(i){return i=kt=i.exports,f._sqlite3_memory_used=i.R,f._sqlite3_free=i.S,f._sqlite3_value_text=i.T,f._sqlite3_prepare_v2=i.U,f._sqlite3_step=i.V,f._sqlite3_reset=i.W,f._sqlite3_exec=i.X,f._sqlite3_finalize=i.Y,f._sqlite3_column_name=i.Z,f._sqlite3_column_text=i._,f._sqlite3_column_type=i.$,f._sqlite3_errmsg=i.aa,f._sqlite3_backup_init=i.ba,f._sqlite3_backup_step=i.ca,f._sqlite3_backup_finish=i.da,f._sqlite3_clear_bindings=i.ea,f._sqlite3_value_blob=i.fa,f._sqlite3_value_bytes=i.ga,f._sqlite3_value_double=i.ha,f._sqlite3_value_int=i.ia,f._sqlite3_value_type=i.ja,f._sqlite3_result_blob=i.ka,f._sqlite3_result_double=i.la,f._sqlite3_result_error=i.ma,f._sqlite3_result_int=i.na,f._sqlite3_result_int64=i.oa,f._sqlite3_result_null=i.pa,f._sqlite3_result_text=i.qa,f._sqlite3_aggregate_context=i.ra,f._sqlite3_column_count=i.sa,f._sqlite3_data_count=i.ta,f._sqlite3_column_blob=i.ua,f._sqlite3_column_bytes=i.va,f._sqlite3_column_double=i.wa,f._sqlite3_bind_blob=i.xa,f._sqlite3_bind_double=i.ya,f._sqlite3_bind_int=i.za,f._sqlite3_bind_int64=i.Aa,f._sqlite3_bind_text=i.Ba,f._sqlite3_bind_parameter_index=i.Ca,f._sqlite3_sql=i.Da,f._sqlite3_normalized_sql=i.Ea,f._sqlite3_changes=i.Fa,f._sqlite3_close_v2=i.Ga,f._sqlite3_create_function_v2=i.Ha,f._sqlite3_update_hook=i.Ia,f._sqlite3_extended_errcode=i.Ja,f._sqlite3_open=i.Ka,et=f._malloc=i.La,tn=f._free=i.Ma,f._RegisterExtensionFunctions=i.Na,cr=i.Oa,lr=i.Pa,Un=i.Qa,rn=i.Ra,Qn=i.Sa,nt=i.O,Ye=i.Q,Mn(),kt}var t={a:Ii},o=f.instantiateWasm;return o?new Promise(i=>{o(t,I=>i(e(I)))}):(hn??=f.locateFile?f.locateFile("sql-wasm.wasm",H):H+"sql-wasm.wasm",function(i){return e(i.instance)}(await ht(t)))}().then(()=>Li()),u}),_)};E.exports=c,E.exports.default=c})(Qr);var Ho=Qr.exports;const Vo=Vi(Ho),jo="/KNOT-demo/assets/sql-wasm-Bu87Kycj.wasm",Wo=`PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS roles (
  key TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  permissions TEXT NOT NULL -- JSON array
);

CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  role TEXT NOT NULL REFERENCES roles(key),
  supervisor_id INTEGER REFERENCES users(id),
  password_hash TEXT NOT NULL,
  mfa_secret TEXT,
  mfa_enabled INTEGER NOT NULL DEFAULT 0,
  active INTEGER NOT NULL DEFAULT 1,
  failed_logins INTEGER NOT NULL DEFAULT 0,
  locked_until TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS sessions (
  id INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  token_hash TEXT NOT NULL UNIQUE,
  mfa_passed INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  last_seen TEXT NOT NULL DEFAULT (datetime('now')),
  expires_at TEXT NOT NULL,
  ip TEXT, user_agent TEXT,
  revoked_at TEXT
);

CREATE TABLE IF NOT EXISTS clients (
  id INTEGER PRIMARY KEY,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  id_number TEXT,
  birth_date TEXT,
  phone TEXT, email TEXT, address TEXT,
  referral_source TEXT,
  notes TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  version INTEGER NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_clients_idnum ON clients(id_number);

CREATE TABLE IF NOT EXISTS case_types (
  key TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  tracks TEXT NOT NULL -- JSON array of track types
);

CREATE TABLE IF NOT EXISTS insurance_companies (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  contact TEXT
);

CREATE TABLE IF NOT EXISTS cases (
  id INTEGER PRIMARY KEY,
  case_number TEXT NOT NULL UNIQUE,
  client_id INTEGER NOT NULL REFERENCES clients(id),
  case_type TEXT NOT NULL REFERENCES case_types(key),
  title TEXT,
  status TEXT NOT NULL DEFAULT 'open', -- open | closed
  event_date TEXT,
  event_description TEXT,
  insurance_company_id INTEGER REFERENCES insurance_companies(id),
  lead_lawyer_id INTEGER REFERENCES users(id),
  case_manager_id INTEGER REFERENCES users(id),
  referral_source TEXT,
  intake_call_notes TEXT,
  conflict_check_status TEXT NOT NULL DEFAULT 'pending', -- pending | clear | flagged
  conflict_check_notes TEXT,
  blocker TEXT,
  opened_at TEXT NOT NULL DEFAULT (date('now')),
  closed_at TEXT,
  last_activity_at TEXT NOT NULL DEFAULT (datetime('now')),
  version INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS case_members (
  case_id INTEGER NOT NULL REFERENCES cases(id),
  user_id INTEGER NOT NULL REFERENCES users(id),
  role_in_case TEXT,
  PRIMARY KEY (case_id, user_id)
);

CREATE TABLE IF NOT EXISTS parties (
  id INTEGER PRIMARY KEY,
  case_id INTEGER NOT NULL REFERENCES cases(id),
  track_id INTEGER REFERENCES case_tracks(id),
  kind TEXT NOT NULL, -- defendant | insurer | employer | medical_institution | driver | witness | other
  name TEXT NOT NULL,
  id_number TEXT,
  details TEXT
);
CREATE INDEX IF NOT EXISTS idx_parties_name ON parties(name);

CREATE TABLE IF NOT EXISTS workflow_templates (
  id INTEGER PRIMARY KEY,
  track_type TEXT NOT NULL,
  name TEXT NOT NULL,
  version TEXT NOT NULL,
  definition TEXT NOT NULL, -- JSON
  active INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS case_tracks (
  id INTEGER PRIMARY KEY,
  case_id INTEGER NOT NULL REFERENCES cases(id),
  track_type TEXT NOT NULL,
  name TEXT NOT NULL,
  counterparty TEXT,
  status TEXT NOT NULL DEFAULT 'active', -- active | closed
  opened_at TEXT NOT NULL DEFAULT (date('now')),
  closed_at TEXT,
  close_reason TEXT
);

CREATE TABLE IF NOT EXISTS workflow_instances (
  id INTEGER PRIMARY KEY,
  track_id INTEGER NOT NULL UNIQUE REFERENCES case_tracks(id),
  template_id INTEGER NOT NULL REFERENCES workflow_templates(id),
  template_version TEXT NOT NULL,
  started_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS workflow_stages (
  id INTEGER PRIMARY KEY,
  instance_id INTEGER NOT NULL REFERENCES workflow_instances(id),
  stage_key TEXT NOT NULL,
  name TEXT NOT NULL,
  order_index INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending', -- pending | active | completed | skipped
  entered_at TEXT,
  completed_at TEXT
);

CREATE TABLE IF NOT EXISTS case_events (
  id INTEGER PRIMARY KEY,
  case_id INTEGER NOT NULL REFERENCES cases(id),
  track_id INTEGER REFERENCES case_tracks(id),
  event_key TEXT NOT NULL,
  event_date TEXT NOT NULL,
  document_id INTEGER REFERENCES documents(id),
  notes TEXT,
  recorded_by INTEGER REFERENCES users(id),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS deadline_rules (
  rule_id TEXT PRIMARY KEY,
  data TEXT NOT NULL, -- JSON (see config/deadline-rules.json)
  status TEXT NOT NULL, -- verified | needs_review | internal_policy | disabled
  version INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_by INTEGER REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS deadlines (
  id INTEGER PRIMARY KEY,
  case_id INTEGER NOT NULL REFERENCES cases(id),
  track_id INTEGER REFERENCES case_tracks(id),
  rule_id TEXT REFERENCES deadline_rules(rule_id),
  name TEXT NOT NULL,
  kind TEXT NOT NULL, -- statutory | court_order | external | internal | best_practice
  status TEXT NOT NULL, -- pending_approval | active | needs_review | met | missed | cancelled
  due_date TEXT, -- NULL when calculation blocked
  trigger_event_id INTEGER REFERENCES case_events(id),
  trigger_date TEXT,
  calculation TEXT, -- JSON explanation
  certainty TEXT,
  source_text TEXT,
  requires_approval INTEGER NOT NULL DEFAULT 0,
  approved_by INTEGER REFERENCES users(id),
  approved_at TEXT,
  monitoring_only INTEGER NOT NULL DEFAULT 0,
  alerts TEXT, -- JSON array of days-before
  escalation TEXT,
  responsible_user_id INTEGER REFERENCES users(id),
  override_reason TEXT,
  override_document_id INTEGER REFERENCES documents(id),
  met_at TEXT, met_note TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  version INTEGER NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_deadlines_due ON deadlines(due_date, status);

CREATE TABLE IF NOT EXISTS deadline_history (
  id INTEGER PRIMARY KEY,
  deadline_id INTEGER NOT NULL REFERENCES deadlines(id),
  changed_by INTEGER REFERENCES users(id),
  changed_at TEXT NOT NULL DEFAULT (datetime('now')),
  action TEXT NOT NULL,
  old_value TEXT, new_value TEXT, reason TEXT
);

CREATE TABLE IF NOT EXISTS tasks (
  id INTEGER PRIMARY KEY,
  case_id INTEGER NOT NULL REFERENCES cases(id),
  track_id INTEGER REFERENCES case_tracks(id),
  stage_id INTEGER REFERENCES workflow_stages(id),
  title TEXT NOT NULL,
  description TEXT,
  assignee_id INTEGER REFERENCES users(id),
  created_by INTEGER REFERENCES users(id),
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  due_date TEXT,
  priority TEXT NOT NULL DEFAULT 'normal', -- low | normal | high | critical
  status TEXT NOT NULL DEFAULT 'open', -- open | in_progress | done | cancelled
  depends_on_task_id INTEGER REFERENCES tasks(id),
  requires_approval INTEGER NOT NULL DEFAULT 0,
  approved_by INTEGER REFERENCES users(id),
  completed_at TEXT,
  completion_note TEXT,
  source TEXT NOT NULL DEFAULT 'manual', -- template | rule | manual | system
  template_task_key TEXT,
  deadline_id INTEGER REFERENCES deadlines(id),
  notes TEXT,
  version INTEGER NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_tasks_assignee ON tasks(assignee_id, status);

CREATE TABLE IF NOT EXISTS documents (
  id INTEGER PRIMARY KEY,
  case_id INTEGER NOT NULL REFERENCES cases(id),
  track_id INTEGER REFERENCES case_tracks(id),
  stage_key TEXT,
  category TEXT NOT NULL,
  title TEXT NOT NULL,
  filename TEXT,
  mime TEXT,
  size INTEGER,
  storage_path TEXT,
  sha256 TEXT,
  is_medical INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'received', -- requested | received
  version_no INTEGER NOT NULL DEFAULT 1,
  parent_document_id INTEGER REFERENCES documents(id),
  tags TEXT,
  received_date TEXT,
  uploaded_by INTEGER REFERENCES users(id),
  uploaded_at TEXT NOT NULL DEFAULT (datetime('now')),
  deleted_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_documents_sha ON documents(case_id, sha256);

CREATE TABLE IF NOT EXISTS document_signatures (
  id INTEGER PRIMARY KEY,
  case_id INTEGER NOT NULL REFERENCES cases(id),
  doc_key TEXT NOT NULL, -- medical_waiver | power_of_attorney | fee_agreement
  name TEXT NOT NULL,
  document_id INTEGER REFERENCES documents(id),
  status TEXT NOT NULL DEFAULT 'not_generated', -- not_generated | generated | sent | viewed | signed | invalid
  sent_at TEXT, viewed_at TEXT, signed_at TEXT,
  is_valid INTEGER,
  needs_additional_signature INTEGER NOT NULL DEFAULT 0,
  storage_location TEXT,
  method TEXT, -- wet | electronic_simple | electronic_secure
  updated_by INTEGER REFERENCES users(id),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(case_id, doc_key)
);

CREATE TABLE IF NOT EXISTS medical_experts (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  specialty TEXT NOT NULL,
  phone TEXT, email TEXT, notes TEXT
);

CREATE TABLE IF NOT EXISTS case_experts (
  id INTEGER PRIMARY KEY,
  case_id INTEGER NOT NULL REFERENCES cases(id),
  track_id INTEGER REFERENCES case_tracks(id),
  expert_id INTEGER NOT NULL REFERENCES medical_experts(id),
  appointed_by TEXT NOT NULL, -- court | plaintiff | defendant | agreed
  appointed_at TEXT,
  opinion_due TEXT,
  opinion_received_at TEXT,
  fee REAL,
  notes TEXT
);

CREATE TABLE IF NOT EXISTS medical_reports (
  id INTEGER PRIMARY KEY,
  case_id INTEGER NOT NULL REFERENCES cases(id),
  case_expert_id INTEGER REFERENCES case_experts(id),
  document_id INTEGER REFERENCES documents(id),
  report_date TEXT,
  disability_percent REAL,
  summary TEXT
);

CREATE TABLE IF NOT EXISTS national_insurance_claims (
  id INTEGER PRIMARY KEY,
  case_id INTEGER NOT NULL REFERENCES cases(id),
  track_id INTEGER REFERENCES case_tracks(id),
  claim_type TEXT NOT NULL, -- injury_allowance | work_disability | other
  filed_at TEXT,
  branch TEXT,
  claim_number TEXT,
  status TEXT NOT NULL DEFAULT 'draft', -- draft | filed | approved | rejected | in_committee | appeal
  decision_date TEXT,
  disability_percent REAL,
  temporary INTEGER NOT NULL DEFAULT 0,
  notes TEXT
);

CREATE TABLE IF NOT EXISTS court_proceedings (
  id INTEGER PRIMARY KEY,
  case_id INTEGER NOT NULL REFERENCES cases(id),
  track_id INTEGER REFERENCES case_tracks(id),
  court TEXT NOT NULL,
  court_level TEXT, -- magistrate | district | labor
  proceeding_number TEXT,
  filed_at TEXT,
  judge TEXT,
  status TEXT NOT NULL DEFAULT 'active'
);

CREATE TABLE IF NOT EXISTS hearings (
  id INTEGER PRIMARY KEY,
  case_id INTEGER NOT NULL REFERENCES cases(id),
  track_id INTEGER REFERENCES case_tracks(id),
  proceeding_id INTEGER REFERENCES court_proceedings(id),
  kind TEXT NOT NULL, -- pretrial | evidence | committee | mediation | meeting | other
  starts_at TEXT NOT NULL,
  location TEXT,
  is_video INTEGER NOT NULL DEFAULT 0,
  notes TEXT
);

CREATE TABLE IF NOT EXISTS communications (
  id INTEGER PRIMARY KEY,
  case_id INTEGER REFERENCES cases(id),
  client_id INTEGER REFERENCES clients(id),
  channel TEXT NOT NULL, -- phone | sms | email | whatsapp | meeting | letter | portal
  direction TEXT NOT NULL DEFAULT 'outbound', -- inbound | outbound | internal
  subject TEXT,
  body TEXT,
  occurred_at TEXT NOT NULL DEFAULT (datetime('now')),
  user_id INTEGER REFERENCES users(id),
  is_client_update INTEGER NOT NULL DEFAULT 0,
  is_document_request INTEGER NOT NULL DEFAULT 0,
  follow_up_task_id INTEGER REFERENCES tasks(id)
);

CREATE TABLE IF NOT EXISTS emails (
  id INTEGER PRIMARY KEY,
  case_id INTEGER REFERENCES cases(id),
  source TEXT NOT NULL DEFAULT 'manual_import', -- manual_import | gmail | outlook
  message_id TEXT,
  from_addr TEXT, to_addr TEXT, subject TEXT,
  received_at TEXT,
  body_text TEXT,
  requires_action INTEGER NOT NULL DEFAULT 0,
  task_id INTEGER REFERENCES tasks(id),
  imported_by INTEGER REFERENCES users(id),
  imported_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS outbox (
  id INTEGER PRIMARY KEY,
  case_id INTEGER REFERENCES cases(id),
  channel TEXT NOT NULL,
  to_addr TEXT, subject TEXT, body TEXT,
  status TEXT NOT NULL DEFAULT 'draft', -- draft | approved | rejected
  created_by INTEGER REFERENCES users(id),
  approved_by INTEGER REFERENCES users(id),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS expenses (
  id INTEGER PRIMARY KEY,
  case_id INTEGER NOT NULL REFERENCES cases(id),
  track_id INTEGER REFERENCES case_tracks(id),
  kind TEXT NOT NULL, -- court_fee | expert_fee | medical_records | service | other
  amount REAL NOT NULL,
  date TEXT NOT NULL,
  paid_by TEXT NOT NULL DEFAULT 'office', -- office | client
  notes TEXT,
  document_id INTEGER REFERENCES documents(id)
);

CREATE TABLE IF NOT EXISTS fees (
  id INTEGER PRIMARY KEY,
  case_id INTEGER NOT NULL REFERENCES cases(id),
  track_id INTEGER REFERENCES case_tracks(id),
  fee_basis TEXT NOT NULL, -- percent_settlement | percent_judgment | nii_percent | fixed
  percent REAL,
  legal_cap_percent REAL,
  cap_source TEXT,
  amount REAL,
  notes TEXT
);

CREATE TABLE IF NOT EXISTS settlement_offers (
  id INTEGER PRIMARY KEY,
  case_id INTEGER NOT NULL REFERENCES cases(id),
  track_id INTEGER REFERENCES case_tracks(id),
  offered_by TEXT NOT NULL, -- defendant | plaintiff | court
  amount REAL NOT NULL,
  offered_at TEXT NOT NULL,
  expires_at TEXT,
  status TEXT NOT NULL DEFAULT 'pending', -- pending | accepted | rejected | countered | expired
  client_informed_at TEXT,
  client_decision TEXT,
  notes TEXT
);

CREATE TABLE IF NOT EXISTS notes (
  id INTEGER PRIMARY KEY,
  case_id INTEGER NOT NULL REFERENCES cases(id),
  user_id INTEGER REFERENCES users(id),
  body TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS notifications (
  id INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  case_id INTEGER REFERENCES cases(id),
  deadline_id INTEGER REFERENCES deadlines(id),
  task_id INTEGER REFERENCES tasks(id),
  kind TEXT NOT NULL,
  severity TEXT NOT NULL DEFAULT 'info', -- info | warning | critical
  title TEXT NOT NULL,
  body TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  read_at TEXT,
  dedupe_key TEXT UNIQUE
);
CREATE INDEX IF NOT EXISTS idx_notif_user ON notifications(user_id, read_at);

CREATE TABLE IF NOT EXISTS activity_logs (
  id INTEGER PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  action TEXT NOT NULL,
  entity TEXT,
  entity_id INTEGER,
  case_id INTEGER,
  details TEXT,
  ip TEXT,
  at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_activity_case ON activity_logs(case_id, at);

CREATE TRIGGER IF NOT EXISTS activity_logs_no_update BEFORE UPDATE ON activity_logs
BEGIN SELECT RAISE(ABORT, 'activity_logs is append-only'); END;
CREATE TRIGGER IF NOT EXISTS activity_logs_no_delete BEFORE DELETE ON activity_logs
BEGIN SELECT RAISE(ABORT, 'activity_logs is append-only'); END;

CREATE TABLE IF NOT EXISTS integrations (
  key TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  state TEXT NOT NULL, -- connected | requires_login | requires_authorization | unavailable | sync_error | simulation | manual
  detail TEXT,
  config TEXT,
  last_sync_at TEXT
);

CREATE TABLE IF NOT EXISTS saved_views (
  id INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  name TEXT NOT NULL,
  filters TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

-- ===== Visual pipeline (per-case, database-backed workflow graph) =====
CREATE TABLE IF NOT EXISTS pipeline_nodes (
  id INTEGER PRIMARY KEY,
  case_id INTEGER NOT NULL REFERENCES cases(id),
  track_id INTEGER REFERENCES case_tracks(id),
  stage_id INTEGER REFERENCES workflow_stages(id), -- link to a template legal stage (NULL for custom cubes)
  kind TEXT NOT NULL DEFAULT 'stage',             -- start | stage | decision | milestone | end
  title TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'pending',         -- pending | active | waiting | blocked | completed | skipped
  status_reason TEXT,
  assignee_id INTEGER REFERENCES users(id),
  due_date TEXT,
  required_docs TEXT NOT NULL DEFAULT '[]',       -- JSON array of document category keys
  completion_requirements TEXT,
  decision_question TEXT,
  x REAL NOT NULL DEFAULT 0,
  y REAL NOT NULL DEFAULT 0,
  entered_at TEXT, completed_at TEXT,
  completed_by INTEGER REFERENCES users(id),
  archived_at TEXT,
  created_by INTEGER REFERENCES users(id),
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  version INTEGER NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_pnodes_case ON pipeline_nodes(case_id);

CREATE TABLE IF NOT EXISTS pipeline_edges (
  id INTEGER PRIMARY KEY,
  case_id INTEGER NOT NULL REFERENCES cases(id),
  source_id INTEGER NOT NULL REFERENCES pipeline_nodes(id),
  target_id INTEGER NOT NULL REFERENCES pipeline_nodes(id),
  label TEXT,
  taken INTEGER,                                  -- for decision branches: 1 chosen, 0 not chosen, NULL undecided
  archived_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_pedges_case ON pipeline_edges(case_id);

CREATE TABLE IF NOT EXISTS pipeline_templates (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  case_type TEXT,
  description TEXT,
  definition TEXT NOT NULL,                       -- JSON {nodes:[...], edges:[...]}
  source_case_id INTEGER REFERENCES cases(id),
  created_by INTEGER REFERENCES users(id),
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  archived_at TEXT
);
`,$o=`{
  "_comment": "מפת מקורות משפטיים. כל כלל מועד מפנה למקור לפי id. נוסחים נבדקו ב-29.11.2026 מול הנוסח המשולב בוויקיטקסט (ספר החוקים הפתוח) ומול אתרים רשמיים. לפני הפעלה בסביבת אמת יש לאמת מול רשומות/נבו.",
  "sources": [
    {"id": "CPR2018", "title": "תקנות סדר הדין האזרחי, התשע\\"ט-2018", "url": "https://he.wikisource.org/wiki/תקנות_סדר_הדין_האזרחי", "kind": "regulation", "rank": 2, "retrieved": "2026-11-29", "notes": "בתוקף מ-1.1.2021 (תקנה 180). נוסח משולב כולל תיקונים עד תשפ\\"ה."},
    {"id": "PLTD", "title": "חוק פיצויים לנפגעי תאונות דרכים, התשל\\"ה-1975", "url": "https://he.wikisource.org/wiki/חוק_פיצויים_לנפגעי_תאונות_דרכים", "kind": "statute", "rank": 1, "retrieved": "2026-11-29"},
    {"id": "PLTD_EXPERTS", "title": "תקנות פיצויים לנפגעי תאונות דרכים (מומחים), התשמ\\"ז-1986", "url": "https://www.btl.gov.il/Laws1/02_0054_100004.pdf", "kind": "regulation", "rank": 1, "retrieved": "2026-11-29", "notes": "נוסח באתר המוסד לביטוח לאומי, כולל תיקוני 1990 ו-2009. לא ברור אם זה נוסח משולב עדכני."},
    {"id": "HITYASHNUT", "title": "חוק ההתיישנות, התשי\\"ח-1958", "url": "https://he.wikisource.org/wiki/חוק_ההתיישנות", "kind": "statute", "rank": 1, "retrieved": "2026-11-29", "notes": "כולל תיקון 8 (חרבות ברזל, סעיף 15א) ותיקון 10 (תשפ\\"ו)."},
    {"id": "NEZIKIN", "title": "פקודת הנזיקין [נוסח חדש]", "url": "https://he.wikisource.org/wiki/פקודת_הנזיקין", "kind": "statute", "rank": 1, "retrieved": "2026-11-29"},
    {"id": "BITL", "title": "חוק הביטוח הלאומי [נוסח משולב], התשנ\\"ה-1995", "url": "https://he.wikisource.org/wiki/חוק_הביטוח_הלאומי", "kind": "statute", "rank": 1, "retrieved": "2026-11-29"},
    {"id": "BITL_DARGA", "title": "תקנות הביטוח הלאומי (קביעת דרגת נכות לנפגעי עבודה), התשט\\"ז-1956", "url": "https://he.wikisource.org/wiki/תקנות_הביטוח_הלאומי_(קביעת_דרגת_נכות_לנפגעי_עבודה)", "kind": "regulation", "rank": 1, "retrieved": "2026-11-29", "notes": "תקנה 27 תוקנה בתשפ\\"ו. נדרש אימות נוסח עדכני."},
    {"id": "LABOR_CPR", "title": "תקנות בית הדין לעבודה (סדרי דין), התשנ\\"ב-1991", "url": "https://he.wikisource.org/wiki/תקנות_בית_הדין_לעבודה_(סדרי_דין)", "kind": "regulation", "rank": 2, "retrieved": "2026-11-29"},
    {"id": "PARSHANUT", "title": "חוק הפרשנות, התשמ\\"א-1981 - סעיף 10", "url": "https://he.wikisource.org/wiki/חוק_הפרשנות", "kind": "statute", "rank": 1, "retrieved": "2026-11-29"},
    {"id": "PEGAROT", "title": "תקנות בתי המשפט (פגרות), התשמ\\"ג-1983", "url": "https://he.wikisource.org/wiki/תקנות_בתי_המשפט_(פגרות)", "kind": "regulation", "rank": 2, "retrieved": "2026-11-29"},
    {"id": "PATIENT", "title": "חוק זכויות החולה, התשנ\\"ו-1996 - סעיף 18", "url": "https://he.wikisource.org/wiki/חוק_זכויות_החולה", "kind": "statute", "rank": 1, "retrieved": "2026-11-29"},
    {"id": "ESIGN", "title": "חוק חתימה אלקטרונית, התשס\\"א-2001", "url": "https://he.wikisource.org/wiki/חוק_חתימה_אלקטרונית", "kind": "statute", "rank": 1, "retrieved": "2026-11-29"},
    {"id": "PRIVACY_SEC", "title": "תקנות הגנת הפרטיות (אבטחת מידע), התשע\\"ז-2017", "url": "https://he.wikisource.org/wiki/תקנות_הגנת_הפרטיות_(אבטחת_מידע)", "kind": "regulation", "rank": 1, "retrieved": "2026-11-29"},
    {"id": "PRIVACY_A13", "title": "חוק הגנת הפרטיות, התשמ\\"א-1981, לרבות תיקון 13 (בתוקף מ-14.8.2025)", "url": "https://www.chamber.org.il/serviceslobby/legal/74023/164240/", "kind": "secondary", "rank": 8, "retrieved": "2026-11-29", "notes": "מועד התחילה אומת ממקורות משניים בלבד. יש לאמת מול הרשות להגנת הפרטיות."},
    {"id": "NII_WORK_CLAIM", "title": "המוסד לביטוח לאומי - הגשת תביעה לדמי פגיעה", "url": "https://www.btl.gov.il/benefits/Work_Injury/%d7%93%d7%9e%d7%99%20%d7%a4%d7%92%d7%99%d7%a2%d7%94/Pages/%d7%90%d7%95%d7%a4%d7%9f%20%d7%94%d7%92%d7%a9%d7%aa%20%d7%aa%d7%91%d7%99%d7%a2%d7%94%20%d7%9c%d7%93%d7%9e%d7%99%20%d7%a4%d7%92%d7%99%d7%a2%d7%94.aspx", "kind": "official_guidance", "rank": 5, "retrieved": "2026-11-29", "notes": "טופס 211, טופס 250 (שכיר), 283 (עצמאי). בתאונת דרכים: לצרף דוח משטרה, תעודת ביטוח והעתק תביעה למבטח."},
    {"id": "KOLZCHUT_NII_APPEAL", "title": "כל זכות - ערעור על החלטת המוסד לביטוח לאומי", "url": "https://www.kolzchut.org.il/he/ערעור_על_החלטת_המוסד_לביטוח_לאומי", "kind": "secondary", "rank": 8, "retrieved": "2026-11-29", "notes": "מקור משני. אינו מצטט תקנות."},
    {"id": "NETHAMISHPAT_API", "title": "הנהלת בתי המשפט - מענה לבקשת חופש מידע 225 (31.7.2025) ומסמך 'הגדרות ממשק עם בתי תוכנה' גרסה 2.4.20", "url": "https://www.gov.il/BlobFolder/dynamiccollectorresultitem/info225/he/info225.pdf", "kind": "official", "rank": 4, "retrieved": "2026-11-29", "notes": "ממשק XML (asmx) לקריאה בלבד, דורש כרטיס חכם ועו\\"ד מייצג פעיל בתיק. מסמך טכני: https://www.gov.il/BlobFolder/dynamiccollectorresultitem/info225/he/att225.1.pdf"},
    {"id": "IBA_AI", "title": "לשכת עורכי הדין - חוות דעת אתיקה מורחבת בנושא שימוש ב-AI (ספטמבר 2026, לפי סיכום Pearl Cohen)", "url": "https://www.pearlcohen.com/israel-bar-association-issues-an-expanded-ethics-opinion-on-lawyers-use-of-ai/", "kind": "secondary", "rank": 7, "retrieved": "2026-11-29", "notes": "יש לקרוא את חוות הדעת המקורית באתר הלשכה."},
    {"id": "LEGAL_VENDOR", "title": "Legal (ליגל) - תוכנה לניהול משרד עו\\"ד - עמוד נט המשפט", "url": "https://legaloffice.co.il/he/91/39", "kind": "vendor", "rank": 9, "retrieved": "2026-11-29", "notes": "לא נמצא תיעוד API ציבורי."}
  ]
}
`,Zo=`{
  "_comment": "קטלוג כללי מועדים. זהו מקור האמת של מנוע המועדים. כלל בסטטוס needs_review לא מייצר מועד אוטומטי, אלא משימת בדיקה לעורך דין. deadlineKind: statutory (חוק/תקנות), court_order (החלטת בית משפט), external (גורם חיצוני), internal (נוהל משרד), best_practice (המלצה).",
  "version": "2026-11-29.1",
  "adjustmentsLegend": {
    "excludeFirstDay": "חוק הפרשנות 10(א): היום הקובע אינו נמנה בתקופה בימים",
    "sameDayOfMonth": "חוק הפרשנות 10(ב): תקופה בחודשים/שנים מסתיימת ביום שמספרו כמספר יום האירוע, ואם אין יום כזה - ביום האחרון בחודש",
    "lastDayRestExtends": "חוק הפרשנות 10(ג): ימי מנוחה נמנים, אלא אם הם הימים האחרונים בתקופה. המערכת מעבירה את היום האחרון ליום העבודה הבא ומציגה זאת",
    "fridayAsRecessIfLast": "תקנות בתי המשפט (פגרות) 4: יום ו' נחשב יום פגרה אם הוא היום האחרון לפתיחת הליך או לפעולה בהליך בבית משפט",
    "excludeCourtRecess": "תקסד\\"א 179(ב): תקופת פגרה של בית המשפט אינה נמנית במועדים לפי התקנות או שקבע בית המשפט, זולת אם הורה אחרת. חל רק על מועדים דיוניים, לא על התיישנות",
    "warFreeze": "חוק ההתיישנות 15א: התקופה 7.10.2023 עד 6.4.2024 אינה נמנית בתקופת התיישנות שלא הסתיימה ערב 25.1.2024",
    "minorityTolling": "חוק ההתיישנות 10: הזמן שעד גיל 18 אינו נמנה"
  },
  "rules": [
    {
      "id": "PRESC_TORT_7Y",
      "name": "התיישנות תביעת נזיקין (נזק גוף) - 7 שנים",
      "caseTypes": ["road", "work", "medmal", "road_work"],
      "tracks": ["tort_pltd", "tort_employer", "tort_medmal"],
      "trigger": "cause_of_action_date",
      "triggerLabel": "יום היווצרות עילת התביעה (ברוב המקרים יום התאונה; ברשלנות רפואית ראו כלל גילוי)",
      "offset": {"amount": 7, "unit": "years"},
      "adjustments": ["sameDayOfMonth", "minorityTolling", "warFreeze", "lastDayRestExtends", "fridayAsRecessIfLast"],
      "deadlineKind": "statutory",
      "status": "verified",
      "certainty": "high",
      "sources": [{"source": "HITYASHNUT", "section": "סעיפים 2, 5(1), 6, 10, 15א, 16"}, {"source": "NEZIKIN", "section": "סעיף 89"}],
      "requiresLawyerApproval": true,
      "alertsDaysBefore": [365, 180, 90, 60, 30, 14, 7, 3, 1],
      "escalation": "partner",
      "exceptions": "קטינות (10), ליקוי נפשי (11), התנהגות פסולה של נתבע (7), הודאה בזכות (9), תובענה שנדחתה (15), חרבות ברזל (15א), תקופה מוסכמת (19). כל אלה דורשים הכרעת עו\\"ד.",
      "consequence": "טענת התיישנות שנטענה בהזדמנות הראשונה מביאה לכך שבית המשפט לא יזדקק לתובענה (סעיף 2-3). הזכות עצמה אינה בטלה.",
      "extension": "אין הארכה שיפוטית. השעיה/עיכוב רק לפי עילות החוק.",
      "proofDocument": "מסמך המעיד על מועד האירוע (דוח משטרה, תיעוד רפואי ראשוני, טופס 250)",
      "notes": "התחלת מרוץ בתאונת דרכים לפי פקודת הנזיקין 89 כפי שהוחלה בסעיף 4 לחוק הפלת\\"ד."
    },
    {
      "id": "PRESC_MEDMAL_DISCOVERY",
      "name": "התיישנות ברשלנות רפואית - נזק שלא התגלה (גילוי מאוחר) ותקרת 10 שנים",
      "caseTypes": ["medmal"],
      "tracks": ["tort_medmal"],
      "trigger": "damage_discovery_date",
      "triggerLabel": "יום גילוי הנזק / העובדות המהוות את העילה",
      "offset": {"amount": 7, "unit": "years"},
      "adjustments": ["sameDayOfMonth", "minorityTolling", "warFreeze", "lastDayRestExtends"],
      "deadlineKind": "statutory",
      "status": "needs_review",
      "certainty": "medium",
      "sources": [{"source": "NEZIKIN", "section": "סעיף 89(2): מיום גילוי הנזק, אך לא יאוחר מ-10 שנים מיום אירוע הנזק"}, {"source": "HITYASHNUT", "section": "סעיף 8 (התיישנות שלא מדעת)"}],
      "requiresLawyerApproval": true,
      "alertsDaysBefore": [365, 180, 90, 30],
      "escalation": "partner",
      "exceptions": "קביעת מועד הגילוי היא שאלה משפטית-עובדתית. היחס בין תקרת 10 השנים לבין עיכוב קטינות שנוי בפסיקה ודורש הכרעת עו\\"ד.",
      "consequence": "כמו בהתיישנות רגילה.",
      "extension": "אין.",
      "proofDocument": "תיעוד רפואי המראה מתי התגלה הנזק",
      "notes": "המערכת מחשבת גם את תקרת 10 השנים מיום אירוע הנזק ומציגה את המוקדם, אך לא תאשר אוטומטית."
    },
    {
      "id": "DEFENSE_60",
      "name": "הגשת כתב הגנה על ידי הנתבע - 60 יום",
      "caseTypes": ["road", "work", "road_work"],
      "tracks": ["tort_pltd", "tort_employer"],
      "trigger": "claim_served",
      "triggerLabel": "מועד המצאת כתב התביעה לנתבע (לפי אישור המסירה)",
      "offset": {"amount": 60, "unit": "days"},
      "adjustments": ["excludeFirstDay", "excludeCourtRecess", "lastDayRestExtends", "fridayAsRecessIfLast"],
      "deadlineKind": "statutory",
      "status": "verified",
      "certainty": "high",
      "sources": [{"source": "CPR2018", "section": "תקנה 9(ב), 179, 130"}],
      "requiresLawyerApproval": false,
      "alertsDaysBefore": [7, 1],
      "escalation": "lawyer",
      "monitoringOnly": true,
      "exceptions": "בית המשפט רשאי להאריך. נתבע מרובים: לכל נתבע מועד לפי המצאה אליו.",
      "consequence": "אם לא הוגש: אפשר לבקש פסק דין בהעדר הגנה (תקנה 130). המערכת יוצרת משימה לשקילת בקשה.",
      "extension": "כן, בהחלטת בית משפט.",
      "proofDocument": "אישור מסירה / אישור המצאה אלקטרונית",
      "notes": "זהו מועד של הצד שכנגד. למשרד התובע הוא מועד מעקב."
    },
    {
      "id": "DEFENSE_MEDMAL_120",
      "name": "הגשת כתב הגנה בתביעת רשלנות רפואית - 120 יום",
      "caseTypes": ["medmal"],
      "tracks": ["tort_medmal"],
      "trigger": "claim_served",
      "triggerLabel": "מועד המצאת כתב התביעה לנתבע",
      "offset": {"amount": 120, "unit": "days"},
      "adjustments": ["excludeFirstDay", "excludeCourtRecess", "lastDayRestExtends", "fridayAsRecessIfLast"],
      "deadlineKind": "statutory",
      "status": "verified",
      "certainty": "high",
      "sources": [{"source": "CPR2018", "section": "תקנה 9(ב)"}],
      "requiresLawyerApproval": false,
      "alertsDaysBefore": [14, 1],
      "escalation": "lawyer",
      "monitoringOnly": true,
      "exceptions": "בית המשפט רשאי להאריך.",
      "consequence": "פסק דין בהעדר הגנה אפשרי (תקנה 130).",
      "extension": "כן.",
      "proofDocument": "אישור מסירה"
    },
    {
      "id": "REPLY_14",
      "name": "כתב תשובה (רשות) - 14 יום",
      "caseTypes": ["road", "work", "medmal", "road_work"],
      "tracks": ["tort_pltd", "tort_employer", "tort_medmal"],
      "trigger": "defense_served",
      "triggerLabel": "מועד המצאת כתב ההגנה לתובע",
      "offset": {"amount": 14, "unit": "days"},
      "adjustments": ["excludeFirstDay", "excludeCourtRecess", "lastDayRestExtends", "fridayAsRecessIfLast"],
      "deadlineKind": "statutory",
      "status": "verified",
      "certainty": "high",
      "sources": [{"source": "CPR2018", "section": "תקנה 18"}],
      "requiresLawyerApproval": true,
      "alertsDaysBefore": [7, 3, 1],
      "escalation": "lawyer",
      "exceptions": "כתב תשובה אינו חובה. לא הוגש - רואים את התובע כמכחיש.",
      "consequence": "אובדן הזכות להגיש כתב תשובה. 'כתב הטענות האחרון' = המוקדם מבין כתב תשובה או חלוף המועד.",
      "extension": "כן, בהחלטה.",
      "proofDocument": "אישור המצאת כתב ההגנה"
    },
    {
      "id": "PRELIM_DISCUSSION_30",
      "name": "דיון מקדמי בין בעלי הדין - 30 יום",
      "caseTypes": ["road", "work", "medmal", "road_work"],
      "tracks": ["tort_pltd", "tort_employer", "tort_medmal"],
      "trigger": "last_pleading",
      "triggerLabel": "מועד המצאת כתב הטענות האחרון",
      "offset": {"amount": 30, "unit": "days"},
      "adjustments": ["excludeFirstDay", "excludeCourtRecess", "lastDayRestExtends"],
      "deadlineKind": "statutory",
      "status": "verified",
      "certainty": "high",
      "sources": [{"source": "CPR2018", "section": "תקנות 35-36, 38"}],
      "requiresLawyerApproval": false,
      "alertsDaysBefore": [14, 7, 3],
      "escalation": "lawyer",
      "exceptions": "לא חל על בעל דין שאינו מיוצג.",
      "consequence": "תקנה 38 - סנקציות על אי מילוי.",
      "extension": "בית המשפט.",
      "proofDocument": "פרוטוקול/סיכום דיון מקדמי, טופס 4"
    },
    {
      "id": "QUESTIONNAIRE_SEND_30",
      "name": "משלוח שאלון לצד שכנגד - עד 30 יום",
      "caseTypes": ["road", "work", "medmal", "road_work"],
      "tracks": ["tort_pltd", "tort_employer", "tort_medmal"],
      "trigger": "last_pleading",
      "triggerLabel": "מועד הגשת כתב הטענות האחרון",
      "offset": {"amount": 30, "unit": "days"},
      "adjustments": ["excludeFirstDay", "excludeCourtRecess", "lastDayRestExtends"],
      "deadlineKind": "statutory",
      "status": "verified",
      "certainty": "high",
      "sources": [{"source": "CPR2018", "section": "תקנה 56(א)-(ב)"}],
      "requiresLawyerApproval": true,
      "alertsDaysBefore": [14, 7, 3, 1],
      "escalation": "lawyer",
      "exceptions": "מגבלה: עד 25 שאלות כולל שאלות משנה. 50 שאלות רק בתובענת נזק גוף/פלת\\"ד שהוגשה לבית משפט מחוזי (או סעד כספי מעל 2.5 מיליון ש\\"ח במחוזי). בית המשפט רשאי לקבוע מועד אחר.",
      "consequence": "אובדן הזכות לשלוח שאלון ללא היתר.",
      "extension": "בית המשפט.",
      "proofDocument": "אישור משלוח השאלון"
    },
    {
      "id": "QUESTIONNAIRE_ANSWER_30",
      "name": "מענה לשאלון בתצהיר - 30 יום",
      "caseTypes": ["road", "work", "medmal", "road_work"],
      "tracks": ["tort_pltd", "tort_employer", "tort_medmal"],
      "trigger": "questionnaire_received",
      "triggerLabel": "מועד מסירת השאלון לנו",
      "offset": {"amount": 30, "unit": "days"},
      "adjustments": ["excludeFirstDay", "excludeCourtRecess", "lastDayRestExtends"],
      "deadlineKind": "statutory",
      "status": "verified",
      "certainty": "high",
      "sources": [{"source": "CPR2018", "section": "תקנה 56(א)"}],
      "requiresLawyerApproval": true,
      "alertsDaysBefore": [14, 7, 3, 1],
      "escalation": "partner",
      "exceptions": "בית המשפט רשאי לקבוע מועד אחר.",
      "consequence": "תקנה 60 - סנקציות על אי מילוי הוראות גילוי ושאלונים.",
      "extension": "בית המשפט.",
      "proofDocument": "תצהיר תשובות חתום + אישור המצאה"
    },
    {
      "id": "DISCLOSURE_30",
      "name": "תצהיר גילוי מסמכים - 30 יום",
      "caseTypes": ["road", "work", "medmal", "road_work"],
      "tracks": ["tort_pltd", "tort_employer", "tort_medmal"],
      "trigger": "last_pleading",
      "triggerLabel": "מועד הגשת כתב הטענות האחרון",
      "offset": {"amount": 30, "unit": "days"},
      "adjustments": ["excludeFirstDay", "excludeCourtRecess", "lastDayRestExtends"],
      "deadlineKind": "statutory",
      "status": "verified",
      "certainty": "high",
      "sources": [{"source": "CPR2018", "section": "תקנה 57"}],
      "requiresLawyerApproval": true,
      "alertsDaysBefore": [14, 7, 3, 1],
      "escalation": "partner",
      "exceptions": "בית המשפט רשאי לקבוע מועד אחר.",
      "consequence": "תקנה 60.",
      "extension": "בית המשפט.",
      "proofDocument": "תצהיר גילוי מסמכים חתום"
    },
    {
      "id": "INSPECTION_30",
      "name": "השלמת עיון במסמכים - 30 יום",
      "caseTypes": ["road", "work", "medmal", "road_work"],
      "tracks": ["tort_pltd", "tort_employer", "tort_medmal"],
      "trigger": "disclosure_exchanged",
      "triggerLabel": "מועד החלפת תצהירי גילוי מסמכים",
      "offset": {"amount": 30, "unit": "days"},
      "adjustments": ["excludeFirstDay", "excludeCourtRecess", "lastDayRestExtends"],
      "deadlineKind": "statutory",
      "status": "verified",
      "certainty": "high",
      "sources": [{"source": "CPR2018", "section": "תקנה 58"}],
      "requiresLawyerApproval": false,
      "alertsDaysBefore": [7, 3],
      "escalation": "lawyer",
      "exceptions": "בית המשפט רשאי לקבוע מועד אחר.",
      "consequence": "תקנה 60.",
      "extension": "בית המשפט.",
      "proofDocument": "תיעוד העיון"
    },
    {
      "id": "PRETRIAL_REPORT_20",
      "name": "דיווח לבית המשפט על הדיון המקדמי (טופס 4) - 20 יום לפני קדם משפט ראשון",
      "caseTypes": ["road", "work", "medmal", "road_work"],
      "tracks": ["tort_pltd", "tort_employer", "tort_medmal"],
      "trigger": "first_pretrial_date",
      "triggerLabel": "מועד ישיבת קדם המשפט הראשונה (ספירה לאחור)",
      "offset": {"amount": -20, "unit": "days"},
      "adjustments": ["excludeCourtRecess", "backwardRestEarlier"],
      "deadlineKind": "statutory",
      "status": "verified",
      "certainty": "medium",
      "sources": [{"source": "CPR2018", "section": "תקנה 36"}],
      "requiresLawyerApproval": true,
      "alertsDaysBefore": [14, 7, 3, 1],
      "escalation": "lawyer",
      "exceptions": "אופן חישוב מועד 'לפני' כשהיום יוצא ביום מנוחה או בפגרה אינו מוסדר במפורש. המערכת מקדימה ליום העבודה הקודם (הגישה השמרנית) ומסמנת.",
      "consequence": "תקנה 38.",
      "extension": "בית המשפט.",
      "proofDocument": "טופס 4 שהוגש"
    },
    {
      "id": "WITNESS_LIST_PLAINTIFF_20",
      "name": "רשימת עדים מטעם התובע - 20 יום לפני קדם משפט ראשון",
      "caseTypes": ["road", "work", "medmal", "road_work"],
      "tracks": ["tort_pltd", "tort_employer", "tort_medmal"],
      "trigger": "first_pretrial_date",
      "triggerLabel": "מועד ישיבת קדם המשפט הראשונה (ספירה לאחור)",
      "offset": {"amount": -20, "unit": "days"},
      "adjustments": ["excludeCourtRecess", "backwardRestEarlier"],
      "deadlineKind": "statutory",
      "status": "verified",
      "certainty": "medium",
      "sources": [{"source": "CPR2018", "section": "תקנה 62"}],
      "requiresLawyerApproval": true,
      "alertsDaysBefore": [14, 7, 3, 1],
      "escalation": "lawyer",
      "exceptions": "כמו בכלל הקודם לגבי ספירה לאחור.",
      "consequence": "עלול לפגוע ביכולת להעיד עדים.",
      "extension": "בית המשפט.",
      "proofDocument": "רשימת העדים שהוגשה"
    },
    {
      "id": "COUNTER_MED_OPINION_60",
      "name": "חוות דעת רפואית נגדית של התובע - 60 יום",
      "caseTypes": ["work", "medmal"],
      "tracks": ["tort_employer", "tort_medmal"],
      "trigger": "defendant_med_opinion_served",
      "triggerLabel": "מועד המצאת חוות הדעת הרפואית שצורפה לכתב ההגנה",
      "offset": {"amount": 60, "unit": "days"},
      "adjustments": ["excludeFirstDay", "excludeCourtRecess", "lastDayRestExtends"],
      "deadlineKind": "statutory",
      "status": "verified",
      "certainty": "high",
      "sources": [{"source": "CPR2018", "section": "תקנה 87(ג)"}],
      "requiresLawyerApproval": true,
      "alertsDaysBefore": [30, 14, 7, 3, 1],
      "escalation": "partner",
      "exceptions": "לא חל בתביעות פלת\\"ד שבהן מתמנה מומחה מטעם בית המשפט (חוק הפלת\\"ד 6א; תקנות המומחים). בית המשפט רשאי לקבוע זמן אחר.",
      "consequence": "חוות דעת נוספות רק באישור בית המשפט (87(ט)).",
      "extension": "בית המשפט.",
      "proofDocument": "חוות הדעת הנגדית + אישור הגשה"
    },
    {
      "id": "COURT_EXPERT_OPINION_60",
      "name": "הגשת חוות דעת מומחה מטעם בית המשפט - 60 יום",
      "caseTypes": ["road", "road_work", "work", "medmal"],
      "tracks": ["tort_pltd", "tort_employer", "tort_medmal"],
      "trigger": "court_expert_appointment_known",
      "triggerLabel": "היום שבו נודע למומחה על המינוי",
      "offset": {"amount": 60, "unit": "days"},
      "adjustments": ["excludeFirstDay", "excludeCourtRecess"],
      "deadlineKind": "external",
      "status": "verified",
      "certainty": "medium",
      "sources": [{"source": "CPR2018", "section": "תקנה 91(א)"}],
      "requiresLawyerApproval": false,
      "monitoringOnly": true,
      "alertsDaysBefore": [7],
      "escalation": "lawyer",
      "exceptions": "בית המשפט רשאי לקבוע מועד אחר. בפלת\\"ד חלות גם תקנות המומחים, שגוברות ככל שיש סתירה (תקנה 88(א) 'בלי לגרוע').",
      "consequence": "משימת מעקב ופנייה לבית המשפט.",
      "extension": "בית המשפט.",
      "proofDocument": "החלטת מינוי"
    },
    {
      "id": "EXPERT_CLARIFICATION_14",
      "name": "בקשת רשות לשאלות הבהרה למומחה בית המשפט - 14 יום",
      "caseTypes": ["road", "road_work", "work", "medmal"],
      "tracks": ["tort_pltd", "tort_employer", "tort_medmal"],
      "trigger": "court_expert_opinion_received",
      "triggerLabel": "מועד קבלת חוות דעת המומחה",
      "offset": {"amount": 14, "unit": "days"},
      "adjustments": ["excludeFirstDay", "excludeCourtRecess", "lastDayRestExtends", "fridayAsRecessIfLast"],
      "deadlineKind": "statutory",
      "status": "verified",
      "certainty": "high",
      "sources": [{"source": "CPR2018", "section": "תקנה 91(ג)"}, {"source": "PLTD", "section": "סעיף 6א(ב)(2)"}],
      "requiresLawyerApproval": true,
      "alertsDaysBefore": [7, 3, 1],
      "escalation": "partner",
      "exceptions": "",
      "consequence": "אובדן אפשרות לשאלות הבהרה.",
      "extension": "בית המשפט.",
      "proofDocument": "הבקשה שהוגשה"
    },
    {
      "id": "PLTD_EXPERT_REQUEST_EARLIEST",
      "name": "פלת\\"ד: בקשה למינוי מומחה לא תידון לפני 60 יום מהמצאת כתב ההגנה",
      "caseTypes": ["road", "road_work"],
      "tracks": ["tort_pltd"],
      "trigger": "defense_served",
      "triggerLabel": "המצאת כתב ההגנה (האחרון, אם יש כמה נתבעים) או התשובה לו, לפי המאוחר",
      "offset": {"amount": 60, "unit": "days"},
      "adjustments": ["excludeFirstDay"],
      "deadlineKind": "statutory",
      "status": "verified",
      "certainty": "medium",
      "sources": [{"source": "PLTD_EXPERTS", "section": "תקנה 6(א)-(ב)"}],
      "requiresLawyerApproval": false,
      "informational": true,
      "alertsDaysBefore": [],
      "escalation": "lawyer",
      "exceptions": "אם הוגשה בקשה לסילוק על הסף - הבקשה ממתינה להחלטה בה. זהו מועד מוקדם ביותר (לא מועד אחרון).",
      "consequence": "",
      "extension": "",
      "proofDocument": ""
    },
    {
      "id": "PLTD_MED_RECORDS_TO_EXPERT_15",
      "name": "פלת\\"ד: העברת רשומות רפואיות למומחה ולצדדים - 15 יום",
      "caseTypes": ["road", "road_work"],
      "tracks": ["tort_pltd"],
      "trigger": "expert_appointment_notified",
      "triggerLabel": "היום שבו הודע לתובע על מינוי המומחה",
      "offset": {"amount": 15, "unit": "days"},
      "adjustments": ["excludeFirstDay", "lastDayRestExtends"],
      "deadlineKind": "statutory",
      "status": "verified",
      "certainty": "medium",
      "sources": [{"source": "PLTD_EXPERTS", "section": "תקנה 8"}],
      "requiresLawyerApproval": false,
      "alertsDaysBefore": [7, 3, 1],
      "escalation": "lawyer",
      "exceptions": "יש לאמת בנוסח המשולב העדכני של תקנות המומחים.",
      "consequence": "עיכוב בבדיקה, חשש להוצאות.",
      "extension": "בית המשפט.",
      "proofDocument": "אישור משלוח החומר"
    },
    {
      "id": "PLTD_TASHLUM_TACHUF_60",
      "name": "פלת\\"ד: תשלום תכוף - המבטח חייב לשלם תוך 60 יום מדרישה בכתב",
      "caseTypes": ["road", "road_work"],
      "tracks": ["tort_pltd"],
      "trigger": "tashlum_tachuf_demand_sent",
      "triggerLabel": "מועד קבלת הדרישה בכתב אצל המבטח",
      "offset": {"amount": 60, "unit": "days"},
      "adjustments": ["excludeFirstDay"],
      "deadlineKind": "statutory",
      "status": "verified",
      "certainty": "high",
      "sources": [{"source": "PLTD", "section": "סעיפים 5, 5א, 5ב"}],
      "requiresLawyerApproval": false,
      "monitoringOnly": true,
      "alertsDaysBefore": [7],
      "escalation": "lawyer",
      "exceptions": "החובה לשלם הוצאות ריפוי אינה חלה על שירותים בסל הבריאות.",
      "consequence": "לאחר 60 יום ללא תשלום רשאי הנפגע להגיש לבית המשפט בקשה לתשלום תכוף (5א). בית המשפט יקבע מועד אחרון להגשת התביעה העיקרית (5ב).",
      "extension": "",
      "proofDocument": "עותק הדרישה + אישור מסירה"
    },
    {
      "id": "SERVE_COPY_3",
      "name": "המצאת העתק מסמך שהוגש לבית המשפט לצד שכנגד - עד 3 ימים",
      "caseTypes": ["road", "work", "medmal", "road_work"],
      "tracks": ["tort_pltd", "tort_employer", "tort_medmal"],
      "trigger": "document_filed_by_us",
      "triggerLabel": "מועד המצאת המסמך לבית המשפט",
      "offset": {"amount": 3, "unit": "days"},
      "adjustments": ["excludeFirstDay", "lastDayRestExtends"],
      "deadlineKind": "statutory",
      "status": "verified",
      "certainty": "high",
      "sources": [{"source": "CPR2018", "section": "תקנה 160"}],
      "requiresLawyerApproval": false,
      "alertsDaysBefore": [1],
      "escalation": "lawyer",
      "exceptions": "או זמן סביר לפני הדיון, לפי המוקדם.",
      "consequence": "",
      "extension": "",
      "proofDocument": "אישור המצאה לב\\"כ הצד שכנגד"
    },
    {
      "id": "CIVIL_APPEAL_60",
      "name": "ערעור על פסק דין - 60 יום מההמצאה",
      "caseTypes": ["road", "work", "medmal", "road_work"],
      "tracks": ["tort_pltd", "tort_employer", "tort_medmal"],
      "trigger": "judgment_served",
      "triggerLabel": "מועד המצאת פסק הדין",
      "offset": {"amount": 60, "unit": "days"},
      "adjustments": ["excludeFirstDay", "excludeCourtRecess", "lastDayRestExtends", "fridayAsRecessIfLast"],
      "deadlineKind": "statutory",
      "status": "verified",
      "certainty": "high",
      "sources": [{"source": "CPR2018", "section": "תקנה 137"}],
      "requiresLawyerApproval": true,
      "alertsDaysBefore": [30, 14, 7, 3, 1],
      "escalation": "partner",
      "exceptions": "לגבי החלטה במעמד צד אחד - ראו 137(ג).",
      "consequence": "אובדן זכות הערעור (הארכת מועד רק מטעמים מיוחדים).",
      "extension": "בהחלטה, מטעמים מיוחדים.",
      "proofDocument": "אישור המצאת פסק הדין"
    },
    {
      "id": "NII_CLAIM_12M",
      "name": "ביטוח לאומי: הגשת תביעה לגמלת כסף (דמי פגיעה/נכות מעבודה) - 12 חודשים",
      "caseTypes": ["work", "road_work"],
      "tracks": ["nii_work_injury"],
      "trigger": "nii_cause_date",
      "triggerLabel": "היום שבו נוצרה עילת התביעה (לרוב יום הפגיעה)",
      "offset": {"amount": 12, "unit": "months"},
      "adjustments": ["sameDayOfMonth", "lastDayRestExtends"],
      "deadlineKind": "statutory",
      "status": "verified",
      "certainty": "high",
      "sources": [{"source": "BITL", "section": "סעיף 296(א)-(ב)"}, {"source": "NII_WORK_CLAIM", "section": "דף הגשת תביעה לדמי פגיעה"}],
      "requiresLawyerApproval": true,
      "alertsDaysBefore": [120, 60, 30, 14, 7],
      "escalation": "partner",
      "exceptions": "הגשה מאוחרת אינה שוללת זכאות לגמרי: הגמלה תשולם רק עבור עד 12 חודשים שקדמו לחודש ההגשה (296(ב)). המוסד ממליץ להגיש מוקדם ככל האפשר.",
      "consequence": "אובדן תשלומים רטרואקטיביים.",
      "extension": "אין.",
      "proofDocument": "אישור הגשה מקוון / חותמת סניף על טופס 211"
    },
    {
      "id": "NII_WORK_COMMITTEE_APPEAL_30",
      "name": "ביטוח לאומי: ערעור על החלטת ועדה רפואית (נפגעי עבודה) לוועדה לערעורים - 30 יום",
      "caseTypes": ["work", "road_work"],
      "tracks": ["nii_work_injury"],
      "trigger": "nii_committee_decision_delivered",
      "triggerLabel": "התאריך שבו נמסרה לנפגע החלטת הוועדה הרפואית",
      "offset": {"amount": 30, "unit": "days"},
      "adjustments": ["excludeFirstDay", "lastDayRestExtends"],
      "deadlineKind": "statutory",
      "status": "verified",
      "certainty": "medium",
      "sources": [{"source": "BITL_DARGA", "section": "תקנה 27(א), 28"}, {"source": "BITL", "section": "סעיף 122"}],
      "requiresLawyerApproval": true,
      "alertsDaysBefore": [14, 7, 3, 1],
      "escalation": "partner",
      "exceptions": "סתירה בין מקורות: כל זכות מציין 60 יום לערר על ועדה רפואית בנכות כללית. בנפגעי עבודה התקנה קובעת 30 יום. התקנה תוקנה בתשפ\\"ו - יש לאמת נוסח עדכני. נימוקים אפשר להשלים תוך 30 יום נוספים (תקנה 28).",
      "consequence": "החלטת הוועדה הופכת לסופית בדרג זה.",
      "extension": "לא אותר מנגנון הארכה בתקנות שנבדקו.",
      "proofDocument": "פרוטוקול הוועדה + תאריך המסירה"
    },
    {
      "id": "NII_LABOR_COURT_APPEAL_60",
      "name": "ביטוח לאומי: ערעור לבית הדין האזורי לעבודה על ועדה רפואית לעררים (שאלה משפטית) - 60 יום",
      "caseTypes": ["work", "road_work"],
      "tracks": ["nii_work_injury"],
      "trigger": "nii_appeals_committee_decision",
      "triggerLabel": "מועד קבלת החלטת הוועדה לעררים",
      "offset": {"amount": 60, "unit": "days"},
      "adjustments": ["excludeFirstDay", "lastDayRestExtends", "fridayAsRecessIfLast"],
      "deadlineKind": "statutory",
      "status": "needs_review",
      "certainty": "low",
      "sources": [{"source": "BITL", "section": "סעיף 123 (זכות הערעור)"}, {"source": "KOLZCHUT_NII_APPEAL", "section": "מקור משני ל-60 יום"}],
      "requiresLawyerApproval": true,
      "alertsDaysBefore": [30, 14, 7, 3, 1],
      "escalation": "partner",
      "exceptions": "המועד עצמו אומת רק ממקור משני. נדרש איתור התקנה הראשית (תקנות הביטוח הלאומי בדבר ערעורים).",
      "consequence": "אובדן זכות הערעור.",
      "extension": "לא ידוע.",
      "proofDocument": "החלטת הוועדה לעררים"
    },
    {
      "id": "NII_LABOR_COURT_CLAIM_12M",
      "name": "ביטוח לאומי: תביעה לבית הדין לעבודה נגד החלטת פקיד תביעות - 12 חודשים",
      "caseTypes": ["work", "road_work"],
      "tracks": ["nii_work_injury"],
      "trigger": "nii_claims_officer_decision",
      "triggerLabel": "מועד קבלת החלטת פקיד התביעות",
      "offset": {"amount": 12, "unit": "months"},
      "adjustments": ["sameDayOfMonth", "lastDayRestExtends", "fridayAsRecessIfLast"],
      "deadlineKind": "statutory",
      "status": "needs_review",
      "certainty": "low",
      "sources": [{"source": "KOLZCHUT_NII_APPEAL", "section": "מקור משני: 'בתוך שנה מיום קבלת ההחלטה'"}],
      "requiresLawyerApproval": true,
      "alertsDaysBefore": [90, 30, 14, 7],
      "escalation": "partner",
      "exceptions": "פנייה לוועדת תביעות (6 חודשים לפי אותו מקור) אינה מאריכה את המועד.",
      "consequence": "",
      "extension": "",
      "proofDocument": "מכתב ההחלטה"
    },
    {
      "id": "NII_DEFENSE_30",
      "name": "בית הדין לעבודה: כתב הגנה של המוסד - 30 יום",
      "caseTypes": ["work", "road_work"],
      "tracks": ["nii_work_injury"],
      "trigger": "nii_claim_served_to_nii",
      "triggerLabel": "מועד מסירת העתק כתב התביעה למוסד",
      "offset": {"amount": 30, "unit": "days"},
      "adjustments": ["excludeFirstDay", "lastDayRestExtends"],
      "deadlineKind": "statutory",
      "status": "verified",
      "certainty": "high",
      "sources": [{"source": "LABOR_CPR", "section": "תקנה 33"}],
      "requiresLawyerApproval": false,
      "monitoringOnly": true,
      "alertsDaysBefore": [3],
      "escalation": "lawyer",
      "exceptions": "",
      "consequence": "",
      "extension": "",
      "proofDocument": "אישור מסירה"
    },
    {
      "id": "NII_RECHECK_AFTER_HOSPITAL_90",
      "name": "ביטוח לאומי: בקשה לקביעת נכות מחדש לאחר אשפוז (לצורך תחולה רטרואקטיבית) - 90 יום",
      "caseTypes": ["work", "road_work"],
      "tracks": ["nii_work_injury"],
      "trigger": "hospital_discharge",
      "triggerLabel": "יום השחרור מבית החולים",
      "offset": {"amount": 90, "unit": "days"},
      "adjustments": ["excludeFirstDay"],
      "deadlineKind": "statutory",
      "status": "verified",
      "certainty": "medium",
      "sources": [{"source": "BITL_DARGA", "section": "תקנה 37א"}],
      "requiresLawyerApproval": false,
      "alertsDaysBefore": [30, 7],
      "escalation": "lawyer",
      "exceptions": "רלוונטי רק כשמתבקשת קביעה מחדש עקב החמרה שגרמה לאשפוז.",
      "consequence": "הנכות מחדש תחול רק ממועד הבקשה.",
      "extension": "",
      "proofDocument": "מכתב שחרור"
    },
    {
      "id": "NII_NOTICE_OF_TORT_CLAIM",
      "name": "הודעה למוסד לביטוח לאומי (בדואר רשום) על הגשת תביעת נזיקין נגד צד שלישי",
      "caseTypes": ["work", "road_work"],
      "tracks": ["tort_pltd", "tort_employer"],
      "trigger": "tort_claim_filed",
      "triggerLabel": "מועד הגשת התביעה הנזיקית",
      "offset": {"amount": 14, "unit": "days"},
      "adjustments": ["excludeFirstDay"],
      "deadlineKind": "internal",
      "status": "internal_policy",
      "certainty": "high",
      "sources": [{"source": "BITL", "section": "סעיף 330(ג)-(ד): 'תוך זמן סביר' - 14 יום הוא נוהל משרד"}],
      "requiresLawyerApproval": false,
      "alertsDaysBefore": [7, 1],
      "escalation": "lawyer",
      "exceptions": "החוק קובע 'זמן סביר'. 14 יום הוא יעד פנימי בלבד.",
      "consequence": "שמירה על זכות הנפגע ל-25% לפחות מסך הפיצויים (330(ג)).",
      "extension": "",
      "proofDocument": "אישור דואר רשום"
    },
    {
      "id": "INTERNAL_CLIENT_UPDATE_90",
      "name": "עדכון יזום ללקוח - אחת ל-90 יום",
      "caseTypes": ["road", "work", "medmal", "road_work"],
      "tracks": ["*"],
      "trigger": "last_client_update",
      "triggerLabel": "מועד העדכון האחרון ללקוח",
      "offset": {"amount": 90, "unit": "days"},
      "adjustments": [],
      "deadlineKind": "internal",
      "status": "internal_policy",
      "certainty": "high",
      "sources": [],
      "requiresLawyerApproval": false,
      "alertsDaysBefore": [7],
      "escalation": "case_manager",
      "exceptions": "נוהל פנימי של המשרד. אינו חובה משפטית. ניתן לשינוי בהגדרות.",
      "consequence": "הלקוח עולה ברשימת 'לקוחות הממתינים לעדכון'.",
      "extension": "",
      "proofDocument": "רישום ביומן התקשורת"
    },
    {
      "id": "INTERNAL_ENGAGEMENT_DOCS_FOLLOWUP_7",
      "name": "מעקב חתימה על מסמכי התקשרות - 7 ימים",
      "caseTypes": ["road", "work", "medmal", "road_work"],
      "tracks": ["*"],
      "trigger": "engagement_doc_sent",
      "triggerLabel": "מועד שליחת המסמך ללקוח",
      "offset": {"amount": 7, "unit": "days"},
      "adjustments": [],
      "deadlineKind": "internal",
      "status": "internal_policy",
      "certainty": "high",
      "sources": [],
      "requiresLawyerApproval": false,
      "alertsDaysBefore": [1],
      "escalation": "case_manager",
      "exceptions": "נוהל פנימי.",
      "consequence": "",
      "extension": "",
      "proofDocument": ""
    },
    {
      "id": "BP_FILE_BEFORE_PRESCRIPTION_6M",
      "name": "המלצה: הגשת תביעה לפחות 6 חודשים לפני ההתיישנות",
      "caseTypes": ["road", "work", "medmal", "road_work"],
      "tracks": ["tort_pltd", "tort_employer", "tort_medmal"],
      "trigger": "cause_of_action_date",
      "triggerLabel": "יום העילה",
      "offset": {"amount": 78, "unit": "months"},
      "adjustments": ["sameDayOfMonth", "minorityTolling", "warFreeze"],
      "deadlineKind": "best_practice",
      "status": "internal_policy",
      "certainty": "high",
      "sources": [],
      "requiresLawyerApproval": false,
      "alertsDaysBefore": [60, 30],
      "escalation": "partner",
      "exceptions": "המלצה מקצועית. מרווח ביטחון לאיסוף חומר ולחוות דעת.",
      "consequence": "",
      "extension": "",
      "proofDocument": ""
    },
    {
      "id": "BP_MEDICAL_STABILIZATION_1Y",
      "name": "פרקטיקה: בחינת הגשת תביעה לאחר כשנה מהתאונה (התייצבות רפואית)",
      "caseTypes": ["road", "road_work"],
      "tracks": ["tort_pltd"],
      "trigger": "cause_of_action_date",
      "triggerLabel": "יום התאונה",
      "offset": {"amount": 12, "unit": "months"},
      "adjustments": ["sameDayOfMonth"],
      "deadlineKind": "best_practice",
      "status": "internal_policy",
      "certainty": "low",
      "sources": [],
      "requiresLawyerApproval": false,
      "alertsDaysBefore": [30],
      "escalation": "lawyer",
      "exceptions": "לא נמצא מקור בחוק או בתקנות המחייב להמתין שנה. זו פרקטיקה הקשורה להתייצבות המצב הרפואי לפני הערכת נכות. שאלה פתוחה לעו\\"ד (Q-01).",
      "consequence": "",
      "extension": "",
      "proofDocument": ""
    }
  ]
}
`,zo=`{
  "_comment": "תבניות תהליך לפי מסלול. נטען למסד הנתונים ב-seed וניתן לעריכה. events = אירועים שמשתמש מתעד בשלב, וכל אירוע מפעיל את כללי המועדים בעלי אותו trigger. requiredDocs = קטגוריות מסמכים שחייבות להיות במצב 'התקבל' לפני מעבר שלב. role = תפקיד ברירת מחדל לאחריות.",
  "version": "2026-11-29.2",
  "caseTypes": {
    "road": {
      "name": "תאונת דרכים",
      "tracks": [
        "tort_pltd"
      ]
    },
    "work": {
      "name": "תאונת עבודה",
      "tracks": [
        "nii_work_injury",
        "tort_employer"
      ]
    },
    "medmal": {
      "name": "רשלנות רפואית",
      "tracks": [
        "tort_medmal"
      ]
    },
    "road_work": {
      "name": "תאונת דרכים שהיא גם תאונת עבודה",
      "tracks": [
        "tort_pltd",
        "nii_work_injury"
      ]
    }
  },
  "engagementDocuments": [
    {
      "key": "medical_waiver",
      "name": "כתב ויתור על סודיות רפואית (טופס 1 / 1א / 1ב)",
      "source": "תקסד\\"א 15(א)(3)"
    },
    {
      "key": "power_of_attorney",
      "name": "ייפוי כוח",
      "source": "תקסד\\"א 170-170א"
    },
    {
      "key": "fee_agreement",
      "name": "הסכם שכר טרחה",
      "source": "פלת\\"ד 16; ב\\"ל 315ב"
    }
  ],
  "tracks": {
    "tort_pltd": {
      "name": "תביעת פלת\\"ד מול המבטח",
      "counterparty": "חברת ביטוח / קרנית",
      "stages": [
        {
          "key": "intake",
          "name": "קליטה והתקשרות",
          "tasks": [
            {
              "key": "eligibility_check",
              "title": "בדיקת זכאות: סעיף 7 (מוחרגים), ייחוד עילה, זיהוי תאונת עבודה",
              "role": "lawyer",
              "dueDays": 7,
              "requiresApproval": true
            },
            {
              "key": "collect_vehicle_insurer",
              "title": "איסוף פרטי רכב, נהג, מבטח ותעודת ביטוח",
              "role": "case_manager",
              "dueDays": 7
            }
          ],
          "requiresEngagementSigned": true
        },
        {
          "key": "evidence",
          "name": "איסוף חומר",
          "requiredDocs": [
            "medical_records",
            "police_report"
          ],
          "tasks": [
            {
              "key": "request_medical_records",
              "title": "בקשת רשומות רפואיות מכל המוסדות (חוק זכויות החולה 18)",
              "role": "case_manager",
              "dueDays": 14
            },
            {
              "key": "request_police_report",
              "title": "השגת דוח משטרה / אישור הגשת תלונה",
              "role": "case_manager",
              "dueDays": 14
            },
            {
              "key": "income_docs",
              "title": "איסוף תלושי שכר / אישורי הכנסה",
              "role": "case_manager",
              "dueDays": 30
            },
            {
              "key": "consider_tashlum_tachuf",
              "title": "שקילת דרישת תשלום תכוף (פלת\\"ד 5)",
              "role": "lawyer",
              "dueDays": 14
            }
          ],
          "events": [
            "tashlum_tachuf_demand_sent"
          ]
        },
        {
          "key": "medical_followup",
          "name": "מעקב רפואי והחלטת הגשה",
          "tasks": [
            {
              "key": "filing_decision",
              "title": "החלטת עו\\"ד על מועד הגשה (בהתחשב בהתייצבות רפואית ובהתיישנות)",
              "role": "lawyer",
              "dueDays": 90,
              "requiresApproval": true
            }
          ]
        },
        {
          "key": "filing",
          "name": "הכנת כתב תביעה והגשה",
          "requiredDocs": [
            "statement_of_claim"
          ],
          "tasks": [
            {
              "key": "draft_claim",
              "title": "טיוטת כתב תביעה + בקשה למינוי מומחה",
              "role": "lawyer",
              "dueDays": 30
            },
            {
              "key": "form3_affidavit",
              "title": "תצהיר תשובות לשאלון טופס 3 (תקסד\\"א 17)",
              "role": "lawyer",
              "dueDays": 30
            },
            {
              "key": "approve_filing",
              "title": "אישור שותף להגשה",
              "role": "partner",
              "dueDays": 7,
              "requiresApproval": true
            },
            {
              "key": "pay_fee",
              "title": "תשלום אגרה",
              "role": "secretary",
              "dueDays": 3
            }
          ],
          "events": [
            "tort_claim_filed",
            "document_filed_by_us"
          ]
        },
        {
          "key": "service",
          "name": "המצאה",
          "requiredDocs": [
            "service_confirmation"
          ],
          "tasks": [
            {
              "key": "serve_claim",
              "title": "המצאת כתב התביעה לנתבע ושמירת אישור מסירה",
              "role": "secretary",
              "dueDays": 7
            }
          ],
          "events": [
            "claim_served"
          ]
        },
        {
          "key": "pleadings",
          "name": "כתבי טענות",
          "tasks": [
            {
              "key": "review_defense",
              "title": "עיון בכתב ההגנה והחלטה על כתב תשובה",
              "role": "lawyer",
              "dueDays": 7
            }
          ],
          "events": [
            "defense_served",
            "last_pleading"
          ]
        },
        {
          "key": "expert",
          "name": "מינוי מומחה רפואי (בית משפט)",
          "tasks": [
            {
              "key": "expert_request_hearing",
              "title": "מעקב החלטה בבקשה למינוי מומחה",
              "role": "lawyer",
              "dueDays": 60
            },
            {
              "key": "send_records_to_expert",
              "title": "העברת רשומות רפואיות למומחה ולצדדים",
              "role": "case_manager",
              "dueDays": 15
            },
            {
              "key": "expert_fee_deposit",
              "title": "הפקדת שכר מומחה לפי החלטה",
              "role": "secretary",
              "dueDays": 14
            }
          ],
          "events": [
            "expert_appointment_notified",
            "court_expert_appointment_known",
            "court_expert_opinion_received"
          ]
        },
        {
          "key": "preliminary",
          "name": "הליכים מקדמיים",
          "tasks": [
            {
              "key": "prelim_discussion",
              "title": "דיון מקדמי עם ב\\"כ הנתבע",
              "role": "lawyer",
              "dueDays": 30
            },
            {
              "key": "questionnaire",
              "title": "שאלון (עד 25 שאלות; 50 רק במחוזי)",
              "role": "lawyer",
              "dueDays": 30
            },
            {
              "key": "disclosure",
              "title": "תצהיר גילוי מסמכים",
              "role": "lawyer",
              "dueDays": 30
            }
          ],
          "events": [
            "questionnaire_received",
            "disclosure_exchanged"
          ]
        },
        {
          "key": "pretrial",
          "name": "קדם משפט",
          "tasks": [
            {
              "key": "form4",
              "title": "דיווח טופס 4 ורשימת עדים",
              "role": "lawyer",
              "dueDays": 14
            }
          ],
          "events": [
            "first_pretrial_date"
          ]
        },
        {
          "key": "settlement",
          "name": "משא ומתן ופשרה",
          "tasks": [
            {
              "key": "settlement_review",
              "title": "בחינת הצעות פשרה והצגה ללקוח",
              "role": "partner",
              "dueDays": 30,
              "requiresApproval": true
            }
          ],
          "decision": {
            "question": "האם נחתם הסכם פשרה?",
            "options": [
              {
                "label": "נחתם הסכם פשרה",
                "to": "collection"
              },
              {
                "label": "אין פשרה, ממשיכים להוכחות",
                "to": "trial"
              }
            ]
          }
        },
        {
          "key": "trial",
          "name": "הוכחות ופסק דין",
          "tasks": [],
          "events": [
            "judgment_served"
          ]
        },
        {
          "key": "collection",
          "name": "גבייה וסגירה",
          "tasks": [
            {
              "key": "collect_funds",
              "title": "קבלת כספים וניכוי שכר טרחה (במגבלת 8%/13%)",
              "role": "case_manager",
              "dueDays": 30
            },
            {
              "key": "close_report",
              "title": "דוח סגירה ללקוח",
              "role": "lawyer",
              "dueDays": 14
            }
          ]
        }
      ]
    },
    "nii_work_injury": {
      "name": "המוסד לביטוח לאומי - נפגעי עבודה",
      "counterparty": "המוסד לביטוח לאומי",
      "stages": [
        {
          "key": "intake",
          "name": "קליטה והתקשרות",
          "requiresEngagementSigned": true,
          "tasks": [
            {
              "key": "fee_cap_check",
              "title": "בדיקת הסכם שכ\\"ט מול מגבלות סעיף 315ב",
              "role": "lawyer",
              "dueDays": 7,
              "requiresApproval": true
            }
          ],
          "events": [
            "nii_cause_date"
          ]
        },
        {
          "key": "employer_form",
          "name": "טופס 250 ותעודה רפואית ראשונה",
          "requiredDocs": [
            "nii_form_250"
          ],
          "tasks": [
            {
              "key": "get_form_250",
              "title": "השגת טופס 250 חתום מהמעסיק (או 283 לעצמאי)",
              "role": "case_manager",
              "dueDays": 7
            },
            {
              "key": "first_medical_cert",
              "title": "תעודה רפואית ראשונה לנפגע בעבודה / סיכום מיון",
              "role": "case_manager",
              "dueDays": 14
            }
          ]
        },
        {
          "key": "injury_claim",
          "name": "תביעת דמי פגיעה (טופס 211)",
          "requiredDocs": [
            "nii_form_211"
          ],
          "tasks": [
            {
              "key": "file_211",
              "title": "הגשת טופס 211 + מסמכים (בתאונת דרכים: דוח משטרה, ביטוח, העתק תביעה למבטח)",
              "role": "case_manager",
              "dueDays": 30,
              "requiresApproval": true
            }
          ],
          "events": [
            "nii_claims_officer_decision"
          ]
        },
        {
          "key": "recognition",
          "name": "החלטת הכרה",
          "tasks": [
            {
              "key": "track_decision",
              "title": "מעקב החלטת פקיד תביעות",
              "role": "case_manager",
              "dueDays": 60
            }
          ]
        },
        {
          "key": "disability_claim",
          "name": "תביעה לנכות מעבודה",
          "tasks": [
            {
              "key": "file_disability",
              "title": "הגשת תביעה לקביעת דרגת נכות",
              "role": "lawyer",
              "dueDays": 30
            }
          ]
        },
        {
          "key": "medical_committee",
          "name": "ועדה רפואית",
          "tasks": [
            {
              "key": "prep_committee",
              "title": "הכנת הלקוח ומסמכים לוועדה",
              "role": "lawyer",
              "dueDays": 7
            }
          ],
          "events": [
            "nii_committee_decision_delivered",
            "hospital_discharge"
          ]
        },
        {
          "key": "appeal_committee",
          "name": "ועדה לערעורים",
          "tasks": [
            {
              "key": "appeal_decision",
              "title": "החלטה על ערעור לוועדה לערעורים",
              "role": "lawyer",
              "dueDays": 7,
              "requiresApproval": true
            }
          ],
          "events": [
            "nii_appeals_committee_decision"
          ]
        },
        {
          "key": "labor_court",
          "name": "בית הדין לעבודה",
          "tasks": [],
          "events": [
            "nii_claim_served_to_nii"
          ]
        },
        {
          "key": "payments",
          "name": "תשלומים, הפרשים וסגירה",
          "tasks": [
            {
              "key": "verify_payments",
              "title": "בדיקת תשלומים והפרשים",
              "role": "case_manager",
              "dueDays": 30
            }
          ]
        }
      ]
    },
    "tort_employer": {
      "name": "תביעה נזיקית נגד מעסיק / צד שלישי",
      "counterparty": "מעסיק / צד שלישי ומבטחיהם",
      "stages": [
        {
          "key": "liability",
          "name": "בחינת אחריות",
          "requiresEngagementSigned": true,
          "tasks": [
            {
              "key": "liability_analysis",
              "title": "ניתוח אחריות (רשלנות, חובה חקוקה) וכדאיות לאחר ניכוי גמלאות",
              "role": "lawyer",
              "dueDays": 30,
              "requiresApproval": true
            },
            {
              "key": "witnesses",
              "title": "איתור עדים ותיעוד מקום התאונה",
              "role": "case_manager",
              "dueDays": 30
            }
          ],
          "events": [
            "cause_of_action_date"
          ]
        },
        {
          "key": "medical_opinion",
          "name": "חוות דעת רפואית",
          "requiredDocs": [
            "expert_opinion"
          ],
          "tasks": [
            {
              "key": "select_expert",
              "title": "בחירת מומחה מטעם התובע",
              "role": "lawyer",
              "dueDays": 30
            }
          ]
        },
        {
          "key": "filing",
          "name": "כתב תביעה",
          "requiredDocs": [
            "statement_of_claim"
          ],
          "tasks": [
            {
              "key": "draft_claim",
              "title": "כתב תביעה + חוו\\"ד + טופס 3",
              "role": "lawyer",
              "dueDays": 30
            },
            {
              "key": "nii_notice",
              "title": "הודעה למוסד לביטוח לאומי בדואר רשום (330(ג))",
              "role": "secretary",
              "dueDays": 14
            }
          ],
          "events": [
            "tort_claim_filed",
            "claim_served"
          ]
        },
        {
          "key": "pleadings",
          "name": "כתבי טענות וחוו\\"ד נגדית",
          "tasks": [],
          "events": [
            "defense_served",
            "defendant_med_opinion_served",
            "last_pleading"
          ]
        },
        {
          "key": "preliminary",
          "name": "הליכים מקדמיים וקדם משפט",
          "tasks": [],
          "events": [
            "questionnaire_received",
            "disclosure_exchanged",
            "first_pretrial_date"
          ]
        },
        {
          "key": "settlement",
          "name": "פשרה / הוכחות",
          "tasks": [],
          "events": [
            "judgment_served"
          ]
        },
        {
          "key": "collection",
          "name": "גבייה וסגירה",
          "tasks": []
        }
      ]
    },
    "tort_medmal": {
      "name": "תביעת רשלנות רפואית",
      "counterparty": "מוסד רפואי / קופת חולים / רופא / המדינה",
      "stages": [
        {
          "key": "intake",
          "name": "קליטה ואפיון האירוע",
          "requiresEngagementSigned": true,
          "tasks": [
            {
              "key": "timeline",
              "title": "בניית ציר זמן טיפולים ומוסדות",
              "role": "lawyer",
              "dueDays": 14
            },
            {
              "key": "prescription_check",
              "title": "בדיקת התיישנות כולל גילוי מאוחר וקטינות",
              "role": "lawyer",
              "dueDays": 7,
              "requiresApproval": true
            }
          ],
          "events": [
            "cause_of_action_date",
            "damage_discovery_date"
          ]
        },
        {
          "key": "records",
          "name": "איסוף תיק רפואי מלא",
          "requiredDocs": [
            "medical_records"
          ],
          "tasks": [
            {
              "key": "request_all_records",
              "title": "בקשת רשומות מכל מוסד וגורם מטפל",
              "role": "case_manager",
              "dueDays": 30
            },
            {
              "key": "completeness",
              "title": "בדיקת שלמות הרשומה ורצף הטיפול",
              "role": "lawyer",
              "dueDays": 14
            }
          ]
        },
        {
          "key": "expert_opinion",
          "name": "חוות דעת מומחה",
          "requiredDocs": [
            "expert_opinion"
          ],
          "tasks": [
            {
              "key": "select_expert",
              "title": "איתור מומחה בתחום הרלוונטי",
              "role": "lawyer",
              "dueDays": 30
            },
            {
              "key": "opinion_review",
              "title": "בחינת חוו\\"ד: התרשלות, קשר סיבתי, נזק; צורך בחוו\\"ד נוספת",
              "role": "lawyer",
              "dueDays": 14
            }
          ]
        },
        {
          "key": "go_decision",
          "name": "החלטת הגשה",
          "tasks": [
            {
              "key": "partner_go",
              "title": "החלטת Go/No-Go של שותף",
              "role": "partner",
              "dueDays": 7,
              "requiresApproval": true
            }
          ],
          "decision": {
            "question": "האם להגיש תביעה?",
            "options": [
              {
                "label": "מגישים תביעה",
                "to": "filing"
              },
              {
                "label": "לא מגישים, סגירת התיק",
                "to": "__close__"
              }
            ]
          }
        },
        {
          "key": "filing",
          "name": "כתב תביעה והגשה",
          "requiredDocs": [
            "statement_of_claim"
          ],
          "tasks": [
            {
              "key": "draft_claim",
              "title": "כתב תביעה + חוו\\"ד + ויתור סודיות + טופס 3",
              "role": "lawyer",
              "dueDays": 30
            }
          ],
          "events": [
            "tort_claim_filed",
            "claim_served"
          ]
        },
        {
          "key": "pleadings",
          "name": "כתבי טענות וחוו\\"ד נגדית",
          "tasks": [],
          "events": [
            "defense_served",
            "defendant_med_opinion_served",
            "last_pleading"
          ]
        },
        {
          "key": "preliminary",
          "name": "הליכים מקדמיים וקדם משפט",
          "tasks": [],
          "events": [
            "questionnaire_received",
            "disclosure_exchanged",
            "first_pretrial_date",
            "court_expert_appointment_known",
            "court_expert_opinion_received"
          ]
        },
        {
          "key": "trial",
          "name": "הוכחות, פשרה ופסק דין",
          "tasks": [],
          "events": [
            "judgment_served"
          ]
        },
        {
          "key": "collection",
          "name": "גבייה וסגירה",
          "tasks": []
        }
      ]
    }
  },
  "eventLabels": {
    "cause_of_action_date": "יום העילה / התאונה",
    "damage_discovery_date": "יום גילוי הנזק",
    "claim_served": "כתב התביעה הומצא לנתבע",
    "defense_served": "כתב ההגנה הומצא לנו",
    "last_pleading": "כתב הטענות האחרון הומצא",
    "questionnaire_received": "התקבל שאלון מהצד שכנגד",
    "disclosure_exchanged": "הוחלפו תצהירי גילוי מסמכים",
    "first_pretrial_date": "נקבע מועד קדם משפט ראשון",
    "defendant_med_opinion_served": "הומצאה חוו\\"ד רפואית של הנתבע",
    "court_expert_appointment_known": "המומחה מטעם בית המשפט קיבל הודעה על המינוי",
    "court_expert_opinion_received": "התקבלה חוו\\"ד מומחה בית המשפט",
    "expert_appointment_notified": "הודע לנו על מינוי מומחה (פלת\\"ד)",
    "tashlum_tachuf_demand_sent": "דרישת תשלום תכוף התקבלה אצל המבטח",
    "document_filed_by_us": "הוגש מסמך לבית המשפט",
    "tort_claim_filed": "הוגשה תביעה נזיקית",
    "judgment_served": "הומצא פסק דין",
    "nii_cause_date": "יום הפגיעה בעבודה",
    "nii_committee_decision_delivered": "נמסרה החלטת ועדה רפואית",
    "nii_appeals_committee_decision": "התקבלה החלטת ועדה לעררים",
    "nii_claims_officer_decision": "התקבלה החלטת פקיד תביעות",
    "nii_claim_served_to_nii": "כתב תביעה בבית הדין לעבודה נמסר למוסד",
    "hospital_discharge": "שחרור מאשפוז",
    "last_client_update": "עדכון אחרון ללקוח",
    "engagement_doc_sent": "מסמך התקשרות נשלח ללקוח"
  },
  "documentCategories": {
    "medical_waiver": "ויתור סודיות רפואית",
    "power_of_attorney": "ייפוי כוח",
    "fee_agreement": "הסכם שכר טרחה",
    "medical_records": "מסמכים רפואיים",
    "police_report": "דוח משטרה",
    "statement_of_claim": "כתב תביעה",
    "statement_of_defense": "כתב הגנה",
    "pleading_other": "כתב טענות אחר",
    "court_decision": "החלטת בית משפט",
    "protocol": "פרוטוקול",
    "service_confirmation": "אישור מסירה",
    "expert_opinion": "חוות דעת מומחה",
    "nii_form_250": "טופס 250 (ב\\"ל)",
    "nii_form_211": "טופס 211 (ב\\"ל)",
    "nii_decision": "החלטת ביטוח לאומי",
    "nii_protocol": "פרוטוקול ועדה רפואית",
    "correspondence": "התכתבות",
    "invoice_receipt": "חשבונית / קבלה",
    "settlement_agreement": "הסכם פשרה",
    "closing": "מסמך סגירת תיק",
    "other": "אחר"
  },
  "_pipeline_comment": "decision: שלב שהוא נקודת החלטה. בצינור הוויזואלי הוא מוצג כקוביית החלטה עם ענפים. to = מפתח השלב שאליו מוביל הענף, או __close__ לסיום."
}`;var Jo={};globalThis.Buffer=globalThis.Buffer||W.Buffer;const Or=W.Buffer.prototype.toString;W.Buffer.prototype.toString=function(E,...a){return E==="base64url"?Or.call(this,"base64").replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""):Or.call(this,E,...a)};globalThis.process=globalThis.process||{env:{}};Object.assign(Jo,{NODE_ENV:"production",TF_DB:"/srv/data/demo.db",TF_FILES:"/srv/data/files",TF_FILE_KEY:"8c1f6a0b5a3f0e6d2b7c4e9a1d3f5b7c9e1a3c5e7f9b1d3f5a7c9e1b3d5f7a9c"});const gr="/KNOT-demo/",es="tortflow-demo",Xn="state",ni=()=>new Promise((E,a)=>{const _=indexedDB.open(es,1);_.onupgradeneeded=()=>_.result.createObjectStore(Xn),_.onsuccess=()=>E(_.result),_.onerror=()=>a(_.error)});async function Cr(E){const a=await ni();return new Promise(_=>{const c=a.transaction(Xn).objectStore(Xn).get(E);c.onsuccess=()=>_(c.result),c.onerror=()=>_(void 0)})}async function ct(E,a){const _=await ni();return new Promise(c=>{const l=_.transaction(Xn,"readwrite");l.objectStore(Xn).put(a,E),l.oncomplete=c,l.onerror=c})}let ti,Bn={},Et;const ri="e725b7c";function ii(){return Et||(Et=(async()=>{globalThis.__SQL=await Vo({locateFile:()=>jo}),Re.set("/srv/server/src/schema.sql",Wo),Re.set("/srv/config/sources.json",$o),Re.set("/srv/config/deadline-rules.json",Zo),Re.set("/srv/config/workflow-templates.json",zo);const E=await Cr("db");let a,_;E&&E.version===ri?(a=E.bytes,_=E.files):(a=new Uint8Array(await(await fetch(gr+"demo/demo.db")).arrayBuffer()),_=await(await fetch(gr+"demo/files.json")).json(),_=Object.fromEntries(Object.entries(_).map(([l,p])=>[l,Uint8Array.from(atob(p),h=>h.charCodeAt(0))])));for(const[l,p]of Object.entries(_||{}))Re.set(l,p);Bn=await Cr("cookies")||{},globalThis.__DEMO_DB_BYTES=a;const{openDb:c}=await pe(async()=>{const{openDb:l}=await import("./db-HIwpQHsl.js").then(p=>p.d);return{openDb:l}},__vite__mapDeps([0,1,2,3]));c("/srv/data/demo.db"),ti=await ns();try{(await pe(async()=>{const{runScan:l}=await import("./notifications-CmV_otJQ.js");return{runScan:l}},__vite__mapDeps([4,0,1,2,3,5]))).runScan()}catch{}await Kt(!0)})(),Et)}async function ns(){const{Router:E}=await pe(async()=>{const{Router:u}=await import("./express-BJQCm9gq.js");return{Router:u}},[]),{authMiddleware:a,csrfGuard:_}=await pe(async()=>{const{authMiddleware:u,csrfGuard:R}=await import("./auth-JLKg8tc0.js");return{authMiddleware:u,csrfGuard:R}},__vite__mapDeps([6,0,1,2,3,7])),{HttpError:c}=await pe(async()=>{const{HttpError:u}=await import("./permissions-ChTWX43w.js");return{HttpError:u}},[]),l=await pe(()=>import("./auth-DI7scJYk.js"),__vite__mapDeps([8,9,0,1,2,3,10,6,7,11])),p=await Promise.all(["cases","work","documents","admin","pipeline"].map(u=>ji(Object.assign({"../../../server/src/routes/admin.js":()=>pe(()=>import("./admin-BxpIh3zM.js"),__vite__mapDeps([12,9,0,1,2,3,10,11,6,7,8,13,14,15,5,16])),"../../../server/src/routes/auth.js":()=>pe(()=>import("./auth-DI7scJYk.js"),__vite__mapDeps([8,9,0,1,2,3,10,6,7,11])),"../../../server/src/routes/cases.js":()=>pe(()=>import("./cases-Dp-88a4o.js").then(R=>R.c),__vite__mapDeps([13,9,0,1,2,3,10,11,14,15,5,16])),"../../../server/src/routes/documents.js":()=>pe(()=>import("./documents-UG36n1E6.js"),__vite__mapDeps([17,9,0,1,2,3,10,11,14,7])),"../../../server/src/routes/pipeline.js":()=>pe(()=>import("./pipeline-C43hdwyJ.js"),__vite__mapDeps([18,9,0,1,2,3,10,11,14,15,5])),"../../../server/src/routes/util.js":()=>pe(()=>import("./util-CnwMTlOo.js"),[]),"../../../server/src/routes/work.js":()=>pe(()=>import("./work-CA5yU52D.js"),__vite__mapDeps([19,9,0,1,2,3,10,11,14,16,5,15,4]))}),`../../../server/src/routes/${u}.js`,7))),h=E();h.use(_),h.get("/health",(u,R)=>R.json({ok:!0,version:"demo"})),h.use(l.default),h.use(a),h.use(l.authed);for(const u of p)h.use(u.default);return h.use((u,R,f)=>f(new c(404,"נתיב לא קיים"))),h}let In=null,sn=Promise.resolve();async function qt(){const E=globalThis.__DEMO_DB;if(!E)return;const a={};for(const[_,c]of Re)_.startsWith("/srv/data/files/")&&(a[_]=c);await ct("db",{version:ri,bytes:E.export(),files:a}),await ct("cookies",Bn)}function Kt(E){return E?(sn=sn.then(qt),sn):(In||(In=setTimeout(()=>{In=null,sn=sn.then(qt)},300)),sn)}window.addEventListener("pagehide",()=>{In&&(clearTimeout(In),In=null,qt())});async function oi(){await ct("db",null),await ct("cookies",{}),location.reload()}async function si(E,a,{body:_,form:c}={}){await ii();const l=new URL(a,"http://demo.local");return new Promise(p=>{const h={};let u=200,R=!1;const f=g=>{R||(R=!0,w.headersSent=!0,p({status:u,headers:h,body:g}))},O={method:E,url:l.pathname+l.search,originalUrl:"/api"+l.pathname+l.search,path:l.pathname,query:Object.fromEntries(l.searchParams),params:{},body:_||{},cookies:{...Bn},headers:{"x-requested-with":"tortflow","user-agent":navigator.userAgent},ip:"127.0.0.1",get(g){return this.headers[g.toLowerCase()]}};if(c){const g={};for(const[v,M]of c.entries())M instanceof Blob||(g[v]=M);O.body=g,O._fileBlob=c.get("file")instanceof Blob?c.get("file"):null}const w={headersSent:!1,status(g){return u=g,this},setHeader(g,v){h[g.toLowerCase()]=v},getHeader(g){return h[g.toLowerCase()]},cookie(g,v){Bn[g]=v},clearCookie(g){delete Bn[g]},json(g){h["content-type"]="application/json",f(g)},send(g){f(g)},end(g){f(g)}};(async()=>{if(O._fileBlob){const g=O._fileBlob,v=W.Buffer.from(new Uint8Array(await g.arrayBuffer())),M=W.Buffer.from(g.name||"file","utf8").toString("latin1");O.file={buffer:v,originalname:M,mimetype:g.type||"application/octet-stream",size:v.length}}ti.handle(O,w,g=>{if(!g)return u=404,w.json({error:"נתיב לא קיים"});u=g.status||500,u>=500&&console.error(g),w.json({error:g.message,...g.extra||{}})})})().catch(g=>{u=500,console.error(g),w.json({error:String(g.message||g)})})}).then(async p=>(a.startsWith("/auth/")?await Kt(!0):Kt(),p))}globalThis.__tfDemo={handle:si,resetDemo:oi};const is=Object.freeze(Object.defineProperty({__proto__:null,boot:ii,handle:si,resetDemo:oi},Symbol.toStringTag,{value:"Module"}));export{Yo as c,Dr as f,si as h,is as s};
