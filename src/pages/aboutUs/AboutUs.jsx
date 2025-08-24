import { FaGlobe, FaTruck, FaShieldAlt, FaUsers, FaSmile } from "react-icons/fa";

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white py-20 px-6 text-center shadow-lg">
        <h1 className="text-5xl font-extrabold mb-4">About ShoppyGlobe</h1>
        <p className="max-w-3xl mx-auto text-lg opacity-90">
          Redefining online shopping by connecting you to the world’s best products 
          with speed, trust, and simplicity.
        </p>
      </div>

      {/* Content Section */}
      <div className="max-w-6xl mx-auto px-6 py-16 space-y-16">
        
        {/* Who we are */}
        <section className="text-center">
          <h2 className="text-3xl font-semibold mb-4 text-emerald-400">Who We Are</h2>
          <p className="text-gray-300 leading-relaxed max-w-3xl mx-auto">
            ShoppyGlobe is more than an eCommerce store – it’s a global marketplace 
            where innovation meets convenience. We bring together trusted sellers and 
            quality products across categories like fashion, electronics, lifestyle, 
            and essentials – making shopping truly borderless.
          </p>
        </section>

        {/* Vision & Mission */}
        <section className="grid md:grid-cols-2 gap-12 text-center">
          <div className="bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-emerald-500/40 transition">
            <h2 className="text-2xl font-semibold mb-3 text-teal-400">Our Vision</h2>
            <p className="text-gray-300 leading-relaxed">
              To empower customers worldwide with a seamless, enjoyable shopping 
              experience that combines technology, trust, and global access.
            </p>
          </div>
          <div className="bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-emerald-500/40 transition">
            <h2 className="text-2xl font-semibold mb-3 text-teal-400">Our Mission</h2>
            <p className="text-gray-300 leading-relaxed">
              To make shopping effortless and secure by providing diverse products, 
              reliable delivery, and top-notch customer support – all in one place.
            </p>
          </div>
        </section>

        {/* What Makes Us Different */}
        <section>
          <h2 className="text-3xl font-semibold mb-8 text-emerald-400 text-center">
            What Makes Us Different
          </h2>
          <div className="grid md:grid-cols-3 gap-10">
            <div className="bg-gray-800 p-6 rounded-xl text-center shadow-md hover:shadow-emerald-400/30 transition">
              <FaGlobe className="text-4xl text-emerald-400 mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Global Reach</h3>
              <p className="text-gray-400">Products sourced from trusted sellers worldwide.</p>
            </div>
            <div className="bg-gray-800 p-6 rounded-xl text-center shadow-md hover:shadow-emerald-400/30 transition">
              <FaTruck className="text-4xl text-emerald-400 mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Fast Delivery</h3>
              <p className="text-gray-400">Quick and reliable shipping with live tracking.</p>
            </div>
            <div className="bg-gray-800 p-6 rounded-xl text-center shadow-md hover:shadow-emerald-400/30 transition">
              <FaShieldAlt className="text-4xl text-emerald-400 mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Secure Shopping</h3>
              <p className="text-gray-400">Safe payments and buyer protection guaranteed.</p>
            </div>
            <div className="bg-gray-800 p-6 rounded-xl text-center shadow-md hover:shadow-emerald-400/30 transition">
              <FaUsers className="text-4xl text-emerald-400 mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Community Focused</h3>
              <p className="text-gray-400">Built on trust between buyers, sellers, and us.</p>
            </div>
            <div className="bg-gray-800 p-6 rounded-xl text-center shadow-md hover:shadow-emerald-400/30 transition">
              <FaSmile className="text-4xl text-emerald-400 mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Customer Happiness</h3>
              <p className="text-gray-400">Easy returns & dedicated 24/7 support team.</p>
            </div>
          </div>
        </section>

        {/* Our Promise */}
        <section className="text-center">
          <h2 className="text-3xl font-semibold mb-4 text-emerald-400">Our Promise</h2>
          <p className="text-gray-300 max-w-3xl mx-auto leading-relaxed">
            At ShoppyGlobe, we promise more than just products. We promise 
            <span className="text-emerald-400 font-semibold"> trust, quality, and convenience</span>. 
            Every click should feel rewarding, and every delivery should bring 
            you a little more joy.
          </p>
        </section>
      </div>
    </div>
  );
};

export default AboutUs;
