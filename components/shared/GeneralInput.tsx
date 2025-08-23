"use client";
import {
  DatePicker,
  Form,
  Input,
  Select,
  Upload,
  Rate,
  Slider,
  Checkbox,
  Radio,
  Switch,
} from "antd";
import {
  Control,
  Controller,
  ControllerRenderProps,
  FieldError,
  FieldValues,
  Path,
} from "react-hook-form";
import Image from "next/image";
import { SizeType } from "antd/es/config-provider/SizeContext";

const { Dragger } = Upload;

interface GeneralInputProps<T extends FieldValues = FieldValues> {
  type:
    | "text"
    | "number"
    | "textarea"
    | "password"
    | "select"
    | "date"
    | "file"
    | "rating"
    | "slider"
    | "checkbox"
    | "radio"
    | "switch";
  name: string;
  size?: "small" | "medium" | "large";
  label?: string;
  placeholder?: string;
  options?: { value: string | number; label: string }[];
  control: Control<T>;
  defaultValue?: unknown;
  error?: FieldError;
  uploadLabel?: string;
}

function GeneralInput<T extends FieldValues>({
  type,
  name,
  size,
  label,
  placeholder,
  options,
  control,
  defaultValue,
  error,
  uploadLabel,
}: GeneralInputProps<T>) {
  const renderInput = (field: ControllerRenderProps<FieldValues, string>) => {
    switch (type) {
      case "text":
      case "number":
        return (
          <Input
            size={size ? (size as SizeType) : "large"}
            {...field}
            placeholder={placeholder}
          />
        );

      case "textarea":
        return (
          <Input.TextArea
            size={size ? (size as SizeType) : "large"}
            {...field}
            placeholder={placeholder}
          />
        );
      case "password":
        return (
          <Input.Password
            size={size ? (size as SizeType) : "large"}
            {...field}
            placeholder={placeholder}
          />
        );
      case "select":
        return (
          <Select
            size={size ? (size as SizeType) : "large"}
            {...field}
            placeholder={placeholder}
            options={options}
          />
        );
      case "date":
        return (
          <DatePicker
            size={size ? (size as SizeType) : "large"}
            {...field}
            placeholder={placeholder}
            style={{ width: "100%" }}
          />
        );
      case "file":
        console.log(field);
        return (
          <Dragger
            {...field}
            // defaultFileList={[field.value]}
            name="file"
            multiple={false}
            beforeUpload={() => false} // Prevent auto upload
          >
            <p className="ant-upload-drag-icon w-full flex items-center justify-center">
              <Image src={"/icons/image.svg"} width={22} height={22} alt="" />
            </p>
            <p className="self-stretch text-[color:var(--Neutral-500,#737373)] text-center text-xs font-bold leading-[140%]">
              {uploadLabel ? uploadLabel : "Upload a file"}
            </p>
          </Dragger>
        );
      case "rating":
        return <Rate {...field} />;
      case "slider":
        return <Slider {...field} />;
      case "checkbox":
        return <Checkbox {...field}>{label}</Checkbox>;
      case "radio":
        return (
          <Radio.Group {...field}>
            {options?.map((option) => (
              <Radio key={option.value} value={option.value}>
                {option.label}
              </Radio>
            ))}
          </Radio.Group>
        );
      case "switch":
        return <Switch {...field} />;
      default:
        return (
          <Input
            size={size ? (size as SizeType) : "large"}
            {...field}
            placeholder={placeholder}
          />
        );
    }
  };

  return (
    <Form.Item
      validateStatus={error ? "error" : ""}
      help={error?.message}
      className="!mb-0"
    >
      <label className="input-label inline-block mb-2">{label}</label>
      <Controller
        name={name as Path<T>}
        control={control}
        // defaultValue={defaultValue as T[Path<T>]}
        render={({ field }) =>
          renderInput(field as ControllerRenderProps<FieldValues, string>)
        }
      />
    </Form.Item>
  );
}

export default GeneralInput;
