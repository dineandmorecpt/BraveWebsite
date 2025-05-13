import { Helmet } from 'react-helmet';

const Impact = () => {
  return (
    <>
      <Helmet>
        <title>BRAVE Impact | Making a Difference for Girls in Manenberg</title>
        <meta 
          name="description" 
          content="Discover the impact BRAVE Foundation is having on the lives of girls in Manenberg through education and mentorship."
        />
        <meta property="og:title" content="BRAVE Impact | Making a Difference for Girls in Manenberg" />
        <meta property="og:description" content="Discover the impact BRAVE Foundation is having on the lives of girls in Manenberg through education and mentorship." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://brave-foundation.org/impact" />
      </Helmet>
      <div className="min-h-[60vh] py-16 flex items-center justify-center">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-brave-gray mb-6">Impact</h1>
          <p className="text-xl max-w-2xl mx-auto">
            This page is under construction. Check back soon to learn more about the impact 
            BRAVE is making in the lives of girls in Manenberg.
          </p>
        </div>
      </div>
    </>
  );
};

export default Impact;
