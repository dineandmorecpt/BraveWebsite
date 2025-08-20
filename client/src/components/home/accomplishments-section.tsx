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


      </div>
    </div>
  );
};

export default AccomplishmentsSection;
