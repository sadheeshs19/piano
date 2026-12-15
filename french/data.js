// Course content for Français B1. Every lesson: short teaching cards, words to hear and trace, then practice.
// Exercise types: mc (choose), type (write the missing word), listen (hear, then choose), dictee (hear, then write),
// order (put the words in order), read (short text with questions), write (short writing task), speak (say it aloud).
const UNITS = [
{
  id: "u1", title: "Le présent et la routine", en: "Present tense and daily routine", part: "Grammar · Speaking",
  teach: [
    { h: "Le présent: three verb families", html: `
      <p>Most verbs end in <b>-er</b>. Drop -er and add the endings:</p>
      <table><tr><th>parler</th><th></th></tr>
      <tr><td>je parl<b>e</b></td><td>nous parl<b>ons</b></td></tr>
      <tr><td>tu parl<b>es</b></td><td>vous parl<b>ez</b></td></tr>
      <tr><td>il/elle parl<b>e</b></td><td>ils/elles parl<b>ent</b></td></tr></table>
      <p><b>-ir</b> verbs like finir: je finis, nous fin<b>issons</b>, ils fin<b>issent</b>. <b>-re</b> verbs like attendre: j'attends, il attend, nous attendons.</p>
      <div class="tip">The -e, -es and -ent endings are silent. <span class="say" data-say="ils parlent">ils parlent</span> sounds like <span class="say" data-say="il parle">il parle</span>.</div>` },
    { h: "Irregular verbs you need every day", html: `
      <table><tr><th>verb</th><th>je</th><th>nous</th><th>ils</th></tr>
      <tr><td>être</td><td>suis</td><td>sommes</td><td>sont</td></tr>
      <tr><td>avoir</td><td>ai</td><td>avons</td><td>ont</td></tr>
      <tr><td>aller</td><td>vais</td><td>allons</td><td>vont</td></tr>
      <tr><td>faire</td><td>fais</td><td>faisons</td><td>font</td></tr>
      <tr><td>pouvoir</td><td>peux</td><td>pouvons</td><td>peuvent</td></tr>
      <tr><td>vouloir</td><td>veux</td><td>voulons</td><td>veulent</td></tr>
      <tr><td>devoir</td><td>dois</td><td>devons</td><td>doivent</td></tr>
      <tr><td>prendre</td><td>prends</td><td>prenons</td><td>prennent</td></tr></table>` },
    { h: "Verbs with se: the daily routine", html: `
      <p>Routine verbs often have a small pronoun: <b>me, te, se, nous, vous, se</b>.</p>
      <table><tr><td><span class="say" data-say="je me lève">je me lève</span></td><td>I get up</td></tr>
      <tr><td><span class="say" data-say="tu te lèves">tu te lèves</span></td><td>you get up</td></tr>
      <tr><td><span class="say" data-say="elle se lève">elle se lève</span></td><td>she gets up</td></tr>
      <tr><td><span class="say" data-say="nous nous levons">nous nous levons</span></td><td>we get up</td></tr></table>
      <div class="tip">Before a vowel, me/te/se become m'/t'/s': <b>je m'appelle</b>, <b>il s'habille</b>.</div>` }
  ],
  words: [
    ["se réveiller", "to wake up", "Je me réveille à six heures et demie.", "I wake up at half past six."],
    ["se lever", "to get up", "Elle se lève tard le dimanche.", "She gets up late on Sundays."],
    ["se dépêcher", "to hurry", "Dépêche-toi, le tram arrive !", "Hurry up, the tram is coming!"],
    ["d'habitude", "usually", "D'habitude, je prends le bus.", "I usually take the bus."],
    ["le trajet", "the commute, the journey", "Le trajet dure vingt minutes.", "The commute takes twenty minutes."],
    ["l'emploi du temps", "the timetable, the schedule", "Mon emploi du temps est chargé.", "My schedule is busy."],
    ["se coucher", "to go to bed", "Nous nous couchons vers onze heures.", "We go to bed around eleven."],
    ["ensuite", "then, next", "Je prends un café, ensuite je pars.", "I have a coffee, then I leave."]
  ],
  ex: [
    { t: "type", q: "Nous ___ (faire) les courses le samedi.", a: ["faisons"], why: "faire → nous faisons." },
    { t: "type", q: "Ils ___ (aller) au travail en bus.", a: ["vont"], why: "aller → ils vont." },
    { t: "mc", q: "Le matin, je ___ à sept heures.", o: ["me lève", "lève", "se lève", "me lever"], a: 0, why: "With je, the pronoun is me: je me lève." },
    { t: "type", q: "Tu ___ (pouvoir) venir ce soir ?", a: ["peux"], why: "pouvoir → tu peux." },
    { t: "mc", q: "Vous ___ partir maintenant ?", o: ["devez", "doivez", "devons", "doit"], a: 0, why: "devoir → vous devez." },
    { t: "listen", say: "Elle se réveille tôt, mais elle se lève tard.", q: "What does she do?", o: ["She wakes up early but gets up late.", "She wakes up late but gets up early.", "She goes to bed early.", "She leaves late for work."], a: 0, why: "se réveiller = wake up, se lever = get up, tôt = early, tard = late." },
    { t: "order", a: "D'habitude je me couche vers onze heures", en: "I usually go to bed around eleven." },
    { t: "type", q: "Ils ___ (prendre) le métro tous les jours.", a: ["prennent"], why: "prendre → ils prennent (two n)." },
    { t: "dictee", say: "Je prends le bus tous les matins.", en: "I take the bus every morning." },
    { t: "read", title: "La journée de Camille", text: "Camille habite à Bordeaux. En semaine, elle se réveille à six heures et demie, mais elle se lève seulement à sept heures. Elle prend un café, puis elle se dépêche pour attraper le tram. Le trajet dure vingt minutes. Elle travaille dans une agence de voyages. Le soir, elle fait du sport deux fois par semaine. D'habitude, elle se couche vers onze heures, mais le vendredi, elle sort avec des amis.",
      qs: [
        { q: "Comment Camille va-t-elle au travail ?", o: ["En tram", "En bus", "À pied", "En voiture"], a: 0 },
        { q: "Combien de temps dure le trajet ?", o: ["Vingt minutes", "Une demi-heure", "Sept minutes", "Une heure"], a: 0 },
        { q: "Que fait-elle le vendredi soir ?", o: ["Elle sort avec des amis.", "Elle fait du sport.", "Elle se couche tôt.", "Elle travaille tard."], a: 0 }
      ] },
    { t: "speak", fr: "D'habitude, je me lève à sept heures et je prends le bus.", en: "I usually get up at seven and take the bus." }
  ]
},
{
  id: "u2", title: "Le passé composé", en: "Talking about finished events", part: "Grammar · Writing",
  teach: [
    { h: "avoir + past participle", html: `
      <p>Most verbs: <b>avoir</b> in the present + past participle.</p>
      <table><tr><td>parler → <b>parlé</b></td><td>j'ai parlé</td></tr>
      <tr><td>finir → <b>fini</b></td><td>tu as fini</td></tr>
      <tr><td>attendre → <b>attendu</b></td><td>nous avons attendu</td></tr></table>
      <p>Irregular participles to learn by heart: <b>fait, pris, vu, eu, été, dit, mis, lu, bu, pu, voulu, dû, écrit, ouvert</b>.</p>` },
    { h: "être + past participle", html: `
      <p>About 15 verbs of movement or change use <b>être</b>: aller, venir, arriver, partir, entrer, sortir, monter, descendre, naître, mourir, rester, tomber, retourner, rentrer, devenir.</p>
      <p>With être, the participle <b>agrees</b> like an adjective:</p>
      <table><tr><td>il est allé</td><td>elle est allé<b>e</b></td></tr>
      <tr><td>ils sont parti<b>s</b></td><td>elles sont parti<b>es</b></td></tr></table>
      <div class="tip">All verbs with se also use être: <b>je me suis levé(e)</b>, <b>ils se sont levés</b>.</div>` },
    { h: "Negative and time words", html: `
      <p>Ne ... pas goes around avoir or être: <b>je <u>n'</u>ai <u>pas</u> vu</b> le film.</p>
      <table><tr><td>hier</td><td>yesterday</td></tr><tr><td>il y a deux jours</td><td>two days ago</td></tr>
      <tr><td>déjà</td><td>already</td></tr><tr><td>pas encore</td><td>not yet</td></tr></table>` }
  ],
  words: [
    ["hier", "yesterday", "Hier, j'ai travaillé jusqu'à huit heures.", "Yesterday I worked until eight."],
    ["le week-end dernier", "last weekend", "Le week-end dernier, nous sommes allés à la mer.", "Last weekend we went to the seaside."],
    ["il y a deux jours", "two days ago", "Il est arrivé il y a deux jours.", "He arrived two days ago."],
    ["déjà", "already", "Tu as déjà mangé ?", "Have you already eaten?"],
    ["pas encore", "not yet", "Je n'ai pas encore fini.", "I haven't finished yet."],
    ["rater", "to miss (a train, a bus)", "J'ai raté le train de midi.", "I missed the midday train."],
    ["oublier", "to forget", "Elle a oublié son parapluie.", "She forgot her umbrella."],
    ["retrouver", "to meet up with", "J'ai retrouvé des amis au café.", "I met up with friends at the café."]
  ],
  ex: [
    { t: "mc", q: "Hier, nous ___ au cinéma.", o: ["sommes allés", "avons allé", "sommes allé", "allons allés"], a: 0, why: "aller uses être, and the participle agrees with nous: allés." },
    { t: "type", q: "J'ai ___ (prendre) le train de huit heures.", a: ["pris"], why: "prendre → pris." },
    { t: "type", q: "Elle est ___ (partir) très tôt.", a: ["partie"], why: "partir uses être; elle → partie." },
    { t: "mc", q: "Ils se ___ à six heures.", o: ["sont levés", "ont levés", "sont levé", "avons levés"], a: 0, why: "Verbs with se use être, and agree: ils se sont levés." },
    { t: "type", q: "Tu as ___ (voir) ce film ?", a: ["vu"], why: "voir → vu." },
    { t: "mc", q: "Je n'ai ___ fini mon travail. (not yet)", o: ["pas encore", "déjà", "jamais pas", "encore pas"], a: 0, why: "not yet = pas encore." },
    { t: "order", a: "Nous avons raté le train de midi", en: "We missed the midday train." },
    { t: "listen", say: "Le week-end dernier, j'ai retrouvé des amis au café.", q: "When did this happen?", o: ["Last weekend", "Yesterday", "Two days ago", "Next weekend"], a: 0, why: "le week-end dernier = last weekend." },
    { t: "dictee", say: "Elle est arrivée il y a deux jours.", en: "She arrived two days ago." },
    { t: "read", title: "Un e-mail de Thomas", text: "Salut Sarah ! Le week-end dernier, je suis allé à Nantes pour voir mes cousins. Samedi matin, j'ai raté mon train, alors j'ai pris le suivant. Nous avons visité le château et nous avons mangé dans un petit restaurant. Dimanche, il a plu toute la journée, donc nous sommes restés à la maison et nous avons regardé des films. Je suis rentré dimanche soir, fatigué mais content. Et toi, qu'est-ce que tu as fait ? Thomas",
      qs: [
        { q: "Pourquoi Thomas a-t-il pris le train suivant ?", o: ["Il a raté son train.", "Il est arrivé en avance.", "Le train était plein.", "Il a oublié son billet."], a: 0 },
        { q: "Qu'est-ce qu'ils ont fait dimanche ?", o: ["Ils ont regardé des films.", "Ils ont visité le château.", "Ils sont allés au restaurant.", "Ils ont fait du vélo."], a: 0 }
      ] },
    { t: "write", prompt: "Répondez à Thomas : qu'est-ce que vous avez fait le week-end dernier ? (40 mots minimum)", min: 40,
      checks: [
        { label: "A verb with avoir (j'ai mangé, j'ai vu...)", re: "\\b(ai|as|a|avons|avez|ont)\\s+(\\w+é|vu|fait|pris|eu|été|bu|lu|dit|mis|pu|voulu|dû|écrit|fini|dormi|attendu|perdu|répondu)\\b" },
        { label: "A verb with être (je suis allé(e)...)", re: "\\b(suis|es|est|sommes|êtes|sont)\\s+(allée?s?|venue?s?|partie?s?|sortie?s?|restée?s?|rentrée?s?|arrivée?s?|tombée?s?|retournée?s?|montée?s?|descendue?s?)\\b" },
        { label: "A time word (samedi, dimanche, le matin, ensuite...)", re: "\\b(samedi|dimanche|matin|soir|ensuite|puis|après|hier)\\b" }
      ],
      model: "Salut Thomas ! Moi, le week-end dernier, je suis resté chez moi samedi parce qu'il faisait froid. J'ai lu un livre et j'ai regardé une série. Dimanche, je suis sorti avec ma sœur : nous avons marché dans le parc, puis nous avons mangé une crêpe. C'était simple mais très agréable !" }
  ]
},
{
  id: "u3", title: "L'imparfait", en: "Describing the past and habits", part: "Grammar · Reading",
  teach: [
    { h: "How to make the imparfait", html: `
      <p>Take the <b>nous</b> form of the present, drop -ons, add the endings:</p>
      <table><tr><td colspan="2">nous finiss<s>ons</s> → finiss-</td></tr>
      <tr><td>je finiss<b>ais</b></td><td>nous finiss<b>ions</b></td></tr>
      <tr><td>tu finiss<b>ais</b></td><td>vous finiss<b>iez</b></td></tr>
      <tr><td>il finiss<b>ait</b></td><td>ils finiss<b>aient</b></td></tr></table>
      <p>Only one exception: <b>être → ét-</b> (j'étais, nous étions).</p>` },
    { h: "Imparfait or passé composé?", html: `
      <table><tr><th>Imparfait</th><th>Passé composé</th></tr>
      <tr><td>Background, description, weather, feelings</td><td>One finished action</td></tr>
      <tr><td>Habits: <i>tous les jours, souvent</i></td><td>An event at a moment: <i>un jour, tout à coup</i></td></tr>
      <tr><td>Il <b>faisait</b> beau.</td><td>Le téléphone <b>a sonné</b>.</td></tr></table>
      <p><span class="say" data-say="Je lisais quand le téléphone a sonné.">Je lisais quand le téléphone a sonné.</span> The reading was going on (imparfait), the ring interrupted it (passé composé).</p>` }
  ],
  words: [
    ["autrefois", "in the past, formerly", "Autrefois, il n'y avait pas de supermarché ici.", "In the past there was no supermarket here."],
    ["quand j'étais petit", "when I was little", "Quand j'étais petit, j'habitais à la campagne.", "When I was little I lived in the countryside."],
    ["souvent", "often", "Nous allions souvent chez nos grands-parents.", "We often went to our grandparents'."],
    ["tout à coup", "suddenly", "Tout à coup, il a commencé à pleuvoir.", "Suddenly it started to rain."],
    ["pendant que", "while", "Pendant que je cuisinais, il est rentré.", "While I was cooking, he came home."],
    ["le souvenir", "the memory", "C'est un bon souvenir.", "It's a good memory."],
    ["grandir", "to grow up", "J'ai grandi dans une petite ville.", "I grew up in a small town."],
    ["à cette époque", "at that time", "À cette époque, on écrivait des lettres.", "At that time people wrote letters."]
  ],
  ex: [
    { t: "type", q: "Quand j'étais petit, je ___ (jouer) au foot tous les jours.", a: ["jouais"], why: "A habit in the past: imparfait, je jouais." },
    { t: "type", q: "Nous ___ (être) très contents.", a: ["étions"], why: "être → ét- : nous étions." },
    { t: "mc", q: "Je lisais quand le téléphone ___.", o: ["a sonné", "sonnait", "sonne", "a sonnait"], a: 0, why: "The ring is the event that interrupts: passé composé." },
    { t: "mc", q: "À cette époque, il ___ à Marseille.", o: ["habitait", "est habité", "habitera", "habitez"], a: 0, why: "A situation in the past: imparfait." },
    { t: "type", q: "Il faisait beau et les enfants ___ (jouer) dans le parc.", a: ["jouaient"], why: "Description of the scene: imparfait, ils jouaient." },
    { t: "mc", q: "Tout à coup, la lumière ___.", o: ["s'est éteinte", "s'éteignait", "s'éteint", "éteignait"], a: 0, why: "tout à coup = one sudden event: passé composé." },
    { t: "order", a: "Pendant que je cuisinais il est rentré", en: "While I was cooking, he came home." },
    { t: "listen", say: "Autrefois, nous allions à la mer chaque été.", q: "What does it mean?", o: ["In the past we went to the sea every summer.", "We will go to the sea this summer.", "We went to the sea once last summer.", "We never go to the sea in summer."], a: 0, why: "allions = imparfait, a habit; chaque été = every summer." },
    { t: "dictee", say: "Quand j'étais petite, j'avais un chat.", en: "When I was little I had a cat." },
    { t: "read", title: "Un souvenir d'enfance", text: "Quand j'étais petit, j'habitais dans un petit village à la montagne. L'hiver, il faisait très froid et il neigeait souvent. Tous les matins, je marchais vingt minutes pour aller à l'école. Un jour, pendant que je marchais, j'ai vu un renard au bord du chemin. J'ai eu peur et j'ai couru jusqu'à l'école ! Aujourd'hui, j'habite en ville, mais je garde un très bon souvenir de cette époque.",
      qs: [
        { q: "Comment allait-il à l'école ?", o: ["À pied", "En bus", "À vélo", "En voiture"], a: 0 },
        { q: "Qu'est-ce qui s'est passé un jour ?", o: ["Il a vu un renard.", "Il est tombé dans la neige.", "Il a raté l'école.", "Il s'est perdu."], a: 0 },
        { q: "Quel temps faisait-il l'hiver ?", o: ["Il faisait froid et il neigeait.", "Il faisait chaud.", "Il pleuvait tout le temps.", "Il y avait du vent."], a: 0 }
      ] }
  ]
},
{
  id: "u4", title: "Le futur", en: "Plans and the future", part: "Grammar · Listening",
  teach: [
    { h: "Futur proche: aller + infinitive", html: `
      <p>For something soon or planned: <b>je vais partir</b>, <b>nous allons manger</b>.</p>
      <div class="tip">Negative: je <b>ne</b> vais <b>pas</b> partir.</div>` },
    { h: "Futur simple", html: `
      <p>Infinitive + <b>-ai, -as, -a, -ons, -ez, -ont</b> (for -re verbs, drop the e: prendre → prendr-).</p>
      <table><tr><td>je parler<b>ai</b></td><td>nous parler<b>ons</b></td></tr><tr><td>tu parler<b>as</b></td><td>vous parler<b>ez</b></td></tr><tr><td>il parler<b>a</b></td><td>ils parler<b>ont</b></td></tr></table>
      <p>Irregular stems: <b>ser-</b> (être), <b>aur-</b> (avoir), <b>ir-</b> (aller), <b>fer-</b> (faire), <b>pourr-</b>, <b>voudr-</b>, <b>devr-</b>, <b>viendr-</b>, <b>verr-</b>, <b>saur-</b>, <b>faudr-</b> (il faudra).</p>
      <div class="tip">After <b>quand</b> about the future, French uses the future: <b>Quand je serai à Paris, je t'appellerai.</b></div>` }
  ],
  words: [
    ["demain", "tomorrow", "Demain, je commencerai à huit heures.", "Tomorrow I'll start at eight."],
    ["l'année prochaine", "next year", "L'année prochaine, nous déménagerons.", "Next year we'll move house."],
    ["un projet", "a plan, a project", "Quels sont tes projets pour l'été ?", "What are your plans for the summer?"],
    ["bientôt", "soon", "À bientôt !", "See you soon!"],
    ["dans deux semaines", "in two weeks", "Je partirai dans deux semaines.", "I'll leave in two weeks."],
    ["réussir", "to succeed, to pass", "Tu réussiras ton examen.", "You will pass your exam."],
    ["un jour", "one day", "Un jour, je vivrai au bord de la mer.", "One day I'll live by the sea."],
    ["prévoir", "to plan, to expect", "Qu'est-ce que tu as prévu ce soir ?", "What have you planned for tonight?"]
  ],
  ex: [
    { t: "type", q: "Demain, j'___ (aller) à Paris.", a: ["irai"], why: "aller → ir- : j'irai." },
    { t: "type", q: "Nous ___ (avoir) le temps la semaine prochaine.", a: ["aurons"], why: "avoir → aur- : nous aurons." },
    { t: "mc", q: "Quand tu ___ à Lyon, appelle-moi.", o: ["seras", "es", "étais", "serais"], a: 0, why: "quand + future meaning → futur simple: tu seras." },
    { t: "type", q: "Ils ___ (faire) un voyage l'année prochaine.", a: ["feront"], why: "faire → fer- : ils feront." },
    { t: "mc", q: "Je ___ partir dans cinq minutes.", o: ["vais", "vas", "irai", "allais"], a: 0, why: "Futur proche: je vais + infinitive." },
    { t: "type", q: "Vous ___ (pouvoir) venir samedi ?", a: ["pourrez"], why: "pouvoir → pourr- : vous pourrez." },
    { t: "order", a: "Un jour nous vivrons à la campagne", en: "One day we will live in the countryside." },
    { t: "listen", say: "Dans deux semaines, elle commencera un nouveau travail.", q: "What will happen?", o: ["She will start a new job in two weeks.", "She started a new job two weeks ago.", "She will leave her job tomorrow.", "She works two weeks a month."], a: 0, why: "dans deux semaines = in two weeks; commencera = will start." },
    { t: "dictee", say: "Nous verrons bien demain.", en: "We'll see tomorrow." },
    { t: "read", title: "Une grande nouvelle", text: "Chère Léa, j'ai une grande nouvelle : l'année prochaine, je partirai six mois au Canada pour un stage ! Je travaillerai dans une entreprise à Montréal. Je prendrai l'avion en septembre et je reviendrai en mars. Avant de partir, je vais prendre des cours d'anglais, parce que là-bas, on parle les deux langues. Quand je serai installée, tu pourras venir me voir ! Bises, Emma",
      qs: [
        { q: "Combien de temps Emma restera-t-elle au Canada ?", o: ["Six mois", "Un an", "Deux mois", "Trois semaines"], a: 0 },
        { q: "Que va-t-elle faire avant de partir ?", o: ["Prendre des cours d'anglais", "Acheter un appartement", "Apprendre à conduire", "Chercher un travail"], a: 0 }
      ] }
  ]
},
{
  id: "u5", title: "Le conditionnel", en: "Being polite, giving advice, imagining", part: "Grammar · Speaking",
  teach: [
    { h: "Making the conditionnel", html: `
      <p>Future stem + imparfait endings: <b>-ais, -ais, -ait, -ions, -iez, -aient</b>.</p>
      <table><tr><td>vouloir → je <b>voudrais</b></td><td>I would like</td></tr>
      <tr><td>aimer → j'<b>aimerais</b></td><td>I would love</td></tr>
      <tr><td>pouvoir → <b>pourriez</b>-vous ... ?</td><td>could you ... ?</td></tr>
      <tr><td>devoir → tu <b>devrais</b></td><td>you should</td></tr></table>` },
    { h: "Advice and hypotheses with si", html: `
      <p>Advice: <b>À ta place, je</b> + conditionnel. <i>À ta place, je prendrais le train.</i></p>
      <table><tr><th>Si + ...</th><th>then ...</th></tr>
      <tr><td>Si + présent (real)</td><td>futur: Si tu viens, nous <b>serons</b> contents.</td></tr>
      <tr><td>Si + imparfait (imagined)</td><td>conditionnel: Si j'avais le temps, je <b>voyagerais</b>.</td></tr></table>
      <div class="tip">Never put the conditionnel right after si: ~~si j'aurais~~ → si j'avais.</div>` }
  ],
  words: [
    ["j'aimerais", "I would like / love", "J'aimerais vivre au bord de la mer.", "I'd love to live by the sea."],
    ["à ta place", "if I were you", "À ta place, je dormirais plus.", "If I were you, I'd sleep more."],
    ["un conseil", "a piece of advice", "Je peux te donner un conseil ?", "Can I give you some advice?"],
    ["si j'avais", "if I had", "Si j'avais une voiture, je partirais.", "If I had a car, I'd leave."],
    ["il vaudrait mieux", "it would be better", "Il vaudrait mieux partir tôt.", "It would be better to leave early."],
    ["un rêve", "a dream", "C'est mon rêve depuis toujours.", "It's always been my dream."],
    ["le temps libre", "free time", "Je n'ai pas beaucoup de temps libre.", "I don't have much free time."],
    ["souhaiter", "to wish", "Je vous souhaite une bonne journée.", "I wish you a good day."]
  ],
  ex: [
    { t: "type", q: "Je ___ (vouloir) un café, s'il vous plaît.", a: ["voudrais"], why: "Polite request: je voudrais." },
    { t: "mc", q: "Si j'avais de l'argent, je ___ autour du monde.", o: ["voyagerais", "voyagerai", "voyageais", "voyage"], a: 0, why: "si + imparfait → conditionnel." },
    { t: "mc", q: "Si tu viens, nous ___ contents.", o: ["serons", "serions", "étions", "soyons"], a: 0, why: "si + présent → futur." },
    { t: "type", q: "À ta place, je ___ (parler) au professeur.", a: ["parlerais"], why: "À ta place + conditionnel." },
    { t: "type", q: "Tu ___ (devoir) dormir plus.", a: ["devrais"], why: "Advice: tu devrais." },
    { t: "mc", q: "___-vous m'aider, s'il vous plaît ?", o: ["Pourriez", "Pourrions", "Pourrais", "Pourrait"], a: 0, why: "vous → pourriez." },
    { t: "order", a: "Si j'avais plus de temps j'apprendrais le piano", en: "If I had more time, I would learn the piano." },
    { t: "listen", say: "À ta place, je prendrais le train.", q: "What is the speaker doing?", o: ["Giving advice: take the train.", "Saying they took the train.", "Asking for a train ticket.", "Saying the train is late."], a: 0, why: "À ta place + conditionnel = advice." },
    { t: "dictee", say: "J'aimerais vivre au bord de la mer.", en: "I'd love to live by the sea." },
    { t: "speak", fr: "Pourriez-vous répéter, s'il vous plaît ?", en: "Could you repeat that, please? (very useful in the speaking exam)" },
    { t: "write", prompt: "Un ami veut apprendre le français. Donnez-lui trois conseils. (40 mots minimum)", min: 40,
      checks: [
        { label: "tu devrais / vous devriez", re: "\\b(devrais|devriez)\\b" },
        { label: "à ta place / à votre place", re: "\\bà (ta|votre) place\\b" },
        { label: "il vaudrait mieux or si + imparfait", re: "(vaudrait mieux|\\bsi (j'|tu |il |on |nous |vous )?\\w+(ais|ait|ions|iez|aient)\\b)" }
      ],
      model: "Salut ! Tu veux apprendre le français, c'est génial. D'abord, tu devrais écouter des podcasts en français tous les jours. Ensuite, à ta place, je regarderais des séries avec les sous-titres en français. Enfin, il vaudrait mieux parler avec des gens, même si tu fais des erreurs. Bon courage !" }
  ]
},
{
  id: "u6", title: "Les pronoms le, lui, y, en", en: "Avoiding repetition", part: "Grammar",
  teach: [
    { h: "Direct and indirect pronouns", html: `
      <table><tr><th>replaces</th><th>pronoun</th><th>example</th></tr>
      <tr><td>a thing/person (no à)</td><td>le, la, l', les</td><td>Tu vois Paul ? Je <b>le</b> vois.</td></tr>
      <tr><td>à + person</td><td>lui, leur</td><td>Tu parles à Léa ? Je <b>lui</b> parle.</td></tr>
      <tr><td>à + place or thing</td><td>y</td><td>Tu vas à la banque ? J'<b>y</b> vais.</td></tr>
      <tr><td>de + thing, or a quantity</td><td>en</td><td>Tu as des frères ? J'<b>en</b> ai deux.</td></tr></table>` },
    { h: "Where the pronoun goes", html: `
      <p>Before the verb: <b>je le vois</b>. In the passé composé, before avoir/être: <b>je l'ai vu</b>.</p>
      <p>With two verbs, before the infinitive: <b>je vais lui téléphoner</b>.</p>
      <div class="tip">Two pronouns together: <b>le/la/les</b> come before <b>lui/leur</b>: Je <b>le lui</b> ai prêté (I lent it to him/her).</div>` }
  ],
  words: [
    ["prêter", "to lend", "Tu peux me prêter ton stylo ?", "Can you lend me your pen?"],
    ["emprunter", "to borrow", "J'ai emprunté un livre à la bibliothèque.", "I borrowed a book from the library."],
    ["téléphoner à", "to phone", "Je téléphone à ma mère le dimanche.", "I phone my mother on Sundays."],
    ["penser à", "to think about", "Je pense souvent à mes vacances.", "I often think about my holidays."],
    ["avoir besoin de", "to need", "J'ai besoin d'aide.", "I need help."],
    ["s'occuper de", "to take care of", "Elle s'occupe de son jardin.", "She takes care of her garden."],
    ["rendre", "to give back", "Je te rends ton livre demain.", "I'll give you your book back tomorrow."],
    ["parler de", "to talk about", "On parle de quoi ?", "What are we talking about?"]
  ],
  ex: [
    { t: "mc", q: "Tu vois Paul ce soir ? Oui, je ___ vois.", o: ["le", "lui", "en", "y"], a: 0, why: "voir quelqu'un (no à) → le." },
    { t: "mc", q: "Tu téléphones à ta sœur ? Oui, je ___ téléphone.", o: ["lui", "la", "y", "en"], a: 0, why: "téléphoner à + person → lui." },
    { t: "mc", q: "Tu vas à la banque ? Oui, j'___ vais.", o: ["y", "en", "la", "lui"], a: 0, why: "à + place → y." },
    { t: "mc", q: "Tu as des frères ? Oui, j'___ ai deux.", o: ["en", "y", "les", "leur"], a: 0, why: "A quantity → en." },
    { t: "type", q: "Tu parles à tes parents ? Oui, je ___ parle souvent.", a: ["leur"], why: "parler à + several people → leur." },
    { t: "type", q: "Tu penses à ton examen ? Oui, j'___ pense tous les jours.", a: ["y"], why: "penser à + thing → y." },
    { t: "mc", q: "Le livre ? Je ___ ai rendu hier.", o: ["l'", "lui", "en", "y"], a: 0, why: "rendre le livre → l'ai rendu." },
    { t: "order", a: "Je le lui ai prêté", en: "I lent it to him." },
    { t: "listen", say: "Du pain ? Oui, j'en ai acheté ce matin.", q: "What did the person buy this morning?", o: ["Bread", "Milk", "Nothing", "Cheese"], a: 0, why: "en replaces du pain." },
    { t: "dictee", say: "Je lui ai téléphoné hier soir.", en: "I phoned him/her last night." }
  ]
},
{
  id: "u7", title: "Qui, que, où, dont", en: "Joining sentences · Housing", part: "Grammar · Reading",
  teach: [
    { h: "The four relative pronouns", html: `
      <table><tr><th>word</th><th>replaces</th><th>example</th></tr>
      <tr><td><b>qui</b></td><td>the subject (a verb follows)</td><td>La femme <b>qui</b> parle est ma voisine.</td></tr>
      <tr><td><b>que</b></td><td>the object (a subject follows)</td><td>Le livre <b>que</b> je lis est super.</td></tr>
      <tr><td><b>où</b></td><td>a place or a time</td><td>La ville <b>où</b> je suis né. Le jour <b>où</b> ...</td></tr>
      <tr><td><b>dont</b></td><td>de + something</td><td>Le film <b>dont</b> on parle (parler <b>de</b>).</td></tr></table>
      <div class="tip">Quick test: after <b>qui</b> comes a verb, after <b>que</b> comes a person or noun.</div>` }
  ],
  words: [
    ["un quartier", "a neighbourhood", "J'habite dans un quartier calme.", "I live in a quiet neighbourhood."],
    ["le logement", "housing, accommodation", "Trouver un logement est difficile.", "Finding housing is difficult."],
    ["un colocataire", "a flatmate", "Mon colocataire cuisine très bien.", "My flatmate cooks very well."],
    ["le loyer", "the rent", "Le loyer est trop cher pour moi.", "The rent is too expensive for me."],
    ["déménager", "to move house", "Nous déménageons en juin.", "We're moving in June."],
    ["bruyant", "noisy", "La rue est très bruyante le soir.", "The street is very noisy in the evening."],
    ["une annonce", "an advert, a listing", "J'ai lu une annonce sur internet.", "I read a listing online."],
    ["meublé", "furnished", "L'appartement est meublé.", "The flat is furnished."]
  ],
  ex: [
    { t: "mc", q: "C'est la ville ___ je suis née.", o: ["où", "que", "qui", "dont"], a: 0, why: "A place → où." },
    { t: "mc", q: "Le livre ___ je lis est passionnant.", o: ["que", "qui", "où", "dont"], a: 0, why: "je follows → que." },
    { t: "mc", q: "La femme ___ parle est ma voisine.", o: ["qui", "que", "dont", "où"], a: 0, why: "A verb follows → qui." },
    { t: "mc", q: "C'est le film ___ tout le monde parle.", o: ["dont", "que", "qui", "où"], a: 0, why: "parler de → dont." },
    { t: "type", q: "J'ai un colocataire ___ cuisine très bien.", a: ["qui"], why: "cuisine is a verb → qui." },
    { t: "type", q: "L'appartement ___ j'ai visité est trop cher.", a: ["que"], why: "j' follows → que." },
    { t: "order", a: "Le quartier où j'habite est très calme", en: "The neighbourhood where I live is very quiet." },
    { t: "listen", say: "Je cherche un appartement qui n'est pas trop bruyant.", q: "What is the person looking for?", o: ["A flat that is not too noisy", "A flat that is not too expensive", "A noisy area with bars", "A flatmate who is quiet"], a: 0, why: "bruyant = noisy." },
    { t: "dictee", say: "Le loyer est trop cher pour moi.", en: "The rent is too expensive for me." },
    { t: "read", title: "Annonce : colocation à Lille", text: "Nous sommes deux étudiants et nous cherchons un ou une colocataire pour un grand appartement dans un quartier calme, près de la gare. La chambre, qui fait 14 m², est meublée. Le loyer est de 420 euros par mois, charges comprises. Nous cherchons quelqu'un qui est propre, qui aime cuisiner et qui ne fume pas. La chambre est libre à partir du 1er février.",
      qs: [
        { q: "Combien coûte la chambre ?", o: ["420 euros par mois, charges comprises", "420 euros sans les charges", "14 euros par jour", "1 200 euros par mois"], a: 0 },
        { q: "Quand est-ce qu'on peut s'installer ?", o: ["À partir du 1er février", "Tout de suite", "En septembre", "Le 14 février"], a: 0 },
        { q: "Quel colocataire cherchent-ils ?", o: ["Quelqu'un de propre qui ne fume pas", "Quelqu'un qui a une voiture", "Un étudiant en cuisine", "Quelqu'un qui travaille la nuit"], a: 0 }
      ] }
  ]
},
{
  id: "u8", title: "Donner son opinion", en: "Opinions for the writing and speaking tests", part: "Writing · Speaking",
  teach: [
    { h: "Saying what you think", html: `
      <table><tr><td><span class="say" data-say="À mon avis">À mon avis</span>, ...</td><td>In my opinion</td></tr>
      <tr><td>Selon moi, ... / Pour moi, ...</td><td>For me</td></tr>
      <tr><td>Je pense que / Je trouve que ...</td><td>I think that</td></tr>
      <tr><td>Je suis d'accord avec ...</td><td>I agree with</td></tr>
      <tr><td>Je ne suis pas d'accord.</td><td>I disagree.</td></tr></table>` },
    { h: "Building an argument (the B1 plan)", html: `
      <p>The DELF B1 writing and speaking tests ask for your <b>opinion with examples</b>. A simple plan:</p>
      <table><tr><td>1. Introduction</td><td>Aujourd'hui, beaucoup de gens ... À mon avis, ...</td></tr>
      <tr><td>2. For</td><td>D'un côté, ... Par exemple, ...</td></tr>
      <tr><td>3. Against</td><td>De l'autre côté, ... Cependant, ...</td></tr>
      <tr><td>4. Conclusion</td><td>Pour conclure, je pense que ...</td></tr></table>
      <div class="tip">Give a real example from your life each time: it is worth points.</div>` }
  ],
  words: [
    ["à mon avis", "in my opinion", "À mon avis, c'est une bonne idée.", "In my opinion it's a good idea."],
    ["selon moi", "for me, in my view", "Selon moi, le sport est essentiel.", "In my view sport is essential."],
    ["je suis d'accord", "I agree", "Je suis d'accord avec toi.", "I agree with you."],
    ["un avantage", "an advantage", "Le premier avantage, c'est le prix.", "The first advantage is the price."],
    ["un inconvénient", "a drawback", "Il y a un inconvénient : c'est loin.", "There's one drawback: it's far."],
    ["d'un côté", "on the one hand", "D'un côté, c'est pratique.", "On the one hand it's practical."],
    ["de l'autre côté", "on the other hand", "De l'autre côté, c'est cher.", "On the other hand it's expensive."],
    ["par exemple", "for example", "Par exemple, je travaille chez moi.", "For example, I work from home."]
  ],
  ex: [
    { t: "mc", q: "Which phrase gives your opinion?", o: ["À mon avis", "Il y a deux jours", "Pas encore", "Tout à coup"], a: 0, why: "à mon avis = in my opinion." },
    { t: "mc", q: "To introduce the other side of the argument, you say...", o: ["De l'autre côté", "D'habitude", "Ensuite", "Bientôt"], a: 0, why: "d'un côté ... de l'autre côté = on one hand ... on the other." },
    { t: "type", q: "Je ne suis pas ___ avec cette idée. (I disagree)", a: ["d'accord"], why: "être d'accord = to agree." },
    { t: "mc", q: "Le télétravail a un gros ___ : on est souvent seul.", o: ["inconvénient", "avantage", "conseil", "souvenir"], a: 0, why: "Being alone is a drawback: un inconvénient." },
    { t: "order", a: "Selon moi les réseaux sociaux ont des avantages", en: "In my view social media have advantages." },
    { t: "listen", say: "D'un côté, c'est pratique. De l'autre côté, c'est assez cher.", q: "What does the speaker say?", o: ["It's practical but quite expensive.", "It's cheap and practical.", "It's neither practical nor cheap.", "It's expensive so it's practical."], a: 0, why: "pratique = practical, cher = expensive." },
    { t: "dictee", say: "À mon avis, c'est une très bonne idée.", en: "In my opinion it's a very good idea." },
    { t: "read", title: "Forum : apprendre une langue avec une application ?", text: "Hugo : À mon avis, c'est une excellente idée. D'un côté, c'est pratique : on peut apprendre partout, dans le bus ou pendant la pause. De plus, c'est souvent gratuit. Nadia : Je ne suis pas d'accord. Selon moi, une application ne remplace pas un professeur. On apprend des mots, mais on ne parle pas vraiment. Le principal inconvénient, c'est qu'on est seul.",
      qs: [
        { q: "Quel avantage Hugo donne-t-il ?", o: ["On peut apprendre partout.", "On parle avec un professeur.", "On rencontre des gens.", "On reçoit un diplôme."], a: 0 },
        { q: "Quelle est l'opinion de Nadia ?", o: ["Une application ne remplace pas un professeur.", "Les applications sont trop chères.", "Elle préfère les livres.", "Elle trouve les applications parfaites."], a: 0 }
      ] },
    { t: "speak", fr: "À mon avis, c'est une bonne idée, parce que c'est pratique.", en: "In my opinion it's a good idea, because it's practical." },
    { t: "write", prompt: "Sur un forum : « Le télétravail, pour ou contre ? » Donnez votre opinion avec des exemples. (80 mots minimum)", min: 80,
      checks: [
        { label: "An opinion phrase (à mon avis, selon moi, je pense que)", re: "(à mon avis|selon moi|je pense que|je trouve que|pour moi)" },
        { label: "Both sides (d'un côté ... de l'autre / cependant / mais)", re: "(de l'autre côté|cependant|pourtant|par contre|mais)" },
        { label: "An example (par exemple)", re: "par exemple" },
        { label: "A conclusion (pour conclure, enfin, en conclusion)", re: "(pour conclure|en conclusion|enfin|finalement)" }
      ],
      model: "Bonjour à tous ! À mon avis, le télétravail a beaucoup d'avantages. D'un côté, on ne perd pas de temps dans les transports. Par exemple, mon trajet dure une heure, donc je gagne deux heures par jour quand je travaille chez moi. De plus, on est souvent plus concentré. De l'autre côté, on peut se sentir seul et on voit moins ses collègues. Pour conclure, je pense que la meilleure solution, c'est de travailler deux ou trois jours par semaine à la maison." }
  ]
},
{
  id: "u9", title: "Les connecteurs", en: "Linking ideas: cause, result, contrast", part: "Writing · Reading",
  teach: [
    { h: "The linking words that earn points", html: `
      <table><tr><th>idea</th><th>words</th></tr>
      <tr><td>cause</td><td>parce que, car, comme, grâce à (+), à cause de (−)</td></tr>
      <tr><td>result</td><td>donc, alors, c'est pourquoi</td></tr>
      <tr><td>contrast</td><td>mais, pourtant, cependant, alors que, même si</td></tr>
      <tr><td>adding</td><td>de plus, en plus, aussi</td></tr>
      <tr><td>purpose</td><td>pour + infinitive</td></tr></table>
      <div class="tip"><b>grâce à</b> is for a good cause, <b>à cause de</b> for a bad one: grâce à toi (thanks to you), à cause de la pluie (because of the rain).</div>` }
  ],
  words: [
    ["cependant", "however", "C'est cher ; cependant, c'est de bonne qualité.", "It's expensive; however, it's good quality."],
    ["pourtant", "yet, even so", "Il est riche, pourtant il n'est pas heureux.", "He's rich, yet he isn't happy."],
    ["donc", "so, therefore", "Il pleut, donc je reste à la maison.", "It's raining, so I'm staying home."],
    ["car", "because, for", "Je suis fatigué car j'ai mal dormi.", "I'm tired because I slept badly."],
    ["grâce à", "thanks to", "J'ai réussi grâce à mon professeur.", "I passed thanks to my teacher."],
    ["à cause de", "because of", "Le train est en retard à cause de la neige.", "The train is late because of the snow."],
    ["même si", "even if", "Je sors, même s'il fait froid.", "I'm going out, even if it's cold."],
    ["de plus", "moreover, what's more", "De plus, c'est gratuit.", "What's more, it's free."]
  ],
  ex: [
    { t: "mc", q: "Il pleut, ___ je prends mon parapluie.", o: ["donc", "car", "pourtant", "même si"], a: 0, why: "A result → donc." },
    { t: "mc", q: "Le vol est annulé ___ la grève.", o: ["à cause de", "grâce à", "parce que", "donc"], a: 0, why: "A bad cause + noun → à cause de." },
    { t: "mc", q: "J'ai trouvé ce travail ___ mon ami.", o: ["grâce à", "à cause de", "car", "cependant"], a: 0, why: "A good cause + noun → grâce à." },
    { t: "mc", q: "Il a beaucoup étudié ; ___, il n'a pas réussi.", o: ["pourtant", "donc", "car", "de plus"], a: 0, why: "Contrast, a surprise → pourtant." },
    { t: "type", q: "Je reste à la maison ___ je suis malade. (because)", a: ["parce que", "car"], why: "Cause + a full sentence → parce que or car." },
    { t: "type", q: "Je vais courir, ___ s'il pleut. (even if)", a: ["même"], why: "even if = même si." },
    { t: "order", a: "Ce restaurant est cher cependant la cuisine est excellente", en: "This restaurant is expensive; however, the food is excellent." },
    { t: "listen", say: "Je suis arrivé en retard à cause des embouteillages.", q: "Why was the person late?", o: ["Because of traffic jams", "Because of the rain", "Thanks to a friend", "Because the train was cancelled"], a: 0, why: "les embouteillages = traffic jams." },
    { t: "dictee", say: "De plus, c'est gratuit pour les étudiants.", en: "What's more, it's free for students." },
    { t: "mc", q: "___ il fait beau, nous mangeons dehors.", o: ["Comme", "Donc", "Pourtant", "Cependant"], a: 0, why: "comme = as/since, at the start of the sentence." }
  ]
},
{
  id: "u10", title: "Le subjonctif", en: "Necessity, wishes, feelings", part: "Grammar",
  teach: [
    { h: "When to use it", html: `
      <p>After expressions of <b>necessity, wish, feeling or doubt</b> + <b>que</b>:</p>
      <table><tr><td>il faut que</td><td>it is necessary that</td></tr><tr><td>je veux que / je souhaite que</td><td>I want / wish that</td></tr>
      <tr><td>je suis content que</td><td>I'm glad that</td></tr><tr><td>bien que, pour que, avant que</td><td>although, so that, before</td></tr></table>
      <div class="tip"><b>Je pense que</b> takes the normal indicative: je pense qu'il <b>a</b> raison. Only <b>je ne pense pas que</b> takes the subjonctif.</div>` },
    { h: "How to make it", html: `
      <p>Take <b>ils</b> in the present, drop -ent, add <b>-e, -es, -e, -ions, -iez, -ent</b>.</p>
      <p>finir → ils finiss<s>ent</s> → que je finiss<b>e</b>, que nous finiss<b>ions</b></p>
      <table><tr><th>irregular</th><th>que je</th><th>que nous</th></tr>
      <tr><td>être</td><td>sois</td><td>soyons</td></tr><tr><td>avoir</td><td>aie</td><td>ayons</td></tr>
      <tr><td>aller</td><td>aille</td><td>allions</td></tr><tr><td>faire</td><td>fasse</td><td>fassions</td></tr>
      <tr><td>pouvoir</td><td>puisse</td><td>puissions</td></tr><tr><td>savoir</td><td>sache</td><td>sachions</td></tr></table>` }
  ],
  words: [
    ["il faut que", "it is necessary that", "Il faut que je parte.", "I have to leave."],
    ["bien que", "although", "Bien qu'il soit tard, je travaille.", "Although it's late, I'm working."],
    ["pour que", "so that", "Je parle lentement pour que tu comprennes.", "I speak slowly so that you understand."],
    ["avant que", "before", "Rentre avant qu'il pleuve.", "Come home before it rains."],
    ["je souhaite que", "I wish that", "Je souhaite que tu réussisses.", "I hope you succeed."],
    ["il est important que", "it is important that", "Il est important que tu sois là.", "It's important that you're there."],
    ["à condition que", "provided that", "Je viens, à condition que tu viennes aussi.", "I'll come, provided you come too."],
    ["jusqu'à ce que", "until", "J'attends jusqu'à ce qu'il arrive.", "I'll wait until he arrives."]
  ],
  ex: [
    { t: "type", q: "Il faut que tu ___ (finir) ce travail.", a: ["finisses"], why: "ils finissent → que tu finisses." },
    { t: "type", q: "Je veux que vous ___ (venir) avec nous.", a: ["veniez"], why: "que vous veniez." },
    { t: "mc", q: "Bien qu'il ___ malade, il travaille.", o: ["soit", "est", "était", "sera"], a: 0, why: "bien que + subjonctif: soit." },
    { t: "type", q: "Il faut que nous ___ (faire) attention.", a: ["fassions"], why: "faire → que nous fassions." },
    { t: "mc", q: "Je pense qu'il ___ raison.", o: ["a", "ait", "avoir", "aie"], a: 0, why: "je pense que → indicative: il a." },
    { t: "type", q: "Il est important que tu ___ (être) à l'heure.", a: ["sois"], why: "être → que tu sois." },
    { t: "order", a: "Il faut que je parte maintenant", en: "I have to leave now." },
    { t: "listen", say: "Je souhaite que tu réussisses ton examen.", q: "What does the speaker say?", o: ["I hope you pass your exam.", "You passed your exam.", "I must pass my exam.", "Your exam is tomorrow."], a: 0, why: "souhaiter que = to wish/hope that." },
    { t: "dictee", say: "Bien qu'il pleuve, nous sortons.", en: "Although it's raining, we're going out." },
    { t: "speak", fr: "Il faut que je fasse mes devoirs ce soir.", en: "I have to do my homework tonight." }
  ]
},
{
  id: "u11", title: "Le travail et la lettre formelle", en: "Work, studies and formal e-mails", part: "Writing · Reading",
  teach: [
    { h: "Tu or vous?", html: `
      <p>Friends and family: <b>tu</b>. Work, shops, strangers, anyone older you don't know: <b>vous</b>. In the exam, if you write to a company or a manager, always use <b>vous</b>.</p>` },
    { h: "The formal e-mail", html: `
      <table><tr><td>Opening</td><td>Madame, Monsieur, (if you don't know the name)</td></tr>
      <tr><td>Why you write</td><td>Je vous écris pour ... / Je me permets de vous contacter car ...</td></tr>
      <tr><td>Asking</td><td>Pourriez-vous m'indiquer ... ? / Je souhaiterais savoir ...</td></tr>
      <tr><td>Before closing</td><td>Je reste à votre disposition pour tout renseignement.</td></tr>
      <tr><td>Closing</td><td>Je vous prie d'agréer, Madame, Monsieur, mes salutations distinguées. (short: Cordialement,)</td></tr></table>` }
  ],
  words: [
    ["un entretien", "an interview", "J'ai un entretien d'embauche lundi.", "I have a job interview on Monday."],
    ["un stage", "an internship", "Je cherche un stage de trois mois.", "I'm looking for a three-month internship."],
    ["postuler", "to apply", "Je souhaite postuler à ce poste.", "I'd like to apply for this job."],
    ["un diplôme", "a degree, a diploma", "J'ai un diplôme en commerce.", "I have a degree in business."],
    ["les compétences", "skills", "Quelles sont vos compétences ?", "What are your skills?"],
    ["une formation", "a training course", "Je suis une formation en informatique.", "I'm doing a course in computing."],
    ["le salaire", "the salary", "Le salaire est intéressant.", "The salary is attractive."],
    ["la lettre de motivation", "the cover letter", "Envoyez votre CV et une lettre de motivation.", "Send your CV and a cover letter."]
  ],
  ex: [
    { t: "mc", q: "You write to a company you don't know. You start with...", o: ["Madame, Monsieur,", "Salut !", "Coucou,", "Cher ami,"], a: 0, why: "Formal opening: Madame, Monsieur," },
    { t: "mc", q: "A polite way to ask a question in a formal e-mail:", o: ["Pourriez-vous m'indiquer les horaires ?", "Dis-moi les horaires.", "Tu as les horaires ?", "Les horaires, c'est quoi ?"], a: 0, why: "Pourriez-vous = conditionnel + vous." },
    { t: "type", q: "Je souhaite ___ à votre offre de stage. (to apply)", a: ["postuler"], why: "postuler à = to apply for." },
    { t: "mc", q: "A short formal ending is...", o: ["Cordialement,", "Bisous,", "À plus !", "Salut,"], a: 0, why: "Cordialement is the short formal ending." },
    { t: "order", a: "Je vous écris pour avoir des informations", en: "I'm writing to you to get some information." },
    { t: "listen", say: "J'ai un entretien d'embauche lundi matin à neuf heures.", q: "What is happening on Monday?", o: ["A job interview at 9", "The start of a training course", "A meeting with a flatmate", "A train to Paris at 9"], a: 0, why: "un entretien d'embauche = a job interview." },
    { t: "dictee", say: "Je reste à votre disposition.", en: "I remain at your disposal." },
    { t: "read", title: "Offre de stage", text: "Agence de communication à Toulouse. Nous recherchons un ou une stagiaire pour une durée de quatre mois, à partir d'avril. Missions : aider l'équipe à préparer des campagnes sur les réseaux sociaux et rédiger des articles. Compétences : bon niveau de français et d'anglais, sens de l'organisation. Le stage est rémunéré 600 euros par mois. Pour postuler, envoyez votre CV et une lettre de motivation à notre responsable, Mme Martin.",
      qs: [
        { q: "Combien de temps dure le stage ?", o: ["Quatre mois", "Six mois", "Un an", "Deux semaines"], a: 0 },
        { q: "Que faut-il envoyer pour postuler ?", o: ["Un CV et une lettre de motivation", "Seulement un diplôme", "Une photo", "Rien, il faut téléphoner"], a: 0 },
        { q: "Quelle compétence est demandée ?", o: ["Le sens de l'organisation", "Savoir conduire", "Parler espagnol", "Savoir cuisiner"], a: 0 }
      ] },
    { t: "speak", fr: "Je vous écris pour postuler à votre offre de stage.", en: "I'm writing to apply for your internship offer." },
    { t: "write", prompt: "Écrivez un e-mail à Mme Martin pour postuler à ce stage. Présentez-vous et posez une question. (80 mots minimum)", min: 80,
      checks: [
        { label: "A formal opening (Madame, ...)", re: "\\bmadame\\b" },
        { label: "Why you write (je vous écris / je souhaite postuler)", re: "(je vous écris|je souhaite postuler|je me permets)" },
        { label: "A polite question (pourriez-vous / je souhaiterais)", re: "(pourriez-vous|je souhaiterais|je voudrais savoir)" },
        { label: "A formal ending (cordialement / salutations)", re: "(cordialement|salutations)" }
      ],
      model: "Madame,\nJe vous écris pour postuler à votre offre de stage de quatre mois. J'ai un diplôme en commerce et je parle français et anglais. J'ai déjà préparé des publications pour les réseaux sociaux d'une petite entreprise, et je suis très organisé. Ce stage m'intéresse beaucoup car je souhaite travailler dans la communication. Pourriez-vous m'indiquer la date exacte du début du stage ? Vous trouverez mon CV en pièce jointe. Je reste à votre disposition pour un entretien.\nCordialement," }
  ]
},
{
  id: "u12", title: "Société et environnement", en: "Topics for the reading and writing tests", part: "Reading · Writing",
  teach: [
    { h: "Talking about society", html: `
      <p>B1 texts often talk about cities, the environment, technology and work. Useful structures:</p>
      <table><tr><td>de plus en plus de</td><td>more and more</td></tr><tr><td>de moins en moins de</td><td>fewer and fewer</td></tr>
      <tr><td>beaucoup de gens pensent que</td><td>many people think that</td></tr><tr><td>il est nécessaire de + infinitive</td><td>it's necessary to</td></tr></table>` },
    { h: "The passive voice", html: `
      <p><b>être + past participle</b> (agrees with the subject):</p>
      <table><tr><td>On recycle les bouteilles.</td><td>→ Les bouteilles <b>sont recyclées</b>.</td></tr>
      <tr><td>La mairie a fermé la rue.</td><td>→ La rue <b>a été fermée</b> par la mairie.</td></tr></table>` }
  ],
  words: [
    ["l'environnement", "the environment", "Il faut protéger l'environnement.", "We must protect the environment."],
    ["le recyclage", "recycling", "Le recyclage est obligatoire ici.", "Recycling is compulsory here."],
    ["les transports en commun", "public transport", "Je prends les transports en commun.", "I take public transport."],
    ["les réseaux sociaux", "social media", "Les jeunes passent du temps sur les réseaux sociaux.", "Young people spend time on social media."],
    ["le gaspillage", "waste, wastefulness", "Le gaspillage alimentaire est un problème.", "Food waste is a problem."],
    ["protéger", "to protect", "Comment protéger la planète ?", "How can we protect the planet?"],
    ["de plus en plus", "more and more", "Il y a de plus en plus de vélos en ville.", "There are more and more bikes in town."],
    ["les habitants", "the residents", "Les habitants sont contents.", "The residents are happy."]
  ],
  ex: [
    { t: "mc", q: "On recycle le papier. → Le papier ___ recyclé.", o: ["est", "a", "sont", "était été"], a: 0, why: "Passive: être + participle." },
    { t: "type", q: "La rue a été ___ (fermer) par la mairie.", a: ["fermée"], why: "Passive, la rue is feminine: fermée." },
    { t: "mc", q: "Il y a ___ voitures électriques. (more and more)", o: ["de plus en plus de", "plus de plus", "beaucoup plus que", "de moins en moins de"], a: 0, why: "de plus en plus de = more and more." },
    { t: "type", q: "Je prends les transports en ___ pour aller au travail.", a: ["commun"], why: "les transports en commun = public transport." },
    { t: "order", a: "Il faut réduire le gaspillage alimentaire", en: "We must reduce food waste." },
    { t: "listen", say: "Depuis l'année dernière, le centre-ville est fermé aux voitures le week-end.", q: "What changed?", o: ["Cars can't enter the city centre at weekends.", "The city centre is closed every day.", "Cars are cheaper since last year.", "Buses are free at weekends."], a: 0, why: "fermé aux voitures = closed to cars; le week-end = at weekends." },
    { t: "dictee", say: "Il est nécessaire de protéger l'environnement.", en: "It is necessary to protect the environment." },
    { t: "read", title: "Un centre-ville sans voitures", text: "Depuis l'année dernière, le centre-ville de notre commune est fermé aux voitures le week-end. Au début, beaucoup de commerçants avaient peur de perdre des clients. Pourtant, les résultats sont positifs : la pollution a baissé et les piétons sont plus nombreux. Cependant, certains habitants qui vivent loin du centre ne sont pas contents, car les bus ne sont pas assez fréquents le dimanche.",
      qs: [
        { q: "Pourquoi les commerçants avaient-ils peur ?", o: ["Ils pensaient perdre des clients.", "Ils devaient fermer le dimanche.", "Les loyers allaient augmenter.", "Il y avait trop de pollution."], a: 0 },
        { q: "Quel est le résultat ?", o: ["Moins de pollution et plus de piétons", "Plus de voitures le week-end", "Moins de magasins", "Plus de bus le dimanche"], a: 0 },
        { q: "Pourquoi certains habitants ne sont-ils pas contents ?", o: ["Il n'y a pas assez de bus le dimanche.", "Le centre est trop bruyant.", "Les magasins sont fermés.", "Il y a trop de voitures."], a: 0 }
      ] },
    { t: "write", prompt: "Votre ville veut interdire les voitures dans le centre. Écrivez sur le forum de la ville pour donner votre opinion, avec des exemples. (160 mots, comme à l'examen)", min: 160,
      checks: [
        { label: "An opinion phrase", re: "(à mon avis|selon moi|je pense que|je trouve que)" },
        { label: "A contrast word (cependant, pourtant, mais, même si)", re: "(cependant|pourtant|même si|alors que|mais)" },
        { label: "A cause or result word (car, parce que, donc, c'est pourquoi)", re: "(car|parce que|donc|c'est pourquoi|grâce à|à cause de)" },
        { label: "An example", re: "par exemple" },
        { label: "A conclusion", re: "(pour conclure|en conclusion|finalement|enfin)" }
      ],
      model: "Bonjour à tous,\nJ'ai lu que la mairie veut interdire les voitures dans le centre-ville. À mon avis, c'est une très bonne idée, mais il faut bien la préparer.\nD'un côté, il y aura moins de pollution et moins de bruit. Par exemple, l'été dernier, je suis allé à Strasbourg : le centre est presque sans voitures et c'est très agréable de se promener. De plus, les commerces peuvent gagner des clients, car les piétons prennent le temps de regarder les vitrines.\nDe l'autre côté, certaines personnes ont vraiment besoin de leur voiture, comme les personnes âgées ou les gens qui habitent loin. C'est pourquoi la ville devrait proposer plus de bus, surtout le soir et le dimanche, et des parkings à l'entrée du centre.\nPour conclure, je suis pour ce projet, à condition que les transports en commun soient plus fréquents. Et vous, qu'en pensez-vous ?" }
  ]
}
];

// Review checkpoints: you must pass these (80%) before the next lessons open.
const CHECKPOINTS = [
  { id: "cp1", after: "u3", covers: ["u1", "u2", "u3"], n: 15, title: "Review 1", en: "Present, passé composé, imparfait" },
  { id: "cp2", after: "u6", covers: ["u1", "u2", "u3", "u4", "u5", "u6"], n: 15, title: "Review 2", en: "Future, conditionnel, pronouns (and earlier)" },
  { id: "cp3", after: "u9", covers: ["u4", "u5", "u6", "u7", "u8", "u9"], n: 15, title: "Review 3", en: "Relatives, opinions, linking words (and earlier)" },
  { id: "cp4", after: "u12", covers: ["u1", "u2", "u3", "u4", "u5", "u6", "u7", "u8", "u9", "u10", "u11", "u12"], n: 20, title: "Final review", en: "Everything, mixed" }
];
