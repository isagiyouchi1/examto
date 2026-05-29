import React from "react";
import { useNavigate } from "react-router-dom";

function Stars({ rate }) {
  const full = Math.floor(rate);
  const half = rate % 1 >= 0.5;
  return (
    <span className="text-yellow-400 text-xs">
      {"★".repeat(full)}{half ? "½" : ""}{"☆".repeat(5 - full - (half ? 1 : 0))}
      <span className="text-gray-400 ml-1">{rate}/5</span>
    </span>
  );
}

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const original = (product.price * 1.4).toFixed(0);
  const isOnSale = true;

  return (
    <div
      className="cursor-pointer group"
      onClick={() => navigate(`/product/${product.id}`)}
    >
      <div className="bg-gray-100 rounded-2xl overflow-hidden aspect-square flex items-center justify-center p-4 mb-3 group-hover:bg-gray-200 transition-all">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-contain"
        />
      </div>
      <h3 className="font-bold text-sm leading-tight mb-1 line-clamp-2">{product.title}</h3>
      <Stars rate={product?.rating?.rate || 4.5} />
      <div className="flex items-center gap-2 mt-1">
        <span className="font-extrabold text-base">${product.price}</span>
        {isOnSale && (
          <>
            <span className="text-gray-400 line-through text-sm">${original}</span>
            <span className="bg-red-100 text-red-500 text-[10px] font-semibold px-2 py-0.5 rounded-full">-40%</span>
          </>
        )}
      </div>
    </div>
  );
}
