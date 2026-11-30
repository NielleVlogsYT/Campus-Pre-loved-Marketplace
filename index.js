const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

const products = [
  {
    name: "Calculator",
    price: "₱890",
    image: "https://www.calculatorti.com/files/ti-83-plus-graphing-calculator-small.jpg",
  },
  {
    name: "Textbooks",
    price: "₱450",
    image: "https://chronicle.brightspotcdn.com/dims4/default/02f346d/2147483647/strip/true/crop/2190x1369+0+0/resize/1680x1050!/format/webp/quality/90/?url=http%3A%2F%2Fchronicle-brightspot.s3.us-east-1.amazonaws.com%2F52%2Fd9%2F4aace7b3dcb4668eec552ba43f40%2Fphoto-88772-original.jpg",
  },
  {
    name: "ESP32 Microcontroller",
    price: "₱320",
    image: "https://www.nabto.com/assets/uploads/2020/08/ESP32-DevKitC.jpg",
  },
];

app.get("/", (req, res) => {
  // Build the HTML for each product
  const productHTML = products
    .map(
      (p) => `
      <div class="product">
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>${p.price}</p>
      </div>`
    )
    .join("");

  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Campus Pre-loved Marketplace</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .products { display: flex; gap: 30px; flex-wrap: wrap; }
        .product { width: 200px; }
        .product img { width: 200px; height: 150px; object-fit: contain; }
      </style>
    </head>
    <body>
      <h1>Campus Pre-loved Marketplace</h1>
      <p>Welcome to the student marketplace.</p>

      <h2>Products</h2>
      <div class="products">
        ${productHTML}
      </div>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log("Shop at http://localhost:" + PORT);
});
