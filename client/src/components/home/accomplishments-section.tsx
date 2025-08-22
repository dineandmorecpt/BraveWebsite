import { useState, useEffect } from 'react';

const AccomplishmentsSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const accomplishments = [
    {
      number: "500+",
      title: "Girls Supported",
      description: "Since our founding, we've provided educational support and mentorship to over 500 girls in Manenberg.",
      icon: "🎓",
      bgGradient: "from-brave-teal to-brave-teal-dark"
    },
    {
      number: "95%",
      title: "Graduation Rate",
      description: "95% of girls in our programs complete their secondary education, compared to the local average of 65%.",
      icon: "📚",
      bgGradient: "from-brave-orange to-brave-teal"
    },
    {
      number: "80%",
      title: "Higher Education",
      description: "80% of our program graduates pursue further education or vocational training after secondary school.",
      icon: "🎯",
      bgGradient: "from-brave-teal to-brave-orange"
    },
    {
      number: "25",
      title: "Community Partners",
      description: "We've built strong relationships with 25 local organizations to expand opportunities for our girls.",
      icon: "🤝",
      bgGradient: "from-purple-500 to-brave-teal"
    },
    {
      number: "12",
      title: "Annual Programs",
      description: "We run 12 specialized educational and development programs throughout the year.",
      icon: "📅",
      bgGradient: "from-brave-teal to-blue-500"
    },
    {
      number: "100%",
      title: "Community Focused",
      description: "All our programs are designed with and for the Manenberg community, ensuring relevance and impact.",
      icon: "❤️",
      bgGradient: "from-brave-orange to-red-500"
    }
  ];

  // Auto-advance slides every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % accomplishments.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [accomplishments.length]);

  return (
    <div className="py-16 bg-gradient-to-br from-brave-light-gray to-gray-100 relative overflow-hidden">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-32 h-32 border-2 border-brave-teal rounded-full"></div>
        <div className="absolute bottom-32 right-32 w-24 h-24 border-2 border-brave-orange rounded-full"></div>
        <div className="absolute top-1/2 left-1/3 w-16 h-16 border border-brave-teal rotate-45"></div>
      </div>
      
      <div className="container mx-auto px-4 relative">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center font-montserrat text-brave-gray relative">
          Accomplishments
          <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-brave-teal via-brave-orange to-brave-teal rounded-full"></div>
        </h2>
        
        {/* Carousel Slideshow */}
        <div className="max-w-2xl mx-auto mb-16 relative">
          <div className="relative h-96 bg-white rounded-2xl shadow-2xl overflow-hidden">
            {/* Corner Frame Borders */}
            <div className="absolute top-4 left-4 w-8 h-8 border-l-4 border-t-4 border-brave-orange rounded-tl-lg"></div>
            <div className="absolute top-4 right-4 w-8 h-8 border-r-4 border-t-4 border-brave-orange rounded-tr-lg"></div>
            <div className="absolute bottom-4 left-4 w-8 h-8 border-l-4 border-b-4 border-brave-orange rounded-bl-lg"></div>
            <div className="absolute bottom-4 right-4 w-8 h-8 border-r-4 border-b-4 border-brave-orange rounded-br-lg"></div>
            
            {/* Slide Content */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div 
                key={currentSlide}
                className="text-center p-8 animate-fade-in"
              >
                {/* Icon Circle */}
                <div className={`w-32 h-32 mx-auto mb-8 bg-gradient-to-br ${accomplishments[currentSlide].bgGradient} rounded-full flex items-center justify-center shadow-lg transform transition-all duration-1000`}>
                  <div className="text-5xl">{accomplishments[currentSlide].icon}</div>
                </div>
                
                {/* Content */}
                <div className="text-6xl font-bold bg-gradient-to-r from-brave-teal to-brave-teal-dark bg-clip-text text-transparent mb-4 font-montserrat">
                  {accomplishments[currentSlide].number}
                </div>
                <h3 className="text-2xl font-bold mb-4 font-montserrat text-brave-gray">
                  {accomplishments[currentSlide].title}
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-lg mx-auto">
                  {accomplishments[currentSlide].description}
                </p>
              </div>
            </div>
            
            {/* Progress Dots */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {accomplishments.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide 
                      ? 'bg-brave-teal scale-125' 
                      : 'bg-gray-300 hover:bg-brave-teal-dark'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
        
        {/* Static Grid Below (Optional - can be removed if you only want carousel) */}
        <div className="grid md:grid-cols-3 gap-6">
          {accomplishments.slice(0, 3).map((item, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl p-6 text-center transform hover:scale-105 transition-all duration-300 border border-gray-100 group">
              <div className="text-3xl font-bold bg-gradient-to-r from-brave-teal to-brave-teal-dark bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform">{item.number}</div>
              <h3 className="text-lg font-semibold mb-2 font-montserrat text-brave-gray group-hover:text-brave-teal transition-colors">{item.title}</h3>
              <p className="text-gray-600 text-sm group-hover:text-gray-700 transition-colors">{item.description}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default AccomplishmentsSection;
