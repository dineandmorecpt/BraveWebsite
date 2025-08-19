import { Link } from "wouter";
import { Button } from "@/components/ui/button";

import AfricanScrollAnimation from "@/components/ui/african-scroll-animation";
import UbuntuCircleAnimation from "@/components/ui/ubuntu-circle-animation";

const WhyGirlsSection = () => {
  return (
    <div className="py-16 bg-brave-light-gray relative overflow-hidden"
         style={{
           background: `linear-gradient(135deg, 
             hsl(var(--brave-light-gray)) 0%, 
             rgba(${parseInt('174')}, ${parseInt('81')}%, ${parseInt('39')}%, 0.05) 100%)`
         }}>
      {/* Background Ubuntu circles */}
      <div className="absolute top-10 right-10">
        <UbuntuCircleAnimation size="large" className="opacity-10" />
      </div>
      <div className="absolute bottom-20 left-10">
        <UbuntuCircleAnimation size="medium" className="opacity-15" />
      </div>
      
      <div className="container mx-auto px-4 relative">
        <div className="grid md:grid-cols-2 gap-12">
          <AfricanScrollAnimation animation="slideInLeft" delay={200}>
            <div>
              <h2 className="text-3xl font-bold mb-8 font-montserrat text-brave-gray african-float">
                Why <span className="text-ubuntu-purple mzansi-wave">Ama</span><span className="text-sa-gold mzansi-wave">Ntombazana</span>?
                <span className="block text-lg text-sa-blue font-medium mt-2">(Why Girls? - in isiXhosa)</span>
              </h2>
            <p className="text-lg leading-relaxed mb-6">
              Girl-led organisations are best at listening to and advocating on behalf of girls. Girl-focused organizations provide safe spaces where girls can learn to lead without fear. In South Africa, due to cultural norms, pervasive patriarchy, and rampant gender-based violence, there are limited opportunities for girls to learn to lead. Girl-led organizations are rare.
            </p>
            <p className="text-lg leading-relaxed">
              Yet the challenges facing girls and young women are worsening. This is especially true in communities like Manenberg in the Western Cape, where HIV is on the rise among 15-25 year-old girls and young women and many girls report having had forced sexual experience before 15.
            </p>
            </div>
          </AfricanScrollAnimation>
          
          <AfricanScrollAnimation animation="slideInRight" delay={400}>
            <div>
              <h2 className="text-3xl font-bold mb-8 font-montserrat text-brave-gray african-float">
                Why <span className="text-sa-green mzansi-wave">Manenberg</span> Girls?
              </h2>
            <p className="text-lg leading-relaxed mb-6">
              Manenberg, a vibrant township in the Mother City (Cape Town), faces significant socioeconomic challenges including 
              high unemployment, gang activity, and limited resources. Young women in this community often 
              encounter additional obstacles to education, including safety concerns, limited role models, 
              and expectations to prioritize household responsibilities over schooling.
            </p>
            <p className="text-lg leading-relaxed mb-6">
              Our programs target Manenberg specifically because we believe in the untapped potential 
              of its young women. By providing safe learning environments, mentorship from successful 
              women, and educational support, we're helping girls develop the confidence and skills to 
              break cycles of poverty and create new possibilities for themselves and their community.
            </p>
            <p className="text-lg leading-relaxed">
              Our deep connection with the Manenberg community allows us to create culturally relevant, 
              responsive programs that address the specific needs of the girls we serve.
            </p>
            </div>
          </AfricanScrollAnimation>
        </div>
        
        <AfricanScrollAnimation animation="scaleIn" delay={800}>
          <div className="text-center mt-16">
            <Link href="/about">
              <Button className="btn-brave inline-block mzansi-gradient hover:opacity-90 text-white font-bold py-3 px-8 rounded-full border-2 border-sa-gold transition-all african-float">
                Discover Our Ubuntu Story
              </Button>
            </Link>
          </div>
        </AfricanScrollAnimation>
      </div>
    </div>
  );
};

export default WhyGirlsSection;
