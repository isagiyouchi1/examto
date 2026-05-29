import { NavLink } from "react-router-dom";

export default function Hero() {
  return (
    <div>
      {}
      <div className="bg-[#f2f0f1] relative overflow-hidden">
        {}
        <div className="md:hidden">
          {}
          <div className="relative w-full h-[300px] overflow-hidden">
            <img
              src="/images/hero.jpg"
              alt="Hero"
              className="w-full h-full object-cover object-top"
            />
            <span className="absolute top-6 right-6 text-3xl text-black select-none font-bold">✦</span>
            <span className="absolute bottom-12 left-8 text-xl text-black select-none font-bold">✦</span>
          </div>
          {}
          <div className="px-5 py-8">
            <h1 className="text-black font-extrabold text-[2.4rem] leading-[1.1] uppercase">
              Find Clothes<br />That Matches<br />Your Style
            </h1>
            <p className="text-gray-500 text-sm mt-3 leading-relaxed">
              Browse through our diverse range of meticulously crafted garments, designed
              to bring out your individuality and cater to your sense of style.
            </p>
            <NavLink
              to="/products"
              className="inline-block mt-5 bg-black text-white text-sm font-medium px-8 py-3 rounded-full hover:bg-gray-800 transition-all"
            >
              Shop Now
            </NavLink>
            {}
            <div className="flex gap-4 mt-8 flex-wrap border-t border-gray-200 pt-6">
              <div className="flex-1 min-w-[80px]">
                <p className="text-black font-extrabold text-2xl">200+</p>
                <p className="text-gray-400 text-xs">International Brands</p>
              </div>
              <div className="border-l border-gray-300 pl-4 flex-1 min-w-[80px]">
                <p className="text-black font-extrabold text-2xl">2,000+</p>
                <p className="text-gray-400 text-xs">High-Quality Products</p>
              </div>
              <div className="border-l border-gray-300 pl-4 flex-1 min-w-[80px]">
                <p className="text-black font-extrabold text-2xl">30,000+</p>
                <p className="text-gray-400 text-xs">Happy Customers</p>
              </div>
            </div>
          </div>
        </div>

        {}
        <div className="hidden md:flex max-w-[1400px] mx-auto px-6 items-center min-h-[580px]">
          {}
          <div className="w-1/2 z-10 py-16">
            <h1 className="text-black font-extrabold text-5xl lg:text-6xl leading-tight uppercase">
              Find Clothes<br />That Matches<br />Your Style
            </h1>
            <p className="text-gray-500 text-base mt-4 max-w-sm leading-relaxed">
              Browse through our diverse range of meticulously crafted garments, designed
              to bring out your individuality and cater to your sense of style.
            </p>
            <NavLink
              to="/products"
              className="inline-block mt-6 bg-black text-white text-sm font-medium px-8 py-3 rounded-full hover:bg-gray-800 transition-all"
            >
              Shop Now
            </NavLink>
            <div className="flex gap-8 mt-10">
              <div>
                <p className="text-black font-extrabold text-3xl">200+</p>
                <p className="text-gray-400 text-sm">International Brands</p>
              </div>
              <div className="border-l border-gray-300 pl-8">
                <p className="text-black font-extrabold text-3xl">2,000+</p>
                <p className="text-gray-400 text-sm">High-Quality Products</p>
              </div>
              <div className="border-l border-gray-300 pl-8">
                <p className="text-black font-extrabold text-3xl">30,000+</p>
                <p className="text-gray-400 text-sm">Happy Customers</p>
              </div>
            </div>
          </div>
          {}
          <div className="absolute right-0 top-0 h-full w-1/2">
            <img src="/images/hero.jpg" alt="Hero" className="w-full h-full object-cover object-top" />
            <span className="absolute top-16 right-16 text-5xl text-black select-none">✦</span>
            <span className="absolute bottom-32 left-12 text-2xl text-black select-none">✦</span>
          </div>
        </div>
      </div>

      {}
      <div className="bg-black py-4 overflow-x-auto">
        <div className="flex items-center justify-around gap-4 px-6 min-w-[400px]">
          {["VERSACE", "ZARA", "GUCCI", "PRADA", "Calvin Klein"].map((brand) => (
            <span
              key={brand}
              className={`text-white font-bold tracking-widest select-none whitespace-nowrap ${
                brand === "PRADA" ? "text-2xl font-extrabold" :
                brand === "GUCCI" ? "text-xl italic" :
                "text-lg"
              }`}
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
