import { ArrowRight } from "lucide-react";
import radicalMeetup1 from "@assets/radical-meetup-1.jpg";
import radicalMeetup2 from "@assets/radical-meetup-2.jpg";
import radicalMeetup3 from "@assets/radical-meetup-3.jpg";
import radicalMeetup4 from "@assets/radical-meetup-4.jpg";
import careerPathwaysImg from "@assets/career-pathways.jpg";
import mentorshipImg from "@assets/mentorship-session.jpg";
import creativeExpressionImg from "@assets/creative-expression.jpg";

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
      title: "After-School Academic Support",
      description: "Our core program provides daily after-school academic support in mathematics, science, languages, and other key subjects. Experienced tutors work with small groups to provide personalized attention and address individual learning needs.",
      image: "https://images.unsplash.com/photo-1522661067900-ab829854a57f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500",
      altText: "Students engaged in collaborative learning in a classroom setting",
      ageGroup: "Grades 8-12",
      featured: true
    },
    {
      title: "Radical Meet Ups",
      description: "Interactive leadership development sessions where girls share experiences, learn from each other, and develop confidence to speak up and lead. These sessions focus on personal growth, educational planning, and building strong peer support networks.",
      image: radicalMeetup1,
      altText: "BRAVE participants in an interactive leadership development session",
      ageGroup: "Ages 13-18",
      featured: true
    },
    {
      title: "Career Pathways",
      description: "Exposing girls to diverse career possibilities through workshops, site visits, and interactions with professionals from various fields.",
      image: careerPathwaysImg,
      altText: "BRAVE participants learning to surf as part of career exploration and outdoor adventure activities",
      ageGroup: "Grades 10-12"
    },
    {
      title: "Big Sister Mentorship",
      description: "Pairing girls with successful women mentors who provide guidance, support, and real-world perspectives on overcoming challenges.",
      image: mentorshipImg,
      altText: "Three BRAVE participants wearing matching BRAVE t-shirts showing sisterhood and peer support",
      ageGroup: "All ages"
    },
    {
      title: "Creative Expression",
      description: "Using art, music, writing, and performance to build confidence, process experiences, and develop creative thinking skills.",
      image: creativeExpressionImg,
      altText: "BRAVE participants engaging in group activities and creative expression during a programme session",
      ageGroup: "All ages"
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
        
        {/* Radical Meet Ups Detailed Section */}
        <div className="mt-16 pt-16">
          <h3 className="text-2xl font-bold mb-8 text-center font-montserrat text-brave-gray">Radical Meet Ups in Action</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="rounded-lg overflow-hidden shadow-lg">
              <img 
                src={radicalMeetup1} 
                alt="BRAVE Radical Meet Up - Small Group Discussion" 
                className="w-full h-48 object-cover"
              />
              <div className="p-4 bg-brave-light-gray">
                <h4 className="font-semibold mb-2">Interactive Learning</h4>
                <p className="text-sm">
                  Small group sessions focused on personal development and educational goals.
                </p>
              </div>
            </div>
            
            <div className="rounded-lg overflow-hidden shadow-lg">
              <img 
                src={radicalMeetup2} 
                alt="BRAVE Radical Meet Up - Leadership Presentation" 
                className="w-full h-48 object-cover"
              />
              <div className="p-4 bg-brave-light-gray">
                <h4 className="font-semibold mb-2">Leadership Development</h4>
                <p className="text-sm">
                  Girls learn to present, facilitate discussions, and lead their peers.
                </p>
              </div>
            </div>
            
            <div className="rounded-lg overflow-hidden shadow-lg">
              <img 
                src={radicalMeetup3} 
                alt="BRAVE Radical Meet Up - Speaking Confidence" 
                className="w-full h-48 object-cover"
              />
              <div className="p-4 bg-brave-light-gray">
                <h4 className="font-semibold mb-2">Public Speaking</h4>
                <p className="text-sm">
                  Building confidence to speak up and share ideas in group settings.
                </p>
              </div>
            </div>
            
            <div className="rounded-lg overflow-hidden shadow-lg">
              <img 
                src={radicalMeetup4} 
                alt="BRAVE Radical Meet Up - Group Celebration" 
                className="w-full h-48 object-cover"
              />
              <div className="p-4 bg-brave-light-gray">
                <h4 className="font-semibold mb-2">Community Building</h4>
                <p className="text-sm">
                  Celebrating achievements and building strong peer support networks.
                </p>
              </div>
            </div>
          </div>
          
          <div className="text-center">
            <p className="text-lg max-w-3xl mx-auto text-gray-600">
              Our Radical Meet Ups bring together girls from different age groups to share experiences, 
              learn from each other, and develop leadership skills in a supportive environment. These 
              sessions focus on personal growth, educational planning, and building confidence to speak up and lead.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrentProgrammesSection;
