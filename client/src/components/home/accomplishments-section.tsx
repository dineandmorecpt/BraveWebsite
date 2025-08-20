import successImage from "@assets/generated_images/Girls_celebrating_success_fa0ab6ce.png";
import mentorshipImage from "@assets/generated_images/Mentorship_session_0aa87cf2.png";
import AnimatedImage from "@/components/ui/animated-image";

const AccomplishmentsSection = () => {
  const accomplishments = [
    {
      number: "500+",
      title: "Girls Supported",
      description: "Since our founding, we've provided educational support and mentorship to over 500 girls in Manenberg."
    },
    {
      number: "95%",
      title: "Graduation Rate",
      description: "95% of girls in our programs complete their secondary education, compared to the local average of 65%."
    },
    {
      number: "80%",
      title: "Higher Education",
      description: "80% of our program graduates pursue further education or vocational training after secondary school."
    },
    {
      number: "25",
      title: "Community Partners",
      description: "We've built strong relationships with 25 local organizations to expand opportunities for our girls."
    },
    {
      number: "12",
      title: "Annual Programs",
      description: "We run 12 specialized educational and development programs throughout the year."
    },
    {
      number: "100%",
      title: "Community Focused",
      description: "All our programs are designed with and for the Manenberg community, ensuring relevance and impact."
    }
  ];

  return (
    <div className="py-16 bg-brave-light-gray">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center font-montserrat text-brave-gray">
          Accomplishments
        </h2>
        
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {accomplishments.slice(0, 3).map((item, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-8 text-center">
              <div className="text-5xl font-bold text-brave-teal mb-4">{item.number}</div>
              <h3 className="text-xl font-semibold mb-4 font-montserrat">{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {accomplishments.slice(3).map((item, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-8 text-center">
              <div className="text-5xl font-bold text-brave-teal mb-4">{item.number}</div>
              <h3 className="text-xl font-semibold mb-4 font-montserrat">{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>

        {/* Animated images showcasing accomplishments */}
        <div className="grid md:grid-cols-2 gap-12 mt-16">
          <div className="text-center">
            <div className="rounded-lg overflow-hidden shadow-xl mb-6">
              <AnimatedImage
                src={successImage}
                alt="BRAVE girls celebrating their achievements and success"
                animationType="scaleIn"
                delay={0.2}
                className="w-full h-64 object-cover"
              />
            </div>
            <h3 className="text-xl font-bold mb-3 font-montserrat text-brave-gray">Celebrating Success</h3>
            <p className="text-gray-600">
              Recognition ceremonies and achievement celebrations that honor the growth and accomplishments of our participants.
            </p>
          </div>
          
          <div className="text-center">
            <div className="rounded-lg overflow-hidden shadow-xl mb-6">
              <AnimatedImage
                src={mentorshipImage}
                alt="Mentorship sessions guiding girls towards their goals"
                animationType="float"
                delay={0.4}
                className="w-full h-64 object-cover"
              />
            </div>
            <h3 className="text-xl font-bold mb-3 font-montserrat text-brave-gray">Mentorship Impact</h3>
            <p className="text-gray-600">
              One-on-one guidance sessions where experienced mentors help girls set goals and develop confidence.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccomplishmentsSection;
