"use client";
import { yupResolver } from "@hookform/resolvers/yup";
import { Form } from "antd";
import React, { useEffect } from "react";
import {
  FieldError,
  FieldValues,
  UseFormSetError,
  useFieldArray,
  useForm,
} from "react-hook-form";
import * as yup from "yup";
import GeneralInput from "../shared/GeneralInput";
import { Button } from "../ui/button";
import { Loader2, X } from "lucide-react";
import VariantAttributes from "./VariantAttributes";
import { useProductMutations } from "@/hooks/products/useProductMutations";
import { productValidationSchema } from "@/lib/validations/products.validations";
import { useCategoriesQuery } from "@/hooks/products/useCategoriesQuery";
import { useProductsQuery } from "@/hooks/products/useProductsQuery";

// Turn an image URL into a File so Upload components can render it
async function urlToFile(
  url: string,
  fallbackName = "image.jpg"
): Promise<File> {
  const res = await fetch(url);
  const blob = await res.blob();
  const inferredName = url.split("/").pop()?.split("?")[0] || fallbackName;
  const type = blob.type || "image/jpeg";
  return new File([blob], inferredName, { type });
}

type FileWrapper = { file: File };
// A minimal shape for product prefill using existing field names
type VariantForPrefill = Omit<Variant, "image"> & {
  image?: string | FileWrapper;
};
type ProductForPrefill = {
  images?: string[];
  variants?: VariantForPrefill[];
} & Partial<FormData>;

type FormData = yup.InferType<typeof productValidationSchema>;

const CreateProduct = ({ id }: { id?: string }) => {
  console.log(id);

  const { product } = useProductsQuery({ productId: id });

  const {
    control,
    handleSubmit,
    setError,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: yupResolver(productValidationSchema),
  });
  useEffect(() => {
    if (product) {
      (async () => {
        // Map product images (URLs) to { file: File }
        const imageUrls: string[] = Array.isArray(product.images)
          ? product.images
          : [];
        const imagesWrapped = (
          await Promise.all(
            imageUrls.slice(0, 4).map(async (u, i) => {
              try {
                const f = await urlToFile(u, `image_${i + 1}.jpg`);
                return { file: f } as FileWrapper;
              } catch {
                return null;
              }
            })
          )
        ).filter(Boolean) as FileWrapper[];

        // Map variant.image (URL) to { file: File }
        const variantsWithFiles = await Promise.all(
          (product.variants || []).map(async (v: VariantForPrefill, idx) => {
            if (v?.image && typeof v.image === "string") {
              try {
                const f = await urlToFile(v.image, `variant_${idx + 1}.jpg`);
                return { ...v, image: { file: f } } as VariantForPrefill;
              } catch {
                // If conversion fails, clear the image to let user re-upload
                const { image, ...rest } = v as { image?: unknown } & Omit<
                  VariantForPrefill,
                  "image"
                >;
                return {
                  ...(rest as Omit<VariantForPrefill, "image">),
                } as VariantForPrefill;
              }
            }
            return v;
          })
        );

        const prefill: Partial<FormData> & {
          images?: FileWrapper[];
          variants?: VariantForPrefill[];
        } = {
          ...(product as unknown as ProductForPrefill),
          images: imagesWrapped,
          variants: variantsWithFiles,
        };

        reset(prefill as unknown as FormData);
      })();
    }
  }, [product, reset]);
  const { createProduct, isCreatingProduct } = useProductMutations({
    setError: setError as UseFormSetError<FieldValues>,
  });
  const { data: categories } = useCategoriesQuery<CategoriesResponse>();

  const { fields, append, remove } = useFieldArray({
    control,
    name: "variants",
  });

  const onSubmit = async (data: FormData) => {
    // Handle form submission
    await createProduct(data);
  };

  console.log(errors);

  console.log(watch(), "watch");
  return (
    <Form
      onFinish={handleSubmit(onSubmit)}
      className="flex flex-wrap items-start w-full gap-[22px]"
    >
      <div className="1 flex-1 flex flex-col p-6 gap-6 border border-[color:var(--Neutral-100,#E7E7E7)] [background:#FFF] rounded-3xl border-solid">
        <div className="flex flex-col gap-2">
          <p className="text-[color:var(--Neutral-800,#454545)] text-[22px] font-semibold leading-[130%]">
            Product Information
          </p>
          <p className="text-[color:var(--Neutral-600,#757575)] text-[16px] leading-[130%]">
            Lorem ipsum dolor sit amet consectetur. Non ac nulla aliquam aenean
            in velit mattis.
          </p>
        </div>
        <div className=" flex flex-col gap-4">
          <GeneralInput<FormData>
            control={control}
            name="sku"
            type="text"
            label="SKU"
            placeholder="Enter Product SKU"
            error={errors.sku}
          />
          <GeneralInput<FormData>
            control={control}
            name="name"
            type="text"
            label="Product Name"
            placeholder="Enter Product Name"
            error={errors.name}
          />
          <GeneralInput<FormData>
            control={control}
            name="categoryId"
            type="select"
            options={categories?.data?.map((category) => ({
              label: category.name,
              value: category.id,
            }))}
            label="Category"
            placeholder="Choose Product Category"
            error={errors.categoryId}
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <GeneralInput<FormData>
              control={control}
              name="price"
              type="number"
              label="Price"
              placeholder="Enter Product Price"
              error={errors.price}
            />
            <GeneralInput<FormData>
              control={control}
              name="priceAfterDiscount"
              type="number"
              label="Price After Discount"
              placeholder="Enter Product Price After Discount"
              error={errors.priceAfterDiscount}
            />
          </div>
          <GeneralInput<FormData>
            control={control}
            name="status"
            type="select"
            options={[
              { label: "Available", value: "AVAILABLE" },
              { label: "Out of Stock", value: "OUT_OF_STOCK" },
              { label: "Discontinued", value: "DISCONTINUED" },
            ]}
            label="Status"
            placeholder="Choose Product Status"
            error={errors.status}
          />
          <GeneralInput<FormData>
            control={control}
            name="description"
            type="textarea"
            label="Product Description"
            placeholder="Enter Product Description"
            error={errors.description}
          />
          <p className="text-[color:var(--Neutral-800,#454545)] text-[22px] font-semibold leading-[130%]">
            Product Variants
          </p>{" "}
          <div className="flex flex-col gap-6 ">
            {fields.map((field, index) => (
              <div
                key={field.id}
                className="grid grid-cols-1 lg:grid-cols-2 gap-4 border border-primary rounded-3xl p-4 relative"
              >
                <div className="absolute -top-4 -right-4 shadow bg-white p-2 rounded-full">
                  <X
                    onClick={() => remove(index)}
                    className="cursor-pointer"
                    size={16}
                  />
                </div>
                <GeneralInput<FormData>
                  size={"small"}
                  control={control}
                  name={`variants.${index}.sku`}
                  type="text"
                  label="Variant SKU"
                  placeholder="Enter Variant SKU"
                  error={errors.variants?.[index]?.sku}
                />
                <GeneralInput<FormData>
                  size={"small"}
                  control={control}
                  name={`variants.${index}.price`}
                  type="number"
                  label="Variant Price"
                  placeholder="Enter Variant Price"
                  error={errors.variants?.[index]?.price}
                />
                <div className="col-span-2">
                  <GeneralInput<FormData>
                    size={"small"}
                    control={control}
                    name={`variants.${index}.stock`}
                    type="number"
                    label="Variant Stock"
                    placeholder="Enter Variant Stock"
                    error={errors.variants?.[index]?.stock}
                  />
                </div>
                <div className="col-span-2">
                  <GeneralInput<FormData>
                    size={"small"}
                    uploadLabel="Upload Variant Image"
                    control={control}
                    name={`variants.${index}.image`}
                    type="file"
                    label="Variant Image"
                    placeholder="Upload Variant Image"
                    error={errors.variants?.[index]?.image as FieldError}
                  />
                </div>
                <VariantAttributes
                  variantIndex={index}
                  control={control}
                  errors={errors}
                />
              </div>
            ))}
            <Button
              type="button"
              onClick={() =>
                append({
                  sku: "",
                  price: 1,
                  attributes: [],
                  image: {},
                  stock: 1,
                })
              }
            >
              Add Variant
            </Button>
          </div>
        </div>
      </div>
      <div className="1 sticky top-20 flex flex-col gap-6 w-full lg:w-[475px] max-w-full">
        <div className="w-full flex flex-col p-6 border gap-6 border-[color:var(--Neutral-100,#E7E7E7)] [background:#FFF] rounded-3xl border-solid">
          <div className="flex flex-col gap-2">
            <p className="text-[color:var(--Neutral-800,#454545)] text-[22px] font-semibold leading-[130%]">
              Product Images
            </p>
            <p className="text-[color:var(--Neutral-600,#757575)] text-[16px] leading-[130%]">
              <span className="text-primary">Note</span> : Format photos SVG,
              PNG, or JPG (Max size 4mb)
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <GeneralInput<FormData>
              control={control}
              name={`images[0]`}
              error={errors.images?.[0] as FieldError}
              type="file"
              placeholder="Enter Image URLs"
              uploadLabel="Photo 1"
              // defaultValue={watch()?.images[0] ? watch()?.images[0] : ""}
            />
            <GeneralInput<FormData>
              control={control}
              name={`images[1]`}
              type="file"
              uploadLabel="Photo 2"
              placeholder="Enter Image URLs"
              error={errors.images?.[1] as FieldError}
            />
            <GeneralInput<FormData>
              control={control}
              name={`images[2]`}
              type="file"
              uploadLabel="Photo 3"
              placeholder="Enter Image URLs"
              error={errors.images?.[2] as FieldError}
            />
            <GeneralInput<FormData>
              control={control}
              name={`images[3]`}
              type="file"
              uploadLabel="Photo 4"
              placeholder="Enter Image URLs"
              error={errors.images?.[3] as FieldError}
            />
          </div>
        </div>

        <Button
          disabled={isSubmitting}
          className="flex justify-center w-[142px] h-[45px] ml-auto items-center gap-2.5 [background:var(--Cerulean-Blue-600,#1A71F6)] px-6 py-3 rounded-xl cursor-pointer"
          type="submit"
        >
          {isCreatingProduct ? (
            <Loader2 width={20} className="animate-spin" />
          ) : (
            <p className="text-[color:var(--White,#FFF)] text-center text-sm font-bold leading-[150%]">
              Save Product
            </p>
          )}
        </Button>
      </div>
    </Form>
  );
};

export default CreateProduct;
