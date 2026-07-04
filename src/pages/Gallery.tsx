import { useState } from 'react';
import { db } from '../services/db';
import { X, ZoomIn } from 'lucide-react';

export default function Gallery() {
  const events = db.getEvents();
  const galleryImages = db.getGallery();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Collect all event images
  const eventImages = events.map(e => ({
    src: e.image,
    title: e.title,
    category: 'Event'
  }));

  // Merge event images + admin-managed gallery images
  const allImages = [
    ...eventImages,
    ...galleryImages.map(g => ({ src: g.src, title: g.title, category: g.category }))
  ];

  const [filter, setFilter] = useState('All');
  const categories = ['All', ...Array.from(new Set(allImages.map(i => i.category)))];

  const filteredImages = filter === 'All' ? allImages : allImages.filter(i => i.category === filter);

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 transition-colors duration-300 py-16 sm:py-24 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold tracking-widest uppercase text-indigo-600 dark:text-indigo-400">Visual Library</span>
          <h1 className="text-4xl font-black text-slate-950 dark:text-white mt-2">
            Gallery
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-4 leading-relaxed">
            Browse photos from our events, workshops, infrastructure, and team culture.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-xs font-bold border transition-all ${
                filter === cat
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((img, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedImage(img.src)}
              className="group relative bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                <div className="flex-1">
                  <span className="text-[9px] font-extrabold uppercase tracking-widest text-indigo-400 bg-indigo-950/60 px-2 py-0.5 rounded-full">
                    {img.category}
                  </span>
                  <h3 className="text-sm font-bold text-white mt-1.5">{img.title}</h3>
                </div>
                <div className="p-2 bg-white/10 backdrop-blur-sm rounded-full">
                  <ZoomIn className="w-4 h-4 text-white" />
                </div>
              </div>

              {/* Bottom Info */}
              <div className="p-4">
                <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">{img.category}</span>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white mt-1 truncate">{img.title}</h4>
              </div>
            </div>
          ))}
        </div>

        {filteredImages.length === 0 && (
          <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800 text-slate-400 text-xs">
            No images found for this category.
          </div>
        )}

      </div>

      {/* Lightbox Full Viewer */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-slate-950/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-slate-300 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={selectedImage}
              alt="Gallery preview"
              className="w-full h-auto max-h-[80vh] object-contain rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      )}
    </div>
  );
}
