import React from 'react';
import { Heart, ChevronRight, MapPin, ImageIcon } from 'lucide-react';
import { Album } from '../types';
import { CATEGORY_NAMES } from '../constants';
import { ProgressiveImage } from './ProgressiveImage';

interface Props {
  album: Album;
  isLiked: boolean;
  onToggleLike: (id: string) => void;
  onClick: (album: Album) => void;
}

export const PhotoCard: React.FC<Props> = ({ album, isLiked, onToggleLike, onClick }) => {
  return (
    <div className="mb-8 mx-0 sm:mx-4 bg-white sm:rounded-3xl border-b border-gray-100 sm:border-none sm:shadow-card overflow-hidden transition-transform active:scale-[0.99] duration-300 pb-6 sm:pb-0">
      {/* 1. Header: User Info & Title (More minimal) */}
      <div 
        onClick={() => onClick(album)}
        className="px-4 py-3 cursor-pointer flex justify-between items-start"
      >
        <div className="flex items-center gap-3">
           <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-yellow-200 to-pink-200 p-0.5">
             <div className="w-full h-full bg-white rounded-full p-0.5">
               <img src="https://images.unsplash.com/photo-1595956553838-14254aff9071?w=100" className="w-full h-full rounded-full object-cover" />
             </div>
           </div>
           <div>
             <h3 className="text-sm font-bold text-gray-900 leading-tight">
               {album.title}
             </h3>
             <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[10px] text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">
                  {new Date(album.createAt).toLocaleDateString()}
                </span>
             </div>
           </div>
        </div>
        
        <button 
          onClick={(e) => {
             e.stopPropagation();
             onToggleLike(album.id);
          }}
          className="text-gray-400 active:scale-90 transition-transform p-2"
        >
          <Heart 
            size={20} 
            className={isLiked ? 'fill-xhs-red text-xhs-red animate-like-bounce' : 'text-gray-400'} 
          />
        </button>
      </div>

      {/* 2. Gallery Grid (Collage Style) */}
      <div 
        onClick={() => onClick(album)}
        className="px-4 cursor-pointer"
      >
        <div className="grid grid-cols-3 gap-1 rounded-xl overflow-hidden aspect-[4/3] relative">
           {/* Main Image (Left, Span 2) */}
           <div className="col-span-2 relative h-full bg-gray-100">
             <ProgressiveImage 
                src={album.images[0]} 
                alt={album.title} 
                className="h-full w-full object-cover"
             />
             {/* Location Tag on Main Image */}
             {album.location && (
               <div className="absolute bottom-2 left-2 bg-black/30 backdrop-blur-md border border-white/20 text-white text-[9px] px-2 py-1 rounded-full flex items-center gap-1">
                 <MapPin size={10} /> {album.location}
               </div>
             )}
           </div>

           {/* Secondary Images (Right Column) */}
           <div className="col-span-1 flex flex-col gap-1 h-full">
             <div className="h-1/2 relative bg-gray-100">
                {album.images[1] && (
                  <ProgressiveImage 
                    src={album.images[1]} 
                    alt="Detail 1" 
                    className="h-full w-full object-cover"
                  />
                )}
             </div>
             <div className="h-1/2 relative bg-gray-100">
                {album.images[2] ? (
                  <ProgressiveImage 
                    src={album.images[2]} 
                    alt="Detail 2" 
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gray-50 text-gray-300">
                     <ImageIcon size={16} />
                  </div>
                )}
                {/* Count indicator if more images */}
                {album.images.length > 3 && (
                   <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white text-xs font-bold">
                     +{album.images.length - 3}
                   </div>
                )}
             </div>
           </div>
        </div>
      </div>

      {/* 3. Footer: Description Preview & Tags */}
      <div className="px-4 pt-3">
        <p className="text-xs text-gray-600 line-clamp-2 mb-2 leading-relaxed">
          {album.description}
        </p>
        <div className="flex gap-2 overflow-hidden mask-linear-fade">
           {/* Category Tag */}
           <span className="text-[10px] text-xhs-red bg-red-50 px-2 py-1 rounded">
              #{CATEGORY_NAMES[album.category]}
           </span>
           {/* Other Tags */}
           {album.tags.slice(0,3).map(tag => (
             <span key={tag} className="text-[10px] text-gray-500 bg-gray-50 px-2 py-1 rounded">#{tag}</span>
           ))}
        </div>
      </div>
    </div>
  );
};