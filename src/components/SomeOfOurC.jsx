function SomeOfOurC() {
  return (
    <section className="relative bg-[#012F34] py-20 flex flex-col items-center overflow-hidden">
      <img
        src="/clients-circle.svg"
        alt=""
        className="absolute top-0 left-0 w-32 md:w-48"
      />

      <h1 className="text-white font-bold text-3xl md:text-4xl lg:text-5xl mb-12 text-center">
        Some of our clients
      </h1>

      <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16 lg:gap-24 px-6">
        <img
          src="/the-verge.png"
          alt="The Verge"
          className="w-28 md:w-36 lg:w-40"
        />
        <img
          src="/the-jakarta.png"
          alt="The Jakarta Post"
          className="w-32 md:w-40 lg:w-48"
        />
        <img
          src="/bitmap.png"
          alt="The Guardian"
          className="w-28 md:w-36 lg:w-40"
        />
        <img
          src="/techradar.png"
          alt="TechRadar"
          className="w-28 md:w-36 lg:w-40"
        />
        <img
          src="/gadgets.png"
          alt="Gadgets Now"
          className="w-28 md:w-36 lg:w-40"
        />
      </div>
    </section>
  );
}

export default SomeOfOurC;
