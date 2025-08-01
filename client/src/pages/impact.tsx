import { Helmet } from 'react-helmet';
import amahnPhoto from "@assets/Amahn Heuvel Alumni jpg_1754034990616.jpg";

const Impact = () => {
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
          className="h-[40vh] bg-cover bg-center" 
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=600')" 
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

      {/* Alumni Story Section */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Name */}
            <h2 className="text-4xl font-bold text-center mb-8 font-montserrat text-brave-gray">
              Amahn Heuvel
            </h2>
            
            {/* Photo */}
            <div className="flex justify-center mb-12">
              <img 
                src={amahnPhoto} 
                alt="Amahn Heuvel, BRAVE Alumni" 
                className="w-80 h-80 object-cover rounded-lg shadow-lg"
              />
            </div>
            
            {/* Story */}
            <div className="prose prose-lg max-w-none">
              <div className="text-lg leading-relaxed space-y-6">
                <p>
                  Hello my name is Amahn Heuvel, I am 22 years old and I am a BRAVE alum.
                </p>
                
                <p>
                  At the age of 12, I discovered BRAVE and felt an immediate pull to join. In the beginning, I was quiet and observant, rarely raising my hand to volunteer. I found myself captivated by the other girls, their energy, and their passion. BRAVE was all about stepping up to do amazing things, and while I was hesitant at first, I admired their courage and wanted to learn from them. Over time, as I became more comfortable, I found myself stepping into opportunities that once felt intimidating.
                </p>
                
                <p>
                  As I embraced these opportunities, I noticed a significant change within myself. My confidence grew, and I began to believe in my ability to make a difference. BRAVE taught me to dream beyond my circumstances. Growing up in Manenberg, I was surrounded by challenges that could easily have defined my future, but BRAVE gave me the audacity to imagine something bigger. I began to see a future filled with education, personal growth, and the chance to help my family out of financial hardship.
                </p>
                
                <p>
                  One of the most transformative moments for me was the BRAVE road trip. It was more than just an adventure—it was a profound experience that opened my eyes to the world beyond the familiar streets of my neighborhood. For the first time, I saw the beauty of my city, met incredible people, and found a new sense of belonging. BRAVE gave me a family, a sisterhood where I felt safe, understood, and supported. The girls I met had diverse backgrounds and ideas, yet we all shared a common bond and purpose.
                </p>
                
                <p>
                  That road trip sparked a deep desire to explore the world, starting with my own country. I decided to apply to the African Leadership Academy (ALA), a step that felt both thrilling and terrifying. When I was accepted, I was overjoyed and couldn't wait to share the news with my BRAVE sisters. Their support was overwhelming, and it reminded me of the strong, unwavering bond we had formed. This sisterhood became my anchor, especially during times when my own family couldn't provide the emotional support I needed.
                </p>
                
                <p>
                  My time at ALA expanded my worldview and ignited a passion for leadership and purpose-driven work. After graduating, I returned to BRAVE to give back and stay connected while preparing for the next chapter of my life. I applied to universities and was accepted to Ritsumeikan APU, an international university in Japan, with a full tuition reduction scholarship. Once again, BRAVE was there for me, helping with the preparations and even organizing a farewell party as I embarked on this new adventure.
                </p>
                
                <p>
                  BRAVE has been more than just an organization to me—it has been a lifeline, a source of inspiration, and a foundation for my personal growth. The confidence, leadership skills, and sense of purpose I've gained have shaped me into the young woman I am today. I am forever grateful for the opportunities, friendships, and unwavering support I've received throughout my journey with BRAVE. I carry these lessons with me wherever I go, and I know they will continue to guide me as I pursue my dreams and work to make a positive impact in the world.
                </p>
                
                <p className="text-brave-teal font-semibold text-xl">
                  With all my heart, thank you BRAVE, for empowering me to be brave in every sense of the word.
                </p>
                
                <p className="text-right font-semibold">
                  — Amahn Heuvel
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="py-16 bg-brave-light-gray">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-6 font-montserrat text-brave-gray">
            More Stories Coming Soon
          </h3>
          <p className="text-lg max-w-2xl mx-auto mb-8">
            Amahn's story is just one of many. We're working to share more inspiring stories 
            from BRAVE alumni and current participants who are making a difference in their communities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/about" 
              className="btn-brave inline-block bg-brave-teal hover:bg-brave-teal-dark text-white font-bold py-3 px-8 rounded-full transition-all duration-300"
            >
              Learn About BRAVE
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
