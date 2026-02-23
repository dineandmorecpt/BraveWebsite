import aboutBgImage from "@assets/home-hero-bg.jpg";

const AboutHeroSection = () => {
  return (
    <div className="relative bg-brave-light-gray">
      <div 
        className="h-[50vh] bg-cover" 
        style={{ 
          backgroundImage: `url('${aboutBgImage}')`,
          backgroundPosition: "center top"
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white font-montserrat mb-6">About BRAVE</h1>
            <p className="text-xl md:text-2xl text-white max-w-3xl mx-auto">
              Our story, mission, and vision for empowering girls through education
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutHeroSection;
