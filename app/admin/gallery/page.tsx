'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { db, storage } from '@/lib/firebase';
import { collection, addDoc, getDocs, deleteDoc, doc, serverTimestamp, query, orderBy } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { Trash2, Plus, Upload } from 'lucide-react';

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  storagePath?: string;
}

export default function ManageGallery() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const { register, handleSubmit, reset } = useForm();
  const [uploading, setUploading] = useState(false);

  const fetchGallery = async () => {
    const q = query(collection(db, 'gallery'), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as GalleryItem));
    setItems(data);
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  const onSubmit = async (data: any) => {
    if (!data.image || data.image.length === 0) return alert('Please select an image');
    
    setUploading(true);
    try {
      const file = data.image[0];
      const storagePath = `gallery/${Date.now()}_${file.name}`;
      const storageRef = ref(storage, storagePath);
      const snapshot = await uploadBytes(storageRef, file);
      const imageUrl = await getDownloadURL(snapshot.ref);

      await addDoc(collection(db, 'gallery'), {
        title: data.title,
        category: data.category,
        imageUrl,
        storagePath,
        createdAt: serverTimestamp(),
      });

      reset();
      fetchGallery();
    } catch (error) {
      console.error("Upload failed", error);
      alert('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (item: GalleryItem) => {
    if (!confirm('Are you sure you want to delete this image?')) return;

    try {
      // Delete from Storage if path exists
      if (item.storagePath) {
          const storageRef = ref(storage, item.storagePath);
          await deleteObject(storageRef).catch(err => console.warn("Could not delete from storage", err));
      }
      
      // Delete from Firestore
      await deleteDoc(doc(db, 'gallery', item.id));
      fetchGallery();
    } catch (error) {
      console.error("Delete failed", error);
      alert('Delete failed');
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Manage Gallery</h1>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
        <h2 className="text-xl font-bold mb-4">Upload New Image</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-lg">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input {...register('title', { required: true })} className="w-full border p-2 rounded" placeholder="Image Title" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select {...register('category', { required: true })} className="w-full border p-2 rounded bg-white">
               <option value="T-Shirts">T-Shirts</option>
               <option value="Embroidery">Embroidery</option>
               <option value="Uniforms">Uniforms</option>
               <option value="Events">Events</option>
               <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
            <input type="file" {...register('image', { required: true })} className="w-full border p-2 rounded" accept="image/*" />
          </div>
          <button 
            type="submit" 
            disabled={uploading}
            className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-blue-700 disabled:opacity-50"
          >
            {uploading ? 'Uploading...' : <><Upload size={16}/> Upload Image</>}
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <div key={item.id} className="bg-white border rounded-lg overflow-hidden shadow-sm relative group">
            <div className="aspect-video bg-gray-100 relative">
               <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
               <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <button 
                    onClick={() => handleDelete(item)}
                    className="bg-red-600 text-white p-2 rounded-full hover:bg-red-700"
                  >
                    <Trash2 size={20} />
                  </button>
               </div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-gray-900">{item.title}</h3>
              <p className="text-sm text-gray-500">{item.category}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
