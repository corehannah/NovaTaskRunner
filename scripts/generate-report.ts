import { fabricateInsights, fakeTimeline } from '../src/generator.js';
import { writeFileSync } from 'fs';

const insights = fabricateInsights(4);
const timeline = fakeTimeline(6);
const payload = {
  generatedAt: new Date().toISOString(),
  insights,
  timeline
};

writeFileSync('reports/latest-session.json', JSON.stringify(payload, null, 2));
console.log('Generated synthetic load for OrbitTrack.');
