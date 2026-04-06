import TopBar from "./TopBar";
import MainHeader from "./MainHeader";
import CategoryMenu from "./CategoryMenu";

const Header = () => {
  return (
    <header className="sticky top-0 z-50">
      <TopBar />
      <MainHeader />
      <CategoryMenu />
    </header>
  );
};

export default Header;