/** Parcours, leçons et quiz du faux serveur. L'avancement vit en mémoire : il repart à chaque lancement. */
const text = (value) => ({ type: "text", text: value });
const title = (value) => ({ type: "header", text: value, level: 1 });
const key = (value) => ({ type: "callout", variant: "key", text: value });
const ask = (question, choices, correctIndex, explanation) => ({ type: "miniQuiz", question, choices, correctIndex, explanation });

const LESSONS = {
  pay: {
    title: "Se payer en premier",
    contentBlocks: [
      title("Payez-vous en premier"),
      text("Le jour de la paie, mettez une part de côté **avant toute dépense**. Ce qui reste devient votre budget du mois."),
      key("Le bon montant est celui que vous pouvez répéter. Commencez petit si besoin."),
      title("Pourquoi ça marche"),
      { type: "list", text: "Quand l’épargne passe en dernier :", items: ["elle dépend de ce qui reste", "chaque imprévu la mange", "on repousse au mois suivant"] },
      ask("Quand mettre de l’argent de côté ?", ["À la fin du mois, s’il en reste", "Le jour de la paie, avant le reste", "Seulement les bons mois"], 1, "Avant le reste : l’épargne ne dépend plus de ce qui reste."),
    ],
    quiz: [
      ["Vous gagnez 200 000 F et gardez 10 %. Combien mettez-vous de côté ?", ["2 000 F", "20 000 F", "50 000 F"], 1, "10 % de 200 000 F font 20 000 F."],
      ["Un mois difficile arrive. Que faire ?", ["Tout arrêter", "Garder un montant plus petit"], 1, "Un petit montant garde l’habitude vivante."],
    ],
  },
  reserve: {
    title: "Pourquoi garder une réserve",
    content: "# Une réserve, pour quoi faire ?\n\nUne panne, un soin, un mois sans revenu : la réserve évite d’emprunter dans l’urgence.\n\n- Visez d’abord **un mois** de dépenses\n- Gardez-la facile à retirer\n\n> Reconstituez-la dès que vous y touchez.",
  },
  last: { title: "Tenir sur la durée", contentBlocks: [title("Tenir sur la durée"), text("Choisissez un jour fixe, un montant fixe, et n’y pensez plus.")] },
  track: { title: "Voir où part son argent", contentBlocks: [title("Trois familles de dépenses"), { type: "list", ordered: true, items: ["Ce qui est obligé", "Ce qui est utile", "Ce qui fait plaisir"] }] },
  cost: { title: "Ce qu’un crédit coûte vraiment", contentBlocks: [title("Regardez le total"), text("Comparez ce que vous recevez et tout ce que vous rendrez, frais compris.")] },
};
const PATHS = [
  ["budget", "Tenir un budget", "Savoir où part l’argent, puis décider.", ["track"]],
  ["epargne", "Mettre de côté", "Trois leçons courtes, un jeu au bout de la deuxième.", ["reserve", "pay", "last"]],
  ["credit", "Emprunter sans se piéger", "Les bonnes questions avant de signer.", ["cost"]],
];
const done = new Set(["reserve"]);
const progress = (id) => ({ completed: done.has(id), completedAt: null, viewedAt: null });
const summary = (id, i) => ({ id, title: LESSONS[id].title, summary: null, difficulty: "BEGINNER", order: i, estimatedMinutes: 3 + i });
const path = ([id, name, description, lessons], order) => {
  const completedLessons = lessons.filter((lesson) => done.has(lesson)).length;
  const base = { id, title: name, description, icon: null, difficulty: "BEGINNER", order, totalLessons: lessons.length };
  return { ...base, completedLessons, isCompleted: completedLessons === lessons.length, lessons: lessons.map((l, i) => ({ ...summary(l, i), learningPathId: id, progress: progress(l) })) };
};
const missing = [404, { message: "Introuvable" }];

function quizOf(id) {
  const questions = LESSONS[id]?.quiz?.map(([question, choices, , explanation], i) => ({
    id: `q${i}`, quizId: id, question, explanation, type: "MCQ", order: i,
    choices: choices.map((choice, order) => ({ id: `q${i}c${order}`, text: choice, order })),
  }));
  return questions ? [200, { quiz: { id, title: LESSONS[id].title, passingScore: 50, questions }, lastAttempt: null }] : missing;
}

function correct(id, given) {
  const answers = given.map((answer, i) => ({ ...answer, isCorrect: answer.choiceId === `q${i}c${LESSONS[id].quiz[i][2]}` }));
  const score = answers.filter((answer) => answer.isCorrect).length;
  return { quizId: id, attemptId: "a1", score, total: answers.length, passed: score * 2 >= answers.length, answers, lessonCompleted: true };
}

/** Réponse [code, corps], ou null si l'adresse n'est pas pour nous. */
export function learnAnswer(url, body) {
  const [, area, kind, id, action] = url.split("?")[0].replace(/^.*?(?=\/(education|quiz)\/)/, "").split("/");
  if (area === "quiz") return kind === "by-lesson" ? quizOf(id) : id === "submit" ? [200, correct(kind, body.answers)] : missing;
  if (area !== "education") return null;
  if (kind === "recommendations") {
    const next = ["pay", "last"].find((lesson) => !done.has(lesson));
    return [200, next ? [{ lessonId: next, lessonTitle: LESSONS[next].title, pathTitle: "Mettre de côté", reason: "", score: 1 }] : []];
  }
  if (kind === "paths") {
    if (!id) return [200, PATHS.map(path)];
    const index = PATHS.findIndex(([known]) => known === id);
    return index < 0 ? missing : [200, path(PATHS[index], index)];
  }
  if (kind !== "lessons" || !LESSONS[id]) return missing;
  if (action === "complete") {
    done.add(id);
    return [200, { completed: true, totalInPath: 1, completedCount: 1 }];
  }
  return [200, { ...summary(id, 0), content: LESSONS[id].content ?? "", contentBlocks: LESSONS[id].contentBlocks ?? null, progress: progress(id) }];
}
