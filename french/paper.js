// The official DELF B1 sample paper (France Éducation international, "Sujet démo B1 tout public 02"),
// taught part by part. Texts and questions are quoted from the candidate booklet. The booklet has no audio,
// transcripts or answer key, so listening answers are not given; reading answers are worked out from the texts.
const PAPER = {
  name: "DELF B1 tout public · sample paper 2 (Sujet démo B1TP 02)",
  source: "France Éducation international, official sample papers page: france-education-international.fr › DELF tout public › Niveau B1 › Exemples de sujets",
  parts: [
  {
    id: "p0", title: "How the exam works", en: "Read this first",
    intro: `<table>
      <tr><th>Part</th><th>Time</th><th>Points</th></tr>
      <tr><td><b>Compréhension de l'oral</b> (listening): 3 recordings, each played twice</td><td>about 25 min</td><td>25</td></tr>
      <tr><td><b>Compréhension des écrits</b> (reading): 3 texts</td><td>45 min</td><td>25</td></tr>
      <tr><td><b>Production écrite</b> (writing): one text, 160 words minimum</td><td>45 min</td><td>25</td></tr>
      <tr><td><b>Production orale</b> (speaking): interview, role play, your opinion on a document</td><td>15 min + 10 min to prepare</td><td>25</td></tr></table>
      <p>The first three are done together in one sitting (1 h 55 in this paper). You pass with <b>50/100</b>, with at least <b>5/25 in every part</b>.</p>
      <div class="tip">Each part below goes sentence by sentence: tap a French line to hear it, tap a word chip to hear it, and tap ✎ to write it on the notepad.</div>`,
    lines: [
      { f: "Cochez la bonne réponse.", e: "Tick the right answer.", g: [["cochez", "tick (cocher = to tick)"], ["la bonne réponse", "the right answer"]] },
      { f: "Lisez les questions. Écoutez le document puis répondez.", e: "Read the questions. Listen to the recording, then answer.", g: [["lisez", "read (lire)"], ["écoutez", "listen (écouter)"], ["puis", "then"], ["répondez", "answer (répondre)"]] },
      { f: "Vrai ou faux ?", e: "True or false?", g: [["vrai", "true"], ["faux", "false"]] },
      { f: "Il y a deux écoutes.", e: "You hear it twice.", g: [["une écoute", "a listening, one play"]] }
    ]
  },
  {
    id: "p1", title: "Listening · exercise 1", en: "A conversation about a party",
    intro: `<p>You hear a phone conversation between <b>Célia</b> and <b>Lilian</b>. You get time to read the questions first: use it to underline the key word in each question, so you know exactly what to listen for.</p>
      <div class="tip">I couldn't get the official recording or its answers, so this part teaches the questions. Learn every word here and you'll recognise them when you hear them.</div>`,
    lines: [
      { f: "Qu'est-ce que Célia va fêter ?", e: "What is Célia going to celebrate?", g: [["fêter", "to celebrate"], ["va fêter", "is going to celebrate (futur proche)"]],
        o: ["Son diplôme.", "Son mariage.", "Son anniversaire."], oe: ["Her degree.", "Her wedding.", "Her birthday."], tip: "Listen for: diplôme, mariage, anniversaire, or a number of years (« mes 30 ans »)." },
      { f: "Il y aura seulement quelques amis à la fête parce que...", e: "There will only be a few friends at the party because...", g: [["il y aura", "there will be (futur of il y a)"], ["seulement", "only"], ["quelques", "a few"], ["la fête", "the party"]],
        o: ["la maison est petite.", "beaucoup ne sont pas disponibles.", "Célia veut avoir le temps de discuter avec chacun."], oe: ["the house is small.", "many aren't available.", "Célia wants time to talk with each person."], tip: "A « parce que » question: listen for the reason right after « parce que » or « car »." },
      { f: "Lilian va arriver un peu plus tard parce qu'il...", e: "Lilian is going to arrive a bit later because he...", g: [["un peu plus tard", "a bit later"], ["arriver", "to arrive"]],
        o: ["va manger chez ses parents.", "doit s'occuper de ses enfants.", "travaille une partie du week-end."], oe: ["is going to eat at his parents'.", "has to look after his children.", "works part of the weekend."], tip: "s'occuper de = to take care of (lesson 6)." },
      { f: "Lilian accepte de venir à la fête parce qu'il...", e: "Lilian agrees to come to the party because he...", g: [["accepter de", "to agree to"], ["venir", "to come"]],
        o: ["adore la montagne.", "est très proche de Célia.", "souhaite découvrir la région."], oe: ["loves the mountains.", "is very close to Célia.", "wants to discover the area."], tip: "proche de = close to (a friend); découvrir = to discover." },
      { f: "Le repas de la fête sera préparé par...", e: "The party meal will be prepared by...", g: [["le repas", "the meal"], ["sera préparé", "will be prepared (passive, futur)"], ["par", "by"]],
        o: ["Célia.", "tout le monde.", "un restaurateur."], oe: ["Célia.", "everyone.", "a caterer / restaurant owner."], tip: "tout le monde = everyone (not « the whole world »)." },
      { f: "Pour sa fête, Célia espère...", e: "For her party, Célia hopes...", g: [["espérer", "to hope"], ["qu'il fera beau", "that the weather will be nice"]],
        o: ["qu'il fera beau.", "qu'elle aura un beau cadeau.", "que tous ses amis viendront."], oe: ["that the weather will be nice.", "that she'll get a nice present.", "that all her friends will come."], tip: "il fera beau = futur of il fait beau; un cadeau = a present." }
    ]
  },
  {
    id: "p2", title: "Listening · exercise 2", en: "Radio: a charity called Un regard pour toi",
    intro: `<p>A radio report about <b>Hayette</b> and her association <b>Un regard pour toi</b>, which helps <b>malvoyants</b> (people with poor eyesight) buy clothes. Key words to know before you listen: <span class="say" data-say="une association">une association</span> (a charity), <span class="say" data-say="un bénévole">un bénévole</span> (a volunteer), <span class="say" data-say="les vêtements">les vêtements</span> (clothes).</p>
      <div class="tip">Official audio and answers weren't available to me, so no answers here: practise the questions and the vocabulary.</div>`,
    lines: [
      { f: "Grâce à Un regard pour toi, les personnes malvoyantes peuvent acheter leurs vêtements...", e: "Thanks to Un regard pour toi, people with poor eyesight can buy their clothes...", g: [["grâce à", "thanks to"], ["malvoyant", "visually impaired"], ["acheter", "to buy"], ["les vêtements", "clothes"]],
        o: ["accompagnées par un bénévole.", "dans des magasins spécialisés.", "sur le site internet de l'association."], oe: ["accompanied by a volunteer.", "in specialist shops.", "on the charity's website."] },
      { f: "Hayette trouve que les employés des magasins sont trop...", e: "Hayette finds that shop staff are too...", g: [["trouver que", "to think that"], ["les employés", "the staff"], ["trop", "too"]],
        o: ["curieux.", "occupés.", "désagréables."], oe: ["curious.", "busy.", "unpleasant."] },
      { f: "Grâce à l'association, Hayette...", e: "Thanks to the charity, Hayette...", g: [["s'habiller", "to get dressed, to dress"], ["dépenser", "to spend (money)"]],
        o: ["a de nouveaux amis.", "s'habille de manière différente.", "dépense moins d'argent pour s'habiller."], oe: ["has new friends.", "dresses differently.", "spends less money on clothes."] },
      { f: "Les collègues d'Hayette...", e: "Hayette's colleagues...", g: [["les collègues", "colleagues"], ["surpris", "surprised"], ["sa façon de", "her way of"]],
        o: ["lui donnent des conseils.", "sont surpris par sa façon de s'habiller.", "veulent savoir où elle trouve ses vêtements."], oe: ["give her advice.", "are surprised by the way she dresses.", "want to know where she finds her clothes."] },
      { f: "Pour les malvoyants, les vêtements permettent de...", e: "For visually impaired people, clothes make it possible to...", g: [["permettre de", "to allow, to make it possible to"], ["la confiance en soi", "self-confidence"], ["s'intégrer", "to fit in"]],
        o: ["développer la confiance en soi.", "s'intégrer professionnellement.", "discuter de la mode avec leurs amis."], oe: ["build self-confidence.", "fit in at work.", "talk about fashion with friends."] },
      { f: "Quel appel lance Hayette ?", e: "What appeal does Hayette make?", g: [["lancer un appel", "to make an appeal, a call for help"]],
        o: ["Elle a besoin de personnes pour l'aider.", "Elle invite les malvoyants à la contacter.", "Elle recherche un local pour l'association."], oe: ["She needs people to help her.", "She invites visually impaired people to contact her.", "She's looking for premises for the charity."] },
      { f: "Quand ils entrent dans l'association, les bénévoles doivent...", e: "When they join the charity, volunteers have to...", g: [["entrer dans", "to join (here)"], ["assister à", "to attend"], ["une réunion", "a meeting"], ["un rendez-vous", "an appointment"]],
        o: ["assister à une présentation de la responsable.", "participer à une réunion avec d'autres membres.", "avoir un rendez-vous téléphonique avec un malvoyant."], oe: ["attend a talk by the person in charge.", "take part in a meeting with other members.", "have a phone appointment with a visually impaired person."], tip: "« assister à » means to attend, not to assist: a classic trap." }
    ]
  },
  {
    id: "p3", title: "Listening · exercise 3", en: "Radio: a company called Baluchon",
    intro: `<p>A radio report about <b>Baluchon</b>, a company run by <b>François Dechy</b> that delivers meals. Words to know: <span class="say" data-say="le déjeuner">le déjeuner</span> (lunch), <span class="say" data-say="livrer">livrer</span> (to deliver), <span class="say" data-say="les salariés">les salariés</span> (employees).</p>
      <div class="tip">No official audio or answers here: learn the questions so you can catch the answers when you hear them.</div>`,
    lines: [
      { f: "La société Baluchon...", e: "The company Baluchon...", g: [["la société", "the company"], ["livrer", "to deliver"], ["la restauration collective", "canteens"]],
        o: ["apporte des repas dans les entreprises.", "propose des cours de cuisine aux salariés.", "livre des produits dans les restaurations collectives."], oe: ["brings meals to companies.", "offers cooking classes to employees.", "delivers food products to canteens."] },
      { f: "Selon François Dechy, le temps que les gens prennent pour manger...", e: "According to François Dechy, the time people take to eat...", g: [["selon", "according to"], ["diminuer", "to go down"], ["augmenter", "to go up"]],
        o: ["diminue.", "est stable.", "augmente."], oe: ["is going down.", "is stable.", "is going up."] },
      { f: "Selon François Dechy, le moment du déjeuner est important pour...", e: "According to him, lunchtime is important for...", g: [["le moment du déjeuner", "lunchtime"], ["en bonne santé", "healthy"]],
        o: ["mieux travailler.", "rester en bonne santé.", "rencontrer ses collègues."], oe: ["working better.", "staying healthy.", "meeting your colleagues."] },
      { f: "François Dechy veut proposer un service...", e: "François Dechy wants to offer a service that is...", g: [["proposer", "to offer"], ["bon marché", "cheap"], ["biologique", "organic"]],
        o: ["rapide.", "biologique.", "bon marché."], oe: ["fast.", "organic.", "cheap."] },
      { f: "François Dechy travaille avec...", e: "François Dechy works with...", g: [["en difficulté", "struggling, in difficulty"], ["les diplômés", "graduates"]],
        o: ["de jeunes étudiants.", "des personnes en difficulté.", "des diplômés de la restauration."], oe: ["young students.", "people who are struggling.", "catering graduates."] },
      { f: "Baluchon est une entreprise qui propose aussi...", e: "Baluchon is a company that also offers...", g: [["une formation", "training"], ["professionnalisant", "that leads to a job"]],
        o: ["des formations professionnalisantes.", "des rencontres avec de grands cuisiniers.", "des cours de lecture et de mathématiques."], oe: ["job training.", "meetings with famous chefs.", "reading and maths classes."] },
      { f: "Quel est l'avantage de la cuisine prêtée par la mairie ? Elle est...", e: "What is the advantage of the kitchen lent by the town hall? It is...", g: [["prêtée", "lent (prêter)"], ["la mairie", "the town hall"], ["équipée", "equipped"]],
        o: ["bien située.", "très grande.", "toute équipée."], oe: ["well located.", "very big.", "fully equipped."] }
    ]
  },
  {
    id: "p4", title: "Reading · exercise 1", en: "Choosing a restaurant in Lyon",
    intro: `<p><b>The situation:</b> « Vous travaillez à Lyon. Vous devez organiser un repas d'affaires avec des clients étrangers. » You work in Lyon and must organise a business meal with foreign clients.</p>
      <p><b>Your four criteria:</b></p>
      <table><tr><td>cuisine de la région de Lyon</td><td>food from the Lyon region</td></tr>
      <tr><td>certains de vos clients ne mangent ni poisson, ni viande</td><td>some clients eat neither fish nor meat</td></tr>
      <tr><td>endroit calme</td><td>a quiet place</td></tr><tr><td>service de qualité</td><td>good service</td></tr></table>
      <p>For each restaurant you tick <b>OUI</b> or <b>NON</b> for each criterion: 16 small answers.</p>
      <div class="tip">Method: read one criterion, then hunt for the matching sentence in each ad. Words like <b>mais</b>, <b>cependant</b> and <b>dommage</b> often hide the NON.</div>`,
    lines: [
      { h: "Au Balcon" },
      { f: "Depuis la salle panoramique de ce restaurant, la vue sur la ville de Lyon est magnifique.", e: "From this restaurant's panoramic room, the view over Lyon is magnificent.", g: [["la salle", "the dining room"], ["la vue", "the view"]] },
      { f: "C'est le cadre idéal pour un dîner romantique, mais c'est aussi un endroit tranquille pour les repas d'affaires.", e: "It's the ideal setting for a romantic dinner, but it's also a quiet place for business meals.", g: [["le cadre", "the setting"], ["tranquille", "quiet"], ["un repas d'affaires", "a business meal"]], ans: "Lieu calme: OUI (« endroit tranquille »)." },
      { f: "La cuisine est classique et à base de produits régionaux.", e: "The food is classic and made with regional products.", g: [["à base de", "made with"], ["régional", "regional"]], ans: "Cuisine régionale: OUI." },
      { f: "Le menu « tout légumes » est très apprécié des personnes qui ne mangent ni viande, ni poisson.", e: "The 'all vegetables' menu is popular with people who eat neither meat nor fish.", g: [["les légumes", "vegetables"], ["apprécié", "liked"], ["ni ... ni", "neither ... nor"]], ans: "Sans viande ni poisson: OUI." },
      { f: "Le menu « tradition » permet de goûter d'excellents produits, comme la truite saumonée, le gâteau…", e: "The 'tradition' menu lets you taste excellent products, such as salmon trout, the cake... (the rest of this sentence was cut in my copy)", g: [["goûter", "to taste"], ["la truite", "trout"]] },
      { f: "Les serveurs sont mal organisés, c'est dommage.", e: "The waiters are badly organised, it's a pity.", g: [["les serveurs", "the waiters"], ["mal", "badly"], ["c'est dommage", "it's a pity"]], ans: "Service de qualité: NON." },
      { h: "Le Bonheur dans l'assiette" },
      { f: "Dans cet établissement bien connu du centre de Lyon, on nous propose une cuisine gourmande pour un excellent…", e: "In this well-known place in central Lyon, they offer us rich, tasty food for an excellent... (the end was cut in my copy; it's about value for money)", g: [["bien connu", "well known"], ["gourmand", "rich and tasty"]] },
      { f: "C'est une très bonne adresse pour les amateurs de viande et de charcuterie.", e: "It's a great place for lovers of meat and cold cuts.", g: [["une adresse", "a place (to go)"], ["les amateurs de", "lovers of"], ["la charcuterie", "cold meats, sausages"]] },
      { f: "Si vous ne mangez que des légumes, ce restaurant n'est pas pour vous !", e: "If you only eat vegetables, this restaurant isn't for you!", g: [["ne ... que", "only"]], ans: "Sans viande ni poisson: NON." },
      { f: "Le chef cuisine des spécialités de la région lyonnaise avec des produits de saison.", e: "The chef cooks specialities from the Lyon region with seasonal produce.", g: [["la région lyonnaise", "the Lyon region"], ["de saison", "seasonal"]], ans: "Cuisine régionale: OUI." },
      { f: "On passe un agréable moment dans ce restaurant même si l'ambiance animée est un peu trop bruyante.", e: "You have a nice time in this restaurant even if the lively atmosphere is a bit too noisy.", g: [["animé", "lively"], ["bruyant", "noisy"], ["même si", "even if"]], ans: "Lieu calme: NON." },
      { f: "Un lieu plutôt réservé aux repas en famille ou entre amis.", e: "A place more for family meals or meals with friends.", g: [["plutôt", "rather, more"]] },
      { f: "Les serveurs sont sympas et très attentionnés.", e: "The waiters are friendly and very attentive.", g: [["sympa", "friendly, nice"], ["attentionné", "attentive"]], ans: "Service de qualité: OUI." },
      { h: "Le Lyon exotique" },
      { f: "La cuisine proposée par Luis, un jeune cuisinier brésilien, est authentique et 100 % faite maison.", e: "The food by Luis, a young Brazilian cook, is authentic and 100% homemade.", g: [["un cuisinier", "a cook"], ["fait maison", "homemade"]] },
      { f: "Deux types de plats sont proposés : des plats typiques de Lyon et des plats de son pays d'origine.", e: "Two kinds of dishes are offered: typical Lyon dishes and dishes from his home country.", g: [["un plat", "a dish"], ["typique", "typical"], ["le pays d'origine", "home country"]], ans: "Cuisine régionale: OUI (« plats typiques de Lyon »)." },
      { f: "Au menu : saucisson lyonnais mais aussi gratin de patates douces ou plats de légumes colorés.", e: "On the menu: Lyon sausage but also sweet potato gratin or colourful vegetable dishes.", g: [["les patates douces", "sweet potatoes"], ["coloré", "colourful"]], ans: "Sans viande ni poisson: OUI (vegetable dishes)." },
      { f: "C'est délicieux de l'entrée jusqu'au dessert.", e: "It's delicious from starter to dessert.", g: [["l'entrée", "the starter"], ["jusqu'à", "until, up to"]] },
      { f: "En salle, les serveurs sont souriants mais peu efficaces.", e: "In the dining room, the waiters are smiley but not very efficient.", g: [["souriant", "smiling"], ["peu efficace", "not very efficient"]], ans: "Service de qualité: NON (« peu efficaces » after « mais »)." },
      { f: "Si le soleil de Rio arrive jusqu'à Lyon, vous pourrez déguster votre repas en terrasse en écoutant de la samba.", e: "If Rio's sunshine reaches Lyon, you'll be able to enjoy your meal on the terrace listening to samba.", g: [["déguster", "to savour"], ["en écoutant", "while listening"]] },
      { f: "Un lieu un peu trop bruyant surtout en fin de semaine.", e: "A place that's a bit too noisy, especially at the end of the week.", g: [["surtout", "especially"], ["en fin de semaine", "at the weekend"]], ans: "Lieu calme: NON." },
      { h: "Le Piano" },
      { f: "Les deux jeunes cuisiniers du Piano travaillent exclusivement avec des produits frais.", e: "The two young cooks at Le Piano only work with fresh produce.", g: [["exclusivement", "only"], ["frais", "fresh"]] },
      { f: "Vous pourrez découvrir leur cuisine gourmande et naturelle à travers les meilleures recettes lyonnaises.", e: "You can discover their tasty, natural food through the best Lyon recipes.", g: [["à travers", "through"], ["une recette", "a recipe"]], ans: "Cuisine régionale: OUI." },
      { f: "Le menu est imaginé chaque jour en fonction de ce que les chefs trouvent au marché de Lyon.", e: "The menu is created every day depending on what the chefs find at the Lyon market.", g: [["en fonction de", "depending on"], ["le marché", "the market"]] },
      { f: "Ils vous feront goûter, par exemple, du boudin noir aux pommes ou la célèbre saucisse de Lyon.", e: "They'll have you taste, for example, black pudding with apples or the famous Lyon sausage.", g: [["faire goûter", "to let someone taste"], ["célèbre", "famous"]] },
      { f: "Il n'y a cependant pas de plats de légumes à la carte.", e: "However, there are no vegetable dishes on the menu.", g: [["cependant", "however"], ["à la carte", "on the menu"]], ans: "Sans viande ni poisson: NON." },
      { f: "Le service est très professionnel, les serveurs savent conseiller les clients.", e: "The service is very professional; the waiters know how to advise customers.", g: [["conseiller", "to advise"]], ans: "Service de qualité: OUI." },
      { f: "Le restaurant possède un petit salon calme pour les réunions et les dîners privés.", e: "The restaurant has a small quiet room for meetings and private dinners.", g: [["posséder", "to have, to own"], ["un salon", "a small room"]], ans: "Lieu calme: OUI." }
    ],
    quiz: {
      intro: "Now answer the 16 questions yourself. My answers are worked out from the texts above (the booklet has no answer key).",
      rows: [
        ["Au Balcon", [1, 1, 1, 0]], ["Le Bonheur dans l'assiette", [1, 0, 0, 1]], ["Le Lyon exotique", [1, 1, 0, 0]], ["Le Piano", [1, 0, 1, 1]]
      ],
      criteria: ["Cuisine régionale", "Menus sans viande ni poisson", "Lieu calme", "Service de qualité"]
    }
  },
  {
    id: "p5", title: "Reading · exercise 2", en: "Article: is speaking two languages good for children?",
    intro: `<p>An article adapted from 20minutes.fr. Title: <b>« Parler deux langues est-il un atout ou un handicap pour les enfants ? »</b> (Is speaking two languages an advantage or a handicap for children?)</p>
      <div class="tip">The questions follow the order of the text. Questions marked Vrai/Faux are only « vrai » if the text says it clearly.</div>`,
    lines: [
      { h: "Paragraph 1" },
      { f: "En France, un enfant sur cinq naît dans un foyer bilingue.", e: "In France, one child in five is born into a bilingual home.", g: [["un sur cinq", "one in five"], ["naître", "to be born"], ["un foyer", "a home, a household"]] },
      { f: "Il n'y a pas beaucoup de différences dans le développement du langage entre un enfant bilingue et un enfant monolingue.", e: "There isn't much difference in language development between a bilingual child and a monolingual child.", g: [["le développement", "development"], ["le langage", "language (the ability)"]] },
      { f: "« À 24 mois, les enfants connaissent une cinquantaine de mots, souligne Barbara Abdelilah-Bauer, linguiste.", e: "'At 24 months, children know about fifty words,' stresses Barbara Abdelilah-Bauer, a linguist.", g: [["une cinquantaine", "about fifty"], ["souligner", "to stress, to point out"]] },
      { f: "Pour les enfants bilingues, ces mots sont partagés entre les deux langues. »", e: "'For bilingual children, these words are shared between the two languages.'", g: [["partagé", "shared, split"]] },
      { f: "Cette situation pourrait laisser croire qu'il y a un retard dans l'apprentissage d'une des deux langues, mais « quand on étudie le vocabulaire des enfants bilingues et monolingues à trois ans, on trouve le même nombre de mots, en moyenne. »", e: "This could make people think one of the two languages is learnt late, but 'when you study the vocabulary of bilingual and monolingual children at three, you find the same number of words, on average.'", g: [["laisser croire", "to make people think"], ["un retard", "a delay"], ["l'apprentissage", "learning"], ["en moyenne", "on average"]], ans: "Question 1: C (« le même nombre de mots » = as much vocabulary)." },
      { h: "Paragraph 2" },
      { f: "Chaque famille a sa propre expérience du bilinguisme.", e: "Every family has its own experience of bilingualism.", g: [["propre", "own (before a noun)"]] },
      { f: "Ainsi, Johanna, qui est irlandaise et vit à Nantes, témoigne : « En France, si je parle anglais à mon fils, Mathias, il me répond plutôt en français.", e: "So Johanna, who is Irish and lives in Nantes, says: 'In France, if I speak English to my son Mathias, he tends to answer in French.", g: [["ainsi", "so, for example"], ["témoigner", "to tell one's experience"], ["plutôt", "rather, mostly"]] },
      { f: "Ce n'est qu'en Irlande, là où vit ma famille, et au bout de quelques semaines, qu'il fait des phrases en anglais.", e: "It's only in Ireland, where my family lives, and after a few weeks, that he makes sentences in English.", g: [["ce n'est que ... que", "it's only ... that"], ["au bout de", "after (a length of time)"]], ans: "Question 2: Vrai (« au bout de quelques semaines »)." },
      { f: "Lorsqu'il m'arrive de me fâcher contre mon fils, j'utilise spontanément ma langue maternelle.", e: "When I happen to get angry with my son, I naturally use my mother tongue.", g: [["lorsque", "when"], ["il m'arrive de", "I sometimes happen to"], ["se fâcher", "to get angry"], ["la langue maternelle", "mother tongue"]], ans: "Question 3: Vrai." },
      { f: "Je regrette tout de suite après car j'ai peur qu'il associe la langue anglaise à quelque chose de désagréable. »", e: "I regret it straight afterwards because I'm afraid he'll link English with something unpleasant.'", g: [["tout de suite", "straight away"], ["avoir peur que + subjonctif", "to be afraid that"], ["désagréable", "unpleasant"]] },
      { h: "Paragraph 3" },
      { f: "Ibsen est danois.", e: "Ibsen is Danish.", g: [["danois", "Danish"]] },
      { f: "Pour lui, parler sa langue maternelle avec ses filles, c'est surtout transmettre quelque chose de la culture danoise.", e: "For him, speaking his mother tongue with his daughters is above all passing on something of Danish culture.", g: [["surtout", "above all"], ["transmettre", "to pass on"]] },
      { f: "« Je leur apprends des chansons en danois et elles regardent aussi des dessins animés en danois.", e: "'I teach them songs in Danish and they also watch cartoons in Danish.", g: [["apprendre à quelqu'un", "to teach someone"], ["une chanson", "a song"], ["les dessins animés", "cartoons"]], ans: "Question 4: C (songs with their father)." },
      { f: "Mais dans leur vie quotidienne, comme à l'école ou avec leurs copains, c'est clair, c'est le français qui l'emporte.", e: "But in their daily life, at school or with friends, French clearly wins.", g: [["quotidien", "daily"], ["les copains", "friends"], ["l'emporter", "to win, to dominate"]] },
      { f: "Ce n'est vraiment pas simple de transmettre sa langue lorsqu'on n'est pas dans son pays d'origine ! »", e: "It's really not easy to pass on your language when you're not in your home country!'", g: [["simple", "easy"]], ans: "Question 5: Faux (« pas simple »)." },
      { h: "Paragraph 4" },
      { f: "Barbara Abdelilah-Bauer évoque un autre point : « Encore aujourd'hui, certains pensent qu'un enfant élevé dans deux langues différentes réussit moins bien à l'école.", e: "Barbara Abdelilah-Bauer raises another point: 'Even today, some people think that a child raised in two languages does less well at school.", g: [["évoquer", "to mention"], ["élevé", "raised, brought up"], ["réussir moins bien", "to do less well"]], ans: "Question 6: B (worse results at school)." },
      { f: "Ce qui est faux.", e: "Which is false.", g: [["ce qui", "which (refers back)"]] },
      { f: "De plus, les langues n'ont pas la même image dans la société.", e: "What's more, languages don't have the same image in society.", g: [["de plus", "what's more"], ["la société", "society"]] },
      { f: "« Malheureusement, on voit souvent la capacité à parler anglais comme une force, mais pas forcément d'autres langues, regrette Barbara Abdelilah-Bauer.", e: "'Unfortunately, people often see the ability to speak English as a strength, but not necessarily other languages,' Barbara Abdelilah-Bauer regrets.", g: [["malheureusement", "unfortunately"], ["une force", "a strength"], ["pas forcément", "not necessarily"]], ans: "Question 7: B (too much importance given to English)." },
      { f: "Je reçois par exemple des couples franco-espagnols qui n'ont qu'une envie : que leur enfant apprenne l'anglais. »", e: "For example, I see French-Spanish couples who want only one thing: for their child to learn English.'", g: [["recevoir", "to see (clients), to receive"], ["une envie", "a wish, a desire"], ["que + subjonctif", "apprenne = subjonctif of apprendre"]] }
    ],
    mcq: [
      { q: "Selon Barbara Abdelilah-Bauer, vers 3 ans, les enfants bilingues…", o: ["ont tendance à mélanger les deux langues.", "apprennent plus rapidement des mots dans les deux langues.", "possèdent autant de vocabulaire que les enfants monolingues."], a: 2 },
      { q: "En Irlande, le fils de Johanna a besoin de temps pour communiquer en anglais avec sa famille.", o: ["Vrai", "Faux"], a: 0 },
      { q: "Johanna parle plus naturellement l'anglais quand elle est en colère contre son fils.", o: ["Vrai", "Faux"], a: 0 },
      { q: "Les filles d'Ibsen utilisent le danois quand elles...", o: ["discutent en famille.", "jouent avec leurs amis.", "chantent avec leur père."], a: 2 },
      { q: "Au quotidien, il est facile et naturel pour Ibsen de parler danois à ses filles.", o: ["Vrai", "Faux"], a: 1 },
      { q: "Certaines personnes pensent que les enfants bilingues…", o: ["apprennent moins vite.", "ont de moins bons résultats à l'école.", "communiquent moins facilement."], a: 1 },
      { q: "Barbara Abdelilah-Bauer regrette que...", o: ["l'enseignement des langues soit peu varié.", "la société donne trop d'importance à l'anglais.", "les enfants bilingues soient aussi peu accompagnés."], a: 1 }
    ]
  },
  {
    id: "p6", title: "Reading · exercise 3", en: "Article: holiday rentals in city centres",
    intro: `<p>Title: <b>« L'impact des locations saisonnières sur l'immobilier »</b> (the impact of holiday rentals on housing). I could only read a summary of this article, so here are its key words and its exact key sentences, with the seven questions in my own words.</p>`,
    lines: [
      { f: "L'impact des locations saisonnières sur l'immobilier", e: "The impact of holiday rentals on housing", g: [["une location saisonnière", "a holiday rental"], ["l'immobilier", "property, housing"]] },
      { f: "Notre chiffre d'affaires baisse de 10 % chaque année depuis 3 ans.", e: "Our turnover has been falling by 10% every year for 3 years. (a hotel director)", g: [["le chiffre d'affaires", "turnover, sales"], ["baisser", "to fall"], ["depuis 3 ans", "for 3 years"]] },
      { f: "On ne se sent plus chez soi.", e: "We don't feel at home any more. (a resident in Paris)", g: [["se sentir", "to feel"], ["chez soi", "at home"], ["ne ... plus", "no longer"]] },
      { f: "Les rues se remplissent de restaurants chics, de boutiques de souvenirs et de valises à roulettes.", e: "The streets fill up with smart restaurants, souvenir shops and wheeled suitcases.", g: [["se remplir de", "to fill up with"], ["une boutique", "a shop"], ["une valise à roulettes", "a wheeled suitcase"]] },
      { f: "le prix du mètre carré", e: "the price per square metre (it went up)", g: [["le mètre carré", "square metre"]] },
      { f: "la banlieue", e: "the suburbs (residents of central Barcelona move there because it's cheaper)", g: [["la banlieue", "suburbs"]] },
      { f: "les commerces de proximité", e: "local shops (they are disappearing)", g: [["un commerce", "a shop, a business"], ["de proximité", "local, nearby"]] }
    ],
    mcq: [
      { q: "(In my words) True or false: hotel bookings in Europe have risen sharply.", o: ["Vrai", "Faux"], a: 1, why: "The hotel director says his turnover keeps falling." },
      { q: "(In my words) In Barcelona, why do people leave the centre?", o: ["Housing is too expensive.", "Housing is too small.", "It's too noisy."], a: 0, why: "They leave for economic reasons; prices per square metre went up." },
      { q: "(In my words) Why does Yolande find holiday rentals a problem?", o: ["Too many people pass through her building.", "They give the city a bad image.", "They don't bring in enough money."], a: 0, why: "Late arrivals, parties and groups of tourists in her building." },
      { q: "(In my words) Why is Yolande angry?", o: ["She had to pay for building work (a lift).", "Tourists don't say hello.", "The town hall allows too many rentals."], a: 0, why: "A neighbour added a lift for tourists and she had to pay for it." },
      { q: "(In my words) True or false: the rental websites say housing problems in city centres are new.", o: ["Vrai", "Faux"], a: 1, why: "The websites say the problems existed before them." },
      { q: "(In my words) What do city-centre residents regret?", o: ["Local shops are disappearing.", "Neighbours don't help each other.", "Tourists are rude."], a: 0, why: "Shops are replaced by smart restaurants and souvenir shops." },
      { q: "(In my words) True or false: tourists in the centre experience real local neighbourhood life.", o: ["Vrai", "Faux"], a: 1, why: "The local life is disappearing." }
    ]
  },
  {
    id: "p7", title: "Writing", en: "Reply to Louisa (160 words minimum)",
    intro: `<p><b>The task:</b> your French friend <b>Louisa</b> has sent you an e-mail. You reply, give <b>your personal opinion</b> on her topic, and support it with <b>examples from your own experience</b>. At least <b>160 words</b>.</p>
      <div class="tip">Louisa's own message is a picture in the booklet and I couldn't read it, so here is how to answer any e-mail like this, with phrases to trace.</div>
      <table><tr><th>Part</th><th>What to write</th></tr>
      <tr><td>1. Greeting</td><td>Chère Louisa, / Salut Louisa ! Merci pour ton message.<br><i class="gl">Dear Louisa, / Hi Louisa! Thanks for your message.</i></td></tr>
      <tr><td>2. Your opinion</td><td>À mon avis, ... / Je pense que ...<br><i class="gl">In my opinion, ... / I think that ...</i></td></tr>
      <tr><td>3. Reason + example 1</td><td>D'abord, ... Par exemple, l'année dernière, j'ai ...<br><i class="gl">First, ... For example, last year, I ...</i></td></tr>
      <tr><td>4. Reason + example 2</td><td>Ensuite, ... Quand j'étais petit(e), ...<br><i class="gl">Next, ... When I was little, ...</i></td></tr>
      <tr><td>5. The other side</td><td>Cependant, je comprends que ...<br><i class="gl">However, I understand that ...</i></td></tr>
      <tr><td>6. Conclusion + goodbye</td><td>Pour conclure, ... Et toi, qu'en penses-tu ? Bises, (your name)<br><i class="gl">To conclude, ... What about you, what do you think? Love, (your name)</i></td></tr></table>
      <p>Use <b>tu</b> (she's a friend), at least three tenses (présent, passé composé, imparfait or futur), and linking words. Count your words: under 160 loses points.</p>`,
    lines: [
      { f: "Merci pour ton message.", e: "Thanks for your message.", g: [["merci pour", "thanks for"]] },
      { f: "À mon avis, c'est une très bonne idée.", e: "In my opinion it's a very good idea.", g: [["à mon avis", "in my opinion"]] },
      { f: "Par exemple, l'année dernière, j'ai essayé.", e: "For example, last year I tried.", g: [["par exemple", "for example"], ["essayer", "to try"]] },
      { f: "Cependant, je comprends ton point de vue.", e: "However, I understand your point of view.", g: [["cependant", "however"], ["le point de vue", "point of view"]] },
      { f: "Et toi, qu'en penses-tu ?", e: "And you, what do you think about it?", g: [["qu'en penses-tu", "what do you think of it"]] }
    ],
    write: { prompt: "Practise: write your reply to Louisa about a topic of your choice, for example « Faut-il apprendre une langue étrangère à l'école primaire ? » (160 words).", min: 160 }
  },
  {
    id: "p8", title: "Speaking", en: "The three parts of the oral",
    intro: `<p>The sample booklet doesn't include the speaking subjects, so here is the format with practice questions of my own.</p>
      <table><tr><th>Part</th><th>What happens</th></tr>
      <tr><td><b>1. Entretien dirigé</b> (about 2-3 min, no preparation)</td><td>You talk about yourself: studies, work, hobbies, plans.</td></tr>
      <tr><td><b>2. Exercice en interaction</b> (about 3-4 min, no preparation)</td><td>A role play: you solve a problem or convince someone (the examiner plays the other person).</td></tr>
      <tr><td><b>3. Expression d'un point de vue</b> (about 5-7 min, 10 min to prepare)</td><td>You read a short document, say what it's about, give your opinion with examples, then discuss it.</td></tr></table>
      <div class="tip">If you don't understand, say: <span class="say" data-say="Pourriez-vous répéter, s'il vous plaît ?">Pourriez-vous répéter, s'il vous plaît ?</span> It costs nothing.</div>`,
    lines: [
      { f: "Pouvez-vous vous présenter ?", e: "Can you introduce yourself?", g: [["se présenter", "to introduce oneself"]] },
      { f: "Qu'est-ce que vous aimez faire pendant votre temps libre ?", e: "What do you like doing in your free time?", g: [["le temps libre", "free time"]] },
      { f: "Quels sont vos projets pour l'avenir ?", e: "What are your plans for the future?", g: [["l'avenir", "the future"], ["un projet", "a plan"]] },
      { f: "Vous avez acheté un téléphone qui ne marche pas. Vous allez au magasin pour demander un remboursement.", e: "(role play) You bought a phone that doesn't work. You go to the shop to ask for a refund.", g: [["marcher", "to work (a machine)"], ["un remboursement", "a refund"]] },
      { f: "Le document parle de ... Selon moi, ...", e: "The document is about ... In my view, ...", g: [["le document parle de", "the document is about"]] }
    ]
  }
  ]
};
