import { Link } from "react-router-dom";

function Navbar() {
  return (
    <section className="bg-[#014E56] h-150 ">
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
        <img className="h-40 w-20 mt-30" src="/circle.png" alt="" />
        <div className="flex">
          <img
            className="w-100 h-50 mt-28 ml-30"
            src="/FindTheBestTalent.svg"
            alt=""
          />
          <p className="text-white ml-65 mt-48">
            Finding the right people and building high <br /> performing teams
            can be hard. Most companies <br /> aren’t tapping into the abundance
            of global talent. <br /> We’re about to change that.
          </p>
        </div>
      </div>
      <img className="h-40 w-80 ml-230 mt-12" src="/circle2.svg" alt="" />
    </section>
  );
}

export default Navbar;
