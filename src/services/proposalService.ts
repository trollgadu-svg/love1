import API from "./api";

export const createProposal = async (
  data: any
) => {
  const response = await API.post(
    "/proposals",
    data
  );

  return response.data;
};

export const myProposals = async () => {
  const response = await API.get(
    "/proposals/my"
  );

  return response.data;
};

export const publicProposal = async (
  slug: string
) => {
  const response = await API.get(
    `/proposals/public/${slug}`
  );

  return response.data;
};