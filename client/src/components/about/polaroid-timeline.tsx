import { useState } from 'react';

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

const PolaroidTimeline = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleImageClick = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-montserrat">
            Our BRAVE Journey
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Click on each photo to reveal its story - follow our journey through time.
          </p>
        </div>

        {/* Mobile: Vertical layout */}
        <div className="md:hidden space-y-6 max-w-sm mx-auto">
          {timelineEntries.map((entry, index) => (
            <div key={entry.year} className="flex flex-col items-center">
              <button
                onClick={() => handleImageClick(index)}
                className="relative w-full group focus:outline-none"
              >
                <div className={`rounded-lg overflow-hidden shadow-lg border-4 transition-all duration-300 ${
                  activeIndex === index ? 'border-brave-teal scale-[1.02]' : 'border-white hover:border-brave-teal/50'
                }`}>
                  <img
                    src={entry.image}
                    alt={entry.alt}
                    className="w-full h-48 object-cover"
                  />
                  <div className="bg-white px-3 py-2 text-center">
                    <span className="font-bold text-brave-teal text-sm">{entry.year}</span>
                    <span className="mx-2 text-gray-300">|</span>
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{entry.caption}</span>
                  </div>
                </div>
                <div className="absolute top-2 right-2 bg-brave-teal text-white text-xs px-2 py-1 rounded-full opacity-80">
                  Tap to reveal
                </div>
              </button>

              <div
                className="flex flex-col items-center overflow-hidden transition-all duration-700 ease-in-out"
                style={{
                  maxHeight: activeIndex === index ? '300px' : '0px',
                  opacity: activeIndex === index ? 1 : 0,
                }}
              >
                <div className="w-0.5 bg-brave-teal transition-all duration-500" style={{ height: activeIndex === index ? '40px' : '0px' }} />
                <div className="w-3 h-3 rounded-full bg-brave-teal -mt-1" />
                <div className="bg-white border-2 border-brave-teal rounded-lg p-4 mt-2 shadow-lg max-w-sm">
                  <h3 className="font-bold text-lg mb-2 text-brave-gray">{entry.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{entry.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tablet: 2-column grid */}
        <div className="hidden md:grid lg:hidden grid-cols-2 gap-8 max-w-3xl mx-auto">
          {timelineEntries.map((entry, index) => (
            <div key={entry.year} className="flex flex-col items-center">
              <button
                onClick={() => handleImageClick(index)}
                className="relative w-full group focus:outline-none"
              >
                <div className={`rounded-lg overflow-hidden shadow-lg border-4 transition-all duration-300 ${
                  activeIndex === index ? 'border-brave-teal scale-[1.02]' : 'border-white hover:border-brave-teal/50'
                }`}>
                  <img
                    src={entry.image}
                    alt={entry.alt}
                    className="w-full h-48 object-cover"
                  />
                  <div className="bg-white px-3 py-2 text-center">
                    <span className="font-bold text-brave-teal text-sm">{entry.year}</span>
                    <span className="mx-2 text-gray-300">|</span>
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{entry.caption}</span>
                  </div>
                </div>
                <div className="absolute top-2 right-2 bg-brave-teal text-white text-xs px-2 py-1 rounded-full opacity-80 group-hover:opacity-100">
                  Click to reveal
                </div>
              </button>

              <div
                className="flex flex-col items-center overflow-hidden transition-all duration-700 ease-in-out"
                style={{
                  maxHeight: activeIndex === index ? '350px' : '0px',
                  opacity: activeIndex === index ? 1 : 0,
                }}
              >
                <div className="w-0.5 bg-brave-teal transition-all duration-500" style={{ height: activeIndex === index ? '60px' : '0px' }} />
                <div className="w-3 h-3 rounded-full bg-brave-teal -mt-1" />
                <div className="bg-white border-2 border-brave-teal rounded-lg p-4 mt-2 shadow-lg">
                  <h3 className="font-bold text-lg mb-2 text-brave-gray">{entry.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{entry.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop: Horizontal scrollable timeline */}
        <div className="hidden lg:block">
          <div className="flex gap-6 justify-center flex-wrap max-w-7xl mx-auto">
            {timelineEntries.map((entry, index) => (
              <div key={entry.year} className="flex flex-col items-center" style={{ width: '200px' }}>
                <button
                  onClick={() => handleImageClick(index)}
                  className="relative w-full group focus:outline-none cursor-pointer"
                >
                  <div className={`rounded-lg overflow-hidden shadow-lg border-4 transition-all duration-300 ${
                    activeIndex === index ? 'border-brave-teal scale-105' : 'border-white hover:border-brave-teal/50 hover:scale-[1.02]'
                  }`}>
                    <img
                      src={entry.image}
                      alt={entry.alt}
                      className="w-full h-40 object-cover"
                    />
                    <div className="bg-white px-2 py-2 text-center">
                      <p className="font-bold text-brave-teal text-sm">{entry.year}</p>
                      <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider mt-0.5">{entry.caption}</p>
                    </div>
                  </div>
                </button>

                <div
                  className="flex flex-col items-center overflow-hidden transition-all duration-700 ease-in-out"
                  style={{
                    maxHeight: activeIndex === index ? '400px' : '0px',
                    opacity: activeIndex === index ? 1 : 0,
                  }}
                >
                  <div 
                    className="w-0.5 bg-gradient-to-b from-brave-teal to-brave-teal/60 transition-all duration-500 ease-out"
                    style={{ height: activeIndex === index ? '150px' : '0px' }}
                  />
                  <div className="w-4 h-4 rounded-full bg-brave-teal -mt-2 shadow-md flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-white" />
                  </div>
                  <div className="bg-white border-2 border-brave-teal rounded-lg p-4 mt-2 shadow-xl w-56 transform transition-all duration-300">
                    <h3 className="font-bold text-base mb-2 text-brave-gray">{entry.title}</h3>
                    <p className="text-gray-600 text-xs leading-relaxed">{entry.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Horizontal Timeline Below */}
        <div className="mt-20">
          <div className="relative">
            <div className="overflow-x-auto pb-8 scrollbar-thin">
              <div className="inline-flex items-start min-w-max px-8 relative">
                <div className="absolute left-0 right-0 top-[90px] h-0.5 bg-brave-teal/30" />

                {timelineEntries.map((entry, index) => (
                  <div key={`htimeline-${entry.year}`} className="flex flex-col items-center mx-4" style={{ width: '180px' }}>
                    <div className="rounded-lg overflow-hidden shadow-lg border border-gray-200 w-full bg-white">
                      <img
                        src={entry.image}
                        alt={entry.alt}
                        className="w-full h-28 object-cover"
                      />
                    </div>

                    <div className="flex flex-col items-center mt-2">
                      <div className="w-0.5 h-6 bg-brave-teal/40" />
                      <div className="w-4 h-4 rounded-full bg-brave-teal border-3 border-white shadow-md z-10 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-white" />
                      </div>
                      <div className="w-0.5 h-6 bg-brave-teal/40" />
                    </div>

                    <div className="text-center mt-1">
                      <span className="inline-block text-xs font-bold text-white bg-brave-teal px-3 py-1 rounded-full">
                        {entry.year}
                      </span>
                      <h3 className="font-bold text-sm text-brave-gray mt-2 leading-tight">{entry.title}</h3>
                      <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mt-1">{entry.caption}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PolaroidTimeline;
