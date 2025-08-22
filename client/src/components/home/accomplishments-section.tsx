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
        
        {/* Zigzag Timeline Layout */}
        <div className="relative max-w-7xl mx-auto min-h-[700px] py-8">
          {/* SVG Curved Connecting Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1400 700" preserveAspectRatio="xMidYMid meet">
            {/* Curved lines connecting accomplishments with better spacing */}
            <path d="M200,120 Q400,80 600,120" stroke="#FF8C42" strokeWidth="3" fill="none" opacity="0.6"/>
            <path d="M600,120 Q800,160 1000,120" stroke="#FF8C42" strokeWidth="3" fill="none" opacity="0.6"/>
            <path d="M1000,120 Q900,220 800,280" stroke="#FF8C42" strokeWidth="3" fill="none" opacity="0.6"/>
            <path d="M800,280 Q650,320 500,280" stroke="#FF8C42" strokeWidth="3" fill="none" opacity="0.6"/>
            <path d="M500,280 Q350,330 200,380" stroke="#FF8C42" strokeWidth="3" fill="none" opacity="0.6"/>
            <path d="M200,380 Q400,420 600,440" stroke="#FF8C42" strokeWidth="3" fill="none" opacity="0.6"/>
          </svg>

          {/* Accomplishment Items in Clean Zigzag Pattern */}
          <div className="relative z-10 h-full">
            {accomplishments.map((item, index) => {
              // Define well-spaced positions for zigzag layout
              const positions = [
                { top: '80px', left: '120px' },      // Top left - good spacing
                { top: '60px', left: '50%', transform: 'translateX(-50%)' }, // Top center 
                { top: '80px', right: '120px' },     // Top right - good spacing
                { top: '220px', right: '160px' },    // Mid right - more spacing
                { top: '260px', left: '160px' },     // Mid left - more spacing  
                { top: '380px', left: '50%', transform: 'translateX(-50%)' } // Bottom center - more spacing
              ];
              
              const position = positions[index] || positions[0];
              
              return (
                <div
                  key={index}
                  className={`absolute transform ${
                    currentSlide === index ? 'scale-105 z-20' : 'scale-100 z-10'
                  } transition-all duration-1000 ${
                    currentSlide === index ? 'opacity-100' : 'opacity-75'
                  }`}
                  style={position}
                >
                  {/* Accomplishment Card */}
                  <div className={`relative bg-white rounded-lg shadow-lg border-3 ${
                    currentSlide === index ? 'border-brave-orange shadow-xl' : 'border-gray-200'
                  } transition-all duration-500 hover:shadow-xl group cursor-pointer w-56`}>
                    
                    {/* Red dot indicator */}
                    <div className={`absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full border-2 border-white ${
                      currentSlide === index ? 'animate-pulse' : ''
                    }`}></div>
                    
                    <div className="p-5 text-center">
                      {/* Icon */}
                      <div className={`w-14 h-14 mx-auto mb-3 bg-gradient-to-br ${item.bgGradient} rounded-full flex items-center justify-center shadow-md`}>
                        <div className="text-xl">{item.icon}</div>
                      </div>
                      
                      {/* Stats */}
                      <div className="text-2xl font-bold bg-gradient-to-r from-brave-teal to-brave-teal-dark bg-clip-text text-transparent mb-2 font-montserrat">
                        {item.number}
                      </div>
                      
                      {/* Title */}
                      <h3 className="text-sm font-bold mb-2 font-montserrat text-brave-gray group-hover:text-brave-teal transition-colors leading-tight">
                        {item.title}
                      </h3>
                      
                      {/* Year/Date */}
                      <div className="text-xs text-brave-orange font-semibold">
                        {['2019-2024', '2020-2024', '2021-2024', '2018-2024', '2020-2024', '2019-2024'][index]}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccomplishmentsSection;
