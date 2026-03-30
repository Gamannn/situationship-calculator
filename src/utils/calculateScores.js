export function calculateScores({
  responseTime,
  whoTextsFirst,
  cancelRate,
  weWillSee,
}) {
  const likeScore =
    (100 - responseTime) * 0.3 +
    whoTextsFirst * 0.3 +
    (100 - cancelRate) * 0.2 +
    (100 - weWillSee) * 0.2;

  const backupScore = 100 - likeScore;
  const therapyScore =
    cancelRate * 0.4 +
    weWillSee * 0.4 +
    (100 - whoTextsFirst) * 0.2;

  let message = "It’s complicated.";

  if (therapyScore > 70)
    message = "You’re not in a situationship. You’re in a character development arc.";

  if (likeScore > 75)
    message = "Calm down. They actually like you.";

  if (backupScore > 60)
    message = "You’re not the main option. You’re the convenience.";

  const percentile = Math.floor(Math.random() * 100);

  return {
    likeScore: Math.round(likeScore),
    backupScore: Math.round(backupScore),
    therapyScore: Math.round(therapyScore),
    message,
    percentile,
  };
}