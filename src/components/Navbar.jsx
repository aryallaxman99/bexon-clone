import { ArrowUpRight, ChevronDown, MenuIcon, Search } from "lucide-react";

const Navbar = () => {
  return (
    <div className="flex items-center justify-between border-0 rounded-b-xl mx-7 bg-white px-7 py-6">
      <div className="max-w-36 hover:cursor-pointer">
        <img
          src="https://themejunction.net/html/bexon/demo/assets/images/logos/logo.webp"
          alt="logo"
        />
      </div>
      <div>
        <nav className="block">
          <ul className="flex gap-6 text-md font-medium">
            <li className="hover:text-primary hover:cursor-pointer flex gap-2 group text-center">
              <span>Home</span>
              <div className="transition-transform duration-300 group-hover:-rotate-180">
                <ChevronDown />
              </div>
            </li>
            <li className="hover:text-primary hover:cursor-pointer flex gap-2 group text-center">
              Pages
              <div className="transition-transform duration-300 group-hover:-rotate-180 ">
                <ChevronDown />
              </div>
            </li>
            <li className="hover:text-primary hover:cursor-pointer flex gap-2 group text-center">
              Services
              <div className="transition-transform duration-300 group-hover:-rotate-180 ">
                <ChevronDown />
              </div>
            </li>
            <li className="hover:text-primary hover:cursor-pointer flex gap-2 group text-center">
              Protfolio
              <div className="transition-transform duration-300 group-hover:-rotate-180 ">
                <ChevronDown />
              </div>
            </li>
            <li className="hover:text-primary hover:cursor-pointer flex gap-2 group text-center">
              Blog
              <div className="transition-transform duration-300 group-hover:-rotate-180 ">
                <ChevronDown />
              </div>
            </li>
            <li className="hover:text-primary hover:cursor-pointer">Contact</li>
          </ul>
        </nav>
      </div>
      <div className="flex justify-between items-center gap-6">
        <div className="border-0 rounded-full p-2 bg-gray-200 hover:cursor-pointer">
          <Search />
        </div>
        <div className="flex gap-3 items-center text-white bg-primary border-0 rounded-4xl pl-5 pr-1.5 py-1 hover:cursor-pointer group">
          <TextAnimation />
          <div className="border-0 rounded-full p-2 bg-gray-900 transition-transform duration-500 group-hover:rotate-45">
            <ArrowUpRight />
          </div>
        </div>
        <div className="hover:cursor-pointer">
          <MenuIcon />
        </div>
      </div>
    </div>
  );
};

export default Navbar;

const TextAnimation = () => {
  return (
    <div class="group relative inline-block h-6 overflow-hidden font-bold text-l">
      <span class="block transition-transform duration-300 ease-out group-hover:-translate-y-full">
        Let's Talk
      </span>

      <span class="absolute top-full left-0 block w-full transition-transform duration-300 ease-out group-hover:-translate-y-full">
        Let's Talk
      </span>
    </div>
  );
};
