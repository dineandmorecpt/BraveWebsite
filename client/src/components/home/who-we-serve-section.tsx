const WhoWeServeSection = () => {
  return (
    <div id="who-we-serve" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center font-montserrat text-brave-gray">
          Who We Serve
        </h2>
        <div className="max-w-4xl mx-auto">
          <p className="text-lg leading-relaxed text-center mb-12">
            BRAVE Foundation works with young girls from underserved communities in Manenberg, 
            providing educational support, mentorship, and life skills to help them overcome 
            barriers and reach their full potential. Our programs focus on creating safe spaces 
            for learning, personal growth, and community engagement.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto bg-brave-light-gray p-8 rounded-lg mt-12">
          <blockquote className="text-2xl italic text-center text-brave-gray">
            "Education is the most powerful weapon which you can use to change the world."
            <footer className="text-right text-brave-teal mt-4 font-semibold">— Nelson Mandela</footer>
          </blockquote>
        </div>
      </div>
    </div>
  );
};

export default WhoWeServeSection;
