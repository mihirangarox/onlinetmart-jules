'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { db } from '@/lib/firebase';
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc, query, orderBy } from 'firebase/firestore';
import { Trash2, Edit2, Plus } from 'lucide-react';

interface PricingItem {
  id: string;
  category: string;
  item: string;
  price: string;
  moq: string;
}

export default function ManagePricing() {
  const [items, setItems] = useState<PricingItem[]>([]);
  const { register, handleSubmit, reset, setValue } = useForm<Omit<PricingItem, 'id'>>();
  const [editingId, setEditingId] = useState<string | null>(null);

  const fetchPricing = async () => {
    const q = query(collection(db, 'pricing'), orderBy('category'));
    const snapshot = await getDocs(q);
    const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as PricingItem));
    setItems(data);
  };

  useEffect(() => {
    fetchPricing();
  }, []);

  const onSubmit = async (data: Omit<PricingItem, 'id'>) => {
    if (editingId) {
      await updateDoc(doc(db, 'pricing', editingId), data);
      setEditingId(null);
    } else {
      await addDoc(collection(db, 'pricing'), data);
    }
    reset();
    fetchPricing();
  };

  const handleEdit = (item: PricingItem) => {
    setEditingId(item.id);
    setValue('category', item.category);
    setValue('item', item.item);
    setValue('price', item.price);
    setValue('moq', item.moq);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure?')) {
      await deleteDoc(doc(db, 'pricing', id));
      fetchPricing();
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Manage Pricing</h1>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
        <h2 className="text-xl font-bold mb-4">{editingId ? 'Edit Item' : 'Add New Item'}</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input {...register('category', { required: true })} placeholder="Category (e.g., T-Shirts)" className="border p-2 rounded" />
          <input {...register('item', { required: true })} placeholder="Item Name" className="border p-2 rounded" />
          <input {...register('price', { required: true })} placeholder="Price (e.g., Rs. 1000)" className="border p-2 rounded" />
          <input {...register('moq', { required: true })} placeholder="MOQ" className="border p-2 rounded" />
          <div className="md:col-span-2">
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-blue-700">
               {editingId ? <Edit2 size={16}/> : <Plus size={16}/>}
               {editingId ? 'Update Item' : 'Add Item'}
            </button>
            {editingId && (
              <button 
                type="button" 
                onClick={() => { setEditingId(null); reset(); }}
                className="ml-2 text-gray-600 hover:text-gray-800"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Item</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">MOQ</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {items.map((item) => (
              <tr key={item.id}>
                <td className="px-6 py-4 text-sm text-gray-900">{item.category}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{item.item}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{item.price}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{item.moq}</td>
                <td className="px-6 py-4 text-sm text-right space-x-2">
                  <button onClick={() => handleEdit(item)} className="text-blue-600 hover:text-blue-900"><Edit2 size={18} /></button>
                  <button onClick={() => handleDelete(item.id)} className="text-red-600 hover:text-red-900"><Trash2 size={18} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
