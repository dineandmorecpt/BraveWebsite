import { Helmet } from 'react-helmet';
import { useState } from 'react';
import { Calendar, User, ArrowRight } from 'lucide-react';

interface BlogPost {
  id: number;
  date: string;
  title: string;
  category: string;
  excerpt: string;
  image: string;
  author: string;
}

const Blog = () => {
  const [visiblePosts, setVisiblePosts] = useState(6);

  const blogPosts: BlogPost[] = [
    {
      id: 1,
      date: "05 December 2023",
      title: "Activism, Education and Knowledge-Sharing",
      category: "16 Days of Activism",
      excerpt: "How does participating in the 16 Days of Activism campaign add any value in a time of hopelessness and complacency? By exploring the intersection of education and activism in our communities.",
      image: "/api/placeholder/400/250",
      author: "BRAVE Girls"
    },
    {
      id: 2,
      date: "29 November 2023",
      title: "What does it mean to be a Woman",
      category: "Women's Stories",
      excerpt: "Being woman is a gift that we've been blessed with. Being woman for many is motherhood, marriage and becoming a housewife. But what does it truly mean to embrace womanhood in today's world?",
      image: "/api/placeholder/400/250",
      author: "BRAVE Girls"
    },
    {
      id: 3,
      date: "27 November 2023",
      title: "Reflection on Gang Violence",
      category: "Community Issues",
      excerpt: "The last 5 months our community was badly affected by gang violence. This really numbed me as a community worker. Reflecting on the impact and our path forward.",
      image: "/api/placeholder/400/250",
      author: "Lee-Anne Jenkins"
    },
    {
      id: 4,
      date: "27 September 2023",
      title: "Heritage and Housing: Apartheid's Lasting Impact",
      category: "Social Justice",
      excerpt: "How Apartheid infrastructure and spatial planning continue to exacerbate social challenges in Manenberg. Understanding our heritage means confronting difficult truths.",
      image: "/api/placeholder/400/250",
      author: "BRAVE Girls"
    },
    {
      id: 5,
      date: "09 August 2023",
      title: "National Women's Day 2023: Celebrating Women in Sports",
      category: "Women's Month",
      excerpt: "August is Women's Month in South Africa, and it is an opportunity to spotlight all that our women are and have achieved in the world of sports and beyond.",
      image: "/api/placeholder/400/250",
      author: "BRAVE Girls"
    },
    {
      id: 6,
      date: "01 June 2023",
      title: "My soul is fighting for Freedom Day",
      category: "Poetry & Expression",
      excerpt: "My soul is fighting for Freedom Day. I don't know why but it's fighting to be honest. I'm praying to myself day by day until it's gonna arrive.",
      image: "/api/placeholder/400/250",
      author: "BRAVE Girls"
    },
    {
      id: 7,
      date: "27 April 2023",
      title: "We celebrate Freedom Day, But are we really Free?",
      category: "Freedom Day",
      excerpt: "Freedom Day stems from the first post-apartheid election held on 27th of April 1994. But as we celebrate, we must ask ourselves: are we truly free?",
      image: "/api/placeholder/400/250",
      author: "BRAVE Girls"
    },
    {
      id: 8,
      date: "10 December 2022",
      title: "Because I am a Woman",
      category: "Women's Rights",
      excerpt: "Have you ever told someone, 'let me know when you get home' or 'remember to share your uber ride'? If you have, then you probably understand the reality of being a woman.",
      image: "/api/placeholder/400/250",
      author: "BRAVE Girls"
    },
    {
      id: 9,
      date: "02 December 2022",
      title: "Donate To Educate",
      category: "Education",
      excerpt: "BRAVE Rock Girl's mission is to inspire and empower future girl leaders and over the past couple of years we increased our support for the 90 girls in our program.",
      image: "/api/placeholder/400/250",
      author: "BRAVE Team"
    }
  ];

  const loadMorePosts = () => {
    setVisiblePosts(prev => Math.min(prev + 3, blogPosts.length));
  };

  return (
    <>
      <Helmet>
        <title>The BRAVE Blog | Stories of Impact and Inspiration</title>
        <meta 
          name="description" 
          content="As youth reporters, BRAVE girls document their own stories and advocate for solutions to challenges including gangsterism, sexual violence, and teen pregnancy."
        />
        <meta property="og:title" content="The BRAVE Blog | Stories of Impact and Inspiration" />
        <meta property="og:description" content="Youth reporters documenting stories and advocating for change in Manenberg, Cape Town." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://brave-foundation.org/blog" />
      </Helmet>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-brave-teal to-teal-600 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-8 font-montserrat">
              The brave blog
            </h1>
            <p className="text-xl md:text-2xl leading-relaxed">
              As youth reporters, the girls document their own stories, and record other girls' stories 
              to advocate for solutions to the challenges they face, including gangsterism, sexual violence, 
              lack of sanitation, poor reproductive health care, HIV-AIDS, and teen pregnancy. 
              BRAVE girls speak out for girls who don't have a voice.
            </p>
          </div>
        </div>
      </div>

      {/* Blog Posts Grid */}
      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {blogPosts.slice(0, visiblePosts).map((post) => (
              <article key={post.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                {/* Date Badge */}
                <div className="relative">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-brave-teal text-white px-3 py-2 rounded-lg text-sm font-semibold text-center min-w-[60px]">
                    <div className="flex flex-col">
                      <span className="text-lg font-bold">{post.date.split(' ')[0]}</span>
                      <span className="text-xs">\\\\</span>
                      <span className="text-sm">{post.date.split(' ')[1]}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  {/* Category */}
                  <div className="mb-3">
                    <span className="inline-block bg-gray-100 text-brave-gray px-3 py-1 rounded-full text-sm font-medium">
                      {post.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-brave-gray mb-3 font-montserrat line-clamp-2">
                    {post.title}
                  </h3>

                  {/* Author */}
                  <div className="flex items-center gap-2 mb-3 text-sm text-gray-600">
                    <User size={16} />
                    <span>{post.author}</span>
                  </div>

                  {/* Excerpt */}
                  <p className="text-gray-700 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  {/* Read More Link */}
                  <div className="flex items-center gap-2 text-brave-teal font-semibold hover:text-teal-700 transition-colors">
                    <span>Read More</span>
                    <ArrowRight size={16} />
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Load More Button */}
          {visiblePosts < blogPosts.length && (
            <div className="text-center mt-12">
              <button
                onClick={loadMorePosts}
                className="bg-brave-teal text-white px-8 py-3 rounded-lg font-semibold hover:bg-teal-700 transition-colors"
              >
                Load More
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Video Stories Section */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-brave-gray mb-4 font-montserrat">
              Girl Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Personal stories of resilience, growth, and empowerment from our BRAVE girls
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Story Cards */}
            <div className="bg-gray-50 rounded-lg p-6 text-center">
              <div className="w-24 h-24 mx-auto mb-4 bg-brave-teal rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">TA</span>
              </div>
              <h3 className="text-xl font-bold text-brave-gray mb-2 font-montserrat">Tamzin Abrahams</h3>
              <p className="text-gray-600 mb-4">A story about assault, bravery and being a survivor.</p>
              <div className="text-brave-teal font-semibold">Watch Story</div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 text-center">
              <div className="w-24 h-24 mx-auto mb-4 bg-brave-teal rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">MW</span>
              </div>
              <h3 className="text-xl font-bold text-brave-gray mb-2 font-montserrat">Miché Williams</h3>
              <p className="text-gray-600 mb-4">A story about role models, resilience and black girl magic.</p>
              <div className="text-brave-teal font-semibold">Watch Story</div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 text-center">
              <div className="w-24 h-24 mx-auto mb-4 bg-brave-teal rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">AH</span>
              </div>
              <h3 className="text-xl font-bold text-brave-gray mb-2 font-montserrat">Amahn Heuvel</h3>
              <p className="text-gray-600 mb-4">A story about inspiration, gratitude, and moving on.</p>
              <div className="text-brave-teal font-semibold">Watch Story</div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 text-center">
              <div className="w-24 h-24 mx-auto mb-4 bg-brave-teal rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">OB</span>
              </div>
              <h3 className="text-xl font-bold text-brave-gray mb-2 font-montserrat">Odwa Bomela</h3>
              <p className="text-gray-600 mb-4">A story about loneliness, reflection and personal growth.</p>
              <div className="text-brave-teal font-semibold">Watch Story</div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 text-center">
              <div className="w-24 h-24 mx-auto mb-4 bg-brave-teal rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">LJ</span>
              </div>
              <h3 className="text-xl font-bold text-brave-gray mb-2 font-montserrat">Lee-Anne Jenkins</h3>
              <p className="text-gray-600 mb-4">A story about healing, growth, and self-love.</p>
              <div className="text-brave-teal font-semibold">Watch Story</div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 text-center">
              <div className="w-24 h-24 mx-auto mb-4 bg-brave-teal rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">AF</span>
              </div>
              <h3 className="text-xl font-bold text-brave-gray mb-2 font-montserrat">Audery February</h3>
              <p className="text-gray-600 mb-4">A story about gang violence in Cape Town, and a call for peace.</p>
              <div className="text-brave-teal font-semibold">Watch Story</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Blog;
