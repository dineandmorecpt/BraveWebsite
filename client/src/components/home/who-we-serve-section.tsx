const WhoWeServeSection = () => {
  return (
    <div id="who-we-serve" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center font-montserrat text-brave-gray">
          <span className="text-sa-green">Abantu</span> We Serve
        </h2>
        <div className="max-w-4xl mx-auto">
          <p className="text-lg leading-relaxed text-center mb-8">
            Young women and girls from Manenberg are the heart of BRAVE Rock Girl. We work with 96 Junior Girls aged 10-19 years, nurturing them through their matric years and beyond. Our Senior Leaders, aged 25, work full-time while training to lead our organisation - embodying the spirit of Ubuntu in leadership development.
          </p>
          <p className="text-center text-sa-blue font-medium mb-12">
            We proudly stand with all members of our LGBTIQA+ community in the Western Cape
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto ubuntu-pattern p-8 rounded-lg mt-12 border-4 african-border">
          <blockquote className="text-2xl italic text-center text-white bg-black bg-opacity-60 p-6 rounded-lg">
            "Education is the most powerful weapon which you can use to change the world."
            <footer className="text-right text-sa-gold mt-4 font-semibold">— Tata Nelson Mandela</footer>
          </blockquote>
        </div>

      </div>
    </div>
  );
};

export default WhoWeServeSection;
