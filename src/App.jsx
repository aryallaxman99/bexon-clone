import { MoveUpRight } from "lucide-react";
import Navbar from "./components/Navbar";
import Expertise from "./components/Expertise";

function App() {
  return (
    <div className="bg-background px-4 pb-12">
      <Navbar />
      <div className="flex gap-4 my-4">
        <BannerLeftBox />
        <BannerRightBox />
      </div>
      <Expertise />
    </div>
  );
}

export default App;

const BannerLeftBox = () => {
  return (
    <div className="w-full border rounded-3xl px-8 py-12 bg-theme">
      <div className="items-center rounded-2xl text-white font-semibold p-18 overflow-hidden">
        <p className="text-medium uppercase pb-3 border border-gray-700 border-dashed w-fit p-3 rounded-md">
          Recognized for Excellence
        </p>
        <div className="flex">
          <h1 className="text-5xl">
            Driving Excellence Through Evolution and
            <span className="text-primary"> Trust.</span>
          </h1>
        </div>
      </div>
      <div className="w-fit pl-32">
        <div className="flex h-32 w-110 items-center justify-between border-y border-dashed border-gray-700 p-3 gap-4">
          <div className="border-r border-dashed border-gray-700 pr-4 cursor-pointer group">
            <div className="text-white">
              <MoveUpRight className="w-12 h-12" />
            </div>
          </div>
          <span className="text-gray-400 font-medium">
            Represents growth, expansion, and modern business solution present
            growth, expansion.
          </span>
        </div>
      </div>
    </div>
  );
};

const BannerRightBox = () => {
  const people = [
    {
      name: "John Doe",
      image:
        "https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3387&q=80",
    },
    {
      name: "Robert Johnson",
      image:
        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXZhdGFyfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    {
      name: "Jane Smith",
      image:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8YXZhdGFyfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
  ];
  return (
    <div className="w-full relative rounded-3xl overflow-hidden">
      <div className="absloute right-0 top-0">
        <img
          src="https://themejunction.net/html/bexon/demo/assets/images/hero/hero-img.webp"
          alt="hero-image"
          className="object-fill w-full h-full"
        />
      </div>
      <div className="px-4 py-6 absolute left-0 bottom-0 z-10 w-fit rounded-xl bg-white items-center">
        <div className="flex mb-3">
          {people.map((p, index) => (
            <div className="relative -mr-4" key={index}>
              <img
                height={100}
                width={100}
                src={p.image}
                alt={p.name}
                className="relative m-0 h-14 w-14 rounded-full border-2 border-white object-cover object-top p-0"
              />
            </div>
          ))}
          <div className="relative text-center text-4xl text-white bg-primary m-0 h-14 w-14 rounded-full border-2 border-white object-cover object-top p-0">
            +
          </div>
        </div>

        <div className="text-4xl font-bold">30K</div>
        <p className="mt-3 text-md text-gray-500">
          Happy customer we have
          <br />
          world-wide.
        </p>
      </div>
    </div>
  );
};
