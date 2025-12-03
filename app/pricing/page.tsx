'use client';

import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';

interface PricingItem {
  id: string;
  category: string;
  item: string;
  price: string;
  moq: string; // Minimum Order Quantity
}

export default function Pricing() {
  const [pricingData, setPricingData] = useState<PricingItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPricing = async () => {
      try {
        const q = query(collection(db, 'pricing'), orderBy('category'));
        const querySnapshot = await getDocs(q);
        const prices: PricingItem[] = [];
        querySnapshot.forEach((doc) => {
          prices.push({ id: doc.id, ...doc.data() } as PricingItem);
        });
        setPricingData(prices);
      } catch (error) {
        console.error("Error fetching pricing: ", error);
        // Fallback data if DB is empty or fails
        setPricingData([
           { id: '1', category: 'T-Shirts', item: 'Round Neck (Cotton)', price: 'Rs. 1,200', moq: '10' },
           { id: '2', category: 'T-Shirts', item: 'Polo Shirt (Pique)', price: 'Rs. 1,800', moq: '10' },
           { id: '3', category: 'Printing', item: 'A4 Size Print (1 Color)', price: 'Rs. 250', moq: '10' },
           { id: '4', category: 'Embroidery', item: 'Logo Embroidery (Left Chest)', price: 'Rs. 350', moq: '10' },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchPricing();
  }, []);

  // Group by category
  const groupedPricing = pricingData.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, PricingItem[]>);

  return (
    <div className="bg-white min-h-screen">
      <div className="bg-slate-900 py-16 text-center text-white">
        <h1 className="text-4xl font-bold">Pricing</h1>
        <p className="mt-4 text-gray-300">Transparent pricing for bulk and individual orders</p>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {loading ? (
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading pricing...</p>
          </div>
        ) : (
          <div className="space-y-12">
             <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-8">
                <p className="text-blue-800">
                  <strong>Note:</strong> Prices indicated are starting prices and may vary based on quantity, design complexity, and material availability. 
                  Please <a href="/custom-order" className="underline font-bold">request a quote</a> for the most accurate pricing.
                </p>
             </div>

            {Object.keys(groupedPricing).map((category) => (
              <div key={category}>
                <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-2">{category}</h2>
                <div className="overflow-x-auto">
                  <table className="min-w-full bg-white border border-gray-200 shadow-sm rounded-lg">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item / Service</th>
                        <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">MOQ</th>
                        <th className="py-3 px-6 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Starting Price</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {groupedPricing[category].map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50">
                          <td className="py-4 px-6 text-sm font-medium text-gray-900">{item.item}</td>
                          <td className="py-4 px-6 text-sm text-gray-500">{item.moq}</td>
                          <td className="py-4 px-6 text-sm text-right font-semibold text-blue-600">{item.price}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
