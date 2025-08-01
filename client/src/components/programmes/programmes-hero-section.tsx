import programmesBgImage from "@assets/programmes-hero-bg.jpg";

const ProgrammesHeroSection = () => {
  return (
    <div className="relative bg-brave-light-gray">
      <div 
        className="h-[50vh] bg-cover bg-center" 
        style={{ 
          backgroundImage: `url('${programmesBgImage}')` 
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
