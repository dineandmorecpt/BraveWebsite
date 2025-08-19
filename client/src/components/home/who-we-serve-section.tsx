const WhoWeServeSection = () => {
  return (
    <div id="who-we-serve" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center font-montserrat text-brave-gray">
          Who We Serve
        </h2>
        <div className="max-w-4xl mx-auto">
          <p className="text-lg leading-relaxed text-center mb-8">
            BRAVE Rock Girl serves young women and girls in communities where they face significant challenges. We focus on creating safe spaces and opportunities for leadership development, education, and advocacy.
          </p>
          <p className="text-center text-brave-teal font-medium mb-12">
            Our programs are designed to empower the next generation of female leaders
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto bg-brave-light-gray p-8 rounded-lg mt-12">
          <blockquote className="text-2xl italic text-center text-brave-gray">
            "When we invest in women and girls, we are investing in the people who invest in everyone else."
            <footer className="text-right text-brave-teal mt-4 font-semibold">— Melinda Gates</footer>
          </blockquote>
        </div>

      </div>
    </div>
  );
};

export default WhoWeServeSection;
