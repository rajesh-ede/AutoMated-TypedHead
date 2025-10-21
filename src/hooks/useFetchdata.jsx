import { useCallback } from "react";

const useFetchdata = () => {
  const fetchSuggestions = useCallback(async (query) => {
    try {
      const response = await fetch(
        `https://dummyjson.com/recipes/search?q=${query}`
      );
      if (!response.ok) {
        throw new Error("Network is not respond properly");
      }
      const result = await response.json();
      return result.recipes;
    } catch (error) {
      console.error("Failed to fetch recipes", error);
      return [];
    }
  }, []);
  return { fetchSuggestions };
};
export default useFetchdata;
