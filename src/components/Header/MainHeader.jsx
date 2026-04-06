import Container from "../common/Container";
import { FaShoppingCart, FaHeart, FaUser } from "react-icons/fa";
import Logo from "../common/Logo";

const MainHeader = () => {
  return (
    <div className="bg-gray-900 text-white shadow-md">
      <Container>
        <div className="flex items-center justify-between py-5">
          {/* Logo */}
          <Logo />

          {/* Search */}
          <div className="flex-1 mx-10 max-w-xl">
            <input
              type="text"
              placeholder="Search for food..."
              className="w-full px-5 py-3 rounded-full 
          text-base
          bg-gray-800 text-white 
          border border-gray-700 
          placeholder-gray-400
          focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          {/* Icons */}
          <div className="flex items-center gap-8 text-xl">
            <FaUser className="cursor-pointer hover:text-green-400" />

            <FaHeart className="cursor-pointer hover:text-green-400" />

            <div className="relative cursor-pointer hover:text-green-400">
              <FaShoppingCart />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1 rounded-full">
                2
              </span>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default MainHeader;
