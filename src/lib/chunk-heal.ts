// Pendant une mise en ligne, un navigateur peut garder en cache une réponse 404 pour un
// fichier _next/static (durée ajoutée par Cloudflare) et casser la page durant des semaines.
// Ce script recharge ces fichiers sans passer par le cache, puis la page, une fois par minute au plus.
export const CHUNK_HEAL = `(function(){
var K='vb-heal',busy=false;
function heal(first){
  if(busy)return;
  try{if(Date.now()-Number(sessionStorage.getItem(K)||0)<60000)return;sessionStorage.setItem(K,String(Date.now()))}catch(e){return}
  busy=true;
  var u={};if(first)u[first]=1;
  document.querySelectorAll('script[src*="/_next/static/"],link[href*="/_next/static/"]').forEach(function(n){u[n.src||n.href]=1});
  Promise.all(Object.keys(u).map(function(x){return fetch(x,{cache:'reload'}).catch(function(){})})).then(function(){location.reload()});
}
window.addEventListener('error',function(e){
  var t=e.target,s=t&&(t.src||t.href);
  if(typeof s==='string'&&s.indexOf('/_next/static/')>-1)heal(s);
},true);
window.addEventListener('load',function(){
  performance.getEntriesByType('resource').some(function(r){
    if(r.responseStatus>=400&&r.name.indexOf('/_next/static/')>-1){heal(r.name);return true}
    return false;
  });
});
})();`;
