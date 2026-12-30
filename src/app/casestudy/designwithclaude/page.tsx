import type { Metadata } from 'next';

import CaseStudy from './CaseStudy';

export const metadata: Metadata = {
  title: 'Design with Claude: giving Claude a designer’s judgement | Imran Mohammed',
  description:
    'How Design with Claude became a free plugin of written design knowledge, across eight versions, and what I removed along the way.',
  alternates: { canonical: '/casestudy/designwithclaude' },
};

export default function DesignWithClaudePage() {
  return <CaseStudy />;
}
