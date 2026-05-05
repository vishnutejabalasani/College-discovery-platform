"use client";
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import api from '@/lib/api';
import Image from 'next/image';
import { MapPin, IndianRupee, Star, GraduationCap, CheckCircle2, Bookmark, BookmarkCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '@/context/AuthContext';

export default function CollegeDetail() {
  const params = useParams();
  const { user } = useAuth();
  const [college, setCollege] = useState<any>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCollege = async () => {
      try {
        const res = await api.get(`/colleges/${params.id}`);
        setCollege(res.data);
        
        if (user) {
          const savedRes = await api.get('/user/saved');
          const isCollegeSaved = savedRes.data.some((c: any) => c.id === params.id);
          setIsSaved(isCollegeSaved);
        }
      } catch (error) {
        console.error(error);
        toast.error("Failed to load college details");
      } finally {
        setLoading(false);
      }
    };

    fetchCollege();
  }, [params.id, user]);

  const toggleSave = async () => {
    if (!user) {
      toast.error("Please login to save colleges");
      return;
    }
    
    try {
      if (isSaved) {
        await api.delete(`/user/unsave/${college.id}`);
        setIsSaved(false);
        toast.success("College removed from saved list");
      } else {
        await api.post('/user/save', { collegeId: college.id });
        setIsSaved(true);
        toast.success("College saved successfully");
      }
    } catch (error) {
      toast.error("Failed to update saved status");
    }
  };

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin h-8 w-8 border-4 border-indigo-600 rounded-full border-t-transparent"></div></div>;
  if (!college) return <div className="text-center py-20">College not found</div>;

  return (
    <div className="bg-gray-50 min-h-screen pb-12">
      {/* Header Banner */}
      <div className="h-64 md:h-80 relative w-full bg-gray-900">
        <Image
          src={college.imageUrl}
          alt={college.name}
          fill
          className="object-cover opacity-60"
        />
        <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-gray-900 to-transparent p-6 md:p-12">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end">
            <div>
              <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">{college.name}</h1>
              <div className="flex items-center text-gray-200 gap-4 text-sm md:text-base">
                <span className="flex items-center"><MapPin className="w-4 h-4 mr-1" /> {college.location}</span>
                <span className="flex items-center bg-yellow-500/20 text-yellow-300 px-2 py-1 rounded backdrop-blur-sm">
                  <Star className="w-4 h-4 mr-1 fill-yellow-500 text-yellow-500" /> {college.rating} / 5.0
                </span>
              </div>
            </div>
            <button 
              onClick={toggleSave}
              className="mt-4 md:mt-0 flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-4 py-2 rounded-lg transition-all"
            >
              {isSaved ? <BookmarkCheck className="w-5 h-5 fill-white" /> : <Bookmark className="w-5 h-5" />}
              {isSaved ? 'Saved' : 'Save College'}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="md:col-span-2 space-y-8">
          {/* About */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4">About College</h2>
            <p className="text-gray-600 leading-relaxed">{college.description}</p>
          </div>

          {/* Courses */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Courses Offered</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {college.courses.map((course: string, i: number) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100">
                  <CheckCircle2 className="text-indigo-600 w-5 h-5" />
                  <span className="text-gray-800 font-medium">{course}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Student Reviews</h2>
            <div className="space-y-4">
              {college.reviews && college.reviews.length > 0 ? college.reviews.map((review: any) => (
                <div key={review.id} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`} />
                      ))}
                    </div>
                    <span className="text-sm text-gray-500">Anonymous Student</span>
                  </div>
                  <p className="text-gray-700 italic">"{review.comment}"</p>
                </div>
              )) : (
                <p className="text-gray-500">No reviews yet.</p>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Stats</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="bg-indigo-50 p-3 rounded-lg">
                  <IndianRupee className="w-6 h-6 text-indigo-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Average Fees</p>
                  <p className="text-lg font-bold text-gray-900">₹{college.fees.toLocaleString()}/year</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-green-50 p-3 rounded-lg">
                  <GraduationCap className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Placement Rate</p>
                  <p className="text-lg font-bold text-gray-900">{college.placements}%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
