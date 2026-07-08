/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Palette, Type, Layers, Workflow, Sliders, Accessibility, 
  Copy, Check, Info, Layout, Database, CheckCircle, Smartphone,
  Shield, FileText, Check as CircleCheck, Clock, CreditCard
} from 'lucide-react';

export default function DesignSystemPanel() {
  const [activeTab, setActiveTab] = useState<'tokens' | 'components' | 'flow' | 'interactions' | 'admin'>('tokens');
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  // Admin state synchronized with MobileEmulator
  const [pendingVerification, setPendingVerification] = useState<boolean>(false);
  const [boutiqueToVerify, setBoutiqueToVerify] = useState<{
    name: string;
    govId: string;
    licence: string;
    facePic: string;
  } | null>(null);

  const [verificationStatus, setVerificationStatus] = useState<'none' | 'pending' | 'verified'>('none');
  const [subscriptionStatus, setSubscriptionStatus] = useState<'active' | 'grace_period' | 'expired_blocked'>('active');
  const [daysRemaining, setDaysRemaining] = useState<number>(14);

  // Sync states with MobileEmulator via custom event listeners
  React.useEffect(() => {
    const handleVerifySubmitted = (e: CustomEvent) => {
      if (e.detail) {
        setVerificationStatus('pending');
        setPendingVerification(true);
        setBoutiqueToVerify({
          name: e.detail.name || 'Atelier Noir',
          govId: e.detail.govId || 'Government_ID_Document.pdf',
          licence: e.detail.licence || 'Retail_Business_License_2026.pdf',
          facePic: e.detail.facePic || 'Selfie_Verification_Biometrics.jpg'
        });
      }
    };

    const handleSubscriptionPaid = (e: CustomEvent) => {
      if (e.detail) {
        setSubscriptionStatus('active');
        setDaysRemaining(30);
      }
    };

    const handleLocalStateSync = (e: CustomEvent) => {
      if (e.detail) {
        if (typeof e.detail.verificationStatus === 'string') {
          setVerificationStatus(e.detail.verificationStatus);
        }
        if (typeof e.detail.subscriptionStatus === 'string') {
          setSubscriptionStatus(e.detail.subscriptionStatus);
        }
        if (typeof e.detail.daysRemaining === 'number') {
          setDaysRemaining(e.detail.daysRemaining);
        }
      }
    };

    window.addEventListener('boutique-verify-submitted' as any, handleVerifySubmitted);
    window.addEventListener('boutique-subscription-paid' as any, handleSubscriptionPaid);
    window.addEventListener('boutique-local-state-sync' as any, handleLocalStateSync);

    return () => {
      window.removeEventListener('boutique-verify-submitted' as any, handleVerifySubmitted);
      window.removeEventListener('boutique-subscription-paid' as any, handleSubscriptionPaid);
      window.removeEventListener('boutique-local-state-sync' as any, handleLocalStateSync);
    };
  }, []);

  const handleApproveVerification = () => {
    setVerificationStatus('verified');
    setPendingVerification(false);
    // Dispatch custom event to MobileEmulator
    const event = new CustomEvent('admin-approve-verification', { detail: { status: 'verified' } });
    window.dispatchEvent(event);
  };

  const handleDeclineVerification = () => {
    setVerificationStatus('none');
    setPendingVerification(false);
    setBoutiqueToVerify(null);
    const event = new CustomEvent('admin-approve-verification', { detail: { status: 'none' } });
    window.dispatchEvent(event);
  };

  const handleUpdateSubscription = (status: 'active' | 'grace_period' | 'expired_blocked', days: number) => {
    setSubscriptionStatus(status);
    setDaysRemaining(days);
    const event = new CustomEvent('admin-update-subscription', { detail: { status, days } });
    window.dispatchEvent(event);
  };

  const triggerCopy = (text: string, tokenName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedToken(tokenName);
    setTimeout(() => setCopiedToken(null), 1500);
  };

  return (
    <div className="bg-white rounded-2xl border border-neutral-100 shadow-sm overflow-hidden h-full flex flex-col" id="design-system-panel">
      {/* Header */}
      <div className="p-6 border-b border-neutral-100 bg-neutral-50/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold tracking-widest text-[#2E8B57] uppercase bg-[#2E8B57]/10 px-2 py-0.5 rounded">Figma Spec v1.0</span>
            <span className="text-xs text-neutral-400 font-mono">Platform: Flutter/Mobile</span>
          </div>
          <h2 className="text-xl font-bold text-neutral-900 mt-1">FashionHub Design Specification</h2>
          <p className="text-xs text-neutral-500 mt-0.5">Comprehensive tokens, components layout, and interaction blueprints for developers & designers.</p>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap p-1 bg-neutral-100 rounded-lg self-start">
          <button
            onClick={() => setActiveTab('tokens')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              activeTab === 'tokens' ? 'bg-white text-neutral-900 shadow-xs' : 'text-neutral-500 hover:text-neutral-800'
            }`}
            id="tab-tokens"
          >
            <Palette className="w-3.5 h-3.5" />
            Tokens
          </button>
          <button
            onClick={() => setActiveTab('components')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              activeTab === 'components' ? 'bg-white text-neutral-900 shadow-xs' : 'text-neutral-500 hover:text-neutral-800'
            }`}
            id="tab-components"
          >
            <Layout className="w-3.5 h-3.5" />
            Components
          </button>
          <button
            onClick={() => setActiveTab('flow')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              activeTab === 'flow' ? 'bg-white text-neutral-900 shadow-xs' : 'text-neutral-500 hover:text-neutral-800'
            }`}
            id="tab-flow"
          >
            <Workflow className="w-3.5 h-3.5" />
            Flows & Database
          </button>
          <button
            onClick={() => setActiveTab('interactions')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              activeTab === 'interactions' ? 'bg-white text-neutral-900 shadow-xs' : 'text-neutral-500 hover:text-neutral-800'
            }`}
            id="tab-interactions"
          >
            <Sliders className="w-3.5 h-3.5" />
            Interactions & A11y
          </button>
          <button
            onClick={() => setActiveTab('admin')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              activeTab === 'admin' ? 'bg-white text-neutral-900 shadow-xs border border-neutral-100' : 'text-neutral-500 hover:text-neutral-800'
            }`}
            id="tab-admin"
          >
            <Shield className="w-3.5 h-3.5 text-[#2E8B57]" />
            Admin Console
          </button>
        </div>
      </div>

      {/* Panel Body */}
      <div className="flex-1 overflow-y-auto p-6">
        {activeTab === 'tokens' && (
          <div className="space-y-8 animate-fade-in">
            {/* Color System */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Palette className="w-4 h-4 text-[#2E8B57]" />
                <h3 className="text-sm font-semibold tracking-wider uppercase text-neutral-800">1. Color System (Social Shopping)</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {[
                  { name: 'Primary Text', value: '#000000', label: 'bg-black text-white', desc: 'Core typography, titles, major labels.' },
                  { name: 'Card Background', value: '#FFFFFF', label: 'bg-white text-black border border-neutral-200', desc: 'Boutique feed elements, conversation layers, drawer cards.' },
                  { name: 'App Background', value: '#F8F8F8', label: 'bg-[#F8F8F8] text-black border border-neutral-200', desc: 'Default screen view canvas background, layout frames.' },
                  { name: 'Secondary Text', value: '#737373', label: 'bg-[#737373] text-white', desc: 'Muted text content, captions, metadata tags.' },
                  { name: 'Primary Accent', value: '#2E8B57', label: 'bg-[#2E8B57] text-white font-semibold', desc: 'Primary buttons, active navigation, selected filters, active icons.' },
                  { name: 'Secondary Accent', value: '#F5EBDD', label: 'bg-[#F5EBDD] text-black border border-[#2E8B57]/20', desc: 'Subtle supporting colors, highlight accents, custom badge fills.' }
                ].map((color) => (
                  <div key={color.name} className="border border-neutral-100 rounded-xl overflow-hidden shadow-xs hover:border-neutral-200 transition-all flex flex-col">
                    <div className={`h-20 ${color.label} p-3 flex flex-col justify-between`}>
                      <span className="text-[10px] uppercase tracking-wider opacity-80">Color Token</span>
                      <button 
                        onClick={() => triggerCopy(color.value, color.name)}
                        className="self-end p-1 rounded hover:bg-black/10 transition-colors flex items-center gap-1 text-[10px]"
                      >
                        {copiedToken === color.name ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        {color.value}
                      </button>
                    </div>
                    <div className="p-3 flex-1 flex flex-col justify-between bg-white">
                      <div>
                        <h4 className="text-xs font-semibold text-neutral-900">{color.name}</h4>
                        <p className="text-[10px] text-neutral-500 mt-1 leading-relaxed">{color.desc}</p>
                      </div>
                      <div className="mt-2 pt-2 border-t border-neutral-100 flex justify-between text-[9px] text-neutral-400 font-mono">
                        <span>Figma Variable:</span>
                        <span>color-{color.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Typography Scale */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Type className="w-4 h-4 text-[#2E8B57]" />
                <h3 className="text-sm font-semibold tracking-wider uppercase text-neutral-800">2. Typography Scale (Space Grotesk & Inter)</h3>
              </div>
              <div className="border border-neutral-100 rounded-xl overflow-hidden bg-white shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-neutral-50 text-neutral-500 font-medium border-b border-neutral-100">
                        <th className="p-3">Figma Style</th>
                        <th className="p-3">Font Family</th>
                        <th className="p-3">Size / Line Height</th>
                        <th className="p-3">Weight & Spacing</th>
                        <th className="p-3">Visual Preview</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100 text-neutral-700">
                      {[
                        { style: 'Display Lg', font: 'Space Grotesk', size: '32px / 40px', weight: 'Bold, -0.02em tracking', preview: 'Atelier Noir', class: 'font-sans font-bold text-3xl tracking-tight text-neutral-900' },
                        { style: 'Heading Md', font: 'Space Grotesk', size: '20px / 28px', weight: 'SemiBold, -0.01em tracking', preview: 'Heavy Wool Trench Coat', class: 'font-sans font-semibold text-lg text-neutral-900' },
                        { style: 'Title Sm', font: 'Inter', size: '15px / 22px', weight: 'Medium, Normal tracking', preview: 'Verified Boutique Storefront', class: 'font-sans font-medium text-sm text-neutral-800' },
                        { style: 'Body Regular', font: 'Inter', size: '13px / 20px', weight: 'Regular, Normal tracking', preview: 'Ethical heavy-weight knitwear crafted in natural wool with standard US sizing.', class: 'font-sans text-xs text-neutral-600 leading-relaxed' },
                        { style: 'Button Label', font: 'Inter', size: '12px / 16px', weight: 'SemiBold, 0.05em uppercase', preview: 'MESSAGE BOUTIQUE', class: 'font-sans font-semibold text-[11px] tracking-wider uppercase text-neutral-900' },
                        { style: 'Caption Mono', font: 'JetBrains Mono', size: '10px / 14px', weight: 'Medium, 0.02em tracking', preview: '0.4 MILES — SOHO, NY', class: 'font-mono text-[10px] text-neutral-400 font-medium' }
                      ].map((item, index) => (
                        <tr key={index} className="hover:bg-neutral-50/55 transition-colors">
                          <td className="p-3 font-semibold text-neutral-900">{item.style}</td>
                          <td className="p-3 text-neutral-500 font-mono">{item.font}</td>
                          <td className="p-3 text-neutral-500 font-mono">{item.size}</td>
                          <td className="p-3 text-neutral-500">{item.weight}</td>
                          <td className="p-3"><span className={item.class}>{item.preview}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Layout Grid & Spacing Scale */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-neutral-100 rounded-xl p-5 bg-white shadow-xs">
                <div className="flex items-center gap-2 mb-3">
                  <Layers className="w-4 h-4 text-[#2E8B57]" />
                  <h4 className="text-xs font-semibold tracking-wider uppercase text-neutral-800">3. Spacing Scale (8-Point Grid)</h4>
                </div>
                <p className="text-xs text-neutral-500 mb-4 leading-relaxed">
                  All margins, paddings, and card gaps conform strictly to our 8-point geometric scale to ensure Flutter pixel alignment and fluid mobile resize properties.
                </p>
                <div className="space-y-2">
                  {[
                    { token: 'space-2xs', val: '4px', desc: 'Mini gaps, text/label spacing' },
                    { token: 'space-xs', val: '8px', desc: 'Inside item padding, chip margins' },
                    { token: 'space-sm', val: '12px', desc: 'Standard small grid items, list spacings' },
                    { token: 'space-md', val: '16px', desc: 'Core screen margins, feed card vertical gaps' },
                    { token: 'space-lg', val: '24px', desc: 'Hero layout sections, gallery bottom padding' },
                    { token: 'space-xl', val: '32px', desc: 'Massive breathe gaps between boutique sections' }
                  ].map((spacing) => (
                    <div key={spacing.token} className="flex items-center justify-between p-2 rounded-lg bg-neutral-50 hover:bg-neutral-100/50 transition-colors">
                      <div className="flex items-center gap-4">
                        <span className="text-[10px] font-mono bg-neutral-200 px-1.5 py-0.5 rounded text-neutral-700">{spacing.token}</span>
                        <span className="text-xs text-neutral-800">{spacing.desc}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-neutral-900">{spacing.val}</span>
                        <div style={{ width: spacing.val }} className="h-2.5 bg-[#2E8B57] rounded-full"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Corner Radii & Elevation */}
              <div className="border border-neutral-100 rounded-xl p-5 bg-white shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Smartphone className="w-4 h-4 text-[#2E8B57]" />
                    <h4 className="text-xs font-semibold tracking-wider uppercase text-neutral-800">4. Radii & elevation (Figma spec)</h4>
                  </div>
                  <p className="text-xs text-neutral-500 mb-4 leading-relaxed">
                    Designed to give a physical card quality to interfaces. Elements look elegant and lightweight rather than bulky.
                  </p>
                  <div className="space-y-4">
                    <div>
                      <span className="text-[10px] text-neutral-400 uppercase tracking-wider block mb-1">Corner Radii Systems</span>
                      <div className="flex flex-wrap gap-2">
                        <span className="text-[10px] bg-neutral-100 px-2 py-1 rounded-md text-neutral-700 font-mono">radius-xs: 4px <span className="text-neutral-400">(Badges)</span></span>
                        <span className="text-[10px] bg-neutral-100 px-2 py-1 rounded-md text-neutral-700 font-mono">radius-sm: 8px <span className="text-neutral-400">(Chips)</span></span>
                        <span className="text-[10px] bg-neutral-100 px-2 py-1 rounded-md text-neutral-700 font-mono">radius-md: 12px <span className="text-neutral-400">(Boutique Cards)</span></span>
                        <span className="text-[10px] bg-neutral-100 px-2 py-1 rounded-md text-neutral-700 font-mono">radius-lg: 24px <span className="text-neutral-400">(Product/Feed Cards)</span></span>
                        <span className="text-[10px] bg-neutral-100 px-2 py-1 rounded-md text-neutral-700 font-mono">radius-full: 9999px <span className="text-neutral-400">(Pill buttons)</span></span>
                      </div>
                    </div>

                    <div>
                      <span className="text-[10px] text-neutral-400 uppercase tracking-wider block mb-1">Shadow Elevation Tokens</span>
                      <div className="grid grid-cols-3 gap-2">
                        <div className="border border-neutral-100 p-2 rounded-lg text-center bg-white shadow-xs">
                          <span className="text-[9px] font-mono text-neutral-400 block">elevation-xs</span>
                          <span className="text-[10px] font-semibold text-neutral-800">Soft Card</span>
                        </div>
                        <div className="border border-neutral-100 p-2 rounded-lg text-center bg-white shadow-md">
                          <span className="text-[9px] font-mono text-neutral-400 block">elevation-sm</span>
                          <span className="text-[10px] font-semibold text-neutral-800">Floating Button</span>
                        </div>
                        <div className="border border-neutral-100 p-2 rounded-lg text-center bg-white shadow-lg">
                          <span className="text-[9px] font-mono text-neutral-400 block">elevation-md</span>
                          <span className="text-[10px] font-semibold text-neutral-800">Story Modal</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-neutral-100 bg-neutral-50 p-3 rounded-lg flex items-start gap-2">
                  <Info className="w-3.5 h-3.5 text-neutral-500 shrink-0 mt-0.5" />
                  <p className="text-[10px] text-neutral-500 leading-relaxed">
                    <strong>Auto Layout Standard:</strong> In Figma, all card elements must use <strong>Hug Contents</strong> for height, with vertical padding set to 16px and horizontal padding to 16px to enforce responsive layouts.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'components' && (
          <div className="space-y-6 animate-fade-in">
            {/* Component Blueprint Cards */}
            <div className="flex items-center gap-2 mb-2">
              <Layout className="w-4 h-4 text-[#2E8B57]" />
              <h3 className="text-sm font-semibold tracking-wider uppercase text-neutral-800">Reusable Component Catalog & Auto Layout Specifications</h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Button Component */}
              <div className="border border-neutral-100 rounded-xl p-5 bg-white shadow-xs">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-xs font-bold text-neutral-900">Luxury Action Button</h4>
                    <span className="text-[9px] text-neutral-400 font-mono">Component ID: comp-button-luxury</span>
                  </div>
                  <span className="text-[9px] bg-neutral-100 text-neutral-600 px-1.5 py-0.5 rounded font-mono">Variants: Default, Hover, Active, Muted</span>
                </div>
                <div className="bg-neutral-50/50 p-4 rounded-xl flex items-center justify-center gap-3 border border-neutral-100 min-h-[80px]">
                  <button className="bg-[#2E8B57] text-white hover:bg-[#2E8B57]/90 text-[11px] font-semibold tracking-wider uppercase px-6 py-3 rounded-full flex items-center gap-2 transition-all">
                    <span>Message Boutique</span>
                    <span className="w-1.5 h-1.5 bg-[#F5EBDD] rounded-full"></span>
                  </button>
                  <button className="border border-neutral-200 text-neutral-700 bg-white text-[11px] font-semibold tracking-wider uppercase px-6 py-3 rounded-full hover:bg-neutral-50 transition-all">
                    Follow
                  </button>
                </div>
                <div className="mt-4 text-[10px] space-y-1 text-neutral-600 border-t border-neutral-50 pt-3">
                  <div className="flex justify-between font-mono text-[9px] text-neutral-400">
                    <span>Auto Layout Spec:</span>
                    <span>Horizontal, Gap: 8px, Fixed H: 44px, Width: Fill/Hug</span>
                  </div>
                  <p className="leading-relaxed text-[11px] mt-1 text-neutral-500">
                    Built to guarantee the minimum mobile touch target of <strong>44px</strong>. Features a clean emerald-green and warm-cream indicator dot for instant visual communication connection triggers.
                  </p>
                </div>
              </div>

              {/* Story Avatar Component */}
              <div className="border border-neutral-100 rounded-xl p-5 bg-white shadow-xs">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-xs font-bold text-neutral-900">Boutique Story Avatar</h4>
                    <span className="text-[9px] text-neutral-400 font-mono">Component ID: comp-avatar-story</span>
                  </div>
                  <span className="text-[9px] bg-neutral-100 text-neutral-600 px-1.5 py-0.5 rounded font-mono">Variants: Active, Viewed, Highlight</span>
                </div>
                <div className="bg-neutral-50/50 p-4 rounded-xl flex items-center justify-center gap-6 border border-neutral-100 min-h-[80px]">
                  <div className="flex flex-col items-center gap-1.5 cursor-pointer">
                    <div className="w-14 h-14 rounded-full p-[2px] bg-gradient-to-tr from-[#2E8B57] to-[#F5EBDD]">
                      <div className="w-full h-full rounded-full border-2 border-white overflow-hidden bg-neutral-100">
                        <img src="https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=100&h=100" alt="Boutique" className="w-full h-full object-cover" />
                      </div>
                    </div>
                    <span className="text-[10px] font-medium text-neutral-900">Atelier Noir</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5 opacity-60">
                    <div className="w-14 h-14 rounded-full p-[1px] bg-neutral-200">
                      <div className="w-full h-full rounded-full border-2 border-white overflow-hidden bg-neutral-100">
                        <img src="https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=100&h=100" alt="Boutique" className="w-full h-full object-cover" />
                      </div>
                    </div>
                    <span className="text-[10px] text-neutral-500">Knit Studio</span>
                  </div>
                </div>
                <div className="mt-4 text-[10px] space-y-1 text-neutral-600 border-t border-neutral-50 pt-3">
                  <div className="flex justify-between font-mono text-[9px] text-neutral-400">
                    <span>Auto Layout Spec:</span>
                    <span>Vertical, Gap: 6px, Width: Hug (68px max)</span>
                  </div>
                  <p className="leading-relaxed text-[11px] mt-1 text-neutral-500">
                    Story outline uses a premium dual-color gradient from Emerald Green to Warm Cream to represent unviewed status. Disappears and falls to neutral gray once viewed.
                  </p>
                </div>
              </div>

              {/* Product Card Component */}
              <div className="border border-neutral-100 rounded-xl p-5 bg-white shadow-xs">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-xs font-bold text-neutral-900">Premium Product Card</h4>
                    <span className="text-[9px] text-neutral-400 font-mono">Component ID: comp-card-product</span>
                  </div>
                  <span className="text-[9px] bg-neutral-100 text-neutral-600 px-1.5 py-0.5 rounded font-mono">Variants: Grid View, Feed View, Minimal</span>
                </div>
                <div className="bg-neutral-50/50 p-4 rounded-xl flex items-center justify-center border border-neutral-100 min-h-[180px]">
                  <div className="w-48 bg-white rounded-2xl overflow-hidden border border-neutral-100/60 shadow-xs">
                    <div className="relative aspect-[3/4] bg-neutral-100">
                      <img src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=300&h=400" alt="Coat" className="w-full h-full object-cover" />
                      <div className="absolute top-2.5 right-2.5 bg-white/90 backdrop-blur-xs p-1.5 rounded-full shadow-xs">
                        <span className="w-3.5 h-3.5 bg-neutral-900 rounded-full block"></span>
                      </div>
                    </div>
                    <div className="p-3">
                      <span className="text-[9px] text-neutral-400 font-mono uppercase tracking-wider">ATELIER NOIR</span>
                      <h5 className="text-[11px] font-semibold text-neutral-800 line-clamp-1 mt-0.5">Heavy Wool Trench Coat</h5>
                      <span className="text-xs font-bold text-neutral-900 mt-1 block">$490</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 text-[10px] space-y-1 text-neutral-600 border-t border-neutral-50 pt-3">
                  <div className="flex justify-between font-mono text-[9px] text-neutral-400">
                    <span>Auto Layout Spec:</span>
                    <span>Vertical, Content Padding: 12px, Gap: 4px</span>
                  </div>
                  <p className="leading-relaxed text-[11px] mt-1 text-neutral-500">
                    Visual priority hierarchy: <strong>Hero product image (aspect ratio 3:4)</strong> takes 80% weight. Text content is kept extremely minimal with clear tracking.
                  </p>
                </div>
              </div>

              {/* Chat Message Box */}
              <div className="border border-neutral-100 rounded-xl p-5 bg-white shadow-xs">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-xs font-bold text-neutral-900">Interactive Chat Bubble</h4>
                    <span className="text-[9px] text-neutral-400 font-mono">Component ID: comp-chat-bubble</span>
                  </div>
                  <span className="text-[9px] bg-neutral-100 text-neutral-600 px-1.5 py-0.5 rounded font-mono">Variants: User, Boutique, Product Card Attachment</span>
                </div>
                <div className="bg-neutral-50/50 p-4 rounded-xl space-y-3 border border-neutral-100 min-h-[180px] flex flex-col justify-end">
                  <div className="bg-white p-2 rounded-xl border border-neutral-200 text-xs self-start max-w-[80%] flex items-center gap-2">
                    <img src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=50&h=70" className="w-8 h-10 object-cover rounded-md" />
                    <div>
                      <span className="text-[10px] font-semibold text-neutral-800 block line-clamp-1">Heavy Wool Trench Coat</span>
                      <span className="text-[10px] font-bold text-[#2E8B57]">$490</span>
                    </div>
                  </div>
                  <div className="bg-neutral-900 text-white p-3 rounded-2xl rounded-br-none text-xs self-end max-w-[85%] leading-relaxed shadow-xs">
                    Is this available in size M at SoHo? I can come by tomorrow morning.
                  </div>
                  <div className="bg-white text-neutral-800 border border-neutral-100 p-3 rounded-2xl rounded-bl-none text-xs self-start max-w-[85%] leading-relaxed shadow-xs">
                    Hello! Yes, we have exactly one size M left. We can hold it for you until 2 PM.
                  </div>
                </div>
                <div className="mt-4 text-[10px] space-y-1 text-neutral-600 border-t border-neutral-50 pt-3">
                  <div className="flex justify-between font-mono text-[9px] text-neutral-400">
                    <span>Auto Layout Spec:</span>
                    <span>Vertical stack, Message bubble padding: 12px 14px</span>
                  </div>
                  <p className="leading-relaxed text-[11px] mt-1 text-neutral-500">
                    Borders use rounded corners with different radius trims for source differentiation (User chat bubble has square bottom-right corner; Boutique has square bottom-left).
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'flow' && (
          <div className="space-y-6 animate-fade-in">
            {/* Screen Connection flowchart */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Workflow className="w-4 h-4 text-[#2E8B57]" />
                <h3 className="text-sm font-semibold tracking-wider uppercase text-neutral-800">Complete Mobile App Flowchart (Figma Organization)</h3>
              </div>
              <p className="text-xs text-neutral-500 mb-4 leading-relaxed">
                Visual map of the 15 Figma pages showing user navigation states, roles (Customer vs Boutique), and triggers.
              </p>
              
              <div className="p-4 border border-neutral-100 rounded-xl bg-neutral-50/50 space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                  <div className="bg-white border border-neutral-100 p-3 rounded-lg shadow-2xs">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-neutral-400 block">Phase 1</span>
                    <span className="text-xs font-semibold text-neutral-800">Authentication</span>
                    <p className="text-[9px] text-neutral-500 mt-1 leading-tight">Splash → Role Selection (Customer/Boutique) → Sign Up / Verification</p>
                  </div>
                  <div className="bg-white border border-[#2E8B57]/20 p-3 rounded-lg shadow-2xs">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-[#2E8B57] block">Phase 2</span>
                    <span className="text-xs font-semibold text-neutral-800">Onboarding</span>
                    <p className="text-[9px] text-neutral-500 mt-1 leading-tight">Style Interest Grid → Local Geolocation Permissions</p>
                  </div>
                  <div className="bg-white border border-neutral-100 p-3 rounded-lg shadow-2xs">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-neutral-400 block">Phase 3</span>
                    <span className="text-xs font-semibold text-neutral-800">Discovery (Core)</span>
                    <p className="text-[9px] text-neutral-500 mt-1 leading-tight">Stories → Home Feed → Discover Tab → Category Filters & Maps</p>
                  </div>
                  <div className="bg-white border border-neutral-100 p-3 rounded-lg shadow-2xs">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-neutral-400 block">Phase 4</span>
                    <span className="text-xs font-semibold text-neutral-800">Interaction</span>
                    <p className="text-[9px] text-neutral-500 mt-1 leading-tight">Boutique Profiles → Product Details → Chat Thread (WhatsApp Status style replies)</p>
                  </div>
                </div>

                <div className="bg-white p-3 rounded-xl border border-neutral-100">
                  <span className="text-xs font-bold text-neutral-800 block mb-2">WhatsApp-Style Story Reply Mechanics</span>
                  <div className="flex flex-col md:flex-row gap-4 items-center justify-between text-xs text-neutral-600">
                    <div className="bg-neutral-50 p-2.5 rounded-lg border border-neutral-100 flex-1">
                      <span className="font-semibold block text-neutral-800">Step 1: Browse</span>
                      Customer opens a Boutique Story (24h lifespan, images only, verified logo).
                    </div>
                    <div className="text-neutral-300 font-bold hidden md:block">→</div>
                    <div className="bg-neutral-50 p-2.5 rounded-lg border border-neutral-100 flex-1">
                      <span className="font-semibold block text-neutral-800">Step 2: Swipe / Reply</span>
                      Customer taps bottom text field. Replies are instant, <strong>private</strong>, and do not support public commenting.
                    </div>
                    <div className="text-neutral-300 font-bold hidden md:block">→</div>
                    <div className="bg-[#F5EBDD] p-2.5 rounded-lg border border-[#2E8B57]/20 flex-1">
                      <span className="font-semibold block text-[#2E8B57]">Step 3: Direct Chat</span>
                      Reply is automatically appended as a quoted Story Thumbnail message in private chat. Direct message connection established.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Cloud FireStore Schema Blueprints */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Database className="w-4 h-4 text-[#2E8B57]" />
                <h3 className="text-sm font-semibold tracking-wider uppercase text-neutral-800">Cloud Firestore (NoSQL) Schema Architecture</h3>
              </div>
              <p className="text-xs text-neutral-500 mb-4 leading-relaxed">
                Durable document-oriented architecture for saving users, boutiques, stories (disappearing automatically after 24h via TTL indexes), messages, and product catalogs.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Users Collection */}
                <div className="border border-neutral-100 rounded-xl p-4 bg-white shadow-2xs font-mono text-[11px] text-neutral-700">
                  <div className="flex items-center justify-between border-b border-neutral-100 pb-2 mb-2">
                    <span className="font-bold text-neutral-900 text-xs">/users &#123;uid&#125;</span>
                    <span className="text-[9px] bg-sky-50 text-sky-600 px-1.5 py-0.5 rounded uppercase font-sans">Document</span>
                  </div>
                  <ul className="space-y-1.5">
                    <li><span className="text-[#2E8B57]">email:</span> string <span className="text-neutral-400">// customer email</span></li>
                    <li><span className="text-[#2E8B57]">fullName:</span> string</li>
                    <li><span className="text-[#2E8B57]">role:</span> "customer" | "boutique"</li>
                    <li><span className="text-[#2E8B57]">savedInterests:</span> array&lt;string&gt; <span className="text-neutral-400">// fashion genres</span></li>
                    <li><span className="text-[#2E8B57]">wishlist:</span> array&lt;productId&gt; <span className="text-neutral-400">// saved list</span></li>
                    <li><span className="text-[#2E8B57]">followedBoutiques:</span> array&lt;boutiqueId&gt;</li>
                    <li><span className="text-[#2E8B57]">createdAt:</span> timestamp</li>
                  </ul>
                </div>

                {/* Boutiques Collection */}
                <div className="border border-neutral-100 rounded-xl p-4 bg-white shadow-2xs font-mono text-[11px] text-neutral-700">
                  <div className="flex items-center justify-between border-b border-neutral-100 pb-2 mb-2">
                    <span className="font-bold text-neutral-900 text-xs">/boutiques &#123;boutiqueId&#125;</span>
                    <span className="text-[9px] bg-sky-50 text-sky-600 px-1.5 py-0.5 rounded uppercase font-sans">Document</span>
                  </div>
                  <ul className="space-y-1.5">
                    <li><span className="text-[#2E8B57]">name:</span> string</li>
                    <li><span className="text-[#2E8B57]">isVerified:</span> boolean</li>
                    <li><span className="text-[#2E8B57]">bio:</span> string <span className="text-neutral-400">// markdown format ready</span></li>
                    <li><span className="text-[#2E8B57]">locationGeopoint:</span> geopoint <span className="text-neutral-400">// lat, lng</span></li>
                    <li><span className="text-[#2E8B57]">locationText:</span> string</li>
                    <li><span className="text-[#2E8B57]">logoUrl:</span> string</li>
                    <li><span className="text-[#2E8B57]">coverUrl:</span> string</li>
                    <li><span className="text-[#2E8B57]">metrics:</span> map&lt;followersCount, rating, ratingCount&gt;</li>
                  </ul>
                </div>

                {/* Stories Collection */}
                <div className="border border-neutral-100 rounded-xl p-4 bg-white shadow-2xs font-mono text-[11px] text-neutral-700">
                  <div className="flex items-center justify-between border-b border-neutral-100 pb-2 mb-2">
                    <span className="font-bold text-neutral-900 text-xs">/stories &#123;storyId&#125;</span>
                    <span className="text-[9px] bg-sky-50 text-sky-600 px-1.5 py-0.5 rounded uppercase font-sans">TTL Enabled</span>
                  </div>
                  <ul className="space-y-1.5">
                    <li><span className="text-[#2E8B57]">boutiqueId:</span> string <span className="text-neutral-400">// references boutique</span></li>
                    <li><span className="text-[#2E8B57]">imageUrl:</span> string <span className="text-neutral-400">// studio photographic ratio 9:16</span></li>
                    <li><span className="text-[#2E8B57]">createdAt:</span> timestamp</li>
                    <li><span className="text-[#2E8B57]">expireAt:</span> timestamp <span className="text-neutral-400">// createdAt + 24 hours</span></li>
                    <li><span className="text-[#2E8B57]">highlightId:</span> string | null <span className="text-neutral-400">// references custom collection</span></li>
                  </ul>
                </div>

                {/* Chats & Sub-collection Messages */}
                <div className="border border-neutral-100 rounded-xl p-4 bg-white shadow-2xs font-mono text-[11px] text-neutral-700">
                  <div className="flex items-center justify-between border-b border-neutral-100 pb-2 mb-2">
                    <span className="font-bold text-neutral-900 text-xs">/chats &#123;chatId&#125; /messages &#123;msgId&#125;</span>
                    <span className="text-[9px] bg-sky-50 text-sky-600 px-1.5 py-0.5 rounded uppercase font-sans">Subcollection</span>
                  </div>
                  <ul className="space-y-1.5">
                    <li><span className="text-[#2E8B57]">participants:</span> array&lt;uid&gt; <span className="text-neutral-400">// [customerUid, boutiqueId]</span></li>
                    <li><span className="text-[#2E8B57]">senderId:</span> string</li>
                    <li><span className="text-[#2E8B57]">text:</span> string</li>
                    <li><span className="text-[#2E8B57]">timestamp:</span> timestamp</li>
                    <li><span className="text-[#2E8B57]">storyReplyContext:</span> map&lt;storyId, imageUrl, comment&gt; | null</li>
                    <li><span className="text-[#2E8B57]">productContext:</span> map&lt;productId, name, price, img&gt; | null</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'interactions' && (
          <div className="space-y-6 animate-fade-in">
            {/* Micro Interactions */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Sliders className="w-4 h-4 text-[#2E8B57]" />
                <h3 className="text-sm font-semibold tracking-wider uppercase text-neutral-800">Premium Micro-interactions Specifications</h3>
              </div>
              <p className="text-xs text-neutral-500 mb-4 leading-relaxed">
                Micro-animations built to reinforce brand experience. Transitions are designed using Flutter curve models to provide responsive tactile physical weight.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="border border-neutral-100 rounded-xl p-4 bg-white shadow-xs">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-[#2E8B57] block mb-1">Heart / Like Button Elasticity</span>
                  <div className="h-2 bg-neutral-100 rounded-full mb-3 overflow-hidden">
                    <div className="h-full bg-neutral-900 w-[80%] rounded-full"></div>
                  </div>
                  <h4 className="text-xs font-semibold text-neutral-800 mb-1">Spring Curve Mechanics</h4>
                  <p className="text-[11px] text-neutral-500 leading-relaxed">
                    Tapping the Wishlist Heart triggers a scale spring transform: <strong>1.0 → 0.75 → 1.25 → 1.00</strong>. Uses a custom elastic ease-out in Flutter (duration: 350ms).
                  </p>
                </div>

                <div className="border border-neutral-100 rounded-xl p-4 bg-white shadow-xs">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-[#2E8B57] block mb-1">Story Segment Transition</span>
                  <div className="h-2 bg-neutral-100 rounded-full mb-3 overflow-hidden">
                    <div className="h-full bg-neutral-900 w-[60%] rounded-full"></div>
                  </div>
                  <h4 className="text-xs font-semibold text-neutral-800 mb-1">Linear Progress & Slidez</h4>
                  <p className="text-[11px] text-neutral-500 leading-relaxed">
                    Each story renders for exactly <strong>5000ms</strong>. Segment indicators animate with linear scaling. Horizontal swipes feature a 3D cube rotation effect at 0.85 opacity.
                  </p>
                </div>

                <div className="border border-neutral-100 rounded-xl p-4 bg-white shadow-xs">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-[#2E8B57] block mb-1">Pull-to-Refresh Haptics</span>
                  <div className="h-2 bg-neutral-100 rounded-full mb-3 overflow-hidden">
                    <div className="h-full bg-neutral-900 w-[45%] rounded-full"></div>
                  </div>
                  <h4 className="text-xs font-semibold text-neutral-800 mb-1">Tactile Resistance</h4>
                  <p className="text-[11px] text-neutral-500 leading-relaxed">
                    Pulling feed past 80dp triggers a mild iOS-style physical vibration feedback. The refresh loading indicator is an elegant rotating wireframe circle.
                  </p>
                </div>
              </div>
            </div>

            {/* Accessibility Audits */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Accessibility className="w-4 h-4 text-[#2E8B57]" />
                <h3 className="text-sm font-semibold tracking-wider uppercase text-neutral-800">Accessibility (A11y) & Conformance Audit</h3>
              </div>
              <p className="text-xs text-neutral-500 mb-4 leading-relaxed">
                FashionHub conforms to WCAG 2.1 AA requirements. Premium styling must not come at the cost of clarity and ease of reading.
              </p>

              <div className="border border-neutral-100 rounded-xl overflow-hidden bg-white shadow-xs">
                <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-neutral-100 text-xs text-neutral-600">
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-2 text-neutral-900">
                      <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full"></span>
                      <strong className="font-semibold text-xs">High-Contrast Contrast Pass</strong>
                    </div>
                    <p className="leading-relaxed text-[11px] text-neutral-500">
                      The core typography pairing of <strong>Pure Black (#000000)</strong> on Alabaster White (#FAFAFA) achieves a contrast ratio of <strong>21:1</strong>, well exceeding the WCAG AAA requirement (7:1).
                    </p>
                  </div>

                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-2 text-neutral-900">
                      <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full"></span>
                      <strong className="font-semibold text-xs">Touch-target Padding Guarantees</strong>
                    </div>
                    <p className="leading-relaxed text-[11px] text-neutral-500">
                      Every interactive icon button (likes, share, navigation items) uses a padding bounding box of at least <strong>12dp</strong>, resulting in a physical touch footprint of <strong>48x48dp</strong> on all devices.
                    </p>
                  </div>

                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-2 text-neutral-900">
                      <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full"></span>
                      <strong className="font-semibold text-xs">Screen Reader Labels</strong>
                    </div>
                    <p className="leading-relaxed text-[11px] text-neutral-500">
                      Flutter semantic widgets wrap all custom-painted elements (like rating stars and story rings) to provide explicit alternative text (e.g. <em>"Atelier Noir Story. Unread"</em>) to screen readers.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'admin' && (
          <div className="space-y-6 animate-fade-in text-neutral-800">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-5 h-5 text-[#2E8B57]" />
                <h3 className="text-sm font-bold uppercase tracking-wider">FashionHub Platform Admin Console</h3>
              </div>
              <p className="text-xs text-neutral-500 mb-4 leading-relaxed">
                As a FashionHub System Admin, you can review boutique verification applications and manage boutique subscription plans. These controls communicate reactively with the Mobile Emulator.
              </p>
            </div>

            {/* Verification Queue Section */}
            <div className="border border-neutral-100 rounded-xl p-5 bg-[#FAF9F6]">
              <div className="flex items-center gap-2 mb-3">
                <FileText className="w-4 h-4 text-[#2E8B57]" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-800">Boutique Verification Queue</h4>
              </div>

              {verificationStatus === 'pending' ? (
                <div className="space-y-4">
                  <div className="bg-white border border-[#2E8B57]/20 p-4 rounded-xl shadow-2xs">
                    <div className="flex items-center justify-between border-b border-neutral-100 pb-2 mb-3">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></span>
                        <span className="text-xs font-bold text-neutral-900">{boutiqueToVerify?.name || 'Atelier Noir'}</span>
                      </div>
                      <span className="text-[10px] font-mono text-amber-600 bg-amber-50 px-2 py-0.5 rounded uppercase font-semibold">Pending Review</span>
                    </div>

                    <div className="space-y-2 text-xs">
                      <p className="text-[11px] text-neutral-500 leading-relaxed mb-2">
                        The boutique submitted the following legal documentation for verification:
                      </p>
                      <div className="p-2.5 rounded-lg bg-neutral-50 border border-neutral-150 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <FileText className="w-3.5 h-3.5 text-[#2E8B57]" />
                          <span className="font-mono text-[11px] text-neutral-700">{boutiqueToVerify?.govId || 'Government_ID_Document.pdf'}</span>
                        </div>
                        <span className="text-[10px] text-emerald-600 font-bold font-mono">OK • Uploaded</span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-neutral-50 border border-neutral-150 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <FileText className="w-3.5 h-3.5 text-[#2E8B57]" />
                          <span className="font-mono text-[11px] text-neutral-700">{boutiqueToVerify?.licence || 'Retail_Business_License_2026.pdf'}</span>
                        </div>
                        <span className="text-[10px] text-emerald-600 font-bold font-mono">OK • Uploaded</span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-neutral-50 border border-neutral-150 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <CircleCheck className="w-3.5 h-3.5 text-[#2E8B57]" />
                          <span className="font-mono text-[11px] text-neutral-700">{boutiqueToVerify?.facePic || 'Selfie_Verification_Biometrics.jpg'}</span>
                        </div>
                        <span className="text-[10px] text-emerald-600 font-bold font-mono">OK • 98.4% Match</span>
                      </div>
                    </div>

                    <div className="flex gap-2 mt-4 pt-4 border-t border-neutral-100">
                      <button 
                        onClick={handleApproveVerification}
                        className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-[11px] uppercase tracking-wider py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-1.5"
                      >
                        <CircleCheck className="w-3.5 h-3.5" />
                        Approve & Verify
                      </button>
                      <button 
                        onClick={handleDeclineVerification}
                        className="bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-semibold text-[11px] uppercase tracking-wider py-2 px-4 rounded-lg transition-colors"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                </div>
              ) : verificationStatus === 'verified' ? (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl text-xs space-y-3">
                  <div className="flex items-center gap-2">
                    <CircleCheck className="w-4 h-4 text-emerald-600" />
                    <span className="font-bold text-emerald-900">Boutique is FULLY VERIFIED</span>
                  </div>
                  <p className="leading-relaxed text-[11px]">
                    Atelier Noir has received the premium <strong>Verified Gold Badge</strong>. The gold badge will render on all product pages, boutique headers, search items, and direct chats.
                  </p>
                  <button 
                    onClick={handleDeclineVerification}
                    className="text-[10px] underline hover:text-emerald-950 font-semibold block mt-1"
                  >
                    Reset verification state for testing
                  </button>
                </div>
              ) : (
                <div className="text-center py-6 bg-white border border-neutral-150 rounded-xl">
                  <span className="text-2xl block mb-2">📝</span>
                  <span className="text-xs font-bold text-neutral-800 block">No Pending Applications</span>
                  <p className="text-[10px] text-neutral-500 mt-1 max-w-sm mx-auto px-4 leading-relaxed">
                    To test this workflow, switch the Mobile Emulator role to <strong>Boutique</strong>, open <strong>Settings</strong>, tap <strong>Verify Boutique</strong>, fill in the documents, and submit! It will instantly appear here.
                  </p>
                </div>
              )}
            </div>

            {/* Subscription Manager Section */}
            <div className="border border-neutral-100 rounded-xl p-5 bg-[#F9FAF9]">
              <div className="flex items-center gap-2 mb-3">
                <CreditCard className="w-4 h-4 text-[#2E8B57]" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-800">Boutique Subscription Controller</h4>
              </div>

              <div className="space-y-4">
                <div className="bg-white border border-neutral-150 p-4 rounded-xl shadow-2xs">
                  <div className="flex items-center justify-between border-b border-neutral-100 pb-2 mb-3">
                    <span className="text-xs font-bold text-neutral-900">Plan: FashionHub Boutique Pro (UGX 10,000/mo)</span>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase ${
                      subscriptionStatus === 'active' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                      subscriptionStatus === 'grace_period' ? 'bg-amber-50 text-amber-700 border border-amber-100 animate-pulse' :
                      'bg-rose-50 text-rose-700 border border-rose-100'
                    }`}>
                      {subscriptionStatus === 'active' ? 'Active' : subscriptionStatus === 'grace_period' ? 'Grace Period' : 'Expired & Blocked'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs mb-4">
                    <div className="flex items-center gap-1.5 text-neutral-600">
                      <Clock className="w-3.5 h-3.5 text-neutral-400" />
                      <span>Days Remaining:</span>
                    </div>
                    <span className={`font-mono font-bold ${
                      daysRemaining > 7 ? 'text-emerald-600' : daysRemaining > 0 ? 'text-amber-600' : 'text-rose-600'
                    }`}>{daysRemaining} days</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <button 
                      onClick={() => handleUpdateSubscription('active', 30)}
                      className="bg-neutral-900 hover:bg-neutral-800 text-white font-semibold text-[10px] py-2 px-2.5 rounded-lg transition-colors uppercase tracking-wider text-center"
                    >
                      Extend (30 Days)
                    </button>
                    <button 
                      onClick={() => handleUpdateSubscription('grace_period', 3)}
                      className="bg-amber-500 hover:bg-amber-600 text-white font-semibold text-[10px] py-2 px-2.5 rounded-lg transition-colors uppercase tracking-wider text-center"
                    >
                      Set Grace (3 Days)
                    </button>
                    <button 
                      onClick={() => handleUpdateSubscription('expired_blocked', -5)}
                      className="bg-rose-600 hover:bg-rose-700 text-white font-semibold text-[10px] py-2 px-2.5 rounded-lg transition-colors uppercase tracking-wider text-center"
                    >
                      Set Expired (-5 Days)
                    </button>
                  </div>

                  <div className="mt-4 pt-3 border-t border-neutral-100 text-[11px] text-neutral-500 leading-relaxed">
                    <strong>Interactive Subscription Rules:</strong>
                    <ul className="list-disc pl-4 mt-1 space-y-1 text-[10px]">
                      <li><strong className="text-neutral-700">Active / Grace Period:</strong> Boutique owner can publish products & stories.</li>
                      <li><strong className="text-neutral-700">Expired & Blocked:</strong> Boutique owner is blocked from posting new content (shown warning sheet).</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
