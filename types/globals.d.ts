type CustomError = {
  errors: CustomErrorItem[];
  message?: string;
};

type CustomErrorItem = {
  type: string;
  msg: string;
  path: string;
  location: string;
};
