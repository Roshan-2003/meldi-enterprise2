
const fs = require("node:fs");
const path = require("node:path");

const DATA_FILE = path.join(__dirname, "../data/data.json");

const readData = () => {
  if (!fs.existsSync(DATA_FILE)) {
    fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
    fs.writeFileSync(
      DATA_FILE,
      JSON.stringify({ products: [], inquiries: [] }, null, 2)
    );
  }

  return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
};

const saveData = (data) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

const getAllProducts = () => {
  const data = readData();
  return data.products || [];
};

const getProductById = (id) => {
  const products = getAllProducts();
  return products.find((product) => product._id === id);
};

const createProduct = (product) => {
  const data = readData();
  data.products.unshift(product);
  saveData(data);
  return product;
};

const deleteProductById = (id) => {
  const data = readData();
  const productIndex = data.products.findIndex((product) => product._id === id);

  if (productIndex === -1) {
    return null;
  }

  const [deletedProduct] = data.products.splice(productIndex, 1);
  saveData(data);
  return deletedProduct;
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  deleteProductById,
  readData,
  saveData,
};
