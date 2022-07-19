import { fabricateInsights, fakeTimeline } from '../src/generator.js';

const insights = fabricateInsights(2);
const timeline = fakeTimeline(2);

console.assert(insights.length === 2, 'should get two insights');
console.assert(timeline.length === 2, 'should get two timeline points');

export {};
