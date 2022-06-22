export type OrbitTrackWallet = {
  handle: string;
  network: 'layer1' | 'layer2' | 'web2-faux';
  activityCount: number;
};

export type Insight = {
  title: string;
  description: string;
  tone: 'speculative' | 'casual' | 'urgent';
  strengthScore: number;
};

export type TimelinePoint = {
  timestamp: string;
  summary: string;
  impact: 'quiet' | 'noticeable' | 'surprising';
};
