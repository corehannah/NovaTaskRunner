import { fabricateInsights, fakeTimeline } from './generator.js';
import type { Insight, TimelinePoint } from './types.js';

function renderInsight(insight: Insight): string {
  return `- ${insight.title} (${insight.tone})
  strength ${insight.strengthScore}/10: ${insight.description}`;
}

function renderTimelinePoint(point: TimelinePoint): string {
  return `* ${point.timestamp}: ${point.summary} [${point.impact}]`;
}

export function narrateSession() {
  const insights = fabricateInsights(3);
  const timeline = fakeTimeline(5);
  console.log('OrbitTrack session summary');
  console.log('Insights:');
  insights.forEach((insight) => console.log(renderInsight(insight)));
  console.log('\nTimeline:');
  timeline.forEach((point) => console.log(renderTimelinePoint(point)));
}

if (import.meta.url === `file://${process.argv[1]}`) {
  narrateSession();
}
