import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { gsap } from 'gsap';

interface TimelineEntry {
  year: string;
  image: string;
  alt: string;
  description: string;
}

const PhotoAlbumTimeline = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [viewedEntries, setViewedEntries] = useState<number[]>([0]); // Track which entries have been viewed
  const containerRef = useRef<HTMLDivElement>(null);
  const entryRefs = useRef<(HTMLDivElement | null)[]>([]);

  const timelineEntries: TimelineEntry[] = [
    {
      year: "2022-2024",
      image: "/attached_assets/IMG_1476_1754904869466.JPG",
      alt: "BRAVE Global Representation 2022-2024",
      description: "Our Senior Leaders represented BRAVE internationally, from Sierra Leone to Los Angeles. We expanded our scholarship programs and welcomed new interns. India Baird ran 646km to raise funds for BRAVE, showcasing our continued commitment to empowering girls through education and leadership."
    },
    {
      year: "2019-2021",
      image: "/attached_assets/Awards Day-2_1754914116103.jpg",
      alt: "BRAVE Awards Day celebration 2019-2021",
      description: "BRAVE's seventh road trip took place in Kenya, partnering with Samburu Girls Foundation. We transitioned to become truly girl-led, with co-founder India Baird stepping down as director. During COVID, we provided care packages for families and celebrated our 10th anniversary with the film \"Staying BRAVE\"."
    },
    {
      year: "2018",
      image: "/attached_assets/microadventure-1.jpg",
      alt: "BRAVE Road Trip 2018",
      description: "First BRAVE Road Trips across borders & oceans, connecting girls from South Africa, Tanzania, and the US to inspire political participation and advocate for girls. BRAVE partners with Singita to host first-ever all-woman run across Serengeti to empower and support girl leaders."
    },
    {
      year: "2017",
      image: "/attached_assets/Awards Day_1754042182630.jpg",
      alt: "BRAVE Awards 2017",
      description: "First BRAVE girls graduate high school! BRAVE writes weekly column for the Cape Times. BRAVE speaks at Cons Lab in Cape Town, challenging conservationists to provide more opportunities for girls. Black Mambas inspire girls at 2nd annual BRAVE awards dinner."
    },
    {
      year: "2016",
      image: "/attached_assets/microadventure-2.jpg",
      alt: "BRAVE Mobile Studio 2016",
      description: "BRAVE Rock Girl wins With and For Girls Award, one of only 20 girl-led organisations across the world to receive this honour. First BRAVE Awards dinner hosted by GUILD helps purchase our BRAVE mobile studio. Third Road Trip to North West Province and fourth to Cederberg. BRAVE advocacy leads to construction of brand new school for 800 students."
    },
    {
      year: "2015",
      image: "/attached_assets/Radical Meet Up_1754040596418.JPG",
      alt: "BRAVE Road Trip 2015",
      description: "First BRAVE Rock Girl Road Trip rescues 18 girls from gang war and takes them thousands of kilometres to Eastern Cape to document lives of girls. BRAVE Rock Girl partners with Open Society Foundation & Children's Radio Foundation to create radio programming advocating for safer communities for girls, & everyone."
    },
    {
      year: "2012-2014",
      image: "/attached_assets/group-portrait.jpg",
      alt: "BRAVE Family Portrait Day",
      description: "BRAVE reaches 500+ girls through Rock Girl workshops, holiday camps & weekend programs. Safe Spaces Campaign installs 58 public benches around South Africa. BRAVE interviews UN Women head Phumzile Ngcuka-Mlambo. BRAVE hosts first-ever Family Portrait Day in Manenberg."
    },
    {
      year: "2011",
      image: "/attached_assets/portrait-featured.jpg",
      alt: "BRAVE Founded 2011",
      description: "BRAVE Rock Girl founded at Red River Primary School by 10 year old girls who want to make their school & community safer. First Safe Space bench designed and installed at the school & showcased at Design Indaba Expo 2011. First fundraiser helps install another five Safe Space benches."
    }
  ];

  // Group entries into pairs for more compact display
  const entriesPerRow = 2;
  const totalRows = Math.ceil(timelineEntries.length / entriesPerRow);
  
  const navigateToEntry = (entryIndex: number) => {
    if (isTransitioning || entryIndex === currentPage || entryIndex < 0 || entryIndex >= timelineEntries.length) return;
    
    setIsTransitioning(true);
    
    const currentEntry = entryRefs.current[currentPage];
    const targetEntry = entryRefs.current[entryIndex];

    if (currentEntry && targetEntry) {
      const tl = gsap.timeline({
        onComplete: () => {
          setCurrentPage(entryIndex);
          setIsTransitioning(false);
          
          // Update viewed entries
          if (entryIndex > currentPage) {
            // Moving forward - add current page to viewed entries if not already there
            setViewedEntries(prev => {
              const newViewed = prev.includes(currentPage) ? prev : [...prev, currentPage];
              return newViewed.includes(entryIndex) ? newViewed : [...newViewed, entryIndex];
            });
          } else if (entryIndex < currentPage) {
            // Moving backward - keep only entries up to target
            setViewedEntries(prev => [...prev.filter(idx => idx <= entryIndex)]);
          }
        }
      });

      const isMovingForward = entryIndex > currentPage;
      
      if (isMovingForward) {
        // Moving forward - add to timeline
        const currentViewedLength = viewedEntries.length;
        const rowIndex = Math.floor(currentViewedLength / entriesPerRow);
        const colIndex = currentViewedLength % entriesPerRow;
        
        const timelineX = colIndex * 400 - 350; // Position in timeline grid
        const timelineY = rowIndex * 280 + 120; // Vertical spacing for timeline
        
        // Move current entry to timeline position
        tl.to(currentEntry, {
          y: timelineY,
          x: timelineX,
          scale: 0.4,
          opacity: 0.8,
          duration: 0.6,
          ease: "power2.out",
          zIndex: currentViewedLength + 1
        })
        // Bring in next entry from the right
        .set(targetEntry, {
          x: 100,
          y: 0,
          scale: 1,
          opacity: 0,
          zIndex: 25
        })
        .to(targetEntry, {
          x: 0,
          opacity: 1,
          duration: 0.5,
          ease: "power2.out"
        }, "-=0.3");
      } else {
        // Moving backward - remove from timeline
        // First, hide entries that come after the target
        viewedEntries.forEach((viewedIndex) => {
          if (viewedIndex > entryIndex) {
            const entryEl = entryRefs.current[viewedIndex];
            if (entryEl) {
              tl.to(entryEl, {
                opacity: 0,
                scale: 0.3,
                duration: 0.3,
                ease: "power2.in"
              }, 0);
            }
          }
        });
        
        // Slide current entry out
        tl.to(currentEntry, {
          x: 100,
          opacity: 0,
          duration: 0.3,
          ease: "power2.in"
        })
        // Bring back target entry
        .set(targetEntry, {
          x: -100,
          y: 0,
          scale: 1,
          opacity: 0,
          zIndex: 20
        })
        .to(targetEntry, {
          x: 0,
          opacity: 1,
          duration: 0.4,
          ease: "power2.out"
        });
      }
    }
  };

  const nextEntry = () => {
    navigateToEntry(currentPage + 1);
  };

  const prevEntry = () => {
    navigateToEntry(currentPage - 1);
  };

  useEffect(() => {
    // Initialize all entries except the current one as hidden
    entryRefs.current.forEach((entry, index) => {
      if (entry) {
        if (index === 0) {
          gsap.set(entry, { x: 0, y: 0, scale: 1, opacity: 1, zIndex: 20 });
        } else {
          gsap.set(entry, { x: 100, y: 0, scale: 1, opacity: 0, zIndex: 0 });
        }
      }
    });
  }, []);

  return (
    <div className="py-16 bg-brave-light-gray">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center font-montserrat text-brave-gray">
            Our BRAVE Journey
          </h2>
          
          {/* Timeline Container */}
          <div className="relative">
            {/* Photo Album Background */}
            <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-lg shadow-2xl p-12 border-4 border-amber-200 relative w-full min-h-[800px]">
              {/* Album binding rings */}
              <div className="absolute left-8 top-1/2 transform -translate-y-1/2 flex flex-col space-y-12">
                <div className="w-5 h-5 rounded-full border-4 border-amber-400"></div>
                <div className="w-5 h-5 rounded-full border-4 border-amber-400"></div>
                <div className="w-5 h-5 rounded-full border-4 border-amber-400"></div>
                <div className="w-5 h-5 rounded-full border-4 border-amber-400"></div>
              </div>

              {/* Timeline Entries Container */}
              <div 
                ref={containerRef}
                className="relative overflow-visible"
                style={{ minHeight: `${Math.max(700, Math.ceil(viewedEntries.length / entriesPerRow) * 280 + 600)}px` }}
              >
                {timelineEntries.map((entry, index) => (
                  <div
                    key={entry.year}
                    ref={el => entryRefs.current[index] = el}
                    className={`absolute top-0 left-0 w-full flex flex-col items-center ${index === currentPage ? 'z-20' : 'z-0'}`}
                    style={{ transformOrigin: 'center top' }}
                  >
                    {/* Photo with vintage styling - more compact */}
                    <div className="relative mb-3">
                      {/* Vintage photo corners */}
                      <div className="retro-photo-corners -top-2 -left-2"></div>
                      <div className="retro-photo-corners -top-2 -right-2"></div>
                      <div className="retro-photo-corners -bottom-2 -left-2"></div>
                      <div className="retro-photo-corners -bottom-2 -right-2"></div>
                      
                      <div className="retro-photo-frame">
                        <img 
                          src={entry.image}
                          alt={entry.alt}
                          className="w-80 h-52 object-cover retro-photo-filter shadow-lg"
                        />
                        <div className="retro-photo-overlay"></div>
                      </div>
                      
                      {/* Year badge positioned like in your mockup */}
                      <div className="absolute -bottom-2 right-2 bg-brave-teal text-white px-3 py-1 rounded-full text-sm font-bold font-montserrat shadow-lg transform rotate-1">
                        {entry.year}
                      </div>
                    </div>
                    
                    {/* Description text directly under photo */}
                    <div className="max-w-md text-center bg-white bg-opacity-95 rounded-lg shadow-sm border border-gray-200 p-4 mt-3">
                      <p className="text-sm leading-relaxed text-gray-800 font-sans">
                        {entry.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Controls */}
            <button
              onClick={prevEntry}
              disabled={currentPage === 0 || isTransitioning}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed rounded-full p-3 shadow-lg transition-all duration-200 z-20"
            >
              <ChevronLeft className="h-6 w-6 text-brave-gray" />
            </button>

            <button
              onClick={nextEntry}
              disabled={currentPage === timelineEntries.length - 1 || isTransitioning}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed rounded-full p-3 shadow-lg transition-all duration-200 z-20"
            >
              <ChevronRight className="h-6 w-6 text-brave-gray" />
            </button>

            {/* Progress indicators */}
            <div className="flex justify-center mt-6 space-x-2">
              {timelineEntries.map((_, index) => (
                <button
                  key={index}
                  onClick={() => navigateToEntry(index)}
                  disabled={isTransitioning}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    index === currentPage 
                      ? 'bg-brave-teal shadow-md' 
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>

            {/* Timeline counter */}
            <div className="text-center mt-4">
              <span className="text-sm text-gray-600 font-medium">
                {currentPage + 1} of {timelineEntries.length}
              </span>
            </div>

            {/* Mini timeline overview */}
            <div className="mt-8 bg-white bg-opacity-60 rounded-lg p-4">
              <h4 className="text-center text-sm font-semibold text-brave-gray mb-3">Timeline Overview</h4>
              <div className="grid grid-cols-4 gap-2 text-xs text-center">
                {timelineEntries.map((entry, index) => (
                  <button
                    key={entry.year}
                    onClick={() => navigateToEntry(index)}
                    disabled={isTransitioning}
                    className={`p-2 rounded border transition-all duration-200 ${
                      index === currentPage
                        ? 'bg-brave-teal text-white border-brave-teal'
                        : viewedEntries.includes(index)
                        ? 'bg-gray-200 text-gray-700 border-gray-300 hover:bg-gray-300'
                        : 'bg-gray-100 text-gray-500 border-gray-200 hover:bg-gray-200'
                    }`}
                  >
                    {entry.year}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhotoAlbumTimeline;