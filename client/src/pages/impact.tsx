import { Helmet } from 'react-helmet';
import impactBgImage from "@assets/impact-hero-bg.jpg";
import amahnPhoto from "@assets/Amahn Heuvel Alumni jpg_1754034990616.jpg";
import sunePhoto from "@assets/sune-gordon-intern.jpg";
import dominiquePhoto from "@assets/dominique-fortune.jpg";
import leeAnnePhoto from "@assets/lee-anne-jenkins.jpg";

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
            backgroundImage: `url('${impactBgImage}')` 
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

      {/* Sune's Story Section */}
      <div className="py-16 bg-brave-light-gray">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Name */}
            <h2 className="text-4xl font-bold text-center mb-8 font-montserrat text-brave-gray">
              Sunè Gordon
            </h2>
            
            {/* Photo */}
            <div className="flex justify-center mb-12">
              <img 
                src={sunePhoto} 
                alt="Sunè Gordon, BRAVE Intern" 
                className="w-80 h-80 object-cover rounded-lg shadow-lg"
              />
            </div>
            
            {/* Story */}
            <div className="prose prose-lg max-w-none">
              <div className="text-lg leading-relaxed space-y-6">
                <p>
                  Hello my name is Sunè Gordon, a 19 year old young woman from Manenberg. I am currently an Intern at Brave Rock Girl.
                </p>
                
                <p>
                  I was in the sixth grade when I had heard about Brave for the first time from my teacher, Mr Hendricks. That time it was only known to us as 'Rock Girl' and not Brave Rock Girl yet. He & others spoke of how Brave was such a good program for young girls. I remember always seeing one of the famous Rock Girl benches at school & thought how cool it would be to be able to be one of the girls that made one. It all really started In the seventh grade when they started recruiting girls from my class.
                </p>
                
                <p>
                  The moment two young women walked into my classroom, I knew my life was going to change, I didn't know in what way it would change but I trusted those two young ladies as they spoke about how they were from BRAVE and what their role was in the organisation. I was very excited that they finally came and that I could meet the ladies my teacher always bragged about. When the two young ladies Introduced themselves, I immediately wanted to know more about them and their journey of how they got to BRAVE.
                </p>
                
                <p>
                  My classmates and I who were picked later met with Lee-Anne and Kelly in another classroom with the other girls from the other grade 7 classes. We were more or less about 20 girls picked, we all were sitting with Lee-Anne and Kelly listening to them talk more about themselves and introducing ourselves to them, most of the girls knew each other from just seeing each other on the school grounds but we never really cared enough to get to know each other, so that was also the time we got to know each other better.
                </p>
                
                <p>
                  My grade 7 year was full of wonders and adventures being part of BRAVE. I learned so much about myself in that single year being in BRAVE. Along the way I got to be part of the creation of a new BRAVE Rock Girl bench, which has been the first thing i have wanted to do when i heard of the Rock Girl's. In the beginning I was a girl with really low confidence, I was my own bully, I was the one who told myself I wasn't good enough this or that, the one who made myself feel small. What BRAVE did was they helped me see that I was actually worth something.
                </p>
                
                <p>
                  The two young women - Lee-Anne and Kelly - who Mentored us together, were truly BRAVE women, they were such young ladies who took that responsibility of building us girls to the future Leaders of our generation.
                </p>
                
                <p>
                  Over the years, going from primary school to high school BRAVE has always been there, they've been there in so many ways. When I needed support in any way, BRAVE was there and my fellow sisters were there too. Our mentors who became our Senior leaders over the first few years have grown together with us, they have grown close to my heart because of the time we've spent together and the love we had for each other.
                </p>
                
                <p>
                  My senior leader Lee-Anne was like a big sister to me. She was still that strong woman who supported me whenever I went through some heavy times. She helped me build my confidence as the years went by, she was like a rainbow after a rainy day in my life, when I saw her I always knew that whatever i was going through, was going be okay, And I have BRAVE to thank for giving me this opportunity to have such amazing experiences in my life.
                </p>
                
                <p className="text-brave-teal font-semibold text-xl">
                  BRAVE has given me many opportunities to build my character and to have my own identity and I'm so glad I took every single one of those opportunities and used them. I can say that the ride wasn't the smoothest but the destination was worth it. Today I stand head up high as a young woman and not that little girl with close to nothing confidence anymore, but a young woman who is BRAVE. My life has definitely changed, and I can definitely say BRAVE played a big role in that.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dominique's Story Section */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Name */}
            <h2 className="text-4xl font-bold text-center mb-8 font-montserrat text-brave-gray">
              Dominique Fortune
            </h2>
            
            {/* Photo */}
            <div className="flex justify-center mb-12">
              <img 
                src={dominiquePhoto} 
                alt="Dominique Fortune, BRAVE Participant" 
                className="w-80 h-80 object-cover rounded-lg shadow-lg"
              />
            </div>
            
            {/* Story */}
            <div className="prose prose-lg max-w-none">
              <div className="text-lg leading-relaxed space-y-6">
                <p>
                  Hello my name is Dominique Fortune I am 17 years old currently completing my final year of high school at Manenberg High in Cape Town, South Africa. I am one of the top achievers at school.
                </p>
                
                <p>
                  My experience of BRAVE has been one that has changed my entire life and it shaped me into the strong and independent young woman I am today. I started BRAVE at the age of 13 and at this time I had just become a teenager and that was a whole new territory for me. I was usually a very quiet person and I didn't have much confidence to express my opinions but little did I know that was all about to change. From my first session at BRAVE I was always put into a position where I had to voice my opinion and at first I was very reluctant but as time went on I became more comfortable and confident.
                </p>
                
                <p>
                  I live in Manenberg, one of the most dangerous areas in Cape Town surrounded by gang violence, poverty and drugs. Here in Manenberg, being in the house isn't always safe. BRAVE offers a safe space for girls to come together and vent (Speak about challenges and issues). BRAVE has created a sisterhood amongst girls in my area and although we didn't think we needed it, it was exactly what the doctor ordered. BRAVE is always there to offer unwavering support and dedication to making sure that every girl succeeds despite her circumstances.
                </p>
                
                <p className="text-brave-teal font-semibold text-xl">
                  I would like to study law at a university close to home. The reason why I chose this career was because a lot of bad things happen in my community and most of the time the perpetrators aren't held accountable and I want to change that. I also want to inspire young men and women that the world is so much bigger than Manenberg and that all dreams can become a reality. I aspire one day to be successful so that I am able to support organizations like BRAVE who empowers impoverished communities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lee-Anne's Story Section */}
      <div className="py-16 bg-brave-light-gray">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Name */}
            <h2 className="text-4xl font-bold text-center mb-8 font-montserrat text-brave-gray">
              Lee-Anne Jenkins
            </h2>
            
            {/* Photo */}
            <div className="flex justify-center mb-12">
              <img 
                src={leeAnnePhoto} 
                alt="Lee-Anne Jenkins, BRAVE Leader" 
                className="w-80 h-80 object-cover rounded-lg shadow-lg"
              />
            </div>
            
            {/* Story */}
            <div className="prose prose-lg max-w-none">
              <div className="text-lg leading-relaxed space-y-6">
                <p>
                  My name is Lee-Anne Jenkins, I'm a woman who believes that "your circumstances do not define your journey." I'm a 24-year-old mentor, facilitator, and a Programmes and Community Engagement Officer at Brave Rock Girl. I lived in a community where hope is my anchor. This is why I sought a way out—Brave Rock Girl became my escape from reality, and everything changed for me.
                </p>
                
                <p>
                  Everything changed for me at the age of 10 when I joined BRAVE. The impact it had on my life was profound. Growing up in Manenberg, where poverty shapes not only our living conditions but also our mindset and values, it often feels like dreams, like owning a home or driving a car, are impossible or belong to another lifetime.
                </p>
                
                <p>
                  Then came a lady by the name of India Baird, a remarkable woman with a radiant smile that lit up a classroom filled with over 60 children. Our teacher introduced her, noting she was surprised to see the girls present, and her first words was "wow all the girls are here", especially since only one girl was part of the JAG running club. India was determined to find us, despite being told it wasn't safe for girls to run. When she saw us, her joy and enthusiasm were infectious.
                </p>
                
                <p>
                  The experiences I gained through Brave transformed my perception of poverty. Suddenly, owning a home didn't seem so far-fetched, and the idea of buying a car became attainable. I realized that the most valuable thing I possessed was myself. I found worth in who I am, and my dreams began to materialize. What once felt like another life became my reality, leading me to a life filled with endless possibilities.
                </p>
                
                <p>
                  Some might say this transformation could have happened through various people or organizations. But I know for certain that I wouldn't be who I am today, confident, self-respecting, and able to speak my mind without what India said that day: "Your voice is your most powerful tool." That simple statement changed my life forever.
                </p>
                
                <p>
                  Brave isn't just an organization; it embodies the strength of a woman's voice and the lifelong decisions she makes. Brave is India, brave is me, and brave is the next generation of junior girls. It lives in my choices, in the way I speak, and even after India and I are long gone, Brave will endure. It represents our commitment to changing the narrative that our circumstances dictate our futures. We decide our paths.
                </p>
                
                <p className="text-brave-teal font-semibold text-xl">
                  This journey has taken me from a junior girl to an intern, to a senior leader, and now to a community engagement officer. When I think of Brave, I think of myself and my voice. BRAVE was a dream with a deadline, and I pursued it, now greatness follows me throughout my life with endless opportunities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits of Brave Section */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl md:text-4xl font-bold mb-12 text-center font-montserrat text-brave-gray">
            Benefits of BRAVE
          </h3>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg leading-relaxed text-center">
              BRAVE is dedicated to regular monitoring and evaluation of our programs and includes girls and their families in this process. We evaluate the impact we have on individual girls' lives, including their confidence, academic performance, self-esteem, and relationships with others, as well as the number of girls who we work with who continue their education beyond secondary school.
            </p>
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
            <div className="text-lg leading-relaxed space-y-6 text-gray-700">
              <p className="max-w-3xl mx-auto">
                We are dedicated to regular evaluations of our programs. This includes evaluating the impact we have on individual girls' lives, including their confidence, academic performance, self-esteem and relationships with others.
              </p>
              <p className="max-w-3xl mx-auto">
                We provide opportunities for girls to become educated, healthy, safe and empowered. Through comprehensive assessment and ongoing evaluation, we ensure our programs deliver meaningful, lasting change in the lives of the young women we serve.
              </p>
            </div>
            
            {/* Impact Areas Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
              <div className="bg-brave-light-gray p-6 rounded-lg">
                <div className="text-brave-teal text-3xl font-bold mb-3">
                  📈
                </div>
                <h4 className="font-semibold text-brave-gray mb-2">Confidence</h4>
                <p className="text-sm text-gray-600">
                  Building self-assurance and leadership skills
                </p>
              </div>
              
              <div className="bg-brave-light-gray p-6 rounded-lg">
                <div className="text-brave-teal text-3xl font-bold mb-3">
                  🎓
                </div>
                <h4 className="font-semibold text-brave-gray mb-2">Academic Performance</h4>
                <p className="text-sm text-gray-600">
                  Improving educational outcomes and achievement
                </p>
              </div>
              
              <div className="bg-brave-light-gray p-6 rounded-lg">
                <div className="text-brave-teal text-3xl font-bold mb-3">
                  💪
                </div>
                <h4 className="font-semibold text-brave-gray mb-2">Self-Esteem</h4>
                <p className="text-sm text-gray-600">
                  Fostering positive self-image and worth
                </p>
              </div>
              
              <div className="bg-brave-light-gray p-6 rounded-lg">
                <div className="text-brave-teal text-3xl font-bold mb-3">
                  🤝
                </div>
                <h4 className="font-semibold text-brave-gray mb-2">Relationships</h4>
                <p className="text-sm text-gray-600">
                  Strengthening connections with family and peers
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
