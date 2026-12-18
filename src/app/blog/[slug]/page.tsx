'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  CalendarDaysIcon,
  ClockIcon,
  ArrowLeftIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline'
import { BlogPostSchema } from '../../../components/structured-data/BlogPostSchema'
import { getBlogPostMeta } from '../../../lib/blog-data'

const blogPosts = {
  'the-last-address-you-had': {
    id: 7,
    slug: 'the-last-address-you-had',
    title: 'The Last Address You Had',
    subtitle: 'What a private investigator can do when you\'ve lost touch and the trail has gone cold.',
    date: '2026-12-04',
    readTime: '3 min read',
    image: '/images/Holding the Last Address.png',
    category: 'Investigations',
    serviceLink: '/services/finding-people',
    content: `
You type their name into Google.

One result looks promising, until you realise the person lives in another country. Another profile has a photo that might be them, but it hasn't been updated in years. Social media leads nowhere. Public records turn up more questions than answers.

Then you come across an old address in your emails.

Could that help?

In many cases, yes.

## What an old address can tell you

An address from twenty years ago probably won't tell me where someone lives today. What it can do is help identify the right person among several people with the same name.

The same applies to a former workplace, a maiden name, an old phone number, or even a town you remember them moving to. Individually, these details may seem insignificant. Together, they can create a picture that points the investigation in the right direction.

My job is to start with what you know and carefully compare it against available records, publicly accessible information, and other legitimate sources. Where appropriate, I may make discreet enquiries to follow up a lead.

The goal isn't simply to find someone with the right name. It's to be confident I've found the right person.

For example, you might remember they worked for a particular company in Christchurch around 2005. A search result with the correct name and city is a useful starting point. If the employment history and other details line up, that lead becomes stronger. If the timeline doesn't fit, I can rule it out and continue searching.

That level of verification matters. Reaching out to the wrong person can be uncomfortable for everyone involved, especially when the reason for contact is personal or sensitive.

## What happens if I find them?

That depends on why you're looking.

If you're hoping to reconnect with a family member, old friend, or former colleague, I may be able to pass on a message and your contact details. That allows them to decide whether they'd like to make contact.

If the search relates to a legal matter, an estate, a debt, or another formal issue, we'll discuss your objectives and what information can be appropriately provided.

Every situation is different, and privacy considerations are always important.

## What to bring to the first conversation

Many people delay getting help because they think they don't have enough information.

In reality, a successful search often starts with only a handful of details.

Tell me what you're certain about and what you're less sure about. An approximate year, a former suburb, or an old workplace can all provide useful starting points.

Think back to the last time you were in contact:

• Where were they living?
• Where were they working?
• Did they use another surname or nickname?
• Do you have an old email, letter, photograph, or address?

Even small details can help narrow the search.

If you've already followed a few leads yourself, let me know where they took you. That helps me avoid retracing the same steps and gives me a clearer idea of where the search might go next.

Most importantly, I'll explain what's realistic based on the information available before you decide whether to proceed.

## Looking for someone?

I'm Luke Valentine, a licensed private investigator based in Christchurch. Through Insight Investigations, I help people trace family members, old friends, witnesses, and other individuals throughout New Zealand.

If you've reached the point where you're seeing the same search results over and over again, it may be time for a different approach.

Tell me who you're looking for, when you last had contact, and what you've already tried.

[Get in touch](/contact) for a free, confidential conversation.
    `
  },
  'finding-her-father': {
    id: 6,
    slug: 'finding-her-father',
    title: 'Finding Her Father',
    subtitle: 'Some Questions Never Truly Disappear',
    date: '2026-09-02',
    readTime: '5 min read',
    image: '/images/Finding Her Father.png',
    category: 'Investigations',
    serviceLink: '/services/finding-people',
    content: `
Some questions follow us through life.

They sit quietly in the background for years, occasionally resurfacing in unexpected moments, refusing to be completely forgotten.

For one woman, that question was simple:

Who was her father, and what had become of him?

She had never met her biological father. She knew his name, or at least the name he had once used, and over the years she had collected fragments of information about him. There were stories from family members, places he may have lived, and people who may have known him.

But fragments are not answers.

She didn't know where he was, whether he was alive, or whether he had ever wondered about the daughter he had never met.

Like many people searching for a missing parent, she carried questions that had remained unanswered for decades.

***Did he ever think about me?***

***Would he want to know me?***

***If I found him, what would I say?***

And perhaps the most difficult question of all:

***Had too much time already passed?***

Eventually, she reached a point where living with the uncertainty felt harder than facing whatever answer she might find.

She decided it was time to stop wondering.

## Following a Fading Trail

Finding someone after many years is rarely straightforward.

People move. Relationships change. Records become outdated. Online searches often produce dozens of people with the same name, each leading nowhere.

The search began with very little to work with. An old name. Historical ties to Christchurch - a handful of possible associates.

On their own, the clues seemed insignificant.

Together, they began to tell a story.

Each discovery led to another. Historical addresses revealed connections. Those connections helped separate the right person from others who shared the same name. Old records, family links, and carefully verified information gradually transformed uncertainty into confidence.

Piece by piece, the trail came into focus.

Then came the breakthrough.

The person she had spent a lifetime wondering about had finally been found.

Her father was alive.

And he was living in a rest home.

After decades of unanswered questions, the search had arrived at a place neither of us expected.

## When a Search Becomes Personal

There is often a moment in an investigation when the work stops being about records, databases, and research.

This was one of those moments.

The man we had found was no longer simply a name on paper. He was a real person, living out the later years of his life.

For the first time, the possibility of contact became real.

The discovery brought relief, but it also highlighted something else: time matters.

Had the search been delayed for another year, would the opportunity still have existed?

No one could say.

What was clear, however, was that she now had something she had never had before:

A chance.

Some investigations provide answers.

Others provide opportunities.

This one provided both.

## Opening the Door, Not Forcing It

Family tracing investigations require care, sensitivity, and respect for everyone involved.

The goal was never to force a reunion or intrude on someone's life. Instead, it was to create an opportunity for contact while respecting her father's privacy and right to choose how he wished to respond.

A message could be passed on.

Her contact details could be shared.

The door could be opened.

What happened after that would remain entirely his decision.

Finding him could never return the years they had lost. It could not answer every question or guarantee the reunion she may have hoped for.

But it gave her something invaluable:

The opportunity to reach out while that opportunity still existed.

And sometimes, that is the most important outcome an investigation can deliver.

The chance to say:

"I found you."

Before it's too late.

---

## Looking for Someone Important?

If you have spent years wondering about someone, you don't have to continue the search alone.

Insight Investigations conducts lawful, discreet [people-tracing enquiries](/services/finding-people) throughout Christchurch, Canterbury, and across New Zealand. We handle every case with professionalism, compassion, and respect for the privacy and choices of everyone involved.

Contact [Insight Investigations](/contact) today for a free and confidential discussion about how we can help.
    `
  },
  'the-boardroom': {
    id: 5,
    slug: 'the-boardroom',
    title: 'The Boardroom',
    subtitle: 'When privacy quietly disappears from the room where it matters most.',
    date: '2026-06-03',
    readTime: '5 min read',
    image: '/images/Corporate Bug Sweeping Blog Image.png',
    category: 'Privacy & Security',
    serviceLink: '/services/bug-sweeping',
    content: `
It started with something small. Nothing that immediately felt like a problem.

Just a comment - made casually - by someone outside the business.

A detail that shouldn't have been known. Something that had only ever been discussed behind closed doors.

At the time, he brushed it off.

Businesses are busy places. People talk. Information moves. Sometimes further than it should.

Still… it stayed with him.

A few weeks later, it happened again.

This time, it wasn't just a vague reference. It was specific. A conversation from a management meeting - one that had taken place in the boardroom - was repeated almost word for word by someone who had no business knowing any of it.

That's when it stopped feeling like a coincidence.

On the drive home, he replayed everything.

Who was in the room? Who spoke? Who had access?

The obvious answer was simple: someone had talked. That's usually how these things happen.

But the more he thought about it, the less comfortable that explanation felt.

The office wasn't large.

The boardroom sat at the end of the hallway, overlooking the car park. It was where the difficult conversations happened - staffing issues. Contracts. Legal matters. Strategy.

It had always felt private.

Now… it didn't.

Over the following weeks, something shifted.

You could feel it, even if no one said it out loud.

Voices dropped when sensitive topics came up. The boardroom door was checked - then checked again. People who were usually open became careful. Guarded.

Conversations started happening in hallways… or not at all.

No one wanted to be the first to say it.

But everyone was thinking the same thing.

**What if someone was listening?**

That was the worst part.

There was no proof.

No obvious device.

No unfamiliar vehicle parked outside.

No dramatic moment where everything suddenly made sense.

Just a feeling.

A growing, quiet doubt that something wasn't right.

And over time, that doubt started to spread.

Conversations were shortened.

Decisions were delayed.

Information was shared with fewer people.

Trust began to disappear.

And once that starts… it doesn't stay contained to one room.

The office itself hadn't changed.

Same reception. Same desks. Same boardroom at the end of the hall.

But something fundamental was gone.

The sense of privacy.

The sense of control.

That's usually the point where organizations stop guessing… and decide to find out what's really going on.

---

**If something in this story feels familiar - if you've had that same thought, that same feeling — you might not be imagining it. And you don't have to figure it out alone.**

Contact [Insight Investigations](/) for a confidential, no-obligation conversation about our [professional bug sweeping services](/services/bug-sweeping). We use specialist TSCM equipment to detect hidden cameras, microphones, and tracking devices — so you can feel safe in your own space again.
    `
  },
  'watching-chloe': {
    id: 4,
    slug: 'watching-chloe',
    title: 'Watching Chloe',
    subtitle: 'A story about suspicion, fear, and the moment everything changed.',
    date: '2026-04-21',
    readTime: '5 min read',
    image: '/images/Watching Chloe.png',
    category: 'Privacy & Security',
    serviceLink: '/services/bug-sweeping',
    content: `
I didn't think he would go that far. Even after everything, I told myself there were lines he wouldn't cross. But then the messages started.

He'd message commenting on what I was wearing, and he seemed to know when I was going out with friends. There were even texts about my weight and how "trim" I looked. At first, I thought he was stalking me — waiting outside my house, or even my work. Then I tried to explain it away. Mutual friends talking. Guesswork. Coincidence. Anything that made more sense than the alternative.

But the feeling didn't go away. It followed me — into my house, into my car. And then the thought came, again and again.

**Every time I took a shower, I thought: *Is he watching me?***

That's when everything changed. I stopped feeling comfortable in my own space. I started noticing everything. Power points. Lights. Anything that could be… something else. And even when I didn't find anything, it didn't help. Because I had no idea what I was actually looking for.

I didn't want to be wrong. But I didn't want to be right either. Because if I was right… What does that even mean?

I live alone. I always have. I'd leave internal doors open without thinking. Why wouldn't I? No one could see me — at least, that's what I believed. I'd walk around in a towel. Lie in the sun in my living room in my underwear. Just normal things people do when they live alone.

When I first made contact, the investigator suggested we talk outside, in the driveway. At the time, it felt strange. But it made perfect sense. If there was something listening inside, there was no point talking about it in there.

On the day he arrived, he carried a small, sturdy case. I caught a glimpse of the equipment inside — it looked like something from outer space.

He stepped inside without a word and began moving through the house. Slowly. Methodically. Scanning every inch. Not a sound. Not a single wasted movement. He checked places I hadn't even considered.

I stood there, heart pounding through the agonising wait as he moved from room to room.

Then, in the hallway, he suddenly stopped.

He was looking up at the smoke alarm.

I watched as he raised his torch and leaned in closer… and closer… and closer.

Then he turned.

His eyes locked onto mine.

**And in that instant, everything seemed to stop…**

---

**If something in this story feels familiar — if you've had that same thought, that same feeling — you're not imagining it. And you don't have to figure it out alone.**

Contact [Insight Investigations](/) for a confidential, no-obligation conversation about our [professional bug sweeping services](/services/bug-sweeping). We use specialist TSCM equipment to detect hidden cameras, microphones, and tracking devices — so you can feel safe in your own space again.
    `
  },
  'reconnecting-the-missing-pieces': {
    id: 3,
    slug: 'reconnecting-the-missing-pieces',
    title: 'Reconnecting the Missing Pieces',
    subtitle: 'Because some questions don\'t fade.',
    date: '2026-01-24',
    readTime: '5 min read',
    image: '/images/Faded memories and quiet moments.png',
    category: 'Investigations',
    serviceLink: '/services/finding-people',
    content: `
There's probably someone you still think about.

Not in a dramatic way. Just quietly. A name that comes up now and then. A person you once knew well, who somehow slipped out of your life without a proper ending.

It might be a family member you lost contact with years ago. A parent, sibling, or child with whom the relationship was fractured and was never repaired. A close friend who drifted away as life got busy. Or someone whose disappearance has never fully made sense.

Most people don't talk about this out loud. But the question stays with them.

**What actually happened to them?**

After years of doing this work, I can tell you that wondering is far more common than people admit.

## How People Really Become Lost

In most cases, no one vanishes overnight.

What I see, again and again, is a slow unravelling. A move to a new city. A change of phone number. A name change. A relationship breakdown. Then time does the rest.

People assume social media makes finding someone easy. In reality, it often makes it harder. Profiles disappear. Details don't line up. You think you've found the right person, only to realise it's not them at all.

And this situation isn't rare:

• Around one in four people are estranged from at least one close family member, often without closure.

• Tracing and reunification services help thousands of families reconnect every year, many after decades apart.

• In missing-person-style investigations, most cases involve ordinary people who simply lost contact, not crime or abduction.

What makes it difficult isn't just the absence.

It's the unanswered questions.

Are they okay?
Did they leave on purpose?
Would they even want to hear from you now?

For many people, that uncertainty carries more weight than any truth might.

## How I Help You

My job is to find answers, not to create drama or force outcomes.

Every case is different, but when I'm helping someone locate a long-lost person, the work often involves:

• **Detailed background research**: Following historical addresses, identity changes, and long-term records.

• **Digital and online analysis**: Picking up indirect or forgotten online traces that don't show up in simple searches.

• **Lawful public record checks**: Using legitimate information sources that most people don't know how to access or interpret.

• **Careful local inquiries**: When appropriate, make discreet checks without drawing attention or causing distress.

I don't force contact. If someone is located, everything is handled ethically and with care. Privacy, boundaries, and the emotional reality on both sides always come first.

## What This Gives You

It gives you clarity.

Sometimes that means reconnecting. Sometimes it simply confirms that the person is safe and living their life. And sometimes it provides closure to something that's been left unresolved for far too long.

Whatever the outcome, you're no longer filling in the gaps with guesses and "what ifs".

Knowing what happened allows you to move forward with understanding rather than uncertainty.

## Take the First Step

If there's someone you've wondered about for years, you don't have to keep carrying that question on your own.

I offer confidential, no-obligation conversations where we talk through your situation properly and realistically - no pressure, no promises that can't be kept.

---

**Summary:**

If someone disappeared from your life and you've never stopped wondering why, you're not alone. Family estrangement and long-term loss of contact affect millions of people. Insight Investigations helps you uncover answers through lawful research, digital analysis, and discreet inquiries - because in my experience, clarity is almost always better than wondering.
    `
  },
  'bug-sweeping-protecting-your-privacy': {
    id: 2,
    slug: 'bug-sweeping-protecting-your-privacy',
    title: 'Bug Sweeping – Protecting Your Privacy',
    subtitle: 'Peace of Mind. Comprehensive. Secure.',
    date: '2025-10-22',
    readTime: '5 min read',
    image: '/images/bug_detector_device.jpg',
    category: 'Privacy & Security',
    serviceLink: '/services/bug-sweeping',
    content: `
At Insight Investigations, we understand that privacy isn't a luxury — it's a necessity. Whether it's your home, your rental, your office, or even a short-term stay like an Airbnb, the thought that someone could be listening, watching, or tracking is deeply unsettling. That's where our bug sweeping service comes in.

## The Hidden Reality

You might assume that hidden cameras and listening devices belong in spy movies. But the truth is, they're more common than most people realise — and easier than ever to purchase and hide.

A survey by Inman News revealed that respondents reported finding hidden cameras in Airbnb or rental properties an alarming one in ten times they stayed somewhere new. Meanwhile, a UK study conducted by YouGov found that 14% of people admitted to secretly recording someone without their knowledge.

Judging by these statistics, covert recording devices may be far more widespread than expected. Estimates suggest that up to 10% of homes, offices, and short-term rentals could have hidden cameras or microphones at any given time.

These aren't rare cases — they're warning signs that modern technology has made surveillance cheap, discreet, and accessible to anyone with a motive.

## Why Bug Sweeping Makes Sense

• Hidden cameras, microphones, and GPS trackers are small, affordable, and easy to conceal.

• Short-term rentals, motels, and shared offices are frequent targets — devices can be planted and forgotten.

• Business and legal environments are at risk of corporate spying or data theft.

• Once in place, a hidden device can record or transmit data continuously without detection.

• Public showers and toilets are particularly susceptible to being bugged.

• Relationship breakups can end with devices being planted and privacy affected.

A professional bug sweep helps identify and eliminate these risks — restoring confidence and privacy where it matters most.

## What a Professional Bug Sweep Involves

When you engage Insight Investigations, the process is discreet and precise — carried out by an expert using professional-grade TSCM (Technical Surveillance Counter-Measures) equipment.

• **Confidential discussion** to understand your concerns and identify areas to inspect.

• **Full sweep** of your home, office, vehicle, council building, or rental using specialised detection tools.

• **Detection** of hidden cameras, microphones, GPS trackers, and wireless transmitters.

• **Immediate advice and documentation** if a device is located.

• **Summary report** detailing what was checked, what was found, and recommended next steps.

• **Ongoing security advice**.

## When You Should Consider a Sweep

• Staying in an Airbnb, motel, or short-term rental, and want to ensure your privacy.

• Moving into a new rental, office, or commercial space and need reassurance before settling in.

• Holding meetings in council buildings, shared offices, or public venues where confidentiality matters.

• After a breakup, tenancy dispute, or workplace conflict, when you suspect monitoring.

• Experiencing unusual phone interference, fast battery drain, or suspicious tracking alerts.

• Managing sensitive business, legal, or personal information that must remain private.

## Taking the First Step

You don't need to be certain — only suspicious. A professional sweep doesn't assume you're being watched; it confirms whether you are. Contact Insight Investigations for a confidential consultation. We'll explain the process, carry out a comprehensive sweep, and provide a clear, evidence-based report — so you can make informed decisions and take back control of your privacy.

Visit [insightinvestigations.co.nz](/) for a free, confidential consultation.

---

**Summary:**

Hidden cameras and listening devices are more common than most realise. Using professional TSCM equipment, Insight Investigations detects and removes covert devices from homes, rentals, vehicles, and offices — restoring your privacy and peace of mind.
    `
  },
  'cheating-partner-investigations': {
    id: 1,
    slug: 'cheating-partner-investigations',
    title: 'Our Cheating Partner Investigations',
    subtitle: 'Because living in doubt is worse than knowing the truth.',
    date: '2025-08-23',
    readTime: '5 min read',
    image: '/images/cheating_partner_image_converted.jpg',
    category: 'Investigations',
    serviceLink: '/services/cheating-partner',
    content: `
At Insight Investigations, we specialise in one of the most emotionally difficult areas of private investigation: cheating partners. If you suspect your partner is being unfaithful, you're not alone and you're not wrong for wanting answers.

## The Reality of Infidelity

Infidelity is more common than most people realise. Research shows that around 22% of men and 14% of women admit to cheating on a partner during a relationship. And those figures only include the people who were willing to admit it. With dating apps, private messaging, and social media making secrecy easier than ever, these numbers are likely even higher.

But what's worse than being cheated on?

**Not knowing.**

The suspicion. The constant guessing. The sleepless nights. Living in that fog of uncertainty is exhausting, and it erodes your confidence and peace of mind.

That's where we come in.

## What We Do

Our investigations are tailored to your situation and carried out with complete discretion. You don't need to confront your partner or risk damaging your relationship further by snooping; we handle it professionally, quietly, and legally.

We use proven techniques, including:

• **Physical surveillance**: Monitoring movements to confirm where they are and who they're with.

• **Social media and dating app analysis**: Searching for evidence of secret profiles or online activity.

• **Background checks**: Investigating unexplained trips, unknown addresses, or suspicious third parties.

• **Neighbourhood and lifestyle inquiries**: Gathering discreet intel when needed.

## What You Get

You'll receive a clear, evidence-based report of our findings, complete with photos or video (where applicable). Whether we confirm infidelity or prove your suspicions wrong, you'll gain clarity, control, and peace of mind.

Because knowledge is power, and once you know the truth, you can decide your next move with confidence.

## Take the First Step

Stop wondering. Stop doubting yourself. You deserve answers.

Visit [insightinvestigations.co.nz](/) or [cheaters.co.nz](https://cheaters.co.nz) for a free, confidential consultation.

---

**Summary:**

At Insight Investigations, we specialise in discreet, professional cheating partner investigations. With around 22% of men and 14% of women admitting to infidelity, suspicions are often well-founded. We use proven techniques like surveillance, social media analysis, and background checks to uncover the truth - giving you clear evidence and peace of mind. Because knowing is always better than wondering. Visit [cheaters.co.nz](https://cheaters.co.nz) to take the first step.
    `
  }
}

interface BlogPostPageProps {
  params: {
    slug: string
  }
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = blogPosts[params.slug as keyof typeof blogPosts]
  
  if (!post) {
    notFound()
  }

  const formatContent = (content: string) => {
    return content.split('\n\n').map((paragraph, index) => {
      if (paragraph.startsWith('## ')) {
        return (
          <h2 key={index} className="text-2xl font-bold text-white mt-8 mb-4 font-serif">
            {paragraph.replace('## ', '')}
          </h2>
        )
      }
      if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
        return (
          <p key={index} className="text-lg font-semibold text-white mb-4 text-center"
            dangerouslySetInnerHTML={{
              __html: paragraph.replace(/\*\*(.*)\*\*/, '$1').replace(/\*(.*?)\*/g, '<em>$1</em>')
            }}
          />
        )
      }
      if (paragraph.startsWith('• ')) {
        const items = paragraph.split('\n').filter(item => item.startsWith('• '))
        return (
          <ul key={index} className="space-y-3 mb-6">
            {items.map((item, itemIndex) => (
              <li key={itemIndex} className="flex items-start">
                <span className="w-2 h-2 bg-gray-400 rounded-full mt-3 mr-3 flex-shrink-0" />
                <span 
                  className="text-gray-300 leading-relaxed"
                  dangerouslySetInnerHTML={{
                    __html: item.replace('• ', '').replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>')
                  }}
                />
              </li>
            ))}
          </ul>
        )
      }
      if (paragraph.startsWith('---')) {
        return <hr key={index} className="border-gray-600 my-8" />
      }
      if (paragraph.trim()) {
        return (
          <p 
            key={index} 
            className="text-gray-300 leading-relaxed mb-6"
            dangerouslySetInnerHTML={{
              __html: paragraph
                .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>')
                .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" class="text-blue-400 hover:text-blue-300 underline">$1</a>')
            }}
          />
        )
      }
      return null
    }).filter(Boolean)
  }

  return (
    <div className="relative isolate min-h-screen bg-background pt-20">
      {(() => {
        const meta = getBlogPostMeta(params.slug)
        return meta ? (
          <BlogPostSchema
            title={meta.title}
            description={meta.excerpt}
            slug={meta.slug}
            date={meta.date}
            image={meta.image}
          />
        ) : null
      })()}
      <div className="mx-auto max-w-4xl px-6 py-12 lg:px-8">
        {/* Breadcrumb */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Link
            href="/blog"
            className="inline-flex items-center text-gray-400 hover:text-white transition-colors duration-200"
          >
            <ArrowLeftIcon className="w-4 h-4 mr-2" />
            Back to Blog
          </Link>
        </motion.div>

        <article>
          {/* Header */}
          <motion.header
            className="mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {/* Category Badge */}
            <div className="mb-4">
              <span className="inline-flex items-center rounded-full bg-gray-700 px-3 py-1 text-sm font-medium text-gray-200">
                {post.category}
              </span>
            </div>

            {/* Title and Subtitle */}
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl font-serif mb-4">
              {post.title}
            </h1>
            {post.subtitle && (
              <p className="text-xl text-gray-300 italic mb-6">
                {post.subtitle}
              </p>
            )}

            {/* Meta Information */}
            <div className="flex flex-wrap items-center text-sm text-gray-400 gap-4 mb-8">
              <div className="flex items-center">
                <CalendarDaysIcon className="w-4 h-4 mr-2" />
                <time dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString('en-NZ', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </time>
              </div>
              <div className="flex items-center">
                <ClockIcon className="w-4 h-4 mr-2" />
                <span>{post.readTime}</span>
              </div>
            </div>
          </motion.header>

          {/* Featured Image */}
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative h-96 overflow-hidden rounded-xl shadow-2xl">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            className="prose prose-invert prose-lg max-w-none"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="text-gray-300 leading-relaxed space-y-6">
              {formatContent(post.content)}
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div
            className="mt-12 bg-gray-800 border border-gray-700 rounded-2xl p-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-2xl font-bold text-white mb-4 font-serif">
              Need Professional Investigation Services?
            </h3>
            <p className="text-gray-300 mb-6">
              Every case is unique. Get a free, confidential consultation to discuss how we can help you find the answers you need.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center rounded-lg bg-white px-6 py-3 text-base font-semibold text-gray-900 shadow-lg hover:bg-gray-100 transition-all duration-200"
              >
                Get Free Consultation
                <ArrowRightIcon className="w-4 h-4 ml-2" />
              </Link>
              <Link
                href={post.serviceLink}
                className="inline-flex items-center rounded-lg border border-gray-600 bg-gray-800 px-6 py-3 text-base font-semibold text-white hover:bg-gray-700 transition-all duration-200"
              >
                Learn More About This Service
              </Link>
            </div>
          </motion.div>
        </article>

        {/* Back to Blog */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Link
            href="/blog"
            className="inline-flex items-center text-gray-400 hover:text-white transition-colors duration-200"
          >
            <ArrowLeftIcon className="w-4 h-4 mr-2" />
            Back to All Articles
          </Link>
        </motion.div>
      </div>
    </div>
  )
}