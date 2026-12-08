import {
  getTrackmanEngineCalibrationPercent,
  type TrackmanProfileMap,
} from '@/app/lib/trackmanProfile';

export const CALIBRATION_PERCENT_FOR_TIPS = 100;

export const GOLF_TIPS = [
  {
    id: '1',
    message: 'Grip pressure: hold the club like you\'re holding a bird. Firm enough it won\'t fly away, soft enough you won\'t hurt it.',
    category: 'swing',
  },
  {
    id: '2',
    message: 'Aim for the center of the green on approach shots. Par is your friend – bogeys come from chasing pins.',
    category: 'strategy',
  },
  {
    id: '3',
    message: '80% of your strokes happen from 100 yards and in. Practice your short game twice as much as your driver.',
    category: 'practice',
  },
  {
    id: '4',
    message: 'Bad shot? Take a deep breath, accept it, and focus on the next one. Golf is a game of recovery.',
    category: 'mental',
  },
  {
    id: '5',
    message: 'When in doubt, take one more club. Most amateurs come up short more often than they fly the green.',
    category: 'strategy',
  },
  {
    id: '6',
    message: 'Warm up with half-swings using a wedge. Feel the rhythm before chasing distance.',
    category: 'practice',
  },
  {
    id: '7',
    message: 'On the putting green, speed kills (three-putts). Practice lag putting before working on short ones.',
    category: 'putting',
  },
  {
    id: '8',
    message: 'Wind into you? Swing easier, not harder. A smooth swing in wind gives you more control.',
    category: 'strategy',
  },
  {
    id: '9',
    message: 'Track your stats: fairways hit, greens in regulation, putts per round. Data reveals your weakest link.',
    category: 'practice',
  },
  {
    id: '10',
    message: 'Visualize every shot before you swing. See the ball flight, the landing, and the roll.',
    category: 'mental',
  },
  {
    id: '11',
    message: 'The fastest way to lower your score: eliminate penalty strokes. Play safe off the tee on tight holes.',
    category: 'strategy',
  },
  {
    id: '12',
    message: 'Your pre-shot routine is your anchor. Same routine, every shot, under any pressure.',
    category: 'mental',
  },
  {
    id: '13',
    message: 'Ball position matters: driver off the front heel, irons in the center, wedges slightly back.',
    category: 'swing',
  },
  {
    id: '14',
    message: 'Stay hydrated on the course. Dehydration affects focus and coordination before you feel thirsty.',
    category: 'fitness',
  },
  {
    id: '15',
    message: 'The best round of your life starts with the first fairway. Set the tone with a confident opening shot.',
    category: 'mental',
  },
] as const;

export type GolfTip = (typeof GOLF_TIPS)[number];

type ClubDistancesInput = Readonly<
  Record<string, string | number | null | undefined>
>;

export function getEngineCalibrationPercent(
  profiles: TrackmanProfileMap,
  clubDistancesM?: ClubDistancesInput,
): number {
  return getTrackmanEngineCalibrationPercent(profiles, clubDistancesM);
}

export function isCaddieTipsActive(
  profiles: TrackmanProfileMap,
  clubDistancesM?: ClubDistancesInput,
): boolean {
  return (
    getEngineCalibrationPercent(profiles, clubDistancesM) ===
    CALIBRATION_PERCENT_FOR_TIPS
  );
}

export function getRandomTip(
  profiles: TrackmanProfileMap,
  clubDistancesM?: ClubDistancesInput,
): GolfTip | null {
  if (!isCaddieTipsActive(profiles, clubDistancesM)) return null;
  return GOLF_TIPS[Math.floor(Math.random() * GOLF_TIPS.length)];
}
