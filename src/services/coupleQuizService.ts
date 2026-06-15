import API from "./api";

/*
---------------------------------------
COUPLE QUIZ APIs
---------------------------------------
*/

// Generate Quiz Result
export const generateQuizResult = async (
  data: {
    yourName: string;
    partnerName: string;
    answers: string[];
  }
) => {

  const response = await API.post(
    "/couple-quiz/generate",
    data
  );

  return response.data;
};

// Get Shared Quiz Result
export const getQuizResultByShareId = async (
  shareId: string
) => {

  const response = await API.get(
    `/couple-quiz/${shareId}`
  );

  return response.data;
};