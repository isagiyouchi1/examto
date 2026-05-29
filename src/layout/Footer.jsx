import { FaTwitter, FaFacebookF, FaInstagram, FaGithub } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="mt-16">

      {}
      <div className="max-w-[1400px] mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-black font-extrabold text-3xl md:text-4xl uppercase">Our Happy Customers</h2>
          <div className="flex gap-3">
            <button className="text-xl hover:opacity-60">←</button>
            <button className="text-xl hover:opacity-60">→</button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 overflow-hidden">
          {[
            {
              name: "Sarah M.",
              review: "\"I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations.\""
            },
            {
              name: "Alex K.",
              review: "\"Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions.\""
            },
            {
              name: "James L.",
              review: "\"As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends.\""
            }
          ].map(({ name, review }) => (
            <div key={name} className="border border-gray-200 rounded-xl p-6">
              <div className="flex text-yellow-400 text-lg mb-3">★★★★★</div>
              <div className="flex items-center gap-2 mb-3">
                <span className="font-bold text-sm">{name}</span>
                <span className="text-green-500 text-sm">✔</span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">{review}</p>
            </div>
          ))}
        </div>
      </div>

      {}
      <div className="bg-black mx-4 md:mx-10 rounded-2xl px-8 md:px-16 py-10 flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
        <h3 className="text-white font-extrabold text-2xl md:text-4xl uppercase leading-tight max-w-sm">
          Stay Upto Date About Our Latest Offers
        </h3>
        <div className="flex flex-col gap-3 w-full max-w-sm">
          <div className="flex items-center bg-white rounded-full px-4 h-[48px] gap-2">
            <span className="text-gray-400">✉</span>
            <input
              type="email"
              placeholder="Enter your email address"
              className="outline-none text-sm w-full bg-transparent"
            />
          </div>
          <button className="bg-white text-black font-semibold text-sm rounded-full h-[48px] hover:bg-gray-100 transition-all">
            Subscribe to Newsletter
          </button>
        </div>
      </div>

      {}
      <div className="border-t border-gray-200 bg-gray-50">
        <div className="max-w-[1400px] mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-6 gap-8">
          {}
          <div className="col-span-2 md:col-span-1">
            <h1 className="font-extrabold text-2xl mb-3">SHOP.CO</h1>
            <p className="text-gray-500 text-xs leading-relaxed mb-4">
              We have clothes that suits your style and which you're proud to wear. From women to men.
            </p>
            <div className="flex gap-3 mt-2">
              <a href="#" className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-all text-sm"><FaTwitter /></a>
              <a href="#" className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-all text-sm"><FaFacebookF /></a>
              <a href="#" className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-all text-sm"><FaInstagram /></a>
              <a href="#" className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-all text-sm"><FaGithub /></a>
            </div>
          </div>

          {[
            {
              title: "COMPANY",
              links: ["About", "Features", "Works", "Career"]
            },
            {
              title: "HELP",
              links: ["Customer Support", "Delivery Details", "Terms & Conditions", "Privacy Policy"]
            },
            {
              title: "FAQ",
              links: ["Account", "Manage Deliveries", "Orders", "Payments"]
            },
            {
              title: "RESOURCES",
              links: ["Free eBooks", "Development Tutorial", "How to - Blog", "Youtube Playlist"]
            }
          ].map(({ title, links }) => (
            <div key={title}>
              <h4 className="font-bold text-xs tracking-widest mb-4">{title}</h4>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-500 text-sm hover:text-black transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {}
        <div className="border-t border-gray-200 max-w-[1400px] mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-400 text-xs">Shop.co © 2000-2023, All Rights Reserved</p>
          <div className="flex items-center gap-2">
            {["VISA", "MC", "PayPal", "Apple Pay", "G Pay"].map((pay) => (
              <span key={pay} className="bg-white border border-gray-200 rounded px-2 py-1 text-xs font-semibold text-gray-600">{pay}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
