import { useState } from 'react';
import { ChevronLeft, ChevronRight, Users, Award, MapPin, GraduationCap, Trophy, Map, Heart, Lightbulb } from 'lucide-react';

interface TimelineEntry {
  year: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}

const PolaroidTimeline = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const timelineEntries: TimelineEntry[] = [
    {
      year: '2011',
      icon: <Lightbulb className="w-8 h-8" />,
      title: 'BRAVE Rock Girl founded',
      description: 'Founded at Red River Primary School by 10 year old girls who want to make their school & community safer'
    },
    {
      year: '2012-2014',
      icon: <Users className="w-8 h-8" />,
      title: '500+ girls reached',
      description: 'BRAVE reaches 500+ girls through Rock Girl workshops, holiday camps & weekend programs'
    },
    {
      year: '2015',
      icon: <Map className="w-8 h-8" />,
      title: 'First Road Trip',
      description: 'First BRAVE Rock Girl Road Trip rescues 18 girls from gang war and takes them to Eastern Cape'
    },
    {
      year: '2016',
      icon: <Trophy className="w-8 h-8" />,
      title: 'Global Recognition',
      description: 'BRAVE Rock Girl wins With and For Girls Award, one of only 20 girl-led organisations worldwide'
    },
    {
      year: '2017',
      icon: <GraduationCap className="w-8 h-8" />,
      title: 'First Graduates',
      description: 'First BRAVE girls graduate high school! BRAVE writes weekly column for the Cape Times'
    },
    {
      year: '2018',
      icon: <MapPin className="w-8 h-8" />,
      title: 'Cross-Border Trips',
      description: 'First BRAVE Road Trips across borders & oceans, connecting girls from South Africa, Tanzania, and the US'
    },
    {
      year: '2019-2021',
      icon: <Award className="w-8 h-8" />,
      title: 'Girl-Led Transition',
      description: 'BRAVE transitions to become truly girl-led. During COVID, we provided care packages for families'
    },
    {
      year: '2022-2024',
      icon: <Heart className="w-8 h-8" />,
      title: 'Global Impact',
      description: 'Senior Leaders represent BRAVE internationally, from Sierra Leone to Los Angeles'
    }
  ];

  // Define positions for icons along curved S-path (chronological order)
  const getIconPosition = (index: number) => {
    const positions = [
      { x: 140, y: 100 },   // 2011 - start top left
      { x: 300, y: 70 },    // 2012-2014 - top 
      { x: 480, y: 110 },   // 2015 - top right
      { x: 640, y: 80 },    // 2016 - far top right
      { x: 640, y: 220 },   // 2017 - far bottom right  
      { x: 480, y: 270 },   // 2018 - bottom right
      { x: 300, y: 240 },   // 2019-2021 - bottom
      { x: 140, y: 300 }    // 2022-2024 - end bottom left
    ];
    return positions[index] || { x: 140, y: 100 };
  };

  const navigateToStep = (step: number) => {
    if (step === currentStep || isTransitioning) return;
    setIsTransitioning(true);
    setCurrentStep(step);
    
    setTimeout(() => setIsTransitioning(false), 600);
  };

  const nextStep = () => {
    if (currentStep < timelineEntries.length - 1) {
      navigateToStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      navigateToStep(currentStep - 1);
    }
  };

  return (
    <div className="py-16 bg-gradient-to-br from-purple-600 via-purple-700 to-purple-800 min-h-screen text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-6 font-montserrat text-white">
            HOW BRAVE STARTED
          </h2>
          <p className="text-lg text-purple-100 max-w-3xl mx-auto">
            Follow our journey from the beginning to today
          </p>
        </div>

        {/* Timeline Path Layout */}
        <div className="max-w-4xl mx-auto relative" style={{ height: '400px' }}>
          {/* SVG Curved Path */}
          <svg 
            className="absolute inset-0 w-full h-full z-0 pointer-events-none"
            viewBox="0 0 800 400"
          >            
            {/* Curved S-path similar to Yahoo timeline */}
            <path
              d="M 190 150 Q 350 120, 530 160 Q 690 130, 690 270 Q 530 320, 350 290 Q 190 350, 190 350"
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="4"
              fill="none"
              strokeDasharray="8,8"
            />
            
            {/* Connection points */}
            {timelineEntries.map((_, index) => {
              const pos = getIconPosition(index);
              return (
                <circle
                  key={index}
                  cx={pos.x}
                  cy={pos.y}
                  r="5"
                  fill="#f59e0b"
                  stroke="#fff"
                  strokeWidth="2"
                  className="transition-all duration-500"
                />
              );
            })}
          </svg>

          {/* Timeline Icons and Content */}
          <div className="relative z-10 h-full">
            {timelineEntries.map((entry, index) => {
              const pos = getIconPosition(index);
              const isAbovePath = index < 4; // First 4 items above the path
              
              return (
                <div
                  key={entry.year}
                  className="absolute transition-all duration-700 ease-out cursor-pointer hover:scale-105"
                  style={{ 
                    left: `${pos.x - 70}px`, 
                    top: isAbovePath ? `${pos.y - 140}px` : `${pos.y + 40}px`,
                    width: '140px'
                  }}
                  onClick={() => navigateToStep(index)}
                >
                  {/* Icon Circle */}
                  <div className="flex justify-center mb-2">
                    <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center text-purple-800 shadow-xl border-2 border-white">
                      {entry.icon}
                    </div>
                  </div>
                  
                  {/* Year */}
                  <div className="text-center mb-2">
                    <span className="text-sm font-bold text-yellow-300 bg-purple-600 rounded-full px-3 py-1 border border-purple-400">
                      {entry.year}
                    </span>
                  </div>
                  
                  {/* Title and Description */}
                  <div className="text-center">
                    <h3 className="text-sm font-bold text-white mb-1 leading-tight">
                      {entry.title}
                    </h3>
                    <p className="text-xs text-purple-100 leading-tight">
                      {entry.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive Details Section */}
        <div className="max-w-4xl mx-auto mt-16 bg-white bg-opacity-10 rounded-xl backdrop-blur-sm p-8 border border-white border-opacity-20">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-4">
              {timelineEntries[currentStep].year} - {timelineEntries[currentStep].title}
            </h3>
            <p className="text-purple-100 leading-relaxed text-lg max-w-3xl mx-auto">
              {timelineEntries[currentStep].description}
            </p>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex justify-center items-center space-x-6 mt-8">
          <button
            onClick={prevStep}
            disabled={currentStep === 0 || isTransitioning}
            className="bg-white bg-opacity-20 hover:bg-opacity-30 disabled:opacity-50 disabled:cursor-not-allowed rounded-full p-4 backdrop-blur-sm transition-all duration-200 border border-white border-opacity-30"
          >
            <ChevronLeft className="h-6 w-6 text-white" />
          </button>

          {/* Progress indicators */}
          <div className="flex space-x-2 bg-white bg-opacity-10 rounded-full px-6 py-3 backdrop-blur-sm border border-white border-opacity-20">
            {timelineEntries.map((_, index) => (
              <button
                key={index}
                onClick={() => navigateToStep(index)}
                disabled={isTransitioning}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentStep 
                    ? 'bg-yellow-400 shadow-md scale-125' 
                    : 'bg-white bg-opacity-30 hover:bg-opacity-50'
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextStep}
            disabled={currentStep === timelineEntries.length - 1 || isTransitioning}
            className="bg-white bg-opacity-20 hover:bg-opacity-30 disabled:opacity-50 disabled:cursor-not-allowed rounded-full p-4 backdrop-blur-sm transition-all duration-200 border border-white border-opacity-30"
          >
            <ChevronRight className="h-6 w-6 text-white" />
          </button>
        </div>

        {/* Step counter */}
        <div className="text-center mt-4">
          <span className="text-sm text-purple-100 bg-white bg-opacity-10 rounded-full px-4 py-2 backdrop-blur-sm border border-white border-opacity-20">
            Step {currentStep + 1} of {timelineEntries.length}
          </span>
        </div>
      </div>
    </div>
  );
};

export default PolaroidTimeline;