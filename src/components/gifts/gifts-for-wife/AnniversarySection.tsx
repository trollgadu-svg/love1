'use client';

import { memo } from 'react';
import { Heart } from 'lucide-react';

export const AnniversarySection = memo(function AnniversarySection() {
  return (
    <section id="anniversary" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-red-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
          Anniversary Gifts For Wife
        </h2>
        <div className="space-y-6">
          <div className="bg-white rounded-lg p-6 shadow-sm border border-red-200">
            <h3 className="text-xl font-bold text-gray-900 mb-3">Anniversary Jewelry</h3>
            <p className="text-gray-700 mb-4">Traditional anniversary metals represent different marriage milestones. Add meaningful engravings with your anniversary year or a special date.</p>
            <ul className="grid grid-cols-2 gap-3">
              {['Diamond (60 years)', 'Gold (50 years)', 'Emerald (20-30)', 'Pearl (30 years)'].map((item, idx) => (
                <li key={idx} className="flex items-center gap-2 text-gray-700">
                  <Heart className="w-4 h-4 text-red-600" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm border border-red-200">
            <h3 className="text-xl font-bold text-gray-900 mb-3">Anniversary Getaway</h3>
            <p className="text-gray-700">Recreate your honeymoon destination or explore somewhere you've always wanted to visit together. This experience becomes the ultimate gift.</p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm border border-red-200">
            <h3 className="text-xl font-bold text-gray-900 mb-3">Memory Timeline Book</h3>
            <p className="text-gray-700">Document your entire marriage with photos and stories from each year. A beautiful keepsake that chronicles your love story year by year.</p>
          </div>
        </div>
      </div>
    </section>
  );
});