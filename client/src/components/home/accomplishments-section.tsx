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
            
            {/* Slide Content with Vertical Sliding Effect */}
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
              <div className="relative w-full h-full">
                {accomplishments.map((item, index) => {
                  const offset = index - currentSlide;
                  const isVisible = Math.abs(offset) <= 1;
                  
                  return (
                    <div
                      key={index}
                      className={`absolute inset-0 flex items-center justify-center transition-all duration-1000 ease-in-out ${
                        isVisible ? 'opacity-100' : 'opacity-0'
                      }`}
                      style={{
                        transform: `translateY(${offset * 100}%)`,
                      }}
                    >
                      <div className="text-center p-8">
                        {/* Icon Circle */}
                        <div className={`w-32 h-32 mx-auto mb-8 bg-gradient-to-br ${item.bgGradient} rounded-full flex items-center justify-center shadow-lg transform transition-all duration-1000`}>
                          <div className="text-5xl">{item.icon}</div>
                        </div>
                        
                        {/* Content */}
                        <div className="text-6xl font-bold bg-gradient-to-r from-brave-teal to-brave-teal-dark bg-clip-text text-transparent mb-4 font-montserrat">
                          {item.number}
                        </div>
                        <h3 className="text-2xl font-bold mb-4 font-montserrat text-brave-gray">
                          {item.title}
                        </h3>
                        <p className="text-gray-600 text-lg leading-relaxed max-w-lg mx-auto">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            

          </div>
        </div>
        


      </div>
    </div>
  );
};

export default AccomplishmentsSection;
