"use client";
import { Control, FieldErrors, useFieldArray } from "react-hook-form";
import { Button } from "../ui/button";
import GeneralInput from "../shared/GeneralInput";
import { X } from "lucide-react";
import * as yup from "yup";
import { productValidationSchema } from "@/lib/validations/products.validations";

type FormData = yup.InferType<typeof productValidationSchema>;

interface VariantAttributesProps {
  variantIndex: number;
  control: Control<FormData>;
  errors: FieldErrors<FormData>;
}

const VariantAttributes = ({
  variantIndex,
  control,
  errors,
}: VariantAttributesProps) => {
  const { fields, append, remove } = useFieldArray({
    control,
    name: `variants.${variantIndex}.attributes`,
  });

  return (
    <div className="col-span-2 flex flex-col gap-4 pt-4 border-t mt-4">
      <h4 className="text-lg font-semibold">Variant Attributes</h4>
      {fields.map((field, index) => (
        <div
          key={field.id}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start"
        >
          <GeneralInput
            size={"small"}
            control={control}
            name={`variants.${variantIndex}.attributes.${index}.name`}
            type="text"
            label="Attribute Name"
            placeholder="e.g. Color"
            error={
              errors?.variants
                ? errors.variants?.[variantIndex]?.attributes?.[index]?.name
                : undefined
            }
          />
          <div className="flex items-start gap-2">
            <GeneralInput
              size={"small"}
              control={control}
              name={`variants.${variantIndex}.attributes.${index}.value`}
              type="text"
              label="Attribute Value"
              placeholder="e.g. Red"
              error={
                errors.variants?.[variantIndex]?.attributes?.[index]?.value
              }
            />
            <Button
              type="button"
              variant={"outline"}
              size="icon"
              onClick={() => remove(index)}
              className="mt-auto cursor-pointer"
            >
              <X size={16} />
            </Button>
          </div>
        </div>
      ))}
      <Button
        type="button"
        onClick={() => append({ name: "", value: "" })}
        className="self-start"
      >
        Add Attribute
      </Button>
    </div>
  );
};

export default VariantAttributes;
