'use client';

import { useForm } from 'react-hook-form';
import { db, storage } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { useState } from 'react';
import { CheckCircle, AlertCircle, Upload } from 'lucide-react';

type FormData = {
  name: string;
  phone: string;
  email: string;
  tshirtColor: string;
  size: string;
  printLocation: string[];
  quantity: number;
  designFile: FileList;
  notes: string;
};

export default function CustomOrder() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [orderId, setOrderId] = useState<string | null>(null);

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      let imageUrl = '';
      
      // Upload image if selected
      if (data.designFile && data.designFile.length > 0) {
        const file = data.designFile[0];
        const storageRef = ref(storage, `designs/${Date.now()}_${file.name}`);
        const snapshot = await uploadBytes(storageRef, file);
        imageUrl = await getDownloadURL(snapshot.ref);
      }

      // Generate Order ID (Simple random string for now)
      const newOrderId = `ORD-${Date.now().toString().slice(-6)}-${Math.floor(Math.random() * 1000)}`;
      setOrderId(newOrderId);

      // Save to Firestore
      await addDoc(collection(db, 'orders'), {
        orderId: newOrderId,
        name: data.name,
        phone: data.phone,
        email: data.email,
        tshirtColor: data.tshirtColor,
        size: data.size,
        printLocation: data.printLocation || [],
        quantity: data.quantity,
        designUrl: imageUrl,
        notes: data.notes,
        status: 'pending',
        createdAt: serverTimestamp(),
      });

      // Also save to leads collection
      await addDoc(collection(db, 'leads'), {
        name: data.name,
        phone: data.phone,
        email: data.email,
        source: 'Custom Order Form',
        createdAt: serverTimestamp(),
      });

      setSubmitStatus('success');
      reset();
      window.scrollTo(0, 0);
      
    } catch (error) {
      console.error("Error submitting order: ", error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitStatus === 'success') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white p-8 rounded-lg shadow-lg max-w-lg w-full text-center">
          <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle size={32} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Order Enquiry Received!</h2>
          <p className="text-gray-600 mb-6">
            Thank you, {orderId && <span className="font-mono font-bold text-gray-800">#{orderId}</span>}. <br/>
            We have received your enquiry. Our team will review your requirements and get back to you with a quote shortly.
          </p>
          <button 
            onClick={() => setSubmitStatus('idle')}
            className="bg-blue-600 text-white font-bold py-2 px-6 rounded-full hover:bg-blue-700 transition-colors"
          >
            Submit Another Order
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-blue-900 py-8 px-8 text-white">
            <h1 className="text-3xl font-bold">Custom Order Enquiry</h1>
            <p className="mt-2 text-blue-200">Fill in the details below to get a custom quote.</p>
          </div>

          <div className="p-8">
            {submitStatus === 'error' && (
              <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 flex items-start gap-3">
                <AlertCircle className="text-red-500 mt-0.5" size={20} />
                <p className="text-red-700 text-sm">Something went wrong. Please try again or contact us directly.</p>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              
              {/* Customer Details */}
              <section>
                <h3 className="text-lg font-bold text-gray-900 border-b pb-2 mb-4">Customer Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input 
                      {...register("name", { required: "Name is required" })}
                      className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                      placeholder="Your Name"
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input 
                      {...register("phone", { required: "Phone is required" })}
                      className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                      placeholder="+94 7X XXX XXXX"
                    />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <input 
                      type="email"
                      {...register("email", { required: "Email is required" })}
                      className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                      placeholder="you@example.com"
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                  </div>
                </div>
              </section>

              {/* Order Details */}
              <section>
                <h3 className="text-lg font-bold text-gray-900 border-b pb-2 mb-4">Order Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">T-Shirt Colour</label>
                    <select 
                      {...register("tshirtColor", { required: "Please select a colour" })}
                      className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2 bg-white"
                    >
                      <option value="">Select Colour</option>
                      <option value="White">White</option>
                      <option value="Black">Black</option>
                      <option value="Navy Blue">Navy Blue</option>
                      <option value="Royal Blue">Royal Blue</option>
                      <option value="Red">Red</option>
                      <option value="Grey">Grey</option>
                      <option value="Yellow">Yellow</option>
                      <option value="Green">Green</option>
                      <option value="Other">Other (Specify in notes)</option>
                    </select>
                    {errors.tshirtColor && <p className="text-red-500 text-xs mt-1">{errors.tshirtColor.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Size</label>
                    <select 
                      {...register("size", { required: "Please select a size" })}
                      className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2 bg-white"
                    >
                      <option value="">Select Size</option>
                      <option value="XS">XS</option>
                      <option value="S">S</option>
                      <option value="M">M</option>
                      <option value="L">L</option>
                      <option value="XL">XL</option>
                      <option value="XXL">XXL</option>
                      <option value="Mixed">Mixed Sizes</option>
                    </select>
                    {errors.size && <p className="text-red-500 text-xs mt-1">{errors.size.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
                    <input 
                      type="number"
                      min="1"
                      {...register("quantity", { required: "Quantity is required", min: 1 })}
                      className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                      placeholder="10"
                    />
                    {errors.quantity && <p className="text-red-500 text-xs mt-1">{errors.quantity.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Print Location</label>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                       <label className="flex items-center space-x-2">
                         <input type="checkbox" value="Front" {...register("printLocation")} className="rounded text-blue-600 focus:ring-blue-500" />
                         <span className="text-sm text-gray-700">Front</span>
                       </label>
                       <label className="flex items-center space-x-2">
                         <input type="checkbox" value="Back" {...register("printLocation")} className="rounded text-blue-600 focus:ring-blue-500" />
                         <span className="text-sm text-gray-700">Back</span>
                       </label>
                       <label className="flex items-center space-x-2">
                         <input type="checkbox" value="Left Chest" {...register("printLocation")} className="rounded text-blue-600 focus:ring-blue-500" />
                         <span className="text-sm text-gray-700">Left Chest</span>
                       </label>
                       <label className="flex items-center space-x-2">
                         <input type="checkbox" value="Sleeve" {...register("printLocation")} className="rounded text-blue-600 focus:ring-blue-500" />
                         <span className="text-sm text-gray-700">Sleeve</span>
                       </label>
                    </div>
                  </div>

                </div>
              </section>

              {/* Design Upload */}
              <section>
                <h3 className="text-lg font-bold text-gray-900 border-b pb-2 mb-4">Design & Artwork</h3>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Upload Design (Optional)</label>
                  <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md hover:border-blue-400 transition-colors">
                    <div className="space-y-1 text-center">
                      <Upload className="mx-auto h-12 w-12 text-gray-400" />
                      <div className="flex text-sm text-gray-600">
                        <label className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none">
                          <span>Upload a file</span>
                          <input 
                            type="file" 
                            className="sr-only" 
                            accept="image/*,.pdf,.ai,.eps"
                            {...register("designFile")} 
                          />
                        </label>
                        <p className="pl-1">or drag and drop</p>
                      </div>
                      <p className="text-xs text-gray-500">PNG, JPG, PDF up to 10MB</p>
                    </div>
                  </div>
                </div>

                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Additional Notes</label>
                   <textarea 
                     {...register("notes")}
                     rows={4}
                     className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                     placeholder="Tell us more about your design, deadline, or any specific requirements..."
                   ></textarea>
                </div>
              </section>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full bg-blue-600 text-white font-bold py-4 px-8 rounded-lg shadow-lg hover:bg-blue-700 transition-all ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:-translate-y-1'}`}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Order Enquiry'}
                </button>
              </div>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
