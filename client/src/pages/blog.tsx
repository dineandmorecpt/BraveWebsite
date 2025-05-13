import { Helmet } from 'react-helmet';

const Blog = () => {
  return (
    <>
      <Helmet>
        <title>BRAVE Blog | Stories of Impact and Inspiration</title>
        <meta 
          name="description" 
          content="Read stories of impact, inspiration, and transformation from BRAVE Foundation's work with girls in Manenberg."
        />
        <meta property="og:title" content="BRAVE Blog | Stories of Impact and Inspiration" />
        <meta property="og:description" content="Read stories of impact, inspiration, and transformation from BRAVE Foundation's work with girls in Manenberg." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://brave-foundation.org/blog" />
      </Helmet>
      <div className="min-h-[60vh] py-16 flex items-center justify-center">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-brave-gray mb-6">Blog</h1>
          <p className="text-xl max-w-2xl mx-auto">
            This page is under construction. Check back soon to read stories and updates 
            from BRAVE Foundation.
          </p>
        </div>
      </div>
    </>
  );
};

export default Blog;
