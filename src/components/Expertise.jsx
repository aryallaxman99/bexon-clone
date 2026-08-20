import { Lightbulb, Trophy, Headset } from "lucide-react";

const Expertise = () => {
  return (
    <div className="flex flex-col justify-center items-center mt-28">
      <div className="flex w-fit items-center border border-dashed rounded-md border-gray-300 px-4 py-2 mb-4">
        <div class="w-16 overflow-hidden">
          <img
            src="https://themejunction.net/html/bexon/demo/assets/images/logos/logo-2.webp"
            class="w-full h-auto block"
            alt="logo"
          />
        </div>
        <span className="uppercase text-lg font-medium -ml-11">
          choose the best
        </span>
      </div>
      <div className="text-center text-5xl">
        <h1>Empowering Business</h1>
        <h1>
          with
          <span className="text-primary"> Expertise.</span>
        </h1>
      </div>
      <div className="flex px-32 py-12 justify-between gap-6">
        <ExpertiseBox />
      </div>
    </div>
  );
};

export default Expertise;

const ExpertiseBox = () => {
  const expertise = [
    {
      icon: Lightbulb,
      title: "Innovative Solutions",
      description:
        "We stay ahead of the curve, leveraging cutting-edge technologies and strategies to keep you competitive in a marketplace.",
    },
    {
      icon: Trophy,
      title: "Award-Winning Expertise",
      description:
        "Recognized by industry leaders, our award-winning team has a proven record of delivering excellence across projects.",
    },
    {
      icon: Headset,
      title: "Dedicated Support",
      description:
        "Our team is always available to address your concerns, providing quick and effective solution to keep your business",
    },
  ];
  return (
    <>
      {expertise.map((i, index) => {
        const Icon = i.icon;
        return (
          <div
            className="group border-0 rounded-xl px-6 py-10 bg-white text-primary hover:bg-primary hover:text-white"
            key={index}
          >
            <Icon className="w-16 h-16 mb-8" strokeWidth={1} />
            <div className="text-black group-hover:text-white">
              <h2 className="text-2xl font-medium mb-3">{i.title}</h2>
              <p>{i.description}</p>
            </div>
          </div>
        );
      })}
    </>
  );
};
