import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import ProductCard from "./ProductCard";
import { getProducts } from "../../redux/productSlice";

const ITEMS_PER_PAGE = 9;

export default function ProductsList() {
  const dispatch = useDispatch();
  const { products, loading } = useSelector((state) => state.products);
  const { keyword } = useSelector((state) => state.generel);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState("Most Popular");

  useEffect(() => { dispatch(getProducts()); }, [dispatch]);

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes((keyword || "").toLowerCase())
  );

  const pageCount = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = filtered.slice(start, start + ITEMS_PER_PAGE);

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-6">
      {}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="font-bold text-xl">Casual</h2>
          <p className="text-gray-400 text-xs mt-0.5">
            Showing {start + 1}–{Math.min(start + ITEMS_PER_PAGE, filtered.length)} of {filtered.length} Products
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          Sort by:
          <select value={sortBy} onChange={e => setSortBy(e.target.value)}
            className="font-semibold text-black outline-none bg-transparent cursor-pointer">
            <option>Most Popular</option>
            <option>Newest</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20 text-gray-400">Loading...</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-400">No products found.</div>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-5">
            {currentItems.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {}
          <div className="flex items-center justify-between mt-8 border-t border-gray-200 pt-5">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="flex items-center gap-2 text-sm border border-gray-200 px-4 py-2 rounded-lg hover:bg-gray-50 disabled:opacity-40 transition-all"
            >
              ← Previous
            </button>
            <div className="flex items-center gap-1">
              {Array.from({ length: pageCount }, (_, i) => i + 1).map(page => (
                <button key={page} onClick={() => setCurrentPage(page)}
                  className={`w-9 h-9 text-sm rounded-lg transition-all ${currentPage === page ? "bg-gray-100 font-bold" : "hover:bg-gray-50 text-gray-400"}`}>
                  {page}
                </button>
              ))}
            </div>
            <button
              onClick={() => setCurrentPage(p => Math.min(pageCount, p + 1))}
              disabled={currentPage === pageCount}
              className="flex items-center gap-2 text-sm border border-gray-200 px-4 py-2 rounded-lg hover:bg-gray-50 disabled:opacity-40 transition-all"
            >
              Next →
            </button>
          </div>
        </>
      )}
    </div>
  );
}
