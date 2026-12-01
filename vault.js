'use strict';
const Vault=(()=>{
 const rounds=600000, encoder=new TextEncoder(), decoder=new TextDecoder('utf-8',{fatal:true});
 const aad=encoder.encode('Muze-X local vault v1 / PBKDF2-SHA256 / AES-256-GCM');
 function b64(a){let s='';for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(s)}
 function unb64(s){if(typeof s!=='string'||s.length>30*1024*1024||!/^([A-Za-z0-9+/]{4})*([A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(s))throw Error('Encodage invalide');return Uint8Array.from(atob(s),x=>x.charCodeAt(0))}
 function cryptoApi(){if(!globalThis.crypto?.subtle)throw Error('Web Crypto indisponible : utiliser HTTPS ou un environnement local sécurisé');return globalThis.crypto}
 async function key(password,salt){if(typeof password!=='string'||password.length<16||password.length>1024)throw Error('Phrase secrète de 16 à 1024 caractères requise');let c=cryptoApi();let p=await c.subtle.importKey('raw',encoder.encode(password),'PBKDF2',false,['deriveKey']);return c.subtle.deriveKey({name:'PBKDF2',salt,iterations:rounds,hash:'SHA-256'},p,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
 async function seal(data,password){const c=cryptoApi(),salt=c.getRandomValues(new Uint8Array(16)),iv=c.getRandomValues(new Uint8Array(12));const bytes=encoder.encode(JSON.stringify(data));if(bytes.length>20*1024*1024)throw Error('Dossier trop volumineux');const cipher=await c.subtle.encrypt({name:'AES-GCM',iv,additionalData:aad,tagLength:128},await key(password,salt),bytes);return {format:'muze-x-vault',version:1,kdf:'PBKDF2-SHA256',iterations:rounds,cipher:'AES-256-GCM',salt:b64(salt),iv:b64(iv),data:b64(new Uint8Array(cipher))}}
 async function open(v,password){if(!v||v.format!=='muze-x-vault'||v.version!==1||v.kdf!=='PBKDF2-SHA256'||v.iterations!==rounds||v.cipher!=='AES-256-GCM')throw Error('Format de coffre inconnu');const salt=unb64(v.salt),iv=unb64(v.iv),data=unb64(v.data);if(salt.length!==16||iv.length!==12||data.length<16||data.length>20*1024*1024+16)throw Error('Coffre invalide');const k=await key(password,salt);let plain;try{plain=await cryptoApi().subtle.decrypt({name:'AES-GCM',iv,additionalData:aad,tagLength:128},k,data)}catch{throw Error('Mot de passe incorrect ou fichier altéré')}return JSON.parse(decoder.decode(plain))}
 return Object.freeze({seal,open});
})();if(typeof module!=='undefined')module.exports=Vault;
