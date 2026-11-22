'use strict';
const entries=[
{id:"vom-zaehnchen-zum-zahn",category:"familie",title:"Vom Zähnchen zum Zahn",kind:"Zahnentwicklung",summary:"Wie aus den ersten Milchzähnen nach und nach bleibende Zähne werden.",body:["Die ersten Milchzähne zeigen sich bei vielen Babys ungefähr im zweiten Lebenshalbjahr. Der Zeitpunkt ist von Kind zu Kind verschieden.","Insgesamt umfasst das Milchgebiss 20 Zähne. Sie sind wichtig fürs Kauen, Sprechen und als Platzhalter für die bleibenden Zähne.","Etwa ab dem Schulalter beginnt meist der Zahnwechsel. Häufig brechen die ersten bleibenden Backenzähne hinter den Milchzähnen durch – ohne dass vorher ein Milchzahn ausfällt.","Die Reihenfolge und das Tempo können variieren. Bei Fragen zur Zahnentwicklung schauen wir gemeinsam auf die individuelle Situation Ihres Kindes."]},
{id:"fluorid-kinder",category:"familie",title:"Fluoridtabletten oder Zahnpasta?",kind:"Fluorid im Kindesalter",summary:"Warum Fluorid schützt und weshalb die Anwendung abgestimmt werden sollte.",body:["Fluorid kann den Zahnschmelz widerstandsfähiger gegen Karies machen. Für kleine Kinder gibt es unterschiedliche Wege der Fluoridversorgung, darunter fluoridhaltige Kinderzahnpasta und in bestimmten Situationen Fluoridtabletten.","Welche Vorgehensweise geeignet ist, hängt unter anderem vom Alter des Kindes, der Zahnpflege und bereits verwendeten Fluoridprodukten ab. Die Empfehlungen für Babys und Kleinkinder berücksichtigen auch, ob schon Zähne vorhanden sind.","Wichtig: Fluoridtabletten und fluoridhaltige Zahnpasta nicht ohne fachliche Abstimmung parallel zur Fluoridversorgung einsetzen. So lässt sich eine unnötig hohe Gesamtzufuhr vermeiden.","Bitte sprechen Sie mit der Kinderarztpraxis oder mit uns darüber, welche Fluoridprophylaxe für Ihr Kind passt. Bringen Sie dafür gern die verwendete Zahnpasta und Angaben zu verordneten Tabletten mit."]},
{id:"kinder-putzen",category:"familie",title:"Zähneputzen bei Kindern",kind:"Gemeinsam üben",summary:"Vom ersten Zahn an eine liebevolle Putzroutine entwickeln.",body:["Sobald der erste Zahn durchbricht, beginnt die tägliche Zahnpflege. Eine kleine weiche Zahnbürste und eine altersgerecht ausgewählte Zahnpasta helfen dabei.","Kinder lernen durch Wiederholung: ein festes Morgen- und Abendritual, ein Lied oder gemeinsames Putzen können die Routine erleichtern.","Kleine Kinder brauchen beim Putzen Hilfe. Auch wenn sie selbst üben, sollten Erwachsene die Zähne gründlich nachputzen, bis die motorischen Fähigkeiten dafür ausreichen.","Welche Zahnpasta und welche Menge für das jeweilige Alter richtig sind, erklären wir gern persönlich."]},
{id:"erster-besuch",category:"familie",title:"Der erste Zahnarztbesuch",kind:"Früherkennung",summary:"So lernen Kinder die Praxis möglichst entspannt kennen.",body:["Der erste Besuch darf stattfinden, sobald die ersten Zähne da sind. Frühe, entspannte Termine helfen dabei, Vertrauen aufzubauen.","Bei der Früherkennung schauen wir auf Zähne und Mundentwicklung und sprechen mit den Eltern über Zahnpflege, Ernährung und Kariesvorbeugung.","Erklären Sie Ihrem Kind den Termin möglichst einfach und positiv. Vermeiden Sie Versprechen wie „Das tut bestimmt nicht weh“, die erst auf Schmerzen aufmerksam machen könnten.","Bringen Sie zum Termin gern das Gelbe Kinderuntersuchungsheft mit. Fragen sind ausdrücklich willkommen."]},

{id:'zahnseide',category:'tutorials',title:'Zahnseide richtig benutzen',kind:'Video mit Dr. Ruhland · geplant',summary:'Schritt für Schritt die Zahnzwischenräume reinigen.',body:['Zahnseide kann helfen, Beläge dort zu entfernen, wo die Zahnbürste nicht hinkommt.','Die Zahnseide vorsichtig zwischen die Zähne führen, am Zahn entlang anlegen und behutsam auf und ab bewegen. Nicht mit Druck ins Zahnfleisch schnappen lassen.','Welche Hilfsmittel für die eigenen Zahnzwischenräume geeignet sind, lässt sich bei der Prophylaxe individuell klären.']},
{id:'putzen',category:'tutorials',title:'Zähne richtig putzen',kind:'Video mit Dr. Ruhland · geplant',summary:'Eine einfache Routine für morgens und abends.',body:['Zähne zweimal täglich mit fluoridhaltiger Zahnpasta reinigen.','Alle Zahnflächen systematisch putzen und am Zahnfleischrand behutsam arbeiten. Die geeignete Technik hängt unter anderem von Alter und Zahnsituation ab.','Bei Kindern sollten Erwachsene altersgerecht unterstützen und nachputzen.']},
{id:'vergleich-zahnseidesticks',category:'tutorials',title:'Zahnseide vs. Zahnseidesticks',kind:'Video mit Dr. Ruhland · geplant',summary:'Was sind die Unterschiede und welche Variante eignet sich für wen?',body:['Zahnseide und Zahnseidesticks dienen beide dazu, die Zahnzwischenräume zu reinigen. Zahnseidesticks halten ein kurzes Stück Zahnseide in einem Griff und können die Handhabung erleichtern.','Bei beiden Varianten kommt es darauf an, die Zahnseide behutsam am Zahn entlangzuführen und das Zahnfleisch nicht zu verletzen.','Im geplanten Video zeigt Dr. Ruhland die Unterschiede und erklärt, worauf es bei der Anwendung ankommt.']},
{id:'vergleich-zahnzwischenraeume',category:'tutorials',title:'Zahnseide vs. Interdentalbürstchen',kind:'Video mit Dr. Ruhland · geplant',summary:'Was ist der Unterschied und wann ist welches Hilfsmittel sinnvoll?',body:['Zahnseide eignet sich besonders für enge Zahnzwischenräume, die eine Interdentalbürste nicht ohne Druck erreicht.','Interdentalbürstchen können in größeren Zwischenräumen die Reinigung erleichtern. Wichtig ist die passende Größe – niemals mit Gewalt einführen.','Welches Hilfsmittel für welche Stelle geeignet ist, zeigt Dr. Ruhland im geplanten Video. Die individuelle Auswahl lässt sich in der Praxis besprechen.']},
{id:'zwischenraum',category:'tutorials',title:'Interdentalbürsten anwenden',kind:'Video mit Dr. Ruhland · geplant',summary:'Reinigung der Zahnzwischenräume verständlich erklärt.',body:['Interdentalbürsten gibt es in verschiedenen Größen.','Die passende Größe sollte ohne Gewalt in den Zwischenraum passen. Bei Unsicherheit die Größe in der Praxis bestimmen lassen.']},
{id:'eigene-podcasts',category:'podcasts',title:'Schön, dass du da bist!',kind:'ZAHNGEFÜHL im Ohr · Folge 1',summary:'Unsere erste Folge ist da: Willkommen bei ZAHNGEFÜHL im Ohr – dem Podcast aus unserer Praxis.',body:['Schön, dass du da bist! Höre jetzt die erste Folge unseres Praxis-Podcasts.'],audio:'./audio/zahngefuehl-folge-1-neu-20261104.mp3'},
{id:"snacks",category:"wissen",title:"Zahngesunde Snacks",kind:"Ernährung",summary:"Was beim Naschen für die Zähne zählt.",body:["Nicht jeder Snack muss perfekt sein. Für die Zähne ist vor allem wichtig, wie häufig sie mit Zucker und Säuren in Kontakt kommen. Wer über den ganzen Tag verteilt immer wieder Süßes isst oder süße Getränke trinkt, gibt den Bakterien im Zahnbelag häufig neue Nahrung.", "Für zwischendurch bieten sich zum Beispiel Gemüsesticks, ungesüßter Naturjoghurt oder eine kleine Portion Käse an. Auch Obst gehört zu einer ausgewogenen Ernährung – am besten bewusst als Teil einer Mahlzeit statt ständig nebenbei.", "Wasser ist der ideale Durstlöscher. Auch ungesüßter Tee ist meist eine gute Wahl. Saft, Schorle, Limonade und gesüßte Tees sollten keine Dauerbegleiter sein.", "Nach sauren Getränken oder Speisen den Mund bei Bedarf mit Wasser ausspülen. Mit dem Zähneputzen nach einer starken Säurebelastung besser etwas warten, statt sofort kräftig zu schrubben.", "Unser Alltagstipp: Lieber bewusst genießen und dazwischen den Zähnen Pausen gönnen. Zahnpflege mit fluoridhaltiger Zahnpasta bleibt trotzdem unverzichtbar."]},
{id:"zahnseide-und-interdental",category:"wissen",title:"Zahnseide und Interdentalbürstchen – warum beides sinnvoll sein kann",kind:"Zahnpflege",summary:"Zwei Hilfsmittel, ein Ziel: saubere Zahnzwischenräume.",body:["Die Zahnbürste erreicht nicht alle Stellen zwischen den Zähnen. Deshalb ist die Reinigung der Zahnzwischenräume eine wichtige Ergänzung zur täglichen Zahnpflege.","Zahnseide eignet sich besonders für enge Zahnzwischenräume, in denen eine Interdentalbürste keinen Platz findet. Führen Sie die Zahnseide vorsichtig ein und reinigen Sie die Zahnflächen sanft.","Interdentalbürstchen können bei etwas größeren Zwischenräumen besonders hilfreich sein. Wichtig ist die passende Größe: Das Bürstchen sollte sich ohne Gewalt einführen lassen.","Je nach Gebiss kann es sinnvoll sein, beide Hilfsmittel zu verwenden – an unterschiedlichen Stellen. Nicht jeder Zwischenraum braucht beide Methoden. Entscheidend ist, welches Hilfsmittel dort gut und schonend reinigt.","Unser Tipp: Lassen Sie sich in der Praxis zeigen, welche Zwischenräume Sie mit Zahnseide und welche mit Interdentalbürstchen reinigen sollten. Die richtige Größe und Anwendung machen den Unterschied."]},
{id:"milchzaehne",category:"wissen",title:"Die ersten Milchzähne",kind:"Kinder & Familie",summary:"Gesunde Gewohnheiten beginnen mit dem ersten Zahn.",body:["Milchzähne sind Platzhalter für die bleibenden Zähne. Sie helfen beim Kauen und Sprechen und verdienen von Anfang an gute Pflege – auch wenn sie später ausfallen.", "Sobald der erste Zahn da ist, beginnt das regelmäßige Zähneputzen mit einer weichen Kinderzahnbürste und altersgerechter fluoridhaltiger Zahnpasta. Die genaue Fluoridmenge richtet sich nach Alter und Empfehlungen; lassen Sie sich dazu in der Praxis beraten.", "Kleine Kinder können ihre Zähne noch nicht gründlich allein reinigen. Eltern sollten beim Putzen helfen und über mehrere Jahre nachputzen.", "Zum Trinken ist Wasser besonders geeignet. Süße Getränke in Nuckelflaschen – vor allem zum dauerhaften Nuckeln oder Einschlafen – können die Zähne stark belasten.", "Der erste Zahnarztbesuch darf früh und ganz entspannt stattfinden. So lernen Kinder die Praxis kennen, bevor Beschwerden auftreten."]},
{id:"karies",category:"wissen",title:"Karies vorbeugen",kind:"Vorsorge",summary:"Kleine Routinen mit großer Wirkung.",body:["Karies entsteht, wenn Bakterien im Zahnbelag Zucker verwerten und dabei Säuren bilden. Diese Säuren können Mineralien aus dem Zahnschmelz lösen. Entscheidend ist nicht nur die Zuckermenge, sondern auch, wie oft die Zähne belastet werden.", "Putzen Sie Ihre Zähne morgens und abends gründlich mit fluoridhaltiger Zahnpasta. Fluorid unterstützt den Zahnschmelz dabei, widerstandsfähiger zu bleiben.", "Auch die Zahnzwischenräume brauchen Aufmerksamkeit: Je nach Situation eignen sich Zahnseide oder Interdentalbürsten. Welche Größe und Technik passt, zeigt Ihnen das Praxisteam.", "Wasser statt süßer Dauergetränke, bewusste Essenspausen und regelmäßige Kontrolltermine ergänzen die tägliche Pflege.", "Frühe Karies verursacht oft keine Schmerzen. Gerade deshalb sind Vorsorgeuntersuchungen wichtig."]},
{id:"putzroutine",category:"wissen",title:"Zähneputzen ohne Stress",kind:"Zahnpflege",summary:"Eine einfache Routine für morgens und abends.",body:["Zweimal täglich gründlich putzen ist wichtiger als besonders festes Schrubben. Eine weiche Zahnbürste und fluoridhaltige Zahnpasta sind für viele Menschen eine gute Grundlage.", "Gehen Sie systematisch vor: Reinigen Sie Außenflächen, Innenflächen und Kauflächen, damit keine Bereiche vergessen werden. Am Zahnfleischrand mit wenig Druck arbeiten.", "Eine elektrische Zahnbürste kann das Putzen erleichtern. Entscheidend bleibt, dass alle Zahnflächen erreicht werden. Wer unsicher ist, kann sich die Technik in der Prophylaxe zeigen lassen.", "Nach dem Putzen die Zahnpasta ausspucken; kräftiges Nachspülen mit viel Wasser kann die Fluoridwirkung verringern.", "Bei Zahnspangen, Implantaten, freiliegenden Zahnhälsen oder Zahnfleischproblemen kann eine angepasste Routine sinnvoll sein."]},
{id:"zwischenraeume",category:"wissen",title:"Zahnzwischenräume reinigen",kind:"Zahnpflege",summary:"Warum die Zahnbürste nicht überall hinkommt.",body:["Zwischen benachbarten Zähnen bleiben häufig Beläge zurück, obwohl die sichtbaren Zahnflächen sauber wirken. Eine passende Zwischenraumreinigung ergänzt das normale Putzen.", "Bei engen Zwischenräumen kann Zahnseide sinnvoll sein. Führen Sie sie vorsichtig ein, legen Sie sie seitlich an den Zahn und bewegen Sie sie sanft am Zahn entlang.", "Wo ausreichend Platz ist, können Interdentalbürsten besonders praktisch sein. Sie sollten ohne Gewalt passen und dürfen nicht mit Druck durch enge Stellen gepresst werden.", "Wenn das Zahnfleisch anfangs blutet, kann eine Entzündung dahinterstecken. Bleibt das Bluten bestehen oder treten Schmerzen auf, sollte das zahnärztlich abgeklärt werden.", "Welche Hilfsmittel für Sie geeignet sind, hängt von Ihren Zahnzwischenräumen ab. Lassen Sie sich die richtige Größe am besten in der Praxis zeigen."]},
{id:"zahnfleisch",category:"wissen",title:"Gesundes Zahnfleisch",kind:"Zahnfleisch",summary:"Worauf Sie im Alltag achten können.",body:["Gesundes Zahnfleisch liegt meist fest am Zahn an und blutet bei vorsichtiger Reinigung nicht regelmäßig. Rötungen, Schwellungen oder häufiges Zahnfleischbluten können Hinweise auf eine Entzündung sein.", "Häufig ist Zahnbelag am Zahnfleischrand beteiligt. Sorgfältiges, sanftes Putzen und die Reinigung der Zahnzwischenräume können helfen, Entzündungen vorzubeugen.", "Zahnfleischbluten sollte nicht einfach ignoriert werden. Wenn es wiederholt auftritt, empfiehlt sich eine Untersuchung – auch dann, wenn nichts wehtut.", "Rauchen und bestimmte Allgemeinerkrankungen können die Zahnfleischgesundheit beeinflussen. Das Praxisteam kann das persönliche Risiko einschätzen.", "Bei plötzlich starken Beschwerden, Schwellungen oder lockeren Zähnen bitte zeitnah zahnärztlichen Rat einholen."]},
{id:"empfindlich",category:"wissen",title:"Empfindliche Zähne",kind:"Beschwerden",summary:"Wenn Kaltes oder Süßes kurz zieht.",body:["Ein kurzer Schmerz bei kalten Getränken, Süßem oder beim Zähneputzen kann verschiedene Ursachen haben – zum Beispiel freiliegende Zahnhälse, abgenutzten Zahnschmelz oder Karies.", "Vermeiden Sie starkes Schrubben und verwenden Sie eine weiche Zahnbürste. Eine Zahnpasta für empfindliche Zähne kann in manchen Fällen helfen.", "Säurehaltige Getränke nicht ständig über den Tag verteilt trinken. Auch Zähneknirschen kann die Zähne belasten und sollte bei Bedarf angesprochen werden.", "Empfindlichkeit lässt sich nicht immer selbst sicher einordnen. Wenn Beschwerden neu auftreten, stärker werden oder länger anhalten, ist eine Untersuchung wichtig.", "Starke, pochende oder spontane Zahnschmerzen sollten möglichst zeitnah zahnärztlich abgeklärt werden."]},
{id:"angst",category:"wissen",title:"Mit weniger Angst zum Zahnarzt",kind:"Wohlfühlen",summary:"Was vor einem Termin helfen kann.",body:["Viele Menschen sind vor einem Zahnarztbesuch angespannt. Manchmal steckt eine frühere unangenehme Erfahrung dahinter, manchmal die Sorge vor Schmerzen oder dem Gefühl, die Kontrolle zu verlieren.", "Sagen Sie schon bei der Terminvereinbarung, wenn Sie Angst haben. So kann das Team mehr Zeit einplanen und auf Ihre Wünsche eingehen.", "Bitten Sie darum, dass jeder Schritt vorher erklärt wird. Ein vereinbartes Handzeichen kann helfen, wenn Sie eine Pause brauchen.", "Es ist in Ordnung, Fragen zu stellen und über Betäubungsmöglichkeiten zu sprechen. Welche Unterstützung sinnvoll ist, hängt von der geplanten Behandlung ab.", "Das Ziel ist nicht, Angst einfach auszuhalten, sondern gemeinsam einen gut machbaren Weg zu finden."]},
{id:"vorsorge",category:"wissen",title:"Warum Kontrolltermine wichtig sind",kind:"Vorsorge",summary:"Früh erkennen statt lange warten.",body:["Nicht jedes Zahnproblem macht sich sofort bemerkbar. Karies, Zahnfleischentzündungen und andere Veränderungen können anfangs unauffällig sein.", "Bei regelmäßigen Untersuchungen lassen sich Zähne, Zahnfleisch und Mundschleimhaut kontrollieren. Wie häufig Termine sinnvoll sind, hängt unter anderem vom Alter und dem individuellen Risiko ab.", "Auch wenn Sie gründlich putzen, können schwer erreichbare Stellen zusätzliche Aufmerksamkeit benötigen. Das Team kann Ihre Putztechnik und geeignete Hilfsmittel mit Ihnen besprechen.", "Wenn zwischen zwei Terminen Schmerzen, Schwellungen, Blutungen oder andere auffällige Veränderungen auftreten, warten Sie nicht einfach bis zur nächsten Routinekontrolle.", "Vorsorge bedeutet vor allem: gemeinsam herausfinden, was Ihre Zähne langfristig gesund hält."]}
];
const main=document.getElementById('main');const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const labels={tutorials:'Lisa zeigt’s',podcasts:'Zahnwissen zum Anhören',wissen:'Gut zu wissen',termine:'Meine Termine',familie:'Kinder & Familie'};
function item(e){return `<article class="item">${e.video&&e.preview?`<img class="zg-video-thumbnail" src="${escapeHTML(e.preview)}" alt="Vorschau: ${escapeHTML(e.title)}" loading="lazy">`: ''}<span class="eyebrow">${escapeHTML(e.kind)}</span><h3>${escapeHTML(e.title)}</h3><p>${escapeHTML(e.summary)}</p><button data-entry="${e.id}">${e.video?'Video ansehen':'Mehr erfahren'} →</button><button type="button" class="zg-heart" data-heart="${escapeHTML(e.id)}" aria-pressed="false" aria-label="Beitrag gefällt mir">♡ <span>0</span></button></article>`}
function show(route='start'){
 document.querySelectorAll('[data-route]').forEach(b=>b.classList.toggle('active',b.dataset.route===route));
 if(route==='start')main.innerHTML=`<header class="zg-home-hero"><h1>Gut zu wissen.</h1><p class="hand zg-home-script">Mit einem guten Gefühl zum Zahnarzt.</p><p class="lead">Dein kleiner Begleiter für gesunde Zähne. Verständlich, persönlich und für jedes Alter.</p></header><button class="feature" data-route="tutorials"><span class="symbol"><span aria-hidden="true">🦁</span></span><span><span class="eyebrow">LISA & LÖWI · BALD</span><strong>Löwis Zahnabenteuer</strong><span>Löwi entdeckt mit Lisa die Zahnarztpraxis →</span></span></button><h2 class="hand section-title">Was interessiert dich?</h2><div class="grid"><button class="tile" data-route="tutorials"><span class="symbol"><svg class="zg-play-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M10 8.5 16 12l-6 3.5z"/></svg></span>Lisa zeigt’s</button><button class="tile" data-route="podcasts"><span class="symbol"><svg class="zg-mic-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4m-4 0h8"/></svg></span>Podcasts</button><button class="tile" data-route="wissen"><span class="symbol">♧</span>Ernährung & Alltag</button><button class="tile" data-route="familie"><span class="symbol zg-family-tile-symbol" aria-hidden="true"><svg viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3.5 20 5l4.5-.2.8 4.1 3.2 3-1.8 4.1 1 4.4-4 2.1-2 4-4.5-.8-4.3 2-3-3.4-4.4-1.3.1-4.6-2.1-4 3-3.4.8-4.5 4.6-.4z"/><path d="M10 14c0-4 2.5-6 6-6s6 2 6 6v4c0 4-2.7 6.5-6 6.5S10 22 10 18z"/><path d="M12.5 15h.1m6.8 0h.1" stroke-width="2.5"/><path d="m14 18 2 1.5 2-1.5-2-1z"/><path d="M16 19.5v2m0 0c-1 1-2 1-3 0m3 0c1 1 2 1 3 0"/></svg></span>Kinder & Familie</button><button class="tile zg-treatment-home" data-route="behandlungen"><span class="symbol" aria-hidden="true">✦</span>Behandlungen verstehen</button><button class="tile" data-route="termine"><span class="symbol"><svg class="zg-calendar-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/><path d="M8 14h3v3H8z"/></svg></span>Meine Termine</button><button class="tile" data-route="pinnwand"><span class="symbol">✧</span>Pinnwand</button></div><section class="question"><h2 class="hand">Was beschäftigt dich gerade?</h2><p>Entdecke Antworten auf häufige Fragen rund um Zahnpflege und Zahngesundheit.</p><button class="primary" data-route="wissen">Wissen entdecken →</button></section><p class="footer">Informationsangebot der Zahnarztpraxis Dr. Lisa Ruhland · Kein Ersatz für eine persönliche Untersuchung.</p>`;
 else if(route==='behandlungen')showBehandlungen();
 else if(route==='termine')showTermine();
 else if(route==='pinnwand')showPinnwand();
   else if(route==='tutorials')main.innerHTML=`<header class="zg-page-header"><button class="back" data-route="start">← Zur Startseite</button><h1>Löwis Zahnabenteuer</h1><p class="lead">Löwi, Mama Lotti und Lisa erleben kleine Abenteuer rund um gesunde Zähne – mit viel Fantasie und ohne Eile!</p>
<div class="zg-loewi-search" role="search" style="max-width:720px;margin:1.2rem auto 1.4rem;position:relative"><label for="zg-loewi-search-input" style="display:block;font-weight:600;margin-bottom:.45rem">Abenteuer durchsuchen</label><div style="display:flex;align-items:center;gap:.6rem;border:1px solid #ddd7d4;border-radius:12px;background:#fff;padding:.75rem 1rem"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/></svg><input id="zg-loewi-search-input" type="search" placeholder="Folgen suchen …" autocomplete="off" style="border:0;outline:0;background:transparent;width:100%;font:inherit;color:inherit" aria-controls="zg-loewi-preview-list" /></div><p id="zg-loewi-search-status" role="status" aria-live="polite" style="font-size:.88rem;margin:.45rem 0 0;color:#666"></p></div></header>

<figure class="zg-section-illustration zg-tutorials-illustration"><img src="./lisa-und-loewi.jpg?v=102" alt="Lisa und Löwi entdecken gemeinsam die Zahnarztpraxis" loading="eager"></figure>
<section class="zg-lisa-ankuendigung" style="max-width:720px;margin:1.5rem auto 6rem;padding:clamp(1.1rem,4vw,1.7rem);border-radius:20px;background:#fff8f2;line-height:1.65" aria-label="Löwis Zahnabenteuer – bald verfügbar">
<h2>Roooaar! 🦁 Ich bin Löwi!</h2>
<p>Ich bin neugierig, manchmal etwas ängstlich und habe jede Menge Fragen. Kann ein Zahnarztstuhl in meiner Fantasie zum Raumschiff werden? Und wem gehören diese Riesenzähne?</p>
<p>Zum Glück ist Lisa da! Sie zeigt mir alles ganz in Ruhe. Bald kannst du mit uns die Zahnarztpraxis entdecken – mit viel Spaß und ohne Eile.</p>
<h2 style="margin:2rem 0 1rem">Meine ersten Abenteuer</h2>
<div class="zg-loewi-preview-list" id="zg-loewi-preview-list" style="display:grid;gap:1rem;margin:1rem 0 1.5rem">
<article style="background:#fff8f4;border:1px solid #f2cbc5;border-left:5px solid #e57c7a;border-radius:16px;padding:1.15rem 1.3rem"><div style="display:flex;justify-content:space-between;align-items:center;gap:1rem"><span style="font-size:.82rem;font-weight:700;color:#b96b65">LÖWIS ZAHNABENTEUER · FOLGE 1</span></div><h3 style="margin:.35rem 0 .5rem">Löwi geht zum Zahnarzt</h3><p style="margin:.4rem 0 1rem">Mama Lotti erinnert Löwi an seinen nächsten Vorsorgetermin bei Lisa. Gemeinsam bereiten sie sich spielerisch auf den Besuch vor. In der Zahnarztpraxis entdeckt Löwi viele spannende Dinge. Und plötzlich wird der Zahnarztstuhl in seiner Fantasie zu einem Raumschiff! 🚀 Begleite Löwi auf seiner Reise zu den Zahnplaneten und erlebe sein erstes großes Zahnabenteuer.</p><section aria-label="Erste Einblicke in Löwis Zahnabenteuer" style="margin:1.15rem 0 1rem;padding:1rem;background:#fff;border:1px solid #f1e3df;border-radius:14px"><h4 style="margin:0 0 .4rem;font-size:1.05rem">🦁 Ein kleiner Vorgeschmack auf Löwis Zahnabenteuer!</h4><p style="margin:.2rem 0 .85rem">Löwi kann es kaum erwarten, euch von seinen Erlebnissen zu erzählen! Gemeinsam mit Mama Lotti besucht er Lisa in der Zahnarztpraxis. Dort gibt es viel zu entdecken – und vielleicht wird der Zahnarztstuhl in Löwis Fantasie sogar zum Raumschiff! 🚀✨</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:.8rem"><figure style="margin:0"><img src="./loewi-vorschau-lisa-und-loewi.jpg" alt="Lisa und Löwi – ein erster Einblick in ihre Abenteuerwelt" loading="lazy" style="width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;border-radius:12px;display:block"><figcaption style="font-size:.85rem;color:#775f58;margin-top:.35rem">Lisa und Löwi kennenlernen</figcaption></figure><figure style="margin:0"><img src="./loewi-vorschau-behandlungsstuhl.jpg" alt="Lisa zeigt Löwi den Behandlungsstuhl" loading="lazy" style="width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;border-radius:12px;display:block"><figcaption style="font-size:.85rem;color:#775f58;margin-top:.35rem">Löwi entdeckt den Behandlungsstuhl</figcaption></figure></div><p style="margin:.85rem 0 0;font-size:.86rem;color:#775f58">Erste Einblicke – die Animation zur Folge ist noch in Vorbereitung.</p></section><span style="color:#a35e59;font-weight:700">Kommt bald</span></article>
<article style="background:#f2f7ef;border:1px solid #d8ebd0;border-left:5px solid #a8d99b;border-radius:16px;padding:1.15rem 1.3rem"><div style="display:flex;justify-content:space-between;align-items:center;gap:1rem"><span style="font-size:.82rem;font-weight:700;color:#658d60">LÖWIS ZAHNABENTEUER · FOLGE 2</span></div><h3 style="margin:.35rem 0 .5rem">Das Gebiss-Monster!</h3><p style="margin:.4rem 0 1rem">Hilfe! Wem gehören denn diese riesigen Zähne? Lisa verrät Löwi das Geheimnis.</p><span style="color:#658d60;font-weight:700">Kommt bald</span></article>
<article style="background:#f0f6fc;border:1px solid #d4e4f4;border-left:5px solid #a5c9ed;border-radius:16px;padding:1.15rem 1.3rem"><div style="display:flex;justify-content:space-between;align-items:center;gap:1rem"><span style="font-size:.82rem;font-weight:700;color:#628db8">LÖWIS ZAHNABENTEUER · FOLGE 3</span></div><h3 style="margin:.35rem 0 .5rem">Der Zauberspiegel</h3><p style="margin:.4rem 0 1rem">Kann Lisa mit diesem kleinen Spiegel etwa zaubern? Löwi geht der Sache auf den Grund.</p><span style="color:#628db8;font-weight:700">Kommt bald</span></article>
</div>
<section class="zg-loewi-eltern" aria-labelledby="zg-loewi-eltern-title" style="margin:1.7rem 0 1rem;padding:1.2rem;background:#f2f7ef;border:1px solid #d8ebd0;border-radius:18px">
<span style="font-size:.78rem;letter-spacing:.06em;font-weight:700;color:#658d60">FÜR ELTERN</span>
<h2 id="zg-loewi-eltern-title" style="margin:.35rem 0 .5rem">Gemeinsam gut vorbereitet zum Zahnarzt</h2>
<p style="margin:.4rem 0 1rem">Ein Zahnarzttermin ist für Kinder manchmal aufregend – besonders, wenn vieles noch neu ist. Mit ein bisschen Vorbereitung und viel Gelassenheit können Sie Ihrem Kind helfen, neugierig und zuversichtlich in den Termin zu gehen. Hier finden Sie vier alltagstaugliche Ideen – passend zu Löwis erstem Abenteuer mit Mama Lotti.</p>
<details style="padding:.75rem 0;border-top:1px solid #d8ebd0"><summary style="cursor:pointer;font-weight:700">Mit guten Worten Neugier wecken</summary><p>Erzählen Sie einfach und freundlich, was Ihr Kind erwartet: „Lisa schaut sich deine Zähne an und zählt, wie viele schon da sind.“ Verzichten Sie möglichst auf Sätze wie „Du brauchst keine Angst zu haben“ oder „Das tut nicht weh“. So lenken Sie den Blick auf das Kennenlernen statt auf mögliche Sorgen. Wenn Ihr Kind nachfragt, antworten Sie ehrlich und altersgerecht.</p></details>
<details style="padding:.75rem 0;border-top:1px solid #d8ebd0"><summary style="cursor:pointer;font-weight:700">Zu Hause Zahnarzt spielen</summary><p>Das Lieblingskuscheltier darf zuerst auf den „Zahnarztstuhl“! Zählen Sie gemeinsam seine Zähne, schauen Sie ein Bilderbuch an oder lassen Sie Ihr Kind selbst einmal Zahnärztin oder Zahnarzt spielen. Vertraute Spiele machen unbekannte Situationen greifbarer – ganz ohne Übungsdruck.</p></details>
<details style="padding:.75rem 0;border-top:1px solid #d8ebd0"><summary style="cursor:pointer;font-weight:700">Gefühle ernst nehmen – ohne Druck</summary><p>Manche Kinder laufen neugierig los, andere brauchen etwas mehr Zeit. Beides ist in Ordnung. Hören Sie zu, wenn Ihr Kind Fragen oder Sorgen hat, und machen Sie daraus keine Mutprobe. Drohungen und große Geschenke als Bestechung sind nicht nötig. Hilfreicher ist: „Wir schauen uns alles gemeinsam an, und du darfst Fragen stellen.“</p></details>
<details style="padding:.75rem 0;border-top:1px solid #d8ebd0"><summary style="cursor:pointer;font-weight:700">Früh und regelmäßig vertraut werden</summary><p>Schon ab dem ersten Zahn sind zahnärztliche Früherkennungsbesuche sinnvoll. So lernt Ihr Kind die Praxis, die Menschen und die Umgebung nach und nach kennen – am besten nicht erst, wenn Beschwerden auftreten. Fragen Sie bei Unsicherheiten gern nach dem passenden Zeitpunkt für den nächsten Termin.</p></details>
<p style="font-size:.9rem;color:#658d60;margin:.9rem 0 0"><strong>Unser Gedanke:</strong> Ihr Kind muss beim ersten Besuch nichts „leisten“. Es darf neugierig sein, Fragen stellen und sein eigenes Tempo haben.</p>
<p style="font-size:.8rem;color:#658d60;margin:.6rem 0 0">Wie Lisa die Kinder in ihrer Praxis genau begleitet, ergänzen wir nach ihrer Rückmeldung.</p>
</section>
<p style="text-align:center;margin:1.6rem 0 .3rem"><strong>Pssst … Löwi übt schon fleißig für sein erstes Abenteuer. Bald geht’s los!</strong></p>
</section>`;
 else if(labels[route])main.innerHTML=`<header class="zg-page-header ${route==='familie'?'zg-family-heading':route==='podcasts'?'zg-podcast-heading':''}"><button class="back" data-route="start">← Zur Startseite</button><h1>${labels[route]}</h1><p class="lead">${route==='tutorials'?'Persönliche Video-Tutorials mit Dr. Ruhland – Schritt für Schritt erklärt.':route==='podcasts'?'Hier warten nach und nach kleine Wissensimpulse und Zahngespräche auf euch – verständlich, persönlich und direkt aus unserer Praxis.':route==='familie'?'Liebevoll erklärt: Zahnentwicklung, Fluorid, Putzen und der erste Praxisbesuch. Inhalte zur fachlichen Freigabe durch Frau Dr. Ruhland.':'Zahnwissen für jeden Tag.'}</p><div class="zg-search-top zg-search-pill"><label class="zg-visually-hidden" for="search">Themen durchsuchen</label><svg class="zg-search-glass" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.7"/><path d="m16 16 5 5"/></svg><input class="search" id="search" type="search" placeholder="Themen durchsuchen..."><button class="zg-search-clear" type="button" aria-label="Suche löschen" title="Suche löschen" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg></button></div></header>${route==='familie'?'<figure class="zg-family-hero"><img src="./lisa-zahnbuerste-zahnmodell.png?v=57" alt="Lisa mit Zahnbürste und Zahnmodell" loading="eager"></figure>':route==='tutorials'?'<figure class="zg-section-illustration zg-tutorials-illustration"><img src="./lisa-zeigt-vorschau.png?v=60" alt="Lisa zeigt eine neue Zahnseide-Vorschau" loading="eager"></figure>':route==='podcasts'?'<figure class="zg-section-illustration"><img src="./lisa-podcast.png?v=57" alt="Lisa mit Kopfhörern am Podcast-Mikrofon" loading="eager"></figure>':route==='wissen'?'<figure class="zg-section-illustration"><img src="./lisa-apfel-wasser.png?v=57" alt="Lisa mit Apfel und Wasserglas" loading="eager"></figure>':''}${route==='tutorials'?`${renderPlannedVideos()}`:route==='podcasts'?`${renderPodcastSeries()}`:''}<div id="results" class="zg-results ${route==='familie'?'zg-family-results':''}">${entries.filter(e=>e.category===route&&e.id!=='eigene-podcasts'&&(route!=='tutorials'||e.id!==nextPlannedVideo()?.id)).map(item).join('')}</div>`;
 else show('start');main.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});
}
// Release: 21.11.2026, 00:00 Uhr Europe/Berlin (20.11.2026, 23:00 UTC).
// Hinweis: Die Freischaltung erfolgt im Browser, nicht serverseitig.
const ZG_WURZELKANAL_RELEASE_UTC = Date.parse('2026-11-20T23:00:00Z');
const ZG_WURZELKANAL_VIDEO = './wurzelkanalbehandlung-animation.mp4';
let zgTreatmentReleaseTimer = null;
function showBehandlungen(){
 const released = Date.now() >= ZG_WURZELKANAL_RELEASE_UTC;
 main.innerHTML=`<header class="zg-page-header"><button class="back" data-route="start">← Zur Startseite</button><span class="eyebrow">ZAHNGEFÜHL · ${released?'ERKLÄRVIDEOS':'VORSCHAU'}</span><h1>Behandlungen verstehen</h1><p class="lead">${released?'Was passiert bei einer Behandlung? Unsere Animationen erklären wichtige Schritte verständlich und in Ruhe.':'Was passiert bei einer Behandlung? Bald erklären wir wichtige Schritte mit kurzen, anschaulichen Animationen – verständlich und in Ruhe.'}</p></header>
 <section class="zg-treatment-grid" aria-label="Erklärvideos und geplante Animationen">
 <article class="zg-treatment-card"><img src="./behandlung-parodontitis.svg" alt="Schematische Darstellung eines Zahns mit Zahnfleisch" loading="lazy" width="600" height="400"><div class="zg-treatment-card-body"><span class="zg-treatment-status">Kurzanimation · Demnächst</span><h2>Parodontitis</h2><p>Was passiert mit meinem Zahnfleisch – und wie kann eine Behandlung helfen?</p></div></article>
 <style>.zg-wurzel-card .zg-wurzel-heart{display:inline-flex;align-items:center;justify-content:flex-start;gap:9px;margin:12px 0 0;padding:3px 2px;border:0;border-radius:0;background:transparent;color:#597953;font-family:inherit;font-size:13px;font-weight:600;cursor:pointer;box-shadow:none;min-height:36px}.zg-wurzel-card .zg-wurzel-heart svg{width:29px;height:29px;flex:0 0 29px;fill:none}.zg-wurzel-card .zg-wurzel-heart[aria-pressed="true"]{color:#da7373;background:transparent}.zg-wurzel-card .zg-wurzel-heart[aria-pressed="true"] svg{fill:currentColor}.zg-wurzel-card .zg-wurzel-heart span{font-size:13px;font-weight:600;min-width:12px}.zg-wurzel-card .zg-wurzel-heart:focus-visible{outline:2px solid #597953;outline-offset:3px}.zg-wurzel-card .zg-wurzel-heart:disabled{opacity:.6}</style><article class="zg-treatment-card zg-wurzel-card">${released?`<button type="button" class="zg-wurzel-open" data-wurzel-video-open aria-label="Animation zur Wurzelkanalbehandlung ansehen" style="position:relative;display:block;width:100%;padding:0;border:0;cursor:pointer;background:#FAF2E6;overflow:hidden"><video data-wurzel-shared-video muted autoplay loop playsinline preload="metadata" poster="./wurzelkanal-vorschau.jpg" aria-hidden="true" tabindex="-1" style="display:block;width:100%;height:260px;object-fit:cover;object-position:center center;background:#FAF2E6;pointer-events:none"><source src="${ZG_WURZELKANAL_VIDEO}" type="video/mp4"></video><span class="zg-wurzel-pip-indicator" aria-hidden="true" style="display:none;position:absolute;inset:0;align-items:center;justify-content:center;pointer-events:none;background:rgba(20,35,28,.22)"><svg width="56" height="56" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter:drop-shadow(0 2px 7px #0007)"><rect x="7" y="11" width="50" height="42" rx="7" stroke="white" stroke-width="3.5"/><rect x="31" y="29" width="20" height="17" rx="3" fill="white"/><rect x="34" y="32" width="14" height="11" rx="1" fill="#385e36"/></svg></span></button>`:`<img src="./behandlung-wurzelkanal.svg" alt="Schematische Darstellung eines Zahns mit Wurzelkanälen" loading="lazy" width="600" height="400">`}<div class="zg-treatment-card-body">${released?'':'<span class="zg-treatment-status">Kurzanimation · Demnächst</span>'}<h2>Wurzelkanalbehandlung</h2><p>Warum kann eine Wurzelkanalbehandlung nötig sein und wie läuft sie ab?</p>${released?`<button type="button" data-wurzel-video-open style="margin-top:.8rem;padding:.75rem 1rem;border:1px solid #d8ebd0;border-radius:12px;background:#f2f7ef;color:#385e36;font:inherit;font-weight:700;cursor:pointer">▶ Animation ansehen</button>`:`<div class="zg-wurzel-release-hinweis" role="status" style="margin-top:1rem;padding:1rem 1.1rem;border-radius:14px;background:#f2f7ef;border:1px solid #d8ebd0;color:#383e42"><strong style="display:block;margin-bottom:.35rem;color:#597953">Morgen ist es so weit! 🦷</strong><p style="margin:0;line-height:1.6">Unsere erste Schaubildanimation geht am Samstag, 21. November, um 00:00 Uhr online. Erfahre anschaulich, wie eine Wurzelkanalbehandlung abläuft.</p></div>`}<button type="button" class="zg-audio-favorite zg-wurzel-heart" data-heart="wurzelkanalbehandlung-animation" aria-pressed="false" aria-label="Animation gefällt mir"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M20.8 4.6c-2-2-5.2-2-7.2 0L12 6.2l-1.6-1.6c-2-2-5.2-2-7.2 0s-2 5.2 0 7.2L12 21l8.8-9.2c2-2 2-5.2 0-7.2z"/></svg><span>0</span></button></div></article>
 </section><p class="zg-treatment-note">${released?'Die Animation erklärt die Behandlung allgemein. Sie ergänzt das persönliche Gespräch in unserer Praxis und ersetzt keine individuelle Beratung.':'Diese Themen sind in Vorbereitung. Die späteren Videos ergänzen das persönliche Gespräch in unserer Praxis und ersetzen keine individuelle Beratung.'}</p>`;
 main.focus({preventScroll:true});window.scrollTo(0,0);
 // Falls die Seite über Mitternacht geöffnet bleibt, ohne Neuladen aktualisieren.
 if(zgTreatmentReleaseTimer)clearTimeout(zgTreatmentReleaseTimer);
 if(!released){
   const remaining=ZG_WURZELKANAL_RELEASE_UTC-Date.now();
   zgTreatmentReleaseTimer=setTimeout(()=>{
     if(document.querySelector('.bottom .active')?.dataset.route==='behandlungen')showBehandlungen();
   },Math.max(1000,Math.min(remaining+1000,2147483647)));
 }
}

// Kompakter Vorschaubereich; Video in einem grossen, responsiven Dialog abspielen.
document.addEventListener('click',function(event){
 const trigger=event.target.closest('[data-wurzel-video-open]');
 if(!trigger||Date.now()<ZG_WURZELKANAL_RELEASE_UTC)return;
 let dialog=document.getElementById('zg-wurzel-video-dialog');
 if(!dialog){
  dialog=document.createElement('dialog');dialog.id='zg-wurzel-video-dialog';
  dialog.setAttribute('aria-label','Wurzelkanalbehandlung – Animation');
  dialog.style.cssText='position:fixed;inset:0;box-sizing:border-box;width:min(94vw,43dvh,480px);max-width:94vw;max-height:94dvh;margin:auto;padding:0;border:0;border-radius:14px;background:#fff;color:#383e42;box-shadow:0 15px 65px #0006;overflow:hidden;scrollbar-width:none';
  dialog.innerHTML=`<div class="zg-wurzel-video-stage" style="position:relative;width:100%;background:#FAF2E6;border-radius:14px 14px 0 0;overflow:hidden"><div data-wurzel-video-slot></div><div data-wurzel-subtitle-text aria-live="off" hidden style="position:absolute;bottom:clamp(90px,18%,132px);left:50%;right:auto;transform:translateX(-50%);width:max-content;z-index:2;margin:0;padding:.25em .5em;border-radius:8px;background:rgba(15,19,22,.82);color:#fff;font-size:clamp(11px,2.3vw,15px);font-weight:500;line-height:1.28;white-space:pre-line;text-align:center;text-shadow:0 1px 2px #0007;pointer-events:none;max-width:min(88%,390px);box-sizing:border-box"></div></div>
    <div class="zg-wurzel-subtitle-tools" style="margin:0 auto;padding:9px 12px 10px;max-width:420px;text-align:center"><button type="button" data-wurzel-subtitles aria-pressed="false" disabled style="font:inherit;font-size:.88rem;padding:.4rem .75rem;border:1px solid #d8ebd0;border-radius:10px;background:#f2f7ef;color:#385e36;cursor:pointer">CC · Untertitel einschalten</button><p data-wurzel-subtitle-note style="font-size:.78rem;color:#666;margin:.3rem 0 0">Untertitel bei Bedarf einschalten.</p></div>`;
  document.body.appendChild(dialog);
  // Untertitel unter der Abspielleiste: aktivierbar, sobald eine echte synchronisierte VTT vorliegt.
  const captionButton=dialog.querySelector('[data-wurzel-subtitles]');
  const captionPanel=dialog.querySelector('[data-wurzel-subtitle-text]');
  const captionNote=dialog.querySelector('[data-wurzel-subtitle-note]');
  const captionVideo=document.querySelector('[data-wurzel-shared-video]');
  const captionCues=[{"start":1.44,"end":6.35,"text":"Im Inneren jedes Zahns befindet sich\ndie sogenannte Pulpa."},{"start":6.4,"end":10.57,"text":"Sie besteht aus Bindegewebe, Blutgefäßen\nund Nervenfasern."},{"start":11.83,"end":17.58,"text":"Dringen Bakterien tief in den Zahn ein,\nbeispielsweise durch eine tiefe Karies,"},{"start":17.61,"end":20.44,"text":"kann sich dieses empfindliche\nGewebe entzünden."},{"start":24.47,"end":29.6,"text":"Eine Entzündung des Zahninneren\nkann starke Schmerzen verursachen,"},{"start":29.63,"end":31.65,"text":"manchmal aber auch unbemerkt bleiben."},{"start":32.67,"end":35.72,"text":"Ohne Behandlung kann das Gewebe absterben"},{"start":35.74,"end":41.69,"text":"und sich die Infektion bis zur Wurzelspitze\nund in den umgebenden Knochen ausbreiten."},{"start":45.03,"end":50.3,"text":"Mit einer Wurzelkanalbehandlung versuchen wir,\nIhren natürlichen Zahn zu erhalten."},{"start":51.09,"end":54.73,"text":"Die Behandlung erfolgt meist\nunter örtlicher Betäubung."},{"start":54.74,"end":59.84,"text":"Karies wird entfernt und ein kleiner Zugang\nzum Inneren des Zahnes geschaffen."},{"start":63.06,"end":68.83,"text":"Mit besonders feinen Instrumenten entfernen wir\nentzündetes oder abgestorbenes Gewebe."},{"start":69.74,"end":73.3,"text":"Anschließend werden die Wurzelkanäle\nsorgfältig gereinigt, erweitert"},{"start":73.3,"end":76.96,"text":"und mit speziellen Lösungen desinfiziert."},{"start":77.83,"end":81.28,"text":"Röntgenaufnahmen helfen bei der Bestimmung\nder Kanallänge"},{"start":81.7,"end":83.16,"text":"und der Behandlungskontrolle."},{"start":86.06,"end":92.48,"text":"Nach der Reinigung werden die Wurzelkanäle\nmöglichst dicht mit einem speziellen Material gefüllt."},{"start":93.15,"end":97.51,"text":"Bei stärkeren Entzündungen können zuvor\nmedikamentöse Einlagen"},{"start":97.91,"end":100.9,"text":"und weitere Behandlungstermine\nerforderlich sein."},{"start":103.73,"end":107.2,"text":"Zum Abschluss wird der Zahn\ndicht verschlossen."},{"start":107.21,"end":110.63,"text":"Je nach Zustand kann eine zusätzliche\nStabilisierung,"},{"start":111.13,"end":113.85,"text":"beispielsweise durch eine Krone,\nsinnvoll sein."},{"start":114.77,"end":118.3,"text":"In bestimmten Fällen wird auch\nein Wurzelstift eingesetzt."},{"start":118.97,"end":123.85,"text":"Ziel ist es, Ihren natürlichen Zahn\nmöglichst langfristig zu erhalten."},{"start":127.25,"end":133.13,"text":"Diese Animation dient Ihrer Information\nund ergänzt das persönliche Aufklärungsgespräch."},{"start":133.77,"end":137.23,"text":"Sie ersetzt keine individuelle\nzahnärztliche Beratung."}];let captionsOn=false;
  function updateWurzelCaptions(){
    if(!captionsOn)return;
    const t=captionVideo.currentTime;
    const active=captionCues.filter(c=>t>=c.start&&t<c.end);
    captionPanel.textContent=active.map(c=>c.text).join('\n');
  }
  captionPanel.style.display='none';
  captionVideo.addEventListener('timeupdate',updateWurzelCaptions);
  captionVideo.addEventListener('seeked',updateWurzelCaptions);
  captionButton.addEventListener('click',()=>{
    if(captionButton.disabled)return;
    captionsOn=!captionsOn;
    captionButton.setAttribute('aria-pressed',String(captionsOn));
    captionButton.textContent=captionsOn?'CC · Untertitel ausschalten':'CC · Untertitel einschalten';
    captionPanel.hidden=!captionsOn;captionPanel.style.display=captionsOn?'block':'none';captionNote.hidden=captionsOn;
    updateWurzelCaptions();
  });
  // Untertitel sind direkt eingebettet und funktionieren auch offline und bei Cache-Problemen.
  captionButton.disabled=false;
  captionNote.textContent='Untertitel bei Bedarf einschalten.';
  dialog.addEventListener('close',()=>{
   const v=dialog.querySelector('[data-wurzel-shared-video]');
   const previewHost=document.querySelector('.zg-wurzel-card .zg-wurzel-open');
   if(v){
     // Beim Schliessen anhalten; currentTime bleibt fuer das naechste Oeffnen erhalten.
     v.pause();
     v.controls=false;v.muted=true;v.loop=true;
     v.setAttribute('aria-hidden','true');v.setAttribute('tabindex','-1');
     v.style.cssText='display:block;width:100%;height:260px;object-fit:cover;object-position:center center;background:#FAF2E6;pointer-events:none';
     if(previewHost)previewHost.insertBefore(v,previewHost.firstChild);
     else v.pause();
     // Keine automatische Fortsetzung in der Kachel nach dem Schliessen.
   }
   dialog.dataset.wasClosed='true'; // Nach dem ersten Schliessen nur manuell fortsetzen.
   document.body.style.overflow=dialog.dataset.previousBodyOverflow||'';
   document.querySelectorAll('.zg-wurzel-pip-indicator').forEach(el=>el.style.display='none');
  });
  dialog.addEventListener('click',e=>{if(e.target===dialog||e.target.closest('[data-wurzel-close]'))dialog.close();});
 }
 if(!dialog.open){
   const player=document.querySelector('[data-wurzel-shared-video]');
   const slot=dialog.querySelector('[data-wurzel-video-slot]');
   if(!player||!slot)return;
   // Dasselbe Videoelement wird umgehängt: kein Seeking, keine zweite Timeline.
   player.pause();
   slot.appendChild(player);
   player.controls=true;player.muted=false;player.loop=false;
   player.removeAttribute('aria-hidden');player.removeAttribute('tabindex');
   player.style.cssText='display:block;width:100%;height:auto;max-height:min(82dvh,calc(94dvh - 76px));object-fit:contain;margin:0;background:#FAF2E6;pointer-events:auto';
   dialog.dataset.previousBodyOverflow=document.body.style.overflow;
   document.body.style.overflow='hidden';
   dialog.showModal();
   document.querySelectorAll('.zg-wurzel-pip-indicator').forEach(el=>el.style.display='flex');
   // Beim ersten Oeffnen wie bisher starten; nach dem Schliessen pausiert anzeigen.
   // Die native Play-Taste setzt die Wiedergabe an derselben Stelle fort.
   if(dialog.dataset.wasClosed!=='true'){
     const p=player.play();if(p&&p.catch)p.catch(()=>{});
   }
 }

});

function detail(id){const videoEntry=entries.find(entry=>entry.id===id&&entry.video);if(videoEntry){showVideoDetail(videoEntry);return;}if(id==='eigene-podcasts'){main.innerHTML='<header class="zg-page-header"><button class="back" data-route="podcasts">← ZAHNGEFÜHL im Ohr</button></header>'+renderFirstEpisode();main.focus({preventScroll:true});window.scrollTo(0,0);return;}const e=entries.find(x=>x.id===id);if(!e)return;main.innerHTML=`<header class="zg-page-header zg-detail-header"><button class="back" data-route="${e.category}">← ${labels[e.category]}</button><span class="eyebrow zg-category">${escapeHTML(e.kind)}</span><h1>${escapeHTML(e.title)}</h1><p class="lead">${escapeHTML(e.summary)}</p></header>${e.audio?`<section class="zg-audio-panel" aria-label="Podcast abspielen"><span class="eyebrow">JETZT ANHÖREN · 1:59 MIN.</span><audio controls preload="metadata" src="${escapeHTML(e.audio)}">Dein Browser unterstützt die Audiowiedergabe nicht.</audio><p class="zg-audio-caption">KI-generierter Podcast · Redaktionelle und fachliche Prüfung durch Dr. Lisa Ruhland ausstehend.</p></section>`:''}<section class="zg-article-body">${e.body.map(p=>`<p>${escapeHTML(p)}</p>`).join('')}</section><div class="notice">${e.category==='tutorials'?'Das persönliche Video mit Frau Dr. Ruhland wird später ergänzt.':e.category==='podcasts'?(e.audio?'Diese Audiofolge ist ein Entwurf und noch nicht zur Veröffentlichung für Patienten freigegeben.':'Unsere eigenen Podcast-Aufnahmen sind in Vorbereitung.'):'Allgemeine Information – keine individuelle Behandlungsempfehlung.'}</div><button class="primary" data-route="${e.category}">Weitere Themen ansehen</button>`;main.focus({preventScroll:true});window.scrollTo(0,0)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-entry],[data-route]');if(!b)return;if(b.dataset.entry)detail(b.dataset.entry);else show(b.dataset.route)});
document.addEventListener('click',e=>{const clear=e.target.closest('.zg-search-clear');if(!clear)return;const field=main.querySelector('#search');if(field){field.value='';field.dispatchEvent(new Event('input',{bubbles:true}));field.focus()}});
document.addEventListener('input',e=>{if(e.target.id!=='zg-loewi-search-input')return;const q=e.target.value.trim().toLocaleLowerCase('de');const cards=document.querySelectorAll('#zg-loewi-preview-list > article');let count=0;cards.forEach(card=>{const match=card.textContent.toLocaleLowerCase('de').includes(q);card.hidden=!match;card.style.display=match?'':'none';if(match)count++;});const status=document.getElementById('zg-loewi-search-status');if(status)status.textContent=q?(count?`${count} ${count===1?'Folge gefunden':'Folgen gefunden'}.`:'Keine passenden Folgen gefunden.'):'';});
document.addEventListener('input',e=>{if(e.target.id!=='search')return;const route=main.querySelector('.zg-page-header h1')?.textContent===labels.familie?'familie':document.querySelector('.bottom .active')?.dataset.route;const q=e.target.value.trim().toLocaleLowerCase('de');const clear=main.querySelector('.zg-search-clear');if(clear)clear.hidden=!e.target.value;const found=entries.filter(x=>x.category===route&&[x.title,x.summary,x.kind,...x.body].join(' ').toLocaleLowerCase('de').includes(q));document.getElementById('results').innerHTML=found.length?found.map(item).join(''):'<p class="empty">Keine passenden Themen gefunden.</p>'});
show('start');if('serviceWorker'in navigator&&location.protocol!=='file:')window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));

// Terminverwaltung: kein Server, keine Übertragung, nur lokal auf diesem Gerät.
const TERM_KEY='zahngefuehl-termin-v1';
function readTermin(){try{return JSON.parse(localStorage.getItem(TERM_KEY)||'null')}catch{return null}}
function showTermine(){
 const saved=readTermin();
 main.innerHTML=`<header class="zg-page-header"><button class="back" data-route="start">← Zur Startseite</button><span class="eyebrow zg-category">MEINE ZAHNGESUNDHEIT</span><h1>Meine Termine</h1><p class="lead">Deinen nächsten Praxisbesuch im Blick behalten – mit einer Erinnerung in deinem eigenen Kalender.</p></header>
 <section class="zg-termin-card"><h2 class="hand">Termin eintragen</h2><p>Trage deinen bereits vereinbarten Termin ein. Hier kannst du <strong>keinen neuen Praxistermin buchen</strong>.</p>
 <form id="zg-termin-form">
 <label for="zg-date">Datum</label><input id="zg-date" type="date" required value="${saved?.date||''}">
 <label for="zg-time">Uhrzeit</label><input id="zg-time" type="time" required value="${saved?.time||''}">
 <label for="zg-remind">Kalendererinnerung</label><select id="zg-remind"><option value="1440">1 Tag vorher</option><option value="120">2 Stunden vorher</option><option value="60">1 Stunde vorher</option><option value="0">Zum Terminbeginn</option></select>
 <button class="zg-save" type="submit">Termin speichern & Kalenderdatei erstellen →</button></form>
 <p class="zg-term-status" id="zg-term-status" role="status"></p></section>
 <section class="zg-termin-info"><h2 class="hand">Gut zu wissen</h2><p>Dein Termin wird nur auf diesem Gerät gespeichert. Beim Speichern wird zusätzlich eine Kalenderdatei (.ics) heruntergeladen. Öffne sie und bestätige den Eintrag in deinem Kalender, damit die Erinnerung dort funktioniert.</p><p>Es werden keine Termindaten an die Praxis übertragen. Diese Funktion ersetzt keine Terminvereinbarung oder verbindliche Praxiserinnerung.</p><button type="button" class="back zg-clear-termin" id="zg-clear-termin">Termin löschen →</button></section>`;
 const sel=document.getElementById('zg-remind');if(saved)sel.value=String(saved.remind||1440);
 main.focus({preventScroll:true});window.scrollTo(0,0);
}
function icsStamp(d){return d.getUTCFullYear()+String(d.getUTCMonth()+1).padStart(2,'0')+String(d.getUTCDate()).padStart(2,'0')+'T'+String(d.getUTCHours()).padStart(2,'0')+String(d.getUTCMinutes()).padStart(2,'0')+String(d.getUTCSeconds()).padStart(2,'0')+'Z'}
function makeIcs(date,time,remind){const start=new Date(`${date}T${time}:00`);const end=new Date(start.getTime()+30*60000);const uid=`zg-${date.replaceAll('-','')}-${time.replace(':','')}@zahngefuehl.local`;
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Zahngefuehl//Terminkalender//DE','CALSCALE:GREGORIAN','BEGIN:VEVENT',`UID:${uid}`,`DTSTAMP:${icsStamp(new Date())}`,`DTSTART:${icsStamp(start)}`,`DTEND:${icsStamp(end)}`,'SUMMARY:Zahnarzttermin – Dr. Lisa Ruhland','DESCRIPTION:Selbst eingetragener Termin. Bitte bei Aenderungen direkt die Praxis kontaktieren.','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Erinnerung an deinen Zahnarzttermin',`TRIGGER:-PT${remind}M`,'END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n')}
document.addEventListener('submit',e=>{if(e.target.id!=='zg-termin-form')return;e.preventDefault();const date=document.getElementById('zg-date').value,time=document.getElementById('zg-time').value,remind=Number(document.getElementById('zg-remind').value);const status=document.getElementById('zg-term-status');const dt=new Date(`${date}T${time}:00`);if(!date||!time||!Number.isFinite(dt.getTime())||dt<=new Date()){status.textContent='Bitte wähle einen Termin in der Zukunft.';return}try{localStorage.setItem(TERM_KEY,JSON.stringify({date,time,remind}))}catch{status.textContent='Lokales Speichern ist nicht verfügbar. Die Kalenderdatei wird trotzdem erstellt.'}const blob=new Blob([makeIcs(date,time,remind)],{type:'text/calendar;charset=utf-8'});const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download=`Zahngefuehl-Termin-${date}.ics`;document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);showTermine();document.getElementById('zg-term-status').textContent='Termin gespeichert. Kalenderdatei erstellt – bitte im Kalender öffnen und bestätigen.'});
document.addEventListener('click',e=>{if(e.target.closest('#zg-clear-termin')){localStorage.removeItem(TERM_KEY);showTermine();document.getElementById('zg-term-status').textContent='Lokaler Termin gelöscht. Ein bereits übernommener Kalendereintrag muss separat im Kalender gelöscht werden.'}});

// Redaktionell uebernommene, auf dem bereitgestellten Screenshot sichtbare Pinnwandtexte.
// Neue Jimdo-Beitraege werden NICHT automatisch synchronisiert.
let publishedPinboardPosts=[];
function showPinnwand(){
 main.innerHTML=`<header class="zg-page-header zg-pin-heading"><button class="back" data-route="start">← Zur Startseite</button><span class="zg-pin-overline">PINNWAND</span><h1>Immer gut informiert.</h1><p class="zg-pin-script">Was es bei uns Neues gibt.</p><p class="lead">Hier halten wir Sie auf dem Laufenden – über Urlaubszeiten, wichtige Praxisinformationen, anstehende Veranstaltungen und Neuigkeiten aus unserem Praxisalltag.</p></header>
 <style>
 .zg-pin-podcast { box-sizing:border-box; max-width:900px; margin:1.6rem auto 2.4rem; padding:clamp(24px,5vw,38px) 24px; text-align:center; color:#383E42; font-family:"Saira Semi Condensed",sans-serif; background:#FAF2E6; border:1px solid var(--zg-border, #F2B6B6); border-radius:13px; box-shadow:none; }
 .zg-pin-podcast * { box-sizing:border-box; }
 .zg-pin-podcast .zg-pin-podcast-kicker { margin:0 0 14px; color:#597953; font-family:"Saira Semi Condensed",sans-serif !important; font-size:13px; font-weight:600; letter-spacing:2px; text-transform:uppercase; }
 .zg-pin-podcast h2 { margin:0 0 10px; padding:0; color:#DA7373; font-family:"Patrick Hand",cursive; font-size:44px; font-weight:400; line-height:1.15; text-transform:none; }
 .zg-pin-podcast h3 { margin:0 0 24px; color:#222222; font-family:"Saira Semi Condensed",sans-serif; font-size:24px; font-weight:400; line-height:1.35; text-transform:none; }
 .zg-pin-podcast .zg-pin-podcast-text { max-width:650px; margin:0 auto; color:#383E42; font-size:17px; font-weight:400; line-height:1.75; }
 .zg-pin-podcast .zg-pin-podcast-link { position:relative; display:inline-block; padding:0 0 5px; color:#222222 !important; font-family:"Patrick Hand",cursive; font-size:22px; font-weight:400; line-height:1.4; text-decoration:none !important; transition:color .25s ease; }
 .zg-pin-podcast .zg-pin-podcast-link span { color:inherit !important; font-family:Arial,sans-serif; font-weight:400; white-space:nowrap; }
 .zg-pin-podcast .zg-pin-podcast-link::after { content:""; position:absolute; left:0; bottom:0; width:100%; height:2px; background:#DA7373; transform:scaleX(0); transform-origin:left; transition:transform .25s ease; }
 .zg-pin-podcast .zg-pin-podcast-link:hover, .zg-pin-podcast .zg-pin-podcast-link:focus-visible, .zg-pin-podcast .zg-pin-podcast-link:active { color:#DA7373 !important; }
 .zg-pin-podcast .zg-pin-podcast-link:hover::after, .zg-pin-podcast .zg-pin-podcast-link:focus-visible::after, .zg-pin-podcast .zg-pin-podcast-link:active::after { transform:scaleX(1); }
 .zg-pin-podcast .zg-pin-podcast-footer { margin:20px 0 20px; color:#597953; font-family:"Patrick Hand",cursive; font-size:19px; }
 @media(max-width:600px) { .zg-pin-podcast { padding:26px 18px; } .zg-pin-podcast h2 { font-size:36px; } .zg-pin-podcast h3 { font-size:21px; } .zg-pin-podcast .zg-pin-podcast-text { font-size:16px; line-height:1.65; } .zg-pin-podcast .zg-pin-podcast-link { font-size:21px; } }
 </style>
 <section class="zg-pin-podcast" aria-labelledby="zg-pin-podcast-title">
  <p class="zg-pin-podcast-kicker">Der Podcast unserer Praxis</p>
  <h2 id="zg-pin-podcast-title">ZAHNGEFÜHL</h2>
  <h3>Zahnwissen zum Anhören</h3>
  <p class="zg-pin-podcast-text">Verständliches Zahnwissen, persönliche Geschichten und spannende Einblicke in unseren Praxisalltag. Mit ZAHNGEFÜHL im Ohr und Zahngefühl EXTRA begleitet dich unser Podcast durch Themen rund um Zähne, Menschen und Vertrauen.</p>
  <p class="zg-pin-podcast-footer">Zähne. Menschen. Vertrauen.</p>
  <a class="zg-pin-podcast-link" href="https://open.spotify.com/show/1fu61Uvu5Wf8fVLeEb0YVv" target="_blank" rel="noopener noreferrer">Podcast auf Spotify entdecken <span aria-hidden="true">↗︎</span></a>
 </section>
 <section class="zg-news" aria-label="Neuigkeiten aus der Praxis">${publishedPinboardPosts.map(row=>`<article class="zg-news-card zg-news-compact"><div class="zg-news-content"><span class="zg-news-tag">NEUES AUS DER PRAXIS</span><h2>${escapeHTML(row.title)}</h2>${row.body.split(/\n\s*\n/).filter(Boolean).map(text=>`<p style="white-space:pre-wrap">${escapeHTML(text)}</p>`).join('')}</div></article>`).join('')}
 <article class="zg-news-card zg-news-compact"><div class="zg-news-icon" aria-hidden="true"><svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="#DA7373" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="17" rx="2"/><rect x="9" y="2" width="6" height="4" rx="1"/><path d="M8 11h8M8 15h8"/></svg><small>Gut vorbereitet</small></div><div class="zg-news-content"><span class="zg-news-tag">DIGITALER PATIENTENSERVICE</span><h2>Anamnesebogen online ausfüllbar</h2><p>Bereiten Sie sich bequem von zu Hause auf Ihren Termin vor – ganz in Ruhe und ohne Zeitdruck. So können Sie wichtige Gesundheitsangaben sorgfältig machen, ohne etwas zu vergessen. Das hilft uns, mögliche Risiken frühzeitig zu erkennen.</p><p>Füllen Sie den Bogen online aus und speichern Sie ihn als PDF oder drucken Sie ihn aus. Alternativ können Sie ihn wie gewohnt handschriftlich ausfüllen. Auch eine digitale Unterschrift ist möglich, etwa auf dem Mac oder iPhone.</p><p><a href="/sicherer-pdf-versand/" target="_blank" rel="noopener noreferrer" style="color:#DA7373;text-decoration:underline;text-underline-offset:2px;font-weight:inherit">Sicherer PDF-Versand:</a> Senden Sie die ausgefüllte PDF passwortgeschützt per E-Mail. Das Passwort teilen Sie uns bitte separat mit, z. B. telefonisch. AirDrop ist nach Absprache möglich.</p><p><strong>Druckhinweis:</strong> Bitte beim Ausdrucken auf 90% skalieren.</p><p class="zg-news-green">In Ruhe vorbereiten. Sicher behandeln.</p><a class="zg-praxis-link" href="https://anamnesebogen.zahnarzt-ruhland.workers.dev/" target="_blank" rel="noopener noreferrer">Anamnesebogen ausfüllen <span aria-hidden="true">↗︎</span></a></div></article>
 <article class="zg-news-card zg-news-family"><div class="zg-news-content"><span class="zg-news-tag">NEU FÜR FAMILIEN</span><h2>Jetzt gehören auch die Zähne ins Gelbe Heft</h2><p>Seit 2026 hat das Gelbe Kinderuntersuchungsheft Zuwachs bekommen: Neben den bekannten U-Untersuchungen finden dort jetzt auch die zahnärztlichen Früherkennungsuntersuchungen ihren festen Platz.</p><p>Insgesamt sind sechs Zahnvorsorgetermine von Z1 bis Z6 vorgesehen – vom 6. Lebensmonat bis zum 6. Geburtstag. Dabei schauen wir nicht nur nach den kleinen Zähnen, sondern sprechen auch über Mundhygiene, Ernährung und den Schutz vor Karies.</p><div class="zg-news-tip"><span>Unser Tipp für Eltern:</span><p>Bringen Sie das Gelbe Heft einfach zum nächsten Vorsorgetermin Ihres Kindes mit. Wir kümmern uns um den Rest.</p></div><a class="zg-praxis-link" href="https://www.zahnarzt-ruhland.de/pinnwand/" target="_blank" rel="noopener noreferrer">Mehr zur zahnärztlichen Frühprävention <svg class="zg-external-arrow" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M4 12 12 4M5 4h7v7"/></svg></a></div><div class="zg-news-photo"><img src="./U-Heft.png?v=57" alt="Zahnmodell mit Zahnbürste und Gelbem Heft zur zahnärztlichen Früherkennung" loading="lazy"></div><a class="zg-praxis-link zg-news-mobile-link" href="https://www.zahnarzt-ruhland.de/pinnwand/" target="_blank" rel="noopener noreferrer">Mehr zur zahnärztlichen Frühprävention <svg class="zg-external-arrow" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M4 12 12 4M5 4h7v7"/></svg></a></article>
 </section><p class="zg-news-note">Stand der Beiträge: Übernahme aus den bereitgestellten Pinnwand-Ausschnitten. Weitere und neue Beiträge finden Sie auf der <a href="https://www.zahnarzt-ruhland.de/pinnwand/" target="_blank" rel="noopener noreferrer">Praxiswebsite <svg class="zg-external-arrow" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M4 12 12 4M5 4h7v7"/></svg></a>. Die App aktualisiert diese Beiträge noch nicht automatisch.</p>`;
 main.focus({preventScroll:true});window.scrollTo(0,0);
}

/* Freiwilliger Home-Bildschirm-Hinweis, jederzeit wieder aufrufbar. */
(function(){
 if(window.matchMedia?.('(display-mode: standalone)').matches||navigator.standalone===true)return;
 const isiOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 const isAndroid=/Android/i.test(navigator.userAgent);
 if(!isiOS&&!isAndroid)return;
 const instructions=isiOS?'In Safari auf <strong>Teilen</strong> tippen, dann <strong>Zum Home-Bildschirm</strong> wählen und gegebenenfalls <strong>Als Web-App öffnen</strong> aktivieren.':`<ol class="zg-android-steps"><li><span><strong>ZAHNGEFÜHL öffnen</strong>Öffnen Sie ZAHNGEFÜHL auf Ihrem Android-Handy in <strong>Google Chrome</strong>.</span></li><li><span><strong>Menü öffnen</strong>Tippen Sie oben rechts auf die <strong>drei Punkte (⋮)</strong>.</span></li><li><span><strong>Zum Startbildschirm hinzufügen</strong>Wählen Sie <strong>„App installieren“</strong> oder <strong>„Zum Startbildschirm hinzufügen“</strong>. Die Bezeichnung kann je nach Gerät unterschiedlich sein.</span></li><li><span><strong>Bestätigen</strong>Tippen Sie auf <strong>„Installieren“</strong> oder <strong>„Hinzufügen“</strong>.</span></li></ol><p class="zg-install-success"><strong>🎉 Geschafft!</strong> Sie finden ZAHNGEFÜHL jetzt als Symbol auf Ihrem Startbildschirm.</p><p class="zg-install-note">Die Installation ist kostenlos. Sie benötigen keinen App Store.</p>`;
 function openInstallHint(){
  if(document.querySelector('.zg-install-hint'))return;
  const el=document.createElement('aside');el.className='zg-install-hint';el.setAttribute('aria-label','ZAHNGEFÜHL zum Home-Bildschirm hinzufügen');
  el.innerHTML='<button type="button" class="zg-install-close" aria-label="Hinweis schließen">×</button><strong>♡ ZAHNGEFÜHL immer griffbereit</strong><p>Wenn du möchtest, füge unsere Webanwendung deinem Home-Bildschirm hinzu – wie eine App, ohne App Store. Alle Inhalte kannst du auch ohne das Hinzufügen und ohne Push-Benachrichtigungen nutzen.</p><details open><summary>So funktioniert’s</summary>'+instructions+'</details>';
  el.querySelector('button').addEventListener('click',function(){try{sessionStorage.setItem('zg-install-hint-session-v2','closed');}catch{}el.remove();});
  document.body.appendChild(el);
 }
 const reopen=document.createElement('button');reopen.type='button';reopen.className='zg-install-reopen';reopen.textContent='Zum Home-Bildschirm hinzufügen';reopen.addEventListener('click',openInstallHint);
 document.querySelector('.shell').insertBefore(reopen,document.querySelector('.zg-push-link'));
 let closed=false;try{closed=sessionStorage.getItem('zg-install-hint-session-v2')==='closed';}catch{}
 if(!closed)openInstallHint();
})();

/* V91 Vorbereitung: Veröffentlichte D1-Wissensbeiträge ergänzen.
   Die ursprünglichen Artikel bleiben erhalten. Keine Patientendaten. */
(async function loadPublishedKnowledge() {
  try {
    const response = await fetch('/api/content', {cache:'no-store'});
    if (!response.ok) return;
    const payload = await response.json();
    if (!Array.isArray(payload.items)) return;
    let added = 0;
    for (const row of payload.items) {
      if (!row || row.type !== 'wissen' || !Number.isSafeInteger(Number(row.id))) continue;
      const title = String(row.title || '').trim().slice(0,200);
      const body = String(row.body || '').trim().slice(0,20000);
      if (!title || !body) continue;
      const id = 'd1-wissen-' + Number(row.id);
      if (entries.some(entry => entry.id === id)) continue;
      entries.unshift({id, category:'wissen', title, kind:'Neues Zahnwissen',
        summary:body.slice(0,180) + (body.length>180?'…':''),
        body:body.split(/\n\s*\n/).filter(Boolean)});
      added++;
    }
    if (added && document.querySelector('.bottom .active')?.dataset.route === 'wissen') show('wissen');
  } catch (error) {
    console.warn('Wissensbeiträge momentan nicht abrufbar:', error);
  }
})();

// Versandhinweis innerhalb der App öffnen und wieder schließen.
document.addEventListener('click', function(event){
 const link=event.target.closest('a[href]');
 if(!link || !link.href.includes('/sicherer-pdf-versand/'))return;
 event.preventDefault();
 let dialog=document.getElementById('secure-pdf-dialog');
 if(!dialog){
  dialog=document.createElement('dialog');dialog.id='secure-pdf-dialog';
  dialog.setAttribute('aria-label','Sicherer PDF-Versand');
  const close=document.createElement('button');close.type='button';close.className='secure-pdf-close';close.textContent='×';close.setAttribute('aria-label','Hinweis schließen');
  close.addEventListener('click',function(){dialog.close();});
  const content=document.createElement('div');content.className='secure-pdf-content';content.innerHTML="\n    \n    <h1>Anamnesebögen sicher per E-Mail versenden</h1>\n    <p>Ihr Anamnesebogen enthält persönliche Gesundheitsdaten. Bitte schützen Sie die PDF-Datei deshalb vor dem Versand mit einem Passwort.</p>\n\n    <h2>1. PDF speichern</h2>\n    <p>Füllen Sie den Anamnesebogen aus und speichern Sie ihn als PDF-Datei auf Ihrem Computer.</p>\n\n    <h2>2. PDF mit Passwort schützen</h2>\n    <p>Das funktioniert kostenlos mit <a href=\"https://www.libreoffice.org/\" target=\"_blank\" rel=\"noopener noreferrer\">LibreOffice</a> (Windows und Mac).</p>\n    <p>Öffnen Sie die PDF-Datei in LibreOffice Draw. Wählen Sie anschließend:</p>\n    <p class=\"instruction\">Datei → Exportieren als → Als PDF exportieren → Sicherheit → Passwörter setzen</p>\n    <p>Legen Sie ein Passwort zum Öffnen fest und speichern Sie die geschützte PDF-Datei. Prüfen Sie anschließend, ob alle Angaben korrekt übernommen wurden.</p>\n\n    <h2>3. Per E-Mail senden</h2>\n    <p>Senden Sie die passwortgeschützte PDF-Datei als Anhang an unsere Praxis.</p>\n\n    <h2>4. Passwort separat mitteilen</h2>\n    <p>Teilen Sie uns das Passwort bitte telefonisch mit – niemals in derselben E-Mail.</p>\n\n    <div class=\"notice\"><strong>Gut zu wissen:</strong> Wenn Sie Adobe Acrobat besitzen, können Sie die PDF-Datei alternativ direkt mit einem Kennwort schützen.</div>\n    \n  ";
  const toolbar=document.createElement('div');toolbar.className='secure-pdf-toolbar';toolbar.appendChild(close);dialog.append(toolbar,content);document.body.appendChild(dialog);
 }
 dialog.showModal();
});

(async function loadPinboardPosts(){try{const response=await fetch('/api/pinboard',{cache:'no-store'});if(!response.ok)return;const data=await response.json();if(!Array.isArray(data.items))return;publishedPinboardPosts=data.items.filter(row=>row&&row.title&&row.body).map(row=>({title:String(row.title).slice(0,200),body:String(row.body).slice(0,20000)}));if(document.querySelector('.bottom .active')?.dataset.route==='pinnwand')showPinnwand();}catch(error){console.warn('Pinnwand momentan nicht abrufbar');}})();

// Zwei getrennte Podcast-Reihen und eine unverbindliche Vorschau auf das Jahresfinale.
function renderPodcastSeries(){
 return `<section class="zg-podcast-series" aria-label="ZAHNGEFÜHL im Ohr" style="margin:1.8rem 0 2.5rem">
 <header style="margin:0 0 1.1rem"><span class="zg-episode-label">UNSERE PODCAST-REIHE</span><h2 style="margin:.35rem 0">ZAHNGEFÜHL im Ohr</h2><p>Persönliche Gespräche, Wissen und Impulse rund um Zahngesundheit.</p></header>
 ${renderYearFinalePreview()}${renderThirdEpisode()}${renderSecondEpisode()}${renderFirstEpisode()}
 </section>
 <section class="zg-podcast-series zg-extra-series" aria-label="Zahngefühl EXTRA" style="margin:2.5rem 0">
 <header style="margin:0 0 1.1rem;padding-top:1.5rem;border-top:1px solid #e5ded9"><span class="zg-episode-label">UNSERE EXTRA-REIHE</span><h2 style="margin:.35rem 0">Zahngefühl EXTRA</h2><p>Wochenrückblicke, besondere Momente und Einblicke hinter die Kulissen.</p></header>
 ${renderExtraEpisode()}
 </section>`;
}
function renderYearFinalePreview(){
 return `<section class="zg-episode zg-player-card zg-upcoming-finale" aria-label="Vorschau: Angst-Miniserie, Teil 3 von 3" style="border:1px solid #cbdcc9;background:#f4f8f1">
 <span class="zg-episode-label">ZAHNGEFÜHL im Ohr · ANGST-MINISERIE 3/3 · JAHRESFINALE</span>
 <h2>Gemeinsam gegen die Angst – Lisa &amp; Steffi im Gespräch</h2>
 <p class="zg-episode-description">Ein besonderer Jahresabschluss über Vertrauen, Zahnarztangst und gemeinsame Erfahrungen aus dem Praxisalltag.</p>
 <p class="zg-episode-description" role="status"><strong>In der Warteschlange · Voraussichtlich Ende Dezember</strong></p>
 <p style="font-size:.9rem;margin:.5rem 0 0">Die Folge ist in Planung. Den genauen Veröffentlichungstermin geben wir bekannt, sobald er feststeht.</p>
 </section>`;
}
function renderFirstEpisode(){return `<section class="zg-episode zg-player-card" aria-label="ZAHNGEFÜHL im Ohr, Folge 1"><span class="zg-episode-label">ZAHNGEFÜHL im Ohr · FOLGE 1</span><h2>Schön, dass du da bist!</h2><p class="zg-episode-description">Unsere erste Folge ist da: Willkommen bei ZAHNGEFÜHL im Ohr – dem Podcast aus unserer Praxis. Schön, dass du zuhörst!</p><div class="zg-custom-player"><audio preload="metadata" aria-label="Folge 1: Schön, dass du da bist"><source src="./audio/zahngefuehl-folge-1-neu-20261104.mp3" type="audio/mpeg"></audio><label class="zg-visually-hidden" for="episode-position">Wiedergabeposition</label><input id="episode-position" class="zg-audio-seek" type="range" min="0" max="100" value="0" step="0.1" aria-label="Wiedergabeposition" disabled><div class="zg-audio-times"><span data-elapsed>0:00</span><span data-duration>–:––</span></div><div class="zg-audio-buttons"><button type="button" class="zg-audio-favorite" data-heart="eigene-podcasts" aria-label="Podcast gefällt mir" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M20.8 4.6c-2-2-5.2-2-7.2 0L12 6.2l-1.6-1.6c-2-2-5.2-2-7.2 0s-2 5.2 0 7.2L12 21l8.8-9.2c2-2 2-5.2 0-7.2z"/></svg><span class="zg-podcast-heart-count">0</span></button><button type="button" class="zg-audio-skip" data-audio-skip="-15" aria-label="15 Sekunden zurück"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 5h3v14H5zM19 5v14L8 12z"/></svg><small>15 s</small></button><button type="button" class="zg-audio-play" data-audio-play aria-label="Folge abspielen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button><button type="button" class="zg-audio-skip" data-audio-skip="15" aria-label="15 Sekunden vor"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16 5h3v14h-3zM5 5v14l11-7z"/></svg><small>15 s</small></button><button type="button" class="zg-audio-speed" data-audio-speed aria-label="Wiedergabegeschwindigkeit ändern">1×</button></div></div><p class="zg-episode-error" role="status" hidden>Die Audiodatei konnte nicht geladen werden. Bitte lade die Seite neu.</p></section>`;}
function renderSecondEpisode(){
 const first=renderFirstEpisode();
 return first
  .replace('ZAHNGEFÜHL im Ohr, Folge 1','ZAHNGEFÜHL im Ohr, Folge 2')
  .replace('ZAHNGEFÜHL im Ohr · FOLGE 1','ZAHNGEFÜHL im Ohr · FOLGE 2 · ANGST-MINISERIE 1/3 · FÜHLEN')
  .replace('<h2>Schön, dass du da bist!</h2>','<h2>Angst darf sein. Du musst dich nicht schämen.</h2>')
  .replace('Unsere erste Folge ist da: Willkommen bei ZAHNGEFÜHL im Ohr – dem Podcast aus unserer Praxis. Schön, dass du zuhörst!','Zum Auftakt unserer dreiteiligen Miniserie über Zahnarztangst geht es ums Fühlen: Angst darf da sein, und niemand muss sich dafür schämen.')
  .replace('Folge 1: Schön, dass du da bist','Folge 2: Angst darf sein')
  .replace('./audio/zahngefuehl-folge-1-neu-20261104.mp3','./audio/zahngefuehl-folge-2-angst-teil-1.mp3')
  .replace('for="episode-position"','for="episode-position-2"')
  .replace('id="episode-position"','id="episode-position-2"')
  .replace('data-heart="eigene-podcasts"','data-heart="podcast-angst-teil-1"');
}
// ZAHNGEFÜHL EXTRA: Sonntag, 15. November 2026, 10:00 Uhr Europe/Berlin (09:00 UTC).
const ZG_EXTRA_RELEASE_AT=Date.parse('2026-11-15T09:00:00Z');
function renderExtraEpisode(){
 const label='Zahngefühl EXTRA · FOLGE 1 · WOCHENRÜCKBLICK KW 46';
 const heading='Zwischen Praxisalltag und Herzensmomenten';
 const summary='Ein Rückblick auf die vergangene Woche – mit kleinen Geschichten, besonderen Begegnungen und Momenten, die bleiben.';
 if(Date.now()<ZG_EXTRA_RELEASE_AT){
  return `<section class="zg-episode zg-player-card zg-upcoming-extra" aria-label="${label}"><span class="zg-episode-label">${label}</span><h2>${heading}</h2><p class="zg-episode-description">${summary}</p><p class="zg-episode-description" role="status"><strong>Ab Sonntag, 15. November, 10:00 Uhr hörbar.</strong> 💚</p></section>`;
 }
 return renderFirstEpisode()
  .replace('ZAHNGEFÜHL im Ohr, Folge 1','Zahngefühl EXTRA')
  .replace('ZAHNGEFÜHL im Ohr · FOLGE 1',label)
  .replace('<h2>Schön, dass du da bist!</h2>',`<h2>${heading}</h2>`)
  .replace('Unsere erste Folge ist da: Willkommen bei ZAHNGEFÜHL im Ohr – dem Podcast aus unserer Praxis. Schön, dass du zuhörst!',summary)
  .replace('Folge 1: Schön, dass du da bist','Zahngefühl EXTRA: Wochenrückblick')
  .replace('./audio/zahngefuehl-folge-1-neu-20261104.mp3','./audio/zahngefuehl-extra-20261115.mp3')
  .replace('for="episode-position"','for="episode-position-extra"')
  .replace('id="episode-position"','id="episode-position-extra"')
  .replace('data-heart="eigene-podcasts"','data-heart="podcast-extra-20261115"');
}
// Veröffentlichung: Sonntag, 8. November 2026, 10:00 Uhr Europe/Berlin (09:00 UTC).
const ZG_TEIL2_RELEASE_AT=Date.parse('2026-11-08T09:00:00Z');
function renderThirdEpisode(){
 const label='ZAHNGEFÜHL im Ohr · FOLGE 2 · ANGST-MINISERIE 2/3 · VERSTEHEN';
 const heading='Angst vorm Zahnarzt? Du bist nicht allein.';
 const summary='Wie können wir mit einem unguten Gefühl vor dem Zahnarztbesuch umgehen? Lisa spricht über Vertrauen, Vorbereitung und kleine Schritte, die helfen können.';
 if(Date.now()<ZG_TEIL2_RELEASE_AT){
  return `<section class="zg-episode zg-player-card zg-upcoming-episode" aria-label="${label}"><span class="zg-episode-label">${label}</span><h2>${heading}</h2><p class="zg-episode-description">${summary}</p><p class="zg-episode-description" role="status"><strong>Ab Sonntag, 8. November, 10:00 Uhr hörbar.</strong> 💚</p></section>`;
 }
 return renderFirstEpisode()
  .replace('ZAHNGEFÜHL im Ohr, Folge 1','ZAHNGEFÜHL im Ohr, Folge 2 Teil 2')
  .replace('ZAHNGEFÜHL im Ohr · FOLGE 1',label)
  .replace('<h2>Schön, dass du da bist!</h2>',`<h2>${heading}</h2>`)
  .replace('Unsere erste Folge ist da: Willkommen bei ZAHNGEFÜHL im Ohr – dem Podcast aus unserer Praxis. Schön, dass du zuhörst!',summary)
  .replace('Folge 1: Schön, dass du da bist','Folge 2, Teil 2: Angst vorm Zahnarzt? Du bist nicht allein.')
  .replace('./audio/zahngefuehl-folge-1-neu-20261104.mp3','./audio/zahngefuehl-folge-2-angst-teil-2.mp3')
  .replace('for="episode-position"','for="episode-position-teil2"')
  .replace('id="episode-position"','id="episode-position-teil2"')
  .replace('data-heart="eigene-podcasts"','data-heart="podcast-angst-teil-2"');
}
// Aktualisiert die Karte automatisch, auch wenn die App beim Release offen bleibt.
setInterval(()=>{
 if(Date.now()<ZG_TEIL2_RELEASE_AT)return;
 const upcoming=document.querySelector('.zg-upcoming-episode');
 if(upcoming)upcoming.outerHTML=renderThirdEpisode();
},15000);
// Auch in einer bereits geöffneten App automatisch entsperren.
setInterval(()=>{
 if(Date.now()<ZG_EXTRA_RELEASE_AT)return;
 const upcoming=document.querySelector('.zg-upcoming-extra');
 if(upcoming)upcoming.outerHTML=renderExtraEpisode();
},15000);
function audioTime(value){if(!Number.isFinite(value)||value<0)return '–:––';return Math.floor(value/60)+':'+String(Math.floor(value%60)).padStart(2,'0');}
function updateEpisodePlayer(audio){
 const panel=audio.closest('.zg-player-card');if(!panel)return;
 const seek=panel.querySelector('.zg-audio-seek'),duration=audio.duration;
 panel.querySelector('[data-elapsed]').textContent=audioTime(audio.currentTime);
 panel.querySelector('[data-duration]').textContent=audioTime(duration);
 seek.disabled=!(Number.isFinite(duration)&&duration>0);
 const progress=seek.disabled?0:audio.currentTime/duration*100;
 seek.value=progress;seek.style.setProperty('--progress',progress+'%');
 const button=panel.querySelector('[data-audio-play]');
 button.setAttribute('aria-label',audio.paused?'Folge abspielen':'Wiedergabe pausieren');
 button.innerHTML=audio.paused?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>';
}
// Es darf immer nur eine Podcastfolge gleichzeitig laufen.
// Beim Start einer Folge werden alle anderen Audios pausiert;
// ihre aktuelle Wiedergabeposition bleibt erhalten.
document.addEventListener('play', function(event){
  const playingAudio=event.target;
  if(!(playingAudio instanceof HTMLMediaElement))return;
  document.querySelectorAll('audio').forEach(otherAudio=>{
    if(otherAudio!==playingAudio && !otherAudio.paused)otherAudio.pause();
  });
}, true);

['loadedmetadata','durationchange','timeupdate','play','pause','ended'].forEach(type=>document.addEventListener(type,event=>{if(event.target.matches?.('.zg-player-card audio'))updateEpisodePlayer(event.target);},true));
document.addEventListener('click',async function(event){
 const button=event.target.closest('[data-audio-play],[data-audio-skip]');if(!button)return;
 const panel=button.closest('.zg-player-card'),audio=panel.querySelector('audio');
 if(button.hasAttribute('data-audio-play')){
  if(audio.paused){try{await audio.play();panel.querySelector('.zg-episode-error').hidden=true;}catch(error){panel.querySelector('.zg-episode-error').hidden=false;}}
  else audio.pause();
 }else if(Number.isFinite(audio.duration)){audio.currentTime=Math.max(0,Math.min(audio.duration,audio.currentTime+Number(button.dataset.audioSkip)));}
});
document.addEventListener('input',function(event){if(!event.target.matches('.zg-audio-seek'))return;const audio=event.target.closest('.zg-player-card').querySelector('audio');if(Number.isFinite(audio.duration)){audio.currentTime=audio.duration*Number(event.target.value)/100;updateEpisodePlayer(audio);}});
document.addEventListener('error',function(event){if(event.target.matches?.('.zg-episode audio'))event.target.closest('.zg-episode').querySelector('.zg-episode-error').hidden=false;},true);

document.addEventListener('click',function(event){
 const speed=event.target.closest('[data-audio-speed]');if(speed){const audio=speed.closest('.zg-player-card').querySelector('audio');const rates=[1,1.25,1.5,2];audio.playbackRate=rates[(rates.indexOf(audio.playbackRate)+1)%rates.length];speed.textContent=String(audio.playbackRate).replace('.',',')+'×';speed.setAttribute('aria-label','Wiedergabegeschwindigkeit '+speed.textContent+'; zum Ändern antippen');}
});


function nextPlannedVideo(){return ['zahnseide','vergleich-zahnseidesticks','vergleich-zahnzwischenraeume'].map(id=>entries.find(entry=>entry.id===id)).find(entry=>entry&&!entry.video);}
function renderPlannedVideos(){
 const entry=nextPlannedVideo();
 if(!entry)return '';
 const image=entry.id==='zahnseide'?'./icon-zahnseide-korall.png':'./vergleich-zahnseide-interdental.svg';
 return `<section class="zg-planned-preview" aria-label="Nächstes geplantes Video"><h2>Geplante Videos</h2><button class="zg-planned-card" data-entry="${entry.id}"><span class="zg-planned-thumb"><img src="${image}" alt=""></span><span class="zg-planned-copy"><strong>${escapeHTML(entry.title)}</strong><span>${escapeHTML(entry.summary)}</span><em>In Vorbereitung</em></span><span class="zg-planned-arrow">›</span></button></section>`;
}
function showVideoDetail(entry){
 main.innerHTML=`<header class="zg-page-header"><button class="back" data-route="tutorials">← Lisa zeigt’s</button><span class="eyebrow">JETZT ANSEHEN</span><h1>${escapeHTML(entry.title)}</h1><p class="lead">${escapeHTML(entry.summary)}</p></header><section class="zg-article-body">${entry.body.map(text=>`<p>${escapeHTML(text)}</p>`).join('')}</section><section class="zg-vimeo-panel">${entry.preview?`<img class="zg-video-thumbnail" src="${escapeHTML(entry.preview)}" alt="Vorschau: ${escapeHTML(entry.title)}">`: ''}<p>Das Video wird von Vimeo geladen. Dabei wird eine Verbindung zu Vimeo hergestellt.</p><button type="button" class="primary" data-vimeo-load="${escapeHTML(entry.video)}">Video ansehen</button><div class="zg-vimeo-frame"></div></section><button class="primary" data-route="tutorials">Weitere Themen ansehen</button>`;
 main.focus({preventScroll:true});window.scrollTo(0,0);
}
document.addEventListener('click',function(event){const button=event.target.closest('[data-vimeo-load]');if(!button)return;const url=new URL(button.dataset.vimeoLoad);if(url.origin!=='https://player.vimeo.com')return;const frame=document.createElement('iframe');frame.src=url.href;frame.title='Vimeo-Video';frame.allow='fullscreen; picture-in-picture';frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';button.parentElement.querySelector('.zg-vimeo-frame').replaceChildren(frame);button.hidden=true;const preview=button.parentElement.querySelector('.zg-video-thumbnail');if(preview)preview.hidden=true;});
(async function loadPublishedVideos(){try{const response=await fetch('/api/content',{cache:'no-store'});if(!response.ok)return;const payload=await response.json();const seen=new Set();for(const row of payload.items||[]){if(row.type!=='video')continue;let details;try{details=JSON.parse(row.body);}catch{continue;}const entry=entries.find(item=>item.id===details.topic);if(!entry||seen.has(entry.id))continue;let url;try{url=new URL(row.media_url);}catch{continue;}if(url.origin!=='https://player.vimeo.com'||!/^\/video\/\d+$/.test(url.pathname))continue;seen.add(entry.id);entry.title=String(row.title);entry.summary=String(details.description||'');entry.video=url.href;try{const image=new URL(details.preview);if(image.protocol==='https:'&&!image.username&&!image.password)entry.preview=image.href;}catch{}entry.kind='Jetzt ansehen';}if(document.querySelector('.bottom .active')?.dataset.route==='tutorials')show('tutorials');}catch{console.warn('Videos momentan nicht abrufbar');}})();

// Anonyme Herzen: lokal gespeicherte zufällige Browserkennung, keine Patientendaten.
const zgHeartVisitor=(()=>{try{let id=localStorage.getItem('zg-heart-visitor-v1');if(!/^[a-f0-9]{32}$/.test(id||'')){id=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');localStorage.setItem('zg-heart-visitor-v1',id)}return id}catch{return null}})();
const zgHearts=new Set();
try{for(const id of JSON.parse(localStorage.getItem('zg-heart-active-v1')||'[]'))if(typeof id==='string')zgHearts.add(id)}catch{}
async function refreshHeartButtons(){
 for(const button of document.querySelectorAll('[data-heart]')){
  const id=button.dataset.heart;button.setAttribute('aria-pressed',String(zgHearts.has(id)));if(button.matches('.zg-audio-favorite'))button.querySelector('svg').style.fill=zgHearts.has(id)?'currentColor':'none';else button.firstChild.textContent=zgHearts.has(id)?'♥ ':'♡ ';
  try{const r=await fetch('/api/hearts?id='+encodeURIComponent(id),{cache:'no-store'});if(r.ok){const d=await r.json();if(button.isConnected)button.querySelector('span').textContent=String(d.count)}}catch{}
 }
}
const zgHeartObserver=new MutationObserver(records=>{if(records.some(record=>[...record.addedNodes].some(node=>node.nodeType===1&&(node.matches?.('[data-heart]')||node.querySelector?.('[data-heart]')))))refreshHeartButtons()});
zgHeartObserver.observe(main,{childList:true,subtree:true});
document.addEventListener('click',async event=>{
 const button=event.target.closest('[data-heart]');if(!button)return;
 // Cloudflare GitHub Deployment Test
 event.preventDefault();event.stopPropagation();if(!zgHeartVisitor||button.disabled)return;
 const id=button.dataset.heart,active=!zgHearts.has(id);button.disabled=true;
 try{const r=await fetch('/api/hearts',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,visitor:zgHeartVisitor,active})});if(!r.ok)throw Error('Speichern fehlgeschlagen');const d=await r.json();if(active)zgHearts.add(id);else zgHearts.delete(id);localStorage.setItem('zg-heart-active-v1',JSON.stringify([...zgHearts]));button.setAttribute('aria-pressed',String(active));if(button.matches('.zg-audio-favorite'))button.querySelector('svg').style.fill=active?'currentColor':'none';else button.firstChild.textContent=active?'♥ ':'♡ ';button.querySelector('span').textContent=String(d.count)}catch{alert('Herz konnte nicht gespeichert werden. Bitte später erneut versuchen.')}finally{button.disabled=false}
},true);
