import axios from "axios";

export const analyzeCV = async (cvText) => {
  const res = await axios.post(`${process.env.REACT_APP_API_URL}/api/ai/analyze`, {
    cvText
  });

  return res.data.result;
};