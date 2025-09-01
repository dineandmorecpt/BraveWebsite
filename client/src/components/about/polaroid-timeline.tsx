import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Original BRAVE journey images using direct paths
const journey2022 = "/attached_assets/IMG_1476_1754904869466.JPG";
const journey2019 = "/attached_assets/Awards Day-2_1754914116103.jpg";
const journey2016 = "/attached_assets/microadventure-1.jpg";
const journey2014 = "/attached_assets/Awards Day_1754042182630.jpg";
const journey2012 = "/attached_assets/microadventure-2.jpg";
const journey2011b = "/attached_assets/Radical Meet Up_1754040596418.JPG";
const journey2011 = "/attached_assets/group-portrait.jpg";
const journeyToday = "/attached_assets/portrait-featured.jpg";

interface TimelineEntry {
  year: string;
  image: string;
  alt: string;
  title: string;
  description: string;
  caption: string;
}

const PolaroidTimeline = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const timelineEntries: TimelineEntry[] = [
    {
      year: '2011',
      image: journeyToday,
      alt: 'BRAVE Founded 2011',
      title: 'BRAVE Rock Girl founded',
      description: 'BRAVE Rock Girl founded at Red River Primary School by 10 year old girls who want to make their school & community safer. First Safe Space bench designed and installed at the school & showcased at Design Indaba Expo 2011.',
      caption: 'THE BEGINNING'
    },
    {
      year: '2012-2014',
      image: journey2011,
      alt: 'BRAVE Family Portrait Day',
      title: '500+ girls reached',
      description: 'BRAVE reaches 500+ girls through Rock Girl workshops, holiday camps & weekend programs. Safe Spaces Campaign installs 58 public benches around South Africa. BRAVE hosts first-ever Family Portrait Day in Manenberg.',
      caption: '500+ GIRLS REACHED'
    },
    {
      year: '2015',
      image: journey2011b,
      alt: 'BRAVE Road Trip 2015',
      title: 'First Road Trip',
      description: 'First BRAVE Rock Girl Road Trip rescues 18 girls from gang war and takes them thousands of kilometres to Eastern Cape to document lives of girls. BRAVE Rock Girl partners with Open Society Foundation & Children\'s Radio Foundation.',
      caption: 'RESCUE MISSION'
    },
    {
      year: '2016',
      image: journey2012,
      alt: 'BRAVE Mobile Studio 2016',
      title: 'Global Recognition',
      description: 'BRAVE Rock Girl wins With and For Girls Award, one of only 20 girl-led organisations across the world to receive this honour. First BRAVE Awards dinner hosted by GUILD helps purchase our BRAVE mobile studio.',
      caption: 'WINNERS'
    },
    {
      year: '2017',
      image: journey2014,
      alt: 'BRAVE Awards 2017',
      title: 'First Graduates',
      description: 'First BRAVE girls graduate high school! BRAVE writes weekly column for the Cape Times. BRAVE speaks at Cons Lab in Cape Town, challenging conservationists to provide more opportunities for girls.',
      caption: 'FIRST GRADUATES'
    },
    {
      year: '2018',
      image: journey2016,
      alt: 'BRAVE Road Trip 2018',
      title: 'Cross-Border Trips',
      description: 'First BRAVE Road Trips across borders & oceans, connecting girls from South Africa, Tanzania, and the US to inspire political participation and advocate for girls. BRAVE partners with Singita to host first-ever all-woman run across Serengeti.',
      caption: 'ROAD TRIPS'
    },
    {
      year: '2019-2021',
      image: journey2019,
      alt: 'BRAVE Awards Day celebration 2019-2021',
      title: 'Girl-Led Transition',
      description: 'BRAVE\'s seventh road trip took place in Kenya, partnering with Samburu Girls Foundation. We transitioned to become truly girl-led, with co-founder India Baird stepping down as director. During COVID, we provided care packages for families.',
      caption: 'STAYING BRAVE'
    },
    {
      year: '2022-2024',
      image: journey2022,
      alt: 'BRAVE Global Representation 2022-2024',
      title: 'Global Impact',
      description: 'Our Senior Leaders represented BRAVE internationally, from Sierra Leone to Los Angeles. We expanded our scholarship programs and welcomed new interns. India Baird ran 646km to raise funds for BRAVE, showcasing our continued commitment to empowering girls.',
      caption: 'CROSSING BORDERS!'
    }
  ];

  // Define positions for icons along curved S-path (chronological order) - full width
  const getIconPosition = (index: number) => {
    const positions = [
      { x: 120, y: 100 },   // 2011 - start top left
      { x: 320, y: 60 },    // 2012-2014 - top 
      { x: 520, y: 110 },   // 2015 - top center-right
      { x: 720, y: 70 },    // 2016 - top right
      { x: 920, y: 140 },   // 2017 - far top right
      { x: 920, y: 280 },   // 2018 - far bottom right
      { x: 720, y: 320 },   // 2019-2021 - bottom right
      { x: 520, y: 280 },   // 2022-2024 - bottom center-right
    ];
    return positions[index] || { x: 120, y: 100 };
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
    <div className="py-16 bg-white min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-6 font-montserrat">
            Our BRAVE Journey
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Follow our journey through time - each photo tells a story of growth, empowerment, and community impact.
          </p>
        </div>

        {/* Timeline Path Layout - Full Width */}
        <div className="w-full relative px-8" style={{ height: '400px' }}>
          {/* SVG Curved Path */}
          <svg 
            className="absolute inset-0 w-full h-full z-0 pointer-events-none"
            viewBox="0 0 1200 400"
          >            
            {/* Extended Curved S-path */}
            <path
              d="M 170 150 Q 370 110, 570 160 Q 770 120, 970 190 Q 970 310, 770 370 Q 570 330, 370 340 Q 170 380, 170 380"
              stroke="hsl(var(--brave-teal))"
              strokeWidth="4"
              fill="none"
              strokeDasharray="8,8"
              opacity="0.6"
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
                  fill="hsl(var(--brave-teal))"
                  stroke="#fff"
                  strokeWidth="2"
                  className="transition-all duration-500"
                />
              );
            })}
          </svg>

          {/* Timeline Photos and Content */}
          <div className="relative z-10 h-full">
            {timelineEntries.map((entry, index) => {
              const pos = getIconPosition(index);
              const isAbovePath = index < 4; // First 4 items above the path
              const isActive = index === currentStep;
              
              return (
                <div
                  key={entry.year}
                  className="absolute transition-all duration-700 ease-out cursor-pointer hover:scale-105"
                  style={{ 
                    left: `${pos.x - 90}px`, 
                    top: isAbovePath ? `${pos.y - 160}px` : `${pos.y + 40}px`,
                    width: '180px'
                  }}
                  onClick={() => navigateToStep(index)}
                >
                  {/* Polaroid Photo */}
                  <div className={`bg-white p-3 shadow-xl transition-all duration-500 border-2 ${
                    isActive ? 'border-brave-teal shadow-2xl' : 'border-gray-200'
                  }`}>
                    {/* Photo */}
                    <div className="relative">
                      <img 
                        src={entry.image}
                        alt={entry.alt}
                        className="w-full h-24 object-cover"
                      />
                      {/* Push pin */}
                      <div className="absolute -top-2 -right-2 w-3 h-3 bg-red-500 rounded-full shadow-md border border-red-600"></div>
                    </div>
                    
                    {/* Polaroid caption */}
                    <div className="mt-2 text-center">
                      <h3 className="text-xs font-bold text-brave-teal uppercase tracking-wider">
                        {entry.caption}
                      </h3>
                      <p className="text-xs text-gray-600 mt-1">
                        {entry.year}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive Details Section */}
        <div className="max-w-6xl mx-auto mt-16 bg-gray-50 rounded-xl shadow-lg p-8 border border-gray-200">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">
              {timelineEntries[currentStep].year} - {timelineEntries[currentStep].caption}
            </h3>
            <p className="text-gray-700 leading-relaxed text-lg max-w-4xl mx-auto">
              {timelineEntries[currentStep].description}
            </p>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex justify-center items-center space-x-6 mt-8">
          <button
            onClick={prevStep}
            disabled={currentStep === 0 || isTransitioning}
            className="bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed rounded-full p-4 shadow-lg transition-all duration-200 border border-gray-200"
          >
            <ChevronLeft className="h-6 w-6 text-brave-teal" />
          </button>

          {/* Progress indicators */}
          <div className="flex space-x-2 bg-white rounded-full px-6 py-3 shadow-md border border-gray-200">
            {timelineEntries.map((_, index) => (
              <button
                key={index}
                onClick={() => navigateToStep(index)}
                disabled={isTransitioning}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentStep 
                    ? 'bg-brave-teal shadow-md scale-125' 
                    : index < currentStep
                    ? 'bg-brave-teal opacity-50'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextStep}
            disabled={currentStep === timelineEntries.length - 1 || isTransitioning}
            className="bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed rounded-full p-4 shadow-lg transition-all duration-200 border border-gray-200"
          >
            <ChevronRight className="h-6 w-6 text-brave-teal" />
          </button>
        </div>

        {/* Step counter */}
        <div className="text-center mt-4">
          <span className="text-sm text-gray-600 bg-white rounded-full px-4 py-2 shadow-md border border-gray-200">
            Step {currentStep + 1} of {timelineEntries.length}
          </span>
        </div>
      </div>
    </div>
  );
};

export default PolaroidTimeline;