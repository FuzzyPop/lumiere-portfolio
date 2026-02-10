import React from 'react';
import { X, Camera, Sparkles, Clock } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const GuidePanel: React.FC<Props> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center px-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Card */}
      <div className="relative w-full max-w-sm bg-white rounded-2xl shadow-2xl overflow-hidden animate-scale-up">
        {/* Decorative Header */}
        <div className="bg-[#FFEFEF] p-6 text-center border-b border-[#FFE5E5]">
          <h2 className="text-xl font-bold text-xhs-text mb-1">📸 约拍小贴士</h2>
          <p className="text-xs text-xhs-red tracking-widest uppercase">READ BEFORE BOOKING</p>
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-1 bg-white/50 rounded-full hover:bg-white text-gray-500 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center flex-shrink-0">
              <Camera size={20} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-800 mb-1">风格确认</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                建议先在“心动清单”中选好喜欢的风格。发给我参考图，我们能更高效地沟通服装和场地。
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-purple-50 text-purple-500 flex items-center justify-center flex-shrink-0">
              <Sparkles size={20} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-800 mb-1">妆造建议</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                写真建议淡妆为主（除非拍摄Y2K辣妹风）。头发保持干爽蓬松，可以准备2-3套不同色系的服装。
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-orange-50 text-orange-500 flex items-center justify-center flex-shrink-0">
              <Clock size={20} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-800 mb-1">交付周期</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                拍摄后 24 小时内给底片；精修图需 5-7 个工作日。如需加急请提前沟通。
              </p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-gray-50 text-center">
          <button 
            onClick={onClose}
            className="w-full py-3 rounded-full bg-xhs-text text-white text-xs font-bold tracking-wider shadow-md active:scale-95 transition-transform"
          >
            我知道了
          </button>
        </div>
      </div>
    </div>
  );
};