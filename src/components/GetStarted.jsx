import { Link } from "react-router-dom";

function GetStarted() {
  return (
    <section className="relative flex justify-around items-center h-70 bg-[#F67E7E] overflow-hidden">
      <img
        className="absolute bottom-0 left-0"
        src="/getStarted-circle.svg"
        alt=""
      />

      <h1 className="text-[#012F34] font-bold text-5xl">
        Ready to get started?
      </h1>

      <Link to="/contact">
        <button className="text-[#012F34] border-2 pt-1 pb-1 pl-5 pr-5 rounded-3xl hover:bg-white hover:text-[#014E56]">
          contact us
        </button>
      </Link>
    </section>
  );
}

export default GetStarted;
