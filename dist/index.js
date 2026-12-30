"use strict";var f=function(i,r){return function(){try{return r||i((r={exports:{}}).exports,r),r.exports}catch(e){throw (r=0, e)}};};var q=f(function(j,s){
var a=require('@stdlib/math-base-assert-is-nan/dist'),y=require('@stdlib/math-base-special-exp/dist'),d=require('@stdlib/math-base-special-ln/dist'),o=require('@stdlib/constants-float64-ninf/dist');function F(i,r,e){var n;return a(i)||a(r)||a(e)||e<=0?NaN:i===o?o:(n=(i-r)/e,-n-y(-n)-d(e))}s.exports=F
});var p=f(function(k,N){
var g=require('@stdlib/utils-constant-function/dist'),v=require('@stdlib/math-base-assert-is-nan/dist'),z=require('@stdlib/math-base-special-exp/dist'),I=require('@stdlib/math-base-special-ln/dist'),c=require('@stdlib/constants-float64-ninf/dist');function x(i,r){var e;if(v(i)||v(r)||r<=0)return g(NaN);return e=I(r),n;function n(u){var t;return v(u)?NaN:u===c?c:(t=(u-i)/r,-t-z(-t)-e)}}N.exports=x
});var O=require('@stdlib/utils-define-nonenumerable-read-only-property/dist'),l=q(),R=p();O(l,"factory",R);module.exports=l;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
