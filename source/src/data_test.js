/* Placement test bank. mc|prompt|answer|opt;opt;opt  —  ls|audio|question|answer|opt;opt;opt */
const TESTBANK={
A2:[
"mc|My brother ___ in Geneva.|lives|lives;live;living",
"mc|___ you like coffee?|Do|Do;Are;Does",
"mc|We ___ to Italy last summer.|went|go;went;have gone",
"mc|There aren't ___ eggs in the fridge.|any|some;any;no",
"mc|She is ___ than her sister.|taller|more tall;taller;tallest",
"mc|I'm ___ my keys. Have you seen them?|looking for|looking;looking for;looking at",
"mc|The train leaves ___ 9:30.|at|on;in;at",
"mc|___ did you arrive? — Yesterday.|When|Where;When;How",
"mc|This is ___ bag. It's not yours.|my|me;my;mine",
"ls|Is this the right gate for my flight?|Où se trouve la personne ?|À l'aéroport|À l'aéroport;À l'hôtel;Au restaurant",
"ls|Can I pay by card?|Que demande la personne ?|Si elle peut payer par carte|Le prix;Si elle peut payer par carte;Où est la carte"],
B1:[
"mc|I've lived here ___ 2019.|since|for;since;from",
"mc|___ you ever been to Asia?|Have|Did;Have;Are",
"mc|If it rains, we ___ at home.|will stay|stay;will stay;would stay",
"mc|I used to ___ in a bank.|work|working;work;worked",
"mc|You ___ wear a seatbelt. It's the law.|must|must;might;could",
"mc|I'm not used to ___ so early.|getting up|get up;getting up;got up",
"mc|Could you tell me where ___?|the station is|is the station;the station is;does the station",
"mc|When we arrived, the film ___.|had already started|already started;had already started;has already started",
"mc|I don't have ___ money left.|much|many;much;a few",
"ls|My flight has been delayed by three hours.|Que s'est-il passé ?|Le vol est en retard|Le vol est annulé;Le vol est en retard;Le vol est complet",
"ls|I was walking home when it started to rain.|Quand a-t-il commencé à pleuvoir ?|Pendant que la personne rentrait|Avant qu'elle parte;Pendant que la personne rentrait;Une fois arrivée chez elle"],
B2:[
"mc|If I had known, I ___ you.|would have told|would tell;would have told;will tell",
"mc|The museum ___ in 1890.|was built|built;was built;has been built",
"mc|She asked me where ___.|I worked|did I work;I worked;I work at",
"mc|I've been ___ for you for an hour!|waiting|waited;waiting;wait",
"mc|He can't ___ the email; he never replied.|have read|read;have read;had read",
"mc|I'm looking forward to ___ you.|seeing|see;seeing;have seen",
"mc|___ the bad weather, the concert went ahead.|Despite|Although;Despite;However",
"mc|That's the man ___ car was stolen.|whose|who;whose;which",
"mc|I wish I ___ more time.|had|have;had;would have",
"ls|If I'd known about the strike, I would have taken the train.|Qu'a fait la personne ?|Elle n'a pas pris le train|Elle a pris le train;Elle n'a pas pris le train;Elle va prendre le train",
"ls|You must have been exhausted after such a long shift.|Que pense celui qui parle ?|L'autre personne était sûrement épuisée|L'autre personne doit se reposer;L'autre personne était sûrement épuisée;L'autre personne a été obligée de travailler"],
C1:[
"mc|Never ___ such a mess.|have I seen|I have seen;have I seen;I saw",
"mc|___ you need help, call me.|Should|Would;Should;Unless",
"mc|___ the report, she sent it to her boss.|Having written|Writing;Having written;Written",
"mc|It's high time we ___.|left|leave;left;will leave",
"mc|By next June, I ___ here for ten years.|will have worked|will work;will have worked;am working",
"mc|The committee insisted that he ___ immediately.|resign|resigns;resign;will resign",
"mc|___ I need is a holiday.|What|That;What;Which",
"mc|We need to ___ a decision quickly.|make|do;make;take",
"mc|Not only ___ late, but she also lost the keys.|was she|she was;was she;she is",
"ls|Had it not been for the rain, the match would have been a great success.|Que dit la phrase ?|La pluie a gâché le match|La pluie a gâché le match;Le match a été un grand succès;Il n'a pas plu pendant le match",
"ls|Should you have any further questions, please do not hesitate to contact us.|Dans quel contexte entend-on cette phrase ?|La fin d'un e-mail formel|Une conversation entre amis;La fin d'un e-mail formel;Une annonce d'urgence"],
C2:[
"mc|I ___ have bought so much food; half of it went to waste.|needn't|didn't need to;needn't;mustn't",
"mc|The plan fell ___ at the last minute.|through|out;through;off",
"mc|She was ___ disappointed by the decision.|bitterly|heavily;bitterly;strongly",
"mc|His explanation didn't ___ scrutiny.|stand up to|stand up to;stand for;stand by",
"mc|There were ___ complaints this year than last year.|fewer|less;fewer;lesser",
"mc|He's very ___; he never spends money on luxuries.|frugal|frugal;generous;lavish",
"mc|The minister tried to ___ the scandal.|play down|play down;play up;play out",
"mc|The heat ___ everyone's mood.|affected|effected;affected;infected",
"mc|Little ___ how much the trip would change her.|did she know|she knew;did she know;she did know",
"ls|I'm on the fence about it, so let's play it by ear.|Que veut dire la personne ?|Elle n'a pas décidé et verra sur le moment|Elle refuse catégoriquement;Elle n'a pas décidé et verra sur le moment;Elle a déjà tout organisé",
"ls|The scheme didn't quite live up to the hype.|Que pense celui qui parle ?|Le projet a déçu par rapport aux attentes|Le projet a dépassé les attentes;Le projet a déçu par rapport aux attentes;Le projet n'a pas encore commencé"]
};

const LEVELS=[
{id:"A2",name:"Élémentaire",can:"Tu te débrouilles dans les situations simples : te présenter, acheter, voyager, parler de ta journée.",beyond:"Écoute chaque jour 10 minutes d'anglais lent (podcasts pour apprenants, BBC Learning English) et répète les phrases à voix haute."},
{id:"B1",name:"Seuil",can:"Tu racontes une expérience, tu gères un voyage sans aide et tu donnes ton avis simplement.",beyond:"Regarde des séries avec sous-titres anglais, raconte ta journée à voix haute le soir, et note les phrases que tu ne sais pas dire."},
{id:"B2",name:"Avancé",can:"Tu discutes avec des natifs sans effort excessif, tu argumentes et tu comprends l'essentiel de textes complexes.",beyond:"Passe aux podcasts et articles pour natifs, trouve un partenaire d'échange linguistique et parle au moins une fois par semaine."},
{id:"C1",name:"Autonome",can:"Tu t'exprimes spontanément et avec précision, y compris au travail, à l'écrit comme à l'oral.",beyond:"Travaille réellement en anglais : e-mails, réunions, entretiens. Lis des livres entiers et fais corriger tes textes longs par un humain."},
{id:"C2",name:"Maîtrise",can:"Tu comprends pratiquement tout et tu nuances finement le sens, même dans des situations complexes.",beyond:"L'appli couvre la grammaire et le vocabulaire de ce niveau, mais le C2 réel demande des centaines d'heures d'immersion : littérature, débats, écriture longue."}];

const PROMPTS=[
{lv:"A2",t:"Présente-toi",d:"6 à 8 phrases au présent : nom, ville, travail, loisirs, famille.",min:45,max:100,checks:[
["Present simple à la 3e personne (he works, she lives…)",/\b(he|she|it|my \w+)\s+\w+s\b/i],
["Un adverbe de fréquence (usually, often, never…)",/\b(always|usually|often|sometimes|rarely|never)\b/i],
["There is / there are",/\bthere\s+(is|are|'s)\b/i]],
model:"I live in a small town in Switzerland. I work in a hospital, and my job is often busy. I usually work in the morning, but sometimes I work at night. In my free time, I like travelling and cooking. My sister lives near me, and we often have dinner together. There is a beautiful lake near my home. I'm learning English because I want to travel more."},
{lv:"B1",t:"Raconte ton voyage",d:"8 à 10 phrases : où tu es allé, ce que tu as fait, un problème, ton prochain projet. Au moins 2 verbes irréguliers et 3 temps.",min:80,max:160,checks:"B1",
model:"Last month I flew to Lisbon with a friend. When we arrived, it was raining and the traffic was terrible, so we took the train to our hotel. We spent three days in the city. We visited old churches, ate a lot of street food and met some friendly people. One night, while we were walking near the river, I lost my phone, but a taxi driver found it and brought it back. I've never seen anything like that before. Next year, I'm going to travel for several months, and I'd like to improve my English before I leave."},
{lv:"B2",t:"Pour ou contre",d:"150 à 220 mots : travailler à l'étranger, avantages et inconvénients. 3 connecteurs, un conditionnel, un passif.",min:150,max:240,checks:[
["3 connecteurs (however, although, whereas, therefore, despite, on the other hand…)",t=>(t.match(/\b(however|although|even though|whereas|therefore|despite|in spite of|on the other hand|as a result|nevertheless|moreover|furthermore)\b/gi)||[]).length>=3],
["Un conditionnel (if… would)",/\bif\b[^.]*\b(would|'d)\b|\b(would|'d)\b[^.]*\bif\b/i],
["Un passif (is / was / are… + participe)",/\b(is|are|was|were|been|be)\s+(\w+ed|known|seen|given|taken|made|done|paid|spoken|written|built|offered|required)\b/i],
["Une conclusion (to sum up, overall, all in all, in conclusion)",/\b(to sum up|overall|all in all|in conclusion|on balance)\b/i]],
model:"Working abroad is often seen as a dream, but it has both advantages and drawbacks. On the one hand, it allows you to discover a new culture and to improve a foreign language much faster than you would at home. Moreover, international experience is highly valued by employers. On the other hand, living far from family and friends can be lonely, especially during the first months. Although salaries may be higher in some countries, the cost of living is often higher too, so you might not save as much as you expect. If I had the opportunity, I would try it for a limited period, for example one or two years, and keep a way back home. In conclusion, working abroad is worth it as long as you prepare carefully and have realistic expectations."},
{lv:"C1",t:"E-mail formel",d:"180 à 250 mots : réclamation à une compagnie aérienne après un vol annulé. Registre formel, sans contractions.",min:170,max:260,checks:[
["Formule d'ouverture formelle (Dear…)",/\bdear\b/i],
["Aucune contraction (I'm, don't…)",t=>!/\b\w+'(m|re|ve|ll|d|t)\b/i.test(t.replace(/’/g,"'"))],
["Vocabulaire formel (regarding, request, compensation, I would be grateful…)",t=>(t.match(/\b(regarding|request|compensation|reimbursement|inconvenience|I would be grateful|I am writing|further to|accordingly|hereby)\b/gi)||[]).length>=2],
["Une structure avancée (Should you…, Had I…, Not only…)",/\b(should you|had i|had we|were i|not only (did|was|had)|never have i|i would appreciate)\b/i],
["Formule de clôture (Yours sincerely / faithfully)",/\byours (sincerely|faithfully)\b|\bkind regards\b/i]],
model:"Dear Sir or Madam,\n\nI am writing to complain about the cancellation of flight LX 180 from Lisbon to Geneva on 12 December. Not only was the flight cancelled less than three hours before departure, but no member of staff was available to explain the situation or to offer an alternative.\n\nAs a result, I was obliged to book a hotel room at my own expense and to purchase a new ticket for the following day. I have attached copies of all the relevant receipts.\n\nUnder the applicable passenger rights regulations, I believe I am entitled to compensation, in addition to the reimbursement of the costs mentioned above. I would therefore be grateful if you could process my claim within the next fourteen days.\n\nShould you require any further information, please do not hesitate to contact me.\n\nYours faithfully,"},
{lv:"C2",t:"Essai nuancé",d:"250 à 350 mots : le tourisme de masse fait-il plus de mal que de bien ? Nuance, concession, mise en relief.",min:240,max:380,checks:[
["Nuance (arguably, to some extent, tend to, it could be argued…)",t=>(t.match(/\b(arguably|to some extent|to a certain extent|tend to|tends to|it could be argued|it is likely|in many cases|by and large)\b/gi)||[]).length>=2],
["Concession (admittedly, granted, while it is true…)",/\b(admittedly|granted|while it is true|it is true that|that said|be that as it may)\b/i],
["Mise en relief (What…is, It is… that, inversion)",/\bwhat\b[^.]{3,60}\bis\b|\bit is\b[^.]{2,40}\bthat\b|\b(never|rarely|seldom|not only|little) (have|has|had|do|does|did|is|was|are)\b/i],
["Nominalisation riche (8 noms en -tion, -ment, -ity, -ness…)",t=>(t.match(/\b\w{4,}(tion|sion|ment|ity|ness|ance|ence)s?\b/gi)||[]).length>=8]],
model:"It is tempting to blame mass tourism for everything that is wrong with the places we love: crowded old towns, soaring rents and the slow disappearance of local shops. Admittedly, these concerns are well founded. In cities such as Venice or Barcelona, the concentration of visitors in a few neighbourhoods has arguably transformed residential areas into open-air museums.\n\nThat said, what is often overlooked is the extent to which entire regions depend on tourism for their survival. In many rural or island communities, it provides employment, funds the preservation of heritage and justifies investment in infrastructure that residents themselves benefit from. Never has travel been so accessible, and this democratisation is, by and large, a positive development.\n\nThe problem, then, is less tourism itself than its mismanagement. Where authorities have introduced visitor caps, seasonal pricing or restrictions on short-term rentals, the pressure on residents tends to ease without a dramatic loss of revenue.\n\nIn conclusion, mass tourism does harm when it is left unregulated, but it would be simplistic to conclude that it does more harm than good. The real question is whether destinations have the political will to shape it rather than merely endure it."}
];
