import { Lead, BookingRequest } from '../types';

export const saveLikedAlbums = (albumIds: string[]) => {
  try {
    localStorage.setItem('lumiere_likes', JSON.stringify(albumIds));
  } catch (e) {
    console.error('Failed to save likes', e);
  }
};

export const getLikedAlbums = (): string[] => {
  try {
    const stored = localStorage.getItem('lumiere_likes');
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    return [];
  }
};

// New function to submit a booking
export const submitBooking = (booking: BookingRequest) => {
  const currentLeads = getAdminLeads();
  // In a real app, userId is from auth. Here we mock it or use a stored ID.
  const myUserId = 'visitor_current'; 
  
  const existingIndex = currentLeads.findIndex(l => l.userId === myUserId);
  
  if (existingIndex >= 0) {
    currentLeads[existingIndex].booking = booking;
    currentLeads[existingIndex].status = 'NEW';
    currentLeads[existingIndex].timestamp = Date.now();
    currentLeads[existingIndex].userName = booking.contactName || currentLeads[existingIndex].userName;
  } else {
    currentLeads.unshift({
      userId: myUserId,
      userName: booking.contactName || '新客户',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + Date.now(),
      likedAlbumIds: getLikedAlbums(),
      booking: booking,
      status: 'NEW',
      timestamp: Date.now()
    });
  }
  localStorage.setItem('lumiere_leads', JSON.stringify(currentLeads));
};

export const getAdminLeads = (): Lead[] => {
  try {
    const stored = localStorage.getItem('lumiere_leads');
    // Return mock data if empty for demo purposes
    if (!stored) {
       return [
         {
           userId: 'mock_01',
           userName: 'Kiki',
           avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kiki',
           likedAlbumIds: ['1', '3'],
           booking: {
             contactName: 'Kiki',
             contactPhone: '13800000000',
             date: '2024-06-01',
             timeSlot: 'AFTERNOON',
             type: 'PERSONAL'
           },
           status: 'NEW',
           timestamp: Date.now() - 3600000
         },
         {
           userId: 'mock_02',
           userName: '是西西呀',
           avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Coco',
           likedAlbumIds: ['2'],
           status: 'CONTACTED',
           timestamp: Date.now() - 86400000
         }
       ]
    }
    return JSON.parse(stored);
  } catch (e) {
    return [];
  }
};

export const updateLeadStatus = (userId: string, status: Lead['status']) => {
  const leads = getAdminLeads();
  const idx = leads.findIndex(l => l.userId === userId);
  if (idx >= 0) {
    leads[idx].status = status;
    localStorage.setItem('lumiere_leads', JSON.stringify(leads));
  }
  return leads;
};

export const createPhotoObject = (file: File): string => {
  return URL.createObjectURL(file);
};
