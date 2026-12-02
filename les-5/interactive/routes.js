'use strict';
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
const VIDEO = 'https://www.youtube.com/watch?v=6y7o3RNgWR8';
const FULL_VIDEO = 'https://www.youtube.com/watch?v=ZaqpcybxUqs&t=5282s';
const SOURCES = {
  mission: 'https://www.gtabase.com/gta-san-andreas/missions/wrong-side-of-the-tracks',
  wiki: 'https://www.grandtheftwiki.com/Wrong_Side_Of_The_Tracks',
  slots: 'https://www.gtabase.com/gta-san-andreas/weapons/',
  tags: 'https://gta.fandom.com/wiki/Tagging_Up_Turf',
  fire: 'https://www.gtabase.com/gta-san-andreas/missions/burning-desire',
  camera: 'https://www.gtabase.com/gta-san-andreas/missions/photo-opportunity',
  parachute: 'https://www.gtabase.com/gta-san-andreas/missions/stowaway'
};
const PHOTOS = {
  briefing:{label:'Big Smoke bij zijn huis',alt:'Big Smoke in de cutscene bij zijn huis in Idlewood',src:['assets/mission-briefing.jpg','https://i.ytimg.com/vi/6y7o3RNgWR8/maxresdefault.jpg','https://i.ytimg.com/vi/6y7o3RNgWR8/hqdefault.jpg'],page:VIDEO,credit:'GTA Series Videos'},
  station:{label:'CJ en Big Smoke bij Unity Station',alt:'CJ en Big Smoke lopen samen naar Unity Station',src:['https://static.wikia.nocookie.net/gtawiki/images/4/49/WrongSideOfTheTracks-GTASA-Mission.png/revision/latest/scale-to-width-down/1200?cb=20230428042125','https://static.wikia.nocookie.net/gtawiki/images/4/49/WrongSideOfTheTracks-GTASA-Mission.png/revision/latest'],page:'https://gta.fandom.com/wiki/Wrong_Side_of_the_Tracks',credit:'GTA Wiki'},
  chase:{label:'CJ en Big Smoke volgen de trein op de Sanchez',alt:'Big Smoke zit achter CJ op de Sanchez naast de trein met Vagos op het dak',src:['https://cdn.alfabetajuega.com/alfabetajuega/2023/08/mision-lado-equivocado-de-las-vias.jpg','https://www.gtabase.com/images/jch-optimize/ng/images_gta-san-andreas_missions_wrong-side-of-the-tracks.webp'],page:'https://alfabetajuega.com/juegos/misiones-mas-dificiles-del-gta-san-andreas',credit:'Alfa Beta Juega / GTA Base'},
  home:{label:'Big Smoke’s huis in Idlewood (start- en eindlocatie)',alt:'Het huis van Big Smoke in Idlewood bij de start van de missie',src:['https://www.supersoluce.com/sites/default/files/node/2830807/soluce-gta-san-andreas-wrong-side-of-the-tracks-001.jpg'],page:'https://www.supersoluce.com/soluce/grand-theft-auto-san-andreas/wrong-side-tracks',credit:'SuperSoluce · beeld startlocatie'},
  spray:{label:'Sweet geeft CJ de spuitbus in Tagging Up Turf',alt:'Sweet houdt een spuitbus vast tegenover CJ',src:['https://www.gtabase.com/images/gta-san-andreas/missions/tagging-up-turf.jpg'],page:'https://www.gtabase.com/gta-san-andreas/missions/tagging-up-turf',credit:'GTA Base'}
};
function link(url,label){const external=/^https?:/.test(url);return `<a href="${esc(url)}" ${external?'target="_blank" rel="noopener noreferrer"':''}>${esc(label)} ${external?'↗':'→'}</a>`;}
function photo(key){const p=PHOTOS[key];return `<figure class="photo"><img data-photo="${key}" alt="${esc(p.alt)}" referrerpolicy="no-referrer" hidden><div class="media-fallback" data-fallback="${key}"><strong>${esc(p.label)}</strong><span>Gameplaybeeld wordt geladen…</span>${link(p.page,'Open originele bron')}</div><figcaption><span>${esc(p.label)} · ${esc(p.credit)}</span>${link(p.page,'Bron')}</figcaption></figure>`;}
function loadPhotos(root=document){for(const img of root.querySelectorAll('img[data-photo]')){const p=PHOTOS[img.dataset.photo];const fallback=img.parentElement.querySelector('.media-fallback');let i=0;const tryNext=()=>{if(i<p.src.length){img.src=p.src[i++];}else{img.hidden=true;fallback.hidden=false;fallback.querySelector('span').textContent='Beeldbron niet bereikbaar. Bekijk de oorspronkelijke bron of bekijk het filmpje.';}};img.onload=()=>{img.hidden=false;fallback.hidden=true;};img.onerror=tryNext;tryNext();}}
const code = window.LessonTools.code;
const cols=(a,b,wide=false)=>`<div class="cols ${wide?'wide':''}"><div class="stack">${a}</div><div class="stack">${b}</div></div>`;
const card=(title,body)=>`<div class="card"><h2>${title}</h2>${body}</div>`;
const note=(text)=>`<div class="callout">${text}</div>`;
const actions=(a)=>`<div class="actions">${a}</div>`;
const btn=(id,label,primary=false)=>`<button id="${id}" ${primary?'class="primary"':''}>${label}</button>`;
const out=(text='')=>`<div class="console" id="output" role="status">${esc(text)}</div>`;
function print(text,log=true){const el=$('#output');if(el)el.textContent=text;if(log)console.log(text);}
function highlight(lines){for(const el of document.querySelectorAll('.line'))el.classList.toggle('hot',lines.includes(Number(el.dataset.line)));}
const updateCodeLine = window.LessonTools.updateCodeLine;
function highlightText(parts,box=0){const codebox=document.querySelectorAll('#stage .codebox')[box];if(!codebox)return;for(const row of codebox.querySelectorAll('.line'))row.classList.toggle('hot',parts.some(t=>row.lastElementChild.textContent.trim()===t));}
function on(id,fn){const el=document.getElementById(id);if(el)el.onclick=fn;}
function answer(question,answerText){return `<div class="card"><p class="prompt">${question}</p><div>${btn('reveal','Toon antwoord')}</div><p id="answer" class="question-answer" hidden>${answerText}</p></div>`;}
function setupAnswer(){on('reveal',()=>{$('#answer').hidden=false;$('#reveal').disabled=true;});}
function arrView(names,active=-1){return `<div class="array">${names.map((name,i)=>`<div class="cell ${i===active?'active':''}"><small>[${i}]</small><b>${esc(name)}</b></div>`).join('')}</div>`;}
function trainView(vagos,active=-1){return `<div class="train"><svg viewBox="0 0 560 200" role="img" aria-label="Schematische trein met vier Vagos en hun statussen"><defs><linearGradient id="railcar" x2="0" y2="1"><stop stop-color="#b8b6a8"/><stop offset="1" stop-color="#676f66"/></linearGradient></defs><path d="M15 176H545M15 187H545" stroke="#a0a193" stroke-width="3"/>${Array.from({length:19},(_,i)=>`<path d="M${18+i*29} 174l8 16" stroke="#646c5b" stroke-width="5"/>`).join('')}<rect x="22" y="85" width="516" height="75" rx="8" fill="url(#railcar)" stroke="#e1dac3" stroke-width="2"/><path d="M22 135H538" stroke="#883e38" stroke-width="8"/>${[43,124,205,286,367,448].map(x=>`<rect x="${x}" y="96" width="58" height="24" rx="4" fill="#304942"/>`).join('')}${[55,104,451,500].map(x=>`<circle cx="${x}" cy="164" r="11" fill="#101912" stroke="#a6b39b" stroke-width="3"/>`).join('')}${vagos.map((v,i)=>{let x=90+i*125;return `<g transform="translate(${x} 16)" opacity="${v.status==='Uitgeschakeld'?0.42:1}">${i===active?'<rect x="-29" y="-6" width="58" height="69" rx="8" fill="#b6eb8433" stroke="#b6eb84"/>':''}<circle cy="16" r="9" fill="#c6a27c"/><path d="M-10 13Q0 1 10 13" fill="#eccb61"/><rect x="-12" y="25" width="24" height="22" rx="5" fill="#e7c45d"/><path d="M-6 46l-3 17m15-17l3 17" stroke="#82958b" stroke-width="7" stroke-linecap="round"/><text y="-3" text-anchor="middle" fill="#f5e9c4" font-size="11">${i}</text>${v.status==='Uitgeschakeld'?'<circle cx="23" cy="35" r="11" fill="#b6eb84"/><path d="M17 35l4 4 7-8" fill="none" stroke="#20361f" stroke-width="3"/>':''}</g>`;}).join('')}<text x="280" y="150" text-anchor="middle" fill="#f3e5cf" font-size="12" font-weight="bold">BROWN STREAK</text></svg><div class="traincaption">Schematische lesweergave · geen GTA-screenshot</div></div>`;}
function initialTargets(){return Array.from({length:4},(_,i)=>({id:i+1,naam:'Vagos '+(i+1),status:'Op de trein'}));}
// De basislessen gebruiken alleen strings. De schematische trein hierboven is een illustratie.
const names=['Spuitbus','Camera','Brandblusser','Parachute'];
const missions=['Tagging Up Turf','Photo Opportunity','Burning Desire','Stowaway'];
const icons=['spuitbus','camera','brandblusser','parachute'];
const vagos=['Vagos 1','Vagos 2','Vagos 3','Vagos 4'];
const A=[],B=[];
function slide(route,title,sub,body,init,notes,time=2){route.push({title,sub,body,init,notes,time});}
const addCode=voegToe.toString(), drawCode=tekenInventaris.toString(), removeCode=verwijderVoorwerp.toString();
const arrCode='let vagos = ["Vagos 1", "Vagos 2",\n             "Vagos 3", "Vagos 4"];';
const htmlCode='<div id="inventaris"></div>\n<p>Aantal: <span id="aantal">0</span></p>';
const callCode='function pakSpuitbus() {\n    voegToe("Spuitbus");\n}';
const eventCode=callCode+'\n\ndocument.querySelector("#vindSpuitbus")\n    .addEventListener("click", pakSpuitbus);';
const drawCallCode='function pakSpuitbus() {\n    voegToe("Spuitbus");\n    tekenInventaris();\n}';
const ex=(...lines)=>'<div class="explain">'+lines.map((s,i)=>`<div><span>${i+1}</span><p>${s}</p></div>`).join('')+'</div>';
const data=()=>'<div class="route-data"><p class="tiny-label">In het geheugen: inventaris</p><pre id="data">[]</pre></div>';
function refreshData(){if($('#data'))$('#data').textContent=JSON.stringify(inventaris);}
function picks(count=4){return '<div class="route-picks">'+names.slice(0,count).map((name,i)=>`<div class="route-pick"><img src="assets/${icons[i]}.svg" alt="Lesillustratie van ${name.toLowerCase()}"><div><b>${name}</b><small>${missions[i]}</small></div>${btn('pick'+i,'Vind '+name.toLowerCase())}</div>`).join('')+'</div>';}
function drawPanel(){return '<div class="route-inventory-head"><h3>Inventaris op de website</h3><span class="route-count"><span id="aantal">0</span> voorwerpen</span></div><div class="route-list" id="inventaris" aria-live="polite">Je inventaris is leeg.</div>';}
function resetData(seed=[]){inventaris=seed.slice();refreshData();}
function bindPicks(count,fn){for(let i=0;i<count;i++)on('pick'+i,()=>fn(names[i]));}
function report(s){refreshData();print(s);}
function basicFind(name){let n=inventaris.length;voegToe(name);report(inventaris.length===n?name+' staat er al in.':name+' toegevoegd.');}
function demoFull(){return picks()+actions(btn('use','Verwijder spuitbus')+btn('redraw','Teken opnieuw')+btn('reset','Reset'))+data()+drawPanel()+out('Vind een voorwerp.');}
function setupFull(){resetData();tekenInventaris();bindPicks(4,name=>{basicFind(name);tekenInventaris();});on('use',()=>{let had=inventaris.includes('Spuitbus');verwijderVoorwerp('Spuitbus');tekenInventaris();report(had?'Spuitbus uit het logboek verwijderd.':'Geen spuitbus in je inventaris.');});on('redraw',()=>{tekenInventaris();report('Opnieuw getekend; de array is niet veranderd.');});on('reset',()=>{resetData();tekenInventaris();report('Nieuw spel: inventaris leeg.');});}
slide(A,'Wrong Side of the Tracks','Lesmoment 1 · Hoe onthoudt een game wat er gebeurt?',()=>cols(`<div class="video-wrap" id="video"><div class="video-cover"><img src="https://i.ytimg.com/vi/6y7o3RNgWR8/hqdefault.jpg" alt="Videobeeld van Big Smoke" onerror="this.hidden=true"><button id="play" class="primary">▶ Bekijk een fragment</button></div></div><div class="source-links">${link(VIDEO,'Open originele missie op YouTube')}${link(FULL_VIDEO,'Alternatieve walkthrough')}</div>`,card('De echte missie',`<p>CJ rijdt met Big Smoke naar Unity Station. Vier Vagos ontsnappen op een trein. CJ volgt de trein op de Sanchez; Big Smoke schakelt de Vagos uit. Daarna brengt CJ hem thuis.</p>${note('Vraag: hoe kan een game vier tegenstanders onthouden?')}<p class="small muted">Vandaag: een lijst maken, aanvullen en controleren. De volgende les maken we die lijst zichtbaar.</p>`)),()=>on('play',()=>{$('#video').innerHTML='<iframe title="GTA San Andreas – Wrong Side of the Tracks" src="https://www.youtube-nocookie.com/embed/6y7o3RNgWR8?autoplay=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';}),'Laat maximaal 60–90 seconden van de missie zien (kies vooraf een stukje achtervolging). Open bij een embedfout de YouTube-link. Stel de vraag en ga door; dit is geen volledige walkthrough.',3);
slide(A,'Vier Vagos, één lijst','Een array is een lijst waarin je meerdere waarden bewaart.',()=>cols(code(arrCode,'JavaScript')+ex('Met <code>[ ]</code> maak je een array.','Elke naam staat tussen aanhalingstekens.','De komma scheidt twee waarden.'),card('Vier Vagos op de trein',`<div id="trainImage">${trainView(initialTargets())}</div>${actions(btn('togglePhoto','Toon echt gameplaybeeld'))}`+arrView(vagos)+note('Dit is een vereenvoudigd lesmodel, niet de echte GTA-broncode.'))),()=>{let real=false;on('togglePhoto',()=>{real=!real;$('#trainImage').innerHTML=real?photo('chase'):trainView(initialTargets());$('#togglePhoto').textContent=real?'Toon schematische trein':'Toon echt gameplaybeeld';if(real)loadPhotos($('#trainImage'));});},'Wijs de vier namen aan. De tekening is schematisch. De missie heeft vier Vagos; JavaScript-namen zijn door ons gekozen.');
slide(A,'Waar staat iets in de lijst?','De index is de plek in de lijst. De eerste plek heeft nummer 0.',()=>cols(code(arrCode+'\n\n// Kies een opdracht rechts.','Index en aantal')+ex('<code>vagos[2]</code> betekent: pak de waarde op plek 2 (de derde naam).','<code>vagos.length</code> telt alle namen, niet de laatste index.'),card('Voorspel de uitkomst',`<div id="idx">${arrView(vagos)}</div>${actions(btn('first','vagos[0]')+btn('third','vagos[2]')+btn('len','vagos.length'))}${out('Klik op een opdracht.')}`)),()=>{function read(i){let expr=i===null?'vagos.length':'vagos['+i+']';let value=i===null?vagos.length:vagos[i];updateCodeLine(4,'console.log('+expr+');');highlight([4]);$('#idx').innerHTML=arrView(vagos,i===null?-1:i);console.log(value);print(String(value),false);}on('first',()=>read(0));on('third',()=>read(2));on('len',()=>read(null));},'Laat eerst voorspellen. Index is de plek, length is het aantal.',1);
slide(A,'Van missie naar inventaris','De screenshot komt uit de echte missie. Ons lesmodel bepaalt daarna wat de game moet onthouden.',()=>cols(`${photo('briefing')}${note('Echte screenshot uit <i>Wrong Side of the Tracks</i>. In deze missie pak je niet letterlijk vier voorwerpen op.')}`,card('De stap die wij maken',`<ol><li><b>In de missie gebeurt iets.</b> Je ziet CJ en Big Smoke in actie.</li><li><b>In de code onthouden wij iets.</b> Wij zetten een voorwerp of vondst in een array.</li><li><b>Op de website laten wij dat zien.</b> Daarna verschijnt er een kaartje in de inventaris.</li></ol>${picks(4).replace(/<button[^>]*>.*?<\/button>/g,'')}${note('De spuitbus, camera, brandblusser en parachute komen uit andere GTA-missies. We gebruiken die als lesvoorbeelden voor ons eigen vondstenlogboek.')}`)),null,'Deze dia maakt bewust de overstap van echte GTA-context naar het lesmodel. De screenshot komt uit Wrong Side of the Tracks. De vier voorwerpen horen bij andere missies in San Andreas en vormen samen ons eigen vondstenlogboek. Benadruk: missie zien → data bewaren → kaartje tonen.',1);
slide(A,'Begin leeg. Vind iets. Voeg toe.','Begin met alleen namen. Straks bewaren we per voorwerp ook extra gegevens in een object.',()=>cols(code('let inventaris = [];\n\ninventaris.push("Spuitbus");\nconsole.log(inventaris);','Lege array en push()')+ex('Bij de start is de lijst leeg.','<code>push()</code> zet een naam achteraan.','In de console zie je de nieuwe lijst.'),card('Vind de spuitbus',picks(1)+actions(btn('reset','Opnieuw'))+data()+out('Nog niets gevonden.'))),()=>{resetData();on('pick0',()=>{inventaris.push('Spuitbus');report('push(): Spuitbus toegevoegd.');});on('reset',()=>{resetData();report('[]');});},'Klik eenmaal. Klik nog een keer en vraag waarom de spuitbus dubbel verschijnt. Dat lossen we pas straks op.');
slide(A,'Een functie met een parameter','Een functie is een stukje code dat je opnieuw kunt uitvoeren, met telkens een andere naam.',()=>cols(code('function voegToe(voorwerp) {\n    inventaris.push(voorwerp);\n}\n\nvoegToe("Spuitbus");\nvoegToe("Camera");','Parameter en aanroep')+ex('De parameter <code>voorwerp</code> is een tijdelijke naam.','Bij de aanroep geef je een echte waarde mee.','De functie zet die waarde in de array.'),card('Wat krijgt de functie mee?',picks(2)+data()+out('Kies een voorwerp.')+actions(btn('reset','Opnieuw')))),()=>{resetData();function voegToe(voorwerp){inventaris.push(voorwerp);}bindPicks(2,name=>{voegToe(name);report('voorwerp = "'+name+'"\nvoegToe("'+name+'")');});on('reset',()=>{resetData();report('Kies een voorwerp.');});},'Laat de parameter hardop invullen: eerst Spuitbus, daarna Camera. Dit is nog de eenvoudige functie zonder controle.');
slide(A,'Staat het al in de lijst?','Met includes() stel je een ja/nee-vraag aan de array.',()=>cols(code('let inventaris = ["Spuitbus"];\n\n// Kies een vraag rechts.','Controleren')+ex('<code>includes("Camera")</code>: staat Camera in de lijst?','<code>true</code> = ja. <code>false</code> = nee.','<code>!</code> draait het antwoord om: niet in de lijst?'),card('Kijk in de array',data()+actions(btn('hasSpray','Zoek Spuitbus')+btn('hasCamera','Zoek Camera')+btn('not','!includes("Camera")'))+out('Voorspel de uitkomst.'))),()=>{resetData(['Spuitbus']);function check(name,negate=false){let result=inventaris.includes(name);if(negate)result=!result;updateCodeLine(3,'console.log('+(negate?'!':'')+'inventaris.includes("'+name+'"));');highlight([3]);console.log(result);print(String(result),false);}on('hasSpray',()=>check('Spuitbus'));on('hasCamera',()=>check('Camera'));on('not',()=>check('Camera',true));},'Verbind ! aan de if-statements uit week 4.');
slide(A,'Voeg alleen toe als het nog niet bestaat','Nu combineren we de array, functie en if uit vorige lessen.',()=>cols(code('let inventaris = [];\n\n'+addCode,'De volledige basisfunctie')+ex('Controleer of de naam nog niet in de lijst staat.','Alleen dan voert JavaScript <code>push()</code> uit.','De functie geeft geen punten; je oude spelregels blijven verantwoordelijk voor score.'),card('Test dubbele vondsten',picks(2)+data()+out('Vind dezelfde spuitbus twee keer.')+actions(btn('reset','Opnieuw')))),()=>{resetData();bindPicks(2,basicFind);on('reset',()=>{resetData();report('Opnieuw begonnen.');});},'Klik tweemaal op dezelfde vondst en daarna op Camera. Laat studenten de if-voorwaarde verklaren.');
slide(A,'Van klik naar functie','De klik roept de functie aan. Met de console controleer je wat er in de lijst staat.',()=>cols(code(eventCode.replace('    voegToe("Spuitbus");','    voegToe("Spuitbus");\n    console.log(inventaris);'),'JavaScript · bekende click-event')+ex('De knop heeft in HTML het id <code>vindSpuitbus</code>.','De click-listener roept <code>pakSpuitbus</code> aan.','Die functie voert <code>voegToe</code> en <code>console.log</code> uit.'),card('Van knop naar console',code('<button id="vindSpuitbus">Vind</button>','HTML')+`<div class="actions"><button id="vindSpuitbus" class="primary">Vind spuitbus</button></div>`+data()+out('Klik op de knop.'))),()=>{resetData();function pakSpuitbus(){voegToe('Spuitbus');console.log(inventaris);refreshData();print(JSON.stringify(inventaris),false);}$('#vindSpuitbus').addEventListener('click',pakSpuitbus);},'Herhaal de eventregel van les 3: geen haakjes achter de functienaam bij addEventListener. Gebruik in de eigen game de bestaande zoekactie, voeg geen nieuwe onvoorwaardelijke vindknoppen toe.');
slide(A,'Zelf aan de slag: eerst de gegevens','Je hoeft de inventaris vandaag nog niet op je website te zien.',()=>cols(card('Opdracht voor dit lesmoment',`<ol><li>Open je game uit week 4.</li><li>Maak een lege array <code>inventaris</code>.</li><li>Schrijf <code>voegToe(voorwerp)</code>.</li><li>Koppel minimaal vier bestaande of nieuwe vindacties aan die functie. Laat je oude spelregels staan.</li><li>Test met de console: leeg, een vondst, dezelfde vondst opnieuw.</li></ol><div class="actions">${link('opdracht.html','Bekijk de weekopdracht')}${link('basis-voorbeeld.html','Bekijk het eindvoorbeeld')}</div>`),card('Wanneer ben je klaar?',code('console.log(inventaris);\nconsole.log(inventaris.length);','Test in je eigen game')+note('Je ziet de juiste namen en geen dubbele voorwerpen. Je kunt uitleggen wanneer push() wel en niet wordt uitgevoerd.')+`<div class="actions">${link('les.html?moment=2','Volgend lesmoment')}${link('voorbeeld.html','Voorbeeld met objecten')}</div>`)),null,'Laat de studenten nu zelf bouwen. Loop rond en laat hen de console openen met F12. Laat studenten terugbladeren naar de stappen die zij nodig hebben. Kies de versie met namen of objecten en gebruik die consequent.',3);
// Lesmoment 2: de data blijft dezelfde eenvoudige array.
slide(B,'Van gegevens naar beeld','Lesmoment 2 · Je game weet wat je hebt. Nu moet de speler het kunnen zien.',()=>cols(card('Even terug naar lesmoment 1',code('let inventaris = [];\n\n'+addCode,'JavaScript')+note('De inventaris is de lijst. De website is de weergave van die lijst.')),card('Herhaal: vind twee voorwerpen',picks(2)+data()+out('Wat gebeurt er als je dubbel klikt?'))),()=>{resetData();bindPicks(2,basicFind);},'Laat één student uitleggen wat includes doet. Vandaag gaan we pas tekenen.');
slide(B,'Waar moeten de voorwerpen verschijnen?','In de HTML maken we een lege plek. JavaScript zoekt die plek op.',()=>cols(code(htmlCode,'HTML')+code('let container = document.querySelector("#inventaris");','JavaScript')+ex('Een <code>div</code> is hier een lege doos.','Het id is de naam van die doos.','<code>#inventaris</code> vertelt JavaScript welke doos je zoekt.'),card('Zoek de lege doos',`<div class="dom-mock"><div class="fake-nav">Mijn text-adventure</div><div class="dom-slot" id="inventaris">Lege plek: #inventaris</div><div class="fake-nav">Aantal: <span id="aantal">0</span></div></div>${actions(btn('select','Voer querySelector uit',true))}${out('Klik om de container te selecteren.')}`)),()=>on('select',()=>{let container=document.querySelector('#inventaris');container.classList.add('chosen');print('De div met id="inventaris" is gevonden.');}),'Verbind met querySelector uit les 1. De knop laat zien welk HTML-element JavaScript terugkrijgt.');
slide(B,'Maak één kaartje in drie stappen','Eerst maken, dan tekst geven, dan op de pagina zetten.',()=>cols(code('let container = document.querySelector("#inventaris");\nlet kaartje = document.createElement("p");\nkaartje.textContent = "Spuitbus";\ncontainer.appendChild(kaartje);','JavaScript')+ex('Maak een nieuw p-element.','Geef het element tekst.','Zet het element in de container.'),card('Klik in de juiste volgorde',`<div class="route-data"><p class="tiny-label">Los element (nog niet op de pagina)</p><pre id="loose">Nog niets gemaakt</pre></div><div class="route-list" id="inventaris"></div>${actions(btn('make','1. Maken')+btn('text','2. Tekst')+btn('append','3. Toevoegen')+btn('reset','Reset'))}${out('Begin met stap 1.')}`)),()=>{let kaartje;function reset(){kaartje=undefined;$('#loose').textContent='Nog niets gemaakt';$('#inventaris').textContent='';$('#make').disabled=false;$('#text').disabled=true;$('#append').disabled=true;print('Begin met stap 1.');}reset();on('make',()=>{kaartje=document.createElement('p');$('#loose').textContent='<p></p>';$('#make').disabled=true;$('#text').disabled=false;print('Het element bestaat, maar staat nog niet op de pagina.');});on('text',()=>{kaartje.textContent='Spuitbus';$('#loose').textContent=kaartje.outerHTML;$('#text').disabled=true;$('#append').disabled=false;print('Het element heeft nu tekst.');});on('append',()=>{$('#inventaris').appendChild(kaartje);$('#loose').textContent='Element staat nu in #inventaris';$('#append').disabled=true;print('Het kaartje is zichtbaar.');});on('reset',reset);},'Vraag waarom het kaartje na stap 2 nog niet zichtbaar is. Laat leerlingen het antwoord voorspellen.');
slide(B,'Een loop maakt voor ieder voorwerp een kaartje','for...of pakt steeds de volgende naam uit de array.',()=>cols(code('let inventaris = ["Spuitbus", "Camera"];\nlet container = document.querySelector("#inventaris");\n\nfor (let voorwerp of inventaris) {\n    let kaartje = document.createElement("p");\n    kaartje.textContent = voorwerp;\n    container.appendChild(kaartje);\n}','JavaScript')+ex('De loop pakt eerst Spuitbus.','Dezelfde drie regels maken een kaartje.','Daarna doet de loop precies hetzelfde voor Camera.'),card('Loop stap voor stap',data()+`<div class="route-list" id="inventaris"></div>`+actions(btn('step','Volgende naam',true)+btn('all','Hele loop')+btn('reset','Reset'))+out('Begin bij de eerste naam.'))),()=>{resetData(['Spuitbus','Camera']);let i=0;function step(){if(i>=inventaris.length){print('De loop is klaar.');return;}let voorwerp=inventaris[i];let kaartje=document.createElement('p');kaartje.textContent=voorwerp;$('#inventaris').appendChild(kaartje);i++;print('voorwerp = "'+voorwerp+'" · kaartje toegevoegd.');$('#step').disabled=i===inventaris.length;}on('step',step);on('all',()=>{$('#inventaris').textContent='';for(let voorwerp of inventaris){let kaartje=document.createElement('p');kaartje.textContent=voorwerp;$('#inventaris').appendChild(kaartje);}i=inventaris.length;$('#step').disabled=true;print('Beide namen zijn getekend.');});on('reset',()=>{$('#inventaris').textContent='';i=0;$('#step').disabled=false;print('Begin bij de eerste naam.');});},'Laat zien dat voorwerp bij de tweede iteratie Camera betekent. De loop herhaalt geen vondst, alleen het maken van HTML.');
slide(B,'Waarom eerst leegmaken?','Twee namen in de array, maar vier kaartjes op de website? Dan heb je de oude HTML niet weggehaald.',()=>cols(code('container.textContent = "";\n\nfor (let voorwerp of inventaris) {\n    let kaartje = document.createElement("p");\n    kaartje.textContent = voorwerp;\n    container.appendChild(kaartje);\n}','JavaScript · correct opnieuw tekenen')+ex('Leegmaken verwijdert alleen de oude HTML.','De array blijft gewoon bestaan.','Teken voor iedere naam opnieuw één kaartje.'),card('Vergelijk fout en goed',data()+`<div class="route-list" id="inventaris"></div>${actions(btn('bad','Teken zonder leegmaken')+btn('good','Leegmaken en tekenen',true)+btn('reset','Reset'))}${out('De array heeft twee namen.')}`)),()=>{resetData(['Spuitbus','Camera']);function render(clear){let container=$('#inventaris');if(clear)container.textContent='';for(let voorwerp of inventaris){let kaartje=document.createElement('p');kaartje.textContent=voorwerp;container.appendChild(kaartje);}highlight(clear?[1,3,4,5,6]:[3,4,5,6]);updateCodeLine(1,clear?'container.textContent = "";':'// Leegmaken wordt overgeslagen (fout).');print(inventaris.length+' namen in de array, '+container.children.length+' kaartjes op de website.');}on('bad',()=>render(false));on('good',()=>render(true));on('reset',()=>{render(true);highlight([]);print('Begin opnieuw: twee namen, twee kaartjes.');});render(true);highlight([]);},'Klik op zonder leegmaken: nu vier kaartjes, maar nog steeds twee namen. Herstel met de goede knop.');
slide(B,'Tel de voorwerpen en toon een lege melding','length telt de huidige namen. Als de lijst leeg is, laat je dat zien.',()=>cols(code('if (inventaris.length === 0) {\n    container.textContent = "Je inventaris is leeg.";\n}\n\ndocument.querySelector("#aantal").textContent = inventaris.length;','JavaScript · onderaan tekenInventaris()')+ex('Bij nul voorwerpen toon je een melding.','Met <code>length</code> tel je de huidige inhoud.','Na iedere vondst teken je opnieuw.'),card('Aantal verandert mee',picks(2)+drawPanel()+actions(btn('reset','Leegmaken / reset'))+out('Nog geen vondsten.'))),()=>{resetData();tekenInventaris();bindPicks(2,name=>{basicFind(name);tekenInventaris();});on('reset',()=>{resetData();tekenInventaris();print('Aantal = 0.');});},'De teller telt bezit op dit moment, niet alle voorwerpen die ooit gevonden zijn.');
slide(B,'Alles in één tekenfunctie','De functie maakt de container leeg, maakt de kaartjes en werkt het aantal bij.',()=>cols(`<div class="compact-code">${code(drawCode,'JavaScript · tekenInventaris()',true)}</div>`,card('Van array naar website',data()+drawPanel()+actions(btn('add','Voeg Camera toe')+btn('draw','Teken opnieuw',true)+btn('reset','Reset'))+out('Verander eerst de array, teken daarna opnieuw.'))),()=>{resetData(['Spuitbus']);tekenInventaris();on('add',()=>{let before=inventaris.length;voegToe('Camera');highlight([]);report(inventaris.length>before?'Camera toegevoegd. De HTML is nog niet aangepast.':'Camera zit al in de array. Er is niets veranderd.');});on('draw',()=>{tekenInventaris();report('De HTML toont de huidige array.');});on('reset',()=>{resetData(['Spuitbus']);tekenInventaris();report('Begin opnieuw.');});},'De aparte knoppen zijn alleen om het verschil te demonstreren. In de echte game roep je tekenen direct na de actie aan.');
slide(B,'Verwijder een voorwerp','Soms raakt een voorwerp op of lever je het in. Dan haal je het uit de inventaris.',()=>cols(code(removeCode+'\n\nverwijderVoorwerp("Batterij");\ntekenInventaris();','JavaScript · verwijderen')+ex('<code>indexOf()</code> zoekt de plek van de naam.','<code>-1</code> betekent dat het voorwerp ontbreekt.','<code>splice(index, 1)</code> haalt één naam weg.'),card('Voorbeeld uit je eigen text-adventure',data()+drawPanel()+actions(btn('use','Verbruik batterij')+btn('reset','Reset'))+out('Stel: de batterij wordt verbruikt bij het activeren van de toegangspas.'))),()=>{function reset(){resetData(['Batterij','Toegangspas']);tekenInventaris();print('De batterij en toegangspas zijn gevonden.');}reset();on('use',()=>{let has=inventaris.includes('Batterij');verwijderVoorwerp('Batterij');tekenInventaris();report(has?'Batterij verbruikt en verwijderd.':'Geen batterij gevonden.');});on('reset',reset);},'Dit is een mogelijke spelregel voor de eigen text-adventure, niet een GTA-mechaniek. Behoud de echte toegangsvoorwaarde uit de eigen game. Een sleutel hoeft niet te verdwijnen.');
slide(B,'De inventaris in je eigen game','Gebruik de array om te controleren of de speler de sleutel heeft.',()=>cols(code('function pakSleutel() {\n    voegToe("Sleutel");\n    tekenInventaris();\n}\n\nfunction openDeur() {\n    if (inventaris.includes("Sleutel")) {\n        console.log("Je kunt de deur openen.");\n    } else {\n        console.log("De deur zit op slot.");\n    }\n}','Week 4 · bezit controleren')+note('Dit is alleen de controle op bezit. Behoud in je eigen game ook de controles op locatie, energie, skill en spelstatus.'),card('Probeer de sleutel',actions(btn('pickKey','Pak gevonden sleutel')+btn('tryDoor','Open deur',true)+btn('resetKey','Reset'))+data()+drawPanel()+out('Probeer eerst de deur zonder sleutel.'))),()=>{function reset(){resetData();tekenInventaris();highlight([]);print('De inventaris is leeg.');}reset();on('pickKey',()=>{let n=inventaris.length;voegToe('Sleutel');tekenInventaris();highlight([2,3]);report(inventaris.length>n?'Sleutel toegevoegd en getekend.':'Sleutel zit al in de inventaris.');});on('tryDoor',()=>{let has=inventaris.includes('Sleutel');highlight(has?[7,8]:[7,10]);print(has?'Je kunt de deur openen.':'De deur zit op slot.');});on('resetKey',reset);},'Laat eerst de deur zonder sleutel zien, dan een vondst en de deur opnieuw. Dit is alleen de bezitscontrole; locatie en status blijven in de eigen game.');
slide(B,'Zelf bouwen en testen','Je inventaris is klaar als de gegevens én de website kloppen.',()=>cols(card('Programmeeropdracht',`<ol><li>Maak een lege HTML-container en teller.</li><li>Schrijf <code>tekenInventaris()</code> met <code>for...of</code> en <code>createElement()</code>.</li><li>Roep tekenen aan bij vondst en gebruik/verwijderen.</li><li>Test met vier voorwerpen en controleer de oude spelregels.</li></ol><div class="actions">${link('opdracht.html','Volledige opdracht')}${link('basis-voorbeeld.html','Werkend voorbeeld')}${link('basis.js','Bekijk JavaScript')}</div>`),card('Controleer vóór inleveren',`<p>Leeg bij start · vier vindbare voorwerpen · geen dubbele namen of kaartjes · juiste teller · gebruiksactie · oude spelregels werken.</p>${note('Lever in: AI prompt log, link naar je Git-commit en screenshot van de werkende website.')}<p class="small">Werk je met objecten? Gebruik de bijbehorende functies om afbeeldingen en statussen te tonen.</p>`)),null,'Laat studenten zelf werken en code uitleggen. Geen extra deadline of exit ticket toegevoegd.');
// Een doorlopende reeks per lesmoment; oorspronkelijke voorbeelden blijven in hun eigen scope.
const extraA = {3:[7,8,9,10],5:[14,15],6:[16,17],8:[18,19,20]};
const extraB = {3:[23,24,25,26],4:[27],7:[29,30],8:[31,32,33,34,35,36,37],9:[38,39,40,41,42]};
function integrate(base, extras) {
    const result = [];
    base.forEach((s,i) => {
        if (base===A && i===0) {
            for (const original of [1,2,3,4]) result.push({...window.Les5Voorbeelden.slides[original-1], extra:true, original, baseNumber:1, time:0});
            return;
        }
        result.push({...s, baseNumber:i+1, extra:false});
        for (const original of (extras[i+1] || [])) {
            const example = window.Les5Voorbeelden.slides[original-1];
            result.push({...example, extra:true, original, baseNumber:i+1, time:0});
        }
    });
    return result;
}

// Presentatiebediening per lesmoment.
const moment=new URLSearchParams(location.search).get('moment')==='2'?2:1;
const route=moment===1?integrate(A,extraA):integrate(B,extraB);let current=0;const stage=$('#stage'),jump=$('#jump');
// Step navigation is independent from slide selection. The buttons below invoke the
// existing live demos; the lesson code and its display are not duplicated.
let presenterEnabled=true;
try { presenterEnabled=localStorage.getItem('les5-presenter-mode')!=='off'; } catch (_) {}
let stepPlan=[], stepIndex=0, manualOverride=false, runningStep=false;
const modeButton=$('#presenterMode'), stepStatus=$('#stepStatus'), restartSteps=$('#restartSteps');
function stepElement(step){
    const el=step && document.getElementById(step.id);
    return el && stage.contains(el) ? el : null;
}
function stepLabel(step){
    return step?.label || stepElement(step)?.textContent.trim() || 'Volgende stap';
}
function updatePresenterUI(){
    modeButton.textContent='Presenter: '+(presenterEnabled?'aan':'uit');
    modeButton.setAttribute('aria-pressed',String(presenterEnabled));
    const active=presenterEnabled && stepPlan.length>0;
    restartSteps.hidden=!active;
    restartSteps.disabled=stepIndex===0 && !manualOverride;
    const next=stepPlan[stepIndex];
    const isVideo=route[current].extra && route[current].original===2;
    let label;
    if(!presenterEnabled)label='Directe dianavigatie';
    else if(manualOverride)label='Handmatig · volgende dia';
    else if(active)label='Stap '+stepIndex+'/'+stepPlan.length;
    else label=isVideo?'Video zelf starten':'Volgende dia';
    stepStatus.textContent=label;
    stepStatus.title=active&&!manualOverride&&next?label+' · Volgende: '+stepLabel(next):label;
    const more=active&&!manualOverride&&stepIndex<stepPlan.length;
    const back=active&&!manualOverride&&stepIndex>0;
    $('#next').title=more?'Volgende demonstratiestap: '+stepLabel(next):'Volgende dia';
    $('#next').setAttribute('aria-label',$('#next').title);
    $('#prev').title=back?'Vorige demonstratiestap':'Vorige dia';
    $('#prev').setAttribute('aria-label',$('#prev').title);
    $('#prev').disabled=current===0&&!back;
    $('#next').disabled=current===route.length-1&&!more;
}
function performNextStep(){
    const step=stepPlan[stepIndex], el=stepElement(step);
    // Never force an action if the original control has become unavailable.
    if(!el||el.disabled||el.hidden){manualOverride=true;updatePresenterUI();return false;}
    runningStep=true;
    try {
        if(step.value!==undefined){
            if(el.tagName!=='SELECT'||![...el.options].some(o=>o.value===step.value)){
                manualOverride=true;return false;
            }
            el.value=step.value;
            el.dispatchEvent(new Event('change',{bubbles:true}));
        }else{
            el.click();
        }
        stepIndex++;
        return true;
    }finally{runningStep=false;updatePresenterUI();}
}
function nextPresentation(){
    if(presenterEnabled&&!manualOverride&&stepIndex<stepPlan.length){performNextStep();return;}
    if(current<route.length-1)show(current+1);
}
function previousPresentation(){
    if(presenterEnabled&&!manualOverride&&stepIndex>0){
        const count=stepIndex-1;
        show(current);
        for(let i=0;i<count;i++)if(!performNextStep())break;
        return;
    }
    if(current>0)show(current-1);
}
// Manual clicking the next planned action advances the same step counter. A different
// action can alter demo state, so we stop the script for this slide instead of replaying
// incompatible actions. Manual controls keep their normal behaviour.
function observeManualAction(el,value){
    if(runningStep||!stepPlan.length||manualOverride||!el.id)return;
    const expected=stepPlan[stepIndex];
    if(expected?.id===el.id && expected.value===value){stepIndex++;}
    else {manualOverride=true;}
    updatePresenterUI();
}
stage.addEventListener('click',e=>{
    const el=e.target.closest('button[id]');
    if(el)observeManualAction(el,undefined);
});
stage.addEventListener('change',e=>{
    if(e.target.matches('select[id]'))observeManualAction(e.target,e.target.value);
});
function show(i){
    window.LessonTools.closeZoom();
    current=Math.max(0,Math.min(i,route.length-1));
    const s=route[current];
    const kicker='Lesmoment '+moment+' / '+(moment===1?'Gegevens opslaan':'Gegevens zichtbaar maken');
    const intro=moment===1 && s.original===1;
    const model=s.extra?(s.original>=7&&s.original<=10?'Objecten op de trein':s.original>=14&&s.original<=37?'Inventaris met objecten':''):(moment===1&&s.baseNumber>=5&&s.baseNumber<=9||moment===2&&s.baseNumber<=9?'Inventaris met namen':'');
    stage.innerHTML=`<article class="slide route-slide ${intro?'mission-intro':''}" data-route="${moment}" ${s.extra?`data-slide="${s.original}"`:`data-step="${s.baseNumber}"`}><header class="slidehead"><div class="route-kicker"><span class="eyebrow">${esc(kicker)}</span>${model?`<span class="lesson-model">${esc(model)}</span>`:''}</div><h1>${esc(s.title)}</h1><p>${esc(s.sub)}</p></header><div class="slide-content" tabindex="0" aria-label="Inhoud van de dia">${s.body()}</div></article>`;
    stage.scrollTop=0;
    $('#section').textContent=moment===1?'Gegevens opslaan':'Gegevens zichtbaar maken';
    $('#counter').textContent=String(current+1).padStart(2,'0')+' / '+String(route.length).padStart(2,'0');
    $('#progress').style.width=((current+1)/route.length*100)+'%';
    jump.value=String(current);
    $('#prev').disabled=current===0;
    $('#next').disabled=current===route.length-1;
    document.title='Les 5 · Moment '+moment+' · '+s.title;
    if(s.extra)window.Les5Voorbeelden.loadPhotos(stage);else loadPhotos(stage);
    for(const b of stage.querySelectorAll('.copy')) b.onclick=async()=>{try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(b.dataset.copy);}else{let t=document.createElement('textarea');t.value=b.dataset.copy;document.body.appendChild(t);t.select();const ok=document.execCommand('copy');t.remove();if(!ok)throw Error('copy unavailable');}b.textContent='Gekopieerd';}catch{b.textContent='Selecteer de code';}};
    if(s.init)s.init();
    window.LessonTools.prepare(stage);
    stepPlan=window.PresenterSteps.forSlide(moment,s);
    stepIndex=0;manualOverride=false;
    updatePresenterUI();
    if(!$('#notes').hidden)showNotes();
}
function showNotes(){
    const s=route[current];
    const label='Dia '+(current+1)+' van '+route.length;
    const explanation='Houd de klassikale instructie kort (circa 20 minuten). In presentermodus doorlopen de volgende/vorige knoppen de demonstratiestappen. Kies een dia in de keuzelijst om stappen over te slaan. Studenten kunnen ook vrij met de demo werken.';
    $('#notes').innerHTML=`<button id="closeNotes" class="noteclose">Sluiten ×</button><div class="eyebrow">Lesmoment ${moment} · ${esc(label)}</div><h2>${esc(s.title)}</h2><p>${esc(s.notes||'')}</p><p class="small muted">${esc(explanation)}</p><div class="source-links">${link(SOURCES.mission,'Missiebron')}${link('opdracht.html','Weekopdracht')}${link('index.html','Leskeuze')}</div>`;
    on('closeNotes',toggleNotes);
}
function toggleNotes(){const n=$('#notes');n.hidden=!n.hidden;$('#notesButton').setAttribute('aria-expanded',String(!n.hidden));if(!n.hidden)showNotes();}
async function fullscreen(){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}catch{alert('Gebruik F11 voor volledig scherm.');}}
$('#routeBrand').textContent='JavaScript / Les 05 · Moment '+moment;$('#otherMoment').href='les.html?moment='+(moment===1?2:1);$('#otherMoment').textContent='Lesmoment '+(moment===1?2:1);
jump.innerHTML=route.map((s,i)=>`<option value="${i}">${String(i+1).padStart(2,'0')} · ${esc(s.title)}</option>`).join('');
jump.onchange=()=>{show(Number(jump.value));stage.focus({preventScroll:true});};
on('prev',previousPresentation);
on('next',nextPresentation);
on('notesButton',toggleNotes);
on('fullButton',fullscreen);
on('presenterMode',()=>{
    presenterEnabled=!presenterEnabled;
    try{localStorage.setItem('les5-presenter-mode',presenterEnabled?'on':'off');}catch(_){}
    updatePresenterUI();
});
on('restartSteps',()=>{show(current);stage.focus({preventScroll:true});});
document.addEventListener('keydown',e=>{
    // Keep native keyboard controls in the zoom dialog, select menus and text inputs.
    if(window.LessonTools.isZoomed())return;
    if(e.key==='Escape'&&!$('#notes').hidden){toggleNotes();return;}
    if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input,textarea,select,[contenteditable]'))return;
    const forward=e.key==='ArrowRight'||e.key==='PageDown'||(e.key===' '&&!e.target.matches('button,a'));
    const backward=e.key==='ArrowLeft'||e.key==='PageUp';
    if(forward||backward){
        e.preventDefault();
        if(e.repeat)return; // Holding a remote button must not run through all steps.
        if(e.shiftKey){if(forward&&current<route.length-1)show(current+1);else if(backward&&current>0)show(current-1);}
        else if(forward)nextPresentation();else previousPresentation();
    }else if(e.key==='Home'){e.preventDefault();show(0);}
    else if(e.key==='End'){e.preventDefault();show(route.length-1);}
    else if(e.key.toLowerCase()==='f'){e.preventDefault();if(!e.repeat)fullscreen();}
});
show(0);
