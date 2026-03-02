import { Helmet } from 'react-helmet';
import auderyPhoto from "@assets/Audery_profile_1772434981615.jpeg";
import kellyPhoto from "@assets/kelly-petersen.jpg";
import leeAnnePhoto from "@assets/lee-anne-jenkins.jpg";
import alexisPhoto from "@assets/alexis-brown.jpg";
import katiaPhoto from "@assets/katia-stipinovich.jpg";
import tiffanyPhoto from "@assets/Tiffany _1757061184456.jpg";
// import nadiaPhoto from "@assets/Nadia-1_1757061322276.JPG"; // Using public path due to uppercase JPG extension
const nadiaPhoto = "/attached_assets/Nadia-1_1757061322276.JPG";
import sunePhoto from "@assets/sune-gordon.jpg";
import teamBgImg from "@assets/table-mountain-hikers-786x516_1772005306452.jpg";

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
      <div className="relative py-24" style={{ backgroundImage: `url(${teamBgImg})`, backgroundSize: 'cover', backgroundPosition: 'center top' }}>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 font-montserrat">Our Team</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Meet the dedicated individuals who make BRAVE's mission possible through leadership, 
            expertise, and unwavering commitment to empowering girls.
          </p>
        </div>
      </div>



      {/* Management Committee Section */}
      <div className="py-16 bg-white">{/* removed relative class since no absolute positioned content */}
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
                <div className="bg-white p-4 rounded-lg text-left">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    India Baird is a human rights lawyer, social entrepreneur, and founder of BRAVE Rock Girl, an award-winning organization empowering young women and girls to lead change in their communities. Her career spans over three decades advocating for children's and women's rights across Africa, South America, and the United States.
                  </p>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    A graduate of the University of Mississippi and Emory Law School, following a brief stint as a corporate lawyer, India found her passion at the University of the Western Cape alongside members of South Africa's Constitutional Committee, leading a campaign that freed over 3,000 children from adult prisons and helping youth write the Children's Charter. She later co-founded the Children's Rights Division at Human Rights Watch and established the Bureau of Justice Assistance (BJA), a partnership between the South African Ministry of Justice and the Vera Institute of Justice, working alongside ministers and community members to reform the criminal justice system in post-apartheid South Africa. India and her team at BJA designed South Africa's Thuthuzela Care Centres for survivors of gender-based violence that has been adopted by countries across Africa. India has consulted to numerous international organizations, including Open Society Justice Initiative, Open Society Foundation, USAID, and others.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    India has served on numerous boards, including the Children's Radio Foundation, Grassroot Soccer, Cape Leopard Trust, and the Beaverkill Mountain Club. A passionate ultra-trail runner, she co-created the Serengeti Girls Run in partnership with Singita and continues to build lasting partnerships for BRAVE with leaders in the design, art, business, conservation and tourism industries. India has been married to Peter Baird for 31 years and they raised two children, Zola and Tallulah in South Africa. India now splits her time between South Africa, the United States and Europe.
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
                <div className="bg-white p-4 rounded-lg text-left">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Lynn is a registered Chartered Accountant (CA(SA)) with the South African Institute of Chartered Accountants and completed her articles at EY. She has over three decades of extensive experience in the finance sector.
                  </p>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    After qualifying, Lynn joined Oceana Fishing Group's Internal Audit Division before advancing to the role of Group Accountant. She subsequently moved to Santam Limited as Head of Internal Audit, where she led the implementation of risk-based audit processes for six and a half years. During her tenure at Santam, she was also elected Trustee of the Santam Pension Fund and served as Chairman of the Transformation Committee.
                  </p>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    In November 2007, Lynn was recruited by Dubai World Africa (UAE) to establish their Finance Department overseeing investments across South Africa and East Africa. Her responsibilities included managing finance and internal audit for investments spanning retail, hospitality, and game reserves, as well as playing a key role during major restructurings and exits.
                  </p>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    <span className="font-semibold">Current governance roles include:</span> Brave Rock Girl Financial Director, Inchcape Fishing Non-Executive Director, National Sea Rescue of SA (NSRI) Board Member and Chair of Audit & Risk Committee, Mitomeni River Lodge Board Director, Paediatric-Adolescent Treatment Africa (PATA) Board Director, Bishops Diocesan College Council Member and Finance Committee Member, Western Province Athletics Board Member & Financial Officer, and Atlantic Athletics Running Club Committee Member and Treasurer.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    An accomplished runner, Lynn remains an active competitive runner, often securing podium finishes in her age category. Her achievements feature four complete Comrades Marathons, eleven Two Oceans Ultra Marathons, and numerous additional races. Lynn is married and has two children.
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
              Board Team
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {/* Audrey February */}
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <div className="text-center mb-6">
                  <img 
                    src={auderyPhoto} 
                    alt="Audrey February, Fundraiser and Communications Officer" 
                    className="w-48 h-48 object-cover object-top rounded-full mx-auto mb-4 shadow-lg"
                  />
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
                  <img 
                    src={tiffanyPhoto} 
                    alt="Tiffany Patterson, Social Worker" 
                    className="w-48 h-48 object-cover object-top rounded-full mx-auto mb-4 shadow-lg"
                  />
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
                  <img 
                    src={nadiaPhoto} 
                    alt="Nadia Van Der Westhuizen, Youth Fellow" 
                    className="w-48 h-48 object-cover object-top rounded-full mx-auto mb-4 shadow-lg"
                  />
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
              Intern Staff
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
              Brave Supporters
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {[
                { type: 'image', content: '/attached_assets/12750328_560565650791730_29972288_a_1757066520432.jpg', alt: 'Charlize Theron Africa Outreach Project Logo' },
                { type: 'image', content: '/attached_assets/52179410_2327492737524674_2353930755844866048_n_1757073896229.jpg', alt: 'Empower Logo' },
                { type: 'image', content: '/attached_assets/evenground_logo_dark_retina_1757073719351.png', alt: 'Even Ground Logo' },
                { type: 'image', content: '/attached_assets/52944436_2072731386180975_1102095896713101312_n_1757065925354.jpg', alt: 'Table Mountain Fund Logo' },
                { type: 'image', content: '/attached_assets/481582417_644181591534660_1033934820774541324_n_1757066725095.jpg', alt: 'Uthando SA Logo' },
                { type: 'image', content: '/attached_assets/255234121_314693153820184_2193348130674173449_n_1757066888060.jpg', alt: 'Escape+Explore Logo' },
                { type: 'image', content: '/attached_assets/375526752_993152325164200_4502773232752433677_n_1757064622713.jpg', alt: 'Ubuntu Beanies Logo' },
                { type: 'text', content: 'Individual Donors' },
                { type: 'image', content: '/attached_assets/399705299_3771475453085244_1460324122443236543_n_1757067078571.jpg', alt: 'Rockefeller Philanthropy Advisors Logo' }
              ].map((funder, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md border border-gray-100 text-center hover:shadow-lg transition-shadow">
                  {funder.type === 'text' ? (
                    <h3 className="text-sm md:text-base font-semibold text-brave-gray leading-tight">
                      {funder.content}
                    </h3>
                  ) : (
                    <div className="flex flex-col items-center justify-center">
                      <div className="flex items-center justify-center h-16 mb-2">
                        <img 
                          src={funder.content} 
                          alt={funder.alt} 
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                      <h3 className="text-sm md:text-base font-semibold text-brave-gray leading-tight">
                        {funder.alt === 'Ubuntu Beanies Logo' ? 'Ubuntu Beanies' : 
                         funder.alt === 'Table Mountain Fund Logo' ? 'Table Mountain Fund' : 
                         funder.alt === 'Uthando SA Logo' ? 'Uthando SA' :
                         funder.alt === 'Escape+Explore Logo' ? 'Escape+Explore' :
                         funder.alt === 'Even Ground Logo' ? 'Even Ground' :
                         funder.alt === 'Empower Logo' ? 'Empower' :
                         funder.alt === 'Rockefeller Philanthropy Advisors Logo' ? 'Rockefeller Philanthropy Advisors' :
                         'Charlize Theron Africa Outreach Project'}
                      </h3>
                    </div>
                  )}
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
