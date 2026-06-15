import API from "./api";

export const registerUser = async (data: any) => {
  const response = await API.post(
    "/auth/register",
    data
  );

  return response.data;
};

export const loginUser = async (data: any) => {
  const response = await API.post(
    "/auth/login",
    data
  );

  return response.data;
};

export const currentUser = async () => {
  const response = await API.get(
    "/user/me"
  );

  return response.data;
};