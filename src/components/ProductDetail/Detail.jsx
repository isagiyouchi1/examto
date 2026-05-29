import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, NavLink } from "react-router-dom";
import { getProductDetail } from "../../redux/productSlice";
import { addToCart } from "../../redux/cartSlice";

const REVIEWS = [
  { name: "Samantha D.", date: "August 14, 2023", stars: 5, text: "I absolutely love this shirt! The design is unique and the fabric feels so comfortable. As a fellow designer, I appreciate the attention to detail. It's become my favorite go-to shirt." },
  { name: "Alex M.", date: "August 15, 2023", stars: 5, text: "This t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch. Being a UI/UX designer myself, I'm quite picky about aesthetics, and this t-shirt definitely gets a thumbs up from me." },
  { name: "Ethan R.", date: "August 16, 2023", stars: 4, text: "This t-shirt is a must-have for anyone who appreciates good design. The minimalistic yet stylish pattern caught my eye, and the fit is perfect. I can see the designer's touch in every aspect of this shirt." },
  { name: "Olivia P.", date: "August 17, 2023", stars: 4, text: "As a UI/UX enthusiast, I value simplicity and functionality. This t-shirt not only represents those principles but also feels great to wear. It's evident that the designer poured their creativity into making this t-shirt stand out." },
  { name: "Liam K.", date: "August 18, 2023", stars: 4, text: "This t-shirt is a fusion of comfort and creativity. The fabric is soft, and the design speaks volumes about the designer's skill. It's like wearing a piece of art that reflects my passion for both design and fashion." },
  { name: "Ava H.", date: "August 19, 2023", stars: 4, text: "I'm not just wearing a t-shirt, I'm wearing a piece of design philosophy. The intricate details and thoughtful layout of the design make this shirt a conversation starter." },
];

const SIZES = ["Small", "Medium", "Large", "X-Large"];
const COLORS = ["#4a5240", "#2f3b2e", "#2c3e6b"];

function Stars({ rate }) {
  return (
    <span className="text-yellow-400 text-sm">
      {"★".repeat(Math.floor(rate))}{"☆".repeat(5 - Math.floor(rate))}
    </span>
  );
}

export default function Detail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { product, loading } = useSelector((state) => state.products);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("Large");
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);
  const [activeTab, setActiveTab] = useState("reviews");
  const [selectedImg, setSelectedImg] = useState(0);

  useEffect(() => {
    if (id) dispatch(getProductDetail(id));
  }, [dispatch, id]);

  const addBasket = () => {
    if (product?.id) {
      dispatch(addToCart({ id: product.id, image: product.image, name: product.title, price: product.price, quantity }));
    }
  };

  const discountedPrice = product?.price ? (product.price * 1.4).toFixed(2) : null;

  if (loading) return <div className="text-center py-24 text-lg">Loading...</div>;

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-6">
      {}
      <div className="flex items-center gap-2 text-xs text-gray-400 mb-6">
        <NavLink to="/" className="hover:text-black">Home</NavLink>
        <span>›</span>
        <NavLink to="/products" className="hover:text-black">Shop</NavLink>
        <span>›</span>
        <span className="text-black">{product?.title}</span>
      </div>

      {}
      <div className="flex flex-col md:flex-row gap-10">
        {}
        <div className="flex gap-3 md:w-1/2">
          <div className="flex flex-col gap-3">
            {[product?.image, product?.image, product?.image].map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedImg(i)}
                className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${selectedImg === i ? "border-black" : "border-gray-200"}`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
          <div className="flex-1 bg-gray-100 rounded-2xl overflow-hidden flex items-center justify-center p-6">
            <img src={product?.image} alt={product?.title} className="max-h-[420px] object-contain" />
          </div>
        </div>

        {}
        <div className="md:w-1/2 flex flex-col gap-4">
          <h1 className="font-extrabold text-2xl md:text-4xl uppercase leading-tight">{product?.title}</h1>

          <div className="flex items-center gap-2">
            <Stars rate={product?.rating?.rate || 4.5} />
            <span className="text-gray-400 text-sm">{product?.rating?.rate}/5</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-extrabold text-2xl">${product?.price}</span>
            <span className="text-gray-400 line-through text-lg">${discountedPrice}</span>
            <span className="bg-red-100 text-red-500 text-xs font-semibold px-2 py-1 rounded-full">-40%</span>
          </div>

          <p className="text-gray-500 text-sm leading-relaxed border-b border-gray-100 pb-4">
            {product?.description}
          </p>

          {}
          <div>
            <p className="text-sm font-semibold mb-2">Select Colors</p>
            <div className="flex gap-3">
              {COLORS.map((c) => (
                <button
                  key={c}
                  onClick={() => setSelectedColor(c)}
                  className={`w-8 h-8 rounded-full border-2 transition-all ${selectedColor === c ? "border-black scale-110" : "border-transparent"}`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          {}
          <div className="border-b border-gray-100 pb-4">
            <p className="text-sm font-semibold mb-2">Choose Size</p>
            <div className="flex gap-2 flex-wrap">
              {SIZES.map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedSize(s)}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${selectedSize === s ? "bg-black text-white border-black" : "bg-gray-100 text-gray-600 border-transparent hover:border-gray-300"}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {}
          <div className="flex items-center gap-4">
            <div className="flex items-center bg-gray-100 rounded-full px-4 py-2 gap-4">
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="text-xl font-bold w-6 text-center">−</button>
              <span className="text-sm font-semibold w-4 text-center">{quantity}</span>
              <button onClick={() => setQuantity(q => q + 1)} className="text-xl font-bold w-6 text-center">+</button>
            </div>
            <button
              onClick={addBasket}
              className="flex-1 bg-black text-white rounded-full py-3 text-sm font-semibold hover:bg-gray-800 transition-all"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {}
      <div className="mt-14 border-b border-gray-200">
        <div className="flex gap-8">
          {["details", "reviews", "faqs"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-sm font-medium capitalize transition-all border-b-2 ${activeTab === tab ? "border-black text-black" : "border-transparent text-gray-400 hover:text-black"}`}
            >
              {tab === "details" ? "Product Details" : tab === "reviews" ? "Rating & Reviews" : "FAQs"}
            </button>
          ))}
        </div>
      </div>

      {}
      {activeTab === "reviews" && (
        <div className="mt-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-xl">All Reviews <span className="text-gray-400 font-normal text-base">({REVIEWS.length * 8})</span></h3>
            <button className="bg-black text-white text-sm font-semibold px-5 py-2 rounded-full hover:bg-gray-800">Write a Review</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {REVIEWS.map(({ name, date, stars, text }) => (
              <div key={name} className="border border-gray-200 rounded-xl p-5">
                <div className="flex text-yellow-400 text-sm mb-2">{"★".repeat(stars)}{"☆".repeat(5 - stars)}</div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-bold text-sm">{name}</span>
                  <span className="text-green-500 text-xs">✔</span>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed mb-3">"{text}"</p>
                <p className="text-gray-400 text-xs">Posted on {date}</p>
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-8">
            <button className="border border-gray-300 text-sm font-medium px-8 py-3 rounded-full hover:bg-gray-50 transition-all">
              Load More Reviews
            </button>
          </div>
        </div>
      )}

      {activeTab === "details" && (
        <div className="mt-8 text-gray-500 text-sm leading-relaxed max-w-2xl">
          <p>{product?.description}</p>
          <p className="mt-3">Category: <span className="text-black font-medium capitalize">{product?.category}</span></p>
        </div>
      )}

      {activeTab === "faqs" && (
        <div className="mt-8 text-gray-500 text-sm max-w-2xl space-y-4">
          {["What materials are used?", "How do I care for this item?", "What is your return policy?"].map(q => (
            <div key={q} className="border-b border-gray-100 pb-4">
              <p className="font-semibold text-black mb-1">{q}</p>
              <p>Please contact our customer support team for detailed information about this product.</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
