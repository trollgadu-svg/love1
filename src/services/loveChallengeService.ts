import API from "./api";

/*
-----------------------------------
CREATE LOVE CHALLENGE
-----------------------------------
*/
export const createLoveChallenge =
  async (
    data: {
      yourName: string;
      partnerName: string;
      question: string;
      yesText: string;
      noText: string;
    }
  ) => {

    const response = await API.post(
      "/love-challenge/create",
      data
    );

    return response.data;
  };

/*
-----------------------------------
GET LOVE CHALLENGE
-----------------------------------
*/
export const getLoveChallenge =
  async (
    shareId: string
  ) => {

    const response = await API.get(
      `/love-challenge/${shareId}`
    );

    return response.data;
  };

/*
-----------------------------------
YES CLICK
-----------------------------------
*/
export const yesClick =
  async (
    shareId: string
  ) => {

    const response = await API.post(
      `/love-challenge/${shareId}/yes`
    );

    return response.data;
  };

/*
-----------------------------------
NO CLICK
-----------------------------------
*/
export const noClick =
  async (
    shareId: string
  ) => {

    const response = await API.post(
      `/love-challenge/${shareId}/no`
    );

    return response.data;
  };