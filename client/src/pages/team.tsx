import { Helmet } from 'react-helmet';
import AnimatedIllustration from "@/components/common/animated-illustration";
import auderyPhoto from "@assets/Audery_1754314130005.jpg";
import kellyPhoto from "@assets/kelly-petersen.jpg";
import leeAnnePhoto from "@assets/lee-anne-jenkins.jpg";
import alexisPhoto from "@assets/alexis-brown.jpg";
import katiaPhoto from "@assets/katia-stipinovich.jpg";
import sunePhoto from "@assets/sune-gordon.jpg";
// import lynnDavisPhoto from "@assets/Lynn Davis - Financial Manager_1756284033130.JPG";

// BRAVE team spirit photos
import teamSpirit from "@assets/group-portrait.jpg";
import leadership from "@assets/portrait-1.jpg";

const Team = () => {
  return (
    <>
      <Helmet>
        <title>BRAVE Team | Our Dedicated Staff and Volunteers</title>
        <meta 
          name="description" 
          content="Meet the dedicated team of staff and volunteers behind BRAVE Foundation's mission to empower girls through education."
        />
        <meta property="og:title" content="BRAVE Team | Our Dedicated Staff and Volunteers" />
        <meta property="og:description" content="Meet the dedicated team of staff and volunteers behind BRAVE Foundation's mission to empower girls through education." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://brave-foundation.org/team" />
      </Helmet>
      <div className="relative">
      {/* Hero Section */}
      <div className="bg-brave-light-gray py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-brave-gray mb-6 font-montserrat">Our Team</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Meet the dedicated individuals who make BRAVE's mission possible through leadership, 
            expertise, and unwavering commitment to empowering girls.
          </p>
        </div>
      </div>

      {/* Floating BRAVE team photos */}
      <div className="absolute top-[60vh] right-8 hidden lg:block z-10">
        <AnimatedIllustration 
          src="/attached_assets/generated_images/cartoon_superhero_girl_pose_c31a5d07.png" 
          alt="Cartoon BRAVE team member showing strength and leadership" 
          size="md" 
          animation="celebration"
        />
      </div>
      
      <div className="absolute top-[150vh] left-4 hidden lg:block z-10">
        <AnimatedIllustration 
          src="/attached_assets/generated_images/cartoon_girl_with_computer_a04e3ae0.png" 
          alt="Cartoon BRAVE team member focused on growth and learning" 
          size="sm" 
          animation="dynamic-dance"
        />
      </div>

      {/* Management Committee Section */}
      <div className="py-16 bg-white relative">
        <div className="absolute top-20 left-12 hidden xl:block">
          <AnimatedIllustration 
            src={leadership} 
            alt="BRAVE leadership and empowerment in action" 
            size="sm" 
            animation="excited-bounce"
          />
        </div>
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-montserrat text-brave-gray">
              Management Committee
            </h2>
            
            <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
              {/* India Baird */}
              <div className="bg-brave-light-gray p-8 rounded-lg text-center">
                <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden shadow-lg">
                  <img 
                    src="/attached_assets/IMG_9907_1755854352035.jpeg" 
                    alt="India Baird, Founder, Human Rights Lawyer and Activist" 
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <h3 className="text-2xl font-bold mb-2 font-montserrat text-brave-gray">India Baird</h3>
                <p className="text-lg font-semibold mb-4 text-brave-teal">Founder, Human Rights Lawyer and Activist</p>
                <div className="bg-white p-4 rounded-lg">
                  <p className="text-gray-600 italic">
                    Bio information would be provided here. Please share your bio to complete this section.
                  </p>
                </div>
              </div>
              
              {/* Lynn Davis */}
              <div className="bg-brave-light-gray p-8 rounded-lg text-center">
                <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden shadow-lg">
                  <img 
                    src="/attached_assets/Lynn Davis - Financial Manager_1756284033130.JPG" 
                    alt="Lynn Davis, CA(SA) Financial Director" 
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <h3 className="text-2xl font-bold mb-2 font-montserrat text-brave-gray">Lynn Davis</h3>
                <p className="text-lg font-semibold mb-4 text-brave-teal">CA(SA) Financial Director</p>
                <div className="bg-white p-4 rounded-lg">
                  <p className="text-gray-600 italic">
                    Bio information would be provided here. Please share your bio to complete this section.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="mt-12 text-center">
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Our Management Committee provides strategic oversight and governance to ensure BRAVE 
                continues to fulfill its mission of empowering girls through education and mentorship.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Core Team Section */}
      <div className="py-16 bg-brave-light-gray">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-montserrat text-brave-gray">
              Core Team
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {/* Audrey February */}
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <div className="text-center mb-6">
                  {/* Retro photo album style for circular photos */}
                  <div className="w-52 h-52 mx-auto mb-4 p-2 bg-gradient-to-br from-amber-50 to-yellow-50 rounded-full">
                    <div className="relative w-full h-full">
                      <div className="w-full h-full border-4 border-white rounded-full shadow-inner overflow-hidden">
                        <img 
                          src={auderyPhoto} 
                          alt="Audrey February, Fundraiser and Communications Officer" 
                          className="w-full h-full object-cover object-center filter sepia-[0.05] contrast-105 brightness-95"
                        />
                        <div className="absolute inset-0 bg-gradient-to-br from-amber-200/5 to-yellow-400/3 mix-blend-multiply rounded-full"></div>
                      </div>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-2 font-montserrat text-brave-gray">Audrey February</h3>
                  <p className="text-lg font-semibold text-brave-teal">Fundraiser and Communications Officer</p>
                </div>
                
                <div className="text-left">
                  <p className="text-gray-700 leading-relaxed">
                    My name is Audrey February. I am a helpful, considerate, warm-hearted and friendly person. 
                    I believe in the importance of uplifting young people, particularly girls. I am passionate 
                    about community work as well as the tourism industry. I won the Rise Africa award, which 
                    recognizes Africa's rising stars in the travel industry as part of the We Are Africa 
                    Innovation Awards 2020.
                  </p>
                </div>
              </div>
              
              {/* Kelly Petersen */}
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <div className="text-center mb-6">
                  <img 
                    src={kellyPhoto} 
                    alt="Kelly Petersen, Founding Member, Office and Finance Administrator" 
                    className="w-48 h-48 object-cover object-top rounded-full mx-auto mb-4 shadow-lg"
                  />
                  <h3 className="text-2xl font-bold mb-2 font-montserrat text-brave-gray">Kelly Petersen</h3>
                  <p className="text-lg font-semibold text-brave-teal">Founding Member, Office and Finance Administrator</p>
                </div>
                
                <div className="text-left">
                  <p className="text-gray-700 leading-relaxed">
                    I am a dedicated, organized, and punctual individual and always willing to learn new skills. 
                    I can work well in a team but also on my own as I like to set goals that I know I will achieve. 
                    I enjoy music and food but most of all spending time with my loved ones.
                  </p>
                </div>
              </div>
              
              {/* Lee-Anne Jenkins */}
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <div className="text-center mb-6">
                  <img 
                    src={leeAnnePhoto} 
                    alt="Lee-Anne Jenkins, Founding Member, Programmes and Community Engagement Officer" 
                    className="w-48 h-48 object-cover object-top rounded-full mx-auto mb-4 shadow-lg"
                  />
                  <h3 className="text-2xl font-bold mb-2 font-montserrat text-brave-gray">Lee-Anne Jenkins</h3>
                  <p className="text-lg font-semibold text-brave-teal">Founding Member, Programmes and Community Engagement Officer</p>
                </div>
                
                <div className="text-left">
                  <p className="text-gray-700 leading-relaxed">
                    Lee-Anne is the definition of where you come from does not need to determine where you are going. 
                    I was born and raised in Manenberg, which is a gang ridden community packed with negativity. 
                    I am passionate about children and find myself mentoring a group of young girls weekly. I believe 
                    commitment and participation will open many doors to opportunities of success. Do not let your 
                    circumstance define your destination because you are the driver of your own journey.
                  </p>
                </div>
              </div>
              
              {/* Alexis Brown */}
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <div className="text-center mb-6">
                  <img 
                    src={alexisPhoto} 
                    alt="Alexis Brown, Innovations Officer" 
                    className="w-48 h-48 object-cover object-top rounded-full mx-auto mb-4 shadow-lg"
                  />
                  <h3 className="text-2xl font-bold mb-2 font-montserrat text-brave-gray">Alexis Brown</h3>
                  <p className="text-lg font-semibold text-brave-teal">Innovations Officer</p>
                </div>
                
                <div className="text-left">
                  <p className="text-gray-700 leading-relaxed">
                    I am full of energy and life. A nature lover! I enjoy the ocean and hiking. I believe that if we 
                    give people a safe environment they are able to show up as their authentic self. I believe that 
                    life should be lived and that every moment counts! Believe and trust the process.
                  </p>
                </div>
              </div>
            </div>
            
            {/* Additional Core Team Members */}
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto mt-12">
              {/* Katia Stipinovich */}
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <div className="text-center mb-6">
                  <img 
                    src={katiaPhoto} 
                    alt="Katia Stipinovich, Financial Assistant (Consultant)" 
                    className="w-48 h-48 object-cover object-top rounded-full mx-auto mb-4 shadow-lg"
                  />
                  <h3 className="text-2xl font-bold mb-2 font-montserrat text-brave-gray">Katia Stipinovich</h3>
                  <p className="text-lg font-semibold text-brave-teal">Financial Assistant (Consultant)</p>
                </div>
                
                <div className="text-left">
                  <p className="text-gray-700 leading-relaxed">
                    Katia joined BRAVE at the end of 2019. She holds a CIMA Diploma in Management accounting and a BSC 
                    in Economics and Mathematics from St. Lawrence University. Prior to working with BRAVE she worked 
                    as an accountant and bookkeeper in the Property development, asset management and hospitality 
                    industry for ten years. Outside of work, Katia enjoys exploring the various hiking trails Cape Town has to offer.
                  </p>
                </div>
              </div>
              
              {/* Tiffany Patterson */}
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <div className="text-center mb-6">
                  <div className="w-48 h-48 mx-auto mb-4 bg-brave-teal rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-4xl">TP</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2 font-montserrat text-brave-gray">Tiffany Patterson</h3>
                  <p className="text-lg font-semibold text-brave-teal">Social Worker</p>
                </div>
                
                <div className="text-left">
                  <p className="text-gray-700 leading-relaxed">
                    My name is Tiffany Chante Patterson. I am a qualified Social Worker with a strong passion for youth 
                    empowerment, education, and community development. I have experience supporting children, adolescents, 
                    and families through psychosocial services, group facilitation, and outreach work. At BRAVE Rock Girl, 
                    I am committed to creating safe, inclusive spaces where young people feel heard, supported, and inspired 
                    to reach their full potential.
                  </p>
                </div>
              </div>
              
              {/* Nadia Van Der Westhuizen */}
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <div className="text-center mb-6">
                  <div className="w-48 h-48 mx-auto mb-4 bg-brave-teal rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-4xl">NV</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2 font-montserrat text-brave-gray">Nadia Van Der Westhuizen</h3>
                  <p className="text-lg font-semibold text-brave-teal">Youth Fellow</p>
                </div>
                
                <div className="text-left">
                  <p className="text-gray-700 leading-relaxed">
                    My name is Nadia Van Der Westhuizen. I am a Mental Health Facilitator at BRAVE Rock Girl. I aim to 
                    create safe, supportive spaces where girls can find their voice, build inner strength, and make 
                    empowered choices. Through creative and engaging workshops, I help young people navigate life's 
                    challenges with confidence and compassion. I am committed to walking alongside the girls as they 
                    grow into bold, BRAVE leaders of change.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Part-Time Staff Section */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-montserrat text-brave-gray">
              Part-Time Staff
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {/* Sune Gordon */}
              <div className="bg-white p-8 rounded-lg shadow-lg border border-gray-100">
                <div className="text-center mb-6">
                  <img 
                    src={sunePhoto} 
                    alt="Sune Gordon, Senior Leader" 
                    className="w-48 h-48 object-cover object-top rounded-full mx-auto mb-4 shadow-lg"
                  />
                  <h3 className="text-2xl font-bold mb-2 font-montserrat text-brave-gray">Sune Gordon</h3>
                  <p className="text-lg font-semibold text-brave-teal">Senior Leader</p>
                </div>
              </div>
              
              {/* Dominique Fortune */}
              <div className="bg-white p-8 rounded-lg shadow-lg border border-gray-100">
                <div className="text-center mb-6">
                  <div className="w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden shadow-lg">
                    <img 
                      src="/attached_assets/IMG_1483_1754904353420.JPG" 
                      alt="Dominique Fortune, Senior Leader" 
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <h3 className="text-2xl font-bold mb-2 font-montserrat text-brave-gray">Dominique Fortune</h3>
                  <p className="text-lg font-semibold text-brave-teal">Senior Leader</p>
                </div>
              </div>
              
              {/* Shaina Kemp */}
              <div className="bg-white p-8 rounded-lg shadow-lg border border-gray-100">
                <div className="text-center mb-6">
                  <div className="w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden shadow-lg">
                    <img 
                      src="/attached_assets/IMG_1419_1754904198972.JPG" 
                      alt="Shaina Kemp" 
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <h3 className="text-2xl font-bold mb-2 font-montserrat text-brave-gray">Shaina Kemp</h3>
                  <p className="text-lg font-semibold text-brave-teal">Senior Leader</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Current Funders Section */}
      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-montserrat text-brave-gray">
              Current Funders
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {[
                'Charlize Theron Africa Outreach Project',
                'Empower',
                'Even Ground',
                'Table Mountain Fund',
                'Uthando SA',
                'Escape+Explore',
                'Ubuntu Beanies',
                'Individual Donors',
                'Rockefeller Philanthropy Advisors'
              ].map((funder, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md border border-gray-100 text-center hover:shadow-lg transition-shadow">
                  <h3 className="text-sm md:text-base font-semibold text-brave-gray leading-tight">
                    {funder}
                  </h3>
                </div>
              ))}
            </div>
            
            <div className="text-center mt-12">
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                We are grateful for the support of our funders who make our mission possible. 
                Their commitment to empowering girls and young women helps us create lasting change in our communities.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Concluded Funders Section */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-montserrat text-brave-gray">
              Concluded Funders
            </h2>
            
            <div className="flex justify-center">
              <div className="bg-gray-50 p-6 rounded-lg shadow-md border border-gray-200 text-center max-w-sm">
                <h3 className="text-base font-semibold text-brave-gray">
                  Abercrombie & Kent Philanthropy
                </h3>
              </div>
            </div>
            
            <div className="text-center mt-8">
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                We extend our heartfelt gratitude to our past funders whose support helped establish and grow our programs. 
                Their contributions continue to impact the lives of the girls we serve.
              </p>
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
};

export default Team;
