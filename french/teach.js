// Grammar explanations with the English meaning next to every French word, and plain explanations of grammar terms.
// Replaces the teach cards in data.js.
(function(){
const S = fr => `<span class="say" data-say="${fr.replace(/"/g, "&quot;")}">${fr}</span>`;
const G = (fr, en) => `${S(fr)} <i class="gl">${en}</i>`;
// a table row: French (tap to hear) | English
const R = (fr, en) => `<tr><td>${S(fr)}</td><td class="gl">${en}</td></tr>`;
const T = rows => `<table>${rows.map(r => R(r[0], r[1])).join("")}</table>`;
// a grammar word explained in plain English
const W = (word, expl) => `<div class="term"><b>${word}</b> ${expl}</div>`;

const TEACH = {
u1: [
  { h: "Grammar words you'll meet", html: `
    <p>These words come up in every lesson, so here is what each one means.</p>
    ${W("Verb", "= an action or state word: speak, go, be, have. In French: parler, aller, être, avoir.")}
    ${W("Infinitive", "= the basic dictionary form of a verb, 'to ...': parler = to speak. In French it ends in -er, -ir or -re.")}
    ${W("Conjugate", "= change the verb's ending to fit who does it: je parle (I speak), nous parlons (we speak).")}
    ${W("Pronoun", "= a small word that stands for a person or thing: I, you, he, she, we, they, it.")}
    ${W("Regular verb", "= follows the normal pattern, so you can guess every form from the infinitive.")}
    ${W("Irregular verb", "= breaks the pattern, so its forms must be learned by heart (like English go → went).")}
    ${W("Tense", "= the time of the verb: present (I speak), past (I spoke), future (I will speak).")}` },
  { h: "The subject pronouns", html: `
    <p>Every verb needs one of these in front of it.</p>
    ${T([["je", "I (j' before a vowel: j'aime = I love)"], ["tu", "you (one friend or family member)"], ["il", "he (or it, for a masculine thing)"], ["elle", "she (or it, for a feminine thing)"], ["on", "we / people / one (very common when speaking)"], ["nous", "we"], ["vous", "you (polite, or more than one person)"], ["ils", "they (men, or a mixed group)"], ["elles", "they (only women or feminine things)"]])}` },
  { h: "Le présent: three verb families", html: `
    ${W("Le présent", "= the present tense: what happens now or usually (I speak, I'm speaking).")}
    <p>Most verbs end in <b>-er</b>. Drop -er and add the endings. ${G("parler", "to speak")}:</p>
    <table>
    <tr><td>${G("je parle", "I speak")}</td><td>${G("nous parlons", "we speak")}</td></tr>
    <tr><td>${G("tu parles", "you speak")}</td><td>${G("vous parlez", "you speak (polite/plural)")}</td></tr>
    <tr><td>${G("il/elle parle", "he/she speaks")}</td><td>${G("ils/elles parlent", "they speak")}</td></tr></table>
    <p><b>-ir</b> verbs like ${G("finir", "to finish")}: ${G("je finis", "I finish")}, ${G("nous finissons", "we finish")}, ${G("ils finissent", "they finish")}.</p>
    <p><b>-re</b> verbs like ${G("attendre", "to wait")}: ${G("j'attends", "I wait")}, ${G("il attend", "he waits")}, ${G("nous attendons", "we wait")}.</p>
    <div class="tip">The -e, -es and -ent endings are silent. ${G("ils parlent", "they speak")} sounds just like ${G("il parle", "he speaks")}.</div>` },
  { h: "Irregular verbs you need every day", html: `
    <p>These don't follow the pattern, so learn them by heart. Tap any form to hear it.</p>
    <table><tr><th>verb</th><th>je (I)</th><th>nous (we)</th><th>ils (they)</th></tr>
    <tr><td>${G("être", "to be")}</td><td>${G("je suis", "I am")}</td><td>${G("nous sommes", "we are")}</td><td>${G("ils sont", "they are")}</td></tr>
    <tr><td>${G("avoir", "to have")}</td><td>${G("j'ai", "I have")}</td><td>${G("nous avons", "we have")}</td><td>${G("ils ont", "they have")}</td></tr>
    <tr><td>${G("aller", "to go")}</td><td>${G("je vais", "I go")}</td><td>${G("nous allons", "we go")}</td><td>${G("ils vont", "they go")}</td></tr>
    <tr><td>${G("faire", "to do, to make")}</td><td>${G("je fais", "I do")}</td><td>${G("nous faisons", "we do")}</td><td>${G("ils font", "they do")}</td></tr>
    <tr><td>${G("pouvoir", "can, to be able")}</td><td>${G("je peux", "I can")}</td><td>${G("nous pouvons", "we can")}</td><td>${G("ils peuvent", "they can")}</td></tr>
    <tr><td>${G("vouloir", "to want")}</td><td>${G("je veux", "I want")}</td><td>${G("nous voulons", "we want")}</td><td>${G("ils veulent", "they want")}</td></tr>
    <tr><td>${G("devoir", "must, to have to")}</td><td>${G("je dois", "I must")}</td><td>${G("nous devons", "we must")}</td><td>${G("ils doivent", "they must")}</td></tr>
    <tr><td>${G("prendre", "to take")}</td><td>${G("je prends", "I take")}</td><td>${G("nous prenons", "we take")}</td><td>${G("ils prennent", "they take")}</td></tr></table>` },
  { h: "Verbs with se: the daily routine", html: `
    ${W("Reflexive verb", "= a verb you do to yourself. It has se in front of the infinitive: se lever = to get (yourself) up.")}
    <p>The small word changes with the person: ${G("me", "myself")}, ${G("te", "yourself")}, ${G("se", "himself/herself")}, ${G("nous", "ourselves")}, ${G("vous", "yourselves")}, ${G("se", "themselves")}.</p>
    ${T([["je me lève", "I get up"], ["tu te lèves", "you get up"], ["elle se lève", "she gets up"], ["nous nous levons", "we get up"], ["vous vous levez", "you get up (polite/plural)"], ["ils se lèvent", "they get up"]])}
    <div class="tip">Before a vowel, me/te/se become m'/t'/s': ${G("je m'appelle", "my name is (I call myself)")}, ${G("il s'habille", "he gets dressed")}.</div>` }
],
u2: [
  { h: "avoir + past participle", html: `
    ${W("Le passé composé", "= the past tense for one finished action: I spoke, I have spoken.")}
    ${W("Past participle", "= the past form of a verb, like English spoken, finished, waited.")}
    ${W("Auxiliary (helper) verb", "= avoir (to have) or être (to be), put in front of the past participle.")}
    <p>Most verbs: <b>avoir</b> in the present + past participle.</p>
    <table><tr><th>infinitive → participle</th><th>passé composé</th></tr>
    <tr><td>${G("parler", "to speak")} → ${G("parlé", "spoken")}</td><td>${G("j'ai parlé", "I spoke")}</td></tr>
    <tr><td>${G("finir", "to finish")} → ${G("fini", "finished")}</td><td>${G("tu as fini", "you finished")}</td></tr>
    <tr><td>${G("attendre", "to wait")} → ${G("attendu", "waited")}</td><td>${G("nous avons attendu", "we waited")}</td></tr></table>
    <p>Irregular participles to learn by heart:</p>
    ${T([["fait", "done, made (faire)"], ["pris", "taken (prendre)"], ["vu", "seen (voir)"], ["eu", "had (avoir)"], ["été", "been (être)"], ["dit", "said (dire)"], ["mis", "put (mettre)"], ["lu", "read (lire)"], ["bu", "drunk (boire)"], ["pu", "been able (pouvoir)"], ["voulu", "wanted (vouloir)"], ["dû", "had to (devoir)"], ["écrit", "written (écrire)"], ["ouvert", "opened (ouvrir)"]])}` },
  { h: "être + past participle", html: `
    <p>About 15 verbs of movement or change use <b>être</b> (to be) instead of avoir:</p>
    ${T([["aller / venir", "to go / to come"], ["arriver / partir", "to arrive / to leave"], ["entrer / sortir", "to go in / to go out"], ["monter / descendre", "to go up / to go down"], ["naître / mourir", "to be born / to die"], ["rester / tomber", "to stay / to fall"], ["retourner / rentrer", "to go back / to come home"], ["devenir", "to become"]])}
    <p>With être, the participle <b>agrees</b> like an adjective: add <b>-e</b> for a woman, <b>-s</b> for more than one.</p>
    <table>
    <tr><td>${G("il est allé", "he went")}</td><td>${G("elle est allée", "she went")}</td></tr>
    <tr><td>${G("ils sont partis", "they left (men or mixed)")}</td><td>${G("elles sont parties", "they left (women)")}</td></tr></table>
    <div class="tip">All verbs with se also use être: ${G("je me suis levé(e)", "I got up")}, ${G("ils se sont levés", "they got up")}.</div>` },
  { h: "Negative and time words", html: `
    ${W("Negative", "= saying 'not'. French wraps two words around the verb: ne ... pas.")}
    <p>In the passé composé, ne ... pas goes around avoir or être: ${G("je n'ai pas vu le film", "I didn't see the film")}.</p>
    ${T([["hier", "yesterday"], ["il y a deux jours", "two days ago"], ["la semaine dernière", "last week"], ["déjà", "already"], ["pas encore", "not yet"]])}` }
],
u3: [
  { h: "How to make the imparfait", html: `
    ${W("L'imparfait", "= a past tense for what was going on, how things were, or what used to happen: I was reading, it was sunny, I used to play.")}
    <p>Take the <b>nous</b> (we) form of the present, drop -ons, and add the endings. ${G("finir", "to finish")} → ${G("nous finissons", "we finish")} → finiss-</p>
    <table>
    <tr><td>${G("je finissais", "I was finishing")}</td><td>${G("nous finissions", "we were finishing")}</td></tr>
    <tr><td>${G("tu finissais", "you were finishing")}</td><td>${G("vous finissiez", "you were finishing")}</td></tr>
    <tr><td>${G("il finissait", "he was finishing")}</td><td>${G("ils finissaient", "they were finishing")}</td></tr></table>
    <p>Only one exception: <b>être</b> (to be) → ét-: ${G("j'étais", "I was")}, ${G("nous étions", "we were")}.</p>` },
  { h: "Imparfait or passé composé?", html: `
    <table><tr><th>Imparfait</th><th>Passé composé</th></tr>
    <tr><td>Background, description, weather, feelings</td><td>One finished action</td></tr>
    <tr><td>Habits: ${G("tous les jours", "every day")}, ${G("souvent", "often")}</td><td>An event at one moment: ${G("un jour", "one day")}, ${G("tout à coup", "suddenly")}</td></tr>
    <tr><td>${G("Il faisait beau.", "The weather was nice.")}</td><td>${G("Le téléphone a sonné.", "The phone rang.")}</td></tr></table>
    <p>${G("Je lisais quand le téléphone a sonné.", "I was reading when the phone rang.")} The reading was going on (imparfait), and the ring interrupted it (passé composé).</p>` }
],
u4: [
  { h: "Futur proche: aller + infinitive", html: `
    ${W("Le futur proche", "= the near future, like English 'I'm going to ...'. Use aller (to go) + an infinitive.")}
    ${T([["je vais partir", "I'm going to leave"], ["tu vas voir", "you're going to see"], ["nous allons manger", "we're going to eat"], ["ils vont arriver", "they're going to arrive"]])}
    <div class="tip">Negative: ${G("je ne vais pas partir", "I'm not going to leave")}.</div>` },
  { h: "Futur simple", html: `
    ${W("Le futur simple", "= the future tense, like English 'I will ...'.")}
    <p>Infinitive + <b>-ai, -as, -a, -ons, -ez, -ont</b>. For -re verbs, drop the final e: ${G("prendre", "to take")} → prendr-.</p>
    <table>
    <tr><td>${G("je parlerai", "I will speak")}</td><td>${G("nous parlerons", "we will speak")}</td></tr>
    <tr><td>${G("tu parleras", "you will speak")}</td><td>${G("vous parlerez", "you will speak")}</td></tr>
    <tr><td>${G("il parlera", "he will speak")}</td><td>${G("ils parleront", "they will speak")}</td></tr></table>
    <p>Irregular verbs have a special stem (the start of the word):</p>
    ${T([["je serai", "I will be (être)"], ["j'aurai", "I will have (avoir)"], ["j'irai", "I will go (aller)"], ["je ferai", "I will do (faire)"], ["je pourrai", "I will be able (pouvoir)"], ["je voudrai", "I will want (vouloir)"], ["je devrai", "I will have to (devoir)"], ["je viendrai", "I will come (venir)"], ["je verrai", "I will see (voir)"], ["je saurai", "I will know (savoir)"], ["il faudra", "it will be necessary (falloir)"]])}
    <div class="tip">After ${G("quand", "when")} about the future, French uses the future: ${G("Quand je serai à Paris, je t'appellerai.", "When I'm in Paris, I'll call you.")}</div>` }
],
u5: [
  { h: "Making the conditionnel", html: `
    ${W("Le conditionnel", "= the 'would' form: I would like, I could, you should. Used to be polite and for imagined situations.")}
    <p>Future stem + the imparfait endings <b>-ais, -ais, -ait, -ions, -iez, -aient</b>.</p>
    ${T([["je voudrais", "I would like (vouloir)"], ["j'aimerais", "I would love (aimer)"], ["Pourriez-vous ... ?", "Could you ...? (pouvoir, polite)"], ["tu devrais", "you should (devoir)"], ["ce serait", "it would be (être)"], ["nous aurions", "we would have (avoir)"]])}` },
  { h: "Advice and hypotheses with si", html: `
    ${W("Hypothesis", "= an 'if' sentence about something possible or imagined.")}
    <p>Advice: ${G("À ta place, je ...", "If I were you, I would ...")} + conditionnel. ${G("À ta place, je prendrais le train.", "If I were you, I'd take the train.")}</p>
    <table><tr><th>${G("si", "if")} + ...</th><th>then ...</th></tr>
    <tr><td>si + présent (real, possible)</td><td>futur: ${G("Si tu viens, nous serons contents.", "If you come, we'll be happy.")}</td></tr>
    <tr><td>si + imparfait (imagined)</td><td>conditionnel: ${G("Si j'avais le temps, je voyagerais.", "If I had time, I would travel.")}</td></tr></table>
    <div class="tip">Never put the conditionnel right after si: say ${G("si j'avais", "if I had")}, never "si j'aurais".</div>` }
],
u6: [
  { h: "Direct and indirect pronouns", html: `
    ${W("Object pronoun", "= a small word that replaces the thing or person a verb acts on, like English him, her, it, them, there.")}
    <table><tr><th>replaces</th><th>pronoun</th><th>example</th></tr>
    <tr><td>a thing or person (no à)</td><td>${G("le, la, l', les", "him, her, it, them")}</td><td>${G("Tu vois Paul ? Je le vois.", "Do you see Paul? I see him.")}</td></tr>
    <tr><td>à + person</td><td>${G("lui, leur", "to him/her, to them")}</td><td>${G("Tu parles à Léa ? Je lui parle.", "Are you talking to Léa? I'm talking to her.")}</td></tr>
    <tr><td>à + place or thing</td><td>${G("y", "there, to it")}</td><td>${G("Tu vas à la banque ? J'y vais.", "Are you going to the bank? I'm going there.")}</td></tr>
    <tr><td>de + thing, or a quantity</td><td>${G("en", "some, of it, of them")}</td><td>${G("Tu as des frères ? J'en ai deux.", "Do you have brothers? I have two (of them).")}</td></tr></table>` },
  { h: "Where the pronoun goes", html: `
    <p>Before the verb: ${G("je le vois", "I see him/it")}.</p>
    <p>In the passé composé, before avoir or être: ${G("je l'ai vu", "I saw him/it")}.</p>
    <p>With two verbs, before the infinitive: ${G("je vais lui téléphoner", "I'm going to phone him/her")}.</p>
    <div class="tip">Two pronouns together: le/la/les come before lui/leur: ${G("Je le lui ai prêté.", "I lent it to him/her.")}</div>` }
],
u7: [
  { h: "The four relative pronouns", html: `
    ${W("Relative pronoun", "= a linking word like who, which, that, where, that joins two ideas about the same thing into one sentence.")}
    <table><tr><th>word</th><th>use it for</th><th>example</th></tr>
    <tr><td>${G("qui", "who, which, that")}</td><td>the subject (a verb comes next)</td><td>${G("La femme qui parle est ma voisine.", "The woman who is speaking is my neighbour.")}</td></tr>
    <tr><td>${G("que", "that, which, whom")}</td><td>the object (a person or noun comes next)</td><td>${G("Le livre que je lis est super.", "The book (that) I'm reading is great.")}</td></tr>
    <tr><td>${G("où", "where, when")}</td><td>a place or a time</td><td>${G("La ville où je suis né.", "The town where I was born.")}</td></tr>
    <tr><td>${G("dont", "of which, about which, whose")}</td><td>replaces de + something</td><td>${G("Le film dont on parle.", "The film people are talking about (parler de = to talk about).")}</td></tr></table>
    <div class="tip">Quick test: after <b>qui</b> comes a verb, after <b>que</b> comes a person or noun.</div>` }
],
u8: [
  { h: "Saying what you think", html: `
    ${W("Opinion", "= what you think. The DELF B1 asks for your opinion in writing and speaking.")}
    ${T([["À mon avis, ...", "In my opinion, ..."], ["Selon moi, ... / Pour moi, ...", "For me, ..."], ["Je pense que ... / Je trouve que ...", "I think that ..."], ["Je crois que ...", "I believe that ..."], ["Je suis d'accord avec ...", "I agree with ..."], ["Je ne suis pas d'accord.", "I disagree."]])}` },
  { h: "Building an argument (the B1 plan)", html: `
    <p>The DELF B1 writing and speaking tests ask for your <b>opinion with examples</b>. A simple plan:</p>
    <table><tr><th>step</th><th>French</th><th>English</th></tr>
    <tr><td>1. Introduction</td><td>${S("Aujourd'hui, beaucoup de gens ... À mon avis, ...")}</td><td class="gl">Today, many people ... In my opinion, ...</td></tr>
    <tr><td>2. For</td><td>${S("D'un côté, ... Par exemple, ...")}</td><td class="gl">On one hand, ... For example, ...</td></tr>
    <tr><td>3. Against</td><td>${S("D'un autre côté, ... Cependant, ...")}</td><td class="gl">On the other hand, ... However, ...</td></tr>
    <tr><td>4. Conclusion</td><td>${S("Pour conclure, je pense que ...")}</td><td class="gl">To conclude, I think that ...</td></tr></table>
    <div class="tip">Give a real example from your life each time: it is worth points.</div>` }
],
u9: [
  { h: "The linking words that earn points", html: `
    ${W("Connector (linking word)", "= a word that joins ideas: because, so, but, also. Using a few in each answer earns points.")}
    <table><tr><th>idea</th><th>French</th><th>English</th></tr>
    <tr><td>cause</td><td>${S("parce que, car, comme")}</td><td class="gl">because, as, since</td></tr>
    <tr><td>cause</td><td>${S("grâce à")} / ${S("à cause de")}</td><td class="gl">thanks to (good) / because of (bad)</td></tr>
    <tr><td>result</td><td>${S("donc, alors, c'est pourquoi")}</td><td class="gl">so, therefore, that's why</td></tr>
    <tr><td>contrast</td><td>${S("mais, pourtant, cependant")}</td><td class="gl">but, yet, however</td></tr>
    <tr><td>contrast</td><td>${S("alors que, même si")}</td><td class="gl">whereas, even if</td></tr>
    <tr><td>adding</td><td>${S("de plus, en plus, aussi")}</td><td class="gl">what's more, also</td></tr>
    <tr><td>purpose</td><td>${S("pour")} + infinitive</td><td class="gl">(in order) to</td></tr></table>
    <div class="tip">${G("grâce à toi", "thanks to you")} (something good), ${G("à cause de la pluie", "because of the rain")} (something bad).</div>` }
],
u10: [
  { h: "When to use it", html: `
    ${W("Le subjonctif", "= a special verb form used after que when you talk about what is needed, wanted, felt or doubted, not about plain facts.")}
    <p>After expressions of <b>necessity, wish, feeling or doubt</b> + que:</p>
    ${T([["il faut que", "it is necessary that, (someone) must"], ["je veux que / je souhaite que", "I want / I wish that"], ["je suis content que", "I'm glad that"], ["bien que", "although"], ["pour que", "so that"], ["avant que", "before"]])}
    <p>${G("Il faut que tu viennes.", "You must come.")}</p>
    <div class="tip">${G("Je pense que", "I think that")} takes the normal form: ${G("je pense qu'il a raison", "I think he's right")}. Only ${G("je ne pense pas que", "I don't think that")} takes the subjonctif.</div>` },
  { h: "How to make it", html: `
    <p>Take <b>ils</b> (they) in the present, drop -ent, add <b>-e, -es, -e, -ions, -iez, -ent</b>.</p>
    <p>${G("finir", "to finish")} → ${G("ils finissent", "they finish")} → ${G("que je finisse", "that I finish")}, ${G("que nous finissions", "that we finish")}</p>
    <table><tr><th>irregular</th><th>que je</th><th>que nous</th></tr>
    <tr><td>${G("être", "to be")}</td><td>${G("que je sois", "that I be")}</td><td>${G("que nous soyons", "that we be")}</td></tr>
    <tr><td>${G("avoir", "to have")}</td><td>${G("que j'aie", "that I have")}</td><td>${G("que nous ayons", "that we have")}</td></tr>
    <tr><td>${G("aller", "to go")}</td><td>${G("que j'aille", "that I go")}</td><td>${G("que nous allions", "that we go")}</td></tr>
    <tr><td>${G("faire", "to do")}</td><td>${G("que je fasse", "that I do")}</td><td>${G("que nous fassions", "that we do")}</td></tr>
    <tr><td>${G("pouvoir", "can")}</td><td>${G("que je puisse", "that I can")}</td><td>${G("que nous puissions", "that we can")}</td></tr>
    <tr><td>${G("savoir", "to know")}</td><td>${G("que je sache", "that I know")}</td><td>${G("que nous sachions", "that we know")}</td></tr></table>` }
],
u11: [
  { h: "Tu or vous?", html: `
    ${W("Tu and vous", "= both mean 'you'. Tu is informal, vous is polite (and also used for more than one person).")}
    <p>Friends and family: ${G("tu", "you, informal")}. Work, shops, strangers, anyone older you don't know: ${G("vous", "you, polite")}. In the exam, if you write to a company or a manager, always use vous.</p>` },
  { h: "The formal e-mail", html: `
    <table><tr><th>part</th><th>French</th><th>English</th></tr>
    <tr><td>Opening</td><td>${S("Madame, Monsieur,")}</td><td class="gl">Dear Sir or Madam (when you don't know the name)</td></tr>
    <tr><td>Why you write</td><td>${S("Je vous écris pour ...")}</td><td class="gl">I'm writing to you to ...</td></tr>
    <tr><td></td><td>${S("Je me permets de vous contacter car ...")}</td><td class="gl">I'm taking the liberty of contacting you because ...</td></tr>
    <tr><td>Asking</td><td>${S("Pourriez-vous m'indiquer ... ?")}</td><td class="gl">Could you tell me ...?</td></tr>
    <tr><td></td><td>${S("Je souhaiterais savoir ...")}</td><td class="gl">I would like to know ...</td></tr>
    <tr><td>Before closing</td><td>${S("Je reste à votre disposition pour tout renseignement.")}</td><td class="gl">I'm happy to give any further information.</td></tr>
    <tr><td>Closing</td><td>${S("Je vous prie d'agréer, Madame, Monsieur, mes salutations distinguées.")}</td><td class="gl">Yours faithfully (very formal)</td></tr>
    <tr><td></td><td>${S("Cordialement,")}</td><td class="gl">Kind regards (shorter)</td></tr></table>` }
],
u12: [
  { h: "Talking about society", html: `
    <p>B1 texts often talk about cities, the environment, technology and work. Useful structures:</p>
    ${T([["de plus en plus de ...", "more and more ..."], ["de moins en moins de ...", "fewer and fewer ..."], ["beaucoup de gens pensent que ...", "many people think that ..."], ["il est nécessaire de + infinitive", "it's necessary to ..."], ["l'environnement", "the environment"], ["la société", "society"]])}` },
  { h: "The passive voice", html: `
    ${W("Passive voice", "= saying what is done to something, not who does it: 'the bottles are recycled' instead of 'people recycle the bottles'.")}
    <p><b>être</b> (to be) + past participle, which agrees with the subject:</p>
    <table><tr><th>active</th><th>passive</th></tr>
    <tr><td>${G("On recycle les bouteilles.", "People recycle the bottles.")}</td><td>${G("Les bouteilles sont recyclées.", "The bottles are recycled.")}</td></tr>
    <tr><td>${G("La mairie a fermé la rue.", "The town hall closed the street.")}</td><td>${G("La rue a été fermée par la mairie.", "The street was closed by the town hall.")}</td></tr></table>` }
]
};
UNITS.forEach(u => { if (TEACH[u.id]) u.teach = TEACH[u.id]; });
})();
