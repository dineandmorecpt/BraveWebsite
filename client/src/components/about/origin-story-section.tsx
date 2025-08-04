import VideoPlayer from "@/components/ui/video-player";

const OriginStorySection = () => {
  return (
    <div className="py-16 bg-brave-light-gray">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Origins Column */}
          <div>
            <h2 className="text-3xl font-bold mb-8 font-montserrat text-brave-gray">Background for BRAVE Girls</h2>
            <p className="text-lg leading-relaxed mb-6">
              Brave Rock Girl was founded in 2010 by India Baird, a Human Rights Lawyer and Activist and a group of ten-year-old girls who wanted a safe place at their school. Since then, the organisation has grown from strength to strength, providing after school classes and camps for over 1000 girls in Manenberg from 2010 to present.
            </p>
            <p className="text-lg leading-relaxed mb-6">
              BRAVE has achieved remarkable milestones including installing 65 public Safe Space benches around Cape Town and the Western Cape in partnership with the arts and design community, successfully advocating for the construction of a 800-student school, and writing ten children's books about well-known South African women.
            </p>
            <p className="text-lg leading-relaxed">
              The organisation embarked on eight Road Trips across South Africa, Kenya and the US, to document and report on the conditions of girls around the country. BRAVE girls have published over 50 articles in online and print publications, produced six short films, six digital stories, numerous radio shows, and spoken at many events across South Africa, Kenya and the US.
            </p>
          </div>
          
          {/* Accomplishments and Approach Column */}
          <div>
            <h2 className="text-3xl font-bold mb-8 font-montserrat text-brave-gray">Our Impact & Approach</h2>
            
            <div className="mb-8 bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold mb-4 font-montserrat text-brave-teal">Media & Advocacy</h3>
              <p className="text-lg">
                BRAVE girls have published over 50 articles in online and print publications, produced six short films, six digital stories, numerous radio shows, and spoken at many events across South Africa, Kenya and the US.
              </p>
            </div>
            
            <div className="mb-8 bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold mb-4 font-montserrat text-brave-teal">Community Infrastructure</h3>
              <p className="text-lg">
                We have installed 65 public Safe Space benches around Cape Town and the Western Cape in partnership with the arts and design community, and successfully advocated for the construction of a 800-student school.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold mb-4 font-montserrat text-brave-teal">Collaborative Leadership</h3>
              <p className="text-lg">
                Brave Rock Girl creates opportunities for girls and collaborates with organisations and people who can provide the resources, knowledge, experience, and safety that girls need to lead.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OriginStorySection;
