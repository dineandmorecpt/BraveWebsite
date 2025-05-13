import VideoPlayer from "@/components/ui/video-player";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const BraveTodaySection = () => {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Video Player */}
          <VideoPlayer
            posterImage="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080"
          />
          
          {/* Content */}
          <div>
            <h2 className="text-3xl font-bold mb-8 font-montserrat text-brave-gray">BRAVE Today</h2>
            <p className="text-lg leading-relaxed mb-6">
              Today, BRAVE operates multiple programs serving hundreds of girls across different 
              age groups in Manenberg. Our comprehensive approach addresses not only academic needs 
              but also personal development, leadership skills, and community engagement.
            </p>
            <p className="text-lg leading-relaxed mb-6">
              We've established strong partnerships with local schools, businesses, and community 
              organizations, creating a robust support network for our girls. Our team includes 
              dedicated educators, mentors, and administrators, many of whom are from Manenberg 
              themselves and serve as powerful role models.
            </p>
            <p className="text-lg leading-relaxed">
              As we continue to grow, we remain committed to our core values and responsive to the 
              evolving needs of the community. Our success is measured not just in academic 
              achievements, but in the confidence, resilience, and leadership we see developing 
              in each girl who passes through our programs.
            </p>
            
            <div className="mt-8">
              <Link href="/team">
                <Button className="btn-brave bg-brave-teal hover:bg-brave-teal-dark text-white font-bold py-3 px-8 rounded-full">
                  Learn about our team
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BraveTodaySection;
