/* v8 : dictées par niveau. Chaque phrase : [anglais, français]. Ajouter à la fin, ne pas renuméroter (les records sont liés à l'id). */
const DICTEES=[
/* ---------- A1 ---------- */
{id:"D-A1-1",lv:"A1",t:"Je me présente",s:[
["Hello, my name is Emma.","Bonjour, je m'appelle Emma."],
["I am twenty-five years old.","J'ai vingt-cinq ans."],
["I live in a small flat in Paris.","J'habite dans un petit appartement à Paris."],
["I have a brother and a sister.","J'ai un frère et une sœur."],
["I like music and I love cats.","J'aime la musique et j'adore les chats."]]},
{id:"D-A1-2",lv:"A1",t:"Ma journée",s:[
["I get up at seven o'clock.","Je me lève à sept heures."],
["I have breakfast with my family.","Je prends le petit-déjeuner avec ma famille."],
["Then I go to work by bus.","Ensuite, je vais au travail en bus."],
["I finish work at five.","Je finis le travail à cinq heures."],
["In the evening, I watch TV or read a book.","Le soir, je regarde la télé ou je lis un livre."]]},
{id:"D-A1-3",lv:"A1",t:"Au café",s:[
["Good morning! Can I help you?","Bonjour ! Je peux vous aider ?"],
["Yes, I'd like a coffee, please.","Oui, je voudrais un café, s'il vous plaît."],
["Do you want milk and sugar?","Vous voulez du lait et du sucre ?"],
["Just milk, thank you.","Juste du lait, merci."],
["That's three pounds, please.","Ça fait trois livres, s'il vous plaît."]]},
{id:"D-A1-4",lv:"A1",t:"Ma ville",s:[
["There is a big park near my house.","Il y a un grand parc près de chez moi."],
["There are two supermarkets and a cinema.","Il y a deux supermarchés et un cinéma."],
["The station is on the left.","La gare est à gauche."],
["My favourite shop is next to the bank.","Mon magasin préféré est à côté de la banque."],
["I love my town because it is quiet.","J'adore ma ville parce qu'elle est calme."]]},
/* ---------- A2 ---------- */
{id:"D-A2-1",lv:"A2",t:"Le week-end dernier",s:[
["Last weekend, I visited my grandparents.","Le week-end dernier, j'ai rendu visite à mes grands-parents."],
["We had lunch in a nice restaurant.","Nous avons déjeuné dans un bon restaurant."],
["In the afternoon, we walked by the river.","L'après-midi, nous nous sommes promenés au bord de la rivière."],
["It was sunny but a bit cold.","Il faisait beau mais un peu froid."],
["I came home late on Sunday evening.","Je suis rentré tard le dimanche soir."]]},
{id:"D-A2-2",lv:"A2",t:"À l'hôtel",s:[
["Good evening, I have a reservation for two nights.","Bonsoir, j'ai une réservation pour deux nuits."],
["Could I have a room with a view of the sea?","Pourrais-je avoir une chambre avec vue sur la mer ?"],
["Breakfast is served from seven to ten.","Le petit-déjeuner est servi de sept à dix heures."],
["The lift is at the end of the corridor.","L'ascenseur est au bout du couloir."],
["Please leave your key at reception when you go out.","Merci de laisser votre clé à la réception quand vous sortez."]]},
{id:"D-A2-3",lv:"A2",t:"Mon travail",s:[
["I work as a nurse in a big hospital.","Je travaille comme infirmière dans un grand hôpital."],
["I usually start at eight in the morning.","D'habitude, je commence à huit heures du matin."],
["Sometimes I work at night, which is quite tiring.","Parfois je travaille la nuit, ce qui est assez fatigant."],
["My colleagues are friendly and helpful.","Mes collègues sont sympathiques et serviables."],
["I love my job because I help people every day.","J'adore mon travail parce que j'aide des gens tous les jours."]]},
{id:"D-A2-4",lv:"A2",t:"Faire les courses",s:[
["We need some bread, a few eggs and some cheese.","Il nous faut du pain, quelques œufs et du fromage."],
["How much are these apples?","Combien coûtent ces pommes ?"],
["They're cheaper than last week.","Elles sont moins chères que la semaine dernière."],
["I didn't buy any meat today.","Je n'ai pas acheté de viande aujourd'hui."],
["Can I pay by card, please?","Je peux payer par carte, s'il vous plaît ?"]]},
/* ---------- B1 ---------- */
{id:"D-B1-1",lv:"B1",t:"Un souvenir d'enfance",s:[
["When I was a child, I used to spend every summer at the seaside.","Quand j'étais enfant, je passais tous les étés au bord de la mer."],
["One day, while I was swimming, I saw a dolphin.","Un jour, pendant que je nageais, j'ai vu un dauphin."],
["I was so surprised that I shouted to my parents.","J'étais si surpris que j'ai crié pour appeler mes parents."],
["Nobody believed me at first.","Personne ne m'a cru au début."],
["I have never forgotten that moment.","Je n'ai jamais oublié ce moment."]]},
{id:"D-B1-2",lv:"B1",t:"Apprendre une langue",s:[
["I have been learning English for two years.","J'apprends l'anglais depuis deux ans."],
["At first, I found the pronunciation really difficult.","Au début, je trouvais la prononciation vraiment difficile."],
["Now I can understand most films without subtitles.","Maintenant, je comprends la plupart des films sans sous-titres."],
["If I practise every day, I will soon be fluent.","Si je pratique tous les jours, je parlerai bientôt couramment."],
["My advice is simple: don't be afraid of making mistakes.","Mon conseil est simple : n'aie pas peur de faire des erreurs."]]},
{id:"D-B1-3",lv:"B1",t:"Un e-mail à un ami",s:[
["Thanks for your message, it was lovely to hear from you.","Merci pour ton message, ça m'a fait plaisir d'avoir de tes nouvelles."],
["I'm going to visit London next month with my sister.","Je vais visiter Londres le mois prochain avec ma sœur."],
["Would you like to meet for dinner one evening?","Est-ce que tu voudrais qu'on se retrouve pour dîner un soir ?"],
["We haven't booked a hotel yet, so we're quite flexible.","Nous n'avons pas encore réservé d'hôtel, donc nous sommes assez flexibles."],
["Let me know when you're free.","Dis-moi quand tu es libre."]]},
{id:"D-B1-4",lv:"B1",t:"Rester en forme",s:[
["Doctors say that we should walk at least thirty minutes a day.","Les médecins disent que nous devrions marcher au moins trente minutes par jour."],
["Too much sugar is bad for your health.","Trop de sucre est mauvais pour la santé."],
["I've stopped drinking coffee in the evening.","J'ai arrêté de boire du café le soir."],
["Since then, I've been sleeping much better.","Depuis, je dors beaucoup mieux."],
["Getting enough sleep is just as important as eating well.","Dormir assez est tout aussi important que bien manger."]]},
/* ---------- B2 ---------- */
{id:"D-B2-1",lv:"B2",t:"Le télétravail",s:[
["Working from home has become much more common in recent years.","Le télétravail est devenu beaucoup plus courant ces dernières années."],
["Many employees say they are more productive without long journeys.","Beaucoup de salariés disent être plus productifs sans longs trajets."],
["However, some people feel isolated and miss their colleagues.","Cependant, certaines personnes se sentent isolées et leurs collègues leur manquent."],
["If companies had known this earlier, they would have changed their rules.","Si les entreprises l'avaient su plus tôt, elles auraient changé leurs règles."],
["The best solution is probably a mix of both.","La meilleure solution est probablement un mélange des deux."]]},
{id:"D-B2-2",lv:"B2",t:"Un voyage raté",s:[
["By the time we arrived at the airport, our flight had already left.","Le temps qu'on arrive à l'aéroport, notre vol était déjà parti."],
["We had been stuck in traffic for over an hour.","Nous étions coincés dans les embouteillages depuis plus d'une heure."],
["The airline told us that the next flight was fully booked.","La compagnie nous a dit que le vol suivant était complet."],
["We were offered a hotel room and a meal voucher.","On nous a offert une chambre d'hôtel et un bon pour un repas."],
["Looking back, it is quite a funny story.","Avec le recul, c'est une histoire assez drôle."]]},
{id:"D-B2-3",lv:"B2",t:"L'environnement",s:[
["Plastic waste is one of the biggest problems facing our oceans.","Les déchets plastiques sont l'un des plus grands problèmes de nos océans."],
["Millions of tonnes are thrown away every year.","Des millions de tonnes sont jetées chaque année."],
["Some countries have banned single-use bags.","Certains pays ont interdit les sacs à usage unique."],
["Although progress has been made, there is still a long way to go.","Bien que des progrès aient été faits, il reste encore beaucoup à faire."],
["Everyone can help by recycling and buying less.","Chacun peut aider en recyclant et en achetant moins."]]},
{id:"D-B2-4",lv:"B2",t:"Un entretien d'embauche",s:[
["Thank you for inviting me to this interview.","Merci de m'avoir invité à cet entretien."],
["I have been working in customer service for six years.","Je travaille dans le service client depuis six ans."],
["I'm used to dealing with difficult situations calmly.","J'ai l'habitude de gérer calmement les situations difficiles."],
["What I enjoy most is solving problems for people.","Ce que j'aime le plus, c'est résoudre les problèmes des gens."],
["I would be delighted to join your team.","Je serais ravi de rejoindre votre équipe."]]},
/* ---------- C1 ---------- */
{id:"D-C1-1",lv:"C1",t:"Les réseaux sociaux",s:[
["Never before have we been so connected, and yet so lonely.","Jamais nous n'avons été aussi connectés, et pourtant aussi seuls."],
["Social media platforms are designed to keep us scrolling for as long as possible.","Les réseaux sociaux sont conçus pour nous faire défiler le plus longtemps possible."],
["Critics argue that this affects our ability to concentrate.","Les critiques affirment que cela nuit à notre capacité de concentration."],
["Admittedly, these tools also allow us to stay in touch with distant friends.","Certes, ces outils nous permettent aussi de rester en contact avec des amis lointains."],
["What matters is how consciously we use them.","Ce qui compte, c'est la manière consciente dont nous les utilisons."]]},
{id:"D-C1-2",lv:"C1",t:"Une réunion importante",s:[
["Should you have any questions, please do not hesitate to contact me.","Si vous avez des questions, n'hésitez pas à me contacter."],
["The board has decided to postpone the launch until further notice.","Le conseil a décidé de reporter le lancement jusqu'à nouvel ordre."],
["Having reviewed the figures, we believe the risks are too high.","Après avoir examiné les chiffres, nous pensons que les risques sont trop élevés."],
["It is essential that every department submit its budget by Friday.","Il est indispensable que chaque service soumette son budget d'ici vendredi."],
["I would rather we discussed this face to face.","Je préférerais que nous en discutions en personne."]]},
{id:"D-C1-3",lv:"C1",t:"Les villes de demain",s:[
["By 2050, two thirds of the world's population will be living in cities.","D'ici 2050, deux tiers de la population mondiale vivront en ville."],
["Urban planners will have to rethink transport, housing and green spaces.","Les urbanistes devront repenser les transports, le logement et les espaces verts."],
["Not only do cars pollute, but they also take up a huge amount of space.","Non seulement les voitures polluent, mais elles prennent aussi énormément de place."],
["Many cities are therefore investing heavily in cycle lanes.","Beaucoup de villes investissent donc massivement dans les pistes cyclables."],
["The challenge is to make cities greener without making them more expensive.","Le défi est de rendre les villes plus vertes sans les rendre plus chères."]]},
{id:"D-C1-4",lv:"C1",t:"La science du sommeil",s:[
["Scientists have long been fascinated by the question of why we sleep.","Les scientifiques sont fascinés depuis longtemps par la question de savoir pourquoi nous dormons."],
["Recent research suggests that sleep helps the brain to clear away waste.","Des recherches récentes suggèrent que le sommeil aide le cerveau à éliminer ses déchets."],
["People who are deprived of sleep tend to make poorer decisions.","Les personnes privées de sommeil ont tendance à prendre de moins bonnes décisions."],
["Were we to sleep an extra hour, many of us would feel noticeably better.","Si nous dormions une heure de plus, beaucoup d'entre nous se sentiraient nettement mieux."],
["Yet in a busy world, sleep is often the first thing we sacrifice.","Pourtant, dans un monde pressé, le sommeil est souvent la première chose que nous sacrifions."]]},
/* ---------- C2 ---------- */
{id:"D-C2-1",lv:"C2",t:"L'art de la nuance",s:[
["The British are notorious for saying one thing and meaning quite another.","Les Britanniques sont connus pour dire une chose et en penser une tout autre."],
["When a colleague describes your proposal as brave, you would be well advised to reconsider it.","Quand un collègue qualifie ta proposition de courageuse, tu ferais bien de la reconsidérer."],
["Such understatement can be baffling to newcomers.","Cet art de l'euphémisme peut déconcerter les nouveaux venus."],
["Far from being dishonest, it is a way of preserving harmony.","Loin d'être malhonnête, c'est une façon de préserver l'harmonie."],
["Mastering it is arguably the final step towards true fluency.","Le maîtriser est sans doute la dernière étape vers une vraie aisance."]]},
{id:"D-C2-2",lv:"C2",t:"Un discours",s:[
["Ladies and gentlemen, it is with great pleasure that I welcome you here tonight.","Mesdames et messieurs, c'est avec un grand plaisir que je vous accueille ici ce soir."],
["Little did we know, ten years ago, how far this project would take us.","Nous étions loin de nous douter, il y a dix ans, du chemin que ce projet nous ferait parcourir."],
["Had it not been for your unwavering support, none of this would have been possible.","Sans votre soutien sans faille, rien de tout cela n'aurait été possible."],
["We have weathered storms, overcome setbacks and learned from our mistakes.","Nous avons traversé des tempêtes, surmonté des revers et appris de nos erreurs."],
["Please join me in raising a glass to the next chapter.","Je vous invite à lever votre verre au prochain chapitre."]]},
{id:"D-C2-3",lv:"C2",t:"L'intelligence artificielle",s:[
["Few technologies have sparked as much enthusiasm and anxiety in equal measure.","Peu de technologies ont suscité autant d'enthousiasme que d'inquiétude."],
["Proponents claim that it will revolutionise medicine and education.","Ses partisans affirment qu'elle va révolutionner la médecine et l'éducation."],
["Sceptics, on the other hand, warn of widespread job losses.","Les sceptiques, en revanche, mettent en garde contre des pertes d'emplois massives."],
["The truth, as is often the case, probably lies somewhere in between.","La vérité, comme souvent, se situe probablement quelque part entre les deux."],
["What is beyond doubt is that we can no longer afford to ignore it.","Ce qui ne fait aucun doute, c'est que nous ne pouvons plus nous permettre de l'ignorer."]]},
{id:"D-C2-4",lv:"C2",t:"Le goût de la lecture",s:[
["Reading fiction is not merely a pastime; it is an exercise in empathy.","Lire des romans n'est pas qu'un passe-temps ; c'est un exercice d'empathie."],
["By inhabiting the minds of others, we come to understand perspectives unlike our own.","En habitant l'esprit des autres, nous finissons par comprendre des points de vue différents des nôtres."],
["It is hardly surprising, then, that avid readers tend to be more tolerant.","Il n'est donc guère surprenant que les grands lecteurs aient tendance à être plus tolérants."],
["Nevertheless, the habit is in decline among younger generations.","Néanmoins, cette habitude est en déclin chez les jeunes générations."],
["Reversing that trend may prove to be one of the quiet challenges of our age.","Inverser cette tendance pourrait s'avérer l'un des défis discrets de notre époque."]]}
];
