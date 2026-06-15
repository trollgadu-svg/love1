import API from "./api";

/*
 ---------------------------------------
 PUBLIC APIs
 ---------------------------------------
*/

// Latest 3 surprise pages
export const latestSurprises = async () => {

  const response = await API.get(
    "/surprises"
  );

  return response.data;
};

// Single surprise details
export const oneSurprise = async (
  id: number
) => {

  const response = await API.get(
    `/surprises/${id}`
  );

  return response.data;
};

/*
 ---------------------------------------
 ADMIN APIs
 ---------------------------------------
*/

// Create surprise
export const createSurprise = async (
  data: any
) => {

  const response = await API.post(
    "/admin/surprises/create",
    data
  );

  return response.data;
};

// Get all surprises
export const allSurprises = async () => {

  const response = await API.get(
    "/admin/surprises"
  );

  return response.data;
};

// Disable surprise
export const disableSurprise = async (
  id: number
) => {

  const response = await API.put(
    `/admin/surprises/disable/${id}`
  );

  return response.data;
};

// Enable surprise
export const enableSurprise = async (
  id: number
) => {

  const response = await API.put(
    `/admin/surprises/enable/${id}`
  );

  return response.data;
};

// Delete surprise
export const deleteSurprise = async (
  id: number
) => {

  const response = await API.delete(
    `/admin/surprises/delete/${id}`
  );

  return response.data;
};