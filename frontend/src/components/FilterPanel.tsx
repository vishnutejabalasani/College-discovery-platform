interface FilterPanelProps {
  location: string;
  setLocation: (loc: string) => void;
  maxFees: string;
  setMaxFees: (fees: string) => void;
  onApply: () => void;
  onClear: () => void;
}

export default function FilterPanel({
  location,
  setLocation,
  maxFees,
  setMaxFees,
  onApply,
  onClear
}: FilterPanelProps) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-gray-900">Filters</h3>
        <button suppressHydrationWarning onClick={onClear} className="text-sm text-indigo-600 hover:text-indigo-800">
          Clear All
        </button>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
          <input
            suppressHydrationWarning
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. Mumbai, Delhi"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Max Fees (₹/year)</label>
          <input
            suppressHydrationWarning
            type="number"
            value={maxFees}
            onChange={(e) => setMaxFees(e.target.value)}
            placeholder="e.g. 500000"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
          />
        </div>

        <button
          suppressHydrationWarning
          onClick={onApply}
          className="w-full bg-gray-900 text-white px-4 py-2 rounded-md hover:bg-gray-800 transition-colors text-sm font-medium"
        >
          Apply Filters
        </button>
      </div>
    </div>
  );
}
