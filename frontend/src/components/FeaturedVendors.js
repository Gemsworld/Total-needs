import React from 'react';
import { Star, MapPin, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { useNavigate } from 'react-router-dom';

const featuredVendors = [
  {
    id: 1,
    name: 'Elite Barbing Salon',
    category: 'Barbing',
    image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033',
    rating: 4.9,
    reviews: 234,
    location: 'Victoria Island, Lagos',
    startingPrice: '₦2,500',
    featured: true
  },
  {
    id: 2,
    name: 'TechPro Developers',
    category: 'Web Development',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085',
    rating: 5.0,
    reviews: 189,
    location: 'Lekki, Lagos',
    startingPrice: '₦50,000',
    featured: true
  },
  {
    id: 3,
    name: 'Royal Catering Services',
    category: 'Catering',
    image: 'https://images.unsplash.com/photo-1555244162-803834f70033',
    rating: 4.8,
    reviews: 156,
    location: 'Abuja',
    startingPrice: '₦15,000',
    featured: true
  }
];

export default function FeaturedVendors() {
  const navigate = useNavigate();

  return (
    <div className="bg-gradient-to-br from-slate-50 to-blue-50 py-20 md:py-28" data-testid="featured-vendors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-block mb-4 px-4 py-2 bg-primary/10 rounded-full">
            <span className="text-sm font-semibold text-primary">Premium Listings</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            Featured Service Providers
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Top-rated professionals trusted by thousands of Nigerians
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {featuredVendors.map((vendor) => (
            <div
              key={vendor.id}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              data-testid={`vendor-card-${vendor.id}`}
            >
              <div className="absolute top-4 right-4 z-10">
                <div className="bg-destructive text-white px-3 py-1 rounded-full text-xs font-bold">
                  FEATURED
                </div>
              </div>

              <div className="relative h-56 overflow-hidden">
                <img
                  src={vendor.image}
                  alt={vendor.name}
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-bold mb-1 group-hover:text-primary transition-colors">
                      {vendor.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">{vendor.category}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 mb-4">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{vendor.rating}</span>
                    <span className="text-sm text-muted-foreground">({vendor.reviews})</span>
                  </div>
                </div>

                <div className="flex items-center text-sm text-muted-foreground mb-4">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span>{vendor.location}</span>
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <div>
                    <p className="text-xs text-muted-foreground">Starting from</p>
                    <p className="text-lg font-bold text-primary">{vendor.startingPrice}</p>
                  </div>
                  <Button
                    onClick={() => navigate('/search?keyword=' + vendor.category)}
                    className="bg-primary hover:bg-primary/90 rounded-xl"
                  >
                    View Profile
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            onClick={() => navigate('/search?keyword=')}
            size="lg"
            variant="outline"
            className="h-14 px-8 border-2 border-primary text-primary hover:bg-primary/5 rounded-2xl"
          >
            View All Featured Providers
          </Button>
        </div>
      </div>
    </div>
  );
}
