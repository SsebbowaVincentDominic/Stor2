/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, ChevronLeft, ChevronRight, Star, Send, Bell, Heart, 
  MessageSquare, MapPin, User, Grid, Search, Share2, CheckCircle, 
  Plus, X, ArrowRight, Clock, Settings, Layers, Filter, Check, 
  Compass, Shield, AlertCircle, RefreshCw, Eye, Navigation, MessageCircle,
  BarChart3, CreditCard, Globe, Trash2, Camera, HelpCircle
} from 'lucide-react';
import { Boutique, Product, Story, Chat, Notification, Message } from '../types';
import { 
  BOUTIQUES as BOUTIQUES_STATIC, 
  PRODUCTS as PRODUCTS_STATIC, 
  STORIES as STORIES_STATIC, 
  INITIAL_CHATS, 
  INITIAL_NOTIFICATIONS, 
  CATEGORIES as CATEGORIES_STATIC, 
  INTERESTS 
} from '../data/fashionData';

interface MobileEmulatorProps {
  inspectMode: boolean;
  onInspectElement: (spec: {
    id: string;
    name: string;
    autoLayout: string;
    tokens: string[];
    css: string;
  }) => void;
  boutiques?: Boutique[];
  setBoutiques?: React.Dispatch<React.SetStateAction<Boutique[]>>;
  products?: Product[];
  setProducts?: React.Dispatch<React.SetStateAction<Product[]>>;
  stories?: Story[];
  setStories?: React.Dispatch<React.SetStateAction<Story[]>>;
  categories?: string[];
  setCategories?: React.Dispatch<React.SetStateAction<string[]>>;
}

type Screen = 
  | 'splash' 
  | 'role_selection' 
  | 'login' 
  | 'signup' 
  | 'verification_pending' 
  | 'onboarding_interests' 
  | 'onboarding_location' 
  | 'home' 
  | 'discover' 
  | 'boutique_profile' 
  | 'product_details' 
  | 'chat' 
  | 'wishlist' 
  | 'notifications' 
  | 'profile' 
  | 'settings';

// Shared Framer Motion Constants for Micro-interactions and Layout Fluidity
const screenTransition = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.22, ease: [0.16, 1, 0.3, 1] }
};

const pressFeedback = {
  whileTap: { scale: 0.96 },
  transition: { type: "spring", stiffness: 400, damping: 15 }
};

const cardFeedback = {
  whileHover: { y: -3, transition: { duration: 0.18, ease: "easeOut" } },
  whileTap: { scale: 0.98 }
};

const popScale = {
  whileTap: { scale: 1.25 },
  whileHover: { scale: 1.05 }
};

export default function MobileEmulator({ 
  inspectMode, 
  onInspectElement,
  boutiques: propBoutiques,
  setBoutiques: propSetBoutiques,
  products: propProducts,
  setProducts: propSetProducts,
  stories: propStories,
  setStories: propSetStories,
  categories: propCategories,
  setCategories: propSetCategories
}: MobileEmulatorProps) {
  const BOUTIQUES = propBoutiques || BOUTIQUES_STATIC;
  const PRODUCTS = propProducts || PRODUCTS_STATIC;
  const STORIES = propStories || STORIES_STATIC;
  const CATEGORIES = propCategories || CATEGORIES_STATIC;

  // Mobile app navigation state stack
  const [screen, setScreen] = useState<Screen>('splash');
  const [screenStack, setScreenStack] = useState<Screen[]>([]);
  
  // App states
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [userRole, setUserRole] = useState<'customer' | 'boutique' | null>(null);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [locationApproved, setLocationApproved] = useState<boolean | null>(null);
  const [wishlist, setWishlist] = useState<string[]>(['p1']); // default pre-liked item
  const [followedBoutiques, setFollowedBoutiques] = useState<string[]>(['b1']); // default followed

  // Settings sub-routing state
  const [settingsSubScreen, setSettingsSubScreen] = useState<string | null>(null);
  const [boutiqueDashboardTab, setBoutiqueDashboardTab] = useState<'analytics' | 'profile' | 'content' | 'business' | 'settings'>('analytics');

  // Sandbox-compliant Toast notifications
  const [successToast, setSuccessToast] = useState<string | null>(null);
  useEffect(() => {
    if (successToast) {
      const timer = setTimeout(() => setSuccessToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [successToast]);

  // Buyer Profile Fields
  const [buyerName, setBuyerName] = useState<string>('Aria Sterling');
  const [buyerUsername, setBuyerUsername] = useState<string>('ariasterling');
  const [buyerEmail, setBuyerEmail] = useState<string>('shopper@fashionhub.com');
  const [buyerPhone, setBuyerPhone] = useState<string>('+1 (555) 234-5678');
  const [buyerPassword, setBuyerPassword] = useState<string>('••••••••••••');
  const [buyerBio, setBuyerBio] = useState<string>('Minimalist wardrobe enthusiast based in New York. Adore oversized layers.');
  const [buyerAvatar, setBuyerAvatar] = useState<string>('https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150');

  // Interactive Privacy settings
  const [privacyPublic, setPrivacyPublic] = useState<boolean>(true);
  const [privacyCollections, setPrivacyCollections] = useState<boolean>(true);
  const [privacyLocation, setPrivacyLocation] = useState<boolean>(true);

  // Interactive Notifications settings
  const [notifyNewStock, setNotifyNewStock] = useState<boolean>(true);
  const [notifyMessages, setNotifyMessages] = useState<boolean>(true);
  const [notifyStories, setNotifyStories] = useState<boolean>(true);

  // Addresses State
  const [savedAddresses, setSavedAddresses] = useState<string[]>([
    '142 Mercer St, SoHo, New York, NY 10012',
    '848 Broadway, Flatiron District, New York, NY 10003'
  ]);
  const [newAddressInput, setNewAddressInput] = useState<string>('');

  // Story Likes List
  const [likedStories, setLikedStories] = useState<string[]>([]);

  // Language State
  const [activeLanguage, setActiveLanguage] = useState<string>('English');

  // Boutique category selection state (required for signup & updates)
  const [boutiquePrimaryCategory, setBoutiquePrimaryCategory] = useState<string>("Women's Fashion");

  // Boutique adding a custom product simulation
  const [simulatedProducts, setSimulatedProducts] = useState<Product[]>([]);
  const [newProdName, setNewProdName] = useState<string>('');
  const [newProdPrice, setNewProdPrice] = useState<string>('');
  const [newProdCategory, setNewProdCategory] = useState<string>("Women's Fashion");
  const [newProdDesc, setNewProdDesc] = useState<string>('');

  // Boutique Story uploads simulation
  const [simulatedStories, setSimulatedStories] = useState<Story[]>([]);
  const [newStoryImage, setNewStoryImage] = useState<string>('');

  // Custom registered boutique details
  const [registeredBoutiqueName, setRegisteredBoutiqueName] = useState<string>('');
  const [registeredEmail, setRegisteredEmail] = useState<string>('');
  const [registeredAddress, setRegisteredAddress] = useState<string>('');
  
  // Theme state
  const [activeTheme, setActiveTheme] = useState<string>('sand'); // 'sand', 'midnight', 'pearl', 'forest', 'royal', 'burgundy', 'light', 'dark'
  
  // Boutique Verification States
  const [verificationStatus, setVerificationStatus] = useState<'none' | 'pending' | 'verified'>('none');
  
  // Boutique Subscription States
  const [subscriptionStatus, setSubscriptionStatus] = useState<'active' | 'grace_period' | 'expired_blocked'>('active');
  const [daysRemaining, setDaysRemaining] = useState<number>(14);
  const [paymentMethod, setPaymentMethod] = useState<'MTN Mobile Money' | 'Airtel Money' | 'Bank'>('MTN Mobile Money');
  
  // Blocking & overlay controls
  const [showSubscriptionModal, setShowSubscriptionModal] = useState<boolean>(false);
  const [lastActionBlocked, setLastActionBlocked] = useState<string>('');

  // Active detail selection states
  const [selectedBoutiqueId, setSelectedBoutiqueId] = useState<string>('b1');
  const [selectedProductId, setSelectedProductId] = useState<string>('p1');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Dynamic collections
  const [chats, setChats] = useState<Chat[]>(INITIAL_CHATS);
  const [activeChatBoutiqueId, setActiveChatBoutiqueId] = useState<string | null>(null);
  const [messagesInput, setMessagesInput] = useState<string>('');
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
  
  // Product state helper inside Product Screen
  const [productSize, setProductSize] = useState<string>('S');
  const [productColor, setProductColor] = useState<string>('');
  
  // Stories viewing state
  const [activeStoryIndex, setActiveStoryIndex] = useState<number | null>(null);
  const [storyProgress, setStoryProgress] = useState<number>(0);
  const [storyReplyText, setStoryReplyText] = useState<string>('');

  // Interactive Map helper
  const [mapActivePin, setMapActivePin] = useState<string | null>(null);

  // Synchronize initial verification/subscription state with Admin Console on mount & updates
  useEffect(() => {
    const event = new CustomEvent('boutique-local-state-sync', {
      detail: {
        verificationStatus,
        subscriptionStatus,
        daysRemaining
      }
    });
    window.dispatchEvent(event);
  }, [verificationStatus, subscriptionStatus, daysRemaining]);

  // Listen to Admin Actions from DesignSystemPanel
  useEffect(() => {
    const handleAdminVerify = (e: CustomEvent) => {
      if (e.detail && typeof e.detail.status === 'string') {
        setVerificationStatus(e.detail.status as any);
      }
    };
    const handleAdminSubscription = (e: CustomEvent) => {
      if (e.detail) {
        if (typeof e.detail.status === 'string') {
          setSubscriptionStatus(e.detail.status as any);
        }
        if (typeof e.detail.days === 'number') {
          setDaysRemaining(e.detail.days);
        }
      }
    };

    window.addEventListener('admin-approve-verification' as any, handleAdminVerify);
    window.addEventListener('admin-update-subscription' as any, handleAdminSubscription);

    return () => {
      window.removeEventListener('admin-approve-verification' as any, handleAdminVerify);
      window.removeEventListener('admin-update-subscription' as any, handleAdminSubscription);
    };
  }, []);

  const getThemeClasses = () => {
    switch (activeTheme) {
      case 'midnight':
        return {
          bg: 'bg-[#0B0B0C] text-neutral-100',
          card: 'bg-[#151518] border-neutral-800 text-neutral-100',
          text: 'text-neutral-100',
          textMuted: 'text-neutral-400',
          accent: '#E5C583', // luxury pale gold
          accentBg: 'bg-[#E5C583]',
          accentText: 'text-[#E5C583]',
          border: 'border-neutral-800',
          badge: 'bg-[#E5C583]/15 text-[#E5C583] border-[#E5C583]/20',
          pill: 'bg-[#E5C583] text-black hover:bg-[#E5C583]/90',
          bottomNav: 'bg-[#0F0F10] border-neutral-800'
        };
      case 'pearl':
        return {
          bg: 'bg-[#F9F9FB] text-neutral-900',
          card: 'bg-white border-neutral-200 text-neutral-900 shadow-xs',
          text: 'text-neutral-900',
          textMuted: 'text-neutral-500',
          accent: '#111111', // rich black
          accentBg: 'bg-[#111111]',
          accentText: 'text-[#111111]',
          border: 'border-neutral-200',
          badge: 'bg-neutral-100 text-neutral-800 border border-neutral-200',
          pill: 'bg-black text-white hover:bg-neutral-900',
          bottomNav: 'bg-white border-neutral-200'
        };
      case 'forest':
        return {
          bg: 'bg-[#F4F6F4] text-neutral-900',
          card: 'bg-white border-[#D0DDD0]/60 text-neutral-900 shadow-xs',
          text: 'text-neutral-900',
          textMuted: 'text-[#4F5D4F]',
          accent: '#2D5A27', // forest green
          accentBg: 'bg-[#2D5A27]',
          accentText: 'text-[#2D5A27]',
          border: 'border-[#D0DDD0]',
          badge: 'bg-[#2D5A27]/10 text-[#2D5A27] border-[#2D5A27]/20',
          pill: 'bg-[#2D5A27] text-white hover:bg-[#2D5A27]/90',
          bottomNav: 'bg-[#EFF3EF] border-[#D0DDD0]'
        };
      case 'royal':
        return {
          bg: 'bg-[#F0F4F8] text-neutral-900',
          card: 'bg-white border-[#D0E1F9]/60 text-neutral-900 shadow-xs',
          text: 'text-neutral-900',
          textMuted: 'text-[#4A5D78]',
          accent: '#1E3A8A', // royal blue
          accentBg: 'bg-[#1E3A8A]',
          accentText: 'text-[#1E3A8A]',
          border: 'border-[#D0E1F9]',
          badge: 'bg-[#1E3A8A]/15 text-[#1E3A8A] border-[#1E3A8A]/20',
          pill: 'bg-[#1E3A8A] text-white hover:bg-[#1E3A8A]/90',
          bottomNav: 'bg-[#EBF1F7] border-[#D0E1F9]'
        };
      case 'burgundy':
        return {
          bg: 'bg-[#FAF5F6] text-neutral-900',
          card: 'bg-white border-[#E8CCD0]/60 text-neutral-900 shadow-xs',
          text: 'text-neutral-900',
          textMuted: 'text-[#6B4F53]',
          accent: '#7A1C2C', // burgundy red
          accentBg: 'bg-[#7A1C2C]',
          accentText: 'text-[#7A1C2C]',
          border: 'border-[#E8CCD0]',
          badge: 'bg-[#7A1C2C]/15 text-[#7A1C2C] border-[#7A1C2C]/20',
          pill: 'bg-[#7A1C2C] text-white hover:bg-[#7A1C2C]/90',
          bottomNav: 'bg-[#F6ECEE] border-[#E8CCD0]'
        };
      case 'dark':
        return {
          bg: 'bg-[#121212] text-neutral-100',
          card: 'bg-[#1E1E1E] border-neutral-800 text-neutral-100 shadow-xs',
          text: 'text-neutral-100',
          textMuted: 'text-neutral-400',
          accent: '#2E8B57',
          accentBg: 'bg-[#2E8B57]',
          accentText: 'text-[#2E8B57]',
          border: 'border-neutral-800',
          badge: 'bg-[#2E8B57]/15 text-[#2E8B57] border-[#2E8B57]/30',
          pill: 'bg-[#2E8B57] text-white hover:bg-[#2E8B57]/90',
          bottomNav: 'bg-[#181818] border-neutral-800'
        };
      case 'light':
        return {
          bg: 'bg-neutral-50 text-neutral-800',
          card: 'bg-white border-neutral-200 text-neutral-800 shadow-xs',
          text: 'text-neutral-800',
          textMuted: 'text-neutral-500',
          accent: '#111111',
          accentBg: 'bg-black',
          accentText: 'text-black',
          border: 'border-neutral-200',
          badge: 'bg-neutral-100 text-neutral-700 border border-neutral-200',
          pill: 'bg-black text-white hover:bg-neutral-900',
          bottomNav: 'bg-white border-neutral-200'
        };
      case 'sand':
      default:
        return {
          bg: 'bg-[#F8F8F8] text-[#000000]',
          card: 'bg-white border-neutral-200 text-[#000000] shadow-xs',
          text: 'text-[#000000]',
          textMuted: 'text-[#737373]',
          accent: '#2E8B57', // Emerald Green
          accentBg: 'bg-[#2E8B57]',
          accentText: 'text-[#2E8B57]',
          border: 'border-neutral-200',
          badge: 'bg-[#F5EBDD] text-[#2E8B57] border border-[#2E8B57]/20',
          pill: 'bg-[#2E8B57] text-white hover:bg-[#2E8B57]/90',
          bottomNav: 'bg-white border-neutral-200'
        };
    }
  };

  const theme = getThemeClasses();

  // Custom verification submission handler
  const handleVerifyBoutiqueSubmit = (docs: { govId: string; licence: string; facePic: string }) => {
    setVerificationStatus('pending');
    // Notify the admin tab in real-time
    const event = new CustomEvent('boutique-verify-submitted', {
      detail: {
        name: registeredBoutiqueName || 'Atelier Noir',
        govId: docs.govId,
        licence: docs.licence,
        facePic: docs.facePic
      }
    });
    window.dispatchEvent(event);
  };

  // Custom subscription payment handler
  const handlePaySubscription = () => {
    setSubscriptionStatus('active');
    setDaysRemaining(30);
    // Notify the admin tab in real-time
    const event = new CustomEvent('boutique-subscription-paid', {
      detail: {
        status: 'active',
        days: 30
      }
    });
    window.dispatchEvent(event);
  };

  // Action check helper for subscriptions
  const performBoutiqueAction = (actionName: string, executeAction: () => void) => {
    if (subscriptionStatus === 'expired_blocked') {
      setLastActionBlocked(actionName);
      setShowSubscriptionModal(true);
    } else {
      executeAction();
    }
  };

  // Styled physical map generator inside product detail and boutique views
  const renderMiniMap = (boutique: Boutique) => (
    <div className={`p-4 rounded-2xl border ${theme.card} mt-4`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-neutral-400">BOUTIQUE SHOWROOM LOCATION</span>
        <span className={`text-[10px] font-bold ${theme.text}`}>{boutique.name}</span>
      </div>
      <div className="relative h-32 rounded-xl overflow-hidden bg-neutral-900 border border-neutral-800 flex items-center justify-center">
        {/* Grid lines simulating a modern map layout */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-6 left-0 right-0 h-[1px] bg-white"></div>
          <div className="absolute top-16 left-0 right-0 h-[2px] bg-white"></div>
          <div className="absolute top-24 left-0 right-0 h-[1px] bg-white"></div>
          <div className="absolute left-10 top-0 bottom-0 w-[1px] bg-white"></div>
          <div className="absolute left-24 top-0 bottom-0 w-[2px] bg-white"></div>
          <div className="absolute left-40 top-0 bottom-0 w-[1px] bg-white"></div>
          <div className="absolute left-64 top-0 bottom-0 w-[1px] bg-white"></div>
        </div>
        
        {/* Active pinpoint */}
        <div className="absolute p-1 bg-[#2E8B57] text-white rounded-full shadow-lg animate-bounce">
          <MapPin className="w-4 h-4 fill-current" />
        </div>

        {/* Info tag overlay */}
        <div className="absolute bottom-2 left-2 right-2 bg-black/90 text-white p-2 rounded-lg border border-neutral-800 flex items-center gap-2">
          <img src={boutique.logo} className="w-5 h-5 rounded-full object-cover shrink-0 border border-neutral-800" />
          <div className="min-w-0">
            <span className="text-[9px] font-bold block truncate">{boutique.name}</span>
            <span className="text-[8px] font-mono text-neutral-400 block truncate">{boutique.location}</span>
          </div>
        </div>
      </div>
    </div>
  );

  // Splash screen timeout
  useEffect(() => {
    if (screen === 'splash') {
      const timer = setTimeout(() => {
        navigateTo('role_selection');
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [screen]);

  // Story progress timer
  useEffect(() => {
    if (activeStoryIndex !== null) {
      setStoryProgress(0);
      const interval = setInterval(() => {
        setStoryProgress((prev) => {
          if (prev >= 100) {
            handleStoryNext();
            return 0;
          }
          return prev + 2; // Increments to 100% over 5 seconds (50ms * 100 = 5000ms)
        });
      }, 100);
      return () => clearInterval(interval);
    }
  }, [activeStoryIndex]);

  // Navigate helper with stack trace
  const navigateTo = (newScreen: Screen) => {
    setScreenStack((prev) => [...prev, screen]);
    setScreen(newScreen);
  };

  const navigateBack = () => {
    if (screenStack.length > 0) {
      const prev = screenStack[screenStack.length - 1];
      setScreenStack((prevStack) => prevStack.slice(0, -1));
      setScreen(prev);
    } else {
      setScreen('home');
    }
  };

  // Inspect click trigger
  const handleInspect = (e: React.MouseEvent, specId: string, name: string, autoLayout: string, tokens: string[], css: string) => {
    if (inspectMode) {
      e.stopPropagation();
      onInspectElement({
        id: specId,
        name,
        autoLayout,
        tokens,
        css
      });
    }
  };

  // Automated boutique responses to keep chat alive
  const triggerBoutiqueReply = (boutiqueId: string, userText: string) => {
    setTimeout(() => {
      const activeBoutique = BOUTIQUES.find(b => b.id === boutiqueId);
      if (!activeBoutique) return;

      let replyText = `Thanks for messaging ${activeBoutique.name}! One of our stylists will get back to you shortly. You can also visit our shop at ${activeBoutique.location.split(' — ')[0]}.`;
      
      const textLower = userText.toLowerCase();
      if (textLower.includes('size') || textLower.includes('sizes')) {
        replyText = `Absolutely! All our items run standard US sizes. Is there a specific size you are looking for in our collections? We can check our live storage drawer for you!`;
      } else if (textLower.includes('hold') || textLower.includes('reserve') || textLower.includes('try on')) {
        replyText = `We would love to hold that for you! Let us know your name and expected arrival time. We are open in Manhattan until 7 PM today.`;
      } else if (textLower.includes('price') || textLower.includes('cost')) {
        replyText = `All our custom prices are transparently shown on our digital boutique shelf. Let us know if you would like additional high-resolution detail shots of the fabric!`;
      }

      const newMsg: Message = {
        id: `m_reply_${Date.now()}`,
        senderId: boutiqueId,
        senderName: activeBoutique.name,
        text: replyText,
        timestamp: 'Just now'
      };

      setChats(prevChats => prevChats.map(c => {
        if (c.boutiqueId === boutiqueId) {
          return {
            ...c,
            lastMessage: replyText,
            lastMessageTime: 'Just now',
            unreadCount: c.unreadCount + 1,
            messages: [...c.messages, newMsg]
          };
        }
        return c;
      }));

      // Add a fresh notification
      const newNotification: Notification = {
        id: `n_reply_${Date.now()}`,
        type: 'message',
        title: activeBoutique.name,
        body: replyText,
        timestamp: 'Just now',
        isUnread: true,
        boutiqueId: activeBoutique.id,
        boutiqueName: activeBoutique.name,
        boutiqueLogo: activeBoutique.logo
      };
      setNotifications(prev => [newNotification, ...prev]);

    }, 2000);
  };

  // Send Message Logic
  const handleSendMessage = () => {
    if (!messagesInput.trim() || !activeChatBoutiqueId) return;

    const boutique = BOUTIQUES.find(b => b.id === activeChatBoutiqueId);
    if (!boutique) return;

    const userMsg: Message = {
      id: `m_user_${Date.now()}`,
      senderId: 'user',
      senderName: 'You',
      text: messagesInput,
      timestamp: 'Just now'
    };

    setChats(prevChats => prevChats.map(c => {
      if (c.boutiqueId === activeChatBoutiqueId) {
        return {
          ...c,
          lastMessage: messagesInput,
          lastMessageTime: 'Just now',
          unreadCount: 0,
          messages: [...c.messages, userMsg]
        };
      }
      return c;
    }));

    const textSent = messagesInput;
    setMessagesInput('');
    triggerBoutiqueReply(activeChatBoutiqueId, textSent);
  };

  // Story Reply Mechanics
  const handleStoryNext = () => {
    if (activeStoryIndex === null) return;
    if (activeStoryIndex < STORIES.length - 1) {
      setActiveStoryIndex(activeStoryIndex + 1);
    } else {
      setActiveStoryIndex(null);
    }
  };

  const handleStoryPrev = () => {
    if (activeStoryIndex === null) return;
    if (activeStoryIndex > 0) {
      setActiveStoryIndex(activeStoryIndex - 1);
    } else {
      setActiveStoryIndex(null);
    }
  };

  const handleSendStoryReply = () => {
    if (!storyReplyText.trim() || activeStoryIndex === null) return;

    const activeStory = STORIES[activeStoryIndex];
    
    // Injects reply into active chats as WhatsApp style reply quote!
    const replyMsg: Message = {
      id: `m_story_reply_${Date.now()}`,
      senderId: 'user',
      senderName: 'You',
      text: storyReplyText,
      timestamp: 'Just now',
      storyReplyId: activeStory.id,
      storyReplyImage: activeStory.imageUrl
    };

    setChats(prevChats => {
      // Find if chat exists
      const chatExists = prevChats.some(c => c.boutiqueId === activeStory.boutiqueId);
      if (chatExists) {
        return prevChats.map(c => {
          if (c.boutiqueId === activeStory.boutiqueId) {
            return {
              ...c,
              lastMessage: `Replied to your story: "${storyReplyText}"`,
              lastMessageTime: 'Just now',
              messages: [...c.messages, replyMsg]
            };
          }
          return c;
        });
      } else {
        // Create new chat session
        const newChat: Chat = {
          boutiqueId: activeStory.boutiqueId,
          boutiqueName: activeStory.boutiqueName,
          boutiqueLogo: activeStory.boutiqueLogo,
          isVerified: true,
          messages: [replyMsg],
          lastMessage: `Replied to your story: "${storyReplyText}"`,
          lastMessageTime: 'Just now',
          unreadCount: 0
        };
        return [newChat, ...prevChats];
      }
    });

    const activeBoutiqueId = activeStory.boutiqueId;
    const userText = storyReplyText;
    setStoryReplyText('');
    setActiveStoryIndex(null);
    
    // Auto trigger boutique response
    setActiveChatBoutiqueId(activeBoutiqueId);
    navigateTo('chat');
    triggerBoutiqueReply(activeBoutiqueId, userText);
  };

  // Story Liking helper mechanics
  const toggleLikeStory = (storyId: string) => {
    setLikedStories(prev => {
      if (prev.includes(storyId)) {
        return prev.filter(id => id !== storyId);
      } else {
        return [...prev, storyId];
      }
    });
  };

  const getStoryLikesCount = (story: Story) => {
    const baseLikes = story.likesCount || 120;
    const isLiked = likedStories.includes(story.id);
    const finalCount = isLiked ? baseLikes + 1 : baseLikes;
    if (finalCount >= 1000) {
      return (finalCount / 1000).toFixed(1) + 'K';
    }
    return finalCount.toString();
  };

  // Follow Boutique helper
  const toggleFollowBoutique = (id: string) => {
    setFollowedBoutiques((prev) => {
      if (prev.includes(id)) {
        return prev.filter(bId => bId !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  // Wishlist / Product Like helper
  const toggleWishlist = (id: string) => {
    setWishlist((prev) => {
      if (prev.includes(id)) {
        return prev.filter(pId => pId !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  // Direct Message Product context trigger
  const handleDirectProductMessage = (product: Product) => {
    const productQuoteMsg: Message = {
      id: `m_prod_quote_${Date.now()}`,
      senderId: 'user',
      senderName: 'You',
      text: `Hi! I'm interested in the "${product.name}" ($${product.price}) shown in your window. Is this available to view in size ${productSize}?`,
      timestamp: 'Just now',
      productCard: {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0]
      }
    };

    setChats(prev => {
      const exists = prev.some(c => c.boutiqueId === product.boutiqueId);
      if (exists) {
        return prev.map(c => {
          if (c.boutiqueId === product.boutiqueId) {
            return {
              ...c,
              lastMessage: `Interested in: ${product.name}`,
              lastMessageTime: 'Just now',
              messages: [...c.messages, productQuoteMsg]
            };
          }
          return c;
        });
      } else {
        const newChat: Chat = {
          boutiqueId: product.boutiqueId,
          boutiqueName: product.boutiqueName,
          boutiqueLogo: BOUTIQUES.find(b => b.id === product.boutiqueId)?.logo || '',
          isVerified: true,
          messages: [productQuoteMsg],
          lastMessage: `Interested in: ${product.name}`,
          lastMessageTime: 'Just now',
          unreadCount: 0
        };
        return [newChat, ...prev];
      }
    });

    setActiveChatBoutiqueId(product.boutiqueId);
    navigateTo('chat');
    triggerBoutiqueReply(product.boutiqueId, `Is size ${productSize} available?`);
  };

  // Active items lookup
  const activeBoutique = BOUTIQUES.find(b => b.id === selectedBoutiqueId) || BOUTIQUES[0];
  const activeProduct = PRODUCTS.find(p => p.id === selectedProductId) || PRODUCTS[0];

  // 1. Similar Products
  const similarProducts = PRODUCTS.filter(p => {
    if (p.id === activeProduct?.id) return false;
    const isSameCategory = p.category === activeProduct?.category;
    const isPriceSimilar = Math.abs(p.price - (activeProduct?.price || 0)) <= (activeProduct?.price || 0) * 0.45;
    return isSameCategory || isPriceSimilar;
  }).slice(0, 5);

  // 2. More from this boutique
  const moreFromBoutique = PRODUCTS.filter(p => {
    return p.boutiqueId === activeProduct?.boutiqueId && p.id !== activeProduct?.id;
  }).slice(0, 5);

  // 3. Recommended for you (Based on user interests or wishlist categories, fallback to highly rated)
  const recommendedProducts = PRODUCTS.filter(p => {
    if (p.id === activeProduct?.id) return false;
    const wishlistCategories = wishlist.map(wId => PRODUCTS.find(pr => pr.id === wId)?.category).filter(Boolean);
    const matchesInterests = selectedInterests.some(interest => p.category.toLowerCase().includes(interest.toLowerCase()));
    const matchesWishlistCategory = wishlistCategories.includes(p.category);
    return matchesInterests || matchesWishlistCategory || p.rating >= 4.7;
  }).slice(0, 5);

  const renderHorizontalProductList = (title: string, list: Product[]) => {
    if (list.length === 0) return null;
    return (
      <div className="mt-6" id={`recommendation-sec-${title.toLowerCase().replace(/\s+/g, '-')}`}>
        <h4 className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-bold mb-3 px-1">{title}</h4>
        <div className="flex gap-3 overflow-x-auto pb-3 snap-x scrollbar-none -mx-1 px-1">
          {list.map((prod) => {
            const isWishlisted = wishlist.includes(prod.id);
            return (
              <motion.div
                key={prod.id}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-[125px] bg-white rounded-xl overflow-hidden border border-neutral-150 shadow-2xs hover:shadow-xs transition-all flex flex-col shrink-0 snap-start cursor-pointer group"
                onClick={() => {
                  setSelectedProductId(prod.id);
                  const viewPort = document.getElementById('mobile-viewport');
                  if (viewPort) viewPort.scrollTop = 0;
                }}
              >
                <div className="relative aspect-[3/4] bg-neutral-100 overflow-hidden">
                  <img src={prod.images[0]} alt={prod.name} className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300" />
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.8 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(prod.id);
                    }}
                    className="absolute top-1.5 right-1.5 bg-white/95 backdrop-blur-xs p-1 rounded-full shadow-2xs"
                  >
                    <Heart className={`w-2.5 h-2.5 transition-colors ${isWishlisted ? 'fill-rose-500 text-rose-500' : 'text-neutral-500'}`} />
                  </motion.button>
                </div>
                <div className="p-2 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[7px] font-mono text-neutral-400 uppercase tracking-wider block">{prod.category}</span>
                    <h5 className="text-[9px] font-sans font-bold text-neutral-850 line-clamp-1 mt-0.5 leading-tight group-hover:text-[#2E8B57] transition-colors">{prod.name}</h5>
                  </div>
                  <div className="flex items-center justify-between mt-1 pt-1 border-t border-neutral-50">
                    <span className="text-[9px] font-bold text-[#2E8B57]">${prod.price}</span>
                    <span className="text-[7.5px] font-mono text-amber-500 font-bold">★ {prod.rating}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="relative flex flex-col items-center select-none" id="mobile-emulator-container">
      {/* Device Frame Wrapper */}
      <div 
        className={`w-full max-w-[375px] h-[780px] bg-neutral-950 rounded-[48px] p-3.5 shadow-2xl border-4 border-neutral-800 relative flex flex-col overflow-hidden transition-all duration-300 ${
          inspectMode ? 'ring-4 ring-[#2E8B57]/40 scale-[0.99]' : ''
        }`}
        onClick={(e) => handleInspect(
          e, 
          'comp-device-shell', 
          'Device Shell Mockup', 
          'Vertical layout, Height: 780px, Width: 375px', 
          ['color-noir-light', 'radius-lg'], 
          'border-radius: 48px; background-color: #000000; padding: 14px;'
        )}
      >
        {/* iPhone Speaker & Island */}
        <div className="absolute top-6 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-full z-40 flex items-center justify-between px-4">
          <div className="w-2.5 h-2.5 rounded-full bg-neutral-900"></div>
          <div className="w-12 h-1 bg-neutral-850 rounded-full"></div>
          <div className="w-2 h-2 rounded-full bg-[#111] border border-blue-500/20"></div>
        </div>

        {/* Dynamic Simulator Screen Area */}
        <div className="flex-1 bg-neutral-50 rounded-[34px] overflow-hidden flex flex-col relative text-neutral-800 font-sans shadow-inner">
          
          {/* Custom iOS Status Bar */}
          <div className="h-10 px-6 pt-3 flex items-center justify-between text-[11px] font-semibold text-neutral-900 bg-neutral-50/20 backdrop-blur-md z-30 pointer-events-none">
            <span>9:41</span>
            <div className="flex items-center gap-1.5 font-mono">
              <span>5G</span>
              <div className="w-5 h-2.5 border border-neutral-900 rounded-sm p-[1px] flex items-center">
                <div className="h-full w-4 bg-neutral-900 rounded-2xs"></div>
              </div>
            </div>
          </div>

          {/* Core App View Controller */}
          <div className="flex-1 overflow-hidden flex flex-col relative" id="mobile-viewport">
            <AnimatePresence mode="wait">

            {/* SPLASH VIEW */}
            {screen === 'splash' && (
              <motion.div 
                key="splash"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="flex-1 bg-black flex flex-col items-center justify-between p-8 text-white h-full"
                onClick={(e) => handleInspect(
                  e, 
                  'screen-splash', 
                  'Splash Screen', 
                  'Vertical, Spacing: Space-xl, Center Alignment', 
                  ['color-noir', 'color-alabaster', 'color-gold-accent'], 
                  'background-color: #000000; justify-content: space-between;'
                )}
              >
                <div></div>
                <div className="text-center">
                  <h1 className="text-2xl font-bold tracking-[0.25em] font-sans uppercase animate-pulse">FASHIONHUB</h1>
                  <span className="text-[10px] tracking-widest text-[#2E8B57] uppercase font-mono mt-2 block">DISCOVERY PORTAL</span>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <RefreshCw className="w-4 h-4 text-neutral-600 animate-spin" />
                  <span className="text-[9px] font-mono text-neutral-500 tracking-wider">VERSION 1.0.0</span>
                </div>
              </motion.div>
            )}

            {/* ROLE SELECTION */}
            {screen === 'role_selection' && (
              <motion.div 
                key="role_selection"
                {...screenTransition}
                className="flex-1 bg-white flex flex-col justify-between p-6"
              >
                <div className="text-center mt-8">
                  <h2 className="text-xl font-bold tracking-tight text-neutral-900">Choose Your Path</h2>
                  <p className="text-xs text-neutral-500 mt-1.5">Are you browsing luxury designs or hosting a boutique?</p>
                </div>                 <div className="space-y-4">
                  <motion.button 
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => { setUserRole('customer'); navigateTo('login'); }}
                    className="w-full text-left p-5 rounded-2xl border border-neutral-100 hover:border-[#2E8B57] bg-neutral-50/50 hover:bg-[#2E8B57]/5 transition-all group"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[10px] font-bold tracking-wider text-[#2E8B57] uppercase font-mono block">FOR SHOPPERS</span>
                        <h3 className="text-sm font-semibold text-neutral-900 mt-1">Fashion Lover</h3>
                        <p className="text-[11px] text-neutral-500 mt-1">Discover verified boutique wardrobes, save favorites, and chat directly with owners.</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-900 transition-colors mt-1" />
                    </div>
                  </motion.button>

                  <motion.button 
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => { setUserRole('boutique'); navigateTo('signup'); }}
                    className="w-full text-left p-5 rounded-2xl border border-neutral-100 hover:border-[#2E8B57] bg-neutral-50/50 hover:bg-[#2E8B57]/5 transition-all group"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[10px] font-bold tracking-wider text-[#2E8B57] uppercase font-mono block">FOR RETAILERS</span>
                        <h3 className="text-sm font-semibold text-neutral-900 mt-1">Boutique Store</h3>
                        <p className="text-[11px] text-neutral-500 mt-1">Host your modern fashion gallery, share visual stories, and receive direct inquiries.</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-900 transition-colors mt-1" />
                    </div>
                  </motion.button>
                </div>

                <div className="text-center">
                  <span className="text-[10px] text-neutral-400 tracking-wider">SECURE PASSLESS AUTHENTICATION</span>
                </div>
              </motion.div>
            )}

            {/* LOGIN SCREEN */}
            {screen === 'login' && (
              <motion.div 
                key="login"
                {...screenTransition}
                className="flex-1 bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <button onClick={navigateBack} className="p-1 -ml-1 rounded-full hover:bg-neutral-100 self-start">
                    <ChevronLeft className="w-5 h-5 text-neutral-800" />
                  </button>
                  <div className="mt-6">
                    <h2 className="text-xl font-bold text-neutral-900">Welcome Back</h2>
                    <p className="text-xs text-neutral-500 mt-1">Enter your credential to open your personal showroom.</p>
                  </div>

                  <div className="mt-8 space-y-4">
                    <div>
                      <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider block mb-1">Email Address</label>
                      <input 
                        type="email" 
                        defaultValue=" shopper@fashionhub.com" 
                        disabled
                        className="w-full px-4 py-3 rounded-xl border border-neutral-100 bg-neutral-50 text-xs text-neutral-800 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider block mb-1">Password</label>
                      <input 
                        type="password" 
                        defaultValue="••••••••••••" 
                        disabled
                        className="w-full px-4 py-3 rounded-xl border border-neutral-100 bg-neutral-50 text-xs text-neutral-800 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <button 
                    onClick={() => navigateTo('onboarding_interests')}
                    className="w-full bg-black text-white hover:bg-neutral-900 text-xs font-semibold tracking-wider uppercase py-3.5 rounded-full transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Sign In</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <div className="text-center">
                    <span className="text-[11px] text-neutral-400">Don't have an account? </span>
                    <button onClick={() => navigateTo('signup')} className="text-[11px] font-bold text-neutral-900 underline">Sign Up</button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* SIGNUP SCREEN */}
            {screen === 'signup' && (
              <motion.div 
                key="signup"
                {...screenTransition}
                className="flex-1 bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <button onClick={navigateBack} className="p-1 -ml-1 rounded-full hover:bg-neutral-100 self-start">
                    <ChevronLeft className="w-5 h-5 text-neutral-800" />
                  </button>
                  <div className="mt-6">
                    <h2 className="text-xl font-bold text-neutral-900">Create Account</h2>
                    <p className="text-xs text-neutral-500 mt-1">Register as a shopper or apply for a verified Boutique license.</p>
                  </div>

                  <div className="mt-6 space-y-4">
                    <div>
                      <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider block mb-1">Display Name / Boutique Title</label>
                      <input 
                        type="text" 
                        placeholder={userRole === 'boutique' ? "e.g. Atelier Noir" : "e.g. Aria Sterling"} 
                        value={userRole === 'boutique' ? registeredBoutiqueName : registeredBoutiqueName || ""}
                        onChange={(e) => setRegisteredBoutiqueName(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-neutral-150 bg-neutral-50 text-xs text-neutral-800 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider block mb-1">Email Address</label>
                      <input 
                        type="email" 
                        placeholder="you@example.com" 
                        value={registeredEmail}
                        onChange={(e) => setRegisteredEmail(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-neutral-150 bg-neutral-50 text-xs text-neutral-800 focus:outline-none"
                      />
                    </div>
                    {userRole === 'boutique' && (
                      <div>
                        <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider block mb-1">Physical Store Address (Optional)</label>
                        <input 
                          type="text" 
                          placeholder="e.g. 142 Mercer St, SoHo, NY" 
                          value={registeredAddress}
                          onChange={(e) => setRegisteredAddress(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-neutral-150 bg-neutral-50 text-xs text-neutral-800 focus:outline-none"
                        />
                      </div>
                    )}
                    {userRole === 'boutique' && (
                      <div>
                        <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider block mb-1">Primary Business Category *</label>
                        <select 
                          value={boutiquePrimaryCategory}
                          onChange={(e) => setBoutiquePrimaryCategory(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-neutral-150 bg-neutral-50 text-xs text-neutral-800 focus:outline-none font-sans"
                        >
                          {["Women's Fashion", "Men's Fashion", "Kids", "Unisex", "Shoes", "Bags", "Accessories", "Luxury", "Sportswear", "Tailoring"].map((cat) => (
                            <option key={cat} value={cat}>{cat}</option>
                          ))}
                        </select>
                      </div>
                    )}
                    <div>
                      <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider block mb-1">Password</label>
                      <input 
                        type="password" 
                        placeholder="••••••••" 
                        className="w-full px-4 py-3 rounded-xl border border-neutral-150 bg-neutral-50 text-xs text-neutral-800 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider block mb-1">Confirm Password</label>
                      <input 
                        type="password" 
                        placeholder="••••••••" 
                        className="w-full px-4 py-3 rounded-xl border border-neutral-150 bg-neutral-50 text-xs text-neutral-800 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <button 
                    onClick={() => {
                      // If empty, set elegant defaults
                      if (!registeredBoutiqueName) {
                        setRegisteredBoutiqueName(userRole === 'boutique' ? 'Atelier Noir' : 'Aria Sterling');
                      }
                      // All roles go directly to interest onboarding, immediately active!
                      navigateTo('onboarding_interests');
                    }}
                    className="w-full bg-black text-white hover:bg-neutral-900 text-xs font-semibold tracking-wider uppercase py-3.5 rounded-full transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Create Account</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <div className="text-center">
                    <span className="text-[11px] text-neutral-400">Already registered? </span>
                    <button onClick={() => navigateTo('login')} className="text-[11px] font-bold text-neutral-900 underline">Sign In</button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* VERIFICATION PENDING (Boutique flow requirement) */}
            {screen === 'verification_pending' && (
              <motion.div 
                key="verification_pending"
                {...screenTransition}
                className="flex-1 bg-white p-6 flex flex-col justify-between items-center text-center h-full"
              >
                <div className="my-auto space-y-5">
                  <div className="w-16 h-16 rounded-full bg-[#2E8B57]/10 flex items-center justify-center mx-auto">
                    <Shield className="w-8 h-8 text-[#2E8B57]" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-neutral-900">Application Submitted</h2>
                    <span className="text-[10px] font-bold text-[#2E8B57] uppercase font-mono tracking-wider mt-1 block">VERIFICATION ID: F-92429</span>
                  </div>
                  <p className="text-xs text-neutral-500 max-w-[240px] leading-relaxed mx-auto">
                    Our curation board is reviewing your Boutique application. We check license listings and spatial details to maintain our luxury marketplace. This process takes up to 24 hours.
                  </p>
                  <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-100 flex items-start gap-2 text-left max-w-[280px]">
                    <AlertCircle className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                    <p className="text-[10px] text-neutral-500 leading-normal">
                      We sent an invite code to your email. You can browse the platform as a guest shopper while you await approval.
                    </p>
                  </div>
                </div>

                <motion.button 
                  whileTap={{ scale: 0.96 }}
                  onClick={() => { setUserRole('customer'); navigateTo('onboarding_interests'); }}
                  className="w-full bg-black text-white hover:bg-neutral-900 text-xs font-semibold tracking-wider uppercase py-3.5 rounded-full transition-colors"
                >
                  Explore as Shopper (Guest)
                </motion.button>
              </motion.div>
            )}

            {/* ONBOARDING: STYLE INTERESTS */}
            {screen === 'onboarding_interests' && (
              <motion.div 
                key="onboarding_interests"
                {...screenTransition}
                className="flex-1 bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <h2 className="text-xl font-bold text-neutral-900">Curate Your Style</h2>
                  <p className="text-xs text-neutral-500 mt-1">Select at least 3 categories to tailor your custom home shelf feeds.</p>

                  <div className="grid grid-cols-2 gap-2 mt-6">
                    {INTERESTS.map((interest) => {
                      const selected = selectedInterests.includes(interest);
                      return (
                        <motion.button
                          key={interest}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.96 }}
                          onClick={() => {
                            if (selected) {
                              setSelectedInterests(prev => prev.filter(i => i !== interest));
                            } else {
                              setSelectedInterests(prev => [...prev, interest]);
                            }
                          }}
                          className={`p-3 rounded-xl border text-xs text-left transition-all ${
                            selected 
                              ? 'border-black bg-black text-white font-semibold' 
                              : 'border-neutral-150 bg-neutral-50/50 text-neutral-700 hover:border-neutral-300'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span>{interest}</span>
                            {selected && <Check className="w-3.5 h-3.5 text-[#2E8B57]" />}
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-50 flex items-center justify-between gap-4">
                  <span className="text-[10px] text-neutral-400 font-mono">{selectedInterests.length} selected</span>
                  <motion.button 
                    whileTap={{ scale: 0.96 }}
                    onClick={() => navigateTo('onboarding_location')}
                    className="bg-black text-white px-6 py-3 rounded-full text-xs font-semibold tracking-wider uppercase flex items-center gap-1.5 hover:bg-neutral-900 transition-colors"
                  >
                    <span>Next</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </motion.button>
                </div>
              </motion.div>
            )}

            {/* ONBOARDING: LOCATION PERMISSION */}
            {screen === 'onboarding_location' && (
              <motion.div 
                key="onboarding_location"
                {...screenTransition}
                className="flex-1 bg-white p-6 flex flex-col justify-between items-center text-center"
              >
                <div className="my-auto space-y-6">
                  <div className="w-16 h-16 rounded-full bg-[#2E8B57]/10 flex items-center justify-center mx-auto">
                    <MapPin className="w-8 h-8 text-[#2E8B57]" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-neutral-900">Locate Local Boutiques</h2>
                    <p className="text-xs text-neutral-500 mt-2 max-w-[240px] leading-relaxed mx-auto">
                      FashionHub connects you with independent designers in your neighborhood. We require your coordinates to display real-time physical store distances.
                    </p>
                  </div>
                </div>

                <div className="w-full space-y-2.5">
                  <motion.button 
                    whileTap={{ scale: 0.96 }}
                    onClick={() => { setLocationApproved(true); navigateTo('home'); }}
                    className="w-full bg-black text-white hover:bg-neutral-900 text-xs font-semibold tracking-wider uppercase py-3.5 rounded-full transition-colors flex items-center justify-center gap-2"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Authorize Location</span>
                  </motion.button>
                  <motion.button 
                    whileTap={{ scale: 0.96 }}
                    onClick={() => { setLocationApproved(false); navigateTo('home'); }}
                    className="w-full border border-neutral-200 hover:bg-neutral-50 text-neutral-600 text-xs font-semibold tracking-wider uppercase py-3.5 rounded-full transition-colors"
                  >
                    Not Now (Use Default NY)
                  </motion.button>
                </div>
              </motion.div>
            )}

            {/* HOME VIEW (Top stories + Product feed) */}
            {screen === 'home' && (
              <motion.div 
                key="home"
                {...screenTransition}
                className="flex-1 flex flex-col overflow-y-auto pb-16 bg-neutral-50"
                id="feed-scroller"
                onClick={(e) => handleInspect(
                  e, 
                  'screen-home-feed', 
                  'Home Feed', 
                  'Vertical layout with integrated Horizontal Story row and double product grids', 
                  ['color-alabaster', 'space-md'], 
                  'background-color: #FAFAFA; overflow-y: scroll;'
                )}
              >
                {/* Pull-to-Refresh Indicator */}
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: isRefreshing ? 40 : 0, opacity: isRefreshing ? 1 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="bg-neutral-100 border-b border-neutral-200/50 overflow-hidden flex items-center justify-center text-[10px] font-mono text-[#2E8B57] font-bold tracking-wider shrink-0"
                >
                  <RefreshCw className="w-3 h-3 animate-spin mr-2 text-[#2E8B57]" />
                  <span>REFRESHING WARDROBES...</span>
                </motion.div>

                {/* Home Header */}
                <div className="px-5 pt-3 pb-2 bg-neutral-50/80 backdrop-blur-md sticky top-0 z-10 flex justify-between items-center">
                  <div>
                    <span className="text-[9px] font-mono tracking-widest text-[#2E8B57] uppercase font-bold">CURATED EXCLUSIVES</span>
                    <h1 className="text-lg font-bold tracking-wider text-neutral-900">FASHIONHUB</h1>
                  </div>
                  <div className="flex items-center gap-2">
                    <motion.button 
                      whileTap={{ scale: 0.9 }}
                      onClick={() => {
                        if (!isRefreshing) {
                          setIsRefreshing(true);
                          setTimeout(() => setIsRefreshing(false), 1200);
                        }
                      }}
                      className="p-1.5 rounded-full hover:bg-neutral-100"
                    >
                      <RefreshCw className={`w-4 h-4 text-neutral-800 ${isRefreshing ? 'animate-spin text-[#2E8B57]' : ''}`} />
                    </motion.button>
                    <button onClick={() => navigateTo('notifications')} className="p-1.5 rounded-full hover:bg-neutral-100 relative">
                      <Bell className="w-4 h-4 text-neutral-800" />
                      <span className="absolute top-1 right-1 w-2 h-2 bg-[#2E8B57] rounded-full"></span>
                    </button>
                    <button onClick={() => navigateTo('settings')} className="p-1.5 rounded-full hover:bg-neutral-100">
                      <Settings className="w-4 h-4 text-neutral-800" />
                    </button>
                  </div>
                </div>

                {/* Stories Bar */}
                <div className="px-5 py-3 border-b border-neutral-100 bg-white shrink-0">
                  <div className="flex gap-4 overflow-x-auto no-scrollbar py-1">
                    {STORIES.map((story, idx) => (
                      <motion.div 
                        key={story.id} 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => { setActiveStoryIndex(idx); }}
                        className="flex flex-col items-center gap-1 shrink-0 cursor-pointer"
                      >
                        <div className="w-13 h-13 rounded-full p-[2px] bg-gradient-to-tr from-[#2E8B57] to-neutral-900 shadow-xs">
                          <div className="w-full h-full rounded-full border-2 border-white overflow-hidden bg-neutral-100">
                            <img src={story.boutiqueLogo} alt="Logo" className="w-full h-full object-cover" />
                          </div>
                        </div>
                        <span className="text-[9px] font-medium text-neutral-700 max-w-[56px] truncate text-center">{story.boutiqueName}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Feed Hero Card */}
                <div className="p-5">
                  <motion.div 
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="relative aspect-[4/5] rounded-[24px] overflow-hidden bg-neutral-200 shadow-xs group cursor-pointer"
                  >
                    {/* Floating Boutique logo and name at top-left linking directly to profile */}
                    <div 
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedBoutiqueId('b1'); // Atelier Noir
                        navigateTo('boutique_profile');
                      }}
                      className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-2 z-20 border border-neutral-200/40 hover:bg-white hover:scale-102 transition-all shadow-xs"
                    >
                      <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150" className="w-4 h-4 rounded-full object-cover border border-neutral-300" />
                      <span className="text-[10px] font-bold text-neutral-900">Atelier Noir</span>
                    </div>

                    <div 
                      onClick={() => { setSelectedProductId('p1'); navigateTo('product_details'); }}
                      className="w-full h-full"
                    >
                      <img 
                        src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=600&h=800" 
                        alt="Hero Coat" 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-5 flex flex-col justify-end text-white">
                        <div className="flex items-center gap-1.5 mb-1.5">
                          <span className="text-[8px] font-bold tracking-widest text-black bg-[#F5EBDD] px-1.5 py-0.5 rounded uppercase font-mono">STAFF PICK</span>
                        </div>
                        <h3 className="text-base font-bold tracking-tight">Heavy Wool Trench Coat</h3>
                        <p className="text-[10px] text-neutral-300 mt-1 line-clamp-2 leading-relaxed">
                          The ultimate winter double-breasted coat in pure virgin wool drape. Click to customize sizing and reserve offline.
                        </p>
                        <div className="mt-3 flex items-center justify-between pt-3 border-t border-white/10">
                          <span className="text-xs font-bold font-mono">$490</span>
                          <span className="text-[9px] font-semibold tracking-wider uppercase flex items-center gap-1 text-[#2E8B57]">
                            View Details
                            <ChevronRight className="w-3 h-3" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Feed Editorial Card */}
                <div className="bg-white py-4 px-5 border-y border-neutral-100 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] text-[#2E8B57] font-mono uppercase tracking-widest block font-bold">DISCOVERY PICKS</span>
                    <span className="text-xs font-semibold text-neutral-900 block mt-0.5">Explore Boutique Inspirations</span>
                  </div>
                  <motion.button 
                    whileTap={{ scale: 0.95 }}
                    onClick={() => { setSelectedCategory('All'); navigateTo('discover'); }}
                    className="bg-black text-white px-4 py-2 rounded-full text-[10px] font-semibold tracking-wider uppercase hover:bg-neutral-900 transition-colors"
                  >
                    Browse Inspiration
                  </motion.button>
                </div>

                {isRefreshing ? (
                  /* Animated Skeleton Loading Placeholders */
                  <div className="p-5 space-y-4">
                    <div className="flex justify-between items-center mb-1">
                      <div className="h-3 w-1/2 bg-neutral-200 animate-pulse rounded-md"></div>
                    </div>
                    <div className="grid grid-cols-2 gap-3.5">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="bg-white rounded-[20px] overflow-hidden border border-neutral-100 p-3 space-y-3">
                          <div className="w-full aspect-[3/4] bg-neutral-200 animate-pulse rounded-xl"></div>
                          <div className="space-y-2">
                            <div className="h-2 w-1/2 bg-neutral-200 animate-pulse rounded"></div>
                            <div className="h-3 w-5/6 bg-neutral-200 animate-pulse rounded"></div>
                            <div className="flex justify-between pt-1">
                              <div className="h-2.5 w-1/3 bg-neutral-200 animate-pulse rounded"></div>
                              <div className="h-2.5 w-1/4 bg-neutral-200 animate-pulse rounded"></div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  /* Sub Product Catalog List with Category-based sections */
                  <div className="pb-8">
                    {/* Define our sections */}
                    {[
                      { title: "Women's Fashion", category: "Women's Fashion", desc: "Eco-conscious silhouettes & tailoring" },
                      { title: "Men's Fashion", category: "Men's Fashion", desc: "Modern utility, streetlab & tailoring" },
                      { title: "Bespoke Footwear", category: "Shoes", desc: "Authenticated collections & limited drops" },
                      { title: "Artisan Accessories", category: "Accessories", desc: "Brutalist fine jewelry & daily objects" }
                    ].map((sec) => {
                      const secProducts = PRODUCTS.filter(p => p.category === sec.category);
                      if (secProducts.length === 0) return null;

                      return (
                        <div key={sec.title} className="mt-6">
                          <div className="px-5 flex justify-between items-end mb-3">
                            <div>
                              <h3 className="text-sm font-display font-bold text-neutral-900 tracking-tight">{sec.title}</h3>
                              <p className="text-[10px] text-neutral-400 mt-0.5 font-sans">{sec.desc}</p>
                            </div>
                            <button 
                              onClick={() => {
                                setSelectedCategory(sec.category);
                                navigateTo('discover');
                              }}
                              className="text-[10px] font-bold text-[#2E8B57] hover:underline uppercase tracking-wider font-mono"
                            >
                              View All ({secProducts.length})
                            </button>
                          </div>

                          {/* Horizontal scroll of beautifully designed cards for premium layout */}
                          <div className="flex gap-4 overflow-x-auto no-scrollbar px-5 pb-3 scroll-smooth">
                            {secProducts.map((prod) => {
                              const boutiqueLogoUrl = BOUTIQUES.find(b => b.id === prod.boutiqueId)?.logo || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150";
                              const isWishlisted = wishlist.includes(prod.id);

                              return (
                                <motion.div 
                                  key={prod.id} 
                                  whileHover={{ y: -4 }}
                                  whileTap={{ scale: 0.98 }}
                                  className="w-[160px] bg-white rounded-2xl overflow-hidden border border-neutral-200 shadow-xs hover:shadow-sm transition-all duration-200 cursor-pointer group flex flex-col shrink-0"
                                >
                                  {/* Boutique Identity Header */}
                                  <div 
                                    onClick={(e) => { 
                                      e.stopPropagation(); 
                                      setSelectedBoutiqueId(prod.boutiqueId); 
                                      navigateTo('boutique_profile'); 
                                    }}
                                    className="px-3 py-1.5 flex items-center gap-1.5 border-b border-neutral-100 hover:bg-neutral-50 shrink-0"
                                  >
                                    <img 
                                      src={boutiqueLogoUrl} 
                                      alt="logo" 
                                      className="w-3.5 h-3.5 rounded-full object-cover border border-neutral-200" 
                                    />
                                    <span className="text-[8.5px] font-bold text-neutral-700 hover:underline truncate">
                                      {prod.boutiqueName}
                                    </span>
                                  </div>

                                  {/* Product Details Area */}
                                  <div 
                                    onClick={() => { setSelectedProductId(prod.id); navigateTo('product_details'); }}
                                    className="flex-1 flex flex-col"
                                  >
                                    <div className="relative aspect-[4/5] bg-neutral-100 overflow-hidden">
                                      <img src={prod.images[0]} alt={prod.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                      <motion.button 
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.8 }}
                                        onClick={(e) => { e.stopPropagation(); toggleWishlist(prod.id); }}
                                        className="absolute top-2 right-2 bg-white/95 backdrop-blur-xs p-1.5 rounded-full shadow-2xs hover:scale-105 transition-all"
                                      >
                                        <Heart className={`w-3 h-3 transition-colors duration-250 ${isWishlisted ? 'fill-rose-500 text-rose-500' : 'text-neutral-500'}`} />
                                      </motion.button>
                                    </div>
                                    <div className="p-3 flex-1 flex flex-col justify-between">
                                      <div>
                                        <div className="flex items-center justify-between text-[8px] text-neutral-400 font-mono uppercase tracking-wider">
                                          <span>{prod.category}</span>
                                          <span className="text-amber-500 font-bold flex items-center gap-0.5">★ {prod.rating}</span>
                                        </div>
                                        <h4 className="text-[10px] font-display font-semibold text-neutral-900 line-clamp-2 mt-1 leading-tight group-hover:text-[#2E8B57] transition-colors">{prod.name}</h4>
                                      </div>
                                      <div className="flex items-center justify-between mt-2 pt-2 border-t border-neutral-50">
                                        <span className="text-xs font-bold text-neutral-900">${prod.price}</span>
                                        <span className="text-[8px] font-mono text-[#2E8B57] font-semibold uppercase">Details</span>
                                      </div>
                                    </div>
                                  </div>
                                </motion.div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}

                    {/* Featured Feed Title */}
                    <div className="mt-8 px-5">
                      <div className="flex justify-between items-center mb-3.5">
                        <div>
                          <span className="text-[9px] font-mono tracking-widest text-[#2E8B57] uppercase font-bold">ALL ARRIVALS</span>
                          <h4 className="text-sm font-display font-bold text-neutral-900">Featured Collections</h4>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3.5">
                        {PRODUCTS.slice(1).map((prod) => {
                          const boutiqueLogoUrl = BOUTIQUES.find(b => b.id === prod.boutiqueId)?.logo || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150";
                          const isWishlisted = wishlist.includes(prod.id);
                          
                          return (
                            <motion.div 
                              key={prod.id} 
                              whileHover={{ y: -4 }}
                              whileTap={{ scale: 0.98 }}
                              className="bg-white rounded-2xl overflow-hidden border border-neutral-200 shadow-xs hover:shadow-sm transition-all duration-200 cursor-pointer group flex flex-col"
                            >
                              {/* Boutique Identity Header */}
                              <div 
                                onClick={(e) => { 
                                  e.stopPropagation(); 
                                  setSelectedBoutiqueId(prod.boutiqueId); 
                                  navigateTo('boutique_profile'); 
                                }}
                                className="px-3 py-1.5 flex items-center gap-1.5 border-b border-neutral-100 hover:bg-neutral-50 shrink-0"
                              >
                                <img 
                                  src={boutiqueLogoUrl} 
                                  alt="logo" 
                                  className="w-4 h-4 rounded-full object-cover border border-neutral-200" 
                                />
                                <span className="text-[9px] font-bold text-neutral-700 hover:underline truncate">
                                  {prod.boutiqueName}
                                </span>
                              </div>

                              {/* Product Details Area */}
                              <div 
                                onClick={() => { setSelectedProductId(prod.id); navigateTo('product_details'); }}
                                className="flex-1 flex flex-col"
                              >
                                <div className="relative aspect-[3/4] bg-neutral-100 overflow-hidden">
                                  <img src={prod.images[0]} alt={prod.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                  <motion.button 
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.8 }}
                                    onClick={(e) => { e.stopPropagation(); toggleWishlist(prod.id); }}
                                    className="absolute top-2.5 right-2.5 bg-white/95 backdrop-blur-xs p-1.5 rounded-full shadow-2xs hover:scale-105 transition-all"
                                  >
                                    <Heart className={`w-3.5 h-3.5 transition-colors duration-250 ${isWishlisted ? 'fill-rose-500 text-rose-500' : 'text-neutral-500'}`} />
                                  </motion.button>
                                </div>
                                <div className="p-3 flex-1 flex flex-col justify-between">
                                  <div>
                                    <div className="flex items-center justify-between text-[8px] text-neutral-400 font-mono uppercase tracking-wider">
                                      <span>{prod.category}</span>
                                      <span className="text-amber-500 font-bold flex items-center gap-0.5">★ {prod.rating}</span>
                                    </div>
                                    <h4 className="text-[11px] font-display font-semibold text-neutral-900 line-clamp-1 mt-1 group-hover:text-[#2E8B57] transition-colors">{prod.name}</h4>
                                  </div>
                                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-neutral-100">
                                    <span className="text-xs font-bold text-neutral-900">${prod.price}</span>
                                    <span className="text-[8px] font-mono text-[#2E8B57] font-semibold uppercase">View Fit</span>
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* DISCOVER VIEW (Pinterest-Style Inspiration, No Map) */}
            {screen === 'discover' && (() => {
              const inspirationsList = [
                { id: 'ins1', title: 'Dresses', imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=400', boutiqueId: 'b1', boutiqueName: 'Atelier Noir', heightClass: 'h-48' },
                { id: 'ins2', title: 'Sneakers', imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=400', boutiqueId: 'b2', boutiqueName: 'Maison Oro', heightClass: 'h-60' },
                { id: 'ins3', title: 'Hoodies', imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=400', boutiqueId: 'b3', boutiqueName: 'Knit Studio', heightClass: 'h-52' },
                { id: 'ins4', title: 'Suits', imageUrl: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80&w=400', boutiqueId: 'b4', boutiqueName: 'Saison Atelier', heightClass: 'h-64' },
                { id: 'ins5', title: 'Streetwear', imageUrl: 'https://images.unsplash.com/photo-1509281373149-e957c6296406?auto=format&fit=crop&q=80&w=400', boutiqueId: 'b3', boutiqueName: 'Knit Studio', heightClass: 'h-44' },
                { id: 'ins6', title: 'Watches', imageUrl: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&q=80&w=400', boutiqueId: 'b2', boutiqueName: 'Maison Oro', heightClass: 'h-56' },
                { id: 'ins7', title: 'Bags', imageUrl: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=400', boutiqueId: 'b1', boutiqueName: 'Atelier Noir', heightClass: 'h-52' },
                { id: 'ins8', title: "Women's Fashion", imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=400', boutiqueId: 'b4', boutiqueName: 'Saison Atelier', heightClass: 'h-64' },
                { id: 'ins9', title: "Men's Fashion", imageUrl: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&q=80&w=400', boutiqueId: 'b1', boutiqueName: 'Atelier Noir', heightClass: 'h-48' },
                { id: 'ins10', title: 'Accessories', imageUrl: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=400', boutiqueId: 'b2', boutiqueName: 'Maison Oro', heightClass: 'h-56' }
              ];

              // Filter inspirations or products based on current selections
              const activeCategoryLower = selectedCategory.toLowerCase();
              
              // Filtered list of products and boutiques for active search
              const filteredBoutiques = BOUTIQUES.filter(b => 
                b.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                b.username.toLowerCase().includes(searchQuery.toLowerCase())
              );

              const filteredProducts = PRODUCTS.filter(p => 
                p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.boutiqueName.toLowerCase().includes(searchQuery.toLowerCase())
              );

              // If horizontal category is selected and search is empty, filter pins
              const displayInspirations = activeCategoryLower === 'all' 
                ? inspirationsList 
                : inspirationsList.filter(ins => 
                    ins.title.toLowerCase().includes(activeCategoryLower) || 
                    ins.boutiqueName.toLowerCase().includes(activeCategoryLower)
                  );

              // Staggered columns for masonry
              const col1 = displayInspirations.filter((_, idx) => idx % 2 === 0);
              const col2 = displayInspirations.filter((_, idx) => idx % 2 !== 0);

              return (
                <motion.div 
                  key="discover"
                  {...screenTransition}
                  className="flex-1 flex flex-col overflow-hidden bg-white pb-16"
                >
                  {/* Search Header */}
                  <div className="p-4 border-b border-neutral-100 space-y-3 shrink-0">
                    <div className="relative">
                      <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input 
                        type="text" 
                        placeholder="Search hoodies, boutiques, dresses..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-full bg-neutral-50 border border-neutral-150 text-xs text-neutral-800 focus:outline-none focus:border-neutral-300"
                      />
                      {searchQuery && (
                        <button 
                          onClick={() => setSearchQuery('')}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 font-bold text-xs"
                        >
                          ✕
                        </button>
                      )}
                    </div>

                    {/* Horizontal Scroll categories */}
                    <div className="flex gap-1.5 overflow-x-auto no-scrollbar py-0.5">
                      {CATEGORIES.map((cat) => (
                        <motion.button
                          key={cat}
                          whileTap={{ scale: 0.94 }}
                          onClick={() => {
                            setSelectedCategory(cat);
                            if (cat !== 'All') {
                              setSearchQuery(''); // clear text to focus on category pins
                            }
                          }}
                          className={`px-3 py-1.5 rounded-full text-[10px] font-semibold uppercase tracking-wider shrink-0 transition-all ${
                            selectedCategory === cat && !searchQuery
                              ? 'bg-black text-white' 
                              : 'bg-neutral-50 text-neutral-500 hover:bg-neutral-100'
                          }`}
                        >
                          {cat}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Pinterest-style dynamic scroll section */}
                  <div className="flex-1 overflow-y-auto bg-neutral-50 p-3">
                    {!searchQuery ? (
                      <div className="space-y-3">
                        <div className="px-1 py-1">
                          <span className="text-[10px] font-mono uppercase text-neutral-400 tracking-wider font-bold">Inspiration Gallery</span>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-3 items-start">
                          {/* Left column */}
                          <div className="flex flex-col gap-3">
                            {col1.map((ins) => (
                              <motion.div 
                                key={ins.id}
                                whileHover={{ y: -4, transition: { duration: 0.15, ease: "easeOut" } }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => {
                                  // Pre-fill search query with the inspiration title to trigger product search!
                                  setSearchQuery(ins.title);
                                }}
                                className="bg-white rounded-2xl overflow-hidden border border-neutral-150/60 shadow-3xs cursor-pointer group flex flex-col relative"
                              >
                                <div className={`relative ${ins.heightClass} bg-neutral-150 overflow-hidden`}>
                                  <img 
                                    src={ins.imageUrl} 
                                    alt={ins.title} 
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                                  />
                                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3.5 flex flex-col justify-end">
                                    <span className="text-white font-display font-bold text-xs tracking-wide">{ins.title}</span>
                                    <span className="text-[8.5px] font-mono text-neutral-300 block mt-0.5 uppercase tracking-wider">Explore category</span>
                                  </div>
                                </div>
                              </motion.div>
                            ))}
                          </div>

                          {/* Right column */}
                          <div className="flex flex-col gap-3">
                            {col2.map((ins) => (
                              <motion.div 
                                key={ins.id}
                                whileHover={{ y: -4, transition: { duration: 0.15, ease: "easeOut" } }}
                                geometryId="col2"
                                whileTap={{ scale: 0.98 }}
                                onClick={() => {
                                  setSearchQuery(ins.title);
                                }}
                                className="bg-white rounded-2xl overflow-hidden border border-neutral-150/60 shadow-3xs cursor-pointer group flex flex-col relative"
                              >
                                <div className={`relative ${ins.heightClass} bg-neutral-150 overflow-hidden`}>
                                  <img 
                                    src={ins.imageUrl} 
                                    alt={ins.title} 
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                                  />
                                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3.5 flex flex-col justify-end">
                                    <span className="text-white font-display font-bold text-xs tracking-wide">{ins.title}</span>
                                    <span className="text-[8.5px] font-mono text-neutral-300 block mt-0.5 uppercase tracking-wider">Explore category</span>
                                  </div>
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        </div>

                        {displayInspirations.length === 0 && (
                          <div className="text-center py-10 bg-white border border-neutral-150 rounded-2xl">
                            <span className="text-xl">🔍</span>
                            <h4 className="text-xs font-bold text-neutral-800 mt-1">No collections in this category</h4>
                            <button 
                              onClick={() => setSelectedCategory('All')} 
                              className="text-[10px] text-[#2E8B57] font-bold mt-2 hover:underline"
                            >
                              Reset Filters
                            </button>
                          </div>
                        )}
                      </div>
                    ) : (
                      // Search results split: Boutiques first, then Clothing & Products
                      <div className="space-y-4">
                        {/* 1. Boutiques results */}
                        <div>
                          <div className="px-1 py-1 mb-2 flex items-center justify-between">
                            <span className="text-[10px] font-mono uppercase text-neutral-400 tracking-wider font-bold">Matching Boutiques ({filteredBoutiques.length})</span>
                          </div>

                          <div className="space-y-2">
                            {filteredBoutiques.map((boutique) => (
                              <motion.div 
                                key={boutique.id}
                                whileHover={{ scale: 1.01 }}
                                whileTap={{ scale: 0.99 }}
                                onClick={() => { setSelectedBoutiqueId(boutique.id); navigateTo('boutique_profile'); }}
                                className="bg-white rounded-xl p-3 border border-neutral-150 flex items-center justify-between gap-4 cursor-pointer hover:border-neutral-200 transition-colors shadow-3xs"
                              >
                                <div className="flex items-center gap-3">
                                  <img src={boutique.logo} alt="logo" className="w-10 h-10 rounded-full object-cover shrink-0 border border-neutral-200" />
                                  <div>
                                    <div className="flex items-center gap-1">
                                      <h4 className="text-xs font-bold text-neutral-900">{boutique.name}</h4>
                                      {(boutique.isVerified || (boutique.id === 'b1' && verificationStatus === 'verified')) && (
                                        <CheckCircle className="w-3 h-3 text-[#2E8B57] fill-current" />
                                      )}
                                    </div>
                                    <span className="text-[9px] font-mono text-[#2E8B57] block">@{boutique.username}</span>
                                    <span className="text-[9px] text-neutral-400 block line-clamp-1 mt-0.5">{boutique.bio}</span>
                                  </div>
                                </div>
                                <ChevronRight className="w-4 h-4 text-neutral-300" />
                              </motion.div>
                            ))}

                            {filteredBoutiques.length === 0 && (
                              <div className="text-center py-4 bg-white border border-neutral-150 rounded-xl text-[10px] text-neutral-400 font-mono">
                                No matching boutiques found
                              </div>
                            )}
                          </div>
                        </div>

                        {/* 2. Clothing and Products results */}
                        <div>
                          <div className="px-1 py-1 mb-2">
                            <span className="text-[10px] font-mono uppercase text-neutral-400 tracking-wider font-bold">Matching Products & Clothing ({filteredProducts.length})</span>
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            {filteredProducts.map((prod) => (
                              <motion.div 
                                key={prod.id}
                                whileHover={{ y: -4, transition: { duration: 0.18, ease: "easeOut" } }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => { setSelectedProductId(prod.id); navigateTo('product_details'); }}
                                className="bg-white rounded-xl overflow-hidden border border-neutral-150/60 shadow-3xs cursor-pointer group flex flex-col"
                              >
                                <div className="relative aspect-[3/4] bg-neutral-100 overflow-hidden shrink-0">
                                  <img src={prod.images[0]} alt={prod.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                  <motion.button 
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.8 }}
                                    onClick={(e) => { e.stopPropagation(); toggleWishlist(prod.id); }}
                                    className="absolute top-2 right-2 bg-white/95 backdrop-blur-xs p-1 rounded-full shadow-2xs hover:scale-105 transition-all"
                                  >
                                    <Heart className={`w-3 h-3 transition-colors duration-250 ${wishlist.includes(prod.id) ? 'fill-red-500 text-red-500' : 'text-neutral-600'}`} />
                                  </motion.button>
                                </div>
                                <div className="p-2.5 flex-1 flex flex-col justify-between">
                                  <div>
                                    <div className="flex items-center gap-1.5 justify-between text-[8px] text-neutral-400 font-mono uppercase">
                                      <span>{prod.category}</span>
                                      <span className="text-[#2E8B57] font-bold">★ {prod.rating}</span>
                                    </div>
                                    <h5 className="text-[10px] font-bold text-neutral-800 line-clamp-1 mt-0.5">{prod.name}</h5>
                                  </div>
                                  <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-neutral-100/60 text-[9px]">
                                    <span className="font-bold text-neutral-900">${prod.price}</span>
                                    <span className="text-[8px] font-mono text-[#2E8B57] font-bold">{prod.boutiqueName}</span>
                                  </div>
                                </div>
                              </motion.div>
                            ))}

                            {filteredProducts.length === 0 && (
                              <div className="col-span-2 text-center py-6 bg-white border border-neutral-150 rounded-xl text-[10px] text-neutral-400 font-mono">
                                No matching clothing or products found
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })()}

            {/* BOUTIQUE PROFILE VIEW */}
            {screen === 'boutique_profile' && (
              <motion.div 
                key="boutique_profile"
                {...screenTransition}
                className="flex-1 flex flex-col overflow-y-auto bg-white pb-16"
              >
                {/* Parallax Header cover image */}
                <div className="relative h-44 bg-neutral-200 shrink-0">
                  <img src={activeBoutique.coverImage} alt="Cover" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <motion.button 
                    whileTap={{ scale: 0.9 }}
                    onClick={navigateBack} 
                    className="absolute top-4 left-4 p-1.5 rounded-full bg-black/40 text-white hover:bg-black/60 z-10"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </motion.button>
                </div>

                {/* Profile Core Bio info */}
                <div className="px-5 -mt-10 relative z-10">
                  <div className="flex justify-between items-end">
                    <div className="w-20 h-20 rounded-full border-4 border-white overflow-hidden bg-neutral-100 shadow-md">
                      <img src={activeBoutique.logo} alt="Logo" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex gap-2">
                      <motion.button 
                        whileTap={{ scale: 0.95 }}
                        onClick={() => toggleFollowBoutique(activeBoutique.id)}
                        className={`px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-wider border transition-colors ${
                          followedBoutiques.includes(activeBoutique.id)
                            ? 'bg-neutral-100 border-neutral-200 text-neutral-500'
                            : 'bg-black border-black text-white hover:bg-neutral-900'
                        }`}
                      >
                        {followedBoutiques.includes(activeBoutique.id) ? 'Following' : 'Follow'}
                      </motion.button>
                      <motion.button 
                        whileTap={{ scale: 0.9 }}
                        onClick={() => {
                          // Open empty chat session
                          setActiveChatBoutiqueId(activeBoutique.id);
                          navigateTo('chat');
                        }}
                        className="bg-white border border-neutral-200 text-neutral-800 p-2 rounded-full hover:bg-neutral-50"
                      >
                        <MessageSquare className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </div>

                  <div className="mt-3">
                    <div className="flex items-center gap-1">
                      <h2 className="text-base font-bold text-neutral-900">{activeBoutique.name}</h2>
                      {activeBoutique.isVerified && <CheckCircle className="w-3.5 h-3.5 text-[#2E8B57] fill-current" />}
                    </div>
                    <span className="text-[10px] font-mono text-[#2E8B57]">@{activeBoutique.username}</span>
                    <p className="text-xs text-neutral-600 mt-2 leading-relaxed">{activeBoutique.bio}</p>
                    
                    <div className="flex items-center gap-1 text-[10px] text-neutral-400 mt-2 font-mono uppercase">
                      <MapPin className="w-3 h-3 text-[#2E8B57]" />
                      <span>{activeBoutique.location}</span>
                    </div>
                  </div>

                  {/* Highlights row */}
                  {activeBoutique.highlights.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-neutral-100">
                      <span className="text-[9px] font-mono font-bold uppercase text-neutral-400 block mb-2">STORE HIGHLIGHTS</span>
                      <div className="flex gap-4 overflow-x-auto no-scrollbar py-1">
                        {activeBoutique.highlights.map((hl) => (
                          <motion.div 
                            key={hl.id} 
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex flex-col items-center gap-1 cursor-pointer"
                          >
                            <div className="w-12 h-12 rounded-full p-[1px] bg-neutral-200">
                              <img src={hl.coverImage} className="w-full h-full rounded-full object-cover" />
                            </div>
                            <span className="text-[9px] text-neutral-500">{hl.title}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Statistics */}
                  <div className="grid grid-cols-3 gap-2 py-4 border-y border-neutral-100 mt-4 text-center">
                    <div>
                      <span className="text-xs font-bold text-neutral-900">
                        {followedBoutiques.includes(activeBoutique.id) 
                          ? ((activeBoutique.followersCount + 1) / 1000).toFixed(1) + 'k' 
                          : (activeBoutique.followersCount / 1000).toFixed(1) + 'k'}
                      </span>
                      <span className="text-[8px] text-neutral-400 uppercase tracking-wider block font-mono">Followers</span>
                    </div>
                    <div>
                      <span className="text-xs font-bold text-neutral-900">★ {activeBoutique.rating}</span>
                      <span className="text-[8px] text-neutral-400 uppercase tracking-wider block font-mono">{activeBoutique.ratingCount} reviews</span>
                    </div>
                    <div>
                      <span className="text-xs font-bold text-neutral-900">{PRODUCTS.filter(p => p.boutiqueId === activeBoutique.id).length}</span>
                      <span className="text-[8px] text-neutral-400 uppercase tracking-wider block font-mono">Items</span>
                    </div>
                  </div>

                  {/* Boutique Showroom Location Map */}
                  {renderMiniMap(activeBoutique)}

                  {/* Boutique Product Shelf Grid */}
                  <div className="py-4">
                    <span className="text-[9px] font-mono font-bold uppercase text-neutral-400 block mb-3">DIGITAL COLLECTION SHELF</span>
                    
                    <div className="grid grid-cols-2 gap-3">
                      {PRODUCTS.filter(p => p.boutiqueId === activeBoutique.id).map((prod) => (
                        <motion.div 
                          key={prod.id}
                          whileHover={{ y: -4, transition: { duration: 0.15, ease: "easeOut" } }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => { setSelectedProductId(prod.id); navigateTo('product_details'); }}
                          className="bg-white rounded-xl border border-neutral-100/60 overflow-hidden cursor-pointer shadow-2xs hover:border-neutral-200"
                        >
                          <div className="relative aspect-[3/4] bg-neutral-50">
                            <img src={prod.images[0]} className="w-full h-full object-cover" />
                          </div>
                          <div className="p-2.5">
                            <h4 className="text-[10px] font-semibold text-neutral-800 line-clamp-1">{prod.name}</h4>
                            <span className="text-xs font-bold text-neutral-900 block mt-1">${prod.price}</span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* PRODUCT DETAILS VIEW */}
            {screen === 'product_details' && (
              <motion.div 
                key="product_details"
                {...screenTransition}
                className="flex-1 flex flex-col overflow-y-auto bg-white pb-16"
              >
                {/* Product Image Sliding Gallery */}
                <div className="relative aspect-[4/5] bg-neutral-100 shrink-0">
                  <img src={activeProduct.images[0]} alt="Product image" className="w-full h-full object-cover" />
                  
                  {/* Overlay buttons */}
                  <div className="absolute inset-x-4 top-4 flex justify-between items-center z-10">
                    <motion.button 
                      whileTap={{ scale: 0.9 }}
                      onClick={navigateBack} 
                      className="p-1.5 rounded-full bg-black/40 text-white hover:bg-black/60"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </motion.button>
                    <motion.button 
                      whileTap={{ scale: 0.9 }}
                      onClick={() => toggleWishlist(activeProduct.id)}
                      className="p-1.5 rounded-full bg-black/40 text-white hover:bg-black/60"
                    >
                      <Heart className={`w-4 h-4 transition-colors duration-250 ${wishlist.includes(activeProduct.id) ? 'fill-red-500 text-red-500' : ''}`} />
                    </motion.button>
                  </div>

                  {/* Page Dot Indicator */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1 bg-black/35 px-2 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                    <span className="w-1.5 h-1.5 bg-white/40 rounded-full"></span>
                    <span className="w-1.5 h-1.5 bg-white/40 rounded-full"></span>
                  </div>
                </div>

                {/* Product Data */}
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono tracking-wider bg-neutral-100 px-2 py-0.5 rounded text-neutral-500 uppercase">{activeProduct.category}</span>
                    <div className="flex items-center gap-1 text-[10px] font-mono text-[#2E8B57]">
                      <span>★ {activeProduct.rating}</span>
                      <span className="text-neutral-400">({activeProduct.ratingCount})</span>
                    </div>
                  </div>

                  <h1 className="text-lg font-bold text-neutral-900 mt-2 tracking-tight">{activeProduct.name}</h1>
                  <span className="text-base font-bold text-neutral-900 block mt-1.5">${activeProduct.price}</span>

                  <p className="text-xs text-neutral-500 mt-3 leading-relaxed">
                    {activeProduct.description}
                  </p>

                  {/* Sizing selection */}
                  <div className="mt-5">
                    <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block mb-2">SELECT FIT / SIZING</span>
                    <div className="flex gap-2">
                      {activeProduct.sizes.map((sz) => (
                        <motion.button
                          key={sz}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setProductSize(sz)}
                          className={`w-10 h-10 rounded-xl text-xs font-semibold border transition-all ${
                            productSize === sz 
                              ? 'border-black bg-black text-white' 
                              : 'border-neutral-150 bg-white text-neutral-700 hover:border-neutral-300'
                          }`}
                        >
                          {sz}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Boutique Summary Box */}
                  <motion.div 
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => { setSelectedBoutiqueId(activeProduct.boutiqueId); navigateTo('boutique_profile'); }}
                    className="p-3 bg-neutral-50 rounded-2xl border border-neutral-100 flex items-center justify-between mt-6 cursor-pointer hover:border-neutral-200"
                  >
                    <div className="flex items-center gap-3">
                      <img src={BOUTIQUES.find(b => b.id === activeProduct.boutiqueId)?.logo} className="w-10 h-10 rounded-full object-cover" />
                      <div>
                        <div className="flex items-center gap-1">
                          <span className="text-xs font-bold text-neutral-800">{activeProduct.boutiqueName}</span>
                          <CheckCircle className="w-3 h-3 text-[#2E8B57] fill-current" />
                        </div>
                        <span className="text-[9px] text-neutral-400 font-mono">SoHo Manhattan • Active now</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-neutral-300" />
                  </motion.div>

                  {/* Boutique Location Showroom Map */}
                  {renderMiniMap(BOUTIQUES.find(b => b.id === activeProduct.boutiqueId) || activeBoutique)}

                  {/* Dynamic Recommendation Carousels */}
                  {renderHorizontalProductList("Similar Products", similarProducts)}
                  {renderHorizontalProductList("More From This Boutique", moreFromBoutique)}
                  {renderHorizontalProductList("Recommended For You", recommendedProducts)}

                  {/* Actions buttons */}
                  <div className="mt-6">
                    <motion.button 
                      whileTap={{ scale: 0.96 }}
                      onClick={() => handleDirectProductMessage(activeProduct)}
                      className="w-full bg-black text-white hover:bg-neutral-900 text-xs font-semibold tracking-wider uppercase py-3.5 rounded-full flex items-center justify-center gap-2"
                    >
                      <span>Inquire & Message Boutique</span>
                      <span className="w-1.5 h-1.5 bg-[#2E8B57] rounded-full animate-ping"></span>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* MESSAGING CHAT VIEW */}
            {screen === 'chat' && (
              <motion.div 
                key="chat"
                {...screenTransition}
                className="flex-1 flex flex-col overflow-hidden bg-white pb-16"
              >
                
                {/* Chat Header selector */}
                {activeChatBoutiqueId ? (
                  /* Active conversation channel header */
                  <div className="p-3 border-b border-neutral-100 flex items-center justify-between bg-neutral-50/50 shrink-0">
                    <div className="flex items-center gap-2.5">
                      <motion.button 
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setActiveChatBoutiqueId(null)} 
                        className="p-1 rounded-full hover:bg-neutral-150"
                      >
                        <ChevronLeft className="w-4 h-4 text-neutral-800" />
                      </motion.button>
                      <img src={BOUTIQUES.find(b => b.id === activeChatBoutiqueId)?.logo} className="w-8 h-8 rounded-full object-cover" />
                      <div>
                        <div className="flex items-center gap-1">
                          <span className="text-xs font-bold text-neutral-850">{BOUTIQUES.find(b => b.id === activeChatBoutiqueId)?.name}</span>
                          <CheckCircle className="w-2.5 h-2.5 text-[#2E8B57] fill-current" />
                        </div>
                        <span className="text-[8px] font-mono text-emerald-500 block uppercase font-bold tracking-wider">★ Active online</span>
                      </div>
                    </div>

                    <motion.button 
                      whileTap={{ scale: 0.95 }}
                      onClick={() => { setSelectedBoutiqueId(activeChatBoutiqueId); navigateTo('boutique_profile'); }}
                      className="bg-black text-white px-2.5 py-1 rounded-full text-[9px] font-bold uppercase"
                    >
                      Store
                    </motion.button>
                  </div>
                ) : (
                  /* Active conversation directories list */
                  <div className="p-4 border-b border-neutral-100 bg-white shrink-0">
                    <h2 className="text-sm font-bold tracking-wider uppercase text-neutral-500 font-mono">Boutique Conversations</h2>
                  </div>
                )}

                {/* Message Body lists */}
                {activeChatBoutiqueId ? (
                  /* Live conversation thread scrolling area */
                  <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-neutral-50/50 flex flex-col">
                    
                    {chats.find(c => c.boutiqueId === activeChatBoutiqueId)?.messages.map((msg) => {
                      const isUser = msg.senderId === 'user';
                      return (
                        <motion.div 
                          key={msg.id}
                          initial={{ opacity: 0, y: 8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{ duration: 0.2 }}
                          className={`flex flex-col max-w-[85%] ${isUser ? 'self-end' : 'self-start'}`}
                        >
                          {/* Story Reply visual Anchor context */}
                          {msg.storyReplyId && msg.storyReplyImage && (
                            <div className="bg-white rounded-t-xl border-x border-t border-neutral-200 p-1.5 flex items-center gap-2 text-[10px] mb-[-1px] text-neutral-500">
                              <img src={msg.storyReplyImage} className="w-7 h-10 object-cover rounded" />
                              <div>
                                <span className="font-semibold text-neutral-700 block">Replied to story</span>
                                <span className="text-[8px] line-clamp-1">Inquiry for boutique apparel</span>
                              </div>
                            </div>
                          )}

                          {/* Product visual card contextual anchor */}
                          {msg.productCard && (
                            <div className="bg-white rounded-t-xl border-x border-t border-neutral-150 p-2 flex items-center gap-2.5 mb-[-1px] shadow-2xs">
                              <img src={msg.productCard.image} className="w-8 h-10 object-cover rounded-md" />
                              <div>
                                <span className="text-[10px] font-bold text-neutral-900 block line-clamp-1">{msg.productCard.name}</span>
                                <span className="text-[9px] font-semibold text-[#2E8B57] font-mono">${msg.productCard.price}</span>
                              </div>
                            </div>
                          )}

                          {/* Main Text message body */}
                          <div 
                            className={`p-3 text-xs leading-relaxed ${
                              isUser 
                                ? 'bg-neutral-950 text-white rounded-2xl rounded-br-none shadow-xs' 
                                : 'bg-white text-neutral-800 border border-neutral-100 rounded-2xl rounded-bl-none shadow-2xs'
                            }`}
                          >
                            {msg.text}
                          </div>
                          
                          <span className="text-[8px] font-mono text-neutral-400 mt-1 self-end">{msg.timestamp}</span>
                        </motion.div>
                      );
                    })}

                  </div>
                ) : (
                  /* Standard List directory views */
                  <div className="flex-1 overflow-y-auto divide-y divide-neutral-100">
                    {chats.map((chat) => (
                      <motion.div 
                        key={chat.boutiqueId}
                        whileHover={{ backgroundColor: '#F9F9F9' }}
                        whileTap={{ scale: 0.99 }}
                        onClick={() => setActiveChatBoutiqueId(chat.boutiqueId)}
                        className="p-4 flex items-center justify-between hover:bg-neutral-50 cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <img src={chat.boutiqueLogo} className="w-11 h-11 rounded-full object-cover shrink-0" />
                          <div>
                            <div className="flex items-center gap-1">
                              <span className="text-xs font-bold text-neutral-900">{chat.boutiqueName}</span>
                              {chat.isVerified && <CheckCircle className="w-3 h-3 text-[#2E8B57] fill-current" />}
                            </div>
                            <p className="text-[10px] text-neutral-500 line-clamp-1 mt-0.5 leading-relaxed">{chat.lastMessage}</p>
                          </div>
                        </div>

                        <div className="flex flex-col items-end gap-1.5 shrink-0">
                          <span className="text-[8px] font-mono text-neutral-400">{chat.lastMessageTime}</span>
                          {chat.unreadCount > 0 && (
                            <span className="w-2.5 h-2.5 bg-[#2E8B57] rounded-full animate-pulse"></span>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}

                {/* Live Message inputs */}
                {activeChatBoutiqueId && (
                  <div className="p-3 border-t border-neutral-150 bg-white flex items-center gap-2 shrink-0">
                    <input 
                      type="text" 
                      placeholder="Type a message or size inquiry..." 
                      value={messagesInput}
                      onChange={(e) => setMessagesInput(e.target.value)}
                      onKeyDown={(e) => { if (e.key === 'Enter') handleSendMessage(); }}
                      className="flex-1 px-4 py-2 bg-neutral-50 border border-neutral-150 rounded-full text-xs text-neutral-800 focus:outline-none focus:border-neutral-200 transition-colors"
                    />
                    <motion.button 
                      whileTap={{ scale: 0.9 }}
                      onClick={handleSendMessage}
                      className="p-2 rounded-full bg-black text-white hover:bg-neutral-900"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </motion.button>
                  </div>
                )}

              </motion.div>
            )}

            {/* WISHLIST VIEW (Saves + Curated board groupings) */}
            {screen === 'wishlist' && (
              <motion.div 
                key="wishlist"
                {...screenTransition}
                className="flex-1 flex flex-col overflow-y-auto bg-white pb-16"
              >
                <div className="p-4 border-b border-neutral-100 bg-white">
                  <h2 className="text-sm font-bold tracking-wider uppercase text-neutral-500 font-mono">My Saved Wardrobe</h2>
                </div>

                {wishlist.length === 0 ? (
                  <div className="m-auto p-6 text-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-neutral-50 border border-neutral-100 flex items-center justify-center mx-auto text-neutral-400">
                      <Heart className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-neutral-800">Your Wishlist is Empty</h3>
                      <p className="text-[10px] text-neutral-400 mt-1 max-w-[180px] mx-auto leading-normal">Save items while browsing boutique catalogs to reference them later.</p>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 space-y-5">
                    {/* Collection Custom Folder cards */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[9px] font-mono uppercase text-neutral-400">CURATED BOARDS</span>
                        <motion.button 
                          whileTap={{ scale: 0.96 }}
                          className="text-[9px] font-semibold text-[#2E8B57] uppercase font-mono flex items-center gap-0.5"
                        >
                          <Plus className="w-3 h-3" /> Create Board
                        </motion.button>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <motion.div 
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.98 }}
                          className="border border-neutral-100 rounded-2xl p-3 bg-neutral-50/50 flex flex-col justify-between aspect-square cursor-pointer"
                        >
                          <div className="grid grid-cols-2 gap-1 h-14 rounded-lg overflow-hidden bg-neutral-200">
                            <img src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=50&h=50" className="w-full h-full object-cover" />
                            <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=50&h=50" className="w-full h-full object-cover" />
                          </div>
                          <div className="mt-2">
                            <span className="text-xs font-bold text-neutral-850">Summer Minimalist</span>
                            <span className="text-[9px] text-neutral-400 block font-mono">2 ITEMS</span>
                          </div>
                        </motion.div>

                        <motion.div 
                          whileTap={{ scale: 0.98 }}
                          className="border border-neutral-100 rounded-2xl p-3 bg-neutral-50/50 flex flex-col justify-between aspect-square opacity-60 cursor-pointer"
                        >
                          <div className="h-14 rounded-lg bg-neutral-100 border border-dashed border-neutral-200 flex items-center justify-center">
                            <Plus className="w-4 h-4 text-neutral-400" />
                          </div>
                          <div className="mt-2">
                            <span className="text-xs font-bold text-neutral-850">Custom Drafts</span>
                            <span className="text-[9px] text-neutral-400 block font-mono">0 ITEMS</span>
                          </div>
                        </motion.div>
                      </div>
                    </div>

                    {/* Single liked items lists */}
                    <div className="space-y-3">
                      <span className="text-[9px] font-mono uppercase text-neutral-400 block">ALL SAVED ITEMS</span>
                      
                      {wishlist.map((wId) => {
                        const prod = PRODUCTS.find(p => p.id === wId);
                        if (!prod) return null;
                        return (
                          <motion.div 
                            key={prod.id}
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.99 }}
                            onClick={() => { setSelectedProductId(prod.id); navigateTo('product_details'); }}
                            className="bg-neutral-50/50 rounded-xl p-2.5 border border-neutral-100 flex items-center justify-between gap-3 cursor-pointer hover:border-neutral-200 shadow-3xs"
                          >
                            <div className="flex items-center gap-3">
                              <img src={prod.images[0]} className="w-10 h-12 object-cover rounded-lg" />
                              <div>
                                <span className="text-xs font-bold text-neutral-900 block line-clamp-1">{prod.name}</span>
                                <span className="text-[10px] font-bold text-[#2E8B57] font-mono mt-0.5 block">${prod.price}</span>
                              </div>
                            </div>

                            <motion.button 
                              whileHover={{ scale: 1.1, color: '#EF4444' }}
                              whileTap={{ scale: 0.8 }}
                              onClick={(e) => { e.stopPropagation(); toggleWishlist(prod.id); }}
                              className="text-neutral-300 hover:text-red-500 p-1 rounded"
                            >
                              <X className="w-4 h-4" />
                            </motion.button>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                )}

              </motion.div>
            )}

            {/* NOTIFICATIONS VIEW */}
            {screen === 'notifications' && (
              <div className="flex-1 flex flex-col overflow-y-auto bg-white animate-fade-in pb-16">
                <div className="p-4 border-b border-neutral-100 bg-white flex items-center justify-between shrink-0">
                  <h2 className="text-sm font-bold tracking-wider uppercase text-neutral-500 font-mono">Alerts & Notifications</h2>
                  <button onClick={() => setNotifications([])} className="text-[10px] text-neutral-400 hover:text-neutral-700">Clear All</button>
                </div>

                {notifications.length === 0 ? (
                  <div className="m-auto text-center space-y-3">
                    <div className="w-12 h-12 rounded-full bg-neutral-50 border border-neutral-100 flex items-center justify-center mx-auto text-neutral-400">
                      <Bell className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] text-neutral-400 block">No new alerts</span>
                  </div>
                ) : (
                  <div className="divide-y divide-neutral-100">
                    {notifications.map((n) => (
                      <div 
                        key={n.id} 
                        onClick={() => {
                          if (n.type === 'message' && n.boutiqueId) {
                            setActiveChatBoutiqueId(n.boutiqueId);
                            navigateTo('chat');
                          } else if (n.productId) {
                            setSelectedProductId(n.productId);
                            navigateTo('product_details');
                          }
                        }}
                        className={`p-4 flex gap-3.5 hover:bg-neutral-50/50 cursor-pointer transition-colors ${
                          n.isUnread ? 'bg-[#2E8B57]/5' : ''
                        }`}
                      >
                        {n.boutiqueLogo ? (
                          <img src={n.boutiqueLogo} className="w-9 h-9 rounded-full object-cover shrink-0" />
                        ) : (
                          <div className="w-9 h-9 rounded-full bg-neutral-100 flex items-center justify-center text-[#2E8B57]">
                            <Sparkles className="w-4 h-4" />
                          </div>
                        )}

                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-neutral-900">{n.title}</span>
                            <span className="text-[8px] font-mono text-neutral-400">{n.timestamp}</span>
                          </div>
                          <p className="text-[10px] text-neutral-500 mt-1 leading-relaxed">{n.body}</p>
                        </div>

                        {n.productImage && (
                          <img src={n.productImage} className="w-8 h-11 object-cover rounded-md shrink-0" />
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* PROFILE VIEW */}
            {screen === 'profile' && (
              <div className="flex-1 flex flex-col overflow-y-auto bg-white animate-fade-in pb-16">
                <div className="p-5 border-b border-neutral-100 flex flex-col items-center text-center">
                  <div className="w-20 h-20 rounded-full bg-neutral-100 border border-neutral-200 overflow-hidden relative">
                    <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150" className="w-full h-full object-cover" />
                  </div>
                  <h2 className="text-base font-bold text-neutral-900 mt-3">Aria Sterling</h2>
                  <span className="text-[10px] font-mono text-[#2E8B57]">MEMBER SINCE JUNE 2026</span>
                  
                  <p className="text-[11px] text-neutral-500 mt-2 max-w-[200px] leading-relaxed">Minimalist wardrobe enthusiast based in New York. Adore oversized layers.</p>
                </div>

                <div className="p-4 space-y-4">
                  {/* Preferences dashboard */}
                  <div>
                    <span className="text-[9px] font-mono uppercase text-neutral-400 block mb-2">My Style Blueprint</span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedInterests.map((interest) => (
                        <span key={interest} className="px-2.5 py-1 rounded-full bg-neutral-100 text-[10px] text-neutral-700 font-semibold uppercase tracking-wide">{interest}</span>
                      ))}
                      <button 
                        onClick={() => navigateTo('onboarding_interests')}
                        className="px-2.5 py-1 rounded-full bg-black text-white text-[10px] font-bold uppercase tracking-wide"
                      >
                        + Edit
                      </button>
                    </div>
                  </div>

                  {/* Settings directories */}
                  <div className="space-y-1 pt-2 border-t border-neutral-100">
                    <button 
                      onClick={() => navigateTo('settings')}
                      className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-neutral-50 text-left text-xs"
                    >
                      <span className="text-neutral-700 font-medium">Boutique & Account Settings</span>
                      <ChevronRight className="w-4 h-4 text-neutral-400" />
                    </button>
                    <button 
                      onClick={() => navigateTo('wishlist')}
                      className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-neutral-50 text-left text-xs"
                    >
                      <span className="text-neutral-700 font-medium">Saved Collection Boards</span>
                      <ChevronRight className="w-4 h-4 text-neutral-400" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* SETTINGS VIEW */}
            {screen === 'settings' && (
              <div className="flex-1 flex flex-col bg-[#F8F8F8] animate-fade-in pb-16 overflow-hidden">
                {/* Header */}
                <div className="p-4 border-b border-neutral-100 flex items-center gap-2 bg-white shrink-0">
                  <button 
                    onClick={() => {
                      if (settingsSubScreen) {
                        setSettingsSubScreen(null);
                      } else {
                        navigateBack();
                      }
                    }} 
                    className="p-1 rounded-full hover:bg-neutral-100"
                  >
                    <ChevronLeft className="w-4 h-4 text-neutral-800" />
                  </button>
                  <h2 className="text-xs font-display font-bold tracking-wider uppercase text-neutral-900">
                    {settingsSubScreen ? settingsSubScreen.replace('_', ' ') : userRole === 'boutique' ? 'Seller Command Center' : 'Account & Preferences'}
                  </h2>
                </div>

                {/* TOAST OVERLAY INSIDE SETTINGS */}
                {successToast && (
                  <div className="mx-4 mt-2 p-2.5 bg-emerald-600 text-white text-[10px] font-semibold rounded-lg shadow-sm text-center animate-bounce shrink-0">
                    {successToast}
                  </div>
                )}

                {/* ----------------- BOUTIQUE SELLER DASHBOARD ----------------- */}
                {userRole === 'boutique' && !settingsSubScreen && (
                  <div className="flex-1 flex flex-col overflow-hidden">
                    {/* Boutique verification status block */}
                    <div className="p-4 bg-white border-b border-neutral-100 flex items-center justify-between shrink-0">
                      <div className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-full bg-neutral-100 overflow-hidden border border-neutral-200">
                          <img src={BOUTIQUES[0].logo} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <div className="flex items-center gap-1">
                            <span className="text-xs font-bold text-neutral-900">{registeredBoutiqueName || 'Atelier Noir'}</span>
                            {verificationStatus === 'verified' && <CheckCircle className="w-3.5 h-3.5 text-[#2E8B57] fill-current" />}
                          </div>
                          <span className="text-[9px] font-mono text-[#2E8B57]">@{BOUTIQUES[0].username}</span>
                        </div>
                      </div>

                      {verificationStatus === 'verified' ? (
                        <span className="px-2 py-0.5 rounded text-[8px] font-mono uppercase bg-emerald-50 border border-emerald-200 text-emerald-600 font-bold">Verified Gold</span>
                      ) : verificationStatus === 'pending' ? (
                        <span className="px-2 py-0.5 rounded text-[8px] font-mono uppercase bg-amber-50 border border-amber-200 text-amber-600 font-bold">Verification Pending</span>
                      ) : (
                        <button 
                          onClick={() => {
                            setVerificationStatus('pending');
                            setSuccessToast('Verification documents submitted to Admin Panel!');
                            // Dispatch custom event to sync with DesignSystemPanel
                            window.dispatchEvent(new CustomEvent('boutique-verify-submitted', {
                              detail: { name: registeredBoutiqueName || 'Atelier Noir', govId: 'Gov_ID_Atelier.pdf', licence: 'Retail_Licence_2026.pdf', facePic: 'Selfie_Biometrics.jpg' }
                            }));
                          }}
                          className="px-2 py-1 bg-[#2E8B57] hover:bg-[#256f45] text-white text-[9px] font-bold rounded-md transition-colors font-sans uppercase"
                        >
                          Apply Gold Badge
                        </button>
                      )}
                    </div>

                    {/* Pro Dashboard Tabs bar */}
                    <div className="bg-white border-b border-neutral-100 flex justify-between p-1 shrink-0">
                      {[
                        { id: 'analytics', icon: BarChart3, label: 'Analytics' },
                        { id: 'profile', icon: User, label: 'Showroom' },
                        { id: 'content', icon: Layers, label: 'Content' },
                        { id: 'business', icon: CreditCard, label: 'Business' },
                        { id: 'settings', icon: Settings, label: 'Preferences' }
                      ].map((tab) => {
                        const Icon = tab.icon;
                        const isActive = boutiqueDashboardTab === tab.id;
                        return (
                          <button
                            key={tab.id}
                            onClick={() => setBoutiqueDashboardTab(tab.id as any)}
                            className={`flex-1 py-2 flex flex-col items-center gap-0.5 rounded-lg transition-colors ${
                              isActive ? 'bg-[#2E8B57]/10 text-[#2E8B57]' : 'text-neutral-400 hover:text-neutral-700'
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5" />
                            <span className="text-[8px] font-bold font-sans uppercase tracking-wider">{tab.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Content Views */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                      
                      {/* 1. ANALYTICS VIEW */}
                      {boutiqueDashboardTab === 'analytics' && (
                        <div className="space-y-4 animate-fade-in">
                          <div className="grid grid-cols-2 gap-2.5">
                            <div className="bg-white p-3 rounded-xl border border-neutral-150">
                              <span className="text-[9px] font-mono text-neutral-400 block uppercase">Total Impressions</span>
                              <span className="text-base font-bold text-neutral-900 block mt-0.5">14,240</span>
                              <span className="text-[8px] font-semibold text-emerald-600 font-mono mt-0.5 block">▲ +12.4% this wk</span>
                            </div>
                            <div className="bg-white p-3 rounded-xl border border-neutral-150">
                              <span className="text-[9px] font-mono text-neutral-400 block uppercase">Story Likes</span>
                              <span className="text-base font-bold text-neutral-900 block mt-0.5">1,820</span>
                              <span className="text-[8px] font-semibold text-emerald-600 font-mono mt-0.5 block">▲ +8.3% this wk</span>
                            </div>
                            <div className="bg-white p-3 rounded-xl border border-neutral-150">
                              <span className="text-[9px] font-mono text-neutral-400 block uppercase">Inquiry Rate</span>
                              <span className="text-base font-bold text-neutral-900 block mt-0.5">4.2%</span>
                              <span className="text-[8px] font-semibold text-emerald-600 font-mono mt-0.5 block">▲ +1.1% conversion</span>
                            </div>
                            <div className="bg-white p-3 rounded-xl border border-neutral-150">
                              <span className="text-[9px] font-mono text-neutral-400 block uppercase">Follower Growth</span>
                              <span className="text-base font-bold text-neutral-900 block mt-0.5">412 new</span>
                              <span className="text-[8px] font-semibold text-emerald-600 font-mono mt-0.5 block">▲ +22.0% expansion</span>
                            </div>
                          </div>

                          {/* Interactive Traffic Visualizer */}
                          <div className="bg-white p-4 rounded-xl border border-neutral-150 space-y-3">
                            <div className="flex justify-between items-center">
                              <span className="text-[9px] font-mono text-neutral-400 uppercase font-bold">Showroom Traffic (Daily)</span>
                              <span className="text-[8px] font-mono bg-neutral-100 text-neutral-600 px-2 py-0.5 rounded-full">Week 27</span>
                            </div>
                            {/* SVG Mini bar graphs */}
                            <div className="h-24 flex items-end justify-between pt-2">
                              {[
                                { day: 'Mon', h: '35%', v: '1.2K' },
                                { day: 'Tue', h: '55%', v: '1.8K' },
                                { day: 'Wed', h: '42%', v: '1.4K' },
                                { day: 'Thu', h: '70%', v: '2.4K' },
                                { day: 'Fri', h: '88%', v: '3.1K' },
                                { day: 'Sat', h: '95%', v: '3.4K' },
                                { day: 'Sun', h: '60%', v: '2.0K' }
                              ].map((bar) => (
                                <div key={bar.day} className="flex flex-col items-center gap-1.5 flex-1 group cursor-pointer">
                                  <span className="text-[7px] font-mono text-neutral-400 opacity-0 group-hover:opacity-100 transition-opacity bg-neutral-900 text-white px-1 rounded absolute -translate-y-6">{bar.v}</span>
                                  <div style={{ height: bar.h }} className="w-3.5 bg-[#2E8B57]/30 group-hover:bg-[#2E8B57] rounded-sm transition-all duration-300"></div>
                                  <span className="text-[8px] font-mono text-neutral-500">{bar.day}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* 2. PROFILE VIEW */}
                      {boutiqueDashboardTab === 'profile' && (
                        <div className="bg-white p-4 rounded-xl border border-neutral-150 space-y-4 animate-fade-in">
                          <span className="text-[9px] font-mono text-neutral-400 uppercase font-bold block border-b border-neutral-100 pb-1.5">Manage Showroom Profile</span>
                          
                          <div className="space-y-3">
                            <div>
                              <label className="text-[9px] font-semibold text-neutral-400 uppercase tracking-wider block mb-1">Display Name</label>
                              <input 
                                type="text" 
                                value={registeredBoutiqueName || 'Atelier Noir'} 
                                onChange={(e) => setRegisteredBoutiqueName(e.target.value)}
                                className="w-full px-3 py-2 rounded-lg border border-neutral-150 text-xs text-neutral-800 focus:outline-none focus:border-neutral-300"
                              />
                            </div>

                            <div>
                              <label className="text-[9px] font-semibold text-neutral-400 uppercase tracking-wider block mb-1">Showroom Bio</label>
                              <textarea 
                                rows={2}
                                defaultValue={BOUTIQUES[0].bio}
                                className="w-full px-3 py-2 rounded-lg border border-neutral-150 text-xs text-neutral-800 focus:outline-none focus:border-neutral-300"
                              />
                            </div>

                            <div>
                              <label className="text-[9px] font-semibold text-neutral-400 uppercase tracking-wider block mb-1">Primary Category *</label>
                              <select 
                                value={boutiquePrimaryCategory}
                                onChange={(e) => {
                                  setBoutiquePrimaryCategory(e.target.value);
                                  BOUTIQUES[0].primaryCategory = e.target.value; // Sync to static data record
                                }}
                                className="w-full px-3 py-2 rounded-lg border border-neutral-150 text-xs text-neutral-800 focus:outline-none bg-white font-sans"
                              >
                                {["Women's Fashion", "Men's Fashion", "Kids", "Unisex", "Shoes", "Bags", "Accessories", "Luxury", "Sportswear", "Tailoring"].map((cat) => (
                                  <option key={cat} value={cat}>{cat}</option>
                                ))}
                              </select>
                            </div>

                            <div>
                              <label className="text-[9px] font-semibold text-neutral-400 uppercase tracking-wider block mb-1">Showroom Location Coordinates</label>
                              <div className="grid grid-cols-2 gap-2">
                                <div className="px-3 py-2 bg-neutral-50 rounded-lg text-[10px] font-mono text-neutral-500">Lat: 40.7233° N</div>
                                <div className="px-3 py-2 bg-neutral-50 rounded-lg text-[10px] font-mono text-neutral-500">Lng: -74.0030° W</div>
                              </div>
                            </div>

                            <button 
                              onClick={() => setSuccessToast('Showroom profile details updated!')}
                              className="w-full py-2.5 bg-black text-white hover:bg-neutral-900 text-xs font-semibold rounded-lg tracking-wider uppercase transition-colors text-center"
                            >
                              Save Showroom Details
                            </button>
                          </div>
                        </div>
                      )}

                      {/* 3. CONTENT VIEW */}
                      {boutiqueDashboardTab === 'content' && (
                        <div className="space-y-4 animate-fade-in">
                          
                          {/* Live Story Publisher */}
                          <div className="bg-white p-4 rounded-xl border border-neutral-150 space-y-3">
                            <span className="text-[9px] font-mono text-neutral-400 uppercase font-bold block border-b border-neutral-100 pb-1.5">Publish Live Story Update</span>
                            <div className="space-y-2">
                              <label className="text-[9px] font-semibold text-neutral-400 uppercase tracking-wider block">Unsplash Image URL</label>
                              <div className="flex gap-1.5">
                                <input 
                                  type="text" 
                                  placeholder="e.g. https://images.unsplash.com/..." 
                                  value={newStoryImage}
                                  onChange={(e) => setNewStoryImage(e.target.value)}
                                  className="flex-1 px-3 py-2 rounded-lg border border-neutral-150 text-xs text-neutral-800 focus:outline-none"
                                />
                                <button 
                                  onClick={() => {
                                    // Set default aesthetic placeholder
                                    setNewStoryImage('https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=600');
                                  }}
                                  className="px-2 py-1 bg-neutral-100 rounded-md text-[9px] font-bold text-neutral-600 uppercase border border-neutral-200"
                                >
                                  Preset
                                </button>
                              </div>
                              <button 
                                onClick={() => {
                                  if (!newStoryImage) return;
                                  const newStory: Story = {
                                    id: 'story_sim_' + Date.now(),
                                    boutiqueId: 'b1',
                                    boutiqueName: registeredBoutiqueName || 'Atelier Noir',
                                    boutiqueLogo: BOUTIQUES[0].logo,
                                    imageUrl: newStoryImage,
                                    timestamp: 'Just now',
                                    likesCount: 0
                                  };
                                  STORIES.unshift(newStory); // prepends to story feed
                                  setSimulatedStories([newStory, ...simulatedStories]);
                                  setNewStoryImage('');
                                  setSuccessToast('New story published instantly to the top feed!');
                                }}
                                className="w-full py-2 bg-[#2E8B57] hover:bg-[#256f45] text-white text-[10px] font-bold uppercase rounded-lg transition-colors"
                              >
                                Publish to Story Feed
                              </button>
                            </div>
                          </div>

                          {/* Sim adding new catalog clothing product */}
                          <div className="bg-white p-4 rounded-xl border border-neutral-150 space-y-3">
                            <span className="text-[9px] font-mono text-neutral-400 uppercase font-bold block border-b border-neutral-100 pb-1.5">Simulate Custom Product Drops</span>
                            <div className="space-y-2.5">
                              <div>
                                <label className="text-[9px] text-neutral-400 uppercase tracking-wider block mb-0.5">Product Title *</label>
                                <input 
                                  type="text" 
                                  placeholder="e.g. Silk Wrap Midi Dress" 
                                  value={newProdName}
                                  onChange={(e) => setNewProdName(e.target.value)}
                                  className="w-full px-3 py-2 rounded-lg border border-neutral-150 text-xs text-neutral-800 focus:outline-none"
                                />
                              </div>

                              <div className="grid grid-cols-2 gap-2">
                                <div>
                                  <label className="text-[9px] text-neutral-400 uppercase block mb-0.5">Price (USD) *</label>
                                  <input 
                                    type="number" 
                                    placeholder="220" 
                                    value={newProdPrice}
                                    onChange={(e) => setNewProdPrice(e.target.value)}
                                    className="w-full px-3 py-2 rounded-lg border border-neutral-150 text-xs text-neutral-800 focus:outline-none"
                                  />
                                </div>
                                <div>
                                  <label className="text-[9px] text-neutral-400 uppercase block mb-0.5">Category</label>
                                  <select 
                                    value={newProdCategory}
                                    onChange={(e) => setNewProdCategory(e.target.value)}
                                    className="w-full px-3 py-2 rounded-lg border border-neutral-150 text-xs text-neutral-800 focus:outline-none bg-white font-sans"
                                  >
                                    {["Women's Fashion", "Men's Fashion", "Shoes", "Bags", "Accessories"].map((cat) => (
                                      <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                  </select>
                                </div>
                              </div>

                              <div>
                                <label className="text-[9px] text-neutral-400 uppercase block mb-0.5">Material Description</label>
                                <textarea 
                                  rows={2}
                                  placeholder="Pure high-grade lightweight drape silk yarn..." 
                                  value={newProdDesc}
                                  onChange={(e) => setNewProdDesc(e.target.value)}
                                  className="w-full px-3 py-2 rounded-lg border border-neutral-150 text-xs text-neutral-800 focus:outline-none"
                                />
                              </div>

                              <button 
                                onClick={() => {
                                  if (!newProdName || !newProdPrice) {
                                    setSuccessToast('Please fill out Name and Price.');
                                    return;
                                  }
                                  const customProduct: Product = {
                                    id: 'p_sim_' + Date.now(),
                                    name: newProdName,
                                    price: parseFloat(newProdPrice) || 120,
                                    description: newProdDesc || 'Premium clothing designed for lightweight luxury, ethical construction.',
                                    images: ['https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=400'],
                                    sizes: ['S', 'M', 'L'],
                                    colors: ['Off-White', 'Black'],
                                    boutiqueId: 'b1',
                                    boutiqueName: registeredBoutiqueName || 'Atelier Noir',
                                    category: newProdCategory,
                                    rating: 5.0,
                                    ratingCount: 1,
                                    reviews: [],
                                    isAvailable: true
                                  };
                                  PRODUCTS.unshift(customProduct); // inserts at top of general feeds!
                                  setSimulatedProducts([customProduct, ...simulatedProducts]);
                                  setNewProdName('');
                                  setNewProdPrice('');
                                  setNewProdDesc('');
                                  setSuccessToast('Product drop published successfully to home feed!');
                                }}
                                className="w-full py-2.5 bg-black hover:bg-neutral-900 text-white text-[10px] font-bold uppercase rounded-lg transition-colors"
                              >
                                Publish Drop to Showroom Shelf
                              </button>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* 4. BUSINESS & PLAN VIEW */}
                      {boutiqueDashboardTab === 'business' && (
                        <div className="bg-white p-4 rounded-xl border border-neutral-150 space-y-4 animate-fade-in">
                          <span className="text-[9px] font-mono text-neutral-400 uppercase font-bold block border-b border-neutral-100 pb-1.5">Boutique Business Plan</span>
                          
                          <div className="space-y-3 text-xs">
                            <div className="flex justify-between">
                              <span className="text-neutral-400">Pro Showroom Tier Rate:</span>
                              <span className="font-bold text-[#2E8B57]">$49.00 / mo</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-neutral-400">Days Remaining:</span>
                              <span className={`font-mono font-bold ${daysRemaining > 5 ? 'text-emerald-600' : 'text-rose-600'}`}>{daysRemaining} Days</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-neutral-400">Subscription Status:</span>
                              <span className={`px-2 py-0.5 rounded text-[8px] font-mono uppercase font-bold ${
                                subscriptionStatus === 'active' ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' :
                                subscriptionStatus === 'grace_period' ? 'bg-amber-50 text-amber-600 border border-amber-200' :
                                'bg-rose-50 text-rose-600 border border-rose-200'
                              }`}>{subscriptionStatus.replace('_', ' ')}</span>
                            </div>

                            <div className="pt-2 border-t border-neutral-100">
                              <label className="text-[9px] font-mono text-neutral-400 uppercase block mb-1.5">RENEWAL PAYMENT GATEWAY</label>
                              <div className="grid grid-cols-3 gap-1.5 mb-3">
                                {(['MTN Mobile Money', 'Airtel Money', 'Bank'] as const).map((method) => (
                                  <button
                                    key={method}
                                    type="button"
                                    onClick={() => setPaymentMethod(method)}
                                    className={`py-1.5 rounded-lg border text-[8px] font-mono font-bold text-center transition-all ${
                                      paymentMethod === method 
                                        ? 'bg-neutral-900 text-white border-neutral-900' 
                                        : 'bg-white border-neutral-200 text-neutral-500 hover:bg-neutral-50'
                                    }`}
                                  >
                                    {method}
                                  </button>
                                ))}
                              </div>

                              <button 
                                onClick={() => {
                                  setDaysRemaining(30);
                                  setSubscriptionStatus('active');
                                  setSuccessToast('Renewal paid! Showroom access extended for 30 days.');
                                  window.dispatchEvent(new CustomEvent('boutique-subscription-paid', { detail: { paid: true } }));
                                }}
                                className="w-full py-2 bg-neutral-900 hover:bg-neutral-800 text-white text-[10px] font-bold uppercase rounded-lg transition-colors flex items-center justify-center gap-1.5"
                              >
                                <RefreshCw className="w-3 h-3 text-[#2E8B57]" />
                                Process subscription refill
                              </button>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* 5. PREFERENCES VIEW */}
                      {boutiqueDashboardTab === 'settings' && (
                        <div className="bg-white p-4 rounded-xl border border-neutral-150 space-y-4 animate-fade-in">
                          <span className="text-[9px] font-mono text-neutral-400 uppercase font-bold block border-b border-neutral-100 pb-1.5">Seller Settings</span>
                          
                          <div className="space-y-4 text-xs">
                            {/* Push notification settings */}
                            <div className="space-y-2">
                              <label className="text-[9px] text-neutral-400 uppercase font-bold tracking-wider">Push Config</label>
                              <div className="flex items-center justify-between">
                                <span className="text-neutral-700">Stock dropping alerts</span>
                                <input 
                                  type="checkbox" 
                                  checked={notifyNewStock} 
                                  onChange={(e) => setNotifyNewStock(e.target.checked)}
                                  className="accent-[#2E8B57] w-4 h-4 cursor-pointer"
                                />
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-neutral-700">Direct client chats</span>
                                <input 
                                  type="checkbox" 
                                  checked={notifyMessages} 
                                  onChange={(e) => setNotifyMessages(e.target.checked)}
                                  className="accent-[#2E8B57] w-4 h-4 cursor-pointer"
                                />
                              </div>
                            </div>

                            {/* Appearance Preset Selection (Included to satisfy original theme switching feature) */}
                            <div className="space-y-2 pt-2 border-t border-neutral-100">
                              <label className="text-[9px] text-neutral-400 uppercase font-bold tracking-wider block">Visual Theme Selector</label>
                              <div className="grid grid-cols-2 gap-1.5">
                                {['light', 'sand', 'forest', 'midnight'].map((themeName) => (
                                  <button
                                    key={themeName}
                                    onClick={() => setActiveTheme(themeName)}
                                    className={`p-2 rounded-lg border text-[10px] capitalize transition-all ${
                                      activeTheme === themeName 
                                        ? 'bg-neutral-900 text-white border-neutral-900 font-bold' 
                                        : 'bg-neutral-50 border-neutral-200 text-neutral-600'
                                    }`}
                                  >
                                    {themeName} theme
                                  </button>
                                ))}
                              </div>
                            </div>

                            {/* User Logout Button */}
                            <div className="pt-4 border-t border-neutral-100">
                              <button 
                                onClick={() => {
                                  setUserRole(null);
                                  setScreen('role_selection');
                                }}
                                className="w-full py-2.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg border border-red-200/50 font-mono font-bold uppercase tracking-wider text-center text-[10px] transition-colors"
                              >
                                Logout & Switch Roles
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* ----------------- BUYER CUSTOMER SETTINGS ----------------- */}
                {userRole !== 'boutique' && (
                  <div className="flex-1 flex flex-col overflow-y-auto p-4">
                    {/* MAIN SETTINGS MENU */}
                    {!settingsSubScreen ? (
                      <div className="space-y-5">
                        
                        {/* Profile Summary Badge Card */}
                        <div className="bg-white p-4 rounded-xl border border-neutral-150 flex items-center gap-3">
                          <div className="w-11 h-11 rounded-full bg-neutral-100 overflow-hidden border border-neutral-200">
                            <img src={buyerAvatar} className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <span className="text-xs font-bold text-neutral-900 block">{buyerName}</span>
                            <span className="text-[9px] font-mono text-neutral-400 block">@{buyerUsername}</span>
                            <span className="text-[9px] font-mono text-[#2E8B57] block mt-0.5 font-bold uppercase">Customer Account</span>
                          </div>
                        </div>

                        {/* Theme switching presets */}
                        <div className="space-y-2">
                          <span className="text-[9px] font-mono uppercase text-neutral-400 block font-bold tracking-wider">APPEARANCE THEME</span>
                          <div className="grid grid-cols-2 gap-1.5">
                            {[
                              { id: 'light', name: 'Clean Light' },
                              { id: 'sand', name: 'Sand Gold' },
                              { id: 'pearl', name: 'Pearl Minimal' },
                              { id: 'forest', name: 'Forest Green' }
                            ].map((preset) => (
                              <button
                                key={preset.id}
                                onClick={() => setActiveTheme(preset.id)}
                                className={`p-2.5 rounded-lg border text-[10px] flex items-center justify-between transition-all ${
                                  activeTheme === preset.id 
                                    ? 'bg-neutral-950 text-white border-neutral-950 font-bold' 
                                    : 'bg-white border-neutral-150 text-neutral-700 hover:bg-neutral-50'
                                }`}
                              >
                                <span>{preset.name}</span>
                                {activeTheme === preset.id && <Check className="w-3 h-3 text-[#2E8B57]" />}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Account configurations directory lists */}
                        <div className="space-y-1 bg-white rounded-xl border border-neutral-150 overflow-hidden divide-y divide-neutral-100">
                          {[
                            { id: 'edit_profile', label: 'Edit Profile Settings', desc: 'Username, phone, bio and password' },
                            { id: 'addresses', label: 'Saved Shipping Addresses', desc: 'Manage your local delivery coordinates' },
                            { id: 'following', label: 'Following Boutiques List', desc: 'Instantly follow or unfollow showrooms' },
                            { id: 'privacy', label: 'Privacy & Permissions', desc: 'Control visibility & geolocation approvals' },
                            { id: 'notifications', label: 'Push Notification Config', desc: 'Stock alerts, chat, story triggers' },
                            { id: 'language', label: 'Application Language', desc: 'Switch interface translations' },
                            { id: 'help', label: 'Help Desk & FAQ Center', desc: 'Answers to offline boutique reservations' },
                            { id: 'about', label: 'About, Terms & Disclosures', desc: 'System agreements and license declarations' }
                          ].map((item) => (
                            <button
                              key={item.id}
                              onClick={() => setSettingsSubScreen(item.id)}
                              className="w-full flex items-center justify-between p-3 hover:bg-neutral-50/75 text-left transition-colors"
                            >
                              <div>
                                <span className="text-xs font-bold text-neutral-800 block">{item.label}</span>
                                <span className="text-[9px] text-neutral-400 block mt-0.5 font-sans leading-relaxed">{item.desc}</span>
                              </div>
                              <ChevronRight className="w-4 h-4 text-neutral-300" />
                            </button>
                          ))}
                        </div>

                        {/* Account Logout Option */}
                        <div className="pt-2">
                          <button 
                            onClick={() => {
                              setUserRole(null);
                              setScreen('role_selection');
                            }}
                            className="w-full py-3 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl border border-red-150 font-mono font-bold uppercase tracking-wider text-center text-[10px] transition-colors"
                          >
                            Logout & Switch Roles
                          </button>
                        </div>
                      </div>
                    ) : (
                      /* ACTIVE SUBSCREENS FOR BUYERS */
                      <div className="space-y-4 animate-fade-in">
                        
                        {/* 1. EDIT PROFILE SUBSCREEN */}
                        {settingsSubScreen === 'edit_profile' && (
                          <div className="bg-white p-4 rounded-xl border border-neutral-150 space-y-4">
                            <div className="flex flex-col items-center gap-2 mb-2">
                              <div 
                                onClick={() => {
                                  const AVATARS_LIST = [
                                    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150',
                                    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150',
                                    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150',
                                    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150'
                                  ];
                                  const currentIndex = AVATARS_LIST.indexOf(buyerAvatar);
                                  const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % AVATARS_LIST.length;
                                  setBuyerAvatar(AVATARS_LIST[nextIndex]);
                                  setSuccessToast('Profile photo updated successfully!');
                                }}
                                className="w-16 h-16 rounded-full overflow-hidden border border-neutral-200 relative group cursor-pointer hover:ring-2 hover:ring-[#2E8B57]/50 transition-all"
                              >
                                <img src={buyerAvatar} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                  <Camera className="w-4 h-4 text-white" />
                                </div>
                              </div>
                              <span className="text-[9px] text-neutral-400">Tap avatar to change profile photo</span>
                            </div>

                            <div className="space-y-3">
                              <div>
                                <label className="text-[9px] font-semibold text-neutral-400 uppercase tracking-wider block mb-1">Full Name</label>
                                <input 
                                  type="text" 
                                  value={buyerName} 
                                  onChange={(e) => setBuyerName(e.target.value)}
                                  className="w-full px-3 py-2 rounded-lg border border-neutral-150 text-xs text-neutral-800 focus:outline-none focus:border-neutral-300"
                                />
                              </div>

                              <div>
                                <label className="text-[9px] font-semibold text-neutral-400 uppercase tracking-wider block mb-1">Username</label>
                                <input 
                                  type="text" 
                                  value={buyerUsername} 
                                  onChange={(e) => setBuyerUsername(e.target.value)}
                                  className="w-full px-3 py-2 rounded-lg border border-neutral-150 text-xs text-neutral-800 focus:outline-none focus:border-neutral-300"
                                />
                              </div>

                              <div>
                                <label className="text-[9px] font-semibold text-neutral-400 uppercase tracking-wider block mb-1">Email Address</label>
                                <input 
                                  type="email" 
                                  value={buyerEmail} 
                                  onChange={(e) => setBuyerEmail(e.target.value)}
                                  className="w-full px-3 py-2 rounded-lg border border-neutral-150 text-xs text-neutral-800 focus:outline-none focus:border-neutral-300"
                                />
                              </div>

                              <div>
                                <label className="text-[9px] font-semibold text-neutral-400 uppercase tracking-wider block mb-1">Phone Number</label>
                                <input 
                                  type="text" 
                                  value={buyerPhone} 
                                  onChange={(e) => setBuyerPhone(e.target.value)}
                                  className="w-full px-3 py-2 rounded-lg border border-neutral-150 text-xs text-neutral-800 focus:outline-none focus:border-neutral-300"
                                />
                              </div>

                              <div>
                                <label className="text-[9px] font-semibold text-neutral-400 uppercase tracking-wider block mb-1">Password</label>
                                <input 
                                  type="password" 
                                  value={buyerPassword} 
                                  onChange={(e) => setBuyerPassword(e.target.value)}
                                  className="w-full px-3 py-2 rounded-lg border border-neutral-150 text-xs text-neutral-800 focus:outline-none focus:border-neutral-300"
                                />
                              </div>

                              <div>
                                <label className="text-[9px] font-semibold text-neutral-400 uppercase tracking-wider block mb-1">Short Bio</label>
                                <textarea 
                                  rows={2}
                                  value={buyerBio} 
                                  onChange={(e) => setBuyerBio(e.target.value)}
                                  className="w-full px-3 py-2 rounded-lg border border-neutral-150 text-xs text-neutral-800 focus:outline-none focus:border-neutral-300"
                                />
                              </div>

                              <button 
                                onClick={() => {
                                  setSettingsSubScreen(null);
                                  setSuccessToast('Account profile details updated successfully!');
                                }}
                                className="w-full py-2.5 bg-black text-white hover:bg-neutral-900 text-xs font-semibold rounded-lg tracking-wider uppercase transition-colors text-center font-sans"
                              >
                                Save Profile Changes
                              </button>
                            </div>
                          </div>
                        )}

                        {/* 2. SAVED ADDRESSES SUBSCREEN */}
                        {settingsSubScreen === 'addresses' && (
                          <div className="bg-white p-4 rounded-xl border border-neutral-150 space-y-4">
                            <span className="text-[9px] font-mono text-neutral-400 uppercase font-bold block border-b border-neutral-100 pb-1.5">My Delivery Addresses</span>
                            
                            <div className="space-y-2">
                              {savedAddresses.map((addr, idx) => (
                                <div key={idx} className="p-3 bg-neutral-50 rounded-lg border border-neutral-100 flex items-center justify-between gap-3 text-xs">
                                  <div className="flex items-center gap-2 text-neutral-700 min-w-0">
                                    <MapPin className="w-3.5 h-3.5 text-[#2E8B57] shrink-0" />
                                    <span className="truncate leading-tight font-sans text-[11px]">{addr}</span>
                                  </div>
                                  <button 
                                    onClick={() => {
                                      setSavedAddresses(savedAddresses.filter((_, i) => i !== idx));
                                      setSuccessToast('Shipping address removed.');
                                    }}
                                    className="p-1 text-red-500 hover:bg-red-50 rounded-md shrink-0 transition-colors"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              ))}

                              {savedAddresses.length === 0 && (
                                <div className="text-center py-6 text-neutral-400 font-mono text-[10px]">No saved shipping addresses.</div>
                              )}
                            </div>

                            <div className="pt-2 border-t border-neutral-100 space-y-2">
                              <label className="text-[9px] text-neutral-400 uppercase font-bold tracking-wider">Add Shipping Destination</label>
                              <div className="flex gap-2">
                                <input 
                                  type="text" 
                                  placeholder="e.g. 52 Spring St, SoHo, NY 10012" 
                                  value={newAddressInput}
                                  onChange={(e) => setNewAddressInput(e.target.value)}
                                  className="flex-1 px-3 py-2 rounded-lg border border-neutral-150 text-xs text-neutral-800 focus:outline-none"
                                />
                                <button 
                                  onClick={() => {
                                    if (!newAddressInput) return;
                                    setSavedAddresses([...savedAddresses, newAddressInput]);
                                    setNewAddressInput('');
                                    setSuccessToast('Shipping address stored!');
                                  }}
                                  className="px-3 bg-black text-white hover:bg-neutral-900 rounded-lg text-xs font-bold font-sans uppercase"
                                >
                                  Store
                                </button>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* 3. FOLLOWING BOUTIQUES SUBSCREEN */}
                        {settingsSubScreen === 'following' && (
                          <div className="bg-white p-4 rounded-xl border border-neutral-150 space-y-4">
                            <span className="text-[9px] font-mono text-neutral-400 uppercase font-bold block border-b border-neutral-100 pb-1.5">Following Showrooms ({followedBoutiques.length})</span>
                            
                            <div className="space-y-2.5">
                              {followedBoutiques.map((bId) => {
                                const bInfo = BOUTIQUES.find(b => b.id === bId);
                                if (!bInfo) return null;
                                return (
                                  <div key={bId} className="flex items-center justify-between p-2 rounded-lg bg-neutral-50 border border-neutral-100">
                                    <div className="flex items-center gap-2.5 min-w-0">
                                      <img src={bInfo.logo} className="w-8 h-8 rounded-full object-cover shrink-0 border border-neutral-200" />
                                      <div className="min-w-0">
                                        <span className="text-xs font-bold text-neutral-800 block truncate">{bInfo.name}</span>
                                        <span className="text-[9px] text-neutral-400 block truncate font-mono">@{bInfo.username}</span>
                                      </div>
                                    </div>
                                    <button 
                                      onClick={() => {
                                        setFollowedBoutiques(followedBoutiques.filter(id => id !== bId));
                                        setSuccessToast(`Unfollowed ${bInfo.name}`);
                                      }}
                                      className="px-2.5 py-1 text-[9px] font-bold uppercase border border-neutral-300 text-neutral-500 rounded-md hover:bg-white transition-colors shrink-0"
                                    >
                                      Unfollow
                                    </button>
                                  </div>
                                );
                              })}

                              {followedBoutiques.length === 0 && (
                                <div className="text-center py-8 text-neutral-400 font-mono text-[10px]">You are not following any boutiques yet.</div>
                              )}
                            </div>
                          </div>
                        )}

                        {/* 4. PRIVACY SUBSCREEN */}
                        {settingsSubScreen === 'privacy' && (
                          <div className="bg-white p-4 rounded-xl border border-neutral-150 space-y-4">
                            <span className="text-[9px] font-mono text-neutral-400 uppercase font-bold block border-b border-neutral-100 pb-1.5">Privacy Settings</span>
                            
                            <div className="space-y-3.5 text-xs text-neutral-600">
                              <div className="flex items-start justify-between gap-4">
                                <div>
                                  <span className="text-neutral-800 font-bold block leading-tight">Public Profile Searchable</span>
                                  <span className="text-[9px] text-neutral-400 block mt-0.5 leading-normal">Allows boutiques to find your profile handle and showcase customer highlights.</span>
                                </div>
                                <input 
                                  type="checkbox" 
                                  checked={privacyPublic} 
                                  onChange={(e) => {
                                    setPrivacyPublic(e.target.checked);
                                    setSuccessToast(`Public profile ${e.target.checked ? 'enabled' : 'disabled'}`);
                                  }}
                                  className="accent-[#2E8B57] w-4.5 h-4.5 cursor-pointer shrink-0 mt-0.5"
                                />
                              </div>

                              <div className="flex items-start justify-between gap-4">
                                <div>
                                  <span className="text-neutral-800 font-bold block leading-tight">Share Saved Boards</span>
                                  <span className="text-[9px] text-neutral-400 block mt-0.5 leading-normal">Boutiques you follow can suggest custom sizing adjustments based on public wishlist pieces.</span>
                                </div>
                                <input 
                                  type="checkbox" 
                                  checked={privacyCollections} 
                                  onChange={(e) => {
                                    setPrivacyCollections(e.target.checked);
                                    setSuccessToast(`Collection board sharing ${e.target.checked ? 'enabled' : 'disabled'}`);
                                  }}
                                  className="accent-[#2E8B57] w-4.5 h-4.5 cursor-pointer shrink-0 mt-0.5"
                                />
                              </div>

                              <div className="flex items-start justify-between gap-4">
                                <div>
                                  <span className="text-neutral-800 font-bold block leading-tight">Authorize Geolocation Services</span>
                                  <span className="text-[9px] text-neutral-400 block mt-0.5 leading-normal">Provides distance tracking overlays between your device and local physical showrooms.</span>
                                </div>
                                <input 
                                  type="checkbox" 
                                  checked={privacyLocation} 
                                  onChange={(e) => {
                                    setPrivacyLocation(e.target.checked);
                                    setLocationApproved(e.target.checked);
                                    setSuccessToast(`Local tracking services ${e.target.checked ? 'enabled' : 'disabled'}`);
                                  }}
                                  className="accent-[#2E8B57] w-4.5 h-4.5 cursor-pointer shrink-0 mt-0.5"
                                />
                              </div>
                            </div>
                          </div>
                        )}

                        {/* 5. NOTIFICATIONS SUBSCREEN */}
                        {settingsSubScreen === 'notifications' && (
                          <div className="bg-white p-4 rounded-xl border border-neutral-150 space-y-4">
                            <span className="text-[9px] font-mono text-neutral-400 uppercase font-bold block border-b border-neutral-100 pb-1.5">Notification Preferences</span>
                            
                            <div className="space-y-3.5 text-xs text-neutral-600">
                              <div className="flex items-center justify-between">
                                <div>
                                  <span className="text-neutral-800 font-bold block">New Collection Drop Alerts</span>
                                  <span className="text-[9px] text-neutral-400">Instantly hear when your followed showrooms update inventory.</span>
                                </div>
                                <input 
                                  type="checkbox" 
                                  checked={notifyNewStock} 
                                  onChange={(e) => {
                                    setNotifyNewStock(e.target.checked);
                                    setSuccessToast(`Collection drops notifications ${e.target.checked ? 'activated' : 'muted'}`);
                                  }}
                                  className="accent-[#2E8B57] w-4 h-4 cursor-pointer"
                                />
                              </div>

                              <div className="flex items-center justify-between">
                                <div>
                                  <span className="text-neutral-800 font-bold block">Boutique Live Message Chats</span>
                                  <span className="text-[9px] text-neutral-400">Hear back instantly on booking custom offline reservations.</span>
                                </div>
                                <input 
                                  type="checkbox" 
                                  checked={notifyMessages} 
                                  onChange={(e) => {
                                    setNotifyMessages(e.target.checked);
                                    setSuccessToast(`Direct chats notifications ${e.target.checked ? 'activated' : 'muted'}`);
                                  }}
                                  className="accent-[#2E8B57] w-4 h-4 cursor-pointer"
                                />
                              </div>

                              <div className="flex items-center justify-between">
                                <div>
                                  <span className="text-neutral-800 font-bold block">Story Reply Activity alerts</span>
                                  <span className="text-[9px] text-neutral-400">Receive system logs when boutiques mention your inquiries.</span>
                                </div>
                                <input 
                                  type="checkbox" 
                                  checked={notifyStories} 
                                  onChange={(e) => {
                                    setNotifyStories(e.target.checked);
                                    setSuccessToast(`Stories activity notifications ${e.target.checked ? 'activated' : 'muted'}`);
                                  }}
                                  className="accent-[#2E8B57] w-4 h-4 cursor-pointer"
                                />
                              </div>
                            </div>
                          </div>
                        )}

                        {/* 6. LANGUAGE SUBSCREEN */}
                        {settingsSubScreen === 'language' && (
                          <div className="bg-white p-4 rounded-xl border border-neutral-150 space-y-4">
                            <span className="text-[9px] font-mono text-neutral-400 uppercase font-bold block border-b border-neutral-100 pb-1.5">Application Language</span>
                            
                            <div className="divide-y divide-neutral-100 text-xs">
                              {['English', 'Luganda (Uganda)', 'Swahili', 'French', 'Spanish', 'Japanese', 'German'].map((lang) => (
                                <button
                                  key={lang}
                                  onClick={() => {
                                    setActiveLanguage(lang);
                                    setSettingsSubScreen(null);
                                    setSuccessToast(`Application translation set to ${lang}`);
                                  }}
                                  className="w-full py-2.5 flex items-center justify-between text-left font-sans text-neutral-700 font-medium"
                                >
                                  <span>{lang}</span>
                                  {activeLanguage === lang && <Check className="w-4 h-4 text-[#2E8B57]" />}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* 7. HELP SUBSCREEN */}
                        {settingsSubScreen === 'help' && (
                          <div className="space-y-3">
                            <div className="bg-white p-4 rounded-xl border border-neutral-150 space-y-3">
                              <span className="text-[9px] font-mono text-neutral-400 uppercase font-bold block border-b border-neutral-100 pb-1.5">Help Desk & FAQs</span>
                              
                              <div className="space-y-2.5 text-xs leading-relaxed text-neutral-600">
                                <div>
                                  <strong className="text-neutral-800 text-[11px] block">How does offline reservation work?</strong>
                                  <p className="text-[10px] mt-0.5">Simply click "Reserve Offline" inside any apparel product page. This logs a booking request in our direct chat interface, letting you message sizing specifications directly to local tailors without processing client payments inside sandboxed frames.</p>
                                </div>
                                <div>
                                  <strong className="text-neutral-800 text-[11px] block">Are gold verified badges real?</strong>
                                  <p className="text-[10px] mt-0.5">Yes! All boutique owners with the Gold Verification Seal have uploaded verified government licenses audited on the Admin Web Dashboard.</p>
                                </div>
                              </div>
                            </div>

                            <div className="bg-white p-4 rounded-xl border border-neutral-150 space-y-2">
                              <span className="text-[9px] font-mono text-[#2E8B57] uppercase font-bold block">Open Support Ticket</span>
                              <textarea 
                                rows={2}
                                placeholder="Explain your inquiry details to our system administrators..."
                                className="w-full p-2 rounded-lg border border-neutral-150 text-xs text-neutral-800 focus:outline-none"
                              />
                              <button 
                                onClick={() => {
                                  setSettingsSubScreen(null);
                                  setSuccessToast('Support ticket filed successfully! Check notifications.');
                                }}
                                className="w-full py-2 bg-black text-white hover:bg-neutral-900 text-[10px] font-bold uppercase rounded-lg transition-colors font-sans"
                              >
                                Submit Support Ticket
                              </button>
                            </div>
                          </div>
                        )}

                        {/* 8. ABOUT SUBSCREEN */}
                        {settingsSubScreen === 'about' && (
                          <div className="bg-white p-4 rounded-xl border border-neutral-150 space-y-3 text-xs leading-relaxed text-neutral-500">
                            <span className="text-[9px] font-mono text-neutral-400 uppercase font-bold block border-b border-neutral-100 pb-1.5">Terms of Service & License</span>
                            <div className="h-44 overflow-y-auto pr-1 space-y-2 text-[10px] font-sans">
                              <p className="font-bold text-neutral-800">1. FashionHub General Platform Rules</p>
                              <p>Welcome to FashionHub, the social shopping platform connecting citizens directly with bespoke local boutiques. Our system acts solely as a virtual directory showcasing artisan clothing items. Sizing revisions, tailoring requests, and offline pickups are arranged exclusively through direct messenger agreements between shoppers and showroom retailers.</p>
                              <p className="font-bold text-neutral-800">2. Privacy & Data Collection</p>
                              <p>Our mobile emulator is sandboxed and secure. Real-world location permissions can be toggled inside settings, translating to distance meters relative to static East Coast coordinate grids. No data is shared with corporate advertisement networks.</p>
                              <p className="font-bold text-neutral-800">3. Verified Showroom Licences</p>
                              <p>Boutique accounts are subjected to gold verification standards. Any uploaded documents can be processed, reviewed, approved, or reset directly through the Admin Console inside the Figma Specification Design System panel.</p>
                            </div>
                          </div>
                        )}

                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* FULL SCREEN STORIES MODAL */}
            {activeStoryIndex !== null && (
              <div className="absolute inset-0 bg-black z-50 flex flex-col justify-between text-white animate-fade-in p-4">
                {/* Auto Play Linear Progress Segments */}
                <div className="flex gap-1.5 shrink-0 pt-2">
                  {STORIES.map((story, sIdx) => (
                    <div key={story.id} className="h-[2px] flex-1 bg-white/20 rounded-full overflow-hidden">
                      <div 
                        style={{ 
                          width: sIdx === activeStoryIndex 
                            ? `${storyProgress}%` 
                            : sIdx < activeStoryIndex ? '100%' : '0%' 
                        }} 
                        className="h-full bg-white transition-all duration-100"
                      ></div>
                    </div>
                  ))}
                </div>

                {/* Story Top bar */}
                <div className="flex justify-between items-center mt-3 shrink-0">
                  <div className="flex items-center gap-2.5">
                    <img src={STORIES[activeStoryIndex].boutiqueLogo} className="w-8 h-8 rounded-full border border-white/20 object-cover" />
                    <div>
                      <div className="flex items-center gap-1">
                        <span className="text-xs font-bold text-white">{STORIES[activeStoryIndex].boutiqueName}</span>
                        <CheckCircle className="w-3 h-3 text-[#2E8B57] fill-current" />
                      </div>
                      <span className="text-[9px] font-mono text-neutral-400">{STORIES[activeStoryIndex].timestamp}</span>
                    </div>
                  </div>

                  <button onClick={() => { setActiveStoryIndex(null); }} className="p-1 rounded-full bg-white/10 hover:bg-white/20">
                    <X className="w-4 h-4 text-white" />
                  </button>
                </div>

                {/* Left/Right tap control spaces */}
                <div className="flex-1 my-3 relative rounded-xl overflow-hidden bg-neutral-900 border border-neutral-800">
                  <img src={STORIES[activeStoryIndex].imageUrl} className="w-full h-full object-cover" />
                  
                  {/* Invisible touch regions */}
                  <div onClick={handleStoryPrev} className="absolute left-0 top-0 bottom-0 w-1/4 cursor-pointer"></div>
                  <div onClick={handleStoryNext} className="absolute right-0 top-0 bottom-0 w-1/4 cursor-pointer"></div>
                </div>

                {/* Story reply footer (WhatsApp status style) */}
                <div className="p-1.5 bg-black/80 backdrop-blur-md rounded-xl border border-white/10 flex items-center gap-2 shrink-0">
                  <input 
                    type="text" 
                    placeholder="Type a private reply..." 
                    value={storyReplyText}
                    onChange={(e) => setStoryReplyText(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') handleSendStoryReply(); }}
                    className="flex-1 px-3 py-2 bg-neutral-900 border border-neutral-800 rounded-lg text-xs text-white placeholder-neutral-500 focus:outline-none"
                  />
                  
                  {/* Story Like Button */}
                  <motion.button 
                    whileTap={{ scale: 0.85 }}
                    onClick={() => toggleLikeStory(STORIES[activeStoryIndex].id)}
                    className={`p-2 rounded-lg flex items-center gap-1 border transition-colors ${
                      likedStories.includes(STORIES[activeStoryIndex].id)
                        ? 'bg-rose-500 text-white border-rose-500'
                        : 'bg-neutral-900 hover:bg-neutral-800 border-neutral-800 text-neutral-300'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${likedStories.includes(STORIES[activeStoryIndex].id) ? 'fill-current' : ''}`} />
                    <span className="text-[10px] font-bold font-mono">{getStoryLikesCount(STORIES[activeStoryIndex])}</span>
                  </motion.button>

                  <button 
                    onClick={handleSendStoryReply}
                    className="p-2 rounded-lg bg-[#2E8B57] text-white hover:bg-[#256f45]"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            </AnimatePresence>
          </div>

          {/* Device Navigation Bar Bottom */}
          {screen !== 'splash' && screen !== 'role_selection' && screen !== 'login' && screen !== 'signup' && screen !== 'verification_pending' && screen !== 'onboarding_interests' && screen !== 'onboarding_location' && (
            <div 
              className="absolute bottom-0 inset-x-0 h-16 bg-white border-t border-neutral-100 px-6 flex items-center justify-between z-30"
              onClick={(e) => handleInspect(
                e, 
                'comp-bottom-nav', 
                'Navigation Bar Bottom', 
                'Horizontal row, space-between alignment, Height: 56px, fill width', 
                ['color-alabaster', 'space-md'], 
                'border-top: 1px solid #E5E5E5; background-color: #FFFFFF; height: 56px;'
              )}
            >
              <button 
                onClick={() => setScreen('home')}
                className={`flex flex-col items-center justify-center p-1 transition-colors ${
                  screen === 'home' ? 'text-[#2E8B57]' : 'text-neutral-400 hover:text-neutral-700'
                }`}
              >
                <Compass className="w-5 h-5" />
                <span className="text-[8px] font-medium uppercase tracking-wider mt-0.5 font-mono">Feed</span>
              </button>

              <button 
                onClick={() => setScreen('discover')}
                className={`flex flex-col items-center justify-center p-1 transition-colors ${
                  screen === 'discover' ? 'text-[#2E8B57]' : 'text-neutral-400 hover:text-neutral-700'
                }`}
              >
                <Search className="w-5 h-5" />
                <span className="text-[8px] font-medium uppercase tracking-wider mt-0.5 font-mono">Discover</span>
              </button>

              <button 
                onClick={() => { setActiveChatBoutiqueId(null); setScreen('chat'); }}
                className={`flex flex-col items-center justify-center p-1 transition-colors relative ${
                  screen === 'chat' ? 'text-[#2E8B57]' : 'text-neutral-400 hover:text-neutral-700'
                }`}
              >
                <MessageCircle className="w-5 h-5" />
                <span className="text-[8px] font-medium uppercase tracking-wider mt-0.5 font-mono">Chat</span>
                {chats.some(c => c.unreadCount > 0) && (
                  <span className="absolute top-1 right-2.5 w-2 h-2 bg-red-500 rounded-full"></span>
                )}
              </button>

              <button 
                onClick={() => setScreen('wishlist')}
                className={`flex flex-col items-center justify-center p-1 transition-colors ${
                  screen === 'wishlist' ? 'text-[#2E8B57]' : 'text-neutral-400 hover:text-neutral-700'
                }`}
              >
                <Heart className="w-5 h-5" />
                <span className="text-[8px] font-medium uppercase tracking-wider mt-0.5 font-mono">Wish</span>
              </button>

              <button 
                onClick={() => setScreen('profile')}
                className={`flex flex-col items-center justify-center p-1 transition-colors ${
                  screen === 'profile' ? 'text-[#2E8B57]' : 'text-neutral-400 hover:text-neutral-700'
                }`}
              >
                <User className="w-5 h-5" />
                <span className="text-[8px] font-medium uppercase tracking-wider mt-0.5 font-mono">Profile</span>
              </button>
            </div>
          )}

          {/* iOS Home Indicator Bar */}
          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-32 h-1 bg-neutral-900 rounded-full z-40"></div>

        </div>
      </div>
    </div>
  );
}
