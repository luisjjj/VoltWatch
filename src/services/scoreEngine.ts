export interface ScoreFactors {
  historicalScore: number;   // 0 - 100
  communityScore: number;    // 0 - 100
  timePattern: number;       // 0 - 100
  weatherScore: number;      // 0 - 100
  decayFactor: number;       // 0 - 100
}

export const calculateLikelihoodScore = (factors: ScoreFactors): number => {
  const {
    historicalScore,
    communityScore,
    timePattern,
    weatherScore,
    decayFactor,
  } = factors;

  const score = 
    (historicalScore * 0.40) +
    (communityScore * 0.30) +
    (timePattern * 0.15) +
    (weatherScore * 0.10) +
    (decayFactor * 0.05);

  return Math.round(score);
};

export const getScoreCategory = (score: number): 'Low Confidence' | 'Moderate Confidence' | 'High Confidence' => {
  if (score >= 70) return 'High Confidence';
  if (score >= 40) return 'Moderate Confidence';
  return 'Low Confidence';
};

/**
 * Mock generator for offline testing
 */
export const getMockScoreFactors = (): ScoreFactors => {
  const hour = new Date().getHours();
  // Time pattern higher during late night or early morning typically
  const timePattern = (hour > 22 || hour < 6) ? 80 : 40;

  return {
    historicalScore: 65,
    communityScore: 82, // from mock data
    timePattern,
    weatherScore: 90, // assuming good weather
    decayFactor: 100, // full grid confidence
  };
};
