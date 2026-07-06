import {
  getAllProducts,
  getProductById,
  createProduct,
  deleteProduct,
  updateProduct
} from "../models/products.model.js";

export const getProductsController = async (req, res) => {
  try {
    const products = await getAllProducts();
    res.json(products);
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: "Error al obtener productos"
    });
  }
};

export const getProductByIdController = async (req, res) => {
  try {
    const product = await getProductById(req.params.id);

    if (!product) {
      return res.status(404).json({
        status: 404,
        message: "Producto no encontrado"
      });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: "Error al obtener producto"
    });
  }
};

export const createProductController = async (req, res) => {
  try {
    const newProduct = await createProduct(req.body);
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: "Error al crear producto"
    });
  }
};

export const deleteProductController = async (req, res) => {
  try {
    await deleteProduct(req.params.id);
    res.status(200).json({
      status: 200,
      message: "Producto eliminado"
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: "Error al eliminar producto"
    });
  }
};

export const updateProductController = async (req, res) => {
  try {
    const updated = await updateProduct(req.params.id, req.body);

    if (!updated) {
      return res.status(404).json({
        status: 404,
        message: "Producto no encontrado"
      });
    }

    res.status(200).json({
      status: 200,
      message: "Producto actualizado",
      data: updated
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: "Error al actualizar producto"
    });
  }
};
