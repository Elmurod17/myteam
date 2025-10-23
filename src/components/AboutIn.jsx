import { Link } from "react-router-dom";

function AboutIn() {
  return (
    <section className="bg-[#014E56] h-120 ">
      <nav className="flex justify-between">
        <div className="flex mt-10 ml-40">
          <img src="/myteam.svg" alt="myteam" />

          <Link
            to="/"
            className="flex items-center text-white ml-16 hover:underline"
          >
            home
          </Link>
          <Link
            to="/about"
            className="flex items-center text-white ml-8 hover:underline"
          >
            about
          </Link>
        </div>
        <div className="mt-10 mr-40">
          <Link to="/contact">
            <button className="text-white border-2 pt-1 pb-1 pl-5 pr-5 rounded-3xl hover:bg-white hover:text-[#014E56]">
              contact us
            </button>
          </Link>
        </div>
      </nav>

      <div className="flex">
        <h1 className="text-white font-bold text-5xl mt-28 ml-40">About</h1>
        <p className="text-white ml-50 mt-35">
          We help companies build dynamic teams made up of top global talent.
          Using our <br /> network of passionate professionals we drive
          innovation and deliver incredible <br /> outcomes. Talented, diverse
          teams shape the best products and experiences. We’ll <br /> bring
          those teams to you.
        </p>
      </div>
      <img
        className="absolute ml-355 top-0 mt-70"
        src="/about-circle.svg"
        alt=""
      />
    </section>
  );
}

export default AboutIn;
