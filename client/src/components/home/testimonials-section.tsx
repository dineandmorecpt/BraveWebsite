import { useState } from 'react';
import { QuoteIcon } from "lucide-react";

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
      image: "https://images.unsplash.com/photo-1581093450021-a7a360e9a6b5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&h=200"
    },
    {
      content: "BRAVE gave me the confidence to speak up and believe in my ideas. Through their leadership program, I discovered my voice and learned that my perspective matters. The skills I gained have helped me excel in school and take on leadership roles in my community.",
      name: "Olivia K.",
      role: "Current Program Participant",
      image: "https://images.unsplash.com/photo-1506863530036-1efeddceb993?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&h=200"
    },
    {
      content: "As a single mother, I've seen firsthand how BRAVE has transformed my daughter. She's more engaged in school, talks about her future with excitement, and has developed a network of supportive peers. The program has become like family to us, and I'm grateful for the positive influence they've had.",
      name: "Ruth N.",
      role: "Parent of Program Participant",
      image: "https://images.unsplash.com/photo-1542103749-8ef59b94f47e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&h=200"
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center font-montserrat text-brave-gray">
          What the Girls Say
        </h2>
        
        <div className="max-w-4xl mx-auto bg-brave-light-gray rounded-lg p-10 relative shadow-md">
          <div className="text-6xl text-brave-teal absolute top-4 left-6 opacity-25">
            <QuoteIcon size={48} />
          </div>
          <div className="relative z-10">
            <p className="text-xl italic mb-6">
              {testimonials[activeIndex].content}
            </p>
            <div className="flex items-center">
              <img 
                src={testimonials[activeIndex].image} 
                alt={`${testimonials[activeIndex].name} testimonial`} 
                className="w-16 h-16 rounded-full object-cover mr-4"
              />
              <div>
                <p className="font-bold">{testimonials[activeIndex].name}</p>
                <p className="text-sm">{testimonials[activeIndex].role}</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex justify-center mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full mx-1 transition-colors duration-300 ${
                index === activeIndex ? 'bg-brave-teal' : 'bg-gray-300 hover:bg-brave-teal-dark'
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
