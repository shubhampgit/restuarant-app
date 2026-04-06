import { gql } from "@apollo/client";

export const GET_CATEGORIES = gql`
  query {
    categoryList(filters: { parent_id: { eq: "2" } }) {
      id
      name
      url_key
      children {
        id
        name
        url_key
      }
    }
  }
`;
