import { ArrowRight } from "lucide-react";
import radicalMeetup1 from "@assets/radical-meetup-1.jpg";
import radicalMeetup2 from "@assets/radical-meetup-2.jpg";
import radicalMeetup3 from "@assets/radical-meetup-3.jpg";
import radicalMeetup4 from "@assets/radical-meetup-4.jpg";
import careerPathwaysImg from "@assets/career-pathways.jpg";
import mentorshipImg from "@assets/mentorship-session.jpg";
import creativeExpressionImg from "@assets/creative-expression.jpg";
import academicSupportImg from "@assets/academic-support-group.jpg";

interface Programme {
  title: string;
  description: string;
  image: string;
  altText: string;
  ageGroup: string;
  featured?: boolean;
}

const CurrentProgrammesSection = () => {
  const programmes: Programme[] = [
    {
      title: "Radical Meet-Ups",
      description: "Friday afternoon sessions featuring career talks by guest speakers, educational workshops focused on social issues including SRHR, ending gender-based violence and discrimination, and climate justice. Includes community conversations, monitoring and evaluation, story-telling to deepen self-knowledge, and capacitar work.",
      image: radicalMeetup1,
      altText: "BRAVE participants in an interactive leadership development session",
      ageGroup: "96 Junior Girls",
      featured: true
    },
    {
      title: "Microadventures & Activity Clubs",
      description: "Exposing Junior Girls to new experiences through outdoor adventures, cultural history and art activities, and Healthy Mind, Healthy Body Activity Clubs like dancing. Coding workshops introduce girls to the digital world.",
      image: careerPathwaysImg,
      altText: "BRAVE participants learning to surf as part of career exploration and outdoor adventure activities",
      ageGroup: "All ages",
      featured: true
    },
    {
      title: "Mental Health Support",
      description: "Offering counselling sessions, therapeutic support groups for girls and caregivers, monthly Wellness Pop-up Sessions at schools for youth to meet and debrief, and providing referrals and reports as needed.",
      image: mentorshipImg,
      altText: "Three BRAVE participants wearing matching BRAVE t-shirts showing sisterhood and peer support",
      ageGroup: "All ages"
    },
    {
      title: "Social Media Production",
      description: "Facilitating writing and filming short projects by the girls, some taking place during events and at Radical Meet-Ups, giving girls opportunities to express themselves and have their voices heard.",
      image: creativeExpressionImg,
      altText: "BRAVE participants engaging in group activities and creative expression during a programme session",
      ageGroup: "All ages"
    },
    {
      title: "Junior Girls Council",
      description: "Leadership training including monthly educational workshops, at least two opportunities per year to attend relevant events outside the community, 2-day leadership training, and opportunities to support Senior Leaders.",
      image: academicSupportImg,
      altText: "BRAVE programme participants and mentors in matching BRAVE t-shirts showcasing the supportive academic community",
      ageGroup: "Council Members"
    },
    {
      title: "Care Packages & Education Support",
      description: "Providing school supplies and shoes, helping girls return to school after dropping out, regular sanitary towel distribution, toiletries for sleepover activities, compassionate support and grocery packs during family loss, career talks, and assistance with post-matric applications.",
      image: radicalMeetup2,
      altText: "BRAVE participants in supportive community environment",
      ageGroup: "All participants"
    },
    {
      title: "Parent Engagement",
      description: "Four quarterly parent engagements: large meetings to present activities and allow girls to share their work, M&E sessions with parents, group-specific parent meetings, and wellness mornings for parents.",
      image: radicalMeetup3,
      altText: "BRAVE community including parents and families",
      ageGroup: "Parents & Families"
    }
  ];

  const featuredProgrammes = programmes.filter(program => program.featured);
  const regularProgrammes = programmes.filter(program => !program.featured);

  return (
    <div className="py-16 bg-brave-light-gray">
      <div className="container mx-auto px-4">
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
                className="w-full h-60 object-cover"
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
                  <button className="text-brave-teal hover:text-brave-teal-dark font-semibold flex items-center">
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
                  <button className="text-brave-teal hover:text-brave-teal-dark font-semibold text-sm">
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
                className="w-full h-48 object-cover"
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
                className="w-full h-48 object-cover"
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
                className="w-full h-48 object-cover"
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
                className="w-full h-48 object-cover"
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
    </div>
  );
};

export default CurrentProgrammesSection;
