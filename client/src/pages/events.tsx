import { Helmet } from 'react-helmet';

const Events = () => {
  return (
    <>
      <Helmet>
        <title>BRAVE Events | Activities and Opportunities</title>
        <meta 
          name="description" 
          content="Stay updated on BRAVE Foundation's events, workshops, and activities supporting girls' education in Manenberg."
        />
        <meta property="og:title" content="BRAVE Events | Activities and Opportunities" />
        <meta property="og:description" content="Stay updated on BRAVE Foundation's events, workshops, and activities supporting girls' education in Manenberg." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://brave-foundation.org/events" />
      </Helmet>
      <div className="min-h-[60vh] py-16 flex items-center justify-center">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-brave-gray mb-6">Events</h1>
          <p className="text-xl max-w-2xl mx-auto">
            This page is under construction. Check back soon to learn about upcoming 
            BRAVE events and activities.
          </p>
        </div>
      </div>
    </>
  );
};

export default Events;
