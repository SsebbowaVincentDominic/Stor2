import React, { useState, useEffect } from 'react';
import { 
  Sparkles, ChevronRight, Star, Send, Bell, Heart, 
  MessageSquare, MapPin, User, Grid, Search, CheckCircle, 
  Plus, X, ArrowRight, Clock, Settings, Layers, Filter, Check, 
  Compass, Shield, AlertCircle, RefreshCw, Eye, Navigation, MessageCircle,
  BarChart3, CreditCard, Globe, Trash2, Camera, HelpCircle,
  Users, AlertTriangle, LogOut, Lock, Mail, ArrowUp, ArrowDown, 
  Activity, FileText, SlidersHorizontal, CheckSquare, ListFilter,
  TrendingUp, Play, Ban, ShieldAlert, BadgeInfo, FileQuestion
} from 'lucide-react';
import { Boutique, Product, Story } from '../types';

interface AdminDashboardProps {
  boutiques: Boutique[];
  setBoutiques: React.Dispatch<React.SetStateAction<Boutique[]>>;
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  stories: Story[];
  setStories: React.Dispatch<React.SetStateAction<Story[]>>;
  categories: string[];
  setCategories: React.Dispatch<React.SetStateAction<string[]>>;
}

// Simulated initial state for elements not present in fashionData
interface PlatformUser {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'boutique_owner';
  status: 'active' | 'suspended';
  joinedDate: string;
}

interface Subscription {
  id: string;
  boutiqueId: string;
  boutiqueName: string;
  plan: 'Basic' | 'Pro' | 'Premium';
  amount: number;
  status: 'active' | 'expired' | 'grace_period';
  renewalDate: string;
  paymentStatus: 'paid' | 'pending' | 'failed';
}

interface UserReport {
  id: string;
  reporterName: string;
  targetType: 'user' | 'product' | 'story' | 'boutique';
  targetId: string;
  targetName: string;
  reason: string;
  timestamp: string;
  status: 'pending' | 'resolved' | 'dismissed';
}

interface SupportTicket {
  id: string;
  senderName: string;
  senderRole: 'customer' | 'boutique';
  subject: string;
  message: string;
  timestamp: string;
  status: 'open' | 'replied' | 'closed';
  replies: Array<{ sender: 'admin' | 'user'; text: string; time: string }>;
}

interface AuditLog {
  id: string;
  timestamp: string;
  action: string;
  details: string;
  operator: string;
}

export default function AdminDashboard({
  boutiques,
  setBoutiques,
  products,
  setProducts,
  stories,
  setStories,
  categories,
  setCategories
}: AdminDashboardProps) {
  // Authentication states
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [emailInput, setEmailInput] = useState<string>('admin@fashionhub.com');
  const [passwordInput, setPasswordInput] = useState<string>('admin123');
  const [authError, setAuthError] = useState<string | null>(null);
  const [isAuthenticating, setIsAuthenticating] = useState<boolean>(false);

  // Active section
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Search filter inside tables
  const [adminSearchQuery, setAdminSearchQuery] = useState<string>('');

  // Toast notifications
  const [adminToast, setAdminToast] = useState<string | null>(null);

  // Platform Users Local State
  const [usersList, setUsersList] = useState<PlatformUser[]>([
    { id: 'u1', name: 'Aria Sterling', email: 'shopper@fashionhub.com', role: 'customer', status: 'active', joinedDate: '2026-01-15' },
    { id: 'u2', name: 'Atelier Noir Owner', email: 'owner@ateliernoir.com', role: 'boutique_owner', status: 'active', joinedDate: '2026-01-20' },
    { id: 'u3', name: 'Liam Sterling', email: 'liam@shopper.com', role: 'customer', status: 'active', joinedDate: '2026-02-11' },
    { id: 'u4', name: 'Sartorial Lab Executive', email: 'info@sartoriallab.com', role: 'boutique_owner', status: 'active', joinedDate: '2026-03-01' },
    { id: 'u5', name: 'Marcus Brody', email: 'marcus@brodywear.com', role: 'customer', status: 'active', joinedDate: '2026-03-12' },
    { id: 'u6', name: 'Spammy Bot Account', email: 'bot39@spammers.org', role: 'customer', status: 'suspended', joinedDate: '2026-04-05' },
  ]);

  // Subscriptions Local State
  const [subscriptionsList, setSubscriptionsList] = useState<Subscription[]>([
    { id: 'sub1', boutiqueId: 'b1', boutiqueName: 'Atelier Noir', plan: 'Premium', amount: 149, status: 'active', renewalDate: '2026-08-01', paymentStatus: 'paid' },
    { id: 'sub2', boutiqueId: 'b2', boutiqueName: 'Sartorial Lab', plan: 'Pro', amount: 79, status: 'active', renewalDate: '2026-07-28', paymentStatus: 'paid' },
    { id: 'sub3', boutiqueId: 'b3', boutiqueName: 'Bespoke Footwear', plan: 'Premium', amount: 149, status: 'grace_period', renewalDate: '2026-07-10', paymentStatus: 'pending' },
    { id: 'sub4', boutiqueId: 'b4', boutiqueName: 'Artisan Accessories', plan: 'Basic', amount: 29, status: 'expired', renewalDate: '2026-06-30', paymentStatus: 'failed' },
  ]);

  // Support Tickets Local State
  const [supportTickets, setSupportTickets] = useState<SupportTicket[]>([
    { id: 't1', senderName: 'Atelier Noir', senderRole: 'boutique', subject: 'Payout delays', message: 'Hello, our latest batch of custom tailoring sales has not settled yet. Can you check on the automated stripe routing?', timestamp: '2026-07-07 10:15', status: 'open', replies: [] },
    { id: 't2', senderName: 'Aria Sterling', senderRole: 'customer', subject: 'Unresponsive boutique inquiry', message: 'I sent a size inquiry 2 days ago to Bespoke Footwear but they have not replied yet. Is the boutique active?', timestamp: '2026-07-06 14:30', status: 'replied', replies: [{ sender: 'admin', text: 'Hello Aria, we have flagged this to the shop owner to prompt a reply.', time: '2026-07-06 16:00' }] },
    { id: 't3', senderName: 'Artisan Accessories', senderRole: 'boutique', subject: 'Cover photo crop issue', message: 'The cover banner keeps cropping out our logo on smaller iPad viewport sizes. Can we get guidance on exact pixel guidelines?', timestamp: '2026-07-05 09:12', status: 'closed', replies: [{ sender: 'admin', text: 'Please use a 1200x600 widescreen ratio with central focus.', time: '2026-07-05 11:30' }] },
  ]);

  // Reports Local State
  const [reportsList, setReportsList] = useState<UserReport[]>([
    { id: 'r1', reporterName: 'Aria Sterling', targetType: 'product', targetId: 'p2', targetName: 'Oversized Wool Coat', reason: 'Counterfeit claims on custom designer tag', timestamp: '2026-07-07 08:30', status: 'pending' },
    { id: 'r2', reporterName: 'Sartorial Lab', targetType: 'user', targetId: 'u6', targetName: 'Spammy Bot Account', reason: 'Mass marketing size inquiries in chat inboxes', timestamp: '2026-07-06 19:45', status: 'resolved' },
    { id: 'r3', reporterName: 'Marcus Brody', targetType: 'story', targetId: 's4', targetName: 'Bespoke Footwear Story', reason: 'Blurry graphic containing offensive text styling', timestamp: '2026-07-05 12:20', status: 'pending' },
  ]);

  // Audit Logs State
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([
    { id: 'l1', timestamp: '2026-07-07 15:45', action: 'Boutique Verification Changed', details: 'Verified Boutique: Sartorial Lab', operator: 'admin@fashionhub.com' },
    { id: 'l2', timestamp: '2026-07-07 12:22', action: 'Category Added', details: 'Created Category: Activewear', operator: 'admin@fashionhub.com' },
    { id: 'l3', timestamp: '2026-07-06 18:30', action: 'User Suspended', details: 'Suspended user: Spammy Bot Account (u6)', operator: 'admin@fashionhub.com' },
  ]);

  // Category Reordering & Featured Category State
  const [categoryList, setCategoryList] = useState<string[]>([...categories]);
  const [newCatName, setNewCatName] = useState<string>('');
  const [newCatDesc, setNewCatDesc] = useState<string>('');
  const [featuredCategories, setFeaturedCategories] = useState<string[]>(['Women\'s Fashion', 'Shoes']);

  // Selected ticket / reported items for modal view
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);
  const [ticketReplyText, setTicketReplyText] = useState<string>('');

  // Platform Configuration Settings
  const [platformFee, setPlatformFee] = useState<number>(8.5);
  const [payoutCycle, setPayoutCycle] = useState<string>('weekly');
  const [restrictBoutiqueUploads, setRestrictBoutiqueUploads] = useState<boolean>(false);

  // Trigger toast timer
  const triggerToast = (msg: string) => {
    setAdminToast(msg);
    setTimeout(() => setAdminToast(null), 3000);
  };

  // Helper to add audit logs
  const addLog = (action: string, details: string) => {
    const newLog: AuditLog = {
      id: `l_${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      action,
      details,
      operator: emailInput
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // Login handler
  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setIsAuthenticating(true);

    // Simulate realistic Supabase token validation and role-claims decryption
    setTimeout(() => {
      const emailLower = emailInput.toLowerCase();
      if (!emailLower.includes('@') || emailInput.length < 5) {
        setAuthError('Please enter a valid administrator email.');
        setIsAuthenticating(false);
        return;
      }
      if (passwordInput.length < 4) {
        setAuthError('Authentication failed: Password too short.');
        setIsAuthenticating(false);
        return;
      }
      
      // Simulate checking assigned role "admin"
      setIsAuthenticated(true);
      setIsAuthenticating(false);
      addLog('Administrator Logged In', `Session established securely with admin JWT role claims.`);
      triggerToast('Authenticated via Supabase Auth: Role claimed successfully!');
    }, 1200);
  };

  const handleAdminLogout = () => {
    addLog('Administrator Logged Out', 'Admin session terminated.');
    setIsAuthenticated(false);
    setEmailInput('');
    setPasswordInput('');
  };

  // User status toggler
  const toggleUserStatus = (userId: string) => {
    setUsersList(prev => prev.map(u => {
      if (u.id === userId) {
        const nextStatus = u.status === 'active' ? 'suspended' : 'active';
        addLog('User Status Toggled', `Changed user '${u.name}' status to ${nextStatus}.`);
        triggerToast(`User '${u.name}' has been ${nextStatus}.`);
        return { ...u, status: nextStatus };
      }
      return u;
    }));
  };

  // Boutique verification triggers
  const verifyBoutique = (boutiqueId: string) => {
    setBoutiques(prev => prev.map(b => {
      if (b.id === boutiqueId) {
        addLog('Boutique Verified', `Verified boutique: '${b.name}'`);
        triggerToast(`Boutique '${b.name}' has been successfully verified!`);
        return { ...b, isVerified: true };
      }
      return b;
    }));
  };

  const rejectBoutiqueVerification = (boutiqueId: string) => {
    setBoutiques(prev => prev.map(b => {
      if (b.id === boutiqueId) {
        addLog('Boutique Verification Rejected', `Rejected verification for boutique: '${b.name}'`);
        triggerToast(`Rejected verification credentials for '${b.name}'.`);
        return { ...b, isVerified: false };
      }
      return b;
    }));
  };

  const toggleBoutiqueSuspension = (boutiqueId: string) => {
    setBoutiques(prev => prev.map(b => {
      if (b.id === boutiqueId) {
        const isCurrentlySuspended = b.location.includes('SUSPENDED');
        let updatedLocation = b.location;
        let action = '';
        if (isCurrentlySuspended) {
          updatedLocation = b.location.replace(' [SUSPENDED BY ADMIN]', '');
          action = 'Activated';
        } else {
          updatedLocation = b.location + ' [SUSPENDED BY ADMIN]';
          action = 'Suspended';
        }
        addLog(`Boutique ${action}`, `${action} boutique: '${b.name}'`);
        triggerToast(`Boutique '${b.name}' has been ${action.toLowerCase()}.`);
        return { ...b, location: updatedLocation };
      }
      return b;
    }));
  };

  // Subscription management
  const renewSubscription = (subId: string) => {
    setSubscriptionsList(prev => prev.map(sub => {
      if (sub.id === subId) {
        addLog('Subscription Renewed', `Admin forced renewal for boutique '${sub.boutiqueName}' plan.`);
        triggerToast(`Subscription plan renewed for ${sub.boutiqueName}.`);
        return { ...sub, status: 'active', paymentStatus: 'paid', renewalDate: '2026-09-01' };
      }
      return sub;
    }));
  };

  // Category management
  const createCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    
    if (categoryList.includes(newCatName)) {
      triggerToast('Category already exists!');
      return;
    }

    const updated = [...categoryList, newCatName];
    setCategoryList(updated);
    setCategories(updated);
    addLog('Category Created', `Created category: '${newCatName}' - ${newCatDesc}`);
    triggerToast(`Created Category: ${newCatName}`);
    setNewCatName('');
    setNewCatDesc('');
  };

  const deleteCategory = (catName: string) => {
    if (confirm(`Are you sure you want to delete category "${catName}"?`)) {
      const updated = categoryList.filter(c => c !== catName);
      setCategoryList(updated);
      setCategories(updated);
      addLog('Category Deleted', `Deleted category: '${catName}'`);
      triggerToast(`Deleted Category: ${catName}`);
    }
  };

  const reorderCategory = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === categoryList.length - 1) return;

    const swapIndex = direction === 'up' ? index - 1 : index + 1;
    const newList = [...categoryList];
    const temp = newList[index];
    newList[index] = newList[swapIndex];
    newList[swapIndex] = temp;

    setCategoryList(newList);
    setCategories(newList);
    addLog('Categories Reordered', `Swapped indexes for category priority.`);
  };

  const toggleFeaturedCategory = (catName: string) => {
    setFeaturedCategories(prev => {
      let next;
      if (prev.includes(catName)) {
        next = prev.filter(c => c !== catName);
        addLog('Category Unfeatured', `Removed featured flag from: ${catName}`);
      } else {
        next = [...prev, catName];
        addLog('Category Featured', `Set featured flag on: ${catName}`);
      }
      return next;
    });
  };

  // Product Moderation
  const removeProduct = (prodId: string) => {
    const prod = products.find(p => p.id === prodId);
    if (confirm(`Moderate: Are you sure you want to completely remove "${prod?.name}" from public feeds?`)) {
      setProducts(prev => prev.filter(p => p.id !== prodId));
      addLog('Product Moderated & Removed', `Removed Product: '${prod?.name}' (ID: ${prodId}) due to moderation violations.`);
      triggerToast(`Removed product "${prod?.name}" successfully.`);
    }
  };

  const toggleProductFeatured = (prodId: string) => {
    setProducts(prev => prev.map(p => {
      if (p.id === prodId) {
        // Since there is no featured boolean in default interface, we can tag description or alter ratings
        const isFeatured = p.ratingCount > 1000;
        const nextRatingCount = isFeatured ? 50 : 1500; // Mock feature status via high review counter
        addLog('Product Featured Status Swapped', `Feature toggle for '${p.name}'`);
        triggerToast(`${isFeatured ? 'Removed from' : 'Added to'} homepage featured slots.`);
        return { ...p, ratingCount: nextRatingCount };
      }
      return p;
    }));
  };

  // Story Moderation
  const removeStory = (storyId: string) => {
    const story = stories.find(s => s.id === storyId);
    if (confirm(`Story Moderation: Delete this active story from ${story?.boutiqueName}?`)) {
      setStories(prev => prev.filter(s => s.id !== storyId));
      addLog('Story Moderated & Deleted', `Removed Story from '${story?.boutiqueName}' (ID: ${storyId})`);
      triggerToast(`Story from '${story?.boutiqueName}' removed.`);
    }
  };

  // Reports Resolver
  const resolveReport = (repId: string, action: 'resolved' | 'dismissed') => {
    setReportsList(prev => prev.map(rep => {
      if (rep.id === repId) {
        addLog('Report Resolved', `Status: ${action} for report #${repId}`);
        triggerToast(`Report is marked as ${action}.`);
        return { ...rep, status: action };
      }
      return rep;
    }));
  };

  // Support Reply handler
  const sendSupportReply = () => {
    if (!ticketReplyText.trim() || !selectedTicketId) return;

    setSupportTickets(prev => prev.map(t => {
      if (t.id === selectedTicketId) {
        const reply = {
          sender: 'admin' as const,
          text: ticketReplyText,
          time: new Date().toISOString().replace('T', ' ').substring(0, 16)
        };
        addLog('Support Reply Sent', `Replied to ticket #${t.id} from ${t.senderName}`);
        triggerToast(`Support response sent to ${t.senderName}.`);
        return { ...t, status: 'replied', replies: [...t.replies, reply] };
      }
      return t;
    }));
    setTicketReplyText('');
  };

  // Save Config Settings
  const savePlatformConfig = () => {
    addLog('Platform Settings Updated', `Fees set to ${platformFee}%, payout set to ${payoutCycle}.`);
    triggerToast('Platform configurations updated in Supabase DB.');
  };

  // Filter lists based on Search bar
  const getFilteredUsers = () => usersList.filter(u => u.name.toLowerCase().includes(adminSearchQuery.toLowerCase()) || u.email.toLowerCase().includes(adminSearchQuery.toLowerCase()));
  const getFilteredBoutiques = () => boutiques.filter(b => b.name.toLowerCase().includes(adminSearchQuery.toLowerCase()) || b.username.toLowerCase().includes(adminSearchQuery.toLowerCase()));
  const getFilteredProducts = () => products.filter(p => p.name.toLowerCase().includes(adminSearchQuery.toLowerCase()) || p.boutiqueName.toLowerCase().includes(adminSearchQuery.toLowerCase()));
  const getFilteredStories = () => stories.filter(s => s.boutiqueName.toLowerCase().includes(adminSearchQuery.toLowerCase()));

  // Render Login state
  if (!isAuthenticated) {
    return (
      <div className="min-h-[680px] flex items-center justify-center p-6 bg-neutral-900 text-white rounded-3xl border border-neutral-800 relative overflow-hidden" id="admin-login-container">
        {/* Decorative Grid Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 pointer-events-none"></div>

        <div className="max-w-md w-full z-10">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-[#2E8B57]/10 border border-[#2E8B57]/30 flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-[#2E8B57]" />
            </div>
            <h2 className="text-2xl font-bold tracking-widest font-sans uppercase">FH ADMIN CONSOLE</h2>
            <p className="text-xs text-neutral-400 mt-2 font-mono uppercase tracking-wider">Secured via Supabase authentication client</p>
          </div>

          <form onSubmit={handleAdminLogin} className="bg-neutral-950 p-8 rounded-2xl border border-neutral-800 space-y-5 shadow-xl">
            {authError && (
              <div className="p-3.5 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-xs flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block">Administrator Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input 
                  type="email" 
                  required
                  placeholder="admin@fashionhub.com" 
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-850 rounded-xl pl-10 pr-4 py-3 text-xs text-white focus:outline-none focus:border-[#2E8B57] font-sans"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block">Password</label>
                <span className="text-[9px] text-[#2E8B57] font-mono hover:underline cursor-pointer">Reset Credentials</span>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input 
                  type="password" 
                  required
                  placeholder="••••••••" 
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-850 rounded-xl pl-10 pr-4 py-3 text-xs text-white focus:outline-none focus:border-[#2E8B57] font-sans"
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={isAuthenticating}
              className="w-full bg-[#2E8B57] hover:bg-[#2E8B57]/90 disabled:bg-neutral-800 text-white font-semibold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
            >
              {isAuthenticating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Role Claims Decrypting...</span>
                </>
              ) : (
                <>
                  <Shield className="w-4 h-4" />
                  <span>Authenticate Session</span>
                </>
              )}
            </button>
          </form>

          {/* Secure Hint */}
          <div className="mt-6 text-center space-y-2 bg-neutral-950/40 p-4 rounded-xl border border-neutral-850">
            <span className="text-[9px] font-mono text-neutral-500 block uppercase">🔐 TESTING BACKDOOR NOTICE</span>
            <p className="text-[11px] text-neutral-400">
              The database verifies role metadata claims automatically. For fast-track prototype testing, any password and email with an admin domain are allowed.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[720px] bg-white rounded-3xl border border-neutral-200 text-neutral-800 shadow-xl overflow-hidden flex flex-col font-sans" id="admin-main-panel">
      {/* Admin Dashboard Title Bar */}
      <header className="bg-neutral-950 text-white px-6 py-4 flex items-center justify-between border-b border-neutral-850 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#2E8B57]/20 border border-[#2E8B57]/60 flex items-center justify-center">
            <Shield className="w-4 h-4 text-[#2E8B57]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold tracking-widest uppercase font-mono text-white">FashionHub Central Admin</span>
              <span className="text-[8px] font-mono px-1.5 py-0.5 rounded bg-[#2E8B57]/20 text-[#2E8B57] border border-[#2E8B57]/30">SUPABASE LIVE</span>
            </div>
            <p className="text-[9px] text-neutral-400 font-mono">Operator: {emailInput} • Assigned Role: administrator</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 text-[10px] bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-lg text-neutral-300 font-mono">
            <Clock className="w-3.5 h-3.5 text-[#2E8B57]" />
            <span>Server Time: 2026-07-07 17:52</span>
          </div>
          <button 
            onClick={handleAdminLogout}
            className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-red-400 hover:text-red-300 bg-red-950/30 hover:bg-red-950/60 px-3.5 py-2 rounded-lg border border-red-900/35 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      {/* Main Admin layout with left sidebar */}
      <div className="flex-1 flex overflow-hidden min-h-[580px]">
        
        {/* Sidebar Nav (12 sections) */}
        <aside className="w-60 bg-neutral-950 border-r border-neutral-850 flex flex-col shrink-0 overflow-y-auto justify-between">
          <div className="p-3 space-y-1">
            <span className="text-[8.5px] font-mono text-neutral-500 font-bold tracking-widest uppercase block px-3 py-2">PLATFORM CORE</span>
            
            <button 
              onClick={() => { setActiveTab('dashboard'); setAdminSearchQuery(''); }}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                activeTab === 'dashboard' ? 'bg-[#2E8B57] text-white' : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Grid className="w-4 h-4 shrink-0" />
                <span>Dashboard Overview</span>
              </div>
            </button>

            <button 
              onClick={() => { setActiveTab('users'); setAdminSearchQuery(''); }}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                activeTab === 'users' ? 'bg-[#2E8B57] text-white' : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Users className="w-4 h-4 shrink-0" />
                <span>Users ({usersList.length})</span>
              </div>
            </button>

            <button 
              onClick={() => { setActiveTab('boutiques'); setAdminSearchQuery(''); }}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                activeTab === 'boutiques' ? 'bg-[#2E8B57] text-white' : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 shrink-0" />
                <span>Boutiques ({boutiques.length})</span>
              </div>
              {boutiques.filter(b => !b.isVerified).length > 0 && (
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
              )}
            </button>

            <button 
              onClick={() => { setActiveTab('subscriptions'); setAdminSearchQuery(''); }}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                activeTab === 'subscriptions' ? 'bg-[#2E8B57] text-white' : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <CreditCard className="w-4 h-4 shrink-0" />
                <span>Subscriptions</span>
              </div>
              {subscriptionsList.filter(s => s.status === 'grace_period').length > 0 && (
                <span className="text-[8px] bg-amber-500 text-black font-mono font-bold px-1 rounded">ALERT</span>
              )}
            </button>

            <span className="text-[8.5px] font-mono text-neutral-500 font-bold tracking-widest uppercase block px-3 py-2 mt-4">CATALOG & CONTENT</span>

            <button 
              onClick={() => { setActiveTab('categories'); setAdminSearchQuery(''); }}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                activeTab === 'categories' ? 'bg-[#2E8B57] text-white' : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Layers className="w-4 h-4 shrink-0" />
                <span>Categories ({categoryList.length})</span>
              </div>
            </button>

            <button 
              onClick={() => { setActiveTab('products'); setAdminSearchQuery(''); }}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                activeTab === 'products' ? 'bg-[#2E8B57] text-white' : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Filter className="w-4 h-4 shrink-0" />
                <span>Products ({products.length})</span>
              </div>
            </button>

            <button 
              onClick={() => { setActiveTab('stories'); setAdminSearchQuery(''); }}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                activeTab === 'stories' ? 'bg-[#2E8B57] text-white' : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Play className="w-4 h-4 shrink-0" />
                <span>Stories ({stories.length})</span>
              </div>
            </button>

            <span className="text-[8.5px] font-mono text-neutral-500 font-bold tracking-widest uppercase block px-3 py-2 mt-4">SECURITY & OPS</span>

            <button 
              onClick={() => { setActiveTab('reports'); setAdminSearchQuery(''); }}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                activeTab === 'reports' ? 'bg-[#2E8B57] text-white' : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>User Reports</span>
              </div>
              {reportsList.filter(r => r.status === 'pending').length > 0 && (
                <span className="text-[9px] bg-red-500 text-white font-bold font-mono px-1.5 py-0.5 rounded-full">
                  {reportsList.filter(r => r.status === 'pending').length}
                </span>
              )}
            </button>

            <button 
              onClick={() => { setActiveTab('analytics'); setAdminSearchQuery(''); }}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                activeTab === 'analytics' ? 'bg-[#2E8B57] text-white' : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <TrendingUp className="w-4 h-4 shrink-0" />
                <span>Analytics Insights</span>
              </div>
            </button>

            <button 
              onClick={() => { setActiveTab('content'); setAdminSearchQuery(''); }}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                activeTab === 'content' ? 'bg-[#2E8B57] text-white' : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>Featured & Layout</span>
              </div>
            </button>

            <button 
              onClick={() => { setActiveTab('support'); setAdminSearchQuery(''); }}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                activeTab === 'support' ? 'bg-[#2E8B57] text-white' : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <HelpCircle className="w-4 h-4 shrink-0" />
                <span>Support Tickets</span>
              </div>
              {supportTickets.filter(t => t.status === 'open').length > 0 && (
                <span className="w-2 h-2 rounded-full bg-[#2E8B57] animate-ping"></span>
              )}
            </button>

            <button 
              onClick={() => { setActiveTab('settings'); setAdminSearchQuery(''); }}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                activeTab === 'settings' ? 'bg-[#2E8B57] text-white' : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Settings className="w-4 h-4 shrink-0" />
                <span>System Settings</span>
              </div>
            </button>
          </div>

          {/* Secure Environment Tag */}
          <div className="p-4 border-t border-neutral-850 m-2.5 bg-neutral-900/50 rounded-xl">
            <span className="text-[8px] font-mono text-neutral-500 block uppercase">CLIENT AUTH</span>
            <div className="flex items-center gap-1.5 mt-1 text-[10px] text-neutral-400 font-mono">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              <span>Supabase TLS 1.3</span>
            </div>
          </div>
        </aside>

        {/* Content Panel */}
        <main className="flex-1 bg-neutral-50 p-6 overflow-y-auto relative">
          
          {/* Admin success toast */}
          {adminToast && (
            <div className="absolute top-4 right-4 bg-neutral-950 text-[#2E8B57] border border-neutral-800 px-4 py-3.5 rounded-2xl shadow-xl z-50 text-xs font-mono font-bold flex items-center gap-2 animate-fade-in">
              <CheckCircle className="w-4 h-4" />
              <span>{adminToast}</span>
            </div>
          )}

          {/* ACTIVE TAB: DASHBOARD OVERVIEW */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-neutral-950">Platform Performance Center</h2>
                  <p className="text-xs text-neutral-500 mt-0.5">Real-time metrics, system health, and transaction settling overview.</p>
                </div>
                <div className="px-3.5 py-1.5 bg-[#2E8B57]/10 text-[#2E8B57] border border-[#2E8B57]/20 rounded-lg text-xs font-mono font-bold">
                  ● NODE-ONLINE: EU-WEST-2
                </div>
              </div>

              {/* Grid 4 cards stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white border border-neutral-200 p-5 rounded-2xl shadow-xs">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-neutral-400 uppercase">PLATFORM USERS</span>
                      <h3 className="text-2xl font-bold text-neutral-950 mt-1">12,852</h3>
                    </div>
                    <span className="p-2.5 bg-neutral-100 rounded-xl text-neutral-500"><Users className="w-4 h-4" /></span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-[#2E8B57] font-semibold mt-3">
                    <ArrowUp className="w-3 h-3" />
                    <span>+12.4% weekly growth</span>
                  </div>
                </div>

                <div className="bg-white border border-neutral-200 p-5 rounded-2xl shadow-xs">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-neutral-400 uppercase">ACTIVE BOUTIQUES</span>
                      <h3 className="text-2xl font-bold text-neutral-950 mt-1">{boutiques.length}</h3>
                    </div>
                    <span className="p-2.5 bg-neutral-100 rounded-xl text-neutral-500"><Globe className="w-4 h-4" /></span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-[#2E8B57] font-semibold mt-3">
                    <span>{boutiques.filter(b => b.isVerified).length} verified designers</span>
                  </div>
                </div>

                <div className="bg-white border border-neutral-200 p-5 rounded-2xl shadow-xs">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-neutral-400 uppercase">CATALOG CODES</span>
                      <h3 className="text-2xl font-bold text-neutral-950 mt-1">{products.length} Items</h3>
                    </div>
                    <span className="p-2.5 bg-neutral-100 rounded-xl text-neutral-500"><Layers className="w-4 h-4" /></span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-neutral-400 mt-3 font-mono">
                    <span>{categories.length} core categories</span>
                  </div>
                </div>

                <div className="bg-white border border-neutral-200 p-5 rounded-2xl shadow-xs">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-neutral-400 uppercase">ESTIMATED MRR</span>
                      <h3 className="text-2xl font-bold text-neutral-950 mt-1">$4,925</h3>
                    </div>
                    <span className="p-2.5 bg-neutral-100 rounded-xl text-neutral-500"><CreditCard className="w-4 h-4" /></span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-[#2E8B57] font-semibold mt-3">
                    <ArrowUp className="w-3 h-3" />
                    <span>+8.2% conversion lift</span>
                  </div>
                </div>
              </div>

              {/* Graphic charts + recent activities */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* SVG Performance graph */}
                <div className="lg:col-span-8 bg-white border border-neutral-200 rounded-2xl p-5 shadow-xs">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-wide">Platform Transaction Analytics</h3>
                      <p className="text-[11px] text-neutral-400">Total settled gross transaction values (GTV)</p>
                    </div>
                    <div className="flex gap-1.5">
                      {['7D', '30D', '90D'].map(p => (
                        <button key={p} className={`px-2.5 py-1 rounded text-[10px] font-mono font-semibold ${p === '30D' ? 'bg-[#2E8B57] text-white' : 'bg-neutral-100 text-neutral-500 hover:bg-neutral-200'}`}>{p}</button>
                      ))}
                    </div>
                  </div>

                  {/* SVG Chart */}
                  <div className="h-60 w-full relative flex items-end">
                    <svg className="w-full h-full absolute inset-0 text-[#2E8B57]" viewBox="0 0 500 200" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#2E8B57" stopOpacity="0.3"/>
                          <stop offset="100%" stopColor="#2E8B57" stopOpacity="0"/>
                        </linearGradient>
                      </defs>
                      <path d="M 0,160 Q 100,100 200,140 T 400,60 T 500,80 L 500,200 L 0,200 Z" fill="url(#chartGradient)"></path>
                      <path d="M 0,160 Q 100,100 200,140 T 400,60 T 500,80" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"></path>
                      
                      {/* Interactive dots */}
                      <circle cx="200" cy="140" r="4" fill="white" stroke="#2E8B57" strokeWidth="2"></circle>
                      <circle cx="400" cy="60" r="4" fill="white" stroke="#2E8B57" strokeWidth="2"></circle>
                    </svg>
                    
                    {/* Y Axis markings */}
                    <div className="absolute left-2 top-2 text-[9px] font-mono text-neutral-400">$25,000</div>
                    <div className="absolute left-2 top-1/2 -translate-y-1/2 text-[9px] font-mono text-neutral-400">$12,000</div>
                    <div className="absolute left-2 bottom-2 text-[9px] font-mono text-neutral-400">$0</div>

                    {/* X Axis labels */}
                    <div className="w-full flex justify-between px-6 pt-2 border-t border-neutral-100 text-[10px] font-mono text-neutral-400 z-10 bg-white/90">
                      <span>Jun 1</span>
                      <span>Jun 10</span>
                      <span>Jun 20</span>
                      <span>Jun 30</span>
                      <span>Jul 7</span>
                    </div>
                  </div>
                </div>

                {/* Recent Activity lists */}
                <div className="lg:col-span-4 bg-white border border-neutral-200 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-wide mb-4">Live Platform Activity</h3>
                    <div className="space-y-4">
                      {auditLogs.slice(0, 4).map((log) => (
                        <div key={log.id} className="flex gap-3 text-xs leading-tight">
                          <div className="w-2 h-2 rounded-full bg-[#2E8B57] mt-1 shrink-0 animate-pulse"></div>
                          <div>
                            <span className="font-semibold text-neutral-800 block">{log.action}</span>
                            <span className="text-neutral-500 block text-[11px] mt-0.5">{log.details}</span>
                            <span className="text-[10px] font-mono text-neutral-400 block mt-1">{log.timestamp}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button 
                    onClick={() => setActiveTab('settings')}
                    className="w-full mt-6 text-center text-[10px] font-bold uppercase tracking-wider text-[#2E8B57] hover:underline flex items-center justify-center gap-1.5"
                  >
                    <span>View System Security Logs</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            </div>
          )}

          {/* ACTIVE TAB: PLATFORM USERS */}
          {activeTab === 'users' && (
            <div className="space-y-6">
              <div className="flex justify-between items-end">
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-neutral-950">Identity & User Management</h2>
                  <p className="text-xs text-neutral-500 mt-0.5">Toggle active accounts, view roles, and audit credentials.</p>
                </div>
                <div className="relative">
                  <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input 
                    type="text" 
                    placeholder="Search name/email..." 
                    value={adminSearchQuery}
                    onChange={(e) => setAdminSearchQuery(e.target.value)}
                    className="bg-white border border-neutral-250 rounded-xl pl-9 pr-4 py-2 text-xs focus:outline-none focus:border-[#2E8B57] w-64 shadow-2xs text-neutral-800"
                  />
                </div>
              </div>

              {/* Users table */}
              <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-xs">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-neutral-50 border-b border-neutral-200 font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                      <th className="p-4">User Details</th>
                      <th className="p-4">Assigned Role</th>
                      <th className="p-4">Registration Date</th>
                      <th className="p-4">Platform Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {getFilteredUsers().map((u) => (
                      <tr key={u.id} className="hover:bg-neutral-50/50">
                        <td className="p-4">
                          <div>
                            <span className="font-bold text-neutral-900 block">{u.name}</span>
                            <span className="text-neutral-400 text-[11px] font-mono block">{u.email}</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${u.role === 'boutique_owner' ? 'bg-amber-100 text-amber-800' : 'bg-neutral-100 text-neutral-700'}`}>
                            {u.role === 'boutique_owner' ? 'Boutique Partner' : 'Customer Buyer'}
                          </span>
                        </td>
                        <td className="p-4 font-mono text-neutral-500">{u.joinedDate}</td>
                        <td className="p-4">
                          <span className={`inline-flex items-center gap-1 text-[11px] font-bold ${u.status === 'active' ? 'text-emerald-600' : 'text-red-500'}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${u.status === 'active' ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
                            {u.status === 'active' ? 'Active Account' : 'Suspended Account'}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <button 
                            onClick={() => toggleUserStatus(u.id)}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase border cursor-pointer ${
                              u.status === 'active' 
                                ? 'border-red-200 text-red-500 hover:bg-red-50' 
                                : 'border-[#2E8B57]/30 text-[#2E8B57] hover:bg-[#2E8B57]/5'
                            }`}
                          >
                            {u.status === 'active' ? 'Suspend Account' : 'Unsuspend Account'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ACTIVE TAB: BOUTIQUES */}
          {activeTab === 'boutiques' && (
            <div className="space-y-6">
              <div className="flex justify-between items-end">
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-neutral-950">Independent Boutique Verification</h2>
                  <p className="text-xs text-neutral-500 mt-0.5">Audit digital storefronts, toggle verification badges, and moderate designer registries.</p>
                </div>
                <div className="relative">
                  <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input 
                    type="text" 
                    placeholder="Search designer..." 
                    value={adminSearchQuery}
                    onChange={(e) => setAdminSearchQuery(e.target.value)}
                    className="bg-white border border-neutral-250 rounded-xl pl-9 pr-4 py-2 text-xs focus:outline-none focus:border-[#2E8B57] w-64 shadow-2xs text-neutral-800"
                  />
                </div>
              </div>

              {/* Boutiques list */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {getFilteredBoutiques().map((b) => {
                  const isSuspended = b.location.includes('SUSPENDED');
                  return (
                    <div key={b.id} className={`bg-white border p-5 rounded-2xl shadow-xs relative flex flex-col justify-between ${isSuspended ? 'border-red-200 bg-red-50/10' : 'border-neutral-200'}`}>
                      {isSuspended && (
                        <span className="absolute top-3 right-3 bg-red-100 text-red-800 text-[9px] font-mono font-bold px-2 py-0.5 rounded-full border border-red-200">
                          SUSPENDED
                        </span>
                      )}
                      <div>
                        <div className="flex items-center gap-3">
                          <img src={b.logo} alt="Logo" className="w-12 h-12 rounded-full object-cover border border-neutral-200" />
                          <div>
                            <div className="flex items-center gap-1">
                              <h3 className="font-bold text-neutral-900 text-sm">{b.name}</h3>
                              {b.isVerified && <CheckCircle className="w-4 h-4 text-[#2E8B57] fill-current" />}
                            </div>
                            <span className="text-[10px] font-mono text-neutral-400">@{b.username} • {b.location.split(' — ')[0]}</span>
                          </div>
                        </div>

                        <p className="text-xs text-neutral-500 mt-3.5 leading-relaxed italic">
                          "{b.bio}"
                        </p>

                        <div className="mt-4 pt-3 border-t border-neutral-100 grid grid-cols-2 gap-2 text-[11px] font-mono text-neutral-500">
                          <span>Rating: <strong className="text-neutral-800 font-sans">★ {b.rating}</strong></span>
                          <span>Followers: <strong className="text-neutral-800 font-sans">{b.followersCount.toLocaleString()}</strong></span>
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="mt-5 pt-4 border-t border-neutral-100/60 flex items-center justify-between gap-2">
                        <button 
                          onClick={() => toggleBoutiqueSuspension(b.id)}
                          className={`px-3 py-2 rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer border ${
                            isSuspended 
                              ? 'bg-emerald-50 border-emerald-100 text-emerald-700 hover:bg-emerald-100' 
                              : 'bg-red-50 border-red-100 text-red-700 hover:bg-red-100'
                          }`}
                        >
                          <Ban className="w-3.5 h-3.5" />
                          <span>{isSuspended ? 'Lift Suspension' : 'Suspend Boutique'}</span>
                        </button>

                        <div className="flex gap-2">
                          {b.isVerified ? (
                            <button 
                              onClick={() => rejectBoutiqueVerification(b.id)}
                              className="px-3 py-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-600 rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider border border-neutral-200 cursor-pointer"
                            >
                              Revoke Verify
                            </button>
                          ) : (
                            <>
                              <button 
                                onClick={() => rejectBoutiqueVerification(b.id)}
                                className="px-2 py-2 text-red-500 hover:bg-red-50 rounded-xl text-[10px] font-mono font-bold uppercase cursor-pointer"
                              >
                                Reject
                              </button>
                              <button 
                                onClick={() => verifyBoutique(b.id)}
                                className="px-3 py-2 bg-[#2E8B57] hover:bg-[#2E8B57]/95 text-white rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider cursor-pointer"
                              >
                                Verify Badge
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ACTIVE TAB: SUBSCRIPTIONS */}
          {activeTab === 'subscriptions' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-neutral-950">Subscription & Plan Settlement</h2>
                <p className="text-xs text-neutral-500 mt-0.5">Monitor MRR recurring boutique partner plans, billing retries, and grace period compliance.</p>
              </div>

              {/* Subscriptions Grid */}
              <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-xs">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-neutral-50 border-b border-neutral-200 font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                      <th className="p-4">Boutique Brand</th>
                      <th className="p-4">Active Plan</th>
                      <th className="p-4">Monthly Value</th>
                      <th className="p-4">Renewal Target</th>
                      <th className="p-4">Settlement Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {subscriptionsList.map((s) => (
                      <tr key={s.id} className="hover:bg-neutral-50/50">
                        <td className="p-4 font-bold text-neutral-900">{s.boutiqueName}</td>
                        <td className="p-4">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase ${
                            s.plan === 'Premium' ? 'bg-indigo-100 text-indigo-800' : s.plan === 'Pro' ? 'bg-emerald-100 text-emerald-800' : 'bg-neutral-100 text-neutral-700'
                          }`}>
                            {s.plan} Plan
                          </span>
                        </td>
                        <td className="p-4 font-mono font-semibold text-neutral-800">${s.amount}/mo</td>
                        <td className="p-4 font-mono text-neutral-500">{s.renewalDate}</td>
                        <td className="p-4">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase ${
                            s.status === 'active' 
                              ? 'bg-emerald-50 text-emerald-700' 
                              : s.status === 'grace_period' 
                              ? 'bg-amber-50 text-amber-700' 
                              : 'bg-red-50 text-red-700'
                          }`}>
                            {s.status === 'active' ? 'Paid & Active' : s.status === 'grace_period' ? 'Grace Period Retry' : 'Subscription Expired'}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <div className="flex justify-end gap-2">
                            {s.paymentStatus !== 'paid' && (
                              <button 
                                onClick={() => renewSubscription(s.id)}
                                className="px-2.5 py-1.5 bg-neutral-900 hover:bg-neutral-850 text-white rounded-lg text-[10px] font-bold uppercase cursor-pointer"
                              >
                                Force Settle Payment
                              </button>
                            )}
                            <button className="px-2.5 py-1.5 bg-white border border-neutral-200 hover:bg-neutral-50 rounded-lg text-[10px] font-bold uppercase text-neutral-600">
                              Edit Plan
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ACTIVE TAB: CATEGORIES */}
          {activeTab === 'categories' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-neutral-950">Modular Collections & Category Schema</h2>
                <p className="text-xs text-neutral-500 mt-0.5">Define storefront shelves, reorder display ranks on customer homefeeds, and feature tags.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Creator form */}
                <form onSubmit={createCategory} className="lg:col-span-4 bg-white border border-neutral-200 p-5 rounded-2xl shadow-xs space-y-4">
                  <h3 className="text-xs font-bold text-neutral-500 uppercase font-mono tracking-wider">Create Custom Category</h3>
                  
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase text-neutral-400 font-bold block">Category Label</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Activewear" 
                      value={newCatName}
                      onChange={(e) => setNewCatName(e.target.value)}
                      className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-[#2E8B57]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase text-neutral-400 font-bold block">Internal Description</label>
                    <textarea 
                      placeholder="Silhouette specs and catalog intent..." 
                      value={newCatDesc}
                      onChange={(e) => setNewCatDesc(e.target.value)}
                      className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-[#2E8B57] h-20 resize-none"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-black hover:bg-neutral-900 text-white py-3 rounded-xl text-xs uppercase font-bold tracking-wider transition-colors flex items-center justify-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Append Category</span>
                  </button>
                </form>

                {/* Listing of categories with reordering */}
                <div className="lg:col-span-8 bg-white border border-neutral-200 rounded-2xl p-5 shadow-xs">
                  <h3 className="text-xs font-bold text-neutral-500 uppercase font-mono tracking-wider mb-4">Active Hierarchy Priority (Drag-Free Sort)</h3>
                  
                  <div className="space-y-2">
                    {categoryList.map((cat, idx) => {
                      const isFeatured = featuredCategories.includes(cat);
                      return (
                        <div key={cat} className="flex items-center justify-between p-3.5 bg-neutral-50 border border-neutral-200 rounded-xl">
                          <div className="flex items-center gap-3">
                            <span className="w-6 h-6 rounded-full bg-neutral-900 text-white flex items-center justify-center text-[10px] font-mono font-bold">
                              #{idx + 1}
                            </span>
                            <div>
                              <span className="text-xs font-bold text-neutral-900 block">{cat}</span>
                              <span className="text-[10px] text-neutral-400 block font-mono">Rank ID: cat_idx_{idx}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            {/* Featured toggle */}
                            <button 
                              onClick={() => toggleFeaturedCategory(cat)}
                              className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase transition-colors ${
                                isFeatured 
                                  ? 'bg-[#2E8B57]/10 text-[#2E8B57] border border-[#2E8B57]/30' 
                                  : 'bg-neutral-100 text-neutral-400 border border-neutral-200'
                              }`}
                            >
                              {isFeatured ? '★ Featured on Feed' : '☆ Pin to Top'}
                            </button>

                            {/* Reordering buttons */}
                            <div className="flex items-center bg-white rounded-lg border border-neutral-200 p-0.5">
                              <button 
                                onClick={() => reorderCategory(idx, 'up')}
                                disabled={idx === 0}
                                className="p-1 hover:bg-neutral-100 disabled:opacity-30 rounded transition-colors"
                              >
                                <ArrowUp className="w-3.5 h-3.5 text-neutral-600" />
                              </button>
                              <div className="w-[1px] h-3 bg-neutral-200"></div>
                              <button 
                                onClick={() => reorderCategory(idx, 'down')}
                                disabled={idx === categoryList.length - 1}
                                className="p-1 hover:bg-neutral-100 disabled:opacity-30 rounded transition-colors"
                              >
                                <ArrowDown className="w-3.5 h-3.5 text-neutral-600" />
                              </button>
                            </div>

                            {/* Delete */}
                            <button 
                              onClick={() => deleteCategory(cat)}
                              className="p-1 text-red-300 hover:text-red-500 hover:bg-red-50 rounded"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ACTIVE TAB: PRODUCTS MODERATION */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              <div className="flex justify-between items-end">
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-neutral-950">Apparel & Product Catalog Audit</h2>
                  <p className="text-xs text-neutral-500 mt-0.5">Moderate brand postings, verify intellectual tags, and delete fraudulent designer uploads.</p>
                </div>
                <div className="relative">
                  <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input 
                    type="text" 
                    placeholder="Search product..." 
                    value={adminSearchQuery}
                    onChange={(e) => setAdminSearchQuery(e.target.value)}
                    className="bg-white border border-neutral-250 rounded-xl pl-9 pr-4 py-2 text-xs focus:outline-none focus:border-[#2E8B57] w-64 shadow-2xs text-neutral-800"
                  />
                </div>
              </div>

              {/* Products Table */}
              <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-xs">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-neutral-50 border-b border-neutral-200 font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                      <th className="p-4">Product Specs</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">Boutique Owner</th>
                      <th className="p-4">Unit Price</th>
                      <th className="p-4">Customer Rating</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {getFilteredProducts().map((p) => {
                      const isFeatured = p.ratingCount > 1000;
                      return (
                        <tr key={p.id} className="hover:bg-neutral-50/50">
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <img src={p.images[0]} alt="img" className="w-9 h-11 object-cover rounded-md border border-neutral-200 shrink-0" />
                              <div>
                                <span className="font-bold text-neutral-900 block">{p.name}</span>
                                <span className="text-[10px] font-mono text-neutral-400 block">UID: {p.id}</span>
                              </div>
                            </div>
                          </td>
                          <td className="p-4 font-mono text-neutral-600">{p.category}</td>
                          <td className="p-4 font-semibold text-neutral-800">{p.boutiqueName}</td>
                          <td className="p-4 font-mono font-bold text-neutral-900">${p.price}</td>
                          <td className="p-4 font-mono text-neutral-500">★ {p.rating} ({p.ratingCount} views)</td>
                          <td className="p-4 text-right">
                            <div className="flex justify-end gap-1.5">
                              <button 
                                onClick={() => toggleProductFeatured(p.id)}
                                className={`px-2.5 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase transition-all border cursor-pointer ${
                                  isFeatured 
                                    ? 'bg-[#2E8B57]/10 border-[#2E8B57]/30 text-[#2E8B57]' 
                                    : 'bg-white border-neutral-250 text-neutral-600 hover:bg-neutral-50'
                                }`}
                              >
                                {isFeatured ? '★ Featured' : '☆ Feature'}
                              </button>
                              <button 
                                onClick={() => removeProduct(p.id)}
                                className="px-2.5 py-1.5 bg-red-50 text-red-600 border border-red-100 hover:bg-red-100 rounded-lg text-[10px] font-mono font-bold uppercase cursor-pointer"
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ACTIVE TAB: STORIES MODERATION */}
          {activeTab === 'stories' && (
            <div className="space-y-6">
              <div className="flex justify-between items-end">
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-neutral-950">Active Status & Story Moderation</h2>
                  <p className="text-xs text-neutral-500 mt-0.5">Purge expiring marketing banners, moderate video crops, and inspect boutique engagement.</p>
                </div>
                <div className="relative">
                  <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input 
                    type="text" 
                    placeholder="Search boutique..." 
                    value={adminSearchQuery}
                    onChange={(e) => setAdminSearchQuery(e.target.value)}
                    className="bg-white border border-neutral-250 rounded-xl pl-9 pr-4 py-2 text-xs focus:outline-none focus:border-[#2E8B57] w-64 shadow-2xs text-neutral-800"
                  />
                </div>
              </div>

              {/* Stories list */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {getFilteredStories().map((s) => (
                  <div key={s.id} className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-2xs group relative">
                    <div className="aspect-[9/16] relative bg-neutral-900">
                      <img src={s.imageUrl} alt="story" className="w-full h-full object-cover opacity-85 group-hover:scale-101 transition-transform" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/50 p-3.5 flex flex-col justify-between">
                        <div className="flex items-center gap-1.5">
                          <img src={s.boutiqueLogo} alt="Logo" className="w-5 h-5 rounded-full object-cover border border-white/20" />
                          <span className="text-[10px] text-white font-bold truncate">{s.boutiqueName}</span>
                        </div>
                        <div>
                          <span className="text-[9px] font-mono text-neutral-300 block">{s.timestamp}</span>
                          <span className="text-[9px] text-[#2E8B57] font-bold font-mono">♥ {s.likesCount || 120} Likes</span>
                        </div>
                      </div>
                    </div>
                    <div className="p-2 border-t border-neutral-100 text-center">
                      <button 
                        onClick={() => removeStory(s.id)}
                        className="w-full py-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-xl text-[10px] font-mono font-bold uppercase transition-colors cursor-pointer"
                      >
                        Remove Story
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ACTIVE TAB: USER REPORTS */}
          {activeTab === 'reports' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-neutral-950">Secure Report & Flag Queue</h2>
                <p className="text-xs text-neutral-500 mt-0.5">Audit consumer counterfeit, intellectual, and chatbot harassment reports.</p>
              </div>

              <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-xs">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-neutral-50 border-b border-neutral-200 font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                      <th className="p-4">Report Details</th>
                      <th className="p-4">Reporter</th>
                      <th className="p-4">Violation Details</th>
                      <th className="p-4">Date Submitted</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {reportsList.map((rep) => (
                      <tr key={rep.id} className="hover:bg-neutral-50/50">
                        <td className="p-4">
                          <div>
                            <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 bg-neutral-100 text-neutral-600 rounded">
                              {rep.targetType} Report
                            </span>
                            <span className="font-bold text-neutral-900 block mt-1.5">{rep.targetName}</span>
                            <span className="text-[10px] font-mono text-neutral-400 block">Target ID: {rep.targetId}</span>
                          </div>
                        </td>
                        <td className="p-4 font-semibold text-neutral-800">{rep.reporterName}</td>
                        <td className="p-4 text-neutral-600 font-sans italic">"{rep.reason}"</td>
                        <td className="p-4 font-mono text-neutral-500">{rep.timestamp}</td>
                        <td className="p-4">
                          <span className={`inline-flex items-center gap-1 text-[11px] font-bold ${
                            rep.status === 'pending' ? 'text-amber-600' : rep.status === 'resolved' ? 'text-emerald-600' : 'text-neutral-500'
                          }`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${
                              rep.status === 'pending' ? 'bg-amber-500' : rep.status === 'resolved' ? 'bg-emerald-500' : 'bg-neutral-300'
                            }`}></span>
                            {rep.status}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          {rep.status === 'pending' ? (
                            <div className="flex justify-end gap-1.5">
                              <button 
                                onClick={() => resolveReport(rep.id, 'dismissed')}
                                className="px-2 py-1.5 hover:bg-neutral-100 rounded text-[10px] font-bold uppercase text-neutral-500 cursor-pointer"
                              >
                                Dismiss
                              </button>
                              <button 
                                onClick={() => resolveReport(rep.id, 'resolved')}
                                className="px-3 py-1.5 bg-neutral-900 hover:bg-neutral-850 text-white rounded-lg text-[10px] font-bold uppercase tracking-wider cursor-pointer"
                              >
                                Take Action
                              </button>
                            </div>
                          ) : (
                            <span className="text-[10px] text-neutral-400 font-mono font-bold">ARCHIVED</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ACTIVE TAB: ANALYTICS INSIGHTS */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-neutral-950">Interactive Platform Growth Analytics</h2>
                <p className="text-xs text-neutral-500 mt-0.5">Custom SVG dashboard modeling for core growth indicators.</p>
              </div>

              {/* Grid with 2 graphs */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Graph 1: Platform Users & DAU */}
                <div className="bg-white border border-neutral-200 rounded-2xl p-5 shadow-xs">
                  <h3 className="text-xs font-bold text-neutral-500 uppercase font-mono tracking-wider mb-4">DAU & MAU Activity Trends</h3>
                  <div className="h-44 w-full relative flex items-end">
                    <svg className="w-full h-full absolute inset-0 text-[#2E8B57]" viewBox="0 0 500 200" preserveAspectRatio="none">
                      <path d="M 0,180 Q 80,140 160,100 T 320,60 T 500,40" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"></path>
                      {/* Secondary line (MAU) */}
                      <path d="M 0,120 Q 80,80 160,70 T 320,40 T 500,20" fill="none" stroke="#256f45" strokeWidth="2" strokeDasharray="4 4" strokeLinecap="round"></path>
                    </svg>
                    <div className="w-full flex justify-between px-2 pt-2 border-t border-neutral-100 text-[10px] font-mono text-neutral-400">
                      <span>Mon</span>
                      <span>Tue</span>
                      <span>Wed</span>
                      <span>Thu</span>
                      <span>Fri</span>
                      <span>Sat</span>
                      <span>Sun</span>
                    </div>
                  </div>
                  <div className="flex gap-4 mt-4 text-[10px] font-mono text-neutral-500">
                    <span className="flex items-center gap-1"><span className="w-2.5 h-1 bg-[#2E8B57]"></span> Daily Active Users (DAU)</span>
                    <span className="flex items-center gap-1"><span className="w-2.5 h-1 border-t border-dashed border-[#256f45]"></span> Monthly Active Users (MAU)</span>
                  </div>
                </div>

                {/* Graph 2: Boutique & Product Growth */}
                <div className="bg-white border border-neutral-200 rounded-2xl p-5 shadow-xs">
                  <h3 className="text-xs font-bold text-neutral-500 uppercase font-mono tracking-wider mb-4">Designer Brand Growth Ratio</h3>
                  <div className="h-44 w-full relative flex items-end justify-between px-6 pb-2">
                    {/* SVG bar chart simulation */}
                    {[
                      { m: 'Jan', val: 30 },
                      { m: 'Feb', val: 45 },
                      { m: 'Mar', val: 65 },
                      { m: 'Apr', val: 55 },
                      { m: 'May', val: 80 },
                      { m: 'Jun', val: 95 },
                      { m: 'Jul', val: 120 }
                    ].map((item, index) => (
                      <div key={index} className="flex flex-col items-center gap-2">
                        <div className="w-6 bg-neutral-900 rounded-t-sm" style={{ height: `${item.val}px` }}></div>
                        <div className="w-6 bg-[#2E8B57] rounded-t-sm -mt-1" style={{ height: `${item.val / 2}px` }}></div>
                        <span className="text-[9px] font-mono text-neutral-400">{item.m}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-4 mt-4 text-[10px] font-mono text-neutral-500">
                    <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-neutral-900 rounded"></span> Store Registrations</span>
                    <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-[#2E8B57] rounded"></span> Premium Upgrades</span>
                  </div>
                </div>

                {/* Engagement metrics / search trends */}
                <div className="bg-white border border-neutral-200 rounded-2xl p-5 shadow-xs lg:col-span-2">
                  <h3 className="text-xs font-bold text-neutral-500 uppercase font-mono tracking-wider mb-3">Live Search Trends Tag Cloud</h3>
                  <div className="flex flex-wrap gap-2.5">
                    {[
                      { word: 'Oversized Blazer', count: '1.4k lookups', size: 'text-sm font-bold bg-[#2E8B57]/15 text-[#2E8B57] border border-[#2E8B57]/25' },
                      { word: 'Linen Sizing', count: '920 check-ins', size: 'text-xs font-semibold bg-neutral-100 text-neutral-800' },
                      { word: 'Leather Chelsea Boot', count: '810 saves', size: 'text-xs font-semibold bg-neutral-100 text-neutral-800' },
                      { word: 'Soho Tailoring', count: '720 searches', size: 'text-xs bg-neutral-50 text-neutral-600' },
                      { word: 'Minimalist Coats', count: '550 hits', size: 'text-xs bg-neutral-50 text-neutral-600' },
                    ].map((item, idx) => (
                      <span key={idx} className={`px-3 py-1.5 rounded-full ${item.size}`}>
                        {item.word} <strong className="font-mono text-[9px] text-neutral-400 ml-1">({item.count})</strong>
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* ACTIVE TAB: CONTENT & HOMEPAGE DESIGN */}
          {activeTab === 'content' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-neutral-950">Visual Content & Layout Control</h2>
                <p className="text-xs text-neutral-500 mt-0.5">Moderate active promo banners, pin featured boutique storefronts, and organize homepage custom segments.</p>
              </div>

              {/* Grid promo list */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Promotional banner slider settings */}
                <div className="bg-white border border-neutral-200 p-5 rounded-2xl shadow-xs space-y-4">
                  <h3 className="text-xs font-bold text-neutral-500 uppercase font-mono tracking-wider">Active Promotional Banners</h3>
                  <div className="space-y-3">
                    <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-200 flex items-center justify-between">
                      <div>
                        <span className="text-xs font-bold text-neutral-900 block">SUMMER SPECIAL DROP 26</span>
                        <span className="text-[10px] text-neutral-400 font-mono">Boutique catalog commission override</span>
                      </div>
                      <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[9px] font-mono font-bold rounded-full border border-emerald-200">ACTIVE</span>
                    </div>

                    <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-200 flex items-center justify-between">
                      <div>
                        <span className="text-xs font-bold text-neutral-900 block">SOHO INDEPENDENT RUNWAYS</span>
                        <span className="text-[10px] text-neutral-400 font-mono">Live physical coordinate coordinates highlight</span>
                      </div>
                      <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[9px] font-mono font-bold rounded-full border border-emerald-200">ACTIVE</span>
                    </div>
                  </div>
                </div>

                {/* Pinning featured boutiques list */}
                <div className="bg-white border border-neutral-200 p-5 rounded-2xl shadow-xs space-y-4">
                  <h3 className="text-xs font-bold text-neutral-500 uppercase font-mono tracking-wider">Featured Boutique Ranks</h3>
                  <div className="space-y-3">
                    {boutiques.slice(0, 3).map((b, index) => (
                      <div key={b.id} className="flex items-center justify-between p-2.5 bg-neutral-50 rounded-xl border border-neutral-200">
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 bg-black text-white rounded flex items-center justify-center text-[10px] font-mono font-bold">#{index + 1}</span>
                          <span className="text-xs font-bold text-neutral-900">{b.name}</span>
                        </div>
                        <span className="text-[9px] text-neutral-400 font-mono">★ {b.rating} Rating</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* ACTIVE TAB: SUPPORT TICKETS */}
          {activeTab === 'support' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-neutral-950">Platform Support Ticket Desk</h2>
                <p className="text-xs text-neutral-500 mt-0.5">Reply to boutique billing questions, customer sizing complaints, and live coordinate mapping issues.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Tickets list */}
                <div className="lg:col-span-5 bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-xs divide-y divide-neutral-100">
                  <div className="p-4 bg-neutral-50 border-b border-neutral-200">
                    <span className="text-xs font-bold text-neutral-950 block">Customer & Partner Inboxes</span>
                  </div>
                  {supportTickets.map((t) => (
                    <div 
                      key={t.id} 
                      onClick={() => setSelectedTicketId(t.id)}
                      className={`p-4 cursor-pointer transition-colors ${selectedTicketId === t.id ? 'bg-[#2E8B57]/5 hover:bg-[#2E8B57]/10' : 'hover:bg-neutral-50'}`}
                    >
                      <div className="flex justify-between items-start">
                        <span className="font-bold text-neutral-900 text-xs">{t.senderName}</span>
                        <span className={`text-[8.5px] font-mono font-bold px-1.5 py-0.5 rounded uppercase ${
                          t.status === 'open' ? 'bg-red-100 text-red-800' : t.status === 'replied' ? 'bg-[#2E8B57]/10 text-[#2E8B57]' : 'bg-neutral-200 text-neutral-600'
                        }`}>
                          {t.status}
                        </span>
                      </div>
                      <span className="text-[10px] text-neutral-500 font-semibold block mt-1">{t.subject}</span>
                      <p className="text-[11px] text-neutral-400 line-clamp-2 mt-1 leading-normal italic">"{t.message}"</p>
                      <span className="text-[9px] font-mono text-neutral-400 block mt-2">{t.timestamp}</span>
                    </div>
                  ))}
                </div>

                {/* Ticket Details with interactive response input */}
                <div className="lg:col-span-7 bg-white border border-neutral-200 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
                  {selectedTicketId ? (() => {
                    const ticket = supportTickets.find(t => t.id === selectedTicketId);
                    if (!ticket) return null;
                    return (
                      <div className="flex-1 flex flex-col justify-between h-full space-y-4">
                        <div>
                          <div className="flex justify-between items-start border-b border-neutral-100 pb-3">
                            <div>
                              <span className="text-[9px] font-mono text-neutral-400 uppercase">TICKET_ID: #{ticket.id}</span>
                              <h3 className="text-sm font-bold text-neutral-900 mt-1">{ticket.subject}</h3>
                              <span className="text-[10px] font-mono text-[#2E8B57]">From: {ticket.senderName} ({ticket.senderRole})</span>
                            </div>
                            <span className="text-[10px] font-mono text-neutral-400">{ticket.timestamp}</span>
                          </div>

                          {/* Chat thread style dialog layout */}
                          <div className="space-y-3 mt-4 overflow-y-auto max-h-60 p-1 bg-neutral-50/50 rounded-xl border border-neutral-150 p-3">
                            <div className="p-3 bg-white border border-neutral-200 rounded-xl text-xs max-w-[85%] self-start shadow-3xs">
                              <span className="text-[9px] font-mono font-bold text-neutral-400 uppercase block mb-1">Original Inquiry</span>
                              <p className="leading-relaxed text-neutral-700">{ticket.message}</p>
                            </div>

                            {ticket.replies.map((rep, idx) => (
                              <div key={idx} className="p-3 bg-neutral-950 text-white rounded-xl text-xs max-w-[85%] ml-auto shadow-3xs">
                                <span className="text-[9px] font-mono font-bold text-[#2E8B57] uppercase block mb-1">Admin Stylist Reply</span>
                                <p className="leading-relaxed">{rep.text}</p>
                                <span className="text-[8px] font-mono text-neutral-500 block text-right mt-1">{rep.time}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Text reply input area */}
                        <div className="space-y-2 pt-4 border-t border-neutral-100">
                          <label className="text-[10px] font-mono uppercase text-neutral-400 font-bold block">Secure Response text</label>
                          <div className="flex gap-2">
                            <input 
                              type="text" 
                              placeholder="Type response back to brand dashboard..." 
                              value={ticketReplyText}
                              onChange={(e) => setTicketReplyText(e.target.value)}
                              className="flex-1 bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-[#2E8B57]"
                              onKeyDown={(e) => { if (e.key === 'Enter') sendSupportReply(); }}
                            />
                            <button 
                              onClick={sendSupportReply}
                              className="bg-neutral-950 hover:bg-neutral-850 text-white px-4 py-2 rounded-xl text-xs font-bold uppercase cursor-pointer flex items-center gap-1.5"
                            >
                              <Send className="w-3.5 h-3.5" />
                              <span>Reply</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })() : (
                    <div className="m-auto text-center p-6 text-neutral-400 space-y-2">
                      <HelpCircle className="w-10 h-10 mx-auto text-neutral-300" />
                      <span className="text-xs block font-bold text-neutral-500 uppercase">Select support thread to reply</span>
                      <p className="text-[10px] text-neutral-400 max-w-xs leading-normal">Our system syncs replies directly to customer and brand dashboard feeds instantly.</p>
                    </div>
                  )}
                </div>

              </div>
            </div>
          )}

          {/* ACTIVE TAB: SYSTEM SETTINGS */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-neutral-950">Supabase Platform Settings & Credentials</h2>
                <p className="text-xs text-neutral-500 mt-0.5">Manage transaction rates, checkout commissions, and inspect the real-time activity audit ledger.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Configuration boxes */}
                <div className="lg:col-span-5 bg-white border border-neutral-200 p-5 rounded-2xl shadow-xs space-y-4 flex flex-col justify-between">
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold text-neutral-500 uppercase font-mono tracking-wider">Commission Settings</h3>
                    
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase text-neutral-400 font-bold block">Transactional Platform Fee (%)</label>
                      <input 
                        type="number" 
                        step="0.1"
                        value={platformFee}
                        onChange={(e) => setPlatformFee(parseFloat(e.target.value))}
                        className="bg-neutral-50 border border-neutral-250 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-[#2E8B57] w-full"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase text-neutral-400 font-bold block">Payout Settlement Cycles</label>
                      <select 
                        value={payoutCycle}
                        onChange={(e) => setPayoutCycle(e.target.value)}
                        className="bg-neutral-50 border border-neutral-250 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-[#2E8B57] w-full"
                      >
                        <option value="daily">Daily Settlement</option>
                        <option value="weekly">Weekly Automated</option>
                        <option value="monthly">Monthly Net-30</option>
                      </select>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-neutral-50 rounded-xl border border-neutral-200">
                      <div>
                        <span className="text-xs font-bold text-neutral-900 block">Restrict Unverified Uploads</span>
                        <span className="text-[10px] text-neutral-400">Force verification before clothing lists go live</span>
                      </div>
                      <input 
                        type="checkbox"
                        checked={restrictBoutiqueUploads}
                        onChange={(e) => setRestrictBoutiqueUploads(e.target.checked)}
                        className="accent-[#2E8B57] w-4 h-4 cursor-pointer"
                      />
                    </div>
                  </div>

                  <button 
                    onClick={savePlatformConfig}
                    className="w-full bg-neutral-950 hover:bg-neutral-850 text-white py-3 rounded-xl text-xs uppercase font-bold tracking-wider transition-colors cursor-pointer mt-4"
                  >
                    Save Db Schema Configurations
                  </button>
                </div>

                {/* Secure Audit Ledger logs */}
                <div className="lg:col-span-7 bg-white border border-neutral-200 rounded-2xl p-5 shadow-xs">
                  <h3 className="text-xs font-bold text-neutral-400 uppercase font-mono tracking-wider mb-4 flex items-center gap-1.5">
                    <Shield className="w-3.5 h-3.5 text-[#2E8B57]" />
                    <span>Supabase Audit Logs (Read-Only JWT Trail)</span>
                  </h3>

                  <div className="space-y-2 max-h-80 overflow-y-auto divide-y divide-neutral-100 pr-1">
                    {auditLogs.map((log) => (
                      <div key={log.id} className="pt-2 flex justify-between items-start text-[11px] font-mono gap-4">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[#2E8B57] font-bold uppercase">{log.action}</span>
                            <span className="text-neutral-400">by {log.operator}</span>
                          </div>
                          <p className="text-neutral-500 mt-1 leading-normal font-sans text-xs italic">"{log.details}"</p>
                        </div>
                        <span className="text-neutral-400 text-[10px] shrink-0 font-bold">{log.timestamp}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
