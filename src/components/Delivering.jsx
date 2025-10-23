function Delivering() {
  const data = [
    {
      text: "“The team perfectly fit the specialized skill set required. They focused on the most essential features helping us launch the platform eight months faster than planned.”",
      name: "Kady Baker",
      title: "Product Manager at Bookmark",
      img: "/kady.jpg",
    },
    {
      text: "“We needed to automate our entire onboarding process. The team came in and built out the whole journey. Since going live, user retention has gone through the roof!”",
      name: "Aiysha Reese",
      title: "Founder of Manage",
      img: "/aisha.jpg",
    },
    {
      text: "“Amazing. Our team helped us build an app that delivered a new experience for hiring a physio. The launch was an instant success with 100k downloads in the first month.”",
      name: "Arthur Clarke",
      title: "Co-founder of MyPhysio",
      img: "/arthur.jpg",
    },
  ];

  const iconQuote = "/icon-quotes.svg";

  return (
    <section className="relative bg-[#004047] py-24 px-6 text-white overflow-hidden">
      <img
        src="/delivering-square.svg"
        alt=""
        className="absolute top-0 left-0 w-48"
      />

      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold">
          Delivering real results for top companies.
          <br />
          Some of our <span className="text-[#79C8C7]">success stories.</span>
        </h2>
      </div>
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12 text-center">
        {data.map((info) => (
          <div className="flex flex-col items-center justify-between bg-transparent">
            <img src={iconQuote} alt="" className=" w-20 opacity-40 mb-4" />
            <p className="text-sm md:text-base leading-relaxed mb-8 max-w-sm">
              {info.text}
            </p>
            <div>
              <h4 className="font-bold text-[#79C8C7]">{info.name}</h4>
              <h6 className="italic text-sm opacity-80 mb-6">{info.title}</h6>
              <img
                src={info.img}
                className="w-16 h-16 ml-8 rounded-full border-2 border-[#79C8C7]"
              />
            </div>
          </div>
        ))}
      </div>
      <img
        src="/delivering-circle.svg"
        alt=""
        className="absolute right-0 bottom-0 w-48"
      />
    </section>
  );
}

export default Delivering;
