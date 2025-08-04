import AboutHeroSection from "@/components/about/about-hero-section";
import OriginStorySection from "@/components/about/origin-story-section";
import BraveTodaySection from "@/components/about/brave-today-section";
import ValuesMandateSection from "@/components/about/values-mandate-section";
import { Helmet } from 'react-helmet';
import groupPortrait from "@assets/group-portrait.jpg";
import portrait4 from "@assets/portrait-4.jpg";
import portrait6 from "@assets/portrait-6.jpg";
import portraitFeatured from "@assets/portrait-featured.jpg";

const About = () => {
  return (
    <>
      <Helmet>
        <title>About BRAVE | Our Story, Mission & Vision</title>
        <meta 
          name="description" 
          content="Learn about BRAVE Foundation's story, mission and vision for empowering girls in Manenberg through education."
        />
        <meta property="og:title" content="About BRAVE | Our Story, Mission & Vision" />
        <meta property="og:description" content="Learn about BRAVE Foundation's story, mission and vision for empowering girls in Manenberg through education." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://brave-foundation.org/about" />
      </Helmet>
      <div>
        <AboutHeroSection />
        
        {/* Featured Portrait Section */}
        <div className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-8 font-montserrat text-brave-gray">Empowering the Next Generation</h2>
              <div className="mb-8">
                <img 
                  src={portraitFeatured} 
                  alt="BRAVE participant portrait showcasing confidence and determination" 
                  className="w-full max-w-md mx-auto h-96 object-cover rounded-lg shadow-xl"
                />
              </div>
              <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                Each young woman in our programme represents hope, potential, and the power of education. 
                Through BRAVE, girls discover their strength, build confidence, and develop the skills needed 
                to create positive change in their communities.
              </p>
            </div>
          </div>
        </div>
        
        <OriginStorySection />
        
        {/* Community Gallery Section */}
        <div className="py-16 bg-brave-light-gray">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-6 font-montserrat text-brave-gray">Our BRAVE Community</h2>
              <p className="text-lg max-w-3xl mx-auto">
                Meet some of the inspiring young women who are part of the BRAVE family. 
                Their confidence, joy, and determination show the impact of our work.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="text-center">
                <img 
                  src={portrait4} 
                  alt="BRAVE participant showing confidence and style" 
                  className="w-full h-80 object-cover rounded-lg shadow-lg mb-4"
                />
                <h3 className="font-semibold text-lg">Building Confidence</h3>
                <p className="text-gray-600">Every girl discovers her unique style and voice through BRAVE.</p>
              </div>
              
              <div className="text-center">
                <img 
                  src={portrait6} 
                  alt="BRAVE participant with positive attitude" 
                  className="w-full h-80 object-cover rounded-lg shadow-lg mb-4"
                />
                <h3 className="font-semibold text-lg">Positive Mindset</h3>
                <p className="text-gray-600">Focus on the good - a motto that guides our community.</p>
              </div>
              
              <div className="text-center md:col-span-1">
                <img 
                  src={groupPortrait} 
                  alt="BRAVE community group showing unity and joy" 
                  className="w-full h-80 object-cover rounded-lg shadow-lg mb-4"
                />
                <h3 className="font-semibold text-lg">Sisterhood</h3>
                <p className="text-gray-600">Together we are stronger - building lasting friendships and support.</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Road Trips Section */}
        <div className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-8 font-montserrat text-brave-gray">Road Trips</h2>
              <p className="text-lg leading-relaxed">
                BRAVE conducted eight road trips between 2015 and 2019 across South Africa, Kenya, Tanzania and the United States. The road trips were designed to connect girls across borders, inspire political participation and advocate for girls and the conditions girls face around the world.
              </p>
            </div>
          </div>
        </div>
        
        {/* BRAVE Journey Timeline Section */}
        <div className="py-16 bg-brave-light-gray">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center font-montserrat text-brave-gray">The BRAVE Journey</h2>
              
              <div className="space-y-8">
                <div className="border-l-4 border-brave-teal pl-6">
                  <h3 className="text-xl font-bold mb-2 font-montserrat text-brave-teal">2011</h3>
                  <p className="text-lg leading-relaxed">
                    BRAVE Rock Girl founded at Red River Primary School by 10 year old girls who want to make their school & community safer. First Safe Space bench designed and installed at the school & showcased at Design Indaba Expo 2011. First fundraiser helps install another five Safe Space benches.
                  </p>
                </div>
                
                <div className="border-l-4 border-brave-teal pl-6">
                  <h3 className="text-xl font-bold mb-2 font-montserrat text-brave-teal">2012-2014</h3>
                  <p className="text-lg leading-relaxed">
                    BRAVE reaches 500+ girls through Rock Girl workshops, holiday camps & weekend programs. Safe Spaces Campaign installs 58 public benches around South Africa. BRAVE interviews UN Women head Phumzile Ngcuka-Mlambo. BRAVE hosts first-ever Family Portrait Day in Manenberg.
                  </p>
                </div>
                
                <div className="border-l-4 border-brave-teal pl-6">
                  <h3 className="text-xl font-bold mb-2 font-montserrat text-brave-teal">2015</h3>
                  <p className="text-lg leading-relaxed">
                    First BRAVE Rock Girl Road Trip rescues 18 girls from gang war and takes them thousands of kilometres to Eastern Cape to document lives of girls. BRAVE Rock Girl partners with Open Society Foundation & Children's Radio Foundation to create radio programming advocating for safer communities for girls, & everyone.
                  </p>
                </div>
                
                <div className="border-l-4 border-brave-teal pl-6">
                  <h3 className="text-xl font-bold mb-2 font-montserrat text-brave-teal">2016</h3>
                  <p className="text-lg leading-relaxed">
                    BRAVE Rock Girl wins With and For Girls Award, one of only 20 girl-led organisations across the world to receive this honour. First BRAVE Awards dinner hosted by GUILD helps purchase our BRAVE mobile studio. Third Road Trip to North West Province and fourth to Cederberg. BRAVE advocacy leads to construction of brand new school for 800 students.
                  </p>
                </div>
                
                <div className="border-l-4 border-brave-teal pl-6">
                  <h3 className="text-xl font-bold mb-2 font-montserrat text-brave-teal">2017</h3>
                  <p className="text-lg leading-relaxed">
                    First BRAVE girls graduate high school! BRAVE writes weekly column for the Cape Times. BRAVE speaks at Cons Lab in Cape Town, challenging conservationists to provide more opportunities for girls. Black Mambas inspire girls at 2nd annual BRAVE awards dinner.
                  </p>
                </div>
                
                <div className="border-l-4 border-brave-teal pl-6">
                  <h3 className="text-xl font-bold mb-2 font-montserrat text-brave-teal">2018</h3>
                  <p className="text-lg leading-relaxed">
                    First BRAVE Road Trips across borders & oceans, connecting girls from South Africa, Tanzania, and the US to inspire political participation and advocate for girls. BRAVE partners with Singita to host first-ever all-woman run across Serengeti to empower and support girl leaders.
                  </p>
                </div>
                
                <div className="border-l-4 border-brave-teal pl-6">
                  <h3 className="text-xl font-bold mb-2 font-montserrat text-brave-teal">2019</h3>
                  <p className="text-lg leading-relaxed">
                    BRAVE's seventh road trip took place in Kenya. Where BRAVE partnered with Samburu Girls Foundation and Global Girl Media to train Kenyan and Tanzanian girls in media and conservation. BRAVE had their first BRAVE Hub where Senior Leaders lived and worked from this space was sponsored by Escape&Explore and Abrecrombie&Kent. We marched to parliament and spoke to South African Ministers to demand a safe country for all.
                  </p>
                </div>
                
                <div className="border-l-4 border-brave-teal pl-6">
                  <h3 className="text-xl font-bold mb-2 font-montserrat text-brave-teal">2020</h3>
                  <p className="text-lg leading-relaxed">
                    BRAVE started a relationship with CTAOP(Charlize Theron Africa Outreach Project) a foundation that invests and advances the health and safety of young people in Southern Africa. We partnered with Edith Stephens Nature Reserve to start our new programme Daring Disa; Girls in Conservation. This year was also a significant year for BRAVE as we started the transition to become girl-led. Due to COVID many of our Junior Girls' parents were not working and this led to parents not being able to feed their families so BRAVE started giving Care packages for the Junior Girls and their families. We celebrated BRAVE's 10 year anniversary and produced a film with Black Bean production called Staying BRAVE.
                  </p>
                </div>
                
                <div className="border-l-4 border-brave-teal pl-6">
                  <h3 className="text-xl font-bold mb-2 font-montserrat text-brave-teal">2021</h3>
                  <p className="text-lg leading-relaxed">
                    Senior Leader Audery February was on a panel discussion with funder Charlize Theron discussing the critical role that community led organizations play. BRAVE hosted their first awards day celebrating the Junior Girls. We moved into our First Office space. Junior Girls that were a part of the Daring Disa Programme went on their first camp in the Cederburg mountains to learn more about conservation and mountain leopards. Co- founder India Baird stepped down as the director and moved onto the board inorder to ensure BRAVE becoming girl-led.
                  </p>
                </div>
                
                <div className="border-l-4 border-brave-teal pl-6">
                  <h3 className="text-xl font-bold mb-2 font-montserrat text-brave-teal">2022</h3>
                  <p className="text-lg leading-relaxed">
                    BRAVE attend anti-Xenophobia march to parliament. One of our Senior Leaders Audery February and Junior Girl Jadine Grandeling did a radio show with VOW from Johannesburg to discuss their experience of being a part of BRAVE. Two of BRAVE's Senior Leaders, Kelly Peteresen and Lee-Anne Jenkins went to Sierra Leone to represent BRAVE at the 10th Africa Conference on Sexual Health and Rights presented by Purposeful and convened by the African Federation of Sexual Health and Rights. Senior Leader Audery February went on her first Fundraising trip to New York. BRAVE started a Donate2Educate campaign to raise funds for Junior Girls school supplies.
                  </p>
                </div>
                
                <div className="border-l-4 border-brave-teal pl-6">
                  <h3 className="text-xl font-bold mb-2 font-montserrat text-brave-teal">2023</h3>
                  <p className="text-lg leading-relaxed">
                    BRAVE Board and team created their strategic plan for the next 3 years. We celebrated and said goodbye to Senior Leader Amahn Heuvel who went to pursue studies in Japan. Senior Leader Ameera Allie went to Indonesia to study Language and Culture, Senior Leader Theslin Jade Liebenberg received a scholarship from the community college initiative programme to study in the US for a year. Junior Girls created Gardens.
                  </p>
                </div>
                
                <div className="border-l-4 border-brave-teal pl-6">
                  <h3 className="text-xl font-bold mb-2 font-montserrat text-brave-teal">2024</h3>
                  <p className="text-lg leading-relaxed">
                    BRAVE Co founder India Baird celebrated her 60th Birthday by running 646 km(401 miles) in one month to raise funds for BRAVE. BRAVE had 4 new Interns who joined the team these are Junior Girls that have completed high school and are taking a gap year. Senior Leader Miche Williams attended CTAOP Block Party in Los Angeles to share her experience of being in BRAVE and being a CTAOP Scholar three weeks later Miche left to Germany where she has now moved on to volunteer at the One World Forum (Eint Weld Forum) in Germany. The organization works towards global and sustainable development and social justice.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Becoming Girl-Led Section */}
        <div className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center font-montserrat text-brave-gray">Becoming Girl-Led</h2>
              <p className="text-lg leading-relaxed">
                Since mid-2019, Brave Rock Girl has been training Senior Leaders and three in particular to lead the organization with the aim to become a truly Girl-Led organization. A small team of experienced staff work alongside the Senior Leaders providing mentorship and on-the-job training for them whilst fulfilling their professional roles. The three full-time Senior Leaders together with 4 interns and the support team comprising Innovations Officer, Social Worker and Accountant implement the BRAVE programmes. These young women work with 96 adolescent girls from Manenberg providing personal and leadership development workshops, environmental education, access to mental health support and exposure to new experiences. In addition, they facilitate the production of social media content by the girls.
              </p>
            </div>
          </div>
        </div>
        
        <BraveTodaySection />
        <ValuesMandateSection />
      </div>
    </>
  );
};

export default About;
