import { Insight, OrbitTrackWallet, TimelinePoint } from './types.js';
import { narrativeSeeds, walletHandles } from './mockData.js';

const tonePool: Insight['tone'][] = ['speculative', 'casual', 'urgent'];
const impactPool: TimelinePoint['impact'][] = ['quiet', 'noticeable', 'surprising'];

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function buildInsight(wallet: OrbitTrackWallet): Insight {
  const tone = pickRandom(tonePool);
  const narrative = pickRandom(narrativeSeeds);
  const strengthScore = Math.min(10, wallet.activityCount + Math.floor(Math.random() * 6));
  return {
    title: `${wallet.handle} signals ${narrative}`,
    description: `Their last ${wallet.activityCount} moves stay ${tone} but closely watched.`,
    tone,
    strengthScore
  };
}

function buildTimelinePoint(wallet: OrbitTrackWallet): TimelinePoint {
  const summarySeed = pickRandom(narrativeSeeds);
  return {
    timestamp: new Date(Date.now() - Math.random() * 4 * 60 * 60 * 1000).toISOString(),
    summary: `${wallet.handle} ${summarySeed}.`,
    impact: pickRandom(impactPool)
  };
}

export function fabricateInsights(count: number): Insight[] {
  return Array.from({ length: count }, () => buildInsight(pickRandom(walletHandles)));
}

export function fakeTimeline(length: number): TimelinePoint[] {
  return Array.from({ length }, () => buildTimelinePoint(pickRandom(walletHandles)));
}
