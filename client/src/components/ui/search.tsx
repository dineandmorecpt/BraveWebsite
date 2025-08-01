import { useState } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface SearchComponentProps {
  isMobile?: boolean;
}

const SearchComponent = ({ isMobile = false }: SearchComponentProps) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Implement search functionality
    console.log('Searching for:', searchTerm);
  };

  return (
    <form onSubmit={handleSubmit} className={isMobile ? 'w-full' : ''}>
      <div className="relative">
        <Input
          type="text"
          placeholder="Search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={`
            pl-10 pr-4 py-2 rounded-full border 
            border-cyan-600 bg-white text-cyan-900 focus:outline-none focus:ring-2 
            focus:ring-cyan-600 focus:border-transparent
            ${isMobile ? 'w-full' : ''}
          `}
        />
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
          <Search className="h-4 w-4 text-cyan-600" />
        </div>
      </div>
    </form>
  );
};

export default SearchComponent;
