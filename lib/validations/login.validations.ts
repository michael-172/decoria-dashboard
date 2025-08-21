import * as y from "yup";

export const LoginSchema = () => {
  return y.object().shape({
    email: y
      .string()
      .email("Email is not valid")
      .required("Email is required")
      .min(5, "Email is too short"),
    password: y
      .string()
      .required("Password is required")
      .min(5, "Password must be at least 5 characters"),
  });
};
