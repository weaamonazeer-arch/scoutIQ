const calculateSkillScore = (match) => {
  const kdRatio = match.deaths > 0 ? match.kills / match.deaths : match.kills;
  const adrScore = Math.min(match.adr / 100, 1) * 25;
  const kdScore = Math.min(kdRatio / 2, 1) * 25;
  const headshotScore = (match.headshotPercent / 100) * 20;
  const winRateScore = match.winRate * 15;
  const clutchScore = match.clutchWinRate * 10;
  const utilityScore = Math.min(match.utilityDamage / 200, 1) * 5;

  return Math.min(adrScore + kdScore + headshotScore + winRateScore + clutchScore + utilityScore, 100);
};

const calculateConsistencyScore = (matches) => {
  if (matches.length < 2) return 50;

  const adrValues = matches.map(m => m.adr);
  const kdValues = matches.map(m => m.deaths > 0 ? m.kills / m.deaths : m.kills);

  const adrStdDev = calculateStandardDeviation(adrValues);
  const kdStdDev = calculateStandardDeviation(kdValues);

  const adrConsistency = Math.max(0, 100 - (adrStdDev * 10));
  const kdConsistency = Math.max(0, 100 - (kdStdDev * 20));

  return (adrConsistency + kdConsistency) / 2;
};

const calculateDisciplineScore = (matches) => {
  if (matches.length === 0) return 50;

  const avgQuitRate = matches.reduce((sum, m) => sum + m.quitRate, 0) / matches.length;
  const completionScore = Math.max(0, 100 - (avgQuitRate * 200));

  const avgTiltIndex = matches.reduce((sum, m) => sum + m.tiltIndex, 0) / matches.length;
  const tiltScore = Math.max(0, 100 - (avgTiltIndex * 150));

  return (completionScore + tiltScore) / 2;
};

const calculateImprovementScore = (recentMatches, olderMatches) => {
  if (recentMatches.length === 0 || olderMatches.length === 0) return 50;

  const recentAvgSkill = recentMatches.reduce((sum, m) => sum + m.skillScore, 0) / recentMatches.length;
  const olderAvgSkill = olderMatches.reduce((sum, m) => sum + m.skillScore, 0) / olderMatches.length;

  const improvement = ((recentAvgSkill - olderAvgSkill) / olderAvgSkill) * 100;
  return Math.max(0, Math.min(100, 50 + improvement));
};

const calculateStandardDeviation = (values) => {
  const mean = values.reduce((sum, val) => sum + val, 0) / values.length;
  const squaredDiffs = values.map(val => Math.pow(val - mean, 2));
  const avgSquaredDiff = squaredDiffs.reduce((sum, val) => sum + val, 0) / squaredDiffs.length;
  return Math.sqrt(avgSquaredDiff);
};

const generateRealisticMatchStats = () => {
  const kills = Math.floor(Math.random() * 30) + 5;
  const deaths = Math.floor(Math.random() * 25) + 5;
  const assists = Math.floor(Math.random() * 15) + 2;
  
  const kdRatio = deaths > 0 ? kills / deaths : kills;
  const adr = Math.random() * 80 + 40;
  const headshotPercent = Math.random() * 30 + 15;
  const winRate = Math.random() * 0.7 + 0.3;
  const clutchWinRate = Math.random() * 0.6 + 0.1;
  const entrySuccessRate = Math.random() * 0.7 + 0.2;
  const utilityDamage = Math.random() * 150 + 50;
  const quitRate = Math.random() * 0.2;
  const tiltIndex = Math.random() * 0.3;

  const match = {
    kills,
    deaths,
    assists,
    adr,
    headshotPercent,
    winRate,
    clutchWinRate,
    entrySuccessRate,
    utilityDamage,
    quitRate,
    tiltIndex,
  };

  match.skillScore = calculateSkillScore(match);
  match.consistencyScore = 50 + Math.random() * 40;
  match.disciplineScore = 50 + Math.random() * 40;
  match.improvementScore = 45 + Math.random() * 30;

  return match;
};

module.exports = {
  calculateSkillScore,
  calculateConsistencyScore,
  calculateDisciplineScore,
  calculateImprovementScore,
  generateRealisticMatchStats
};
