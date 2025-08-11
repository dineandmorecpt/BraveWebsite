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
              <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center font-montserrat text-brave-gray">Our BRAVE Journey</h2>
              
              <div className="space-y-16">
                {/* 2018 */}
                <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
                  <div className="lg:w-1/3">
                    <div className="bg-white p-6 rounded-lg shadow-lg transform rotate-2 hover:rotate-0 transition-transform duration-300">
                      <img 
                        src="/attached_assets/microadventure-1.jpg" 
                        alt="BRAVE Road Trip 2018" 
                        className="w-full h-48 object-cover rounded-lg mb-4"
                      />
                      <div className="text-center">
                        <div className="bg-brave-teal text-white px-4 py-2 rounded-full text-xl font-bold font-montserrat inline-block">
                          2018
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="lg:w-2/3">
                    <p className="text-lg leading-relaxed text-gray-700">
                      First BRAVE Road Trips across borders & oceans, connecting girls from <strong>South Africa, Tanzania</strong>, and the <strong>US</strong> to inspire political participation and advocate for girls. BRAVE partners with Singita to host first-ever <strong>all-woman run across Serengeti</strong> to empower and support girl leaders.
                    </p>
                  </div>
                </div>

                {/* 2017 */}
                <div className="flex flex-col lg:flex-row-reverse items-center gap-8 lg:gap-12">
                  <div className="lg:w-1/3">
                    <div className="bg-white p-6 rounded-lg shadow-lg transform -rotate-2 hover:rotate-0 transition-transform duration-300">
                      <img 
                        src="/attached_assets/Awards Day_1754042182630.jpg" 
                        alt="BRAVE Awards 2017" 
                        className="w-full h-48 object-cover rounded-lg mb-4"
                      />
                      <div className="text-center">
                        <div className="bg-brave-teal text-white px-4 py-2 rounded-full text-xl font-bold font-montserrat inline-block">
                          2017
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="lg:w-2/3 lg:text-right">
                    <p className="text-lg leading-relaxed text-gray-700">
                      First <strong>BRAVE girls graduate</strong> high school! BRAVE writes weekly column for the Cape Times. BRAVE speaks at Cons Lab in Cape Town, challenging conservationists to provide more opportunities for girls. <strong>Black Mambas</strong> inspire girls at 2nd annual BRAVE awards dinner.
                    </p>
                  </div>
                </div>

                {/* 2016 */}
                <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
                  <div className="lg:w-1/3">
                    <div className="bg-white p-6 rounded-lg shadow-lg transform rotate-1 hover:rotate-0 transition-transform duration-300">
                      <img 
                        src="/attached_assets/microadventure-2.jpg" 
                        alt="BRAVE Mobile Studio 2016" 
                        className="w-full h-48 object-cover rounded-lg mb-4"
                      />
                      <div className="text-center">
                        <div className="bg-brave-teal text-white px-4 py-2 rounded-full text-xl font-bold font-montserrat inline-block">
                          2016
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="lg:w-2/3">
                    <p className="text-lg leading-relaxed text-gray-700">
                      BRAVE Rock Girl wins <strong>With and For Girls Award</strong>, one of only 20 girl-led organisations across the world to receive this honour. First BRAVE Awards dinner hosted by <strong>GUILD</strong> helps purchase our <strong>BRAVE mobile studio</strong>. Third Road Trip to North West Province and fourth to Cederberg. BRAVE advocacy leads to construction of <strong>brand new school</strong> for 800 students.
                    </p>
                  </div>
                </div>

                {/* 2015 */}
                <div className="flex flex-col lg:flex-row-reverse items-center gap-8 lg:gap-12">
                  <div className="lg:w-1/3">
                    <div className="bg-white p-6 rounded-lg shadow-lg transform -rotate-1 hover:rotate-0 transition-transform duration-300">
                      <img 
                        src="/attached_assets/Radical Meet Up_1754040596418.JPG" 
                        alt="BRAVE Road Trip 2015" 
                        className="w-full h-48 object-cover object-top rounded-lg mb-4"
                      />
                      <div className="text-center">
                        <div className="bg-brave-teal text-white px-4 py-2 rounded-full text-xl font-bold font-montserrat inline-block">
                          2015
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="lg:w-2/3 lg:text-right">
                    <p className="text-lg leading-relaxed text-gray-700">
                      First BRAVE Rock Girl Road Trip <strong>rescues 18 girls from gang war</strong> and takes them thousands of kilometres to Eastern Cape to document lives of girls. BRAVE Rock Girl partners with Open Society Foundation & Children's Radio Foundation to create radio programming advocating for <strong>safer communities</strong> for girls, & everyone.
                    </p>
                  </div>
                </div>

                {/* 2012-2014 */}
                <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
                  <div className="lg:w-1/3">
                    <div className="bg-white p-6 rounded-lg shadow-lg transform rotate-2 hover:rotate-0 transition-transform duration-300">
                      <img 
                        src="/attached_assets/group-portrait.jpg" 
                        alt="BRAVE Family Portrait Day" 
                        className="w-full h-48 object-cover rounded-lg mb-4"
                      />
                      <div className="text-center">
                        <div className="bg-brave-teal text-white px-4 py-2 rounded-full text-xl font-bold font-montserrat inline-block">
                          2012-2014
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="lg:w-2/3">
                    <p className="text-lg leading-relaxed text-gray-700">
                      BRAVE reaches <strong>500+ girls</strong> through Rock Girl workshops, holiday camps & weekend programs. Safe Spaces Campaign installs <strong>58 public benches</strong> around South Africa. BRAVE interviews <strong>UN Women head Phumzile Ngcuka-Mlambo</strong>. BRAVE hosts first-ever Family Portrait Day in Manenberg.
                    </p>
                  </div>
                </div>

                {/* 2011 */}
                <div className="flex flex-col lg:flex-row-reverse items-center gap-8 lg:gap-12">
                  <div className="lg:w-1/3">
                    <div className="bg-white p-6 rounded-lg shadow-lg transform -rotate-2 hover:rotate-0 transition-transform duration-300">
                      <img 
                        src="/attached_assets/portrait-featured.jpg" 
                        alt="BRAVE Founded 2011" 
                        className="w-full h-48 object-cover object-top rounded-lg mb-4"
                      />
                      <div className="text-center">
                        <div className="bg-brave-teal text-white px-4 py-2 rounded-full text-xl font-bold font-montserrat inline-block">
                          2011
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="lg:w-2/3 lg:text-right">
                    <p className="text-lg leading-relaxed text-gray-700">
                      BRAVE Rock Girl founded at Red River Primary School by <strong>10 year old girls</strong> who want to make their school & community safer. First Safe Space bench designed and installed at the school & showcased at <strong>Design Indaba Expo 2011</strong>. First fundraiser helps install another five Safe Space benches.
                    </p>
                  </div>
                </div>
              </div>

              {/* Recent Years Summary */}
              <div className="mt-16 bg-white p-8 rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold mb-6 text-center font-montserrat text-brave-gray">Continuing Our Journey</h3>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-lg font-bold mb-3 text-brave-teal">2019-2021</h4>
                    <p className="text-gray-700 mb-4">
                      BRAVE's seventh road trip took place in Kenya, partnering with Samburu Girls Foundation. We transitioned to become truly girl-led, with co-founder India Baird stepping down as director. During COVID, we provided care packages for families and celebrated our 10th anniversary.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-3 text-brave-teal">2022-2024</h4>
                    <p className="text-gray-700 mb-4">
                      Our Senior Leaders represented BRAVE internationally, from Sierra Leone to Los Angeles. We expanded our scholarship programs and welcomed new interns. India Baird ran 646km to raise funds for BRAVE, showcasing our continued commitment to empowering girls.
                    </p>
                  </div>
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
