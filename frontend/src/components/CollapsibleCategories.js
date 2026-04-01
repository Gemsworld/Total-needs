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
    color: 'from-blue-500 to-blue-600',
    itemCount: 7,
    items: [
      { name: 'Plumbing', icon: Wrench, color: 'from-blue-500 to-blue-600' },
      { name: 'Electrical Repairs', icon: Zap, color: 'from-yellow-500 to-orange-500' },
      { name: 'Carpentry', icon: Hammer, color: 'from-amber-600 to-amber-700' },
      { name: 'House Cleaning', icon: Sparkles, color: 'from-purple-500 to-purple-600' },
      { name: 'Painting', icon: PaintBucket, color: 'from-pink-500 to-rose-500' },
      { name: 'AC & Refrigerator Repair', icon: Wind, color: 'from-cyan-500 to-blue-500' },
      { name: 'Generator Repair', icon: Battery, color: 'from-green-600 to-emerald-600' },
    ]
  },
  {
    title: 'PERSONAL CARE & LIFESTYLE',
    icon: Scissors,
    color: 'from-pink-500 to-rose-500',
    itemCount: 4,
    items: [
      { name: 'Hairdressing', icon: Scissors, color: 'from-pink-500 to-rose-500' },
      { name: 'Barbing', icon: Scissors, color: 'from-slate-600 to-slate-700' },
      { name: 'Makeup Services', icon: Sparkles, color: 'from-fuchsia-500 to-pink-500' },
      { name: 'Fitness Training', icon: Dumbbell, color: 'from-red-500 to-orange-500' },
    ]
  },
  {
    title: 'TECH & DIGITAL SERVICES',
    icon: Code,
    color: 'from-indigo-500 to-purple-500',
    itemCount: 8,
    items: [
      { name: 'Graphic Design', icon: Palette, color: 'from-purple-500 to-indigo-500' },
      { name: 'Web Development', icon: Code, color: 'from-blue-600 to-cyan-500' },
      { name: 'Mobile App Development', icon: Smartphone, color: 'from-indigo-500 to-purple-500' },
      { name: 'Video Editing', icon: Film, color: 'from-red-500 to-pink-500' },
      { name: 'UI/UX Design', icon: Pencil, color: 'from-teal-500 to-cyan-500' },
      { name: 'Data Analysis', icon: BarChart3, color: 'from-emerald-500 to-teal-500' },
      { name: 'Virtual Assistant', icon: Headphones, color: 'from-violet-500 to-purple-500' },
      { name: 'Social Media Management', icon: Share2, color: 'from-blue-500 to-indigo-500' },
    ]
  },
  {
    title: 'AUTO & MECHANICAL SERVICES',
    icon: Car,
    color: 'from-gray-600 to-gray-700',
    itemCount: 3,
    items: [
      { name: 'Car Mechanic', icon: Car, color: 'from-gray-600 to-gray-700' },
      { name: 'Auto Electrician', icon: Battery, color: 'from-yellow-500 to-orange-500' },
      { name: 'Car Wash & Detailing', icon: Droplets, color: 'from-blue-400 to-cyan-500' },
    ]
  },
  {
    title: 'EDUCATION & TRAINING',
    icon: GraduationCap,
    color: 'from-indigo-500 to-blue-500',
    itemCount: 3,
    items: [
      { name: 'Home Tutor', icon: GraduationCap, color: 'from-indigo-500 to-blue-500' },
      { name: 'Online Tutor', icon: BookOpen, color: 'from-green-500 to-emerald-500' },
      { name: 'Driving Instructor', icon: CarFront, color: 'from-orange-500 to-red-500' },
    ]
  },
  {
    title: 'EVENTS & HOSPITALITY',
    icon: Calendar,
    color: 'from-violet-500 to-purple-500',
    itemCount: 3,
    items: [
      { name: 'Event Planner', icon: Calendar, color: 'from-violet-500 to-purple-500' },
      { name: 'Catering Services', icon: UtensilsCrossed, color: 'from-orange-500 to-amber-500' },
      { name: 'Photography & Videography', icon: Camera, color: 'from-slate-600 to-gray-700' },
    ]
  },
  {
    title: 'OTHER SERVICES',
    icon: Sparkles,
    color: 'from-gray-500 to-gray-600',
    itemCount: 1,
    items: [
      { name: 'Other', icon: Sparkles, color: 'from-gray-500 to-gray-600', isOther: true },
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
    <div className="bg-white py-20 md:py-28" data-testid="categories-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-primary/10 rounded-full">
            <span className="text-sm font-semibold text-primary">Browse Categories</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-bold tracking-tight mb-4">
            Explore Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Find trusted professionals across Nigeria for all your needs
          </p>
        </div>

        <div className="space-y-4">
          {categoryGroups.map((group, groupIndex) => {
            const GroupIcon = group.icon;
            const isExpanded = expandedGroups[group.title];

            return (
              <div key={groupIndex} className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
                <button
                  onClick={() => toggleGroup(group.title)}
                  className="w-full px-6 md:px-8 py-6 flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br ${group.color} flex items-center justify-center shadow-lg`}>
                      <GroupIcon className="w-6 h-6 md:w-7 md:h-7 text-white" strokeWidth={2} />
                    </div>
                    <div className="text-left">
                      <h3 className="text-lg md:text-xl font-bold text-gray-800">
                        {group.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {group.itemCount} services available
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 text-primary">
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
                  <div className="px-6 md:px-8 pb-6 pt-2 border-t border-gray-100 bg-gray-50/50">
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
                            className="group relative"
                            data-testid={`category-${cat.name.toLowerCase().replace(/\s+/g, '-')}`}
                          >
                            <div className="relative bg-white rounded-xl p-4 md:p-5 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 hover:border-primary/20 transform hover:-translate-y-1">
                              <div className="flex flex-col items-center">
                                <div className={`w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center mb-3 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                                  <Icon className="w-6 h-6 md:w-7 md:h-7 text-white" strokeWidth={2} />
                                </div>
                                <h4 className="text-xs md:text-sm font-semibold text-center text-gray-800 group-hover:text-primary transition-colors">
                                  {cat.name}
                                </h4>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
