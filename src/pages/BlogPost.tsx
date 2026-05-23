import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, User, Tag, Share2 } from 'lucide-react';
import NeoBadge from '../components/ui/NeoBadge';
import SEO from '../components/SEO';
import EmailCapture from '../components/EmailCapture';
import { blogApi } from '../lib/supabase';
import type { BlogPost as BlogPostType } from '../types';
import { formatDate } from '../lib/utils';

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPostType | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<BlogPostType[]>([]);

  useEffect(() => {
    const fetchPost = async () => {
      if (!slug) return;
      const data = await blogApi.getBySlug(slug);
      setPost(data);
      if (data) {
        const allPosts = await blogApi.getAll();
        const related = allPosts
          .filter(p => p.id !== data.id && p.published)
          .filter(p => p.tags.some(tag => data.tags.includes(tag)))
          .slice(0, 3);
        setRelatedPosts(related);
      }
    };
    fetchPost();
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return (
      <div className="neo-section">
        <div className="neo-container mx-auto px-4 text-center">
          <p className="text-lg text-neo-black/60">Post not found.</p>
          <Link to="/blog" className="neo-button mt-4 inline-block">
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareTitle = post.title;

  return (
    <div>
      {post && (
        <SEO
          title={post.title}
          description={post.excerpt}
          keywords={post.tags}
          image={post.featured_image || undefined}
          type="article"
          publishedTime={post.created_at}
          modifiedTime={post.updated_at}
          author={post.author}
          tags={post.tags}
        />
      )}

      {/* Hero */}
      <section className="relative bg-neo-black text-white py-24">
        {post.featured_image && (
          <div className="absolute inset-0 overflow-hidden">
            <img
              src={post.featured_image}
              alt={post.title}
              className="w-full h-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neo-black via-neo-black/80 to-transparent" />
          </div>
        )}
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>

            <div className="flex flex-wrap gap-2 mb-6">
              {post.tags.map(tag => (
                <NeoBadge key={tag} variant="info">{tag}</NeoBadge>
              ))}
            </div>

            <h1 className="neo-title mb-6">{post.title}</h1>

            <div className="flex flex-wrap items-center gap-6 text-sm text-white/70">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{formatDate(post.created_at)}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="neo-section bg-white">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            <motion.div
              className="lg:col-span-3"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="prose prose-lg max-w-none">
                <div className="text-neo-black/80 leading-relaxed whitespace-pre-wrap">
                  {post.content}
                </div>
              </div>

              {/* Post Email Capture */}
              <div className="mt-12">
                <EmailCapture
                  variant="inline"
                  title="Enjoyed this article?"
                  description="Subscribe for more insights on design, technology, and creative strategy."
                  buttonText="Subscribe"
                  tags={post.tags}
                />
              </div>

              {/* Share */}
              <div className="mt-12 pt-8 border-t-3 border-neo-black">
                <div className="flex items-center gap-4">
                  <span className="font-bold flex items-center gap-2">
                    <Share2 className="w-4 h-4" />
                    Share
                  </span>
                  <a
                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 neo-border flex items-center justify-center hover:bg-neo-black hover:text-white transition-colors text-xs font-bold"
                  >
                    X
                  </a>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 neo-border flex items-center justify-center hover:bg-neo-black hover:text-white transition-colors text-xs font-bold"
                  >
                    in
                  </a>
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 neo-border flex items-center justify-center hover:bg-neo-black hover:text-white transition-colors text-xs font-bold"
                  >
                    f
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              className="lg:col-span-1"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="neo-card p-6 mb-6">
                <h3 className="font-bold mb-4 flex items-center gap-2">
                  <Tag className="w-4 h-4 text-neo-orange" />
                  Tags
                </h3>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map(tag => (
                    <Link
                      key={tag}
                      to={`/blog?tag=${tag}`}
                      className="px-3 py-1 text-xs font-bold uppercase tracking-wider neo-border hover:bg-neo-orange hover:text-white transition-colors"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>

              {relatedPosts.length > 0 && (
                <div className="neo-card p-6">
                  <h3 className="font-bold mb-4">Related Posts</h3>
                  <div className="space-y-4">
                    {relatedPosts.map(related => (
                      <Link
                        key={related.id}
                        to={`/blog/${related.slug}`}
                        className="block group"
                      >
                        <h4 className="font-bold text-sm group-hover:text-neo-orange transition-colors mb-1">
                          {related.title}
                        </h4>
                        <p className="text-xs text-neo-black/60">
                          {formatDate(related.created_at)}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
