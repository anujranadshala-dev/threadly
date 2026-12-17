import React from 'react';
import { Link } from 'react-router';
import { ShieldCheck, RefreshCw, Truck, Award } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 pt-12 pb-8 font-sans text-xs text-gray-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Features / Guarantee Badges */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pb-12 border-b border-gray-200 text-center md:text-left">
          <div className="flex items-center gap-3 justify-center md:justify-start">
            <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-gray-900 text-xs">Quality checked</p>
              <p className="text-[11px] text-gray-500">Every piece inspected before it ships</p>
            </div>
          </div>

          <div className="flex items-center gap-3 justify-center md:justify-start">
            <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 shrink-0">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-gray-900 text-xs">Easy 14-day returns</p>
              <p className="text-[11px] text-gray-500">Changed your mind? Send it back free</p>
            </div>
          </div>

          <div className="flex items-center gap-3 justify-center md:justify-start">
            <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-gray-900 text-xs">Free delivery</p>
              <p className="text-[11px] text-gray-500">On orders above ₹999</p>
            </div>
          </div>

          <div className="flex items-center gap-3 justify-center md:justify-start">
            <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-gray-900 text-xs">Secure checkout</p>
              <p className="text-[11px] text-gray-500">Payments processed by Razorpay</p>
            </div>
          </div>
        </div>

        {/* Footer Links Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10">
          <div>
            <h4 className="font-extrabold text-gray-900 uppercase text-xs tracking-wider mb-4">Shop</h4>
            <ul className="space-y-2 text-gray-500 font-medium text-[11px]">
              <li>
                <a href="#" className="hover:text-teal-700 transition-colors">
                  Men
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-700 transition-colors">
                  Women
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-700 transition-colors">
                  Kids
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-700 transition-colors">
                  Home & Living
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-700 transition-colors">
                  Beauty
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-700 transition-colors">
                  Footwear
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-extrabold text-gray-900 uppercase text-xs tracking-wider mb-4">Help</h4>
            <ul className="space-y-2 text-gray-500 font-medium text-[11px]">
              <li>
                <a href="#" className="hover:text-teal-700 transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-700 transition-colors">
                  FAQ & Help
                </a>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-teal-700 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-teal-700 transition-colors">
                  Terms Of Use
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-700 transition-colors">
                  Track Orders
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-700 transition-colors">
                  Shipping & Returns
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-extrabold text-gray-900 uppercase text-xs tracking-wider mb-4">
              Threadly house labels
            </h4>
            <ul className="space-y-2 text-gray-500 font-medium text-[11px]">
              <li>Northloom · Stride Lab · Pacewell</li>
              <li>Kesar & Co. · Mehr · Saanjh</li>
              <li>Petal Row · Indigo Mill · Little Harbour</li>
              <li>Hearthwell · Glowroot · Rougeline</li>
            </ul>
          </div>

          <div>
            <h4 className="font-extrabold text-gray-900 uppercase text-xs tracking-wider mb-4">Meet Myra</h4>
            <p className="text-gray-500 text-[11px] mb-3">
              Our AI shopping assistant finds products, checks your bag and tracks your orders. Open the chat
              button at the bottom right to ask anything.
            </p>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-6 border-t border-gray-200 text-center text-gray-500 text-[11px] font-medium flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© 2026 Threadly. A portfolio project: no real orders are shipped.</p>
          <p>
            Payments run in Razorpay <span className="font-bold text-gray-700">test mode</span>. No real money
            is charged.
          </p>
        </div>
      </div>
    </footer>
  );
};
