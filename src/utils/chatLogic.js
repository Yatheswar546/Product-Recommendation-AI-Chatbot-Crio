import sampleData from "../aiData/sampleData.json";
import sampleProductData from "../aiData/sampleProductData.json";

export const FALLBACK_RESPONSE = "Sorry, I did not understand your query!";

export const getProduct = (query) => {
  const normalizedQuery = query.trim().toLowerCase();

  return sampleData.find(
    (item) => item.question.toLowerCase() === normalizedQuery
  );
};

export const getBudgetRecommendation = (product, budget) => {
  const normalizedBudget = budget.trim().replace(/\s+/g, " ");

  const searchQuestion = `${product} ${normalizedBudget}`.toLowerCase();

  return sampleProductData.find(
    (item) => item.question.toLowerCase() === searchQuestion
  );
};

export const getProductBudgetPrompt = (product) => {
  const productData = getProduct(product);

  return productData ? productData.response : FALLBACK_RESPONSE;
};
