import React, { useState } from 'react';
import { PersonalBest, VideoItem } from '../types';
import { PlayCircle, Dumbbell, Ruler, Activity, Plus, Pencil, Trash2 } from 'lucide-react';

interface AthleticsProps {
  videos: VideoItem[];
  isLoggedIn: boolean;
  onEditVideo: (video: VideoItem) => void;
  onDeleteVideo: (id: string) => void;
  onAddVideo: () => void;
}

const Athletics: React.FC<AthleticsProps> = ({ videos, isLoggedIn, onEditVideo, onDeleteVideo, onAddVideo }) => {
  const [activeTab, setActiveTab] = useState<'SCY' | 'LCM'>('SCY');

  // Static Data for Times (As requested, only videos are editable dynamically)
  const scyTimes: PersonalBest[] = [
    { event: '50 Free', time: '22.01', date: 'Mar 2025', meet: 'State Championships', standard: 'AAAA' },
    { event: '100 Free', time: '48.20', date: 'Feb 2025', meet: 'Regional Finals', standard: 'AAA' },
    { event: '100 Fly', time: '51.15', date: 'Dec 2024', meet: 'Winter Juniors', standard: 'Futures' },
    { event: '200 IM', time: '1:54.30', date: 'Nov 2024', meet: 'Club Invite', standard: 'AAA' },
  ];

  const lcmTimes: PersonalBest[] = [
    { event: '50 Free', time: '24.90', date: 'Jul 2024', meet: 'Summer Sectionals', standard: 'AAAA' },
    { event: '100 Free', time: '54.50', date: 'Jul 2024', meet: 'Summer Sectionals', standard: 'AAA' },
    { event: '100 Fly', time: '57.80', date: 'Jun 2024', meet: 'Intl Cup', standard: 'Futures' },
  ];

  const currentTimes = activeTab === 'SCY' ? scyTimes : lcmTimes;

  return (
    <section id="athletics" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Athletic Profile</h2>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full"></div>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Verified competition results and technical capabilities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Left Column: Physical & Training Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
                <Ruler className="mr-2 text-secondary" /> Physical Stats
              </h3>
              <ul className="space-y-4">
                <li className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="text-slate-600">Height</span>
                  <span className="font-semibold text-slate-900">6' 1"</span>
                </li>
                <li className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="text-slate-600">Weight</span>
                  <span className="font-semibold text-slate-900">175 lbs</span>
                </li>
                <li className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="text-slate-600">Wingspan</span>
                  <span className="font-semibold text-slate-900">6' 4"</span>
                </li>
                <li className="flex justify-between pb-2">
                  <span className="text-slate-600">Shoe Size</span>
                  <span className="font-semibold text-slate-900">11.5 US</span>
                </li>
              </ul>
            </div>

            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
                <Dumbbell className="mr-2 text-secondary" /> Training Environment
              </h3>
              <div className="space-y-4 text-sm text-slate-700">
                <div>
                  <strong className="block text-slate-900">Club Team</strong>
                  Aquatic Stars Swim Club (ASSC)
                </div>
                <div>
                  <strong className="block text-slate-900">Head Coach</strong>
                  Coach Sarah Thompson<br/>
                  <span className="text-slate-500 italic">coach.email@example.com</span>
                </div>
                <div>
                  <strong className="block text-slate-900">Volume</strong>
                  20 hours/week (9 water sessions, 3 dryland)
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Times & Videos */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Times Table */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-slate-900 flex items-center">
                  <Activity className="mr-2 text-secondary" /> Personal Bests
                </h3>
                <div className="flex bg-slate-100 rounded-lg p-1">
                  <button
                    onClick={() => setActiveTab('SCY')}
                    className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${activeTab === 'SCY' ? 'bg-white text-secondary shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
                  >
                    SCY
                  </button>
                  <button
                    onClick={() => setActiveTab('LCM')}
                    className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${activeTab === 'LCM' ? 'bg-white text-secondary shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
                  >
                    LCM
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto bg-white border border-slate-200 rounded-lg shadow-sm">
                <table className="min-w-full divide-y divide-slate-200">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Event</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Time</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Standard</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Meet / Date</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-slate-200">
                    {currentTimes.map((pb, idx) => (
                      <tr key={idx} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-900">{pb.event}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-secondary">{pb.time}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                            {pb.standard}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                          {pb.meet} <span className="text-slate-400">| {pb.date}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Video Portfolio */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-slate-900 flex items-center">
                  <PlayCircle className="mr-2 text-secondary" /> Race Footage
                </h3>
                {isLoggedIn && (
                  <button 
                    onClick={onAddVideo}
                    className="flex items-center gap-1 px-3 py-1 bg-secondary text-white text-sm font-bold rounded hover:bg-blue-600 transition"
                  >
                    <Plus size={16} /> Add Video
                  </button>
                )}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {videos.map((video) => (
                  <div key={video.id} className="group relative bg-slate-900 rounded-lg overflow-hidden shadow-lg aspect-video cursor-pointer hover:ring-4 hover:ring-secondary/50 transition-all">
                    <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <PlayCircle className="w-12 h-12 text-white opacity-90 group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                      <h4 className="text-white font-bold text-sm">{video.title}</h4>
                      <p className="text-slate-300 text-xs">{video.description}</p>
                    </div>

                    {/* Admin Overlay Controls */}
                    {isLoggedIn && (
                      <div className="absolute top-2 right-2 flex space-x-2 z-20">
                        <button 
                          onClick={(e) => { e.stopPropagation(); onEditVideo(video); }}
                          className="p-1.5 bg-white text-slate-900 rounded-full hover:bg-secondary hover:text-white transition"
                        >
                          <Pencil size={14} />
                        </button>
                        <button 
                          onClick={(e) => { e.stopPropagation(); onDeleteVideo(video.id); }}
                          className="p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600 transition"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-500 mt-2 text-right">* Click to play via external player</p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Athletics;