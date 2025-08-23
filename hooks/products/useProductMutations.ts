"use client";

import axiosClient from "@/lib/api/axiosClient";
import { setApiErrors } from "@/lib/utils";
import { productValidationSchema } from "@/lib/validations/products.validations";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FieldValues, UseFormSetError } from "react-hook-form";
import { toast } from "sonner";
import * as yup from "yup";

// Narrow unknown/mixed image inputs into a File
function getFileFromInput(input: unknown): File | null {
  if (input instanceof File) return input;
  if (
    input &&
    typeof input === "object" &&
    "file" in (input as { file?: unknown }) &&
    (input as { file?: unknown }).file instanceof File
  ) {
    return (input as { file: File }).file;
  }
  return null;
}

type FormDataShape = yup.InferType<typeof productValidationSchema>;
const create = async (data: FormDataShape) => {
  const formData = new FormData();
  formData.append("name", data.name);
  formData.append("description", data.description);
  formData.append("sku", data.sku);
  formData.append("price", data.price.toString());
  formData.append("priceAfterDiscount", data.priceAfterDiscount.toString());
  formData.append("categoryId", data.categoryId);
  formData.append("status", data.status);
  data.variants.forEach((variant, i) => {
    const variantFile = getFileFromInput(variant.image);
    if (variantFile) {
      formData.append(`variants[${i}][image]`, variantFile);
    }
    formData.append(`variants[${i}][sku]`, variant.sku);
    formData.append(`variants[${i}][price]`, variant.price.toString());
    formData.append(`variants[${i}][stock]`, variant.stock.toString());
    formData.append(
      `variants[${i}][attributes]`,
      JSON.stringify(variant.attributes)
    );
  });
  data.images.forEach((image) => {
    const file = getFileFromInput(image);
    if (file) {
      formData.append("images", file);
    }
  });

  const response = await axiosClient.post("/products", formData);
  return response.data;
};

const delete_product = async (id: string) => {
  const response = await axiosClient.delete(`/products/${id}`);
  return response.data;
};

const update = async (data: FormDataShape & { id: string }) => {
  const formData = new FormData();
  formData.append("name", data.name);
  formData.append("description", data.description);
  formData.append("sku", data.sku);
  formData.append("price", data.price.toString());
  formData.append("priceAfterDiscount", data.priceAfterDiscount.toString());
  formData.append("categoryId", data.categoryId);
  formData.append("status", data.status);
  data.variants.forEach((variant, i) => {
    const variantFile = getFileFromInput(variant.image);
    if (variantFile) {
      formData.append(`variants[${i}][image]`, variantFile);
    }
    formData.append(`variants[${i}][sku]`, variant.sku);
    formData.append(`variants[${i}][price]`, variant.price.toString());
    formData.append(`variants[${i}][stock]`, variant.stock.toString());
    formData.append(
      `variants[${i}][attributes]`,
      JSON.stringify(variant.attributes)
    );
  });
  data.images.forEach((image) => {
    const file = getFileFromInput(image);
    if (file) {
      formData.append("images", file);
    }
  });

  const response = await axiosClient.put(`/products/${data.id}`, formData);
  return response.data;
};

export function useProductMutations({
  setError,
}: {
  setError?: UseFormSetError<FieldValues>;
}) {
  const queryClient = useQueryClient();

  const { mutate: createProduct, isPending: isCreatingProduct } = useMutation({
    mutationFn: create,
    onSuccess: (data) => {
      console.log(data);
      toast.success("Product created successfully");
    },
    onError: (error: CustomError) => {
      if (error?.errors) {
        const Errors = error?.errors;
        if (setError) {
          const firstErrorField = setApiErrors(Errors, setError);
          if (firstErrorField) {
            const el = document.getElementById(firstErrorField);
            if (el) {
              el.scrollIntoView({ behavior: "smooth", block: "center" });
              if (typeof el.focus === "function") el.focus();
            }
          }
        }
      }

      toast.error(error.message);
    },
  });

  const { mutate: deleteProduct, isPending: isDeletingProduct } = useMutation({
    mutationFn: delete_product,
    onSuccess: () => {
      toast.success("Product deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["products-list"] });
    },
    onError: (error: CustomError) => {
      toast.error(error.message);
    },
  });

  const { mutate: updateProduct, isPending: isUpdatingProduct } = useMutation({
    mutationFn: update,
    onSuccess: (data) => {
      console.log(data);
      toast.success("Product updated successfully");
    },
    onError: (error: CustomError) => {
      if (error?.errors) {
        const Errors = error?.errors;
        if (setError) {
          const firstErrorField = setApiErrors(Errors, setError);
          if (firstErrorField) {
            const el = document.getElementById(firstErrorField);
            if (el) {
              el.scrollIntoView({ behavior: "smooth", block: "center" });
              if (typeof el.focus === "function") el.focus();
            }
          }
        }
      }

      toast.error(error.message);
    },
  });

  return {
    createProduct,
    isCreatingProduct,
    deleteProduct,
    isDeletingProduct,
    updateProduct,
    isUpdatingProduct,
  };
}
