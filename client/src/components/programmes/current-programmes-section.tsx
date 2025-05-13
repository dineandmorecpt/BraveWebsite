import { ArrowRight } from "lucide-react";

interface Programme {
  title: string;
  description: string;
  image: string;
  ageGroup: string;
  featured?: boolean;
}

const CurrentProgrammesSection = () => {
  const programmes: Programme[] = [
    {
      title: "After-School Academic Support",
      description: "Our core program provides daily after-school academic support in mathematics, science, languages, and other key subjects. Experienced tutors work with small groups to provide personalized attention and address individual learning needs.",
      image: "https://images.unsplash.com/photo-1522661067900-ab829854a57f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500",
      ageGroup: "Grades 8-12",
      featured: true
    },
    {
      title: "Girls Lead Programme",
      description: "This program focuses on developing leadership skills, self-confidence, and personal agency. Through workshops, team projects, and community service, girls learn to advocate for themselves and others while making positive contributions.",
      image: "https://images.unsplash.com/photo-1546779643-333b9f83e1a3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500",
      ageGroup: "Ages 13-18",
      featured: true
    },
    {
      title: "Career Pathways",
      description: "Exposing girls to diverse career possibilities through workshops, site visits, and interactions with professionals from various fields.",
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500",
      ageGroup: "Grades 10-12"
    },
    {
      title: "Big Sister Mentorship",
      description: "Pairing girls with successful women mentors who provide guidance, support, and real-world perspectives on overcoming challenges.",
      image: "https://images.unsplash.com/photo-1543269865-cbf427effbad?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500",
      ageGroup: "All ages"
    },
    {
      title: "Creative Expression",
      description: "Using art, music, writing, and performance to build confidence, process experiences, and develop creative thinking skills.",
      image: "https://images.unsplash.com/photo-1460518451285-97b6aa326961?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500",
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
                alt={programme.title}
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
                alt={programme.title}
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
      </div>
    </div>
  );
};

export default CurrentProgrammesSection;
