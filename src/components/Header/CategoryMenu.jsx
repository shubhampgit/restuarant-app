import Container from "../common/Container";
import useCategories from "../../hooks/useCategories";
import { Link } from "react-router-dom";

const CategoryMenu = () => {
  const { categories, loading } = useCategories();

  if (loading) return null;

  return (
    <div className="bg-gray-800 border-t border-gray-700 border-b">
      <Container>
        <ul className="flex justify-center gap-10 py-4 text-lg font-semibold text-white">

          {categories.map((cat) => (
            <li key={cat.id} className="relative group">

              {/* Parent */}
              <Link
                to={`/category/${cat.url_key}`}
                className="hover:text-green-400"
              >
                {cat.name}
              </Link>

              {/* Dropdown */}
              {cat.children?.length > 0 && (
                <ul className="absolute left-0 top-full mt-2 w-48 
                  bg-gray-900 shadow-lg rounded-md 
                  opacity-0 invisible 
                  group-hover:opacity-100 group-hover:visible 
                  transition duration-200"
                >
                  {cat.children.map((child) => (
                    <li key={child.id}>
                      <Link
                        to={`/category/${child.url_key}`}
                        className="block px-4 py-2 hover:bg-gray-700"
                      >
                        {child.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}

            </li>
          ))}

        </ul>
      </Container>
    </div>
  );
};

export default CategoryMenu;