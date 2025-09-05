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
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center font-montserrat text-brave-gray relative">
          Our Accomplishments
          <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-brave-teal via-brave-orange to-brave-teal rounded-full"></div>
        </h2>
        
        {/* Grid Layout - 2 Rows of 3 Cards */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {accomplishments.slice(0, 3).map((item, index) => (
              <div
                key={index}
                className={`transform ${
                  currentSlide === index ? 'scale-105 z-20' : 'scale-100 z-10'
                } transition-all duration-1000 ${
                  currentSlide === index ? 'opacity-100' : 'opacity-75'
                }`}
              >
                {/* Accomplishment Card */}
                <div className={`relative bg-white rounded-lg shadow-lg border-3 ${
                  currentSlide === index ? 'border-brave-orange shadow-xl' : 'border-gray-200'
                } transition-all duration-500 hover:shadow-xl group cursor-pointer w-full max-w-xs mx-auto`}>
                  
                  {/* Red dot indicator */}
                  <div className={`absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full border-2 border-white ${
                    currentSlide === index ? 'animate-pulse' : ''
                  }`}></div>
                  
                  <div className="p-6 text-center">
                    {/* Icon */}
                    <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br ${item.bgGradient} rounded-full flex items-center justify-center shadow-md`}>
                      <div className="text-2xl">{item.icon}</div>
                    </div>
                    
                    {/* Stats */}
                    <div className="text-3xl font-bold bg-gradient-to-r from-brave-teal to-brave-teal-dark bg-clip-text text-transparent mb-3 font-montserrat">
                      {item.number}
                    </div>
                    
                    {/* Title */}
                    <h3 className="text-base font-bold font-montserrat text-brave-gray group-hover:text-brave-teal transition-colors leading-tight mb-2">
                      {item.title}
                    </h3>
                    
                    {/* Description */}
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Second Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {accomplishments.slice(3, 6).map((item, index) => (
              <div
                key={index + 3}
                className={`transform ${
                  currentSlide === index + 3 ? 'scale-105 z-20' : 'scale-100 z-10'
                } transition-all duration-1000 ${
                  currentSlide === index + 3 ? 'opacity-100' : 'opacity-75'
                }`}
              >
                {/* Accomplishment Card */}
                <div className={`relative bg-white rounded-lg shadow-lg border-3 ${
                  currentSlide === index + 3 ? 'border-brave-orange shadow-xl' : 'border-gray-200'
                } transition-all duration-500 hover:shadow-xl group cursor-pointer w-full max-w-xs mx-auto`}>
                  
                  {/* Red dot indicator */}
                  <div className={`absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full border-2 border-white ${
                    currentSlide === index + 3 ? 'animate-pulse' : ''
                  }`}></div>
                  
                  <div className="p-6 text-center">
                    {/* Icon */}
                    <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br ${item.bgGradient} rounded-full flex items-center justify-center shadow-md`}>
                      <div className="text-2xl">{item.icon}</div>
                    </div>
                    
                    {/* Stats */}
                    <div className="text-3xl font-bold bg-gradient-to-r from-brave-teal to-brave-teal-dark bg-clip-text text-transparent mb-3 font-montserrat">
                      {item.number}
                    </div>
                    
                    {/* Title */}
                    <h3 className="text-base font-bold font-montserrat text-brave-gray group-hover:text-brave-teal transition-colors leading-tight mb-2">
                      {item.title}
                    </h3>
                    
                    {/* Description */}
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccomplishmentsSection;
