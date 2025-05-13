const ProgrammesHeroSection = () => {
  return (
    <div className="relative bg-brave-light-gray">
      <div 
        className="h-[50vh] bg-cover bg-center" 
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1588075592446-265fd1e6e76f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080')" 
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white font-montserrat mb-6">Programmes</h1>
            <p className="text-xl md:text-2xl text-white max-w-3xl mx-auto">
              Our comprehensive approach to empowering girls through education
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgrammesHeroSection;
