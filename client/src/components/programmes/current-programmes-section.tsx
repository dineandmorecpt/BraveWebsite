import { ArrowRight, X } from "lucide-react";
import { useState } from 'react';
import radicalMeetup1 from "@assets/radical-meetup-1.jpg";
import radicalMeetup2 from "@assets/radical-meetup-2.jpg";
import radicalMeetup3 from "@assets/radical-meetup-3.jpg";
import radicalMeetup4 from "@assets/radical-meetup-4.jpg";
import careerPathwaysImg from "@assets/career-pathways.jpg";
import mentorshipImg from "@assets/mentorship-session.jpg";
import creativeExpressionImg from "@assets/creative-expression.jpg";
import academicSupportImg from "@assets/academic-support-group.jpg";
import programsHeaderImg from "@assets/image_1756207190390.png";

interface Programme {
  title: string;
  description: string;
  image: string;
  altText: string;
  ageGroup: string;
  featured?: boolean;
  detailedInfo?: string;
}

const CurrentProgrammesSection = () => {
  const [selectedProgramme, setSelectedProgramme] = useState<Programme | null>(null);

  const programmes: Programme[] = [
    {
      title: "Radical Meet-Ups",
      description: "Friday afternoon sessions featuring career talks by guest speakers, educational workshops focused on social issues including SRHR, ending gender-based violence and discrimination, and climate justice. Includes community conversations, monitoring and evaluation, story-telling to deepen self-knowledge, and capacitar work.",
      image: radicalMeetup1,
      altText: "BRAVE participants in an interactive leadership development session",
      ageGroup: "96 Junior Girls",
      featured: true,
      detailedInfo: "Our flagship weekly programme brings together girls aged 12-18 every Friday afternoon for transformative sessions. These meetings combine career inspiration through guest speakers from diverse fields, comprehensive workshops on critical social issues, and personal development activities. Topics include sexual and reproductive health rights, gender-based violence prevention, climate justice, and leadership skills. Each session creates a safe space for open dialogue, storytelling, and building sisterhood among participants."
    },
    {
      title: "Microadventures & Activity Clubs",
      description: "Exposing Junior Girls to new experiences through outdoor adventures, cultural history and art activities, and Healthy Mind, Healthy Body Activity Clubs like dancing. Coding workshops introduce girls to the digital world.",
      image: careerPathwaysImg,
      altText: "BRAVE participants learning to surf as part of career exploration and outdoor adventure activities",
      ageGroup: "All ages",
      featured: true,
      detailedInfo: "Our adventure-based learning programme expands horizons through experiential activities. Participants engage in outdoor adventures including hiking, surfing, and nature exploration that build confidence and resilience. Cultural activities connect girls to their heritage through art, history, and storytelling. Our 'Healthy Mind, Healthy Body' clubs include dance, fitness, and wellness activities. Digital literacy workshops introduce coding and technology skills, preparing girls for future opportunities in the digital economy."
    },
    {
      title: "Mental Health Support",
      description: "Offering counselling sessions, therapeutic support groups for girls and caregivers, monthly Wellness Pop-up Sessions at schools for youth to meet and debrief, and providing referrals and reports as needed.",
      image: mentorshipImg,
      altText: "Three BRAVE participants wearing matching BRAVE t-shirts showing sisterhood and peer support",
      ageGroup: "All ages",
      detailedInfo: "Our comprehensive mental health programme provides crucial support through individual counselling sessions, group therapy, and family support services. Monthly Wellness Pop-up Sessions in schools create accessible mental health resources. Our trained facilitators offer crisis intervention, trauma-informed care, and ongoing therapeutic support. We maintain partnerships with local mental health professionals for specialized referrals and ensure holistic wellbeing for all participants."
    },
    {
      title: "Social Media Production",
      description: "Facilitating writing and filming short projects by the girls, some taking place during events and at Radical Meet-Ups, giving girls opportunities to express themselves and have their voices heard.",
      image: creativeExpressionImg,
      altText: "BRAVE participants engaging in group activities and creative expression during a programme session",
      ageGroup: "All ages",
      detailedInfo: "Our digital storytelling programme empowers girls to become content creators and storytellers. Participants learn video production, writing, and digital media skills while creating authentic content about their experiences. Projects range from short documentaries about community issues to personal stories of growth and empowerment. These productions provide platforms for girls' voices to reach wider audiences and create positive representation of their communities."
    },
    {
      title: "Junior Girls Council",
      description: "Leadership training including monthly educational workshops, at least two opportunities per year to attend relevant events outside the community, 2-day leadership training, and opportunities to support Senior Leaders.",
      image: academicSupportImg,
      altText: "BRAVE programme participants and mentors in matching BRAVE t-shirts showcasing the supportive academic community",
      ageGroup: "Council Members",
      detailedInfo: "Our premier leadership development programme identifies and nurtures emerging leaders among programme participants. Council members receive intensive training in leadership skills, project management, and community organizing. They participate in external conferences and events, gaining exposure to broader networks and opportunities. The programme includes mentorship opportunities where council members support newer participants, creating a peer leadership model that strengthens the entire BRAVE community."
    },
    {
      title: "Care Packages & Education Support",
      description: "Providing school supplies and shoes, helping girls return to school after dropping out, regular sanitary towel distribution, toiletries for sleepover activities, compassionate support and grocery packs during family loss, career talks, and assistance with post-matric applications.",
      image: radicalMeetup2,
      altText: "BRAVE participants in supportive community environment",
      ageGroup: "All participants",
      detailedInfo: "Our comprehensive support programme addresses practical barriers to education and participation. We provide essential school supplies, uniforms, and shoes to ensure girls can attend school with dignity. Our period poverty initiative includes regular sanitary product distribution and education. During times of family crisis, we offer grocery packs and emotional support. Our education support extends to career guidance counseling and assistance with post-secondary applications, ensuring girls have pathways to continue their education beyond high school."
    },
    {
      title: "Parent Engagement",
      description: "Four quarterly parent engagements: large meetings to present activities and allow girls to share their work, M&E sessions with parents, group-specific parent meetings, and wellness mornings for parents.",
      image: radicalMeetup3,
      altText: "BRAVE community including parents and families",
      ageGroup: "Parents & Families",
      detailedInfo: "Our family-centered approach recognizes that lasting change requires community support. Quarterly engagement sessions bring families together to celebrate girls' achievements and understand programme impact. Parents participate in monitoring and evaluation processes, providing feedback that shapes our work. Group-specific meetings address unique needs of different age groups and programme components. Wellness mornings for parents focus on their own self-care and provide support networks, recognizing that empowered parents raise empowered daughters."
    }
  ];

  const featuredProgrammes = programmes.filter(program => program.featured);
  const regularProgrammes = programmes.filter(program => !program.featured);

  return (
    <div className="py-16 bg-brave-light-gray">
      <div className="container mx-auto px-4">
        {/* Programs Header Image */}
        <div className="flex justify-center mb-8">
          <img 
            src="/attached_assets/generated_images/Educational_empowerment_illustration_3afacf20.png" 
            alt="BRAVE programmes illustration showing diverse young women engaged in educational activities and empowerment"
            className="max-w-lg w-full h-auto rounded-lg shadow-md animate-float"
            style={{ 
              imageRendering: 'auto',
              filter: 'none',
              backfaceVisibility: 'hidden',
              transform: 'translateZ(0)',
              maxWidth: '500px'
            }}
          />
        </div>
        
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center font-montserrat text-brave-gray">
          Current Programmes
        </h2>
        
        {/* Featured Programmes (larger cards) */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {featuredProgrammes.map((programme, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
              <img 
                src={programme.image}
                alt={programme.altText}
                className="w-full h-60 object-cover object-top"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-4 font-montserrat text-brave-gray">{programme.title}</h3>
                <p className="text-lg mb-4">
                  {programme.description}
                </p>
                <div className="mt-4 flex justify-between items-center">
                  <span className="text-sm bg-brave-teal text-white py-1 px-3 rounded-full">
                    {programme.ageGroup}
                  </span>
                  <button 
                    onClick={() => setSelectedProgramme(programme)}
                    className="text-brave-teal hover:text-brave-teal-dark font-semibold flex items-center"
                  >
                    Learn More <ArrowRight className="ml-1 h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Regular Programmes (smaller cards) */}
        <div className="grid md:grid-cols-3 gap-8">
          {regularProgrammes.map((programme, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
              <img 
                src={programme.image}
                alt={programme.altText}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-4 font-montserrat text-brave-gray">{programme.title}</h3>
                <p className="mb-4">
                  {programme.description}
                </p>
                <div className="mt-4 flex justify-between items-center">
                  <span className="text-sm bg-brave-teal text-white py-1 px-3 rounded-full">
                    {programme.ageGroup}
                  </span>
                  <button 
                    onClick={() => setSelectedProgramme(programme)}
                    className="text-brave-teal hover:text-brave-teal-dark font-semibold text-sm"
                  >
                    Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Programme Outcomes Section */}
        <div className="mt-16 pt-16">
          <h3 className="text-2xl font-bold mb-8 text-center font-montserrat text-brave-gray">Programme Outcomes</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="rounded-lg overflow-hidden shadow-lg">
              <img 
                src={radicalMeetup1} 
                alt="BRAVE girls producing social media content" 
                className="w-full h-48 object-cover object-top"
              />
              <div className="p-4 bg-brave-light-gray">
                <h4 className="font-semibold mb-2">Voice & Expression</h4>
                <p className="text-sm">
                  Girls produce social media content and have opportunities to express themselves, leading to their voices being heard.
                </p>
              </div>
            </div>
            
            <div className="rounded-lg overflow-hidden shadow-lg">
              <img 
                src={radicalMeetup2} 
                alt="BRAVE girls developing knowledge and skills" 
                className="w-full h-48 object-cover object-top"
              />
              <div className="p-4 bg-brave-light-gray">
                <h4 className="font-semibold mb-2">Knowledge & Skills</h4>
                <p className="text-sm">
                  Girls gain increased knowledge of SRHR and develop personal skills, practicing self-healing tools and positive health practices.
                </p>
              </div>
            </div>
            
            <div className="rounded-lg overflow-hidden shadow-lg">
              <img 
                src={radicalMeetup3} 
                alt="BRAVE girls accessing new opportunities" 
                className="w-full h-48 object-cover object-top"
              />
              <div className="p-4 bg-brave-light-gray">
                <h4 className="font-semibold mb-2">New Opportunities</h4>
                <p className="text-sm">
                  Access to new experiences, positive role models, safe spaces, and school supplies that support educational success.
                </p>
              </div>
            </div>
            
            <div className="rounded-lg overflow-hidden shadow-lg">
              <img 
                src={radicalMeetup4} 
                alt="BRAVE girls in supportive sisterhood" 
                className="w-full h-48 object-cover object-top"
              />
              <div className="p-4 bg-brave-light-gray">
                <h4 className="font-semibold mb-2">Sisterhood & Support</h4>
                <p className="text-sm">
                  Building strong sisterhood connections and support networks that provide ongoing encouragement and community.
                </p>
              </div>
            </div>
          </div>
          
          <div className="text-center">
            <p className="text-lg max-w-3xl mx-auto text-gray-600">
              Through these activities, on a short- and medium-term level, girls develop increased resilience, 
              self-esteem, and agency to advocate for girls' rights. The programme creates lasting impact 
              through comprehensive support, sisterhood, and opportunities for personal growth and leadership.
            </p>
          </div>
        </div>
      </div>

      {/* Modal for detailed programme information */}
      {selectedProgramme && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-center">
              <h3 className="text-2xl font-bold font-montserrat text-brave-gray">
                {selectedProgramme.title}
              </h3>
              <button
                onClick={() => setSelectedProgramme(null)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="p-6">
              <img 
                src={selectedProgramme.image}
                alt={selectedProgramme.altText}
                className="w-full h-48 object-cover rounded-lg mb-6"
              />
              
              <div className="mb-4">
                <span className="inline-block bg-brave-teal text-white py-2 px-4 rounded-full text-sm font-medium">
                  {selectedProgramme.ageGroup}
                </span>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="text-lg font-semibold mb-2 text-brave-gray">Overview</h4>
                  <p className="text-gray-700 leading-relaxed">
                    {selectedProgramme.description}
                  </p>
                </div>
                
                {selectedProgramme.detailedInfo && (
                  <div>
                    <h4 className="text-lg font-semibold mb-2 text-brave-gray">Detailed Information</h4>
                    <p className="text-gray-700 leading-relaxed">
                      {selectedProgramme.detailedInfo}
                    </p>
                  </div>
                )}
              </div>
              
              <div className="mt-6 pt-4 border-t border-gray-200">
                <button
                  onClick={() => setSelectedProgramme(null)}
                  className="bg-brave-teal hover:bg-brave-teal-dark text-white font-bold py-3 px-6 rounded-full transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CurrentProgrammesSection;
