import Link from 'next/link';
import { MapPin, IndianRupee, Star, GraduationCap } from 'lucide-react';
import Image from 'next/image';

interface College {
  id: string;
  name: string;
  location: string;
  fees: number;
  rating: number;
  imageUrl: string;
  placements: number;
}

export default function CollegeCard({ college }: { college: College }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group">
      <div className="relative h-48 w-full bg-gray-200">
        <Image
          src={college.imageUrl}
          alt={college.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md flex items-center gap-1 font-medium text-sm text-gray-800">
          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
          {college.rating.toFixed(1)}
        </div>
      </div>
      
      <div className="p-5">
        <Link href={`/colleges/${college.id}`}>
          <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-1 hover:text-indigo-600 transition-colors">
            {college.name}
          </h3>
        </Link>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-gray-500 text-sm">
            <MapPin className="w-4 h-4 mr-2" />
            {college.location}
          </div>
          <div className="flex items-center text-gray-500 text-sm">
            <IndianRupee className="w-4 h-4 mr-2" />
            ₹{college.fees.toLocaleString()}/year
          </div>
          <div className="flex items-center text-gray-500 text-sm">
            <GraduationCap className="w-4 h-4 mr-2" />
            {college.placements}% Placement
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
          <Link 
            href={`/colleges/${college.id}`}
            className="text-indigo-600 font-medium text-sm hover:text-indigo-800 transition-colors"
          >
            View Details &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
