import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-[#002529] text-white py-10 px-20 flex justify-between items-center">
      <div className="flex flex-col space-y-4">
        <h2 className="text-3xl font-bold ml-15">myteam</h2>
        <div className="flex gap-1 text-sm">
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
      </div>
      <div className="text-gray-400 text-sm leading-6">
        <p>987 Hillcrest Lane</p>
        <p>Irvine, CA</p>
        <p>California 92714</p>
        <p>Call Us : 949-833-7432</p>
      </div>
      <div className="flex flex-col items-end space-y-4">
        <div className="flex space-x-5">
          <img src="/facebook.svg" />
          <img src="/pinterest.svg" />
          <img src="/twitter.svg" />
        </div>
        <p className="text-gray-400 text-sm">
          Copyright 2020. All Rights Reserved
        </p>
      </div>
    </footer>
  );
}

export default Footer;
