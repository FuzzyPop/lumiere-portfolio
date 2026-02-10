import React, { useState } from 'react';
import { X, Heart, ChevronLeft, ChevronRight, Share2, Info, MapPin, CalendarCheck, Maximize2 } from 'lucide-react';
import { Album } from '../types';
import { PHOTOGRAPHER, CATEGORY_NAMES } from '../constants';

interface Props {
  album: Album;
  onClose: () => void;
  isLiked: boolean;
  onToggleLike: (id: string) => void;
  onGuideClick: () => void;
  onBook: () => void; // New prop
}

export const NoteDetail: React.FC<Props> = ({ album, onClose, isLiked, onToggleLike, onGuideClick, onBook }) => {
  const [currentImageIdx, setCurrentImageIdx] = useState(0);
  const [isFullScreen, setIsFullScreen] = useState(false);

  const nextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentImageIdx(prev => (prev + 1) % album.images.length);
  };

  const prevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentImageIdx(prev => (prev - 1 + album.images.length) % album.images.length);
  };

  return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col animate-slide-up max-w-screen-md mx-auto border-x border-gray-50 shadow-2xl">
      
      {/* --- FULL SCREEN IMMERSIVE OVERLAY --- */}
      {isFullScreen && (
         <div 
           className="fixed inset-0 z-[100] bg-black flex items-center justify-center animate-fade-in"
           onClick={() => setIsFullScreen(false)}
         >
            {/* Full Screen Image */}
            <img 
               src={album.images[currentImageIdx]} 
               className="max-w-full max-h-full object-contain"
               alt="Full screen view"
            />
            
            {/* Top Info Area */}
            <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-start bg-gradient-to-b from-black/50 to-transparent pb-12 pointer-events-none">
               <div className="text-white/90 text-sm font-medium tracking-widest bg-black/20 px-3 py-1 rounded-full backdrop-blur-sm">
                  {currentImageIdx + 1} / {album.images.length}
               </div>
            </div>

            {/* Close Button (Explicit) */}
            <button 
               className="absolute top-4 right-4 text-white/70 hover:text-white p-2 bg-black/10 rounded-full backdrop-blur-sm"
               onClick={(e) => { e.stopPropagation(); setIsFullScreen(false); }}
            >
               <X size={24} />
            </button>

            {/* Navigation Zones (Invisible but clickable) */}
            {album.images.length > 1 && (
              <>
                <div 
                  onClick={prevImage} 
                  className="absolute inset-y-0 left-0 w-1/4 z-10 flex items-center justify-start pl-4 cursor-pointer group"
                >
                   <div className="bg-white/10 p-3 rounded-full text-white backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity">
                     <ChevronLeft size={24} />
                   </div>
                </div>
                <div 
                  onClick={nextImage} 
                  className="absolute inset-y-0 right-0 w-1/4 z-10 flex items-center justify-end pr-4 cursor-pointer group"
                >
                   <div className="bg-white/10 p-3 rounded-full text-white backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity">
                     <ChevronRight size={24} />
                   </div>
                </div>
              </>
            )}
         </div>
      )}

      {/* Navbar */}
      <div className="flex justify-between items-center px-4 py-3 border-b border-gray-100 bg-white sticky top-0 z-20">
        <div className="flex items-center gap-2">
          <img src={PHOTOGRAPHER.avatar} className="w-8 h-8 rounded-full border border-gray-100" />
          <span className="text-sm font-bold text-xhs-text">{PHOTOGRAPHER.name}</span>
        </div>
        <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100 text-gray-400">
          <X size={26} />
        </button>
      </div>

      {/* Content Scroll Area */}
      <div className="flex-1 overflow-y-auto bg-white pb-24">
        {/* Image Carousel (Click to enter Full Screen) */}
        <div 
          className="relative aspect-[3/4] bg-gray-100 overflow-hidden cursor-zoom-in group"
          onClick={() => setIsFullScreen(true)}
        >
          <img 
            src={album.images[currentImageIdx]} 
            className="w-full h-full object-cover transition-opacity duration-300"
            alt="Note detail"
          />
          
          {/* Zoom Hint */}
          <div className="absolute top-4 left-4 bg-black/20 text-white p-1.5 rounded-full backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
             <Maximize2 size={16} />
          </div>
          
          {/* Indicators */}
          <div className="absolute top-4 right-4 bg-black/40 px-2 py-1 rounded-full text-xs text-white backdrop-blur-sm pointer-events-none">
            {currentImageIdx + 1}/{album.images.length}
          </div>

          {/* Navigation Tap Zones (For standard view) */}
          {album.images.length > 1 && (
            <>
              <div onClick={prevImage} className="absolute inset-y-0 left-0 w-1/4 z-10" />
              <div onClick={nextImage} className="absolute inset-y-0 right-0 w-1/4 z-10" />
              
              {/* Visual Arrows */}
              <button onClick={prevImage} className="absolute left-2 top-1/2 -translate-y-1/2 p-1 bg-white/20 rounded-full backdrop-blur-md text-white hover:bg-white/30 transition-colors">
                <ChevronLeft size={20} />
              </button>
              <button onClick={nextImage} className="absolute right-2 top-1/2 -translate-y-1/2 p-1 bg-white/20 rounded-full backdrop-blur-md text-white hover:bg-white/30 transition-colors">
                <ChevronRight size={20} />
              </button>
              
              {/* Bottom Dots */}
              <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-1.5 pointer-events-none">
                {album.images.map((_, idx) => (
                  <div 
                    key={idx} 
                    className={`w-1.5 h-1.5 rounded-full transition-all ${idx === currentImageIdx ? 'bg-xhs-red w-3' : 'bg-white/60'}`} 
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Text Content */}
        <div className="p-4">
          <h1 className="text-lg font-bold text-xhs-text mb-2 leading-snug">{album.title}</h1>
          
          {/* Metadata Row */}
          <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
             <span>{new Date(album.createAt).toLocaleDateString()}</span>
             {album.location && (
               <span className="flex items-center gap-1">
                 <MapPin size={12} /> {album.location}
               </span>
             )}
          </div>

          <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap mb-4">
            {album.description}
          </p>
          
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="text-xs border border-gray-200 px-1.5 py-0.5 rounded text-gray-500">{CATEGORY_NAMES[album.category]}</span>
            {album.tags.map(tag => (
              <span key={tag} className="text-blue-600 text-sm">#{tag}</span>
            ))}
          </div>
          

          <div className="border-t border-gray-100 my-4" />

          {/* Guide Insert */}
          <div 
            onClick={onGuideClick}
            className="bg-gray-50 p-4 rounded-lg flex items-start gap-3 cursor-pointer active:bg-gray-100 transition-colors"
          >
            <div className="p-2 bg-white rounded-full text-xhs-red shadow-sm">
              <Info size={18} />
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-bold text-gray-800 mb-1">约拍小贴士</h4>
              <p className="text-xs text-gray-500">
                不知道怎么拍？点这里查看服装准备和沟通建议。
              </p>
            </div>
            <ChevronRight size={16} className="text-gray-400 mt-2" />
          </div>

          {/* Comments Simulation */}
          <div className="mt-8 mb-4">
            <p className="text-sm text-gray-400 mb-4">共 3 条评论</p>
            <div className="flex gap-3 mb-4">
              <div className="w-8 h-8 bg-gray-200 rounded-full" />
              <div className="flex-1">
                <p className="text-xs text-gray-500 font-bold mb-1">小红薯_001</p>
                <p className="text-sm text-gray-800">这一组真的太美了！请问怎么预约？</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action Bar (Hidden in FullScreen via overlay) */}
      <div className="border-t border-gray-100 px-4 py-3 bg-white flex items-center justify-between gap-4 pb-safe">
        <div className="flex items-center gap-6 text-gray-600">
          <div className="flex flex-col items-center gap-0.5">
             <Share2 size={20} />
             <span className="text-[10px]">分享</span>
          </div>
          <div className="flex flex-col items-center gap-0.5" onClick={() => onToggleLike(album.id)}>
             <Heart size={20} className={isLiked ? 'fill-xhs-red text-xhs-red animate-like-bounce' : ''} />
             <span className="text-[10px]">{isLiked ? '已收藏' : '收藏'}</span>
          </div>
        </div>

        <button 
          onClick={onBook} 
          className="flex-1 bg-xhs-red text-white h-10 rounded-full font-bold text-sm shadow-md active:scale-95 transition-transform flex items-center justify-center gap-2"
        >
          <CalendarCheck size={16} />
          {isLiked ? '预约这组风格' : '想要拍这组'}
        </button>
      </div>
    </div>
  );
};