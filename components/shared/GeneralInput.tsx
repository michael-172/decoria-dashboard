"use client";
import {
  DatePicker,
  Form,
  Input,
  InputNumber,
  Select,
  Upload,
  Rate,
  Slider,
  Checkbox,
  Radio,
  Switch,
} from "antd";
import { Controller, FieldError } from "react-hook-form";
import { InboxOutlined } from "@ant-design/icons";

const { Dragger } = Upload;

interface GeneralInputProps {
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
  label: string;
  placeholder?: string;
  options?: { value: string | number; label: string }[];
  control: any;
  rules?: any;
  defaultValue?: any;
  error?: FieldError;
}

const GeneralInput = ({
  type,
  name,
  label,
  placeholder,
  options,
  control,
  rules,
  defaultValue,
  error,
}: GeneralInputProps) => {
  const renderInput = (field: any) => {
    switch (type) {
      case "text":
        return <Input size="large" {...field} placeholder={placeholder} />;
      case "number":
        return (
          <InputNumber
            size="large"
            {...field}
            placeholder={placeholder}
            style={{ width: "100%" }}
          />
        );
      case "textarea":
        return (
          <Input.TextArea size="large" {...field} placeholder={placeholder} />
        );
      case "password":
        return (
          <Input.Password size="large" {...field} placeholder={placeholder} />
        );
      case "select":
        return (
          <Select
            size="large"
            {...field}
            placeholder={placeholder}
            options={options}
          />
        );
      case "date":
        return (
          <DatePicker
            size="large"
            {...field}
            placeholder={placeholder}
            style={{ width: "100%" }}
          />
        );
      case "file":
        return (
          <Dragger
            {...field}
            name="file"
            multiple={false}
            beforeUpload={() => false} // Prevent auto upload
          >
            <p className="ant-upload-drag-icon">
              <InboxOutlined />
            </p>
            <p className="ant-upload-text">
              Click or drag file to this area to upload
            </p>
            <p className="ant-upload-hint">
              Support for a single or bulk upload.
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
        return <Input size="large" {...field} placeholder={placeholder} />;
    }
  };

  return (
    <Form.Item
      validateStatus={error ? "error" : ""}
      help={error?.message}
      className="flex flex-col gap-2"
    >
      <label className="input-label">{label}</label>
      <Controller
        name={name}
        control={control}
        rules={rules}
        defaultValue={defaultValue}
        render={({ field }) => renderInput(field)}
      />
    </Form.Item>
  );
};

export default GeneralInput;
