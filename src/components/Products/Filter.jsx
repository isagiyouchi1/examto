import React, { useState } from "react";

const CATEGORIES = ["T-shirts", "Shorts", "Shirts", "Hoodie", "Jeans"];
const COLORS = ["#4CAF50","#FF0000","#FFEB3B","#FF9800","#2196F3","#9C27B0","#E91E63","#000000","#3F51B5","#00BCD4","#8BC34A","#FFC107"];
const SIZES = ["XX-Small","X-Small","Small","Medium","Large","X-Large","XX-Large","3X-Large","4X-Large"];
const DRESS_STYLES = ["Casual","Formal","Party","Gym"];

export default function Filter({ filters, setFilters }) {
  const [priceRange, setPriceRange] = useState(200);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState(["Large"]);
  const [openSections, setOpenSections] = useState({ categories: true, price: true, colors: true, size: true, style: true });

  const toggleSection = (key) => setOpenSections(s => ({ ...s, [key]: !s[key] }));
  const toggleColor = (c) => setSelectedColors(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c]);
  const toggleSize = (s) => setSelectedSizes(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);

  const applyFilters = () => {
    setFilters({ ...filters, price: { min: "", max: priceRange } });
  };

  return (
    <div className="hidden md:block w-[240px] shrink-0 border border-gray-200 rounded-2xl p-5 mr-6 self-start sticky top-24">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-base">Filters</h3>
        <button className="text-gray-400 hover:text-black">⚙</button>
      </div>

      {}
      <div className="border-t border-gray-100 py-3">
        <button className="flex justify-between w-full font-medium text-sm mb-2" onClick={() => toggleSection("categories")}>
          <span></span><span>{openSections.categories ? "∧" : "∨"}</span>
        </button>
        {openSections.categories && (
          <ul className="space-y-2">
            {CATEGORIES.map(cat => (
              <li key={cat} className="flex justify-between items-center text-sm text-gray-500 hover:text-black cursor-pointer"
                onClick={() => setFilters({ ...filters, category: cat === filters.category ? "" : cat })}>
                <span className={filters.category === cat ? "font-bold text-black" : ""}>{cat}</span>
                <span className="text-gray-300">›</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {}
      <div className="border-t border-gray-100 py-3">
        <button className="flex justify-between w-full font-medium text-sm mb-3" onClick={() => toggleSection("price")}>
          <span>Price</span><span>{openSections.price ? "∧" : "∨"}</span>
        </button>
        {openSections.price && (
          <>
            <input type="range" min={0} max={300} value={priceRange}
              onChange={e => setPriceRange(e.target.value)}
              className="w-full accent-black" />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>$0</span><span>${priceRange}</span>
            </div>
          </>
        )}
      </div>

      {}
      <div className="border-t border-gray-100 py-3">
        <button className="flex justify-between w-full font-medium text-sm mb-3" onClick={() => toggleSection("colors")}>
          <span>Colors</span><span>{openSections.colors ? "∧" : "∨"}</span>
        </button>
        {openSections.colors && (
          <div className="flex flex-wrap gap-2">
            {COLORS.map(c => (
              <button key={c} onClick={() => toggleColor(c)}
                className={`w-7 h-7 rounded-full border-2 transition-all ${selectedColors.includes(c) ? "border-black scale-110" : "border-transparent"}`}
                style={{ backgroundColor: c }} />
            ))}
          </div>
        )}
      </div>

      {}
      <div className="border-t border-gray-100 py-3">
        <button className="flex justify-between w-full font-medium text-sm mb-3" onClick={() => toggleSection("size")}>
          <span>Size</span><span>{openSections.size ? "∧" : "∨"}</span>
        </button>
        {openSections.size && (
          <div className="flex flex-wrap gap-2">
            {SIZES.map(s => (
              <button key={s} onClick={() => toggleSize(s)}
                className={`text-xs px-3 py-1.5 rounded-full border transition-all ${selectedSizes.includes(s) ? "bg-black text-white border-black" : "bg-gray-100 text-gray-600 border-transparent hover:border-gray-300"}`}>
                {s}
              </button>
            ))}
          </div>
        )}
      </div>

      {}
      <div className="border-t border-gray-100 py-3">
        <button className="flex justify-between w-full font-medium text-sm mb-2" onClick={() => toggleSection("style")}>
          <span>Dress Style</span><span>{openSections.style ? "∧" : "∨"}</span>
        </button>
        {openSections.style && (
          <ul className="space-y-2">
            {DRESS_STYLES.map(s => (
              <li key={s} className="flex justify-between items-center text-sm text-gray-500 hover:text-black cursor-pointer">
                <span>{s}</span><span className="text-gray-300">›</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <button onClick={applyFilters}
        className="w-full bg-black text-white text-sm font-semibold py-3 rounded-full mt-2 hover:bg-gray-800 transition-all">
        Apply Filter
      </button>
    </div>
  );
}
