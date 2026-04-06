import { Link } from "react-router-dom";
import logo from '../../assets/logo.png';

const Logo = () => {
  return (
    <Link to="/" className="flex items-center">
      <img
        src={logo}
        alt="Pure Veg Circle Logo"
        className="h-30 md:h-30 w-30"
      />
    </Link>
  );
};

export default Logo;