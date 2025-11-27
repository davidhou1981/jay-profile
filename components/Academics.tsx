import React from 'react';
import { BookOpen, Users, Heart, Star } from 'lucide-react';

const Academics: React.FC = () => {
  return (
    <section id="academics" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Academic Profile */}
          <div>
            <div className="flex items-center mb-8">
              <div className="p-3 bg-secondary/10 rounded-lg mr-4">
                <BookOpen className="w-8 h-8 text-secondary" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-slate-900">Academic Profile</h2>
                <p className="text-slate-500">Scholar-Athlete Balance</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="p-6 bg-slate-50 rounded-xl border border-slate-100 text-center">
                <div className="text-3xl font-bold text-slate-900">3.95</div>
                <div className="text-sm text-slate-500 font-medium">GPA (Unweighted)</div>
              </div>
              <div className="p-6 bg-slate-50 rounded-xl border border-slate-100 text-center">
                <div className="text-3xl font-bold text-slate-900">1480</div>
                <div className="text-sm text-slate-500 font-medium">SAT Score</div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-3">Target Major</h4>
                <p className="text-lg text-slate-700 bg-blue-50 border-l-4 border-secondary pl-4 py-2">
                  Computer Science / Data Science
                </p>
              </div>

              <div>
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-3">Rigorous Coursework</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <li className="flex items-center text-slate-700"><Star className="w-4 h-4 text-accent mr-2" /> AP Calculus BC</li>
                  <li className="flex items-center text-slate-700"><Star className="w-4 h-4 text-accent mr-2" /> AP Physics C</li>
                  <li className="flex items-center text-slate-700"><Star className="w-4 h-4 text-accent mr-2" /> AP Computer Science A</li>
                  <li className="flex items-center text-slate-700"><Star className="w-4 h-4 text-accent mr-2" /> AP English Lang</li>
                  <li className="flex items-center text-slate-700"><Star className="w-4 h-4 text-accent mr-2" /> Honors Chemistry</li>
                </ul>
              </div>

              <div>
                 <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-3">Awards</h4>
                 <ul className="list-disc list-inside text-slate-700 space-y-1">
                    <li>Principal's Honor Roll (All Semesters)</li>
                    <li>National Merit Scholar Semifinalist</li>
                    <li>State Science Fair: 2nd Place (Environmental Engineering)</li>
                 </ul>
              </div>
            </div>
          </div>

          {/* Leadership & Character */}
          <div>
            <div className="flex items-center mb-8">
              <div className="p-3 bg-accent/10 rounded-lg mr-4">
                <Users className="w-8 h-8 text-accent" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-slate-900">Leadership & Service</h2>
                <p className="text-slate-500">Impact Beyond the Pool</p>
              </div>
            </div>

            <div className="space-y-8">
              <div className="flex">
                <div className="flex-shrink-0 mt-1">
                   <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center font-bold text-secondary">1</div>
                </div>
                <div className="ml-4">
                  <h4 className="text-lg font-bold text-slate-900">Varsity Team Captain</h4>
                  <p className="mt-1 text-slate-600">
                    Lead 40+ swimmers. Initiated the "Big/Little" mentorship program pairing seniors with freshmen to reduce dropout rates and improve team cohesion.
                  </p>
                </div>
              </div>

              <div className="flex">
                <div className="flex-shrink-0 mt-1">
                   <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center font-bold text-secondary">2</div>
                </div>
                <div className="ml-4">
                  <h4 className="text-lg font-bold text-slate-900">Swim Lessons Volunteer</h4>
                  <p className="mt-1 text-slate-600">
                    Volunteer instructor for "Water Safety for All," providing free swim lessons to underprivileged youth in the community (50+ hours).
                  </p>
                </div>
              </div>

              <div className="flex">
                <div className="flex-shrink-0 mt-1">
                   <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center font-bold text-secondary">3</div>
                </div>
                <div className="ml-4">
                  <h4 className="text-lg font-bold text-slate-900">Robotics Club Lead Programmer</h4>
                  <p className="mt-1 text-slate-600">
                    Apply logic and problem-solving skills outside of sports. Led the programming team to State Finals.
                  </p>
                </div>
              </div>

               <div className="mt-8 p-6 bg-slate-900 rounded-xl text-white">
                  <h4 className="flex items-center text-lg font-semibold mb-2">
                    <Heart className="w-5 h-5 text-red-500 mr-2" /> Personal Interests
                  </h4>
                  <p className="text-slate-300">
                    Beyond the black line, I am passionate about <strong>Guitar</strong>, <strong>Landscape Photography</strong>, and building <strong>Mechanical Keyboards</strong>.
                  </p>
               </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Academics;
