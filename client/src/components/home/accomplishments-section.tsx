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
    <div className="py-16 bg-gradient-to-br from-brave-light-gray to-gray-100 relative overflow-hidden">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-32 h-32 border-2 border-brave-teal rounded-full"></div>
        <div className="absolute bottom-32 right-32 w-24 h-24 border-2 border-brave-orange rounded-full"></div>
        <div className="absolute top-1/2 left-1/3 w-16 h-16 border border-brave-teal rotate-45"></div>
      </div>
      
      <div className="container mx-auto px-4 relative">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center font-montserrat text-brave-gray relative">
          Accomplishments
          <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-brave-teal via-brave-orange to-brave-teal rounded-full"></div>
        </h2>
        
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {accomplishments.slice(0, 3).map((item, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl p-8 text-center transform hover:scale-105 transition-all duration-300 border border-gray-100 group">
              <div className="text-5xl font-bold bg-gradient-to-r from-brave-teal to-brave-teal-dark bg-clip-text text-transparent mb-4 group-hover:scale-110 transition-transform">{item.number}</div>
              <h3 className="text-xl font-semibold mb-4 font-montserrat text-brave-gray group-hover:text-brave-teal transition-colors">{item.title}</h3>
              <p className="text-gray-600 group-hover:text-gray-700 transition-colors">{item.description}</p>
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-br from-brave-orange to-brave-teal rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          ))}
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {accomplishments.slice(3).map((item, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl p-8 text-center transform hover:scale-105 transition-all duration-300 border border-gray-100 group">
              <div className="text-5xl font-bold bg-gradient-to-r from-brave-teal to-brave-teal-dark bg-clip-text text-transparent mb-4 group-hover:scale-110 transition-transform">{item.number}</div>
              <h3 className="text-xl font-semibold mb-4 font-montserrat text-brave-gray group-hover:text-brave-teal transition-colors">{item.title}</h3>
              <p className="text-gray-600 group-hover:text-gray-700 transition-colors">{item.description}</p>
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-br from-brave-orange to-brave-teal rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default AccomplishmentsSection;
