import { Helmet } from 'react-helmet';

const Team = () => {
  return (
    <>
      <Helmet>
        <title>BRAVE Team | Our Dedicated Staff and Volunteers</title>
        <meta 
          name="description" 
          content="Meet the dedicated team of staff and volunteers behind BRAVE Foundation's mission to empower girls through education."
        />
        <meta property="og:title" content="BRAVE Team | Our Dedicated Staff and Volunteers" />
        <meta property="og:description" content="Meet the dedicated team of staff and volunteers behind BRAVE Foundation's mission to empower girls through education." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://brave-foundation.org/team" />
      </Helmet>
      <div className="min-h-[60vh] py-16 flex items-center justify-center">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-brave-gray mb-6">Our Team</h1>
          <p className="text-xl max-w-2xl mx-auto">
            This page is under construction. Check back soon to meet the dedicated team 
            behind BRAVE Foundation's work.
          </p>
        </div>
      </div>
    </>
  );
};

export default Team;
