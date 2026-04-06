import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";

const client = new ApolloClient({
  link: new HttpLink({
    uri: "/graphql",
    headers: {
      Store: "default",
    },
  }),
  cache: new InMemoryCache(),
});

export default client;