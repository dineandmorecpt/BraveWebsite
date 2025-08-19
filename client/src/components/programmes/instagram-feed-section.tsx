
import { Instagram, ExternalLink, Clock, Heart } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import LazyImage from '@/components/ui/lazy-image';

interface InstagramPost {
  id: string;
  media_url: string;
  permalink: string;
  caption?: string;
  media_type: string;
  timestamp: string;
}

const InstagramFeedSection = () => {
  const { data: instagramData, isLoading, error } = useQuery({
    queryKey: ['/api/instagram-feed'],
    queryFn: async () => {
      const response = await fetch('/api/instagram-feed');
      if (!response.ok) {
        throw new Error('Failed to fetch Instagram posts');
      }
      return response.json();
    },
  });

  const posts = instagramData?.data || [];

  if (isLoading) {
    return (
      <div className="py-16 bg-brave-light-gray">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="animate-spin w-8 h-8 border-4 border-brave-teal border-t-transparent rounded-full mx-auto" aria-label="Loading"/>
            <p className="mt-4 text-gray-600">Loading latest posts...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-16 bg-brave-light-gray">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-6 font-montserrat text-brave-gray flex items-center justify-center gap-3">
            <Instagram className="h-8 w-8 text-brave-teal" />
            Follow Our Journey
          </h2>
          <p className="text-lg max-w-3xl mx-auto mb-8">
            Stay connected with BRAVE's daily impact and see our girls in action through our Instagram feed.
          </p>
        </div>

        {/* Instagram Posts Grid */}
        {error ? (
          <div className="text-center py-8">
            <p className="text-red-600 mb-4">Unable to load Instagram posts</p>
            <a 
              href="https://www.instagram.com/brave_rockgirl/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-brave-teal hover:text-brave-teal-dark underline"
            >
              Visit our Instagram directly
            </a>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {posts.slice(0, 3).map((post: InstagramPost) => (
              <div key={post.id} className="bg-white rounded-lg shadow-lg overflow-hidden group hover:shadow-xl transition-shadow duration-300">
                <div className="relative">
                  <LazyImage
                    src={post.media_url}
                    alt={post.caption || "BRAVE Instagram post"}
                    className="w-full h-64 object-cover"
                    placeholderClassName="bg-gradient-to-r from-brave-teal to-brave-teal-dark animate-pulse"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                    <a
                      href={post.permalink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white rounded-full p-3 shadow-lg hover:shadow-xl"
                    >
                      <ExternalLink className="h-5 w-5 text-brave-teal" />
                    </a>
                  </div>
                  {/* Instagram-style overlay with engagement hint */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-black bg-opacity-50 rounded-full p-2">
                      <Heart className="h-4 w-4 text-white" />
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-sm text-gray-700 leading-relaxed overflow-hidden" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' }}>
                    {post.caption || "Check out our latest Instagram post!"}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Clock className="h-3 w-3" />
                      {new Date(post.timestamp).toLocaleDateString()}
                    </div>
                    <a
                      href={post.permalink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brave-teal hover:text-brave-teal-dark text-sm font-medium flex items-center gap-1 transition-colors"
                    >
                      View Post
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Call to Action */}
        <div className="text-center">
          <a 
            href="https://www.instagram.com/brave_rockgirl/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-brave-teal hover:bg-brave-teal-dark text-white font-bold py-4 px-8 rounded-full transition-colors duration-300"
          >
            <Instagram className="h-5 w-5" />
            Follow @brave_rockgirl
          </a>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Join our community on Instagram to see daily updates, behind-the-scenes content, 
            and celebrate the achievements of our amazing girls.
          </p>
        </div>
      </div>
    </div>
  );
};

export default InstagramFeedSection;