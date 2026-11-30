
const { readData, saveData } = require("./productModel");

const getAllInquiries = () => {
  const data = readData();
  return data.inquiries || [];
};

const createInquiry = (inquiry) => {
  const data = readData();

  data.inquiries.unshift(inquiry);

  saveData(data);

  return inquiry;
};

module.exports = {
  getAllInquiries,
  createInquiry,
};
