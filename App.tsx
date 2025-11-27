import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Athletics from './components/Athletics';
import Growth from './components/Growth';
import Academics from './components/Academics';
import Contact from './components/Contact';
import AdminModal from './components/AdminModal';
import { VideoItem, TimelineEvent } from './types';

// Initial Data
const initialVideos: VideoItem[] = [
  { id: 'v1', title: '50 Free - 22.01 PB', description: 'Lane 4, State Champs Finals', thumbnail: 'https://picsum.photos/seed/v1/400/225' },
  { id: 'v2', title: '100 Fly - Technical Analysis', description: 'Side view, underwater focus', thumbnail: 'https://picsum.photos/seed/v2/400/225' },
  { id: 'v3', title: 'Start & Turn Breakdown', description: 'Training session, Nov 2024', thumbnail: 'https://picsum.photos/seed/v3/400/225' },
];

const initialEvents: TimelineEvent[] = [
  {
    id: 'e1',
    year: '2022',
    title: 'The Spark',
    category: 'personal',
    description: 'Shifted focus from multi-sport to dedicated swimming. Realized that the discipline required for swimming translated directly to academic success.',
    image: 'https://picsum.photos/seed/spark/800/400'
  },
  {
    id: 'e2',
    year: '2023',
    title: 'Overcoming Injury',
    category: 'swimming',
    description: 'Suffered a shoulder setback. Spent 3 months on kick-only sets and dryland. Learned the value of patience and rehabilitation, returning to set a PB within 2 months of full clearance.',
  },
  {
    id: 'e3',
    year: '2024',
    title: 'Team Captaincy',
    category: 'personal',
    description: 'Elected Junior Captain of high school team. Organized morning study halls for student-athletes and mediated team conflicts, fostering a supportive relay culture.',
  },
  {
    id: 'e4',
    year: '2025',
    title: 'Breaking Through',
    category: 'swimming',
    description: 'Achieved first Olympic Trials standard. This milestone was not just physical, but mental proof that consistency compounds over time.',
    image: 'https://picsum.photos/seed/breakthrough/800/400'
  },
];

function App() {
  const [videos, setVideos] = useState<VideoItem[]>(initialVideos);
  const [events, setEvents] = useState<TimelineEvent[]>(initialEvents);
  
  // Auth State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  // Modal State
  const [modalType, setModalType] = useState<'login' | 'video' | 'event' | null>(null);
  const [editingItem, setEditingItem] = useState<any>(null);

  // Auth Handlers
  const handleLoginClick = () => setModalType('login');
  const handleLogoutClick = () => setIsLoggedIn(false);
  const handleLoginSubmit = (data: any) => {
    if (data.password === 'admin') {
      setIsLoggedIn(true);
      setModalType(null);
    } else {
      alert('Incorrect password');
    }
  };

  // Video Handlers
  const openAddVideo = () => { setEditingItem(null); setModalType('video'); };
  const openEditVideo = (video: VideoItem) => { setEditingItem(video); setModalType('video'); };
  const handleDeleteVideo = (id: string) => {
    if (window.confirm('Are you sure you want to delete this video?')) {
      setVideos(prev => prev.filter(v => v.id !== id));
    }
  };
  const handleSaveVideo = (data: any) => {
    if (editingItem) {
      setVideos(prev => prev.map(v => v.id === editingItem.id ? { ...v, ...data } : v));
    } else {
      const newVideo = { ...data, id: Date.now().toString() };
      setVideos(prev => [...prev, newVideo]);
    }
    setModalType(null);
  };

  // Event Handlers
  const openAddEvent = () => { setEditingItem(null); setModalType('event'); };
  const openEditEvent = (event: TimelineEvent) => { setEditingItem(event); setModalType('event'); };
  const handleDeleteEvent = (id: string) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      setEvents(prev => prev.filter(e => e.id !== id));
    }
  };
  const handleSaveEvent = (data: any) => {
    if (editingItem) {
      setEvents(prev => prev.map(e => e.id === editingItem.id ? { ...e, ...data } : e));
    } else {
      const newEvent = { ...data, id: Date.now().toString() };
      // Sort by year for display logic if we wanted, but sticking to append for now
      setEvents(prev => [...prev, newEvent]);
    }
    setModalType(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-secondary selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Athletics 
          videos={videos} 
          isLoggedIn={isLoggedIn} 
          onAddVideo={openAddVideo}
          onEditVideo={openEditVideo}
          onDeleteVideo={handleDeleteVideo}
        />
        <Growth 
          events={events}
          isLoggedIn={isLoggedIn}
          onAddEvent={openAddEvent}
          onEditEvent={openEditEvent}
          onDeleteEvent={handleDeleteEvent}
        />
        <Academics />
      </main>
      <Contact 
        onLoginClick={handleLoginClick} 
        isLoggedIn={isLoggedIn}
        onLogoutClick={handleLogoutClick}
      />

      <AdminModal 
        isOpen={!!modalType}
        type={modalType || 'login'} // Default to login if null to satisfy TS, though isOpen handles rendering
        initialData={editingItem}
        onClose={() => setModalType(null)}
        onSave={modalType === 'login' ? handleLoginSubmit : modalType === 'video' ? handleSaveVideo : handleSaveEvent}
      />
    </div>
  );
}

export default App;