import {compare, requirements, writingFlags, draft} from './engine.js';
const $=id=>document.getElementById(id);
const show=(id,text)=>$(id).textContent=text;
let request;
$('advancedReview').onclick=()=>{
 const cv=$('cv').value.trim(); if(!cv)return show('advancedOut','Enter CV text first.');
 const flags=writingFlags(cv), matches=requirements(cv,$('job').value);
 show('advancedOut',['Writing suggestions',...flags,'','Job requirements (literal phrase checks only)',...matches.map(x=>`${x.found?'Detected':'Review manually'}: ${x.text}`)].join('\n'));
};
$('compare').onclick=()=>{if(!$('before').value.trim()||!$('cv').value.trim())return show('compareOut','Enter both versions first.');const r=compare($('before').value,$('cv').value);show('compareOut',`Words: ${r.before} → ${r.after}\nNew terms: ${r.added.join(', ')||'None'}\nRemoved terms: ${r.removed.join(', ')||'None'}\nChanges are not necessarily improvements.`)};
$('generate').onclick=()=>show('draftOut',draft($('docType').value,$('name').value,$('target').value,$('research').value));
$('copyDraft').onclick=async()=>{try{await navigator.clipboard.writeText($('draftOut').textContent);show('copyStatus','Copied.')}catch{show('copyStatus','Select and copy the text manually.')}};
$('verify').onclick=async()=>{if(!$('doiConsent').checked)return show('doiOut','Consent is required. Only the DOI is sent to Crossref.');const doi=$('doi').value.trim().replace(/^https?:\/\/doi\.org\//i,'');if(!/^10\.\d{4,9}\/\S+$/.test(doi))return show('doiOut','Enter a valid DOI.');request?.abort();const c=new AbortController();request=c;show('doiOut','Checking Crossref…');try{const res=await fetch('https://api.crossref.org/works/'+encodeURIComponent(doi),{signal:c.signal,credentials:'omit',referrerPolicy:'no-referrer'});if(!res.ok)throw Error('HTTP '+res.status);const m=(await res.json()).message;if(request===c)show('doiOut',[m.title?.[0],m['container-title']?.[0],m.published?.['date-parts']?.[0]?.[0],m.DOI,'Crossref record found. Authorship and scholarly quality are not verified.'].filter(Boolean).join('\n'));}catch(e){if(request===c)show('doiOut','Lookup unsuccessful: '+e.message+'; this does not establish that the DOI is invalid.')}};
$('clear').addEventListener('click',()=>{request?.abort();request=null;for(const id of ['before','target','doi'])$(id).value='';for(const id of ['advancedOut','compareOut','draftOut','doiOut','copyStatus'])show(id,'');$('doiConsent').checked=false;});
