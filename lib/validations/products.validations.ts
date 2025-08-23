import * as yup from "yup";

const schema = yup.object({
  name: yup.string().required("Name is required"),
  description: yup.string().required("Description is required"),
  sku: yup.string().required("SKU is required"),
  categoryId: yup.string().required("Category is required"),
  price: yup
    .number()
    .typeError("Price must be a number")
    .required("Price is required"),
  priceAfterDiscount: yup
    .number()
    .typeError("Price After Discount must be a number")
    .required("Price After Discount is required"),
  images: yup.array().of(yup.mixed().required("Required")).required(),
  status: yup
    .string()
    .required("Status is required")
    .oneOf(["AVAILABLE", "OUT_OF_STOCK", "DISCONTINUED"]),
  variants: yup
    .array()
    .of(
      yup.object({
        attributes: yup
          .array()
          .of(
            yup.object({
              name: yup.string().required("Attribute Name is required"),
              value: yup.string().required("Attribute Value is required"),
            })
          )
          .required(),
        image: yup.mixed().required("Variant Image is required"),
        stock: yup
          .number()
          .typeError("Stock must be a number")
          .required("Stock is required"),
        price: yup
          .number()
          .typeError("Price must be a number")
          .required("Price is required"),
        sku: yup.string().required("SKU is required"),
      })
    )
    .required(),
});

export const productValidationSchema = schema;
