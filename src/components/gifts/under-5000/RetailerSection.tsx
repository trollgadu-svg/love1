import { Store, ShoppingBag, CreditCard, Truck, Shield, Star } from 'lucide-react';
import Link from 'next/link';

export function RetailerSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs uppercase tracking-[0.35em] text-blue-600 mb-3 font-medium">Trusted Retailers</p>
        <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Where to Buy Premium Gifts Under ₹5,000 <span className="text-blue-600">($60)</span></h2>
        <p className="text-gray-500 mb-16 max-w-7xl leading-relaxed">Shop with confidence from these trusted retailers in India and the USA.</p>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* India Retailers */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-orange-100 text-orange-700">
                <Store className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">Where to Buy in India 🇮🇳</h3>
                <p className="text-gray-500 text-sm">Reliable platforms for premium gifting in India</p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                {
                  name: 'Tata Cliq Luxury',
                  description: 'Premium marketplace for authentic luxury brands. Extensive collection of watches, jewelry, and designer accessories with verified authenticity.',
                  features: ['100% Authentic Products', 'Easy Returns', 'COD Available', 'Premium Packaging'],
                  href: 'https://www.tatacliq.com',
                },
                {
                  name: 'Nykaa Fashion',
                  description: 'Curated luxury fashion and accessories. Excellent for premium beauty sets, designer accessories, and lifestyle products.',
                  features: ['Free Shipping Above ₹999', '15-Day Returns', 'Gift Wrapping', 'Loyalty Rewards'],
                  href: 'https://www.nykaafashion.com',
                },
                {
                  name: 'Flipkart (Premium Section)',
                  description: 'Trusted marketplace with a dedicated luxury store. Wide selection of premium electronics, watches, and home decor.',
                  features: ['Flipkart Assured', 'Exchange Offers', 'Bank Discounts', 'No Cost EMI'],
                  href: 'https://www.flipkart.com',
                },
                {
                  name: 'Amazon India (Luxury Store)',
                  description: 'Amazon Luxury Stores offer authentic premium products with hassle-free returns and fast delivery across India.',
                  features: ['Amazon Guarantee', 'Premium Delivery', 'Easy Returns', 'Gift Options'],
                  href: 'https://www.amazon.in',
                },
                {
                  name: 'Myntra (Luxe)',
                  description: 'Dedicated luxury section with top designer brands. Perfect for fashion-forward premium gifts.',
                  features: ['Free Shipping', '30-Day Returns', 'Gift Cards', 'Style Concierge'],
                  href: 'https://www.myntra.com',
                },
              ].map((retailer) => (
                <div key={retailer.name} className="rounded-2xl border border-blue-100 bg-gradient-to-b from-white to-blue-50/30 p-6 hover:shadow-lg hover:border-blue-300 transition-all">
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
                    className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700"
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
                <p className="text-gray-500 text-sm">Trusted American retailers for premium gifts under $60</p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                {
                  name: 'Nordstrom',
                  description: 'Premier department store with exceptional selection of designer accessories, beauty products, and luxury gifts. Known for outstanding customer service.',
                  features: ['Free Shipping & Returns', 'Price Match', 'Gift Wrapping', 'Nordstrom Notes'],
                  href: 'https://www.nordstrom.com',
                },
                {
                  name: 'Macy\'s',
                  description: 'Iconic retailer with vast selection of premium gifts including designer fragrances, watches, and home decor at accessible luxury prices.',
                  features: ['Star Rewards', 'Free Shipping $25+', 'Easy Returns', 'Weekly Deals'],
                  href: 'https://www.macys.com',
                },
                {
                  name: 'Amazon Luxury Stores',
                  description: 'Curated luxury shopping experience with authentic designer products, premium delivery, and exclusive brands.',
                  features: ['Free Prime Shipping', 'Amazon Guarantee', 'Easy Returns', 'Gift Receipts'],
                  href: 'https://www.amazon.com',
                },
                {
                  name: 'Saks Fifth Avenue',
                  description: 'Ultimate luxury destination for designer fashion, fine jewelry, and premium accessories. Offers personalized styling services.',
                  features: ['SaksFirst Rewards', 'Free Shipping $99+', 'Gift Services', 'Style Consultation'],
                  href: 'https://www.saksfifthavenue.com',
                },
                {
                  name: 'Etsy (Premium Sellers)',
                  description: 'Best platform for personalized and custom-made premium gifts. Filter by "Etsy\'s Pick" for highest quality sellers.',
                  features: ['Custom Orders', 'Free Shipping Offers', 'Buyer Protection', 'Unique Finds'],
                  href: 'https://www.etsy.com',
                },
              ].map((retailer) => (
                <div key={retailer.name} className="rounded-2xl border border-blue-100 bg-gradient-to-b from-white to-blue-50/30 p-6 hover:shadow-lg hover:border-blue-300 transition-all">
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
                    className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700"
                  >
                    <ShoppingBag className="h-4 w-4" /> Shop on {retailer.name}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100">
          <div className="flex items-start gap-4">
            <CreditCard className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Shopping Tips for Premium Gifts</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2"><Truck className="h-4 w-4 text-blue-500 flex-shrink-0 mt-0.5" /> <span>Always check return policies before purchasing premium items, especially jewelry and watches.</span></li>
                <li className="flex items-start gap-2"><Shield className="h-4 w-4 text-blue-500 flex-shrink-0 mt-0.5" /> <span>Request certificates of authenticity for watches, jewelry, and designer goods.</span></li>
                <li className="flex items-start gap-2"><CreditCard className="h-4 w-4 text-blue-500 flex-shrink-0 mt-0.5" /> <span>Use credit cards with purchase protection for added security on premium purchases.</span></li>
                <li className="flex items-start gap-2"><Star className="h-4 w-4 text-blue-500 flex-shrink-0 mt-0.5" /> <span>Look for seasonal sales (Diwali, Christmas, Valentine's Day) for premium items at better prices.</span></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}