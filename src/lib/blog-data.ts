export interface BlogPostMeta {
  id: number
  slug: string
  title: string
  subtitle: string
  excerpt: string
  date: string
  readTime: string
  image: string
  category: string
  keywords?: string[]
}

export const blogPostsMeta: BlogPostMeta[] = [
  {
    id: 7,
    slug: 'the-last-address-you-had',
    title: 'The Last Address You Had',
    subtitle: 'What a private investigator can do when you\'ve lost touch and the trail has gone cold.',
    excerpt: 'An old address, a former workplace or an uncertain name might be enough to start a search. Christchurch private investigator Luke Valentine explains how he follows those leads and what happens if he finds the person you’re looking for.',
    date: '2026-12-04',
    readTime: '3 min read',
    image: '/images/Holding the Last Address.png',
    category: 'Investigations',
    keywords: ['finding people', 'tracing people', 'locate a person', 'lost contact', 'old address', 'people tracing', 'private investigator', 'Christchurch', 'New Zealand'],
  },
  {
    id: 6,
    slug: 'finding-her-father',
    title: 'Finding Her Father',
    subtitle: 'Some Questions Never Truly Disappear',
    excerpt: 'She had never met her biological father. She knew his name, or at least the name he had once used, and over the years she had collected fragments of information about him. But fragments are not answers. Eventually, she reached a point where living with the uncertainty felt harder than facing whatever answer she might find.',
    date: '2026-09-02',
    readTime: '5 min read',
    image: '/images/Finding Her Father.png',
    category: 'Investigations',
    keywords: ['finding people', 'missing parent', 'family tracing', 'find biological father', 'people tracing', 'family reunification', 'private investigator', 'Christchurch', 'Canterbury', 'New Zealand'],
  },
  {
    id: 5,
    slug: 'the-boardroom',
    title: 'The Boardroom',
    subtitle: 'When privacy quietly disappears from the room where it matters most.',
    excerpt: 'It started with something small. A detail that shouldn\'t have been known. Something only ever discussed behind closed doors. At first he brushed it off — businesses are busy places, people talk. But when it happened again, word for word from a boardroom meeting, it stopped feeling like a coincidence.',
    date: '2026-06-03',
    readTime: '5 min read',
    image: '/images/Corporate Bug Sweeping Blog Image.png',
    category: 'Privacy & Security',
    keywords: ['corporate bug sweeping', 'boardroom security', 'TSCM', 'corporate espionage', 'information leaks', 'executive privacy', 'Christchurch', 'New Zealand'],
  },
  {
    id: 4,
    slug: 'watching-chloe',
    title: 'Watching Chloe',
    subtitle: 'A story about suspicion, fear, and the moment everything changed.',
    excerpt: 'He seemed to know what she was wearing, when she was going out, even how she looked. At first she tried to explain it away. Coincidence. Guesswork. But the feeling didn\'t go away. It followed her into her own home. That\'s when she called us.',
    date: '2026-04-21',
    readTime: '5 min read',
    image: '/images/Watching Chloe.png',
    category: 'Privacy & Security',
    keywords: ['hidden cameras', 'bug sweeping', 'covert surveillance', 'privacy invasion', 'TSCM', 'hidden camera detection', 'Christchurch', 'New Zealand'],
  },
  {
    id: 3,
    slug: 'reconnecting-the-missing-pieces',
    title: 'Reconnecting the Missing Pieces',
    subtitle: 'Because some questions don\'t fade.',
    excerpt: 'If someone disappeared from your life and you\'ve never stopped wondering why, you\'re not alone. Family estrangement and long-term loss of contact affect millions of people. Insight Investigations helps you uncover answers through lawful research, digital analysis, and discreet inquiries.',
    date: '2026-01-24',
    readTime: '5 min read',
    image: '/images/Faded memories and quiet moments.png',
    category: 'Investigations',
    keywords: ['missing person', 'find someone', 'tracing people', 'family reunification', 'lost contact', 'private investigator', 'Christchurch', 'New Zealand'],
  },
  {
    id: 2,
    slug: 'bug-sweeping-protecting-your-privacy',
    title: 'Bug Sweeping – Protecting Your Privacy',
    subtitle: 'Peace of Mind. Comprehensive. Secure.',
    excerpt: 'Hidden cameras and listening devices are more common than most realise. Using professional TSCM equipment, Insight Investigations detects and removes covert devices from homes, rentals, vehicles, and offices — restoring your privacy and peace of mind.',
    date: '2025-10-22',
    readTime: '5 min read',
    image: '/images/bug_detector_device.jpg',
    category: 'Privacy & Security',
    keywords: ['bug sweeping', 'hidden camera detection', 'TSCM', 'listening devices', 'GPS tracker detection', 'privacy', 'Christchurch', 'New Zealand'],
  },
  {
    id: 1,
    slug: 'cheating-partner-investigations',
    title: 'Our Cheating Partner Investigations',
    subtitle: 'Because living in doubt is worse than knowing the truth.',
    excerpt: 'At Insight Investigations, we specialise in one of the most emotionally difficult areas of private investigation: cheating partners. If you suspect your partner is being unfaithful, you\'re not alone and you\'re not wrong for wanting answers.',
    date: '2025-08-23',
    readTime: '5 min read',
    image: '/images/cheating_partner_image_converted.jpg',
    category: 'Investigations',
    keywords: ['cheating partner', 'infidelity investigation', 'relationship investigation', 'surveillance', 'private investigator', 'Christchurch', 'New Zealand'],
  },
]

export function getBlogPostMeta(slug: string): BlogPostMeta | undefined {
  return blogPostsMeta.find(post => post.slug === slug)
}
