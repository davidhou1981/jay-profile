import React from 'react';
import { TimelineEvent } from '../types';
import { Plus, Pencil, Trash2 } from 'lucide-react';

interface GrowthProps {
  events: TimelineEvent[];
  isLoggedIn: boolean;
  onEditEvent: (event: TimelineEvent) => void;
  onDeleteEvent: (id: string) => void;
  onAddEvent: () => void;
}

const Growth: React.FC<GrowthProps> = ({ events, isLoggedIn, onEditEvent, onDeleteEvent, onAddEvent }) => {
  return (
    <section id="journey" className="py-20 bg-slate-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16 relative">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">My Journey</h2>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full"></div>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            From the first dive to leadership. A story of resilience and character.
          </p>
          {isLoggedIn && (
            <div className="absolute top-0 right-0">
               <button 
                onClick={onAddEvent}
                className="flex items-center gap-1 px-3 py-1 bg-secondary text-white text-sm font-bold rounded hover:bg-blue-600 transition shadow-sm"
              >
                <Plus size={16} /> Add Event
              </button>
            </div>
          )}
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-slate-300"></div>

          <div className="space-y-12">
            {events.map((event, index) => (
              <div key={event.id} className={`flex flex-col md:flex-row items-center justify-between ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Content Side */}
                <div className="w-full md:w-5/12 mb-4 md:mb-0">
                  <div className={`p-6 bg-white rounded-xl shadow-md border border-slate-100 relative group ${index % 2 === 0 ? 'text-left' : 'md:text-right text-left'}`}>
                    
                    {/* Admin Controls */}
                    {isLoggedIn && (
                      <div className={`absolute -top-3 ${index % 2 === 0 ? '-right-3' : '-right-3 md:-left-3'} flex space-x-1 z-20`}>
                         <button 
                          onClick={() => onEditEvent(event)}
                          className="p-1.5 bg-secondary text-white rounded-full hover:bg-blue-700 shadow-sm"
                        >
                          <Pencil size={12} />
                        </button>
                         <button 
                          onClick={() => onDeleteEvent(event.id)}
                          className="p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600 shadow-sm"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    )}

                    {/* Optional Image */}
                    {event.image && (
                      <div className="mb-4 rounded-lg overflow-hidden h-40 w-full">
                        <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                      </div>
                    )}

                    <span className="inline-block px-3 py-1 mb-2 text-xs font-semibold rounded-full bg-blue-50 text-blue-600 uppercase">
                      {event.category}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{event.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {event.description}
                    </p>
                    
                    {/* Arrow for desktop */}
                    <div className={`hidden md:block absolute top-6 w-4 h-4 bg-white border-t border-r border-slate-100 transform rotate-45 ${index % 2 === 0 ? '-left-2 border-b-0 border-r-0 border-l border-t shadow-[-2px_-2px_4px_rgba(0,0,0,0.02)]' : '-right-2 shadow-[2px_-2px_4px_rgba(0,0,0,0.02)]'}`}></div>
                  </div>
                </div>

                {/* Center Point */}
                <div className="relative flex items-center justify-center w-12 h-12 z-10">
                  <div className="w-12 h-12 rounded-full bg-white border-4 border-secondary flex items-center justify-center shadow-lg">
                    <span className="text-xs font-bold text-slate-900">{event.year}</span>
                  </div>
                </div>

                {/* Empty Space for alignment */}
                <div className="w-full md:w-5/12 hidden md:block"></div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Growth;