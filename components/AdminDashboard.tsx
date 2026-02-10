import React, { useState, useRef } from 'react';
import { X, Plus, MessageSquare, CheckCircle, ChevronLeft, User, Heart, Image as ImageIcon, Trash2, Eye, TrendingUp, MapPin, Calendar, Phone, Copy, Edit2, Camera, Settings, Clock } from 'lucide-react';
import { getAdminLeads, createPhotoObject, updateLeadStatus } from '../services/storage';
import { Album, PhotographerProfile, Category, Lead } from '../types';
import { CATEGORY_NAMES } from '../constants';
import { AdminAlbumDetail } from './AdminAlbumDetail';

interface Props {
  profile: PhotographerProfile;
  albums: Album[];
  onUpdateAlbums: (albums: Album[]) => void;
  onUpdateProfile: (profile: PhotographerProfile) => void;
}

type Tab = 'GALLERY' | 'FEEDBACK';

// Style Presets configuration based on user request
const STYLE_PRESETS:Array<{
  label: string;
  category: Category;
  tags: string[];
  color: string;
}> = [
  { label: '清冷感', category: 'MOOD', tags: ['清冷', '情绪', '静谧', '高级感'], color: 'bg-blue-50 text-blue-600' },
  { label: '多巴胺', category: 'PORTRAIT', tags: ['多巴胺', '色彩', '活力', '少女'], color: 'bg-pink-50 text-pink-600' },
  { label: '日常OOTD', category: 'STREET', tags: ['OOTD', '街拍', '穿搭', '松弛感'], color: 'bg-orange-50 text-orange-600' },
  { label: '复古胶片', category: 'FILM', tags: ['胶片', '复古', '怀旧', '港风'], color: 'bg-amber-50 text-amber-700' },
];

const TYPE_DISPLAY: Record<string, string> = {
  PERSONAL: '个人写真 (¥1280)',
  COUPLE: '双人/闺蜜 (¥1880)',
  COMMERCIAL: '商业/品牌 (需报价)'
};

export const AdminDashboard: React.FC<Props> = ({ profile, albums, onUpdateAlbums, onUpdateProfile }) => {
  const [activeTab, setActiveTab] = useState<Tab>('GALLERY');
  const [leads, setLeads] = useState<Lead[]>(getAdminLeads());
  const [viewingAlbum, setViewingAlbum] = useState<Album | null>(null);
  
  // --- Profile Editing State ---
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState('');
  const [editMotto, setEditMotto] = useState('');
  const [editWechat, setEditWechat] = useState('');
  const [editTags, setEditTags] = useState(''); // Comma separated
  const profileInputRef = useRef<HTMLInputElement>(null);

  // --- Publisher State ---
  const [isPublishing, setIsPublishing] = useState(false);
  const [newAlbumTitle, setNewAlbumTitle] = useState('');
  const [newAlbumDesc, setNewAlbumDesc] = useState('');
  const [newAlbumLocation, setNewAlbumLocation] = useState('');
  const [selectedStyleIndex, setSelectedStyleIndex] = useState<number>(0);
  const [newImages, setNewImages] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // --- CRM Logic ---
  const handleContact = (userId: string) => {
    const updated = updateLeadStatus(userId, 'CONTACTED');
    setLeads(updated);
  };
  
  const handleCopyText = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('已复制: ' + text);
  }

  const getLikedAlbumObjects = (ids: string[]) => {
    return albums.filter(a => ids.includes(a.id));
  };

  const getAlbumTitle = (id?: string) => {
    if (!id) return '';
    const album = albums.find(a => a.id === id);
    return album ? album.title : '未知作品';
  }

  // --- Publisher Logic ---
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const urls = Array.from(e.target.files).map((f: File) => createPhotoObject(f));
      setNewImages(prev => [...prev, ...urls]);
    }
  };

  const removeImage = (index: number) => {
    setNewImages(prev => prev.filter((_, i) => i !== index));
  };

  const handlePublish = () => {
    if (newImages.length === 0 || !newAlbumTitle) {
      alert('请上传图片并填写标题');
      return;
    }

    const style = STYLE_PRESETS[selectedStyleIndex];

    const newAlbum: Album = {
      id: `new_${Date.now()}`,
      images: newImages,
      category: style.category,
      title: newAlbumTitle,
      description: newAlbumDesc,
      location: newAlbumLocation,
      tags: style.tags, // Auto-fill tags based on preset
      createAt: Date.now()
    };
    
    // Add to top of list
    onUpdateAlbums([newAlbum, ...albums]);
    
    // Reset and close
    setNewImages([]); 
    setNewAlbumTitle(''); 
    setNewAlbumDesc('');
    setNewAlbumLocation('');
    setSelectedStyleIndex(0);
    setIsPublishing(false);
  };

  // --- Profile Edit Logic ---
  const openProfileEditor = () => {
    setEditName(profile.name);
    setEditMotto(profile.motto);
    setEditWechat(profile.wechatId);
    setEditTags(profile.tags.join(' '));
    setIsEditingProfile(true);
  };

  const saveProfile = () => {
    const updatedProfile = {
      ...profile,
      name: editName,
      motto: editMotto,
      wechatId: editWechat,
      tags: editTags.split(' ').filter(t => t.trim() !== '')
    };
    onUpdateProfile(updatedProfile);
    setIsEditingProfile(false);
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const url = createPhotoObject(e.target.files[0]);
      onUpdateProfile({ ...profile, avatar: url });
    }
  };

  // --- Render Publisher Modal (Full Screen Overlay) ---
  if (isPublishing) {
    return (
      <div className="fixed inset-0 z-[60] bg-white flex flex-col animate-slide-up max-w-screen-md mx-auto border-x border-gray-50 shadow-2xl">
        {/* Publisher Header */}
        <div className="px-4 py-3 flex justify-between items-center border-b border-gray-100 bg-white sticky top-0 z-10">
          <button onClick={() => setIsPublishing(false)} className="text-gray-600">
            <ChevronLeft size={28} />
          </button>
          <h2 className="font-bold text-base">发布新作品</h2>
          <button 
            onClick={handlePublish}
            disabled={newImages.length === 0 || !newAlbumTitle}
            className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all ${
              newImages.length > 0 && newAlbumTitle 
                ? 'bg-xhs-red text-white shadow-md' 
                : 'bg-gray-100 text-gray-400'
            }`}
          >
            发布
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 pb-20">
          {/* 1. Image Uploader Grid */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {newImages.map((img, idx) => (
              <div key={idx} className="aspect-[3/4] relative rounded-lg overflow-hidden bg-gray-100 group shadow-sm border border-gray-100">
                <img src={img} className="w-full h-full object-cover" />
                {idx === 0 && (
                   <div className="absolute top-1 left-1 bg-black/60 text-white text-[10px] px-1.5 rounded-sm backdrop-blur-md">封面</div>
                )}
                <button 
                   onClick={() => removeImage(idx)}
                   className="absolute top-1 right-1 bg-white/90 text-red-500 rounded-full p-1 shadow-sm opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                >
                  <X size={12} strokeWidth={3} />
                </button>
              </div>
            ))}
            
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="aspect-[3/4] bg-gray-50 border-2 border-dashed border-gray-200 rounded-lg flex flex-col items-center justify-center text-gray-400 active:bg-gray-100 transition-colors hover:border-xhs-red hover:text-xhs-red"
            >
              <Plus size={24} />
              <span className="text-xs mt-1 font-medium">添加图片</span>
            </button>
            <input type="file" ref={fileInputRef} hidden multiple accept="image/*" onChange={handleFileUpload} />
          </div>

          {/* 2. Input Fields */}
          <div className="space-y-4">
            <input 
              type="text" 
              placeholder="填写标题..." 
              value={newAlbumTitle}
              onChange={e => setNewAlbumTitle(e.target.value)}
              className="w-full text-lg font-bold placeholder-gray-300 focus:outline-none py-2 border-b border-gray-100 bg-transparent"
            />
            
            <textarea 
              placeholder="添加正文描述，记录拍摄灵感、穿搭品牌或拍摄趣事..." 
              value={newAlbumDesc}
              onChange={e => setNewAlbumDesc(e.target.value)}
              rows={5}
              className="w-full text-sm text-gray-600 placeholder-gray-300 focus:outline-none resize-none leading-relaxed bg-transparent"
            />

            <div className="flex items-center gap-2 text-gray-500 border-t border-b border-gray-50 py-3">
              <MapPin size={16} className="text-gray-400" />
              <input 
                type="text" 
                placeholder="添加拍摄地点 (例如: 上海·外滩)" 
                value={newAlbumLocation}
                onChange={e => setNewAlbumLocation(e.target.value)}
                className="w-full text-sm placeholder-gray-300 focus:outline-none bg-transparent"
              />
            </div>
          </div>

          {/* 3. Style Presets Selector */}
          <div className="mt-8">
            <h3 className="text-xs font-bold text-gray-400 mb-3 uppercase tracking-wider flex items-center gap-1">
              <CheckCircle size={12} /> 选择风格 (自动生成标签)
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {STYLE_PRESETS.map((preset, index) => {
                const isSelected = selectedStyleIndex === index;
                return (
                  <button
                    key={index}
                    onClick={() => setSelectedStyleIndex(index)}
                    className={`
                      relative p-3 rounded-xl text-left transition-all duration-200 border
                      ${isSelected 
                        ? `${preset.color} border-current shadow-sm ring-1 ring-current` 
                        : 'bg-white border-gray-100 text-gray-500 hover:border-gray-200'}
                    `}
                  >
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-bold text-sm">{preset.label}</span>
                      {isSelected && <CheckCircle size={14} className="mt-0.5" />}
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {preset.tags.slice(0, 2).map(t => (
                        <span key={t} className="text-[9px] opacity-70">#{t}</span>
                      ))}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- Render Profile Editor Modal ---
  if (isEditingProfile) {
    return (
      <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center sm:px-4">
        <div 
          className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
          onClick={() => setIsEditingProfile(false)}
        />
        <div className="relative w-full max-w-sm bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden animate-slide-up flex flex-col max-h-[90vh]">
           <div className="px-5 py-4 border-b border-gray-100 flex justify-between items-center">
             <h3 className="font-bold text-lg text-gray-900">编辑资料</h3>
             <button onClick={() => setIsEditingProfile(false)} className="p-1 text-gray-400">
               <X size={24} />
             </button>
           </div>
           
           <div className="p-6 space-y-6 flex-1 overflow-y-auto">
             {/* Avatar Edit */}
             <div className="flex flex-col items-center gap-3">
                <div className="w-20 h-20 rounded-full relative overflow-hidden group">
                   <img src={profile.avatar} className="w-full h-full object-cover" />
                   <div 
                     onClick={() => profileInputRef.current?.click()}
                     className="absolute inset-0 bg-black/30 flex items-center justify-center text-white cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity"
                   >
                     <Camera size={24} />
                   </div>
                   <input type="file" ref={profileInputRef} hidden accept="image/*" onChange={handleAvatarUpload} />
                </div>
                <button 
                  onClick={() => profileInputRef.current?.click()}
                  className="text-xs font-bold text-blue-600"
                >
                  更换头像
                </button>
             </div>

             {/* Fields */}
             <div className="space-y-4">
               <div>
                  <label className="text-xs font-bold text-gray-500 mb-1 block">昵称 / 品牌名</label>
                  <input 
                    type="text" 
                    value={editName}
                    onChange={e => setEditName(e.target.value)}
                    className="w-full border-b border-gray-200 py-2 text-sm focus:outline-none focus:border-gray-900"
                  />
               </div>
               <div>
                  <label className="text-xs font-bold text-gray-500 mb-1 block">个性签名</label>
                  <textarea 
                    value={editMotto}
                    onChange={e => setEditMotto(e.target.value)}
                    rows={2}
                    className="w-full border-b border-gray-200 py-2 text-sm focus:outline-none focus:border-gray-900 resize-none"
                  />
               </div>
               <div>
                  <label className="text-xs font-bold text-gray-500 mb-1 block">微信号</label>
                  <input 
                    type="text" 
                    value={editWechat}
                    onChange={e => setEditWechat(e.target.value)}
                    className="w-full border-b border-gray-200 py-2 text-sm focus:outline-none focus:border-gray-900"
                  />
               </div>
               <div>
                  <label className="text-xs font-bold text-gray-500 mb-1 block">标签 (空格分隔)</label>
                  <input 
                    type="text" 
                    value={editTags}
                    onChange={e => setEditTags(e.target.value)}
                    className="w-full border-b border-gray-200 py-2 text-sm focus:outline-none focus:border-gray-900"
                    placeholder="例如: 上海 人像 胶片"
                  />
               </div>
             </div>
           </div>

           <div className="p-5 border-t border-gray-100">
             <button 
               onClick={saveProfile}
               className="w-full py-3 bg-gray-900 text-white rounded-full font-bold text-sm shadow-lg active:scale-95 transition-transform"
             >
               保存修改
             </button>
           </div>
        </div>
      </div>
    )
  }

  // --- Main Dashboard View ---
  return (
    <div className="flex flex-col min-h-[calc(100vh-80px)] bg-gray-50 animate-fade-in relative">
      
      {/* 1. Header & Tabs */}
      <div className="bg-white px-5 pt-2 pb-0 sticky top-[60px] z-20 shadow-sm">
        <div className="flex items-center justify-between mb-4">
           <h2 className="text-xl font-bold text-gray-900">我的工作台</h2>
           <button onClick={openProfileEditor} className="text-xs text-gray-500 bg-gray-100 px-3 py-1.5 rounded-full flex items-center gap-1 active:bg-gray-200">
             <Settings size={12} /> 编辑资料
           </button>
        </div>
        
        <div className="flex gap-8">
          <button 
            onClick={() => setActiveTab('GALLERY')}
            className={`pb-3 text-sm font-bold border-b-2 transition-colors relative ${
              activeTab === 'GALLERY' ? 'border-xhs-red text-gray-900' : 'border-transparent text-gray-400'
            }`}
          >
            作品管理
            {activeTab === 'GALLERY' && <span className="absolute -top-1 -right-2 w-1.5 h-1.5 bg-xhs-red rounded-full"/>}
          </button>
          <button 
            onClick={() => setActiveTab('FEEDBACK')}
            className={`pb-3 text-sm font-bold border-b-2 transition-colors relative ${
              activeTab === 'FEEDBACK' ? 'border-xhs-red text-gray-900' : 'border-transparent text-gray-400'
            }`}
          >
            客户咨询
            {leads.some(l => l.status === 'NEW') && (
              <span className="absolute top-0 -right-4 bg-xhs-red text-white text-[9px] px-1.5 rounded-full">
                {leads.filter(l => l.status === 'NEW').length}
              </span>
            )}
          </button>
        </div>
      </div>

      <div className="flex-1 p-4 pb-28 overflow-y-auto">
        
        {/* --- Personal Card Section --- */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-5 mb-6 text-white shadow-lg relative overflow-hidden">
           <div className="flex items-center gap-4 relative z-10">
              <div className="w-16 h-16 rounded-full border-2 border-white/20 p-0.5">
                 <img src={profile.avatar} className="w-full h-full rounded-full object-cover bg-white" />
              </div>
              <div className="flex-1">
                 <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-bold">{profile.name}</h3>
                    <div onClick={openProfileEditor} className="p-1.5 bg-white/10 rounded-full cursor-pointer hover:bg-white/20">
                      <Edit2 size={10} />
                    </div>
                 </div>
                 <p className="text-xs text-white/60 mb-2 truncate">{profile.motto}</p>
                 <div className="flex flex-wrap gap-1">
                    {profile.tags.map(t => (
                      <span key={t} className="text-[9px] bg-white/10 px-1.5 py-0.5 rounded backdrop-blur-sm">#{t}</span>
                    ))}
                 </div>
              </div>
           </div>
           {/* Decor */}
           <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-white/5 rounded-full blur-3xl" />
        </div>

        {/* --- VIEW: GALLERY --- */}
        {activeTab === 'GALLERY' && (
          <div className="space-y-6">
            {/* Stats Overview */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                 <div className="flex items-center gap-2 text-gray-400 mb-1">
                   <Eye size={14} /> <span className="text-xs">总浏览量</span>
                 </div>
                 <p className="text-xl font-bold text-gray-800">12.8k</p>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                 <div className="flex items-center gap-2 text-gray-400 mb-1">
                   <TrendingUp size={14} /> <span className="text-xs">咨询意向</span>
                 </div>
                 <p className="text-xl font-bold text-gray-800">{leads.length}</p>
              </div>
            </div>

            {/* Actions */}
            <div 
              onClick={() => setIsPublishing(true)}
              className="bg-white border-2 border-dashed border-gray-200 rounded-xl p-4 flex items-center justify-center gap-3 cursor-pointer hover:border-xhs-red hover:bg-red-50 transition-colors group"
            >
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 group-hover:bg-xhs-red group-hover:text-white transition-colors">
                <Plus size={20} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-800">发布新作品</h3>
                <p className="text-xs text-gray-400">支持多图、一键生成标签</p>
              </div>
            </div>

            {/* Album List (Grid) */}
            <div>
              <h3 className="text-sm font-bold text-gray-900 mb-3 px-1">已发布 ({albums.length})</h3>
              <div className="grid grid-cols-2 gap-3">
                {albums.map(album => (
                  <div 
                    key={album.id} 
                    onClick={() => setViewingAlbum(album)}
                    className="bg-white p-2 rounded-lg shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow active:scale-95 duration-200"
                  >
                    <div className="aspect-square rounded-lg overflow-hidden relative mb-2 bg-gray-100">
                      <img src={album.images[0]} className="w-full h-full object-cover" />
                      <div className="absolute top-1 right-1 bg-black/40 text-white text-[10px] px-1.5 py-0.5 rounded backdrop-blur-sm">
                        {CATEGORY_NAMES[album.category]}
                      </div>
                    </div>
                    <h4 className="text-xs font-bold text-gray-800 line-clamp-1 mb-1">{album.title}</h4>
                    {album.location && (
                       <div className="flex items-center gap-0.5 text-[9px] text-gray-400 mb-0.5">
                         <MapPin size={9} /> {album.location}
                       </div>
                    )}
                    <div className="flex justify-between items-center text-[10px] text-gray-400">
                      <span>{new Date(album.createAt).toLocaleDateString()}</span>
                      <button className="text-gray-400 hover:text-red-500"><Trash2 size={12} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* --- VIEW: FEEDBACK (Booking Management) --- */}
        {activeTab === 'FEEDBACK' && (
          <div className="space-y-4">
            {leads.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12">
                 <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-3">
                   <MessageSquare className="text-gray-300" size={24} />
                 </div>
                 <p className="text-sm text-gray-400">暂无新的咨询</p>
              </div>
            )}

            {leads.map((lead, idx) => {
              const likedAlbums = getLikedAlbumObjects(lead.likedAlbumIds);
              const isNew = lead.status === 'NEW';
              const booking = lead.booking;
              
              return (
                <div key={idx} className={`bg-white rounded-xl p-4 shadow-sm border transition-all ${isNew ? 'border-l-4 border-l-xhs-red border-y-red-50 border-r-red-50 shadow-red-50' : 'border-gray-100 opacity-80'}`}>
                  {/* Header Info */}
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-3">
                       {/* Avatar with Red Dot if new */}
                       <div className="relative">
                         <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 border border-gray-200 overflow-hidden">
                           {lead.avatar && lead.avatar.startsWith('http') ? (
                             <img src={lead.avatar} className="w-full h-full object-cover" />
                           ) : (
                             <User size={20} />
                           )}
                         </div>
                         {isNew && <div className="absolute top-0 right-0 w-3 h-3 bg-xhs-red rounded-full border-2 border-white animate-pulse"></div>}
                       </div>
                       
                       <div>
                         <div className="flex items-center gap-2">
                           <p className="text-sm font-bold text-gray-900">{lead.userName}</p>
                         </div>
                         <p className="text-[10px] text-gray-400 mt-0.5 flex items-center gap-1">
                           {new Date(lead.timestamp).toLocaleDateString()} {new Date(lead.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                         </p>
                       </div>
                    </div>
                    
                    {/* Status Badge */}
                    {isNew ? (
                      <span className="text-[10px] font-bold text-xhs-red bg-red-50 px-2 py-1 rounded-full border border-red-100">待处理</span>
                    ) : (
                      <span className="text-[10px] font-bold text-gray-400 bg-gray-50 px-2 py-1 rounded-full">已跟进</span>
                    )}
                  </div>

                  {/* Booking Details */}
                  {booking && (
                    <div className="bg-blue-50/50 rounded-lg p-3 mb-3 border border-blue-50 relative overflow-hidden">
                       {/* Watermark Icon */}
                       <Calendar className="absolute -right-3 -bottom-3 text-blue-100 opacity-50 transform rotate-12" size={64} />
                       
                       <h4 className="text-xs font-bold text-blue-700 mb-2 uppercase tracking-wide flex items-center gap-1 relative z-10">
                         <Clock size={12} /> 预约意向
                       </h4>
                       <div className="space-y-1.5 text-sm text-gray-800 relative z-10">
                          <p className="flex items-center justify-between">
                            <span className="text-gray-500 text-xs">拍摄日期</span> 
                            <span className="font-bold font-mono">{booking.date}</span>
                          </p>
                          <p className="flex items-center justify-between">
                            <span className="text-gray-500 text-xs">时间段</span> 
                            <span className="font-bold">{booking.timeSlot === 'MORNING' ? '上午' : booking.timeSlot === 'AFTERNOON' ? '下午' : '日落'}</span>
                          </p>
                          <p className="flex items-center justify-between">
                            <span className="text-gray-500 text-xs">类型</span> 
                            <span className="font-bold">{TYPE_DISPLAY[booking.type]?.split(' ')[0] || booking.type}</span>
                          </p>
                          <div className="border-t border-blue-100 my-1 pt-1">
                             <p className="flex items-center justify-between">
                               <span className="text-gray-500 text-xs">联系电话</span> 
                               <span className="font-bold font-mono text-blue-800">{booking.contactPhone}</span>
                             </p>
                          </div>
                          
                          {booking.albumId && (
                            <div className="mt-2 bg-white/60 p-2 rounded flex items-center gap-2">
                               <div className="w-6 h-6 rounded bg-gray-200 overflow-hidden flex-shrink-0">
                                  <img src={getAlbumTitle(booking.albumId) ? albums.find(a=>a.id===booking.albumId)?.images[0] : ''} className="w-full h-full object-cover" />
                               </div>
                               <span className="text-xs text-gray-600 truncate flex-1">指定风格: {getAlbumTitle(booking.albumId)}</span>
                            </div>
                          )}
                       </div>
                    </div>
                  )}

                  {/* Liked Content Preview */}
                  {likedAlbums.length > 0 && !booking && (
                    <div className="bg-gray-50 rounded-lg p-3 mb-3 border border-gray-100">
                      <p className="text-xs text-gray-500 mb-2 flex items-center gap-1">
                        <Heart size={10} className="fill-gray-400 text-gray-400" />
                        收藏了 <span className="font-bold text-gray-800">{likedAlbums.length}</span> 组作品
                      </p>
                      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                        {likedAlbums.map(a => (
                          <div key={a.id} className="w-12 h-16 rounded-md overflow-hidden flex-shrink-0 border border-gray-200 relative group">
                            <img src={a.images[0]} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  {isNew ? (
                    <div className="flex gap-2">
                       {booking && (
                          <button 
                            onClick={() => handleCopyText(booking.contactPhone)}
                            className="flex-1 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-lg text-xs font-bold flex items-center justify-center gap-2 active:bg-gray-50 transition-colors hover:border-gray-300"
                          >
                            <Copy size={14} /> 复制电话
                          </button>
                       )}
                       <button 
                         onClick={() => handleContact(lead.userId)}
                         className="flex-1 py-2.5 bg-gray-900 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-2 active:bg-black transition-colors shadow-sm hover:shadow-md"
                       >
                         <CheckCircle size={14} />
                         标记已联系
                       </button>
                    </div>
                  ) : (
                    <div className="w-full py-2 bg-gray-50 text-gray-400 rounded-lg text-xs font-medium flex items-center justify-center gap-2 cursor-default border border-gray-100">
                      <CheckCircle size={14} />
                      已完成跟进
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* --- OVERLAY: Admin Album Detail --- */}
      {viewingAlbum && (
        <AdminAlbumDetail 
          album={viewingAlbum}
          onClose={() => setViewingAlbum(null)}
        />
      )}
    </div>
  );
};