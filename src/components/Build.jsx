function Build() {
  const data = [
    {
      img: "/experienced.svg",
      title: "Experienced Individuals",
      description:
        "Our network is made up of highly experienced professionals who are passionate about what they do.",
    },
    {
      img: "/easy.svg",
      title: "Easy to Implement",
      description:
        "Our processes have been refined over years of implementation meaning our teams always deliver.",
    },
    {
      img: "/enhanced.svg",
      title: "Enhanced Productivity",
      description:
        "Our customized platform with in-built analytics helps you manage your distributed teams.",
    },
  ];

  return (
    <section className="flex bg-[#012F34] h-150">
      <div>
        <img className="ml-40 mt-40" src="/build.svg" alt="" />
      </div>
      <div>
        {data.map((info) => (
          <div className="flex">
            <div className="flex gap-10 text-white ml-50 mt-20">
              <img src={info.img} alt="" />
              <div>
                <h4 className="text-2xl text-[#F67E7E] ">{info.title}</h4>
                <p>{info.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <img className="h-50 mt-100 ml-64" src="/build-circle.svg" alt="" />
    </section>
  );
}

export default Build;
