import api from "./api";

export const getBills = () => {
  return api.get("/bills");
};

export const createBill = (bill) => {
  return api.post("/bills", bill);
};