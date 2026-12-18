'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { CalendarDaysIcon, ArrowRightIcon } from '@heroicons/react/24/outline'

const blogPosts = [
  {
    id: 7,
    slug: 'the-last-address-you-had',
    title: 'The Last Address You Had',
    subtitle: 'What a private investigator can do when you\'ve lost touch and the trail has gone cold.',
    excerpt: 'An old address, a former workplace or an uncertain name might be enough to start a search. Christchurch private investigator Luke Valentine explains how he follows those leads and what happens if he finds the person you’re looking for.',
    date: '2026-12-04',
    readTime: '3 min read',
    image: '/images/Holding the Last Address.png',
    category: 'Investigations'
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
    category: 'Investigations'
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
    category: 'Privacy & Security'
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
    category: 'Privacy & Security'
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
    category: 'Investigations'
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
    category: 'Privacy & Security'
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
    category: 'Investigations'
  }
]

export default function BlogPage() {
  return (
    <div className="relative isolate min-h-screen bg-background pt-20">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        {/* Header Section */}
        <motion.div 
          className="mx-auto max-w-3xl text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl font-serif">
            Latest Insights
          </h1>
          <p className="mt-6 text-xl leading-8 text-secondary">
            Expert insights, case studies, and professional guidance from New Zealand's trusted private investigators.
          </p>
        </motion.div>

        {/* Blog Posts Grid */}
        <div className="mx-auto mt-16 max-w-6xl">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 xl:grid-cols-3">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.id}
                className="group relative bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-700"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link href={`/blog/${post.slug}`} className="block">
                  {/* Featured Image */}
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent" />
                    
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center rounded-full bg-white/10 backdrop-blur-sm px-3 py-1 text-xs font-medium text-white">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    {/* Meta Information */}
                    <div className="flex items-center text-sm text-gray-400 mb-4">
                      <CalendarDaysIcon className="w-4 h-4 mr-2" />
                      <time dateTime={post.date}>
                        {new Date(post.date).toLocaleDateString('en-NZ', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </time>
                      <span className="mx-2">•</span>
                      <span>{post.readTime}</span>
                    </div>

                    {/* Title and Subtitle */}
                    <h2 className="text-xl font-semibold text-white group-hover:text-gray-200 transition-colors duration-200 font-serif mb-2">
                      {post.title}
                    </h2>
                    {post.subtitle && (
                      <h3 className="text-sm font-medium text-gray-300 mb-3 italic">
                        {post.subtitle}
                      </h3>
                    )}

                    {/* Excerpt */}
                    <p className="text-gray-300 leading-relaxed mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>

                    {/* Read More Link */}
                    <div className="flex items-center text-sm font-semibold text-white group-hover:text-gray-200 transition-colors duration-200">
                      Read full article
                      <ArrowRightIcon className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Empty State for Future Posts */}
        <motion.div
          className="mx-auto mt-16 max-w-2xl text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-8">
            <h3 className="text-xl font-semibold text-white mb-4 font-serif">
              More Articles Coming Soon
            </h3>
            <p className="text-gray-300 mb-6">
              We're regularly adding new insights and case studies. Stay tuned for more expert guidance on investigations and security matters.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-lg bg-white px-6 py-3 text-base font-semibold text-gray-900 shadow-lg hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-all duration-200"
            >
              Have a Question?
              <ArrowRightIcon className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}