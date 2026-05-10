const vocabulary = [
  { fr: "régulier / régulière", de: "regelmäßig" },
  { fr: "un échange", de: "ein Austausch" },
  { fr: "une carte postale", de: "eine Postkarte" },
  { fr: "l'été", de: "der Sommer" },
  { fr: "dehors", de: "draußen; im Freien" },
  { fr: "une calanque", de: "eine Felsbucht" },
  { fr: "le kayak", de: "der Kajak; das Kajakfahren" },
  { fr: "être fan de qn/qc", de: "von jemandem/etwas Fan sein" },
  { fr: "un abonnement", de: "ein Abonnement; eine Dauerkarte" },
  { fr: "C'est la folie.", de: "Das ist der Wahnsinn." },
  { fr: "un bouchon", de: "ein Korken; ein Verkehrsstau" },
  { fr: "une prison", de: "ein Gefängnis" },
  { fr: "un pote / une pote", de: "ein Freund; eine Freundin; ein Kumpel" },
  { fr: "un mode d'emploi", de: "eine Gebrauchsanweisung" },
  { fr: "un marathon", de: "ein Marathon" },
  { fr: "une brochure", de: "eine Broschüre" },
  { fr: "manquer qc", de: "etwas verpassen; etwas versäumen" },
  { fr: "réfléchir à", de: "nachdenken über; überlegen" },
  { fr: "avoir peur de faire qc", de: "Angst haben, etwas zu tun" },
  { fr: "le mal du pays", de: "das Heimweh" },
  { fr: "un doute", de: "ein Zweifel" },
  { fr: "tout de suite", de: "sofort" },
  { fr: "encourager qn", de: "jemanden ermutigen" },
  { fr: "une expérience", de: "eine Erfahrung" },
  { fr: "unique", de: "einzigartig" },
  { fr: "un progrès", de: "ein Fortschritt" },
  { fr: "une culture", de: "eine Kultur" },
  { fr: "finalement", de: "schließlich; zum Schluss" },
  { fr: "se décider", de: "sich entscheiden" },
  { fr: "un site", de: "eine Website" },
  { fr: "facile", de: "leicht" },
  { fr: "s'intéresser à qc", de: "sich für etwas interessieren" },
  { fr: "une annonce", de: "eine Anzeige" },
  { fr: "chatter avec qn", de: "mit jemandem chatten" },
  { fr: "garder qc", de: "etwas behalten" },
  { fr: "un dossier", de: "ein Ordner; eine Akte; Bewerbungsunterlagen" },
  { fr: "régler qc", de: "etwas regeln" },
  { fr: "Pâques", de: "Ostern" },
  { fr: "descendre à", de: "hinunterfahren nach" },
  { fr: "impatient / impatiente", de: "ungeduldig" },
  { fr: "s'en aller", de: "weggehen" },
  { fr: "se sentir", de: "sich fühlen" },
  { fr: "un couscous", de: "ein Couscous" },
  { fr: "des hauts et des bas", de: "Höhen und Tiefen" },
  { fr: "nerveux / nerveuse", de: "aufgeregt; nervös" },
  { fr: "faire des efforts", de: "sich Mühe geben" },
  { fr: "lent / lente", de: "langsam" },
  { fr: "un accent", de: "ein Akzent; eine Art der Aussprache" },
  { fr: "l'accent du Midi", de: "der südfranzösische Akzent" },
  { fr: "le lendemain", de: "am folgenden Tag" },
  { fr: "être mort de faim", de: "am Verhungern sein" },
  { fr: "s'habituer à qn/qc", de: "sich an jemanden/etwas gewöhnen" },
  { fr: "se faire du souci", de: "sich Sorgen machen" },
  { fr: "bien se passer", de: "gut gehen" },
  { fr: "se moquer de qn/qc", de: "sich über jemanden/etwas lustig machen" },
  { fr: "s'accrocher", de: "durchhalten; dranbleiben" },
  { fr: "patient / patiente", de: "geduldig" },
  { fr: "corriger qn/qc", de: "jemanden/etwas verbessern; korrigieren" },
  { fr: "mieux", de: "besser" },
  { fr: "surtout", de: "vor allem" },
  { fr: "le français familier", de: "die französische Umgangssprache" },
  { fr: "un fou rire", de: "ein Lachanfall" },
  { fr: "garantir qc", de: "etwas garantieren" },
  { fr: "kiffer qn/qc", de: "auf jemanden/etwas voll abfahren" },
  { fr: "mort de rire", de: "ich lach mich tot" },
  { fr: "Il y a de l'animation.", de: "Es ist etwas los." },
  { fr: "vivre", de: "leben" },
  { fr: "un épicier / une épicière", de: "ein Lebensmittelhändler; eine Lebensmittelhändlerin" },
  { fr: "être au courant de qc", de: "über etwas Bescheid wissen" },
  { fr: "un médecin / une femme médecin", de: "ein Arzt; eine Ärztin" },
  { fr: "un hôpital / des hôpitaux", de: "ein Krankenhaus; Krankenhäuser" },
  { fr: "un paradis", de: "ein Paradies" },
  { fr: "une impression", de: "ein Eindruck" },
  { fr: "un rapport", de: "ein Bericht" },
  { fr: "repartir", de: "wieder weggehen; wieder wegfahren" },
  { fr: "revoir qn/qc", de: "jemanden/etwas wiedersehen" },
  { fr: "venir chercher qn", de: "jemanden abholen kommen" },
  { fr: "remercier qn de/pour qc", de: "jemandem für etwas danken; sich bedanken" },
  { fr: "se préparer à qc", de: "sich auf etwas vorbereiten" },
  { fr: "poli / polie", de: "höflich" },
  { fr: "répéter qc", de: "etwas wiederholen" },
  { fr: "le contraire de", de: "das Gegenteil von" },
  { fr: "possible", de: "möglich" },
  { fr: "échanger avec qn", de: "sich mit jemandem austauschen" }
];

const sentences = [
  { fr: "J'écris une carte postale à mes grands-parents.", de: "Ich schreibe meinen Großeltern eine Postkarte." },
  { fr: "En été, j'adore passer la journée dehors.", de: "Im Sommer verbringe ich den Tag sehr gern draußen." },
  { fr: "A Marseille, on peut faire du kayak dans les calanques.", de: "In Marseille kann man in den Felsbuchten Kajak fahren." },
  { fr: "Tu es fan de quelle équipe ?", de: "Von welcher Mannschaft bist du Fan?" },
  { fr: "Mon frère et moi, nous avons un abonnement au stade de France.", de: "Mein Bruder und ich haben eine Dauerkarte im Stade de France." },
  { fr: "Quand l'OM gagne, c'est la folie en ville.", de: "Wenn OM gewinnt, ist in der Stadt der Wahnsinn los." },
  { fr: "Au début des vacances, il y a toujours beaucoup de bouchons sur les routes.", de: "Am Anfang der Ferien gibt es auf den Straßen immer viele Staus." },
  { fr: "Les voleurs vont en prison.", de: "Die Diebe gehen ins Gefängnis." },
  { fr: "Où est le mode d'emploi de la télé ?", de: "Wo ist die Gebrauchsanweisung des Fernsehers?" },
  { fr: "Un marathon, ce sont 42 kilomètres.", de: "Ein Marathon sind 42 Kilometer." },
  { fr: "Comme j'étais malade, j'ai manqué des cours.", de: "Da ich krank war, habe ich Unterricht verpasst." },
  { fr: "Réfléchis avant de parler.", de: "Überlege, bevor du sprichst." },
  { fr: "J'ai passé une année en France et au début, j'ai eu le mal du pays.", de: "Ich habe ein Jahr in Frankreich verbracht und am Anfang hatte ich Heimweh." },
  { fr: "Moi, j'ai des doutes.", de: "Ich habe Zweifel." },
  { fr: "J'arrive tout de suite !", de: "Ich komme sofort!" },
  { fr: "Le professeur encourage tous ses élèves.", de: "Der Lehrer ermutigt alle seine Schüler." },
  { fr: "Partir en France, c'est une expérience unique.", de: "Nach Frankreich zu fahren ist eine einzigartige Erfahrung." },
  { fr: "J'ai fait de gros progrès en français.", de: "Ich habe große Fortschritte in Französisch gemacht." },
  { fr: "Quand on voyage, on découvre la culture d'un autre pays.", de: "Wenn man reist, entdeckt man die Kultur eines anderen Landes." },
  { fr: "Je me suis décidé : je vais participer à un échange !", de: "Ich habe mich entschieden: Ich werde an einem Austausch teilnehmen!" },
  { fr: "Quels sont vos sites Internet préférés ?", de: "Was sind eure Lieblingswebsites?" },
  { fr: "Préparer un échange, ce n'est pas facile.", de: "Einen Austausch vorzubereiten ist nicht leicht." },
  { fr: "Ahmed a mis une annonce sur le site de l'OFAJ.", de: "Ahmed hat eine Anzeige auf die Website des DFJW gestellt." },
  { fr: "Je chatte souvent avec mes copines sur Internet.", de: "Ich chatte oft mit meinen Freundinnen im Internet." },
  { fr: "Laila veut garder sa chambre.", de: "Laila möchte ihr Zimmer behalten." },
  { fr: "Tu as déjà envoyé ton dossier pour l'échange ?", de: "Hast du deine Bewerbungsunterlagen für den Austausch schon geschickt?" },
  { fr: "Ça y est, tout est réglé !", de: "So, alles ist geregelt!" },
  { fr: "Ma famille et moi descendons à Marseille pour les vacances.", de: "Meine Familie und ich fahren für die Ferien nach Marseille hinunter." },
  { fr: "Ne sois pas si impatiente !", de: "Sei nicht so ungeduldig!" },
  { fr: "A la fin des cours, les élèves s'en vont.", de: "Am Ende des Unterrichts gehen die Schüler weg." },
  { fr: "Comment est-ce que tu te sens aujourd'hui ?", de: "Wie fühlst du dich heute?" },
  { fr: "On fait un couscous demain soir ?", de: "Machen wir morgen Abend Couscous?" },
  { fr: "Pendant un échange, les élèves ont souvent des hauts et des bas.", de: "Während eines Austauschs haben die Schüler oft Höhen und Tiefen." },
  { fr: "C'est mon premier jour dans le nouveau collège, je suis nerveuse.", de: "Das ist mein erster Tag im neuen Collège, ich bin nervös." },
  { fr: "Fais des efforts, s'il te plaît !", de: "Gib dir bitte Mühe!" },
  { fr: "Mon corres n'a presque pas d'accent.", de: "Mein Austauschpartner hat fast keinen Akzent." },
  { fr: "A Marseille, les gens ont souvent l'accent du Midi.", de: "In Marseille haben die Leute oft den südfranzösischen Akzent." },
  { fr: "Et le lendemain, qu'est-ce que vous avez fait ?", de: "Und am folgenden Tag, was habt ihr gemacht?" },
  { fr: "Tu t'es habitué à ton emploi du temps ?", de: "Hast du dich an deinen Stundenplan gewöhnt?" },
  { fr: "Ne te fais pas de souci, ça va aller.", de: "Mach dir keine Sorgen, das wird schon gehen." },
  { fr: "Ta journée s'est bien passée ?", de: "Ist dein Tag gut gelaufen?" },
  { fr: "Ne te moque pas de ton frère !", de: "Mach dich nicht über deinen Bruder lustig!" },
  { fr: "Je sais que ce n'est pas facile, mais tu dois t'accrocher.", de: "Ich weiß, dass es nicht leicht ist, aber du musst durchhalten." },
  { fr: "Je ne suis pas très patiente, c'est vrai.", de: "Ich bin nicht sehr geduldig, das stimmt." },
  { fr: "Ma corres me corrige quand je fais des fautes, je trouve ça super !", de: "Meine Austauschpartnerin korrigiert mich, wenn ich Fehler mache; ich finde das super!" },
  { fr: "Tu vas mieux aujourd'hui ?", de: "Geht es dir heute besser?" },
  { fr: "Au collège, j'aime surtout les maths.", de: "Im Collège mag ich vor allem Mathe." },
  { fr: "Quel fou rire hier à la récré !", de: "Was für ein Lachanfall gestern in der Pause!" },
  { fr: "Avec mes copains, les fous rires sont garantis !", de: "Mit meinen Freunden sind Lachanfälle garantiert!" },
  { fr: "Je kiffe trop cet acteur !", de: "Ich fahre total auf diesen Schauspieler ab!" },
  { fr: "Dans mon quartier, il y a toujours de l'animation !", de: "In meinem Viertel ist immer etwas los!" },
  { fr: "La famille Hayek vit à Marseille.", de: "Die Familie Hayek lebt in Marseille." },
  { fr: "Je préfère acheter mes légumes chez l'épicier.", de: "Ich kaufe mein Gemüse lieber beim Lebensmittelhändler." },
  { fr: "Tu es au courant de la fête chez Ahmed ?", de: "Weißt du über die Party bei Ahmed Bescheid?" },
  { fr: "Quand on est malade, on va chez le médecin.", de: "Wenn man krank ist, geht man zum Arzt." },
  { fr: "Madame Diop est médecin à l'hôpital.", de: "Madame Diop ist Ärztin im Krankenhaus." },
  { fr: "Alors, quelles sont tes impressions après ton premier jour à Marseille ?", de: "Also, was sind deine Eindrücke nach deinem ersten Tag in Marseille?" },
  { fr: "A la fin de l'échange, les participants doivent écrire un rapport.", de: "Am Ende des Austauschs müssen die Teilnehmer einen Bericht schreiben." },
  { fr: "Tu repars quand ?", de: "Wann fährst du wieder weg?" },
  { fr: "Quand est-ce que vous vous reverrez ?", de: "Wann werdet ihr euch wiedersehen?" },
  { fr: "Son père est venu la chercher.", de: "Ihr Vater ist gekommen, um sie abzuholen." },
  { fr: "Niklas remercie la famille Hayek pour les trois mois qu'il a passés chez eux.", de: "Niklas dankt der Familie Hayek für die drei Monate, die er bei ihnen verbracht hat." },
  { fr: "Je me prépare à mon échange en France.", de: "Ich bereite mich auf meinen Austausch in Frankreich vor." },
  { fr: "Sois poli avec tes professeurs.", de: "Sei höflich zu deinen Lehrern." },
  { fr: "Tu peux répéter s'il te plaît ?", de: "Kannst du bitte wiederholen?" },
  { fr: "Quel est le contraire de ... ?", de: "Was ist das Gegenteil von ...?" },
  { fr: "Si possible, j'aimerais aller à Paris cet été.", de: "Wenn möglich, möchte ich diesen Sommer nach Paris fahren." },
  { fr: "Niklas échange avec son corres par SMS.", de: "Niklas tauscht sich per SMS mit seinem Austauschpartner aus." }
];

const state = {
  view: "cards",
  cardIndex: 0,
  wordIndex: 0,
  sentenceIndex: 0,
  wordOrder: vocabulary.map((_, index) => index),
  sentenceOrder: sentences.map((_, index) => index)
};

const $ = (selector) => document.querySelector(selector);
const normalize = (value) => value
  .toLowerCase()
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/[’']/g, "'")
  .replace(/[.,!?;:()\s]+/g, " ")
  .trim();

function isCorrect(answer, expected) {
  return normalize(answer) === normalize(expected);
}

function wordAnswers(item) {
  const answers = new Set([item.fr]);
  if (item.fr.includes(" / ")) {
    item.fr.split(" / ").forEach((part) => answers.add(part.trim()));
  }
  return [...answers];
}

function isWordCorrect(answer, item) {
  return wordAnswers(item).some((expected) => isCorrect(answer, expected));
}

function setFeedback(element, ok, expected) {
  element.className = `feedback ${ok ? "good" : "bad"}`;
  element.innerHTML = ok
    ? "Richtig."
    : `Noch nicht ganz. Richtige Lösung: <strong>${expected}</strong>`;
}

function showView(view) {
  state.view = view;
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.view === view);
  });
  document.querySelectorAll(".view").forEach((section) => {
    section.classList.toggle("active", section.id === `${view}View`);
  });
}

function renderCard() {
  const card = $("#flashcard");
  card.classList.add("no-animate");
  card.classList.remove("flipped");
  card.offsetHeight;

  const item = vocabulary[state.cardIndex];
  const germanFirst = $("#cardDirection").checked;
  $("#frontLabel").textContent = germanFirst ? "Deutsch" : "Französisch";
  $("#backLabel").textContent = germanFirst ? "Französisch" : "Deutsch";
  $("#frontText").textContent = germanFirst ? item.de : item.fr;
  $("#backText").textContent = germanFirst ? item.fr : item.de;
  $("#cardProgress").textContent = `${state.cardIndex + 1} / ${vocabulary.length}`;
  requestAnimationFrame(() => card.classList.remove("no-animate"));
}

function renderWord() {
  const item = vocabulary[state.wordOrder[state.wordIndex]];
  $("#wordPrompt").textContent = item.de;
  $("#wordProgress").textContent = `${state.wordIndex + 1} / ${vocabulary.length}`;
  $("#wordAnswer").value = "";
  $("#wordFeedback").className = "feedback";
  $("#wordFeedback").textContent = "Tipp: Artikel und kleine Wörter mitzuschreiben trainiert genauer.";
}

function renderSentence() {
  const item = sentences[state.sentenceOrder[state.sentenceIndex]];
  $("#sentencePrompt").textContent = item.de;
  $("#sentenceProgress").textContent = `${state.sentenceIndex + 1} / ${sentences.length}`;
  $("#sentenceAnswer").value = "";
  $("#sentenceFeedback").className = "feedback";
  $("#sentenceFeedback").textContent = "Satzzeichen und Akzente sind hilfreich, aber kleine Abweichungen bei Akzenten werden toleriert.";
}

function move(key, amount, length) {
  state[key] = (state[key] + amount + length) % length;
}

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function renderList() {
  const term = normalize($("#search").value);
  const items = vocabulary.filter((item) => {
    return normalize(`${item.fr} ${item.de}`).includes(term);
  });
  $("#vocabList").innerHTML = items.map((item) => `
    <article class="vocab-item">
      <strong>${item.fr}</strong>
      <span>${item.de}</span>
    </article>
  `).join("");
}

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => showView(tab.dataset.view));
});

$("#flashcard").addEventListener("click", () => $("#flashcard").classList.toggle("flipped"));
$("#cardDirection").addEventListener("change", renderCard);
$("#prevCard").addEventListener("click", () => {
  move("cardIndex", -1, vocabulary.length);
  renderCard();
});
$("#nextCard").addEventListener("click", () => {
  move("cardIndex", 1, vocabulary.length);
  renderCard();
});

$("#wordForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const item = vocabulary[state.wordOrder[state.wordIndex]];
  setFeedback($("#wordFeedback"), isWordCorrect($("#wordAnswer").value, item), item.fr);
});
$("#prevWord").addEventListener("click", () => {
  move("wordIndex", -1, vocabulary.length);
  renderWord();
});
$("#nextWord").addEventListener("click", () => {
  move("wordIndex", 1, vocabulary.length);
  renderWord();
});
$("#shuffleWords").addEventListener("click", () => {
  shuffle(state.wordOrder);
  state.wordIndex = 0;
  renderWord();
});

$("#sentenceForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const item = sentences[state.sentenceOrder[state.sentenceIndex]];
  setFeedback($("#sentenceFeedback"), isCorrect($("#sentenceAnswer").value, item.fr), item.fr);
});
$("#prevSentence").addEventListener("click", () => {
  move("sentenceIndex", -1, sentences.length);
  renderSentence();
});
$("#nextSentence").addEventListener("click", () => {
  move("sentenceIndex", 1, sentences.length);
  renderSentence();
});
$("#shuffleSentences").addEventListener("click", () => {
  shuffle(state.sentenceOrder);
  state.sentenceIndex = 0;
  renderSentence();
});

$("#search").addEventListener("input", renderList);

$("#wordCount").textContent = vocabulary.length;
$("#sentenceCount").textContent = sentences.length;
renderCard();
renderWord();
renderSentence();
renderList();
