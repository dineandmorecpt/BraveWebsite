import { useState } from 'react';
import { QuoteIcon } from "lucide-react";
import LazyImage from "@/components/ui/lazy-image";

interface Testimonial {
  content: string;
  name: string;
  role: string;
  image: string;
}

const TestimonialsSection = () => {
  const testimonials: Testimonial[] = [
    {
      content: "Being part of BRAVE changed everything for me. Before, I didn't believe I could go to university or have a career. The mentors showed me what's possible and helped me realize my own strength. Now I'm studying education and plan to return to Manenberg as a teacher to help other girls like me.",
      name: "Sarah M.",
      role: "Program Graduate, University Student",
      image: "/attached_assets/portrait-1.jpg"
    },
    {
      content: "BRAVE gave me the confidence to speak up and believe in my ideas. Through their leadership program, I discovered my voice and learned that my perspective matters. The skills I gained have helped me excel in school and take on leadership roles in my community.",
      name: "Olivia K.",
      role: "Current Program Participant",
      image: "/attached_assets/portrait-2.jpg"
    },
    {
      content: "As a single mother, I've seen firsthand how BRAVE has transformed my daughter. She's more engaged in school, talks about her future with excitement, and has developed a network of supportive peers. The program has become like family to us, and I'm grateful for the positive influence they've had.",
      name: "Ruth N.",
      role: "Parent of Program Participant",
      image: "/attached_assets/portrait-3.jpg"
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="py-16 bg-white relative overflow-hidden">
      {/* Enhanced decorative background elements with life */}
      <div className="absolute top-10 right-10 w-40 h-40 bg-gradient-to-br from-brave-teal/5 to-transparent rounded-full blur-2xl animate-pulse" style={{ animationDuration: '6s' }}></div>
      <div className="absolute bottom-20 left-20 w-32 h-32 bg-gradient-to-tr from-brave-orange/5 to-transparent rounded-full blur-xl animate-pulse" style={{ animationDuration: '4s' }}></div>
      
      {/* Floating story elements */}
      <div className="absolute top-1/4 left-1/6 w-3 h-3 bg-brave-teal/30 rounded-full animate-ping" style={{ animationDuration: '2s' }}></div>
      <div className="absolute bottom-1/3 right-1/6 w-5 h-5 bg-brave-orange/20 rounded-full animate-bounce" style={{ animationDuration: '3s' }}></div>
      <div className="absolute top-2/3 left-1/4 w-4 h-4 bg-brave-teal/25 rounded-full animate-pulse" style={{ animationDuration: '2.5s' }}></div>
      <div className="absolute top-1/2 right-1/3 w-2 h-2 bg-brave-orange/40 rounded-full animate-ping" style={{ animationDuration: '3.5s' }}></div>
      
      <div className="container mx-auto px-4 relative">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center font-montserrat text-brave-gray relative">
          What the Girls Say
          <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-brave-teal to-brave-orange rounded-full"></div>
        </h2>
        
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-brave-light-gray to-gray-50 rounded-2xl p-10 relative shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100">
          <div className="text-6xl text-brave-teal absolute top-4 left-6 opacity-20">
            <QuoteIcon size={48} />
          </div>
          <div className="absolute top-4 right-6 w-8 h-8 bg-gradient-to-br from-brave-orange to-brave-teal rounded-full opacity-20"></div>
          <div className="relative z-10">
            <p className="text-xl italic mb-6 text-gray-700 leading-relaxed">
              {testimonials[activeIndex].content}
            </p>
            <div className="flex items-center">
              <div className="relative">
                <LazyImage 
                  src={testimonials[activeIndex].image} 
                  alt={`${testimonials[activeIndex].name} testimonial`} 
                  className="w-16 h-16 rounded-full object-cover object-top mr-4 ring-2 ring-brave-teal/20"
                  placeholderClassName="w-16 h-16 rounded-full bg-gray-200 animate-pulse mr-4"
                />
                <div className="absolute -bottom-1 -right-2 w-6 h-6 bg-gradient-to-br from-brave-teal to-brave-orange rounded-full ring-2 ring-white"></div>
              </div>
              <div>
                <p className="font-bold text-brave-gray">{testimonials[activeIndex].name}</p>
                <p className="text-sm text-brave-teal font-medium">{testimonials[activeIndex].role}</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex justify-center mt-8 space-x-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`w-4 h-4 rounded-full transition-all duration-300 transform ${
                index === activeIndex 
                  ? 'bg-brave-teal scale-125 shadow-lg' 
                  : 'bg-gray-300 hover:bg-brave-teal-dark hover:scale-110'
              }`}
              onClick={() => setActiveIndex(index)}
              aria-label={`View testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TestimonialsSection;
