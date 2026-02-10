
export type Category = 'ALL' | 'PORTRAIT' | 'STREET' | 'FILM' | 'MOOD';

export interface Album {
  id: string;
  images: string[]; // Array of URLs. First one is cover.
  category: Category;
  title: string;
  description: string; // The social media text
  location?: string; // New field for shooting location
  tags: string[];
  createAt: number;
}

export interface PhotographerProfile {
  name: string;
  avatar: string;
  motto: string;
  wechatId: string;
  wechatQr?: string; // QR Code URL
  tags: string[];
}

export interface BookingRequest {
  contactName: string;
  contactPhone: string;
  date: string;
  timeSlot: string;
  type: string; // 'PERSONAL' | 'COUPLE' | 'COMMERCIAL'
  albumId?: string; // The specific album they are interested in
}

export interface Lead {
  userId: string;
  userName: string; // Mock name like "Visitor 857"
  avatar: string; // Mock avatar
  likedAlbumIds: string[];
  booking?: BookingRequest; // New field for booking details
  status: 'NEW' | 'CONTACTED' | 'BOOKED' | 'DONE';
  timestamp: number;
}
