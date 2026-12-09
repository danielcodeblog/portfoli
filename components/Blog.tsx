import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, BookOpen, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BLOG_POSTS } from '../constants';
import { ASSETS } from '../src/assets';
import { useAdSenseScript } from './useAdSenseScript';

const updateMetaTags = (post: (typeof BLOG_POSTS)[0] | null) => {
  const defaultTitle = 'yourtchguy | Daniel Samuel | Digital Experiences & Web Architecture';
  const defaultDesc =
    'Deep tech analysis, hardware engineering reviews, and elite custom web development architectures. Discover the intersection of high-performance logic and visual aesthetics.';
  const defaultUrl = 'https://yourtechguyng.com';
  const defaultImage = ASSETS.images.heroPortrait;

  const title = post ? `${post.title} | yourtchguy` : defaultTitle;
  const desc = post ? post.excerpt : defaultDesc;
  const url = post ? `${defaultUrl}/blog/${post.slug}` : defaultUrl;
  const image = post ? post.imageUrl : defaultImage;

  document.title = title;

  const metaTitle = document.querySelector('meta[name="title"]');
  if (metaTitle) metaTitle.setAttribute('content', title);

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', desc);

  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.setAttribute('href', url);

  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', title);

  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', desc);

  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.setAttribute('content', url);

  const ogImage = document.querySelector('meta[property="og:image"]');
  if (ogImage) ogImage.setAttribute('content', image);

  const twTitle = document.querySelector('meta[property="twitter:title"]');
  if (twTitle) twTitle.setAttribute('content', title);

  const twDesc = document.querySelector('meta[property="twitter:description"]');
  if (twDesc) twDesc.setAttribute('content', desc);

  const twUrl = document.querySelector('meta[property="twitter:url"]');
  if (twUrl) twUrl.setAttribute('content', url);

  const twImage = document.querySelector('meta[property="twitter:image"]');
  if (twImage) twImage.setAttribute('content', image);
};

const Blog: React.FC = () => {
  const [activePost, setActivePost] = useState<(typeof BLOG_POSTS)[0] | null>(null);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  const location = useLocation();
  const navigate = useNavigate();

  useAdSenseScript();

  const markImageFailed = (id: number) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  React.useEffect(() => {
    const pathParts = location.pathname.split('/');
    if (pathParts[1] === 'blog' && pathParts[2]) {
      const slug = pathParts[2];
      const post = BLOG_POSTS.find((p) => p.slug === slug);
      if (post) {
        setActivePost(post);
        const blogSec = document.getElementById('blog');
        if (blogSec) {
          blogSec.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        setActivePost(null);
      }
    } else {
      setActivePost(null);
    }
  }, [location.pathname]);

  React.useEffect(() => {
    updateMetaTags(activePost);

    if (activePost) {
      const expectedPath = `/blog/${activePost.slug}`;
      if (location.pathname !== expectedPath) {
        navigate(expectedPath, { replace: false });
      }
    } else if (location.pathname.startsWith('/blog/')) {
      navigate('/', { replace: false });
    }
  }, [activePost, navigate, location.pathname]);

  React.useEffect(() => {
    if (activePost) {
      document.body.style.overflow = 'hidden';
      document.body.classList.add('popup-open');
      window.dispatchEvent(new CustomEvent('popup-state', { detail: { open: true } }));
    } else {
      document.body.style.overflow = '';
      document.body.classList.remove('popup-open');
      window.dispatchEvent(new CustomEvent('popup-state', { detail: { open: false } }));
    }
    return () => {
      document.body.style.overflow = '';
      document.body.classList.remove('popup-open');
      window.dispatchEvent(new CustomEvent('popup-state', { detail: { open: false } }));
    };
  }, [activePost]);

  const featured = BLOG_POSTS[0];
  const sidePosts = BLOG_POSTS.slice(1, 3);
  const gridPosts = BLOG_POSTS.slice(3);

  return (
    <section
      id="blog"
      className="py-20 md:py-28 bg-[#EFECE6] px-6 md:px-12 lg:px-16 relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto space-y-12 md:space-y-14">
        {/* Title and Intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/10 pb-8"
        >
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF4D12] font-semibold block">
              07 · Articles &amp; Essays
            </span>
            <h2
              className="font-heading font-black tracking-tighter text-[#111418] uppercase leading-[0.9]"
              style={{
                fontSize: 'clamp(2.75rem, 5.5vw, 5.25rem)',
                textWrap: 'balance',
              }}
            >
              Ideas &amp; <span className="text-[#FF4D12]">Insights</span>
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-sm leading-relaxed">
            Architectural breakdowns, frontend performance engineering, and notes on digital craft.
          </p>
        </motion.div>

        {/* Spotlight + Side Posts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Big Featured Spotlight Card */}
          <motion.article
            id="blog-spotlight"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -5 }}
            className="lg:col-span-8 group relative bg-[#111418] border border-white/10 rounded-3xl p-6 sm:p-8 md:p-10 text-white shadow-xl transition-shadow duration-300 hover:shadow-2xl overflow-hidden cursor-pointer flex flex-col justify-between"
            onClick={() => setActivePost(featured)}
          >
            <div className="w-full h-56 sm:h-72 md:h-80 overflow-hidden rounded-2xl relative mb-6 border border-white/10 bg-[#0D0F12] flex-shrink-0">
              {!failedImages[featured.id] ? (
                <img
                  src={featured.imageUrl}
                  alt={featured.title}
                  referrerPolicy="no-referrer"
                  onError={() => markImageFailed(featured.id)}
                  className="w-full h-full object-cover transform group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#181C22] p-6 text-center">
                  <span className="font-heading font-black text-2xl uppercase text-white/70">
                    {featured.title}
                  </span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#111418]/80 via-[#111418]/20 to-transparent" />
            </div>

            <div className="relative z-10 flex-grow flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-white/65 mb-3">
                  <span className="text-[#FF4D12] font-semibold">Featured</span>
                  <span aria-hidden="true">·</span>
                  <span>{featured.date}</span>
                  {featured.readTime && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{featured.readTime} read</span>
                    </>
                  )}
                </div>

                <h3 className="text-3xl sm:text-4xl font-heading font-black uppercase text-white mb-3 leading-tight group-hover:text-[#FF4D12] transition-colors duration-200">
                  {featured.title}
                </h3>

                <p className="text-sm sm:text-[15px] text-white/75 leading-relaxed mb-6 line-clamp-2 max-w-2xl">
                  {featured.excerpt}
                </p>
              </div>

              <div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActivePost(featured);
                  }}
                  className="group/btn inline-flex items-center gap-2.5 bg-[#FF4D12] text-white font-bold text-xs uppercase tracking-wider py-3 px-6 rounded-full shadow-lg hover:bg-white hover:text-[#111418] transition-all duration-200 whitespace-nowrap shrink-0"
                >
                  <span>Read Full Essay</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:rotate-45" />
                </button>
              </div>
            </div>
          </motion.article>

          {/* Right Column: 2 Side Posts */}
          <div id="blog-sidebar" className="lg:col-span-4 flex flex-col justify-between gap-6">
            {sidePosts.map((post, idx) => (
              <motion.article
                key={post.id}
                id={`blog-side-card-${post.id}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: 0.08 + idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -5 }}
                className="w-full flex-1 group relative bg-white hover:bg-stone-50 border border-black/10 rounded-3xl p-5 cursor-pointer transition-shadow duration-200 hover:shadow-lg flex flex-col justify-between"
                onClick={() => setActivePost(post)}
              >
                <div>
                  <div className="w-full h-36 overflow-hidden rounded-xl relative mb-4 bg-[#111418]">
                    {!failedImages[post.id] ? (
                      <img
                        src={post.imageUrl}
                        alt={post.title}
                        referrerPolicy="no-referrer"
                        onError={() => markImageFailed(post.id)}
                        className="w-full h-full object-cover transform group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-[#181C22] p-4 text-center">
                        <span className="font-heading font-bold text-sm uppercase text-white/70">
                          {post.title}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-4 mb-2 text-xs font-mono text-slate-500">
                    <span>
                      {post.date}
                      {post.readTime ? ` · ${post.readTime}` : ''}
                    </span>
                    <span className="font-bold text-slate-400 group-hover:text-[#FF4D12] tabular-nums transition-colors">
                      0{idx + 2}
                    </span>
                  </div>

                  <h4 className="text-xl font-heading font-black uppercase text-[#111418] mb-2 leading-tight tracking-tight group-hover:text-[#FF4D12] transition-colors">
                    {post.title}
                  </h4>

                  <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 group-hover:text-[#FF4D12] mt-4 transition-colors">
                  <span>Explore Post</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Technical Library Divider */}
        <div className="pt-4">
          <div className="flex items-center justify-between border-b border-black/10 pb-4">
            <p className="text-xs font-mono tracking-[0.2em] uppercase text-slate-600 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#FF4D12]" aria-hidden="true" />
              <span>Technical Library</span>
            </p>
            <span className="text-xs font-mono text-slate-500 tabular-nums">
              {gridPosts.length} Articles
            </span>
          </div>
        </div>

        {/* Bottom Grid */}
        <div id="blog-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {gridPosts.map((post, idx) => (
            <motion.article
              key={post.id}
              id={`blog-grid-card-${post.id}`}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: (idx % 3) * 0.07, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -5 }}
              className="w-full group relative bg-white hover:bg-stone-50 border border-black/10 rounded-3xl p-6 cursor-pointer transition-shadow duration-200 hover:shadow-lg flex flex-col justify-between"
              onClick={() => setActivePost(post)}
            >
              <div>
                <div className="w-full h-44 overflow-hidden rounded-xl relative mb-5 bg-[#111418]">
                  {!failedImages[post.id] ? (
                    <img
                      src={post.imageUrl}
                      alt={post.title}
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed(post.id)}
                      className="w-full h-full object-cover transform group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[#181C22] p-4 text-center">
                      <span className="font-heading font-bold text-base uppercase text-white/70">
                        {post.title}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between gap-4 mb-2.5 text-xs font-mono text-slate-500">
                  <span>
                    {post.date}
                    {post.readTime ? ` · ${post.readTime}` : ''}
                  </span>
                  <span className="font-bold text-slate-400 group-hover:text-[#FF4D12] tabular-nums transition-colors">
                    {idx + 4 < 10 ? `0${idx + 4}` : idx + 4}
                  </span>
                </div>

                <h4 className="text-xl font-heading font-black uppercase text-[#111418] mb-2.5 leading-snug group-hover:text-[#FF4D12] transition-colors">
                  {post.title}
                </h4>

                <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-black/5 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-500 group-hover:text-[#FF4D12] transition-colors">
                <span>Read Article</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activePost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[2000] flex items-center justify-center bg-[#111418]/85 backdrop-blur-md p-4 sm:p-6 md:p-10"
            onClick={() => setActivePost(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white text-[#111418] w-full max-w-4xl h-full max-h-[90vh] overflow-y-auto rounded-3xl border border-black/10 shadow-2xl relative flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-white/95 backdrop-blur-md z-30 px-6 sm:px-10 py-5 border-b border-black/10 flex justify-between items-center">
                <span className="text-xs font-mono text-[#FF4D12] font-semibold">
                  {activePost.date}
                  {activePost.readTime ? ` · ${activePost.readTime} read` : ''}
                </span>
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  className="p-2 rounded-full bg-stone-100 hover:bg-[#FF4D12] text-stone-700 hover:text-white transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center"
                  aria-label="Close article"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-10 space-y-8 flex-grow">
                <div className="space-y-4">
                  <h3 className="text-3xl sm:text-4xl md:text-5xl font-heading font-black tracking-tight uppercase leading-tight text-[#111418]">
                    {activePost.title}
                  </h3>
                  <p className="text-base sm:text-lg font-medium text-slate-600 leading-relaxed max-w-3xl">
                    {activePost.excerpt}
                  </p>
                </div>

                {!failedImages[activePost.id] && (
                  <div className="w-full h-56 sm:h-72 md:h-96 overflow-hidden rounded-2xl relative border border-black/10 bg-[#111418]">
                    <img
                      src={activePost.imageUrl}
                      alt={activePost.title}
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed(activePost.id)}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="pt-6 border-t border-black/10">
                  <div className="max-w-none space-y-5 text-sm sm:text-base md:text-lg text-slate-700 leading-relaxed">
                    {activePost.content.split('\n\n').map((paragraph, index) => (
                      <p key={index} className="whitespace-pre-line">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Blog;
