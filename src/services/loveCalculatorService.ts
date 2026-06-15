// src/services/loveCalculatorService.ts

import API from "./api";

/*
---------------------------------------
LOVE CALCULATOR APIs
---------------------------------------
*/

// Generate Love Result
export const generateLoveResult = async (
  data: {
    yourName: string;
    partnerName: string;
  }
) => {

  const response = await API.post(
    "/love-calculator/generate",
    data
  );

  return response.data;
};

// Get Shared Love Result
export const getLoveResultByShareId = async (
  shareId: string
) => {

  const response = await API.get(
    `/love-calculator/${shareId}`
  );

  return response.data;
};