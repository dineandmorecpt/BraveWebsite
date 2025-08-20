import classroomImage from "@assets/generated_images/Girls_learning_in_classroom_998b8e18.png";
import AnimatedImage from "@/components/ui/animated-image";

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
        
        {/* Animated classroom image showcasing education work */}
        <div className="grid md:grid-cols-2 gap-12 items-center mt-16">
          <div className="order-2 md:order-1">
            <h3 className="text-2xl font-bold mb-4 font-montserrat text-brave-gray">Education in Action</h3>
            <p className="text-lg leading-relaxed mb-6">
              Our programs create inspiring learning environments where girls from Manenberg can explore, 
              discover, and develop the skills they need to thrive academically and personally.
            </p>
            <p className="text-brave-teal font-medium">
              Empowering minds through education, one girl at a time.
            </p>
          </div>
          <div className="order-1 md:order-2">
            <div className="rounded-lg overflow-hidden shadow-xl">
              <AnimatedImage
                src={classroomImage}
                alt="BRAVE girls engaged in classroom learning in Manenberg"
                animationType="slideUp"
                delay={0.3}
                className="w-full h-80 object-cover"
              />
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto bg-brave-light-gray p-8 rounded-lg mt-16">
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