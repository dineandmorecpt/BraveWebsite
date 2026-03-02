import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Helmet } from 'react-helmet';
import { useState } from 'react';


// BRAVE storytelling photos
import storytelling from "@assets/portrait-2.jpg";
import communityVoices from "@assets/radical-meetup-3.jpg";
import traciPhoto from "@assets/Traci_Hurling_(2)_1772449403304.jpeg";
import shainaPhoto from "@assets/Shaina_Kemp_(2)_1772449881132.jpeg";
import traciPhoto2 from "@assets/Traci_Hurling_(2)_1772450289626.jpeg";
import veronicaPhoto from "@assets/Veronica_Adams_1772450461026.jpeg";
import traciPhoto3 from "@assets/Traci_Hurling_(2)_1772450670369.jpeg";
import tamiaPhoto from "@assets/Tamia_Hendricks_1772453013575.jpeg";
import freedomDayImg from "@assets/freedom-day-image_1772453585287.jpeg";
import amahnPhoto from "@assets/Amahn_Heuvel_Alumni_jpg_1772453975792.jpeg";
import chelseaPhoto from "@assets/BRAVE-Chelsea_1772456901095.png";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState<number | null>(null);
  const [visiblePosts, setVisiblePosts] = useState(6);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [isVideoDialogOpen, setIsVideoDialogOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const blogPosts = [
    {
      id: 1,
      title: "Activism, Education and Knowledge-Sharing",
      excerpt: "How does participating in the 16 Days of Activism campaign add any value in a time of hopelessness and complacency? By Traci Hurling According to the SAPS Crime",
      content: "How does participating in the 16 Days of Activism campaign add any value in a time of hopelessness and complacency? By Traci Hurling According to the SAPS Crime Statistics, in South Africa, one in four men admit to committing rape, and one in three women report being sexually assaulted. These statistics are deeply troubling and show the urgent need for advocacy and education around gender-based violence. The 16 Days of Activism campaign provides an important platform to raise awareness, educate communities, and advocate for systemic change. Through knowledge-sharing and community engagement, we can work together to create safer spaces for women and girls. Education is our most powerful tool in combating these issues and creating lasting change in our communities.",
      author: "Traci Hurling",
      date: "2023-12-05",
      category: "Uncategorized",
      image: traciPhoto,
      slug: "activism-education-knowledge-sharing",
      externalUrl: "https://brave-girl.org/?p=5724"
    },
    {
      id: 2,
      title: "What does it mean to be a Woman",
      excerpt: "Being woman is a gift that we've been blessed with. Being woman for many is motherhood, marriage and becoming a housewife. Being woman is being a",
      content: "Being woman is a gift that we've been blessed with. Being woman for many is motherhood, marriage and becoming a housewife. Being woman is being a nurturer, a caregiver, and a source of strength. But being a woman is so much more than these traditional roles. Being a woman means having the power to lead, to inspire, to create change in our communities. It means having dreams and ambitions that extend beyond societal expectations. Being a woman in today's world means fighting for equality, standing up for our rights, and supporting other women in their journeys. We are leaders, innovators, and change-makers. We are strong, resilient, and capable of achieving anything we set our minds to.",
      author: "Shaina Kemp",
      date: "2023-11-29",
      category: "Uncategorized",
      image: shainaPhoto,
      slug: "what-does-it-mean-to-be-woman",
      externalUrl: "https://brave-girl.org/?p=5721"
    },
    {
      id: 3,
      title: "Reflection on the Gang Violence",
      excerpt: "The last 5 months our community was badly affected by gang violence. This really numbed me as a community worker. I've been working for the last",
      content: "The last 5 months our community was badly affected by gang violence. This really numbed me as a community worker. I've been working for the last 10 years in this community, and I have never experienced such fear and helplessness. Children couldn't go to school, families couldn't leave their homes, and the sound of gunshots became a daily reality. As a community worker, I felt overwhelmed and powerless in the face of such violence. But we cannot give up. We must continue to work together as a community to find solutions. We need to create safe spaces for our children, provide alternatives to gang involvement, and address the root causes of this violence - poverty, unemployment, and lack of opportunities. Our young people deserve better, and we must fight for their future.",
      author: "Community Worker",
      date: "2023-11-27",
      category: "Uncategorized",
      image: veronicaPhoto,
      slug: "reflection-gang-violence",
      externalUrl: "https://brave-girl.org/?p=5718"
    },
    {
      id: 4,
      title: "Heritage and Housing: How Apartheid infrastructure and spatial planning continue to exacerbate the social challenges in Manenberg",
      excerpt: "In celebrating Heritage Month and Heritage Day, it is important to celebrate how much improvement we have made as a nation, but also what and whom",
      content: "In celebrating Heritage Month and Heritage Day, it is important to celebrate how much improvement we have made as a nation, but also what and whom we have left behind. The legacy of apartheid continues to shape our communities today, particularly in areas like Manenberg where spatial planning was designed to separate and marginalize. The housing crisis, overcrowding, and lack of basic services are direct results of these historical injustices. We cannot move forward without acknowledging and addressing these structural inequalities. Our heritage includes both the beauty of our culture and the pain of our past. True transformation requires us to confront these realities and work towards creating more equitable communities where everyone has access to decent housing, education, and opportunities.",
      author: "Traci Hurling",
      date: "2023-09-27",
      category: "News Articles",
      image: traciPhoto2,
      slug: "heritage-housing-apartheid-infrastructure",
      externalUrl: "https://brave-girl.org/?p=5709"
    },
    {
      id: 5,
      title: "National Women's Day 2023: Celebrating Women in Sports",
      excerpt: "August is Women's Month in South Africa, and it is an opportunity to spotlight all that our women are and have achieved. Besides the month having",
      content: "August is Women's Month in South Africa, and it is an opportunity to spotlight all that our women are and have achieved. Besides the month having significance, the 9th of August is a public holiday in South Africa known as National Women's Day. This day commemorates the march of 20,000 women who protested against the pass laws in 1956. Today, we celebrate women in all spheres of life, including sports. Women in sports have shown incredible determination, breaking barriers and setting new standards. From our local communities to international stages, South African women athletes continue to inspire young girls to pursue their dreams. Sports provide a platform for empowerment, building confidence, and developing leadership skills that extend far beyond the playing field.",
      author: "Traci Hurling",
      date: "2023-08-09",
      category: "News Articles",
      image: traciPhoto3,
      slug: "national-womens-day-2023-sports",
      externalUrl: "https://brave-girl.org/?p=5702"
    },
    {
      id: 6,
      title: "My soul is fighting for Freedom Day",
      excerpt: "My soul is fighting for Freedom Day I don't know why but it's fighting to be honest I'm praying to myself day by day until it's gonna arrive the day",
      content: "My soul is fighting for Freedom Day. I don't know why but it's fighting, to be honest. I'm praying to myself day by day until it's gonna arrive - the day when we truly experience the freedom our ancestors fought for. Freedom Day reminds us of the sacrifices made and the progress achieved, but it also forces us to question whether we are truly free. Freedom is not just about political liberation; it's about economic freedom, social justice, and equality. As young people, we carry the responsibility to continue the fight for true freedom - freedom from poverty, violence, and inequality. Our souls fight because we know that the journey to complete liberation is not over.",
      author: "Youth Reporter",
      date: "2023-06-01",
      category: "News Articles",
      image: tamiaPhoto,
      slug: "soul-fighting-freedom-day",
      externalUrl: "https://brave-girl.org/?p=5696"
    },
    {
      id: 7,
      title: "We celebrate Freedom Day, But are we really Free?",
      excerpt: "Freedom Day stems from the first post-apartheid election held on 27th of April 1994 where citizens from all race groups in South Africa over the age of",
      content: "Freedom Day stems from the first post-apartheid election held on 27th of April 1994 where citizens from all race groups in South Africa over the age of 18 were allowed to vote. This historic day marked the end of apartheid and the beginning of a democratic South Africa. But as we celebrate this important milestone, we must ask ourselves: are we really free? While we have political freedom, many of us still face economic bondage, social inequality, and systemic barriers. True freedom means having access to quality education, healthcare, employment opportunities, and safe communities. For young people in townships like Manenberg, freedom is still a dream deferred. We must continue to work towards a society where everyone can truly experience the freedom our constitution promises.",
      author: "Youth Reporter",
      date: "2023-04-27",
      category: "Uncategorized",
      image: freedomDayImg,
      slug: "freedom-day-really-free",
      containImage: true,
      externalUrl: "https://brave-girl.org/?p=5691"
    },
    {
      id: 8,
      title: "Because I am a Woman",
      excerpt: "Have you ever told someone, \"let me know when you get home\" or \"remember to share your uber ride\"? If you have, then you probably understand",
      content: "Have you ever told someone, 'let me know when you get home' or 'remember to share your uber ride'? If you have, then you probably understand the daily reality of being a woman in our society. These simple phrases reflect the constant awareness we must have about our safety. Because I am a woman, I must be vigilant about my surroundings, careful about where I go and when. Because I am a woman, I face discrimination in the workplace, unequal pay, and limited opportunities. But because I am a woman, I am also strong, resilient, and capable of creating change. Being a woman means carrying the burden of societal expectations while fighting for our rights and dignity. It means supporting other women and lifting each other up. We refuse to be silenced or marginalized. Our voices matter, our stories matter, and our fight for equality continues.",
      author: "Youth Reporter",
      date: "2022-12-10",
      category: "News Articles",
      image: amahnPhoto,
      slug: "because-i-am-woman",
      externalUrl: "https://brave-girl.org/?p=5678"
    },
    {
      id: 9,
      title: "Donate To Educate",
      excerpt: "Brave Rock Girl's mission is to inspire and empower future girl leaders and over the past couple of years we increased our support for the 90",
      content: "Brave Rock Girl's mission is to inspire and empower future girl leaders, and over the past couple of years we increased our support for the 90 girls in our programme. Education is the foundation of empowerment, and through your donations, we can continue to provide educational opportunities, mentorship, and life skills training to young women in our communities. Every donation, no matter the size, makes a direct impact on a girl's life. Your support helps us provide school supplies, transportation to educational events, and access to technology and resources that many of our girls wouldn't otherwise have. When you donate to educate, you're not just supporting one girl - you're investing in an entire community. Educated girls become empowered women who create positive change in their families and communities. Together, we can break the cycle of poverty and create a brighter future for all.",
      author: "BRAVE Team",
      date: "2022-12-02",
      category: "News Articles",
      image: chelseaPhoto,
      slug: "donate-to-educate",
      containImage: true,
      externalUrl: "https://brave-girl.org/?p=5674"
    },
    {
      id: 10,
      title: "BRAVE Road Trip 2023: Journey of Discovery",
      excerpt: "Our annual road trip takes girls beyond their communities to explore new opportunities, cultures, and experiences that broaden their horizons.",
      content: "The BRAVE Road Trip 2023 was an incredible journey of discovery and empowerment. Taking 20 girls from Manenberg on a week-long adventure across South Africa, we visited universities, met inspiring women leaders, and explored cultural sites that connected our girls to their heritage. From the mountains of the Drakensberg to the beaches of the Eastern Cape, each destination offered new learning opportunities and experiences that many of our girls had never had before. The road trip is more than just travel - it's about expanding minds, building confidence, and showing girls that the world is full of possibilities. Through these experiences, our girls return home with new perspectives, bigger dreams, and the courage to pursue them.",
      author: "Road Trip Team",
      date: "2023-07-15",
      category: "Travel",
      image: "/attached_assets/microadventure-1.jpg",
      slug: "brave-road-trip-2023"
    },
    {
      id: 11,
      title: "Leadership Workshop: Finding Your Voice",
      excerpt: "Our monthly leadership workshops focus on developing communication skills, confidence, and the tools girls need to become effective leaders.",
      content: "The 'Finding Your Voice' leadership workshop was one of our most powerful sessions this year. Over 30 girls participated in activities designed to build their confidence in public speaking, assertive communication, and leadership presence. Through role-playing exercises, group discussions, and personal reflection, participants learned to articulate their thoughts clearly and stand up for their beliefs. The workshop also covered topics like conflict resolution, team building, and community organizing. Many participants said this workshop helped them find the courage to speak up in school, at home, and in their communities. These skills are essential for developing the next generation of girl leaders who will create positive change in their communities.",
      author: "BRAVE Facilitators",
      date: "2023-06-20",
      category: "Workshops",
      image: "/attached_assets/radical-meetup-1.jpg",
      slug: "leadership-workshop-finding-voice"
    },
    {
      id: 12,
      title: "Digital Storytelling Workshop Series",
      excerpt: "Teaching girls to document their own stories through photography, video, and digital media to amplify their voices and experiences.",
      content: "Our Digital Storytelling Workshop Series has been transformative for participants, teaching them to use technology as a tool for advocacy and self-expression. Over six sessions, girls learned photography basics, video editing, social media strategy, and how to craft compelling narratives. Each participant created their own digital story project, focusing on issues important to them - from education access to community safety. The workshop series culminated in a showcase where girls presented their projects to families and community members. These digital storytelling skills empower our participants to become youth reporters and advocates, sharing their experiences and perspectives with wider audiences through various media platforms.",
      author: "Media Team",
      date: "2023-05-10",
      category: "Workshops", 
      image: "/attached_assets/portrait-6.jpg",
      slug: "digital-storytelling-workshops"
    }
  ];

  const categories = ["All", "News Articles", "Travel", "Uncategorized", "Workshops"];
  
  const filteredPosts = selectedCategory === "All" 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  const videoStories = [
    {
      title: "Tamzin Abrahams",
      description: "A story about assault, bravery and being a survivor.",
      videoId: "YQv-rzB2x6U",
      image: "/attached_assets/portrait-1.jpg"
    },
    {
      title: "Miché Williams", 
      description: "A story about role models, resilience and black girl magic.",
      videoId: "fQ1Njor0TYg",
      image: "/attached_assets/portrait-2.jpg"
    },
    {
      title: "Amahn Heuvel",
      description: "A story about inspiration, gratitude, and moving on.",
      videoId: "TBGObOWdacw", 
      image: "/attached_assets/Amahn Heuvel Alumni jpg_1754034990616.jpg"
    },
    {
      title: "Odwa Bomela",
      description: "A story about loneliness, reflection and personal growth.",
      videoId: "CuX5Z785iDw",
      image: "/attached_assets/portrait-3.jpg"
    },
    {
      title: "Lee-Anne Jenkins",
      description: "A story about healing, growth, and self-love.",
      videoId: "j8xpSDQ9d2M",
      image: "/attached_assets/Lee-Anne Jenkins Leader_1754315118418.JPG"
    },
    {
      title: "Audery February",
      description: "A story about gang violence in Cape Town, and a call for peace.",
      videoId: "7YqddTcUYqo",
      image: "/attached_assets/portrait-4.jpg"
    }
  ];

  return (
    <>
      <Helmet>
        <title>The BRAVE Blog | Youth Reporters Speaking Truth</title>
        <meta 
          name="description" 
          content="As youth reporters, BRAVE girls document their stories and advocate for solutions to challenges including gangsterism, sexual violence, and teen pregnancy."
        />
        <meta property="og:title" content="The BRAVE Blog | Youth Reporters Speaking Truth" />
        <meta property="og:description" content="BRAVE girls speak out for girls who don't have a voice through powerful storytelling and advocacy." />
        <meta property="og:type" content="website" />
      </Helmet>
      
      <div className="min-h-screen bg-white relative">


        {/* Hero Section */}
        <section 
          className="relative text-white py-20 bg-cover bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('/attached_assets/IMG_1476_1754904869466.JPG')`,
            backgroundPosition: "center top"
          }}
        >
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">THE BRAVE BLOG</h1>
              <p className="text-lg text-gray-100 max-w-3xl mx-auto leading-relaxed">
                As youth reporters, the girls document their own stories, and record other girls' stories to advocate for solutions to the challenges they face, including gangsterism, sexual violence, lack of sanitation, poor reproductive health care, HIV-AIDS, and teen pregnancy. BRAVE girls speak out for girls who don't have a voice.
              </p>
            </div>
          </div>
        </section>

        {/* Main Content with Sidebar Layout */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-8 max-w-7xl mx-auto">
              
              {/* Left Sidebar */}
              <div className="lg:w-1/4 w-full">
                <div className="bg-white border border-gray-200 rounded-lg p-6 sticky top-4">
                  {/* Category Navigation */}
                  <nav className="space-y-1">
                    <button
                      onClick={() => {
                        setSelectedCategory("All");
                        setVisiblePosts(6);
                      }}
                      className={`block w-full text-left py-2 px-3 text-sm font-bold uppercase tracking-wide mb-4 transition-colors ${
                        selectedCategory === "All" 
                          ? "bg-brave-teal text-white rounded" 
                          : "text-gray-800 hover:bg-gray-100 rounded"
                      }`}
                    >
                      ALL POSTS
                    </button>
                    
                    <h3 className="text-lg font-bold text-gray-800 mb-4 uppercase tracking-wide">
                      NEWS ARTICLES
                    </h3>
                    <button
                      onClick={() => {
                        setSelectedCategory("News Articles");
                        setVisiblePosts(6);
                      }}
                      className={`block w-full text-left py-2 px-3 text-sm rounded transition-colors ${
                        selectedCategory === "News Articles" 
                          ? "bg-brave-teal text-white" 
                          : "text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      News Articles
                    </button>
                    
                    <h3 className="text-lg font-bold text-gray-800 mb-4 mt-6 uppercase tracking-wide">
                      TRAVEL
                    </h3>
                    <button
                      onClick={() => {
                        setSelectedCategory("Travel");
                        setVisiblePosts(6);
                      }}
                      className={`block w-full text-left py-2 px-3 text-sm rounded transition-colors ${
                        selectedCategory === "Travel" 
                          ? "bg-brave-teal text-white" 
                          : "text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      Travel
                    </button>
                    
                    <h3 className="text-lg font-bold text-gray-800 mb-4 mt-6 uppercase tracking-wide">
                      UNCATEGORIZED
                    </h3>
                    <button
                      onClick={() => {
                        setSelectedCategory("Uncategorized");
                        setVisiblePosts(6);
                      }}
                      className={`block w-full text-left py-2 px-3 text-sm rounded transition-colors ${
                        selectedCategory === "Uncategorized" 
                          ? "bg-brave-teal text-white" 
                          : "text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      Uncategorized
                    </button>
                    
                    <h3 className="text-lg font-bold text-gray-800 mb-4 mt-6 uppercase tracking-wide">
                      WORKSHOPS
                    </h3>
                    <button
                      onClick={() => {
                        setSelectedCategory("Workshops");
                        setVisiblePosts(6);
                      }}
                      className={`block w-full text-left py-2 px-3 text-sm rounded transition-colors ${
                        selectedCategory === "Workshops" 
                          ? "bg-brave-teal text-white" 
                          : "text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      Workshops
                    </button>
                  </nav>
                  
                  {/* Latest Posts Section */}
                  <div className="mt-8 pt-6 border-t border-gray-200">
                    <h3 className="text-lg font-bold text-gray-800 mb-4 uppercase tracking-wide">
                      LATEST POSTS
                    </h3>
                    <div className="space-y-3">
                      {blogPosts.slice(0, 4).map((post) => (
                        <div key={post.id} className="flex gap-3">
                          <img 
                            src={post.image} 
                            alt={post.title}
                            className="w-16 h-12 object-cover object-top rounded flex-shrink-0"
                          />
                          <div>
                            <h4 className="text-sm font-medium text-gray-800 leading-tight line-clamp-2">
                              {post.title.toLowerCase()}
                            </h4>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Main Content Area */}
              <div className="lg:w-3/4 w-full">
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredPosts.slice(0, visiblePosts).map((post) => (
                    <Card key={post.id} className="hover:shadow-lg transition-shadow duration-300 border-gray-200">
                      <div className={`rounded-t-lg overflow-hidden ${post.containImage ? 'bg-red-600' : 'bg-gray-200'}`} style={{ aspectRatio: '4/3' }}>
                        <img 
                          src={post.image} 
                          alt={post.title}
                          className={`w-full h-full ${post.containImage ? 'object-contain' : 'object-cover object-top'}`}
                        />
                      </div>
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between mb-3">
                          <div className="text-2xl font-bold text-teal-600">
                            {new Date(post.date).getDate()}
                            <div className="text-xs font-normal text-gray-500 uppercase tracking-wide">
                              {new Date(post.date).toLocaleDateString('en-US', { month: 'long' })}
                            </div>
                          </div>
                        </div>
                        <CardTitle className="text-lg leading-tight hover:text-teal-600 transition-colors cursor-pointer">
                          {post.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="pt-0 pb-4">
                        <Badge variant="outline" className="mb-3 text-xs text-teal-600 border-teal-200">
                          {post.category}
                        </Badge>
                        <CardDescription className="text-sm text-gray-600 leading-relaxed">
                          {post.excerpt}
                        </CardDescription>
                      </CardContent>
                      <CardFooter className="pt-0">
                        <Button 
                          variant="link" 
                          className="p-0 h-auto text-teal-600 hover:text-teal-700 font-medium"
                          onClick={() => {
                            if (post.externalUrl) {
                              window.open(post.externalUrl, '_blank', 'noopener,noreferrer');
                            } else {
                              setSelectedPost(post.id);
                              setIsDialogOpen(true);
                            }
                          }}
                        >
                          Read More
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
                
                {/* Load More Section inside main content */}
                {visiblePosts < filteredPosts.length && (
                  <div className="mt-8 text-center">
                    <Button 
                      variant="outline" 
                      size="lg" 
                      className="border-teal-600 text-teal-600 hover:bg-teal-600 hover:text-white px-8"
                      onClick={() => setVisiblePosts(prev => Math.min(prev + 3, filteredPosts.length))}
                    >
                      Load More
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Video Stories Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
              Video Stories from Our Girls
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {videoStories.map((story, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                  <div className="aspect-video bg-gray-200 rounded-t-lg overflow-hidden relative">
                    <img 
                      src={story.image} 
                      alt={story.title}
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                      <div 
                        className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center cursor-pointer hover:bg-opacity-100 transition-all"
                        onClick={() => {
                          setSelectedVideo(story.videoId);
                          setIsVideoDialogOpen(true);
                        }}
                      >
                        <div className="w-0 h-0 border-l-[12px] border-l-teal-600 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent ml-1"></div>
                      </div>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-lg">{story.title}</CardTitle>
                    <CardDescription className="text-sm">
                      {story.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Why BRAVE Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto items-center">
              
              {/* Text Content - Left Side */}
              <div className="space-y-8">
                <h2 className="text-3xl font-bold font-montserrat text-brave-gray">
                  WHY BRAVE
                </h2>
                <div className="space-y-6">
                  <div className="text-lg leading-relaxed text-gray-700 space-y-4">
                    <p>
                      BRAVE is a registered South African NPO and is awaiting approval as a 501(c)3 non-profit organization in the United States. BRAVE uses an innovative, unconventional model, taking girls living on the frontlines of some of the most violent and impoverished communities in Africa on life-changing road trips to empower and inspire them to become girl leaders and decision makers.
                    </p>
                    <p>
                      Creating girl leaders who are educated, resilient, safe and empowered leads to lower birth rates, improved reproductive and maternal health and lowered HIV transmission, and increased economic opportunities for girls, and everyone. Your support will help us continue our work and expand our capacity to reach even more girls and their families.
                    </p>
                  </div>
                  
                  <div className="bg-teal-50 p-6 rounded-lg border-l-4 border-brave-teal">
                    <h3 className="text-xl font-semibold mb-4 text-brave-teal font-montserrat">Help us raise funds for:</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Supplies, petrol, and equipment needed to go on our Road Trips</li>
                      <li>• Training for girls as youth reporters, photographers, and journalists</li>
                      <li>• Equipment to document and record girls' stories, including cameras, phones, printers, and computers</li>
                      <li>• Hiring of full-time social worker to support our girls</li>
                      <li>• Scholarships for continuing education</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Background Image - Right Side */}
              <div className="relative">
                <div 
                  className="h-96 lg:h-[500px] bg-cover bg-center bg-no-repeat rounded-lg shadow-lg"
                  style={{
                    backgroundImage: `url('/attached_assets/image_1756718579586.png')`,
                    backgroundPosition: 'center 30%'
                  }}
                >
                  <div className="absolute inset-0 bg-black bg-opacity-20 rounded-lg"></div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Blog Post Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            {selectedPost && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold mb-4">
                    {blogPosts.find(post => post.id === selectedPost)?.title}
                  </DialogTitle>
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                    <span>By {blogPosts.find(post => post.id === selectedPost)?.author}</span>
                    <span>•</span>
                    <span>{new Date(blogPosts.find(post => post.id === selectedPost)?.date || '').toLocaleDateString()}</span>
                    <Badge variant="outline" className="text-xs text-teal-600 border-teal-200">
                      {blogPosts.find(post => post.id === selectedPost)?.category}
                    </Badge>
                  </div>
                </DialogHeader>
                <div className={`rounded-lg overflow-hidden mb-6 ${blogPosts.find(post => post.id === selectedPost)?.containImage ? 'bg-red-600' : 'bg-gray-200'}`} style={{ aspectRatio: '4/3' }}>
                  <img 
                    src={blogPosts.find(post => post.id === selectedPost)?.image} 
                    alt={blogPosts.find(post => post.id === selectedPost)?.title}
                    className={`w-full h-full ${blogPosts.find(post => post.id === selectedPost)?.containImage ? 'object-contain' : 'object-cover object-top'}`}
                  />
                </div>
                <DialogDescription className="text-base text-gray-700 leading-relaxed">
                  {blogPosts.find(post => post.id === selectedPost)?.content}
                </DialogDescription>
              </>
            )}
          </DialogContent>
        </Dialog>

        {/* Video Dialog */}
        <Dialog open={isVideoDialogOpen} onOpenChange={setIsVideoDialogOpen}>
          <DialogContent className="max-w-4xl p-0">
            {selectedVideo && (
              <div className="aspect-video">
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${selectedVideo}?autoplay=1`}
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="rounded-lg"
                ></iframe>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
}