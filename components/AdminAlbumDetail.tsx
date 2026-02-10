import React from 'react';
import { X, Eye, Heart, Calendar, MapPin, BarChart3, Edit3, Trash2 } from 'lucide-react';
import { Album } from '../types';
import { CATEGORY_NAMES } from '../constants';

interface Props {
  album: Album;
  onClose: () => void;
}

export const AdminAlbumDetail: React.FC<Props> = ({ album, onClose }) => {
  // Mock Stats for the demo
  const stats = {
    views: Math.floor(Math.random() * 5000) + 500,
    likes: Math.floor(Math.random() * 500) + 50,
    bookings: Math.floor(Math.random() * 20) + 1
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center px-6">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-sm bg-white rounded-2xl shadow-2xl overflow-hidden animate-scale-up">
        {/* Header */}
        <div className="bg-gray-900 text-white px-5 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <BarChart3 size={18} className="text-xhs-red" />
            <h3 className="font-bold text-sm">作品数据看板</h3>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X size={20} />
          </button>
        </div>

        <div className="p-5">
           {/* Album Basic Info */}
           <div className="flex gap-4 mb-6">
             <div className="w-20 h-24 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0 border border-gray-200">
               <img src={album.images[0]} className="w-full h-full object-cover" />
             </div>
             <div className="flex-1 min-w-0">
               <h2 className="font-bold text-gray-900 truncate mb-1">{album.title}</h2>
               <div className="flex flex-wrap gap-2 mb-2">
                 <span className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded text-gray-500">
                   {CATEGORY_NAMES[album.category]}
                 </span>
                 {album.location && (
                   <span className="text-[10px] bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded flex items-center gap-0.5 w-fit">
                     <MapPin size={8} /> {album.location}
                   </span>
                 )}
               </div>
               <p className="text-[10px] text-gray-400">
                 发布于: {new Date(album.createAt).toLocaleDateString()}
               </p>
             </div>
           </div>

           {/* Stats Grid */}
           <div className="grid grid-cols-3 gap-3 mb-6">
             <div className="bg-gray-50 rounded-xl p-3 text-center border border-gray-100">
               <Eye size={16} className="mx-auto mb-1 text-gray-400" />
               <div className="font-bold text-lg text-gray-800">{stats.views}</div>
               <div className="text-[10px] text-gray-400">浏览量</div>
             </div>
             <div className="bg-red-50 rounded-xl p-3 text-center border border-red-100">
               <Heart size={16} className="mx-auto mb-1 text-xhs-red" />
               <div className="font-bold text-lg text-xhs-red">{stats.likes}</div>
               <div className="text-[10px] text-red-300">收藏数</div>
             </div>
             <div className="bg-blue-50 rounded-xl p-3 text-center border border-blue-100">
               <Calendar size={16} className="mx-auto mb-1 text-blue-500" />
               <div className="font-bold text-lg text-blue-600">{stats.bookings}</div>
               <div className="text-[10px] text-blue-300">关联预约</div>
             </div>
           </div>

           {/* Warning / Explanation */}
           <div className="bg-orange-50 p-3 rounded-lg text-xs text-orange-700 leading-relaxed mb-6">
             <span className="font-bold">⚠️ 管理员提示：</span> 
             您当前处于摄影师后台视图。为了专注数据管理，此处不支持查看沉浸式详情页（模版视图）。如需预览效果，请切换至“我是模特”模式。
           </div>

           {/* Actions (Mock) */}
           <div className="flex gap-3">
             <button className="flex-1 py-2.5 border border-gray-200 rounded-lg text-sm font-bold text-gray-600 flex items-center justify-center gap-2 hover:bg-gray-50">
               <Edit3 size={14} /> 编辑
             </button>
             <button className="flex-1 py-2.5 border border-red-100 bg-red-50 rounded-lg text-sm font-bold text-red-600 flex items-center justify-center gap-2 hover:bg-red-100">
               <Trash2 size={14} /> 下架
             </button>
           </div>
        </div>
      </div>
    </div>
  );
};