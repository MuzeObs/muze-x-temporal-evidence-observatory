'use strict';
const Core=(()=>{
 const tabs=Object.freeze({global:'Vue globale',events:'Chronologies locales',issues:'Divergences',intervals:'Écarts',sources:'Sources'});
 function validate(d){
  if(!d||d.version!==1||typeof d.title!=='string'||!d.tables||typeof d.tables!=='object')throw Error('Format JSON v1 attendu');
  for(const k of Object.keys(tabs)){
   const t=d.tables[k];
   if(!t||!Array.isArray(t.headers)||!t.headers.length||t.headers.length>100||t.headers.some(h=>typeof h!=='string')||!Array.isArray(t.rows)||t.rows.length>20000||t.rows.some(r=>!Array.isArray(r)||r.length!==t.headers.length||r.some(c=>c!==null&&!['string','number','boolean'].includes(typeof c))))throw Error('Table invalide : '+k);
  }
  return d;
 }
 function filter(t,branch='',query=''){const i=t.headers.indexOf('Branche'),q=query.toLocaleLowerCase('fr');return t.rows.filter(r=>(i<0||!branch||String(r[i])===branch)&&(!q||r.some(c=>String(c??'').toLocaleLowerCase('fr').includes(q))))}
 function branches(t){const i=t.headers.indexOf('Branche');return i<0?[]:[...new Set(t.rows.map(r=>r[i]).filter(x=>x!==null&&x!==''&&x!==undefined).map(String))]}
 return Object.freeze({tabs,validate,filter,branches});
})();
if(typeof module!=='undefined')module.exports=Core;
