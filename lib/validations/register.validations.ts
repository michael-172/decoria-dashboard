import * as y from "yup";

export const RegisterSchema = () => {
  return y.object().shape({
    username: y
      .string()
      .required("Username is required")
      .min(2, "Username must be at least 2 characters"),
    name: y
      .string()
      .required("Name is required")
      .min(2, "Name must be at least 2 characters"),
    email: y
      .string()
      .email("Please enter a valid email address")
      .required("Email is required")
      .min(5, "Email must be at least 5 characters"),
    password: y
      .string()
      .required("Password is required")
      .min(8, "Password must be at least 8 characters"),
    confirmPassword: y
      .string()
      .required("Please confirm your password")
      .oneOf([y.ref("password")], "Passwords must match"),

    acceptTerms: y
      .boolean()
      .default(false)
      .required("You must accept the terms and conditions")
      .oneOf([true], "You must accept the terms and conditions"),
  });
};
