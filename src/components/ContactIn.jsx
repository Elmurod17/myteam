import { Link } from "react-router-dom";

function ContactIn() {
  return (
    <section className="bg-[#014E56] min-h-screen text-white font-sans">
      <nav className="flex justify-between items-center px-40 py-10">
        <div className="flex items-center space-x-16">
          <img src="/myteam.svg" alt="myteam" />
          <div className="flex space-x-8">
            <Link to="/" className="text-white hover:underline">
              home
            </Link>
            <Link to="/about" className="text-white hover:underline">
              about
            </Link>
          </div>
        </div>
        <Link to="/contact">
          <button className="border-2 border-white px-6 py-1 rounded-full hover:bg-white hover:text-[#014E56] transition">
            contact us
          </button>
        </Link>
      </nav>

      <div className="flex justify-between px-40 mt-20">
        <div>
          <h1 className="text-6xl font-bold">Contact</h1>
          <h3 className="text-[#F67E7E] text-3xl font-semibold mt-8">
            Ask us about
          </h3>

          <div className="mt-10 space-y-6">
            <div className="flex items-center space-x-6">
              <img src="/experienced.svg" alt="" className="w-12 h-12" />
              <p className="font-semibold">The quality of our talent network</p>
            </div>

            <div className="flex items-center space-x-6">
              <img src="/easy.svg" alt="" className="w-12 h-12" />
              <p className="font-semibold">
                Usage & implementation of our software
              </p>
            </div>
            <div className="flex items-center space-x-6">
              <img src="/enhanced.svg" alt="" className="w-12 h-12" />
              <p className="font-semibold">How we help drive innovation</p>
            </div>
          </div>
        </div>

        <form className="w-[450px] space-y-6">
          <input
            type="text"
            placeholder="Name"
            className="w-full bg-transparent border-b text-gray-400 border-gray-400 py-2 focus:outline-none"
          />
          <input
            type="email"
            placeholder="Email Address"
            className="w-full bg-transparent border-b text-gray-400 border-gray-400 py-2 focus:outline-none"
          />
          <input
            type="text"
            placeholder="Company Name"
            className="w-full bg-transparent border-b text-gray-400 border-gray-400 py-2 focus:outline-none"
          />
          <input
            type="text"
            placeholder="Title"
            className="w-full bg-transparent border-b text-gray-400 border-gray-400 py-2 focus:outline-none"
          />
          <textarea
            placeholder="Message"
            className="w-full bg-transparent border-b text-gray-400 border-gray-400 py-2 focus:outline-none resize-none"
          />
          <button
            type="submit"
            className="bg-white text-[#014E56] px-6 py-2 rounded-full font-semibold hover:bg-[#F67E7E] hover:text-white transition"
          >
            submit
          </button>
        </form>
      </div>
    </section>
  );
}

export default ContactIn;
