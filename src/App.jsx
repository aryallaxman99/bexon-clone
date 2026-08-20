import { MoveUpRight } from "lucide-react";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="bg-background px-4">
      <Navbar />
      <div className="flex gap-4 mt-4">
        <BannerLeftBox />
        <BannerLeftBox />
      </div>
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
