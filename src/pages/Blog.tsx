import { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, Tag } from 'lucide-react';
import GlassCard from '@/src/components/GlassCard';
import Button from '@/src/components/Button';
import { cn } from '@/src/lib/utils';

const posts = [
  {
    title: 'How to Build Relevant Backlinks Without Spam',
    excerpt:
      'A structured approach to manual outreach that earns high-authority editorial links while protecting domain trust.',
    category: 'Link Building',
    date: 'Mar 15, 2026',
    readTime: '6 min read',
  },
  {
    title: 'What Makes Outreach Campaigns Actually Work',
    excerpt:
      'Why personalized value propositions and site-level relevance drive higher reply rates in SaaS and AI niches.',
    category: 'SEO Outreach',
    date: 'Mar 02, 2026',
    readTime: '8 min read',
  },
  {
    title: 'Link Building for SaaS Brands: What Matters Most',
    excerpt:
      'How topical authority and steady link velocity work together to lift commercial comparison and feature pages.',
    category: 'SaaS SEO',
    date: 'Feb 18, 2026',
    readTime: '5 min read',
  },
  {
    title: 'Why Relevance Beats Volume in Modern SEO',
    excerpt:
      'Why a single editorial mention on a genuinely relevant publication outperforms dozens of low-trust links.',
    category: 'SEO Strategy',
    date: 'Feb 05, 2026',
    readTime: '7 min read',
  },
];

const categories = ['All', 'Link Building', 'SEO Outreach', 'SaaS SEO', 'SEO Strategy'];

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const visiblePosts =
    selectedCategory === 'All'
      ? posts
      : posts.filter((post) => post.category === selectedCategory);

  return (
    <div className="bg-white pb-24 space-y-16">
      {/* Header */}
      <section className="container mx-auto px-6 max-w-6xl pt-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto space-y-4"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Blog</p>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-950">SEO &amp; Outreach Notes</h1>
          <p className="text-base md:text-lg text-slate-600 leading-relaxed">
            Practical frameworks on white-hat link building, outreach campaigns, and organic authority.
          </p>
        </motion.div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-wrap justify-center gap-2.5">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  'px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer border',
                  active
                    ? 'bg-slate-950 text-white border-slate-950'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-900'
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* Blog Grid */}
      <section className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visiblePosts.map((post, i) => (
            <GlassCard key={post.title} delay={i * 0.05} className="flex flex-col h-full">
              <div className="space-y-4 flex-grow">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <div className="flex items-center text-slate-900">
                    <Tag className="w-3.5 h-3.5 mr-1.5" /> {post.category}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-3.5 h-3.5 mr-1.5" /> {post.date}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-950">{post.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{post.excerpt}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center text-xs text-slate-500 font-medium">
                  <Clock className="w-3.5 h-3.5 mr-1.5" /> {post.readTime}
                </div>
                <Link
                  to="/contact"
                  className="text-slate-950 font-semibold text-xs inline-flex items-center group hover:underline"
                >
                  Discuss Topic{' '}
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-6 max-w-5xl">
        <div className="rounded-3xl bg-slate-50 border border-slate-200/90 py-14 px-6 text-center space-y-5">
          <h2 className="text-3xl font-bold text-slate-950">Want Tailored Outreach Advice?</h2>
          <p className="text-slate-600 text-base max-w-xl mx-auto">
            Share your website URL and target pages for a quick off-page review.
          </p>
          <Link to="/contact">
            <Button size="lg">Get in Touch</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
