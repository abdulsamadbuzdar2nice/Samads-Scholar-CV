// Set this only after creating your own GoatCounter account.
const SITE_CODE = 'samadscholarcv';
const $ = id => document.getElementById(id);
let enabled = false, sentVisit = false, sentReview = false;
const base = /^[a-z0-9][a-z0-9-]*$/.test(SITE_CODE) ? `https://${SITE_CODE}.goatcounter.com` : '';
const pending = new Set();
function count(path, event=false) {
  if (!enabled || !base) return;
  const url = new URL(base+'/count');
  url.search = new URLSearchParams({p:path,t:event?'CV review session':'Scholar CV',e:event?'true':'false',r:''});
  const img = new Image(); pending.add(img); img.referrerPolicy='no-referrer';
  img.onload=img.onerror=()=>pending.delete(img); img.src=url.href;
}
async function show(path,id){
  try {const r=await fetch(base+'/counter/'+encodeURIComponent(path)+'.json',{credentials:'omit',referrerPolicy:'no-referrer'});if(!r.ok)throw Error();const j=await r.json();if(enabled)$(id).textContent=typeof j.count==='string'||typeof j.count==='number'?String(j.count):'Unavailable';}catch{if(enabled)$(id).textContent='Unavailable';}
}
function start(){if(!base){$('statsStatus').textContent='Analytics not configured by the site owner yet.';return;}enabled=true;try{localStorage.setItem('scholar-stats','yes')}catch{}$('statsStatus').textContent='Statistics enabled. Counts may be delayed.';$('statsCounters').hidden=false;if(!sentVisit){sentVisit=true;count('/scholar-cv');}show('/scholar-cv','visitCount');show('cv-review','reviewCount');}
$('statsAllow').onclick=start;
$('statsOff').onclick=()=>{enabled=false;try{localStorage.removeItem('scholar-stats')}catch{}$('statsCounters').hidden=true;$('statsStatus').textContent='Statistics disabled.';};
document.addEventListener('scholar-review-complete',()=>{if(enabled&&!sentReview){sentReview=true;count('cv-review',true);show('cv-review','reviewCount');}});
try{if(localStorage.getItem('scholar-stats')==='yes')start()}catch{}
