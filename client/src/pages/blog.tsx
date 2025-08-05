import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Helmet } from 'react-helmet';

export default function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: "Activism, Education and Knowledge-Sharing",
      excerpt: "How does participating in the 16 Days of Activism campaign add any value in a time of hopelessness and complacency? By Traci Hurling According to the SAPS Crime",
      author: "Traci Hurling",
      date: "2023-12-05",
      category: "Uncategorized",
      image: "/attached_assets/portrait-1.jpg",
      slug: "activism-education-knowledge-sharing"
    },
    {
      id: 2,
      title: "What does it mean to be a Woman",
      excerpt: "Being woman is a gift that we've been blessed with. Being woman for many is motherhood, marriage and becoming a housewife. Being woman is being a",
      author: "Shaina Kemp",
      date: "2023-11-29",
      category: "Uncategorized",
      image: "/attached_assets/portrait-2.jpg",
      slug: "what-does-it-mean-to-be-woman"
    },
    {
      id: 3,
      title: "Reflection on the Gang Violence",
      excerpt: "The last 5 months our community was badly affected by gang violence. This really numbed me as a community worker. I've been working for the last",
      author: "Community Worker",
      date: "2023-11-27",
      category: "Uncategorized",
      image: "/attached_assets/portrait-3.jpg",
      slug: "reflection-gang-violence"
    },
    {
      id: 4,
      title: "Heritage and Housing: How Apartheid infrastructure and spatial planning continue to exacerbate the social challenges in Manenberg",
      excerpt: "In celebrating Heritage Month and Heritage Day, it is important to celebrate how much improvement we have made as a nation, but also what and whom",
      author: "Traci Hurling",
      date: "2023-09-27",
      category: "News Articles",
      image: "/attached_assets/portrait-4.jpg",
      slug: "heritage-housing-apartheid-infrastructure"
    },
    {
      id: 5,
      title: "National Women's Day 2023: Celebrating Women in Sports",
      excerpt: "August is Women's Month in South Africa, and it is an opportunity to spotlight all that our women are and have achieved. Besides the month having",
      author: "Traci Hurling",
      date: "2023-08-09",
      category: "News Articles",
      image: "/attached_assets/portrait-5.jpg",
      slug: "national-womens-day-2023-sports"
    },
    {
      id: 6,
      title: "My soul is fighting for Freedom Day",
      excerpt: "My soul is fighting for Freedom Day I don't know why but it's fighting to be honest I'm praying to myself day by day until it's gonna arrive the day",
      author: "Youth Reporter",
      date: "2023-06-01",
      category: "News Articles",
      image: "/attached_assets/portrait-6.jpg",
      slug: "soul-fighting-freedom-day"
    },
    {
      id: 7,
      title: "We celebrate Freedom Day, But are we really Free?",
      excerpt: "Freedom Day stems from the first post-apartheid election held on 27th of April 1994 where citizens from all race groups in South Africa over the age of",
      author: "Youth Reporter",
      date: "2023-04-27",
      category: "Uncategorized",
      image: "/attached_assets/portrait-7.jpg",
      slug: "freedom-day-really-free"
    },
    {
      id: 8,
      title: "Because I am a Woman",
      excerpt: "Have you ever told someone, \"let me know when you get home\" or \"remember to share your uber ride\"? If you have, then you probably understand",
      author: "Youth Reporter",
      date: "2022-12-10",
      category: "News Articles",
      image: "/attached_assets/portrait-featured.jpg",
      slug: "because-i-am-woman"
    },
    {
      id: 9,
      title: "Donate To Educate",
      excerpt: "Brave Rock Girl's mission is to inspire and empower future girl leaders and over the past couple of years we increased our support for the 90",
      author: "BRAVE Team",
      date: "2022-12-02",
      category: "News Articles",
      image: "/attached_assets/group-portrait.jpg",
      slug: "donate-to-educate"
    }
  ];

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
      image: "/attached_assets/amahn-heuvel.jpg"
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
      image: "/attached_assets/lee-anne-jenkins.jpg"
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
      
      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-teal-600 to-teal-800 text-white py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">The brave blog</h1>
              <p className="text-lg text-teal-200 max-w-3xl mx-auto leading-relaxed">
                As youth reporters, the girls document their own stories, and record other girls' stories to advocate for solutions to the challenges they face, including gangsterism, sexual violence, lack of sanitation, poor reproductive health care, HIV-AIDS, and teen pregnancy. BRAVE girls speak out for girls who don't have a voice.
              </p>
            </div>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post) => (
                <Card key={post.id} className="hover:shadow-lg transition-shadow duration-300 border-gray-200">
                  <div className="aspect-video bg-gray-200 rounded-t-lg overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover"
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
                    >
                      Read More
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Load More Section */}
        <section className="pb-8">
          <div className="container mx-auto px-4 text-center">
            <Button 
              variant="outline" 
              size="lg" 
              className="border-teal-600 text-teal-600 hover:bg-teal-600 hover:text-white px-8"
            >
              Load More
            </Button>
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
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                      <div className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center cursor-pointer hover:bg-opacity-100 transition-all">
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
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
                WHY BRAVE
              </h2>
              <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
                <p className="mb-6">
                  BRAVE is a registered South African NPO and is awaiting approval as a 501(c)3 non-profit organization in the United States. BRAVE uses an innovative, unconventional model, taking girls living on the frontlines of some of the most violent and impoverished communities in Africa on life-changing road trips to empower and inspire them to become girl leaders and decision makers.
                </p>
                <p className="mb-6">
                  Creating girl leaders who are educated, resilient, safe and empowered leads to lower birth rates, improved reproductive and maternal health and lowered HIV transmission, and increased economic opportunities for girls, and everyone. Your support will help us continue our work and expand our capacity to reach even more girls and their families.
                </p>
                <div className="bg-teal-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-4 text-teal-800">Help us raise funds for:</h3>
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
          </div>
        </section>
      </div>
    </>
  );
}