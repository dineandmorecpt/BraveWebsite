const WhoWeServeSection = () => {
  return (
    <div id="who-we-serve" className="py-16 bg-white relative overflow-hidden">
      {/* Enhanced decorative background elements with animations */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-brave-teal/10 to-transparent rounded-full blur-xl animate-pulse" style={{ animationDuration: '4s' }}></div>
      <div className="absolute bottom-0 right-0 w-48 h-48 bg-gradient-to-tl from-brave-orange/10 to-transparent rounded-full blur-xl animate-pulse" style={{ animationDuration: '5s' }}></div>
      
      {/* Floating animated elements */}
      <div className="absolute top-1/3 right-1/4 w-6 h-6 bg-brave-teal/20 rounded-full animate-bounce" style={{ animationDuration: '3s' }}></div>
      <div className="absolute bottom-1/3 left-1/4 w-4 h-4 bg-brave-orange/20 rounded-full animate-ping" style={{ animationDuration: '2.5s' }}></div>
      <div className="absolute top-2/3 right-1/6 w-3 h-3 bg-brave-teal/30 rounded-full animate-pulse" style={{ animationDuration: '3.5s' }}></div>
      
      <div className="container mx-auto px-4 relative">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center font-montserrat text-brave-gray relative">
          Who We Serve
          <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-brave-teal to-brave-orange rounded-full"></div>
        </h2>
        <div className="max-w-4xl mx-auto">
          <p className="text-lg leading-relaxed text-center mb-8 hover:text-brave-gray/80 transition-colors duration-300">
            BRAVE Rock Girl serves young women and girls in communities where they face significant challenges. We focus on creating safe spaces and opportunities for leadership development, education, and advocacy.
          </p>
          <div className="text-center text-brave-teal font-medium mb-12 relative">
            <span className="bg-gradient-to-r from-brave-teal to-brave-teal-dark bg-clip-text text-transparent font-semibold">
              Our programs are designed to empower the next generation of female leaders
            </span>
            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-brave-teal rounded-full"></div>
          </div>
        </div>
        
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-brave-light-gray to-gray-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 mt-12 border border-gray-100">
          <blockquote className="text-2xl italic text-center text-brave-gray relative">
            <span className="text-4xl text-brave-teal absolute -top-4 -left-4">"</span>
            When we invest in women and girls, we are investing in the people who invest in everyone else.
            <span className="text-4xl text-brave-teal absolute -bottom-8 -right-4">"</span>
            <footer className="text-right text-brave-teal mt-4 font-semibold">— Melinda Gates</footer>
          </blockquote>
        </div>

      </div>
    </div>
  );
};

export default WhoWeServeSection;