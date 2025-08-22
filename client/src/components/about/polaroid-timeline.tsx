import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { gsap } from 'gsap';

// Timeline data remains the same
import katiaPic from '@assets/katia-stipinovich.jpg';
import dominiquePic from '@assets/dominique-fortune-new.jpg';
import kellyPic from '@assets/kelly-petersen.jpg';
import alexisPic from '@assets/alexis-brown.jpg';
import dancePic from '@assets/dance-club-1.jpg';
import microPic from '@assets/microadventure-1.jpg';
import radicalPic from '@assets/radical-meetup-1.jpg';
import impactPic from '@assets/group-portrait.jpg';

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
      image: katiaPic,
      alt: 'BRAVE participants in leadership development',
      description: 'BRAVE Rock Girl continues to expand its leadership programs, with over 300 young women participating in various workshops and mentorship programs.',
      caption: 'CROSSING BORDERS!'
    },
    {
      year: '2019-2021',
      image: dominiquePic,
      alt: 'Virtual engagement during COVID',
      description: 'During the pandemic, BRAVE adapted to virtual platforms, ensuring continuous support and engagement with participants through online workshops and digital mentoring.',
      caption: 'ADAPTING TOGETHER'
    },
    {
      year: '2016-2018',
      image: kellyPic,
      alt: 'Community partnerships and growth',
      description: 'BRAVE established key partnerships with local schools and community organizations, expanding reach and creating sustainable support networks.',
      caption: 'WINNERS'
    },
    {
      year: '2014-2015',
      image: alexisPic,
      alt: 'Program development and recognition',
      description: 'The foundation formally structured its programs and received recognition for innovative youth development approaches in South Africa.',
      caption: 'BUILDING FOUNDATIONS'
    },
    {
      year: '2012-2014',
      image: dancePic,
      alt: 'First dance and creative expression programs',
      description: 'BRAVE introduced creative arts programs including dance and music, recognizing the importance of creative expression in youth development.',
      caption: '500+ GIRLS REACHED'
    },
    {
      year: '2011-2012',
      image: microPic,
      alt: 'Early adventure-based learning',
      description: 'The foundation began incorporating outdoor education and adventure-based learning as core components of personal development.',
      caption: 'ADVENTURE LEARNING'
    },
    {
      year: '2011',
      image: radicalPic,
      alt: 'First community gatherings',
      description: 'BRAVE Rock Girl founded at Red River Primary School by 10 year old girls who want to make their school & community safe. First Safe Space bench designed and installed at the school.',
      caption: 'THE BEGINNING'
    },
    {
      year: 'TODAY',
      image: impactPic,
      alt: 'Current BRAVE impact and community',
      description: 'Today, BRAVE continues to empower hundreds of young women across Cape Town, with alumni becoming community leaders and advocates.',
      caption: 'OUR LEGACY'
    }
  ];

  // Define positions for polaroid photos in a flowing path
  const getPhotoPosition = (index: number) => {
    const positions = [
      { x: 100, y: 80, rotation: -3 },
      { x: 380, y: 120, rotation: 2 },
      { x: 660, y: 80, rotation: -1 },
      { x: 940, y: 140, rotation: 3 },
      { x: 100, y: 320, rotation: 1 },
      { x: 380, y: 280, rotation: -2 },
      { x: 660, y: 320, rotation: 2 },
      { x: 940, y: 260, rotation: -1 }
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
        strokeDashoffset: pathLength * (1 - (currentStep + 1) / timelineEntries.length),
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
            
            {/* Main timeline path */}
            <path
              className="timeline-path"
              d="M 150 100 Q 300 60, 430 120 T 710 100 T 990 140 L 990 280 Q 850 240, 710 280 T 430 300 T 150 280 Z"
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