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
  const [isFlipping, setIsFlipping] = useState(false);
  const [viewedPages, setViewedPages] = useState<number[]>([0]); // Track which pages have been viewed
  const albumRef = useRef<HTMLDivElement>(null);
  const pageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const timelineRef = useRef<HTMLDivElement>(null);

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

  const flipToPage = (pageIndex: number) => {
    if (isFlipping || pageIndex === currentPage) return;
    
    setIsFlipping(true);
    const currentPageEl = pageRefs.current[currentPage];
    const nextPageEl = pageRefs.current[pageIndex];

    if (currentPageEl && nextPageEl) {
      const tl = gsap.timeline({
        onComplete: () => {
          setCurrentPage(pageIndex);
          setIsFlipping(false);
          
          // Add to viewed pages if moving forward to a new page
          if (pageIndex > currentPage && !viewedPages.includes(pageIndex)) {
            setViewedPages(prev => [...prev, pageIndex]);
          }
        }
      });

      // Determine flip direction
      const isForward = pageIndex > currentPage;
      
      if (isForward) {
        // When moving forward, create timeline effect
        // Move current photo down to timeline position
        const timelinePosition = viewedPages.length * 220; // Increased spacing between timeline entries
        
        tl.to(currentPageEl, {
          y: timelinePosition + 150,
          scale: 0.65,
          opacity: 0.85,
          duration: 0.5,
          ease: "power2.out",
          zIndex: viewedPages.length
        })
        // Bring in next page from top
        .set(nextPageEl, {
          y: -100,
          scale: 1,
          opacity: 0,
          zIndex: 10
        })
        .to(nextPageEl, {
          y: 0,
          opacity: 1,
          duration: 0.4,
          ease: "power2.out"
        }, "-=0.2");
      } else {
        // When moving backward, reverse the timeline effect
        // Hide previous timeline photos
        viewedPages.forEach((viewedIndex, i) => {
          if (viewedIndex > pageIndex) {
            const pageEl = pageRefs.current[viewedIndex];
            if (pageEl) {
              tl.to(pageEl, {
                y: 0,
                scale: 1,
                opacity: 0,
                duration: 0.3,
                ease: "power2.in"
              }, 0);
            }
          }
        });
        
        // Flip to previous page
        tl.to(currentPageEl, {
          rotationY: 90,
          duration: 0.3,
          ease: "power2.in",
          transformOrigin: "left center"
        })
        .set(nextPageEl, {
          rotationY: -90,
          zIndex: 10,
          y: 0,
          scale: 1,
          opacity: 1
        })
        .to(nextPageEl, {
          rotationY: 0,
          duration: 0.3,
          ease: "power2.out",
          transformOrigin: "right center"
        })
        .set(currentPageEl, {
          zIndex: 1,
          rotationY: 0
        });
        
        // Update viewed pages when going backward
        setViewedPages(prev => prev.filter(p => p <= pageIndex));
      }
    }
  };

  const nextPage = () => {
    if (currentPage < timelineEntries.length - 1) {
      flipToPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      flipToPage(currentPage - 1);
    }
  };

  useEffect(() => {
    // Initialize all pages except the first one
    pageRefs.current.forEach((page, index) => {
      if (page && index !== 0) {
        gsap.set(page, { rotationY: 90, zIndex: 1, y: 0, scale: 1, opacity: 1 });
      } else if (page && index === 0) {
        gsap.set(page, { rotationY: 0, zIndex: 10, y: 0, scale: 1, opacity: 1 });
      }
    });
  }, []);

  return (
    <div className="py-16 bg-brave-light-gray overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto" style={{ minHeight: `${Math.max(800, viewedPages.length * 220 + 700)}px` }}>
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center font-montserrat text-brave-gray">
            Our BRAVE Journey
          </h2>
          
          {/* Photo Album Container with Timeline */}
          <div className="relative flex justify-center overflow-visible">
            <div 
              ref={albumRef}
              className="relative w-full max-w-4xl perspective-1000"
              style={{ 
                perspective: '1000px',
                minHeight: `${Math.max(600, viewedPages.length * 220 + 500)}px`
              }}
            >
              {/* Album Cover/Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-amber-100 to-amber-200 rounded-lg shadow-2xl transform rotate-1">
                <div className="absolute inset-4 bg-gradient-to-br from-amber-50 to-white rounded border-2 border-amber-300">
                  {/* Album binding effect */}
                  <div className="absolute left-8 top-0 bottom-0 w-1 bg-amber-400 shadow-inner"></div>
                  <div className="absolute left-12 top-0 bottom-0 w-1 bg-amber-300 shadow-inner"></div>
                </div>
              </div>

              {/* Timeline Track - Visual indicator of progression */}
              <div className="absolute right-4 top-8 w-1 bg-gradient-to-b from-brave-teal to-gray-300 rounded-full opacity-40" 
                   style={{ height: `${Math.max(600, viewedPages.length * 220 + 200)}px` }}>
                {viewedPages.map((pageIndex, i) => (
                  <div 
                    key={pageIndex}
                    className="absolute w-3 h-3 bg-brave-teal rounded-full transform -translate-x-1 border-2 border-white shadow-sm"
                    style={{ top: `${i * 220 + 80}px` }}
                  />
                ))}
              </div>

              {/* Photo Album Pages */}
              {timelineEntries.map((entry, index) => (
                <div
                  key={entry.year}
                  ref={el => pageRefs.current[index] = el}
                  className="absolute inset-8 bg-cream rounded shadow-lg border border-gray-200 overflow-hidden"
                  style={{
                    transformStyle: 'preserve-3d',
                    backfaceVisibility: 'hidden'
                  }}
                >
                  {/* Page content */}
                  <div className="h-full p-6 flex flex-col">
                    {/* Vintage photo with album styling */}
                    <div className="flex-1 flex items-center justify-center mb-4">
                      <div className="relative max-w-sm w-full">
                        {/* Photo corners */}
                        <div className="retro-photo-corners -top-1 -left-1"></div>
                        <div className="retro-photo-corners -top-1 -right-1"></div>
                        <div className="retro-photo-corners -bottom-1 -left-1"></div>
                        <div className="retro-photo-corners -bottom-1 -right-1"></div>
                        
                        <div className="retro-photo-frame">
                          <img 
                            src={entry.image}
                            alt={entry.alt}
                            className="w-full h-48 object-cover retro-photo-filter"
                          />
                          <div className="retro-photo-overlay"></div>
                        </div>
                        
                        {/* Year badge positioned like a photo caption */}
                        <div className="absolute -bottom-3 right-2 bg-brave-teal text-white px-3 py-1 rounded-full text-lg font-bold font-montserrat shadow-lg transform rotate-2">
                          {entry.year}
                        </div>
                      </div>
                    </div>
                    
                    {/* Story text styled like handwritten album notes */}
                    <div className="bg-white bg-opacity-95 p-4 rounded-lg shadow-lg border border-gray-300 backdrop-blur-sm relative z-10 mb-8">
                      <p className="text-sm leading-relaxed text-gray-800 font-sans font-medium">
                        {entry.description}
                      </p>
                    </div>
                    
                    {/* Subtle separator line for timeline entries */}
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent opacity-50"></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Controls */}
            <button
              onClick={prevPage}
              disabled={currentPage === 0 || isFlipping}
              className="absolute left-4 top-80 transform -translate-y-1/2 bg-white bg-opacity-90 hover:bg-opacity-100 disabled:opacity-50 disabled:cursor-not-allowed rounded-full p-3 shadow-lg transition-all duration-200 z-20"
            >
              <ChevronLeft className="h-6 w-6 text-brave-gray" />
            </button>

            <button
              onClick={nextPage}
              disabled={currentPage === timelineEntries.length - 1 || isFlipping}
              className="absolute right-12 top-80 transform -translate-y-1/2 bg-white bg-opacity-90 hover:bg-opacity-100 disabled:opacity-50 disabled:cursor-not-allowed rounded-full p-3 shadow-lg transition-all duration-200 z-20"
            >
              <ChevronRight className="h-6 w-6 text-brave-gray" />
            </button>
          </div>

          {/* Page Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {timelineEntries.map((_, index) => (
              <button
                key={index}
                onClick={() => flipToPage(index)}
                disabled={isFlipping}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentPage 
                    ? 'bg-brave-teal scale-125' 
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>

          {/* Album navigation info */}
          <div className="text-center mt-6">
            <p className="text-sm text-gray-600">
              Page {currentPage + 1} of {timelineEntries.length} • Click the dots or use arrows to flip through our journey
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhotoAlbumTimeline;