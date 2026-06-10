export const products = [
  {
    name: "Bakso Super Imajinasi",
    img: require("@/assets/images/products/bakso.png"),
    price: 28000,
    isFavorite: true,
    isTrending: false,
    uom: "portion",
    category: "bakso",
  },
  {
    name: "Mie Pelangi",
    price: 25000,
    isFavorite: true,
    isTrending: true,
    uom: "portion",
    category: "mie",
  },
  {
    name: "Nasi Goreng Ceria",
    price: 22000,
    isFavorite: false,
    isTrending: false,
    uom: "portion",
    category: "nasi",
  },
  {
    name: "Es Teh Kreatif",
    price: 8000,
    isFavorite: false,
    isTrending: true,
    uom: "glass",
    category: "minuman",
  },
];

export const transactions = [
  {
    name: "Spicy Ramen",
    invoice_no: "INV/20231027/001",
    total: 45000,
    date: "27 Oct",
    time: "12:30",
    status: "Diproses",
  },
  {
    name: "Bakso Super Imajinasi",
    invoice_no: "INV/20231027/002",
    total: 28000,
    date: "27 Oct",
    time: "13:15",
    status: "Selesai",
  },
  {
    name: "Es Teh Awan",
    invoice_no: "INV/20231027/003",
    total: 15000,
    date: "27 Oct",
    time: "15:45",
    status: "Selesai",
  },
];
