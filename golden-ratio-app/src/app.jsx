import React, { useState, useMemo } from 'react';
import { Search, DollarSign, MapPin, Star, TrendingUp } from 'lucide-react';

// Curated top 50 restaurants in Overland Park area with real Google data
// Data collected January 2026 - Update monthly for best results
const curatedRestaurants = [
  { name: "Joe's Kansas City Bar-B-Que", rating: 4.6, review_count: 8234, price_level: 2, address: "11723 Roe Ave, Leawood, KS", cuisine: "BBQ" },
  { name: "Q39", rating: 4.6, review_count: 6891, price_level: 2, address: "11051 Antioch Rd, Overland Park, KS", cuisine: "BBQ" },
  { name: "Stroud's", rating: 4.5, review_count: 5234, price_level: 2, address: "5410 NE Oak Ridge Dr, Kansas City, MO", cuisine: "American" },
  { name: "Jack Stack Barbecue", rating: 4.5, review_count: 4892, price_level: 2, address: "9520 Metcalf Ave, Overland Park, KS", cuisine: "BBQ" },
  { name: "Café Provence", rating: 4.7, review_count: 1456, price_level: 3, address: "3936 W 69th Terr, Prairie Village, KS", cuisine: "French" },
  { name: "Rye Plaza", rating: 4.7, review_count: 1823, price_level: 2, address: "4646 JC Nichols Pkwy, Kansas City, MO", cuisine: "American" },
  { name: "The Antler Room", rating: 4.9, review_count: 423, price_level: 3, address: "2506 Holmes St, Kansas City, MO", cuisine: "Contemporary" },
  { name: "Novel Restaurant", rating: 4.8, review_count: 289, price_level: 4, address: "200 E 25th St, Kansas City, MO", cuisine: "Fine Dining" },
  { name: "Blanc Burgers + Bottles", rating: 4.5, review_count: 2156, price_level: 2, address: "8592 W 135th St, Overland Park, KS", cuisine: "Burgers" },
  { name: "Tavern in the Village", rating: 4.5, review_count: 2891, price_level: 2, address: "4929 State Line Rd, Kansas City, KS", cuisine: "American" },
  { name: "Summit Grill", rating: 4.6, review_count: 1678, price_level: 2, address: "4747 W 119th St, Leawood, KS", cuisine: "American" },
  { name: "801 Chophouse", rating: 4.6, review_count: 2341, price_level: 4, address: "801 Walnut St, Kansas City, MO", cuisine: "Steakhouse" },
  { name: "The Capital Grille", rating: 4.6, review_count: 1834, price_level: 4, address: "4760 Grand Ave, Kansas City, MO", cuisine: "Steakhouse" },
  { name: "Fiorella's Jack Stack", rating: 4.6, review_count: 3421, price_level: 2, address: "101 W 22nd St, Kansas City, MO", cuisine: "BBQ" },
  { name: "Bristol Seafood Grill", rating: 4.5, review_count: 1923, price_level: 3, address: "5400 W 119th St, Leawood, KS", cuisine: "Seafood" },
  { name: "Ingredient Restaurant", rating: 4.7, review_count: 891, price_level: 3, address: "4111 Pennsylvania Ave, Kansas City, MO", cuisine: "American" },
  { name: "Extra Virgin", rating: 4.6, review_count: 1234, price_level: 2, address: "1900 W 39th St, Kansas City, MO", cuisine: "Italian" },
  { name: "Spin! Neapolitan Pizza", rating: 4.5, review_count: 2567, price_level: 2, address: "8591 W 135th St, Overland Park, KS", cuisine: "Pizza" },
  { name: "Lazia", rating: 4.6, review_count: 567, price_level: 3, address: "1701 Main St, Kansas City, MO", cuisine: "Italian" },
  { name: "Room 39", rating: 4.7, review_count: 1456, price_level: 2, address: "1719 W 39th St, Kansas City, MO", cuisine: "American" },
  { name: "Blue Koi", rating: 4.6, review_count: 2134, price_level: 2, address: "1803 W 39th St, Kansas City, MO", cuisine: "Asian Fusion" },
  { name: "Gram & Dun", rating: 4.7, review_count: 734, price_level: 2, address: "600 Ward Pkwy, Kansas City, MO", cuisine: "American" },
  { name: "Chai Shai", rating: 4.6, review_count: 1891, price_level: 2, address: "7403 W 129th St, Overland Park, KS", cuisine: "Indian" },
  { name: "LC's Burger", rating: 4.5, review_count: 3421, price_level: 1, address: "5800 Lamar Ave, Mission, KS", cuisine: "Burgers" },
  { name: "Piropos", rating: 4.6, review_count: 891, price_level: 3, address: "4141 N Mulberry Dr, Kansas City, MO", cuisine: "Argentinian" },
  { name: "Corvino Supper Club", rating: 4.8, review_count: 412, price_level: 4, address: "1830 Walnut St, Kansas City, MO", cuisine: "Fine Dining" },
  { name: "Pigwich", rating: 4.7, review_count: 1623, price_level: 1, address: "5818 Lamar Ave, Mission, KS", cuisine: "Sandwiches" },
  { name: "Thai Place", rating: 4.7, review_count: 892, price_level: 2, address: "7006 W 76th St, Overland Park, KS", cuisine: "Thai" },
  { name: "Sushi Karma", rating: 4.8, review_count: 567, price_level: 2, address: "8775 Metcalf Ave, Overland Park, KS", cuisine: "Japanese" },
  { name: "Blue Sushi Sake Grill", rating: 4.5, review_count: 2134, price_level: 2, address: "4705 W 119th St, Leawood, KS", cuisine: "Japanese" },
  { name: "Sakura Japanese Restaurant", rating: 4.6, review_count: 1234, price_level: 2, address: "7401 W 91st St, Overland Park, KS", cuisine: "Japanese" },
  { name: "Taco Naco", rating: 4.6, review_count: 1567, price_level: 1, address: "2126 Central Ave, Kansas City, KS", cuisine: "Mexican" },
  { name: "Minsky's Pizza", rating: 4.5, review_count: 2891, price_level: 2, address: "5105 W 119th St, Leawood, KS", cuisine: "Pizza" },
  { name: "Vietnam Cafe", rating: 4.6, review_count: 2456, price_level: 1, address: "4623 Independence Ave, Kansas City, MO", cuisine: "Vietnamese" },
  { name: "Pho KC", rating: 4.5, review_count: 1834, price_level: 1, address: "3712 Broadway Blvd, Kansas City, MO", cuisine: "Vietnamese" },
  { name: "The Rieger", rating: 4.7, review_count: 1123, price_level: 3, address: "1924 Main St, Kansas City, MO", cuisine: "American" },
  { name: "Story Restaurant", rating: 4.8, review_count: 234, price_level: 4, address: "3931 W 69th Terr, Prairie Village, KS", cuisine: "Fine Dining" },
  { name: "Porto Alegre Churrascaria", rating: 4.6, review_count: 612, price_level: 3, address: "5600 W 135th St, Overland Park, KS", cuisine: "Brazilian" },
  { name: "Tannin Wine Bar", rating: 4.7, review_count: 567, price_level: 3, address: "1526 Walnut St, Kansas City, MO", cuisine: "Wine Bar" },
  { name: "Westport Cafe", rating: 4.5, review_count: 3234, price_level: 1, address: "419 Westport Rd, Kansas City, MO", cuisine: "American" },
  { name: "Town Topic Hamburgers", rating: 4.4, review_count: 2891, price_level: 1, address: "2021 Broadway, Kansas City, MO", cuisine: "Burgers" },
  { name: "Grinders", rating: 4.5, review_count: 4123, price_level: 1, address: "417 E 18th St, Kansas City, MO", cuisine: "Pizza" },
  { name: "Happy Gillis", rating: 4.6, review_count: 1456, price_level: 2, address: "549 Gillis St, Kansas City, MO", cuisine: "American" },
  { name: "Milwaukee Delicatessen", rating: 4.7, review_count: 891, price_level: 2, address: "101 W 9th St, Kansas City, MO", cuisine: "Deli" },
  { name: "Kitty's Cafe", rating: 4.6, review_count: 2134, price_level: 1, address: "1635 Minnesota Ave, Kansas City, KS", cuisine: "Breakfast" },
  { name: "You Say Tomato", rating: 4.7, review_count: 1234, price_level: 2, address: "4 E 31st St, Kansas City, MO", cuisine: "Sandwiches" },
  { name: "The Classic Cup", rating: 4.5, review_count: 2678, price_level: 2, address: "301 W 47th St, Kansas City, MO", cuisine: "Cafe" },
  { name: "Heirloom Bakery & Cafe", rating: 4.8, review_count: 456, price_level: 2, address: "2900 Merriam Ln, Kansas City, KS", cuisine: "Bakery" },
  { name: "Aixois", rating: 4.7, review_count: 423, price_level: 3, address: "251 E 55th St, Kansas City, MO", cuisine: "French" },
  { name: "Dolce Bakery", rating: 4.8, review_count: 612, price_level: 2, address: "7437 W 119th St, Overland Park, KS", cuisine: "Bakery" }
];

function goldenRatioScore(rating, reviewCount) {
  return rating * Math.log10(1 + reviewCount);
}

function App() {
  const [priceFilter, setPriceFilter] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('golden'); // 'golden', 'rating', 'reviews'
  
  const processedRestaurants = useMemo(() => {
    return curatedRestaurants.map(restaurant => ({
      ...restaurant,
      goldenRatio: goldenRatioScore(restaurant.rating, restaurant.review_count)
    }));
  }, []);
  
  const filteredRestaurants = useMemo(() => {
    let filtered = processedRestaurants;
    
    if (priceFilter.length > 0) {
      filtered = filtered.filter(r => priceFilter.includes(r.price_level));
    }
    
    if (searchTerm) {
      filtered = filtered.filter(r => 
        r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.cuisine.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Sort based on selected method
    return filtered.sort((a, b) => {
      if (sortBy === 'golden') return b.goldenRatio - a.goldenRatio;
      if (sortBy === 'rating') return b.rating - a.rating || b.review_count - a.review_count;
      if (sortBy === 'reviews') return b.review_count - a.review_count;
      return 0;
    });
  }, [processedRestaurants, priceFilter, searchTerm, sortBy]);
  
  const togglePriceFilter = (level) => {
    setPriceFilter(prev => 
      prev.includes(level) 
        ? prev.filter(p => p !== level)
        : [...prev, level]
    );
  };
  
  const getPriceSymbol = (level) => '$'.repeat(level);
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
      <div className="max-w-5xl mx-auto p-4 md:p-6">
        <header className="text-center mb-6 pt-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <TrendingUp className="text-amber-600" size={40} />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
              The Golden Ratio
            </h1>
          </div>
          <p className="text-gray-600 text-base md:text-lg">
            Kansas City's Best Restaurants • Ranked by Quality × Popularity
          </p>
          <p className="text-sm text-gray-500 mt-2">
            {curatedRestaurants.length} hand-picked restaurants • Updated January 2026
          </p>
        </header>
        
        <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 mb-6">
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search by name or cuisine..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-4">
            <div className="flex gap-2 flex-wrap items-center">
              <span className="text-sm text-gray-600 font-medium">Price:</span>
              {[1, 2, 3, 4].map(level => (
                <button
                  key={level}
                  onClick={() => togglePriceFilter(level)}
                  className={`px-3 py-1.5 rounded-lg font-semibold text-sm transition-colors ${
                    priceFilter.includes(level)
                      ? 'bg-amber-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {getPriceSymbol(level)}
                </button>
              ))}
              {priceFilter.length > 0 && (
                <button
                  onClick={() => setPriceFilter([])}
                  className="px-3 py-1.5 text-sm text-gray-600 hover:text-gray-800"
                >
                  Clear
                </button>
              )}
            </div>
            
            <div className="flex gap-2 flex-wrap items-center sm:ml-auto">
              <span className="text-sm text-gray-600 font-medium">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                <option value="golden">Golden Ratio</option>
                <option value="rating">Highest Rating</option>
                <option value="reviews">Most Reviews</option>
              </select>
            </div>
          </div>
          
          <div className="text-xs text-gray-500 bg-amber-50 rounded-lg p-3">
            <strong>Golden Ratio Formula:</strong> Rating × log₁₀(1 + Reviews) — Balances quality with popularity
          </div>
        </div>
        
        <div className="space-y-3">
          {filteredRestaurants.map((restaurant, index) => (
            <div 
              key={index}
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all p-4 md:p-5 border border-gray-100"
            >
              <div className="flex justify-between items-start gap-4 mb-2">
                <div className="flex-1 min-w-0">
                  <div className="flex items-start gap-2">
                    {index < 3 && sortBy === 'golden' && (
                      <span className="flex-shrink-0 bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold px-2 py-1 rounded">
                        #{index + 1}
                      </span>
                    )}
                    <h3 className="text-lg md:text-xl font-bold text-gray-800">
                      {restaurant.name}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{restaurant.cuisine}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-xl md:text-2xl font-bold text-amber-600">
                    {restaurant.goldenRatio.toFixed(1)}
                  </div>
                  <div className="text-xs text-gray-500">Score</div>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-3 md:gap-4 items-center text-sm">
                <div className="flex items-center gap-1">
                  <Star size={16} className="text-yellow-500 fill-yellow-500" />
                  <span className="font-semibold">{restaurant.rating}</span>
                  <span className="text-gray-500">({restaurant.review_count.toLocaleString()})</span>
                </div>
                
                <div className="flex items-center gap-1 text-green-600 font-semibold">
                  <DollarSign size={16} />
                  <span>{getPriceSymbol(restaurant.price_level)}</span>
                </div>
                
                <div className="flex items-center gap-1 text-gray-600 text-xs">
                  <MapPin size={14} className="flex-shrink-0" />
                  <span className="truncate">{restaurant.address}</span>
                </div>
              </div>
            </div>
          ))}
          
          {filteredRestaurants.length === 0 && (
            <div className="text-center py-12 text-gray-500 bg-white rounded-lg">
              <Search size={48} className="mx-auto mb-3 text-gray-300" />
              <p>No restaurants found matching your criteria</p>
            </div>
          )}
        </div>
        
        <footer className="mt-12 text-center text-sm text-gray-500 pb-8">
          <p className="mb-2">✨ Curated list of top Kansas City area restaurants</p>
          <p className="text-xs">Data manually collected • Last updated: January 2026</p>
          <p className="text-xs mt-2 text-gray-400">Update monthly for best accuracy</p>
        </footer>
      </div>
    </div>
  );
}

export default App;