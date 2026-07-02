import {
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaInstagram,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full bg-[#f7f8f9] mt-10">
      
      {/* 🔹 APP DOWNLOAD SECTION */}
      <div className="border-b">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          
          <h2 className="text-xl font-semibold text-[#002f34]">
            Find amazing deals on the go. <br />
            <span className="text-[#3a77ff]">Download OLX app now!</span>
          </h2>

          <div className="flex gap-3">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              alt="App Store"
              className="h-10 cursor-pointer"
            />
            <img
              src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
              alt="Play Store"
              className="h-10 cursor-pointer"
            />
            <img
              src="data:image/png;base64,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"
              alt="App Gallery"
              className="h-10 cursor-pointer"
            />

          </div>
        </div>
      </div>

      {/* 🔹 LINKS SECTION */}
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-5 gap-8 text-sm text-[#002f34]">
        
        <div>
          <h4 className="font-semibold mb-3">Popular Categories</h4>
          <ul className="space-y-2 text-gray-600">
            <li>Cars</li>
            <li>Flats for rent</li>
            <li>Mobile Phones</li>
            <li>Jobs</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Trending Searches</h4>
          <ul className="space-y-2 text-gray-600">
            <li>Bikes</li>
            <li>Watches</li>
            <li>Books</li>
            <li>Dogs</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">About Us</h4>
          <ul className="space-y-2 text-gray-600">
            <li>OLX Blog</li>
            <li>Contact Us</li>
            <li>OLX for Businesses</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">OLX</h4>
          <ul className="space-y-2 text-gray-600">
            <li>Help</li>
            <li>Sitemap</li>
            <li>Terms of use</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Follow Us</h4>

          <div className="flex gap-3 mb-6">
            <span className="icon"><FaFacebookF /></span>
            <span className="icon"><FaTwitter /></span>
            <span className="icon"><FaYoutube /></span>
            <span className="icon"><FaInstagram /></span>
          </div>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="border border-[#002f34] px-4 py-2 rounded-full text-xs hover:bg-[#002f34] hover:text-white transition"
          >
            ↑ Back to top
          </button>
        </div>
      </div>

      {/* 🔹 BOTTOM BAR */}
      <div className="bg-[#002f34] text-white py-4 text-sm">
       <div className="max-w-7xl mx-auto px-6 flex justify-end">
        Classifieds in Pakistan. © 2006–2026 OLX
       </div>
      </div>

    </footer>
  );
};

export default Footer;
