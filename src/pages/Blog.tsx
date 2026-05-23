import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Tag, PenSquare } from 'lucide-react';
import NeoBadge from '../components/ui/NeoBadge';
import NeoInput from '../components/ui/NeoInput';
import SEO from '../components/SEO';
import EmailCapture from '../components/EmailCapture';
import { blogApi } from '../lib/supabase';
import type { BlogPost } from '../types';
import { formatDate, truncateText } from '../lib/utils';

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<BlogPost[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [allTags, setAllTags] = useState<string[]>([]);

  useEffect(() => {
    const fetchPosts = async () => {
      const data = await blogApi.getAll();
      setPosts(data.filter(p => p.published));
      setFilteredPosts(data.filter(p => p.published));
      const tags = [...new Set(data.flatMap(p => p.tags))];
      setAllTags(tags);
    };
    fetchPosts();
  }, []);

  useEffect(() => {
    let filtered = posts;
    if (searchQuery) {
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (selectedTag) {
      filtered = filtered.filter(p => p.tags.includes(selectedTag));
    }
    setFilteredPosts(filtered);
  }, [searchQuery, selectedTag, posts]);

  return (
    <div>
      <SEO
        title="Blog - Design, Technology & Creative Insights"
        description="Explore insights on design trends, technology, branding, and creative strategy from the NOVA Digital team."
        keywords={['design blog', 'creative insights', 'web design tips', 'branding strategy', 'UX design', 'digital trends']}
      />

      {/* Hero */}
      <section className="bg-neo-purple text-white py-24">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <NeoBadge className="mb-6 bg-neo-orange text-white border-white">Blog</NeoBadge>
            <h1 className="neo-title mb-6">Insights & Ideas</h1>
            <p className="text-xl text-white/80 max-w-2xl">
              Thoughts on design, technology, and the creative process from our team.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Controls */}
      <section className="py-8 bg-white border-b-3 border-neo-black">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="relative w-full sm:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neo-black/40" />
              <NeoInput
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12"
              />
            </div>
            <Link to="/blog/dashboard" className="neo-button-secondary flex items-center gap-2">
              <PenSquare className="w-4 h-4" />
              Dashboard
            </Link>
          </div>

          {allTags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              <button
                onClick={() => setSelectedTag(null)}
                className={`px-3 py-1 text-xs font-bold uppercase tracking-wider neo-border transition-all ${
                  !selectedTag ? 'bg-neo-orange text-white' : 'bg-white hover:bg-neo-black/5'
                }`}
              >
                All
              </button>
              {allTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag === selectedTag ? null : tag)}
                  className={`px-3 py-1 text-xs font-bold uppercase tracking-wider neo-border transition-all flex items-center gap-1 ${
                    selectedTag === tag ? 'bg-neo-orange text-white' : 'bg-white hover:bg-neo-black/5'
                  }`}
                >
                  <Tag className="w-3 h-3" />
                  {tag}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-12 bg-white border-b-3 border-neo-black">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <EmailCapture
            variant="inline"
            title="Never Miss a Post"
            description="Get our latest articles on design, technology, and creativity delivered weekly."
            buttonText="Join Newsletter"
          />
        </div>
      </section>

      {/* Posts Grid */}
      <section className="neo-section bg-neo-bg">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          {filteredPosts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-lg text-neo-black/60">No posts found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link to={`/blog/${post.slug}`}>
                    <div className="neo-card overflow-hidden group h-full flex flex-col">
                      <div className="overflow-hidden">
                        <img
                          src={post.featured_image || '/placeholder.png'}
                          alt={post.title}
                          className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-6 flex-1 flex flex-col">
                        <div className="flex flex-wrap gap-2 mb-3">
                          {post.tags.map(tag => (
                            <span
                              key={tag}
                              className="text-xs font-bold uppercase tracking-wider text-neo-orange"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <h3 className="text-xl font-bold mb-3 group-hover:text-neo-orange transition-colors">
                          {post.title}
                        </h3>
                        <p className="text-sm text-neo-black/70 mb-4 flex-1">
                          {truncateText(post.excerpt, 120)}
                        </p>
                        <div className="flex items-center justify-between text-xs text-neo-black/50 pt-4 border-t-2 border-neo-black/10">
                          <span className="font-medium">{post.author}</span>
                          <span>{formatDate(post.created_at)}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
