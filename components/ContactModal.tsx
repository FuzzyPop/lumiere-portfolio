import React, { useState, useEffect } from 'react';
import { X, CheckCircle, Copy, MessageCircle, Calendar, Clock, Phone, User, Heart, ChevronRight, Tag } from 'lucide-react';
import { PhotographerProfile, Album } from '../types';
import { submitBooking } from '../services/storage';
import { CATEGORY_NAMES } from '../constants';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  profile: PhotographerProfile;
  prefilledAlbumId?: string;
  albums: Album[];
  likedAlbumIds?: string[];
}

type Step = 'FORM' | 'SUCCESS';

// Configuration
const TYPE_CONFIG: Record<string, { label: string; price: string; desc: string }> = {
  PERSONAL: { label: '个人写真', price: '¥1280', desc: '含1组妆造/底片全送' },
  COUPLE: { label: '双人/闺蜜', price: '¥1880', desc: '含2人妆造/精修9张' },
  COMMERCIAL: { label: '商业/品牌', price: '需报价', desc: '寄拍/商用授权' },
};

export const ContactModal: React.FC<Props> = ({ isOpen, onClose, profile, prefilledAlbumId, albums, likedAlbumIds = [] }) => {
  const [step, setStep] = useState<Step>('FORM');
  const [copied, setCopied] = useState(false);
  
  // Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('AFTERNOON');
  const [type, setType] = useState('PERSONAL');
  const [selectedAlbumId, setSelectedAlbumId] = useState('');

  // Reset logic
  useEffect(() => {
    if (isOpen) {
      setStep('FORM');
      if (prefilledAlbumId) {
        setSelectedAlbumId(prefilledAlbumId);
      } else {
        setSelectedAlbumId('');
      }
    }
  }, [isOpen, prefilledAlbumId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !date) {
      alert('请填写完整信息');
      return;
    }
    
    submitBooking({
      contactName: name,
      contactPhone: phone,
      date,
      timeSlot: time,
      type,
      albumId: selectedAlbumId
    });

    setStep('SUCCESS');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(profile.wechatId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Helper to get album details
  const getAlbumDetails = (id: string) => albums.find(a => a.id === id);
  const targetAlbum = selectedAlbumId ? getAlbumDetails(selectedAlbumId) : null;
  const likedAlbums = albums.filter(a => likedAlbumIds.includes(a.id));

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center sm:px-4">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-sm bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden animate-slide-up flex flex-col max-h-[90vh]">
        
        {/* --- STEP 1: FORM --- */}
        {step === 'FORM' && (
          <>
            <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0 z-10">
              <div>
                <h3 className="font-bold text-lg text-xhs-text">预约拍摄</h3>
                <p className="text-[10px] text-gray-400">填写意向，摄影师会尽快联系您</p>
              </div>
              <button onClick={onClose} className="p-1 text-xhs-gray hover:text-xhs-text">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 pb-8 space-y-6">
              
              {/* 1. Visual Album Selection (Auto-filled) */}
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide flex items-center gap-1">
                   心动风格 / 参考
                   {prefilledAlbumId && <span className="bg-red-100 text-xhs-red text-[9px] px-1.5 rounded-sm">已自动填充</span>}
                </label>
                
                {targetAlbum ? (
                   // Case A: Specific Album Selected
                   <div className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg border border-gray-100 relative animate-fade-in">
                      <div className="w-12 h-16 rounded overflow-hidden flex-shrink-0 bg-gray-200">
                        <img src={targetAlbum.images[0]} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0 py-0.5">
                         <div className="flex items-center gap-2 mb-1">
                            <span className="text-[10px] bg-white border border-gray-200 px-1 rounded text-gray-500">{CATEGORY_NAMES[targetAlbum.category]}</span>
                         </div>
                         <p className="text-sm font-bold text-gray-900 truncate">{targetAlbum.title}</p>
                         <p className="text-[10px] text-gray-400 truncate mt-0.5">ID: {targetAlbum.id}</p>
                      </div>
                      <button 
                        onClick={() => setSelectedAlbumId('')} 
                        className="text-[10px] text-gray-400 underline absolute top-3 right-3 hover:text-xhs-red"
                      >
                        更换
                      </button>
                   </div>
                ) : likedAlbums.length > 0 ? (
                   // Case B: Show Likes as options
                   <div className="space-y-2">
                     <p className="text-[10px] text-gray-400">从你的收藏中选择一张作为参考：</p>
                     <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
                        {likedAlbums.map(album => (
                          <div 
                            key={album.id}
                            onClick={() => setSelectedAlbumId(album.id)}
                            className="w-20 flex-shrink-0 cursor-pointer group"
                          >
                             <div className="aspect-[3/4] rounded-lg overflow-hidden border border-gray-200 group-hover:border-xhs-red transition-colors relative">
                               <img src={album.images[0]} className="w-full h-full object-cover" />
                               <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10" />
                             </div>
                             <p className="text-[10px] text-gray-600 truncate mt-1 text-center">{album.title}</p>
                          </div>
                        ))}
                     </div>
                   </div>
                ) : (
                   // Case C: Standard Select
                   <select 
                      value={selectedAlbumId} 
                      onChange={(e) => setSelectedAlbumId(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-3 text-sm focus:outline-none focus:border-xhs-red"
                    >
                      <option value="">-- 如有喜欢的风格请选择 --</option>
                      {albums.map(a => (
                        <option key={a.id} value={a.id}>
                          {a.title} ({CATEGORY_NAMES[a.category]})
                        </option>
                      ))}
                    </select>
                )}
              </div>

              {/* 2. Type Selection with Price */}
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide">拍摄类型 & 预算参考</label>
                <div className="grid grid-cols-3 gap-2">
                  {Object.entries(TYPE_CONFIG).map(([key, config]) => (
                    <button
                      key={key}
                      onClick={() => setType(key)}
                      className={`
                        py-3 px-1 rounded-xl border text-center transition-all flex flex-col items-center justify-between gap-1 h-20
                        ${type === key 
                          ? 'border-xhs-red bg-red-50/50 text-xhs-red shadow-sm ring-1 ring-xhs-red' 
                          : 'border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50'}
                      `}
                    >
                      <span className="block text-xs font-bold">{config.label}</span>
                      <span className={`text-sm font-black ${type === key ? 'text-xhs-red' : 'text-gray-900'}`}>
                         {config.price}
                      </span>
                      <span className="text-[9px] text-gray-400 scale-90 opacity-80">{config.price.includes('询') ? '定制方案' : '起'}</span>
                    </button>
                  ))}
                </div>
                {/* Price Description Bubble */}
                <div className="mt-2 bg-gray-50 px-3 py-2 rounded-lg flex items-start gap-2">
                  <Tag size={12} className="mt-0.5 text-gray-400" />
                  <p className="text-[10px] text-gray-500">
                    <span className="font-bold text-gray-700">{TYPE_CONFIG[type].label}:</span> {TYPE_CONFIG[type].desc}
                  </p>
                </div>
              </div>

              {/* 3. Date & Time */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                   <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide">期望日期</label>
                   <div className="relative">
                     <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                     <input 
                       type="date" 
                       value={date}
                       onChange={e => setDate(e.target.value)}
                       className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:border-xhs-red"
                     />
                   </div>
                </div>
                <div>
                   <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide">时间段</label>
                   <div className="relative">
                     <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                     <select 
                       value={time}
                       onChange={e => setTime(e.target.value)}
                       className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:border-xhs-red appearance-none"
                     >
                       <option value="MORNING">上午 (9-12)</option>
                       <option value="AFTERNOON">下午 (13-17)</option>
                       <option value="SUNSET">日落 (17-19)</option>
                     </select>
                   </div>
                </div>
              </div>

              {/* 4. Contact Info */}
              <div className="space-y-4 pt-2">
                 <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input 
                      type="text" 
                      placeholder="如何称呼您"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      className="w-full border-b border-gray-200 pl-10 pr-3 py-3 text-sm focus:outline-none focus:border-xhs-red transition-colors placeholder-gray-300"
                    />
                 </div>
                 <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input 
                      type="tel" 
                      placeholder="联系电话 / 微信号"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      className="w-full border-b border-gray-200 pl-10 pr-3 py-3 text-sm focus:outline-none focus:border-xhs-red transition-colors placeholder-gray-300"
                    />
                 </div>
              </div>

              {/* Notice */}
              <div className="bg-orange-50 p-3 rounded-lg text-[11px] text-orange-700 leading-relaxed flex gap-2 items-start">
                 <div className="mt-0.5"><MessageCircle size={12} /></div>
                 <div>最终档期以微信沟通且支付定金为准。</div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="p-5 border-t border-gray-100 bg-white">
               <button
                 onClick={handleSubmit}
                 className="w-full py-3.5 bg-gray-900 text-white rounded-full font-bold text-sm tracking-wide shadow-lg active:scale-95 transition-transform flex justify-center items-center gap-2"
               >
                 <span>发送预约意向</span>
                 <ChevronRight size={16} />
               </button>
            </div>
          </>
        )}

        {/* --- STEP 2: SUCCESS / QR CODE --- */}
        {step === 'SUCCESS' && (
          <div className="p-8 flex flex-col items-center text-center animate-fade-in">
             <div className="w-16 h-16 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-4">
               <CheckCircle size={32} />
             </div>
             <h3 className="text-xl font-bold text-gray-900 mb-2">已收到您的意向</h3>
             <p className="text-sm text-gray-500 mb-8 max-w-[240px]">
               请长按下方二维码添加摄影师微信，确认最终档期和拍摄方案。
             </p>

             <div className="bg-white p-2 rounded-xl shadow-md border border-gray-100 mb-6">
                {profile.wechatQr ? (
                  <img src={profile.wechatQr} alt="WeChat QR" className="w-48 h-48 object-cover rounded-lg" />
                ) : (
                  <div className="w-48 h-48 bg-gray-100 flex items-center justify-center text-gray-400 text-xs">
                    暂无二维码
                  </div>
                )}
             </div>

             <div className="w-full bg-gray-50 rounded-lg p-3 flex items-center justify-between mb-6">
                <span className="text-sm text-gray-500 pl-2">微信号: <span className="text-gray-900 font-bold">{profile.wechatId}</span></span>
                <button 
                  onClick={handleCopy}
                  className="bg-white border border-gray-200 px-3 py-1.5 rounded-full text-xs font-bold text-gray-700 active:bg-gray-100"
                >
                  {copied ? '已复制' : '复制'}
                </button>
             </div>

             <button 
               onClick={onClose}
               className="text-gray-400 text-sm hover:text-gray-600 underline decoration-gray-300 underline-offset-4"
             >
               关闭窗口
             </button>
          </div>
        )}

      </div>
    </div>
  );
};