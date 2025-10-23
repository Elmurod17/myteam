function MeetTheDirectors() {
  const data = [
    {
      img: "/nikita.jpg",
      name: "Nikita Marks",
      job: "Founder & CEO",
      icon: "/plus.png",
    },
    {
      img: "/cristian.jpg",
      name: "Cristian Duncan",
      job: "Co-founder & COO",
      icon: "/plus.png",
    },
    {
      img: "/cruz.jpg",
      name: "Cruz Hamer",
      job: "Co-founder & CTO",
      icon: "/plus.png",
    },
    {
      img: "/drake.jpg",
      name: "Drake Heaton",
      job: "Business Development Lead",
      icon: "/plus.png",
    },
    {
      img: "/griffin.jpg",
      name: "Griffin Wise",
      job: "Lead Marketing",
      icon: "/plus.png",
    },
    {
      img: "/aden.jpg",
      name: "Aden Allan",
      job: "“Empowered teams create truly amazing products. Set the north star and let them follow it.”",
      icon: "/iks.png",
      social: true,
    },
  ];

  return (
    <section className="relative bg-[#004047] py-24 flex flex-col items-center text-center text-white overflow-hidden">
      <img
        src="/meet-circle.svg"
        alt=""
        className="absolute top-0 left-0 w-30 opacity-40"
      />

      <h1 className="text-4xl font-semibold mb-16">Meet the directors</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 w-[90%] max-w-6xl">
        {data.map((info) => (
          <div className="relative bg-[#012F34] p-8 flex flex-col items-center text-center">
            <img
              src={info.img}
              alt={info.name}
              className="w-24 h-24 rounded-full mb-6 border-2 border-[#ffffff]"
            />
            <h5 className="text-lg font-medium mb-2">{info.name}</h5>

            {!info.social ? (
              <p className="text-[#79C8C7] text-sm mb-10">{info.job}</p>
            ) : (
              <p className="text-[#79C8C7] text-sm mb-6 px-2">{info.job}</p>
            )}
            <img
              src={info.icon}
              alt="icon"
              className="absolute bottom-[-20px] w-10 cursor-pointer"
            />
          </div>
        ))}
      </div>

      <img
        className="absolute bottom-0 right-0 w-30 opacity-40"
        src="/directors-rect.svg"
        alt=""
      />
    </section>
  );
}

export default MeetTheDirectors;
