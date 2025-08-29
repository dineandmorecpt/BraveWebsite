import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { gsap } from 'gsap';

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
  description: string;
  caption: string;
}

const PolaroidTimeline = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  const timelineEntries: TimelineEntry[] = [
    {
      year: '2022-2024',
      image: journey2022,
      alt: 'BRAVE Global Representation 2022-2024',
      description: 'Our Senior Leaders represented BRAVE internationally, from Sierra Leone to Los Angeles. We expanded our scholarship programs and welcomed new interns. India Baird ran 646km to raise funds for BRAVE, showcasing our continued commitment to empowering girls through education and leadership.',
      caption: 'CROSSING BORDERS!'
    },
    {
      year: '2019-2021',
      image: journey2019,
      alt: 'BRAVE Awards Day celebration 2019-2021',
      description: 'BRAVE\'s seventh road trip took place in Kenya, partnering with Samburu Girls Foundation. We transitioned to become truly girl-led, with co-founder India Baird stepping down as director. During COVID, we provided care packages for families and celebrated our 10th anniversary with the film "Staying BRAVE".',
      caption: 'STAYING BRAVE'
    },
    {
      year: '2018',
      image: journey2016,
      alt: 'BRAVE Road Trip 2018',
      description: 'First BRAVE Road Trips across borders & oceans, connecting girls from South Africa, Tanzania, and the US to inspire political participation and advocate for girls. BRAVE partners with Singita to host first-ever all-woman run across Serengeti to empower and support girl leaders.',
      caption: 'ROAD TRIPS'
    },
    {
      year: '2017',
      image: journey2014,
      alt: 'BRAVE Awards 2017',
      description: 'First BRAVE girls graduate high school! BRAVE writes weekly column for the Cape Times. BRAVE speaks at Cons Lab in Cape Town, challenging conservationists to provide more opportunities for girls. Black Mambas inspire girls at 2nd annual BRAVE awards dinner.',
      caption: 'FIRST GRADUATES'
    },
    {
      year: '2016',
      image: journey2012,
      alt: 'BRAVE Mobile Studio 2016',
      description: 'BRAVE Rock Girl wins With and For Girls Award, one of only 20 girl-led organisations across the world to receive this honour. First BRAVE Awards dinner hosted by GUILD helps purchase our BRAVE mobile studio. Third Road Trip to North West Province and fourth to Cederberg.',
      caption: 'WINNERS'
    },
    {
      year: '2015',
      image: journey2011b,
      alt: 'BRAVE Road Trip 2015',
      description: 'First BRAVE Rock Girl Road Trip rescues 18 girls from gang war and takes them thousands of kilometres to Eastern Cape to document lives of girls. BRAVE Rock Girl partners with Open Society Foundation & Children\'s Radio Foundation to create radio programming.',
      caption: 'RESCUE MISSION'
    },
    {
      year: '2012-2014',
      image: journey2011,
      alt: 'BRAVE Family Portrait Day',
      description: 'BRAVE reaches 500+ girls through Rock Girl workshops, holiday camps & weekend programs. Safe Spaces Campaign installs 58 public benches around South Africa. BRAVE interviews UN Women head Phumzile Ngcuka-Mlambo. BRAVE hosts first-ever Family Portrait Day in Manenberg.',
      caption: '500+ GIRLS REACHED'
    },
    {
      year: '2011',
      image: journeyToday,
      alt: 'BRAVE Founded 2011',
      description: 'BRAVE Rock Girl founded at Red River Primary School by 10 year old girls who want to make their school & community safer. First Safe Space bench designed and installed at the school & showcased at Design Indaba Expo 2011. First fundraiser helps install another five Safe Space benches.',
      caption: 'THE BEGINNING'
    }
  ];

  // Define positions for polaroid photos in chronological flowing path
  const getPhotoPosition = (index: number) => {
    const positions = [
      { x: 100, y: 80, rotation: -3 },    // 2022-2024
      { x: 380, y: 120, rotation: 2 },    // 2019-2021
      { x: 660, y: 80, rotation: -1 },    // 2018
      { x: 940, y: 140, rotation: 3 },    // 2017
      { x: 940, y: 280, rotation: -1 },   // 2016
      { x: 660, y: 320, rotation: 2 },    // 2015
      { x: 380, y: 280, rotation: -2 },   // 2012-2014
      { x: 100, y: 320, rotation: 1 }     // 2011
    ];
    return positions[index] || { x: 100, y: 80, rotation: 0 };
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

  // Animate path drawing
  useEffect(() => {
    if (svgRef.current) {
      const pathLength = svgRef.current.querySelector('path')?.getTotalLength() || 0;
      gsap.set('.timeline-path', {
        strokeDasharray: pathLength,
        strokeDashoffset: pathLength
      });
      
      gsap.to('.timeline-path', {
        strokeDashoffset: pathLength * ((currentStep + 1) / timelineEntries.length),
        duration: 1,
        ease: 'power2.out'
      });
    }
  }, [currentStep, timelineEntries.length]);

  return (
    <div className="py-16 bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-6 font-montserrat text-brave-gray">
            Our BRAVE Journey
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Follow our journey through time - each photo tells a story of growth, empowerment, and community impact.
          </p>
        </div>

        {/* Timeline Path Layout */}
        <div className="max-w-7xl mx-auto relative" style={{ height: '500px' }}>
          {/* SVG Path */}
          <svg 
            ref={svgRef}
            className="absolute inset-0 w-full h-full z-0 pointer-events-none"
            viewBox="0 0 1200 400"
          >
            <defs>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge> 
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            
            {/* Main timeline path - follows chronological order */}
            <path
              className="timeline-path"
              d="M 200 180 Q 300 150, 480 220 Q 600 160, 760 180 Q 900 200, 1040 240 Q 1040 300, 990 380 Q 850 400, 760 420 Q 600 400, 480 380 Q 300 350, 200 420"
              stroke="#f59e0b"
              strokeWidth="4"
              fill="none"
              filter="url(#glow)"
            />
            
            {/* Connection points */}
            {timelineEntries.map((_, index) => {
              const pos = getPhotoPosition(index);
              return (
                <circle
                  key={index}
                  cx={pos.x + 100}
                  cy={pos.y + 100}
                  r="6"
                  fill={index <= currentStep ? "#f59e0b" : "#d1d5db"}
                  stroke="#fff"
                  strokeWidth="2"
                  className="transition-all duration-500"
                />
              );
            })}
          </svg>

          {/* Polaroid Photos */}
          <div className="relative z-10 h-full">
            {timelineEntries.map((entry, index) => {
              const pos = getPhotoPosition(index);
              const isActive = index === currentStep;
              const isVisible = index <= currentStep;
              
              return (
                <div
                  key={entry.year}
                  className={`absolute transition-all duration-700 ease-out cursor-pointer ${
                    isVisible ? 'opacity-100' : 'opacity-30'
                  } ${isActive ? 'z-20' : 'z-10'} hover:z-30`}
                  style={{ 
                    left: `${pos.x}px`, 
                    top: `${pos.y}px`,
                    transform: `rotate(${pos.rotation}deg) ${isActive ? 'scale(1.1)' : 'scale(1)'}`,
                  }}
                  onClick={() => navigateToStep(index)}
                >
                  {/* Polaroid Photo */}
                  <div className={`bg-white p-3 shadow-xl transition-all duration-500 ${
                    isActive ? 'shadow-2xl ring-4 ring-amber-300' : 'shadow-lg'
                  }`} style={{ width: '180px' }}>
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
                      <h3 className="text-xs font-bold text-orange-600 uppercase tracking-wider">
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

        {/* Current Step Details */}
        <div className="max-w-4xl mx-auto mt-16 bg-white bg-opacity-90 rounded-xl shadow-xl p-8 backdrop-blur-sm">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-brave-gray mb-4">
              {timelineEntries[currentStep].year} - {timelineEntries[currentStep].caption}
            </h3>
            <p className="text-gray-700 leading-relaxed text-lg max-w-3xl mx-auto">
              {timelineEntries[currentStep].description}
            </p>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex justify-center items-center space-x-6 mt-8">
          <button
            onClick={prevStep}
            disabled={currentStep === 0 || isTransitioning}
            className="bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed rounded-full p-4 shadow-lg transition-all duration-200"
          >
            <ChevronLeft className="h-6 w-6 text-brave-gray" />
          </button>

          {/* Progress indicators */}
          <div className="flex space-x-2 bg-white bg-opacity-80 rounded-full px-6 py-3">
            {timelineEntries.map((_, index) => (
              <button
                key={index}
                onClick={() => navigateToStep(index)}
                disabled={isTransitioning}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentStep 
                    ? 'bg-brave-teal shadow-md scale-125' 
                    : index < currentStep 
                    ? 'bg-amber-400'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextStep}
            disabled={currentStep === timelineEntries.length - 1 || isTransitioning}
            className="bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed rounded-full p-4 shadow-lg transition-all duration-200"
          >
            <ChevronRight className="h-6 w-6 text-brave-gray" />
          </button>
        </div>

        {/* Step counter */}
        <div className="text-center mt-4">
          <span className="text-sm text-gray-600 bg-white bg-opacity-80 rounded-full px-4 py-2">
            Step {currentStep + 1} of {timelineEntries.length}
          </span>
        </div>
      </div>
    </div>
  );
};

export default PolaroidTimeline;