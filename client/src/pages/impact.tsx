import { Helmet } from 'react-helmet';
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

import impactBgImage from "@assets/impact-hero-bg.jpg";
import amahnPhoto from "@assets/Amahn Heuvel Alumni jpg_1754034990616.jpg";
import sunePhoto from "@assets/sune-gordon-intern.jpg";
import dominiquePhoto from "@assets/dominique-fortune-new.jpg";
import leeAnnePhoto from "@assets/lee-anne-jenkins.jpg";

// BRAVE success story photos
import successStory from "@assets/portrait-featured.jpg";
import mentorshipMoment from "@assets/mentorship-session.jpg";

const Impact = () => {
  const [selectedStory, setSelectedStory] = useState<string | null>(null);
  const [isStoryDialogOpen, setIsStoryDialogOpen] = useState(false);
  const [flippedCards, setFlippedCards] = useState<Set<string>>(new Set());
  const [flippedImpactCards, setFlippedImpactCards] = useState<Set<string>>(new Set());

  const benefits = {
    resilience: {
      title: "Resilience",
      icon: "🛡️",
      description: "Building inner strength to overcome challenges and bounce back from setbacks with confidence",
      details: [
        "Developing emotional regulation skills to manage stress and difficult situations",
        "Learning coping strategies for personal and community challenges",
        "Building mental toughness through supportive group activities and mentorship",
        "Practicing problem-solving skills in safe, encouraging environments",
        "Creating positive mindsets that view challenges as opportunities for growth",
        "Establishing support networks that provide strength during difficult times"
      ]
    },
    confidence: {
      title: "Self-Confidence",
      icon: "⭐",
      description: "Developing belief in personal abilities and worth through supportive community engagement",
      details: [
        "Participating in leadership opportunities that build self-assurance",
        "Receiving positive reinforcement and recognition for achievements",
        "Learning to express opinions and ideas in safe, supportive spaces",
        "Developing public speaking and presentation skills through group activities",
        "Building self-worth through meaningful contributions to community projects",
        "Gaining confidence through skill-building workshops and educational programs"
      ]
    },
    safety: {
      title: "Safety",
      icon: "🏠",
      description: "Creating secure spaces where girls can express themselves freely and build meaningful relationships",
      details: [
        "Providing physically safe spaces away from community violence and danger",
        "Creating emotionally safe environments free from judgment and criticism",
        "Establishing trusted relationships with mentors and peer support networks",
        "Offering mental health support and counseling when needed",
        "Building protective community connections that extend beyond BRAVE programs",
        "Teaching personal safety skills and awareness for navigating challenging environments"
      ]
    },
    leadership: {
      title: "Leadership",
      icon: "👑",
      description: "Developing skills to guide others and create positive change in communities and beyond",
      details: [
        "Training in project management and organizational skills",
        "Opportunities to mentor younger participants and lead group activities",
        "Developing communication skills for effective team collaboration",
        "Learning advocacy skills to speak up for important issues and causes",
        "Building decision-making abilities through real responsibility and trust",
        "Creating platforms for girls to lead initiatives that matter to their communities"
      ]
    }
  };

  const stories = {
    amahn: {
      name: "Amahn Heuvel",
      title: "BRAVE Alumni",
      photo: amahnPhoto,
      excerpt: "From a quiet 12-year-old to a confident young woman studying at an international university in Japan.",
      fullStory: [
        "Hello my name is Amahn Heuvel, I am 22 years old and I am a BRAVE alum.",
        "At the age of 12, I discovered BRAVE and felt an immediate pull to join. In the beginning, I was quiet and observant, rarely raising my hand to volunteer. I found myself captivated by the other girls, their energy, and their passion. BRAVE was all about stepping up to do amazing things, and while I was hesitant at first, I admired their courage and wanted to learn from them. Over time, as I became more comfortable, I found myself stepping into opportunities that once felt intimidating.",
        "As I embraced these opportunities, I noticed a significant change within myself. My confidence grew, and I began to believe in my ability to make a difference. BRAVE taught me to dream beyond my circumstances. Growing up in Manenberg, I was surrounded by challenges that could easily have defined my future, but BRAVE gave me the audacity to imagine something bigger. I began to see a future filled with education, personal growth, and the chance to help my family out of financial hardship.",
        "One of the most transformative moments for me was the BRAVE road trip. It was more than just an adventure—it was a profound experience that opened my eyes to the world beyond the familiar streets of my neighborhood. For the first time, I saw the beauty of my city, met incredible people, and found a new sense of belonging. BRAVE gave me a family, a sisterhood where I felt safe, understood, and supported. The girls I met had diverse backgrounds and ideas, yet we all shared a common bond and purpose.",
        "That road trip sparked a deep desire to explore the world, starting with my own country. I decided to apply to the African Leadership Academy (ALA), a step that felt both thrilling and terrifying. When I was accepted, I was overjoyed and couldn't wait to share the news with my BRAVE sisters. Their support was overwhelming, and it reminded me of the strong, unwavering bond we had formed. This sisterhood became my anchor, especially during times when my own family couldn't provide the emotional support I needed.",
        "My time at ALA expanded my worldview and ignited a passion for leadership and purpose-driven work. After graduating, I returned to BRAVE to give back and stay connected while preparing for the next chapter of my life. I applied to universities and was accepted to Ritsumeikan APU, an international university in Japan, with a full tuition reduction scholarship. Once again, BRAVE was there for me, helping with the preparations and even organizing a farewell party as I embarked on this new adventure.",
        "BRAVE has been more than just an organization to me—it has been a lifeline, a source of inspiration, and a foundation for my personal growth. The confidence, leadership skills, and sense of purpose I've gained have shaped me into the young woman I am today. I am forever grateful for the opportunities, friendships, and unwavering support I've received throughout my journey with BRAVE. I carry these lessons with me wherever I go, and I know they will continue to guide me as I pursue my dreams and work to make a positive impact in the world.",
        "With all my heart, thank you BRAVE, for empowering me to be brave in every sense of the word. — Amahn Heuvel"
      ]
    },
    sune: {
      name: "Sunè Gordon",
      title: "BRAVE Intern",
      photo: sunePhoto,
      excerpt: "A journey of personal growth and discovery through BRAVE's supportive community.",
      fullStory: [
        "Hello my name is Sunè Gordon, a 19 year old young woman from Manenberg. I am currently an Intern at Brave Rock Girl.",
        "I was in the sixth grade when I had heard about Brave for the first time from my teacher, Mr Hendricks. That time it was only known to us as 'Rock Girl' and not Brave Rock Girl yet. He & others spoke of how Brave was such a good program for young girls. I remember always seeing one of the famous Rock Girl benches at school & thought how cool it would be to be able to be one of the girls that made one.",
        "The moment two young women walked into my classroom, I knew my life was going to change, I didn't know in what way it would change but I trusted those two young ladies as they spoke about how they were from BRAVE and what their role was in the organisation. I was very excited that they finally came and that I could meet the ladies my teacher always bragged about.",
        "My grade 7 year was full of wonders and adventures being part of BRAVE. I learned so much about myself in that single year being in BRAVE. Along the way I got to be part of the creation of a new BRAVE Rock Girl bench, which has been the first thing i have wanted to do when i heard of the Rock Girl's. In the beginning I was a girl with really low confidence, I was my own bully, I was the one who told myself I wasn't good enough this or that, the one who made myself feel small. What BRAVE did was they helped me see that I was actually worth something.",
        "The two young women - Lee-Anne and Kelly - who Mentored us together, were truly BRAVE women, they were such young ladies who took that responsibility of building us girls to the future Leaders of our generation.",
        "Over the years, going from primary school to high school BRAVE has always been there, they've been there in so many ways. When I needed support in any way, BRAVE was there and my fellow sisters were there too. Our mentors who became our Senior leaders over the first few years have grown together with us, they have grown close to my heart because of the time we've spent together and the love we had for each other.",
        "BRAVE has given me many opportunities to build my character and to have my own identity and I'm so glad I took every single one of those opportunities and used them. I can say that the ride wasn't the smoothest but the destination was worth it. Today I stand head up high as a young woman and not that little girl with close to nothing confidence anymore, but a young woman who is BRAVE."
      ]
    },
    dominique: {
      name: "Dominique Fortune",
      title: "Junior Girl",
      photo: dominiquePhoto,
      excerpt: "Finding confidence and leadership skills through BRAVE's empowering programs.",
      fullStory: [
        "Hello my name is Dominique Fortune I am 17 years old currently completing my final year of high school at Manenberg High in Cape Town, South Africa. I am one of the top achievers at school.",
        "My experience of BRAVE has been one that has changed my entire life and it shaped me into the strong and independent young woman I am today. I started BRAVE at the age of 13 and at this time I had just become a teenager and that was a whole new territory for me. I was usually a very quiet person and I didn't have much confidence to express my opinions but little did I know that was all about to change.",
        "From my first session at BRAVE I was always put into a position where I had to voice my opinion and at first I was very reluctant but as time went on I became more comfortable and confident.",
        "I live in Manenberg, one of the most dangerous areas in Cape Town surrounded by gang violence, poverty and drugs. Here in Manenberg, being in the house isn't always safe. BRAVE offers a safe space for girls to come together and vent (Speak about challenges and issues). BRAVE has created a sisterhood amongst girls in my area and although we didn't think we needed it, it was exactly what the doctor ordered.",
        "BRAVE is always there to offer unwavering support and dedication to making sure that every girl succeeds despite her circumstances.",
        "I would like to study law at a university close to home. The reason why I chose this career was because a lot of bad things happen in my community and most of the time the perpetrators aren't held accountable and I want to change that. I also want to inspire young men and women that the world is so much bigger than Manenberg and that all dreams can become a reality. I aspire one day to be successful so that I am able to support organizations like BRAVE who empowers impoverished communities."
      ]
    },
    leeanne: {
      name: "Lee-Anne Jenkins",
      title: "BRAVE Leader",
      photo: leeAnnePhoto,
      excerpt: "A leader's journey of healing, growth, and empowering the next generation of BRAVE girls.",
      fullStory: [
        "My name is Lee-Anne Jenkins, I'm a woman who believes that 'your circumstances do not define your journey.' I'm a 24-year-old mentor, facilitator, and a Programmes and Community Engagement Officer at Brave Rock Girl. I lived in a community where hope is my anchor. This is why I sought a way out—Brave Rock Girl became my escape from reality, and everything changed for me.",
        "Everything changed for me at the age of 10 when I joined BRAVE. The impact it had on my life was profound. Growing up in Manenberg, where poverty shapes not only our living conditions but also our mindset and values, it often feels like dreams, like owning a home or driving a car, are impossible or belong to another lifetime.",
        "Then came a lady by the name of India Baird, a remarkable woman with a radiant smile that lit up a classroom filled with over 60 children. Our teacher introduced her as someone special who was there to talk to us about an opportunity. India spoke about BRAVE with such passion and conviction that I knew immediately I wanted to be part of whatever she was offering.",
        "From the moment I joined BRAVE, I felt like I belonged somewhere. The organization became my safe haven, a place where I could be myself without judgment. BRAVE taught me that my circumstances didn't define my future, and that with hard work, dedication, and the right support system, I could achieve anything I set my mind to.",
        "One of the most significant impacts BRAVE had on my life was teaching me the importance of education. The organization provided me with academic support, mentorship, and countless opportunities to grow both personally and academically. I learned to dream big and to believe that those dreams were achievable.",
        "Today, as a leader at BRAVE, I have the incredible privilege of giving back to the organization that gave me so much. I work with young girls who remind me of myself at their age - girls who are facing challenges but have incredible potential. My role allows me to be the kind of mentor I needed when I was younger.",
        "BRAVE didn't just change my life; it gave me a purpose. Every day, I'm reminded of the power of believing in someone and providing them with the tools and support they need to succeed. The young women I work with inspire me daily with their resilience, determination, and dreams for the future."
      ]
    }
  };

  const openStory = (storyKey: string) => {
    setSelectedStory(storyKey);
    setIsStoryDialogOpen(true);
  };

  const toggleCard = (cardKey: string) => {
    setFlippedCards(prev => {
      const newSet = new Set(prev);
      if (newSet.has(cardKey)) {
        newSet.delete(cardKey);
      } else {
        newSet.add(cardKey);
      }
      return newSet;
    });
  };

  const toggleImpactCard = (cardKey: string) => {
    setFlippedImpactCards(prev => {
      const newSet = new Set(prev);
      if (newSet.has(cardKey)) {
        newSet.delete(cardKey);
      } else {
        newSet.add(cardKey);
      }
      return newSet;
    });
  };

  return (
    <>
      <Helmet>
        <title>BRAVE Impact | Making a Difference for Girls in Manenberg</title>
        <meta 
          name="description" 
          content="Discover the impact BRAVE Foundation is having on the lives of girls in Manenberg through education and mentorship."
        />
        <meta property="og:title" content="BRAVE Impact | Making a Difference for Girls in Manenberg" />
        <meta property="og:description" content="Discover the impact BRAVE Foundation is having on the lives of girls in Manenberg through education and mentorship." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://brave-foundation.org/impact" />
      </Helmet>
      
      {/* Hero Section */}
      <div className="relative bg-brave-light-gray">
        <div 
          className="h-[40vh] bg-cover" 
          style={{ 
            backgroundImage: `url('${impactBgImage}')`,
            backgroundPosition: 'center 30%'
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="container mx-auto px-4 text-center">
              <h1 className="text-4xl md:text-6xl font-bold text-white font-montserrat mb-6">Our Impact</h1>
              <p className="text-xl md:text-2xl text-white max-w-3xl mx-auto">
                Real stories from the girls whose lives have been transformed through BRAVE
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Impact Stories Section */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 font-montserrat text-brave-gray">
              Stories of Transformation
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {Object.entries(stories).map(([key, story]) => (
                <div key={key} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-rotate-1">
                  {/* Retro photo album style container */}
                  <div className="retro-photo-album">
                    <div className="relative">
                      {/* Photo corners - vintage album style */}
                      <div className="retro-photo-corners -top-1 -left-1"></div>
                      <div className="retro-photo-corners -top-1 -right-1"></div>
                      <div className="retro-photo-corners -bottom-1 -left-1"></div>
                      <div className="retro-photo-corners -bottom-1 -right-1"></div>
                      
                      {/* Main photo with retro border */}
                      <div className="aspect-square bg-gray-200 retro-photo-frame">
                        <img 
                          src={story.photo} 
                          alt={`${story.name}, ${story.title}`}
                          className="w-full h-full object-cover object-top retro-photo-filter"
                        />
                        {/* Vintage overlay effect */}
                        <div className="retro-photo-overlay"></div>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 font-montserrat text-brave-gray">
                      {story.name}
                    </h3>
                    <p className="text-sm text-brave-teal font-medium mb-3">
                      {story.title}
                    </p>
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                      {story.excerpt}
                    </p>
                    <Button 
                      onClick={() => openStory(key)}
                      className="w-full bg-brave-teal hover:bg-brave-teal-dark text-white"
                    >
                      Learn More
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Story Dialog */}
      <Dialog open={isStoryDialogOpen} onOpenChange={setIsStoryDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          {selectedStory && stories[selectedStory as keyof typeof stories] && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold mb-4">
                  {stories[selectedStory as keyof typeof stories].name}
                </DialogTitle>
                <p className="text-brave-teal font-medium mb-6">
                  {stories[selectedStory as keyof typeof stories].title}
                </p>
              </DialogHeader>
              <div className="w-full max-w-md mx-auto bg-gray-200 rounded-lg overflow-hidden mb-6">
                <img 
                  src={stories[selectedStory as keyof typeof stories].photo} 
                  alt={`${stories[selectedStory as keyof typeof stories].name}, ${stories[selectedStory as keyof typeof stories].title}`}
                  className="w-full h-auto object-cover object-top"
                />
              </div>
              <DialogDescription className="text-base text-gray-700 leading-relaxed space-y-4">
                {stories[selectedStory as keyof typeof stories].fullStory.map((paragraph: string, index: number) => (
                  <p key={index} className={index === stories[selectedStory as keyof typeof stories].fullStory.length - 1 ? "text-brave-teal font-semibold" : ""}>
                    {paragraph}
                  </p>
                ))}
              </DialogDescription>
            </>
          )}
        </DialogContent>
      </Dialog>



      {/* Benefits of BRAVE Section */}
      <div className="py-16 bg-brave-light-gray">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 font-montserrat text-brave-gray">
              Benefits of BRAVE
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold mb-4 font-montserrat text-brave-teal-light tracking-wide">
              HOW DOES LIFE CHANGE WHEN YOU BECOME BRAVE?
            </h3>
            <div className="w-24 h-1 bg-brave-teal mx-auto mb-12"></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {Object.entries(benefits).map(([key, benefit], index) => {
                const isFlipped = flippedCards.has(key);
                const colors: Record<string, string> = {
                  resilience: 'from-emerald-500 to-emerald-700',
                  confidence: 'from-yellow-400 to-amber-600',
                  safety: 'from-blue-500 to-blue-700',
                  leadership: 'from-red-500 to-red-700'
                };
                const rotations = ['-1deg', '1deg', '-0.5deg', '0.8deg'];
                
                return (
                  <div key={key} className="flip-card-container h-auto min-h-[500px] cursor-pointer" onClick={() => toggleCard(key)}>
                    <div 
                      className="flip-card-inner"
                      style={{ 
                        transform: isFlipped 
                          ? `rotate(${rotations[index]}) rotateY(180deg)` 
                          : `rotate(${rotations[index]})`,
                        transition: 'transform 0.7s',
                      }}
                    >
                      
                      {/* Front side - Icon, Title, and Brief Description */}
                      <div 
                        className={`absolute inset-0 w-full h-full backface-hidden bg-gradient-to-br ${colors[key]} text-white rounded-2xl shadow-lg flex flex-col`}
                        style={{ transform: 'rotateY(0deg)' }}
                      >
                        <div className="absolute inset-0 bg-black bg-opacity-10 rounded-2xl"></div>
                        <div className="relative z-10 flex flex-col h-full">
                          {/* Header section */}
                          <div className="text-center pt-6 px-6 pb-3">
                            <div className="text-5xl mb-3 animate-bounce">
                              {benefit.icon}
                            </div>
                            <div className="text-xl font-bold font-montserrat" style={{ textShadow: '2px 2px 0px rgba(0,0,0,0.3)' }}>
                              {benefit.title.toUpperCase()}
                            </div>
                          </div>
                          
                          {/* Content section */}
                          <div className="flex-1 flex flex-col justify-center px-6 pb-6">
                            <div className="text-sm opacity-90 font-medium text-center mb-4">
                              {benefit.description}
                            </div>
                            <div className="text-xs opacity-80 text-center">
                              Click to learn more
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Back side - Title/Icon above detailed text */}
                      <div 
                        className={`absolute inset-0 w-full h-full backface-hidden bg-gradient-to-br ${colors[key]} text-white rounded-2xl shadow-lg flex flex-col`}
                        style={{ transform: 'rotateY(180deg)' }}
                      >
                        <div className="absolute inset-0 bg-black bg-opacity-10 rounded-2xl"></div>
                        <div className="relative z-10 h-full flex flex-col">
                          {/* Header section - smaller version */}
                          <div className="text-center pt-4 px-4 pb-2 flex-shrink-0">
                            <div className="text-3xl mb-2">
                              {benefit.icon}
                            </div>
                            <div className="text-lg font-bold font-montserrat" style={{ textShadow: '1px 1px 0px rgba(0,0,0,0.3)' }}>
                              {benefit.title.toUpperCase()}
                            </div>
                          </div>
                          
                          {/* Content section - detailed text below header */}
                          <div className="flex-1 px-4 pb-4">
                            <div className="space-y-2">
                              {benefit.details.map((detail, idx) => (
                                <p key={idx} className="text-xs leading-relaxed">
                                  • {detail}
                                </p>
                              ))}
                            </div>
                            
                            <div className="mt-4 pt-3 border-t border-white border-opacity-30">
                              <p className="text-center text-xs opacity-90 font-medium">
                                Click to flip back
                              </p>
                            </div>
                          </div>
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

      {/* Program Evaluation Section */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-3xl font-bold mb-8 font-montserrat text-brave-gray">
              Measuring Our Impact
            </h3>
            <div className="text-lg leading-relaxed space-y-6 text-gray-700 mb-16">
              <p className="max-w-3xl mx-auto">
                We are dedicated to regular evaluations of our programs. This includes evaluating the impact we have on individual girls' lives, including their confidence, academic performance, self-esteem and relationships with others.
              </p>
              <p className="max-w-3xl mx-auto">
                We provide opportunities for girls to become educated, healthy, safe and empowered. Through comprehensive assessment and ongoing evaluation, we ensure our programs deliver meaningful, lasting change in the lives of the young women we serve.
              </p>
            </div>
            
            {/* Impact Areas - Flip Cards */}
            <div className="mb-16">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {[
                  {
                    key: 'confidence',
                    icon: '📈',
                    title: 'CONFIDENCE',
                    description: 'Building self-assurance and leadership skills',
                    color: 'from-brave-teal to-teal-600',
                    rotation: '-1deg',
                    details: [
                      'Increased participation in class discussions and group activities',
                      'Greater willingness to take on leadership roles',
                      'Improved public speaking and presentation abilities',
                      'Enhanced belief in personal capabilities and worth',
                      'Stronger sense of identity and self-awareness'
                    ]
                  },
                  {
                    key: 'academic',
                    icon: '🎓',
                    title: 'ACADEMIC PERFORMANCE',
                    description: 'Improving educational outcomes and achievement',
                    color: 'from-orange-400 to-orange-600',
                    rotation: '1deg',
                    details: [
                      'Higher grades and improved test scores',
                      'Better study habits and time management skills',
                      'Increased school attendance and engagement',
                      'Enhanced critical thinking and problem-solving abilities',
                      'Greater motivation to pursue higher education'
                    ]
                  },
                  {
                    key: 'selfesteem',
                    icon: '💪',
                    title: 'SELF-ESTEEM',
                    description: 'Fostering positive self-image and worth',
                    color: 'from-pink-400 to-pink-600',
                    rotation: '-0.5deg',
                    details: [
                      'More positive self-talk and internal dialogue',
                      'Reduced self-doubt and negative self-perception',
                      'Increased pride in personal achievements',
                      'Better body image and self-acceptance',
                      'Stronger resilience against peer pressure'
                    ]
                  },
                  {
                    key: 'relationships',
                    icon: '🤝',
                    title: 'RELATIONSHIPS',
                    description: 'Building healthy connections with others',
                    color: 'from-purple-500 to-purple-700',
                    rotation: '0.8deg',
                    details: [
                      'Improved communication skills with family and friends',
                      'Stronger peer support networks and friendships',
                      'Better conflict resolution abilities',
                      'Enhanced empathy and emotional intelligence',
                      'Healthier boundaries in relationships'
                    ]
                  }
                ].map((impact) => {
                  const isFlipped = flippedImpactCards.has(impact.key);
                  
                  return (
                    <div key={impact.key} className="flip-card-container h-auto min-h-[500px] cursor-pointer" onClick={() => toggleImpactCard(impact.key)}>
                      <div 
                        className="flip-card-inner"
                        style={{ 
                          transform: isFlipped 
                            ? `rotate(${impact.rotation}) rotateY(180deg)` 
                            : `rotate(${impact.rotation})`,
                          transition: 'transform 0.7s',
                        }}
                      >
                        {/* Front side */}
                        <div 
                          className={`absolute inset-0 w-full h-full backface-hidden bg-gradient-to-br ${impact.color} text-white rounded-2xl shadow-lg flex flex-col justify-center items-center p-8`}
                          style={{ transform: 'rotateY(0deg)' }}
                        >
                          <div className="absolute inset-0 bg-black bg-opacity-10 rounded-2xl"></div>
                          <div className="relative z-10 text-center">
                            <div className="text-6xl mb-4 animate-bounce">
                              {impact.icon}
                            </div>
                            <div className="text-xl font-bold mb-2 font-montserrat" style={{ textShadow: '2px 2px 0px rgba(0,0,0,0.3)' }}>
                              {impact.title}
                            </div>
                            <div className="text-sm mt-3 opacity-90 font-medium">
                              {impact.description}
                            </div>
                            <div className="text-xs mt-4 opacity-80">
                              Click to learn more
                            </div>
                          </div>
                        </div>
                        
                        {/* Back side */}
                        <div 
                          className={`absolute inset-0 w-full h-full backface-hidden bg-gradient-to-br ${impact.color} text-white rounded-2xl shadow-lg flex flex-col`}
                          style={{ transform: 'rotateY(180deg)' }}
                        >
                          <div className="absolute inset-0 bg-black bg-opacity-10 rounded-2xl"></div>
                          <div className="relative z-10 h-full flex flex-col">
                            {/* Header section */}
                            <div className="text-center pt-4 px-4 pb-2 flex-shrink-0">
                              <div className="text-3xl mb-2">
                                {impact.icon}
                              </div>
                              <div className="text-lg font-bold font-montserrat" style={{ textShadow: '1px 1px 0px rgba(0,0,0,0.3)' }}>
                                {impact.title}
                              </div>
                            </div>
                            
                            {/* Content section */}
                            <div className="flex-1 px-4 pb-4">
                              <div className="space-y-2">
                                {impact.details.map((detail, idx) => (
                                  <p key={idx} className="text-xs leading-relaxed">
                                    • {detail}
                                  </p>
                                ))}
                              </div>
                              
                              <div className="mt-4 pt-3 border-t border-white border-opacity-30">
                                <p className="text-center text-xs opacity-90 font-medium">
                                  Click to flip back
                                </p>
                              </div>
                            </div>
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
      </div>

      {/* BRAVE Network Section */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto items-center">
            
            {/* Text Content - Left Side */}
            <div className="space-y-8">
              <h3 className="text-3xl font-bold font-montserrat text-brave-gray">
                JOIN THE BRAVE NETWORK
              </h3>
              <div className="text-2xl font-bold text-brave-teal font-montserrat">
                #BeBrave
              </div>
              <div className="text-lg leading-relaxed space-y-6 text-gray-700">
                <p>
                  BRAVE connects with women who are leading the way in government, conservation, adventure, sports, health, business, law, art and design, fashion, media and education to meet with girls to share their stories and inspire girls to reach their dreams.
                </p>
                <p>
                  Our BRAVE network members use their influence to impact policies, services, and infrastructure to help girls lead, and to reduce violence against girls and women.
                </p>
              </div>

              {/* BRAVE Networks Subsection */}
              <div className="pt-8 border-t border-gray-200">
                <h4 className="text-2xl font-bold mb-4 font-montserrat text-brave-gray">
                  BRAVE NETWORKS
                </h4>
                <p className="text-lg text-gray-700">
                  BRAVE provides opportunities for girls and women to connect in person and virtually to build a sisterhood committed to creating girl leaders.
                </p>
              </div>
            </div>

            {/* Background Image - Right Side */}
            <div className="relative">
              <div 
                className="h-96 lg:h-[500px] bg-cover bg-center bg-no-repeat rounded-lg shadow-lg"
                style={{
                  backgroundImage: `url('/attached_assets/image_1756713841008.png')`,
                  backgroundPosition: 'center 30%'
                }}
              >
                <div className="absolute inset-0 bg-black bg-opacity-20 rounded-lg"></div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="py-16 bg-brave-light-gray">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-6 font-montserrat text-brave-gray">
            Be Part of the Change
          </h3>
          <p className="text-lg max-w-2xl mx-auto mb-8">
            These are just four of the many inspiring stories from BRAVE participants. 
            Join us in empowering more girls to become confident leaders in their communities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/donate" 
              className="btn-brave inline-block bg-brave-teal hover:bg-brave-teal-dark text-white font-bold py-3 px-8 rounded-full transition-all duration-300"
            >
              Support Our Work
            </a>
            <a 
              href="/programmes" 
              className="btn-brave inline-block bg-white border-2 border-brave-teal text-brave-teal hover:bg-brave-teal hover:text-white font-bold py-3 px-8 rounded-full transition-all duration-300"
            >
              Our Programmes
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Impact;