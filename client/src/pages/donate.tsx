import { Helmet } from 'react-helmet';

const Donate = () => {
  return (
    <>
      <Helmet>
        <title>Donate to BRAVE | Support Girls' Education in Manenberg</title>
        <meta 
          name="description" 
          content="Support BRAVE Foundation's mission to empower girls in Manenberg through education, mentorship, and community engagement."
        />
        <meta property="og:title" content="Donate to BRAVE | Support Girls' Education in Manenberg" />
        <meta property="og:description" content="Support BRAVE Foundation's mission to empower girls in Manenberg through education, mentorship, and community engagement." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://brave-foundation.org/donate" />
      </Helmet>
      <div className="min-h-[60vh] py-16 flex items-center justify-center">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-brave-gray mb-6">Donate</h1>
          <p className="text-xl max-w-2xl mx-auto">
            This page is under construction. Check back soon to learn how you can support 
            BRAVE Foundation's work empowering girls through education.
          </p>
        </div>
      </div>
    </>
  );
};

export default Donate;
