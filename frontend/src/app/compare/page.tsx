"use client";
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { IndianRupee, Star, MapPin, GraduationCap, Plus, X, Loader2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { useAuth } from '@/context/AuthContext';

export default function Compare() {
  const [colleges, setColleges] = useState<any[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [compareData, setCompareData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    // Fetch all colleges for the dropdown
    const fetchAll = async () => {
      try {
        const res = await api.get('/colleges?limit=50');
        setColleges(res.data.colleges);
      } catch (error) {
        console.error(error);
      }
    };
    fetchAll();
  }, []);

  const addCollege = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const id = e.target.value;
    if (!id) return;
    if (selectedIds.includes(id)) {
      toast.error("College already added for comparison");
      return;
    }
    if (selectedIds.length >= 3) {
      toast.error("You can compare up to 3 colleges at once");
      return;
    }
    setSelectedIds([...selectedIds, id]);
    e.target.value = ''; // reset dropdown
  };

  const removeCollege = (id: string) => {
    setSelectedIds(selectedIds.filter(cid => cid !== id));
  };

  useEffect(() => {
    const fetchCompareData = async () => {
      if (selectedIds.length === 0) {
        setCompareData([]);
        return;
      }
      setLoading(true);
      try {
        const res = await api.get(`/colleges/compare?ids=${selectedIds.join(',')}`);
        setCompareData(res.data);
      } catch (error) {
        toast.error("Failed to load comparison data");
      } finally {
        setLoading(false);
      }
    };
    fetchCompareData();
  }, [selectedIds]);

  const saveComparison = async () => {
    if (!user) {
      toast.error("Please login to save comparison");
      return;
    }
    if (selectedIds.length < 2) {
      toast.error("Select at least 2 colleges to save");
      return;
    }
    try {
      await api.post('/user/comparisons', { collegeIds: selectedIds });
      toast.success("Comparison saved successfully!");
    } catch (error) {
      toast.error("Failed to save comparison");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-screen">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Compare Colleges</h1>
          <p className="text-gray-500 mt-2">Select up to 3 colleges to compare their fees, placements, and more.</p>
        </div>
        {selectedIds.length >= 2 && (
          <button 
            onClick={saveComparison}
            className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition"
          >
            Save Comparison
          </button>
        )}
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8 flex items-center gap-4">
        <label className="font-medium text-gray-700 flex items-center gap-2">
          <Plus className="w-5 h-5 text-indigo-600" /> Add College:
        </label>
        <select 
          onChange={addCollege}
          className="flex-1 max-w-md px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
          defaultValue=""
        >
          <option value="" disabled>Select a college to add...</option>
          {colleges.map(c => (
            <option key={c.id} value={c.id} disabled={selectedIds.includes(c.id)}>{c.name}</option>
          ))}
        </select>
        <span className="text-sm text-gray-500">{selectedIds.length}/3 Selected</span>
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><Loader2 className="animate-spin w-8 h-8 text-indigo-600" /></div>
      ) : selectedIds.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-xl border border-dashed border-gray-300">
          <GitCompareIcon className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">No colleges selected for comparison.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm table-fixed min-w-[800px]">
            <thead>
              <tr>
                <th className="w-48 p-4 bg-gray-50 border-b border-r border-gray-200 text-left font-medium text-gray-500">Features</th>
                {compareData.map(c => (
                  <th key={c.id} className="p-4 bg-gray-50 border-b border-r border-gray-200 text-center relative group">
                    <button 
                      onClick={() => removeCollege(c.id)}
                      className="absolute top-2 right-2 text-gray-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <div className="h-32 relative rounded-lg overflow-hidden mb-3">
                      <Image src={c.imageUrl} alt={c.name} fill className="object-cover" />
                    </div>
                    <Link href={`/colleges/${c.id}`} className="text-lg font-bold text-gray-900 hover:text-indigo-600 line-clamp-2">
                      {c.name}
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-4 border-b border-r border-gray-200 font-medium text-gray-700 bg-gray-50">Location</td>
                {compareData.map(c => (
                  <td key={c.id} className="p-4 border-b border-r border-gray-200 text-center">
                    <div className="flex items-center justify-center gap-1 text-gray-600"><MapPin className="w-4 h-4" /> {c.location}</div>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 border-b border-r border-gray-200 font-medium text-gray-700 bg-gray-50">Annual Fees</td>
                {compareData.map(c => (
                  <td key={c.id} className="p-4 border-b border-r border-gray-200 text-center font-semibold text-gray-900">
                    <div className="flex items-center justify-center gap-1"><IndianRupee className="w-4 h-4" /> {c.fees.toLocaleString()}</div>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 border-b border-r border-gray-200 font-medium text-gray-700 bg-gray-50">Rating</td>
                {compareData.map(c => (
                  <td key={c.id} className="p-4 border-b border-r border-gray-200 text-center">
                    <div className="flex items-center justify-center gap-1 font-bold text-gray-900">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" /> {c.rating} / 5
                    </div>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 border-b border-r border-gray-200 font-medium text-gray-700 bg-gray-50">Placement Rate</td>
                {compareData.map(c => (
                  <td key={c.id} className="p-4 border-b border-r border-gray-200 text-center">
                    <div className="flex items-center justify-center gap-1 text-green-600 font-bold">
                      <GraduationCap className="w-5 h-5" /> {c.placements}%
                    </div>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 border-b border-r border-gray-200 font-medium text-gray-700 bg-gray-50">Top Courses</td>
                {compareData.map(c => (
                  <td key={c.id} className="p-4 border-b border-r border-gray-200 text-center text-sm text-gray-600">
                    {c.courses.join(", ")}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function GitCompareIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="18" cy="18" r="3" />
      <circle cx="6" cy="6" r="3" />
      <path d="M13 6h3a2 2 0 0 1 2 2v7" />
      <path d="M11 18H8a2 2 0 0 1-2-2V9" />
    </svg>
  );
}
