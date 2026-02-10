import React, { useState, useEffect, useMemo } from 'react';
import { Home, Heart, User, Briefcase, RefreshCcw, LayoutDashboard, Sparkles, MapPin, Camera, ChevronRight, Quote, Instagram, MessageCircle } from 'lucide-react';
import { Category, Album, PhotographerProfile } from './types';
import { ALBUMS, PHOTOGRAPHER, CATEGORY_NAMES } from './constants';
import { saveLikedAlbums, getLikedAlbums } from './services/storage';

import { PhotoCard } from './components/PhotoCard';
import { ContactModal } from './components/ContactModal';
import { GuidePanel } from './components/GuidePanel';
import { NoteDetail } from './components/NoteDetail';
import { AdminDashboard } from './components/AdminDashboard';

const CATEGORIES: Category[] = ['ALL', 'PORTRAIT', 'MOOD', 'STREET', 'FILM'];

type Role = 'VISITOR' | 'ADMIN';
type VisitorTab = 'HOME' | 'LIKES';

export default function App() {
  // Global State
  const [role, setRole] = useState<Role>('VISITOR');
  
  // Profile State (Editable)
  const [profile, setProfile] = useState<PhotographerProfile>(PHOTOGRAPHER);
  
  // Visitor State
  const [visitorTab, setVisitorTab] = useState<VisitorTab>('HOME');
  const [activeCategory, setActiveCategory] = useState<Category>('ALL');
  
  // Data State
  const [albums, setAlbums] = useState<Album[]>(ALBUMS);
  const [likedAlbumIds, setLikedAlbumIds] = useState<string[]>([]);
  const [selectedAlbum, setSelectedAlbum] = useState<Album | null>(null);
  
  // Modal States
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingPrefilledAlbum, setBookingPrefilledAlbum] = useState<string | undefined>(undefined);
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  // Initialize
  useEffect(() => {
    setLikedAlbumIds(getLikedAlbums());
  }, []);

  const handleToggleLike = (id: string) => {
    setLikedAlbumIds(prev => {
      const newLikes = prev.includes(id) 
        ? prev.filter(pId => pId !== id)
        : [...prev, id];
      saveLikedAlbums(newLikes);
      return newLikes;
    });
  };

  const handleOpenBooking = (albumId?: string) => {
    setBookingPrefilledAlbum(albumId);
    setIsBookingOpen(true);
  };

  const filteredAlbums = useMemo(() => {
    return activeCategory === 'ALL' 
      ? albums 
      : albums.filter(p => p.category === activeCategory);
  }, [activeCategory, albums]);

  // Logic: Get full album objects for likes
  const likedAlbumsFull = albums.filter(p => likedAlbumIds.includes(p.id));

  // --- Render Home View (Feed Style) ---
  const renderHome = () => (
    <>
      {/* 1. Personal Profile Hero Section (New addition to emphasize individual) */}
      <div className="px-5 py-6 bg-white mb-2">
         <div className="flex items-start justify-between mb-4">
            <div>
               <h1 className="text-2xl font-black text-gray-900 mb-1 font-serif">{profile.name}</h1>
               <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                  <span className="bg-gray-100 px-2 py-0.5 rounded-sm text-gray-600">独立摄影师</span>
                  <span>·</span>
                  <span className="flex items-center gap-0.5"><MapPin size={10} /> 上海</span>
               </div>
            </div>
            <div className="w-16 h-16 rounded-full p-1 bg-white border border-gray-100 shadow-sm relative">
               <img src={profile.avatar} className="w-full h-full rounded-full object-cover" />
               <div className="absolute bottom-0 right-0 w-5 h-5 bg-yellow-400 rounded-full flex items-center justify-center border-2 border-white text-[10px]">
                 ✨
               </div>
            </div>
         </div>

         {/* Motto / Vibe */}
         <div className="relative bg-gray-50 rounded-xl p-4 mb-4">
            <Quote size={24} className="text-gray-200 absolute -top-2 -left-1 transform -scale-x-100" />
            <p className="text-sm text-gray-600 leading-relaxed font-serif relative z-10 italic">
               “{profile.motto}”
            </p>
         </div>

         {/* Tags / Personal Attributes */}
         <div className="flex flex-wrap gap-2">
            {profile.tags.map(tag => (
               <span key={tag} className="text-[10px] font-bold text-gray-500 border border-gray-200 px-2 py-1 rounded-full">
                  #{tag}
               </span>
            ))}
            <span className="text-[10px] font-bold text-blue-500 bg-blue-50 border border-blue-100 px-2 py-1 rounded-full flex items-center gap-1">
              <Camera size={10} /> 审美在线
            </span>
         </div>
      </div>

      {/* 2. Category Tabs - Sticky under header */}
      <div className="bg-xhs-bg sticky top-[88px] z-20 pt-2 pb-2 animate-fade-in shadow-sm border-b border-gray-100/50">
        <div className="flex overflow-x-auto no-scrollbar gap-2 px-4 items-center h-10">
          {CATEGORIES.map(cat => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  window.scrollTo({ top: 0, behavior: 'smooth' }); // In a real app with hero section, might want to scroll to list start
                }}
                className={`
                  whitespace-nowrap px-3 py-1 rounded-[4px] text-xs font-bold transition-all duration-300
                  ${isActive 
                    ? 'text-gray-900 text-sm scale-105' 
                    : 'text-gray-400'}
                `}
              >
                {isActive && <span className="inline-block w-1.5 h-1.5 bg-xhs-red rounded-full mr-1 mb-0.5" />}
                {CATEGORY_NAMES[cat]}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Portfolio List */}
      <main className="flex-1 pb-24 animate-slide-up pt-2 min-h-screen">
        {filteredAlbums.map(album => (
          <PhotoCard 
            key={album.id} 
            album={album} 
            isLiked={likedAlbumIds.includes(album.id)}
            onToggleLike={handleToggleLike}
            onClick={setSelectedAlbum}
          />
        ))}

        {filteredAlbums.length === 0 && (
          <div className="py-20 text-center text-gray-300 font-light flex flex-col items-center">
            <Sparkles className="mb-2 opacity-50" />
            <p className="text-xs tracking-wider">暂无该分类作品</p>
          </div>
        )}
      </main>
    </>
  );

  // --- Render Likes View (Collection) ---
  const renderLikes = () => (
    <div className="p-5 animate-fade-in pb-24 min-h-screen pt-24">
      <div className="flex items-center gap-2 mb-6">
        <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-xhs-red">
           <Heart className="fill-xhs-red" size={16} />
        </div>
        <h2 className="text-xl font-bold text-gray-900">我的心愿单</h2>
      </div>

      {likedAlbumsFull.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-gray-400">
           <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm border border-gray-100">
             <Heart size={32} className="text-gray-200" />
           </div>
           <p className="mb-6 text-sm font-medium text-gray-400">还没有收藏喜欢的风格</p>
           <button 
             onClick={() => setVisitorTab('HOME')} 
             className="px-8 py-3 bg-gray-900 text-white rounded-full text-xs font-bold shadow-lg active:scale-95 transition-transform"
           >
             去逛逛
           </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {likedAlbumsFull.map(album => (
            <div key={album.id} className="group cursor-pointer bg-white p-2 rounded-2xl shadow-sm border border-gray-50 hover:shadow-md transition-shadow">
               <div 
                 onClick={() => setSelectedAlbum(album)}
                 className="aspect-[3/4] rounded-xl overflow-hidden mb-3 relative"
               >
                 <img src={album.images[0]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                 {album.location && (
                    <div className="absolute bottom-1 left-1 bg-black/40 text-white text-[9px] px-1.5 py-0.5 rounded backdrop-blur-sm flex items-center gap-0.5">
                      <MapPin size={8} /> {album.location}
                    </div>
                 )}
               </div>
               <div className="px-1">
                 <div onClick={() => setSelectedAlbum(album)}>
                    <p className="text-sm font-bold truncate text-gray-900 mb-0.5">{album.title}</p>
                    <p className="text-[10px] text-gray-400 bg-gray-50 inline-block px-1.5 py-0.5 rounded">{CATEGORY_NAMES[album.category]}</p>
                 </div>
                 <div className="flex justify-between items-center mt-3">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenBooking(album.id);
                      }}
                      className="w-full py-2 bg-xhs-red text-white rounded-lg shadow-md active:scale-95 hover:bg-red-600 transition-colors text-xs font-bold flex items-center justify-center gap-1"
                    >
                      <Briefcase size={12} /> 预约
                    </button>
                 </div>
               </div>
            </div>
          ))}
        </div>
      )}
      
      {likedAlbumsFull.length > 0 && (
         <div className="mt-8 bg-gradient-to-r from-red-50 to-pink-50 rounded-2xl p-5 flex items-center justify-between shadow-sm border border-red-100">
            <div className="text-xs text-red-800">
              <span className="font-bold text-base block mb-1">准备好了吗?</span>
              一键发送心愿单给摄影师
            </div>
            <button 
              onClick={() => handleOpenBooking()}
              className="px-5 py-2.5 bg-xhs-red text-white rounded-full text-xs font-bold shadow-lg hover:bg-red-600 transition-colors"
            >
              打包预约
            </button>
         </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-xhs-bg max-w-screen-md mx-auto relative border-x border-gray-100 flex flex-col font-sans">
      
      {/* --- WECHAT CAPSULE SIMULATION --- */}
      <div className="fixed top-2 right-2 z-[100] w-[87px] h-[32px] bg-black/10 rounded-full border border-white/20 flex items-center justify-around pointer-events-none backdrop-blur-sm">
        <div className="w-1 h-1 bg-black/60 rounded-full"></div>
        <div className="w-4 h-1 bg-transparent border-l border-black/10"></div>
        <div className="w-3 h-3 rounded-full border-2 border-black/60"></div>
      </div>

      {/* 1. Header (Standard Mini Program Style) */}
      <header className="sticky top-0 z-30 bg-xhs-bg/95 backdrop-blur-md px-4 pt-10 pb-2 flex flex-col gap-3 transition-all">
        
        {/* Top Row: Brand & Capsule Space - UPDATED for Personal Brand */}
        <div className="flex justify-between items-center h-8">
           <div className="flex items-center gap-2">
              <span className="font-bold text-base text-gray-900 tracking-wide font-serif">
                {profile.name} <span className="text-xs font-normal text-gray-400 font-sans">| 个人作品集</span>
              </span>
           </div>
           {/* Space for capsule */}
           <div className="w-[90px]"></div>
        </div>

        {/* Second Row: Role Switcher (Moved here to avoid capsule) */}
        <div className="flex items-center">
          <button 
            onClick={() => setRole(prev => prev === 'VISITOR' ? 'ADMIN' : 'VISITOR')}
            className={`
              flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold border transition-all shadow-sm
              ${role === 'ADMIN' 
                ? 'bg-gray-900 text-white border-gray-900' 
                : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'}
            `}
          >
            {role === 'ADMIN' ? (
               <><Camera size={12} /> 我是摄影师</>
            ) : (
               <><User size={12} /> 我是模特</>
            )}
            <RefreshCcw size={10} className="opacity-50 ml-1" />
          </button>
        </div>
      </header>

      {/* 2. Main Body */}
      {role === 'ADMIN' ? (
        <div className="pt-4">
           <AdminDashboard 
             profile={profile}
             albums={albums}
             onUpdateAlbums={setAlbums}
             onUpdateProfile={setProfile}
           />
        </div>
      ) : (
        <>
          {visitorTab === 'HOME' && renderHome()}
          {visitorTab === 'LIKES' && renderLikes()}
        </>
      )}

      {/* 3. Bottom TabBar (WeChat Standard Fixed Bottom) */}
      {role === 'VISITOR' && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-2 pb-6 z-40 flex justify-around items-end shadow-[0_-4px_20px_rgba(0,0,0,0.02)] max-w-screen-md mx-auto">
           {/* Tab 1: Works */}
           <button 
             onClick={() => {
               setVisitorTab('HOME');
               window.scrollTo({ top: 0, behavior: 'smooth' });
             }}
             className={`flex flex-col items-center gap-1 transition-all w-16 ${visitorTab === 'HOME' ? 'text-gray-900' : 'text-gray-400'}`}
           >
             <Home size={24} strokeWidth={visitorTab === 'HOME' ? 2.5 : 2} />
             <span className="text-[10px] font-medium scale-90">首页</span>
           </button>

           {/* Central Action: Book (Prominent) */}
           <button 
             onClick={() => handleOpenBooking()}
             className={`
                relative -top-4 bg-xhs-red text-white rounded-full w-14 h-14 
                shadow-lg shadow-red-100 hover:scale-105 active:scale-95 transition-transform
                flex items-center justify-center border-4 border-white
             `}
           >
             <Briefcase size={22} strokeWidth={2.5} />
           </button>

           {/* Tab 2: Likes */}
           <button 
             onClick={() => {
               setVisitorTab('LIKES');
               window.scrollTo({ top: 0, behavior: 'smooth' });
             }}
             className={`flex flex-col items-center gap-1 transition-all w-16 relative ${visitorTab === 'LIKES' ? 'text-gray-900' : 'text-gray-400'}`}
           >
             <div className="relative">
                <Heart size={24} strokeWidth={visitorTab === 'LIKES' ? 2.5 : 2} className={visitorTab === 'LIKES' ? "fill-xhs-red text-xhs-red" : ""} />
                {likedAlbumIds.length > 0 && (
                   <span className="absolute -top-1 -right-1 w-2 h-2 bg-xhs-red rounded-full border border-white"></span>
                )}
             </div>
             <span className="text-[10px] font-medium scale-90">心愿单</span>
           </button>
        </div>
      )}

      {/* --- OVERLAYS --- */}

      {selectedAlbum && (
        <NoteDetail 
          album={selectedAlbum}
          onClose={() => setSelectedAlbum(null)}
          isLiked={likedAlbumIds.includes(selectedAlbum.id)}
          onToggleLike={() => handleToggleLike(selectedAlbum.id)}
          onGuideClick={() => setIsGuideOpen(true)}
          onBook={() => {
            const idToBook = selectedAlbum.id;
            setSelectedAlbum(null); // Close detail
            handleOpenBooking(idToBook); // Open booking with ID
          }}
        />
      )}

      <ContactModal 
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        profile={profile}
        prefilledAlbumId={bookingPrefilledAlbum}
        albums={albums}
        likedAlbumIds={likedAlbumIds} // Pass likes to modal
      />

      <GuidePanel 
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
      />
    </div>
  );
}