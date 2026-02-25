import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Original BRAVE journey images using direct paths
const journey2022 = "/attached_assets/IMG_1476_1754904869466.JPG";
const journey2019 = "/attached_assets/Awards Day-2_1754914116103.jpg";
const journey2016 = "/attached_assets/microadventure-1.jpg";
const journey2014 = "/attached_assets/Awards Day_1754042182630.jpg";
const journey2012 = "/attached_assets/Radical Meet Up_1754040596418.JPG";
const journey2011b = "/attached_assets/microadventure-2.jpg";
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

  const navigateToStep = (step: number) => {
    if (step === currentStep || isTransitioning) return;
    setIsTransitioning(true);
    setCurrentStep(step);
    
    setTimeout(() => setIsTransitioning(false), 300);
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

  const handleKeyDown = (event: React.KeyboardEvent, index: number) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      navigateToStep(index);
    }
  };

  return (
    <div className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-montserrat">
            Our BRAVE Journey
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Follow our journey through time - each photo tells a story of growth, empowerment, and community impact.
          </p>
        </div>

        {/* Mobile & Tablet: Vertical Timeline */}
        <div className="lg:hidden max-w-2xl mx-auto">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-brave-teal opacity-30"></div>
            
            {timelineEntries.map((entry, index) => (
              <div key={entry.year} className="relative flex items-start mb-12 last:mb-0">
                {/* Timeline dot */}
                <div className="flex-shrink-0 w-16 h-16 bg-brave-teal rounded-full flex items-center justify-center text-white font-bold text-sm z-10">
                  {entry.year.split('-')[0]}
                </div>
                
                {/* Content card */}
                <div className="ml-6 flex-1">
                  <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200">
                    <img 
                      src={entry.image}
                      alt={entry.alt}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-semibold text-brave-teal bg-brave-teal bg-opacity-10 px-2 py-1 rounded">
                          {entry.year}
                        </span>
                        <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                          {entry.caption}
                        </span>
                      </div>
                      <h3 className="font-bold text-lg mb-2">{entry.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{entry.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop: Horizontal Interactive Timeline */}
        <div className="hidden lg:block">
          {/* Timeline Navigation Dots */}
          <div className="flex justify-center items-center mb-8">
            <div className="flex items-center space-x-2 bg-white rounded-full shadow-lg p-2 border border-gray-200">
              {timelineEntries.map((_, index) => (
                <button
                  key={index}
                  onClick={() => navigateToStep(index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  disabled={isTransitioning}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentStep 
                      ? 'bg-brave-teal shadow-md scale-125' 
                      : index < currentStep 
                      ? 'bg-brave-teal opacity-50'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to ${timelineEntries[index].year}`}
                />
              ))}
            </div>
          </div>

          {/* Main Content Display - Current Entry */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200">
              <div className="md:flex">
                <div className="md:w-1/2">
                  <img 
                    src={timelineEntries[currentStep].image}
                    alt={timelineEntries[currentStep].alt}
                    className="w-full h-64 md:h-full object-cover object-top"
                  />
                </div>
                
                <div className="md:w-1/2 p-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-brave-teal">
                      {timelineEntries[currentStep].year}
                    </span>
                    <span className="text-sm font-bold text-gray-500 uppercase tracking-wider">
                      {timelineEntries[currentStep].caption}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-4">
                    {timelineEntries[currentStep].title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {timelineEntries[currentStep].description}
                  </p>

                  <div className="flex items-center justify-between">
                    <button
                      onClick={prevStep}
                      disabled={currentStep === 0 || isTransitioning}
                      className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-all duration-200"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span className="text-sm font-medium">Previous</span>
                    </button>

                    <span className="text-sm text-gray-500 px-4 py-2 bg-gray-50 rounded-lg">
                      {currentStep + 1} of {timelineEntries.length}
                    </span>

                    <button
                      onClick={nextStep}
                      disabled={currentStep === timelineEntries.length - 1 || isTransitioning}
                      className="flex items-center space-x-2 px-4 py-2 bg-brave-teal text-white hover:bg-brave-teal-dark disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-all duration-200"
                    >
                      <span className="text-sm font-medium">Next</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Horizontal Timeline of Previously Viewed Entries - Two Rows */}
          {currentStep > 0 && (
            <div className="max-w-6xl mx-auto mt-8">
              <div className="grid grid-rows-2 gap-4">
                {[0, 1].map((row) => {
                  const previousEntries = timelineEntries.slice(0, currentStep);
                  const half = Math.ceil(previousEntries.length / 2);
                  const rowEntries = row === 0 
                    ? previousEntries.slice(0, half) 
                    : previousEntries.slice(half);
                  const indexOffset = row === 0 ? 0 : half;
                  if (rowEntries.length === 0) return null;
                  return (
                    <div key={row} className="relative">
                      <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-brave-teal opacity-20 -translate-y-1/2"></div>
                      <div className="flex gap-4 justify-center px-2">
                        {rowEntries.map((entry, i) => (
                          <button
                            key={entry.year}
                            onClick={() => navigateToStep(indexOffset + i)}
                            className="flex-shrink-0 bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-lg hover:border-brave-teal transition-all duration-200 w-44 text-left"
                          >
                            <img 
                              src={entry.image}
                              alt={entry.alt}
                              className="w-full h-28 object-cover object-top"
                            />
                            <div className="p-2">
                              <span className="text-xs font-bold text-brave-teal">{entry.year}</span>
                              <h4 className="text-xs font-semibold text-gray-800 leading-tight mt-1">{entry.title}</h4>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PolaroidTimeline;