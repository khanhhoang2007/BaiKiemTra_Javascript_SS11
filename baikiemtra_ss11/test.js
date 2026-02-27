let products = [
  {
    id: "P01",
    name: "Laptop MacBook Pro M3",
    price: 2000,
    category: "Laptop",
    inStock: true,
  },
  {
    id: "P02",
    name: "Chuột không dây Logitech",
    price: 45,
    category: "Phụ kiện",
    inStock: true,
  },
  {
    id: "P03",
    name: "Bàn phím cơ Keychron",
    price: 95,
    category: "Phụ kiện",
    inStock: false,
  },
  {
    id: "P04",
    name: "Màn hình Dell UltraSharp",
    price: 450,
    category: "Màn hình",
    inStock: true,
  },
  {
    id: "P05",
    name: "Tai nghe Sony WH-1000XM5",
    price: 350,
    category: "Phụ kiện",
    inStock: true,
  },
];
const findProducts = () => {
  return products.find(product) => {
  if(prompt == 1) {
    console.log("Laptop MacBook Pro M3");
  } else if (prompt == 2) {
    console.log("Chuột không dây Logitech");
  } else if (prompt == 3) {
    console.log("Bàn phím cơ Keychron");
  } else if (prompt == 4) {
    console.log("Màn hình Dell UltraSharp");
  } else if (prompt == 5) {
    console.log("Tai nghe Sony WH-1000XM5");
  } else {
    console.log("Không tìm thấy sản phẩm");
  }
};
}
findProducts();
let search = +prompt("Nhập mã sản phẩm từ 1 -> 5:");
