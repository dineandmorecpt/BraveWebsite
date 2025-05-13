import VideoPlayer from "@/components/ui/video-player";

const OriginStorySection = () => {
  return (
    <div className="py-16 bg-brave-light-gray">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Origins Column */}
          <div>
            <h2 className="text-3xl font-bold mb-8 font-montserrat text-brave-gray">How BRAVE Started</h2>
            <p className="text-lg leading-relaxed mb-6">
              BRAVE Foundation was born from a personal connection to Manenberg and a deep understanding of 
              the challenges facing young girls in the community. Our founder, after volunteering as a 
              teacher in the area, witnessed firsthand the tremendous potential in girls who lacked 
              opportunities and support systems.
            </p>
            <p className="text-lg leading-relaxed mb-6">
              What began as informal tutoring sessions in 2012 quickly grew as more girls sought 
              educational support. Recognizing the need for a structured approach, BRAVE was officially 
              established in 2015 with a clear mission to empower girls through education, mentorship, 
              and community engagement.
            </p>
            <p className="text-lg leading-relaxed">
              From our humble beginnings supporting 15 girls, we've grown into a comprehensive organization 
              providing multiple programs to hundreds of girls throughout Manenberg. Our growth reflects 
              both the community's needs and the positive impact of our approach, which combines academic 
              support with personal development and community connection.
            </p>
          </div>
          
          {/* Mission and Vision Column */}
          <div>
            <h2 className="text-3xl font-bold mb-8 font-montserrat text-brave-gray">What We Strive For</h2>
            
            <div className="mb-8 bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold mb-4 font-montserrat text-brave-teal">Mission</h3>
              <p className="text-lg">
                To empower girls in Manenberg through quality education, mentorship, and life skills 
                development, enabling them to overcome barriers, realize their potential, and become 
                agents of positive change in their communities.
              </p>
            </div>
            
            <div className="mb-8 bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold mb-4 font-montserrat text-brave-teal">Vision</h3>
              <p className="text-lg">
                We envision a future where every girl in Manenberg has equal access to education, 
                opportunities, and resources to pursue her dreams, breaking cycles of inequality 
                and contributing to a more just society.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold mb-4 font-montserrat text-brave-teal">Road Trips</h3>
              <p className="text-lg">
                Beyond our regular programs, we organize educational road trips that expose girls to 
                new environments, institutions of higher learning, and career possibilities. These 
                experiences broaden horizons and inspire ambitions beyond what many have previously 
                imagined for themselves.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OriginStorySection;
