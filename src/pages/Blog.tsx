import { useState } from 'react';
import { db, BlogPost } from '../services/db';
import { Search, Calendar, User, ArrowRight, ChevronRight, BookOpen } from 'lucide-react';

export default function Blog() {
  const [blogs] = useState<BlogPost[]>(() => db.getBlogs());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeBlog, setActiveBlog] = useState<BlogPost | null>(null);

  const categories = ['All', 'AI & ML', 'Automation', 'Analytics'];

  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch = blog.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         blog.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         blog.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || blog.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredBlog = blogs[0];

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 transition-colors duration-300 py-16 sm:py-24 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold tracking-widest uppercase text-indigo-600 dark:text-indigo-400">Technical Blog</span>
          <h1 className="text-4xl font-black text-slate-950 dark:text-white mt-2">
            AI Solution Technical CMS Publications
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-4 leading-relaxed">
            Get standard cognitive workflows, product architectures, and research logs directly from our engineering leadership.
          </p>
        </div>

        {/* Main Search and Filters Row */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-12 bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-100 dark:border-slate-850 shadow-sm">
          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search articles or authors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800 dark:text-white"
            />
          </div>

          {/* Categories filter */}
          <div className="flex flex-wrap gap-1.5 justify-center md:justify-end w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-305 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Post (Shows if no filters and has items) */}
        {!searchQuery && selectedCategory === 'All' && featuredBlog && !activeBlog && (
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow mb-12 grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 sm:p-8">
            <div className="h-full min-h-[260px] rounded-2xl overflow-hidden">
              <img src={featuredBlog.image} alt={featuredBlog.title} className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-2 mb-3">
                  <span className="bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-400 text-[9px] font-extrabold tracking-widest uppercase px-2.5 py-1 rounded-full">
                    Featured Insight
                  </span>
                  <span className="text-[10px] text-slate-400">• {featuredBlog.category}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-snug">
                  {featuredBlog.title}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 leading-relaxed line-clamp-4">
                  {featuredBlog.content}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-850 flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-slate-855 flex items-center justify-center">
                    <User className="w-4 h-4 text-indigo-600" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-900 dark:text-white block">{featuredBlog.author}</span>
                    <span className="text-[9px] text-slate-400 flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />
                      {new Date(featuredBlog.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setActiveBlog(featuredBlog)}
                  className="flex items-center space-x-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Blogs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredBlogs.map((blog) => (
            <div
              key={blog.id}
              className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="aspect-video bg-slate-150 relative">
                  <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
                  <span className="absolute top-3 left-3 bg-slate-900/85 text-white text-[9px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md backdrop-blur-sm">
                    {blog.category}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center space-x-2 text-[10px] text-slate-400 mb-2">
                    <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                    <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2">{blog.title}</h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 line-clamp-3 leading-relaxed">
                    {blog.content}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 flex items-center justify-between border-t border-slate-105 dark:border-slate-850/40 mt-4">
                <span className="text-[10px] text-slate-400 font-semibold">By {blog.author.split(' ')[0]}</span>
                <button
                  onClick={() => setActiveBlog(blog)}
                  className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center space-x-1"
                >
                  <span>Read More</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}

          {filteredBlogs.length === 0 && (
            <div className="col-span-3 text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-200 dark:border-slate-850 text-slate-400 text-xs">
              No articles match your active filters or search parameters.
            </div>
          )}
        </div>

        {/* Detail Reading Dialog View */}
        {activeBlog && (
          <div className="fixed inset-0 bg-slate-950/55 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 max-w-3xl w-full rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-105 dark:border-slate-800 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200 relative">
              <button
                onClick={() => setActiveBlog(null)}
                className="absolute top-4 right-4 text-xs font-bold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 px-3 py-1.5 rounded-xl bg-slate-55/40 dark:bg-slate-850"
              >
                Back to Blogs
              </button>

              <div className="aspect-video w-full rounded-2xl overflow-hidden mb-6">
                <img src={activeBlog.image} alt={activeBlog.title} className="w-full h-full object-cover" />
              </div>

              <div className="flex items-center space-x-3 text-xs mb-4">
                <span className="bg-indigo-50 text-indigo-755 dark:bg-indigo-950/50 dark:text-indigo-400 text-[9px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-widest">
                  {activeBlog.category} Category
                </span>
                <span className="text-slate-400 flex items-center">
                  <Calendar className="w-3.5 h-3.5 mr-1" />
                  {new Date(activeBlog.createdAt).toLocaleDateString()}
                </span>
                <span className="text-slate-400 flex items-center">
                  <User className="w-3.5 h-3.5 mr-1" />
                  {activeBlog.author}
                </span>
              </div>

              <h2 className="text-xl sm:text-3xl font-black text-slate-905 dark:text-white mb-4 leading-tight">
                {activeBlog.title}
              </h2>

              <div className="text-xs sm:text-sm text-slate-650 dark:text-slate-300 leading-relaxed space-y-4 whitespace-pre-line">
                {activeBlog.content}
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-850 flex items-center justify-between">
                <div className="flex items-center space-x-2 text-xs text-indigo-600 dark:text-indigo-400 font-bold">
                  <BookOpen className="w-4.5 h-4.5" />
                  <span>Read Completed Successfully</span>
                </div>
                <button
                  onClick={() => setActiveBlog(null)}
                  className="px-6 py-2.5 bg-slate-900 dark:bg-slate-800 hover:bg-slate-850 text-white text-xs font-bold rounded-xl transition-colors"
                >
                  Return to Grid
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
