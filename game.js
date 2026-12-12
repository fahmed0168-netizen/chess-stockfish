var ChessLib=(()=>{var pe=Object.defineProperty;var is=Object.getOwnPropertyDescriptor;var rs=Object.getOwnPropertyNames;var ns=Object.prototype.hasOwnProperty;var os=(f,t)=>{for(var e in t)pe(f,e,{get:t[e],enumerable:!0})},as=(f,t,e,s)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of rs(t))!ns.call(f,r)&&r!==e&&pe(f,r,{get:()=>t[r],enumerable:!(s=is(t,r))||s.enumerable});return f};var ls=f=>as(pe({},"__esModule",{value:!0}),f);var Is={};os(Is,{BISHOP:()=>Z,BLACK:()=>K,Chess:()=>Se,DEFAULT_POSITION:()=>ne,KING:()=>P,KNIGHT:()=>oe,Move:()=>j,PAWN:()=>T,QUEEN:()=>F,ROOK:()=>W,SEVEN_TAG_ROSTER:()=>ae,SQUARES:()=>vs,WHITE:()=>O,validateFen:()=>et,xoroshiro128:()=>Je});function fs(f){return f!==null?{comment:f,variations:[]}:{variations:[]}}function hs(f,t,e,s,r){let n={move:f,variations:r};return t&&(n.suffix=t),e&&(n.nag=e),s!==null&&(n.comment=s),n}function cs(...f){let[t,...e]=f,s=t;for(let r of e)r!==null&&(s.variations=[r,...r.variations],r.variations=[],s=r);return t}function us(f,t){if(t.marker&&t.marker.comment){let e=t.root;for(;;){let s=e.variations[0];if(!s){e.comment=t.marker.comment;break}e=s}}return{headers:f,root:t.root,result:(t.marker&&t.marker.result)??void 0}}function _s(f,t){function e(){this.constructor=f}e.prototype=t.prototype,f.prototype=new e}function V(f,t,e,s){var r=Error.call(this,f);return Object.setPrototypeOf&&Object.setPrototypeOf(r,V.prototype),r.expected=t,r.found=e,r.location=s,r.name="SyntaxError",r}_s(V,Error);function ge(f,t,e){return e=e||" ",f.length>t?f:(t-=f.length,e+=e.repeat(t),f+e.slice(0,t))}V.prototype.format=function(f){var t="Error: "+this.message;if(this.location){var e=null,s;for(s=0;s<f.length;s++)if(f[s].source===this.location.source){e=f[s].text.split(/\r\n|\n|\r/g);break}var r=this.location.start,n=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(r):r,c=this.location.source+":"+n.line+":"+n.column;if(e){var h=this.location.end,u=ge("",n.line.toString().length," "),g=e[r.line-1],d=r.line===h.line?h.column:g.length+1,A=d-r.column||1;t+=`
 --> `+c+`
`+u+` |
`+n.line+" | "+g+`
`+u+" | "+ge("",r.column-1," ")+ge("",A,"^")}else t+=`
 at `+c}return t};V.buildMessage=function(f,t){var e={literal:function(g){return'"'+r(g.text)+'"'},class:function(g){var d=g.parts.map(function(A){return Array.isArray(A)?n(A[0])+"-"+n(A[1]):n(A)});return"["+(g.inverted?"^":"")+d.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(g){return g.description}};function s(g){return g.charCodeAt(0).toString(16).toUpperCase()}function r(g){return g.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(d){return"\\x0"+s(d)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(d){return"\\x"+s(d)})}function n(g){return g.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(d){return"\\x0"+s(d)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(d){return"\\x"+s(d)})}function c(g){return e[g.type](g)}function h(g){var d=g.map(c),A,p;if(d.sort(),d.length>0){for(A=1,p=1;A<d.length;A++)d[A-1]!==d[A]&&(d[p]=d[A],p++);d.length=p}switch(d.length){case 1:return d[0];case 2:return d[0]+" or "+d[1];default:return d.slice(0,-1).join(", ")+", or "+d[d.length-1]}}function u(g){return g?'"'+r(g)+'"':"end of input"}return"Expected "+h(f)+" but "+u(t)+" found."};function ps(f,t){t=t!==void 0?t:{};var e={},s=t.grammarSource,r={pgn:Be},n=Be,c="[",h='"',u="]",g=".",d="O-O-O",A="O-O",p="0-0-0",E="0-0",$="$",y="{",q="}",fe=";",he="(",tt=")",Ce="1-0",Ae="0-1",$e="1/2-1/2",st="*",ce=/^[a-zA-Z]/,ke=/^[^"]/,X=/^[0-9]/,ye=/^[.]/,Te=/^[a-zA-Z1-8\-=]/,it=/^[+#]/,Pe=/^[!?]/,Ne=/^[^}]/,we=/^[^\r\n]/,Ie=/^[ \t\r\n]/,rt=M("tag pair"),nt=N("[",!1),Oe=N('"',!1),ot=N("]",!1),at=M("tag name"),ue=R([["a","z"],["A","Z"]],!1,!1),lt=M("tag value"),xe=R(['"'],!0,!1),ft=M("move number"),ee=R([["0","9"]],!1,!1),ht=N(".",!1),Ke=R(["."],!1,!1),ct=M("standard algebraic notation"),ut=N("O-O-O",!1),_t=N("O-O",!1),pt=N("0-0-0",!1),gt=N("0-0",!1),Me=R([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),dt=R(["+","#"],!1,!1),mt=M("suffix annotation"),Le=R(["!","?"],!1,!1),vt=M("NAG"),bt=N("$",!1),Et=M("brace comment"),St=N("{",!1),Re=R(["}"],!0,!1),Ct=N("}",!1),At=M("rest of line comment"),$t=N(";",!1),qe=R(["\r",`
`],!0,!1),kt=M("variation"),yt=N("(",!1),Tt=N(")",!1),Pt=M("game termination marker"),Nt=N("1-0",!1),wt=N("0-1",!1),It=N("1/2-1/2",!1),Ot=N("*",!1),xt=M("whitespace"),Fe=R([" ","	","\r",`
`],!1,!1),Kt=function(i,a){return us(i,a)},Mt=function(i){return Object.fromEntries(i)},Lt=function(i,a){return[i,a]},Rt=function(i,a){return{root:i,marker:a}},qt=function(i,a){return cs(fs(i),...a.flat())},Ft=function(i,a,l,v,b){return hs(i,a,l,v,b)},Dt=function(i){return i},Ut=function(i){return i.replace(/[\r\n]+/g," ")},Bt=function(i){return i.trim()},Qt=function(i){return i},jt=function(i,a){return{result:i,comment:a}},o=t.peg$currPos|0,G=[{line:1,column:1}],L=o,te=t.peg$maxFailExpected||[],_=t.peg$silentFails|0,Y;if(t.startRule){if(!(t.startRule in r))throw new Error(`Can't start parsing from rule "`+t.startRule+'".');n=r[t.startRule]}function N(i,a){return{type:"literal",text:i,ignoreCase:a}}function R(i,a,l){return{type:"class",parts:i,inverted:a,ignoreCase:l}}function Ht(){return{type:"end"}}function M(i){return{type:"other",description:i}}function De(i){var a=G[i],l;if(a)return a;if(i>=G.length)l=G.length-1;else for(l=i;!G[--l];);for(a=G[l],a={line:a.line,column:a.column};l<i;)f.charCodeAt(l)===10?(a.line++,a.column=1):a.column++,l++;return G[i]=a,a}function Ue(i,a,l){var v=De(i),b=De(a),k={source:s,start:{offset:i,line:v.line,column:v.column},end:{offset:a,line:b.line,column:b.column}};return k}function m(i){o<L||(o>L&&(L=o,te=[]),te.push(i))}function Gt(i,a,l){return new V(V.buildMessage(i,a),i,a,l)}function Be(){var i,a,l;return i=o,a=Wt(),l=zt(),i=Kt(a,l),i}function Wt(){var i,a,l;for(i=o,a=[],l=Qe();l!==e;)a.push(l),l=Qe();return l=x(),i=Mt(a),i}function Qe(){var i,a,l,v,b,k,B;return _++,i=o,x(),f.charCodeAt(o)===91?(a=c,o++):(a=e,_===0&&m(nt)),a!==e?(x(),l=Vt(),l!==e?(x(),f.charCodeAt(o)===34?(v=h,o++):(v=e,_===0&&m(Oe)),v!==e?(b=Yt(),f.charCodeAt(o)===34?(k=h,o++):(k=e,_===0&&m(Oe)),k!==e?(x(),f.charCodeAt(o)===93?(B=u,o++):(B=e,_===0&&m(ot)),B!==e?i=Lt(l,b):(o=i,i=e)):(o=i,i=e)):(o=i,i=e)):(o=i,i=e)):(o=i,i=e),_--,i===e&&_===0&&m(rt),i}function Vt(){var i,a,l;if(_++,i=o,a=[],l=f.charAt(o),ce.test(l)?o++:(l=e,_===0&&m(ue)),l!==e)for(;l!==e;)a.push(l),l=f.charAt(o),ce.test(l)?o++:(l=e,_===0&&m(ue));else a=e;return a!==e?i=f.substring(i,o):i=a,_--,i===e&&(a=e,_===0&&m(at)),i}function Yt(){var i,a,l;for(_++,i=o,a=[],l=f.charAt(o),ke.test(l)?o++:(l=e,_===0&&m(xe));l!==e;)a.push(l),l=f.charAt(o),ke.test(l)?o++:(l=e,_===0&&m(xe));return i=f.substring(i,o),_--,a=e,_===0&&m(lt),i}function zt(){var i,a,l;return i=o,a=je(),x(),l=ss(),l===e&&(l=null),x(),i=Rt(a,l),i}function je(){var i,a,l,v;for(i=o,a=_e(),a===e&&(a=null),l=[],v=He();v!==e;)l.push(v),v=He();return i=qt(a,l),i}function He(){var i,a,l,v,b,k,B,se;if(i=o,x(),Zt(),x(),a=Jt(),a!==e){for(l=Xt(),l===e&&(l=null),v=[],b=Ge();b!==e;)v.push(b),b=Ge();for(b=x(),k=_e(),k===e&&(k=null),B=[],se=We();se!==e;)B.push(se),se=We();i=Ft(a,l,v,k,B)}else o=i,i=e;return i}function Zt(){var i,a,l,v,b,k;for(_++,i=o,a=[],l=f.charAt(o),X.test(l)?o++:(l=e,_===0&&m(ee));l!==e;)a.push(l),l=f.charAt(o),X.test(l)?o++:(l=e,_===0&&m(ee));if(f.charCodeAt(o)===46?(l=g,o++):(l=e,_===0&&m(ht)),l!==e){for(v=x(),b=[],k=f.charAt(o),ye.test(k)?o++:(k=e,_===0&&m(Ke));k!==e;)b.push(k),k=f.charAt(o),ye.test(k)?o++:(k=e,_===0&&m(Ke));a=[a,l,v,b],i=a}else o=i,i=e;return _--,i===e&&(a=e,_===0&&m(ft)),i}function Jt(){var i,a,l,v,b,k;if(_++,i=o,a=o,f.substr(o,5)===d?(l=d,o+=5):(l=e,_===0&&m(ut)),l===e&&(f.substr(o,3)===A?(l=A,o+=3):(l=e,_===0&&m(_t)),l===e&&(f.substr(o,5)===p?(l=p,o+=5):(l=e,_===0&&m(pt)),l===e&&(f.substr(o,3)===E?(l=E,o+=3):(l=e,_===0&&m(gt)),l===e))))if(l=o,v=f.charAt(o),ce.test(v)?o++:(v=e,_===0&&m(ue)),v!==e){if(b=[],k=f.charAt(o),Te.test(k)?o++:(k=e,_===0&&m(Me)),k!==e)for(;k!==e;)b.push(k),k=f.charAt(o),Te.test(k)?o++:(k=e,_===0&&m(Me));else b=e;b!==e?(v=[v,b],l=v):(o=l,l=e)}else o=l,l=e;return l!==e?(v=f.charAt(o),it.test(v)?o++:(v=e,_===0&&m(dt)),v===e&&(v=null),l=[l,v],a=l):(o=a,a=e),a!==e?i=f.substring(i,o):i=a,_--,i===e&&(a=e,_===0&&m(ct)),i}function Xt(){var i,a,l;for(_++,i=o,a=[],l=f.charAt(o),Pe.test(l)?o++:(l=e,_===0&&m(Le));l!==e;)a.push(l),a.length>=2?l=e:(l=f.charAt(o),Pe.test(l)?o++:(l=e,_===0&&m(Le)));return a.length<1?(o=i,i=e):i=a,_--,i===e&&(a=e,_===0&&m(mt)),i}function Ge(){var i,a,l,v,b;if(_++,i=o,x(),f.charCodeAt(o)===36?(a=$,o++):(a=e,_===0&&m(bt)),a!==e){if(l=o,v=[],b=f.charAt(o),X.test(b)?o++:(b=e,_===0&&m(ee)),b!==e)for(;b!==e;)v.push(b),b=f.charAt(o),X.test(b)?o++:(b=e,_===0&&m(ee));else v=e;v!==e?l=f.substring(l,o):l=v,l!==e?i=Dt(l):(o=i,i=e)}else o=i,i=e;return _--,i===e&&_===0&&m(vt),i}function _e(){var i;return i=es(),i===e&&(i=ts()),i}function es(){var i,a,l,v,b;if(_++,i=o,f.charCodeAt(o)===123?(a=y,o++):(a=e,_===0&&m(St)),a!==e){for(l=o,v=[],b=f.charAt(o),Ne.test(b)?o++:(b=e,_===0&&m(Re));b!==e;)v.push(b),b=f.charAt(o),Ne.test(b)?o++:(b=e,_===0&&m(Re));l=f.substring(l,o),f.charCodeAt(o)===125?(v=q,o++):(v=e,_===0&&m(Ct)),v!==e?i=Ut(l):(o=i,i=e)}else o=i,i=e;return _--,i===e&&(a=e,_===0&&m(Et)),i}function ts(){var i,a,l,v,b;if(_++,i=o,f.charCodeAt(o)===59?(a=fe,o++):(a=e,_===0&&m($t)),a!==e){for(l=o,v=[],b=f.charAt(o),we.test(b)?o++:(b=e,_===0&&m(qe));b!==e;)v.push(b),b=f.charAt(o),we.test(b)?o++:(b=e,_===0&&m(qe));l=f.substring(l,o),i=Bt(l)}else o=i,i=e;return _--,i===e&&(a=e,_===0&&m(At)),i}function We(){var i,a,l,v;return _++,i=o,x(),f.charCodeAt(o)===40?(a=he,o++):(a=e,_===0&&m(yt)),a!==e?(l=je(),l!==e?(x(),f.charCodeAt(o)===41?(v=tt,o++):(v=e,_===0&&m(Tt)),v!==e?i=Qt(l):(o=i,i=e)):(o=i,i=e)):(o=i,i=e),_--,i===e&&_===0&&m(kt),i}function ss(){var i,a,l;return _++,i=o,f.substr(o,3)===Ce?(a=Ce,o+=3):(a=e,_===0&&m(Nt)),a===e&&(f.substr(o,3)===Ae?(a=Ae,o+=3):(a=e,_===0&&m(wt)),a===e&&(f.substr(o,7)===$e?(a=$e,o+=7):(a=e,_===0&&m(It)),a===e&&(f.charCodeAt(o)===42?(a=st,o++):(a=e,_===0&&m(Ot))))),a!==e?(x(),l=_e(),l===e&&(l=null),i=jt(a,l)):(o=i,i=e),_--,i===e&&(a=e,_===0&&m(Pt)),i}function x(){var i,a;for(_++,i=[],a=f.charAt(o),Ie.test(a)?o++:(a=e,_===0&&m(Fe));a!==e;)i.push(a),a=f.charAt(o),Ie.test(a)?o++:(a=e,_===0&&m(Fe));return _--,a=e,_===0&&m(xt),i}if(Y=n(),t.peg$library)return{peg$result:Y,peg$currPos:o,peg$FAILED:e,peg$maxFailExpected:te,peg$maxFailPos:L};if(Y!==e&&o===f.length)return Y;throw Y!==e&&o<f.length&&m(Ht()),Gt(te,L<f.length?f.charAt(L):null,L<f.length?Ue(L,L+1):Ue(L,L))}var re=0xffffffffffffffffn;function de(f,t){return(f<<t|f>>64n-t)&0xffffffffffffffffn}function Ve(f,t){return f*t&re}function Je(f){return function(){let t=BigInt(f&re),e=BigInt(f>>64n&re),s=Ve(de(Ve(t,5n),7n),9n);return e^=t,t=(de(t,24n)^e^e<<16n)&re,e=de(e,37n),f=e<<64n|t,s}}var le=Je(0xa187eb39cdcaed8f31c4b365b102e01en),gs=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>le()))),ds=Array.from({length:8},()=>le()),ms=Array.from({length:16},()=>le()),me=le(),O="w",K="b",T="p",oe="n",Z="b",W="r",F="q",P="k",ne="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",j=class{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(t,e){let{color:s,piece:r,from:n,to:c,flags:h,captured:u,promotion:g}=e,d=w(n),A=w(c);this.color=s,this.piece=r,this.from=d,this.to=A,this.san=t._moveToSan(e,t._moves({legal:!0})),this.lan=d+A,this.before=t.fen(),t._makeMove(e),this.after=t.fen(),t._undoMove(),this.flags="";for(let p in C)C[p]&h&&(this.flags+=Q[p]);u&&(this.captured=u),g&&(this.promotion=g,this.lan+=g)}isCapture(){return this.flags.indexOf(Q.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(Q.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(Q.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(Q.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(Q.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(Q.BIG_PAWN)>-1}},I=-1,Q={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"},vs=["a8","b8","c8","d8","e8","f8","g8","h8","a7","b7","c7","d7","e7","f7","g7","h7","a6","b6","c6","d6","e6","f6","g6","h6","a5","b5","c5","d5","e5","f5","g5","h5","a4","b4","c4","d4","e4","f4","g4","h4","a3","b3","c3","d3","e3","f3","g3","h3","a2","b2","c2","d2","e2","f2","g2","h2","a1","b1","c1","d1","e1","f1","g1","h1"],C={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},ae={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},bs={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},Es={...ae,...bs},S={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},ve={b:[16,32,17,15],w:[-16,-32,-17,-15]},Ye={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},Ss=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],Cs=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],As={p:1,n:2,b:4,r:8,q:16,k:32},$s="pnbrqkPNBRQK",ze=[oe,Z,W,F],ks=7,ys=6,Ts=1,Ps=0,ie={[P]:C.KSIDE_CASTLE,[F]:C.QSIDE_CASTLE},D={w:[{square:S.a1,flag:C.QSIDE_CASTLE},{square:S.h1,flag:C.KSIDE_CASTLE}],b:[{square:S.a8,flag:C.QSIDE_CASTLE},{square:S.h8,flag:C.KSIDE_CASTLE}]},Ns={b:Ts,w:ys},be="--";function H(f){return f>>4}function J(f){return f&15}function Xe(f){return"0123456789".indexOf(f)!==-1}function w(f){let t=J(f),e=H(f);return"abcdefgh".substring(t,t+1)+"87654321".substring(e,e+1)}function z(f){return f===O?K:O}function et(f){let t=f.split(/\s+/);if(t.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};let e=parseInt(t[5],10);if(isNaN(e)||e<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};let s=parseInt(t[4],10);if(isNaN(s)||s<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(t[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(t[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(t[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};let r=t[0].split("/");if(r.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let c=0;c<r.length;c++){let h=0,u=!1;for(let g=0;g<r[c].length;g++)if(Xe(r[c][g])){if(u)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};h+=parseInt(r[c][g],10),u=!0}else{if(!/^[prnbqkPRNBQK]$/.test(r[c][g]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};h+=1,u=!1}if(h!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(t[3][1]=="3"&&t[1]=="w"||t[3][1]=="6"&&t[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};let n=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(let{color:c,regex:h}of n){if(!h.test(t[0]))return{ok:!1,error:`Invalid FEN: missing ${c} king`};if((t[0].match(h)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${c} kings`}}return Array.from(r[0]+r[7]).some(c=>c.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function ws(f,t){let e=f.from,s=f.to,r=f.piece,n=0,c=0,h=0;for(let u=0,g=t.length;u<g;u++){let d=t[u].from,A=t[u].to,p=t[u].piece;r===p&&e!==d&&s===A&&(n++,H(e)===H(d)&&c++,J(e)===J(d)&&h++)}return n>0?c>0&&h>0?w(e):h>0?w(e).charAt(1):w(e).charAt(0):""}function U(f,t,e,s,r,n=void 0,c=C.NORMAL){let h=H(s);if(r===T&&(h===ks||h===Ps))for(let u=0;u<ze.length;u++){let g=ze[u];f.push({color:t,from:e,to:s,piece:r,captured:n,promotion:g,flags:c|C.PROMOTION})}else f.push({color:t,from:e,to:s,piece:r,captured:n,flags:c})}function Ze(f){let t=f.charAt(0);return t>="a"&&t<="h"?f.match(/[a-h]\d.*[a-h]\d/)?void 0:T:(t=t.toLowerCase(),t==="o"?P:t)}function Ee(f){return f.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}var Se=class{_board=new Array(128);_turn=O;_header={};_kings={w:I,b:I};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(t=ne,{skipValidation:e=!1}={}){this.load(t,{skipValidation:e})}clear({preserveHeaders:t=!1}={}){this._board=new Array(128),this._kings={w:I,b:I},this._turn=O,this._castling={w:0,b:0},this._epSquare=I,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=t?this._header:{...Es},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(t,{skipValidation:e=!1,preserveHeaders:s=!1}={}){let r=t.split(/\s+/);if(r.length>=2&&r.length<6){let h=["-","-","0","1"];t=r.concat(h.slice(-(6-r.length))).join(" ")}if(r=t.split(/\s+/),!e){let{ok:h,error:u}=et(t);if(!h)throw new Error(u)}let n=r[0],c=0;this.clear({preserveHeaders:s});for(let h=0;h<n.length;h++){let u=n.charAt(h);if(u==="/")c+=8;else if(Xe(u))c+=parseInt(u,10);else{let g=u<"a"?O:K;this._put({type:u.toLowerCase(),color:g},w(c)),c++}}this._turn=r[1],r[2].indexOf("K")>-1&&(this._castling.w|=C.KSIDE_CASTLE),r[2].indexOf("Q")>-1&&(this._castling.w|=C.QSIDE_CASTLE),r[2].indexOf("k")>-1&&(this._castling.b|=C.KSIDE_CASTLE),r[2].indexOf("q")>-1&&(this._castling.b|=C.QSIDE_CASTLE),this._epSquare=r[3]==="-"?I:S[r[3]],this._halfMoves=parseInt(r[4],10),this._moveNumber=parseInt(r[5],10),this._hash=this._computeHash(),this._updateSetup(t),this._incPositionCount()}fen({forceEnpassantSquare:t=!1}={}){let e=0,s="";for(let c=S.a8;c<=S.h1;c++){if(this._board[c]){e>0&&(s+=e,e=0);let{color:h,type:u}=this._board[c];s+=h===O?u.toUpperCase():u.toLowerCase()}else e++;c+1&136&&(e>0&&(s+=e),c!==S.h1&&(s+="/"),e=0,c+=8)}let r="";this._castling[O]&C.KSIDE_CASTLE&&(r+="K"),this._castling[O]&C.QSIDE_CASTLE&&(r+="Q"),this._castling[K]&C.KSIDE_CASTLE&&(r+="k"),this._castling[K]&C.QSIDE_CASTLE&&(r+="q"),r=r||"-";let n="-";if(this._epSquare!==I)if(t)n=w(this._epSquare);else{let c=this._epSquare+(this._turn===O?16:-16),h=[c+1,c-1];for(let u of h){if(u&136)continue;let g=this._turn;if(this._board[u]?.color===g&&this._board[u]?.type===T){this._makeMove({color:g,from:u,to:this._epSquare,piece:T,captured:T,flags:C.EP_CAPTURE});let d=!this._isKingAttacked(g);if(this._undoMove(),d){n=w(this._epSquare);break}}}}return[s,this._turn,r,n,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(t){if(!this._board[t])return 0n;let{color:e,type:s}=this._board[t],r={w:0,b:1}[e],n={p:0,n:1,b:2,r:3,q:4,k:5}[s];return gs[r][n][t]}_epKey(){return this._epSquare===I?0n:ds[this._epSquare&7]}_castlingKey(){let t=this._castling.w>>5|this._castling.b>>3;return ms[t]}_computeHash(){let t=0n;for(let e=S.a8;e<=S.h1;e++){if(e&136){e+=7;continue}this._board[e]&&(t^=this._pieceKey(e))}return t^=this._epKey(),t^=this._castlingKey(),this._turn==="b"&&(t^=me),t}_updateSetup(t){this._history.length>0||(t!==ne?(this._header.SetUp="1",this._header.FEN=t):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(ne)}get(t){return this._board[S[t]]}findPiece(t){let e=[];for(let s=S.a8;s<=S.h1;s++){if(s&136){s+=7;continue}!this._board[s]||this._board[s]?.color!==t.color||this._board[s].color===t.color&&this._board[s].type===t.type&&e.push(w(s))}return e}put({type:t,color:e},s){return this._put({type:t,color:e},s)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(t,e){this._hash^=this._pieceKey(t),this._board[t]=e,this._hash^=this._pieceKey(t)}_put({type:t,color:e},s){if($s.indexOf(t.toLowerCase())===-1||!(s in S))return!1;let r=S[s];if(t==P&&!(this._kings[e]==I||this._kings[e]==r))return!1;let n=this._board[r];return n&&n.type===P&&(this._kings[n.color]=I),this._set(r,{type:t,color:e}),t===P&&(this._kings[e]=r),!0}_clear(t){this._hash^=this._pieceKey(t),delete this._board[t]}remove(t){let e=this.get(t);return this._clear(S[t]),e&&e.type===P&&(this._kings[e.color]=I),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),e}_updateCastlingRights(){this._hash^=this._castlingKey();let t=this._board[S.e1]?.type===P&&this._board[S.e1]?.color===O,e=this._board[S.e8]?.type===P&&this._board[S.e8]?.color===K;(!t||this._board[S.a1]?.type!==W||this._board[S.a1]?.color!==O)&&(this._castling.w&=-65),(!t||this._board[S.h1]?.type!==W||this._board[S.h1]?.color!==O)&&(this._castling.w&=-33),(!e||this._board[S.a8]?.type!==W||this._board[S.a8]?.color!==K)&&(this._castling.b&=-65),(!e||this._board[S.h8]?.type!==W||this._board[S.h8]?.color!==K)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===I)return;let t=this._epSquare+(this._turn===O?-16:16),e=this._epSquare+(this._turn===O?16:-16),s=[e+1,e-1];if(this._board[t]!==null||this._board[this._epSquare]!==null||this._board[e]?.color!==z(this._turn)||this._board[e]?.type!==T){this._hash^=this._epKey(),this._epSquare=I;return}let r=n=>!(n&136)&&this._board[n]?.color===this._turn&&this._board[n]?.type===T;s.some(r)||(this._hash^=this._epKey(),this._epSquare=I)}_attacked(t,e,s){let r=[];for(let n=S.a8;n<=S.h1;n++){if(n&136){n+=7;continue}if(this._board[n]===void 0||this._board[n].color!==t)continue;let c=this._board[n],h=n-e;if(h===0)continue;let u=h+119;if(Ss[u]&As[c.type]){if(c.type===T){if(h>0&&c.color===O||h<=0&&c.color===K)if(s)r.push(w(n));else return!0;continue}if(c.type==="n"||c.type==="k")if(s){r.push(w(n));continue}else return!0;let g=Cs[u],d=n+g,A=!1;for(;d!==e;){if(this._board[d]!=null){A=!0;break}d+=g}if(!A)if(s){r.push(w(n));continue}else return!0}}return s?r:!1}attackers(t,e){return e?this._attacked(e,S[t],!0):this._attacked(this._turn,S[t],!0)}_isKingAttacked(t){let e=this._kings[t];return e===-1?!1:this._attacked(z(t),e)}hash(){return this._hash.toString(16)}isAttacked(t,e){return this._attacked(e,S[t])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){let t={b:0,n:0,r:0,q:0,k:0,p:0},e=[],s=0,r=0;for(let n=S.a8;n<=S.h1;n++){if(r=(r+1)%2,n&136){n+=7;continue}let c=this._board[n];c&&(t[c.type]=c.type in t?t[c.type]+1:1,c.type===Z&&e.push(r),s++)}if(s===2)return!0;if(s===3&&(t[Z]===1||t[oe]===1))return!0;if(s===t[Z]+2){let n=0,c=e.length;for(let h=0;h<c;h++)n+=e[h];if(n===0||n===c)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:t=!1,square:e=void 0,piece:s=void 0}={}){let r=this._moves({square:e,piece:s});return t?r.map(n=>new j(this,n)):r.map(n=>this._moveToSan(n,r))}_moves({legal:t=!0,piece:e=void 0,square:s=void 0}={}){let r=s?s.toLowerCase():void 0,n=e?.toLowerCase(),c=[],h=this._turn,u=z(h),g=S.a8,d=S.h1,A=!1;if(r)if(r in S)g=d=S[r],A=!0;else return[];for(let E=g;E<=d;E++){if(E&136){E+=7;continue}if(!this._board[E]||this._board[E].color===u)continue;let{type:$}=this._board[E],y;if($===T){if(n&&n!==$)continue;y=E+ve[h][0],this._board[y]||(U(c,h,E,y,T),y=E+ve[h][1],Ns[h]===H(E)&&!this._board[y]&&U(c,h,E,y,T,void 0,C.BIG_PAWN));for(let q=2;q<4;q++)y=E+ve[h][q],!(y&136)&&(this._board[y]?.color===u?U(c,h,E,y,T,this._board[y].type,C.CAPTURE):y===this._epSquare&&U(c,h,E,y,T,T,C.EP_CAPTURE))}else{if(n&&n!==$)continue;for(let q=0,fe=Ye[$].length;q<fe;q++){let he=Ye[$][q];for(y=E;y+=he,!(y&136);){if(!this._board[y])U(c,h,E,y,$);else{if(this._board[y].color===h)break;U(c,h,E,y,$,this._board[y].type,C.CAPTURE);break}if($===oe||$===P)break}}}}if((n===void 0||n===P)&&(!A||d===this._kings[h])){if(this._castling[h]&C.KSIDE_CASTLE){let E=this._kings[h],$=E+2;!this._board[E+1]&&!this._board[$]&&!this._attacked(u,this._kings[h])&&!this._attacked(u,E+1)&&!this._attacked(u,$)&&U(c,h,this._kings[h],$,P,void 0,C.KSIDE_CASTLE)}if(this._castling[h]&C.QSIDE_CASTLE){let E=this._kings[h],$=E-2;!this._board[E-1]&&!this._board[E-2]&&!this._board[E-3]&&!this._attacked(u,this._kings[h])&&!this._attacked(u,E-1)&&!this._attacked(u,$)&&U(c,h,this._kings[h],$,P,void 0,C.QSIDE_CASTLE)}}if(!t||this._kings[h]===-1)return c;let p=[];for(let E=0,$=c.length;E<$;E++)this._makeMove(c[E]),this._isKingAttacked(h)||p.push(c[E]),this._undoMove();return p}move(t,{strict:e=!1}={}){let s=null;if(typeof t=="string")s=this._moveFromSan(t,e);else if(t===null)s=this._moveFromSan(be,e);else if(typeof t=="object"){let n=this._moves();for(let c=0,h=n.length;c<h;c++)if(t.from===w(n[c].from)&&t.to===w(n[c].to)&&(!("promotion"in n[c])||t.promotion===n[c].promotion)){s=n[c];break}}if(!s)throw typeof t=="string"?new Error(`Invalid move: ${t}`):new Error(`Invalid move: ${JSON.stringify(t)}`);if(this.isCheck()&&s.flags&C.NULL_MOVE)throw new Error("Null move not allowed when in check");let r=new j(this,s);return this._makeMove(s),this._incPositionCount(),r}_push(t){this._history.push({move:t,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(t,e){this._hash^=this._pieceKey(t),this._board[e]=this._board[t],delete this._board[t],this._hash^=this._pieceKey(e)}_makeMove(t){let e=this._turn,s=z(e);if(this._push(t),t.flags&C.NULL_MOVE){e===K&&this._moveNumber++,this._halfMoves++,this._turn=s,this._epSquare=I;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),t.captured&&(this._hash^=this._pieceKey(t.to)),this._movePiece(t.from,t.to),t.flags&C.EP_CAPTURE&&(this._turn===K?this._clear(t.to-16):this._clear(t.to+16)),t.promotion&&(this._clear(t.to),this._set(t.to,{type:t.promotion,color:e})),this._board[t.to].type===P){if(this._kings[e]=t.to,t.flags&C.KSIDE_CASTLE){let r=t.to-1,n=t.to+1;this._movePiece(n,r)}else if(t.flags&C.QSIDE_CASTLE){let r=t.to+1,n=t.to-2;this._movePiece(n,r)}this._castling[e]=0}if(this._castling[e]){for(let r=0,n=D[e].length;r<n;r++)if(t.from===D[e][r].square&&this._castling[e]&D[e][r].flag){this._castling[e]^=D[e][r].flag;break}}if(this._castling[s]){for(let r=0,n=D[s].length;r<n;r++)if(t.to===D[s][r].square&&this._castling[s]&D[s][r].flag){this._castling[s]^=D[s][r].flag;break}}if(this._hash^=this._castlingKey(),t.flags&C.BIG_PAWN){let r;e===K?r=t.to-16:r=t.to+16,!(t.to-1&136)&&this._board[t.to-1]?.type===T&&this._board[t.to-1]?.color===s||!(t.to+1&136)&&this._board[t.to+1]?.type===T&&this._board[t.to+1]?.color===s?(this._epSquare=r,this._hash^=this._epKey()):this._epSquare=I}else this._epSquare=I;t.piece===T?this._halfMoves=0:t.flags&(C.CAPTURE|C.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,e===K&&this._moveNumber++,this._turn=s,this._hash^=me}undo(){let t=this._hash,e=this._undoMove();if(e){let s=new j(this,e);return this._decPositionCount(t),s}return null}_undoMove(){let t=this._history.pop();if(t===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();let e=t.move;this._kings=t.kings,this._turn=t.turn,this._castling=t.castling,this._epSquare=t.epSquare,this._halfMoves=t.halfMoves,this._moveNumber=t.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=me;let s=this._turn,r=z(s);if(e.flags&C.NULL_MOVE)return e;if(this._movePiece(e.to,e.from),e.piece&&(this._clear(e.from),this._set(e.from,{type:e.piece,color:s})),e.captured)if(e.flags&C.EP_CAPTURE){let n;s===K?n=e.to-16:n=e.to+16,this._set(n,{type:T,color:r})}else this._set(e.to,{type:e.captured,color:r});if(e.flags&(C.KSIDE_CASTLE|C.QSIDE_CASTLE)){let n,c;e.flags&C.KSIDE_CASTLE?(n=e.to+1,c=e.to-1):(n=e.to-2,c=e.to+1),this._movePiece(c,n)}return e}pgn({newline:t=`
`,maxWidth:e=0}={}){let s=[],r=!1;for(let p in this._header)this._header[p]&&s.push(`[${p} "${this._header[p]}"]`+t),r=!0;r&&this._history.length&&s.push(t);let n=p=>{let E=this._comments[this.fen()];if(typeof E<"u"){let $=p.length>0?" ":"";p=`${p}${$}{${E}}`}return p},c=[];for(;this._history.length>0;)c.push(this._undoMove());let h=[],u="";for(c.length===0&&h.push(n(""));c.length>0;){u=n(u);let p=c.pop();if(!p)break;if(!this._history.length&&p.color==="b"){let E=`${this._moveNumber}. ...`;u=u?`${u} ${E}`:E}else p.color==="w"&&(u.length&&h.push(u),u=this._moveNumber+".");u=u+" "+this._moveToSan(p,this._moves({legal:!0})),this._makeMove(p)}if(u.length&&h.push(n(u)),h.push(this._header.Result||"*"),e===0)return s.join("")+h.join(" ");let g=function(){return s.length>0&&s[s.length-1]===" "?(s.pop(),!0):!1},d=function(p,E){for(let $ of E.split(" "))if($){if(p+$.length>e){for(;g();)p--;s.push(t),p=0}s.push($),p+=$.length,s.push(" "),p++}return g()&&p--,p},A=0;for(let p=0;p<h.length;p++){if(A+h[p].length>e&&h[p].includes("{")){A=d(A,h[p]);continue}A+h[p].length>e&&p!==0?(s[s.length-1]===" "&&s.pop(),s.push(t),A=0):p!==0&&(s.push(" "),A++),s.push(h[p]),A+=h[p].length}return s.join("")}header(...t){for(let e=0;e<t.length;e+=2)typeof t[e]=="string"&&typeof t[e+1]=="string"&&(this._header[t[e]]=t[e+1]);return this._header}setHeader(t,e){return this._header[t]=e??ae[t]??null,this.getHeaders()}removeHeader(t){return t in this._header?(this._header[t]=ae[t]||null,!0):!1}getHeaders(){let t={};for(let[e,s]of Object.entries(this._header))s!==null&&(t[e]=s);return t}loadPgn(t,{strict:e=!1,newlineChar:s=`\r?
`}={}){s!==`\r?
`&&(t=t.replace(new RegExp(s,"g"),`
`));let r=ps(t);this.reset();let n=r.headers,c="";for(let g in n)g.toLowerCase()==="fen"&&(c=n[g]),this.header(g,n[g]);if(!e)c&&this.load(c,{preserveHeaders:!0});else if(n.SetUp==="1"){if(!("FEN"in n))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(n.FEN,{preserveHeaders:!0})}let h=r.root;for(;h;){if(h.move){let g=this._moveFromSan(h.move,e);if(g==null)throw new Error(`Invalid move in PGN: ${h.move}`);this._makeMove(g),this._incPositionCount()}h.comment!==void 0&&(this._comments[this.fen()]=h.comment),h=h.variations[0]}let u=r.result;u&&Object.keys(this._header).length&&this._header.Result!==u&&this.setHeader("Result",u)}_moveToSan(t,e){let s="";if(t.flags&C.KSIDE_CASTLE)s="O-O";else if(t.flags&C.QSIDE_CASTLE)s="O-O-O";else{if(t.flags&C.NULL_MOVE)return be;if(t.piece!==T){let r=ws(t,e);s+=t.piece.toUpperCase()+r}t.flags&(C.CAPTURE|C.EP_CAPTURE)&&(t.piece===T&&(s+=w(t.from)[0]),s+="x"),s+=w(t.to),t.promotion&&(s+="="+t.promotion.toUpperCase())}return this._makeMove(t),this.isCheck()&&(this.isCheckmate()?s+="#":s+="+"),this._undoMove(),s}_moveFromSan(t,e=!1){let s=Ee(t);if(e||(s==="0-0"?s="O-O":s==="0-0-0"&&(s="O-O-O")),s==be)return{color:this._turn,from:0,to:0,piece:"k",flags:C.NULL_MOVE};let r=Ze(s),n=this._moves({legal:!0,piece:r});for(let p=0,E=n.length;p<E;p++)if(s===Ee(this._moveToSan(n[p],n)))return n[p];if(e)return null;let c,h,u,g,d,A=!1;if(h=s.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),h?(c=h[1],u=h[2],g=h[3],d=h[4],u.length==1&&(A=!0)):(h=s.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),h&&(c=h[1],u=h[2],g=h[3],d=h[4],u.length==1&&(A=!0))),r=Ze(s),n=this._moves({legal:!0,piece:c||r}),!g)return null;for(let p=0,E=n.length;p<E;p++)if(u){if((!c||c.toLowerCase()==n[p].piece)&&S[u]==n[p].from&&S[g]==n[p].to&&(!d||d.toLowerCase()==n[p].promotion))return n[p];if(A){let $=w(n[p].from);if((!c||c.toLowerCase()==n[p].piece)&&S[g]==n[p].to&&(u==$[0]||u==$[1])&&(!d||d.toLowerCase()==n[p].promotion))return n[p]}}else if(s===Ee(this._moveToSan(n[p],n)).replace("x",""))return n[p];return null}ascii(){let t=`   +------------------------+
`;for(let e=S.a8;e<=S.h1;e++){if(J(e)===0&&(t+=" "+"87654321"[H(e)]+" |"),this._board[e]){let s=this._board[e].type,n=this._board[e].color===O?s.toUpperCase():s.toLowerCase();t+=" "+n+" "}else t+=" . ";e+1&136&&(t+=`|
`,e+=8)}return t+=`   +------------------------+
`,t+="     a  b  c  d  e  f  g  h",t}perft(t){let e=this._moves({legal:!1}),s=0,r=this._turn;for(let n=0,c=e.length;n<c;n++)this._makeMove(e[n]),this._isKingAttacked(r)||(t-1>0?s+=this.perft(t-1):s++),this._undoMove();return s}setTurn(t){return this._turn==t?!1:(this.move("--"),!0)}turn(){return this._turn}board(){let t=[],e=[];for(let s=S.a8;s<=S.h1;s++)this._board[s]==null?e.push(null):e.push({square:w(s),type:this._board[s].type,color:this._board[s].color}),s+1&136&&(t.push(e),e=[],s+=8);return t}squareColor(t){if(t in S){let e=S[t];return(H(e)+J(e))%2===0?"light":"dark"}return null}history({verbose:t=!1}={}){let e=[],s=[];for(;this._history.length>0;)e.push(this._undoMove());for(;;){let r=e.pop();if(!r)break;t?s.push(new j(this,r)):s.push(this._moveToSan(r,this._moves())),this._makeMove(r)}return s}_getPositionCount(t){return this._positionCount.get(t)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(t){let e=this._positionCount.get(t)??0;e===1?this._positionCount.delete(t):this._positionCount.set(t,e-1)}_pruneComments(){let t=[],e={},s=r=>{r in this._comments&&(e[r]=this._comments[r])};for(;this._history.length>0;)t.push(this._undoMove());for(s(this.fen());;){let r=t.pop();if(!r)break;this._makeMove(r),s(this.fen())}this._comments=e}getComment(){return this._comments[this.fen()]}setComment(t){this._comments[this.fen()]=t.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){let t=this._comments[this.fen()];return delete this._comments[this.fen()],t}getComments(){return this._pruneComments(),Object.keys(this._comments).map(t=>({fen:t,comment:this._comments[t]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(t=>{let e=this._comments[t];return delete this._comments[t],{fen:t,comment:e}})}setCastlingRights(t,e){for(let r of[P,F])e[r]!==void 0&&(e[r]?this._castling[t]|=ie[r]:this._castling[t]&=~ie[r]);this._updateCastlingRights();let s=this.getCastlingRights(t);return(e[P]===void 0||e[P]===s[P])&&(e[F]===void 0||e[F]===s[F])}getCastlingRights(t){return{[P]:(this._castling[t]&ie[P])!==0,[F]:(this._castling[t]&ie[F])!==0}}moveNumber(){return this._moveNumber}};return ls(Is);})();
/*! Bundled license information:

chess.js/dist/esm/chess.js:
  (**
   * @license
   * Copyright (c) 2025, Jeff Hlywa (jhlywa@gmail.com)
   * All rights reserved.
   *
   * Redistribution and use in source and binary forms, with or without
   * modification, are permitted provided that the following conditions are met:
   *
   * 1. Redistributions of source code must retain the above copyright notice,
   *    this list of conditions and the following disclaimer.
   * 2. Redistributions in binary form must reproduce the above copyright notice,
   *    this list of conditions and the following disclaimer in the documentation
   *    and/or other materials provided with the distribution.
   *
   * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
   * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
   * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
   * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
   * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
   * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
   * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
   * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
   * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
   * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
   * POSSIBILITY OF SUCH DAMAGE.
   *)
*/

(function(){
'use strict';
var D = window.__CHESS_DATA, Chess = ChessLib.Chess;

/* ---------- i18n ---------- */
var STR = {
ar:{
 title:'شطرنج', play:'العب ضد الكمبيوتر', local:'لاعبين على نفس الجهاز', analysis:'تحليل', engineLoading:'Stockfish بيحمّل…', engineReady:'Stockfish جاهز', engineFail:'المحرك مش شغال', engineWasm:'سريع (WASM)', engineAsm:'JS',
 you:'أنت', white:'الأبيض', black:'الأسود', p1:'اللاعب ١ (أبيض)', p2:'اللاعب ٢ (أسود)', yourTurn:'دورك', whiteTurn:'دور الأبيض', blackTurn:'دور الأسود', thinking:'Stockfish بيفكر…', check:'كش!',
 newGame:'لعبة جديدة', undo:'تراجع', hint:'تلميح', resign:'استسلم', flip:'اقلب اللوحة', save:'احفظ', games:'المحفوظات', io:'FEN / PGN', settings:'الإعدادات', ccTitle:'مبارياتي من chess.com', ccUser:'اسمك على chess.com (أو لينك البروفايل)', ccPh:'مثلا: hikaru', ccGet:'هات المباريات', ccLoading:'بحمّل المباريات…', ccGames:'مباراة', ccNone:'مفيش مباريات عادية لقيتها', ccMore:'مباريات أقدم', ccAn:'حلّل', ccW:'كسبت', ccD:'تعادل', ccL:'خسرت', ccRated:'مصنّفة', ccCas:'ودية', ccDaily:'يومي', ccDay:' يوم', ccMin:'د', ccBad:'اكتب اسم مستخدم صحيح (حروف وأرقام و _ و - بس).', ccNf:'مفيش لاعب بالاسم ده على chess.com. راجع الاسم.', ccRl:'chess.com طلب نستنى شوية (طلبات كتير). جرب بعد دقيقة.', ccOff:'مفيش نت دلوقتي. وصّل وجرب تاني.', ccNet:'مقدرتش أوصل لـ chess.com. ممكن النت واقع، أو الاستضافة بتمنع الاتصال. جرب نسخة الأوفلاين (الملف المرفق) أو الصق الـ PGN يدوي من زرار FEN / PGN.', ccHttp:'chess.com رجّع خطأ', ccBadPgn:'مقدرتش أفتح المباراة دي (ممكن نوع لعب مختلف).', ccBtn:'chess.com', lxTitle:'مبارياتي من lichess', lxUser:'اسمك على lichess (أو لينك البروفايل)', lxPh:'مثلا: DrNykterstein', lxGet:'هات المباريات', lxLoading:'بحمّل المباريات…', lxGames:'مباراة', lxNone:'مفيش مباريات عادية لقيتها', lxMore:'مباريات أقدم', lxAn:'حلّل', lxW:'كسبت', lxD:'تعادل', lxL:'خسرت', lxRated:'مصنّفة', lxCas:'ودية', lxDaily:'يومي', lxBad:'اكتب اسم مستخدم صحيح (حروف وأرقام و _ و - بس).', lxNf:'مفيش لاعب بالاسم ده على lichess. راجع الاسم.', lxRl:'lichess طلب نستنى شوية (طلبات كتير). جرب بعد دقيقة.', lxOff:'مفيش نت دلوقتي. وصّل وجرب تاني.', lxNet:'مقدرتش أوصل لـ lichess. ممكن النت واقع. جرب تاني، أو الصق الـ PGN يدوي من زرار FEN / PGN.', lxHttp:'lichess رجّع خطأ', lxBadPgn:'مقدرتش أفتح المباراة دي (ممكن نوع لعب مختلف).', lxBtn:'lichess',
 start:'ابدأ اللعب', splashTxt:'العب ضد Stockfish أو حلّل أي مباراة بأقوى محرك، كله شغال جوه المتصفح حتى أوفلاين.', 
 yourColor:'لونك', rnd:'عشوائي', level:'مستوى الخصم', time:'الوقت', noClock:'من غير ساعة', min:'د', 
 begin:'يلا نبدأ', cancel:'إلغاء', close:'إغلاق', analyzeGame:'حلل المباراة', again:'العب تاني', 
 checkmate:'كش مات', stalemate:'تعادل (Stalemate)', draw:'تعادل', repetition:'تكرار الوضع 3 مرات', fifty:'قاعدة الـ50 حركة', insufficient:'مفيش مواد كفاية للكش مات', timeout:'خلص الوقت', resigned:'استسلام',
 youWin:'كسبت! 🎉', youLose:'خسرت المرة دي', whiteWins:'الأبيض كسب', blackWins:'الأسود كسب', drawn:'تعادل',
 engine:'المحرك', engineOn:'المحرك شغال', engineOff:'المحرك واقف', lines:'عدد الخطوط', depth:'العمق', nodes:'عُقد', 
 moves:'الحركات', noMoves:'لسه مفيش حركات. اتحرك أول حركة!', openingL:'الافتتاحية', 
 review:'مراجعة كاملة للمباراة', reviewing:'بيحلل المباراة…', reviewDone:'المراجعة خلصت', accuracy:'الدقة', stop:'وقف', 
 best:'الأفضل', good:'كويسة', excel:'ممتازة جداً', miss:'فرصة ضايعة', forced:'إجباري', inaccuracy:'غير دقيقة', mistake:'غلطة', blunder:'غلطة فادحة', brill:'عبقرية', great:'عظيمة', book:'من الكتاب', 
 bestWas:'الأفضل كان', backMain:'ارجع للخط الأصلي', backLive:'ارجع للعبة الحالية',
 fen:'FEN', pgn:'PGN', load:'حمّل', copy:'انسخ', copied:'اتنسخ ✓', invalid:'مدخل غير صالح', curPos:'الوضع الحالي', fullGame:'المباراة كاملة', pasteHere:'الصق هنا FEN أو PGN',
 savedGames:'المباريات المحفوظة', none:'مفيش مباريات محفوظة', saveCur:'احفظ المباراة الحالية', saved:'اتحفظت ✓', openA:'حلل', resume:'كمّل', del:'امسح', moves_n:'حركة',
 lang:'اللغة', sound:'الصوت', lite:'وضع الأجهزة الضعيفة', pieces:'شكل القطع', board:'لون اللوحة', tilt:'منظور ثلاثي الأبعاد', coords:'إحداثيات اللوحة', legal:'إظهار الحركات الممكنة', anim:'حركات انسيابية', autoflip:'اقلب اللوحة تلقائي', showEval:'شريط التقييم في اللعب', reviewSpeed:'سرعة المراجعة', fast:'سريعة', normal:'عادية', deep:'عميقة',
 engineNote:'التحليل بيشتغل بمحرك Stockfish 19 جوه جهازك.', hintShown:'أحسن حركة:', 
 lvNames:['مبتدئ جدًا','مبتدئ','هاوي','هاوي متقدم','ناشئ','نادي','نادي قوي','خبير','سيد','ماستر','ماستر دولي','جراند ماستر','جراند ماستر قوي','خارق','أقوى من أي بني آدم','أقصى قوة'],
 saveErr:'مش قادر أحفظ على الجهاز ده', eloL:'تقريبًا',
 lowTime:'الوقت', wdl:'كسب / تعادل / خسارة', whiteL:'الأبيض', blackL:'الأسود', result:'النتيجة', vs:'ضد', engineName:'Stockfish', localNote:'العب مع صاحبك على نفس الجهاز', 
 splashTip:'اسحب القطع أو اضغط عليها. كليك يمين وسحب بيرسم أسهم.', openingTxt:'افتتاحية', ready:'جاهز'
},
en:{
 title:'Chess', play:'Play vs Computer', local:'2 Players', analysis:'Analysis', engineLoading:'Loading Stockfish…', engineReady:'Stockfish ready', engineFail:'Engine unavailable', engineWasm:'fast (WASM)', engineAsm:'JS',
 you:'You', white:'White', black:'Black', p1:'Player 1 (White)', p2:'Player 2 (Black)', yourTurn:'Your move', whiteTurn:'White to move', blackTurn:'Black to move', thinking:'Stockfish is thinking…', check:'Check!',
 newGame:'New game', undo:'Undo', hint:'Hint', resign:'Resign', flip:'Flip board', save:'Save', games:'Saved', io:'FEN / PGN', settings:'Settings', ccTitle:'My games from chess.com', ccUser:'Your chess.com username (or profile link)', ccPh:'e.g. hikaru', ccGet:'Get games', ccLoading:'Loading games…', ccGames:'games', ccNone:'No standard games found', ccMore:'Older games', ccAn:'Analyse', ccW:'Won', ccD:'Draw', ccL:'Lost', ccRated:'Rated', ccCas:'Casual', ccDaily:'Daily', ccDay:' d', ccMin:'min', ccBad:'Enter a valid username (letters, digits, _ and - only).', ccNf:'No chess.com player with that name. Check the spelling.', ccRl:'chess.com asked us to slow down (too many requests). Try again in a minute.', ccOff:'You are offline. Reconnect and try again.', ccNet:'Could not reach chess.com. You may be offline, or the host blocks the connection. Try the offline file, or paste a PGN with the FEN / PGN button.', ccHttp:'chess.com returned an error', ccBadPgn:'Could not open that game (maybe a different variant).', ccBtn:'chess.com', lxTitle:'My games from lichess', lxUser:'Your lichess username (or profile link)', lxPh:'e.g. DrNykterstein', lxGet:'Get games', lxLoading:'Loading games…', lxGames:'games', lxNone:'No standard games found', lxMore:'Older games', lxAn:'Analyse', lxW:'Won', lxD:'Draw', lxL:'Lost', lxRated:'Rated', lxCas:'Casual', lxDaily:'Daily', lxBad:'Enter a valid username (letters, digits, _ and - only).', lxNf:'No lichess player with that name. Check the spelling.', lxRl:'lichess asked us to slow down (too many requests). Try again in a minute.', lxOff:'You are offline. Reconnect and try again.', lxNet:'Could not reach lichess. You may be offline. Try again, or paste a PGN with the FEN / PGN button.', lxHttp:'lichess returned an error', lxBadPgn:'Could not open that game (maybe a different variant).', lxBtn:'lichess',
 start:'Start playing', splashTxt:'Play Stockfish or analyze any game with a world-class engine, all running in your browser, even offline.',
 yourColor:'Your color', rnd:'Random', level:'Opponent strength', time:'Time control', noClock:'No clock', min:'min',
 begin:'Start', cancel:'Cancel', close:'Close', analyzeGame:'Analyze game', again:'Play again',
 checkmate:'Checkmate', stalemate:'Stalemate', draw:'Draw', repetition:'Threefold repetition', fifty:'50-move rule', insufficient:'Insufficient material', timeout:'Time out', resigned:'Resignation',
 youWin:'You won! 🎉', youLose:'You lost this one', whiteWins:'White wins', blackWins:'Black wins', drawn:'Draw',
 engine:'Engine', engineOn:'Engine on', engineOff:'Engine off', lines:'Lines', depth:'Depth', nodes:'Nodes',
 moves:'Moves', noMoves:'No moves yet. Make the first move!', openingL:'Opening',
 review:'Full game review', reviewing:'Analyzing game…', reviewDone:'Review complete', accuracy:'Accuracy', stop:'Stop',
 best:'Best', good:'Good', excel:'Excellent', miss:'Miss', forced:'Forced', inaccuracy:'Inaccuracy', mistake:'Mistake', blunder:'Blunder', brill:'Brilliant', great:'Great', book:'Book move',
 bestWas:'Best was', backMain:'Back to main line', backLive:'Back to live game',
 fen:'FEN', pgn:'PGN', load:'Load', copy:'Copy', copied:'Copied ✓', invalid:'Invalid input', curPos:'Current position', fullGame:'Full game', pasteHere:'Paste FEN or PGN here',
 savedGames:'Saved games', none:'No saved games', saveCur:'Save current game', saved:'Saved ✓', openA:'Analyze', resume:'Resume', del:'Delete', moves_n:'moves',
 lang:'Language', sound:'Sound', lite:'Low-end device mode', pieces:'Piece set', board:'Board theme', tilt:'3D perspective', coords:'Board coordinates', legal:'Show legal moves', anim:'Smooth animations', autoflip:'Auto-flip board', showEval:'Eval bar while playing', reviewSpeed:'Review speed', fast:'Fast', normal:'Normal', deep:'Deep',
 engineNote:'Analysis runs on Stockfish 19 inside your device.', hintShown:'Best move:',
 lvNames:['Absolute beginner','Beginner','Casual','Improver','Novice','Club player','Strong club','Expert','Candidate master','Master','International master','Grandmaster','Strong GM','Super GM','Beyond human','Max strength'],
 saveErr:'Could not save on this device', eloL:'about',
 lowTime:'Time', wdl:'Win / Draw / Loss', whiteL:'White', blackL:'Black', result:'Result', vs:'vs', engineName:'Stockfish', localNote:'Play a friend on this device',
 splashTip:'Drag or tap pieces. Right-click and drag draws arrows.', openingTxt:'Opening', ready:'Ready'
}};
var LEVELS = [ // elo label, skill, depth cap, limit elo
 {e:400,s:0,d:1},{e:600,s:0,d:2},{e:800,s:2,d:3},{e:1000,s:4,d:4},{e:1200,s:6,d:5},
 {e:1400,s:20,d:0,l:1400},{e:1600,s:20,d:0,l:1600},{e:1800,s:20,d:0,l:1800},{e:2000,s:20,d:0,l:2000},{e:2200,s:20,d:0,l:2200},
 {e:2400,s:20,d:0,l:2400},{e:2600,s:20,d:0,l:2600},{e:2800,s:20,d:0,l:2800},{e:3000,s:20,d:0,l:3000},{e:3190,s:20,d:0,l:3190},{e:3500,s:20,d:0}
];
var TCS = [{k:'none',b:0,i:0},{k:'3+0',b:180,i:0},{k:'5+3',b:300,i:3},{k:'10+0',b:600,i:0},{k:'15+10',b:900,i:10},{k:'30+0',b:1800,i:0}];
var THEMES = {emerald:['#eeeed2','#769656'],wood:['#f0d9b5','#b58863'],midnight:['#b8c4e6','#4f5f93'],marble:['#e9e6e0','#8a8d97'],gold:['#f5e6b8','#bb8b3d'],rose:['#f4dfe0','#b46a7b']};
var PIECE_SETS = ['cburnett','staunty','merida','cardinal','california'];
var START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
var VAL = {p:1,n:3,b:3,r:5,q:9};

/* ---------- helpers ---------- */
function $(s,r){return (r||document).querySelector(s);}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function sqName(f,r){return 'abcdefgh'[f]+(r+1);}
function sqXY(sq){return [sq.charCodeAt(0)-97, parseInt(sq[1],10)-1];}
function fen4(f){return f.split(' ').slice(0,4).join(' ');}
function winPct(cp){return 50+50*(2/(1+Math.exp(-0.00368208*cp))-1);}
function fmtEval(e){ if(!e) return '–'; if(e.mate!=null){ return (e.mate>0?'#':'-#')+Math.abs(e.mate);} var v=e.cp/100; return (v>0?'+':'')+v.toFixed(2).replace('-0.00','0.00').replace(/^\+0\.00$/,'0.00'); }
function evalCp(e){ if(!e) return 0; if(e.mate!=null) return (e.mate>0?1:-1)*(10000-Math.min(Math.abs(e.mate),99)*50); return e.cp; }
function parseFenBoard(fen){
  var rows=fen.split(' ')[0].split('/'), out={};
  for(var r=0;r<8;r++){var f=0;for(var i=0;i<rows[r].length;i++){var c=rows[r][i]; if(/\d/.test(c)) f+=+c; else {out[sqName(f,7-r)]=(c===c.toUpperCase()?'w':'b')+c.toUpperCase(); f++;}}}
  return out;
}
function fmtClock(ms){ if(ms<0)ms=0; var s=Math.ceil(ms/1000), m=Math.floor(s/60); s%=60; if(ms<10000&&ms>0){return '0:'+(ms/1000).toFixed(1).padStart(4,'0');} return m+':'+String(s).padStart(2,'0'); }

/* ---------- sound ---------- */
var AC=null;
function audio(){ if(!AC){ try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){} } if(AC&&AC.state==='suspended'){AC.resume();} return AC; }
function tone(freq,dur,type,vol,delay,slide){ var a=audio(); if(!a) return; var t=a.currentTime+(delay||0); var o=a.createOscillator(), g=a.createGain(); o.type=type||'sine'; o.frequency.setValueAtTime(freq,t); if(slide) o.frequency.exponentialRampToValueAtTime(slide,t+dur); g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(vol,t+0.008); g.gain.exponentialRampToValueAtTime(0.0001,t+dur); o.connect(g); g.connect(a.destination); o.start(t); o.stop(t+dur+0.02); }
function noise(dur,vol,delay,hp){ var a=audio(); if(!a) return; var t=a.currentTime+(delay||0); var n=Math.floor(a.sampleRate*dur), b=a.createBuffer(1,n,a.sampleRate), d=b.getChannelData(0); for(var i=0;i<n;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3); var s=a.createBufferSource(); s.buffer=b; var f=a.createBiquadFilter(); f.type='bandpass'; f.frequency.value=hp||1800; f.Q.value=0.9; var g=a.createGain(); g.gain.value=vol; s.connect(f); f.connect(g); g.connect(a.destination); s.start(t); }
var SND={
 move:function(v){tone(180,.09,'triangle',.5*v,0,90); noise(.06,.55*v,0,2200);},
 cap:function(v){tone(140,.14,'triangle',.7*v,0,60); noise(.12,.9*v,0,1400); tone(520,.05,'square',.08*v,0,300);},
 check:function(v){tone(660,.12,'sine',.25*v); tone(880,.18,'sine',.25*v,.1);},
 castle:function(v){SND.move(v); setTimeout(function(){SND.move(v);},120);},
 end:function(v){[392,494,587,784].forEach(function(f,i){tone(f,.45,'sine',.3*v,i*.13);});},
 lose:function(v){[392,330,262,196].forEach(function(f,i){tone(f,.4,'sine',.28*v,i*.16);});},
 start:function(v){tone(440,.1,'sine',.2*v);tone(660,.15,'sine',.2*v,.08);},
 err:function(v){tone(120,.15,'sawtooth',.25*v);}
};

/* ---------- storage ---------- */
function makeLocalStorage(){
  var mem={};
  return {
    get:function(k){ try{ var v=localStorage.getItem(k); return v?JSON.parse(v):null; }catch(e){ return mem[k]||null; } },
    set:function(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); return true; }catch(e){ mem[k]=v; return false; } }
  };
}

/* ---------- engine ---------- */
function Engine(){ this.w=null; this.kind=''; this.cur=null; this.ready=false; this.ready_p=null; this.onstatus=null; }
Engine.prototype.send=function(c){ if(this.w) this.w.postMessage(c); };
Engine.prototype.boot=function(kind){
  var self=this;
  return new Promise(function(res,rej){
    var pre='postMessage("PRE");self.addEventListener("error",function(e){postMessage("WERR "+e.message)});self.addEventListener("unhandledrejection",function(e){postMessage("REJ "+(e.reason&&e.reason.message||e.reason))});';
    if(kind==='wasm'){ pre+='var __b=atob("'+D.wasm+'");var __u=new Uint8Array(__b.length);for(var i=0;i<__b.length;i++)__u[i]=__b.charCodeAt(i);self.fetch=function(){return Promise.resolve(new Response(__u.slice(),{status:200,headers:{"Content-Type":"application/wasm"}}));};\n'; }
    var src=pre+(kind==='wasm'?D.sfJs:D.sfAsm);
    var url=URL.createObjectURL(new Blob([src],{type:'text/javascript'}));
    var w;
    try{ w=new Worker(url); }catch(e){ return rej(e); }
    var done=false, timer=setTimeout(function(){ if(!done){done=true; try{w.terminate();}catch(e){} rej(new Error('timeout'));} }, kind==='wasm'?9000:25000);
    var stage=0;
    w.onerror=function(e){ if(!done){done=true;clearTimeout(timer);try{w.terminate();}catch(x){} rej(new Error(e.message||'worker error'));} };
    w.onmessage=function(e){
      var l=String(e.data);
      if(!done && (l.indexOf('REJ ')===0||l.indexOf('WERR ')===0)){ done=true; clearTimeout(timer); try{w.terminate();}catch(x){} return rej(new Error(l)); }
      if(!done){
        if(l==='uciok'&&stage===0){ stage=1; w.postMessage('setoption name Hash value '+(self.hash||32)); w.postMessage('setoption name Threads value '+(self.threads||1)); w.postMessage('setoption name UCI_ShowWDL value true'); w.postMessage('isready'); }
        else if(l==='readyok'&&stage===1){ done=true; clearTimeout(timer); self.w=w; self.kind=kind; w.onmessage=function(ev){ self.handle(String(ev.data)); }; res(kind); }
        return;
      }
    };
    w.postMessage('uci');
  });
};
Engine.prototype.init=function(){
  var self=this;
  if(this.ready_p) return this.ready_p;
  this.ready_p=(async function(){
    var kinds=['wasm','asm'];
    for(var i=0;i<kinds.length;i++){
      try{ await self.boot(kinds[i]); self.ready=true; return true; }catch(e){ try{console.warn('engine '+kinds[i]+' failed',e&&e.message);}catch(x){} }
    }
    return false;
  })();
  return this.ready_p;
};
Engine.prototype.parseInfo=function(l,turn){
  if(l.indexOf('info')!==0||l.indexOf(' score ')<0||l.indexOf(' pv ')<0) return null;
  var m, o={};
  m=l.match(/ depth (\d+)/); o.depth=m?+m[1]:0;
  m=l.match(/ multipv (\d+)/); o.pvn=m?+m[1]:1;
  m=l.match(/ score (cp|mate) (-?\d+)/); if(!m) return null;
  var v=+m[2]; if(turn==='b') v=-v;
  if(m[1]==='cp') o.cp=v; else o.mate=v;
  m=l.match(/ wdl (\d+) (\d+) (\d+)/); if(m) o.wdl=[+m[1],+m[2],+m[3]];
  m=l.match(/ nodes (\d+)/); o.nodes=m?+m[1]:0;
  m=l.match(/ nps (\d+)/); o.nps=m?+m[1]:0;
  m=l.match(/ time (\d+)/); o.time=m?+m[1]:0;
  m=l.match(/ pv (.+)$/); o.pv=m?m[1].trim().split(/\s+/):[];
  return o;
};
Engine.prototype.handle=function(l){
  var c=this.cur; if(!c) return;
  if(l.indexOf('bestmove')===0){ var p=l.split(/\s+/); this.cur=null; clearTimeout(c.wd); c.resolve({best:p[1]==='(none)'?null:p[1],ponder:p[3]||null}); return; }
  var o=this.parseInfo(l,c.turn); if(o&&c.onInfo) c.onInfo(o);
};
Engine.prototype.restart=function(){
  if(this.rp) return this.rp;
  var self=this;
  this.rp=(async function(){
    var kind=self.kind||'wasm', old=self.w; self.w=null; self.ready=false;
    try{ if(old) old.terminate(); }catch(e){}
    var c=self.cur; self.cur=null; if(c){ clearTimeout(c.wd); c.resolve({best:null,ponder:null,restarted:true}); }
    var kinds=[kind].concat(['wasm','asm'].filter(function(k){return k!==kind;}));
    for(var i=0;i<kinds.length;i++){
      try{ await self.boot(kinds[i]); self.ready=true; return true; }catch(e){ try{console.warn('engine restart '+kinds[i]+' failed',e&&e.message);}catch(x){} }
    }
    return false;
  })().then(function(r){ self.rp=null; if(self.onrestart) try{self.onrestart(r);}catch(e){} return r; });
  return this.rp;
};
Engine.prototype.stop=function(){
  var c=this.cur, self=this;
  if(!c) return this.rp||Promise.resolve();
  this.send('stop');
  return new Promise(function(res){
    var t=setTimeout(function(){ if(self.cur===c) self.restart(); }, self.kind==='asm'?6000:2500);
    c.done.then(function(){ clearTimeout(t); return self.rp; }).then(function(){ res(); });
  });
};
Engine.prototype.search=function(o){
  var self=this, my=(this.seq=(this.seq||0)+1);
  if(this.cur&&this.cur.live&&this.w) this.send('stop');
  var p=(this.chain||Promise.resolve()).then(function(){ return self._run(o,my); });
  this.chain=p.catch(function(){});
  return p;
};
Engine.prototype._run=async function(o,my){
  if(this.rp) await this.rp;
  if(!this.ready) return {best:null,failed:true};
  if(o.live&&this.seq!==my) return {best:null,superseded:true};
  if(this.cur) await this.stop();
  if(this.rp) await this.rp;
  if(!this.ready) return {best:null,failed:true};
  var self=this, c={turn:o.fen.split(' ')[1], onInfo:o.onInfo, live:!!o.live};
  c.done=new Promise(function(r){c.resolve=r;});
  this.cur=c;
  this.send('setoption name MultiPV value '+(o.multipv||1));
  if(o.limitElo){ this.send('setoption name UCI_LimitStrength value true'); this.send('setoption name UCI_Elo value '+o.limitElo); } else this.send('setoption name UCI_LimitStrength value false');
  this.send('setoption name Skill Level value '+(o.skill==null?20:o.skill));
  if(o.moves&&o.moves.length) this.send('position fen '+o.startFen+' moves '+o.moves.join(' ')); else this.send('position fen '+o.fen);
  var g='go';
  if(o.infinite) g+=' infinite'; else { if(o.depth) g+=' depth '+o.depth; if(o.movetime) g+=' movetime '+o.movetime; }
  this.send(g);
  if(!o.infinite){
    var lim=o.movetime?(o.movetime+(this.kind==='asm'?20000:10000)):60000;
    c.wd=setTimeout(function(){ if(self.cur===c) self.restart(); }, lim);
  }
  if(c.live&&this.seq!==my) setTimeout(function(){ if(self.cur===c) self.send('stop'); },60);
  var r=await c.done; clearTimeout(c.wd); return r;
};
window.__CX={STR:STR,LEVELS:LEVELS,TCS:TCS,THEMES:THEMES,PIECE_SETS:PIECE_SETS,START:START,VAL:VAL,$:$,esc:esc,sqName:sqName,sqXY:sqXY,fen4:fen4,winPct:winPct,fmtEval:fmtEval,evalCp:evalCp,parseFenBoard:parseFenBoard,fmtClock:fmtClock,SND:SND,audio:audio,makeLocalStorage:makeLocalStorage,Engine:Engine,Chess:Chess,D:D};
})();

(function(){
'use strict';
var X=window.__CX, D=X.D, Chess=X.Chess, STR=X.STR, LEVELS=X.LEVELS, TCS=X.TCS, THEMES=X.THEMES, START=X.START;
var esc=X.esc, fen4=X.fen4, SND=X.SND, winPct=X.winPct, fmtEval=X.fmtEval, evalCp=X.evalCp;
var ENG=null;

function init(root, opts){
opts=opts||{};
var store=opts.storage||X.makeLocalStorage();
var maxGamesBytes=opts.maxGamesBytes||14000;
var S={
  settings:Object.assign({lang:'ar',sound:true,pieces:'cburnett',theme:'emerald',tilt:false,coords:true,legal:true,anim:true,autoflip:false,showEval:false,speed:'normal',multipv:3,engineOn:true,lite:false},store.get('chess.settings.v1')||{}),
  mode:'play', flipped:false, game:null, cfg:{color:'w',level:8,tc:'none',autoflip:false},
  sel:null, legal:[], hint:null, userArrows:[], userHL:[], live:{lines:{},depth:0,nps:0,nodes:0}, thinking:false, token:0, anToken:0,
  review:{running:false,progress:0,total:0,token:0}, cache:{}, pieceEls:[], engStatus:'loading', engKind:'', drag:null, promo:null, over:null
};
root.classList.add('cx-root'); if(opts.standalone) root.classList.add('cx-standalone');
if(ENG==null) ENG=new X.Engine();
function t(k){ var d=STR[S.settings.lang]; return d[k]!=null?d[k]:(STR.en[k]!=null?STR.en[k]:k); }
function saveSettings(){ store.set('chess.settings.v1',S.settings); }
function toast(msg){ var e=document.createElement('div'); e.className='cx-toast'; e.textContent=msg; root.appendChild(e); setTimeout(function(){e.remove();},1800); }
function vol(){ return S.settings.sound?0.8:0; }
function snd(n){ if(S.settings.sound&&SND[n]) try{SND[n](0.8);}catch(e){} }

/* ----- game model ----- */
function newGame(fen){ return {startFen:fen||START, plies:[], cur:0, result:null, reason:null, backup:null, white:'', black:'', clocks:null}; }
function G(){return S.game;}
function fenAt(i){ var g=S.game; return i===0?g.startFen:g.plies[i-1].fen; }
function curFen(){ return fenAt(S.game.cur); }
function turnOf(f){ return f.split(' ')[1]; }
function replay(startFen, ucis){
  var c=new Chess(startFen), plies=[];
  for(var i=0;i<ucis.length;i++){
    var u=ucis[i], m; try{ m=c.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]}); }catch(e){ m=null; }
    if(!m) break;
    plies.push(plyFrom(m,c));
  }
  return plies;
}
function plyFrom(m,c){ return {san:m.san,uci:m.from+m.to+(m.promotion||''),from:m.from,to:m.to,fen:c.fen(),cap:m.captured||null,promo:m.promotion||null,flags:m.flags,color:m.color,check:c.inCheck(),mate:c.isCheckmate(),piece:m.piece}; }

/* ----- skeleton ----- */
function mount(){
  var L=S.settings.lang; S.pieceEls=[];
  root.setAttribute('dir',L==='ar'?'rtl':'ltr'); root.setAttribute('lang',L);
  root.innerHTML=
  '<header class="cx-top"><div class="cx-logo"><i>♞</i><b>'+t('title')+'</b><small>Stockfish</small></div>'+
  '<nav class="cx-tabs">'+['play','local','analysis'].map(function(m){return '<button data-act="mode" data-v="'+m+'" class="'+(S.mode===m?'on':'')+'">'+t(m)+'</button>';}).join('')+'</nav>'+
  '<div class="cx-tools"><span class="cx-pill" id="cx-eng"><b></b><span></span></span>'+
  '<button class="cx-ib" data-act="lang" title="'+t('lang')+'">'+(L==='ar'?'EN':'ع')+'</button>'+
  '<button class="cx-ib '+(S.settings.sound?'on':'')+'" data-act="sound" title="'+t('sound')+'">'+(S.settings.sound?'🔊':'🔇')+'</button>'+
  '<button class="cx-ib" data-act="settings" title="'+t('settings')+'">⚙</button></div></header>'+
  '<main class="cx-main"><section class="cx-boardcol">'+
  '<div class="cx-player" id="cx-ptop"></div>'+
  '<div class="cx-boardrow"><div class="cx-evalbar" id="cx-eb"><span class="t"></span><div class="w"></div><span class="b"></span></div>'+
  '<div class="cx-stage" id="cx-stage"><div class="cx-board3d"><div class="cx-board" id="cx-board"><div class="cx-sqs" id="cx-sqs"></div><div class="cx-hl" id="cx-hl"></div><div class="cx-pcs" id="cx-pcs"></div><svg class="cx-arrows" id="cx-arr" viewBox="0 0 100 100"></svg><div class="cx-bdg" id="cx-bdg"></div></div></div><canvas class="cx-fx" id="cx-fx"></canvas></div></div>'+
  '<div class="cx-player" id="cx-pbot"></div>'+
  '<div class="cx-navbar">'+
   '<button class="cx-btn" data-act="nav" data-v="first">⏮</button><button class="cx-btn" data-act="nav" data-v="prev">◀</button><button class="cx-btn" data-act="nav" data-v="next">▶</button><button class="cx-btn" data-act="nav" data-v="last">⏭</button><button class="cx-btn" data-act="flip" title="'+t('flip')+'">⇅</button></div>'+
  '</section><aside class="cx-panel" id="cx-panel"></aside></main>'+
  '<div class="cx-splash'+(S.entered?' hide':'')+'" id="cx-splash"><div class="k">♞</div><h1>'+t('title')+' · Stockfish</h1><p>'+t('splashTxt')+'</p><button class="cx-btn pri" data-act="enter">'+t('start')+'</button><p style="font-size:12.5px">'+t('splashTip')+'</p></div>';
  buildSquares(); applyTheme(); applyLite(); buildPanel(); refreshEngPill();
}
function applyTheme(){ var th=THEMES[S.settings.theme]||THEMES.emerald; root.style.setProperty('--sq-l',th[0]); root.style.setProperty('--sq-d',th[1]); $('#cx-stage').classList.toggle('tilt',!!S.settings.tilt&&!S.settings.lite); }
function applyLite(){
  root.classList.toggle('lite',!!S.settings.lite);
  if(ENG){ ENG.hash=S.settings.lite?16:32; ENG.threads=1; if(ENG.w){ ENG.send('setoption name Hash value '+ENG.hash); ENG.send('setoption name Threads value 1'); } }
}
function $(s){ return root.querySelector(s); }
function bottomColor(){ return S.flipped?'b':'w'; }
function sqPos(sq){ var xy=X.sqXY(sq); return S.flipped?[7-xy[0],xy[1]]:[xy[0],7-xy[1]]; }
function buildSquares(){
  var h='';
  for(var y=0;y<8;y++)for(var x=0;x<8;x++){
    var f=S.flipped?7-x:x, r=S.flipped?y:7-y, sq=X.sqName(f,r), light=((f+r)%2===1);
    h+='<div class="cx-sq '+(light?'l':'d')+'" data-sq="'+sq+'">'+(S.settings.coords&&x===0?'<i class="r">'+(r+1)+'</i>':'')+(S.settings.coords&&y===7?'<i class="f">'+'abcdefgh'[f]+'</i>':'')+'</div>';
  }
  $('#cx-sqs').innerHTML=h;
}

/* ----- panel ----- */
function buildPanel(){
  var p=$('#cx-panel'), m=S.mode, h='';
  if(m==='play'||m==='local'){
    h+='<div class="cx-card"><div class="cx-status" id="cx-status"></div><div class="cx-opening" id="cx-opening"></div><div class="cx-row" id="cx-actions"></div><div id="cx-note"></div></div>';
  } else {
    h+='<div class="cx-card"><h4><span>'+t('engine')+' · <span id="cx-engname" style="color:var(--mut);font-weight:600"></span></span><span style="display:flex;gap:5px;align-items:center">'+
      [1,2,3,4,5].map(function(n){return '<button class="cx-btn sm '+(S.settings.multipv===n?'pri':'')+'" data-act="mpv" data-v="'+n+'" style="padding:3px 8px">'+n+'</button>';}).join('')+
      '<button class="cx-btn sm '+(S.settings.engineOn?'pri':'')+'" data-act="engtoggle">'+(S.settings.engineOn?'⏸':'▶')+'</button></span></h4>'+
      '<div class="cx-lines" id="cx-lines"></div><div class="cx-eng" id="cx-stats"></div></div>';
  }
  h+='<div class="cx-card"><h4><span>'+t('moves')+'</span><span id="cx-opn" style="color:var(--mut);font-weight:600;text-transform:none;letter-spacing:0"></span></h4><div class="cx-moves" id="cx-moves"></div><div id="cx-varbar"></div></div>';
  if(m==='analysis'){
    h+='<div class="cx-card"><h4><span>'+t('review')+'</span></h4><div id="cx-revctl"></div><div id="cx-rev"></div></div>';
  }
  h+='<div class="cx-row" style="margin-top:0;justify-content:center"><button class="cx-btn" data-act="save">💾 '+t('save')+'</button><button class="cx-btn" data-act="games">📂 '+t('games')+'</button><button class="cx-btn" data-act="io">📋 '+t('io')+'</button><button class="cx-btn" data-act="cc">♟ '+t('ccBtn')+'</button><button class="cx-btn" data-act="lx">♞ '+t('lxBtn')+'</button></div>';
  p.innerHTML=h;
  updateAll();
}

/* ----- update everything ----- */
function updateAll(){
  syncPieces(false); drawHL(); drawArrows(); updatePlayers(); updateStatus(); updateMoves(); updateLines(); updateEvalBar(); updateReviewUI(); updateEngPill();
}
function afterNav(anim){
  S.sel=null; S.legal=[]; S.hint=null;
  syncPieces(anim); drawHL(); drawArrows(); updatePlayers(); updateStatus(); updateMoves(); updateEvalBar(); updateReviewUI();
  restartAnalysis(); saveCur();
}

/* ----- pieces ----- */
function pieceImg(pc){ return D.pieces[S.settings.pieces][pc]; }
function pcTransform(sq){ var p=sqPos(sq); return 'translate('+(p[0]*100)+'%,'+(p[1]*100)+'%)'; }
function syncPieces(anim){
  var layer=$('#cx-pcs'); if(!layer) return;
  anim=anim&&S.settings.anim;
  var nb=X.parseFenBoard(curFen()), keep=[], free=[], claimed={};
  S.pieceEls.forEach(function(p){ if(nb[p.sq]===p.pc&&!claimed[p.sq]){claimed[p.sq]=1;keep.push(p);}else free.push(p); });
  var need=Object.keys(nb).filter(function(s){return !claimed[s];});
  var next=keep.slice();
  free.forEach(function(p){
    var best=null,bd=1e9; need.forEach(function(sq){ if(nb[sq]===p.pc){ var a=X.sqXY(p.sq),b=X.sqXY(sq),d=Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1]); if(d<bd){bd=d;best=sq;} } });
    if(best){ need.splice(need.indexOf(best),1); p.sq=best; p.el.classList.toggle('noanim',!anim); p.el.style.zIndex=anim?10:''; p.el.style.transform=pcTransform(best); next.push(p); if(anim) setTimeout(function(){p.el.style.zIndex='';},260); }
    else { p.el.classList.add('out'); (function(el){ setTimeout(function(){el.remove();},anim?260:0); })(p.el); if(!anim) p.el.remove(); }
  });
  need.forEach(function(sq){ next.push(makePiece(sq,nb[sq],anim)); });
  S.pieceEls=next;
}
function makePiece(sq,pc,fade){
  var el=document.createElement('div'); el.className='cx-pc noanim'; el.style.transform=pcTransform(sq);
  var d=document.createElement('div'); d.style.backgroundImage='url('+pieceImg(pc)+')'; el.appendChild(d);
  if(fade){ el.style.opacity=0; }
  $('#cx-pcs').appendChild(el);
  if(fade){ requestAnimationFrame(function(){ el.classList.remove('noanim'); el.style.opacity=1; }); } 
  return {el:el,sq:sq,pc:pc};
}
function rebuildPieces(){ S.pieceEls.forEach(function(p){p.el.remove();}); S.pieceEls=[]; syncPieces(false); }
function repositionAll(){ S.pieceEls.forEach(function(p){ p.el.classList.add('noanim'); p.el.style.transform=pcTransform(p.sq); }); }

/* ----- highlights & arrows ----- */
function hlDiv(sq,cls){ var p=sqPos(sq); return '<div class="cx-h '+cls+'" style="left:'+(p[0]*12.5)+'%;top:'+(p[1]*12.5)+'%"></div>'; }
function drawHL(){
  var g=S.game, h='';
  if(g.cur>0){ var pl=g.plies[g.cur-1]; h+=hlDiv(pl.from,'last')+hlDiv(pl.to,'last'); if(pl.check){ var kc=new Chess(curFen()); var ks=findKing(kc,turnOf(curFen())); if(ks) h+=hlDiv(ks,'chk'); } }
  else { try{ var c0=new Chess(curFen()); if(c0.inCheck()){ h+=hlDiv(findKing(c0,turnOf(curFen())),'chk'); } }catch(e){} }
  S.userHL.forEach(function(sq){ h+=hlDiv(sq,'user'); });
  if(S.sel){ h+=hlDiv(S.sel,'sel'); if(S.settings.legal) S.legal.forEach(function(m){ h+=hlDiv(m.to,(m.captured||m.flags.indexOf('e')>=0)?'cap':'dot'); }); }
  $('#cx-hl').innerHTML=h;
  drawBadge();
}

function drawBadge(){
  var el=$('#cx-bdg'); if(!el) return;
  var g=S.game, rv=(S.mode==='analysis'&&g.cur>0)?reviewData():null, r=rv&&rv[g.cur-1];
  if(!r||!r.cls||!QSYM[r.cls]){ el.innerHTML=''; return; }
  var q=QSYM[r.cls], p=sqPos(g.plies[g.cur-1].to), x=p[0], y=p[1];
  var left=x===7?100-6.8:(x+1)*12.5-5.2, top=y===0?0.4:y*12.5-1.2;
  el.innerHTML='<div class="cx-badge '+q[1]+'" title="'+esc(t(QLBL[r.cls]))+'" style="left:'+left+'%;top:'+top+'%">'+q[0]+'</div>';
}
function statTable(sum){
  var ks=[['brill','brill'],['great','great'],['best','best'],['excel','excel'],['good','good'],['book','book'],['forced','forced'],['inac','inaccuracy'],['mist','mistake'],['miss','miss'],['blun','blunder']];
  var h='<table class="cx-stat"><thead><tr><th></th><th>&#9898; '+t('whiteL')+'</th><th>&#9899; '+t('blackL')+'</th></tr></thead><tbody>';
  ks.forEach(function(a){ var q=QSYM[a[0]], w=sum.w.c[a[0]]||0, b=sum.b.c[a[0]]||0;
    h+='<tr><td><b class="'+q[1]+'">'+q[0]+'</b> '+t(a[1])+'</td><td class="'+(w?'nz':'')+'">'+w+'</td><td class="'+(b?'nz':'')+'">'+b+'</td></tr>'; });
  return h+'</tbody></table>';
}
function findKing(c,color){ var b=c.board(); for(var r=0;r<8;r++)for(var f=0;f<8;f++){ var q=b[r][f]; if(q&&q.type==='k'&&q.color===color) return q.square; } return null; }
function arrowSvg(from,to,color,w,op){
  var a=sqPos(from), b=sqPos(to), x1=a[0]*12.5+6.25, y1=a[1]*12.5+6.25, x2=b[0]*12.5+6.25, y2=b[1]*12.5+6.25;
  var dx=x2-x1, dy=y2-y1, len=Math.sqrt(dx*dx+dy*dy)||1, ux=dx/len, uy=dy/len;
  var knight=(Math.abs(dx)===25&&Math.abs(dy)===12.5)||(Math.abs(dx)===12.5&&Math.abs(dy)===25);
  var hl=w*2.2, hw=w*1.9, sx=x1+ux*3, sy=y1+uy*3, ex=x2-ux*(hl*0.9+1.2), ey=y2-uy*(hl*0.9+1.2);
  var tx=x2-ux*1.2, ty=y2-uy*1.2, px=-uy, py=ux;
  var head=(tx)+','+(ty)+' '+(ex+px*hw/2)+','+(ey+py*hw/2)+' '+(ex-px*hw/2)+','+(ey-py*hw/2);
  return '<g opacity="'+(op||.85)+'"><line x1="'+sx+'" y1="'+sy+'" x2="'+ex+'" y2="'+ey+'" stroke="'+color+'" stroke-width="'+w+'" stroke-linecap="round"/><polygon points="'+head+'" fill="'+color+'"/></g>';
}
function drawArrows(){
  var h='', g=S.game, fen=curFen();
  var seen={};
  function add(from,to,col,w,op){ var k=from+to; if(seen[k]) return; seen[k]=1; h+=arrowSvg(from,to,col,w,op); }
  var rv=reviewData();
  if(S.mode==='analysis'&&S.settings.engineOn){
    var cols=['#2fd47a','#4aa3ff','#f5a524','#c084fc','#94a3b8'];
    var ls=S.live.lines, ks=Object.keys(ls).map(Number).sort();
    ks.forEach(function(k,i){ var ln=ls[k]; if(ln&&ln.pv&&ln.pv[0]&&ln.fen===fen&&k<=S.settings.multipv) add(ln.pv[0].slice(0,2),ln.pv[0].slice(2,4),cols[i]||cols[4],i===0?2.2:1.6,i===0?.9:.65); });
  }
  if(S.mode==='analysis'&&g.cur>0&&rv&&rv[g.cur-1]&&rv[g.cur-1].cls&&/inac|mist|blun|miss/.test(rv[g.cur-1].cls)&&rv[g.cur-1].best){ var bu=rv[g.cur-1].best; add(bu.slice(0,2),bu.slice(2,4),'#2fd47a',2,.8); }
  if(S.hint) add(S.hint.slice(0,2),S.hint.slice(2,4),'#2fd47a',2.2,.9);
  S.userArrows.forEach(function(a){ add(a[0],a[1],'#f59e0b',1.9,.85); });
  $('#cx-arr').innerHTML=h;
}

/* ----- players ----- */
function pname(c){
  var m=S.mode, g=S.game;
  if(m==='play'){ if(c===S.cfg.color) return [t('you'),''];  var lv=LEVELS[S.cfg.level]; return ['Stockfish','<bdi>≈'+lv.e+' Elo</bdi>']; }
  if(m==='local') return [c==='w'?t('p1'):t('p2'),''];
  var nm=c==='w'?g.white:g.black; return [nm||(c==='w'?t('white'):t('black')),''];
}
function capturedFor(fen){
  var b=X.parseFenBoard(fen), cnt={w:{p:0,n:0,b:0,r:0,q:0},b:{p:0,n:0,b:0,r:0,q:0}};
  Object.keys(b).forEach(function(s){ var c=b[s][0], ty=b[s][1].toLowerCase(); if(cnt[c][ty]!=null) cnt[c][ty]++; });
  var init={p:8,n:2,b:2,r:2,q:1}, lost={w:[],b:[]}, mat={w:0,b:0};
  ['q','r','b','n','p'].forEach(function(ty){ ['w','b'].forEach(function(c){ var miss=Math.max(0,init[ty]-cnt[c][ty]); for(var i=0;i<miss;i++) lost[c].push(ty); }); });
  ['p','n','b','r','q'].forEach(function(ty){ ['w','b'].forEach(function(c){ mat[c]+=cnt[c][ty]*X.VAL[ty]; }); });
  return {lost:lost,diff:mat.w-mat.b};
}
function playerHTML(c){
  var n=pname(c), cap=capturedFor(curFen()), enemy=c==='w'?'b':'w';
  var imgs=cap.lost[enemy].map(function(ty){return '<img src="'+pieceImg(enemy+ty.toUpperCase())+'">';}).join('');
  var d=c==='w'?cap.diff:-cap.diff;
  var av=(S.mode==='play'&&c!==S.cfg.color)?'🤖':(c==='w'?'♔':'♚');
  var ck=G().clocks;
  return '<div class="av">'+av+'</div><div class="nm">'+esc(n[0])+(n[1]?'<small>'+n[1]+'</small>':'')+'</div><div class="cap">'+imgs+(d>0?'<em>+'+d+'</em>':'')+'</div>'+(ck?'<div class="cx-clock" data-c="'+c+'">'+X.fmtClock(ck[c])+'</div>':'');
}
function updatePlayers(){
  var bc=bottomColor(), tc=bc==='w'?'b':'w';
  $('#cx-ptop').innerHTML=playerHTML(tc); $('#cx-pbot').innerHTML=playerHTML(bc);
  updateClocks();
}
function updateClocks(){
  var ck=G().clocks; if(!ck) return;
  var g=G(), run=!g.result&&g.plies.length>0&&(S.mode==='play'||S.mode==='local')?turnOf(fenAt(g.plies.length)):null;
  root.querySelectorAll('.cx-clock').forEach(function(el){ var c=el.dataset.c; el.textContent=X.fmtClock(ck[c]); el.classList.toggle('run',c===run); el.classList.toggle('low',ck[c]<15000&&ck[c]>=0&&ck.base>=180); });
}

/* ----- status / actions ----- */
function resultText(){
  var g=G(); if(!g.result) return '';
  var r={checkmate:'checkmate',stalemate:'stalemate',repetition:'repetition',fifty:'fifty',insufficient:'insufficient',timeout:'timeout',resigned:'resigned'}[g.reason]||'draw';
  var who=g.result==='1-0'?t('whiteWins'):g.result==='0-1'?t('blackWins'):t('drawn');
  return who+' · '+t(r);
}
function updateStatus(){
  var st=$('#cx-status'), g=G(); var fen=curFen(), turn=turnOf(fen);
  var on=$('#cx-opening'); var op=openingName();
  if($('#cx-opn')) $('#cx-opn').textContent=op||'';
  if(!st) { return; }
  var txt='', cls='';
  if(g.result){ txt=resultText(); }
  else if(S.mode==='play'){ if(S.thinking){txt=t('thinking');cls='think';} else if(turn===S.cfg.color) txt=t('yourTurn'); else txt=t('thinking'); }
  else txt=turn==='w'?t('whiteTurn'):t('blackTurn');
  var chk=!g.result&&g.cur>0&&g.plies[g.cur-1].check?' · '+t('check'):'';
  st.className='cx-status '+cls; st.innerHTML='<span class="dot"></span><span>'+esc(txt+chk)+'</span>';
  if(on) on.textContent=op?t('openingTxt')+': '+op:'';
  var ac=$('#cx-actions'); if(ac){
    var live=g.cur===g.plies.length, h='';
    h+='<button class="cx-btn pri" data-act="new">'+t('newGame')+'</button>';
    h+='<button class="cx-btn" data-act="undo" '+(g.plies.length===0||(S.mode==='play'&&S.thinking&&false)?'disabled':'')+'>↶ '+t('undo')+'</button>';
    if(S.mode==='play') h+='<button class="cx-btn" data-act="hint" '+(g.result||S.thinking||turn!==S.cfg.color||!live?'disabled':'')+'>💡 '+t('hint')+'</button>';
    if(!g.result&&g.plies.length>0) h+='<button class="cx-btn danger" data-act="resign">🏳 '+t('resign')+'</button>';
    if(g.plies.length>0) h+='<button class="cx-btn" data-act="toanalysis">🔍 '+t('analyzeGame')+'</button>';
    if(!live) h+='<button class="cx-btn" data-act="nav" data-v="last">⏭ '+t('backLive')+'</button>';
    ac.innerHTML=h;
  }
  var nt=$('#cx-note'); if(nt){ nt.innerHTML=S.hint&&S.mode==='play'?'<div class="cx-note">'+t('hintShown')+' <b>'+esc(uciToSan(curFen(),S.hint))+'</b></div>':''; }
  var vb=$('#cx-varbar'); if(vb){ vb.innerHTML=g.backup?'<div class="cx-row"><button class="cx-btn sm" data-act="backmain">↩ '+t('backMain')+'</button></div>':''; }
}
function uciToSan(fen,u){ try{ var c=new Chess(fen); var m=c.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]}); return m?m.san:u; }catch(e){ return u; } }
function pvToSan(fen,pv,max){
  var out=[]; try{ var c=new Chess(fen); for(var i=0;i<pv.length&&i<max;i++){ var m=c.move({from:pv[i].slice(0,2),to:pv[i].slice(2,4),promotion:pv[i][4]}); if(!m) break; out.push(m.san);} }catch(e){}
  return out;
}
function openingName(){
  var g=G(); for(var i=g.cur;i>=0;i--){ var n=D.openings[fen4(fenAt(i))]; if(n) return n; } return '';
}

/* ----- move list ----- */
var QSYM={brill:['!!','q-brill'],great:['!','q-great'],best:['⭐','q-best'],excel:['👍','q-excel'],good:['✓','q-good'],book:['📖','q-book'],forced:['→','q-forced'],inac:['?!','q-inac'],mist:['?','q-mist'],miss:['✕','q-miss'],blun:['??','q-blun']};
var QLBL={brill:'brill',great:'great',best:'best',excel:'excel',good:'good',book:'book',forced:'forced',inac:'inaccuracy',mist:'mistake',miss:'miss',blun:'blunder'};
function updateMoves(){
  var el=$('#cx-moves'); if(!el) return; var g=G(), rv=reviewData(), h='';
  if(!g.plies.length){ el.innerHTML='<div class="cx-empty" style="grid-column:1/-1;direction:'+(S.settings.lang==='ar'?'rtl':'ltr')+'">'+t('noMoves')+'</div>'; return; }
  var startNum=parseInt(g.startFen.split(' ')[5]||'1',10)||1, startTurn=turnOf(g.startFen);
  var i=0;
  if(startTurn==='b'){ h+='<div class="n">'+startNum+'.</div><button disabled>…</button>'; }
  for(i=0;i<g.plies.length;i++){
    var p=g.plies[i], isW=p.color==='w';
    if(isW) h+='<div class="n">'+(startNum+Math.floor((i+(startTurn==='b'?1:0))/2))+'.</div>';
    var ev=cacheGet(p.fen), r=rv&&rv[i]; var q=r&&r.cls?QSYM[r.cls]:null;
    h+='<button data-act="goto" data-v="'+(i+1)+'" class="'+(g.cur===i+1?'on':'')+'"><span>'+esc(p.san.replace(/=([QRBN])/,'=$1'))+(q&&q[0]?'<span class="q '+q[1]+'" title="'+t(QLBL[r.cls])+'">'+q[0]+'</span>':'')+'</span>'+(ev?'<small>'+fmtEval(ev)+'</small>':'')+'</button>';
    if(isW&&i===g.plies.length-1) h+='<div></div>';
  }
  el.innerHTML=h;
  var on=el.querySelector('.on'); if(on){ var top=on.offsetTop-el.offsetTop; if(top<el.scrollTop||top>el.scrollTop+el.clientHeight-40) el.scrollTop=Math.max(0,top-el.clientHeight/2); }
}

/* ----- eval cache, lines, bar ----- */
function cacheGet(fen){ return S.cache[fen4(fen)]||null; }
function cachePut(fen,o){
  var k=fen4(fen), old=S.cache[k];
  if(old&&old.depth>o.depth&&!(old.fromLive===false&&false)) return;
  var e={depth:o.depth,best:o.pv&&o.pv[0]||(old&&old.best)||null,wdl:o.wdl||null,pv:o.pv||[]};
  if(o.mate!=null) e.mate=o.mate; else e.cp=o.cp;
  if(o.second!=null) e.second=o.second; else if(old&&old.second!=null) e.second=old.second;
  S.cache[k]=e;
}
function terminalEval(fen){
  try{ var c=new Chess(fen); if(c.isCheckmate()) return {mate:0,cp:null,depth:99,term:true,loser:turnOf(fen)}; if(c.isStalemate()||c.isInsufficientMaterial()) return {cp:0,depth:99,term:true}; }catch(e){}
  return null;
}
function evalOfFen(fen){
  var te=terminalEval(fen); if(te){ if(te.mate===0){ return {cp:te.loser==='w'?-10000:10000,depth:99,term:true}; } return te; }
  return cacheGet(fen);
}
function updateEvalBar(){
  var eb=$('#cx-eb'); if(!eb) return;
  var show=(S.mode==='analysis'&&S.settings.engineOn)||(S.mode==='play'&&S.settings.showEval);
  eb.classList.toggle('show',!!show); eb.classList.toggle('flip',S.flipped);
  if(!show) return;
  var e=evalOfFen(curFen()), live=S.live.lines[1];
  if(S.mode==='analysis'&&live&&live.fen===curFen()) e=live;
  var wp=e?winPct(evalCp(e)):50;
  eb.querySelector('.w').style.height=wp+'%';
  var txt=e?fmtEval(e):'', topEl=eb.querySelector('.t'), botEl=eb.querySelector('.b');
  var whiteAdv=e&&evalCp(e)>=0, wBottom=!S.flipped;
  var atBottom=(whiteAdv===wBottom);
  topEl.textContent=atBottom?'':txt; botEl.textContent=atBottom?txt:'';
  topEl.style.color=whiteAdv?'#111':'#fff'; botEl.style.color=whiteAdv?'#111':'#fff';
  if(S.flipped){ topEl.style.color=whiteAdv?'#111':'#fff'; }
}
var lineRaf=0;
function scheduleLines(){ if(lineRaf) return; lineRaf=requestAnimationFrame(function(){ lineRaf=0; updateLines(); updateEvalBar(); drawArrows(); }); }
function updateLines(){
  var el=$('#cx-lines'); if(!el) return;
  var nm=$('#cx-engname'); if(nm) nm.textContent=S.engKind==='wasm'?'Stockfish 19 · WASM':S.engKind==='asm'?'Stockfish 19 · JS':'';
  if(!S.settings.engineOn){ el.innerHTML='<div class="cx-empty">'+t('engineOff')+'</div>'; $('#cx-stats').innerHTML=''; return; }
  var fen=curFen(), te=terminalEval(fen);
  if(te){ el.innerHTML='<div class="cx-empty">'+(te.mate===0?t('checkmate'):t('stalemate'))+'</div>'; $('#cx-stats').innerHTML=''; return; }
  var ks=Object.keys(S.live.lines).map(Number).sort(), h='';
  ks.forEach(function(k){
    var ln=S.live.lines[k]; if(!ln||ln.fen!==fen||k>S.settings.multipv) return;
    var sans=pvToSan(fen,ln.pv,12), c=new Chess(fen), num=parseInt(fen.split(' ')[5]||'1',10), isW=turnOf(fen)==='w', mv='';
    sans.forEach(function(s,i){ var white=(i%2===0)?isW:!isW; var n=num+Math.floor((i+(isW?0:1))/2); var pre=white?(n+'. '):(i===0?(n+'… '):''); mv+=(i===0?'<b><u data-act="pvmove" data-l="'+k+'" data-i="'+i+'">'+pre+s+'</u></b> ':'<u data-act="pvmove" data-l="'+k+'" data-i="'+i+'">'+pre+s+'</u> '); });
    var neg=evalCp(ln)<0;
    h+='<div class="cx-line"><span class="ev '+(neg?'neg':'')+'">'+fmtEval(ln)+'</span><span class="pv">'+mv+'</span></div>';
  });
  el.innerHTML=h||'<div class="cx-empty">'+(S.engStatus==='ok'?'…':t('engineLoading'))+'</div>';
  var l1=S.live.lines[1], st='';
  if(l1&&l1.fen===fen){
    st+='<span>'+t('depth')+' '+l1.depth+'</span><span>'+(l1.nps?Math.round(l1.nps/1000)+'k nps':'')+'</span>';
    if(l1.wdl){ var w=l1.wdl; st+='<span class="cx-wdl" title="'+t('wdl')+'"><i style="width:'+w[0]/10+'%;background:#eee"></i><i style="width:'+w[1]/10+'%;background:#8b93a8"></i><i style="width:'+w[2]/10+'%;background:#2a2d38"></i></span>'; }
  }
  $('#cx-stats').innerHTML=st;
}

/* ----- engine control ----- */
function refreshEngPill(){ updateEngPill(); }
function updateEngPill(){
  var p=$('#cx-eng'); if(!p) return; var s=S.engStatus;
  p.className='cx-pill '+(s==='ok'?'ok':s==='fail'?'bad':'');
  p.querySelector('span').textContent=s==='ok'?t('engineReady')+' · '+(S.engKind==='wasm'?t('engineWasm'):t('engineAsm')):s==='fail'?t('engineFail'):t('engineLoading');
}
function startEngine(){
  ENG.init().then(function(ok){ S.engStatus=ok?'ok':'fail'; S.engKind=ENG.kind; updateEngPill(); updateLines(); restartAnalysis(); maybeEngineMove(); });
}
function restartAnalysis(){
  var my=++S.anToken; S.live={lines:{},depth:0,nps:0,nodes:0}; updateLines(); updateEvalBar();
  if(S.mode!=='analysis'||!S.settings.engineOn||!ENG.ready||S.review.running) { if(ENG.ready&&S.mode!=='analysis'&&!S.thinking&&!S.review.running) ENG.stop(); return; }
  var fen=curFen(); if(terminalEval(fen)){ ENG.stop(); return; }
  var _so={fen:fen,startFen:fen,multipv:S.settings.multipv,onInfo:function(o){
    if(my!==S.anToken) return;
    o.fen=fen; S.live.lines[o.pvn]=o;
    if(o.pvn===1){ cachePut(fen,o); if(o.depth>=6&&!(o.depth%3)) {updateMoves();} }
    scheduleLines();
  }};
  _so.live=true; if(S.settings.lite) _so.depth=14; else _so.infinite=true;
  ENG.search(_so);
}

/* ----- play vs engine ----- */
function maybeEngineMove(){
  var g=G(); if(S.mode!=='play'||g.result||S.thinking||g.cur!==g.plies.length) return;
  if(turnOf(curFen())===S.cfg.color) return;
  if(!S.gameStarted) return;
  engineMove();
}
async function engineMove(){
  var g=G(), my=++S.token; S.thinking=true; updateStatus(); updateClocksSoon();
  var lv=LEVELS[S.cfg.level], t0=Date.now(), fen=curFen();
  var base=lv.e<1000?220:lv.e<1400?420:lv.e<2000?800:lv.e<2800?1300:1900;
  if(ENG.kind==='asm') base=Math.round(base*1.3);
  if(S.settings.lite) base=Math.round(base*0.55);
  var ck=g.clocks, mt=base;
  if(ck){ var me=turnOf(fen); mt=Math.min(base,Math.max(120,Math.round(ck[me]/28+ck.inc*600))); }
  var res=null;
  if(ENG.ready){
    res=await ENG.search({fen:fen,startFen:g.startFen,moves:g.plies.slice(0,g.cur).map(function(p){return p.uci;}),skill:lv.s,limitElo:lv.l,depth:lv.d,movetime:mt,multipv:1,onInfo:function(o){ if(o.pvn===1&&my===S.token) cachePut(fen,o); }});
  }
  var wait=Math.max(0,380-(Date.now()-t0)); if(wait) await new Promise(function(r){setTimeout(r,wait);});
  if(my!==S.token||g.result||S.game!==g){ return; }
  S.thinking=false;
  var best=res&&res.best;
  if(!best){ var c=new Chess(fen), ms=c.moves({verbose:true}); if(!ms.length){updateStatus();return;} var caps=ms.filter(function(m){return m.captured;}); var m=(caps.length&&Math.random()<.6?caps:ms)[Math.floor(Math.random()*(caps.length&&Math.random()<.6?caps.length:ms.length))]||ms[0]; best=m.from+m.to+(m.promotion||''); }
  applyMove(best.slice(0,2),best.slice(2,4),best[4]);
}
function updateClocksSoon(){ updatePlayers(); }

/* ----- applying moves ----- */
function applyMove(from,to,promo){
  var g=G(), fen=curFen(), c=new Chess(fen), m;
  try{ m=c.move({from:from,to:to,promotion:promo}); }catch(e){ return false; }
  if(!m) return false;
  var uci=m.from+m.to+(m.promotion||'');
  if(g.cur<g.plies.length){
    if(g.plies[g.cur].uci===uci){ g.cur++; playMoveSound(g.plies[g.cur-1]); afterNav(true); return true; }
    if(!g.backup) g.backup={plies:g.plies.slice(),cur:g.cur};
    g.plies=g.plies.slice(0,g.cur);
  }
  var live=true;
  var ply=plyFrom(m,c); g.plies.push(ply); g.cur=g.plies.length;
  // clocks
  if(g.clocks&&(S.mode==='play'||S.mode==='local')){ var now=Date.now(); if(g.plies.length>1){ g.clocks[m.color]-=(now-g.clocks.last); g.clocks[m.color]+=g.clocks.inc*1000; } g.clocks.last=now; }
  playMoveSound(ply);
  if(ply.cap||ply.flags.indexOf('e')>=0) burst(ply.to);
  if(S.mode!=='analysis') checkEnd();
  S.sel=null; S.legal=[]; S.hint=null; S.thinking=false; S.token++;
  syncPieces(true); drawHL(); drawArrows(); updatePlayers(); updateStatus(); updateMoves(); updateEvalBar(); updateReviewUI();
  saveCur();
  if(S.mode==='analysis') restartAnalysis();
  else if(S.mode==='play'&&!g.result) setTimeout(maybeEngineMove,60);
  else if(S.mode==='local'&&S.cfg.autoflip&&!g.result){ setTimeout(function(){S.flipped=turnOf(curFen())==='b'; flipRefresh();},450); }
  return true;
}
function playMoveSound(ply){ if(ply.mate||ply.check) snd('check'); else if(ply.flags.indexOf('k')>=0||ply.flags.indexOf('q')>=0) snd('castle'); else if(ply.cap||ply.flags.indexOf('e')>=0) snd('cap'); else snd('move'); }
function checkEnd(){
  var g=G(); if(g.result) return; var fen=curFen(), c=new Chess(fen);
  var res=null, why=null;
  if(c.isCheckmate()){ res=turnOf(fen)==='w'?'0-1':'1-0'; why='checkmate'; }
  else if(c.isStalemate()){ res='1/2-1/2'; why='stalemate'; }
  else if(c.isInsufficientMaterial()){ res='1/2-1/2'; why='insufficient'; }
  else {
    var k=fen4(fen), n=0; for(var i=0;i<=g.cur;i++) if(fen4(fenAt(i))===k) n++;
    if(n>=3){ res='1/2-1/2'; why='repetition'; }
    else if(parseInt(fen.split(' ')[4],10)>=100){ res='1/2-1/2'; why='fifty'; }
  }
  if(res) endGame(res,why);
}
function endGame(res,why){
  var g=G(); g.result=res; g.reason=why; S.thinking=false; S.token++; ENG.ready&&ENG.stop();
  var human=S.mode==='play'?S.cfg.color:null, win=human&&((res==='1-0'&&human==='w')||(res==='0-1'&&human==='b'));
  snd(res==='1/2-1/2'?'end':(human&&!win)?'lose':'end');
  setTimeout(function(){ showOver(win); },why==='checkmate'?700:300);
  updateStatus(); updatePlayers(); saveCur();
}
function showOver(win){
  var g=G(); if(!g.result||S.over) return;
  var human=S.mode==='play'?S.cfg.color:null;
  var title=g.reason==='checkmate'?t('checkmate'):resultText();
  var sub=S.mode==='play'?(g.result==='1/2-1/2'?t('drawn'):win?t('youWin'):t('youLose')):resultText();
  var el=document.createElement('div'); el.className='cx-over'; S.over=el;
  el.innerHTML='<div><h2>'+esc(title)+'</h2><p>'+esc(sub)+'</p><div class="cx-row" style="justify-content:center"><button class="cx-btn pri" data-act="toanalysis">🔍 '+t('analyzeGame')+'</button><button class="cx-btn" data-act="new">'+t('again')+'</button><button class="cx-btn" data-act="closeover">'+t('close')+'</button></div></div>';
  $('#cx-stage').appendChild(el);
  if(win||g.result==='1/2-1/2'&&false||(!human&&g.result!=='1/2-1/2')) confetti();
}
function closeOver(){ if(S.over){S.over.remove();S.over=null;} }

/* ----- fx ----- */
var fxParts=[], fxRaf=0;
function fxCanvas(){ var c=$('#cx-fx'); if(!c) return null; var r=c.getBoundingClientRect(); var w=Math.max(1,Math.round(r.width)), h=Math.max(1,Math.round(r.height)); if(c.width!==w||c.height!==h){c.width=w;c.height=h;} return c; }
function burst(sq){
  if(!S.settings.anim) return; var c=fxCanvas(); if(!c) return; var p=sqPos(sq), W=c.width/1.2, off=c.width*(0.1/1.2);
  var cx=off+(p[0]+.5)*W/8, cy=off+(p[1]+.5)*W/8;
  for(var i=0;i<22;i++){ var a=Math.random()*6.28, s=1+Math.random()*3.2; fxParts.push({x:cx,y:cy,vx:Math.cos(a)*s,vy:Math.sin(a)*s-.5,l:1,d:.035+Math.random()*.03,sz:2+Math.random()*3,c:'#ffd76a',g:.05}); }
  runFx();
}
function confetti(){
  if(!S.settings.anim) return; var c=fxCanvas(); if(!c) return; var cols=['#e9c46a','#f4a261','#4ade80','#60a5fa','#f472b6','#fff'];
  for(var i=0;i<140;i++){ fxParts.push({x:Math.random()*c.width,y:-10-Math.random()*c.height*.5,vx:(Math.random()-.5)*2.2,vy:1+Math.random()*3,l:1,d:.006+Math.random()*.006,sz:4+Math.random()*5,c:cols[i%cols.length],g:.03,rot:1}); }
  runFx();
}
function runFx(){
  if(fxRaf) return; var c=$('#cx-fx'); if(!c) return; var x=c.getContext('2d');
  (function loop(){ x.clearRect(0,0,c.width,c.height); fxParts=fxParts.filter(function(p){return p.l>0;});
    fxParts.forEach(function(p){ p.x+=p.vx; p.y+=p.vy; p.vy+=p.g; p.l-=p.d; x.globalAlpha=Math.max(0,Math.min(1,p.l*1.5)); x.fillStyle=p.c; if(p.rot){x.fillRect(p.x,p.y,p.sz,p.sz*.5);} else {x.beginPath();x.arc(p.x,p.y,p.sz*p.l,0,6.28);x.fill();} });
    if(fxParts.length) fxRaf=requestAnimationFrame(loop); else { fxRaf=0; x.clearRect(0,0,c.width,c.height); } })();
}

/* ----- board interaction ----- */
function squareAt(e){ var el=document.elementFromPoint(e.clientX,e.clientY); var s=el&&el.closest&&el.closest('[data-sq]'); return s?s.dataset.sq:null; }
function canMovePiece(color){
  var g=G(), turn=turnOf(curFen()); if(color!==turn) return false;
  if(S.mode==='analysis') return true;
  if(g.result) return false;
  if(g.cur!==g.plies.length) return false;
  if(S.mode==='play') return color===S.cfg.color&&!S.thinking&&S.gameStarted;
  return true;
}
function select(sq){
  var c=new Chess(curFen()); S.sel=sq; S.legal=c.moves({square:sq,verbose:true}); drawHL();
}
function attempt(from,to){
  var mv=S.legal.filter(function(m){return m.to===to;});
  if(!mv.length){ return false; }
  if(mv[0].promotion&&mv.length>1){ askPromo(from,to,mv[0].color); return true; }
  S.sel=null; S.legal=[]; return applyMove(from,to,mv[0].promotion);
}
function askPromo(from,to,color){
  closePromo(); var el=document.createElement('div'); el.className='cx-promo'; S.promo=el;
  el.innerHTML=['q','r','b','n'].map(function(p){return '<button data-promo="'+p+'"><img src="'+pieceImg(color+p.toUpperCase())+'"></button>';}).join('');
  el.onclick=function(e){ var b=e.target.closest('[data-promo]'); if(!b){ closePromo(); S.sel=null;S.legal=[];drawHL(); return;} var p=b.dataset.promo; closePromo(); S.sel=null; S.legal=[]; applyMove(from,to,p); };
  $('#cx-board').appendChild(el);
}
function closePromo(){ if(S.promo){S.promo.remove();S.promo=null;} }
function bindBoard(){
  var b=$('#cx-board'); var rdrag=null;
  b.addEventListener('contextmenu',function(e){e.preventDefault();});
  b.addEventListener('pointerdown',function(e){
    audioWake();
    if(S.promo) return;
    var sq=squareAt(e); if(!sq) return;
    if(e.button===2){ rdrag={from:sq}; return; }
    if(e.button!==0&&e.pointerType==='mouse') return;
    if(S.userArrows.length||S.userHL.length){ S.userArrows=[]; S.userHL=[]; drawArrows(); drawHL(); }
    if(S.sel&&S.legal.some(function(m){return m.to===sq;})){ attempt(S.sel,sq); return; }
    var pc=X.parseFenBoard(curFen())[sq];
    if(pc&&canMovePiece(pc[0])){
      select(sq);
      var pe=S.pieceEls.filter(function(p){return p.sq===sq;})[0];
      if(pe&&!S.settings.tilt){ S.drag={from:sq,pe:pe,x:e.clientX,y:e.clientY,moved:false}; pe.el.classList.add('drag'); try{b.setPointerCapture(e.pointerId);}catch(x){} }
      else S.drag={from:sq,pe:null,x:e.clientX,y:e.clientY,moved:false};
    } else { S.sel=null; S.legal=[]; drawHL(); }
  });
  b.addEventListener('pointermove',function(e){
    var d=S.drag; if(!d||!d.pe) return;
    if(Math.abs(e.clientX-d.x)+Math.abs(e.clientY-d.y)>5) d.moved=true;
    var r=b.getBoundingClientRect(), px=(e.clientX-r.left)/r.width*8-.5, py=(e.clientY-r.top)/r.height*8-.5;
    d.pe.el.style.transform='translate('+(px*100)+'%,'+(py*100)+'%)';
  });
  function end(e){
    if(rdrag){ var sq=squareAt(e); if(sq){ if(sq===rdrag.from){ var i=S.userHL.indexOf(sq); if(i>=0) S.userHL.splice(i,1); else S.userHL.push(sq); } else { var k=-1; S.userArrows.forEach(function(a,ix){ if(a[0]===rdrag.from&&a[1]===sq) k=ix; }); if(k>=0) S.userArrows.splice(k,1); else S.userArrows.push([rdrag.from,sq]); } drawArrows(); drawHL(); } rdrag=null; return; }
    var d=S.drag; if(!d) return; S.drag=null;
    if(d.pe){ d.pe.el.classList.remove('drag'); d.pe.el.classList.add('noanim'); d.pe.el.style.transform=pcTransform(d.pe.sq); setTimeout(function(){d.pe.el.classList.remove('noanim');},30); }
    if(d.moved){ var to=squareAt(e); if(to&&to!==d.from&&S.legal.some(function(m){return m.to===to;})){ attempt(d.from,to); } else if(to===d.from){} else { S.sel=null;S.legal=[];drawHL(); } }
  }
  b.addEventListener('pointerup',end); b.addEventListener('pointercancel',function(e){ if(S.drag&&S.drag.pe){ S.drag.pe.el.classList.remove('drag'); repositionAll(); } S.drag=null; rdrag=null; });
}
var awoke=false; function audioWake(){ if(!awoke){ awoke=true; try{X.audio();}catch(e){} } }

/* ----- navigation ----- */
function goto(n){ var g=G(); n=Math.max(0,Math.min(g.plies.length,n)); if(n===g.cur) return; var fwd=n===g.cur+1; g.cur=n; if(n>0&&Math.abs(n-g.cur)<=1) playMoveSound(g.plies[n-1]); afterNav(fwd||n===g.cur-1); }
function gotoSnd(n){ var g=G(); var old=g.cur; n=Math.max(0,Math.min(g.plies.length,n)); if(n===old) return; g.cur=n; if(n===old+1) playMoveSound(g.plies[n-1]); else if(n===old-1&&S.settings.sound) snd('move'); afterNav(Math.abs(n-old)===1); }
function flipRefresh(){ buildSquares(); repositionAll(); drawHL(); drawArrows(); updatePlayers(); updateEvalBar(); }

/* ----- persistence ----- */
function curRecord(){ var g=G(); return {mode:S.mode,f:g.startFen,u:g.plies.map(function(p){return p.uci;}).join(' '),cur:g.cur,cfg:S.cfg,res:g.result,why:g.reason,fl:S.flipped,w:g.white,b:g.black,ck:g.clocks?{w:Math.round(g.clocks.w),b:Math.round(g.clocks.b),base:g.clocks.base,inc:g.clocks.inc}:null,st:S.gameStarted?1:0}; }
var saveT=0; function saveCur(){ clearTimeout(saveT); saveT=setTimeout(function(){ store.set('chess.cur.v1',curRecord()); },250); }
function restoreCur(){
  var r=store.get('chess.cur.v1'); if(!r||!r.f) return false;
  try{
    var g=newGame(r.f); g.plies=replay(r.f,r.u?r.u.split(' '):[]); g.cur=Math.min(r.cur==null?g.plies.length:r.cur,g.plies.length); g.result=r.res||null; g.reason=r.why||null; g.white=r.w||''; g.black=r.b||'';
    if(r.ck) g.clocks={w:r.ck.w,b:r.ck.b,base:r.ck.base,inc:r.ck.inc,last:Date.now()};
    S.game=g; S.mode=r.mode||'play'; S.cfg=Object.assign(S.cfg,r.cfg||{}); S.flipped=!!r.fl; S.gameStarted=!!r.st||S.mode!=='play';
    if(S.game.clocks&&!g.result) S.game.clocks.last=Date.now();
    return true;
  }catch(e){ return false; }
}
function gamesList(){ return store.get('chess.games.v1')||[]; }
function saveGamesList(list){
  while(JSON.stringify(list).length>maxGamesBytes&&list.length>1) list.pop();
  var ok=store.set('chess.games.v1',list); if(ok===false) toast(t('saveErr')); return list;
}
function saveGame(){
  var g=G(); if(!g.plies.length) return;
  var rec={id:Date.now().toString(36),d:new Date().toISOString().slice(0,10),f:g.startFen===START?'':g.startFen,u:g.plies.map(function(p){return p.uci;}).join(' '),r:g.result||'*',m:S.mode,w:pname('w')[0],b:pname('b')[0]};
  if(S.mode==='play'){ rec.cfg={color:S.cfg.color,level:S.cfg.level,tc:S.cfg.tc}; }
  var list=gamesList(); list.unshift(rec); list=saveGamesList(list); toast(t('saved'));
}
function pgnText(){
  var g=G(), h=[]; var res=g.result||'*';
  h.push('[Event "Casual game"]','[Site "Chess + Stockfish"]','[Date "'+new Date().toISOString().slice(0,10).replace(/-/g,'.')+'"]','[White "'+pname('w')[0].replace(/"/g,'')+'"]','[Black "'+pname('b')[0].replace(/"/g,'')+'"]','[Result "'+res+'"]');
  if(g.startFen!==START) h.push('[SetUp "1"]','[FEN "'+g.startFen+'"]');
  var mv=[], num=parseInt(g.startFen.split(' ')[5]||'1',10), st=turnOf(g.startFen);
  g.plies.forEach(function(p,i){ if(p.color==='w') mv.push(num+Math.floor((i+(st==='b'?1:0))/2)+'. '+p.san); else mv.push((i===0?(num+'... '):'')+p.san); });
  return h.join('\n')+'\n\n'+mv.join(' ')+' '+res;
}
function loadText(txt){
  txt=txt.trim(); if(!txt) return false;
  try{ if(/^[^\s]+\/[^\s]+\/[^\s]+\/[^\s]+\/[^\s]+\/[^\s]+\/[^\s]+\/[^\s]+(\s|$)/.test(txt)&&txt.indexOf('[')<0){ new Chess(txt); setMode('analysis',true); S.game=newGame(txt); S.gameStarted=true; S.flipped=false; resetView(); return true; } }catch(e){ }
  try{
    var c=new Chess(); c.loadPgn(txt); var hd=c.getHeaders?c.getHeaders():c.header(); var sf=(hd&&hd.FEN)||START;
    var ucis=c.history({verbose:true}).map(function(m){return m.from+m.to+(m.promotion||'');});
    setMode('analysis',true); var g=newGame(sf); g.plies=replay(sf,ucis); g.cur=g.plies.length; g.white=hd&&hd.White&&hd.White!=='?'?hd.White:''; g.black=hd&&hd.Black&&hd.Black!=='?'?hd.Black:'';
    var rs=hd&&hd.Result; if(rs==='1-0'||rs==='0-1'||rs==='1/2-1/2') g.result=null; S.game=g; S.gameStarted=true; S.flipped=false; resetView(); return true;
  }catch(e){ return false; }
}
function resetView(){ S.sel=null;S.legal=[];S.hint=null;S.userArrows=[];S.userHL=[]; closeOver(); closePromo(); S.review.token++; S.review.running=false; S.live={lines:{},depth:0,nps:0,nodes:0}; buildSquares(); rebuildPieces(); buildPanel(); restartAnalysis(); saveCur(); }

/* ----- review ----- */
function isSacrifice(fenB,p){
  try{
    var c=new Chess(fenB), mv=null, ms=c.moves({square:p.from,verbose:true});
    for(var k=0;k<ms.length;k++){ if(ms[k].to===p.to&&String(ms[k].promotion||'')===String(p.uci[4]||'')){ mv=ms[k]; break; } }
    if(!mv) return false;
    var vMoved=mv.promotion?9:(X.VAL[mv.piece]||0);
    if(!mv.promotion&&vMoved<3) return false;
    var vCap=mv.captured?(X.VAL[mv.captured]||0):0;
    if(vCap>=vMoved) return false;
    var c2=new Chess(p.fen), atk=c2.moves({verbose:true}).filter(function(x){return x.to===mv.to&&x.captured;});
    if(!atk.length) return false;
    var minAtk=99; atk.forEach(function(x){ var v=X.VAL[x.piece]||0; if(v<minAtk) minAtk=v; });
    var parts=p.fen.split(' '); parts[1]=parts[1]==='w'?'b':'w'; parts[3]='-';
    var def=[]; try{ def=new Chess(parts.join(' ')).moves({verbose:true}).filter(function(x){return x.to===mv.to&&x.captured;}); }catch(e2){}
    if(!def.length) return true;
    return minAtk<vMoved;
  }catch(e){ return false; }
}
function reviewData(){
  var g=G(); if(!g.plies.length) return null;
  var out=[], any=false;
  for(var i=0;i<g.plies.length;i++){
    var p=g.plies[i], e0=evalOfFen(fenAt(i)), e1=evalOfFen(g.plies[i].fen);
    if(!e0||!e1||e0.depth<8||e1.depth<8){ out.push(null); continue; }
    var sign=p.color==='w'?1:-1, w0=winPct(sign*evalCp(e0)), w1=winPct(sign*evalCp(e1)), loss=Math.max(0,w0-w1);
    var cls, lossP=loss/100, nLegal=0;
    try{ nLegal=new Chess(fenAt(i)).moves().length; }catch(e3){}
    var prev=out[i-1], oppErr=!!(prev&&(prev.cls==='mist'||prev.cls==='blun'||(prev.cls==='miss'&&prev.loss>=10)));
    if(D.openings[fen4(g.plies[i].fen)]) cls='book';
    else if(nLegal===1) cls='forced';
    else if(e0.best&&e0.best===p.uci){
      cls='best';
      if(w0>4&&w0<92&&isSacrifice(fenAt(i),p)) cls='brill';
      else if(e0.second!=null){ var gap=w0-winPct(sign*evalCp(e0.second)); if(gap>=12) cls='great'; }
    }
    else if(lossP<=0.02){ cls='excel'; if(w0>4&&w0<92&&isSacrifice(fenAt(i),p)) cls='brill'; }
    else if(lossP<=0.05) cls='good';
    else {
      cls=lossP>=0.20?'blun':lossP>=0.10?'mist':'inac';
      if(oppErr&&w0>=60) cls='miss';
    }
    if(e1.term&&evalCp(e1)*sign>0) cls='best';
    out.push({cls:cls,loss:loss,acc:Math.max(0,Math.min(100,103.1668*Math.exp(-0.04354*loss)-3.1669)),best:e0.best,color:p.color}); any=true;
  }
  return any?out:null;
}
function updateReviewUI(){
  var ctl=$('#cx-revctl'), rv=$('#cx-rev'); if(!ctl||!rv) return; var g=G();
  var r=S.review, rd=reviewData(), h='';
  if(r.running) h='<div class="cx-row" style="margin-top:0"><button class="cx-btn danger" data-act="revstop">■ '+t('stop')+'</button><span style="color:var(--mut);font-size:13px;align-self:center">'+t('reviewing')+' '+r.progress+'/'+r.total+'</span></div><div class="cx-prog"><i style="width:'+(r.total?r.progress/r.total*100:0)+'%"></i></div>';
  else h='<div class="cx-row" style="margin-top:0"><button class="cx-btn pri" data-act="review" '+(g.plies.length?'':'disabled')+'>⚡ '+t('review')+'</button>'+
   ['fast','normal','deep'].map(function(k){return '<button class="cx-btn sm '+(S.settings.speed===k?'pri':'')+'" data-act="speed" data-v="'+k+'">'+t(k)+'</button>';}).join('')+'</div>';
  ctl.innerHTML=h;
  var out='';
  if(rd){
    var sum={w:{a:0,n:0,c:{}},b:{a:0,n:0,c:{}}};
    rd.forEach(function(x){ if(!x) return; var s=sum[x.color]; s.a+=x.acc; s.n++; s.c[x.cls]=(s.c[x.cls]||0)+1; });
    function acc(c){ return sum[c].n?Math.round(sum[c].a/sum[c].n*10)/10:'–'; }
    out+='<div class="cx-acc"><div><small>'+t('whiteL')+' · '+t('accuracy')+'</small><b>'+acc('w')+(sum.w.n?'%':'')+'</b></div><div><small>'+t('blackL')+' · '+t('accuracy')+'</small><b>'+acc('b')+(sum.b.n?'%':'')+'</b></div></div>';
    out+=statTable(sum);
    var cur=g.cur>0&&rd[g.cur-1];
    if(cur&&cur.cls&&QSYM[cur.cls]){ out+='<div class="cx-note">'+esc(g.plies[g.cur-1].san)+' <b class="'+QSYM[cur.cls][1]+'">'+QSYM[cur.cls][0]+'</b> '+esc(t(QLBL[cur.cls]))+(/inac|mist|blun|miss/.test(cur.cls)&&cur.best?' · '+t('bestWas')+' <b>'+esc(uciToSan(fenAt(g.cur-1),cur.best))+'</b>':'')+'</div>'; }
  }
  out+=graphSvg();
  rv.innerHTML=out;
  drawBadge();
}
function graphSvg(){
  var g=G(); if(g.plies.length<2) return '';
  var n=g.plies.length, W=400, H=84, pts=[], last=50, known=0;
  for(var i=0;i<=n;i++){ var e=evalOfFen(fenAt(i)); if(e&&(e.depth>=6)){ last=winPct(evalCp(e)); known++; } pts.push(last); }
  if(!known) return '';
  var xs=function(i){return i/n*W;}, ys=function(v){return H-v/100*H;};
  var d='M0,'+H; pts.forEach(function(v,i){ d+=' L'+xs(i).toFixed(1)+','+ys(v).toFixed(1); }); d+=' L'+W+','+H+' Z';
  var line=pts.map(function(v,i){return (i?'L':'M')+xs(i).toFixed(1)+','+ys(v).toFixed(1);}).join(' ');
  return '<div class="cx-graph" data-act="graph"><svg viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none"><rect width="'+W+'" height="'+H+'" fill="#2a2d38"/><path d="'+d+'" fill="#e8e9ee"/><line x1="0" x2="'+W+'" y1="'+H/2+'" y2="'+H/2+'" stroke="#888" stroke-dasharray="3 3" stroke-width=".8"/><path d="'+line+'" fill="none" stroke="#e9c46a" stroke-width="1.6"/><line x1="'+xs(g.cur)+'" x2="'+xs(g.cur)+'" y1="0" y2="'+H+'" stroke="#f87171" stroke-width="1.6"/></svg></div>';
}
async function runReview(){
  var g=G(); if(!g.plies.length||!ENG.ready||S.review.running) return;
  S.anToken++; var r=S.review; r.running=true; r.token++; var my=r.token; r.progress=0; r.total=g.plies.length+1;
  var mt={fast:350,normal:900,deep:2500}[S.settings.speed]||900; if(ENG.kind==='asm') mt=Math.round(mt*1.2); if(S.settings.lite) mt=Math.round(mt*0.55);
  await ENG.stop(); updateReviewUI();
  for(var i=0;i<=g.plies.length;i++){
    if(r.token!==my||S.game!==g) break;
    var fen=fenAt(i); r.progress=i+1;
    if(!terminalEval(fen)){
      var ex=cacheGet(fen); var need=(S.settings.speed==='fast'?10:14);
      if(!ex||ex.depth<need||!ex.best||ex.second==null){
        var got=null, got2=null;
        await ENG.search({fen:fen,startFen:fen,multipv:2,movetime:mt,depth:24,onInfo:function(o){ if(o.pvn===1) got=o; else if(o.pvn===2) got2=o; }});
        if(got){ if(got2&&(got2.cp!=null||got2.mate!=null)) got.second={cp:got2.cp,mate:got2.mate}; cachePut(fen,got); }
      }
    }
    updateReviewUI(); updateMoves(); updateEvalBar();
  }
  if(r.token===my){ r.running=false; updateReviewUI(); updateMoves(); drawArrows(); toast(t('reviewDone')); }
  restartAnalysis();
}
function stopReview(){ S.review.token++; S.review.running=false; ENG.stop(); updateReviewUI(); restartAnalysis(); }

/* ----- modals ----- */
function openModal(html,onMount){
  closeModal(); var ov=document.createElement('div'); ov.className='cx-ov'; ov.innerHTML='<div class="cx-modal">'+html+'</div>';
  ov.addEventListener('mousedown',function(e){ if(e.target===ov) closeModal(); });
  root.appendChild(ov); S.modal=ov; if(onMount) onMount(ov); return ov;
}
function closeModal(){ if(S.modal){S.modal.remove();S.modal=null;} }
function newGameModal(){
  var local=S.mode==='local';
  var cfg=Object.assign({},S.cfg); var colorSel=cfg.color==='b'?'b':'w', rnd=false;
  function html(){
    var lv=LEVELS[cfg.level];
    var h='<h3><span>'+t('newGame')+' · '+t(S.mode)+'</span><button class="cx-ib" data-m="close">✕</button></h3>';
    if(!local){
      h+='<div class="cx-fld"><label>'+t('yourColor')+'</label><div class="cx-seg"><button data-m="color" data-v="w" class="'+(!rnd&&colorSel==='w'?'on':'')+'">♔ '+t('white')+'</button><button data-m="color" data-v="r" class="'+(rnd?'on':'')+'">🎲 '+t('rnd')+'</button><button data-m="color" data-v="b" class="'+(!rnd&&colorSel==='b'?'on':'')+'">♚ '+t('black')+'</button></div></div>';
      h+='<div class="cx-fld"><label>'+t('level')+'</label><div class="cx-lvl"><b>'+t('lvNames')[cfg.level]+'</b><span>'+t('eloL')+' '+lv.e+' Elo</span></div><input type="range" min="0" max="'+(LEVELS.length-1)+'" value="'+cfg.level+'" data-m="lvl"></div>';
    } else {
      h+='<div class="cx-fld"><div class="cx-tg"><span>'+t('autoflip')+'</span><button data-m="af" class="'+(cfg.autoflip?'on':'')+'"></button></div></div>';
    }
    h+='<div class="cx-fld"><label>'+t('time')+'</label><div class="cx-seg">'+TCS.map(function(c){return '<button data-m="tc" data-v="'+c.k+'" class="'+(cfg.tc===c.k?'on':'')+'">'+(c.k==='none'?t('noClock'):c.k)+'</button>';}).join('')+'</div></div>';
    h+='<div class="cx-row" style="justify-content:flex-end"><button class="cx-btn" data-m="close">'+t('cancel')+'</button><button class="cx-btn pri" data-m="go">'+t('begin')+'</button></div>';
    return h;
  }
  var ov=openModal(html());
  function redraw(){ var sc=ov.querySelector('.cx-modal'); var y=sc.scrollTop; sc.innerHTML=html(); sc.scrollTop=y; }
  ov.addEventListener('click',function(e){
    var b=e.target.closest('[data-m]'); if(!b) return; var m=b.dataset.m;
    if(m==='close') closeModal();
    else if(m==='color'){ if(b.dataset.v==='r') rnd=true; else { rnd=false; colorSel=b.dataset.v; } redraw(); }
    else if(m==='tc'){ cfg.tc=b.dataset.v; redraw(); }
    else if(m==='af'){ cfg.autoflip=!cfg.autoflip; redraw(); }
    else if(m==='go'){ if(rnd) colorSel=Math.random()<.5?'w':'b'; cfg.color=colorSel; closeModal(); startNew(cfg); }
  });
  ov.addEventListener('input',function(e){ if(e.target.dataset.m==='lvl'){ cfg.level=+e.target.value; var lv=LEVELS[cfg.level]; ov.querySelector('.cx-lvl b').textContent=t('lvNames')[cfg.level]; ov.querySelector('.cx-lvl span').textContent=t('eloL')+' '+lv.e+' Elo'; } });
}
function startNew(cfg){
  closeOver(); S.cfg=Object.assign(S.cfg,cfg); var g=newGame(START); var tc=TCS.filter(function(c){return c.k===S.cfg.tc;})[0]||TCS[0];
  if(tc.b) g.clocks={w:tc.b*1000,b:tc.b*1000,base:tc.b,inc:tc.i,last:Date.now()};
  S.game=g; S.gameStarted=true; S.token++; S.thinking=false; S.flipped=S.mode==='play'&&S.cfg.color==='b'; S.review.running=false;
  snd('start'); resetView(); updateStatus(); if(S.mode==='play') setTimeout(maybeEngineMove,500);
}
function settingsModal(){
  var s=S.settings;
  function tg(k,label){ return '<div class="cx-tg"><span>'+label+'</span><button data-s="'+k+'" class="'+(s[k]?'on':'')+'"></button></div>'; }
  var h='<h3><span>'+t('settings')+'</span><button class="cx-ib" data-s="close">✕</button></h3>'+
   '<div class="cx-fld"><label>'+t('pieces')+'</label><div class="cx-sw pcs">'+X.PIECE_SETS.map(function(p){return '<button data-s="pieces" data-v="'+p+'" class="'+(s.pieces===p?'on':'')+'"><img src="'+D.pieces[p].wN+'"></button>';}).join('')+'</div></div>'+
   '<div class="cx-fld"><label>'+t('board')+'</label><div class="cx-sw">'+Object.keys(THEMES).map(function(k){return '<button data-s="theme" data-v="'+k+'" class="'+(s.theme===k?'on':'')+'"><i style="background:'+THEMES[k][0]+'"></i><i style="background:'+THEMES[k][1]+'"></i></button>';}).join('')+'</div></div>'+
   tg('tilt',t('tilt'))+tg('coords',t('coords'))+tg('legal',t('legal'))+tg('anim',t('anim'))+tg('sound',t('sound'))+tg('showEval',t('showEval'))+tg('lite',t('lite'))+
   '<div class="cx-fld"><label>'+t('lang')+'</label><div class="cx-seg"><button data-s="lang" data-v="ar" class="'+(s.lang==='ar'?'on':'')+'">العربية (مصري)</button><button data-s="lang" data-v="en" class="'+(s.lang==='en'?'on':'')+'">English</button></div></div>'+
   '<div style="color:var(--mut);font-size:12px">'+t('engineNote')+'</div>';
  var ov=openModal(h);
  ov.addEventListener('click',function(e){
    var b=e.target.closest('[data-s]'); if(!b) return; var k=b.dataset.s;
    if(k==='close'){ closeModal(); return; }
    if(b.dataset.v!=null) s[k]=b.dataset.v; else s[k]=!s[k];
    saveSettings();
    if(k==='lang'){ closeModal(); mount(); bindAfterMount(); updateAll(); settingsModal(); return; }
    if(k==='pieces') rebuildPieces();
    if(k==='theme'||k==='tilt') applyTheme();
    if(k==='coords'){ buildSquares(); }
    if(k==='sound'){ var si=$('[data-act=sound]'); if(si){si.textContent=s.sound?'🔊':'🔇'; si.classList.toggle('on',s.sound);} }
    if(k==='showEval') updateEvalBar();
    if(k==='lite'){ applyTheme(); applyLite(); restartAnalysis(); }
    var ov2=S.modal, sc=ov2.querySelector('.cx-modal').scrollTop; closeModal(); settingsModal(); S.modal.querySelector('.cx-modal').scrollTop=sc;
    updateAll();
  });
}
function gamesModal(){
  var list=gamesList();
  var h='<h3><span>'+t('savedGames')+'</span><button class="cx-ib" data-g="close">✕</button></h3><div class="cx-row" style="margin:0 0 12px"><button class="cx-btn pri" data-g="save">💾 '+t('saveCur')+'</button></div><div class="cx-gl">';
  if(!list.length) h+='<div class="cx-empty">'+t('none')+'</div>';
  list.forEach(function(r,i){ var n=r.u?r.u.split(' ').length:0; h+='<div class="cx-g"><div class="i"><b>'+esc(r.w)+' '+t('vs')+' '+esc(r.b)+'</b><small>'+r.d+' · '+n+' '+t('moves_n')+' · '+esc(r.r)+'</small></div><button class="cx-btn sm" data-g="open" data-i="'+i+'">'+t('openA')+'</button>'+((r.r==='*'&&r.cfg)?'<button class="cx-btn sm" data-g="resume" data-i="'+i+'">'+t('resume')+'</button>':'')+'<button class="cx-btn sm danger" data-g="del" data-i="'+i+'">✕</button></div>'; });
  h+='</div>';
  var ov=openModal(h);
  ov.addEventListener('click',function(e){
    var b=e.target.closest('[data-g]'); if(!b) return; var k=b.dataset.g, i=+b.dataset.i;
    if(k==='close') closeModal();
    else if(k==='save'){ saveGame(); closeModal(); gamesModal(); }
    else if(k==='del'){ var l=gamesList(); l.splice(i,1); saveGamesList(l); closeModal(); gamesModal(); }
    else if(k==='open'||k==='resume'){
      var r=gamesList()[i]; closeModal(); var sf=r.f||START;
      var asPlay=k==='resume'&&r.cfg; setMode(asPlay?'play':'analysis',true);
      var g=newGame(sf); g.plies=replay(sf,r.u?r.u.split(' '):[]); g.cur=g.plies.length; if(r.w) g.white=r.w; if(r.b) g.black=r.b;
      S.game=g; S.gameStarted=true; if(asPlay){ S.cfg=Object.assign(S.cfg,r.cfg); S.flipped=S.cfg.color==='b'; } else S.flipped=false;
      resetView(); if(asPlay) setTimeout(maybeEngineMove,400);
    }
  });
}

/* ----- chess.com import ----- */
function ccParseUser(v){
  v=String(v||'').trim(); v=v.replace(/[?#].*$/,'').replace(/\/+$/,''); var m=v.split('/'); v=m[m.length-1]||'';
  v=v.replace(/^@/,''); return /^[A-Za-z0-9_-]{2,40}$/.test(v)?v:'';
}
function ccFetchJson(url){
  return fetch(url,{headers:{'Accept':'application/json'}}).then(function(r){
    if(r.status===404){ var e=new Error('nf'); e.cc='nf'; throw e; }
    if(r.status===429){ var e2=new Error('rl'); e2.cc='rl'; throw e2; }
    if(!r.ok){ var e3=new Error('http'); e3.cc='http'; e3.status=r.status; throw e3; }
    return r.json();
  },function(){ var e4=new Error('net'); e4.cc='net'; throw e4; });
}
function ccTc(tc,cls){
  if(!tc) return cls||'';
  if(tc.indexOf('/')>-1){ var d=parseInt(tc.split('/')[1],10)/86400; return t('ccDaily')+' '+d+t('ccDay'); }
  var p=tc.split('+'), base=parseInt(p[0],10), inc=p[1]?parseInt(p[1],10):0;
  var s=base>=60&&base%60===0?(base/60)+'':(base+'s'); if(base>=60&&base%60) s=(base/60).toFixed(1);
  return s+(inc?'+'+inc:'')+(base>=60?' '+t('ccMin'):'');
}
var CC_DRAW={agreed:1,repetition:1,stalemate:1,insufficient:1,'50move':1,timevsinsufficient:1};
function ccOutcome(gm,user){
  var u=user.toLowerCase(), isW=gm.white&&String(gm.white.username).toLowerCase()===u, me=isW?gm.white:gm.black;
  var r=me&&me.result; var o=r==='win'?'w':(CC_DRAW[r]?'d':'l'); return {o:o,isW:isW,me:me,opp:isW?gm.black:gm.white};
}
function ccModal(){
  var arch=[], idx=-1, games=[], cur='', busy=false, shown=0;
  var h='<h3><span>♟ '+t('ccTitle')+'</span><button class="cx-ib" data-c="close">✕</button></h3>'+
   '<div class="cx-fld"><label>'+t('ccUser')+'</label><div class="cx-row" style="margin:0"><input id="cx-ccu" class="cx-in" type="text" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="'+t('ccPh')+'" value="'+esc(S.settings.ccUser||'')+'"><button class="cx-btn pri" data-c="go">'+t('ccGet')+'</button></div></div>'+
   '<div id="cx-ccm" class="cx-ccm"></div><div id="cx-ccl" class="cx-gl" style="max-height:52vh;overflow:auto"></div><div id="cx-ccmore" class="cx-row" style="justify-content:center"></div>';
  var ov=openModal(h); var inp=ov.querySelector('#cx-ccu'), msg=ov.querySelector('#cx-ccm'), lst=ov.querySelector('#cx-ccl'), more=ov.querySelector('#cx-ccmore');
  function say(s,bad){ msg.textContent=s||''; msg.style.color=bad?'var(--bad)':'var(--mut)'; }
  function err(e){
    var k=e&&e.cc; var s=k==='nf'?t('ccNf'):k==='rl'?t('ccRl'):k==='net'?(navigator.onLine===false?t('ccOff'):t('ccNet')):k==='http'?t('ccHttp')+' ('+e.status+')':t('ccNet');
    say(s,true);
  }
  function draw(){
    var u=cur, html='';
    games.forEach(function(gm,i){
      var x=ccOutcome(gm,u), when=gm.end_time?new Date(gm.end_time*1000):null;
      var ds=when?when.toLocaleDateString(S.settings.lang==='ar'?'ar-EG':'en-GB',{day:'numeric',month:'short'})+' '+when.toLocaleTimeString(S.settings.lang==='ar'?'ar-EG':'en-GB',{hour:'2-digit',minute:'2-digit'}):'';
      var col=x.o==='w'?'#4ade80':x.o==='d'?'#fbbf24':'#f87171', lab=x.o==='w'?t('ccW'):x.o==='d'?t('ccD'):t('ccL');
      html+='<div class="cx-g"><div class="i"><b><span style="color:'+col+'">'+lab+'</span> · '+t('vs')+' <bdi dir="ltr">'+esc(x.opp?x.opp.username:'?')+(x.opp&&x.opp.rating?' ('+x.opp.rating+')':'')+'</bdi></b><small>'+(x.isW?'⬜ ':'⬛ ')+ccTc(gm.time_control,gm.time_class)+' · '+(gm.rated===false?t('ccCas'):t('ccRated'))+' · '+ds+'</small></div><button class="cx-btn sm" data-c="open" data-i="'+i+'">'+t('ccAn')+'</button></div>';
    });
    if(!games.length) html='<div class="cx-empty">'+t('ccNone')+'</div>';
    lst.innerHTML=html;
    more.innerHTML=idx>0?'<button class="cx-btn" data-c="more">'+t('ccMore')+'</button>':'';
  }
  function loadMonth(){
    if(idx<0) return Promise.resolve();
    var url=arch[idx]; idx--;
    return ccFetchJson(url).then(function(d){
      var g=(d&&d.games||[]).filter(function(x){ return x.pgn&&(!x.rules||x.rules==='chess'); });
      g.sort(function(a,b){return (b.end_time||0)-(a.end_time||0);}); games=games.concat(g);
    });
  }
  function fill(){
    var start=games.length;
    return loadMonth().then(function(){ if(games.length-start<10&&idx>=0&&games.length<20) return fill(); });
  }
  function go(){
    if(busy) return; var u=ccParseUser(inp.value);
    if(!u){ say(t('ccBad'),true); return; }
    busy=true; say(t('ccLoading')); lst.innerHTML=''; more.innerHTML=''; games=[]; arch=[]; idx=-1; cur=u;
    ccFetchJson('https://api.chess.com/pub/player/'+encodeURIComponent(u.toLowerCase())+'/games/archives').then(function(d){
      arch=(d&&d.archives)||[]; idx=arch.length-1;
      if(!arch.length){ say(t('ccNone'),true); return; }
      S.settings.ccUser=u; saveSettings();
      return fill().then(function(){ say(games.length?(u+' · '+games.length+' '+t('ccGames')):t('ccNone'),!games.length); draw(); });
    }).catch(err).then(function(){ busy=false; });
  }
  ov.addEventListener('click',function(e){
    var b=e.target.closest('[data-c]'); if(!b) return; var k=b.dataset.c;
    if(k==='close') closeModal();
    else if(k==='go') go();
    else if(k==='more'){ if(busy) return; busy=true; say(t('ccLoading')); fill().then(function(){ say(cur+' · '+games.length+' '+t('ccGames')); draw(); }).catch(err).then(function(){ busy=false; }); }
    else if(k==='open'){
      var gm=games[+b.dataset.i]; if(!gm) return; var x=ccOutcome(gm,cur);
      if(loadText(gm.pgn)){ closeModal(); if(!x.isW){ S.flipped=true; flipRefresh(); saveCur(); } }
      else say(t('ccBadPgn'),true);
    }
  });
  inp.addEventListener('keydown',function(e){ if(e.key==='Enter'){ e.preventDefault(); go(); } });
  if(S.settings.ccUser){ go(); } else { setTimeout(function(){ try{inp.focus();}catch(x){} },50); }
}

/* ----- lichess import ----- */
function lxParseUser(v){
  v=String(v||'').trim(); v=v.replace(/[?#].*$/,'').replace(/\/+$/,'');
  var m=v.split('/@/'); if(m.length>1) v=m[1];
  v=v.replace(/^@/,'');
  return /^[A-Za-z0-9_-]{2,30}$/.test(v)?v:'';
}
function lxFetch(url){
  return fetch(url).then(function(r){
    if(r.status===404){ var ct=String(r.headers.get('content-type')||''); var e=new Error('nf'); e.cc=(ct.indexOf('json')<0?'net':'nf'); throw e; }
    if(r.status===429){ var e2=new Error('rl'); e2.cc='rl'; throw e2; }
    if(!r.ok){ var e3=new Error('http'); e3.cc='http'; e3.status=r.status; throw e3; }
    return r.text();
  },function(){ var e4=new Error('net'); e4.cc='net'; throw e4; });
}
function lxHeaders(chunk){
  var h={}, re=/\[(\w+)\s+"([^"]*)"\]/g, m;
  while((m=re.exec(chunk))) h[m[1]]=m[2];
  return h;
}
function lxWhen(h){
  if(!h.UTCDate||!h.UTCTime) return null;
  var d=h.UTCDate.split('.'), t=h.UTCTime.split(':');
  if(d.length!==3||t.length<2) return null;
  var ms=Date.UTC(+d[0],+d[1]-1,+d[2],+t[0],+t[1],+(t[2]||0));
  return isNaN(ms)?null:ms;
}
function lxSplit(txt){
  return String(txt||'').replace(/\r/g,'').split(/\n(?=\[Event )/).filter(function(p){ return p.indexOf('[Event')===0; });
}
function lxGame(chunk,user){
  var h=lxHeaders(chunk);
  if(h.Variant&&h.Variant!=='Standard') return null;
  if(!h.Result||h.Result==='*') return null;
  var u=String(user).toLowerCase(), w=String(h.White||''), b=String(h.Black||'');
  var isW=w.toLowerCase()===u;
  var o=h.Result==='1/2-1/2'?'d':(h.Result==='1-0'?(isW?'w':'l'):(isW?'l':'w'));
  var tc=h.TimeControl||'';
  return {id:h.GameId||'', o:o, isW:isW, opp:isW?b:w, oppElo:isW?h.BlackElo:h.WhiteElo,
    when:lxWhen(h), tcl:/^\d/.test(tc)?ccTc(tc):t('lxDaily'), rated:/^rated/i.test(h.Event||''), pgn:chunk};
}
function lxModal(){
  var games=[], seen={}, cur='', busy=false, until=0, ended=false;
  var h='<h3><span>♞ '+t('lxTitle')+'</span><button class="cx-ib" data-c="close">✕</button></h3>'+
   '<div class="cx-fld"><label>'+t('lxUser')+'</label><div class="cx-row" style="margin:0"><input id="cx-lxu" class="cx-in" type="text" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="'+t('lxPh')+'" value="'+esc(S.settings.lxUser||'')+'"><button class="cx-btn pri" data-c="go">'+t('lxGet')+'</button></div></div>'+
   '<div id="cx-lxm" class="cx-ccm"></div><div id="cx-lxl" class="cx-gl" style="max-height:52vh;overflow:auto"></div><div id="cx-lxmore" class="cx-row" style="justify-content:center"></div>';
  var ov=openModal(h); var inp=ov.querySelector('#cx-lxu'), msg=ov.querySelector('#cx-lxm'), lst=ov.querySelector('#cx-lxl'), more=ov.querySelector('#cx-lxmore');
  function say(s,bad){ msg.textContent=s||''; msg.style.color=bad?'var(--bad)':'var(--mut)'; }
  function err(e){
    var k=e&&e.cc; var s=k==='nf'?t('lxNf'):k==='rl'?t('lxRl'):k==='net'?(navigator.onLine===false?t('lxOff'):t('lxNet')):k==='http'?t('lxHttp')+' ('+e.status+')':t('lxNet');
    say(s,true);
  }
  function draw(){
    var html='';
    games.forEach(function(g,i){
      var when=g.when?new Date(g.when):null;
      var ds=when?when.toLocaleDateString(S.settings.lang==='ar'?'ar-EG':'en-GB',{day:'numeric',month:'short'})+' '+when.toLocaleTimeString(S.settings.lang==='ar'?'ar-EG':'en-GB',{hour:'2-digit',minute:'2-digit'}):'';
      var col=g.o==='w'?'#4ade80':g.o==='d'?'#fbbf24':'#f87171', lab=g.o==='w'?t('lxW'):g.o==='d'?t('lxD'):t('lxL');
      html+='<div class="cx-g"><div class="i"><b><span style="color:'+col+'">'+lab+'</span> · '+t('vs')+' <bdi dir="ltr">'+esc(g.opp||'?')+(g.oppElo?' ('+esc(g.oppElo)+')':'')+'</bdi></b><small>'+(g.isW?'⬜ ':'⬛ ')+esc(g.tcl)+' · '+(g.rated?t('lxRated'):t('lxCas'))+' · '+ds+'</small></div><button class="cx-btn sm" data-c="open" data-i="'+i+'">'+t('lxAn')+'</button></div>';
    });
    if(!games.length) html='<div class="cx-empty">'+t('lxNone')+'</div>';
    lst.innerHTML=html;
    more.innerHTML=(until>0&&!ended)?'<button class="cx-btn" data-c="more">'+t('lxMore')+'</button>':'';
  }
  function load(){
    var url='https://lichess.org/api/games/user/'+encodeURIComponent(cur)+'?max=20&clocks=false&evals=false&opening=false&ongoing=false'+(until?'&until='+until:'');
    return lxFetch(url).then(function(txt){
      var chunks=lxSplit(txt), got=0, oldest=0;
      chunks.forEach(function(ch){
        var g=lxGame(ch,cur); if(!g) return;
        got++;
        if(!seen[g.id||('#'+games.length)]){ seen[g.id||('#'+games.length)]=1; games.push(g); }
        if(g.when&&(!oldest||g.when<oldest)) oldest=g.when;
      });
      if(chunks.length<20||!oldest){ ended=true; until=0; } else until=oldest-1;
      return got;
    });
  }
  function fill(n){
    n=n||0;
    if(until<=0||ended||games.length>=20||n>=3) return Promise.resolve();
    return load().then(function(){ return games.length<10?fill(n+1):null; });
  }
  function go(){
    if(busy) return; var u=lxParseUser(inp.value);
    if(!u){ say(t('lxBad'),true); return; }
    busy=true; say(t('lxLoading')); lst.innerHTML=''; more.innerHTML=''; games=[]; seen={}; until=0; ended=false; cur=u;
    load().then(function(){ return fill(0); }).then(function(){
      S.settings.lxUser=u; saveSettings();
      say(games.length?(u+' · '+games.length+' '+t('lxGames')):t('lxNone'),!games.length); draw();
    }).catch(err).then(function(){ busy=false; });
  }
  ov.addEventListener('click',function(e){
    var b=e.target.closest('[data-c]'); if(!b) return; var k=b.dataset.c;
    if(k==='close') closeModal();
    else if(k==='go') go();
    else if(k==='more'){ if(busy) return; busy=true; say(t('lxLoading')); fill(0).then(function(){ say(cur+' · '+games.length+' '+t('lxGames')); draw(); }).catch(err).then(function(){ busy=false; }); }
    else if(k==='open'){
      var g=games[+b.dataset.i]; if(!g) return;
      if(loadText(g.pgn)){ closeModal(); if(!g.isW){ S.flipped=true; flipRefresh(); saveCur(); } }
      else say(t('lxBadPgn'),true);
    }
  });
  inp.addEventListener('keydown',function(e){ if(e.key==='Enter'){ e.preventDefault(); go(); } });
  if(S.settings.lxUser){ go(); } else { setTimeout(function(){ try{inp.focus();}catch(x){} },50); }
}
function ioModal(){
  var g=G(), tab='pgn';
  function body(){ return tab==='fen'?curFen():pgnText(); }
  var h='<h3><span>'+t('io')+'</span><button class="cx-ib" data-i="close">✕</button></h3>'+
    '<div class="cx-seg"><button data-i="tab" data-v="pgn" class="on">PGN ('+t('fullGame')+')</button><button data-i="tab" data-v="fen">FEN ('+t('curPos')+')</button></div>'+
    '<div class="cx-fld"><textarea id="cx-ta" placeholder="'+t('pasteHere')+'" spellcheck="false">'+esc(body())+'</textarea></div><div id="cx-ioerr" style="color:var(--bad);font-size:13px;min-height:18px"></div>'+
    '<div class="cx-row" style="margin-top:4px"><button class="cx-btn" data-i="copy">📋 '+t('copy')+'</button><button class="cx-btn pri" data-i="load">⬆ '+t('load')+'</button></div>';
  var ov=openModal(h);
  ov.addEventListener('click',function(e){
    var b=e.target.closest('[data-i]'); if(!b) return; var k=b.dataset.i, ta=ov.querySelector('#cx-ta');
    if(k==='close') closeModal();
    else if(k==='tab'){ tab=b.dataset.v; ov.querySelectorAll('[data-i=tab]').forEach(function(x){x.classList.toggle('on',x===b);}); ta.value=body(); }
    else if(k==='copy'){ ta.select(); var ok=false; try{ ok=document.execCommand('copy'); }catch(x){} if(!ok&&navigator.clipboard) try{navigator.clipboard.writeText(ta.value);ok=true;}catch(x){} toast(t('copied')); }
    else if(k==='load'){ if(loadText(ta.value)) closeModal(); else ov.querySelector('#cx-ioerr').textContent=t('invalid'); }
  });
}

/* ----- mode ----- */
function setMode(m,keepGame){
  if(S.mode===m&&keepGame) { return; }
  var prev=S.mode; S.mode=m; S.token++; S.thinking=false; closeOver(); closePromo();
  root.querySelectorAll('.cx-tabs button').forEach(function(b){ b.classList.toggle('on',b.dataset.v===m); });
  if(!keepGame){
    if(m==='analysis'&&prev!=='analysis'&&G().plies.length){ /* keep current game for analysis */ }
    else if(m!=='analysis'){ S.game=newGame(START); S.gameStarted=m==='local'; S.flipped=false; if(m==='play'){ S.gameStarted=false; } }
  }
  S.review.running=false; S.review.token++;
  if(m==='analysis'&&G().clocks) { /* analysis shows no clocks */ }
  buildSquares(); rebuildPieces(); buildPanel(); restartAnalysis(); saveCur();
  if(m==='play'&&!S.gameStarted) newGameModal();
}

/* ----- events ----- */
var ACT={
 mode:function(b){ var m=b.dataset.v; if(m===S.mode) return; if(m==='analysis'){ var had=G().plies.length>0; setMode(m,had); if(!had){} S.game.clocks=null; } else { setMode(m,false); } },
 lang:function(){ S.settings.lang=S.settings.lang==='ar'?'en':'ar'; saveSettings(); mount(); bindAfterMount(); rebuildPieces(); updateAll(); },
 sound:function(b){ S.settings.sound=!S.settings.sound; saveSettings(); b.textContent=S.settings.sound?'🔊':'🔇'; b.classList.toggle('on',S.settings.sound); snd('move'); },
 settings:settingsModal, games:gamesModal, io:ioModal, cc:ccModal, lx:lxModal, save:function(){ saveGame(); },
 enter:function(){ S.entered=true; var sp=$('#cx-splash'); sp.classList.add('hide'); audioWake(); snd('start'); setTimeout(function(){ if(S.mode==='play'&&!S.gameStarted) newGameModal(); },350); },
 new:function(){ closeOver(); newGameModal(); },
 undo:function(){
   var g=G(); if(!g.plies.length) return; closeOver(); S.token++; S.thinking=false; g.result=null; g.reason=null;
   var n=1; if(S.mode==='play'&&g.plies[g.plies.length-1].color!==S.cfg.color&&g.plies.length>=2) n=2; else if(S.mode==='play'&&g.plies[g.plies.length-1].color!==S.cfg.color) n=1;
   if(S.mode==='play'&&g.plies[g.plies.length-1].color===S.cfg.color) n=1;
   g.plies=g.plies.slice(0,Math.max(0,g.plies.length-n)); g.cur=g.plies.length; if(g.clocks) g.clocks.last=Date.now(); ENG.ready&&ENG.stop();
   afterNav(false); if(S.mode==='play') setTimeout(maybeEngineMove,200);
 },
 hint:async function(){
   var g=G(); if(!ENG.ready||S.thinking) return; var fen=curFen(); var res=await ENG.search({fen:fen,startFen:fen,multipv:1,movetime:900,onInfo:function(o){ if(o.pvn===1) cachePut(fen,o); }});
   if(res.best&&curFen()===fen){ S.hint=res.best; drawArrows(); updateStatus(); }
 },
 resign:function(){ openModal('<h3>'+t('resign')+'?</h3><div class="cx-row" style="justify-content:flex-end"><button class="cx-btn" data-r="no">'+t('cancel')+'</button><button class="cx-btn danger" data-r="yes">'+t('resign')+'</button></div>').addEventListener('click',function(e){ var b=e.target.closest('[data-r]'); if(!b) return; closeModal(); if(b.dataset.r==='yes'){ var g=G(); var loser=S.mode==='play'?S.cfg.color:turnOf(curFen()); endGame(loser==='w'?'0-1':'1-0','resigned'); } }); },
 nav:function(b){ var g=G(), v=b.dataset.v; gotoSnd(v==='first'?0:v==='last'?g.plies.length:v==='prev'?g.cur-1:g.cur+1); },
 goto:function(b){ gotoSnd(+b.dataset.v); },
 flip:function(){ S.flipped=!S.flipped; flipRefresh(); saveCur(); },
 toanalysis:function(){ closeOver(); var g=G(); setMode('analysis',true); g.clocks=null; S.gameStarted=true; g.result=null; buildSquares(); rebuildPieces(); buildPanel(); restartAnalysis(); },
 closeover:closeOver,
 backmain:function(){ var g=G(); if(!g.backup) return; g.plies=g.backup.plies; g.cur=g.backup.cur; g.backup=null; afterNav(false); updateStatus(); },
 mpv:function(b){ S.settings.multipv=+b.dataset.v; saveSettings(); buildPanel(); restartAnalysis(); },
 engtoggle:function(){ S.settings.engineOn=!S.settings.engineOn; saveSettings(); buildPanel(); if(!S.settings.engineOn) ENG.stop(); else restartAnalysis(); drawArrows(); updateEvalBar(); },
 pvmove:function(b){
   var ln=S.live.lines[+b.dataset.l]; if(!ln) return; var n=+b.dataset.i, fen=ln.fen; if(fen!==curFen()) return; var pv=ln.pv.slice(0,n+1);
   var g=G(); S.anToken++; pv.forEach(function(u){ applyMove(u.slice(0,2),u.slice(2,4),u[4]); });
 },
 review:runReview, revstop:stopReview, speed:function(b){ S.settings.speed=b.dataset.v; saveSettings(); updateReviewUI(); },
 graph:function(b,e){ var r=b.getBoundingClientRect(), g=G(); var x=(e.clientX-r.left)/r.width; gotoSnd(Math.round(x*g.plies.length)); }
};
function bindAfterMount(){ bindBoard(); }
root.addEventListener('click',function(e){
  var a=e.target.closest('[data-act]'); if(!a||!root.contains(a)) return; var f=ACT[a.dataset.act]; if(f){ audioWake(); f(a,e); }
});
document.addEventListener('keydown',function(e){
  if(!root.isConnected) return; var tg=e.target&&e.target.tagName; if(tg==='TEXTAREA'||tg==='INPUT'||tg==='SELECT') return;
  var g=G(); if(e.key==='ArrowLeft') { gotoSnd(g.cur-1); e.preventDefault(); } else if(e.key==='ArrowRight'){ gotoSnd(g.cur+1); e.preventDefault(); } else if(e.key==='ArrowUp'){ gotoSnd(0); e.preventDefault(); } else if(e.key==='ArrowDown'){ gotoSnd(g.plies.length); e.preventDefault(); } else if(e.key==='f'||e.key==='F'){ ACT.flip(); } else if(e.key==='Escape'){ closeModal(); }
});
var tick=setInterval(function(){
  if(!root.isConnected){ clearInterval(tick); return; }
  var g=G(); if(!g||!g.clocks||g.result||(S.mode!=='play'&&S.mode!=='local')||!g.plies.length||!S.gameStarted) return;
  var now=Date.now(), turn=turnOf(fenAt(g.plies.length)), dt=now-g.clocks.last; g.clocks.last=now; g.clocks[turn]-=dt;
  if(g.clocks[turn]<=0){ g.clocks[turn]=0; updateClocks(); endGame(turn==='w'?'0-1':'1-0','timeout'); return; }
  updateClocks();
},200);

/* ----- boot ----- */
S.game=newGame(START); S.gameStarted=false;
var restored=restoreCur();
if(restored&&S.mode==='play'&&!S.gameStarted&&S.game.plies.length===0) restored=false;
mount(); bindBoard();
if(restored){ var sp=$('#cx-splash'); }
updateAll();
if(restored) { S.review.running=false; }
startEngine();
return {state:S, ACT:ACT, applyMove:applyMove, curFen:curFen, destroy:function(){ clearInterval(tick); }};
}
window.ChessApp={init:init};
})();

