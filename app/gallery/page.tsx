'use client';

import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';

interface GalleryItem {
  id: string;
  imageUrl: string;
  title: string;
  category: string;
}

export default function Gallery() {
  const [images, setImages] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const q = query(collection(db, 'gallery'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const galleryItems: GalleryItem[] = [];
        querySnapshot.forEach((doc) => {
          galleryItems.push({ id: doc.id, ...doc.data() } as GalleryItem);
        });
        setImages(galleryItems);
      } catch (error) {
        console.error("Error fetching gallery: ", error);
        // Fallback or empty state
      } finally {
        setLoading(false);
      }
    };

    fetchGallery();
  }, []);

  // Get unique categories
  const categories = ['All', ...Array.from(new Set(images.map(img => img.category))).filter(Boolean)];

  const filteredImages = filter === 'All' 
    ? images 
    : images.filter(img => img.category === filter);

  return (
    <div className="bg-white min-h-screen">
      <div className="bg-slate-900 py-16 text-center text-white">
        <h1 className="text-4xl font-bold">Our Gallery</h1>
        <p className="mt-4 text-gray-300">Showcase of our recent work</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
             <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                  filter === cat 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
             >
               {cat}
             </button>
          ))}
        </div>

        {loading ? (
           <div className="text-center py-20">
             <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
           </div>
        ) : (
          <>
            {images.length === 0 ? (
                <div className="text-center text-gray-500 py-12">
                    <p>No images in gallery yet. Check back soon!</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredImages.map((item) => (
                    <div key={item.id} className="group relative overflow-hidden rounded-lg shadow-md aspect-square bg-gray-100">
                    <img 
                        src={item.imageUrl} 
                        alt={item.title} 
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-opacity flex items-end justify-start p-6">
                        <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity">
                        <h3 className="text-lg font-bold">{item.title}</h3>
                        <p className="text-sm">{item.category}</p>
                        </div>
                    </div>
                    </div>
                ))}
                </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
