"use client";
import axiosClient from "@/lib/api/axiosClient";
import { useQuery } from "@tanstack/react-query";

type getProductsSearchParams = {
  page?: number;
  limit?: number;
  search?: string;
  categoryId?: string;
  minPrice?: number;
  maxPrice?: number;
};

const getProducts = async ({
  searchParams,
}: {
  searchParams: getProductsSearchParams;
}) => {
  const { data } = await axiosClient.get("/products", {
    params: {
      ...searchParams,
    },
  });
  return data;
};

const getProductById = async (id: string) => {
  const { data } = await axiosClient.get(`/products/${id}`);
  return data;
};

export function useProductsQuery<T>({
  searchParams,
  productId,
}: {
  searchParams?: getProductsSearchParams;
  productId?: string;
}) {
  const { page, limit, search, categoryId, minPrice, maxPrice } =
    searchParams || {};
  const { data, isLoading, isError, error, isSuccess } = useQuery<T>({
    queryFn: () =>
      getProducts({
        searchParams: searchParams ? searchParams : {},
      }),
    queryKey: [
      "products-list",
      { page, limit, search, categoryId, minPrice, maxPrice },
    ],
  });

  const { data: product } = useQuery<{
    data: Product;
    message: string;
  }>({
    queryFn: () => getProductById(String(productId)),
    queryKey: ["product", productId],
  });

  return {
    data,
    isLoading,
    isError,
    error,
    isSuccess,
    product: product?.data || null,
  };
}
