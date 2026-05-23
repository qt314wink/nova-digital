import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus, Edit2, Trash2, Eye, EyeOff, Search, ArrowLeft,
  GripVertical, Save, X, Check
} from 'lucide-react';
import NeoBadge from '../components/ui/NeoBadge';
import NeoInput from '../components/ui/NeoInput';
import NeoButton from '../components/ui/NeoButton';
import NeoModal from '../components/ui/NeoModal';
import { blogApi } from '../lib/supabase';
import type { BlogPost } from '../types';
import { formatDate, slugify, truncateText } from '../lib/utils';

export default function BlogDashboard() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    content: '',
    excerpt: '',
    featured_image: '',
    author: '',
    tags: '',
    published: false,
  });

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    const data = await blogApi.getAll();
    setPosts(data);
  };

  const filteredPosts = posts.filter(p =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const openCreateModal = () => {
    setEditingPost(null);
    setFormData({
      title: '',
      slug: '',
      content: '',
      excerpt: '',
      featured_image: '',
      author: '',
      tags: '',
      published: false,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (post: BlogPost) => {
    setEditingPost(post);
    setFormData({
      title: post.title,
      slug: post.slug,
      content: post.content,
      excerpt: post.excerpt,
      featured_image: post.featured_image || '',
      author: post.author,
      tags: post.tags.join(', '),
      published: post.published,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      ...formData,
      slug: formData.slug || slugify(formData.title),
      tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
      featured_image: formData.featured_image || null,
    };

    try {
      if (editingPost) {
        await blogApi.update(editingPost.id, data);
      } else {
        await blogApi.create(data);
      }
      setIsModalOpen(false);
      fetchPosts();
    } catch (error) {
      console.error('Error saving post:', error);
      alert('Error saving post. Please try again.');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await blogApi.delete(id);
      setDeleteConfirm(null);
      fetchPosts();
    } catch (error) {
      console.error('Error deleting post:', error);
      alert('Error deleting post. Please try again.');
    }
  };

  const togglePublish = async (post: BlogPost) => {
    try {
      await blogApi.update(post.id, { published: !post.published });
      fetchPosts();
    } catch (error) {
      console.error('Error updating post:', error);
    }
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-neo-black text-white py-20">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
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
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <NeoBadge className="mb-4 bg-neo-orange text-white border-white">Admin</NeoBadge>
                <h1 className="neo-title">Blog Dashboard</h1>
              </div>
              <NeoButton onClick={openCreateModal}>
                <Plus className="w-4 h-4 mr-2" />
                New Post
              </NeoButton>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Controls */}
      <section className="py-6 bg-white border-b-3 border-neo-black">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="relative w-full sm:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neo-black/40" />
              <NeoInput
                placeholder="Search posts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12"
              />
            </div>
            <p className="text-sm text-neo-black/60">
              {filteredPosts.length} post{filteredPosts.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>
      </section>

      {/* Posts Table */}
      <section className="neo-section bg-neo-bg">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="neo-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-3 border-neo-black bg-neo-black text-white">
                    <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider">Post</th>
                    <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider hidden md:table-cell">Author</th>
                    <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider hidden sm:table-cell">Date</th>
                    <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <AnimatePresence>
                    {filteredPosts.map((post, index) => (
                      <motion.tr
                        key={post.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -100 }}
                        transition={{ delay: index * 0.03 }}
                        className="border-b-2 border-neo-black/10 hover:bg-neo-black/5 transition-colors"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <GripVertical className="w-4 h-4 text-neo-black/30 cursor-grab" />
                            <img
                              src={post.featured_image || '/placeholder.png'}
                              alt={post.title}
                              className="w-12 h-12 object-cover neo-border hidden sm:block"
                            />
                            <div>
                              <p className="font-bold text-sm">{truncateText(post.title, 50)}</p>
                              <p className="text-xs text-neo-black/50">{post.slug}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 hidden md:table-cell">
                          <span className="text-sm">{post.author}</span>
                        </td>
                        <td className="px-6 py-4 hidden sm:table-cell">
                          <span className="text-sm text-neo-black/60">{formatDate(post.created_at)}</span>
                        </td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => togglePublish(post)}
                            className={`px-3 py-1 text-xs font-bold uppercase tracking-wider neo-border transition-all ${
                              post.published
                                ? 'bg-neo-success text-white'
                                : 'bg-neo-warning'
                            }`}
                          >
                            {post.published ? (
                              <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> Live</span>
                            ) : (
                              <span className="flex items-center gap-1"><EyeOff className="w-3 h-3" /> Draft</span>
                            )}
                          </button>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <Link
                              to={`/blog/${post.slug}`}
                              className="p-2 neo-border hover:bg-neo-black/5 transition-colors"
                              title="View"
                            >
                              <Eye className="w-4 h-4" />
                            </Link>
                            <button
                              onClick={() => openEditModal(post)}
                              className="p-2 neo-border hover:bg-neo-black/5 transition-colors"
                              title="Edit"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => setDeleteConfirm(post.id)}
                              className="p-2 neo-border hover:bg-neo-danger/10 text-neo-danger transition-colors"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Create/Edit Modal */}
      <NeoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingPost ? 'Edit Post' : 'New Post'}
        className="max-w-3xl"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <NeoInput
                label="Title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>
            <NeoInput
              label="Slug"
              value={formData.slug}
              onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
              placeholder="auto-generated if empty"
            />
            <NeoInput
              label="Author"
              value={formData.author}
              onChange={(e) => setFormData({ ...formData, author: e.target.value })}
              required
            />
            <div className="md:col-span-2">
              <NeoInput
                label="Featured Image URL"
                value={formData.featured_image}
                onChange={(e) => setFormData({ ...formData, featured_image: e.target.value })}
                placeholder="https://..."
              />
            </div>
            <div className="md:col-span-2">
              <NeoInput
                label="Tags (comma separated)"
                value={formData.tags}
                onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                placeholder="Design, Technology, Tutorial"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block mb-2 text-sm font-bold uppercase tracking-wider">Excerpt</label>
              <textarea
                value={formData.excerpt}
                onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                className="neo-input min-h-[80px] resize-y"
                placeholder="Brief description of the post..."
                required
              />
            </div>
            <div className="md:col-span-2">
              <label className="block mb-2 text-sm font-bold uppercase tracking-wider">Content</label>
              <textarea
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                className="neo-input min-h-[300px] resize-y font-mono text-sm"
                placeholder="Write your post content here..."
                required
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, published: !formData.published })}
              className={`flex items-center gap-2 px-4 py-2 neo-border font-bold text-sm transition-all ${
                formData.published ? 'bg-neo-success text-white' : 'bg-white'
              }`}
            >
              {formData.published ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
              {formData.published ? 'Published' : 'Draft'}
            </button>
          </div>

          <div className="flex gap-3 pt-4 border-t-2 border-neo-black/10">
            <NeoButton type="submit" className="flex-1">
              <Save className="w-4 h-4 mr-2" />
              {editingPost ? 'Update Post' : 'Create Post'}
            </NeoButton>
            <NeoButton variant="outline" type="button" onClick={() => setIsModalOpen(false)}>
              Cancel
            </NeoButton>
          </div>
        </form>
      </NeoModal>

      {/* Delete Confirmation */}
      <NeoModal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Confirm Delete"
      >
        <p className="mb-6">Are you sure you want to delete this post? This action cannot be undone.</p>
        <div className="flex gap-3">
          <NeoButton
            variant="danger"
            onClick={() => deleteConfirm && handleDelete(deleteConfirm)}
            className="flex-1"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Delete
          </NeoButton>
          <NeoButton variant="outline" onClick={() => setDeleteConfirm(null)}>
            Cancel
          </NeoButton>
        </div>
      </NeoModal>
    </div>
  );
}
