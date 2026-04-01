import React, { useState } from 'react';
import { 
  Wrench, Zap, Hammer, Sparkles, PaintBucket, Wind, Battery,
  Scissors, Dumbbell, Palette, Code, Smartphone, Film, Pencil,
  BarChart3, Headphones, Share2, Car, Droplets, GraduationCap,
  BookOpen, CarFront, Calendar, UtensilsCrossed, Camera, ChevronDown, ChevronUp
} from 'lucide-react';

const categoryGroups = [
  {
    title: 'HOME REPAIRS & MAINTENANCE',
    icon: Wrench,
    itemCount: 7,
    items: [
      { name: 'Plumbing', icon: Wrench },
      { name: 'Electrical Repairs', icon: Zap },
      { name: 'Carpentry', icon: Hammer },
      { name: 'House Cleaning', icon: Sparkles },
      { name: 'Painting', icon: PaintBucket },
      { name: 'AC & Refrigerator Repair', icon: Wind },
      { name: 'Generator Repair', icon: Battery },
    ]
  },
  {
    title: 'PERSONAL CARE & LIFESTYLE',
    icon: Scissors,
    itemCount: 4,
    items: [
      { name: 'Hairdressing', icon: Scissors },
      { name: 'Barbing', icon: Scissors },
      { name: 'Makeup Services', icon: Sparkles },
      { name: 'Fitness Training', icon: Dumbbell },
    ]
  },
  {
    title: 'TECH & DIGITAL SERVICES',
    icon: Code,
    itemCount: 8,
    items: [
      { name: 'Graphic Design', icon: Palette },
      { name: 'Web Development', icon: Code },
      { name: 'Mobile App Development', icon: Smartphone },
      { name: 'Video Editing', icon: Film },
      { name: 'UI/UX Design', icon: Pencil },
      { name: 'Data Analysis', icon: BarChart3 },
      { name: 'Virtual Assistant', icon: Headphones },
      { name: 'Social Media Management', icon: Share2 },
    ]
  },
  {
    title: 'AUTO & MECHANICAL SERVICES',
    icon: Car,
    itemCount: 3,
    items: [
      { name: 'Car Mechanic', icon: Car },
      { name: 'Auto Electrician', icon: Battery },
      { name: 'Car Wash & Detailing', icon: Droplets },
    ]
  },
  {
    title: 'EDUCATION & TRAINING',
    icon: GraduationCap,
    itemCount: 3,
    items: [
      { name: 'Home Tutor', icon: GraduationCap },
      { name: 'Online Tutor', icon: BookOpen },
      { name: 'Driving Instructor', icon: CarFront },
    ]
  },
  {
    title: 'EVENTS & HOSPITALITY',
    icon: Calendar,
    itemCount: 3,
    items: [
      { name: 'Event Planner', icon: Calendar },
      { name: 'Catering Services', icon: UtensilsCrossed },
      { name: 'Photography & Videography', icon: Camera },
    ]
  },
  {
    title: 'OTHER SERVICES',
    icon: Sparkles,
    itemCount: 1,
    items: [
      { name: 'Other', icon: Sparkles, isOther: true },
    ]
  },
];

export default function CollapsibleCategories({ onCategoryClick }) {
  const [expandedGroups, setExpandedGroups] = useState({});

  const toggleGroup = (groupTitle) => {
    setExpandedGroups(prev => ({
      ...prev,
      [groupTitle]: !prev[groupTitle]
    }));
  };

  return (
    <div 
      className="relative py-20 md:py-28 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #0f2847 0%, #0a1628 50%, #1a365d 100%)',
      }}
      data-testid="categories-section"
    >
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-5"
           style={{
             backgroundImage: `
               linear-gradient(rgba(218, 165, 32, 0.3) 1px, transparent 1px),
               linear-gradient(90deg, rgba(218, 165, 32, 0.3) 1px, transparent 1px)
             `,
             backgroundSize: '60px 60px',
           }}>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-5 py-2 rounded-full mb-6"
               style={{
                 background: 'linear-gradient(135deg, rgba(218, 165, 32, 0.2), rgba(218, 165, 32, 0.1))',
                 border: '1px solid rgba(218, 165, 32, 0.3)',
               }}>
            <span className="text-sm font-semibold" style={{ color: '#DAA520' }}>
              Browse Categories
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-bold tracking-tight mb-4 text-white">
            Explore Our Services
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Find trusted professionals across Nigeria for all your needs
          </p>
        </div>

        <div className="space-y-4">
          {categoryGroups.map((group, groupIndex) => {
            const GroupIcon = group.icon;
            const isExpanded = expandedGroups[group.title];

            return (
              <div 
                key={groupIndex} 
                className="rounded-2xl p-[2px] transition-all duration-300"
                style={{
                  background: isExpanded 
                    ? 'linear-gradient(145deg, #DAA520, #B8860B)' 
                    : 'linear-gradient(145deg, rgba(218, 165, 32, 0.3), rgba(218, 165, 32, 0.1))',
                }}
              >
                <div 
                  className="rounded-[calc(1rem-2px)] overflow-hidden"
                  style={{
                    background: 'linear-gradient(135deg, #0f2847, #1a365d)',
                  }}
                >
                  <button
                    onClick={() => toggleGroup(group.title)}
                    className="w-full px-6 md:px-8 py-6 flex items-center justify-between transition-all"
                    style={{
                      background: isExpanded 
                        ? 'linear-gradient(135deg, rgba(218, 165, 32, 0.1), transparent)' 
                        : 'transparent',
                    }}
                  >
                    <div className="flex items-center space-x-4">
                      <div 
                        className="w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center shadow-lg"
                        style={{
                          background: 'linear-gradient(135deg, rgba(218, 165, 32, 0.2), rgba(218, 165, 32, 0.1))',
                          border: '1px solid rgba(218, 165, 32, 0.3)',
                        }}
                      >
                        <GroupIcon className="w-6 h-6 md:w-7 md:h-7" style={{ color: '#DAA520' }} strokeWidth={2} />
                      </div>
                      <div className="text-left">
                        <h3 
                          className="text-lg md:text-xl font-bold"
                          style={{ 
                            background: 'linear-gradient(90deg, #FFD700, #DAA520)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                          }}
                        >
                          {group.title}
                        </h3>
                        <p className="text-sm text-white/50">
                          {group.itemCount} services available
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3" style={{ color: '#DAA520' }}>
                      {isExpanded ? (
                        <>
                          <span className="hidden sm:inline text-sm font-medium">Collapse</span>
                          <ChevronUp className="w-5 h-5" />
                        </>
                      ) : (
                        <>
                          <span className="hidden sm:inline text-sm font-medium">Expand</span>
                          <ChevronDown className="w-5 h-5" />
                        </>
                      )}
                    </div>
                  </button>

                  {isExpanded && (
                    <div 
                      className="px-6 md:px-8 pb-6 pt-2"
                      style={{
                        borderTop: '1px solid rgba(218, 165, 32, 0.2)',
                        background: 'linear-gradient(180deg, rgba(218, 165, 32, 0.05), transparent)',
                      }}
                    >
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
                        {group.items.map((cat, index) => {
                          const Icon = cat.icon;
                          return (
                            <button
                              key={index}
                              onClick={() => {
                                onCategoryClick(cat.name);
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                              }}
                              className="group relative futuristic-card"
                              data-testid={`category-${cat.name.toLowerCase().replace(/\s+/g, '-')}`}
                            >
                              {/* Gold Border Card */}
                              <div 
                                className="rounded-xl p-[2px] transition-all duration-300"
                                style={{
                                  background: 'linear-gradient(145deg, rgba(218, 165, 32, 0.4), rgba(218, 165, 32, 0.2))',
                                }}
                              >
                                <div 
                                  className="rounded-[calc(0.75rem-2px)] p-4 md:p-5 transition-all duration-300"
                                  style={{
                                    background: 'linear-gradient(135deg, #1a365d, #0f2847)',
                                  }}
                                >
                                  <div className="flex flex-col items-center">
                                    <div 
                                      className="w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center mb-3 shadow-md group-hover:scale-110 transition-transform duration-300"
                                      style={{
                                        background: 'linear-gradient(135deg, rgba(218, 165, 32, 0.2), rgba(218, 165, 32, 0.1))',
                                        border: '1px solid rgba(218, 165, 32, 0.3)',
                                      }}
                                    >
                                      <Icon className="w-6 h-6 md:w-7 md:h-7" style={{ color: '#DAA520' }} strokeWidth={2} />
                                    </div>
                                    <h4 className="text-xs md:text-sm font-semibold text-center text-white/80 group-hover:text-white transition-colors">
                                      {cat.name}
                                    </h4>
                                  </div>
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
