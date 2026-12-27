// Bahracademi@1405
import { ProductCardjson } from "../components/Database/ProductCardjson.js";
const store = {
  users: [
    {
      id: 1,
      userName: "Negar",
      emailOrPhoneNumber: "negar@gmail.com",
      password: "negar1394",
    },
    {
      id: 2,
      userName: "yasi",
      emailOrPhoneNumber: "yasi@gmail.com",
      password: "yasi1399",
    },
    {
      id: 3,
      userName: "yasna",
      emailOrPhoneNumber: "yasna@gmail.com",
      password: "yasna1394",
    },
    {
      id: 4,
      userName: "mersana",
      emailOrPhoneNumber: "mersana@gmail.com",
      password: "mersana1399",
    },
  ],

  products: ProductCardjson,

  product_type: [],
};

export const creatDataBase = () => {
  const getDatabase = localStorage.getItem("onlineShopInitialDatabase");

  if (!getDatabase) {
    localStorage.setItem("onlineShopInitialDatabase", JSON.stringify(store));
  } else {
    if (getDatabase === JSON.stringify(store)) {
      return null;
    } else {
      localStorage.setItem("onlineShopInitialDatabase", JSON.stringify(store));
    }
  }

  //   console.log("getDatabase=>",getDatabase)
};
