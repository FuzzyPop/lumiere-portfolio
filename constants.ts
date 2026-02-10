import { Album, PhotographerProfile, Category } from './types';

export const CATEGORY_NAMES: Record<Category, string> = {
  ALL: '全部',
  PORTRAIT: '多巴胺写真',
  MOOD: '情绪特写',
  STREET: '城市漫游',
  FILM: '胶片记忆',
};

export const PHOTOGRAPHER: PhotographerProfile = {
  name: "林晨 | Lin Chen",
  avatar: "https://images.unsplash.com/photo-1595956553838-14254aff9071?w=200&h=200&fit=crop",
  motto: "捕捉色彩与光影的怦然心动",
  wechatId: "linchen_2024",
  wechatQr: "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=linchen_2024_demo",
  tags: ["上海", "人像", "胶片"]
};

// Updated with Asian/Chinese style portraits
export const ALBUMS: Album[] = [
  {
    id: '1',
    images: [
      'https://images.unsplash.com/photo-1552699609-8002b806f152?q=80&w=800&auto=format&fit=crop', 
      'https://images.unsplash.com/photo-1531123414780-f74242c2b052?q=80&w=800&auto=format&fit=crop', 
      'https://images.unsplash.com/photo-1519699047748-40ba5266f2bb?q=80&w=800&auto=format&fit=crop'
    ],
    category: 'PORTRAIT',
    title: '夏日多巴胺 · 橘子汽水',
    description: '想做你夏日里的气泡水。高饱和度的色彩撞击，记录少女最明媚的笑容。',
    location: '上海 · 世纪公园',
    tags: ['元气', '少女', '多巴胺', '高饱和'],
    createAt: Date.now()
  },
  {
    id: '2',
    images: [
      'https://images.unsplash.com/photo-1545912452-8a1591fecc8f?q=80&w=800&auto=format&fit=crop', 
      'https://images.unsplash.com/photo-1550921026-6a2c368d195d?q=80&w=800&auto=format&fit=crop', 
      'https://images.unsplash.com/photo-1618035176008-0138933bd6a5?q=80&w=800&auto=format&fit=crop'
    ],
    category: 'STREET',
    title: '城市漫步 · 弄堂里的时光',
    description: '在老上海的弄堂里，捕捉最自然的街头时尚感。光影斑驳间，是岁月留下的温柔。',
    location: '上海 · 静安别墅',
    tags: ['街拍', '时尚', '弄堂'],
    createAt: Date.now() - 100000
  },
  {
    id: '3',
    images: [
      'https://images.unsplash.com/photo-1609505848912-b7c3b8b4beda?q=80&w=800&auto=format&fit=crop', 
      'https://images.unsplash.com/photo-1534008272529-6825c065f4d9?q=80&w=800&auto=format&fit=crop', 
      'https://images.unsplash.com/photo-1493106819266-68647b20534c?q=80&w=800&auto=format&fit=crop'
    ],
    category: 'MOOD',
    title: '情绪特写 · 听风的声音',
    description: '无需繁杂的背景，一个眼神就足够讲述故事。清冷感的色调，还原最真实的你。',
    location: '杭州 · 西湖边',
    tags: ['情绪', '特写', '氛围感'],
    createAt: Date.now() - 200000
  },
  {
    id: '4',
    images: [
      'https://images.unsplash.com/photo-1525430142375-9e60f7e04deb?q=80&w=800&auto=format&fit=crop', 
      'https://images.unsplash.com/photo-1485230948927-e72753066346?q=80&w=800&auto=format&fit=crop', 
      'https://images.unsplash.com/photo-1512813195386-6c8111629090?q=80&w=800&auto=format&fit=crop'
    ],
    category: 'FILM',
    title: '复古胶片 · 1998',
    description: '仿佛穿越回千禧年。颗粒感、柔光镜，还原那个年代的纯真与浪漫。',
    location: '香港 · 旺角',
    tags: ['胶片', '复古', '港风'],
    createAt: Date.now() - 300000
  }
];