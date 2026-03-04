import React, { useState } from 'react';
import { Filter, X, DollarSign, Star, MapPin, Calendar } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Slider } from './ui/slider';

export default function AdvancedSearchFilters({ onApplyFilters, onClearFilters }) {
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    priceMin: 0,
    priceMax: 100000,
    rating: 0,
    distance: 50,
    availability: 'any',
    verified: false
  });

  const handleApply = () => {
    onApplyFilters(filters);
    setShowFilters(false);
  };

  const handleClear = () => {
    const defaultFilters = {
      priceMin: 0,
      priceMax: 100000,
      rating: 0,
      distance: 50,
      availability: 'any',
      verified: false
    };
    setFilters(defaultFilters);
    onClearFilters();
  };

  return (
    <div className="relative">
      <Button
        onClick={() => setShowFilters(!showFilters)}
        variant="outline"
        className="h-12 px-6 border-2 rounded-xl"
      >
        <Filter className="w-4 h-4 mr-2" />
        Filters
      </Button>

      {showFilters && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setShowFilters(false)}
          />
          
          <div className="fixed inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl z-50 overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold">Advanced Filters</h2>
              <button
                onClick={() => setShowFilters(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-8">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <DollarSign className="w-5 h-5 text-primary" />
                  <Label className="text-lg font-semibold">Price Range</Label>
                </div>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm text-muted-foreground">Min (₦)</Label>
                      <Input
                        type="number"
                        value={filters.priceMin}
                        onChange={(e) => setFilters({ ...filters, priceMin: parseInt(e.target.value) || 0 })}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label className="text-sm text-muted-foreground">Max (₦)</Label>
                      <Input
                        type="number"
                        value={filters.priceMax}
                        onChange={(e) => setFilters({ ...filters, priceMax: parseInt(e.target.value) || 100000 })}
                        className="mt-1"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <Star className="w-5 h-5 text-yellow-500" />
                  <Label className="text-lg font-semibold">Minimum Rating</Label>
                </div>
                <div className="flex space-x-2">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => setFilters({ ...filters, rating })}
                      className={`flex-1 py-3 rounded-xl border-2 transition-all ${
                        filters.rating === rating
                          ? 'border-primary bg-primary text-white'
                          : 'border-gray-200 hover:border-primary/50'
                      }`}
                    >
                      {rating}★+
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-5 h-5 text-destructive" />
                    <Label className="text-lg font-semibold">Distance</Label>
                  </div>
                  <span className="text-sm font-semibold text-primary">{filters.distance} km</span>
                </div>
                <Slider
                  value={[filters.distance]}
                  onValueChange={(value) => setFilters({ ...filters, distance: value[0] })}
                  max={100}
                  step={5}
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <Calendar className="w-5 h-5 text-success" />
                  <Label className="text-lg font-semibold">Availability</Label>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: 'any', label: 'Any Time' },
                    { value: 'today', label: 'Today' },
                    { value: 'thisWeek', label: 'This Week' },
                    { value: 'weekend', label: 'Weekend' }
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setFilters({ ...filters, availability: option.value })}
                      className={`py-3 px-4 rounded-xl border-2 transition-all text-sm font-medium ${
                        filters.availability === option.value
                          ? 'border-success bg-success text-white'
                          : 'border-gray-200 hover:border-success/50'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100 transition-colors">
                  <input
                    type="checkbox"
                    checked={filters.verified}
                    onChange={(e) => setFilters({ ...filters, verified: e.target.checked })}
                    className="w-5 h-5 text-success rounded"
                  />
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold">Verified Vendors Only</span>
                    <div className="px-2 py-1 bg-success/10 text-success text-xs rounded-full font-bold">
                      TRUSTED
                    </div>
                  </div>
                </label>
              </div>
            </div>

            <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6 flex gap-3">
              <Button
                onClick={handleClear}
                variant="outline"
                className="flex-1 h-12 rounded-xl"
              >
                Clear All
              </Button>
              <Button
                onClick={handleApply}
                className="flex-1 h-12 bg-primary hover:bg-primary/90 rounded-xl"
              >
                Apply Filters
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
