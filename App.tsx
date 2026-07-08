/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Shield, Smartphone } from 'lucide-react';
import MobileEmulator from './components/MobileEmulator';
import AdminDashboard from './components/AdminDashboard';
import { BOUTIQUES, PRODUCTS, STORIES, CATEGORIES } from './data/fashionData';

export default function App() {
  // Shared state between the customer app and the boutique admin dashboard
  const [activePortal, setActivePortal] = useState<'app' | 'admin'>('app');
  const [boutiques, setBoutiques] = useState(BOUTIQUES);
  const [products, setProducts] = useState(PRODUCTS);
  const [stories, setStories] = useState(STORIES);
  const [categories, setCategories] = useState(CATEGORIES);

  // Inspect mode is unused in the plain app experience, but the
  // MobileEmulator component still expects the props, so we stub them out.
  const noop = () => {};

  return (
    <div className="min-h-screen bg-[#F8F8F8] text-neutral-800 font-sans flex flex-col antialiased selection:bg-[#2E8B57]/20 selection:text-[#2E8B57]">
      {/* Header */}
      <header className="bg-black text-white py-4 px-6 md:px-12 sticky top-0 z-40 border-b border-neutral-900 shadow-sm flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#2E8B57]/15 border border-[#2E8B57]/50 flex items-center justify-center">
            <span className="text-sm font-bold text-[#2E8B57] tracking-widest font-mono">FH</span>
          </div>
          <h1 className="text-lg font-bold tracking-widest font-sans uppercase">FashionHub</h1>
        </div>

        <button
          onClick={() => setActivePortal(activePortal === 'app' ? 'admin' : 'app')}
          className={`text-xs font-semibold tracking-wider uppercase px-4 py-2.5 rounded-full transition-colors flex items-center gap-1.5 shadow-sm border cursor-pointer ${
            activePortal === 'admin'
              ? 'bg-neutral-850 hover:bg-neutral-800 text-[#2E8B57] border-neutral-700/60'
              : 'bg-neutral-900 hover:bg-neutral-800 text-[#2E8B57] border-[#2E8B57]/30'
          }`}
        >
          {activePortal === 'app' ? (
            <>
              <Shield className="w-3.5 h-3.5" />
              <span>Boutique Admin</span>
            </>
          ) : (
            <>
              <Smartphone className="w-3.5 h-3.5" />
              <span>Back to App</span>
            </>
          )}
        </button>
      </header>

      {/* Main content */}
      <main className="flex-1 w-full flex items-start justify-center p-4 md:p-8">
        {activePortal === 'admin' ? (
          <div className="w-full max-w-7xl">
            <AdminDashboard
              boutiques={boutiques}
              setBoutiques={setBoutiques}
              products={products}
              setProducts={setProducts}
              stories={stories}
              setStories={setStories}
              categories={categories}
              setCategories={setCategories}
            />
          </div>
        ) : (
          <MobileEmulator
            inspectMode={false}
            onInspectElement={noop}
            boutiques={boutiques}
            setBoutiques={setBoutiques}
            products={products}
            setProducts={setProducts}
            stories={stories}
            setStories={setStories}
            categories={categories}
            setCategories={setCategories}
          />
        )}
      </main>
    </div>
  );
}
