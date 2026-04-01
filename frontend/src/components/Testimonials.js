import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Button } from './ui/button';

const testimonials = [
  {
    id: 1,
    name: 'Chidi Okafor',
    role: 'Plumber',
    business: 'Okafor Plumbing Services',
    image: 'https://images.unsplash.com/photo-1769636930047-4478f12cf430?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2MjJ8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHByb2Zlc3Npb25hbCUyMHBvcnRyYWl0JTIwZW50cmVwcmVuZXVyfGVufDB8fHx8MTc3NTA0MTkzMHww&ixlib=rb-4.1.0&q=85',
    rating: 5,
    text: 'Since joining Total Needs, my business has grown by 300%! I now get daily inquiries from customers across Lagos. The platform is easy to use and the support team is fantastic.',
    revenue: '+300% clients'
  },
  {
    id: 2,
    name: 'Amina Bello',
    role: 'Makeup Artist',
    business: 'Glam by Amina',
    image: 'https://images.unsplash.com/photo-1769636930016-5d9f0ca653aa?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2MjJ8MHwxfHNlYXJjaHwzfHxCbGFjayUyMHByb2Zlc3Npb25hbCUyMHBvcnRyYWl0JTIwZW50cmVwcmVuZXVyfGVufDB8fHx8MTc3NTA0MTkzMHww&ixlib=rb-4.1.0&q=85',
    rating: 5,
    text: 'Total Needs changed my business! I went from struggling to find clients to being fully booked months in advance. The reviews and ratings system helped build trust with new customers.',
    revenue: 'Fully booked'
  },
  {
    id: 3,
    name: 'Emeka Nwankwo',
    role: 'Web Developer',
    business: 'DevPro Solutions',
    image: 'https://images.unsplash.com/photo-1732154478254-f94aebec9501?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2MjJ8MHwxfHNlYXJjaHwyfHxCbGFjayUyMHByb2Zlc3Npb25hbCUyMHBvcnRyYWl0JTIwZW50cmVwcmVuZXVyfGVufDB8fHx8MTc3NTA0MTkzMHww&ixlib=rb-4.1.0&q=85',
    rating: 5,
    text: 'As a web developer, I was skeptical about online directories. But Total Needs delivered! I got 5 high-value clients in my first month. The quality of leads is exceptional.',
    revenue: '₦2M+ earned'
  },
  {
    id: 4,
    name: 'Fatima Abdullahi',
    role: 'Event Planner',
    business: 'Elegant Events',
    image: 'https://images.pexels.com/photos/8837516/pexels-photo-8837516.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    rating: 5,
    text: 'The best decision for my business! Total Needs connects me with serious clients who are ready to book. The messaging feature makes communication seamless.',
    revenue: '50+ events booked'
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <div className="relative bg-white py-20 md:py-28 overflow-hidden" data-testid="testimonials-section">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-success/5"></div>
      
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-success/10 rounded-full">
            <span className="text-sm font-semibold text-success">Success Stories</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            Loved by Vendors Across Nigeria
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of successful vendors growing their businesses on Total Needs
          </p>
        </div>

        <div className="relative">
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-100">
            <Quote className="w-12 h-12 text-primary/20 mb-6" />
            
            <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
              <div className="relative flex-shrink-0">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden ring-4 ring-primary/10">
                  <img
                    src={current.image}
                    alt={current.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="absolute -bottom-2 -right-2 bg-success text-white px-3 py-1 rounded-full text-xs font-bold">
                  {current.revenue}
                </div>
              </div>

              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start mb-2">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-xl md:text-2xl font-heading font-semibold mb-2">
                  {current.name}
                </p>
                <p className="text-sm text-muted-foreground mb-1">{current.role}</p>
                <p className="text-sm font-medium text-primary">{current.business}</p>
              </div>
            </div>

            <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6 italic">
              "{current.text}"
            </p>

            <div className="flex items-center justify-between pt-6 border-t">
              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-2 rounded-full transition-all ${
                      index === currentIndex ? 'w-8 bg-primary' : 'w-2 bg-gray-300'
                    }`}
                    data-testid={`testimonial-dot-${index}`}
                  />
                ))}
              </div>

              <div className="flex space-x-2">
                <Button
                  onClick={prev}
                  variant="outline"
                  size="sm"
                  className="rounded-xl"
                  data-testid="testimonial-prev"
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button
                  onClick={next}
                  variant="outline"
                  size="sm"
                  className="rounded-xl"
                  data-testid="testimonial-next"
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
