import { Store, ShoppingBag, CreditCard, Truck, Shield, Star } from 'lucide-react';
import Link from 'next/link';

export function RetailerSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs uppercase tracking-[0.35em] text-pink-600 mb-3 font-medium">Trusted Retailers</p>
        <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Where to Buy Ultimate Gifts Under ₹10,000 <span className="text-pink-600">($120)</span></h2>
        <p className="text-gray-500 mb-16 max-w-6xl leading-relaxed">Shop with confidence from these trusted luxury retailers in India and the USA.</p>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* India Retailers */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-orange-100 text-orange-700">
                <Store className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">Where to Buy in India 🇮🇳</h3>
                <p className="text-gray-500 text-sm">Premium luxury retailers for investment-grade gifts</p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                {
                  name: 'Tanishq',
                  description: 'India\'s most trusted jewelry brand offering certified diamonds, gold jewelry, and heirloom-quality pieces. Ideal for investment-grade jewelry gifts.',
                  features: ['BIS Hallmark Certified', 'Lifetime Buyback', 'Exchange Policy', 'Free Insurance'],
                  href: 'https://www.tanishq.co.in',
                },
                {
                  name: 'CaratLane',
                  description: 'Premium online jewelry destination with designer collections. Excellent for modern, certified diamond and gold jewelry under ₹10,000.',
                  features: ['Certified Diamonds', 'Free Shipping', '30-Day Returns', 'Easy Exchange'],
                  href: 'https://www.caratlane.com',
                },
                {
                  name: 'Titan Watches',
                  description: 'India\'s leading watch brand with premium collections. Offers luxury timepieces with heritage craftsmanship at accessible prices.',
                  features: ['2-Year Warranty', 'Authorized Service', 'Gift Packaging', 'Easy Returns'],
                  href: 'https://www.titan.co.in',
                },
                {
                  name: 'Ethos Watches',
                  description: 'India\'s premier luxury watch retailer. Authorized dealer for Swiss brands like Rado, Tissot, Longines, and more. Authenticity guaranteed.',
                  features: ['100% Authentic', 'Brand Warranty', 'Trade-In Options', 'EMI Available'],
                  href: 'https://www.ethoswatches.com',
                },
                {
                  name: 'Helios',
                  description: 'Premium watch retailer with curated collections from international and domestic brands. Trusted for authentic luxury timepieces.',
                  features: ['Brand Warranty', 'Free Shipping', 'Easy Returns', 'Gift Services'],
                  href: 'https://www.helioswatches.com',
                },
                {
                  name: 'Amazon India',
                  description: 'Amazon Luxury Stores offer authentic premium products with hassle-free returns, fast delivery, and great deals on premium gifts across India.',
                  features: ['Amazon Guarantee', 'Premium Delivery', 'Easy Returns', 'Gift Options'],
                  href: 'https://www.amazon.in',
                },
              ].map((retailer) => (
                <div key={retailer.name} className="rounded-2xl border border-pink-100 bg-gradient-to-b from-white to-pink-50/30 p-6 hover:shadow-lg hover:border-pink-300 transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="text-lg font-bold text-gray-900">{retailer.name}</h4>
                    <span className="inline-flex items-center gap-1 text-xs text-yellow-600 bg-yellow-50 rounded-full px-3 py-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" /> Trusted
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{retailer.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {retailer.features.map((f) => (
                      <span key={f} className="inline-flex items-center gap-1 text-xs text-gray-500 bg-gray-50 rounded-full px-3 py-1.5 border border-gray-100">
                        <Shield className="h-3 w-3 text-green-500" /> {f}
                      </span>
                    ))}
                  </div>
                  <a
                    href={retailer.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-pink-600 hover:text-pink-700"
                  >
                    <ShoppingBag className="h-4 w-4" /> Shop on {retailer.name}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* USA Retailers */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-blue-100 text-blue-700">
                <Store className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">Where to Buy in the USA 🇺🇸</h3>
                <p className="text-gray-500 text-sm">Trusted American retailers for luxury gifts under $120</p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                {
                  name: 'Tiffany & Co.',
                  description: 'Iconic American luxury jewelry maison. Renowned for engagement rings, fine jewelry, and timeless accessories. The ultimate in luxury gifting.',
                  features: ['Complimentary Shipping', '30-Day Returns', 'Gift Wrapping', 'Engraving Services'],
                  href: 'https://www.tiffany.com',
                },
                {
                  name: 'Blue Nile',
                  description: 'Leading online diamond and fine jewelry retailer. Offers certified diamonds and extensive jewelry collection at competitive prices.',
                  features: ['Diamond Certification', 'Free Shipping', '30-Day Returns', 'Lifetime Warranty'],
                  href: 'https://www.bluenile.com',
                },
                {
                  name: 'Macy\'s',
                  description: 'Iconic retailer with vast selection of premium gifts including designer fragrances, watches, and luxury home decor at accessible prices.',
                  features: ['Star Rewards', 'Free Shipping $25+', 'Easy Returns', 'Weekly Deals'],
                  href: 'https://www.macys.com',
                },
                {
                  name: 'Nordstrom',
                  description: 'Premier department store with exceptional selection of designer accessories, beauty products, and luxury gifts. Outstanding customer service.',
                  features: ['Free Shipping & Returns', 'Price Match', 'Gift Wrapping', 'Nordstrom Notes'],
                  href: 'https://www.nordstrom.com',
                },
                {
                  name: 'Bloomingdale\'s',
                  description: 'Upscale department store featuring designer fashion, fine jewelry, and luxury lifestyle products. Known for curated gift collections.',
                  features: ['Loyalty Program', 'Free Shipping $25+', 'Gift Services', 'Personal Shopping'],
                  href: 'https://www.bloomingdales.com',
                },
                {
                  name: 'Amazon US',
                  description: 'Curated luxury shopping experience with authentic designer products, premium delivery, and exclusive brands. Fast shipping with Prime.',
                  features: ['Free Prime Shipping', 'Amazon Guarantee', 'Easy Returns', 'Gift Receipts'],
                  href: 'https://www.amazon.com',
                },
              ].map((retailer) => (
                <div key={retailer.name} className="rounded-2xl border border-pink-100 bg-gradient-to-b from-white to-pink-50/30 p-6 hover:shadow-lg hover:border-pink-300 transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="text-lg font-bold text-gray-900">{retailer.name}</h4>
                    <span className="inline-flex items-center gap-1 text-xs text-yellow-600 bg-yellow-50 rounded-full px-3 py-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" /> Trusted
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{retailer.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {retailer.features.map((f) => (
                      <span key={f} className="inline-flex items-center gap-1 text-xs text-gray-500 bg-gray-50 rounded-full px-3 py-1.5 border border-gray-100">
                        <Shield className="h-3 w-3 text-green-500" /> {f}
                      </span>
                    ))}
                  </div>
                  <a
                    href={retailer.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-pink-600 hover:text-pink-700"
                  >
                    <ShoppingBag className="h-4 w-4" /> Shop on {retailer.name}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-pink-50 to-rose-50 border border-pink-100">
          <div className="flex items-start gap-4">
            <CreditCard className="h-6 w-6 text-pink-600 flex-shrink-0 mt-1" />
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Shopping Tips for Investment-Grade Gifts</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2"><Truck className="h-4 w-4 text-pink-500 flex-shrink-0 mt-0.5" /> <span>Always check return policies before purchasing premium items, especially jewelry and watches.</span></li>
                <li className="flex items-start gap-2"><Shield className="h-4 w-4 text-pink-500 flex-shrink-0 mt-0.5" /> <span>Request certificates of authenticity (GIA for diamonds, serial numbers for watches, COA for art).</span></li>
                <li className="flex items-start gap-2"><CreditCard className="h-4 w-4 text-pink-500 flex-shrink-0 mt-0.5" /> <span>Use credit cards with purchase protection for added security on high-value purchases.</span></li>
                <li className="flex items-start gap-2"><Star className="h-4 w-4 text-pink-500 flex-shrink-0 mt-0.5" /> <span>Look for seasonal sales (Diwali, Christmas, Valentine\'s Day) for premium items at better prices.</span></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}