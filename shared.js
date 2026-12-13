/* Visit Mabini: shared data model, sample content and helpers for the public site and the admin portal. */
(function(){
const COLS={
 destinations:{label:'Destinations',one:'destination',art:'reef',f:[['title','Name'],['place','Barangay / area'],['tags','Highlights (comma separated)'],['body','Description','area']]},
 resorts:{label:'Resorts',one:'resort',art:'beach',f:[['title','Resort name'],['place','Location'],['price','Rate (e.g. ₱4,500 / night)'],['contact','Contact (phone or email)'],['tags','Amenities (comma separated)'],['fb','Facebook page link','url'],['web','Website link','url'],['body','Description','area']]},
 hotels:{label:'Hotels',one:'hotel',art:'room',f:[['title','Hotel name'],['place','Location'],['price','Rate'],['contact','Contact'],['tags','Amenities (comma separated)'],['fb','Facebook page link','url'],['web','Website link','url'],['body','Description','area']]},
 activities:{label:'Activities',one:'activity',art:'boat',f:[['title','Activity'],['place','Where'],['price','Starting price'],['dur','Duration'],['tags','Good for (comma separated)'],['body','Description','area']]},
 announcements:{label:'Announcements',one:'announcement',art:'',f:[['title','Headline'],['date','Date','date'],['place','Category (Advisory, Event, Notice)'],['body','Details','area']]}
};
const SAMPLE={
 destinations:[
  {id:'twin-rocks',title:'Twin Rocks Marine Sanctuary',place:'San Teodoro',tags:['Reef','Snorkel','Schooling jacks'],body:'A protected reef with a small sunken boat, giant clams and a resident school of jacks. Shallow enough for snorkellers near the rocks.',art:'reef',featured:true},
  {id:'cathedral-rock',title:'Cathedral Rock',place:'San Teodoro',tags:['Sanctuary','Underwater cross','All levels'],body:'Twin pinnacles in a marine sanctuary, known for the cross set on the reef and dense soft coral and fish life.',art:'reef'},
  {id:'secret-bay',title:'Secret Bay',place:'Anilao',tags:['Muck diving','Macro','Frogfish'],body:'Black-sand slopes famous with photographers for frogfish, mimic octopus and rare critters at night.',art:'reef'},
  {id:'gulugod-baboy',title:'Mt. Gulugod Baboy',place:'Malimatoc',tags:['Hike','Sunrise','Views'],body:'A grassy ridge above town with wide views over Balayan Bay, Batangas Bay and Maricaban Island. An easy-to-moderate climb.',art:'mountain',featured:true},
  {id:'mainit-point',title:'Mainit Point',place:'Mainit',tags:['Advanced','Currents','Big fish'],body:'Warm volcanic vents and strong currents bring tuna, trevally and reef sharks. For experienced divers with a guide.',art:'reef'},
  {id:'mabini-church',title:'St. Francis of Paola Parish',place:'Poblacion',tags:['Heritage','Town centre'],body:'The town church at the heart of the Poblacion, a short stop for visitors exploring the market and plaza.',art:'church'}],
 resorts:[
  {id:'coral-cove',title:'Coral Cove Dive Resort',place:'Anilao',price:'₱4,800 / night',contact:'0917 000 0001',tags:['House reef','Dive shop','Pool'],body:'Seafront rooms over a house reef, with daily boat dives to the sanctuaries.',art:'beach',featured:true},
  {id:'balayan-villas',title:'Balayan Bay Villas',place:'Bagalangit',price:'₱6,200 / night',contact:'0917 000 0002',tags:['Infinity pool','Sunset deck'],body:'Hillside villas with a cliff pool facing the bay; quiet and good for families.',art:'pool'},
  {id:'mapalad',title:'Mapalad Beach Resort',place:'San Jose',price:'₱2,900 / night',contact:'0917 000 0003',tags:['Day tour','Kayaks','Cottages'],body:'Simple cottages and a pebble beach, popular for day tours and barkada trips.',art:'beach'}],
 hotels:[
  {id:'bayview-inn',title:'Poblacion Bayview Inn',place:'Poblacion',price:'₱1,800 / night',contact:'0917 000 0011',tags:['Wi-Fi','Near market'],body:'Clean, air-conditioned rooms a short walk from the town plaza.',art:'room'},
  {id:'ridge-hotel',title:'Anilao Ridge Hotel',place:'Malimatoc',price:'₱3,200 / night',contact:'0917 000 0012',tags:['Restaurant','Trailhead shuttle'],body:'Close to the Gulugod Baboy trail with early breakfast for hikers.',art:'room'},
  {id:'seabreeze',title:'Sea Breeze Pension House',place:'Anilao',price:'₱1,200 / night',contact:'0917 000 0013',tags:['Budget','Dive gear rinse'],body:'Budget rooms for divers on a shoestring, near the main jump-off.',art:'room'}],
 activities:[
  {id:'scuba',title:'Scuba diving',place:'Anilao dive sites',price:'from ₱1,500 / dive',dur:'Half day',tags:['Certified divers','Courses'],body:'Boat dives to sanctuaries and muck sites. Resorts offer intro dives and certification courses.',art:'reef',featured:true},
  {id:'snorkel',title:'Snorkelling trip',place:'Twin Rocks',price:'from ₱800',dur:'2–3 hours',tags:['Families','Beginners'],body:'Bangka trip to shallow reefs with gear rental and a guide.',art:'boat'},
  {id:'hike',title:'Gulugod Baboy sunrise hike',place:'Malimatoc',price:'from ₱300',dur:'3–4 hours',tags:['Hikers','Photographers'],body:'Pre-dawn climb with a local guide to catch the sunrise over the bays.',art:'mountain'},
  {id:'island-hop',title:'Island hopping',place:'Balayan Bay',price:'from ₱3,500 / boat',dur:'Full day',tags:['Groups','Beach'],body:'Hire a bangka to visit beaches and coves around the peninsula and nearby islands.',art:'boat'},
  {id:'freedive',title:'Freediving lessons',place:'Anilao',price:'from ₱3,000',dur:'1 day',tags:['Beginners','Ocean lovers'],body:'Breath-hold training in calm bays with certified instructors.',art:'reef'},
  {id:'macro',title:'Underwater macro photography',place:'Secret Bay',price:'from ₱2,000',dur:'Night dive',tags:['Photographers'],body:'Guided muck dives with spotters who know where the critters hide.',art:'reef'}],
 announcements:[
  {id:'a1',title:'Coastal clean-up this Saturday',date:'2026-12-12',place:'Event',body:'Volunteers meet at the municipal pier at 6:00 AM. Gloves and sacks provided.',featured:true},
  {id:'a2',title:'Holiday traffic advisory on the coastal road',date:'2026-12-08',place:'Advisory',body:'Expect heavier traffic through the Poblacion on weekends this December. Plan extra travel time.'},
  {id:'a3',title:'Sanctuary fees collected through resorts',date:'2026-11-28',place:'Notice',body:'Divers and snorkellers pay sanctuary fees at their resort or dive centre before boarding.'}]
};
const KEYS=Object.keys(COLS);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const h=s=>{let n=0;for(const c of String(s))n=(n*31+c.charCodeAt(0))|0;return Math.abs(n)};
const okId=s=>typeof s==='string'&&/^[\w-]{4,120}$/.test(s);
function art(kind,n){
 const hue=[205,195,215,188,225][n%5],x=n%160;
 const sky=`<defs><linearGradient id="s${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="hsl(${hue} 70% 32%)"/><stop offset="1" stop-color="hsl(${hue} 75% 62%)"/></linearGradient></defs>`;
 const o=`<svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${sky}`;
 if(kind==='mountain')return o+`<rect width="400" height="240" fill="url(#s${n})"/><circle cx="${300-x/2}" cy="60" r="22" fill="#ffd68a"/><path d="M0 170 90 90 150 120 230 60 320 130 400 100V240H0z" fill="#0f4f8a"/><path d="M0 200 110 140 200 170 290 130 400 170V240H0z" fill="#2f8a5a"/><path d="M0 214h400v26H0z" fill="#1f86d6"/></svg>`;
 if(kind==='beach'||kind==='pool')return o+`<rect width="400" height="240" fill="url(#s${n})"/><circle cx="80" cy="56" r="20" fill="#ffd68a"/><path d="M0 120h400v60H0z" fill="#1f86d6"/><path d="M0 120h400" stroke="#cfe9ff" stroke-width="2"/><path d="M0 180c100-20 300-20 400 0v60H0z" fill="${kind==='pool'?'#e9f3fd':'#f3dcae'}"/>${kind==='pool'?'<rect x="40" y="190" width="220" height="30" rx="6" fill="#4fc3f7"/><rect x="250" y="130" width="120" height="60" fill="#fff"/><path d="M240 132l70-30 70 30z" fill="#0a3561"/><rect x="270" y="150" width="30" height="40" fill="#1468c4"/>':`<path d="M${300+x/4} 200c-4-40 0-70 10-96" stroke="#7a5230" stroke-width="7" fill="none"/><g fill="#2f8a5a"><path d="M${310+x/4} 104c-30-6-50 4-60 18 24-6 40-8 60-18z"/><path d="M${310+x/4} 104c30-10 50-2 62 12-26-4-42-4-62-12z"/><path d="M${310+x/4} 104c-6-24 6-40 20-48-2 20-8 34-20 48z"/></g>`}</svg>`;
 if(kind==='room')return o+`<rect width="400" height="240" fill="url(#s${n})"/><path d="M0 200h400v40H0z" fill="#0f4f8a"/><rect x="110" y="70" width="180" height="140" fill="#f4f8fc"/><path d="M100 72h200l-14-20H114z" fill="#0a3561"/>${[0,1,2].map(r=>[0,1,2,3].map(c=>`<rect x="${126+c*40}" y="${86+r*36}" width="26" height="22" rx="2" fill="${(r+c+n)%3?'#7fc0f0':'#ffd68a'}"/>`).join('')).join('')}<rect x="184" y="182" width="32" height="28" fill="#ff6a3d"/></svg>`;
 if(kind==='church')return o+`<rect width="400" height="240" fill="url(#s${n})"/><path d="M0 210h400v30H0z" fill="#0f4f8a"/><rect x="130" y="100" width="140" height="110" fill="#f1e6d0"/><rect x="180" y="50" width="40" height="160" fill="#e6d6b8"/><path d="M176 52l24-26 24 26z" fill="#0a3561"/><path d="M200 8v18M192 16h16" stroke="#fff" stroke-width="3"/><path d="M186 210v-36a14 14 0 0 1 28 0v36z" fill="#0a3561"/><circle cx="200" cy="80" r="8" fill="#0a3561"/></svg>`;
 if(kind==='boat')return o+`<rect width="400" height="240" fill="url(#s${n})"/><path d="M0 130h400v110H0z" fill="#1f86d6"/><path d="M0 130h400" stroke="#cfe9ff" stroke-width="2"/><g transform="translate(${90+x/2} 118)"><path d="M-20 10h220" stroke="#fff" stroke-width="3"/><path d="M0 4h180l-16 14H16z" fill="#fff"/><path d="M4 9h172" stroke="#ff6a3d" stroke-width="4"/><rect x="60" y="-16" width="56" height="20" fill="#dbeeff"/><rect x="56" y="-21" width="64" height="6" fill="#1468c4"/></g><path d="M0 200c60-10 120 10 200 0s140-10 200 0" stroke="#7fc0f0" stroke-width="3" fill="none" opacity=".6"/></svg>`;
 return `<svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="w${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="hsl(${hue} 80% 52%)"/><stop offset="1" stop-color="hsl(${hue} 85% 18%)"/></linearGradient></defs><rect width="400" height="240" fill="url(#w${n})"/><path d="M60 0l30 240h40L100 0zM240 0l10 240h50L270 0z" fill="#fff" opacity=".08"/><path d="M0 240v-40c50-14 90 6 140-6s90-20 140-4 80 0 120-6v56z" fill="#062a52"/><g stroke="#ff7d57" stroke-width="6" fill="none" stroke-linecap="round"><path d="M${60+x/3} 214c-4-24 6-40 2-58M${76+x/3} 214c8-18 20-26 22-40"/></g><g stroke="#3fd0c9" stroke-width="5" fill="none" stroke-linecap="round"><path d="M300 222c-2-20 4-30-4-48M316 222c4-18 14-24 12-42"/></g><ellipse cx="200" cy="218" rx="30" ry="14" fill="#ffd166"/>${[0,1,2,3,4].map(i=>`<path transform="translate(${150+i*22+(i%2)*8} ${80+(i%3)*16})" d="M0 0c6-5 15-5 20 0-5 5-14 5-20 0zM20 0l6-5v10z" fill="#ffb199"/>`).join('')}</svg>`;
}
function cover(it,kind){return okId(it.img)?`<img src="/_blob/${esc(it.img)}" alt="" loading="lazy">`:art(it.art||COLS[kind].art,h(it.title))}
const tagsOf=it=>Array.isArray(it.tags)?it.tags:String(it.tags||'').split(',').map(s=>s.trim()).filter(Boolean);
/* Links: normUrl tidies what an editor typed; safeUrl returns a link only if it is a plain https address. */
const normUrl=u=>{u=String(u||'').trim();if(!u)return'';if(/^http:\/\//i.test(u))u='https://'+u.slice(7);else if(!/^https:\/\//i.test(u))u='https://'+u.replace(/^\/+/,'');return u};
const safeUrl=u=>typeof u==='string'&&/^https:\/\/[^\s"'<>`]+\.[^\s"'<>`]+$/i.test(u)?u:'';
const isFb=u=>/^https:\/\/((www|m|web)\.)?(facebook\.com|fb\.com|fb\.me)(\/|$)/i.test(u);
const sortList=(k,list)=>[...list].sort((a,b)=>k==='announcements'?(!!b.featured-!!a.featured)||String(b.date).localeCompare(String(a.date)):(!!b.featured-!!a.featured)||String(a.title).localeCompare(String(b.title)));
const fmtDate=d=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(d||''))return esc(d);const[y,m,dd]=d.split('-').map(Number);return new Date(y,m-1,dd).toLocaleDateString('en-PH',{month:'short',day:'numeric',year:'numeric'})};
/* Live data: subscribes to every collection; calls onChange(k) as each arrives. Resolves to the db namespace, or null when unavailable. */
function connect(state,live,onChange){
 if(!(window.claude&&claude.use))return Promise.resolve(null);
 return claude.use('db').then(db=>{
  if(!db)return null;
  for(const k of KEYS){
   db.collection(k).onSnapshot(snap=>{
    if(snap.metadata&&snap.metadata.fromCache&&!snap.docs.length)return;
    live[k]=true;state[k]=snap.docs.map(d=>({id:d.id,...d.data()}));onChange(k);
   },()=>{});
  }
  return db;
 }).catch(()=>null);
}
const useAssets=()=>window.claude&&claude.use?claude.use('assets').catch(()=>null):Promise.resolve(null);
window.M={COLS,SAMPLE,KEYS,normUrl,safeUrl,isFb,esc,h,okId,art,cover,tagsOf,sortList,fmtDate,connect,useAssets,fresh:()=>{const o=JSON.parse(JSON.stringify(SAMPLE));for(const k in o)o[k].forEach(x=>x.sample=true);return o}};
})();
