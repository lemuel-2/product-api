import db from "../config/database.js";

export const getAll = (req, res) => {
  try {
    const products = db
      .prepare(`SELECT * FROM products ORDER BY id DESC`)
      .all();

    res.status(200).json({
      status: "Success",
      results: products.length,
      data: {
        products,
      },
    });
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: error.message,
    });
  }
};

export const getById = (req, res) => {
  try {
    const product = db
      .prepare(`SELECT * FROM products WHERE id = ?`)
      .get(req.params.id);

    if (!product) {
      return res.status(404).json({
        status: "fail",
        message: "product not found",
      });
    }

    res.status(200).json({
      status: "Success",
      data: {
        product,
      },
    });
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: error.message,
    });
  }
};

export const createProduct = (req, res) => {
  try {
    const allowedFields = ["name", "price", "quantity"];

    const { name, price, quantity } = req.body;

    if (!name || !price || !quantity) {
      return res.status(400).json({
        status: "fail",
        message: "name, price, quantity are required",
      });
    }

    res.status(201).json({
        status: "Success",
        data: {
            
        }
    })

  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: error.message,
    });
  }
};

export const updateProduct = (req, res) => {
  res.status(200).json({
    status: "Success",
    data: {
      product
    }
  })
}