import { useQuery } from "@apollo/client/react";
import { GET_CATEGORIES } from "../graphql/queries";

const useCategories = () => {
  const { data, loading, error } = useQuery(GET_CATEGORIES);

    return {
      categories: data?.categoryList || [],
      loading,
      error,
    };
};

export default useCategories;
