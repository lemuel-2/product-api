import { z } from "zod";

const products = z.object({
  name: z.string().trim().min(1, "name are required").max(255),
  price: z.number().min(0, "price should be greater than or equal to zero"),
  qty: z.number().int().min(0, "qty should be greater than or equal to zero"),
  description: z.string().min(0).max(255).optional(),
});

const fruit1 = { name: "banana", price: 50, qty: 12 };
const fruit2 = {
  name: "apple",
  price: 90,
  qty: 12,
  description: "Fresh from germany",
};
const fruit3 = {
  name: "pineapple",
  price: 120,
  qty: 17,
  description: "From visayas",
};
const fruit4 = {
  name: "orange",
  price: 70,
  qty: 12,
  description: "From visayas",
};

function checkData(data) {
  const result = products.parse(data);
  console.log(result);
}

// checkData(fruit1);
// checkData(fruit2);
// checkData(fruit3);
checkData(fruit4);

